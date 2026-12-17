'use strict';
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const http=require('node:http');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const manifest=require('./fixture-manifest.json');
const load=p=>process.env.PLAYWRIGHT_MODULE ? require(path.resolve(process.env.PLAYWRIGHT_MODULE,p)) : require('playwright'+(p?'/'+p:''));
const {chromium}=load('');
const playwright=load('package.json').version;
const sha=(kind,value)=>crypto.createHash(kind).update(value).digest('hex');
const files=new Map(manifest.files.map(r=>{
 const bytes=fs.readFileSync(path.join(__dirname,'fixtures',r.path));
 assert.equal(bytes.length,r.bytes,r.path);
 assert.equal(sha('sha1',Buffer.concat([Buffer.from('blob '+bytes.length+'\0'),bytes])),r.gitBlob,r.path);
 assert.equal(sha('sha256',bytes),r.sha256,r.path);
 return [r.path,bytes];
}));
const expected='75aeb3db2605e0308c8634aa4fa53caeb1f4ebfb';
assert.equal(manifest.commit,expected);
assert.equal(files.size,10);
const server=http.createServer((req,res)=>{
 const p=new URL(req.url,'http://127.0.0.1').pathname.slice(1);
 if(!files.has(p)){res.writeHead(404);res.end();return}
 const t={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8'}[path.extname(p)];
 res.writeHead(200,{'content-type':t,'cache-control':'no-store','x-content-type-options':'nosniff'});
 res.end(files.get(p));
});
const names={chatgpt:'three separate sample outcomes',codex:'summary in both modes',gemini:'mounted result and retained focus',claude:'search by purpose and reset'};
async function probe(model,page){
 if(model==='chatgpt'){
  const expectedIds=['EX-VOICE-01','EX-SUPPORT-01','EX-PROJECT-01'];
  const patterns=[/shorter queue does not show that access improved/i,/badge now match the unread list after refresh/i,/agree on a baseline before the pilot/i];
  const samples=[];
  for(const [i,flow] of ['voice','support','project'].entries()){
   await page.locator('[data-flow='+flow+']').click();
   await page.locator('#trial-fill').click();
   await page.locator('#trial-form button[type=submit]').click();
   const out=page.locator('#trial-output');
   await out.waitFor({state:'visible'});
   const heading=(await out.locator('strong').innerText()).trim();
   const qs=await out.getByText(/Before calling this resolved:/).allTextContents();
   samples.push({flow,heading,correctId:heading.includes(expectedIds[i]),questions:qs.map(q=>q.trim()),matchesExpectedQuestion:qs.length===1&&patterns[i].test(qs[0])});
  }
  return {pass:samples.every(x=>x.correctId&&x.matchesExpectedQuestion)&&new Set(samples.flatMap(x=>x.questions)).size===3,samples};
 }
 if(model==='codex'){
  const capture=async mode=>{
   await page.locator('#'+mode).click();
   const hero=page.locator('#stage .hero .analysis-summary');
   const count=await hero.count();
   return {hero:count===1&&await hero.isVisible()?(await hero.innerText()).trim():null,footer:(await page.locator('#analysis-summary').innerText()).trim()};
  };
  const simple=await capture('simple'), detailed=await capture('detailed');
  return {pass:typeof simple.hero==='string'&&simple.hero.length>10&&simple.hero===detailed.hero,simple,detailed};
 }
 if(model==='gemini'){
  const output=page.locator('output.connection-result');
  const node=await output.elementHandle();
  const ariaLive=await node.getAttribute('aria-live'),ariaAtomic=await node.getAttribute('aria-atomic');
  const initial=await node.evaluate(el=>({text:el.textContent.trim(),hidden:el.hidden}));
  const trigger=page.getByRole('button',{name:'Try the connection',exact:true});
  await trigger.focus();await page.keyboard.press('Enter');
  const after=await output.innerText();
  const sameOutputNode=await node.evaluate(el=>el===document.querySelector('output.connection-result')&&el.isConnected);
  const triggerFocusRetained=await trigger.evaluate(el=>el===document.activeElement);
  return {pass:ariaLive==='polite'&&ariaAtomic==='true'&&initial.text===''&&!initial.hidden&&/Handoff previewed; no real record was sent/.test(after)&&sameOutputNode&&triggerFocusRetained,ariaLive,ariaAtomic,initial,after,sameOutputNode,triggerFocusRetained};
 }
 if(model==='claude'){
  const search=page.locator('#search'),list=page.locator('#module-list [data-module]');
  const phrase='stops transfers';
  const copy=JSON.parse(files.get('r18-workspaces/locales/en/module-copy.json'));
  const catalog=JSON.parse(files.get('r18-workspaces/locales/en/catalog.json'));
  const shield=catalog.items.find(x=>x.name==='NextShield');
  const containsInSummary=copy.summaries.NextShield.includes(phrase);
  const containsInNameOrTitle=(shield.name+' '+shield.design.title).toLowerCase().includes(phrase);
  const hits=()=>list.evaluateAll(v=>v.map(el=>el.dataset.module));
  await search.fill(phrase);
  const filtered=await hits();
  await search.fill('');
  const restored=await list.count();
  await search.fill('NextShield');
  const nameControl=await hits();
  await search.fill('');
  return {pass:containsInSummary&&!containsInNameOrTitle&&filtered.length===1&&filtered[0]==='NextShield'&&restored===66,phrase,containsInSummary,containsInNameOrTitle,filtered,restored,nameControl};
 }
 throw Error('Unexpected probe');
}
async function main(){
 await new Promise((res,rej)=>server.once('error',rej).listen(0,'127.0.0.1',res));
 const origin='http://127.0.0.1:'+server.address().port;
 const runAt=new Date().toISOString();
 const environment={node:process.version,playwright,os:os.type(),osRelease:os.release(),arch:process.arch,headless:true,locale:'en-US',viewportHeight:900,deviceScaleFactor:1,browser:process.env.CHROME_PATH?'External Chromium-family executable':'Playwright bundled Chromium'};
 const results=[];
 const diagnostics=[];
 let browser;
 try{
  browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
  environment.browserVersion=browser.version();
  for(const [model,name] of Object.entries(names)) for(const width of [390,1440]){
   const c=await browser.newContext({viewport:{width,height:900},locale:'en-US',deviceScaleFactor:1,serviceWorkers:'block'});
   const blocked=[],errors=[],httpErrors=[];
   await c.route('**/*',r=>{
    if(new URL(r.request().url()).origin===origin)return r.continue();
    blocked.push(r.request().url());return r.abort();
   });
   const p=await c.newPage();p.setDefaultTimeout(4500);
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',res=>{if(res.status()>=400)httpErrors.push({status:res.status(),url:res.url().replace(origin,'[loopback]')})});
   let observations=null, readiness=null, note=null, disposition='NOT_RUN';
   try{
    const initial=await p.goto(origin+'/r18-workspaces/index.html#NextLife');
    assert.equal(initial.status(),200);
    await p.waitForFunction(()=>document.getElementById('app').getAttribute('aria-busy')==='false');
    const count=await p.locator('#module-list [data-module]').count();
    const lang=await p.locator('html').getAttribute('lang');
    const initiallyOpen=await p.locator('#analysis-details').evaluate(x=>x.open);
    await p.locator('#detailed').click();
    const detailedOpens=await p.locator('#analysis-details').evaluate(x=>x.open)&&await p.locator('#analysis-body').isVisible();
    readiness={count,lang,initiallyOpen,detailedOpens};
    assert.deepEqual(readiness,{count:66,lang:'en',initiallyOpen:false,detailedOpens:true});
    try{
     observations=await probe(model,p);
     disposition=observations.pass?'PASS':'FAIL';
    }catch(e){note='Probe could not complete: '+e.message;}
   }catch(e){note='Fixture initialization failed: '+e.message;}
   results.push({variantCriterion:model,width,name,readiness,disposition,observations,note});
   diagnostics.push({variantCriterion:model,width,blocked,errors,httpErrors});
   console.log('human baseline /',model,width+'px /',name,disposition,note||'');
   await c.close();
  }
 }catch(e){diagnostics.push({setupError:e.message});}
 finally{
  if(browser)await browser.close();
  await new Promise(r=>server.close(r));
  const counts={pass:results.filter(r=>r.disposition==='PASS').length,fail:results.filter(r=>r.disposition==='FAIL').length,notRun:8-results.filter(r=>r.disposition!=='NOT_RUN').length};
  console.log(JSON.stringify(counts));
  // An observed baseline nonmatch is expected information, not a harness failure.
  if(counts.notRun)process.exitCode=1;
  fs.writeFileSync(path.resolve(process.env.REPORT||path.join(__dirname,'baseline-results.json')),JSON.stringify({classification:'Retrospective behavioral comparator; separate from the 24 refined-artifact checks',baselineCommit:expected,comparisonProtocolScriptSha256:sha('sha256',fs.readFileSync(path.join(__dirname,'..','reproduce-r18.cjs'))),runAt,environment,counts,results,diagnostics},null,2)+'\n');
 }
}
main().catch(e=>{console.error(e);process.exitCode=1});
