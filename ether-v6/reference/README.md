# CTRL:Shift Ether v6 | Developer Gate

**Approved scope** · Interaction reference for development. Production authentication, medical positioning and legal sign-off are open. This packet grants no permission to publish or change a connected repository.

Open `CTRL-Shift_Ether_v6.html` directly in a JavaScript-enabled browser. A file previewer may not execute scripts. Use only fictional information, your own test voice and throwaway phrases. The standalone file embeds fonts, the ambient piano and drawing code. The only external destinations in the interface are explicitly selected Canadian support links.

## Reproduce the most important flows

- **Launch.** Verify there is no flash of chat. View terms or help while locked, cancel, rehearse unsuccessful outcomes and try again. Match, decline, match again and consent. Every launch starts at the wall. Consent is recorded in memory for the current working session.
- **Interrupt.** Type multiple lines, change tabs, restore a suspended page, open and close a modal, edit a journal entry and try locking again. The screen must hide the private DOM, silence playback and stop input. A simulated match restores the draft. In-progress audio is discarded. Password fields do not survive interruption. A file picker may require a new selection if the browser suspends the page.
- **Shared device.** Set a personal check in Privacy & access. Cancel, mistype and retry. An incorrect phrase or late result must leave the wall intact. This extra step checks a sealed temporary marker. It cannot secure the open session.
- **Conversation.** One menu and the waveform remain. Keep the visual radius independent of keyboard height and draft length. At width 390 the base radius is 101 logical pixels. Play piano from the menu. Try a sample voice turn. The existing draft survives. Quick capture has a separate text dictation path and a voice recorder. MediaRecorder requires browser permission and a supported audio type. Saved clips together are limited to 2.4 million encoded characters. A single clip is limited to 30 seconds and 1.25 MB before encoding.
- **Optional records.** Enable Recovery in Modules. Record an urge rated zero and a milestone. Inspect both in Calendar and Trends. Hide the module and turn it on again. Try the two thought exercises, correct a mood response and delete one entry. In Grow, edit the last seven days and set an affirmation.
- **Ownership.** Save an encrypted copy. Round-trip a fictional session, verify that a bad phrase and a changed file are rejected and test erase. Erase locks and removes working records from the session. Reloading the file is a fresh example session. The in-memory demo cannot guarantee memory sanitization. Downloaded copies persist independently.

## Implementation handoff for Prometheus

Read the feature review, the embedded interface and applicable repository governance. Keep April work as history. Use the installed campaign coordination, model router and implementation tracker. Preserve the approved presentation without dispatching independent redesign work. Record worktree, task, model, active assumptions, verification and blockers for every milestone. Keep development routing separate from the user's in-app provider preferences. Work on independent tasks when a dependency is blocked. Resolve routine issues locally. Surface decisions involving irreversible data loss, security policy, publication or cost.

### 1. Native access must precede private rendering

- Make locked the initial state before hydration, navigation restoration, deep links, notifications or previews. Expose only public terms and urgent help. Opening or dismissing those surfaces never authenticates.
- On Android use BiometricPrompt with the agreed strong biometric policy. Bind protected key use to a fresh successful request through the platform keystore. On Apple platforms use LocalAuthentication with biometric-only policy and protected Keychain access tied to the enrolled set. Check capability and enrollment first. Invoke the system prompt automatically at launch and on each return after exposure. Do not draw an imitation operating system prompt in production.
- At screen-off, app-switcher entry, backgrounding, process restart and screen unlock, obscure content before snapshots, release private keys and clear private views. Ensure that an authentication sheet cannot trigger an endless background and prompt loop. Coalesce duplicate lifecycle events. Reject outdated successes after interruption, cancellation or navigation.
- After cancellation, mismatch, lockout, missing enrollment, device change or a failed key operation, keep the screen locked. Offer retry, relevant device settings and a clearly separate recovery route after review. No device PIN bypass, typing-only access, demo switch or time-based grace. Re-check the required personal phrase on a shared-device profile. Document recovery before enrolling a real user.
- Capture evidence on a Pixel with a real enrolled biometric and on an iPhone. Test power-button locking, returning from another app, task snapshots, screen recording limitations, simultaneous callbacks, device restart, revoked enrollment, fallback behaviour and a shared-device scenario. A visible lock screen alone is insufficient proof.

### 2. Data, consent and safety

- Use an established encrypted database and protected media files. Secure the key through native APIs. Test backups, restore, deletion, export versioning, interrupted migrations, process death and complete deletion of derived summaries. Do not store private values in diagnostics, caches, app previews, logs or analytics. Keep v5 imports readable. Do not assume v5 can read records created by v6.
- Preserve local calendar days and individual event timestamps. Rotate the active day at local midnight. Keep multiple check-ins, zero values and missing observations distinct. Preserve all saved data when unloading optional modules. Make stale listeners, grants and models stop when disabled. Review the disclosure for records in disabled modules before export.
- Separate agreement to terms from consent for recording, model processing, timing and recovery. The default chat is scripted. Keep optional device questions limited to the reviewed counts. A future external provider must show the exact context and destination before each permitted transmission. Block automatic fallback. Use scoped credentials held in native secret storage. Never give the companion raw secrets.
- Keep urgent help outside the private gate. Validate links and locale coverage before each public release. The prototype handles a few literal phrases and cannot triage or guarantee detection. Commission clinical safety review before accepting live health content or enabling open-ended model guidance. Avoid diagnostic, treatment and prevention claims. Review the terms against the release operator and actual data flows.
- Handle executable dependencies through platform-approved distribution. Version model and data packs with provenance, licence, compatibility, integrity, user consent, cancellation and rollback. No live billing, ads or third-party service calls are authorized by this reference.

### 3. Evidence and reproducibility

| Check | Evidence |
|---|---|
| Controller and archive | 254 assertions passed in Node 24 with a simulated document, stubbed speech and model providers, and real Web Crypto. Includes first launch, decline, failure, relock, interrupted checks, draft survival, feature toggles, records, partial dates, memo lifecycle, bad archive data and deletion. |
| Structure | 62 rendered markup samples plus the static shell checked for labelled controls, known handlers, duplicate IDs and broken icons. Four embedded fonts were inspected. |
| Browser | 52 observations in an offline Qt WebEngine walkthrough covering 320 × 640, 390 × 844, 844 × 390 and 1320 × 880. Included cancellation, long legal text, personal phrase failure and success, a form interrupted by page suspension, calendar, event charts, optional tools, session erasure and the memo flow. The recorder used a synthetic silent media stream. No external support action was initiated. |
| Still open | Actual OS authentication, snapshot protection, Apple and Android keyboard behaviour, physical microphone and permissions, local speech and model availability, playback quality, real accessibility testing, clinical review and release counsel. |

Run `sha256sum -c SHA256SUMS` after extracting. Run `node qa.cjs` with Node 22 or newer. The optional `node browser.cjs` suite needs Playwright and Chromium. It was syntax checked only. Set `CHROMIUM_PATH` to a local executable if needed. Never run a prototype test with real records or passphrases.

