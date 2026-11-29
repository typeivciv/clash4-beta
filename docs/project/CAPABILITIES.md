# Capability matrix

Generated from [requirements.json](requirements.json). Edit that register and run `node tools/build-capability-matrix.mjs`; do not maintain a second status source.

Audit date: 2026-11-28 (America/Chicago). Baseline: `6251d0118a3f6eec4afe5c42d058fe5d4dbb0705`. 63 requirements.

## Status definitions and counts

| Status | Count | Meaning |
|---|---:|---|
| verified | 8 | A stated acceptance slice has direct test or human evidence; remaining broader gates remain explicit. Not a declaration of all-platform completeness. |
| implemented | 8 | Present in inspected source or current GUI; acceptance not fully demonstrated. |
| partial | 32 | Present but at least one stated acceptance criterion or test is incomplete. |
| missing | 9 | Required for scoped hardening or explicitly requested; no adequate implementation/evidence recovered. |
| deferred | 5 | Explicit later opportunity, retained in roadmap; not a private-v1 blocker. |
| blocked | 1 | Depends on an absent external service or unresolved decision; not presented as ready. |

Verified applies to the stated evidence slice. Human-reported phone connectivity and deterministic VM contracts are distinct evidence; neither establishes every full-match/device scenario. Deferred features remain visible but do not block private v1.

## CORE

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| CORE-01 · P0 · M1 | 6×8 board, gravity, four in a row including Decoys | partial | tests/test-release-rules-fixtures.mjs. Origin: original game; recovered September freeze. [Source](../../src/js/10-rules.js) | All directional wins, both owners, full columns; no rule changes without explicit decision. |
| CORE-02 · P0 · M1 | Rock/Paper/Scissors and Decoy collision semantics | verified | tests/test-release-rules-fixtures.mjs. Origin: original game; recovered September freeze. [Source](../../src/js/15-duel-local-core.js) | All 32 owner/type collision fixtures preserve inventories, survivors and turn transitions. |
| CORE-03 · P0 · M3 | Chain battles, Lock, Fortified, Critical Defense, Clashmate | partial | tests/test-release-rules-fixtures.mjs. Origin: original game; recovered September freeze. [Source](../../src/js/10-rules.js) | Deterministic terminal and lock expiry fixtures across Solo, Pass, Direct and Peer; new fixtures cover chains/Fortified/Critical but full cross-mode matrix is open. |
| CORE-04 · P0 · M3 | Inventory exhaustion, invalid moves and terminal immutability | partial | tests/test-release-rules-fixtures.mjs. Origin: original game; audit. [Source](../../src/js/15-duel-local-core.js) | All modes reject stale, out-of-turn, depleted, blocked and post-game moves without mutation; explicit draw and simultaneous terminal precedence fixtures. |
| CORE-05 · P0 · M1 | Fog hides live opponent identities across all outputs | partial | tests/test-spectator-decoy-privacy.mjs. Origin: original game; user privacy intent. [Source](../../src/js/12-duel-projection.js) | Inspect board, last move, events, replay, chat, DOM/AX and spectator wire payload; own pieces remain readable; final reveal is deliberate. |

## SOLO

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| SOLO-01 · P1 · M2 | Solo as primary action, Normal default, fast entry | implemented | desktop screenshot 01/05. Origin: recovered home design; October user. [Source](../../src/js/25-gameplay-flow.js) | One primary Solo action; first controllable turn in at most two actions after load without mandatory setup. |
| SOLO-02 · P1 · M3 | Easy, Normal, Hard and Strategist AI | partial | source; existing simulated soaks. Origin: recovered August/September requirements. [Source](../../index.html) | Every difficulty plays legal moves, uses permitted knowledge and has measured strength/latency on representative devices. |
| SOLO-03 · P1 · M3 | Easy complete history, Normal recent, Hard/Strategist hidden | implemented | source; generated contracts. Origin: recovered August 22 user. [Source](../../src/js/24-easy-learning.js) | Verify visible and accessible history permissions on all four difficulties and review after game. |
| SOLO-04 · P1 · M3 | Guided learning adapts without constant interruptions | partial | tests/test-gameplay-v3.mjs. Origin: recovered learner work. [Source](../../src/js/24-easy-learning.js) | Novices can explain goal, RPS, Decoy and protection after an uncoached match; no repeated already-learned tips. |
| SOLO-05 · P1 · M3 | Random start and separate coin/color ceremony | implemented | tests/test-gameplay-flow.mjs. Origin: recovered August home/setup decisions. [Source](../../src/js/25-gameplay-flow.js) | Both start paths reach legal first turn; cancellation and restart never leave blocked controls. |

