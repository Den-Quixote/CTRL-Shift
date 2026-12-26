// This module belongs only to the Android client. A static file never opens a profile.
const device = {port:null, session:0, prior:'', saving:0, failure:'', waiting:false, deferred:false, error:false};
const consentVersion='ether-dev-1';
const storedPrefs=['large','still','streaks','adaptive','volume'];
function emptyProfile(){
 const s=initial();
 Object.assign(s,{entries:[],records:{},measures:[],habits:[],daysDone:[],mood:null,next:1,nextMass:1,personal:''});
 return s
}
function requestMatch(){
 if(!state.hidden || document.hidden || device.waiting || dialog.open)return;
 if(!device.port){device.failure='Open the installed Android development app to verify your identity.';gateUI();return}
 device.waiting=true;device.failure='';gateUI();
 device.port.postMessage(JSON.stringify({type:'request'}))
}
function showSaveError(problem){
 device.error=problem;
 let box=document.getElementById('saveWarning');
 if(!box&&problem){
   box=document.createElement('button');box.id='saveWarning';box.type='button';
   box.setAttribute('role','alert');box.onclick=()=>commitRecords(true);phone.appendChild(box)
 }
 if(box){box.hidden=!problem;box.textContent=problem?'Changes not saved. Tap to retry.':''}
}
function commitRecords(force=false){
 if(!device.port||!device.session||!access.agreed||state.hidden)return;
 const settings={};for(const key of storedPrefs)settings[key]=prefs[key];
 const body=JSON.stringify({schema:1,consent:consentVersion,flags:features,settings,marker,records:snapshot()});
 if(!force&&device.prior===body)return;
 device.prior=body;
 try{device.port.postMessage(JSON.stringify({type:'save',session:device.session,seq:++device.saving,body}))}
 catch{device.prior='';showSaveError(true)}
}
function forgetProfile(reason){
 const id=device.session;device.session=0;device.deferred=false;device.prior='';device.waiting=false;
 access.agreed=false;marker=null;
 state=emptyProfile();state.hidden=true;messages=[];opening=0;
 if(id&&reason!=='platform'&&reason!=='cleared'){
   device.port.postMessage(JSON.stringify({type:'lock',session:id}))
 }
}
function receiveDevice(data){
 if(!device.port||!data)return;
 if(data.type==='result'){
   if(data.session===device.session&&data.seq===device.saving){
     if(!data.ok)device.prior='';
     showSaveError(!data.ok)
   }
   return
 }
 if(data.type==='error'){
   if(!state.hidden)cover(false,'platform');
   device.waiting=false;device.failure=({
    'unavailable':'Set up a strong fingerprint or supported face in Android settings, then try again.',
    'denied':'Still locked. Try again when you’re ready.',
    'vault':'Cannot open protected records. Existing data was left in place. Do not clear the app.',
    'erase':'The local vault could not be cleared. Unlock again to check it.'
   })[data.reason]||'Still locked. Please try again.';
   gateUI();return
 }
 if(data.type!=='open'||!Number.isSafeInteger(data.session)||data.session<=0)return;
 if(document.hidden||!state.hidden||!device.waiting||dialog.open){
   device.port.postMessage(JSON.stringify({type:'lock',session:data.session}));device.waiting=false;return
 }
 device.waiting=false;device.failure='';device.session=data.session;device.prior='';
 try{
   TODAY=localDay();
   let restored=emptyProfile();access.agreed=false;marker=null;
   if(data.body!==null){
     const raw=JSON.parse(data.body);check(raw.schema===1&&raw.records&&raw.flags&&raw.settings);
     const result=restore(raw.records);restored=result.state;
     messages=result.messages;opening=result.opening;
     for(const k of Object.keys(baseFeatures))if(typeof raw.flags[k]==='boolean')features[k]=raw.flags[k];
     for(const k of storedPrefs)if(typeof raw.settings[k]===typeof basePrefs[k])prefs[k]=raw.settings[k];
     check(prefs.volume>=0&&prefs.volume<=100);
     marker=raw.marker;check(marker===null||typeof marker==='string'&&marker.length>0);
     access.agreed=raw.consent===consentVersion;
   }
   state=restored;state.hidden=true;
   showSaveError(false);applyReading();if(data.priorWriteFailed)device.failure='A previous change was not saved.';
   if(!access.agreed){access.step='consent';gateUI()}
   else if(marker){access.step='phrase';gateUI()}
   else enterSpace();
   if(data.priorWriteFailed&&!state.hidden)notify('A previous change was not saved.');
 }catch{
   cover(false,'manual');device.failure='This profile cannot be read. The saved file has not been replaced.';gateUI()
 }
}
function bindDevice(){
 window.addEventListener('message',e=>{
   if(device.port||e.data!=='ether-native-v1'||e.ports?.length!==1)return;
   const port=device.port=e.ports[0];
   port.onmessage=event=>{try{receiveDevice(JSON.parse(event.data))}catch{cover(false,'manual')}};
   port.postMessage(JSON.stringify({type:'ready'}))
 })
}
window.etherSuspend=()=>{cover(false,'platform');return true};
window.etherResume=()=>{device.deferred=!!document.hidden;if(device.deferred)return false;if(!state.hidden||access.step!=='prompt')cover(false,'platform');requestMatch();return true};
window.etherBack=()=>{if(dialog.open){dismiss();return true}if(state.hidden)return false;if(talk.active){closeTalk();return true}if(state.screen!=='chat'){go('chat');return true}return false};
bindDevice();
