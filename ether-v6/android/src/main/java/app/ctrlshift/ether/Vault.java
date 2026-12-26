package app.ctrlshift.ether;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.security.GeneralSecurityException;
import java.security.SecureRandom;
import java.util.Arrays;
import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;

/** Single serial worker only. Android Keystore authorizes each key unwrap. */
final class Vault implements AutoCloseable {
    private static final String ALG = "AES/GCM/NoPadding";
    private static final int NONCE = 12;
    private static final int MAX_BYTES = 8 * 1024 * 1024;
    private static final byte[] KEY = "ctrlshift/ether/key/1".getBytes(StandardCharsets.US_ASCII);
    private static final byte[] DATA = "ctrlshift/ether/records/1".getBytes(StandardCharsets.US_ASCII);
    private final File envelope, data;
    private byte[] key;
    private long session;
    private Cipher prepared;
    private byte[] pending;

    Vault(File dir) {
        envelope = new File(dir, "profile.key");
        data = new File(dir, "records.gcm");
    }
    boolean exists() { return envelope.exists() || data.exists(); }

    Cipher prepare(SecretKey wrappingKey) throws Exception {
        close();
        Cipher cipher = Cipher.getInstance(ALG);
        if (envelope.exists()) {
            pending = read(envelope, NONCE + 32 + 16);
            if (pending.length != NONCE + 32 + 16) throw new IOException("Unreadable key");
            cipher.init(Cipher.DECRYPT_MODE, wrappingKey, new GCMParameterSpec(128, pending, 0, NONCE));
        } else {
            if (data.exists()) throw new IOException("Missing key");
            cipher.init(Cipher.ENCRYPT_MODE, wrappingKey);
        }
        prepared = cipher;
        return cipher;
    }

    String open(long id, Cipher authorized) throws Exception {
        if (id <= 0 || authorized == null || prepared != authorized) {
            throw new GeneralSecurityException("Authentication operation mismatch");
        }
        prepared = null;
        try {
            authorized.updateAAD(KEY);
            if (pending == null) {
                key = new byte[32];
                new SecureRandom().nextBytes(key);
                byte[] wrapped = authorized.doFinal(key);
                write(envelope, authorized.getIV(), wrapped);
            } else {
                key = authorized.doFinal(pending, NONCE, pending.length - NONCE);
                pending = null;
            }
            String json = null;
            if (data.exists()) {
                byte[] input = read(data, MAX_BYTES + NONCE + 16);
                Cipher cipher = Cipher.getInstance(ALG);
                cipher.init(Cipher.DECRYPT_MODE, new SecretKeySpec(key,"AES"),
                        new GCMParameterSpec(128, input, 0, NONCE));
                cipher.updateAAD(DATA);
                byte[] clear = cipher.doFinal(input, NONCE, input.length - NONCE);
                try { json = new String(clear, StandardCharsets.UTF_8); }
                finally { Arrays.fill(clear, (byte)0); }
            }
            session = id;
            return json;
        } catch (Exception ex) {
            close();
            throw ex;
        }
    }

    void save(long id, String json) throws Exception {
        if (session != id || key == null) throw new GeneralSecurityException("Locked");
        byte[] clear = json.getBytes(StandardCharsets.UTF_8);
        try {
            if (clear.length == 0 || clear.length > MAX_BYTES) throw new IOException("Snapshot size");
            Cipher cipher = Cipher.getInstance(ALG);
            cipher.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(key, "AES"));
            cipher.updateAAD(DATA);
            byte[] sealed = cipher.doFinal(clear);
            write(data, cipher.getIV(), sealed);
        } finally { Arrays.fill(clear, (byte)0); }
    }

    private static byte[] read(File file, int limit) throws IOException {
        if (file.length() < NONCE + 16 || file.length() > limit) throw new IOException("Invalid size");
        return Files.readAllBytes(file.toPath());
    }
    private static void write(File to, byte[] iv, byte[] body) throws IOException {
        if (iv.length != NONCE) throw new IOException("Unsupported nonce length");
        File temp = new File(to.getPath()+".new");
        try {
            try (FileOutputStream out = new FileOutputStream(temp)) {
                out.write(iv);
                out.write(body);
                out.getFD().sync();
            }
            Files.move(temp.toPath(), to.toPath(), StandardCopyOption.ATOMIC_MOVE,
                       StandardCopyOption.REPLACE_EXISTING);
        } finally { Files.deleteIfExists(temp.toPath()); }
    }
    void erase(long id) throws Exception {
        if (session != id || key == null) throw new GeneralSecurityException("Locked");
        close();
        for (File file : new File[]{data,envelope}) {
            Files.deleteIfExists(new File(file.getPath()+".new").toPath());
            Files.deleteIfExists(file.toPath());
        }
    }
    @Override public void close() {
        session = 0;
        if (key != null) Arrays.fill(key, (byte)0);
        key = null;
        prepared = null;
        pending = null;
    }
}