## PLAY

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| PLAY-01 · P1 · M3 | Pass & Play private handoff on one device | partial | tests/test-duel-local-core.mjs. Origin: recovered August direct/pass decision. [Source](../../src/js/17-duel-pass-play.js) | Complete game/rematch with both perspectives; handoff exposes no hidden identity, including AX and replay. |

## NET

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| NET-01 · P0 · M0 | Direct invite link/QR joins without accounts | verified | human report; tests/test-direct-signaling.mjs. Origin: visible user: phone test works across devices/networks. [Source](../../src/js/16-duel-direct-webrtc.js) | Retain successful Android/Apple mixed and same-device-type, Wi-Fi/data combinations; associate future reports with version/time and browser. |
| NET-02 · P0 · M0 | Shared room host/start/game state reaches Player 2 | verified | human report; tests/test-peer-room-runtime.mjs. Origin: visible failure reports followed by working confirmation. [Source](../../src/js/36-peer-room-match.js) | Either player's start path produces same active game, version and owner turn on both phones. |
| NET-03 · P1 · M2 | Shared room means two active players plus two spectators | implemented | tests/test-direct-chat-v2.mjs. Origin: recovered shared-board room decision. [Source](../../src/js/34-peer-room-foundation.js) | Four seats and full-room rejection; UI explicitly distinguishes players from spectators. |
| NET-04 · P0 · M1 | Spectator Decoy events conceal both players' RPS | verified | tests/test-spectator-decoy-privacy.mjs. Origin: audit reproduced defect F-01. [Source](../../src/js/36-peer-room-match.js) | Eight production-payload fixtures for both owners; live RPS masked, legal normal combat and terminal reveal retained. |
| NET-05 · P0 · M3 | Duplicate/stale packets, versions and retries safe | partial | tests/test-peer-room-transaction.mjs. Origin: earlier recovery issues; audit. [Source](../../src/js/40-peer-room-transaction.js) | Reorder/duplicate/drop each message class; at most one inventory debit and version advance, cancellation isolates old sessions. |
| NET-06 · P0 · M3 | Brief mobile background/resume and resync | partial | tests/test-direct-chat-generated.mjs. Origin: recovered mobile work; tests/test-mobile-resume-notes.md. [Source](../../src/js/37-peer-room-runtime.js) | Device checks at 5/20/60 seconds on both roles; explicit recovery or understandable failure with safe restart. OS kill/full refresh is not promised. |
| NET-07 · P0 · M0 | GitHub-hosted static production path remains primary | verified | live GUI; current source. Origin: visible user: return to old GitHub way, working. [Source](../../tools/build_duel_modes_alpha.py) | No mandatory Vercel/Blob/new backend or protocol substitution; preserve working invite URLs. |
| NET-08 · P2 · M5 | Optional Hosted Room clearly isolated | blocked | source; historical missing service/credentials. Origin: historical private duel; draft PR34. [Source](../../server/duel-server.mjs) | Do not advertise as ready until deployed service, data lifecycle, auth, limits, budget and full test matrix pass. |
| NET-09 · P1 · M3 | Connection help and safe diagnostic export | partial | tests/test-direct-connection-diagnostics.mjs. Origin: user requested connection failure tests. [Source](../../src/js/46-connection-diagnostics.js) | Errors distinguish signaling, transport, room full and host gone; exports omit tokens, full invite secrets and hidden state. |
| NET-10 · P1 · M3 | Host loss behavior and room expiry explained | partial | source. Origin: audit; current browser authority constraint. [Source](../../src/js/42-peer-room-recovery-nav.js) | Host-close and stale invite yield clear return/retry paths; no claim of host migration or durable cross-device resume. |
| NET-11 · P1 · M3 | QR camera, copy/share and manual signaling fallback | partial | tests/test-direct-signaling.mjs. Origin: recovered August/September invitations. [Source](../../src/js/19-duel-nearby-qr.js) | HTTPS camera grant/deny, unsupported camera, clipboard deny and bounded manual payload all leave usable alternative. |

