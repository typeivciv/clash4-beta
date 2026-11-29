# Development checkpoint

Audit date: 2026-11-28 America/Chicago. Recovered baseline main: `6251d0118a3f6eec4afe5c42d058fe5d4dbb0705`. Existing tag `clash4-v1-rc1`: `fd84f2840b0358ca89d6cf545d7a96b33d6cbf43`. Runtime browser identity remains Multiplayer Alpha 0.20.11; root/package/VERSION drift remains open.

## Completed and verified

- Current source/history and relevant prior-chat/document intent reconciled; full raw-history recovery is not claimed.
- 63 requirements recorded with origins/acceptance/status/milestone, generated matrix, architecture/decisions/roadmap/benchmarks and competitor/tool review.
- Baseline all 32 Node suites passed; actual source inventory and six current-live desktop screenshots retained.
- Spectator Decoy event leak reproduced with new production-payload assertion before correction. Fixed only viewer argument in source module 36; player behavior, game rules, networking and final reveal preserved.
- Added eight spectator scenarios and 40 deterministic rule fixtures. Candidate auto-discovery runs 34 Node suites plus source syntax, generated build identity and matrix validation. See candidate-tests.json for actual result; an unrun/failed report must not be described as passed.
- Generic verification workflow covers every PR/main push, without runtime npm dependencies. This improves coverage but does not repair all old RC/browser jobs.

## Preserved working behavior

User-reported phone/device/network connectivity, original GitHub-based hosting, original Solo shell and all current gameplay/AI/timing settings, link/QR/manual flow, player colors/themes and existing rematch/review code. No hosted draft merged, paid service provisioned, public root redirected or major architecture replaced.

## Open gates / next task

Start M2: inspect and fix screenshot 05 sidebar text collision, then verify screenshots at desktop/small viewport/zoom; reconcile Back/lobby/rematch labels and actual-candidate release job. Address keyboard/modal/live-board semantics with actual accessibility checks. Present canonical route/promotion and controller-ownership decisions before changing them.

Then M3: browser/phone full-match capture/replay/rematch, resume/host-loss, cross-mode canonical fixtures, newcomer study, performance/AI knowledge, storage/hostile inputs, dependency notices, theme and audio acceptance. Initial desktop audit did not run WebRTC E2E; subsequent PR39 CI completed browser transport/capture/reconnect/rematch tests. No fresh physical phones were run. Use owner reports for the passed phone joins and mark remaining scenarios unrun.

## Resume instructions

Read this checkpoint, requirements.json, FINDINGS and latest git status/source. Re-run only checks warranted by changes/evidence, update affected IDs and actual reports, and continue the next dependency-appropriate milestone. Do not rebuild a new app or infer that old incident reports mean current connections are failing again. Generated CAPABILITIES.md must be rebuilt if requirements.json changes. Keep all authoritative work in this repository.

## CI follow-up during publication

PR39 first browser run 46230027124 failed at dependency installation on Ubuntu 26.04; no browser test ran. The audit follow-up corrects all three browser workflow environments to Ubuntu 24.04, Node 22, Playwright 1.56.1, retaining the same game/test assertions. It also removes the older installer dependency advisory. See TOOLS and F-16 for evidence and exact risk scope. New browser run outcomes remain separate from the local 34-suite report and owner phone tests.

## Final CI checkpoint

All six workflows on `46c7ae0234164f2551b202336112760518763b13` passed after the runner/tool correction: Project Verification, Multiplayer Alpha CI, Peer Room Foundation CI, Peer Room Browser Playtest, Capture Timing Simulation (four jobs), and archived comparison (two jobs). See evidence/ci-results.json for run/job evidence. Current browser capture: 24 scenarios, 48 player views and 56 captured-piece observations; DOM removal 0–11ms late, sampled-paint p95 18ms/max 290ms. The 290ms outlier and missing physical device/performance acceptance remain open. Do not translate WebKit CI success into a fresh physical iPhone pass. Next milestone remains M2 with M3 device/learner/accessibility gates.
