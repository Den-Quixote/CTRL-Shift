# CTRL:Shift | Feature review, Ether v6

26 December 2026 · [Concept summary](https://ctrl-shift.app/) compared with Ether v5 and the new interactive edition.

**Decision.** Use v6 for interaction design and implementation planning. Keep real health information out of the prototype. Native authentication, secure persistent storage and production consent still need dedicated release tests.

## First minute

1. The first screen is the biometric wall. Cancel, then choose **Explore verification outcomes** to see mismatch, missing sensor and lockout. Every unsuccessful result stays locked. **Terms & privacy** and **Urgent help** remain readable without access to records.
2. Choose **Simulate biometric match**. Read the short notice and open the full terms if desired. Declining returns to the wall. Agreeing opens the conversation. The choice lasts for this tab’s working session.
3. Leave a message unsent. Switch tabs and return. Verify that a new prompt comes first. To rehearse a shared phone, choose **Menu → Settings → Privacy & access → Add a personal check**. Enter an invented test phrase. A match must precede the phrase on every return.
4. Open **Menu → Settings → Modules**. Recovery starts off so the menu never discloses a recovery feature before the user chooses it.

## Coverage of the published concept

| Area | V5 gap and v6 experience | Remaining boundary |
|---|---|---|
| Purpose between counselling visits | Session review collects 7, 30 or 90 days of counts, highlights paired observations and links back to an entry date. Write a private appointment note. | No clinician access, transfer or monitoring. Sample history affects summaries. |
| Conversation and behaviour patterns | The orb, piano, opening questions and persistent voice waveform remain. A device question is an explicit action in Session review using visible counts in a fresh model session. | Requires compatible local inference. No continuous profiling, clinical prediction or medical interpretation. |
| Daily habits | Grow adds per-habit consecutive days and editable seven-day history to the existing completion checklist. Streak text can be hidden. | Only dated completions count. Older v5 archives have aggregate habit counts and cannot reconstruct individual past streaks. |
| Mood | Multiple check-ins on the same day now include a trigger and response. Each can be corrected or removed. The latest saved check-in sets the daily mood. | Example mood readings are part of the seed data. Erase the session for an empty history. |
| Journal, positives and energy | Text entries, positive moments and optional 0 to 10 energy remain. Calendar now offers deletion with confirmation. | Skipped ratings are excluded. Zero remains a value. |
| Voice | The waveform opens reviewed conversation turns. Quick capture offers dictation into a draft and a separate playable voice memo with an optional note and energy. | Memo recording is capped at 30 seconds with a session audio size limit. Permission and recorder support are required. Dictation separately requires local English recognition. |
| Recovery | Opt in to log cravings, urges, returns to use or behaviour, and milestones. Capture intensity, circumstances and response. Graph daily event counts and peak intensity. | No punitive reset or diagnostic scoring. Milestones have no intensity. Hidden logs remain in encrypted copies. |
| Cognitive reframing | Journal and Quick capture include an exercise covering the situation, thought, evidence in each direction and an alternative perspective. | A self-guided exercise. No clinical recommendation. |
| Thought defusion | The separate exercise restates the thought as something noticed, then asks for a label and a chosen action. | Users can leave without saving. |
| Affirmations | Choose a suggested phrase or write your own in Grow. The selected phrase travels with an encrypted export. | One active custom phrase. No scheduled notification. |
| Calendar and graphs | Existing journal, energy, mood, habit and body views are joined by recovery graphs. Select a date, compare metrics and return to the record. | Daily summaries describe recorded observations. Missing data is unknown. |
| Body tracking | Weight, muscle and bone mass, height, calculated BMI and 13 circumference sites remain. Measurements can be edited or deleted. | BMI uses a single paired height and weight. No diagnosis or body composition estimation. |
| Ten modules | Independently control Journal, mood, recovery, exercises, habits, body, voice, companion, light and piano. Unloading hides related records and stops relevant media. | True runtime unloading and hardware resource measurement belong in native builds. |
| Access and ownership | Mandatory lock precedes consent, chat and records. Manual lock, background return, restored page, cancellation, mismatch and unavailable biometrics have dedicated states. An optional personal phrase supplements the match. | The biometric result is simulated. A shared phone can have several people enrolled. The phrase verifies a temporary marker only. |
| Typing rhythm | Consent is separate, can be withdrawn and can trigger another check. The typing sample excludes key identities. | A change of pace cannot grant access. No accuracy claim or production authentication authority. |
| Local data | Encrypted file export and restore include saved entries, clips, historical completions and sent messages. Delete individual records or erase the working session. | Open records are in memory. Reload starts fresh with examples. No encrypted database, account, automatic sync or remote wipe. Delete downloaded copies separately. |
| Models, vault and dependencies | Existing advanced provider profiles, credential scope, rotation, revocation and component update paths remain available. Automatic model activation is removed. | Provider requests, credentials and updates are simulated. No real keys or installed packages. |
| Readability and access | Reading & motion offers larger text, reduced motion and optional streaks. The interface retains labelled controls, date sliders and numeric chart lists. | Verify with TalkBack, VoiceOver, large system type and hardware keyboards. No accessibility conformance claim. |
| Free use and support | Support CTRL:Shift can show a local example in Models only, with a one-time removal interaction. It starts off. | No ad service, tracking, payments or donation processing. No promotions inside chat, recovery, habit or journal activities. |
| Consent, health boundaries and terms | The first-use notice, full Terms of Use, health and safety disclaimer, privacy notice and urgent support are written for this edition. Settings retains them after entry. | No production legal clearance. Review the actual operator, contact and rights process, age policy, geographic scope, retention, app-store terms and provider contracts before release. |
| Crisis resources | A public help panel offers Canadian call, text and web options, plus general emergency guidance outside Canada. It is also reachable from Menu. | Support links are user-initiated. No call, text or alert is made automatically. Add verified country-specific resources before expanding availability. |

## Decisions that supersede the concept page

- **Authentication comes first.** A typing pattern cannot replace the biometric prompt. A shared-device phrase is an additional check. If a person cannot use biometrics, the strict rule excludes them. Define separately verified recovery and accessibility options before launch. Do not quietly substitute a device PIN.
- **Describe actual protection.** An app that renders a journal must have access to its contents while open. Avoid absolute promises that only one particular individual can ever see the data. Distinguish encryption at rest, active use and user-controlled exports.
- **Separate local and connected processing.** A promise that information never leaves a device cannot cover optional external model calls. This edition uses no cloud inference. Any future connected mode needs a destination, exact payload preview, affirmative consent and an accessible local alternative.
- **Keep support voluntary.** Leave the promotional interaction in its own settings flow. Avoid targeting ads based on journal content or financial assumptions about device owners.
- **Keep the light expressive.** It is a visual metaphor. No claim is made about neural pathways, detection of depression or treatment outcomes.

## Reference points

- [CTRL:Shift concept and product sections](https://ctrl-shift.app/)
- [Canadian privacy regulator guidance on meaningful consent](https://www.priv.gc.ca/en/privacy-topics/collecting-personal-information/consent/gl_omc_201805/)
- [Health Canada guidance on intended use of medical software](https://www.canada.ca/en/health-canada/services/drugs-health-products/medical-devices/application-information/guidance-documents/software-medical-device-guidance-document.html)
- [Android biometric authentication](https://developer.android.com/identity/sign-in/biometric-auth) and [key protection](https://developer.android.com/privacy-and-security/keystore)
- [Apple LocalAuthentication with biometrics](https://developer.apple.com/documentation/localauthentication/lapolicy/deviceownerauthenticationwithbiometrics)
- [Browser page visibility events](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)

