'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),http=require('node:http'),os=require('node:os'),assert=require('node:assert/strict');
const root=process.env.FIXTURE_ROOT||__dirname;
const pwroot=process.env.PLAYWRIGHT_MODULE||'playwright';
const {chromium}=require(pwroot);
const manifests=[['baseline',path.join(root,'baseline')],['variants',root]];
const files=new Map(), pins={};
for(const [alias,folder] of manifests){
 const mf=JSON.parse(fs.readFileSync(path.join(folder,'fixture-manifest.json')));
 pins[alias]=mf.commit;
 for(const r of mf.files){
  const b=fs.readFileSync(path.join(folder,'fixtures',r.path));
  assert.equal(crypto.createHash('sha256').update(b).digest('hex'),r.sha256,r.path);
  files.set('/'+alias+'/'+r.path,b);
 }
}
const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.txt':'text/plain'};
const server=http.createServer((req,res)=>{let name=new URL(req.url,'http://localhost').pathname;const b=files.get(name);if(!b){res.writeHead(404);return res.end();}res.writeHead(200,{'Content-Type':(mime[path.extname(name)]||'text/plain')+'; charset=utf-8'});res.end(b);});
const settings={widths:[390,1440],models:['baseline','chatgpt','claude','codex','gemini'],target:'NextLife'};
(async()=>{await new Promise((rs,rj)=>server.once('error',rj).listen(0,'127.0.0.1',rs));const origin='http://127.0.0.1:'+server.address().port;const results=[];let browser;
try{browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
for(const name of settings.models)for(const width of settings.widths){
 const c=await browser.newContext({viewport:{width,height:900},locale:'en-US',serviceWorkers:'block'});
 await c.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const p=await c.newPage();p.setDefaultTimeout(6500);
 const report=async(label,f)=>{try{results.push({name,width,label,status:'PASS',observed:await f()});}catch(e){results.push({name,width,label,status:'FAIL',diagnostic:e.message.replaceAll(origin,'[loopback]')});}};
 const mount=()=>p.waitForFunction(()=>document.getElementById('app').getAttribute('aria-busy')==='false');
 const capture=()=>p.evaluate(()=>({scenario:document.querySelector('#case-select').value, stamp:document.querySelector('.casebox p').textContent.trim(),field:[...document.querySelectorAll('#stage .field')].filter(e=>['Record owner','Decision owner','Permission','Appeal option'].includes(e.querySelector('strong')?.textContent.trim())).map(e=>e.textContent.trim())}));
 try {
 await p.goto(origin+(name==='baseline'?'/baseline/r18-workspaces':'/variants/'+name+'/improved/r18-workspaces')+'/index.html#NextLife');
 await mount();
 await report('simple-to-detailed preserves synthetic case, revision and displayed role/appeal',async()=>{await p.locator('#simple').click();const a=await capture();await p.locator('#detailed').click();const b=await capture();assert.equal(a.field.length,4);for(const label of ['Record owner','Decision owner','Permission','Appeal option'])assert(a.field.some(t=>t.startsWith(label)));assert.deepEqual(a,b);return a;});
 await report('selected synthetic case and displayed fields persist after reload',async()=>{const sel=p.locator('#case-select');const options=await sel.locator('option').evaluateAll(es=>es.map(e=>e.value));const start=await sel.inputValue();const next=options.find(k=>k!==start);assert(next);await sel.selectOption(next);const a=await capture();await p.reload();await mount();const b=await capture();assert.equal(a.scenario,next);assert.deepEqual(a,b);return a;});
 await report('denied demo condition shows no-transfer preview text',async()=>{await p.locator('#connection-scenario').selectOption('denied');await p.getByRole('button',{name:'Try the connection',exact:true}).click();const t=(await p.locator('output.connection-result').innerText()).trim();assert.match(t,/Access denied; no data was transferred\./);return t;});
 } catch(e) {for(const label of ['case/mode','reload','denied demo']) results.push({name,width,label,status:'NOT_RUN',diagnostic:e.message.replaceAll(origin,'[loopback]')});}
 await c.close();
}
const report={at:new Date().toISOString(),pins,settings,files:files.size,runtime:{node:process.version,browser:browser.version(),platform:os.platform(),arch:process.arch},scope:'Same author-associated local UI regression probes across five pinned artifacts; synthetic text and visible state only; no production access control, service call, user or assistive technology tested.',results};
fs.writeFileSync(process.env.REPORT||path.join(__dirname,'symmetric-preview-results.json'),JSON.stringify(report,null,2)+'\n');
console.log(Object.fromEntries(['PASS','FAIL','NOT_RUN'].map(k=>[k,results.filter(r=>r.status===k).length])));
if(results.some(r=>r.status!=='PASS'))process.exitCode=1;
}finally{await browser?.close();server.close();}})().catch(e=>{console.error(e);process.exitCode=1});
