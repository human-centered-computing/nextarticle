import { mkdir, readFile, realpath, lstat, rename, rm, writeFile } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import { join, resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const version = /^[1-9]\d*(?:\.\d+){0,2}$/;
const digest = /^[a-f0-9]{64}$/;
const languages = new Set(['en','tr','de','ar','ku','es','ja','zh-CN','fr','ru']);
const direction = lang => lang === 'ar' ? 'rtl' : 'ltr';
const esc = str => str.replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const ok = (condition, message) => { if (!condition) throw Error(message); };
const shape = (x, keys, label) => ok(x && typeof x === 'object' && !Array.isArray(x)
  && Object.keys(x).length === keys.length && keys.every(k => Object.hasOwn(x, k)), `Invalid fields: ${label}`);
const list = (x, limit, label, min = 0) => ok(Array.isArray(x) && x.length >= min && x.length <= limit, `Invalid list: ${label}`);
const str = (s, limit, label) => ok(typeof s === 'string' && s.trim() && s.length <= limit && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(s), `Invalid text: ${label}`);
const match = (s, re, label) => ok(typeof s === 'string' && s.length <= 100 && re.exec(s)?.[0] === s, `Invalid ${label}`);
function date(s, label) {
  match(s, /^\d{4}-\d\d-\d\d$/, label);
  const d = new Date(s + 'T00:00:00Z');
  ok(!Number.isNaN(+d) && d.toISOString().slice(0, 10) === s, `Invalid date: ${label}`);
}
function https(s, label) {
  str(s, 2048, label);
  let u;
  try { u = new URL(s); } catch { throw Error(`Invalid URL: ${label}`); }
  ok(u.protocol === 'https:' && !u.username && !u.password && u.hostname.includes('.')
    && !u.hostname.endsWith('.localhost') && !u.hostname.endsWith('.local'), `Expected public HTTPS URL: ${label}`);
}
async function file(path, dir, limit) {
  const s = await lstat(path);
  ok(s.isFile() && s.size <= limit && await realpath(path) === path && dirname(path) === dir, 'Expected regular designated source file');
  return readFile(path);
}
function article(data, release) {
  shape(data, ['id','version','language','title','authors','abstract','sections','references'], 'article');
  ok(data.id === release.id && data.version === release.version, 'Article identity/version mismatch');
  ok(languages.has(data.language), 'Unsupported or missing article language');
  str(data.title, 240, 'title');
  str(data.abstract, 5000, 'abstract');
  list(data.authors, 50, 'authors', 1);
  for (const author of data.authors) {
    shape(author, ['name','affiliation'], 'author');
    str(author.name, 160, 'author name');
    if (author.affiliation !== '') str(author.affiliation, 300, 'affiliation');
  }
  list(data.sections, 60, 'article sections', 1);
  for (const section of data.sections) {
    shape(section, ['title','paragraphs'], 'section');
    str(section.title, 160, 'section title');
    list(section.paragraphs, 150, 'paragraphs', 1);
    for (const paragraph of section.paragraphs) str(paragraph, 35000, 'paragraph');
  }
  list(data.references, 300, 'references');
  for (const reference of data.references) {
    shape(reference, ['citation','url'], 'reference');
    str(reference.citation, 1200, 'citation');
    https(reference.url, 'reference');
  }
  return { ...data, releasedOn: release.releasedOn, approval: release.approval };
}
async function load(src) {
  ok(await realpath(src) === src && (await lstat(src)).isDirectory(), 'Invalid release source directory');
  const registry = JSON.parse(await file(join(src,'releases.json'), src, 1_000_000));
  shape(registry, ['releases'], 'public registry');
  list(registry.releases, 1000, 'releases');
  const keys = new Set();
  const records = [];
  for (const r of registry.releases) {
    shape(r, ['id','version','releasedOn','status','sha256','approval'], 'release designation');
    match(r.id, slug, 'article identifier');
    match(r.version, version, 'article version');
    date(r.releasedOn, 'release');
    ok(r.status === 'published', 'Only explicitly published revisions may be designated');
    match(r.sha256, digest, 'SHA-256');
    shape(r.approval, ['review','publication'], 'public approval links');
    https(r.approval.review, 'record of independent human review');
    https(r.approval.publication, 'record of human publication authorization');
    ok(r.approval.review !== r.approval.publication, 'Review and publication authorization must be designated separately');
    const key = `${r.id}@${r.version}`;
    ok(!keys.has(key), 'Duplicate article revision');
    keys.add(key);
    const raw = await file(join(src,`${key}.json`), src, 1_000_000);
    ok(createHash('sha256').update(raw).digest('hex') === r.sha256, 'Designated source does not match approved bytes');
    records.push(article(JSON.parse(raw), r));
  }
  return records.sort((a,b) => b.releasedOn.localeCompare(a.releasedOn) || b.version.localeCompare(a.version,'en',{numeric:true}) || a.id.localeCompare(b.id));
}
const href = (a, prefix = '') => `${prefix}articles/${a.id}/${a.version}/`;
const page = (title, prefix, body, lang = 'en') => `<!doctype html>
<html lang="${lang}" dir="${direction(lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; base-uri 'none'; form-action 'none'"><title>${esc(title)} | NextArticle</title><link rel="stylesheet" href="${prefix}assets/site.css"></head>
<body><a class="skip" href="#content" lang="en" dir="ltr">Skip to content</a><header><nav class="frame" lang="en" dir="ltr" aria-label="Primary"><a class="brand" href="${prefix || './'}">Next<span>Article</span></a><span class="nav-meta">Public research library</span></nav></header><main class="frame" id="content">${body}</main><footer class="frame" lang="en" dir="ltr">NextArticle <span>Human-led research · Public editions only</span></footer></body></html>\n`;
const chip = '<span class="badge" lang="en" dir="ltr">Published on NextArticle</span>';
const nameList = (a) => esc(a.authors.map(x => x.name).join(', '));
const link = (url, name) => `<a href="${esc(url)}">${esc(name)}</a>`;
const listing = (all) => {
  const latest = [...new Map([...all].reverse().map(a => [a.id,a])).values()].sort((a,b) => b.releasedOn.localeCompare(a.releasedOn) || a.id.localeCompare(b.id));
  return page('Published articles','',`<section class="hero"><p class="eyebrow">OPEN RESEARCH</p><h1>Published articles</h1><p>Read human-authorized editions, trace their sources, and see what changed between versions.</p></section><section aria-labelledby="browse"><div class="section-head"><h2 id="browse">Article catalog</h2><span>${latest.length} ${latest.length === 1 ? 'article' : 'articles'}</span></div>${latest.length
    ? `<ol class="catalog">${latest.map(a => `<li><article>${chip}<h3 lang="${a.language}" dir="${direction(a.language)}"><a href="${href(a)}">${esc(a.title)}</a></h3><p class="meta"><bdi lang="${a.language}">${nameList(a)}</bdi> · <time datetime="${a.releasedOn}">${a.releasedOn}</time> · Version ${a.version}</p><p class="summary" lang="${a.language}" dir="${direction(a.language)}">${esc(a.abstract.length > 520 ? a.abstract.slice(0,520).trim() + '…' : a.abstract)}</p></article></li>`).join('')}</ol>`
    : '<div class="empty"><h3>No articles published yet</h3><p>Only explicitly authorized public editions will appear here. Manuscripts and review materials are not shown.</p></div>'}</section>`);
};
function detail(a, records) {
  const prefix = '../../../';
  const citation = `${a.authors.map(x => x.name).join('; ')} (${a.releasedOn.slice(0,4)}). ${a.title}. NextArticle, v${a.version}.`;
  return page(a.title,prefix,`<p class="breadcrumb" lang="en" dir="ltr"><a href="${prefix}">← All published articles</a></p><article class="paper"><div class="paper-head">${chip}<h1>${esc(a.title)}</h1><p class="meta"><time datetime="${a.releasedOn}">${a.releasedOn}</time> · <span lang="en">Version</span> ${a.version}</p><ul class="authors">${a.authors.map(x => `<li>${esc(x.name)}${x.affiliation ? ` <span>${esc(x.affiliation)}</span>` : ''}</li>`).join('')}</ul></div>
<div class="columns"><div class="reading"><section aria-labelledby="abstract"><h2 id="abstract" lang="en">Abstract</h2><p>${esc(a.abstract)}</p></section>${a.sections.map(s => `<section><h2>${esc(s.title)}</h2>${s.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`).join('')}<section aria-labelledby="references"><h2 id="references" lang="en">References</h2>${a.references.length ? `<ol class="references">${a.references.map(r=>`<li>${link(r.url,r.citation)}</li>`).join('')}</ol>`: '<p lang="en">No references are listed for this edition.</p>'}</section></div>
<aside lang="en" dir="ltr"><section><h2>Cite this edition</h2><p lang="${a.language}" dir="${direction(a.language)}">${esc(citation)}</p><p><a href="./">Permanent version link</a></p></section><section><h2>Public versions</h2><ul>${records.filter(b=>b.id===a.id).map(b=>`<li>${a.version===b.version ? `<span aria-current="page">Version ${b.version}</span>` : `<a href="${href(b,prefix)}">Version ${b.version}</a>`} <span class="version-date">· ${b.releasedOn}</span></li>`).join('')}</ul></section><section><h2>Release records</h2><ul><li>${link(a.approval.review,'Independent review record')}</li><li>${link(a.approval.publication,'Human publication authorization')}</li></ul><small>NextArticle publication is not a claim of journal acceptance.</small></section></aside></div></article>`,a.language);
}
export async function generate(src, output) {
  const records = await load(src);
  const css = await readFile(join(root,'src/site.css'));
  const previous = await lstat(output).catch(e => { if (e.code !== 'ENOENT') throw e; });
  if (previous) {
    ok(previous.isDirectory() && !previous.isSymbolicLink(), 'Refusing to replace non-site output');
    ok((await readFile(join(output,'.nextarticle-build'), 'utf8').catch(() => '')) === 'NextArticle generated output\n', 'Refusing to replace unknown output');
  }
  const tmp = join(dirname(output), `.${basename(output)}-${process.pid}-${randomUUID()}`);
  await mkdir(tmp, { recursive: false });
  try {
    async function put(rel, data) {
      const p = join(tmp,rel);
      await mkdir(dirname(p),{recursive:true});
      await writeFile(p,data);
    }
    await put('assets/site.css',css);
    await put('index.html',listing(records));
    for (const a of records) await put(href(a)+'index.html',detail(a,records));
    await put('.nextarticle-build','NextArticle generated output\n');
    if (previous) await rm(output,{recursive:true});
    await rename(tmp,output);
  } finally { await rm(tmp,{recursive:true,force:true}); }
  return records.length;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    ok(process.argv.length === 2, 'Production entry point accepts no overrides');
    const count = await generate(join(root,'public'), join(root,'dist'));
    console.log(`Built ${count} explicitly published public revision(s) in website/dist.`);
  } catch(e) { console.error('NextArticle build rejected: ' + e.message); process.exitCode = 1; }
}
