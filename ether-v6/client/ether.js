

'use strict';
// Reconcile local dates at the next authorized profile open.
const owns=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const variants={
 signal:['Signal','Compact and precise','#2addd2','#a3a8ff','Tighter spacing, squared controls and fine connections put the checklist first.'],
 lumen:['Lumen','Balanced and luminous','#55e1ce','#b1aafa','A teal network frames the greeting. Violet draws attention to reflection, and the rest of the page stays quiet.'],
 quiet:['Quiet Current','Open and unhurried','#94e2cd','#c3b6f1','Lighter headings, more breathing room and softer highlights give each daily action more space.']
};
const icons={
 back:'M15 5l-7 7 7 7',
 calendar:'M4 5H20V21H4Z M4 10H20 M8 3V7 M16 3V7',
 ruler:'M3 15 15 3l6 6L9 21zM6 12l3 3M10 8l3 3M14 4l3 3',
 logo:'M3 12 10 5l5 5 6-6M3 20l6-6 5 5 7-7M17 4h4v4',
 sliders:'M3 7h7m4 0h7M3 17h3m4 0h11M14 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M10 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 hide:'M3 3l18 18M9.8 5.3A12 12 0 0 1 22 12a15 15 0 0 1-3 4M6 6.4A15 15 0 0 0 2 12a11.2 11.2 0 0 0 14.9 5.9M10 10a3 3 0 0 0 4 4',
 eye:'M2 12q10-14 20 0-10 14-20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 today:'M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1M15 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1M4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1M15 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1',
 reflect:'M12 6q-5-4-10-2v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15',
 grow:'M12 22v-8M12 16Q2 16 2 6q10 0 10 10M12 12Q12 2 22 2q0 10-10 10',
 insights:'M4 19V9m5 10V4m6 15v-7m5 7V6',
 plus:'M5 12h14M12 5v14',close:'M6 6l12 12M18 6 6 18',tick:'M5 12l5 5L20 7',
 next:'M9 5l7 7-7 7', arrow:'M3 12h17m-6-6 6 6-6 6',
 walk:'M15 4a1.6 1.6 0 1 1-3.2 0A1.6 1.6 0 1 1 15 4M6 12l2-4 5-1 3 5 3 1M13 7l-2 7 4 3 1 5M10 14l-2 5-4 2',
 journal:'M15 5l4 4M4 20l4-1L21 6q1-1-1-3t-3-1L4 15l-1 6zM13 21h8',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 companion:'M3 16V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H9l-6 3zM8 9h8M8 13h5',
 mind:'M3 12q4-9 9 0t9 0q-4-9-9 0t-9 0Z',
 heart:'M12 21 3.8 13C-2 6 7 0 12 7c5-7 14-1 8.2 6Z',
 mood:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 10v.2m8-.2v.2M8 14q4 5 8 0',
 mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.5',
 pause:'M8 5v14M16 5v14', breathe:'M3 12h15a3 3 0 1 0-3-3M3 8h5a2 2 0 1 0-2-2M3 16h10a2 2 0 1 1-2 2'
};
const svg=(name,size=21)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const moods=['Low','Uneasy','Okay','Good','Great'];
const days=['Friday','Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday'];
const pad2=n=>String(n).padStart(2,'0');
const localDay=(now=new Date())=>[now.getFullYear(),pad2(now.getMonth()+1),pad2(now.getDate())].join('-');
let TODAY=localDay();
const dateOf=k=>new Date(k+'T12:00:00Z');
const shift=(k,n)=>new Date(+dateOf(k)+n*86400000).toISOString().slice(0,10);
const fmtDate=(k,opts={month:'short',day:'numeric'})=>dateOf(k).toLocaleDateString('en-CA',{timeZone:'UTC',...opts});
const longDate=k=>fmtDate(k,{weekday:'long',month:'long',day:'numeric'});
const measureNames={weight:'Weight',muscle:'Muscle mass',bone:'Bone mass',height:'Height',neck:'Neck',chest:'Chest',waist:'Waist',abdomen:'Abdomen',hips:'Hips'};
for(const part of ['Upper arm','Forearm','Thigh','Calf'])for(const side of ['Left','Right'])measureNames[side.toLowerCase()+part.split(' ')[0]]=side+' '+part.toLowerCase();
const metricNames={intensity:'Peak urge intensity',events:'Recovery events',energy:'Perceived energy',entries:'Journal entries',wins:'Small wins',mood:'Mood',habits:'Completed habits',...measureNames,bmi:'BMI'};
const weightKeys=['weight','bone','muscle'];
const activityMetrics=['events','entries','wins','habits'];
const isBody=k=>owns(measureNames,k)||k==='bmi';
const scaleFor=(k,unit)=>!isBody(k)||k==='bmi'||unit==='metric'?1:weightKeys.includes(k)?.45359237:2.54;
function unitOf(k,unit){
 if(k==='energy'||k==='intensity')return '/10';if(k==='bmi')return 'kg/m²';
 if(!isBody(k))return '';
 return weightKeys.includes(k)?unit==='metric'?'kg':'lb':unit==='metric'?'cm':'in'
}
function reading(k,x,u){
 if(x==null)return 'No record';
 if(k==='mood')return moods[x];
 const n=Number((x/scaleFor(k,u)).toFixed(isBody(k)&&k!=='bmi'?2:1));
 return String(n)+(k==='energy'||k==='intensity'?'':' ')+unitOf(k,u)
}
const bmi=v=>v.weight>0&&v.height>0?v.weight/(v.height/100)**2:null;
function seed(s){
 return Object.assign(s,{chosen:TODAY,mode:'calendar',units:'metric',metrics:['energy','weight'],span:30,end:TODAY,focus:TODAY,records:{},measures:[],nextMass:1,daysDone:[],personal:''})
}
function dayLog(s,date){
 const entries=s.entries.filter(e=>e.date===date&&safeEntry(e.type)),measures=features.body?s.measures.filter(e=>e.date===date):[];
 const energy=entries.filter(e=>e.energy!=null).map(e=>e.energy);
 const base=date===TODAY?{mood:s.mood,habits:count(s)}:s.records[date]||{};
 const feeling=entries.find(e=>e.type==='feeling');
 return {date,entries,measures,energy,mood:features.mood?(feeling?.rating??base.mood??null):null,habits:features.habits?base.habits??null:null}
}
function metricValue(d,k){
 if(k==='intensity'||k==='events'){const logs=(d.entries||[]).filter(e=>e.type==='recovery'),values=logs.filter(e=>e.rating!=null).map(e=>e.rating);return k==='events'?(logs.length||null):values.length?Math.max(...values):null}
 if(k==='energy')return d.energy.length?d.energy.reduce((a,b)=>a+b,0)/d.energy.length:null;
 if(k==='habits'||k==='mood')return d[k];
 if(k==='entries'||k==='wins')return d.entries.filter(e=>['positive','journal','guide','voice','memo','companion','defusion','reframe'].includes(e.type)&&(e.type==='positive')===(k==='wins')).length||null;
 for(const m of features.body?d.measures:[]){const n=k==='bmi'?bmi(m.v):m.v[k];if(n!=null)return n}
 return null
}
function weekly(s){return Array.from({length:7},(_,i)=>{let d=dayLog(s,shift(TODAY,i-6));return d.entries.length>0||d.habits>0})}
function weekUI(s,home=false){
 const log=weekly(s);
 return `<section class="rhythm"><div class="apphead"><h2>Your week</h2><button class="link" data-act="calendar">Calendar ${svg('arrow',16)}</button></div><p class="small">A habit or entry on ${log.filter(Boolean).length} of the last 7 days.</p><div class="week">${log.map((v,i)=>{let date=shift(TODAY,i-6);return `<button class="day" data-done="${v?'yes':'no'}" aria-label="${longDate(date)}, ${v?'activity logged':'no activity'}" ${i===6?'aria-current="date"':''} data-act="day:${i}">${fmtDate(date,{weekday:'short'}).slice(0,2)}<i>${v?svg('tick',16):Number(date.slice(-2))}</i></button>`}).join('')}</div></section>`
}
function nextMonth(date,n){
 const x=dateOf(date);x.setUTCDate(1);x.setUTCMonth(x.getUTCMonth()+n);
 const first=x.toISOString().slice(0,10);return first>TODAY?TODAY:first
}
function entryRows(list){
 return list.map(e=>item('entry:'+e.id,e.type==='positive'?'sun':(e.type==='voice'||e.type==='memo')?'mic':'journal',types[e.type],fmtDate(e.date)+' · '+e.text.replace(/\s+/g,' ').slice(0,36)+(e.text.length>36?'…':'')+(e.energy!=null?' · Energy '+e.energy+'/10':''),e.type==='positive')).join('')
}
function entriesUI(s){return entryRows(dayLog(s,TODAY).entries)||'<p class="sub">Your first entry will appear here.</p>'}
function dayDetail(s){
 const d=dayLog(s,s.chosen);
 let html=`<section class="selectedDay"><div class="between"><h2>${longDate(s.chosen)}</h2><button class="link" data-act="mode:trends">Trends ${svg('arrow',16)}</button></div>`;
 const stats=[d.mood!=null?'Mood · '+moods[d.mood]:'',d.habits!=null?d.habits+' habits done':'',d.energy.length?'Avg energy · '+reading('energy',metricValue(d,'energy'),s.units):''].filter(Boolean);
 if(stats.length)html+='<div class="pills">'+stats.map(x=>'<span>'+x+'</span>').join('')+'</div>';
 if(!stats.length&&(!features.body||!d.measures.length)&&!d.entries.length)html+='<p class="sub">No records for this day.</p>';
 html+=`<div class="pair">${features.journal?button('dated','Add entry','primary'):''}${features.body?button('measure','Measure','secondary'):''}</div>`;
 if(features.mood||features.recovery)html+='<div class="micro">'+(features.mood?button('onDate:feeling','Log mood','link'):'')+(features.recovery?button('onDate:recovery','Log recovery','link'):'')+'</div>';
 html+=entryRows(d.entries);
 for(const m of features.body?d.measures:[]){
 const first=Object.keys(m.v).slice(0,2).map(k=>measureNames[k]+' '+reading(k,m.v[k],s.units));
 html+=item('record:'+m.id,'ruler','Body measurements',first.join(' · '),true)
 }
 return html+'</section>'
}
function calendar(s){
 const date=s.chosen,first=date.slice(0,7)+'-01',offset=(dateOf(first).getUTCDay()+6)%7;
 const cells=Array(offset).fill('<span></span>');
 for(let n=0;n<31;n++){
 const k=shift(first,n);if(k.slice(0,7)!==date.slice(0,7))break;
 const d=dayLog(s,k),marks=[d.entries.length?'Entry':'',d.energy.length?'Energy':'',features.body&&d.measures.length?'Body':'',d.mood!=null||d.habits?'Daily':''].filter(Boolean);
 cells.push(`<button class="calday" data-act="select:${k}" aria-pressed="${k===date}" aria-label="${longDate(k)} · ${marks.join(', ')||'No records'}" ${k>TODAY?'disabled':''} ${k===TODAY?'aria-current="date"':''}>${n+1}<span class="dotsline">${marks.map(m=>'<i class="mark '+m+'"></i>').join('')}</span></button>`)
 }
 return `<div class="monthbar between"><button class="ic" aria-label="Previous month" data-act="month:-1">${svg('back')}</button><h2>${fmtDate(date,{year:'numeric',month:'long'})}</h2><button class="ic" aria-label="Next month" data-act="month:1" ${date.slice(0,7)===TODAY.slice(0,7)?'disabled':''}>${svg('next')}</button></div><div class="month">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(t=>'<b>'+t+'</b>').join('')}${cells.join('')}</div><div class="legend">${['Entry','Energy','Body','Daily'].filter(x=>features.body||x!=='Body').map(m=>`<span><i class="mark ${m}"></i>${m==='Daily'?'Mood / habits':m}</span>`).join('')}</div>${dayDetail(s)}`
}
function insightUI(s){
 return `<div class="page insight"><div class="between"><h1>Insights</h1>${button('now','Today','link')}</div><div class="segments">${['calendar','trends'].map((m,i)=>`<button data-act="mode:${m}" aria-pressed="${s.mode===m}">${svg(i?'insights':'calendar',18)}${i?'Trends':'Calendar'}</button>`).join('')}</div>${s.mode==='calendar'?calendar(s):trends6(s)}</div>`
}

function series(s){
 return Array.from({length:s.span},(_,i)=>dayLog(s,shift(s.end,i+1-s.span)))
}
function graph(s,data,k,index){
 const options=Object.entries(metricNames).filter(([k])=>availableMetric(k)).filter(([key])=>!index||key!==s.metrics[0]).map(([key,name])=>`<option value="${key}" ${k===key?'selected':''}>${name}</option>`).join('');
 const chooser=`<label class="field"><span>${index?'Compare with':'Metric'}</span><select aria-label="${index?'Compare with':'Primary metric'}" data-metric="${index}">${index?'<option value="">No comparison</option>':''}${options}</select></label>`;
 if(!k)return chooser;
 const values=data.map(d=>metricValue(d,k)),real=values.filter(x=>x!=null),n=values.length;
 const pos=data.findIndex(d=>d.date===s.focus),current=values[pos];
 const title=`<div class="chartTop">${chooser}<strong class="display">${current==null?'No record':reading(k,current,s.units)}</strong></div>`;
 if(!real.length)return '<section class="plot">'+title+'<p class="sub">No '+metricNames[k].toLowerCase()+' recorded in this period.</p></section>';
 const bars=activityMetrics.includes(k);
 let lo=Math.min(...real),hi=Math.max(...real);
 if(k==='energy'||k==='intensity'){lo=0;hi=10}else if(k==='mood'){lo=0;hi=4}else if(bars){lo=0;hi=Math.max(2,hi)}else{
 const margin=Math.max((hi-lo)*.18,.1*scaleFor(k,s.units));
 lo=Math.max(0,lo-margin);hi+=margin;
 }
 const X=i=>43+(i/(n-1))*252,Y=v=>17+(hi-v)*108/(hi-lo);
 let marks='',grid='',line='',last=-1;
 const tick=v=>k==='mood'?moods[v]:Number((v/scaleFor(k,s.units)).toFixed(2));
 const axes=bars?[hi,0]:[hi,(hi+lo)/2,lo];
 for(const t of axes)grid+=`<path d="M43 ${Y(t)} H295" stroke="var(--edge)" stroke-dasharray="3 4"/><text x="37" y="${Y(t)+3.5}" text-anchor="end">${tick(t)}</text>`;
 values.forEach((v,i)=>{
 if(v==null)return;
 const x=X(i),y=Y(v);
 if(bars)marks+=`<rect x="${x-Math.min(7,95/n)}" y="${y}" width="${Math.min(14,190/n)}" height="${Math.max(1,125-y)}" rx="1.5" fill="currentColor" opacity="${pos===i?1:.65}"/>`;
 else{
 line+=(last===i-1&&last>=0?'L':'M')+x+' '+y+' ';last=i;
 marks+=`<circle cx="${x}" cy="${y}" r="${n>35?1.65:2.8}" fill="currentColor"/>`;
 }
 });
 let focus=pos<0?'':`<path d="M${X(pos)} 8V130" stroke="currentColor" opacity=".55" stroke-dasharray="3 3"/>`;
 if(current!=null)focus+=`<circle cx="${X(pos)}" cy="${Y(current)}" r="5" stroke="currentColor" fill="var(--bg)" stroke-width="2.4"/>`;
 const labels=[0,Math.floor(n/2),n-1].map((i,j)=>`<text x="${X(i)}" y="146" text-anchor="${['start','middle','end'][j]}">${fmtDate(data[i].date)}</text>`).join('');
 const summary=bars?'Total · '+real.reduce((a,b)=>a+b,0):k==='mood'?'':k==='energy'?'Daily mean across rated days · '+reading(k,real.reduce((a,b)=>a+b,0)/real.length,s.units):real.length===1?'One reading · '+reading(k,real[0],s.units):'First to last · '+reading(k,real[0],s.units)+' → '+reading(k,real[real.length-1],s.units);
 const note=k==='intensity'?'Daily peak · 0 to 10':k==='energy'?'Mean per day · 0 to 10':k==='mood'?'Daily check-in':bars?'Daily count':unitOf(k,s.units)+' · Last recorded value per day';
 return `<section class="plot ${index?'second':''}">${title}<svg viewBox="0 0 306 154" class="plotSvg" data-chart="${index}" role="img" aria-label="${metricNames[k]}, ${real.length} days recorded. Use the date slider or values list for details.">${grid}${line?'<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="'+line+'"/>':''}${marks}${focus}${labels}</svg>${summary?'<div class="plotSummary">'+summary+'</div>':''}<p class="small">${note} · ${real.length}/${n} days</p></section>`
}
function trends(s){
 const data=series(s),idx=data.findIndex(d=>d.date===s.focus),metrics=s.metrics.filter(Boolean);
 const rows=data.map(d=>({date:d.date,values:metrics.map(k=>metricValue(d,k))})).filter(r=>r.values.some(x=>x!=null)).reverse();
 return `<div class="between dates"><button class="ic" aria-label="Earlier period" data-act="period:-1">${svg('back',18)}</button><b>${fmtDate(data[0].date)} to ${fmtDate(s.end,{month:'short',day:'numeric',year:'numeric'})}</b><button class="ic" data-act="period:1" aria-label="Later period" ${s.end===TODAY?'disabled':''}>${svg('next',18)}</button></div><div class="segments ranges">${[7,30,90].map(n=>`<button data-act="span:${n}" aria-pressed="${s.span===n}">${n} days</button>`).join('')}</div><div class="plotbox">${graph(s,data,s.metrics[0],0)}${graph(s,data,s.metrics[1],1)}</div><div class="scrub"><div class="between"><b>${fmtDate(s.focus,{weekday:'short',day:'numeric',month:'short'})}</b>${button('openDay','Open day','link')}</div><input aria-label="Inspect date" type="range" min="0" max="${s.span-1}" value="${idx}" id="scrubber" aria-valuetext="${longDate(s.focus)}"></div><p class="small">Tap a graph or slide through dates. Gaps mean no record. Each graph has its own scale.</p><details class="dataList"><summary>Recorded values · ${rows.length} days</summary><div class="small">${metrics.map(k=>metricNames[k]).join(' / ')}</div>${rows.map(r=>`<button class="between" data-act="openDay:${r.date}"><b>${fmtDate(r.date)}</b><span>${r.values.map((x,i)=>x==null?'·':reading(metrics[i],x,s.units)).join(' / ')}</span></button>`).join('')}</details>${button('units',s.units==='metric'?'Show lb and in':'Show kg and cm','plain full')}`
}
function inspectDate(i){
 const s=state;s.focus=shift(s.end,Math.min(s.span-1,Math.max(0,i))-s.span+1);s.chosen=s.focus;
 const box=view.querySelector('.plotbox');if(!box)return;
 const data=series(s);
 box.innerHTML=graph(s,data,s.metrics[0],0)+graph(s,data,s.metrics[1],1);
 const scrub=$('scrubber');scrub.value=i;scrub.setAttribute('aria-valuetext',longDate(s.focus));
 view.querySelector('.scrub b').textContent=fmtDate(s.focus,{weekday:'short',day:'numeric',month:'short'});
}
function showHistory(s,date,mode='calendar'){
 s.chosen=s.focus=s.end=date;s.mode=mode;go('insights')
}
function setMetric(s,index,key){
 if(!owns(metricNames,key)&&!(index===1&&key===''))return;
 if(key===s.metrics[1-index]){if(!index)s.metrics.reverse();return}
 s.metrics[index]=key
}
function showGraph(key){
 const s=state;
 s.metrics=[key,s.metrics.find(x=>x&&x!==key&&availableMetric(x))||'energy'];
 if(s.metrics[1]===key)s.metrics[1]='';
 showHistory(s,s.chosen,'trends')
}
function bindTracking(){
 view.addEventListener('change',e=>{
 const t=e.target;if(t.dataset.metric==null)return;
 const i=Number(t.dataset.metric);setMetric(state,i,t.value);draw();view.querySelector('[data-metric="'+i+'"]').focus({preventScroll:true})
 });
 view.addEventListener('input',e=>{if(e.target.id==='scrubber')inspectDate(+e.target.value)});
 view.addEventListener('click',e=>{
 const chart=e.target.closest('svg[data-chart]');if(!chart)return;
 const r=chart.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*306;
 inspectDate(Math.max(0,Math.min(state.span-1,Math.round((x-43)/252*(state.span-1)))))
 });
 dialog.addEventListener('input',e=>{
 const t=e.target;
 if(draft&&t.id==='energy'){draft.energy=Number(t.value);syncEnergy()}
 if(bodyDraft&&t.dataset.body){bodyDraft.dirty=true;bodyDraft.fields[t.dataset.body]=t.value;previewBMI()}
 })
}

