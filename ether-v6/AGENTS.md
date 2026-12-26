# CTRL:Shift implementation rules

Read this file, README.md, PROMETHEUS.md and TRACKER.md before editing. The scope of this project is ether-v6. The April Flutter project at the root is historical. Preserve it.

## Product decisions

* Use the pinned Ether v6 HTML for visual and interaction decisions. Preserve the dark conversational surface, opening question, touch response and restrained motion. Width determines the orb radius. The radius at 390 CSS px is 101 px with or without the keyboard. Preserve space for typing, voice and sending.
* Keep one header menu. Keep settings, modules, music and detailed views in that menu. No persistent gear, speaker, dashboard or bottom navigation. Voice has a separate draft. Microphone use requires deliberate input. Review the transcript before sending.
* Every cold start and return begins behind Android strong biometrics. Start with no data. No simulated success, weak fallback, PIN bypass, cached authorization, private launch flash, unencrypted persistence or logging of private content. Decline, cancellation, unavailable biometrics, stale callbacks and corrupt data stay locked. Preserve public access to terms and urgent help. Any enrolled strong biometric may qualify.
* Keep consent versioned, recovery and typing timing opt-in, data local, exports explicitly chosen and route failures visible. No automatic cloud route or real credentials in previews. Never present the app as medical care. Use synthetic fixtures only.
* Preserve energy zero separately from missing data, multiple measurements per date, BMI from one event, partial records, gaps in charts, units, edit and removal, habit history and encrypted recovery.

## Change protocol

Use an isolated worktree and record the exact base and candidate commits. Handle one acceptance outcome per change. Add tests for new behavior alongside the implementation in a separate tests directory, outside the frozen suite. Reproduce a defect first. Exercise the actual packaged client. Run the external, pinned checks described in README.md after every change and on the final prospective merge. Review the diff for unrelated changes.

Protected files include reference/, test/, tools/, AGENTS.md and the CI definition. Implementation changes must leave them untouched. A product or test contract change needs a separate owner-approved review with before/after evidence. No automatic screenshot updates, tolerance increases, test removals, skip flags, replacement of UI checks with controller-only tests or edits to make a check pass. Missing checks are pending, never passes.

Do not approve your own work. Require an independent review tied to the candidate SHA and relevant device evidence before promotion. Never merge, publish, change repository permissions, spend money, introduce a remote provider, delete data or send material externally without specific authorization. Continue local, reversible work when a different item is blocked.