## SOC

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| SOC-01 · P1 · M3 | Plain-text bounded chat in both multiplayer forms | partial | tests/test-direct-chat-v2.mjs. Origin: recovered chat requests. [Source](../../src/js/33-direct-chat-v2.js) | Both modes enforce length/burst limits, escape input and define persistence; no private game state in transcript. |
| SOC-02 · P1 · M3 | Consistent truthful chat/storage privacy disclosure | missing | source. Origin: audit: shared snapshot retains chat locally. [Source](../../src/js/35-peer-room-hardening.js) | Document and expose local reset/retention; reset wipes room chat as specified; do not describe persisted shared chat as universally ephemeral. |

## UX

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| UX-01 · P1 · M0 | Title/turn header separation | verified | human report; desktop screenshot 05. Origin: visible user confirmed title correction. [Source](../../src/js/43-peer-room-render-sync.js) | No intersection between title, turn and navigation at declared viewports and large text. |
| UX-02 · P1 · M2 | Stable Back/Home and Back to Lobby navigation | partial | tests/test-peer-room-recovery-nav.mjs. Origin: visible disappearing Back report. [Source](../../src/js/42-peer-room-recovery-nav.js) | Every active/finished/reconnecting state has a stable named exit; no disappearing hit target; rematch remains separately named. |
| UX-03 · P1 · M3 | Rematch retained independently from lobby return | partial | current shared-room browser rematch passed; tests/test-duel-client-contract.mjs; full Direct/phone terminal matrix remains open. Origin: visible user: rematch was switched to lobby. [Source](../../src/js/22-duel-postmatch.js) | Complete match → replay/review → rematch from both roles and spectator; accepting twice starts exactly one new match. |
| UX-04 · P1 · M3 | Final two-move replay and post-match review | partial | tests/test-duel-server-history.mjs. Origin: recovered production RC and postmatch work. [Source](../../src/js/22-duel-postmatch.js) | Winning and losing sides see correct last two moves once, can skip/cancel; authorized terminal reveal does not spill into next game. |
| UX-05 · P0 · M3 | Per-clash disappearance at intended presentation phase | partial | tests/test-capture-presentation.mjs; CI 24 scenarios / 56 captures, DOM removal 0–11ms after scheduled boundary; physical recordings remain open. Origin: visible capture timing request. [Source](../../src/js/47-capture-presentation.js) | No early final-board snap; each captured piece removed at its clash boundary; measure actual Chromium/WebKit and phone result, not just virtual timers. |
| UX-06 · P1 · M3 | Apple and Android drop motion parity | partial | CI Chromium/WebKit both roles/modes drop-paint passed; physical Apple/Android recordings remain open. Origin: visible Apple-only animation issue. [Source](../../src/js/44-drop-rendering.js) | Same move trajectory/order and settled geometry on Apple/Android both roles; frame recordings with active timing profile attached. |
| UX-07 · P0 · M1 | Separate authoritative game state from animation state | implemented | tests/test-capture-presentation.mjs. Origin: recovered August presentation decision. [Source](../../src/js/47-capture-presentation.js) | Canceled timers cannot overwrite a newer match; locked input until presentation settles; network resync is versioned. |
| UX-08 · P1 · M2 | No sidebar text overlap or clipped controls | partial | desktop screenshot 05. Origin: audit screenshot 05 F-05. [Source](../../src/styles/62-ui-consistency.css) | MATCH READOUT and remaining count never overlap at 1363×936 and supported phone/zoom layouts. |
| UX-09 · P1 · M3 | Responsive phones, rotation and browser keyboards | partial | human report; tests/test-ios-chat-keyboard.mjs. Origin: visible phone report; historical iOS chat issue. [Source](../../src/js/32-ios-chat-keyboard.js) | 320 CSS px portrait, landscape, safe areas and 200% zoom; compose/send/close keyboard without obscuring exits or board actions. |
| UX-10 · P1 · M2 | Coherent mode names and release identity | missing | live GUI; README.md; VERSION; package.json. Origin: audit: old root, Alpha and Foundation 0.19 labels. [Source](../../tools/build_duel_modes_alpha.py) | One canonical tester/stable route and honest labels; version/build identifies executing artifacts; do not alter frozen root without release decision. |

## THEME

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| THEME-01 · P1 · M3 | Five current world themes independent of owner colors | implemented | tests/test-duel-theme-events.mjs. Origin: recovered October visual request. [Source](../../src/js/27-theme-music.js) | Every theme preserves owner distinction, fog and event priority across all modes; saved choice survives reload safely. |
| THEME-02 · P2 · M3 | Distinct psychedelic green/purple world | missing | five current theme definitions; no distinct requested treatment. Origin: recovered October 3 explicit user request. [Source](../../src/js/27-theme-music.js) | Design preview and user acceptance; ownership colors remain independently selectable; preserve reduced motion. |
| THEME-03 · P2 · M3 | Arcane dark-violet and Ember charcoal/orange treatment | partial | source; screenshot customization. Origin: recovered October 3 explicit user request. [Source](../../src/styles/59-theme-music.css) | Visual comparison of requested palette and legibility in all event states, with user acceptance. |