let bodyDraft=null;
function energyInput(d){
 return `<div class="energy"><div class="between"><label for="energy">Perceived energy</label><output id="level" for="energy">${d.energy==null?'Skipped':d.energy+' / 10'}</output></div><input type="range" id="energy" min="0" max="10" step="1" value="${d.energy??5}" aria-valuetext="${d.energy==null?'Skipped':d.energy+' of 10'}"><div class="between small"><span>0 · Drained</span><span>10 · Energized</span></div><button data-act="energyOpt" class="link" id="energyOpt">${d.energy==null?'Use 5 / 10':'Clear energy'}</button></div>`
}
function syncEnergy(){
 const t=draft.energy;
 $('level').textContent=t==null?'Skipped':t+' / 10';$('energyOpt').textContent=t==null?'Use 5 / 10':'Clear energy';$('energy').value=t??5;$('energy').setAttribute('aria-valuetext',t==null?'Skipped':t+' of 10')
}
function begin(type,prompt='',id=0,start='',date=TODAY){
 const r=state.entries.find(e=>e.id===id),original=r?.text??'';
 draft={type,id,prompt,clip:r?.clip,original,value:r?original:start,date:r?.date||date,energy:r?.energy??null,oldEnergy:r?.energy??null};editor()
}
function editor(){
 const {type,id,prompt,value,date}=draft;
 openPanel((id?'Edit ':'')+types[type],`<div class="stack"><p class="subtle">${longDate(date)} · Sample only</p>${prompt?'<p>'+esc(prompt)+'</p>':''}${playback(draft.clip)}<label>${draft.clip?'Note (optional)':'Entry'}<textarea id="text" rows="4" autocomplete="off" spellcheck="false" autocorrect="off" aria-describedby="err" placeholder="Start writing…">${esc(value)}</textarea></label><div id="err" class="error" role="alert"></div>${energyInput(draft)}${state.companion&&type==='journal'?button('hint','Show a reflection question','plain')+'<p id="hint" class="subtle" hidden>Scripted prompt · What felt different this time?</p>':''}<div class="actions">${button('close','Cancel','secondary')}${button('save',draft.clip?'Save memo':'Save entry')}</div></div>`);
 $('text').value=value
}
function entry(id){
 const e=state.entries.find(e=>e.id===id);if(!e)return;
 openPanel(types[e.type],`<div class="stack"><p class="subtle">${longDate(e.date)}</p>${playback(e.clip)}<p class="entryBody">${esc(e.text)}</p>${e.energy==null?'':button('plotEntry:'+id,'Energy '+e.energy+'/10 · View trend','secondary')}${button('edit:'+id,'Edit entry','primary')}${fieldsDetail(e)}</div>`)
}
function measureStart(date,id=0){
 const old=state.measures.find(m=>m.id===id),fields={};
 for(const [k,v] of Object.entries(old?.v||{}))fields[k]=String(Number((v/scaleFor(k,state.units)).toFixed(3)));
 bodyDraft={date:old?.date||date,id,unit:state.units,fields,initial:{...fields},original:old?.v||{}};
 measureEditor()
}
function decodeFields(d){
 const v={};
 for(const [k,raw] of Object.entries(d.fields)){
 if(!owns(measureNames,k))continue;
 const txt=raw.trim().replace(',','.');if(!txt)continue;
 const n=Number(txt);
 if(!/^\d*\.?\d+$/.test(txt)||!Number.isFinite(n)||n<=0||n>9999)return {error:'Check '+measureNames[k]+'. Enter a positive number or leave it blank.'};
 v[k]=raw===d.initial[k]&&d.original[k]!=null?d.original[k]:n*scaleFor(k,d.unit);
 }
 if(!Object.keys(v).length)return {error:'Enter at least one measurement.'};
 return {v}
}
function massSave(s,d){
 const result=decodeFields(d);if(result.error)return result.error;
 if(d.id){const prior=s.measures.find(m=>m.id===d.id);if(!prior)return 'Record unavailable.';prior.v=result.v}
 else s.measures.unshift({id:s.nextMass++,date:d.date,v:result.v});
 return ''
}
function measureEditor(){
 const d=bodyDraft;
 const fields=items=>items.map(k=>`<label>${measureNames[k]} <span>${unitOf(k,d.unit)}</span><input type="text" inputmode="decimal" maxlength="9" data-body="${k}" autocomplete="off" placeholder="Optional" value="${esc(d.fields[k]??'')}"></label>`).join('');
 openPanel(d.id?'Edit measurements':'Body measurements',`<div class="stack"><p class="subtle">${longDate(d.date)} · Fictional data only</p><div class="segments">${['metric','imperial'].map(u=>`<button data-act="inputUnit:${u}" aria-pressed="${d.unit===u}">${u==='metric'?'kg / cm':'lb / in'}</button>`).join('')}</div><div class="fieldGrid">${fields(['weight','height','muscle','bone'])}</div><p class="bmi" id="bmiPreview" aria-live="polite"></p><h3>Circumferences</h3><div class="fieldGrid">${fields(Object.keys(measureNames).slice(4))}</div><div id="massError" class="error" role="alert"></div><div class="actions">${button('close','Cancel','secondary')}${button('saveMass','Save sample')}</div></div>`);previewBMI()
}
function previewBMI(){
 const n=bmi(decodeFields(bodyDraft).v||{});
 $('bmiPreview').textContent=n==null?'Add weight and height together to calculate BMI.':'BMI · '+n.toFixed(1)+' kg/m²'
}
function switchInputUnits(d,u){
 if(d.unit===u)return true;
 const values=decodeFields(d);
 if(values.error&&Object.values(d.fields).some(x=>x.trim()))return false;
 d.fields=Object.fromEntries(Object.entries(values.v||{}).map(([k,v])=>[k,String(Number((v/scaleFor(k,u)).toFixed(4)))]));d.unit=u;d.original=values.v||{};d.initial={...d.fields};return true
}
function measurement(id){
 const m=state.measures.find(m=>m.id===id);if(!m)return;
 const keys=Object.keys(m.v);if(bmi(m.v)!=null)keys.push('bmi');
 openPanel('Body measurements',`<div class="stack"><p class="subtle">${longDate(m.date)} · Select a reading to see its trend.</p><div>${keys.map(k=>`<button class="measureLine" data-act="plot:${k}"><span>${metricNames[k]}</span><b>${reading(k,k==='bmi'?bmi(m.v):m.v[k],state.units)}</b>${svg('insights',16)}</button>`).join('')}</div>${button('editMass:'+id,'Edit measurements','secondary')}${button('removeMass:'+id,'Delete measurement','danger')}</div>`)
}
function closeDraft(){
 if(discarding){discarding=false;if(bodyDraft)measureEditor();else if(form)formUI();else editor();return}
 if(form?.dirty||bodyDraft?.dirty||(draft&&(draft.value!==draft.original||draft.energy!==draft.oldEnergy||draft.clip&&!draft.id))){
 discarding=true;openPanel('Discard changes?',`<div class="stack"><p>Your changes will be lost.</p>${button('keep',bodyDraft?'Keep editing':'Keep writing')}${button('discard','Discard changes','secondary')}</div>`,false);return
 }
 finish()
}


const modules={mood:'Mood check-in',habits:'Habits',reflect:'Reflection prompt',rhythm:'Weekly activity'};
const tones={reflective:'What did you handle differently today?',supportive:'What made today a little easier?',direct:'What worked today? What would you change?'};
const affirmations=['I can pause before I respond.','I can start again with one small step.','I can ask for the time I need.'];
const tabs={today:'Today',reflect:'Journal',grow:'Grow',insights:'Insights',journal:'Journal'};
const types={memo:'Voice memo',feeling:'Mood check-in',recovery:'Recovery log',reframe:'Reframing exercise',defusion:'Step back from a thought',journal:'Journal entry',positive:'Small win',guide:'Guided reflection',companion:'Companion note',voice:'Voice transcript'};
function initial(){
 return seed({variant:'lumen',screen:'chat',mood:null,habits:[],entries:[],next:1,affirm:0,hidden:true})
}
function count(s){return s.habits.filter(x=>x[2]).length}
function write(s,type,value,id=0,date=TODAY,energy=null){
 if(energy!==null&&(!Number.isInteger(energy)||energy<0||energy>10))return false;
 if(!value.trim()||!owns(types,type))return false;
 if(id){let item=s.entries.find(e=>e.id===id);if(!item||item.type!==type)return false;item.text=value;item.energy=energy}
 else s.entries.unshift({id:s.next++,type,text:value,date,energy});
 return true;
}
function addHabit(s,value){
 value=value.trim();if(!value||value.length>60||s.habits.some(h=>h[1].toLowerCase()===value.toLowerCase()))return false;
 s.daysDone.push([]);s.habits.push(['grow',value,false]);return true
}
function face(i){
 const mouths=['M9 20Q16 13 23 20','M10 20l11-2','M10 19h12','M10 18q6 7 12 0','M9 17h14q-7 13-14 0Z'];
 return `<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" fill="none"><circle cx="16" cy="16" r="14"/><path d="${i===4?'M8 13q2-4 4 0m8 0q2-4 4 0':'M11 12v1m10-1v1'}"/><path d="${mouths[i]}"/></svg>`
}
function moodUI(s){return `<div class="moods" role="group" aria-label="Today's mood">${moods.map((m,i)=>`<button data-act="mood:${i}" aria-pressed="${i===s.mood}">${face(i)}${m}</button>`).join('')}</div>`}
function habitsUI(s){
 return `<section class="habits"><div class="apphead"><h2>Today’s habits</h2><span class="count"><b>${count(s)}</b> of ${s.habits.length} done</span></div>${s.habits.map(([icon,label,done],i)=>`<button class="habit" data-act="toggle:${i}" aria-pressed="${done}"><span class="chip ${i%3===2?'violet':''}">${svg(icon,18)}</span><span class="name">${esc(label)}${prefs.streaks?`<small>${habitSummary(s,i)}</small>`:''}</span><span class="tick">${done?svg('tick',17):''}</span></button>`).join('')}</section>`
}
function item(action,icon,title,hint='',violet=false){
 return `<button class="item" data-act="${action}"><span class="chip ${violet?'violet':''}">${svg(icon,19)}</span><span><strong>${esc(title)}</strong>${hint?'<small>'+esc(hint)+'</small>':''}</span>${svg('next',17)}</button>`
}
function button(action,label,cl='primary'){return `<button class="${cl}" data-act="${action}">${esc(label)}</button>`}
Object.assign(icons,{
 piano:'M8 18V6l12-3v13M8 18a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0M20 16a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0M8 10l12-3', menu:'M3 6h18M3 12h18M3 18h18',wave:'M3 10v4M7.5 7v10M12 3v18M16.5 6v12M21 9v6', audio:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',mute:'M4 11v2m4-5v8m4-12v16m4-12v8m4-5v2M3 3l18 18',
 send:'M12 20V4m-7 7 7-7 7 7', retry:'M3 11a9 9 0 1 1 2 7M3 4v7h7',lock:'M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2M7 10V7a5 5 0 0 1 10 0v3m-5 5v2',
 model:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
 safe:'M12 2l9 4v6q-1 7-9 10-8-3-9-10V6zM8 12l3 3 5-6', key:'M14 13a5.5 5.5 0 1 0-3-3L3 18v3h4v-3h3v-2zM17 7h.01',
 download:'M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5',
 spark:'M12 2Q12 12 22 12 12 12 12 22 12 12 2 12 12 12 12 2Z'
});
const questions=['What’s been on your mind lately?','What stayed with you today?','What would you like to let go of?','What do you wish someone would ask you?','What felt easier than you expected?'];
const features={journal:true,mood:true,recovery:false,reflection:true,habits:true,body:true,voice:true,ai:true,sound:true,motion:true};
const prefs={large:false,still:false,sponsor:false,streaks:true,adaptive:true,rhythm:false,volume:52,model:'demo',auto:false,style:'Gentle',cloud:false,secret:false};
let messages=[],opening=0,composer='',replying=false,epoch=0,routeBack=null,working=false;
const availableMetric=k=>isBody(k)?features.body:k==='habits'?features.habits:k==='mood'?features.mood:['events','intensity'].includes(k)?features.recovery:features.journal;
const iconButton=(action,icon,label,cl='ic')=>`<button type="button" class="${cl}" data-act="${action}" aria-label="${esc(label)}" title="${esc(label)}">${svg(icon)}</button>`;
function chatPage(){
 if(!messages.length)return `<div class="arrival"><button class="aura" data-act="pulse" aria-label="Stir the light" ${prefs.still||!features.motion||reduce.matches?'disabled':''}></button><h1 id="question" aria-live="polite">${opening?esc(questions[opening]):'<span class="qline">What’s been on</span><span class="qline">your mind lately?</span>'}</h1><button class="alternate" data-act="shuffle">Another question</button></div>`;
 return `<div class="thread" role="log" aria-label="Conversation"><p class="opener">${esc(questions[opening])}</p>${messages.map((m,j)=>m.user?`<div class="mine"><p>${esc(m.text)}</p>${features.journal?`<button class="saveNote" data-act="saveNote:${j}">${svg('journal',14)}Save to journal</button>`:''}</div>`:`<div class="answer">${svg('spark',21)}<div><p>${esc(m.text)}</p>${features.voice?button('read:'+j,'Listen','listenLink'):''}${m.action&&enabledAction(m.action)?button('jump:'+m.action,actionNames[m.action],'secondary'):''}</div></div>`).join('')}${replying?'<p class="thinking" role="status">Thinking…</p>':''}</div>`
}
function page(s){
 if(s.screen==='chat')return chatPage();
 if(s.screen==='insights')return insightUI(s);
 if(s.screen==='grow')return `<div class="page"><h1>Grow</h1>${habitsUI(s)}<div class="btnRow">${button('add','Add a habit','plain')}${button('streakList','Habit history','plain')}</div><section class="group"><h2>Daily affirmation</h2><div class="panel stack"><p class="display">${esc(s.personal||affirmations[s.affirm])}</p>${button('affirm','Choose another','secondary')}${button('ownAffirm','Write my own','link')}</div></section>${features.journal?item('win','sun','Notice a small win'):''}</div>`;
 return `<div class="page"><h1>Journal</h1><div class="stack">${button('write','New entry')}${button('win','Add a small win','secondary')}</div>${features.reflection?item('exercise:reframe','reflect','Reframe a thought','Look at the evidence and other explanations')+item('exercise:defusion','mind','Step back from a thought','Notice, label and choose a response'):''}${features.mood?item('checkin','mood','Mood check-in',moods[dayLog(s,TODAY).mood]||'How are you feeling?'):''}${features.recovery?item('exercise:recovery','heart','Recovery log'):''}${item('review:7','companion','Session review','Prepare for your next appointment')}${weekUI(s)}<section class="group"><h2>Today’s entries</h2>${entriesUI(s)}${button('calendar','Browse calendar','plain full')}</section></div>`
}

