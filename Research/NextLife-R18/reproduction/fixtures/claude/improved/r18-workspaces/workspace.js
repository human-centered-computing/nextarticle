(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const lang = document.documentElement.lang;
  const contentRoot = './locales/' + lang + '/';
  const groups = {
    workspace:'Workspace and design',
    'identity-and-control':'Identity and access',
    'data-and-knowledge':'Data and knowledge',
    'human-entry-and-participation':'People, support, and participation',
    'transformation-and-delivery':'Solutions and delivery',
    'ai-and-governance':'AI and governance',
    'evidence-impact-and-publication':'Evidence, impact, and publication',
    'domain-applications':'Domain applications'
  };
  const route = [
    ['NextVoice','Listen to people'],['NextSupport','Application support'],['NextDeveloper','Explore solutions'],
    ['NextRoadmap','Record the analysis'],['NextApproval','Human decision'],['NextProject','Authorized delivery'],
    ['NextCode','Code if needed'],['NextResult','Human impact']
  ];
  const cases = {
    kayit: { name:'Registration queue', id:'EX-0142', version:'r2', owner:'Person who filed the report', decision:'Authorized department lead', access:'No sharing permission', appeal:'Human support and appeals', report:'The queue got shorter, but we do not know what happened to the people who could not register.' },
    erisim: { name:'Restoring access', id:'EX-0148', version:'r3', owner:'Person who requested access', decision:'Authorized reviewer', access:'Review draft only', appeal:'Independent human review', report:'An access issue was reported; the fix has not yet been verified.' }
  };
  const el=(tag,cls,content)=>{
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(content!==undefined)n.textContent=content;
    return n;
  };
  const synthetic=(v)=>{
    const e=el('span',null,v);
    e.append(' ',el('strong','example','(Sample data)'));
    return e;
  };
  const idPart=(s)=>encodeURIComponent(s);
  const key='nextdesign.r18-preview.v1';
  const storage={
    get(){try{return JSON.parse(sessionStorage.getItem(key))||{}}catch{return {}}},
    set(x){try {sessionStorage.setItem(key,JSON.stringify(x));} catch {}}
  };
  const saved=storage.get();
  let variant=saved.variant==='detailed'?'detailed':'simple';
  let activeCase=Object.hasOwn(cases,saved.case)?saved.case:'kayit';
  let source, analysis, analysisCopy, list, byId, selected, links;
  const card=(heading,detail)=>{const a=el('section','card');a.append(el('h3',null,heading));if(detail)a.append(el('p',null,detail));return a;};
  const button=(caption,classes,callback)=>{
    const x=el('button',classes,caption);x.type='button';x.addEventListener('click',callback);return x;
  };
  const persist=()=>storage.set({variant,case:activeCase});
  const selectedId=()=>{try{return decodeURIComponent(location.hash.slice(1));}catch{return ''}};
  const go=(id)=>{if(id!==selected)location.hash=idPart(id)};
  const showDialog=(title,msg,rows=[])=>{
    const b=$('preview-body');
    b.replaceChildren(el('h2',null,title),el('p','muted',msg));
    for(const row of rows){const a=el('div','field');a.append(el('strong',null,row.label),synthetic(row.value));b.append(a);}
    const d=$('preview');if(!d.open)d.showModal();
  };
  const safeLink=(url,label)=>{
    const a=el('a',null,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
  };
  function searchKey(s){return s.toLocaleLowerCase(lang).normalize('NFD').replace(/\p{Diacritic}/gu,'').replaceAll(/[^a-z0-9]/g,'');}
  function renderList(){
    const qs=$('search').value.split(/\s+/).map(searchKey).filter(Boolean), fam=$('family').value;
    const ac=(typeof analysisCopy!=='undefined'&&analysisCopy)||{}, rl=ac.roles||{}, sm=ac.summaries||{};
    const existing=$('module-list'), selectedButton=existing.querySelector('[aria-current="page"]');
    let oldTop=existing.scrollTop;
    const filtered=list.filter(m=>{if(fam&&m.family!==fam)return false;if(!qs.length)return true;const h=searchKey([m.name,m.design.title,rl[m.name],sm[m.name]].filter(x=>typeof x==='string').join(' '));return qs.every(t=>h.includes(t));});
    $('match').textContent=filtered.length+' / '+list.length+' design views';
    existing.replaceChildren();
    if(!filtered.length)existing.append(el('p','muted','No modules match this filter.'));
    for(const m of filtered){
      const b=button('', 'module-button',()=>go(m.name));
      if(m.name===selected)b.setAttribute('aria-current','page');
      b.dataset.module=m.name;
      b.append(el('span','order',String(m.order).padStart(2,'0')),el('span',null,m.name));
      existing.append(b);
    }
    existing.scrollTop=oldTop;
    if(selectedButton&&document.activeElement===selectedButton)existing.querySelector('[aria-current="page"]')?.focus({preventScroll:true});
  }
  function updateRoute(){
    const root=$('route');root.replaceChildren();
    for(const [name,title] of route){
      const li=el('li'), a=el('a',null,title);
      a.href='#'+idPart(name);
      if(name===selected)a.setAttribute('aria-current','page');
      a.append(el('span',null,name));li.append(a);root.append(li);
    }
  }
  function caseMeta(){
    const c=cases[activeCase], box=el('div','casebox');
    const label=el('label',null,'Shared scenario ');label.htmlFor='case-select';label.append(el('strong','example','(Sample data)'));
    const sel=el('select','case-select');sel.id='case-select';
    Object.entries(cases).forEach(([k,v])=>{const option=el('option',null,v.name);option.value=k;sel.append(option)});
    sel.value=activeCase;
    sel.addEventListener('change',()=>{activeCase=sel.value;persist();renderStage();$('case-select')?.focus()});
    const id=el('p');id.append(synthetic(c.id+' · '+c.version));
    box.append(label,sel,id);return box;
  }
  function samples(d){
    const layout=d.layout;
    if(layout==='table'){
      const table=el('table','sample-table'),thead=el('thead'),tr=el('tr'),tbody=el('tbody');
      for(const v of ['Field','Preview value']){const h=el('th',null,v);h.scope='col';tr.append(h)}
      thead.append(tr);table.append(thead,tbody);
      for(const row of d.sample){const r=el('tr'),h=el('th',null,row.label),value=el('td');h.scope='row';value.append(synthetic(row.value));r.append(h,value);tbody.append(r)}
      return table;
    }
    const root=el('div',layout);root.dataset.layout=layout;
    for(const row of d.sample){const f=el('div','field');f.append(el('strong',null,row.label),synthetic(row.value));root.append(f)}
    return root;
  }
  function integrationCard(module, scenario) {
    const panel=card('How do these modules work together?', 'This preview uses sample data to demonstrate connection, permission, and revision rules. It is not a service test.');
    const relevant=links.filter(edge=>edge.from===module.name || edge.to===module.name);
    if(!relevant.length){panel.append(el('p','muted','The catalog does not define a verifiable connection for this view.'));return panel;}
    const select=el('select');select.id='connection-select';select.setAttribute('aria-label','Module connection');
    relevant.forEach((edge,i)=>select.append(new Option(edge.from+' → '+edge.to,String(i))));
    const kind=el('select');kind.id='connection-scenario';kind.setAttribute('aria-label','Sample connection condition');
    for(const [k,t] of [['ok','Authorized and current'],['denied','Unauthorized'],['scope','Another institution'],['stale','Outdated revision'],['private','Personal data, no special permission'],['pending','Recipient has not accepted']])kind.append(new Option(t,k));
    const rule=el('p','muted',relevant[0].rule);
    const output=el('output','connection-result');output.setAttribute('aria-live','polite'); output.hidden=true;
    const evaluate=()=>{
      const edge=relevant[Number(select.value)], situation=kind.value;
      const result=window.NextDesignIntegration.preview(edge,{caseId:scenario.id,currentRevision:scenario.version,
        requestedRevision:situation==='stale'?'r0':scenario.version,fromInstitution:'example-a',toInstitution:situation==='scope'?'example-b':'example-a',
        permitted:situation!=='denied',personal:situation==='private',specialPermission:false,receiverAccepted:situation!=='pending',
        protected:true,shieldAvailable:true,decisionType:'binding-group'});
      const messages={preview:'Handoff previewed; no real record was sent. '+(result.reference??''),denied:'Access denied; no data was transferred.',stale:'This revision is outdated; the prior approval was not reused.',private:'No special permission; personal data was not shared.',pending:'The recipient has not accepted; the sender’s record remains open.'};
      output.replaceChildren(synthetic(messages[result.state]??'The connection could not be previewed.'));output.hidden=false;
    };
    const clear=()=>{rule.textContent=relevant[Number(select.value)].rule;output.replaceChildren();output.hidden=true;};
    select.addEventListener('change',clear);kind.addEventListener('change',clear);
    const intro=el('div','connection-controls');intro.append(select,kind,button('Try the connection','secondary',evaluate));
    panel.classList.add('wide');panel.append(intro,rule,output);return panel;
  }
  function renderStage(){
    const m=byId.get(selected), d=m.design, c=cases[activeCase], stage=$('stage');
    $('crumb').textContent=m.name;
    $('simple').setAttribute('aria-pressed',String(variant==='simple'));
    $('detailed').setAttribute('aria-pressed',String(variant==='detailed'));
    stage.dataset.view=variant;
    const hero=el('section','hero'), description=el('div');
    const viewSummary=variant==='detailed'?'Detailed view · Functions, module handoffs, and acceptance criteria':'Simple view · Case summary and main action';
    const boundary=el('p','module-boundary');boundary.append(el('strong',null,'Scope and limits: '),document.createTextNode(m.boundary));
    description.append(el('div','view-summary',viewSummary),el('div','eyebrow',groups[m.family]||'Workspace'),el('h2',null,d.title),boundary);
    hero.append(description,caseMeta());
    const cards=el('div','cards');
    const sampleCard=card(m.name+' workspace','These fictional values illustrate what this module would show.');
    sampleCard.append(samples(d),button(d.action,'primary',()=>showDialog('Preview · '+m.name,'This is a design preview. You cannot submit, enable, or approve anything here.',d.sample)));
    const state=card('People and permissions','Simple and Detailed views show the same case, revision, and decision owner.');
    for(const [l,v] of [['Record owner',c.owner],['Decision owner',c.decision],['Permission',c.access],['Appeal option',c.appeal]]){
      const row=el('div','field');row.append(el('strong',null,l),synthetic(v));state.append(row);
    }
    const rights=el('div','rights');
    rights.append(button('Human support and appeals','secondary',()=>showDialog('Human support and appeals','Human support does not require opening a project. This preview sends no real appeal.',[{label:'Original report',value:c.report},{label:'Appeal option',value:c.appeal}])));state.append(rights);
    if(variant==='detailed'){
      const features=card('What does this module do?'), ul=el('ul');
      for(const f of m.functions)ul.append(el('li',null,f));
      features.append(ul);
      const handoff=card('Handoff and module boundary',m.handoff);
      if(m.contacts)handoff.append(el('p',null,'Main connections: '+m.contacts));
      const evidence=card('Evidence and revision','New evidence invalidates prior approval. The draft is kept. Delivery alone does not prove human impact.');
      evidence.classList.add('wide','gate');
      evidence.append(safeLink(source.source,'Round 17 module catalog ↗'),document.createTextNode(' · '),safeLink(source.decisions,'Design decisions and limits ↗'));
      const acceptance=card('Kabul testi',analysis.acceptance[m.name]);
      const details=el('section','cards detail-cards');
      details.setAttribute('aria-label','Module details');
      details.append(features,handoff,acceptance,evidence);
      cards.append(sampleCard,state,integrationCard(m,c));
      stage.replaceChildren(hero,details,cards);
    }else{
      cards.append(sampleCard,state,integrationCard(m,c));
      stage.replaceChildren(hero,cards);
    }
  }
  let readingAnalysis=false;
  const analysisName=m=>m.name+" · "+analysisCopy.roles[m.name];
  function renderModuleLinks(m){
    const directed=new Set(links.flatMap(edge=>edge.from===m.name?[edge.to]:edge.to===m.name?[edge.from]:[]));
    const otherModules=list.filter(x=>x!==m);
    const group=(modules,kind)=>{
      const ul=el('ul','analysis-module-links');ul.dataset.kind=kind;
      for(const item of modules){
        const li=el('li'),a=el('a',null,analysisName(item));a.href='#'+idPart(item.name);
        a.addEventListener('click',event=>{
          if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
          event.preventDefault();readingAnalysis=true;go(item.name);
        });
        li.append(a);ul.append(li);
      }
      return ul;
    };
    const div=el('div'),more=el('details','analysis-other-modules'),others=otherModules.filter(x=>!directed.has(x.name));
    if(m.name==='NextLife'){
      div.append(el('p',null,'NextLife is the core platform. All catalog modules are connected to this workspace; this does not establish that each one is active or verified.'));
      div.append(group(otherModules,'core'));
      return div;
    }
    div.append(group(otherModules.filter(x=>directed.has(x.name)),'direct'));
    more.append(el('summary',null,'Other modules ('+others.length+')'),group(others,'directory'));
    div.append(more);return div;
  }
  function syncAnalysisDetails(){
    $('analysis-details').open=variant==='detailed';
  }
  function renderAnalysis(m){
    const i=list.indexOf(m), dl=el('dl','analysis-facts');
    const functions=el('ul');
    m.functions.forEach(value=>functions.append(el('li',null,value)));
    const facts=[['What does it do?',functions],['Limits of responsibility',m.boundary],['Next step and handoff',m.handoff]];
    facts.push(['Related modules',renderModuleLinks(m)]);
    facts.push(['Acceptance criterion',analysis.acceptance[m.name]]);
    for(const [label,value] of facts){
      const dd=el('dd');dd.append(value);dl.append(el('dt',null,label),dd);
    }
    $('analysis-module').textContent=analysisName(m);
    $('analysis-summary').textContent=analysisCopy.summaries[m.name];
    syncAnalysisDetails();
    $('analysis-body').replaceChildren(dl);
    const sourceLink=$('analysis-source');
    const file=i<source.items.length?'R18-Design-Basis.tr.md':'additional-surfaces.tr.json';
    if(!document.documentElement.dataset.evidencePreview)sourceLink.href=new URL(file,sourceLink.href).href;
    $('analysis-position').textContent=(i+1)+' / '+list.length;
    for(const [id,label,neighbor] of [['analysis-prev','Previous',list[i-1]],['analysis-next','Next',list[i+1]]]){
      const control=$(id);
      control.disabled=!neighbor;
      control.textContent=neighbor?label+': '+neighbor.name:label;
    }
    $('analysis-footer').hidden=false;
    if(readingAnalysis){readingAnalysis=false;$('analysis-module').focus();}
  }
  function select(){
    const next=selectedId();
    selected=byId.has(next)?next:'NextDeveloper';
    const module=byId.get(selected), designLink=$('module-design-link');
    $('module-review-heading').textContent=module.name+' design review';
    designLink.href='#'+idPart(module.name);
    const designLabel=designLink.querySelector('strong');
    const nameParts=module.name.split(/(?<=[a-z])(?=[A-Z])/);
    designLabel.replaceChildren('3. '+nameParts[0]);
    for(const part of nameParts.slice(1))designLabel.append(el('wbr'),part);
    designLabel.append(' design');
    designLink.querySelector('span').textContent=module.design.title;
    $('module-review').hidden=false;
    renderList();updateRoute();renderStage();renderAnalysis(module);
  }
  const loadJson=(path)=>fetch(path,{credentials:'same-origin',cache:'no-cache'}).then(r=>{
    if(!r.ok)throw Error('Design record not found');return r.json();
  });
  Promise.all([loadJson(contentRoot+'catalog.json'),loadJson(contentRoot+'module-analysis.json'),loadJson(contentRoot+'module-copy.json')]).then(([data,details,copy])=>{
    if(data.items.length!==60||details.additional.length!==6)throw Error('Design coverage is incomplete');
    source=data;analysis=details;analysisCopy=copy;
    list=[...data.items,...details.additional.map((m,i)=>({...m,order:61+i}))];byId=new Map(list.map(m=>[m.name,m]));
    if(byId.size!==66||list.some(m=>!analysis.acceptance[m.name]||!analysisCopy.roles[m.name]||!analysisCopy.summaries[m.name]))throw Error('Acceptance coverage is incomplete');
    links=window.NextDesignIntegration.connections(list);
    $('family').append(new Option('All',''));
    Object.entries(groups).forEach(([k,v])=>$('family').append(new Option(v,k)));
    $('search').addEventListener('input',renderList);$('family').addEventListener('change',renderList);
    for(const mode of ['simple','detailed'])$(mode).addEventListener('click',()=>{variant=mode;persist();renderStage();syncAnalysisDetails()});
    document.querySelector('.skip-link').addEventListener('click',(event)=>{event.preventDefault();$('workspace').focus();});
    $('module-design-link').addEventListener('click',(event)=>{event.preventDefault();$('stage').focus();});
    for(const [id,offset] of [['analysis-prev',-1],['analysis-next',1]])$(id).addEventListener('click',()=>{
      const target=list[list.indexOf(byId.get(selected))+offset];
      if(target){readingAnalysis=true;go(target.name);}
    });
    const analysisDetails=$('analysis-details');
    analysisDetails.addEventListener('toggle',()=>{
      analysisDetails.querySelector('summary').textContent=analysisDetails.open?'Hide details':'Show details';
    });
    addEventListener('hashchange',select);
    select();
    for(const mode of ['simple','detailed'])$(mode).disabled=false;
    $('app').setAttribute('aria-busy','false');
  }).catch(()=>{
    $('app').setAttribute('aria-busy','false');
    $('stage').replaceChildren(el('p','example','The design catalog could not load. Try reopening the page.'));
  });
})();
