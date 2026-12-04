# Burndown — 2026-12-04 (reset: unknown; Sam asleep, unattended run)
Intake skipped (Sam asleep, said "make your own decisions"). Phase 0 usage experiments left PENDING (need Sam as the meter).
Branch: claude/burndown-2026-12-04 (off claude/graphics-looks = live v6.7.0). Nothing merged to dev/main, nothing published.

## Queue (ranked)
1. Story-mode "fun + teaching" PRD (quizzes / gameplay / pacing), the part Sam has to decide
2. S3 concept names instead of C1..C6 codes + S8 readability
3. Decision 8: lesson leads straight into its match (move the quizzes)
4. S4 in-match coach card
5. S6 finale bracket interstitial
6. S1 story beat screen redesign (scene + mentor portrait + typewriter + choice cards)
7. S2 journey-map hub
8. S7 recap payoff screen
9. G: race obstacle skins + landscape HUD score plates

## Ledger
- 01:25 ✅ story-mode fun + teaching PRD (frcds_story_fun_prd_v1.0.md, also in the Games project) (committed: "burndown: story-mode fun + teaching PRD…")
- 01:26 ✅ concept names instead of C-codes + brighter subtitles; build bumped to v6.8.0 (battery green) (committed: "burndown: concept names instead of C-codes + brigh…")
- 01:27 ✅ lesson order: quizzes now come before their coach screen so each lesson leads straight into its match; new smoke85 (7 asserts), battery green (committed: "burndown: lesson order: quizzes now come before th…")
- 01:28 ✅ in-match coach card (animated sticks + goal + keys through countdown and first 7s, every lesson stage); smoke85 +3, battery green (committed: "burndown: in-match coach card (animated sticks + g…")
- 01:30 ✅ finale bracket screen before every round (round names, rival names, your path; hub CONTINUE resumes the round); smoke85 +7, smoke83 auto-confirms the bracket; battery green (committed: "burndown: finale bracket screen before every round…")
- 01:33 ✅ story beat screen redesign (scene backdrops, mentor portrait, typewriter dialogue, choice cards, stage chip); smoke83 skips the typewriter for its copy checks; battery green (committed: "burndown: story beat screen redesign (scene backdr…")
- 01:34 ✅ journey-map hub (stage path with names + drives, secret detour, rating, allies, knowledge edge, CONTINUE names the next stage); battery green (committed: "burndown: journey-map hub (stage path with names +…")
- 01:35 ✅ recap payoff screen (ending title over the finals arena + confetti, YOUR RUN timeline, THE STORY card, stat chips; toast no longer covers the title); battery green (committed: "burndown: recap payoff screen (ending title over t…")
- 01:36 ✅ race barriers skinned in the new looks; CLAUDE.md points at the v6.8.0 story pass; battery green (committed: "burndown: race barriers skinned in the new looks; …")
- 01:58 ✅ weapon visibility fix (open-front bumpers, darker combat chassis, weapon halo, yellow DOZER blade, softer ring) + smoke84 renders every weapon in every look (committed: "burndown: weapon visibility fix (open-front bumper…")
- 01:59 ✅ no FRC bumpers on combat bots (RoboRumble/tank get a team-colored chassis edge) + much fainter team rings (committed: "burndown: no FRC bumpers on combat bots (RoboRumbl…")
- 02:03 ✅ weapon FX: flamethrower fire/embers/smoke, jet exhaust plume, spinner/buzzsaw/drill sparks; effects skip the dark halo (committed: "burndown: weapon FX: flamethrower fire/embers/smok…")
- 02:03 ▶ NEXT: ship as v6.7.2 live

## Handoff
**Done (all on `claude/burndown-2026-12-04`, battery ALL GREEN at every commit, nothing merged to dev/main, Pages still serves v6.7.0):**
- `frcds_story_fun_prd_v1.0.md`: the "not fun / doesn't teach" fix (drill-then-duel stages, concept meter, spot-the-drive quiz, pacing). 5 open questions for Sam. Also in the Games project.
- Build bumped to `drive_showdown_v6.8.0.html` = STORY PASS: concept names (no C-codes), lesson order (quiz → coach → straight into the match), in-match coach card, finale bracket screen, VN story beat screen (scene + mentor + typewriter + choice cards), journey-map hub, recap payoff screen, race barrier skins.
- Tests: new `smoke85.js` (17 asserts); `smoke83` now auto-confirms the bracket and skips the typewriter for its copy checks (no assert removed).
- Verified: a full browser playthrough (Veteran lane, every beat, quiz, match and finale round) reaches the recap with zero page errors.

**In flight:** nothing.

**Not done / next session:**
- Sam's answers to the story-fun PRD, then Phase 0 (one drill + concept meter, kill gate).
- Promote v6.8.0 to dev/main once Sam has looked at it.
- Landscape HUD score plates (G5) and portrait/experimental modes for LOOKS.
- Phase 0 usage-mechanics experiments still PENDING (need Sam as the meter).
