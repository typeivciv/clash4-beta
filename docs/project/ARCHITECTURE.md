# Architecture reconciliation and incremental target

## Current system

GitHub Pages serves an intentionally frozen Solo `index.html` plus generated Alpha pages. A Python base builder and wrapper derive the latter via checked string replacements. Core rules and projection helpers are reused by local duels and the optional Node service. Solo retains its original embedded lifecycle/AI; later global modules progressively wrap render, input, navigation, chat, transport and presentation. Shared-room modules are loaded in ordered succession. Direct and shared-room networking share concepts but not one uniform mode adapter.

```mermaid
flowchart TD
  G["GitHub Pages artifacts"] --> U["Browser UI and presentation"]
  U --> S["Solo and Pass authority"]
  U --> D["Direct host authority"]
  U --> R["Shared-room host authority"]
  S --> C["Rules and projection helpers"]
  D --> C
  R --> C
  D --> P["PeerJS signaling / WebRTC"]
  R --> P
  R --> L["Local host snapshot"]
```

PeerJS uses an external signaling service even though game hosting is static. Match authority stays in a player's browser. WebRTC data/relay availability is an external runtime dependency; static GitHub hosting does not remove it. No new hosted-service prerequisite is introduced.

The optional `server/duel-server.mjs` is a separate in-memory experiment, not a demonstrated durable production room service. Draft PR34's Vercel/Blob path is not merged into the working baseline. Inspect it separately if later product needs justify it.

## Trust and state boundaries

1. **Command input:** owner/seat, type, column, session/match identity, expected version and request ID. Validate shape/size/rate before rules.
2. **Authority state:** complete private board/inventory and rule state live only where authority requires them. Browser host is trusted for a friendly private game; do not imply a cheating-resistant service.
3. **Projection:** player sees own types and allowed public events; spectator owns neither side. Normal clash and terminal reveal have explicit rules. This boundary must cover board, last move, events, replay, export, logs and AX.
4. **Presentation:** operates on a versioned pre-state plus projected event sequence. Authoritative final state may arrive before visual capture completes; rendering must not prematurely expose it. Cancelation retires callbacks by session/version.
5. **Persistence:** local preferences and optional host snapshot are local-device data, not cross-device cloud saves. Chat retention and reset semantics must match disclosures. Corrupt/expired/quota failures need safe fallback.

## Proposed target — not a rewrite

```mermaid
flowchart TD
  UI["Accessible UI and themes"] --> CMD["Validated command contract"]
  CMD --> MODE["Solo / Pass / Direct / Peer adapters"]
  MODE --> RULES["Canonical rules authority"]
  RULES --> PROJ["Role-specific projection"]
  PROJ --> EVENTS["Versioned presentation timeline"]
  EVENTS --> UI
  MODE --> IO["Transport and storage adapters"]
```

The diagram is a proposed ownership model, not a claim these clean interfaces already exist. Adopt it seam by seam:

- First protect current outputs with canonical rule/privacy/terminal fixtures and current-candidate gates.
- Define a small explicit load/build manifest with ordered dependencies, expected DOM hooks and artifact version/hash. Keep current browser/runtime compatibility; no bundler is required merely to record the manifest.
- Use one documented command/result/event vocabulary and a dedicated spectator role. Initially adapt existing callers rather than rewrite the engine. Test cross-mode equivalence before consolidating duplicate rule envelopes.
- Give each controller one render/input/navigation owner. Replace one wrapper stack at a time and compare outcomes/screenshots. Preserve Solo shell until a release promotion decision.
- Separate rule clocks, animation profile and audio/theme settings. Record intentional Easy pacing; never change authoritative rules to compensate for visual timing.
- Centralize tokens and component styles after layout screenshots exist. Reduce CSS overrides as each component gets an owner; avoid a simultaneous stylesheet rewrite.

## Compatibility and non-goals

Preserve existing links/QR/manual fallback, four difficulties, colors/themes/preferences, local Pass privacy, replay/rematch/review, saved learner state and working phone joins. Version any changed snapshot/envelope and reject or safely migrate older data. Provide explicit refresh/version mismatch messaging rather than silently accepting mixed protocols.

No mandatory React/Next rewrite, database, authentication provider, paid relay, analytics, durable host migration or public matchmaking is part of M1–M4. Introducing those is a major decision, to be presented with migration, cost, privacy and acceptance evidence first.

## Architecture acceptance

No hidden-state field reaches a non-authorized role. Same legal command sequence produces equal final rules state in all adapters. Stale packets and retired timers cannot alter a new match. Build output is reproducible. One declared version identifies all loaded artifacts. Connection success and failure both have usable recovery. Each refactor preserves the canonical fixtures plus representative browser/device flows; source modularity alone is not completion.
