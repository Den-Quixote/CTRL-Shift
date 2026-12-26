// Optional browser acceptance pass. Requires Playwright and an installed Chromium.
const { chromium }=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),fs=require('node:fs'),path=require('node:path');
(async()=>{
const url=pathToFileURL(path.join(__dirname,'CTRL-Shift_Ether_v6.html')).href;
const out=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'ether-'));
const browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
const problems=[];
try{
 for(const [width,height] of [[320,640],[390,844],[430,932],[844,390],[1440,950]]){
 const page=await browser.newPage({viewport:{width,height},offline:true,reducedMotion:'reduce',acceptDownloads:true});
 page.on('pageerror',e=>problems.push(e.message));
 page.on('request',r=>{if(/^https?:/.test(r.url()))problems.push('HTTP traffic')});
 const hit=k=>page.locator('[data-act="'+k+'"]:visible').first().click();
 const shot=async k=>{
 const issues=await page.evaluate(()=>[...document.querySelectorAll('main,dialog[open],button,h1,h2,.plot,.compose')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).map(e=>e.dataset.act||e.tagName));
 if(await page.locator('button').evaluateAll(bs=>bs.some(b=>b.textContent.includes('<svg'))))problems.push('Icon source displayed');
 if(issues.length)problems.push([width,k,...issues]);
 await page.screenshot({path:path.join(out,width+'-'+k+'.png')});
 };
 page.setDefaultTimeout(6000);
 await page.goto(url);await page.evaluate(()=>document.fonts.ready);
 const settings=async()=>{await hit('menu');await hit('settings')};
 const isVisible=async key=>page.locator('[data-act="'+key+'"]').first().isVisible();
 await shot('locked');assert.equal(await page.locator('#message').count(),0);
 await hit('legal');assert.match(await page.innerText('dialog'),/Privacy notice/);await hit('close');
 await hit('gate:cancel');await hit('otherBio');await hit('gate:miss');assert.equal(await page.locator('#message').count(),0);
 await hit('gate:prompt');await hit('unlock');await hit('decline');await hit('unlock');await shot('consent');
 await hit('agree');await page.fill('#message','Interrupted example');await page.evaluate(()=>window.dispatchEvent(new Event('pagehide')));
 assert.equal(await page.locator('#message').count(),0);await hit('unlock');assert.equal(await page.inputValue('#message'),'Interrupted example');await page.fill('#message','');
 assert.equal(await page.locator('nav').count(),0);
 assert.equal(await page.locator('#bar button').count(),1);
 assert(await isVisible('menu'));assert(await isVisible('voiceChat'));assert(!await isVisible('send'));
 assert.equal(await page.locator('[data-act=music],[data-act=settings],[data-act=capture]').count(),0);
 await shot('opening');
 const base=await page.locator('.aura').evaluate(el=>el.getBoundingClientRect().width);
 await page.evaluate(()=>{window.observed=[];const render=ether;ether=(...args)=>{window.observed.push(args[5]);return render(...args)};scheduleArt()});
 if(await isVisible('shuffle'))await hit('shuffle');
 await hit('menu');await shot('menu');assert.equal(await page.locator('#pianoLabel').innerText(),'Play piano');
 await hit('settings');await hit('models');
 await page.selectOption('[data-pref=model]','demo');await hit('close');
 await page.fill('#message','Something I may want to keep.');
 assert(await isVisible('send'));assert(await isVisible('voiceChat'));
 if(width<640)await page.setViewportSize({width,height:Math.round(height*.54)});
 await page.fill('#message','A multiline draft. '.repeat(30));await shot('typing');
 assert.equal(await page.locator('.aura').evaluate(el=>el.getBoundingClientRect().width),base);
 const vb=await page.locator('.voiceKey').boundingBox(),sb=await page.locator('.send').boundingBox();
 assert(sb.x+sb.width<vb.x);
 await page.setViewportSize({width,height});
 await page.fill('#message','I feel tired');await hit('send');await page.waitForSelector('.answer');await shot('chat');
 await page.fill('#message','Unsent typed example');await hit('voiceChat');await shot('voice');
 assert.equal(await page.evaluate(()=>recording),null);await hit('demoTalk');
 await page.fill('#spoken','Edited voice example');await hit('endTalk');
 assert.equal(await page.inputValue('#message'),'Unsent typed example');await hit('voiceChat');
 assert.equal(await page.inputValue('#spoken'),'Edited voice example');await shot('review');
 await hit('sendTalk');await page.waitForSelector('.spokenReply');await shot('reply');await hit('endTalk');
 assert.equal(await page.inputValue('#message'),'Unsent typed example');
 assert.equal(await page.locator('.mine').count(),2);
 assert.deepEqual(await page.evaluate(()=>[...new Set(window.observed)]),[base/2]);
 await page.fill('#message','');await hit('menu');await hit('capture');await hit('speak');await hit('sampleVoice');
 assert.match(await page.inputValue('#message'),/dusk/);await page.fill('#message','');

 await hit('saveNote:0');await page.locator('#energy').press('Home');await hit('save');
 await hit('menu');await hit('jump:calendar');assert.match(await page.innerText('.selectedDay'),/Energy 0/);await shot('calendar');
 await page.locator('.segments [data-act="mode:trends"]').first().click();
 await page.selectOption('[data-metric="0"]','waist');await hit('span:90');await shot('trends');
 await hit('jump:chat');await settings();await hit('modules');await shot('modules');
 await page.uncheck('[data-key=voice]');assert(!await isVisible('voiceChat'));await page.check('[data-key=voice]');assert(await isVisible('voiceChat'));
 await page.uncheck('[data-key="body"]');await hit('close');await hit('menu');assert.equal(await page.locator('[data-act=measureNow]').count(),0);await hit('close');
 await settings();await hit('privacy');await hit('archive:save');await page.fill('#pass','fictional phrase for testing');await page.fill('#again','fictional phrase for testing');
 const [save]=await Promise.all([page.waitForEvent('download'),hit('crypt:save')]);
 const copy=await save.path();assert(!fs.readFileSync(copy,'utf8').includes('I feel tired'));
 await hit('menu');await hit('clearAsk');await hit('clearChat');
 await settings();await hit('privacy');await hit('archive:open');
 await page.setInputFiles('#localFile',copy);await page.fill('#pass','fictional phrase for testing');await hit('crypt:open');
 await page.waitForSelector('.mine');assert.match(await page.locator('.mine').first().innerText(),/I feel tired/);
 await settings();await hit('hide');await hit('unlock');
 await hit('menu');await hit('capture');await hit('checkin');await hit('feeling:3');
 await page.fill('[data-part="0"]','Example context');await hit('saveForm');await shot('moodDay');
 await settings();await hit('modules');await page.check('[data-key=recovery]');await hit('enableRecovery');await hit('close');
 await hit('menu');await hit('exercise:recovery');await shot('recovery');await hit('saveForm');
 await hit('menu');await hit('review:7');assert.match(await page.innerText('dialog'),/1 recovery event/);
 await hit('close');await settings();await hit('privacy');await hit('erase');await hit('eraseNow');
 assert(await isVisible('unlock'));await page.close();
 }
}finally{await browser.close()}
console.log('Inspect the layout captures in',out);assert.deepEqual(problems,[])
})().catch(e=>{console.error(e);process.exitCode=1})
