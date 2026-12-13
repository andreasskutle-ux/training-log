# Training Log V3.1 — isolated phone test

Do not replace training-log-v2. Extract this ZIP. In the main branch of andreasskutle-ux/training-log, create a sibling folder named training-log-v3-test (GitHub Add file > Create new file, enter training-log-v3-test/README.md and commit). Open that folder, Add file > Upload files, upload index.html, sw.js, manifest.webmanifest, both PNG icons and both SVG diagrams, and commit. Wait for GitHub Pages deployment. Open https://andreasskutle-ux.github.io/training-log/training-log-v3-test/ in Chrome. Verify the header says V3.1 TEST. Settings > Restore backup > select your original JSON > confirm. Do not import test exports into your live app.

Isolation: localStorage trainingLogV31IsolatedTest; cache training-log-isolated-v31-test-1; worker scoped to test folder; no Google Drive code or sign-in script; no deletion of other caches. Same origin means this is logical isolation, not a browser security boundary. Do not clear site data (that could clear both apps). No private backup is bundled.

## Functional checklist
- [ ] Live V2.9 still opens and has original records before and after test import.
- [ ] Test import: 43 original exercises plus Pendlay Rows, 5 plans, 5 saved workouts, 8 drafts, 103 nutrition entries, 38 saved foods (for supplied backup). Verify exercise photos and notes.
- [ ] Review wide/narrow row grip, unknown settings, historical individual and bulk edits. Verify sets unchanged.
- [ ] Create a test workout; verify warm-up, prior set weights, grip/settings, reps/RIR, rest and duration, save, copy, delete and reopen.
- [ ] Verify progression for qualifying sessions, failure, gaps and plateau; no automatic load change.
- [ ] Open exercise dashboard and both row technique diagrams; verify analytics filters and metrics.
- [ ] Log food, alternate units, meal, custom food, edit/delete; verify daily totals and goals.
- [ ] Enter metabolic profile and weight, manual activity, baseline override; verify total and balance; verify energy history. Mark complete days; calibration should remain unavailable until sufficient data.
- [ ] Export test backup, reload, verify persistence; open offline after first online visit.
- [ ] Confirm Settings shows sync disabled and live V2.9 remains unchanged.

Report failed step, expected/actual result and screenshot. Keep live V2.9 for real logging. Test data is disposable. Production release requires phone testing and review of remaining functional gaps.

## Automated checks performed
Node syntax checks for app and worker; simulated startup with supplied backup, all ten tabs rendered; exact equality of plans, logs, food, body, photos, goals and drafts immediately after migration; all original library IDs, notes and photos retained; calibration insufficient-data guard; isolated storage keys asserted. Not a real browser or Android test. Diagrams are schematic, not anatomical illustrations. Calibration is a heuristic, requires 28 explicitly complete days and endpoint weigh-ins, and changes only after confirmation.
