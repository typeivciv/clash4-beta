# Competitor and adjacent-product comparison

Researched from official pages on 2026-11-28. This is a capability/documentation review, not hands-on account testing, performance benchmarking or a claim of accessibility conformance. “Not established” means the reviewed source did not establish it, not that the product lacks it. Clash 4 status comes from the reconciled register.

| Capability | Clash 4 current | Papergames Connect 4 | Board Game Arena Connect 4 | Lichess (adjacent strategy/learning) | Chess.com Fog of War (hidden-information analogue) |
|---|---|---|---|---|---|
| Rules identity | 6×8, RPS/Decoy/Fog/protection; preserve | Classic connection game, variable sizes | Classic connection game, variable sizes/opening options | Chess/variants, not direct rules competitor | Visibility-limited chess; different objective/rules |
| Private social play | Guest invite link/QR; working phone report | Friend link without account documented | Browser play with friends documented | Challenges/lobby documented | Variant documented; exact invite journey not evaluated |
| Solo learning | Four AI levels, adaptive Easy tips; user study open | Robot with levels documented | Solo teaching not established on game page | Basics, practice, puzzles, studies | Rules explanation documented; guided tutorial not established |
| Hidden information | Own-type projection, Decoys; spectator fix added | No fog in described classic rules | No fog in described classic rules | Not established on feature page | Explicit visibility-limited gameplay |
| Spectating/review/export | Two spectator seats; final replay/review; export absent | Not established on reviewed page | Not established on reviewed page | Watching, analysis, persistent studies and PGN documented | Variant-specific replay/privacy not established |
| Public competition | No matchmaking/rating/tournament service | Random matching, rankings, tournaments | Arena/opening policy documented | Tournaments and social tools documented | Not assessed here |
| Customization | Five themes, owner colors, opt-in procedural music | Board size options documented | Board size and opening options documented | Themes/boards/background and languages documented | Not assessed here |
| Accessibility evidence | Keyboard/pattern/reduced-motion features; full audit open | No conformance established | No conformance established | Blind-mode entry visible; no conformance claim | No conformance established |
| Persistence/recovery | Browser host, bounded local snapshot; no migration | Implementation/recovery not assessed | Implementation/recovery not assessed | Persistent studies documented; transport not assessed | Implementation/recovery not assessed |

## Product implications

- **Private-play baseline:** clear guest invite, recognizable error recovery and fast rematch are more valuable now than building a public network. Papergames validates the low-friction friend-link expectation, which Clash 4 already supports.
- **Differentiate through understandable combat:** RPS plus Decoys and protection is the game's distinctive value. Borrow the clarity of explicit hidden-visibility explanations from the Fog analogue; do not copy its rules or accidentally reveal secrets in tutorials/replays.
- **Learning opportunity:** small authored chain/Decoy/protection practice scenarios and a privacy-safe replay format offer more direct value than a large account system. Lichess is a learning/review benchmark, not a feature-parity obligation.
- **Balance discipline:** BGA's opening options show that opening fairness deserves measurement. They do not prove Clash 4 has the same solved-game or first-player behavior. Measure this custom game before changing board size, coin policy or openings.
- **Completeness includes operations and access:** consistent version/link, limitations, reset/privacy controls, keyboard/screen-reader play and measurable device behavior belong in the release criteria even when the owner did not initially request them.

## Scope recommendation

Private v1 requires complete Solo/Pass/Direct/shared-room experiences, privacy, readable capture/terminal flow, stable exit/rematch, accessible interaction and honest release packaging. Keep accounts, ranking, matchmaking, tournaments, spectator chat communities, localization, PWA/offline installation and durable hosting as individually evaluated later proposals. They carry ongoing moderation/storage/operations obligations and are not free additions merely because competitors have them.

## Official sources

- [Papergames Connect 4](https://papergames.io/en/connect4)
- [Board Game Arena Connect 4](https://en.boardgamearena.com/gamepanel?game=connectfour)
- [Lichess features](https://lichess.org/features)
- [Chess.com Fog of War explanation](https://support.chess.com/en/articles/8708650-what-is-fog-of-war-chess)

No competitor pricing, uptime, source licensing or private-session behavior is inferred from this table. Recheck changing capabilities before choosing an integration or commercial service.
