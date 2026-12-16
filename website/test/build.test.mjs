import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile, mkdir, rm, readdir, symlink, stat, realpath } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { generate } from '../src/build.mjs';

const fixture = JSON.parse(await readFile(new URL('./fixtures/synthetic-article.json', import.meta.url)));
const approved = {
  id: fixture.id, version: fixture.version, status: 'published', releasedOn:'2026-01-15',
  approval: {
    review: 'https://example.org/pretend-review',
    publication: 'https://example.org/pretend-publication'
  },
};
const hash = s => createHash('sha256').update(s).digest('hex');

async function dirs(t) {
  const p = await mkdtemp(join(await realpath(tmpdir()), 'nextarticle-test-'));
  t.after(() => rm(p, { recursive:true,force:true }));
  const src=join(p,'public'), dst=join(p,'site');
  await mkdir(src);
  return {p,src,dst};
}
async function record(src,release=approved,source=fixture) {
  const s=JSON.stringify(source);
  const r={...release,sha256:hash(s)};
  await writeFile(join(src,`${r.id}@${r.version}.json`),s);
  return r;
}
const index = dir => readFile(join(dir, 'index.html'),'utf8');

test('production input is empty, with explicit empty state and no sample or research material', async t => {
  const {dst} = await dirs(t);
  const src=fileURLToPath(new URL('../public',import.meta.url));
  assert.equal(await generate(src,dst),0);
  assert.match(await index(dst),/No articles published yet/);
  assert.deepEqual((await readdir(dst)).sort(),['.nextarticle-build','assets','index.html']);
  assert.doesNotMatch(await index(dst),/NH-001|SYNTHETIC TEST FIXTURE/);
});

