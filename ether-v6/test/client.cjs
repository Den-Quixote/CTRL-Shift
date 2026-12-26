'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),target=path.resolve(process.argv[2]||root);
const file=fs.readFileSync(path.join(target,'dist/index.html'),'utf8');
const code=file.match(/<script>([\s\S]*?)<\/script>/)[1];
const hash=require('node:crypto').createHash('sha256').update(code).digest('base64');
assert.ok(file.includes("script-src 'sha256-"+hash+"'"),'Client CSP');
assert.ok(file.includes("connect-src 'none'"));
assert.doesNotMatch(code,/Simulate biometric match|Explore verification outcomes|\bfetch\s*\(/);
const tests=[];
function ok(x,name){assert(x,name);tests.push(name)}
// Reuse only the mock DOM preamble. No app code comes from the reference.
const ref=fs.readFileSync(path.join(root,'reference/qa.cjs'),'utf8');
const pre=ref.slice(ref.indexOf('const nodes='),ref.indexOf('const checks='));
const ctx=Function('require','ok','save',pre+';return ctx')(require,ok,()=>{});
ctx.file=file;
const checks=String.raw`
(async()=>{
 const has=(html,name)=>html.includes('data-act="'+name+'"');
 const footer=()=>$('foot').innerHTML;
 const checkWall=label=>ok(state.hidden&&!bar.innerHTML&&!footer()&&!dialog.open&&!view.innerHTML.includes('id="message"'),label);
 checkWall('first paint');
 handle('unlock');handle('agree');handle('menu');checkWall('static file cannot grant access');
 handle('legal');ok(dialog.innerHTML.includes('Terms of Use')&&dialog.innerHTML.includes('Privacy notice'),'public terms');handle('close');
 handle('help');ok(dialog.innerHTML.includes('tel:')&&dialog.innerHTML.includes('sms:'),'public help');handle('close');
 let current=null,id=0,last=0,requests=0,operations=[];
 const port={postMessage(raw){
  const e=JSON.parse(raw);operations.push(e.type);
  if(e.type==='request')requests++;
  if(e.type==='save'){current=e.body;last=e.seq}
  if(e.type==='erase')current=null;
 }};
 const incoming=p=>port.onmessage({data:JSON.stringify(p)});
 const match=(body=current)=>{window.etherResume();incoming({type:'open',session:++id,body})};
 window.events.message({data:'ether-native-v1',ports:[port]});
 ok(operations[0]==='ready','handshake');window.etherResume();
 ok(requests===1,'automatic verification');
 incoming({type:'error',reason:'denied'});checkWall('denied');
 incoming({type:'open',session:98,body:null});checkWall('unsolicited success');
 match();ok(access.step==='consent'&&state.hidden,'notice before access');
 handle('decline');checkWall('decline');
 match();handle('agree');
 ok(!state.hidden&&state.screen==='chat'&&!state.entries.length&&!state.measures.length&&!messages.length,'empty profile');
 ok(JSON.parse(current).consent===consentVersion,'consent version saved');
 ok(has(bar.innerHTML,'menu')&&(bar.innerHTML.match(/<button/g)||[]).length===1&&!file.includes('<nav'),'one menu and no navigation rail');
 ok(!/data-act="(music|settings|capture|speak)"/.test(bar.innerHTML+footer()),'no permanent utility buttons');
 ok(footer().includes('aria-label="Voice chat"'),'voice control');
 for(const w of [320,360,390,430,844,1280]){
  const r=layoutFor(w,840).radius;
  ok([300,340,390,418,520,940].every(h=>layoutFor(w,h).radius===r),'orb width '+w);
 }
 ok(layoutFor(390,440).radius===101,'390 baseline');
 composer=' ';resizeMessage();ok(phone.querySelector('.send').hidden,'empty text');
 composer='Independent draft';resizeMessage();ok(!phone.querySelector('.send').hidden&&!phone.querySelector('.voiceKey').hidden,'voice while typing');
 handle('menu');ok(['settings','music','capture','jump:calendar','jump:trends','jump:grow','jump:reflect','review:7','hide','help'].every(k=>has(dialog.innerHTML,k)),'destinations');finish();
 handle('voiceChat');ok(talk.active&&!recording,'no silent mic');handle('demoTalk');ok(talk.step==='review'&&messages.length===0,'explicit review');
 await sendTurn();handle('endTalk');ok(composer==='Independent draft'&&messages.length===2,'independent drafts');
 ok(!current.includes('Independent draft')&&!current.includes('baseline')&&!current.includes('secret'),'no secret or draft export');
 handle('write');$('text').value='Do not expose <img>';draft.value=$('text').value;draft.energy=0;handle('save');
 ok(metricValue(dayLog(state,TODAY),'energy')===0,'zero energy saved');
 ok(JSON.parse(current).records.entries[0].energy===0,'zero persisted');
 const key=state.entries[0].id;
 handle('entry:'+key);ok(dialog.innerHTML.includes('&lt;img&gt;'),'escape note');
 window.etherSuspend();checkWall('suspend');
 ok(!state.entries.length&&!dialog.innerHTML&&!messages.length&&!device.session,'profile cleared on lock');
 match();ok(!state.hidden&&state.entries[0].id===key&&composer==='Independent draft','restore with active draft');
 handle('checkin');handle('feeling:3');form.values[0]='A walk';handle('saveForm');
 ok(dayLog(state,TODAY).mood===3,'mood and context');
 handle('jump:chat');handle('exercise:recovery');ok(!dialog.open,'opt-in recovery');handle('enableRecovery');finish();
 handle('exercise:recovery');form.rating=0;handle('saveForm');
 ok(metricValue(dayLog(state,TODAY),'intensity')===0,'low intensity');
 handle('exercise:recovery');form.event=3;handle('saveForm');
 ok(metricValue(dayLog(state,TODAY),'events')===2,'milestones');
 handle('measure');for(const [k,v] of Object.entries({weight:'80',height:'200',waist:'90',bone:'3',muscle:'30'}))dialog.events.input({target:{dataset:{body:k},value:v}});
 handle('saveMass');ok(metricValue(dayLog(state,TODAY),'bmi')===20,'BMI from same event');
 for(const k of ['weight','intensity','events','mood','energy','bmi','waist','bone','muscle']){
   const result=graph(state,series(state),k,0);ok(result.includes('plotSvg')&&!/NaN|Infinity/.test(result),'chart '+k)
 }
 handle('jump:grow');handle('add');$('habit').value='Walk';handle('savehabit');handle('toggle:0');handle('dayHabit:0,5');finish();
 ok(habitRun(state,0)===2,'habit history');
 handle('ownAffirm');$('myPhrase').value='Test custom affirmation';handle('setAffirm');
 for(const t of ['defusion','reframe']){handle('exercise:'+t);form.values[0]='Test thought';handle('saveForm');ok(state.entries[0].type===t,'save '+t)}
 handle('review:7');ok(dialog.innerHTML.includes('2 recovery events'),'session review');finish();
 handle('hide');checkWall('manual lock');match();ok(features.recovery&&state.personal==='Test custom affirmation'&&habitRun(state,0)===2,'restart stored profile');
 handle('privacy');ok(!dialog.innerHTML.includes('data-key="biometric"')&&!dialog.innerHTML.includes('code fallback'),'mandatory unlock');
 handle('keySetup');$('personalKey').value=$('confirmKey').value='fictional phrase 432';await verifyKey();
 checkWall('additional phrase enabled');match();ok(access.step==='phrase'&&state.hidden,'personal step');
 $('personalKey').value='wrong long phrase';await verifyKey(true);ok(state.hidden,'wrong phrase');
 $('personalKey').value='fictional phrase 432';await verifyKey(true);ok(!state.hidden,'correct phrase');
 handle('keySetup');$('personalKey').value='fictional phrase 432';await verifyKey(false);finish();
 ok(JSON.parse(current).marker===null,'personal setting saved');
 const valid=current;window.etherSuspend();match('{"schema":93}');checkWall('unreadable data stays locked');ok(current===valid,'no overwrite on invalid import');match();
 incoming({type:'result',ok:false,seq:last,session:id});ok(device.error,'surface write failure');
 commitRecords(true);incoming({type:'result',ok:true,seq:last,session:id});ok(!device.error,'retry saves');
 handle('removeEntry:'+key);handle('deleteNote:'+key);ok(!JSON.parse(current).records.entries.find(x=>x.id===key),'explicit removal');
 handle('erase');handle('eraseNow');checkWall('erase locks');
 ok(current===null&&!composer&&!access.agreed,'erase device state');
 match();ok(access.step==='consent','new consent after erase');
})()`;
vm.runInNewContext(code+'\n'+checks,ctx).then(()=>console.log('PASS '+tests.length+' Android client checks')).catch(e=>{console.error(e);process.exitCode=1});