function statusLabel(){return !features.ai?'Journal · Development':prefs.model==='device'?'Device AI selected · Sample only':'Scripted demo · Sample only'}
function quick(){
 const options=(features.journal?item('write','journal','Journal entry')+item('win','sun','Small win'):'')+(features.mood?item('checkin','mood','Mood check-in'):'')+(features.body?item('measureNow','ruler','Body measurements'):'')+(features.voice?item('speak','wave','Voice draft','Dictate a message')+(features.journal?item('memo','mic','Voice memo','Record audio for your journal'):''):'')+(features.recovery?item('exercise:recovery','heart','Recovery log'):'')+(features.reflection?item('exercise:reframe','reflect','Reframe a thought')+item('exercise:defusion','mind','Step back from a thought'):'');
 openPanel('Quick capture',options||item('modules','today','Choose modules'))
}

const actionNames={help:'Urgent help',review:'Session review',recovery:'Open recovery log',calendar:'Open calendar',trends:'See trends',grow:'Open habits',reflect:'Open journal',measure:'Record measurements',mood:'Choose a mood',note:'Write an entry'};
function enabledAction(k){return owns(actionNames,k)&&(!['reflect','note'].includes(k)||features.journal)&&(k!=='mood'||features.mood)&&(k!=='recovery'||features.recovery)&&(k!=='grow'||features.habits)&&(k!=='measure'||features.body)}
function jump(k){
 if(dialog.open)finish();
 if(k==='calendar'||k==='trends'){showHistory(state,TODAY,k);return}
 if(k==='measure'&&features.body){measureStart(TODAY);return}
 if(k==='help'){help();return}if(k==='review'){weekReport();return}if(k==='recovery'){openForm('recovery');return}if(k==='mood'){checkin();return}if(k==='note'){begin('journal');return}
 go(k==='grow'&&features.habits?'grow':k==='reflect'?'reflect':'chat')
}

// Rendering controller. All edits live in this app only.
const $=id=>document.getElementById(id);
const phone=$('phone'),view=$('view'),dialog=$('sheet'),bar=$('bar');
let state=initial(),draft=null,returnTo='',toastTimer=0,discarding=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const actFocus=(action)=>[...phone.querySelectorAll('[data-act]')].find(b=>b.dataset.act===action);
function notify(message){if(state.hidden)return;
 clearTimeout(toastTimer);$('notice').textContent=message;
 toastTimer=setTimeout(()=>$('notice').textContent='',1900)
}
// The orb lives in the background throughout the conversation.
// The keyboard, draft height and message count cannot affect its radius.
function layoutFor(w,h){
 const radius=Math.min(138,Math.max(74,Math.round(w*.258)));
 const side=w>=640&&h<=540;
 const cx=side?w*.255:w/2;
 const cy=side?h*.46:Math.round(Math.max(Math.min(52+radius,h*.43),Math.min(h*.335,h-245-radius)));
 const tight=!side&&h<2*radius+324;
 const start=side?0:Math.round(Math.min(cy+radius+Math.max(24,h*.055),h-(tight?153:232)));
 return {radius,cx,cy,side,tight,start:Math.max(70,start)}
}
function syncViewport(){
 const v=window.visualViewport;
 const h=Math.round(v&&v.scale===1?v.height:window.innerHeight);
 if(!h)return;
 const p=layoutFor(phone.clientWidth||window.innerWidth,h);
 phone.style.setProperty('--live-h',h+'px');dialog.style.setProperty('--live-h',h+'px');
 phone.style.setProperty('--lift',v&&v.scale===1?Math.max(0,v.offsetTop)+'px':'0px');
 phone.style.setProperty('--orb-d',p.radius*2+'px');
 phone.style.setProperty('--orb-y',p.cy+'px');
 phone.style.setProperty('--line-y',p.start+'px');
 phone.classList.toggle('wideShort',p.side);
 phone.classList.toggle('tight',p.tight);
 phone.classList.toggle('little',h<375);
 if(state.screen==='chat'&&messages.length&&!talk.active&&!state.hidden&&trackBottom)view.scrollTop=view.scrollHeight;
 scheduleArt()
}
function topUI(){
 const chat=state.screen==='chat';
 return `<div class="brand">${iconButton('menu','menu','Menu')}<div class="word" aria-label="CTRL Shift">CTRL<b>:</b>Shift</div>${chat?'':iconButton('jump:chat','back','Return to conversation','ic goHome')}</div>`
}
let trackBottom=true;
function draw(reset=false,focus=''){
 if(state.hidden){gateUI();return}
 const y=reset?0:view.scrollTop,s=state,chat=s.screen==='chat';
 const same=chat&&!talk.active&&document.getElementById('message')&&$('foot').innerHTML.includes('id="message"');
 phone.classList.toggle('chat',chat);phone.classList.toggle('engaged',chat&&!talk.active&&!!messages.length);
 phone.classList.toggle('talking',chat&&talk.active);
 bar.innerHTML=topUI();
 view.innerHTML=chat&&talk.active?voicePage():page(s);
 if(!same)$('foot').innerHTML=!chat?'':talk.active?voiceTools():composerUI();
 if(chat&&!talk.active){
 const el=$('message');
 if(el.value!==composer)el.value=composer;
 $('status').textContent=statusLabel();resizeMessage()
 }
 view.setAttribute('aria-label',chat?(talk.active?'Voice chat':'Conversation'):tabs[s.screen]);
 refreshSound();view.scrollTop=chat&&!talk.active&&messages.length?view.scrollHeight:y;
 if(chat&&(talk.active||!messages.length))view.scrollTop=0;
 if(focus){const target=actFocus(focus)||view;target.focus({preventScroll:true});if(target!==view)target.scrollIntoView({block:'nearest'})}
 scheduleArt()
}
function go(screen){
 hush();if(talk.active)closeTalk(false);state.screen=screen;draw(true);view.focus({preventScroll:true})
}
function resizeMessage(){
 const el=$('message');if(!el)return;
 const text=!!composer.trim(),voice=phone.querySelector('.voiceKey'),send=phone.querySelector('.send');
 phone.classList.toggle('hasDraft',text);
 voice.hidden=!features.voice;voice.disabled=replying;
 send.hidden=!text;send.disabled=!text||replying;
 el.style.height='44px';el.style.height=Math.min(el.scrollHeight,116)+'px';
 if(messages.length&&trackBottom)view.scrollTop=view.scrollHeight
}
function composerUI(){
 return `<div class="dock"><div class="compose"><textarea rows="1" id="message" maxlength="6000" aria-label="Message" autocomplete="off" spellcheck="false" placeholder="Share a thought…">${esc(composer)}</textarea>${iconButton('send','send','Send message','send ic')}</div>${iconButton('voiceChat','wave','Voice chat','voiceKey ic')}</div><div class="hint"><button data-act="about" id="status">${statusLabel()}</button></div>`
}
function actionWithIcon(action,icon,label,cl){
 const caption=action==='music'?'<span id="pianoLabel">'+esc(label)+'</span>':esc(label);
 return `<button type="button" class="${cl}" data-act="${action}">${svg(icon,19)}${caption}</button>`
}
function menu(){
 if(talk.active)closeTalk();
 const home=state.screen==='chat';
 openPanel('Menu',`<div class="menuShort">${actionWithIcon('settings','sliders','Settings','menuOption')}${features.sound?actionWithIcon('music','piano',playing?'Pause piano':'Play piano','menuOption'):''}</div>`+
 (home?'':item('jump:chat','companion','Conversation'))+
 item('capture','plus','Quick capture')+
 (features.journal?item('jump:reflect','journal','Journal'):'')+item('jump:calendar','calendar','Calendar')+item('jump:trends','insights','Trends')+
 (features.body?item('measureNow','ruler','Body measurements'):'')+(features.habits?item('jump:grow','grow','Grow'):'')+
 (features.recovery?item('exercise:recovery','heart','Recovery log'):'')+item('review:7','reflect','Session review')+
 '<div class="menuBottom">'+button('hide','Lock now','link')+button('help','Urgent help','link')+'</div>'+
 (messages.length||composer||talk.text?button('clearAsk','Clear conversation','plain full'):''));refreshSound()
}
function refreshSound(){
 const btn=dialog.querySelector('[data-act="music"]');if(!btn)return;
 const label=dialog.querySelector('#pianoLabel')||btn;
 label.textContent=playing?'Pause piano':'Play piano';btn.setAttribute('aria-pressed',String(playing))
}

function openPanel(title,body,canClose=true){stopSummary();const audio=dialog.querySelector('audio');if(audio?.pause)audio.pause();
 routeBack=null;hush();
 if(!dialog.open){returnTo=document.activeElement?.dataset?.act||''}
 dialog.innerHTML=`<div class="sheethead"><h2 id="title" tabindex="-1">${esc(title)}</h2>${canClose?'<button class="ic" data-act="close" aria-label="Close">'+svg('close')+'</button>':''}</div><div class="sheetbody">${body}</div>`;
 if(!dialog.open)dialog.showModal();
 $('title').focus({preventScroll:true});dialog.scrollTop=0;scheduleArt()
}
function finish(){cancelMemo();stopSummary();
 stopRecording();routeBack=null;form=null;draft=null;bodyDraft=null;discarding=false;dialog.close();dialog.innerHTML='';
 const target=[...document.querySelectorAll('button[data-act]')].find(b=>b.dataset.act===returnTo&&b.getClientRects().length);
 if(target)target.focus({preventScroll:true});else if(!document.activeElement||document.activeElement===document.body)view.focus({preventScroll:true});
 scheduleArt()
}
function dismiss(){if(working)return;if(!draft&&!bodyDraft&&!form&&routeBack){const goBack=routeBack;routeBack=null;goBack();return}closeDraft()}
function subPanel(title,body,back=settings){openPanel(title,`<button class="link" data-act="return">${svg('back',17)}Back</button><div class="stack">${body}</div>`);routeBack=back}
function switchUI(k,title,note,group='prefs',disabled=false){
 const yes=group==='features'?features[k]:prefs[k];
 return `<label class="switch"><span>${esc(title)}<small>${esc(note)}</small></span><input role="switch" type="checkbox" data-group="${group}" data-key="${k}" ${yes?'checked':''} ${disabled?'disabled':''}></label>`
}
function settingSelect(k,title,opts,value){
 return `<label>${esc(title)}<select data-pref="${k}">${Object.entries(opts).map(([id,label])=>`<option value="${id}" ${value===id?'selected':''}>${esc(label)}</option>`).join('')}</select></label>`
}
function settings(){
 openPanel('Settings',item('modules','today','Modules',Object.values(features).filter(Boolean).length+' of '+Object.keys(features).length+' active')+item('privacy','safe','Privacy & access','Unlock, typing rhythm and encrypted files')+item('models','model','Models','On device, private server and cloud')+item('vault','key','API vault',prefs.secret?'1 sample key':'No keys connected')+item('atmos','audio','Light & sound','Piano, motion and response')+item('updates','download','Components','Models, runtimes and open source libraries')+item('access','eye','Reading & motion','Text size, motion and streaks')+item('legal','safe','Terms & privacy','Health disclaimer, consent and data use')+item('help','heart','Urgent help')+item('support','sun','Support CTRL:Shift')+item('about','info','About CTRL:Shift','What works and what is simulated')+button('hide','Lock now','secondary full'))
}
const featureLabels={
 journal:['Journal & wins','Entries, energy ratings and personal notes'],
 mood:['Mood check-ins','Feelings, triggers and responses'],
 recovery:['Recovery log','Cravings, urges, events and milestones'],
 reflection:['Guided reflection','Short exercises in Journal'],
 habits:['Habits & affirmations','Grow, daily counts and habit trends'],
 body:['Body measurements','Measurement forms, BMI and body trends'],
 voice:['Voice chat','Chat, dictation, recorded memos and local read-aloud'],
 ai:['Conversation companion','Prompts and optional device inference'],
 motion:['Reactive light','Touch and motion in the background'],
 sound:['Piano','Optional ambient music controls']
};
function modulePage(){
 subPanel('Modules','<p class="subtle">Turn a feature off to hide its tools. Your sample records stay intact. Chat, privacy and urgent help stay available. Encrypted copies include hidden records.</p>'+Object.entries(featureLabels).map(([k,[t,n]])=>switchUI(k,t,n,'features')).join('')+button('close','Done'))
}
function setFeature(k,on){
 if(!owns(features,k))return;
 features[k]=on;
 if(k==='ai')resetAI();
 if(!on&&k==='sound')pauseMusic();
 if(!on&&((k==='habits'&&state.screen==='grow')||(k==='journal'&&state.screen==='reflect')))state.screen='chat';
 if(!on&&k==='voice'){hush();stopRecording();cancelMemo()}
 if(!on&&k==='ai')prefs.model='demo';
 if(!availableMetric(state.metrics[0]))state.metrics[0]='energy';
 if(!availableMetric(state.metrics[1])||state.metrics[1]===state.metrics[0])state.metrics[1]='';
 draw()
}
function about(){
 subPanel('About Ether',`<p>CTRL:Shift · v6 Android development edition</p><p>Touch the light or answer the question. Tap the waveform to speak. Open Menu for records, piano and settings. Save individual messages to your journal.</p><p class="subtle">Use fictional data only. Replies start scripted. An installed model is optional in Settings. Local AI and speech require installed browser support. Support links open only when selected.</p><p class="subtle">Android verifies access. Entries and sent messages are saved in an encrypted vault. Advanced provider profiles, API keys and updates remain simulations.</p>${button('close','Back to the app')}`)
}
const routes={demo:'Scripted preview',device:'Installed browser model'};
const providers={local:'On device',lan:'Private server',remote:'Cloud provider'};
const models={local:['Compact · 2B','Balanced · 4B'],lan:['Home · 8B','Office · 12B'],remote:['Fast','Reasoning']};
let profile={provider:'local',selection:'0',context:'4096',temperature:'0.6',scope:'chat',base:'https://example.invalid/v1'};
function modelPage(){
 subPanel('Models',`<h3>Conversation</h3><p class="subtle">Choosing the installed model enables on-device processing of sent messages and this model session’s context. Switch back to scripted replies to stop and clear that context. Replies may be inaccurate.</p>${features.ai?settingSelect('model','Reply source',routes,prefs.model):'<p>Enable Conversation companion in Modules to use a model.</p>'}<p class="subtle" id="availability">${prefs.model==='device'?'Only an already installed browser model can answer. No automatic downloads.':'Scripted replies run locally without a model.'}</p>${features.ai?button('probe','Check device AI','secondary'):''}${settingSelect('style','Device model tone',{Gentle:'Gentle',Direct:'Direct',Curious:'Curious'},prefs.style)}<h3>Advanced profile · Preview</h3>${settingSelect('provider','Location',providers,profile.provider)}${settingSelect('selection','Model',models[profile.provider],profile.selection)}${profile.provider==='local'?'<p class="subtle">Native model files would be managed under Components.</p>':settingSelect('base','Example endpoint',profile.provider==='lan'?{'https://home.invalid/v1':'https://home.invalid/v1','https://office.invalid/v1':'https://office.invalid/v1'}:{'https://example.invalid/v1':'https://example.invalid/v1'},profile.base)}${settingSelect('context','Context window',{2048:'2,048 tokens',4096:'4,096 tokens',8192:'8,192 tokens'},profile.context)}${settingSelect('temperature','Temperature',{'0.2':'0.2 · Focused','0.6':'0.6 · Balanced','0.9':'0.9 · Varied'},profile.temperature)}${profile.provider!=='local'?item('vault','key','Credential',prefs.secret?'Sample key · '+providers[keyProfile]:'Choose a sample key'):''}<p class="subtle">Profiles are illustrative. Real connections are disabled. No automatic fallback to a server.</p>${button('testRoute','Preview routing')}${demoBanner()}`)
}
let keyProfile='remote',keyVersion=1;
function vaultPage(){
 subPanel('API vault',`<div class="note">${svg('key',22)}<div><strong>Sample credentials only</strong><p>No real keys can be entered. Production secrets belong in protected device storage.</p></div></div>${prefs.secret?`<h3>${providers[keyProfile]}</h3><p>•••• •••• demo-0${keyVersion} · Sample</p>${settingSelect('scope','Allowed use',{chat:'Conversation only',edit:'Journal editing only',none:'Disabled'},profile.scope)}${button('rotate','Rotate sample key','secondary')}${button('revoke','Remove sample key','plain')}`:`${settingSelect('keyProfile','Bind a sample key to',{lan:'Private server',remote:'Cloud provider'},keyProfile)}${button('addKey','Add sample key')}`}<p class="subtle">A profile may request a key only for its assigned provider and feature. Nothing from this screen is included in journal exports.</p>${button('models','Review models','secondary')}`)
}
function routePreview(){
 const ok=profile.provider==='local'||(prefs.secret&&keyProfile===profile.provider&&profile.scope==='chat');
 subPanel('Routing preview',`<h3>${providers[profile.provider]} · ${models[profile.provider][profile.selection]}</h3><p>${ok?profile.provider==='local'?'Local inference only. If this model is missing, show installation options.':'Ask before sending the current message. No journal history, measurements or API key in the prompt.':'Blocked. This profile has no matching conversation credential.'}</p><p class="subtle">Simulation only. No request was made.</p>${button('models','Return to models')}`,modelPage)
}
async function probe(){
 const label=$('availability');label.textContent='Checking this browser…';
 try{const ok=await window.LanguageModel?.availability()==='available';label.textContent=ok?'Installed model available. Select it above to try it.':'No installed model is available here. Scripted mode still works.'}catch{label.textContent='The browser did not allow a local model check.'}
}
function atmosphere(){
 subPanel('Light & sound',`${switchUI('motion','Reactive light',reduce.matches?'Your device requests reduced motion.':'Touch the light to change its shape.','features')}${switchUI('sound','Piano module','Show the music control.','features')}<div id="tuning" ${features.sound?'':'hidden'}>${button('music',playing?'Pause piano':'Play piano','secondary full')}<label class="volume">Volume <output id="vol">${prefs.volume}%</output><input type="range" min="0" max="100" value="${prefs.volume}" id="volume"></label>${switchUI('adaptive','Responsive piano','Softens while typing and uses simple word cues after sending. No voice analysis.') }</div><p class="subtle">Music pauses when you leave this tab. Use Play piano in the menu to resume.</p>`)
}
const packages=[
 ['Compact local model','1.1','1.2','1.4 GB','Local model weights','Improved short replies'],
 ['Inference runtime','2.3','2.4','36 MB','Open source runtime','Lower memory use'],
 ['Speech pack','3.0','3.1','85 MB','Offline English model','More precise pauses'],
 ['Chart library','1.3','1.4','680 KB','Open source library','Larger axis labels']
].map(([name,old,next,size,source,note])=>({name,old,next,size,source,note,stage:0}));
function updates(){
 subPanel('Components','<p class="subtle">Update rehearsal with fictional versions. No software will be installed.</p>'+switchUI('auto','Check on Wi-Fi','Preview preference only. Never install automatically.')+packages.map((p,i)=>item('package:'+i,'download',p.name,p.stage===2?p.next+' · Updated preview':p.stage===1?'Ready to apply':p.old+' → '+p.next+' · '+p.size)).join(''))
}
function component(i){
 const p=packages[i];
 subPanel(p.name,`<p class="subtle">${p.source} · Simulated update</p><h3>Version ${p.old} → ${p.next}</h3><p>${p.note}. Download size ${p.size}.</p><p>${['Before installation, check available space, package signature and compatibility.','Sample checks passed. Your previous version will remain available.','Preview complete. The previous version can be restored.'][p.stage]}</p>${button('advance:'+i,['Simulate checks','Apply preview','Roll back preview'][p.stage])}${button('updates','All components','secondary')}`,updates)
}

