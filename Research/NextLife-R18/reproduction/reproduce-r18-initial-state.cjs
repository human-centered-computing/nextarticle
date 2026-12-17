'use strict';

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const {createRequire} = require('node:module');

const manifest = require('./fixture-manifest.json');
const loadPlaywright = process.env.PLAYWRIGHT_MODULE ? createRequire(path.join(path.resolve(process.env.PLAYWRIGHT_MODULE), 'package.json')) : require;
const {chromium} = process.env.PLAYWRIGHT_MODULE ? loadPlaywright(path.resolve(process.env.PLAYWRIGHT_MODULE)) : require('playwright');
const version = process.env.PLAYWRIGHT_MODULE
  ? loadPlaywright(path.join(path.resolve(process.env.PLAYWRIGHT_MODULE), 'package.json')).version
  : require('playwright/package.json').version;
const expectedCommit = '2942f3b61e7e34404bc52242122ab35ede678820';
const order = ['chatgpt', 'codex', 'gemini', 'claude'];
const names = {
  chatgpt:'three separate sample outcomes',
  codex:'summary in both modes',
  gemini:'mounted result and retained focus',
  claude:'search by purpose and reset'
};
const filePaths = new Map(manifest.files.map(file => [file.path, file]));
assert.equal(manifest.commit, expectedCommit);
assert.equal(filePaths.size, 41);
const bytesByPath = new Map();
for (const file of manifest.files) {
  const bytes = fs.readFileSync(path.join(__dirname,'fixtures',file.path));
  const hash = (algorithm, value) => crypto.createHash(algorithm).update(value).digest('hex');
  assert.equal(bytes.length, file.bytes, file.path);
  assert.equal(hash('sha256',bytes),file.sha256,file.path);
  assert.equal(hash('sha1',Buffer.concat([Buffer.from('blob '+bytes.length+'\0'),bytes])),file.gitBlob,file.path);
  bytesByPath.set(file.path, bytes);
}
const results = [];
const diagnostics = [];
const now = new Date().toISOString();
const DEST = path.resolve(process.env.REPORT || path.join(__dirname,'reproduction-results.json'));
const server = http.createServer((req,res)=>{
  const p = new URL(req.url,'http://127.0.0.1').pathname.slice(1);
  const bytes = bytesByPath.get(p);
  if (!bytes) { res.writeHead(404); res.end('Not an allowed fixture'); return; }
  const type = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8'}[path.extname(p)];
  res.writeHead(200,{'content-type':type,'cache-control':'no-store','x-content-type-options':'nosniff'});
  res.end(bytes);
});
const visible = async locator => {await locator.waitFor({state:'visible'});assert(await locator.isVisible());};
const reportCheck = async (model,width,name,fn) => {
  let status='PASS', diagnostic=null, observations;
  try { observations=await fn(); }
  catch(e){status='FAIL';diagnostic=e.message;}
  results.push({model,width,name,status,observations,diagnostic});
  console.log(model,width+'px / '+name, status, diagnostic || '');
};
async function variantSpecific(model, page) {
  if(model==='chatgpt'){
    const scenarios=[
      ['voice','EX-VOICE-01',/shorter queue does not show that access improved/i],
      ['support','EX-SUPPORT-01',/badge now match the unread list after refresh/i],
      ['project','EX-PROJECT-01',/agree on a baseline before the pilot/i]
    ];
    const outcomes=[];
    for(const [flow,id,pattern] of scenarios){
      await page.locator('[data-flow='+flow+']').click();
      await page.locator('#trial-fill').click();
      await page.locator('#trial-form button[type=submit]').click();
      const output=page.locator('#trial-output'); await visible(output);
      const heading=(await output.locator('strong').innerText()).trim();
      const question=(await output.getByText(/Before calling this resolved:/).innerText()).trim();
      assert(heading.includes(id));assert.match(question,pattern);
      outcomes.push({id,question});
    }
    assert.equal(new Set(outcomes.map(x=>x.question)).size,3);
    return outcomes;
  }
  if(model==='codex'){
    const summary=page.locator('#stage .hero .analysis-summary');
    await page.locator('#simple').click(); await visible(summary);
    const simple=(await summary.innerText()).trim();
    await page.locator('#detailed').click(); await visible(summary);
    const detailed=(await summary.innerText()).trim();
    assert(simple.length>10);
    assert.equal(simple,detailed);
    return {simple,detailed};
  }
  if(model==='gemini'){
    const output=page.locator('output.connection-result');
    await output.waitFor({state:'attached'});
    const node=await output.elementHandle();
    assert.equal(await node.getAttribute('aria-live'),'polite');
    assert.equal(await node.getAttribute('aria-atomic'),'true');
    const initial = await node.evaluate(el=>({text:el.textContent.trim(),hidden:el.hidden}));
    assert.equal(initial.text,'');
    assert.equal(initial.hidden,false);
    const trigger=page.getByRole('button',{name:'Try the connection',exact:true});
    await trigger.focus(); await page.keyboard.press('Enter');
    const after=await output.innerText();
    assert.match(after,/Handoff previewed; no real record was sent/);
    assert(await node.evaluate(el=>el===document.querySelector('output.connection-result') && el.isConnected));
    assert(await trigger.evaluate(el=>el===document.activeElement));
    return {initial,sameOutputNode:true,ariaLive:'polite',ariaAtomic:'true',result:after,triggerFocusRetained:true};
  }
  if(model==='claude'){
    const search=page.locator('#search'), list=page.locator('#module-list [data-module]');
    const phrase='stops transfers';
    const copy=JSON.parse(bytesByPath.get('claude/improved/r18-workspaces/locales/en/module-copy.json'));
    const catalog=JSON.parse(bytesByPath.get('claude/improved/r18-workspaces/locales/en/catalog.json'));
    const shield=catalog.items.find(v=>v.name==='NextShield');
    assert(copy.summaries.NextShield.includes(phrase));
    assert(!(shield.name+' '+shield.design.title).toLowerCase().includes(phrase));
    await search.fill(phrase);
    const filtered=await list.evaluateAll(v=>v.map(el=>el.dataset.module));
    assert.deepEqual(filtered,['NextShield']);
    await search.fill('');
    const restored=await list.count();assert.equal(restored,66);
    return {query:phrase,filtered,restored};
  }
  throw Error('unexpected model');
}
async function main(){
  await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  const executablePath=process.env.CHROME_PATH;
  let browser;
  let environment={node:process.version,playwright:version,os:os.type(),osRelease:os.release(),arch:process.arch,headless:true,locale:'en-US',viewportHeight:900,browser:executablePath?'External Chromium-family executable':'Playwright bundled Chromium'};
  try{
    browser=await chromium.launch(executablePath ? {headless:true,executablePath} : {headless:true});
    environment.browserVersion=browser.version();
    for(const model of order) for(const width of [390,1440]) {
      const context=await browser.newContext({viewport:{width,height:900},locale:'en-US',deviceScaleFactor:1,serviceWorkers:'block'});
      const blocked=[],pageErrors=[],httpErrors=[];
      await context.route('**/*',r=>{
        if(new URL(r.request().url()).origin===origin) return r.continue();
        blocked.push(r.request().url()); return r.abort();
      });
      const page=await context.newPage();
      page.setDefaultTimeout(4500);
      page.on('pageerror',err=>pageErrors.push(err.message));
      page.on('response',res=>{if(res.status()>=400)httpErrors.push({status:res.status(),url:res.url().replace(origin,'[loopback]')})});
      let initError=null;
      try{
        const url=origin+'/'+model+'/improved/r18-workspaces/index.html#NextLife';
        const response=await page.goto(url,{waitUntil:'load'});
        assert.equal(response.status(),200);
        await page.waitForFunction(()=>document.getElementById('app').getAttribute('aria-busy')==='false');
      }catch(e){initError=e.message;}
      const ready=()=>assert.equal(initError,null,'Initialization failed: '+initError);
      await reportCheck(model,width,'66 entries',async()=>{
        ready();assert.equal(await page.locator('html').getAttribute('lang'),'en');
        const count=await page.locator('#module-list [data-module]').count();
        assert.equal(count,66);return {count,lang:'en'};
      });
      await reportCheck(model,width,'detailed opens analysis',async()=>{
        ready();
        assert.equal(await page.locator('#analysis-details').evaluate(el=>el.open),false);
        await page.locator('#detailed').click();
        await visible(page.locator('#analysis-body'));
        assert.equal(await page.locator('#analysis-details').evaluate(el=>el.open),true);
        assert.equal(await page.locator('#detailed').getAttribute('aria-pressed'),'true');
        return {wasOpen:false,isOpen:true,bodyVisible:true};
      });
      await reportCheck(model,width,names[model],async()=>{ready();return variantSpecific(model,page);});
      diagnostics.push({model,width,blocked,pageErrors,httpErrors});
      await context.close();
    }
  } catch(e) {
    diagnostics.push({setupOrRunnerError:e.message}); process.exitCode=1;
  } finally{
    if(browser)await browser.close();
    await new Promise(r=>server.close(r));
    assert(results.length<=24);
    const pass=results.filter(x=>x.status==='PASS').length;
    const fail=results.filter(x=>x.status==='FAIL').length;
    const notRun=24-results.length;
    const original=bytesByPath.get('refinement-browser-checks.txt').toString('utf8').trim().split('\n');
    const originalNames=original.map(x=>x.trim().replace(/ OK$/,''));
    const reachedNames=results.map(x=>x.model+' '+x.width+'px / '+x.name);
    const coversSameLabels=JSON.stringify(originalNames)===JSON.stringify(reachedNames);
    fs.writeFileSync(DEST,JSON.stringify({classification:'Retrospective replay of published assertion labels, with newly written test procedures',fixtureCommit:manifest.commit,checkedAtUTC:now,environment,verifiedFixtureFiles:bytesByPath.size,pass,fail,notRun,coversSameLabels,results,diagnostics},null,2)+'\n');
    console.log({pass,fail,notRun,coversSameLabels,report:path.basename(DEST)});
    if(fail||notRun||!coversSameLabels)process.exitCode=1;
  }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