## AUDIO

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| AUDIO-01 · P1 · M3 | Opt-in music, effects, haptics and volume persistence | implemented | source; help GUI. Origin: recovered audio requirements. [Source](../../src/js/27-theme-music.js) | No autoplay before gesture; mute immediate; resume without duplicate loops; supported haptics degrade safely. |
| AUDIO-02 · P2 · M3 | Calm space-style long listening soundtrack | partial | procedural music source; no listening acceptance. Origin: recovered October 11 explicit user request. [Source](../../src/js/27-theme-music.js) | User listens to sustained loop; no speech/harsh repetition/clicks; level balanced against effects and keyboard background behavior. |

## A11Y

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| A11Y-01 · P1 · M2 | Keyboard play and visible focus | partial | source; browser AX snapshot. Origin: recovered RC accessibility; audit. [Source](../../index.html) | Complete choose/drop/help/replay/rematch/lobby without pointer, no traps; focus returns to initiating control. |
| A11Y-02 · P1 · M2 | Accessible live board and private status announcements | partial | AX snapshot; lower board rows hidden. Origin: audit F-06. [Source](../../index.html) | Screen-reader user locates occupied columns, owner, public lock and turn without learning hidden RPS; announcements at useful non-spam rate. |
| A11Y-03 · P1 · M2 | Modal focus containment and inert background | partial | help AX exposes background; keyboard containment not rerun. Origin: audit F-06; W3C modal pattern. [Source](../../src/js/30-screen-consistency.js) | Help/setup dialogs get names, initial focus, Tab wrap, Escape and focus restoration; background unavailable while modal. |
| A11Y-04 · P1 · M2 | Contrast, non-color cues and touch targets | partial | source; no full measured theme sweep. Origin: recovered accessibility; WCAG22 audit target. [Source](../../src/styles/59-theme-music.css) | WCAG AA text/UI contrast and target checks; aim 44px primary touch controls; color-independent ownership/lock; all five themes measured. |
| A11Y-05 · P1 · M3 | Reduced motion and adjustable readable presentation | implemented | source; help GUI; capture timer tests. Origin: recovered RC accessibility. [Source](../../index.html) | Reduced-motion path preserves event order and readability; system preference and saved override tested independently of sound. |

## QA

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| QA-01 · P0 · M1 | Reproducible generated artifacts and all-suite discovery | verified | evidence/candidate-tests.json. Origin: audit F-03/F-04. [Source](../../tools/verify-project.mjs) | Every tests/test-*.mjs discovered; syntax and build identity checked on PR and main; any failure blocks verification. |
| QA-02 · P0 · M3 | Representative deterministic rule/privacy fixtures | partial | 40 new deterministic fixtures. Origin: audit: local/shared soaks have zero combat. [Source](../../tests/test-release-rules-fixtures.mjs) | Expand same canonical fixtures through Solo/Direct/Peer and spectator real payloads; keep random soaks as additional evidence. |
| QA-03 · P0 · M3 | Cross-browser real transport and capture gates | partial | evidence/ci-results.json: current capture/drop/reconnect/rematch/presentation CI passed; latest browsers and physical-device complete flows remain open. Origin: historical browser workflows; user phone evidence. [Source](../../.github/workflows/capture-timing.yml) | Actual current candidate Chromium/WebKit/Firefox transport, terminal flow and timings recorded with artifacts; separate provider-dependent network results from deterministic rules. |
| QA-04 · P1 · M1 | Requirements, decisions and checkpoint persist together | verified | generated matrix validation. Origin: current Universal Protocol request. [Source](../../docs/project/requirements.json) | Every requirement has ID, origin, status, acceptance and milestone; updates accompany implementation; major changes update ADR/checkpoint. |
| QA-05 · P1 · M3 | Uncoached newcomer, child-friendly and experienced playtests | missing | no recovered completed novice study. Origin: recovered production RC checklist. [Source](../../docs/project/BENCHMARKS.md) | Three representative uncoached testers complete first match; at least two explain four key concepts; log blockers and remedy before public claim. |
| QA-06 · P1 · M3 | Measured performance, battery and memory budgets | missing | no fresh physical-device performance report. Origin: audit. [Source](../../docs/project/BENCHMARKS.md) | Record cold-load/network size, move latency, animation stutter, ten-rematch retained memory and background audio behavior on named mid-range devices. |

