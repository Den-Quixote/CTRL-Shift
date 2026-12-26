package app.ctrlshift.ether;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;

public final class DeviceTest {
    interface Attempt { void run() throws Exception; }
    static int n;
    static void check(boolean ok,String label){
        if(!ok) throw new AssertionError(label);
        n++;
    }
    static void rejected(Attempt a,String label) throws Exception {
        try{a.run();}catch(Exception expected){check(true,label);return;}
        throw new AssertionError(label);
    }
    public static void main(String[] args) throws Exception{
        Epoch gate=new Epoch();
        check(gate.begin()==0,"no background prompt");
        gate.resume();long a=gate.begin();
        check(a>0&&!gate.permits(a),"locked during challenge");
        check(gate.begin()==0,"no prompt loop");
        gate.pause();gate.resume();long b=gate.begin();
        check(!gate.complete(a),"reject stale callback");
        check(gate.complete(b),"current callback");
        check(!gate.complete(b),"single success");
        check(gate.permits(b)&&!gate.permits(a),"session isolation");
        gate.lock();check(!gate.permits(b),"manual lock");
        long c=gate.begin();gate.lock();check(!gate.complete(c),"cancel");
        long d=gate.begin();check(gate.complete(d),"retry");
        gate.pause();check(!gate.permits(d),"relock on pause");

        File dir=Files.createTempDirectory("ether-test-").toFile();
        KeyGenerator gen=KeyGenerator.getInstance("AES");gen.init(256);
        SecretKey key=gen.generateKey();
        Vault v=new Vault(dir);
        String plain="{\"entry\":\"Synthetic private journal sentence\"}";
        rejected(()->v.save(7,plain),"write before unlock");
        Cipher op=v.prepare(key);
        rejected(()->v.open(7,null),"missing authorized operation");
        rejected(()->v.open(7,Cipher.getInstance("AES/GCM/NoPadding")),"wrong operation");
        check(v.open(7,op)==null,"new profile");
        rejected(()->v.open(7,op),"single operation");
        v.save(7,plain);
        Path path=dir.toPath().resolve("records.gcm");
        byte[] stored=Files.readAllBytes(path);
        check(!new String(stored,StandardCharsets.ISO_8859_1).contains("Synthetic"),"encrypted at rest");
        v.save(7,plain);
        check(!Arrays.equals(stored,Files.readAllBytes(path)),"fresh nonce");
        rejected(()->v.save(6,plain),"expired session");
        rejected(()->v.save(7,"x".repeat(8388609)),"over size limit");
        v.close();rejected(()->v.save(7,plain),"locked");
        check(plain.equals(v.open(8,v.prepare(key))),"restore after restart");
        v.close();
        rejected(()->v.open(9,v.prepare(gen.generateKey())),"wrong key");
        check(plain.equals(v.open(10,v.prepare(key))),"no destructive recovery");
        v.close();byte[] bad=stored.clone();bad[bad.length-1]^=1;
        Files.write(path,bad);rejected(()->v.open(11,v.prepare(key)),"corrupt record");
        check(Arrays.equals(Files.readAllBytes(path),bad),"retain damaged file");
        Files.write(path,stored);v.open(12,v.prepare(key));
        rejected(()->v.erase(11),"no stale erase");
        v.erase(12);check(!v.exists(),"erase");
        Files.delete(dir.toPath());
        System.out.println("PASS "+n+" JVM checks");
    }
}
