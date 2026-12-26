'use strict';
// Tripwires for obvious policy regressions. These cannot demonstrate runtime security.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(process.argv[2],'android/src/main',f),'utf8');
const xml=read('AndroidManifest.xml');
const host=read('java/app/ctrlshift/ether/EtherActivity.java');
const key=read('java/app/ctrlshift/ether/DeviceKey.java');
assert.doesNotMatch(xml,/android\.permission\.INTERNET/);
assert.match(xml,/android:allowBackup="false"/);
assert.match(xml,/android:usesCleartextTraffic="false"/);
assert.doesNotMatch(host+key,/addJavascriptInterface|DEVICE_CREDENTIAL|BIOMETRIC_WEAK|setDeviceCredentialAllowed/);
for(const rule of ['BIOMETRIC_STRONG','setAllowedAuthenticators(STRONG)','new BiometricPrompt.CryptoObject(op)',
 'result.getCryptoObject().getCipher()!=op','FLAG_SECURE','setBlockNetworkLoads(true)','setAllowFileAccess(false)',
 'getNoBackupFilesDir()','epoch.pause()','epoch.complete(id)','epoch.permits(id)','web.setVisibility(View.INVISIBLE)']){
 assert(host.includes(rule),rule);
}
for(const rule of ['AndroidKeyStore','setUserAuthenticationRequired(true)',
 'setUserAuthenticationParameters(0, KeyProperties.AUTH_BIOMETRIC_STRONG)','setInvalidatedByBiometricEnrollment(true)']){
 assert(key.includes(rule),rule);
}
console.log('PASS Android source policy checks');
