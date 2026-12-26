'use strict';
// Each negative control must fail at the intended assertion, never just a syntax error.
const assert=require('node:assert/strict'),fs=require('node:fs'),p=require('node:path');
const {spawnSync}=require('node:child_process');
const [root,tmp]=process.argv.slice(2);
const dir=fs.mkdtempSync(p.join(tmp,'mutation-'));
for(const folder of ['tools','client','reference']){
 fs.cpSync(p.join(root,folder),p.join(dir,folder),{recursive:true});
}
const js=p.join(dir,'client/ether.js'),src=fs.readFileSync(js,'utf8');
const run=file=>spawnSync(process.execPath,[file,dir],{cwd:dir,encoding:'utf8',timeout:30000});
for(const [pattern,change,expected] of [
 ['const radius=Math.min(138,Math.max(74,Math.round(w*.258)));','const radius=h*.1;','orb width 320'],
 ["case 'unlock':if(access.step==='prompt')requestMatch();break;","case 'unlock':state.hidden=false;break;",'static file cannot grant access'],
 ["iconButton('voiceChat','wave','Voice chat','voiceKey ic')","''",'voice control']
]){
 assert(src.includes(pattern),'Mutation fixture needs independent review: '+expected);
 fs.writeFileSync(js,src.replaceAll(pattern,change));
 const build=run('tools/build.cjs');
 assert.equal(build.status,0,build.stderr.slice(0,250));
 const test=run(p.join(__dirname,'client.cjs'));
 assert.equal(test.status,1,'Regression slipped through: '+expected);
 assert(test.stderr.includes('AssertionError [ERR_ASSERTION]: '+expected),test.stderr.slice(0,400));
 console.log('Caught regression: '+expected);
}
