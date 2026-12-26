'use strict';
// These test fixtures exist outside the packaged assets. An installed build must use Android.
const {chromium}=require('playwright'), assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),url=require('node:url');
const reference=path.resolve(__dirname,'../reference/CTRL-Shift_Ether_v6.html');
const candidate=path.resolve(process.argv[2]||path.join(__dirname,'..'),'dist/index.html');
const out=path.resolve(process.env.ETHER_RESULTS||'results');
async function capture(browser,source,width,height) {
 const images=new Map(),errors=[];
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,
   locale:'en-CA',timezoneId:'America/Halifax',offline:true,reducedMotion:'reduce'});
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('Network access')});
 page.setDefaultTimeout(6000);
 const act=k=>page.locator('[data-act="'+k+'"]:visible').first().click();
 const snap=async label=>{
   await page.evaluate(async()=>{
     await document.fonts.ready;
     await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
   });
   assert.deepEqual(errors,[]);
   const metrics=await page.evaluate(()=>{
     const size=s=>document.querySelector(s)?.getBoundingClientRect();
     const v=size('.voiceKey'),c=document.getElementById('message');
     return {overflow:document.documentElement.scrollWidth>innerWidth,
       voice:v&&v.width>=44&&v.height>=44&&v.right<=innerWidth&&v.bottom<=innerHeight,
       radius:layoutFor(innerWidth,innerHeight).radius,typing:!!c};
   });
   assert(!metrics.overflow,label+' horizontal overflow');
   if(metrics.typing)assert(metrics.voice,label+' voice reachability');
   if(width===390)assert.equal(metrics.radius,101);
   images.set(label,await page.screenshot({animations:'disabled',caret:'hide'}));
 };
 try {
   await page.goto(url.pathToFileURL(source).href);
   assert.equal(await page.locator('#message').count(),0);
   if(source===reference)await act('unlock');
   else await page.evaluate(()=>{
     // Synthetic host supplies empty records only after the client asks for verification.
     const ch=new MessageChannel();
     ch.port1.onmessage=e=>{
       if(JSON.parse(e.data).type==='ready')window.etherResume();
       if(JSON.parse(e.data).type==='request')ch.port1.postMessage(JSON.stringify({type:'open',session:1,body:null}));
     };
     window.postMessage('ether-native-v1','*',[ch.port2]);
   });
   await act('agree');
   await snap('home');
   await page.fill('#message','A quiet moment today.');
   await snap('typed');
   await page.setViewportSize({width,height:Math.min(440,height)});
   await page.fill('#message','A quiet moment today. A second line. And another. A fourth line.');
   await snap('keyboard');
   await page.setViewportSize({width,height});
   await act('voiceChat');await snap('voice');
   await act('endTalk');await act('menu');await snap('menu');
   await act('hide');
   assert.equal(await page.locator('#message').count(),0);
   return images;
 }finally{await page.close()}
}
(async()=>{
 const browser=await chromium.launch({args:['--disable-gpu']});
 try{
   for(const [w,h] of [[320,640],[390,844],[430,932]]){
     const approved=await capture(browser,reference,w,h);
     const actual=await capture(browser,candidate,w,h);
     for(const [name,png] of approved){
       if(!png.equals(actual.get(name))){
         fs.mkdirSync(out,{recursive:true});
         fs.writeFileSync(path.join(out,w+'-'+name+'-reference.png'),png);
         fs.writeFileSync(path.join(out,w+'-'+name+'-candidate.png'),actual.get(name));
         throw Error('Visual change at '+w+' '+name+'. Review the image pair in '+out);
       }
       console.log('PASS v6 render '+w+' '+name);
     }
   }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
