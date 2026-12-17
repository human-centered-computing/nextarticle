(() => {
  'use strict';
  if (!document.documentElement.dataset.evidencePreview && !['nextlife.localhost','localhost','127.0.0.1'].includes(location.hostname)) return;
  const root=document.getElementById('three-entry-trial');
  if (!root) return;
  const paths=[
    {id:'voice',module:'NextVoice',title:'Report a need or suggest an improvement',field:'What happened, in your own words?',fill:'The line got shorter, but I still could not register. I do not know why.',result:'Institutional feedback preview',ref:'EX-VOICE-01',next:'Your original words are preserved. Human review is a separate option. No support ticket or project is opened.'},
    {id:'support',module:'NextSupport',title:'Get help with an app',field:'What were you trying to do when the problem occurred?',fill:'NextNotify 1.4.2 · Chrome on macOS. I open Notifications → Unread, read a notification, then refresh the page. The list is empty, but the badge still shows 1. This happens every time. Expected: the badge updates when the notification leaves the unread list.',result:'App support ticket preview',ref:'EX-SUPPORT-01',next:'Technical help goes to app support. This trial creates no institutional decision or project.'},
    {id:'project',module:'NextProject',title:'Draft a project proposal',field:'Describe the scope and planned work',fill:'Project: Make campus maintenance requests easy to track.\nProblem: Issues go to different channels, and people cannot tell who is handling their request.\nScope: A six-week pilot in two buildings. Use one form, route requests to the authorized team, and let people track status and confirm closure. Purchasing and emergency response are excluded.\nPlan: Measure baseline times in weeks 1–2, test the form and workflow in week 3, and monitor the pilot in weeks 4–6 against the existing process.\nOwners: Facilities and two building leads.',impact:'Cut the median time to first response by 30% from baseline and verify that people can see the status of at least 90% of pilot requests.',result:'Project proposal preview',ref:'EX-PROJECT-01',next:'Human review is required. No tasks are assigned, implementation is not authorized, and no code repository is created.'}
  ];
  const reviewQuestions={
    voice:'Who still could not register after the queue got shorter? A shorter queue does not show that access improved.',
    support:'After a fix, repeat the same steps: does the badge now match the unread list after refresh?',
    project:'Agree on a baseline before the pilot, then check both response time and whether people can see the status of their requests.'
  };
  const dataCatalogue=[
    {id:'ND-WATER-01',name:'NextWater · Tank level',revision:'r2',date:'Dec 17, 2026',value:'62%',unit:'%',series:[58,62,66],allowed:true},
    {id:'ND-ENERGY-02',name:'NextEnergy · Daily production',revision:'r1',date:'Dec 17, 2026',value:'24 kWh',unit:'kWh',series:[21,24,27],allowed:true},
    {id:'ND-VOICE-04',name:'NextVoice · Feedback count by theme',revision:'r1',date:'Dec 17, 2026',value:'Registration access: 18 reports',unit:'reports/day',series:[5,6,7],allowed:true,note:'Aggregate counts only. No student statements or identities.'},
    {id:'ND-SUPPORT-05',name:'NextSupport · Release issue count',revision:'r2',date:'Dec 17, 2026',value:'Notification badge: 12 issue reports',unit:'reports/day',series:[3,4,5],allowed:true,note:'Issue category and count only. No support ticket contents.'},
    {id:'ND-CALL-06',name:'NextCall · Sample 15-minute call volumes',revision:'r1',date:'Dec 17, 2026',value:'30 calls over three intervals',unit:'calls/15 min',series:[8,10,12],allowed:true,note:'Aggregate 15-minute samples only. No audio, transcripts, or phone numbers.'},
    {id:'ND-VOTE-07',name:'NextVote · Aggregate participation summary',revision:'r1',date:'Dec 17, 2026',value:'72 votes over three rounds',unit:'votes/round',series:[21,24,27],allowed:true,note:'Aggregate participation only. No individual votes are disclosed. This count does not constitute an approval.'},
    {id:'ND-WATER-03',name:'NextWater · Restricted measurement',allowed:false},
    {id:'ND-PERSONAL-DEMO',classification:'personal',allowed:false}
  ];
  const state=new Map(paths.map(p=>[p.id,{text:'',impact:'',result:null,dataRefs:[]}]));
  let toolsOpen=false;
  const buttons=document.getElementById('trial-choices'),pane=document.getElementById('trial-pane');
  const make=(tag,txt,props={})=>Object.assign(document.createElement(tag),{textContent:txt},props);
  const label=(txt,id)=>make('label',txt,{htmlFor:id});
  const example=()=>make('span','(Sample data)',{className:'example'});
  let active=paths[0];
  function paint(p) {
    active=p;
    [...buttons.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.flow===p.id)));
    const d=state.get(p.id), form=make('form','',{className:'trial-form'}); form.id='trial-form';
    const original=make('textarea','',{id:'trial-text',required:true,maxLength:600,value:d.text,placeholder:'Fictional example only'});
    form.append(label(p.field,original.id),original);
    let impact;
    if(p.impact){impact=make('input','',{id:'trial-impact',required:true,maxLength:250,value:d.impact,placeholder:'Expected measurable benefit'});form.append(label('Expected benefit for people',impact.id),impact);}
    const actions=make('div','',{className:'trial-actions'});
    const fill=make('button','Fill in an example',{type:'button',className:'secondary',id:'trial-fill'});
    const run=make('button','Preview sample draft',{type:'submit',className:'primary'});
    const link=make('a',p.module+' design preview',{href:'#'+p.module,className:'trial-link'});
    actions.append(fill,run);form.append(actions,link);
    const output=make('section','',{className:'trial-output',id:'trial-output'}); output.setAttribute('aria-live','polite');
    function show(){
      output.replaceChildren();
      if(!d.result){output.hidden=true;return;}
      const title=make('strong',p.result+' · '+p.ref+' ');
      title.append(example());
      output.append(title,make('blockquote',d.result.text));
      if(p.impact)output.append(make('p','Expected benefit: '+d.result.impact));
      output.append(make('p',p.next),make('p','Before calling this resolved: '+reviewQuestions[p.id]));output.hidden=false;
    }
    const save=()=>{d.text=original.value;d.impact=impact?.value||'';d.result=null;show();};
    original.addEventListener('input',save);impact?.addEventListener('input',save);
    fill.addEventListener('click',()=>{original.value=p.fill;if(impact)impact.value=p.impact.replace(/^e\.g\. /,'');save();original.focus();});
    form.addEventListener('submit',e=>{
      e.preventDefault();
      if(!original.value.trim()){original.value='';original.reportValidity();return;}
      if(impact&&!impact.value.trim()){impact.value='';impact.reportValidity();return;}
      d.result={text:original.value,impact:impact?.value||''};show();
    });
    const tools=make('details','',{className:'trial-data',id:'trial-data-tools',open:toolsOpen});
    tools.addEventListener('toggle',()=>{toolsOpen=tools.open;});
    const summary=make('summary','Tools → Get data · NextData');
    const help=make('p','NextData displays sample records from source modules. Previewing or analyzing data does not add it to this workflow. ');
    const privacy=make('p','',{className:'trial-privacy-note'});
    privacy.append(make('strong','Personal data cannot be imported. Access to personal data requires special permission.'));
    help.append(example());
    const select=make('select','',{id:'trial-data-select'});
    select.append(new Option('Choose a data source',''));
    const visibleCatalogue=dataCatalogue.filter(row=>row.classification!=='personal');
    for(const row of visibleCatalogue)select.append(new Option(row.name,row.id));
    select.size=select.options.length;
    const preview=make('div','',{id:'trial-data-preview',className:'trial-data-preview'});
    preview.setAttribute('aria-live','polite');
    const refs=make('ul','',{id:'trial-data-refs',className:'trial-data-refs'});
    const renderRefs=()=>refs.replaceChildren(...d.dataRefs.map(ref=>{
      const li=make('li',ref.name+' · '+ref.id+' / '+ref.revision+' · '+ref.stage+' ');
      const remove=make('button','Remove',{type:'button',className:'secondary'});
      remove.addEventListener('click',()=>{d.dataRefs=d.dataRefs.filter(x=>x!==ref);renderRefs();renderData();select.focus();});
      li.append(remove);return li;
    }));
    const renderData=()=>{
      const item=visibleCatalogue.find(x=>x.id===select.value);
      preview.replaceChildren();
      if(!item)return;
      if(!item.allowed){preview.append(make('p','You do not have permission to read this sample record. Its contents are hidden.'));return;}
      const value=make('p',item.value+' · '+item.id+' · '+item.revision+' · '+item.date+' ');value.append(example());
      preview.append(value);
      if(item.note)preview.append(make('p',item.note));
      const add=make('button','Attach reference to this step',{type:'button',className:'secondary',id:'trial-data-add',disabled:d.dataRefs.some(x=>x.id===item.id&&x.stage===(d.result?'Result preview':'Draft'))});
      add.addEventListener('click',()=>{
        const stage=d.result?'Result preview':'Draft';
        if(!d.dataRefs.some(x=>x.id===item.id&&x.stage===stage))d.dataRefs.push({id:item.id,name:item.name,revision:item.revision,stage});
        renderRefs();renderData();select.focus();
      });
      const analysis=make('p','',{id:'trial-data-analysis'});analysis.hidden=true;analysis.setAttribute('aria-live','polite');
      const analyze=make('button','Analyze',{type:'button',className:'secondary',id:'trial-data-analyze'});
      analyze.addEventListener('click',()=>{
        const fmt=new Intl.NumberFormat('en',{maximumFractionDigits:2});
        const cells=item.series;
        analysis.replaceChildren(document.createTextNode('Measurements: '+cells.length+' · Mean: '+fmt.format(cells.reduce((a,b)=>a+b,0)/cells.length)+' '+item.unit+' · Min/max: '+fmt.format(Math.min(...cells))+' / '+fmt.format(Math.max(...cells))+' '+item.unit+' · '+item.id+' / '+item.revision+' '),example());
        analysis.hidden=false;
      });
      const buttons=make('div','',{className:'trial-actions'});buttons.append(add,analyze);
      preview.append(buttons,analysis);
    };
    select.addEventListener('change',renderData);
    form.addEventListener('submit',renderData);
    original.addEventListener('input',renderData);impact?.addEventListener('input',renderData);fill.addEventListener('click',renderData);
    tools.append(summary,help,privacy,label('Data sources (via NextData)',select.id),select,preview,refs);
    pane.replaceChildren(form,output,tools);show();renderRefs();
  }
  for (const p of paths) {
    const button=make('button','',{type:'button',className:'trial-choice'});
    button.dataset.flow=p.id;button.append(make('strong',p.module),make('span',p.title));button.addEventListener('click',()=>{if(p!==active)paint(p);});buttons.append(button);
  }
  root.hidden=false;paint(active);
})();
