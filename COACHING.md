# Rack & Roll coaching standard

The user approved this on 2026-10-19. `audit.js` checks every build against it. Rules marked
**RULE** fail the audit; weekly targets are **WARN** only (user's choice). Change this file only
with the user's agreement, and update the app's `VOLUME_TARGETS` / `BALANCE_TARGETS` (in
`index.html`; `audit.js` and the Claude coach brief both read them from there) and `MUST_HAVES`
to match.

## 1. The week (user's settings at approval)
- Goal: Reduce bodyweight (circuits, higher reps, short rest).
- Strength days, 45 min: Mon Push, Tue Pull, Thu Lower, Fri Lower. 7 exercises: 6 for the day's
  muscles + 1 core (core is ON strength days, added as an extra exercise).
- AM cardio Mon–Sat (bike / ski / sled).
- Injury settings: the knee flag covers split squats and lunges only; normal squats are not flagged.

## 2. Weekly volume targets (hard sets/week; a helper muscle counts half) — WARN
| Muscle | Target |
|---|---|
| Chest | 8–14 |
| Back | 10–18 |
| Shoulders (side and rear) | 8–16 |
| Biceps | 6–12 |
| Triceps | 6–12 |
| Quads | 10–16 |
| Hamstrings | 8–14 |
| Glutes | 8–16 |
| Calves | 6–10 |
| Core | 10–16 |
| Lower back | 3–8 |

## 3. Balance — WARN
- Push:pull 0.8–1.2.
- Quads:hamstrings 1.0 (warn outside 0.8–1.2).

## 4. Every day must have — RULE
- **Push:** chest press, overhead press, a 2nd chest exercise (fly or similar), triceps, side/rear delt, core.
- **Pull:** vertical pull, a row (max 2), biceps, rear-delt/upper-back, core.
- **Lower:** squat, hamstring hinge, 2 quad exercises, calves, core.
- **Core day** (if planned): at least 3 different kinds of core work.

## 5. Never — RULE
- Banned exercises; hinges on Pull days.
- More than 2 of one job: rows, triceps (incl. close-grip bench), rear-delt/upper-back, glute
  isolation, barbell/Smith presses. More than 1 bench-press variant. More than 3 pressing lifts,
  or 3 pressing lifts in a row.
- Two compound lifts in one circuit; an exercise before the compound that uses its main muscle.
- Drop sets on bodyweight/timed holds; planned reps outside the scheme.
- A repeat from the last session of the same type, unless it is a (+) pick, pinned, or nothing
  else fits.

## 6. Order and pairing — RULE
- Big lifts first, as straight sets.
- Circuits never pair two exercises on the same main muscle (core with core allowed on Core days).
- Core is never last — but never by moving a big lift behind smaller exercises.

## 7. Reps and rest (Reduce bodyweight goal)
- Big lifts 6–10 reps, 1:00 rest. Accessories 3 × 15–20, 0:45. Isolations 3 × 10–12, 0:40.
  Core 3 × 12–20, 0:35.
- A coach training block can set its own rep ranges per kind (compound, accessory, isolation,
  core; 1–30 reps, at most 10 apart) while it runs; rest stays as above and the goal's ranges
  return when the block ends (user, 2026-11-15, v51).

## 8. Progression
- Clear the top of the rep range on every set: go up next time.
  - Bars (barbell, trap bar, Smith): about 2.5% of the working weight (5% on squats and hinges),
    in whole pounds using the change plates (0.5, 1, 2.5 and 5 lb; user, 2026-11-15), at least
    1 lb and never more than 5 lb (10 lb on barbell lifts for back or legs). Example: bench
    135 → 138, squat 225 → 235, row 135 → 138.
  - Only totals the plates on hand can actually load; without change plates the bar steps
    fall back to 5 lb.
  - Dumbbells, kettlebells, the weighted vest and a single dumbbell or plate held: the next
    weight you own (on the heaviest one: add reps instead).
  - Cables and other loads: +5 lb.
- Deload week of a training block: every exercise one set fewer (never under 2) and about 10%
  lighter, no drop sets. Bars: the loadable total nearest 90%. Dumbbells, kettlebells, the vest:
  the next lighter one you own if it is within about 20%, otherwise the same weight. The week
  after returns to the normal weight (plus any increase earned before).

## 9. Preferences
- (+) picks: weighted decline sit-up, landmine rotation, barbell calf raise, dragon flag, weighted
  cable crunch, barbell bench press, cable glute kickback, high-to-low woodchop, decline bench
  press, seated barbell press, half-kneeling Pallof press, decline Russian twist.
  Barbell hip thrust is no longer (+) (user, 2026-10-19).
- Stale preference ids for exercises that no longer exist are cleared (v46).