function checkin(){openForm('feeling')}
function privacy(){
 subPanel('Privacy & access',`<div class="note">${svg('safe')}<div><strong>Encrypted device storage</strong><p>Saved records stay in the app’s private files. Back up before changing biometrics, removing the app or clearing its storage.</p></div></div>${button('archive:save','Save encrypted copy')}${button('archive:open','Open encrypted copy','secondary')}<h3>Biometric verification · Always required</h3><p class="subtle">Every launch and return from the background starts locked. Android verifies a strong biometric before the vault opens. On shared devices, someone else’s enrolled biometrics may also work.</p>${button('keySetup',marker?'Personal check enabled · Manage':'Add a personal check','secondary')}${button('hide','Lock now','secondary')}
<h3>Extra verification</h3>${switchUI('rhythm','Typing rhythm','Optional session-only experiment. See details before enabling.')}<div id="rhythmInfo" ${prefs.rhythm?'':'hidden'}><p class="subtle" id="rhythmCount">${rhythmLabel()}</p>${button('challenge','Simulate a mismatch','secondary full')}${button('forget','Clear timing sample','plain full')}</div>${button('legal','Terms & privacy','secondary full')}${button('erase','Erase local profile','danger')}`)
}
let rhythm={last:0,gaps:[],baseline:0,flag:false};
function resetRhythm(){rhythm={last:0,gaps:[],baseline:0,flag:false}}
function rhythmLabel(){return rhythm.baseline?'Session reference ready. A large tempo change prompts a biometric check.':'Learning typing pace · '+rhythm.gaps.length+' of 30 intervals'}
function rhythmConsent(){
 subPanel('Use typing rhythm?',`<p>This experiment compares the timing of single-character edits in the conversation box. It keeps recent intervals in memory, never key names or text in the timing sample.</p><p>Typing on another keyboard, an injury or simply being tired can change your pace. This cannot identify you. A large change can prompt a new biometric check before sending.</p><p class="subtle">No background tracking. Turning it off clears the reference. Typing data is excluded from backups.</p>${button('acceptRhythm','Enable for this session')}${button('privacy','Keep off','secondary')}`,privacy)
}
function timing(t){
 if(!prefs.rhythm)return;
 const gap=t-rhythm.last,first=!rhythm.last;rhythm.last=t;
 if(first||gap<35||gap>1500||rhythm.flag)return;
 const a=rhythm.gaps;a.push(gap);
 const n=rhythm.baseline?16:30;
 if(a.length<n)return;
 const median=a.sort((a,b)=>a-b)[n/2];rhythm.gaps=[];
 if(!rhythm.baseline)rhythm.baseline=median;
 else rhythm.flag=median>rhythm.baseline*2.5||median<rhythm.baseline*.4
}
function challenge(){
 if(dialog.open)finish();cover(true)
}

// Access is a demonstration of the decision path. This file never authenticates a person.
const access={step:'prompt',agreed:false,rev:0,reason:'start',paused:null};
const links=()=>`<div class="publicLinks">${button('legal','Terms & privacy','inkLink')}${button('help','Urgent help','inkLink')}</div>`;
function mark(){
 return `<div class="bioArt" aria-hidden="true"><svg viewBox="0 0 212 212" fill="none">
 <defs><linearGradient id="haze" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#83ffed"/><stop offset=".5" stop-color="#9cd6ff"/><stop offset="1" stop-color="#dfb4ff"/></linearGradient></defs>
 <g stroke="url(#haze)" transform="translate(106 106)">
 <circle r="90" opacity=".13" stroke-width=".7"/><circle r="79" stroke-dasharray="1 5" opacity=".6"/>
 <circle r="67" opacity=".44" stroke-width="1"/><circle class="bioSpin" r="67" stroke-dasharray="32 100 58 231" stroke-linecap="round" stroke-width="2.1"/>
 <circle r="60" opacity=".04" fill="#79fff6"/>
 <g stroke-linecap="round" stroke-width="3.3" transform="translate(-40 -41)">
 <path d="M17 19Q39-1 62 18 M9 38C14 10 54 7 68 33 M7 51c6-8-1-14 11-25 M15 59c10-13 1-23 16-31C45 20 59 30 60 44c0 10 4 14 10 17 M67 42q0 7 4 10 M23 66c14-14 1-31 17-31 7 0 11 5 11 12 0 10 4 16 10 21 M33 71c7-8 8-18 8-26 M45 74l2-9 M52 70l3 4"/>
 </g></g><circle cx="169" cy="42" r="2.8" fill="#bdc6ff"/><circle cx="16" cy="106" r="2" fill="#73f5ec"/></svg></div>`
}
function gateUI(){
 if(access.step==='phrase'){secondStep();return}
 const step=access.step,review=step==='consent';
 const info={prompt:['Unlock CTRL:Shift',access.reason==='rhythm'?'Your typing pace changed. Verify again to continue.':['resume','platform'].includes(access.reason)?'Welcome back. Verify with your fingerprint or face to continue.':'Use your fingerprint or face to open your private space.'],
 }[step];
 bar.innerHTML='';$('foot').innerHTML='';
 view.innerHTML=`<div class="gateway ${review?'introConsent':''}">
 <div class="gateBrand">CTRL<b>:</b>Shift</div>
 ${review?`<section class="gateMain"><div class="mintBadge">${svg('safe',25)}</div><h1>Before we begin</h1>
 <div class="rules"><p><b>Use fictional details.</b> This Android build is for testing. Any strong biometric enrolled on this phone may pass the system prompt.</p>
 <p><b>Saved on this phone.</b> Entries and sent messages are stored in an encrypted file. Changes to enrolled biometrics may prevent access. Keep a separate encrypted copy.</p>
 <p><b>For reflection only.</b> No one monitors this chat or sends help. Replies can be wrong. Seek professional care for health decisions.</p>
 <p><b>You choose what runs.</b> Replies start scripted. Device AI, recording, recovery logs and typing analysis each require your action.</p></div>
 <p class="smallPrint">By choosing Agree &amp; continue, you accept the Terms of Use for this edition.</p>
 ${button('agree','Agree & continue','gateAction')}${button('decline','Decline & lock','inkLink')}</section>`:
 `<section class="gateMain">${mark()}<h1>${info[0]}</h1><p class="gateCopy">${info[1]}</p>
 <div class="bioButtons"><button class="gateAction" data-act="unlock" ${device.waiting?'disabled':''}>${svg('lock',19)}${device.waiting?'Waiting for Android…':'Unlock with biometrics'}</button>
 <p class="smallPrint" role="status">${esc(device.failure||'Android biometric verification required')}</p></div></section>`}
 ${links()}</div>`;
 view.setAttribute('aria-label',review?'Review terms':'Locked');view.scrollTop=0;view.focus({preventScroll:true})
}
function cover(flag=false,reason='manual'){
 access.rev++;
 if(!state.hidden){
  access.paused=draft?{draft}:bodyDraft?{bodyDraft}:form?{form}:null;
 }
 state.hidden=true;access.reason=flag?'rhythm':reason;access.step='prompt';
 phone.classList.remove('chat','engaged','talking','hasDraft');phone.classList.toggle('locked',true);
 cancelMemo();stopSummary();if(dialog.open)dialog.close();dialog.innerHTML='';routeBack=null;returnTo='';
 draft=null;bodyDraft=null;form=null;discarding=false;working=false;
 bar.innerHTML='';view.innerHTML='';$('foot').innerHTML='';$('notice').textContent='';
 gateUI();rhythm.last=0;
 if(talk.active)closeTalk(false);
 stopRecording();hush();pauseMusic();resetAI();cancelAnimationFrame(frame);forgetProfile(reason)
}
function foreground(){
 if(!state.hidden||document.hidden||dialog.open)return;
 if(device.deferred){window.etherResume();return}
 if(['resume','platform'].includes(access.reason))gateUI()
}
function enterSpace(){
 if(!device.session||!state.hidden||document.hidden||!access.agreed)return;
 access.step='unlocked';rhythm.last=0;rhythm.flag=false;state.hidden=false;commitRecords();
 phone.classList.toggle('locked',false);syncViewport();draw(true);view.focus({preventScroll:true});
 const p=access.paused;access.paused=null;
 if(p?.draft){draft=p.draft;editor()}
 else if(p?.bodyDraft){bodyDraft=p.bodyDraft;measureEditor()}
 else if(p?.form){form=p.form;formUI()}
}
function authAction(a,k){
 if(!state.hidden||document.hidden)return;
 if(dialog.open){
  if(a==='close')finish();
  else if(a==='legal')legal();
  else if(a==='help')help();
  return
 }
 switch(a){
 case 'legal':legal();break;
 case 'help':help();break;
 case 'unlock':if(access.step==='prompt')requestMatch();break;
 case 'cancelKey':if(access.step==='phrase')cover(false,'manual');break;
 case 'keyEnter':if(access.step==='phrase')verifyKey(true);break;
 case 'agree':if(access.step==='consent'){access.agreed=true;if(marker){access.step='phrase';gateUI()}else enterSpace()}break;
 case 'decline':if(access.step==='consent')cover(false,'manual');break;
 }
}
function help(){
 openPanel('Urgent help',`<div class="stack legal"><p>If you or someone else is in immediate danger, contact local emergency services now. This app cannot alert anyone or monitor your safety.</p>
 <h3>Canada</h3><p>For thoughts of suicide or concern about someone else, 9-8-8 offers support in English and French, 24 hours a day.</p>
 <div class="helpRow"><a href="tel:988?oai_link_source=model_response_hotline">Call <b>988</b></a><a href="sms:988?oai_link_source=model_response_hotline">Text <b>988</b></a></div>
 <a href="https://988.ca/?oai_link_source=model_response_hotline" target="_blank" rel="noopener noreferrer">https://988.ca/</a>
 <p class="subtle">These links open your phone, messaging app or browser. No entry or chat text is attached.</p>
 <h3>Outside Canada</h3><p>Use the emergency or crisis service for your current location. If you can, ask someone you trust to stay with you.</p>
 ${button('close','Close','secondary')}</div>`)
}
function legal(){
 openPanel('Terms & privacy',`<article class="legal">
 <p class="version">CTRL:Shift Ether 6 Android development · Effective 26 December 2026</p>
 <h3>Health and safety disclaimer</h3>
 <p>Use CTRL:Shift for personal reflection between appointments. It provides no diagnosis, therapy, treatment or medical advice. Using it creates no professional care relationship. Ask a qualified professional about symptoms, treatment, medications or changes to your recovery plan.</p>
 <p>Messages are unmonitored. The app does not assess risk reliably, contact a counsellor or call for help. For immediate danger, contact local emergency services.</p>
 ${button('help','Find urgent help','secondary full')}
 <h3>Terms of Use</h3>
 <p>These terms govern your use of this Android development edition of CTRL:Shift by Deniz Oguzer. Choose Agree &amp; continue to use it. If you decline, the app stays locked. You may stop using it at any time.</p>
 <h4>Personal use and your writing</h4><p>You may use this edition free of charge for personal evaluation. Use fictional entries and sample measurements. Keep real personal details, other people’s information, other people’s voices, passwords and API keys out of the demonstration. Use an invented passphrase for test exports. You retain ownership of your original writing. Saving a note does not send it to anyone.</p>
 <h4>Limits of the tools</h4><p>Scripted questions and optional model replies can be inaccurate or distressing. Stop an exercise if it feels unsafe. Mood and craving scores are self-reports. BMI, graphs, streaks and summaries describe the information entered. They cannot explain causes, predict relapse or measure your worth. Only use fictional records for this development build. The animated light represents change. It cannot measure brain activity.</p>
 <h4>Availability and responsibility</h4><p>This edition depends on your browser and device. Features can fail and data can be lost. Check any export before relying on it. Protect files you download and keep the passphrase separate. There is no account or passphrase reset service. Nothing here limits rights or remedies that applicable law does not allow you to waive.</p>
 <h4>Other services and changes</h4><p>External support services have their own terms and privacy practices. Opening a link is your choice. These terms apply to the version identified above. Review the terms supplied with a different edition before using it.</p>
 <h3>Privacy notice</h3>
 <h4>What stays on this device</h4><p>Chat text, transcripts, journal and recovery entries, moods, measurements, habits, module choices and display preferences are processed in memory and saved in an encrypted app file. Unsent drafts stay in memory only while this process lives. A sudden shutdown can lose recent edits. If you explicitly choose a device question in Session review, a separate local model sees only the displayed counts. This build has no account, analytics, ad network, automatic sync or server backup. It does not sell data. Counselling summaries are for you to review. Sharing is never automatic.</p>
 <h4>Optional processing</h4><p>The default conversation uses local rules. Choosing the installed model in Models lets your browser process sent messages and conversation context on this device. Disable it by returning to scripted replies. Voice input requests local English recognition only when you start speaking. Local read-aloud can be heard by people nearby. Dictation keeps no audio recording. Voice memo separately records up to 30 seconds when you choose Record voice memo. Your recording is stored with the entry only if you save it. Saved audio is part of encrypted exports. Hiding Voice chat hides those entries without deleting them. You can stop speech, disable Voice chat or revoke microphone access in your browser.</p>
 <p>Typing rhythm is off by default. If enabled, the composer measures time between some edits to request an extra verification check. Its timing sample contains no key names and stays out of exports. Turn it off to clear that sample. Timing never unlocks the app. Optional piano adaptation uses typing activity and simple word matches.</p>
 <h4>What the screen lock protects</h4><p>Android uses strong biometric verification to authorize access to a key in Android Keystore. The app does not receive biometric templates. Anyone enrolled on this device may qualify. The optional extra phrase checks a marker after unlock. It does not independently encrypt your entries. Changing biometric enrollment or clearing app storage can make records inaccessible. Keyboard software and devices you share data with can handle it independently.</p>
 <h4>Access, correction and removal</h4><p>Open Calendar to inspect, correct or delete saved entries and measurements. Use Menu, Settings, Privacy &amp; access to export an encrypted copy, restore a copy or erase the profile. Exports include saved records and sent messages, including hidden modules, and exclude unsent drafts, credentials and timing samples. Restoring replaces the active records. Erasing the local profile removes the working records. It does not erase separate copies you saved or shared. Delete those where you saved them.</p>
 <p>Questions about an entry or an automated reply can be discussed with a professional of your choosing. No one receives requests for care through this file.</p>
 ${button('close','Close','secondary full')}</article>`)
}

