# Tools, dependencies and integration review

## Retain the working foundation

| Component / candidate | Compatibility and value | Licensing/cost/security/maintenance decision |
|---|---|---|
| Existing vanilla JS/CSS + Python builders | Fits static GitHub Pages and existing browser code; no framework migration needed | Keep. No added runtime subscription. Reproducible build and explicit load contracts first; builder anchor checks reduce some drift but not ownership coupling. |
| PeerJS 1.5.5 + WebRTC | Existing guest signaling and host-browser data path; user reports desired phone/network combinations work | Keep pinned version pending evidence-led upgrade. External signaling/relay terms and availability remain dependencies; do not promise SLA or infinite free capacity. Verify exact pinned distribution license/notices before public v1. |
| qrcodejs 1.0.0 and jsQR 1.4.0 | Existing generation/scanning; avoids mandatory account/mobile app | Official upstream license files are MIT and Apache-2.0 respectively; verify the actual pinned artifacts and preserve notices. Camera only via user gesture/HTTPS, clipboard/camera denial needs fallback. Current CDN loads lack integrity attributes. |
| Node built-in test/assert/vm + Python | Current deterministic rules/contracts and builds run without npm runtime dependencies | Keep. New verification tooling adds no npm dependency. VM tests do not replace real DOM, browser transport or physical Safari testing. |
| Existing Playwright browser workflows | Chromium/WebKit capture and shared-room flows already authored | Test-only; baseline installed 1.55.0 on floating runners. The first audit PR browser job failed on unsupported Ubuntu 26.04 before game tests. Audit follow-up pins browser jobs to Ubuntu 24.04, Node 22 and Playwright 1.56.1, including a known installer advisory fix. Official repository uses Apache-2.0; exact dependency notices still belong in lock/inventory if adopted as persistent dev dependency. Not installed or rerun for GUI in this audit. |
| axe-core (possible test-only addition) | Useful automated semantic/contrast checks after accessible flow defined | Evaluate exact version/support and MPL-2.0 upstream license before adoption; not installed this audit. Automated scans cannot establish screen-reader usability or full WCAG conformance. |
| Browser/native accessibility tools | VoiceOver/TalkBack and keyboard runs test real player experience | Required acceptance evidence; available-device access is a scheduling dependency, not reason to mark source complete. |
| Vercel + Blob/managed TURN proposal | Would add service credentials, storage lifecycle, relay billing and operational ownership | Existing draft remains isolated. Earlier Blob action returned 403 and hosted service readiness was not established. No provision/purchase/migration here; only revisit if a reproduced requirement needs it. |
| Analytics/monitoring services | Optional useful aggregate failures, but invites and game state are sensitive | Prefer local redacted diagnostic export first. No analytics/account integration added. Any later telemetry requires stated purpose, retention, cost and permission model. |

## Distribution inventory gap

Current runtime CDN URLs are pinned to qrcodejs 1.0.0, jsQR 1.4.0 and PeerJS 1.5.5. Record fetched bytes, hashes, exact notices and compatibility tests before vendoring or adding SRI/CSP. Do not claim current master license files prove every historic bundled artifact. There is no repository-level license found: project owner must choose it; do not assign one silently. Original procedural audio does not automatically settle rights for any future imported soundtrack or art.

Root `package.json` describes the optional 0.14 server and has no runtime npm dependencies. Browser dependencies bypass npm; `npm audit` alone would miss them. New test tooling deliberately avoids adding a framework/dependency tree. A future lockfile should represent actual adopted dev dependencies, not imply CDN assets are covered.

## Compatibility/security criteria for any later addition

Record exact version, upstream license/notices, browser support, bundle/runtime/network impact, credentials, free-tier limits/current quoted pricing, data sent, maintenance owner, removal path and failure fallback. Run representative complete game flows before promotion. No secret belongs in a static client, git or public diagnostic. Avoid speculative replacement architecture based only on popularity.

## Primary references

- [PeerJS getting started](https://peerjs.com/client/getting-started)
- [PeerJS repository](https://github.com/peers/peerjs)
- [qrcodejs license](https://github.com/davidshimjs/qrcodejs/blob/master/LICENSE)
- [jsQR license](https://github.com/cozmo/jsQR/blob/master/LICENSE)
- [Playwright repository license](https://github.com/microsoft/playwright/blob/main/LICENSE)
- [axe-core repository license](https://github.com/dequelabs/axe-core/blob/develop/LICENSE)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [WAI modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

These sources support tool/standards evaluation, not a claim this app meets them. No paid pricing assertion is made without an actual plan/quote.

## Observed CI follow-up

[Run 46230027124](https://github.com/typeivciv/clash4-beta/actions/runs/46230027124) failed during browser installation: Ubuntu 26.04 was selected by `ubuntu-latest`, unsupported by Playwright 1.55.0. No game test executed in that job. All three workflows installing Playwright now explicitly select Ubuntu 24.04, Node 22 and 1.56.1. This also avoids the older tool installer certificate-validation advisory; the cited vulnerable paths are macOS browser reinstall scripts, not evidence that the app or this Linux job was compromised. [Primary disclosure](https://github.com/SocketDev/security-research/security/advisories/GHSA-qxm8-4v54-964r), [pinned release](https://github.com/microsoft/playwright/releases/tag/v1.56.1). Browser binaries are intentionally older regression engines; this does not establish latest stable browser coverage.