## SEC

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| SEC-01 · P1 · M3 | Explicit browser-host trust boundary | partial | source. Origin: audit architecture review. [Source](../../src/js/36-peer-room-match.js) | Explain host holds complete state; no anti-cheat claim; seat reclaim tokens and all untrusted message schemas/limits reviewed. |
| SEC-02 · P1 · M3 | Bounded hostile input, flooding and compressed invites | partial | source; retry tests. Origin: audit source review risk, no exploit asserted. [Source](../../src/js/16-duel-direct-webrtc.js) | Enforce size/decompression output/depth/burst limits, timeout and stale-session rejection; synthetic hostile peers cannot freeze game. |
| SEC-03 · P1 · M3 | CDN integrity, dependency inventory and outage behavior | missing | evidence/source-inventory.json. Origin: audit: 3 pinned CDN scripts without integrity. [Source](../../tools/build_private_duel_alpha.py) | License/version/hash inventory; pin vendored or SRI assets and CSP deliberately after compatibility test; Solo and invite failure remain understandable if CDN blocked. |
| SEC-04 · P1 · M3 | Storage migration, corruption and quota resilience | partial | source; shared restore soak. Origin: audit; preference/snapshot source. [Source](../../src/js/35-peer-room-hardening.js) | Corrupt/old/quota-exceeded localStorage cannot crash start; bounded snapshot, explicit reset and no hidden-state export. |

## REL

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| REL-01 · P1 · M4 | One clear public entry and stable promotion/rollback | missing | root frozen Solo; Alpha separate. Origin: audit distribution review. [Source](../../README.md) | Document canonical v1 route, release manifest, smoke matrix and previous known-good artifact; promotion never implied by successful old-tag build. |
| REL-02 · P1 · M4 | Project license, third-party notices and credits | missing | repository inventory. Origin: audit: no repository license. [Source](../../docs/project/TOOLS.md) | Owner chooses project licensing; ship accurate notices for actual pinned QR/PeerJS builds and any future soundtrack/art. |
| REL-03 · P1 · M4 | Player-facing privacy/support/known limitations | partial | source; help GUI. Origin: audit; tester reports feature. [Source](../../src/js/23-duel-alpha-tester.js) | Clear host-dependency/storage/camera/audio disclosures, safe bug report version and no invite secret; release notes link known issues and recovery. |
| REL-04 · P0 · M2 | Automated release candidate tests target actual candidate | missing | source. Origin: audit: RC workflow fixed fd84f28. [Source](../../.github/workflows/release-candidate-v1.yml) | RC selection explicitly names validated SHA and all tests run it; immutable tag, build identity and changelog agree. |

## OPT

| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |
|---|---|---|---|---|
| OPT-01 · P3 · M5 | Cold-offline Solo/Pass and installable PWA | deferred | no serviceworker/install manifest found. Origin: new opportunity; not earlier requirement. [Source](../../docs/project/ROADMAP.md) | Only after cache/update design and true cold-offline tests; preserve immediate web play and old invite compatibility. |
| OPT-02 · P3 · M5 | Shareable privacy-safe replay export and practice puzzles | deferred | not implemented. Origin: competitor learning/review opportunity. [Source](../../docs/project/COMPETITORS.md) | Versioned replay schema, consent and terminal-only reveal; curated chain/Decoy/protection exercises before broad publishing. |
| OPT-03 · P3 · M5 | Accounts, public matchmaking, ratings and tournaments | deferred | no backend/auth for this scope. Origin: historically out of scope; competitors. [Source](../../docs/project/COMPETITORS.md) | Separate scope decision includes moderation, abuse prevention, operations and budget; never a hidden requirement for private v1. |
| OPT-04 · P3 · M5 | Localization and accessible terminology glossary | deferred | no localization framework. Origin: new opportunity; source uses English in learner logic. [Source](../../docs/project/ARCHITECTURE.md) | Extract presentation strings only after eliminating English-text conditionals; translate rules with human review. |
| OPT-05 · P3 · M5 | Host migration/durable room service/managed relay | deferred | no demonstrated current connectivity need. Origin: historical draft34; network architecture opportunity. [Source](../../docs/project/DECISIONS.md) | Proceed only with reproducible unmet network/lifecycle need and explicit architecture/cost review; retain static private mode. |