let form=null;
const tools6={
 feeling:{title:'Mood check-in',intro:'What is this moment like for you?',labels:['What brought it on?','How did you respond?']},
 recovery:{title:'Recovery log',intro:'One moment at a time. This record stays on this device unless exported. There is no score for success or failure.',labels:['What was happening?','What did you do, or what might help next?']},
 reframe:{title:'Reframe a thought',intro:'A CBT exercise. Look at what happened before deciding what it means. You can stop at any point.',labels:['What happened?','What thought came up?','What supports that thought?','What points another way?','What is a more balanced way to see it?']},
 defusion:{title:'Step back from a thought',intro:'Name the thought, notice it as words and choose a next step. You don’t have to argue with it.',labels:['What thought keeps coming up?','What label would you give it?','What would you like to do next?']}
};
const events6=['Craving','Urge','Return to use or behaviour','Recovery milestone'];
const safeEntry=t=>t==='memo'?features.journal&&features.voice:t==='feeling'?features.mood:t==='recovery'?features.recovery:(['reframe','defusion','guide'].includes(t)?features.reflection:features.journal);
function openForm(type,id=0,date=TODAY){
 if(!safeEntry(type)||!owns(tools6,type))return;
 const e=state.entries.find(x=>x.id===id);
 form={type,id,date:e?.date||date,values:tools6[type].labels.map((_,i)=>e?.fields?.[i]||''),rating:e?.rating??(type==='feeling'?null:5),event:e?.event??0,dirty:false};
 formUI()
}
function formUI(){
 const f=form,t=f.type,tool=tools6[t];
 const scale=t==='feeling'?`<div class="moods" role="group" aria-label="Choose a mood">${moods.map((m,i)=>`<button data-act="feeling:${i}" aria-pressed="${i===f.rating}">${face(i)}${m}</button>`).join('')}</div>`:t==='recovery'?`<label>Event<select id="revent">${events6.map((v,i)=>`<option value="${i}" ${i===f.event?'selected':''}>${v}</option>`).join('')}</select></label>
 <label id="rlabel" ${f.event===3?'hidden':''}>Intensity · <output id="rlevel">${f.rating} / 10</output><input type="range" id="rscale" min="0" max="10" value="${f.rating}"><span class="between small"><span>None</span><span>Very strong</span></span></label>`:'';
 const inputs=tool.labels.map((label,i)=>`<label>${label}<textarea data-part="${i}" maxlength="2500" rows="2" autocomplete="off" spellcheck="false">${esc(f.values[i])}</textarea></label>${!i&&t==='defusion'?`<p class="privacyNote" id="distanced">${esc(distance(f.values[0]))}</p>`:''}`).join('');
 openPanel(tool.title,`<div class="stack compact"><p class="subtle">${longDate(f.date)} · ${tool.intro}</p>${scale}${inputs}<p class="error" role="alert" id="formError"></p>${button('saveForm',f.id?'Save changes':'Save to calendar')}${button('close','Cancel','plain full')}</div>`)
}
function distance(t){return t.trim()?'I’m noticing the thought that “'+t.trim()+'”':'Try starting with “I’m noticing the thought that…”'}
function formInput(el){
 if(!form||state.hidden)return;
 if(el.dataset?.part!=null){
 const index=+el.dataset.part;form.values[index]=el.value;form.dirty=true;
 if(form.type==='defusion'&&!index)$('distanced').textContent=distance(el.value)
 }else if(el.id==='revent'){form.event=Number(el.value);form.dirty=true;$('rlabel').hidden=form.event===3}
 else if(el.id==='rscale'){form.rating=Number(el.value);form.dirty=true;$('rlevel').textContent=el.value+' / 10'}
}
function formText(t,values,rating,event){
 const header=t==='feeling'?moods[rating]:t==='recovery'?events6[event]+(event===3?'':' · '+rating+'/10'):'';
 return [header,...tools6[t].labels.map((l,i)=>values[i].trim()?l+'\n'+(t==='defusion'&&!i?distance(values[i]):values[i].trim()):'')].filter(Boolean).join('\n\n')
}
function saveForm(){
 if(!form)return;const f=form,t=f.type;
 if(t==='feeling'&&f.rating==null){$('formError').textContent='Choose a mood before saving.';return}
 if(['reframe','defusion'].includes(t)&&!f.values.some(x=>x.trim())){$('formError').textContent='Write a thought or a response before saving.';return}
 const values=f.values.map(x=>x.trim()),rating=t==='recovery'&&f.event===3?null:t==='recovery'||t==='feeling'?f.rating:null;
 const id=f.id||state.next++,entry={id,type:t,date:f.date,text:formText(t,values,rating,f.event),energy:null,fields:values,rating,event:f.event};
 if(f.id){const pos=state.entries.findIndex(e=>e.id===f.id);if(pos<0)return;state.entries[pos]=entry}
 else state.entries.unshift(entry);
 finish();showHistory(state,entry.date);notify('Saved to '+fmtDate(entry.date))
}
function checkedExtra(e){
 if(e.type==='memo'){check(validClip(e.clip));return {clip:e.clip}}
 if(!owns(tools6,e.type))return {};
 const {type:t,fields,rating,event}=e;
 check(Array.isArray(fields)&&fields.length===tools6[t].labels.length&&fields.every(x=>typeof x==='string'&&x.length<=2500));
 check(Number.isInteger(event)&&event>=0&&event<events6.length);
 if(t==='feeling'||(t==='recovery'&&event!==3))check(Number.isInteger(rating)&&rating>=0&&rating<=(t==='recovery'?10:4));
 else check(rating===null);
 return {fields,rating,event,text:formText(t,fields,rating,event)}
}
function fieldsDetail(e){
 const k=e.type==='feeling'?'mood':e.type==='recovery'?'intensity':'';
 return (k?button('plotLog:'+e.id,'View '+metricNames[k].toLowerCase()+' trend','secondary'):'')+button('removeEntry:'+e.id,'Delete entry','danger')
}
function confirmRemoval(kind,id){
 const mass=kind==='mass';
 openPanel(mass?'Delete measurement?':'Delete entry?',`<div class="stack"><p>This removes the selected record and recalculates trends. Other entries, the chat and downloaded copies stay unchanged.</p>${button((mass?'deleteMass:':'deleteNote:')+id,'Delete record','danger')}${button((mass?'record:':'entry:')+id,'Keep record','secondary')}</div>`)
}
function removeRecord(mass,id){
 const list=mass?'measures':'entries',match=state[list].find(x=>x.id===id);if(!match)return;
 state[list]=state[list].filter(x=>x.id!==id);finish();showHistory(state,match.date);notify('Record deleted')
}
function recoveryConsent(){
 subPanel('Enable recovery log?',`<p>Record cravings, urges, returns to a behaviour and milestones. You decide how much context to include.</p><p>Records appear in Calendar, Trends and encrypted copies. Turning this module off hides the records. You can delete them individually from Calendar. Chat never reads this log automatically.</p><p class="subtle">Use fictional information here. This log cannot provide treatment or emergency monitoring.</p>${button('enableRecovery','Enable recovery log')}${button('modules','Keep off','secondary')}`,modulePage)
}
function infoAccess(){
 subPanel('Reading & motion',`${switchUI('large','Larger text','Increase reading and entry text.')}${switchUI('still','Reduce motion','Pause the animated background and verification ring. Device motion preferences take priority.')}${switchUI('streaks','Show streaks','Show consecutive days beneath each habit. Hide them whenever you like.')}<p class="subtle">Use browser zoom for more magnification. Charts include a recorded values list and a keyboard-operated date slider.</p>${button('close','Done')}`)
}
function applyReading(){
 phone.classList.toggle('large',!!prefs.large);dialog.classList.toggle('large',!!prefs.large);phone.classList.toggle('still',!!prefs.still);draw()
}
function eraseSession(){
 if(!device.session||state.hidden)return;
 device.port.postMessage(JSON.stringify({type:'erase',session:device.session}));
 finish();stopRecording();hush();resetAI();pauseMusic();resetRhythm();
 state=initial();state.entries=[];state.measures=[];state.records={};state.mood=null;state.habits=[];state.daysDone=[];state.personal='';state.next=1;state.nextMass=1;
 marker=null;access.agreed=false;access.paused=null;messages=[];opening=0;composer='';talk.text='';talk.answer='';talk.note='';
 Object.assign(features,baseFeatures);Object.assign(prefs,basePrefs);Object.assign(profile,baseProfile);
 keyProfile='remote';keyVersion=1;packages.forEach(p=>p.stage=0);
 phone.classList.toggle('large',false);dialog.classList.toggle('large',false);phone.classList.toggle('still',false);
 cover(false,'cleared')
}
function weekReport(span=7){
 const days=Array.from({length:span},(_,i)=>dayLog(state,shift(TODAY,i+1-span)));
 const notes=days.flatMap(d=>d.entries),scores=days.map(d=>metricValue(d,'energy')).filter(v=>v!=null);
 const rated=days.filter(d=>d.mood!=null),good=notes.filter(e=>e.type==='positive');
 const rec=notes.filter(e=>e.type==='recovery'),habitDays=days.filter(d=>d.habits>0).length;
 const mean=scores.length?(scores.reduce((a,b)=>a+b,0)/scores.length).toFixed(1):null;
 const summary=[features.journal?`${good.length} small ${good.length===1?'win':'wins'} recorded.`:'',features.mood?`${rated.length} ${rated.length===1?'day':'days'} with a mood check-in.`:'',mean?`Average energy ${mean}/10 across ${scores.length} rated days.`:'',features.habits?`${habitDays} ${habitDays===1?'day':'days'} with a completed habit.`:'',features.recovery?`${rec.length} recovery ${rec.length===1?'event':'events'} logged.`:''].filter(Boolean);
 const recent=days.slice().reverse().find(d=>d.entries.length>0);
 openPanel('Session review',`<div class="stack"><p class="subtle">Prepare for a counselling session. This summary uses your local counts. Nothing is shared automatically.</p>
 <div class="segments ranges">${[7,30,90].map(n=>`<button data-act="review:${n}" aria-pressed="${n===span}">${n} days</button>`).join('')}</div>
 <div class="recap"><div class="eyebrow">${fmtDate(days[0].date)} to ${fmtDate(TODAY)}</div><b>Days with entries · ${days.filter(d=>d.entries.length).length}</b><div id="countSummary">${summary.map(t=>'<p>'+t+' </p>').join('')}</div></div>
 ${paired(days)?`<p class="privacyNote"><strong>What the records show</strong>${paired(days)}</p>`:''}<p>What would you like to bring up next time?</p>
 ${features.ai&&summary.length?`<details><summary>Optional device question</summary><p class="subtle">Use only the summary counts above, including recovery totals if visible. No entry text or chat is used. The question may be inaccurate.</p>${button('askDevice','Ask on this device','secondary full')}<p id="suggestion" role="status"></p></details>`:''}
 ${recent?button('seeDay:'+recent.date,'Revisit '+fmtDate(recent.date),'secondary'):''}${features.journal?button('prep','Write a note for my session'):''}<p class="subtle">Missing days are unknown. These counts cannot establish causes. Nothing is sent to a counsellor.</p></div>`)
}
function supportInfo(){
 subPanel('Support CTRL:Shift',`<h3>Free to explore</h3><p>This edition runs without ads, tracking, donations or payment collection. Journal, habits and recovery spaces stay free of promotions.</p><p>Explore the optional support layout for the AI settings screen. The example uses a local message. No ad service is contacted.</p>${switchUI('sponsor','Show a sample banner','Only in Models, with the companion enabled.')}${button('models','View Models','secondary')}<p class="subtle">The one-time removal example changes this session only. It cannot charge you.</p>`)
}
function demoBanner(){return prefs.sponsor&&features.ai?`<div class="privacyNote"><strong>Support CTRL:Shift · Example</strong>Keep optional AI tools available for everyone.${button('noBanner','Preview one-time removal','plain full')}</div>`:''}
function trends6(s){
 const options=Object.keys(metricNames).filter(availableMetric);
 if(!options.length)return '<p class="sub">Turn on a tracking module in Settings to see a graph.</p>';
 if(!options.includes(s.metrics[0]))s.metrics[0]=options[0];
 if(!options.includes(s.metrics[1])||s.metrics[0]===s.metrics[1])s.metrics[1]='';
 return trends(s)
}
function habitRun(s,i){
 const dates=new Set(s.daysDone[i]||[]);let n=s.habits[i][2]?1:0;
 for(let j=1;j<=dates.size&&dates.has(shift(TODAY,-j));j++)n++;
 return n
}
function habitDetails(i){
 const h=state.habits[i];if(!h)return;
 const dates=Array.from({length:7},(_,j)=>shift(TODAY,j-6));
 openPanel('Habit history',`<div class="stack"><h3>${esc(h[1])}</h3><p>Tap a day to correct a check-in. An empty day means there’s no completion logged.</p>
 <div class="weekCheck">${dates.map((d,j)=>`<button aria-label="${longDate(d)}" data-act="dayHabit:${i},${j}" aria-pressed="${j===6?h[2]:state.daysDone[i]?.includes(d)||false}"><span>${fmtDate(d,{weekday:'short'}).slice(0,2)}</span><b>${+d.slice(-2)}</b></button>`).join('')}</div>
 ${prefs.streaks?`<p class="subtle">${habitSummary(state,i)}. Today stays open until the end of the day.</p>`:''}${button('streakList','All habits','secondary')}${button('close','Done')}</div>`)
}
function habitSummary(s,i){
 const n=habitRun(s,i);return n?`${n===1?(s.habits[i][2]?'Checked in today':'Checked in yesterday'):n+' days in a row'+(s.habits[i][2]?'':' through yesterday')}`:'Start when you’re ready'
}
function chooseHabit(){
 openPanel('Habit history',state.habits.map((h,i)=>item('historyHabit:'+i,h[0],h[1],prefs.streaks?habitSummary(state,i):'Edit the last seven days')).join('')||'<p>Add a habit to begin.</p>')
}
function changeHabit(token){
 const [i,j]=token.split(',').map(Number),d=shift(TODAY,j-6);
 if(j===6)state.habits[i][2]=!state.habits[i][2];
 else{
 const row=state.daysDone[i]||[];state.daysDone[i]=row.includes(d)?row.filter(x=>x!==d):row.concat(d);
 const prior=state.records[d]||{};
 state.records[d]={mood:prior.mood??null,habits:state.daysDone.filter(h=>h.includes(d)).length}
 }
 draw();habitDetails(i)
}
function flexibleArchive(raw,s,date,text){
 s.personal=raw.personal??'';check(text(s.personal)&&s.personal.length<=240);
 const days=raw.daysDone??raw.habits.map(()=>[]);
 check(Array.isArray(days)&&days.length===raw.habits.length);
 s.daysDone=days.map((ds,i)=>{
 check(Array.isArray(ds)&&ds.every(d=>date(d)&&d<raw.day)&&new Set(ds).size===ds.length);
 return raw.day!==TODAY&&raw.habits[i][2]?[...ds,raw.day]:ds
 })
}


