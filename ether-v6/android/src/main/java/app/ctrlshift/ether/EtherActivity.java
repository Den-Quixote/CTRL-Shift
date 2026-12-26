package app.ctrlshift.ether;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.net.Uri;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.view.View;
import android.view.WindowManager;
import android.webkit.*;
import android.widget.TextView;
import android.widget.FrameLayout;
import org.json.JSONObject;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import javax.crypto.Cipher;

/** Development host for the bundled Ether client. No remote document can enter this WebView. */
public final class EtherActivity extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net";
    private static final String PAGE = ORIGIN + "/index.html";
    private static final int STRONG = BiometricManager.Authenticators.BIOMETRIC_STRONG;
    private static final int MIC = 17;
    private final Epoch epoch = new Epoch();
    private final ExecutorService disk = Executors.newSingleThreadExecutor();
    private CancellationSignal cancellation;
    private WebMessagePort port;
    private WebView web;
    private Vault vault;
    private boolean ready, micRequest;
    private long resumeTicket;
    private long activeSession;
    private boolean unsaved;

    @Override protected void onCreate(Bundle ignored) {
        // Never restore a previously visible private page through Activity state.
        super.onCreate(null);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
        getWindow().setDecorFitsSystemWindows(false);
        vault = new Vault(getNoBackupFilesDir());
        web = new WebView(this);
        web.setSaveEnabled(false);
        web.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);
        web.setBackgroundColor(Color.rgb(7,12,25));
        WebSettings s = web.getSettings();
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setBlockNetworkLoads(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setDomStorageEnabled(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        s.setJavaScriptEnabled(true);
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setSupportMultipleWindows(false);
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest r) {
                return new WebResourceResponse("text/plain","UTF-8",403,"Offline",null,
                        new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) {
                if(r.isForMainFrame() && r.hasGesture()) openPublicLink(r.getUrl());
                return true;
            }
            @Override public void onPageFinished(WebView w,String url) {
                if (!PAGE.equals(url) || port != null || isDestroyed()) return;
                WebMessagePort[] pair = web.createWebMessageChannel();
                port = pair[0];
                port.setWebMessageCallback(new WebMessagePort.WebMessageCallback(){
                    @Override public void onMessage(WebMessagePort p,WebMessage message) {
                        if (p == port && !isDestroyed()) receive(message.getData());
                    }
                });
                web.postWebMessage(new WebMessage("ether-native-v1",new WebMessagePort[]{pair[1]}),Uri.parse(ORIGIN));
            }
        });
        web.setWebChromeClient(new WebChromeClient(){
            @Override public void onPermissionRequest(PermissionRequest r) {
                String[] resources=r.getResources();
                if (!epoch.permits(activeSession) || !ORIGIN.equals(r.getOrigin().getScheme()+"://"+r.getOrigin().getAuthority())
                        || resources.length!=1 || !PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resources[0])) {
                    r.deny(); return;
                }
                if(checkSelfPermission(Manifest.permission.RECORD_AUDIO)==PackageManager.PERMISSION_GRANTED) {
                    r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                } else {
                    // Never retain a microphone capability across a permission sheet. Require a new tap.
                    r.deny();
                    if(!micRequest){
                        micRequest=true;
                        requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO},MIC);
                    }
                }
            }
        });
        FrameLayout frame=new FrameLayout(this);
        frame.setBackgroundColor(Color.rgb(7,12,25));
        frame.addView(web);
        setContentView(frame);
        frame.setOnApplyWindowInsetsListener((v,insets)->{
            android.graphics.Insets gaps=insets.getInsets(android.view.WindowInsets.Type.systemBars()
                |android.view.WindowInsets.Type.displayCutout()|android.view.WindowInsets.Type.ime());
            v.setPadding(gaps.left,gaps.top,gaps.right,gaps.bottom);
            return android.view.WindowInsets.CONSUMED;
        });
        try(InputStream in=getAssets().open("index.html"); ByteArrayOutputStream buf=new ByteArrayOutputStream()){
            byte[] bytes=new byte[16384];int n;
            while((n=in.read(bytes))!=-1)buf.write(bytes,0,n);
            web.loadDataWithBaseURL(PAGE,new String(buf.toByteArray(), StandardCharsets.UTF_8),
                    "text/html","UTF-8",PAGE);
        }catch(Exception e){ fatal(); }
    }
    @Override public void onRequestPermissionsResult(int code,String[] names,int[] grants) {
        super.onRequestPermissionsResult(code,names,grants);
        if(code==MIC)micRequest=false;
    }
    private void openPublicLink(Uri uri) {
        String dest=uri.toString();
        String action;
        if(dest.equals("tel:988?oai_link_source=model_response_hotline"))action=Intent.ACTION_DIAL;
        else if(dest.equals("sms:988?oai_link_source=model_response_hotline"))action=Intent.ACTION_SENDTO;
        else if(dest.equals("https://988.ca/?oai_link_source=model_response_hotline"))action=Intent.ACTION_VIEW;
        else return;
        try{startActivity(new Intent(action,uri));}catch(android.content.ActivityNotFoundException e){
            android.widget.Toast.makeText(this,"No compatible app installed.",android.widget.Toast.LENGTH_SHORT).show();
        }
    }
    private void fatal(){
        TextView v=new TextView(this);
        v.setText("CTRL:Shift is locked. The local client could not start.");
        v.setPadding(40,100,40,40);
        setContentView(v);
    }
    @Override protected void onResume(){
        super.onResume();epoch.resume();web.onResume();if(ready)presentGate();
    }
    private void presentGate(){
        if(!epoch.foreground()||!ready)return;
        final long ticket=++resumeTicket;
        web.evaluateJavascript("window.etherSuspend()", result->{
            if(ticket!=resumeTicket||!epoch.foreground()||isDestroyed())return;
            if(!"true".equals(result)){fatal();return;}
            // Do not reveal a stale frame from before pause while the wall is painting.
            web.postVisualStateCallback(ticket,new WebView.VisualStateCallback(){
                @Override public void onComplete(long drawn){
                    if(drawn!=resumeTicket||!epoch.foreground()||isDestroyed())return;
                    web.setVisibility(View.VISIBLE);
                    web.evaluateJavascript("window.etherResume()",null);
                }
            });
        });
    }
    private void invalidate(){
        activeSession=0;
        epoch.lock();
        if(cancellation!=null)cancellation.cancel();
        cancellation=null;
        disk.execute(vault::close);
    }
    @Override protected void onPause(){
        ++resumeTicket;
        web.setVisibility(View.INVISIBLE);
        epoch.pause();
        invalidate();
        web.evaluateJavascript("window.etherSuspend()",null);
        web.onPause();
        super.onPause();
    }
    @Override protected void onDestroy(){
        if(port!=null)port.close();
        port=null;
        disk.execute(vault::close);
        disk.shutdown();
        web.destroy();
        super.onDestroy();
    }
    @Override public void onBackPressed(){
        web.evaluateJavascript("window.etherBack()", r->{if(!"true".equals(r))finish();});
    }
    private void send(String type,Object... fields) {
        if(port==null||!epoch.foreground()||isDestroyed())return;
        try{
            JSONObject msg=new JSONObject().put("type",type);
            for(int i=0;i<fields.length;i+=2)msg.put((String)fields[i],fields[i+1]);
            port.postMessage(new WebMessage(msg.toString()));
        }catch(Exception e){invalidate();web.setVisibility(View.INVISIBLE);fatal();}
    }
    private void receive(String json) {
        try{
            JSONObject msg=new JSONObject(json);
            String type=msg.getString("type");
            if(type.equals("ready")){
                if(!ready){ready=true;presentGate();}
                return;
            }
            if(!epoch.foreground())return;
            if(type.equals("request")){authenticate();return;}
            long id=msg.getLong("session");
            if(!epoch.permits(id))return;
            switch(type){
                case "lock":invalidate();break;
                case "save":persist(id,msg.getLong("seq"),msg.getString("body"));break;
                case "erase":
                    epoch.lock();activeSession=0;
                    disk.execute(()->{
                        try{vault.erase(id);DeviceKey.remove();}
                        catch(Exception e){runOnUiThread(()->{if(epoch.idle())send("error","reason","erase");});}
                    });
                    break;
                default:break;
            }
        }catch(Exception e){invalidate();send("error","reason","denied");}
    }
    private void persist(long id,long seq,String body){
        disk.execute(()->{
            boolean done;
            try{vault.save(id,body);done=true;}catch(Exception e){done=false;}
            final boolean ok=done;
            runOnUiThread(()->{
                unsaved=!ok;
                if(epoch.permits(id))send("result","session",id,"seq",seq,"ok",ok);
            });
        });
    }
    private void fail(long id,String reason){
        if(!epoch.pending(id))return;
        invalidate();send("error","reason",reason);
    }
    private void authenticate(){
        long id=epoch.begin();if(id==0)return;
        if(getSystemService(BiometricManager.class).canAuthenticate(STRONG)!=BiometricManager.BIOMETRIC_SUCCESS){
            fail(id,"unavailable");return;
        }
        disk.execute(()->{
            try{
                Cipher op=vault.prepare(DeviceKey.get(vault.exists()));
                runOnUiThread(()->showBiometrics(id,op));
            }catch(Exception e){runOnUiThread(()->fail(id,"vault"));}
        });
    }
    private void showBiometrics(long id,Cipher op){
        if(!epoch.pending(id))return;
        cancellation=new CancellationSignal();
        try{
            BiometricPrompt prompt=new BiometricPrompt.Builder(this)
                .setTitle("Unlock CTRL:Shift")
                .setSubtitle("Verify to open your local profile")
                .setAllowedAuthenticators(STRONG)
                .setNegativeButton("Cancel",getMainExecutor(),(d,which)->fail(id,"denied")).build();
            prompt.authenticate(new BiometricPrompt.CryptoObject(op),cancellation,getMainExecutor(),
                new BiometricPrompt.AuthenticationCallback(){
                    @Override public void onAuthenticationError(int code,CharSequence text){fail(id,"denied");}
                    @Override public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult result){
                        if(!epoch.pending(id))return;
                        if(result.getCryptoObject()==null||result.getCryptoObject().getCipher()!=op){
                            fail(id,"denied");return;
                        }
                        disk.execute(()->{
                            try{
                                String records=vault.open(id,op);
                                runOnUiThread(()->{
                                    if(!epoch.complete(id))return;
                                    cancellation=null;activeSession=id;
                                    send("open","session",id,"body",records==null?JSONObject.NULL:records,
                                            "priorWriteFailed",unsaved);
                                });
                            }catch(Exception ex){runOnUiThread(()->fail(id,"vault"));}
                        });
                    }
                });
        }catch(Exception e){fail(id,"unavailable");}
    }
}
