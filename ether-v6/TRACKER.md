# Ether v6 implementation tracker

This is the starting backlog. Record fresh evidence against each candidate commit in the campaign ledger. The browser fixture supplies fictional records and a synthetic device channel. No row here certifies an installed app.

| ID | State at handoff | Evidence required to close |
| --- | --- | --- |
| B0 · Approved design | Frozen | Keep all six v6 files and their checksum manifest byte-identical. The reference has 254 Node assertions. |
| B1 · Client behavior | Local pass | The generated app has its own 69 assertions, including disclosure, voice, access, energy, measurements, trends, habits, recovery, backup state and delete. Three negative controls must fail for their intended reasons. |
| B2 · Session and records | Local pass | 28 JVM checks cover expiry, stale callbacks, round trips, wrong keys, tampered data, oversized records and erase. Source checks are additional tripwires. These do not run Android Keystore. |
| A1 · Reproducible Android build | Pending independent build | Clean checkout, JDK 17, SDK 35 and Gradle 8.12. Assemble debug. Record environment, SHA, APK digest, manifest permissions and packaged asset digest. Inspect the built APK for reference-only controls and unexpected assets. |
| A2 · Real lock and persistence | Device evidence required | Execute the device matrix below. No release if a private frame leaks, an alternative unlock works or a failed restore overwrites the profile. |
| A3 · Visual parity | Browser evidence only | Compare reference and generated UI with motion paused. Require exact matches for 15 browser states plus manual Pixel tests for real keyboard, display cutout, gestures, accessibility and continuous motion. |
| A4 · Records | Implemented, device checks open | Create, edit, delete and restore multiple same-day entries, energy 0 and 10, mood, optional recovery, weight, muscle, bone, height, BMI and circumferences. Verify charts, selection, units, missing days, month boundaries, timezone changes and date rollover while still open. |
| A5 · Resilience | Pending | Test rapid backgrounding after save, low disk, storage limits, interruption, upgrade and encrypted backup round trips. Address late saves, oversized media, long-running date rollover and recovery after invalidated enrollment before real use. |
| A6 · Voice and audio | Partial | Validate mic consent, denial, stop on lock, no residual capture, local transcript review, independent drafts, audio ducking, memo restoration and no speech network fallback. Add a native local speech route where the WebView lacks it. |
| A7 · Local inference | Partial | Scripted by default. Verify actual supported local model paths, offline device installation, memory and latency, cancellation, consent and failure disclosure. Keep sensitive features local by default. |
| A8 · Vault and modules | Partial | UI flags and a journal encryption key are separate from an API secret store. Add isolated platform credential storage, real component loading and unloading, signed updates and rollback. Routing, credential and update previews cannot claim success. |
| A9 · Pre-release | Pending | Review threat model, enrollment recovery, accessibility, privacy and terms for actual data flows, asset distribution, supported devices, deletion and migration. Decide any production or cross-platform architecture explicitly. No release authorization is implied. |

## Device matrix for A2 and A3

Use a dedicated device and synthetic data. Keep secure window flags enabled. Record binary hash, Android and WebView versions, outcome and reviewer. Use observation or redacted test assertions where screen capture is blocked.

1. Start fresh. Expect a real OS strong biometric challenge before consent. Cancel, fail or lack enrollment. Only retry, notices and urgent help remain accessible. No seed data or app PIN. After a valid challenge decline terms, then retry. Accept and expect the empty Ether conversation.
2. Enter an unsent message, open a draft or a detailed view, switch apps, inspect Recents, turn the display off, unlock the phone and return. Immediately require a fresh biometric. Include interrupted prompts and rapid repeats. Reject stale success. Check for a private frame before, during and after the transition. Repeat after process death.
3. Save synthetic data and wait for the write result. Force-stop and reopen. Check the same calendar dates, metrics, graph points and messages after verification. Check wrong extra phrase, changed enrollment on a disposable test profile and corrupted copies. Do not erase an unreadable vault automatically.
4. At narrow, regular and wide widths type a multiline message and open and close the software keyboard. The orb can move but keeps its width-derived radius. Check touch response, still mode, voice button, send affordance, menu, piano, screen reader, large text and landscape. Confirm no utility bar appears.
5. Verify optional typing timing starts off, measures no key content, can only request re-verification and clears when disabled. Deny mic permission. Confirm no cloud fallback or silent recording. Verify cancellation stops audio and model work.
6. Export, validate and restore a disposable encrypted copy with an invented phrase. Try a wrong phrase and damaged data first. Check erase confirmation and cold restart. A fresh profile must require verification and consent again.

## Evidence record

Store private evidence outside the repository. Each record needs the task ID, UTC timestamp, exact base, trusted and candidate commits, environment, command or device steps, expected and observed outcomes, exit status, artifact digest, independent review, known gaps and next step. Use pending, working, blocked, verified or rejected. A skipped test cannot close a task.
