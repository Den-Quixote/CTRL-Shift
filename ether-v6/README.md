# CTRL:Shift · Ether v6 for Android

An Android development build that keeps the approved conversation experience intact. Use fictional data. This is a separate Android application with its own package ID. Running Flutter at the repository root still launches the historical project.

## Start here

* [Implementation tracker](TRACKER.md) lists evidence and outstanding work.
* [Prometheus instructions](PROMETHEUS.md) define the campaign and its acceptance process.
* [Design reference](reference/CTRL-Shift_Ether_v6.html) is the unmodified, standalone v6 prototype. Its biometrics are simulated and its records are samples. The reference documents apply to that file only.
* [Client](client/ether.js) and [device integration](client/device.js) are the executable UI. The build reuses the approved HTML shell, CSS, embedded typefaces with their license notices, and piano audio. It replaces the prototype script. A standalone copy of the generated client stays locked.

## Build and inspect

From this directory on Linux, with Node 22 or 24, JDK 17, Gradle 8.12 and Android SDK platform 35 installed, use these commands.

```sh
bash test/verify.sh
gradle --no-daemon -p android assembleDebug
find android/build/outputs/apk/debug -name '*.apk' -exec sha256sum {} +
```

The local gate uses bash, GNU diff and sha256sum, Node and a Java runtime with the jdk.compiler module. The first step needs no SDK. Open the **ether-v6/android** directory in Android Studio using the stated local Gradle version or install the resulting debug APK on a dedicated test device. The minimum is Android 11 with a strong enrolled biometric. Use app ID `app.ctrlshift.ether.dev`. Do not use real journals, voices from others, health records or API keys. No signing keys are included.

## How to review a candidate

Use a clean, separate checkout of the full baseline commit recorded in the opening PR. Take the SHA from the owner-reviewed handoff, never from candidate code. Set `BASELINE` to that SHA. From the repository root in an isolated runner without secrets, run the following commands.

```sh
set -eu
: "${BASELINE:?Set the full trusted commit from the handoff}"
TRUST="$(mktemp -d)"
git archive "$BASELINE" ether-v6 | tar -x -C "$TRUST"
bash "$TRUST/ether-v6/test/verify.sh" "$PWD/ether-v6"
npm install --prefix "$TRUST/browser" --no-save --ignore-scripts playwright@1.55.1
"$TRUST/browser/node_modules/.bin/playwright" install --with-deps chromium
NODE_PATH="$TRUST/browser/node_modules" node "$TRUST/ether-v6/test/visual.cjs" "$PWD/ether-v6"
gradle --no-daemon -p ether-v6/android assembleDebug
```

The gate verifies the original archive and rejects changes to the frozen files. It executes the built client against a synthetic host, deliberately breaks three behaviors in temporary copies, and runs Java checks against the candidate's session and storage classes. The visual test renders the pinned reference and the candidate in the same browser, with reduced motion. It compares home, typing, a short keyboard viewport, voice and menu at 320, 390 and 430 CSS pixels. A mismatch writes a pair of PNGs to `results/`. The reference is never regenerated. Browser fixtures cannot validate Android prompts or Keystore.

A workflow in a writable PR can itself be changed. Keep the pinned commit reachable and check the workflow against its trusted copy. For enforcement the owner must separately configure required checks and independent review on main, restrict changes to the checks and workflow, and exclude worker identities from bypass and merge permissions. Until then the checks are advisory. Treat missing, skipped, cancelled or stale runs as unresolved.

## Implementation boundary

Android provides the biometric prompt, prompt-bound Keystore operation, private storage, foreground lock and local WebView. The renderer sends committed snapshots over a dedicated message port. The app has no Internet permission. It blocks remote WebView loads, turns off backup, applies FLAG_SECURE and allows a small set of explicit external help links. The installed client can play the original piano and request local media capabilities. Hardware, WebView, microphone permissions and local speech/model availability need device validation.

A random profile key seals each snapshot with AES-GCM. A biometric-authorized Android Keystore operation wraps or unwraps the key. A single disk worker replaces files atomically. A lock invalidates the session and queues key disposal. The optional extra phrase is an additional UI check after native verification. It does not encrypt the data separately. Message drafts may remain in process memory through locking. The design does not guarantee immediate removal of all plaintext from process memory.

There is one local profile. Changing enrollment, deleting app storage, uninstalling or losing the device can make entries inaccessible. Keep an independently verified encrypted copy of synthetic test records. The snapshot cap is 8 MiB, encrypted text backups are capped at 5 million characters, and voice clips have a separate limit. A failed write, shutdown before acknowledgement or interrupted erase needs device testing. Do not depend on this edition for irreplaceable data.

The app defaults to scripted prompts. The model profile, credential manager and package update screens remain previews. The optional model and local speech paths depend on installed browser capabilities. No credentials are provisioned, providers contacted or software installed through these screens. The device checklist and outstanding work are in the tracker.