test('renders latest listing, each version, metadata, references and separate approval links; no unrelated source', async t => {
  const {p,src,dst}=await dirs(t);
  await mkdir(join(p,'Research'));
  await writeFile(join(p,'Research','PRIVATE.md'),'PRIVATE-NEVER-PUBLISH');
  await writeFile(join(src,'unlisted.json'),'UNLISTED-NEVER-PUBLISH');
  const second=await record(src);
  const first=await record(src,{...approved,version:'1',releasedOn:'2026-01-01'},{...fixture,version:'1'});
  await writeFile(join(src,'releases.json'),JSON.stringify({releases:[first,second]}));
  assert.equal(await generate(src,dst),2);
  const home=await index(dst);
  assert.match(home,/articles\/fixture-not-research\/2\//);
  assert.doesNotMatch(home,/articles\/fixture-not-research\/1\//);
  const v2=await index(join(dst,'articles',fixture.id,'2'));
  assert.match(v2,/Example Person \(Fictional\)/);
  assert.match(v2,/Example Institution \(Fictional\)/);
  assert.match(v2,/Abstract/);
  assert.match(v2,/Cite this edition/);
  assert.match(v2,/datetime="2026-01-15"/);
  assert.match(v2,/href="https:\/\/example\.org\/reference"/);
  assert.match(v2,/pretend-review/);
  assert.match(v2,/pretend-publication/);
  assert.match(v2,/\.\.\/\.\.\/\.\.\/articles\/fixture-not-research\/1\//);
  assert.match(v2,/aria-current="page">Version 2/);
  assert.match(v2,/\.\.\/\.\.\/\.\.\/assets\/site\.css/);
  assert.doesNotMatch(home+v2,/PRIVATE-NEVER-PUBLISH|UNLISTED-NEVER-PUBLISH/);
  await assert.rejects(stat(join(dst,'unlisted.json')), {code:'ENOENT'});
  await assert.rejects(stat(join(dst,'Research')), {code:'ENOENT'});
});

test('explicit draft/private statuses and forged extra source pointer fail closed', async t => {
  for (const patch of [{status:'draft'},{status:'private'},{file:'../Research/private.json'}, {approval:{review:'https://example.org/review',publication:''}}]) {
    const {src,dst}=await dirs(t);
    const r=await record(src);
    await writeFile(join(src,'releases.json'),JSON.stringify({releases:[{...r,...patch}]}));
    await assert.rejects(generate(src,dst));
    await assert.rejects(stat(dst),{code:'ENOENT'});
  }
});

test('modified approved bytes, duplicate ID/version and symlink source fail closed', async t => {
  const {p,src,dst}=await dirs(t);
  const r=await record(src);
  const name=`${r.id}@${r.version}.json`;
  const s = JSON.stringify({releases:[r]});
  await writeFile(join(src,'releases.json'),s);
  await writeFile(join(src,name),'{}');
  await assert.rejects(generate(src,dst), /approved bytes/);
  await rm(join(src,name));
  await writeFile(join(p,name),JSON.stringify(fixture));
  await symlink(join(p,name),join(src,name));
  await assert.rejects(generate(src,dst), /regular designated/);
  await rm(join(src,name));
  await record(src);
  await writeFile(join(src,'releases.json'),JSON.stringify({releases:[r,r]}));
  await assert.rejects(generate(src,dst), /Duplicate/);
  await assert.rejects(stat(dst),{code:'ENOENT'});
});

test('escapes article prose and rejects arbitrary schemes or malformed publication dates', async t => {
  const {src,dst}=await dirs(t);
  const r=await record(src,approved,{...fixture,title:'<script>bad()</script>'});
  await writeFile(join(src,'releases.json'),JSON.stringify({releases:[r]}));
  await generate(src,dst);
  assert.match(await index(dst),/&lt;script&gt;bad\(\)&lt;\/script&gt;/);
  assert.doesNotMatch(await index(dst),/<script>/);
  const bad=await record(src,approved,{...fixture,references:[{citation:'malicious',url:'javascript:bad()'}]});
  await writeFile(join(src,'releases.json'),JSON.stringify({releases:[bad]}));
  await assert.rejects(generate(src,dst), /HTTPS/);
  await writeFile(join(src,'releases.json'),JSON.stringify({releases:[{...r,releasedOn:'2026-02-30'}]}));
  await assert.rejects(generate(src,dst), /Invalid date/);
});

test('published data is removed from output when no revisions are designated; refuse unknown output', async t => {
  const {src,dst}=await dirs(t);
  const r=await record(src);
  await writeFile(join(src,'releases.json'),JSON.stringify({releases:[r]}));
  await mkdir(dst);
  await assert.rejects(generate(src,dst),/unknown output/);
  await rm(dst,{recursive:true});
  await generate(src,dst);
  await writeFile(join(src,'releases.json'),'{"releases":[]}');
  await generate(src,dst);
  await assert.rejects(stat(join(dst,'articles')),{code:'ENOENT'});
  assert.match(await index(dst),/No articles published yet/);
});

test('Turkish and Arabic editions declare reading language and direction; reject unsupported language', async t => {
  const {src,dst}=await dirs(t);
  const tr=await record(src,{...approved,id:'fixture-turkish'},{...fixture,id:'fixture-turkish',language:'tr',title:'Yapay test — Makale değildir'});
  const ar=await record(src,{...approved,id:'fixture-arabic'},{...fixture,id:'fixture-arabic',language:'ar',title:'مثال اختباري — ليس بحثًا'});
  await writeFile(join(src,'releases.json'),JSON.stringify({releases:[tr,ar]}));
  assert.equal(await generate(src,dst),2);
  const home=await index(dst);
  assert.match(home, /<html lang="en" dir="ltr">/);
  assert.match(home, /<h3 lang="tr" dir="ltr">/);
  assert.match(home, /<h3 lang="ar" dir="rtl">/);
  const turkish=await index(join(dst,'articles','fixture-turkish','2'));
  assert.match(turkish, /<html lang="tr" dir="ltr">/);
  const arabic=await index(join(dst,'articles','fixture-arabic','2'));
  assert.match(arabic, /<html lang="ar" dir="rtl">/);
  assert.match(arabic, /<nav class="frame" lang="en" dir="ltr"/);
  assert.match(arabic, /<h2 id="abstract" lang="en">/);
  const invalid=await record(src,approved,{...fixture,language:'unsupported'});
  await writeFile(join(src,'releases.json'),JSON.stringify({releases:[invalid]}));
  await assert.rejects(generate(src,dst), /Unsupported or missing article language/);
  const {language,...missingLanguage}=fixture;
  const absent=await record(src,approved,missingLanguage);
  await writeFile(join(src,'releases.json'),JSON.stringify({releases:[absent]}));
  await assert.rejects(generate(src,dst),/Invalid fields: article/);
});
