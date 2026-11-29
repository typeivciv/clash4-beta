# Recovered sources, requirements and development history

## Recovery limits

The visible conversation, current repository and its git history, GitHub PR/workflow evidence, relevant retained project documents and retrieved earlier-chat excerpts were reconciled. Earlier-chat retrieval returns relevant excerpts/summaries, not a complete export of every raw prompt. Some workspace files had expired; GitHub source was recovered by cloning. Therefore this is the fullest recovered record available in this audit, **not a claim that every previous private message or vanished attachment was recovered**. The unavailable phone image was not used as visual evidence.

An unrelated pasted document found in a broad file search was excluded. No requirement is inferred from it. Dates in retrieved historical excerpts identify the reported discussion, not independently timestamped physical tests. User-confirmed behavior outranks an old assistant's unverified completion claim. Current code/tests distinguish historical defects from current ones.

## Provenance register

| Source | Recovered content | Confidence/use |
|---|---|---|
| Visible project conversation in this task | Shared start/join failure; disappearing Back; rematch/lobby confusion; Apple animation difference; capture timing; request to return to GitHub approach; header correction; later phone/network success | Direct user evidence and requirements |
| Earlier-chat excerpts, Aug 22–24 | Separate engine from presentation; difficulty-dependent history; Home → Setup → Coin ceremony; readable timed combat | Historical accepted design; current timing profiles must be reconciled, not blindly overwritten |
| Earlier-chat excerpt, Aug 30 | Direct WebRTC link/QR and Pass & Play; no dedicated game server required | Architectural intent |
| Earlier-chat excerpt, Sept 7 | Import and preserve existing rules/AI/Fog/Decoy/Lock/Fortified/Critical/Clashmate and frozen public Solo; preserve peer/pass/hosted experiments, replay/rematch/review | Existing project preservation constraint |
| Earlier-chat excerpts, Sept–Oct | iPhone keyboard fixes; shared room; hosted options; join/start failures and recoveries | Historic problem timeline, not evidence they all remain broken |
| Earlier-chat excerpt, Oct 3 | Separate psychedelic green/purple theme, Arcane dark violet, Ember charcoal/orange; independent ownership colors; Solo primary | Explicit visual requirements retained THEME-01..03 |
| Earlier-chat excerpt, Oct 11 | Calmer space-style music suitable for long listening; no spoken narration | Explicit audio acceptance still incomplete |
| Earlier-chat/visible sequence, Oct–Nov | 0.20.10 recovery, later connection failures, restored old approach and working confirmation, header fix | No single universal regression cause established |
| Latest visible phone report | Same/mixed Android and Apple; Wi-Fi/data combinations working | Human-reported connection matrix retained NET-01/02 |
| `PRODUCTION_STATUS_RC1.md` retained document | Earlier 0.12 RC feature checklist; remaining newcomer, browser/rotation, sound/haptics and accessibility playtests | Historic gates; a checklist is not proof of completion |
| `GAME_HOME_DESIGN.md` retained document | Strong Play entry, optional Setup, distinct coin stage, visual identity and readable motion | Design intent reconciled with live Solo-first menu |
| `V0140_PRIVATE_DUEL_ALPHA_AUDIT.md` retained document | Separate Node HTTPS service, in-memory rooms/2h expiry, authenticated seat concept and polling | Optional experiment; deployment was not established |
| GitHub main/tag/PR/workflows | Actual source and released artifacts; PR33 diagnostics and draft PR34 hosted alternative; RC/main distinction | Canonical implementation provenance |

Retained document Library IDs: `libfile_425a1fd6bc648191b3fdc35251dcdb0e`, `libfile_4d7401b490948191a46e47b5afe7e419`, `libfile_9f86c27d05788191a4a74baafa030bf8`. These identify sources without copying unrelated private material into this public repository.

## Current release lineage

- Public root `index.html` is the intentionally frozen older Solo shell. Root README/VERSION describe 0.13.x.
- `tools/build_private_duel_alpha.py` derives an expanded shell; `build_duel_modes_alpha.py` applies the Alpha layers and generates `private-duel-alpha.html` and `multiplayer-alpha.html` at 0.20.11.
- Header correction `fd84f28` is tagged `clash4-v1-rc1`. Main `6251d01` adds playtest/release workflow documentation around it. Tag/main are not interchangeable references.
- `package.json` still says 0.14.0 and describes the optional Node server, so it cannot currently serve as the executing browser build identity.
- Archived `multiplayer-check/` versions are valuable comparison artifacts. Do not delete them as redundant application copies.
- Draft hosted migration PR34 is a different proposal, not the working live code. Its attempted deployment and absent service credentials are not prerequisites for the static working game.

## What changed, and what is still unknown

The source evolved through sequential presentation/network wrappers, join/retry hardening, mobile resume hooks, shared authority/version transactions, drop rendering and capture presentation. That architecture creates ordering and cross-mode parity risks. The captured history contains both app failures and network-dependent test variation. In historical comparison runs a Direct failure was not consistently confined to one compared version. Earlier failed public relay probes and an isolated local relay success do not prove the cause of every phone failure.

The appropriate conclusion is to retain the now-working path, require exact build/browser/network evidence when failures recur, and reproduce before changing infrastructure. Do not retrospectively attribute all incidents to Vercel, PeerJS, Apple, host role or a relay provider without a matching trace.

## Requirement precedence

Latest explicit user constraints and working confirmations → recovered explicit requests → accepted architecture decisions → current source/test evidence → proposed audit additions. Competing historic timing settings are profile-specific: the frozen shell has 500ms drop, 2000ms combat and 600ms chain separator; Easy-learning and later layers intentionally alter pacing. No blanket retiming is authorized by this audit. Experimental Hosted Room is retained but not advertised as a shipping dependency. New opportunities remain marked deferred unless promoted through a recorded product decision.
