// Run with Node 22+. This is a controller harness with a simulated document.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const file=fs.readFileSync(require('node:path').join(__dirname,'CTRL-Shift_Ether_v6.html'),'utf8');
const code=file.match(/<script>([\s\S]*?)<\/script>/)[1];
const views=[],tests=[];
function ok(x,name){assert(x,name);tests.push(name)}
function save(name,html){views.push([name,html])}
const nodes={};
function el(id){
 return nodes[id]??={id,events:{},style:{setProperty(){}},classList:{toggle(){},remove(){}},innerHTML:'',textContent:'',dataset:{},open:false,scrollTop:0,scrollHeight:44,focus(){document.activeElement=this},showModal(){this.open=true},close(){this.open=false},replaceChildren(){this.innerHTML=''},setAttribute(){},scrollIntoView(){},querySelectorAll(){return []},querySelector(s){return el(s)},addEventListener(n,f){let old=this.events[n];this.events[n]=e=>{old?.(e);f(e)}},pause(){},play(){return Promise.resolve()}}
}
const document={...el('doc'),getElementById:el,body:{},hidden:false},window=el('window');
const ctx={document,window,setTimeout:f=>{f();return 1},clearTimeout(){},requestAnimationFrame(){},cancelAnimationFrame(){},matchMedia:()=>({matches:false,addEventListener(){}}),crypto:require('node:crypto').webcrypto,Blob,TextEncoder,TextDecoder,btoa,atob,ok,save,console,performance};
const checks=String.raw`
(async()=>{
const typeText=t=>{$('text').value=t;dialog.events.input({target:{id:'text',value:t,dataset:{}}})};

ok(state.hidden&&access.step==='prompt'&&!access.agreed,'Cold launch requires biometric wall');
ok(!view.innerHTML.includes('message')&&!bar.innerHTML&&!$('foot').innerHTML,'No private first paint');
save('locked',view.innerHTML);
for(const a of ['menu','settings','jump:calendar','voiceChat','agree','archive:save','hide'])handle(a);
ok(!dialog.open&&state.hidden&&!talk.active&&state.screen==='chat','Pre-unlock data routes blocked');
handle('legal');save('terms',dialog.innerHTML);ok(/Terms of Use/.test(dialog.innerHTML)&&/Health and safety disclaimer/.test(dialog.innerHTML)&&/Privacy notice/.test(dialog.innerHTML),'Full copy available while locked');
ok(!/\b(TBD|TODO|placeholder|draft terms)\b/i.test(dialog.innerHTML),'No incomplete terms');
handle('help');save('support links',dialog.innerHTML);ok(!dialog.innerHTML.includes('data-act="unlock"')&&dialog.innerHTML.includes('tel:')&&dialog.innerHTML.includes('sms:'),'Urgent help without records');
handle('unlock');ok(state.hidden&&access.step==='prompt','No click-through under a public dialog');handle('close');
handle('gate:cancel');ok(state.hidden&&!view.innerHTML.includes('data-act="unlock"'),'Cancellation locked');
for(const step of ['miss','wait','missing']){
 handle('otherBio');save('failure choices',dialog.innerHTML);handle('gate:'+step);save(step,view.innerHTML);
 handle('unlock');ok(state.hidden&&access.step===step,'Locked result '+step);
}
handle('gate:prompt');handle('unlock');ok(state.hidden&&access.step==='consent','Consent required');save('disclosures',view.innerHTML);
handle('decline');ok(state.hidden&&!access.agreed&&access.step==='prompt','Declining locks');
handle('unlock');document.hidden=true;document.events.visibilitychange({});document.hidden=false;document.events.visibilitychange({});handle('agree');
ok(state.hidden&&access.step==='prompt'&&!access.agreed,'Background while deciding renews biometric requirement');

handle('unlock');handle('agree');ok(state.screen==='chat'&&view.innerHTML.includes('mind lately'),'Chat starts first');ok(!document.getElementById('foot').innerHTML.includes('nav'),'No tab bar');
save('first',bar.innerHTML+view.innerHTML+$('foot').innerHTML);
handle('shuffle');ok(opening===1,'Opening rotates');
ok(!prefs.rhythm,'Opt-in starts off');timing(100);ok(rhythm.last===0,'Timing off');
handle('acceptRhythm');for(let t=100;t<=3100;t+=100)timing(t);
ok(rhythm.baseline===100,'Synthetic reference');
for(let t=3500;t<=9500;t+=400)timing(t);
ok(rhythm.flag,'Pace outlier');
composer='Unsent example';await sendMessage();ok(state.hidden&&messages.length===0,'Hold pending draft');save('challenge',view.innerHTML);handle('unlock');ok(composer==='Unsent example','Draft remained');prefs.rhythm=false;resetRhythm();
composer='I feel tired <img>';await sendMessage();ok(messages.length===2&&messages[1].text.includes('energy'),'Scripted question');ok(view.innerHTML.includes('&lt;img&gt;'),'Escaped chat text');
handle('read:1');ok(!readingReply,'No server speech fallback');
window.speechSynthesis={getVoices:()=>[{localService:false,lang:'en-US'},{localService:true,lang:'en-CA'}],speak(u){window.spoken=u},cancel(){}};
window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};
handle('read:1');ok(window.spoken.voice.localService&&window.spoken.lang==='en-CA','Local voice only');handle('read:1');ok(!readingReply,'Stop read-aloud');
handle('saveNote:0');ok(draft.value===messages[0].text,'Chat to journal');handle('save');ok(state.entries[0].text.includes('tired'),'Saved');
handle('speak');await startRecording();ok(dialog.innerHTML.includes('unavailable'),'Local speech unavailable');
handle('sampleVoice');ok(composer.includes('dusk')&&messages.length===2,'Transcript requires review');
composer='Show trends';await sendMessage();ok(messages.at(-1).action==='trends','Trend intent');save('chat',view.innerHTML);
handle('jump:trends');ok(view.innerHTML.includes('plotSvg'),'Chart from chat');save('trends',view.innerHTML);
setFeature('body',false);ok(!view.innerHTML.includes('value="weight"'),'Hide body chart');handle('mode:calendar');ok(!view.innerHTML.includes('data-act="measure"'),'Hide measurements');setFeature('body',true);ok(view.innerHTML.includes('Body measurements'),'Body history preserved');
handle('jump:grow');setFeature('habits',false);ok(state.screen==='chat','Return to chat on unload');setFeature('habits',true);
for(let k of ['menu','settings','modules','privacy','models','vault','updates','package:0','atmos','about','archive:save','archive:open','capture','speak']){handle(k);save(k,dialog.innerHTML);ok(dialog.open&&dialog.innerHTML.includes('title'),'Open '+k);handle('close')}
handle('addKey');handle('rotate');ok(keyVersion===2,'Sample rotation');profile.provider='lan';handle('testRoute');ok(dialog.innerHTML.includes('Blocked'),'Provider scope');profile.provider='remote';handle('testRoute');ok(dialog.innerHTML.includes('Ask before'),'Per-use consent');handle('revoke');ok(!prefs.secret,'Sample revoke');finish();
for(const n of [1,2,0]){handle('advance:0');ok(packages[0].stage===n,'Update phase '+n)}finish();
await toggleMusic();ok(playing,'Playback request');setFeature('sound',false);ok(!playing,'Unload sound');setFeature('sound',true);
prefs.model='device';composer='Test local';await sendMessage();ok(messages.at(-1).text.includes('couldn’t answer'),'Unavailable device model');
window.LanguageModel={availability:async()=>'available',create:async()=>({prompt:async t=>'fake '+t,destroy(){}})};
composer='Next';await sendMessage();ok(messages.at(-1).text==='fake Next','Stubbed device model');
prefs.model='demo';
ok((bar.innerHTML.match(/<button/g)||[]).length===1&&bar.innerHTML.includes('data-act="menu"'),'Only Menu in home header');
ok(!/data-act="(music|settings|capture|speak)"/.test(bar.innerHTML+$('foot').innerHTML),'No permanent utility controls');
ok($('foot').innerHTML.includes('aria-label="Voice chat"')&&$('foot').innerHTML.includes('aria-label="Send message"'),'Labelled voice and send');
for(const w of [320,360,390,430,768,844,1440]){
 const r=layoutFor(w,930).radius;
 ok([245,300,390,440,520,610,819,940,1030].every(h=>layoutFor(w,h).radius===r),'Height independent radius '+w)
}
ok(layoutFor(390,844).radius===101,'390 px baseline');
composer='  ';resizeMessage();
ok(phone.querySelector('.send').hidden&&!phone.querySelector('.voiceKey').hidden,'Empty draft only voice');
composer='My typed thought';resizeMessage();
ok(!phone.querySelector('.send').hidden&&!phone.querySelector('.voiceKey').hidden,'Voice remains with send');
setFeature('voice',false);ok(phone.querySelector('.voiceKey').hidden,'Unload voice');handle('voiceChat');ok(!talk.active,'No hidden start');setFeature('voice',true);
handle('menu');ok(['settings','music','capture','jump:calendar'].every(k=>dialog.innerHTML.includes('data-act="'+k+'"')),'Disclosed controls');
ok(!dialog.innerHTML.includes('&lt;svg'),'Real menu icons');finish();
setFeature('sound',false);menu();ok(!dialog.innerHTML.includes('data-act="music"'),'Piano module off');finish();setFeature('sound',true);
const prior=messages.length;
handle('voiceChat');ok(talk.active&&talk.step==='ready'&&!recording,'Mic off on entry');
const saveTalk=name=>save(name,view.innerHTML+$('foot').innerHTML);
saveTalk('voice ready');ok(!$('foot').innerHTML.includes('&lt;svg'),'Real mic icon');
await listenForTurn();ok(talk.step==='unavailable'&&!recording,'Unsupported speech does not request audio');saveTalk('no speech');
handle('demoTalk');ok(talk.step==='review'&&messages.length===prior&&!recording,'Sample needs explicit send');saveTalk('review transcript');
view.events.input({target:{id:'spoken',value:'I feel tired after my walk.'}});
handle('endTalk');ok(composer==='My typed thought'&&talk.text==='I feel tired after my walk.','Independent drafts');
handle('voiceChat');ok(talk.step==='review'&&view.innerHTML.includes(talk.text),'Voice draft restored');
await sendTurn();ok(talk.step==='reply'&&messages.length===prior+2&&messages[prior].text==='I feel tired after my walk.','Send edited transcript once');saveTalk('voice reply');
ok(readingReply&&readingReply.u.voice.localService,'Read locally');handle('replay');ok(!readingReply,'Stop speaking');handle('endTalk');
ok(!talk.active&&composer==='My typed thought'&&!talk.text,'Voice returns to unsent draft');
class FakeSpeech{
 static async available(o){ok(o.processLocally&&o.langs[0]==='en-US','Only check local language pack');return 'available'}
 get processLocally(){return this.flag}set processLocally(v){this.flag=v}
 start(){this.started=true}abort(){this.aborted=true}stop(){this.stopped=true}
}
window.SpeechRecognition=FakeSpeech;
handle('voiceChat');await listenForTurn();const req=recording;
ok(talk.step==='listening'&&req.started&&req.processLocally&&voiceBusy,'Local recording requested explicitly');saveTalk('listening');
const late=req.onresult;stopTalkMic();ok(req.stopped,'Finish speaking');
req.onresult({results:[[{transcript:'Something I noticed.'}]]});
ok(req.aborted&&!recording&&!voiceBusy&&talk.step==='review'&&talk.text==='Something I noticed.','Review after recording released');
late({results:[[{transcript:'Late answer'}]]});ok(talk.text==='Something I noticed.','Ignore stale speech');
handle('redoTalk');ok(talk.step==='ready'&&!talk.text,'Discard transcript');
await listenForTurn();recording.onerror({error:'not-allowed'});ok(talk.step==='unavailable'&&!recording&&talk.note.includes('declined'),'Permission denied');
await listenForTurn();const interrupted=recording;pauseTalk();ok(interrupted.aborted&&talk.step==='ready'&&!voiceBusy,'Hidden tab stops microphone');
const checking=listenForTurn();handle('endTalk');await checking;ok(!talk.active&&!recording,'End during local speech check');
handle('voiceChat');handle('demoTalk');const sending=sendTurn();handle('endTalk');await sending;ok(!readingReply&&!talk.active&&!replying&&composer==='My typed thought','No late speech when exiting during a reply');
delete window.SpeechRecognition;


const plain=snapshot(),pass='Example only 036',blob=await seal(plain,pass);
ok(!blob.includes('tired')&&!JSON.stringify(plain).includes('secret')&&!JSON.stringify(plain).includes('baseline'),'Export boundary');
const restored=restore(await unseal(blob,pass));ok(restored.messages.length===messages.length&&restored.state.entries[0].text===state.entries[0].text,'Encrypted round trip');
let failed=false;try{await unseal(blob,'wrong example')}catch{failed=true};ok(failed,'Wrong passphrase blocked');
let corrupt=JSON.parse(blob);corrupt.data=(corrupt.data[0]==='A'?'B':'A')+corrupt.data.slice(1);
failed=false;try{await unseal(JSON.stringify(corrupt),pass)}catch{failed=true};ok(failed,'Modified archive rejected');
let invalid=JSON.parse(JSON.stringify(plain));invalid.measures[0].v.weight=-12;failed=false;try{restore(invalid)}catch{failed=true};ok(failed,'Negative import blocked');
state=initial();jump('calendar');save('calendar',view.innerHTML);

ok(shift('2024-02-28',1)==='2024-02-29','Leap day');
ok(shift('2025-01-01',-1)==='2024-12-31','Year rollover');
ok(nextMonth('2024-01-31',1)==='2024-02-01','Short month');
ok(nextMonth(TODAY,1)===TODAY,'Future month blocked');
const past=shift(TODAY,-104);
handle('select:'+past);ok(state.chosen===past&&view.innerHTML.includes('No records for this day'),'Empty date');
handle('dated');typeText('First');dialog.events.input({target:{id:'energy',value:'0'}});handle('save');
ok(state.chosen===past&&metricValue(dayLog(state,past),'energy')===0,'Zero energy is recorded');
handle('dated');typeText('Second');dialog.events.input({target:{id:'energy',value:'8'}});handle('save');
ok(metricValue(dayLog(state,past),'energy')===4,'Mean across day');
handle('dated');typeText('Third');handle('save');
ok(dayLog(state,past).energy.length===2&&metricValue(dayLog(state,past),'entries')===3,'Skipped energy excluded from mean');
handle('edit:3');dialog.events.input({target:{id:'energy',value:6}});handle('close');ok(discarding,'Energy-only edits protected');handle('keep');ok(draft.energy===6,'Energy draft restored');handle('save');
ok(metricValue(dayLog(state,past),'energy')===3,'Historical recalculation');
ok(metricValue(dayLog(state,TODAY),'energy')===7,'Other dates untouched');
handle('edit:3');handle('energyOpt');handle('save');ok(metricValue(dayLog(state,past),'energy')===0,'Clearing a rating keeps genuine zero');
ok(!write(state,'journal','Bad',0,past,11),'Out-of-range invalid');
ok(dayLog(state,shift(past,1)).energy.length===0,'Gaps are empty');
handle('measure');save('measure',dialog.innerHTML);handle('saveMass');ok(dialog.open&&$('massError').textContent,'Blank reading blocked');
const inputMass=(k,v)=>dialog.events.input({target:{dataset:{body:k},value:v}});
inputMass('weight','-1');handle('saveMass');ok(dialog.open&&$('massError').textContent,'Negative reading blocked');
inputMass('weight','80');inputMass('height','200');inputMass('waist','91,5');inputMass('muscle','31');inputMass('bone','3.4');
handle('close');ok(discarding,'Measurement draft protected');handle('keep');ok(bodyDraft.fields.weight==='80','Body draft restored');
handle('inputUnit:imperial');ok(Math.abs(+bodyDraft.fields.weight-176.3698)<.001,'Metric to imperial');
handle('inputUnit:metric');handle('saveMass');
const aDay=dayLog(state,past),recordID=aDay.measures[0].id;
ok(metricValue(aDay,'bmi')===20,'BMI from same observation');ok(metricValue(aDay,'waist')===91.5,'Decimal comma');
ok(metricValue(aDay,'muscle')===31&&metricValue(aDay,'bone')===3.4,'Composition');
handle('measure');inputMass('weight','78');handle('saveMass');
ok(metricValue(dayLog(state,past),'weight')===78&&metricValue(dayLog(state,past),'waist')===91.5,'Last record per metric');
ok(metricValue(dayLog(state,past),'bmi')===20,'No cross-record BMI');
handle('record:'+recordID);save('detail',dialog.innerHTML);handle('editMass:'+recordID);inputMass('waist','92.5');handle('saveMass');
ok(dayLog(state,past).measures.length===2&&metricValue(dayLog(state,past),'waist')===92.5,'In-place measurement edit');
handle('record:'+recordID);handle('plot:waist');ok(state.metrics[0]==='waist'&&state.mode==='trends'&&state.end===past,'Measure to graph');
handle('span:7');ok(series(state).length===7,'Week span');
handle('period:-1');ok(state.end===shift(past,-7),'Earlier period');handle('period:1');ok(state.end===past,'Later period');
handle('now');handle('period:1');ok(state.end===TODAY,'No future dates');
handle('span:90');ok(series(state).length===90,'Quarter span');
ok(Math.abs(decodeFields({fields:{weight:'100',height:'68'},unit:'imperial',initial:{}}).v.weight-45.359237)<.000001,'Imperial input');
for(const v of Object.keys(variants)){
 handle('style:'+v);
 for(const n of [7,30,90]){
 handle('span:'+n);
 setMetric(state,1,'');setMetric(state,0,'energy');setMetric(state,1,'weight');draw();
 save('trends-'+v+'-'+n,view.innerHTML);
 ok(!/NaN|undefined|Infinity/.test(view.innerHTML),'Finite output '+v+' '+n)
 }
}
const data=series(state);
for(const k of Object.keys(metricNames).filter(availableMetric)){
 const markup=graph(state,data,k,0);
 ok(markup.includes('plotSvg')&&!/NaN|undefined|Infinity/.test(markup),'Series '+k)
}
handle('openDay:'+shift(TODAY,-8));ok(state.chosen===shift(TODAY,-8)&&state.mode==='calendar','Day drill-down');
state=initial();draw();ok(!dayLog(state,past).measures.length,'Sample reset');
const bulk=initial();
for(let q=0;q<420;q++)write(bulk,'journal','Sample '+q,0,TODAY,3);
ok(new Set(bulk.entries.map(e=>e.id)).size===bulk.entries.length,'Synthetic ids stay distinct after 420 writes');
const old=bulk.entries.find(r=>r.id<0&&r.type==='journal');
ok(write(bulk,'journal','Revised',old.id,old.date,0)&&old.text==='Revised'&&old.energy===0,'Edit seeded date');
ok(graph(state,series(state),'weight',0).includes('First to last'),'Show measured endpoints');
const sparse=[0,1,2,3,4,5,6].map(n=>({date:shift(TODAY,n-6),energy:n===1||n===5?[0]:[]}));
ok(graph(state,sparse,'energy',0).includes('d="M85 125 M253 125 '),'Gaps have separate paths');
setMetric(bulk,0,'weight');ok(bulk.metrics.join(',')==='weight,energy','Choosing the paired metric swaps the graphs');
setMetric(bulk,1,'');ok(bulk.metrics[1]==='','Single chart mode');

state=initial();jump('chat');composer='Keep a typed draft';draw();
ok(access.agreed&&!state.hidden&&prefs.model==='demo'&&!features.recovery,'Private optional features start disabled');
handle('privacy');ok(!dialog.innerHTML.includes('data-key="biometric"')&&!dialog.innerHTML.includes('device code fallback'),'No biometric off switch or PIN shortcut');finish();
handle('keySetup');save('add personal check',dialog.innerHTML);$('personalKey').value=$('confirmKey').value='a made up phrase 765';await verifyKey();
ok(marker&&state.hidden&&access.step==='prompt'&&!JSON.stringify(snapshot()).includes('765'),'Optional phrase locks immediately and stays out of export');
handle('unlock');save('personal',view.innerHTML);ok(state.hidden&&access.step==='phrase','Match before personal phrase');
$('personalKey').value='a wrong phrase 123';await verifyKey(true);ok(state.hidden,'Wrong phrase blocked');
handle('cancelKey');ok(state.hidden&&access.step==='prompt','Cancel supplemental verification restarts lock');
handle('unlock');$('personalKey').value='a made up phrase 765';const delayed=verifyKey(true);window.events.pagehide({});await delayed;ok(state.hidden&&access.step==='prompt','Stale verification ignored after suspension');
handle('unlock');$('personalKey').value='a made up phrase 765';await verifyKey(true);
ok(!state.hidden&&composer==='Keep a typed draft','Correct personal phrase restores original text');
handle('keySetup');$('personalKey').value='a made up phrase 765';await verifyKey();ok(!marker,'Remove supplemental check requires correct phrase');finish();
for(const e of ['pagehide','pageshow','freeze','visibilitychange']){
 handle('menu');handle('settings');
 if(e==='freeze')document.events.freeze({});else if(e==='visibilitychange'){document.hidden=true;document.events.visibilitychange({});document.hidden=false;document.events.visibilitychange({})}else window.events[e]({persisted:true});
 ok(state.hidden&&!dialog.open&&dialog.innerHTML===''&&!bar.innerHTML&&!$('foot').innerHTML&&access.step==='prompt'&&!view.innerHTML.includes('Keep a typed'),'Relock and scrub '+e);
 handle('unlock');ok(!state.hidden,'New match restores session '+e)
}
await toggleMusic();handle('voiceChat');handle('demoTalk');window.events.pagehide({});
ok(!playing&&!recording&&!readingReply&&!talk.active&&state.hidden,'Background stops media');
handle('unlock');ok(talk.text&&composer==='Keep a typed draft','Two drafts isolated through relock');
handle('voiceChat');handle('redoTalk');handle('endTalk');
const pending=sendMessage();cover();const nBefore=messages.length;await pending;ok(state.hidden&&messages.length===nBefore&&!replying,'Late scripted reply cancelled');handle('unlock');
const setF=(index,v)=>formInput({dataset:{part:String(index)},value:v});
handle('checkin');save('mood details',dialog.innerHTML);handle('saveForm');ok(!!$('formError').textContent,'Require explicit mood');
handle('feeling:4');setF(0,'A <sunny> day');setF(1,'Breathed');cover();
ok(state.hidden&&!dialog.open&&!view.innerHTML.includes('sunny'),'No draft on lock screen');handle('unlock');
ok(form.rating===4&&form.values[1]==='Breathed','Preserve interrupted form');handle('saveForm');
ok(dayLog(state,TODAY).mood===4&&state.entries[0].type==='feeling','Mood with context');
const feelId=state.entries[0].id;handle('entry:'+feelId);ok(!dialog.innerHTML.includes('<sunny>'),'Mood text escaped');
handle('edit:'+feelId);handle('feeling:0');handle('saveForm');ok(dayLog(state,TODAY).mood===0,'Edit mood to lowest level');
setFeature('mood',false);ok(dayLog(state,TODAY).mood===null&&!view.innerHTML.includes('sunny'),'Mood disabled');setFeature('mood',true);
handle('exercise:recovery');ok(!dialog.open,'Recovery disabled by default');
recoveryConsent();save('recovery opt-in',dialog.innerHTML);handle('enableRecovery');finish();
handle('exercise:recovery');save('recovery',dialog.innerHTML);
formInput({id:'rscale',value:'0'});setF(0,'A trigger');setF(1,'Called a friend');handle('saveForm');
ok(metricValue(dayLog(state,TODAY),'intensity')===0,'Real zero intensity');
handle('exercise:recovery');formInput({id:'revent',value:'2'});formInput({id:'rscale',value:'9'});handle('saveForm');
handle('exercise:recovery');formInput({id:'revent',value:'3'});handle('saveForm');
ok(metricValue(dayLog(state,TODAY),'intensity')===9&&metricValue(dayLog(state,TODAY),'events')===3,'Count milestones without inventing intensity');
for(const k of ['intensity','events'])ok(graph(state,series(state),k,0).includes('plotSvg'),'Graph '+k);
setFeature('recovery',false);ok(!dayLog(state,TODAY).entries.some(e=>e.type==='recovery')&&!availableMetric('intensity'),'Recovery hidden when off');
setFeature('recovery',true);ok(metricValue(dayLog(state,TODAY),'events')===3,'Restore disabled module history');
for(const t of ['reframe','defusion']){
 handle('exercise:'+t);save(t,dialog.innerHTML);setF(0,'A difficult thought');setF(1,'A step');handle('close');ok(discarding,'Protect unsaved '+t);handle('keep');handle('saveForm');
 ok(state.entries[0].type===t&&state.entries[0].fields[1]==='A step','Record '+t);
}
ok(state.entries[0].text.includes('noticing the thought'),'Defusion wording');
handle('review:7');save('review',dialog.innerHTML);ok(dialog.innerHTML.includes('3 recovery events')&&!dialog.innerHTML.includes('A difficult thought'),'Private summary by count');
handle('review:90');ok(dialog.innerHTML.includes('90 days'),'Review period switch');finish();
handle('jump:grow');handle('ownAffirm');$('myPhrase').value='Hello <img>';handle('setAffirm');ok(view.innerHTML.includes('Hello &lt;img&gt;'),'Custom phrase escaped');
handle('streakList');handle('historyHabit:0');save('habit history',dialog.innerHTML);
const run0=habitRun(state,0);handle('dayHabit:0,5');ok(habitRun(state,0)>run0,'Prior day completion changes streak');finish();
const round=restore(await unseal(await seal(snapshot(),pass),pass)).state;
ok(round.personal===state.personal&&habitRun(round,0)===habitRun(state,0)&&metricValue(dayLog(round,TODAY),'events')===3,'New fields round trip through encrypted file');
const broken=JSON.parse(JSON.stringify(snapshot()));broken.entries.find(e=>e.type==='feeling').rating=77;let rejected=false;try{restore(broken)}catch{rejected=true}ok(rejected,'Out-of-range mood import rejected');
const rid=state.entries[0].id;handle('removeEntry:'+rid);save('confirm deletion',dialog.innerHTML);handle('deleteNote:'+rid);ok(!state.entries.find(e=>e.id===rid),'Delete a note');
const mid=state.measures[0].id;handle('removeMass:'+mid);handle('deleteMass:'+mid);ok(!state.measures.find(m=>m.id===mid),'Delete measurement');
handle('access');save('reading',dialog.innerHTML);prefs.still=true;applyReading();ok(!moving(),'Reduce motion');finish();
handle('support');save('funding',dialog.innerHTML);prefs.sponsor=true;handle('models');ok(dialog.innerHTML.includes('Preview one-time removal'),'Demo banner scoped to AI settings');handle('noBanner');ok(!prefs.sponsor,'Banner removal');finish();
handle('jump:chat');handle('write');typeText('A protected note');cover();handle('unlock');ok(draft.value==='A protected note','Journal draft protected');finish();
handle('measureNow');inputMass('weight','77');cover();handle('unlock');ok(bodyDraft.fields.weight==='77','Measurement draft protected');finish();

handle('memo');save('memo unsupported',dialog.innerHTML);
ok(!dialog.innerHTML.includes('data-act="recordMemo"'),'Older browsers retain text alternative');finish();
let stopCount=0,opened=0;
const streamTest={getTracks(){return [{stop(){stopCount++}}]}};
globalThis.navigator={mediaDevices:{getUserMedia:async o=>{opened++;ok(o.audio&&!o.video,'Audio only');return streamTest}}};
window.MediaRecorder=class{
 constructor(s){this.state='inactive';this.mimeType='audio/webm;codecs=opus'}
 start(){this.state='recording'}
 stop(){this.state='inactive'}
};
handle('memo');save('memo ready',dialog.innerHTML);ok(opened===0,'No request on entering memo');
const inflight=recordMemo();cover();await inflight;ok(stopCount===1&&!memoRun,'Discard late microphone stream');handle('unlock');
handle('memo');await recordMemo();save('memo capturing',dialog.innerHTML);cover();ok(stopCount===2&&!memoRun,'Stop recorder immediately when hidden');handle('unlock');
handle('memo');await recordMemo();const recorder=memoRun.rec;
recorder.ondataavailable({data:new Blob([new Uint8Array([0,1,2])])});await recorder.onstop();
ok(stopCount===3&&draft.type==='memo'&&validClip(draft.clip)&&!memoRun,'Review before saving memo');save('memo editor',dialog.innerHTML);
const savedClip=draft.clip;typeText('A voice note');handle('save');const memoId=state.entries[0].id;
ok(state.entries[0].clip===savedClip,'Audio attached to note');handle('entry:'+memoId);ok(dialog.innerHTML.includes('audio controls'),'Entry playback control');finish();
const savedSession=restore(await unseal(await seal(snapshot(),pass),pass)).state;
ok(savedSession.entries[0].clip===savedClip,'Voice recording round trip');
setFeature('voice',false);ok(!dayLog(state,TODAY).entries.some(e=>e.id===memoId),'Hide memo while voice unloaded');setFeature('voice',true);
handle('deleteNote:'+memoId);ok(!snapshot().entries.some(e=>e.id===memoId),'Delete saved voice memo');
const savedModel=window.LanguageModel;
let called='',destroyed=0;
window.LanguageModel={availability:async()=>'available',create:async()=>({prompt:async txt=>{called=txt;return 'What stood out?'},destroy(){destroyed++}})};
handle('review:7');$('countSummary').textContent='Two days with entries';ok(!called,'No automatic model review');await askDevice();
ok(called.includes('Two days with entries')&&!called.includes('thought keeps')&&destroyed===1,'Isolated review and release');
finish();window.LanguageModel=savedModel;


for(const k of Object.keys(features))setFeature(k,false);
jump('trends');ok(view.innerHTML.includes('Turn on a tracking module'),'All tracking off empty state');jump('chat');ok(!view.innerHTML.includes('Save to journal'),'Journal off');
handle('erase');save('erase confirmation',dialog.innerHTML);handle('eraseNow');
ok(state.hidden&&!access.agreed&&!state.entries.length&&!state.measures.length&&!state.habits.length&&!messages.length&&!talk.text&&!state.personal&&!marker&&!prefs.rhythm&&!features.recovery,'Erase session resets optional choices and locks');
handle('unlock');handle('agree');ok(!state.hidden&&dayLog(state,TODAY).mood===null,'No invented mood after clearing');restore(snapshot());ok(true,'Empty session can be restored');


})()
`;
vm.runInNewContext(code+'\n'+checks,ctx).then(()=>{
 console.log('PASS '+tests.length+' assertions');
 if(process.argv.includes('--json'))console.log(JSON.stringify(views))
}).catch(e=>{console.error(e);process.exitCode=1});