// An optional second step exercises a separate personal phrase. No phrase is stored.
// It checks a temporary test marker, not the app database.
let marker=null;
function keySetup(){
 subPanel(marker?'Remove personal check?':'Personal check',`<p>On a shared phone, another person may also pass the device’s biometric prompt. This extra step asks for a separate phrase after every successful match.</p>
 <p class="subtle">Use a made-up test phrase of at least 12 characters. A sealed marker inside the device vault verifies the extra screen. It does not separately encrypt entries. There is no reset without data loss.</p>
 ${globalThis.crypto?.subtle?`<label>${marker?'Current test phrase':'Test phrase'}<input id="personalKey" type="password" autocomplete="new-password" maxlength="256"></label>${!marker?'<label>Repeat test phrase<input id="confirmKey" type="password" autocomplete="new-password" maxlength="256"></label>':''}
 <p role="alert" class="error" id="keyError"></p>${button('keySet',marker?'Remove check':'Set & lock')}`:'<p>This browser does not provide the required local encryption API.</p>'}
 ${button('privacy','Cancel','secondary')}`,privacy)
}
function secondStep(){
 view.innerHTML=`<div class="gateway"><div class="gateBrand">CTRL<b>:</b>Shift</div>
 <section class="gateMain"><div class="mintBadge">${svg('key',25)}</div><h1>Personal check</h1><p class="gateCopy">Enter your separate test phrase to continue.</p>
 <label class="phrase">Test phrase<input id="personalKey" type="password" maxlength="256" autocomplete="off"></label><p id="keyError" class="error" role="alert"></p>
 ${button('keyEnter','Verify phrase','gateAction')}${button('cancelKey','Cancel & lock','inkLink')}
 <p class="smallPrint">There is no phrase reset. Clearing Android app storage deletes the local vault. Keep a separate backup.</p>
 </section>${links()}</div>`;
 view.scrollTop=0;view.focus({preventScroll:true})
}
async function verifyKey(enter=false){
 if(working||document.hidden||enter!==state.hidden||enter&&access.step!=='phrase')return;
 const rev=access.rev,field=$('personalKey'),err=$('keyError');
 const pass=field.value,valid=()=>rev===access.rev&&!document.hidden;
 if(pass.length<12||(!marker&&(!enter&&pass!==$('confirmKey').value))){err.textContent='Check the phrase and its length.';return}
 working=true;err.textContent='Checking…';
 try{
 if(enter||marker){
 const test=await unseal(marker,pass);
 if(!valid()||test?.purpose!=='personal')return;
 field.value='';
 if(enter)enterSpace();
 else{marker=null;commitRecords();privacy();notify('Personal check removed')}
 }else{
 const token=await seal({purpose:'personal'},pass);
 if(valid()){marker=token;commitRecords();cover(false,'manual')}
 }
 }catch{if(valid()){err.textContent='Could not verify that phrase. Try again.';field.value='';field.focus()}}
 finally{if(valid())working=false}
}
function paired(d){
 const rows=d.map(x=>({energy:metricValue(x,'energy'),habits:x.habits,mood:x.mood})).filter(x=>x.energy!=null);
 const yes=rows.filter(x=>x.habits>0),no=rows.filter(x=>x.habits===0);
 const mean=xs=>(xs.reduce((sum,r)=>sum+r.energy,0)/xs.length).toFixed(1);
 if(yes.length>=2&&no.length>=2)return `Average energy was ${mean(yes)}/10 on ${yes.length} days with a completed habit and ${mean(no)}/10 on ${no.length} days with zero completions logged.`;
 const together=rows.filter(x=>x.mood!=null);
 if(together.length>=3){
 const lower=together.filter(x=>x.energy<=4).length;
 return `On ${together.length} days you logged mood and energy together. Daily energy was 4/10 or below on ${lower} of those days.`
 }
 return ''
}

const enc=new TextEncoder();
const to64=arr=>{let out='';for(let i=0;i<arr.length;i+=8192)out+=String.fromCharCode(...arr.subarray(i,i+8192));return btoa(out)};
const bytes64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function fileKey(pass,salt){
 const base=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
const fileHeader='ctrl-shift/ether/1';
async function seal(data,pass){
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const ciphertext=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(fileHeader)},await fileKey(pass,salt),enc.encode(JSON.stringify(data)));
 return JSON.stringify({format:fileHeader,salt:to64(salt),iv:to64(iv),data:to64(new Uint8Array(ciphertext))})
}
async function unseal(payload,pass){
 const r=JSON.parse(payload);if(r.format!==fileHeader)throw Error();
 const salt=bytes64(r.salt),iv=bytes64(r.iv);if(salt.length!==16||iv.length!==12)throw Error();
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:enc.encode(fileHeader)},await fileKey(pass,salt),bytes64(r.data));
 return JSON.parse(new TextDecoder().decode(plain))
}
function check(x){if(!x)throw Error('Invalid snapshot')}
function snapshot(){
 let {entries,measures,habits,mood,records}=state;
 return {entries,measures,habits,mood,records,messages,opening,day:TODAY,daysDone:state.daysDone,personal:state.personal,affirm:state.affirm}
}
function restore(raw){
 const date=x=>typeof x==='string'&&/^[1-9]\d{3}-\d\d-\d\d$/.test(x)&&shift(x,0)===x&&x<=TODAY;
 const num=x=>Number.isSafeInteger(x)&&Math.abs(x)<10000000;
 const mood=x=>num(x)&&x>=0&&x<5;
 const text=x=>typeof x==='string'&&x.length<200000;
 const s=initial();check(date(raw.day)&&(raw.mood===null||mood(raw.mood))&&num(raw.opening)&&!!questions[raw.opening]);
 s.entries=raw.entries.map(e=>{const {type,id,date:d,text:t,energy}=e;
 check(typeof type==='string'&&owns(types,type)&&num(id)&&id!==0&&date(d)&&text(t)&&(energy==null||num(energy)&&energy>=0&&energy<=10));
 return {type,id,date:d,text:t,energy,...checkedExtra(e)}
 });
 s.measures=raw.measures.map(({id,date:d,v})=>{
 check(num(id)&&id>0&&date(d)&&Object.keys(v).length&&Object.entries(v).every(([k,n])=>owns(measureNames,k)&&Number.isFinite(n)&&n>0&&n<50000));
 return {id,date:d,v}
 });
 check(s.entries.reduce((n,e)=>n+(e.clip?.length||0),0)<=2400000);for(const list of [s.entries,s.measures])check(new Set(list.map(e=>e.id)).size===list.length);
 s.next=s.entries.reduce((m,e)=>Math.max(m,e.id+1),1);s.nextMass=s.measures.reduce((m,e)=>Math.max(m,e.id+1),1);
 s.habits=raw.habits.map(([k,v,b])=>{check(typeof k==='string'&&owns(icons,k)&&text(v)&&typeof b==='boolean');return [k,v,raw.day===TODAY&&b]});
 s.records={};for(const [k,v] of Object.entries(raw.records)){check(date(k)&&(v.mood===null||mood(v.mood))&&num(v.habits)&&v.habits>=0);s.records[k]={mood:v.mood,habits:v.habits}}
 flexibleArchive(raw,s,date,text);s.affirm=raw.affirm??0;check(num(s.affirm)&&s.affirm>=0&&s.affirm<affirmations.length);
 s.mood=raw.mood;if(raw.day!==TODAY){s.records[raw.day]={mood:raw.mood,habits:raw.habits.filter(h=>h[2]).length};s.mood=null}
 const ms=raw.messages.map(({user,text:t,action})=>{check(text(t));return {user:!!user,text:t,action:typeof action==='string'&&owns(actionNames,action)?action:null}});
 return {state:s,messages:ms,opening:raw.opening}
}
function archive(mode){
 const save=mode==='save';
 subPanel(save?'Encrypted copy':'Restore a copy',!globalThis.crypto?.subtle?'<p>Web Crypto is unavailable in this browser. Use a trusted browser that supports local files and Web Crypto.</p>':`<p>${save?'Save messages, journal, habits, mood and measurements, including saved voice memos. Credentials, preferences, typing data and unsent drafts stay out.':'Restoring replaces this tab’s records, conversation and unsent draft. Paste an encrypted Ether backup.'}</p>${save?'':'<label>Encrypted backup<textarea id="backupIn" spellcheck="false" autocomplete="off" class="backupText"></textarea></label>'}<label>File passphrase<input type="password" id="pass" autocomplete="new-password" minlength="12"></label>${save?'<label>Repeat passphrase<input type="password" id="again" autocomplete="new-password"></label>':''}<p class="subtle">AES-256-GCM · Use a new sample passphrase of at least 12 characters. There is no recovery option.</p><p role="alert" id="archiveError" class="error"></p>${button('crypt:'+mode,save?'Create encrypted backup':'Decrypt and replace this session')}`,privacy)
}
async function crypt(mode){
 if(working||state.hidden)return;const revision=access.rev;const pass=$('pass').value,err=$('archiveError'),save=mode==='save',file=$('backupIn')?.value?.trim();
 if(pass.length<12||save&&pass!==$('again').value){err.textContent='Check the length and spelling of your passphrase.';return}
 if(!save&&(!file||file.length>5000000)){err.textContent='Paste encrypted text under 5 MB.';return}
 working=true;err.textContent='Working…';
 try{
 if(save){
 const file=await seal(snapshot(),pass);if(state.hidden||revision!==access.rev)return;check(file.length<=5000000);
 openPanel('Encrypted backup',`<div class="stack"><p>Copy all the encrypted text into a separate file. Do not copy your phrase into that file. Keep in mind that clipboard history may sync.</p><textarea class="backupText" id="backupOut" aria-label="Encrypted text" readonly>${esc(file)}</textarea>${button('selectBackup','Select all')}${button('close','Done','secondary')}</div>`);return
 }else{
 const r=restore(await unseal(file,pass));if(state.hidden||revision!==access.rev)return;resetAI();resetRhythm();state=r.state;state.hidden=false;messages=r.messages;opening=r.opening;talk.text='';composer='';setFeature('body',features.body);commitRecords()
 }
 finish();draw();notify('Backup restored')
 }catch{err.textContent=save?'Could not export. Check browser support and file size.':'Could not open the file. Check the passphrase and file.'}finally{if(revision===access.rev)working=false}
}

