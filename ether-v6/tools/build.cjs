'use strict';
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(root,f),'utf8');
// Extract only the approved shell, fonts and audio. The client has its own executable code.
const ref=read('reference/CTRL-Shift_Ether_v6.html');
if(crypto.createHash('sha256').update(ref).digest('hex')!=='600833b93aecbb4d8e2cd883fce9f38a21ad27993f2447d78401ff35c6a3dbe8')throw Error('Unreviewed reference');
const parts=ref.split(/<script>|<\/script>/);
if(parts.length!==3)throw Error('Reference structure changed');
const js=read('client/ether.js')+'\n'+read('client/device.js')+'\ninit();\n';
if(/<\/script|Simulate biometric match|Explore verification outcomes/i.test(js))throw Error('Unsafe client source');
const digest=crypto.createHash('sha256').update(js).digest('base64');
const head=parts[0].replace('Ether v6 | Interactive reference','Ether v6 | Android development')
 .replace("script-src 'unsafe-inline'","script-src 'sha256-"+digest+"'")
 .replace("connect-src 'none'","connect-src 'none'; frame-src 'none'; object-src 'none'")
 .replace('</style>',read('client/device.css')+'\n</style>');
const data=head+'<script>'+js+'</script>'+parts[2];
fs.mkdirSync(path.join(root,'dist'),{recursive:true});
fs.writeFileSync(path.join(root,'dist/index.html'),data);
console.log('Android client',crypto.createHash('sha256').update(data).digest('hex'));
