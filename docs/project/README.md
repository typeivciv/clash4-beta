# Clash 4 retrospective project audit

Audit: **2026-11-28 (America/Chicago)**. Product: **Clash 4: Fog of War**. Baseline: [`6251d01`](https://github.com/typeivciv/clash4-beta/commit/6251d0118a3f6eec4afe5c42d058fe5d4dbb0705). Existing RC tag: `clash4-v1-rc1` → `fd84f28`.

## Finding

Continue from the working GitHub Pages Multiplayer Alpha 0.20.11. Keep the existing rules, privacy model, AI, host-browser authority and invite flow. A rewrite or mandatory hosted service is not justified by current evidence. The owner reports successful Android/Android, Apple/Apple and mixed joins, across Wi-Fi/Wi-Fi, Wi-Fi/data and data/data. That evidence is retained as human testing, not replaced by simulated sockets.

This is a substantial working private game, **not yet a demonstrated finished public v1**. The audit recovered 63 capabilities, reproduced one spectator information leak despite a green 32-suite baseline, and found incomplete release identity, accessibility, capture coverage, performance evidence, novice validation and two earlier visual/audio requests. See the generated matrix for exact status counts and acceptance slices. Deferred opportunities are not mandatory private-v1 scope.

## Authoritative records

- [requirements.json](requirements.json): authoritative requirement IDs, origins, status, acceptance and milestone. [CAPABILITIES.md](CAPABILITIES.md) is generated from it; do not edit the table independently.
- [FINDINGS.md](FINDINGS.md): severity, evidence, corrections and limitations.
- [SOURCE_HISTORY.md](SOURCE_HISTORY.md): recovered history, precedence and recovery limits.
- [ARCHITECTURE.md](ARCHITECTURE.md): current boundaries and proposed incremental architecture.
- [COMPETITORS.md](COMPETITORS.md): feature comparison, opportunities and explicit scope choices.
- [TOOLS.md](TOOLS.md): dependencies, integrations, licensing, cost and maintenance review.
- [BENCHMARKS.md](BENCHMARKS.md): complete experience fixtures and measurable release gates.
- [ROADMAP.md](ROADMAP.md): dependency-ordered milestones and effort assumptions.
- [DECISIONS.md](DECISIONS.md): accepted constraints and proposals requiring later review.
- [CHECKPOINT.md](CHECKPOINT.md): verified point, actual test evidence and next task.

## Evidence and change discipline

[Baseline tests](evidence/baseline-tests.json), [candidate verification](evidence/candidate-tests.json), [source inventory](evidence/source-inventory.json), [CI/browser results](evidence/ci-results.json), and [desktop screenshots](evidence/screenshots.json) are evidence, not interchangeable claims. Source inspection establishes implementation, a VM fixture establishes its tested contract, a real browser establishes that browser scenario, and a phone report establishes that reported combination. None alone establishes every supported environment.

Run `npm test` before promotion. The verifier discovers every `tests/test-*.mjs`, checks JavaScript syntax, validates the matrix and rebuilds both generated HTML outputs without drift. Browser transport/visual workflows and the physical-device/newcomer benchmarks remain separate gates. Update requirement status, finding, decisions and checkpoint with any substantive change. Never label a failed or unrun gate as passed because a deployment succeeds.

## Vision, users and success

A readable, replayable private strategy game combining connect-four, Rock/Paper/Scissors combat, Decoys and hidden identity. Primary users are friends sharing a link on phones, local players sharing a device, and Solo learners progressing through four difficulties. Secondary users are two spectators learning from a shared match. No account or mandatory paid backend is required for this scope.

Success means a newcomer can start and understand a match, both players see a consistent legal game, hidden identity stays hidden until allowed, each capture is readable, recovery and exit work, and a finished match supports replay, review, rematch or lobby return. These experiences must remain usable by keyboard, on small phones and with reduced motion. Public matchmaking and durable hosting need separate product decisions.
