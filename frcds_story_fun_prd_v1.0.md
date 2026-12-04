---
file: frcds_story_fun_prd_v1.0.md
version: 1.0
author: Sam Cao
created: 2026-12-04
last_updated: 2026-12-04
description: PRD for making Drive Type Showdown's story mode fun and actually teaching, covering stage design, quizzes and pacing (the part the screen redesign does not fix).
ai_update: Update last_updated and version. Rename file to match. Append changelog at bottom.
---

# Story Mode: Fun + Teaching Pass (PRD v1.0)

Status: **DRAFT for Sam.** Written during the 2026-12-04 overnight burndown. No build work on this PRD's open questions happens until Sam picks.

## 1. Problem (Sam, 2026-12-04)
"The quizzes, screens, game play, pacing. It just wasn't fun. And it didn't even feel like it was teaching anything."

The screen redesign (beat, hub, coach card, bracket, recap) fixes **screens**. It does not fix the other three. Root causes from the v6.6.0 playthrough and the stage table (`CAREER_STAGES`):

| Symptom | Root cause |
|---|---|
| Doesn't teach | Each stage is an ordinary match with the drive locked. Nothing in the match **requires** the concept. You can win the field-centric stage driving it like arcade, and you never find out you missed the point. |
| Doesn't teach | No feedback on whether you used the concept: the result screen shows only win/loss. |
| Quizzes not fun | Three 6-question quizzes on shop safety, fabrication and batteries. None is about drives, the thing the mode teaches. They sit between the coach screen and the match, so they also break the lesson (fixed separately per decision 8). |
| Pacing | Up to 4 text screens between matches; stage matches run full length; the veteran run is ~9 stages plus 4 finale rounds. |
| Gameplay | Every stage is "beat the CPU". No variety in goals, no sense of getting better, losing just repeats. |

## 2. Success criteria
1. Every lesson stage has a goal that **cannot be met without using the concept**.
2. After each stage the player sees one number about the concept (e.g. "you strafed 62% of the time").
3. Quizzes are about drives, or gone. Max 3 questions in a row.
4. At most 2 screens between matches; a full veteran run fits in ~15 minutes.
5. A non-FRC kid who finishes can name the drive in a short clip ("that one's mecanum, it slides sideways").

## 3. Proposal

### 3.1 Drill, then duel (the core change)
Each lesson stage becomes two short beats:
- **Drill (20 to 40 s):** a solo skill challenge built so the concept is the only way through, with 1 to 3 stars on time. Reuses the race/obstacle engine and the existing `r2` course format.
- **Duel (45 to 60 s, shortened):** a match where the concept gives a real edge (the CPU is tuned to punish not using it).

| Stage | Drill (concept forced) | Duel edge |
|---|---|---|
| Tank (C1) | Pivot-turn gates: targets placed so only a spin-in-place (one stick up, one down) reaches them in time | Tight arena; spin-to-face wins fights |
| Arcade (C2) | Slalom at speed: flags too close for tank-style corrections | Open race |
| Strafing (C3) | Sideways gates: the robot must pass through gates **without rotating** (a heading lock flag fails the gate if you turn) | Race with a sideways shortcut |
| Field-centric (C4) | The robot spins constantly on a turntable while you drive a figure-8; only field-centric keeps "up = up" | Ball match where the CPU spins you on contact |
| Holonomic (C5) | Drive diagonally while keeping the shooter aimed at a fixed target (translate and aim at once) | Shooter match |
| Absolute heading (C6) | Snap-to-angle targets: face N/E/S/W on cue while moving | Tank fight with flankers |
| Car steering (C7, detour) | Parallel park + three-point turn | Race |

### 3.2 Concept meter
Measure the concept during the drill and duel (cheap: inputs are already sampled per frame) and show one line on the result card, plus a tip when low. Examples: "Strafed 62% of the time", "Drove while rotated 40% of the time, field-centric kept you on course", "Spun in place 9 times".

### 3.3 Quizzes → "Spot the drive"
Replace the shop/fab/power quizzes with a 3-question visual round: a robot drives an animated clip on screen, you pick which drive it is (or what it is about to do). Correct answers give the existing knowledge-edge bonus. The battery-chemistry → flamethrower hook can survive as a single story choice instead of a quiz.

### 3.4 Pacing
- Coach screen + story screen merge into the new beat screen (one screen, typewriter, choices).
- The coach card carries the lesson into the match (already planned, S4).
- Shorter duels (45 to 60 s, or first to 3).
- Finale: keep the bracket screen (S6) but drop one round per lane.

## 4. Scope and phases
| Phase | Work | Gate |
|---|---|---|
| 0 | Build ONE drill (strafing gates) + its concept meter. Sam plays it. | **Kill gate: is the drill fun on its own?** |
| 1 | Remaining drills + meters | Battery green + Sam playtest |
| 2 | Spot-the-drive quiz replaces the three quizzes | Battery green |
| 3 | Pacing: shorter duels, finale trim | Full-run timing ≤ 15 min |

Out of scope: named characters (Sam: later), new modes, CPU AI rewrites beyond tuning knobs.

## 5. Open questions for Sam
1. **Drill, then duel:** yes, or keep stages as matches and only add the concept meter?
2. **Quizzes:** replace with spot-the-drive, keep a short version of the current quizzes, or cut entirely?
3. **Run length:** is ~15 minutes for a veteran run right?
4. **Stars:** should drill stars matter (unlock the detour, change the ending), or be bragging rights only?
5. **Phase 0 pick:** strafing gates is my suggestion because it is the clearest "you can't do this without the concept" drill. Different one?

## CHANGELOG
- v1.0 (2026-12-04): Initial draft from the v6.6.0 playthrough, the CAREER_STAGES table and Sam's feedback.