function handle(value){try{return dispatch(value)}finally{commitRecords()}}
function dispatch(value){
 const [a,k]=value.split(':'),i=Number(k),s=state;
 if(state.hidden)return authAction(a,k);
 switch(a){
 case 'jump':jump(k);break;
 case 'menu':menu();break;

 case 'legal':legal();break;
 case 'help':help();break;
 case 'access':infoAccess();break;
 case 'memo':memoStart();break;
 case 'recordMemo':recordMemo();break;
 case 'stopMemo':stopMemo();break;
 case 'askDevice':askDevice();break;
 case 'keySetup':keySetup();break;
 case 'keySet':verifyKey(false);break;
 case 'support':supportInfo();break;
 case 'noBanner':prefs.sponsor=false;modelPage();notify('Example removed · No payment taken');break;
 case 'enableRecovery':setFeature('recovery',true);modulePage();break;
 case 'exercise':openForm(k);break;
 case 'onDate':openForm(k,0,s.chosen);break;
 case 'feeling':if(form){form.rating=i;form.dirty=true;dialog.querySelectorAll('.moods button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.act===value)))}break;
 case 'saveForm':saveForm();break;
 case 'removeEntry':confirmRemoval('entry',i);break;
 case 'removeMass':confirmRemoval('mass',i);break;
 case 'deleteNote':removeRecord(false,i);break;
 case 'deleteMass':removeRecord(true,i);break;
 case 'erase':openPanel('Erase local profile?',`<div class="stack"><p>This permanently removes the local profile, including saved voice memos. Independent backups will remain. The app will lock.</p>${button('eraseNow','Erase & lock','danger')}${button('privacy','Keep my session','secondary')}</div>`);break;
 case 'eraseNow':eraseSession();break;
 case 'plotLog':{const e=s.entries.find(e=>e.id===i);s.chosen=e.date;finish();showGraph(e.type==='feeling'?'mood':'intensity');break}
 case 'review':weekReport(i||7);break;
 case 'prep':begin('journal','What would you like to talk about at your next appointment?');break;
 case 'seeDay':finish();showHistory(s,k);break;
 case 'streakList':chooseHabit();break;
 case 'historyHabit':habitDetails(i);break;
 case 'dayHabit':changeHabit(k);break;
 case 'ownAffirm':openPanel('My affirmation',`<div class="stack compact"><label>A phrase to come back to<textarea id="myPhrase" maxlength="240" spellcheck="false" autocomplete="off">${esc(s.personal)}</textarea></label><p class="subtle">Choosing a built-in phrase later replaces your custom one.</p>${button('setAffirm','Use this affirmation')}${button('close','Cancel','plain full')}</div>`);break;
 case 'setAffirm':{const phrase=$('myPhrase').value.trim();if(!phrase){$('myPhrase').focus();break}s.personal=phrase.slice(0,240);finish();draw();break}


 case 'settings':settings();break;
 case 'about':about();break;
 case 'modules':modulePage();break;
 case 'privacy':privacy();break;
 case 'models':modelPage();break;
 case 'testRoute':routePreview();break;
 case 'vault':vaultPage();break;
 case 'rotate':keyVersion++;vaultPage();break;
 case 'addKey':prefs.secret=true;profile.scope='chat';vaultPage();break;
 case 'revoke':prefs.secret=false;vaultPage();break;
 case 'updates':updates();break;
 case 'package':component(i);break;
 case 'advance':packages[i].stage=(packages[i].stage+1)%3;component(i);break;
 case 'atmos':atmosphere();break;
 case 'return':if(routeBack)routeBack();break;
 case 'selectBackup':$('backupOut').select();break;
 case 'archive':archive(k);break;
 case 'crypt':crypt(k);break;
 case 'hide':cover();break;

 case 'acceptRhythm':resetRhythm();prefs.rhythm=true;privacy();break;
 case 'forget':resetRhythm();privacy();break;
 case 'challenge':challenge();break;
 case 'music':toggleMusic();break;
 case 'pulse':pulse=1;phase+=.35;scheduleArt();break;
 case 'shuffle':opening=(opening+1)%questions.length;$('question').textContent=questions[opening];pulse=1;break;
 case 'send':sendMessage();break;
 case 'read':speakReply(i);break;
 case 'voiceChat':beginTalk();break;
 case 'startTalk':listenForTurn();break;
 case 'stopTalk':stopTalkMic();break;
 case 'demoTalk':reviewSpeech('I felt a little tired this afternoon, so I took a walk.',true);break;
 case 'sendTalk':sendTurn();break;
 case 'replay':replayVoice();break;
 case 'redoTalk':talk.text='';talkState('ready');break;
 case 'endTalk':closeTalk();break;
 case 'speak':hush();voicePanel();break;
 case 'listen':startRecording();break;
 case 'stopMic':recording?.stop();break;
 case 'sampleVoice':addVoice('I took a walk at dusk and finally felt my shoulders relax.');break;
 case 'saveNote':begin('journal','Choose what you’d like to keep.',0,messages[i].text);break;
 case 'clearAsk':openPanel('Clear this conversation?',`<div class="stack"><p>Messages and unsent drafts will be removed from this profile. Journal entries and exported files stay intact.</p>${button('clearChat','Clear conversation')}${button('close','Cancel','secondary')}</div>`);break;
 case 'clearChat':resetAI();messages=[];talk.text='';composer='';opening=(opening+1)%questions.length;finish();go('chat');break;
 case 'probe':probe();break;

 case 'toggle':s.habits[i][2]=!s.habits[i][2];draw(false,value);notify(count(s)+' of '+s.habits.length+' habits done');break;
 case 'add':openPanel('Add a habit',`<div class="stack"><label>Sample habit<input type="text" id="habit" maxlength="60" autocomplete="off" placeholder="Stretch for five minutes"></label><p id="err" class="error" role="alert"></p>${button('savehabit','Add to today')}</div>`);break;
 case 'savehabit':if(!addHabit(s,$('habit').value)){$('err').textContent='Enter a new habit name.';$('habit').focus();return}finish();draw(false,'toggle:'+(s.habits.length-1));notify('Habit added');break;
 case 'mood':s.mood=i;draw(false,dialog.open?'':value);if(dialog.open){dialog.querySelectorAll('.moods button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.act===value)))}else notify('Mood updated');break;
 case 'checkin':checkin();break;
 case 'capture':quick();break;
 case 'write':begin('journal');break;
 case 'prompt':begin('journal',tones[s.tone]);break;
 case 'win':begin('positive','What small moment would you like to remember?');break;
 case 'entry':entry(i);break;
 case 'edit':{const t=s.entries.find(e=>e.id===i).type;if(owns(tools6,t))openForm(t,i);else begin(t,'',i);break}
 case 'save':{
 const d=draft;d.value=$('text').value;if(d.clip&&!d.value.trim())d.value='Voice memo';
 if(!write(s,d.type,d.value,d.id,d.date,d.energy)){$('err').textContent='Enter sample text before saving.';$('text').focus();return}
 if(d.clip)s.entries.find(e=>e.id===(d.id||s.next-1)).clip=d.clip;
 finish();if(s.screen==='insights')showHistory(s,d.date);else go(s.screen==='chat'?'chat':'reflect');notify(d.id?'Sample updated':'Saved for '+fmtDate(d.date));break}
 case 'hint':$('hint').hidden=false;break;
 case 'voice':openPanel('Review transcript',`<div class="stack"><p class="subtle">Fictional sample. The microphone stays off.</p><p>“I walked home a different way today and noticed the light on the water.”</p>${button('transcript','Review and edit')}${button('close','Cancel','secondary')}</div>`);break;
 case 'transcript':begin('voice','Check the wording before saving.',0,'I walked home a different way today and noticed the light on the water.');break;
 case 'guide':openPanel('Notice a thought',`<div class="stack"><p>Let a thought come to mind. Try describing it with the words “I’m noticing the thought that…”</p><p class="subtle">You can keep this exercise private without writing anything.</p>${button('step','Continue')}${button('close','Finish here','secondary')}</div>`);break;
 case 'step':openPanel('Choose your response',`<div class="stack"><p>What would you like to do next, even if that thought stays with you?</p>${button('note','Write a reflection')}${button('close','Finish without saving','secondary')}</div>`);break;
 case 'note':begin('guide','What response would you like to choose?');break;
 case 'companion':openPanel('Reflection companion',`<div class="stack"><p class="subtle">Scripted demo · Choose a starting point.</p>${button('comp:hard','Something felt difficult','secondary')}${button('comp:good','Something went well','secondary')}</div>`);break;
 case 'comp':begin('companion',k==='hard'?'What part was most difficult for you?':'What helped things go well?');break;
 case 'affirm':openPanel('Choose an affirmation',affirmations.map((t,j)=>item('pick:'+j,!s.personal&&j===s.affirm?'tick':'heart',t,!s.personal&&j===s.affirm?'Selected':'')).join(''));break;
 case 'pick':s.personal='';s.affirm=i;finish();draw(false,'affirm');break;
 case 'energyOpt':draft.energy=draft.energy==null?5:null;syncEnergy();break;
 case 'calendar':showHistory(s,TODAY);break;
 case 'now':showHistory(s,TODAY,s.mode);break;
 case 'day':showHistory(s,shift(TODAY,i-6));break;
 case 'mode':if(k!==s.mode)showHistory(s,s.chosen,k);break;
 case 'month':s.chosen=nextMonth(s.chosen,i);draw(false,value);break;
 case 'select':s.chosen=k;draw(false,value);break;
 case 'dated':begin('journal','',0,'',s.chosen);break;
 case 'measure':measureStart(s.chosen);break;
 case 'measureNow':measureStart(TODAY);break;
 case 'inputUnit':if(switchInputUnits(bodyDraft,k))measureEditor();else {$('massError').textContent='Check your numbers before switching units.';$('massError').scrollIntoView({block:'nearest'})}break;
 case 'saveMass':{
 const d=bodyDraft;const error=massSave(s,d);
 if(error){$('massError').textContent=error;$('massError').scrollIntoView({block:'nearest'});return}
 s.units=d.unit;finish();showHistory(s,d.date);notify('Measurements saved');break}
 case 'record':measurement(i);break;
 case 'editMass':measureStart(s.chosen,i);break;
 case 'plot':finish();showGraph(k);break;
 case 'plotEntry':s.chosen=s.entries.find(e=>e.id===i).date;finish();showGraph('energy');break;
 case 'span':s.span=i;if(s.focus<shift(s.end,1-i))s.chosen=s.focus=s.end;draw(false,value);break;
 case 'period':{let newEnd=shift(s.end,s.span*i);showHistory(s,newEnd>TODAY?TODAY:newEnd,'trends');break}
 case 'openDay':showHistory(s,k||s.focus);break;
 case 'units':s.units=s.units==='metric'?'imperial':'metric';draw(false,'units');break;

 case 'close':if(!draft&&!bodyDraft&&!form)finish();else dismiss();break;case 'keep':dismiss();break;
 case 'discard':finish();break;
 }
}

// Folded ribbons and a drifting field. Coordinates are in CSS pixels.
function ether(ctx,w,h,cx,cy,R,t,ux,uy,pulse,compact,light){
 ctx.clearRect(0,0,w,h);
 const glow=(x,y,r,c,alpha)=>{
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,c+'00');ctx.globalAlpha=alpha;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)};
 const edge=Math.max(w,h);
 ctx.globalCompositeOperation='lighter';
 glow(cx-R*.6,cy-.18*R,R*2.85,'#126b92',.24);
 glow(cx+.6*R,cy+.23*R,R*2.6,'#5433a7',.25);
 glow(cx-.5*R,cy-.3*R,R*1.45,'#218c9c',.24);
 glow(cx+.35*R,cy-.1*R,R*1.34,'#4261cb',.29);
 const frac=x=>x-Math.floor(x);
 for(let i=1;i<Math.min(460,w*h/2050);i++){
  const a=frac(Math.sin(i*89)*471.33),b=frac(Math.sin(i*14.14)*743.3);
  const x=w*a+Math.sin(t*.4+i)*6,y=h*b+Math.sin(t*.6+i*.3)*7;
  ctx.fillStyle=i%3?'#b5d8ff':'#94ffef';ctx.globalAlpha=(.08+.26*frac(i*.547))*(.8+.2*Math.cos(t+i));
  const size=.6+frac(i*.833)*1.25;
  ctx.fillRect(x,y,size,size)
 }
 if(!compact){
  for(let side of [-1,1]){
   for(let band=0;band<26;band++){
    const u=band/25;ctx.strokeStyle=side<0?'#59c6ff':'#b693ff';ctx.globalAlpha=.014+.027*Math.sin(Math.PI*u);ctx.lineWidth=.65;
    ctx.beginPath();ctx.moveTo(cx+side*R*.6,cy+R*.13);ctx.bezierCurveTo(cx+side*w*.24,cy+(u-.5)*R*1.9,cx+side*w*.32,cy+(side*.85+Math.sin(t*.36+u)*.43)*R,cx+side*w*.65,cy+(.6*(u-.4)-.95*side)*R);ctx.stroke()
   }
  }
 }
 ctx.save();ctx.translate(cx+ux*R*.085,cy+uy*R*.085);
 ctx.scale(R,R);
 ctx.rotate(.09*Math.sin(.63*t)+ux*.14);
 const grad=ctx.createLinearGradient(-1,-.45,.94,.53);
 ['#83ffeb','#58ddfb','#879dff','#cb97ff','#ffb2de'].forEach((c,j)=>grad.addColorStop(j/4,c));
 ctx.strokeStyle=grad;
 const sections=compact?88:152;
 const sw=compact?19:48;
 for(let layer=0;layer<3;layer++){
 const p=t*.46+layer*2.094+uy*.38;
 const points=[];
 for(let j=0;j<=sections;j++){
  const a=j*Math.PI*2/sections,c=Math.cos(a),s=Math.sin(a),
  radius=.79+.096*Math.cos(3*a+p)+.062*Math.sin(2*a-p*1.2)+.038*Math.sin(5*a+p),
  z=Math.sin(2*a+p)*.42+Math.sin(a-1.5*p)*.4,
  lx=radius*c+.09*Math.sin(2*a+p*.7)+.08*ux*z,
  ly=radius*s+.108*Math.sin(2*a-p)+.09*uy*z;
  points.push([lx,ly,.31*Math.sin(2*a+p+.6)*c+.137*Math.cos(a-2*p),.31*Math.cos(2*a+p*.53)*s+.123*Math.sin(2*a+p)])
 }
 for(let i=0;i<=sw;i++){
  const u=i/sw,v=u-.5;
  ctx.beginPath();
  for(let j=0;j<points.length;j++){
   const q=points[j];ctx.lineTo(q[0]+v*q[2],q[1]+v*q[3])
  }
  ctx.closePath();ctx.lineWidth=(i===0||i===sw?1.08:.62)/R;ctx.globalAlpha=(.076+.19*Math.pow(Math.abs(2*v),3)+.07*light)*(compact?.9:1);ctx.stroke();
  if(i%8===0){ctx.lineWidth=.062;ctx.globalAlpha=.022;ctx.stroke()}
 }
 }
 for(let i=0;i<(compact?56:180);i++){
  const a=i*3.884+t*(.08+(i%3)*.018),d=.95+.56*frac(Math.sin(i*6.45)*430)+.1*Math.sin(t*.82+i);
  ctx.globalAlpha=.15+.43*frac(i*.273);ctx.fillStyle=grad;ctx.beginPath();ctx.arc(d*Math.sin(a),d*Math.cos(a),(.47+frac(i*.284)*.84)/R,0,Math.PI*2);ctx.fill()
 }
 if(pulse>.005){ctx.strokeStyle='#b8f2ff';ctx.lineWidth=1/R;ctx.globalAlpha=pulse*.47;ctx.beginPath();ctx.arc(0,0,1+1.1*(1-pulse),0,Math.PI*2);ctx.stroke()}
 ctx.restore();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}

function scripted(text,turn){
 const t=text.toLowerCase();
 if(/\b(suicid(?:e|al)|kill myself|hurt myself|end my life|immediate danger|self[- ]harm|urgent help)\b/.test(t))return {text:'If you’re in immediate danger, contact local emergency services now. You can also reach out to someone you trust. This chat cannot call for help or monitor your safety.',action:'help'};
 if(/\b(session review|prepare for counselling)\b/.test(t))return {text:'What would you like to bring to your next session?',action:'review'};
 if(features.recovery&&/\b(log|record|track) (a |an )?(urge|craving|relapse)\b/.test(t))return {text:'You can record what happened and choose what to include.',action:'recovery'};
 const want=/\b(show|see|open|compare|track|log|add|record|view|check|save|plot)\b/.test(t)||t.trim().split(/\s+/).length<4;
 const route=/\b(trends?|graphs?|charts?|compare)\b/.test(t)?'trends':/\b(calendar|yesterday|history)\b/.test(t)?'calendar':/\b(weight|measurements?|bmi|muscle|waist)\b/.test(t)?'measure':/\b(habits?|routines?)\b/.test(t)?'grow':/\bmood\b/.test(t)?'mood':/\bjournal\b/.test(t)?'reflect':null;
 if(want&&route&&enabledAction(route))return {text:({trends:'Which two things would you like to see together?',calendar:'Which day would you like to revisit?',measure:'You can enter just the readings you took today.',grow:'Which habit would you like to check in on?',mood:'How does this moment feel?',reflect:'Would you like to write something or look back?'})[route],action:route};
 if(!features.ai)return {text:'Your words are here in this conversation.'};
 const options=/\b(tired|exhausted|drained|energy|sleep)\b/.test(t)?['When did you first notice your energy shifting today?','What could you give yourself permission to leave until tomorrow?']:
 /\b(overwhelmed|anxious|worry|worried|stress|stressed|heavy|afraid|pressure)\b/.test(t)?['What feels most pressing right now?','What would make the next few minutes a little easier?']:
 /\b(happy|excited|proud|grateful|love|good)\b/.test(t)?['Which part of that would you like to remember?','What helped make that moment possible?']:
 /\b(work|job|meeting|project)\b/.test(t)?['What part of it followed you home?','What do you wish had gone differently?']:
 ['What part of that feels important to stay with?','What did you notice in yourself as you wrote that?','What do you wish someone understood about it?','Would it help to explore that further, or leave it here for now?'];
 return {text:options[turn%options.length]}
}
let localSession=null;
function resetAI(){epoch++;replying=false;try{localSession?.destroy?.()}catch{}localSession=null}
async function localReply(text,id){
 const lm=window.LanguageModel;
 if(!lm||await lm.availability()!=='available'||id!==epoch)throw Error();
 if(!localSession){
 const a=await lm.create({initialPrompts:[{role:'system',content:'You are a private English journal companion. Respond in one or two sentences, using a '+prefs.style.toLowerCase()+' tone. Ask one thoughtful follow-up question about the user’s words. Do not diagnose or give medical advice.'}]});
 if(id!==epoch){a.destroy();throw Error()}localSession=a
 }
 return {text:String(await localSession.prompt(text)).slice(0,3000)}
}
async function sendMessage(spoken=null){
 if(state.hidden||document.hidden)return;
 const isVoice=typeof spoken==='string';
 const text=(isVoice?spoken:composer).trim();if(!text||replying)return;hush();
 if(!isVoice&&prefs.rhythm&&rhythm.flag){challenge();return}
 const requested=scripted(text,0).action;
 const useAI=!requested&&features.ai&&prefs.model==='device',turn=messages.filter(m=>m.user).length;
 const id=epoch;messages.push({text,user:true});if(!isVoice)composer='';trackBottom=true;replying=true;commitRecords();listenTone(text);draw();
 let response;
 if(useAI){try{response=await localReply(text,id)}catch{response={text:'The device model couldn’t answer. Nothing was sent to a server. Choose scripted replies in Models or keep writing here.'}}}
 else{await new Promise(resolve=>setTimeout(resolve,430));response=scripted(text,turn)}
 if(id!==epoch)return;
 messages.push(response);commitRecords();replying=false;if(state.screen==='chat'&&!state.hidden){
 const focused=document.activeElement===$('message');
 if(!talk.active){draw();if(focused&&!dialog.open)$('message').focus({preventScroll:true})}
 }
 return response
}
let recording=null,voiceID=0,voiceBusy=false;
function stopRecording(){
 voiceID++;let r=recording;recording=null;voiceBusy=false;if(r){r.onend=r.onerror=r.onresult=null;try{r.abort()}catch{}}mix()
}
function voicePanel(message=''){
 stopRecording();
 openPanel('Voice draft',`<div class="stack"><p>This build requests local speech processing only. Review the words before sending.</p><p class="subtle" role="status">${esc(message||'Requires a browser with English on-device speech installed. You can also use your keyboard’s dictation controls.')}</p>${button('listen','Start on-device dictation')}${button('sampleVoice','Try a sample transcript','secondary')}${button('close','Cancel','plain')}</div>`)
}
function addVoice(t){composer=(composer+(composer?' ':'')+t).slice(0,6000);finish();go('chat');$('message').focus()}
async function startRecording(){
 stopRecording();const id=voiceID,Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 const unavailable=()=>{if(id===voiceID)voicePanel('Local dictation is unavailable. No cloud fallback was used. Try the sample or type instead.')};
 try{
 if(!Speech||!('processLocally' in Speech.prototype)||!Speech.available)return unavailable();
 if(await Speech.available({langs:['en-US'],processLocally:true})!=='available')return unavailable();
 if(id!==voiceID||!dialog.open||document.hidden)return;
 const r=new Speech();recording=r;r.lang='en-US';r.processLocally=true;r.interimResults=false;r.continuous=false;
 if(r.processLocally!==true)return unavailable();
 r.onresult=e=>{if(id===voiceID)addVoice(e.results[0][0].transcript)};
 r.onerror=unavailable;r.onend=()=>{if(id===voiceID)voicePanel('No transcript yet. You can try again.')};
 voiceBusy=true;mix();openPanel('Listening',`<div class="stack"><p>Speak one thought, then pause.</p>${button('stopMic','Finish speaking')}${button('close','Cancel','secondary')}</div>`);r.start()
 }catch{unavailable()}
}
let readingReply=null;
function speakerLabel(index,active){
 const b=view.querySelector('[data-act="read:'+index+'"]');
 if(b){b.textContent=active?'Stop voice':'Listen';b.setAttribute('aria-pressed',String(active))}
}
function hush(){
 if(!readingReply)return;
 const id=readingReply.id;readingReply=null;window.speechSynthesis?.cancel();speakerLabel(id,false);mix();refreshReplay()
}
function speakReply(id){
 const was=readingReply?.id===id;hush();
 if(was||!features.voice||!messages[id]||messages[id].user||document.hidden)return;
 const engine=window.speechSynthesis;
 const voice=engine?.getVoices().find(v=>v.localService===true&&/^en(-|_|$)/i.test(v.lang));
 if(!voice||!window.SpeechSynthesisUtterance){if(!talk.active)notify('No local English voice available');return}
 const u=new window.SpeechSynthesisUtterance(messages[id].text);
 u.voice=voice;u.lang=voice.lang;u.rate=.96;readingReply={id,u};speakerLabel(id,true);mix();
 const done=()=>{if(readingReply?.u===u){readingReply=null;speakerLabel(id,false);mix();refreshReplay()}};
 u.onend=done;u.onerror=()=>{if(readingReply?.u===u){done();notify('Voice unavailable')}};
 try{engine.speak(u)}catch{done();notify('Voice unavailable')}
}

let playing=false,soft=1,typing=false,typingTimer,ctxAudio,gain,cutoff,source;
const music=$('music');
function mix(){
 const live=playing&&features.sound&&!document.hidden;
 const strength=prefs.adaptive?(typing?.48:soft):1,level=live&&!voiceBusy&&!readingReply?prefs.volume/100*strength:0;
 if(gain){
 gain.gain.setTargetAtTime(level,ctxAudio.currentTime,voiceBusy?.04:.24);
 cutoff.frequency.setTargetAtTime(prefs.adaptive?(typing?1100:soft<1?1600:6600):10000,ctxAudio.currentTime,.38);
 }else music.volume=Math.max(0,Math.min(1,level))
}
function listenTone(t){
 soft=/\b(overwhelmed|worried|stress|tired|exhausted|sad|quiet|heavy)\b/i.test(t)?.58:1;
 typing=false;mix()
}

function pauseMusic(){playing=false;music.pause();mix();refreshSound()}
async function toggleMusic(){
 if(playing){pauseMusic();return}if(!features.sound||state.hidden)return;const startRev=access.rev;
 try{
 if(!ctxAudio&&window.AudioContext){
 ctxAudio=new AudioContext();gain=ctxAudio.createGain();gain.gain.value=0;cutoff=ctxAudio.createBiquadFilter();cutoff.type='lowpass';source=ctxAudio.createMediaElementSource(music);source.connect(cutoff).connect(gain).connect(ctxAudio.destination)
 }
 if(ctxAudio)await ctxAudio.resume();
 if(document.hidden||state.hidden||!features.sound||access.rev!==startRev)return;
 playing=true;mix();refreshSound();await music.play()
 }catch{pauseMusic();const failed=dialog.querySelector('[data-act="music"]');if(dialog.open&&failed)failed.textContent='Playback unavailable';else notify('Audio unavailable here')}
}
let frame=0,last=0,pulse=0,dx=0,dy=0,x=0,y=0,phase=3;
const field=$('field');
function moving(){return !prefs.still&&features.motion&&!reduce.matches&&!dialog.open&&!document.hidden&&!state.hidden&&state.screen==='chat'}
function paintEther(t){
 frame=0;if(state.screen!=='chat'||state.hidden||document.hidden)return;
 const run=moving();
 if(run&&t&&last&&t-last<(messages.length&&!talk.active?55:31)){frame=requestAnimationFrame(paintEther);return}
 const dt=Math.min(.09,Math.max(0,(t-last)/1000))||0;last=t;
 const w=field.clientWidth,h=field.clientHeight,d=Math.min(window.devicePixelRatio||1,2);
 if(!w||!h)return;
 const scene=layoutFor(w,h);

 if(field.width!==Math.round(w*d)||field.height!==Math.round(h*d)){field.width=Math.round(w*d);field.height=Math.round(h*d)}
 const ctx=field.getContext('2d');if(!ctx)return;
 ctx.setTransform(d,0,0,d,0,0);
 if(run){phase+=dt*(replying?1.7:.58);x+=(dx-x)*.105;y+=(dy-y)*.105;pulse*=.941}
 ether(ctx,w,h,scene.cx,scene.cy,scene.radius,phase,run?x:0,run?y:0,run?pulse:0,false,voiceBusy?.84:playing?.45:0);
 if(run)frame=requestAnimationFrame(paintEther)
}
function scheduleArt(){cancelAnimationFrame(frame);last=0;frame=requestAnimationFrame(paintEther)}
function respond(e){
 if(!moving()||e.target.closest('#foot,header,.thread'))return;
 const r=field.getBoundingClientRect();dx=2*(e.clientX-r.left)/r.width-1;dy=2*(e.clientY-r.top)/r.height-1;
 if(e.type==='pointerdown')pulse=1
}

// Voice chat uses a separate draft, explicit review and turn-by-turn microphone access.
// It shares the text conversation and never starts recording when the mode opens.
const talk={active:false,step:'idle',text:'',answer:'',note:'',session:0};
function beginTalk(){
 if(state.hidden||!features.voice||replying||talk.active)return;
 hush();stopRecording();talk.session++;talk.active=true;
 talk.step=talk.text?'review':'ready';talk.answer='';talk.note=talk.text?'Unsent transcript · Microphone off':'';draw(true);view.focus({preventScroll:true})
}
function closeTalk(redraw=true){
 if(!talk.active)return;
 talk.active=false;talk.session++;hush();stopRecording();
 if(talk.step!=='review')talk.text='';
 talk.step='idle';talk.answer='';talk.note='';
 if(redraw){draw(true);actFocus('voiceChat')?.focus({preventScroll:true})}
}
function voicePage(){
 const headings={ready:'Voice chat',checking:'Checking this device…',listening:'Listening…',review:'Review your words',thinking:'Thinking…',reply:'Voice chat',unavailable:'Voice chat'};
 const tips={ready:'Tap Speak for local dictation. Review your words before sending. Replies may play aloud.',checking:'Looking for on-device English dictation.',listening:'Speak, then pause. Nothing is sent yet.',thinking:'The microphone is off.',unavailable:'Local dictation is unavailable. Use a sample or return to typing.'};
 const content=talk.step==='review'?`<textarea aria-label="Voice transcript" id="spoken" maxlength="6000" rows="3" spellcheck="false">${esc(talk.text)}</textarea>`:
 talk.step==='reply'?`<p class="spokenReply">${esc(talk.answer)}</p>`:`<p>${tips[talk.step]||''}</p>`;
 return `<div class="voicePage ${talk.step}"><div class="voiceCopy"><h1 aria-live="polite">${headings[talk.step]}</h1>${content}<p class="voiceNote" aria-live="polite">${esc(talk.note)}</p></div></div>`
}
function voiceTools(){
 const step=talk.step;
 let main='';
 if(['ready','reply','unavailable'].includes(step))main=actionWithIcon('startTalk','mic',(step==='ready'?'Speak':step==='reply'?'Reply':'Retry'),'primary');
 if(step==='listening')main=button('stopTalk','Finish speaking');
 if(step==='review')main=button('sendTalk','Send');
 if(step==='thinking'||step==='checking')main='<span role="status">Please wait…</span>';
 const secondary=step==='ready'||step==='unavailable'?button('demoTalk','Try a sample','textOption'):step==='review'?button('redoTalk','Discard transcript','textOption'):step==='reply'?button('replay','Listen again','textOption'):'';
 return `<div class="voiceActions">${main}${button('endTalk','End voice chat','secondary')}</div><div class="voiceExtra">${secondary}</div>`
}
function talkState(step,note=''){
 if(!talk.active)return;talk.step=step;talk.note=note;draw(true);
 if(step==='review')$('spoken').value=talk.text
}
function reviewSpeech(t,sample=false){
 if(!talk.active)return;
 stopRecording();talk.text=String(t).trim().slice(0,6000);
 if(!talk.text){talkState('ready','No speech detected. Try again.');return}
 talkState('review',sample?'Sample transcript · Microphone off':'Microphone off')
}
async function listenForTurn(){
 if(!talk.active||!['ready','reply','unavailable'].includes(talk.step))return;
 hush();stopRecording();const id=voiceID,session=talk.session;
 const valid=()=>talk.active&&id===voiceID&&talk.session===session&&!document.hidden;
 function unavailable(note){if(valid()){stopRecording();talkState('unavailable',note||'No cloud fallback was used.')}}
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 try{
 talkState('checking');
 if(!Speech||!('processLocally' in Speech.prototype)||!Speech.available)return unavailable();
 if(await Speech.available({langs:['en-US'],processLocally:true})!=='available')return unavailable();
 if(!valid())return;
 const r=new Speech();r.lang='en-US';r.processLocally=true;r.interimResults=false;r.continuous=false;
 if(r.processLocally!==true)return unavailable();
 r.onresult=e=>{if(valid())reviewSpeech(e.results?.[0]?.[0]?.transcript||'')};
 r.onerror=e=>unavailable(e.error==='not-allowed'?'Microphone access was declined.':'Local speech recognition stopped.');
 r.onend=()=>{if(valid()){stopRecording();talkState('ready','No speech detected. Try again.')}};
 recording=r;voiceBusy=true;mix();talkState('listening');r.start()
 }catch{unavailable()}
}
function stopTalkMic(){try{recording?.stop()}catch{stopRecording();talkState('ready','Recording stopped.')}}
function replayVoice(){
 if(talk.step!=='reply')return;
 if(readingReply){hush();refreshReplay();return}
 speakReply(messages.length-1);
 if(!readingReply){talk.note='No local English voice available.';const label=view.querySelector('.voiceNote');if(label)label.textContent=talk.note;const unavailable=phone.querySelector('[data-act="replay"]');if(unavailable)unavailable.hidden=true}
 refreshReplay()
}
function refreshReplay(){
 if(!talk.active||talk.step!=='reply')return;
 const b=phone.querySelector('[data-act="replay"]');if(b)b.textContent=readingReply?'Stop voice':'Listen again'
}
async function sendTurn(){
 if(!talk.active||talk.step!=='review'||replying)return;
 const words=talk.text.trim();if(!words){$('spoken').focus();return}
 const session=talk.session;talkState('thinking');
 const result=await sendMessage(words);
 if(!result||!talk.active||session!==talk.session||document.hidden)return;
 talk.text='';talk.answer=result.text;talkState('reply',statusLabel());replayVoice()
}
function pauseTalk(){
 if(!talk.active)return;
 stopRecording();hush();
 if(['checking','listening'].includes(talk.step))talkState('ready','Listening stopped when the app was hidden.')
 else if(talk.step==='thinking')closeTalk()
}

function init(){
 bindTracking();
 dialog.addEventListener('input',e=>formInput(e.target));
 dialog.addEventListener('change',e=>formInput(e.target));
 document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||b.disabled||working)return;

 handle(b.dataset.act)
 });
 $('foot').addEventListener('input',e=>{
 if(state.hidden||e.target.id!=='message')return;
 composer=e.target.value;resizeMessage();
 if(prefs.rhythm&&e.inputType==='insertText'&&!e.isComposing&&e.data?.length===1)timing(performance.now());

 if(playing){typing=true;mix();clearTimeout(typingTimer);typingTimer=setTimeout(()=>{typing=false;mix()},1250)}
 });
 $('foot').addEventListener('keydown',e=>{if(e.target.id==='message'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();sendMessage()}});
 dialog.addEventListener('input',e=>{
 const el=e.target;
 if(draft&&el.id==='text')draft.value=el.value;
 if(el.id==='volume'){prefs.volume=Number(el.value);$('vol').textContent=el.value+'%';mix()}
 });
 dialog.addEventListener('change',e=>{
 const el=e.target,k=el.dataset.key,p=el.dataset.pref;
 if(el.dataset.group==='features'){
 if(k==='recovery'&&el.checked){recoveryConsent();return}
 setFeature(k,el.checked);if($('tuning'))$('tuning').hidden=!features.sound;return
 }
 if(el.dataset.group==='prefs'){
 if(k==='rhythm'&&el.checked){rhythmConsent();return}
 prefs[k]=el.checked;if(['large','still','streaks'].includes(k))applyReading();if(k==='rhythm'){resetRhythm();privacy()}mix()
 }
 if(p==='keyProfile')keyProfile=el.value;
 if(p==='model'||p==='style'){resetAI();prefs[p]=el.value;draw();modelPage()}
 if(p&&owns(profile,p)){profile[p]=el.value;if(p==='provider'){profile.selection='0';profile.base=profile.provider==='lan'?'https://home.invalid/v1':'https://example.invalid/v1';modelPage()}}
 });
 dialog.addEventListener('change',()=>commitRecords());
 dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss()});
 for(const evt of ['pointermove','pointerdown'])phone.addEventListener(evt,respond,{passive:true});
 for(const evt of ['pointerleave','pointerup','pointercancel'])phone.addEventListener(evt,()=>{dx=dy=0},{passive:true});
 view.addEventListener('input',e=>{if(e.target.id==='spoken')talk.text=e.target.value});
 view.addEventListener('scroll',()=>{if(state.screen==='chat'&&messages.length&&!talk.active)trackBottom=view.scrollHeight-view.scrollTop-view.clientHeight<40},{passive:true});
 document.addEventListener('keydown',e=>{
 if(state.hidden&&!dialog.open&&e.key==='Enter'&&access.step==='phrase'&&e.target.id==='personalKey'){e.preventDefault();verifyKey(true);return}
 if(state.hidden&&!dialog.open&&e.key==='Escape'){e.preventDefault();cover(false,'manual');return}
 if(e.key==='Escape'&&talk.active&&!dialog.open){e.preventDefault();closeTalk()}});
 window.addEventListener('resize',syncViewport);
 window.visualViewport?.addEventListener('resize',syncViewport);
 window.visualViewport?.addEventListener('scroll',syncViewport);
 reduce.addEventListener('change',scheduleArt);
 const suspend=()=>cover(false,'resume');
 document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();else foreground()});
 document.addEventListener('freeze',suspend);
 window.addEventListener('pagehide',suspend);
 window.addEventListener('pageshow',e=>{if(e.persisted)suspend();else foreground()});
 syncViewport();cover(false,'start');document.fonts?.ready.then(syncViewport)
}


