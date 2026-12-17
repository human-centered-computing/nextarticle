import base64, pathlib, json, re, unicodedata, hashlib, sys
src = pathlib.Path(__file__).resolve().parents[1] / 'reproduction'
data = json.loads(pathlib.Path(sys.argv[1]).read_text())
terms = [("queue; waiting; enroll; registr; access; outcome; completion; delivery; proxy; NextResult; NextVoice","kuyruk; bekle; kayıt; erişim; sonuç; tamamla; teslim; gösterge"),("focus; keyboard; restore; connection; status; live region; announcement; aria-live; aria-atomic; hidden; safeguard; approval; appeal","odak; klavye; geri getir; bağlantı; durum; canlı bölge; duyur; gizle; koru; yetki; onay; itiraz"),("search; filter; catalog; purpose; role; summary; findability; NextShield; NextSearch","ara; filtre; katalog; amaç; rol; özet; bul; bulabilirlik"),("simple; detailed; mode; view; same; equivalent; purpose; placement; hero; heading; evidence; recourse","sade; ayrıntı; görünüm; aynı; değişmez; amaç; yerleşim; başlık; kanıt; itiraz")]
def fold(x):
    y=unicodedata.normalize('NFKC',x).replace('ı','i').casefold()
    return ''.join(c for c in unicodedata.normalize('NFD',y) if not unicodedata.combining(c))
compiled = [[(t,fold(t)) for group in pair for t in group.split('; ')] for pair in terms]
records = []
hits = []
def consume(meta,raw):
    if raw is None:
        records.append(dict(meta,status='retrieval gap: connector returned no file payload or blob'))
        return
    blob=hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()
    sha=hashlib.sha256(raw).hexdigest()
    assert blob == meta['blob'], (meta,blob)
    assert meta.get('sha256',sha)==sha,(meta,sha)
    lines=raw.decode('utf-8').splitlines()
    records.append(dict(meta,sha256=sha,bytes=len(raw),lines=len(lines),status='full bytes verified and searched'))
    for i,line in enumerate(lines,1):
        if not line.strip(): continue
        x=fold(line)
        for n, ts in enumerate(compiled,1):
            m=[t for t,ft in ts if ft in x]
            if m: hits.append(dict(trace=f'TR{n:02}',tier=meta['tier'],path=meta['path'],line=i,matched=m,text=line))
def connector(item):
    selected={k:v for k,v in item.items() if k not in ('base64','error')}
    consume(selected,base64.b64decode(item['base64']) if item.get('base64') else None)
for x in data[:-1]: connector(x)
for root in [src/'baseline',src]:
    mf=json.loads((root/'fixture-manifest.json').read_text())
    for e in mf['files']:
        if e['path'].endswith('/refinement-browser-checks.txt') or e['path']=='refinement-browser-checks.txt': continue
        file=root/'fixtures'/e['path']
        meta=dict(tier=3,commit=mf['commit'],path=mf['prefix']+'/'+e['path'],blob=e['gitBlob'],sha256=e['sha256'],origin='manifest fixture')
        if file.exists(): consume(meta,file.read_bytes())
        else: records.append(dict(meta,status='retrieval gap: manifest fixture absent locally'))
connector(data[-1])
for name,obj in [('bounded-source-inventory.json', dict(terms=terms,records=records)),('bounded-source-hits.json',hits)]:
    pathlib.Path(name).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
from collections import Counter
print(Counter((r['tier'],r['status']) for r in records))
print(Counter((h['tier'],h['trace']) for h in hits))