// Voice memos are independent of the speech recognizer. Capture starts only on Record.
let memoRun=null,summaryRun=null;
const validClip=x=>typeof x==='string'&&x.length<1800000&&/^data:audio\/(webm|ogg|mp4|aac|wav);base64,[A-Za-z0-9+/]+={0,2}$/.test(x);
const playback=clip=>validClip(clip)?`<audio controls preload="none" controlslist="nodownload" aria-label="Play voice memo" src="${clip}"></audio>`:'';
function cancelMemo(){
 const m=memoRun;memoRun=null;
 if(m){
 clearTimeout(m.timeout);
 if(m.rec){m.rec.onstop=m.rec.ondataavailable=m.rec.onerror=null;try{if(m.rec.state!=='inactive')m.rec.stop()}catch{}}
 if(m.stream)m.stream.getTracks().forEach(t=>t.stop())
 }
 const p=dialog.querySelector('audio');if(p?.pause)p.pause()
}
function memoStart(reason=''){
 if(!features.voice||!features.journal||state.hidden)return;
 cancelMemo();
 const ready=!!(globalThis.navigator?.mediaDevices?.getUserMedia&&window.MediaRecorder);
 openPanel('Voice memo',`<div class="stack">
 <p>Record up to 30 seconds and listen before saving. Use fictional details and record only your own voice.</p>
 <p class="subtle">Audio stays on this device and goes into encrypted copies if saved. Locking discards a recording in progress. Voice memos are separate from dictation.</p>
 ${reason||!ready?`<p role="status">${esc(reason||'This browser cannot record here. Try a voice draft or type your entry.')}</p>`:''}
 ${ready?button('recordMemo','Record voice memo'):''}${button('speak','Dictate a text draft','secondary')}${button('write','Write an entry','plain full')}</div>`)
}
async function recordMemo(){
 if(state.hidden||document.hidden||memoRun||!features.voice||!features.journal)return;
 pauseMusic();hush();stopRecording();const m={rev:access.rev,parts:[]};memoRun=m;
 const active=()=>memoRun===m&&access.rev===m.rev&&!state.hidden&&!document.hidden&&dialog.open;
 function fail(msg){if(active())memoStart(msg)}
 openPanel('Microphone access',`<div class="stack"><p>Allow microphone access to begin. You can cancel at any time.</p>${button('close','Cancel','secondary')}</div>`);
 try{
 const stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
 if(!active()){stream.getTracks().forEach(t=>t.stop());return}
 m.stream=stream;
 const preferred=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'].find(t=>window.MediaRecorder.isTypeSupported?.(t));
 const rec=m.rec=new window.MediaRecorder(stream,{audioBitsPerSecond:48000,...(preferred?{mimeType:preferred}:{})});
 rec.ondataavailable=e=>{if(active()&&e.data.size)m.parts.push(e.data)};
 rec.onerror=()=>fail('Recording stopped. Try again or write an entry instead.');
 rec.onstop=async()=>{
 stream.getTracks().forEach(t=>t.stop());m.stream=null;
 clearTimeout(m.timeout);
 if(!active())return;
 try{
 const mime=(rec.mimeType||m.parts[0]?.type||preferred||'').split(';')[0].toLowerCase();
 const blob=new Blob(m.parts,{type:mime});
 if(!blob.size||blob.size>1250000||!/^audio\/(webm|ogg|mp4|aac|wav)$/.test(mime))return fail('Try a shorter recording or a different browser.');
 const clip='data:'+mime+';base64,'+to64(new Uint8Array(await blob.arrayBuffer()));
 if(!active())return;
 if(!validClip(clip)||clip.length+state.entries.reduce((n,e)=>n+(e.clip?.length||0),0)>2400000)return fail('The audio limit for this session is full. Try a shorter recording or save a written entry.');
 cancelMemo();draft={type:'memo',clip,id:0,prompt:'Listen to your recording. An optional note will appear beside it.',value:'',original:'',date:TODAY,energy:null,oldEnergy:null};editor()
 }catch{fail('Could not read this recording. Please try again.')}
 };
 rec.start();
 m.timeout=setTimeout(()=>{if(active()&&rec.state==='recording')stopMemo()},30000);
 openPanel('Recording…',`<div class="stack"><p role="status">Microphone on · Stops after 30 seconds</p><div class="recMeter"></div>${button('stopMemo','Stop & review')}${button('close','Discard recording','secondary')}</div>`)
 }catch{fail('Microphone unavailable or permission declined. No recording was saved.')}
}
function stopMemo(){
 const r=memoRun?.rec;
 if(r?.state==='recording'){try{r.stop()}catch{memoStart('Could not finish this recording.')}}
}
function stopSummary(){
 const r=summaryRun;summaryRun=null;try{r?.model?.destroy()}catch{}
}
async function askDevice(){
 const source=$('countSummary'),target=$('suggestion');
 if(!source||!target||state.hidden||!features.ai||summaryRun)return;
 const run=summaryRun={rev:access.rev},lm=window.LanguageModel;
 const valid=()=>summaryRun===run&&run.rev===access.rev&&!state.hidden&&dialog.open&&$('suggestion')===target;
 const summary=source.textContent;
 target.textContent='Checking for an installed model…';
 try{
 if(!lm||await lm.availability()!=='available')throw Error();
 if(!valid())return;
 const model=await lm.create();
 if(!valid()){model.destroy();return}
 run.model=model;
 const out=await model.prompt('Write one neutral question for personal reflection about these summary counts. Do not diagnose, give advice, infer causes or predict risks. Use one short sentence. '+summary);
 if(valid())target.textContent=String(out).slice(0,450)
 }catch{if(valid())target.textContent='The device model is unavailable. Your summary is still here. No cloud service was used.'}
 finally{if(summaryRun===run)stopSummary()}
}


const baseProfile={...profile},baseFeatures={...features},basePrefs={...prefs};
