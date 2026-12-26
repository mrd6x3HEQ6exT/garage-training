# Rack & Roll coaching standard

The user approved this on 2026-10-19 and the v52 changes (Upper/Lower week, multi-muscle lifts,
fewer sets, variety, coming back after a break) on 2026-12-25. `audit.js` checks every build against it. Rules marked
**RULE** fail the audit; weekly targets are **WARN** only (user's choice). Change this file only
with the user's agreement, and update the app's `VOLUME_TARGETS` / `BALANCE_TARGETS` (in
`index.html`; `audit.js` and the Claude coach brief both read them from there) and `MUST_HAVES`
to match.

## 1. The week (user's settings at approval)
- Goal: Reduce bodyweight (circuits, higher reps, short rest).
- Strength days, 45 min: Mon Upper, Tue Lower, Thu Upper, Fri Lower (user, 2026-12-25; was Push,
  Pull, Lower, Lower). Every muscle twice a week, and never legs two days running. 7 exercises:
  6 for the day's muscles + 1 core (core is ON strength days, added as an extra exercise).
- Push, Pull and Core days still work when picked by hand.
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
- **Upper:** a big press, a pull-up or pulldown, a row, a 2nd press, side/rear delt, arms (biceps or
  triceps, whichever had less work lately), core.
- **Push:** chest press, overhead press, a 2nd chest exercise (a press first, a fly only if no press
  fits), triceps, side/rear delt, core.
- **Pull:** vertical pull, a row (max 2), biceps, rear-delt/upper-back, core.
- **Lower:** squat, hamstring hinge, nordic curl or glute-ham raise (squats and deadlifts don't grow
  the hamstrings at the knee), 2 quad exercises, calves, core.
- Plans too short for the whole list (30 minutes, or goals with long rests) take it from the top.
- **Core day** (if planned): at least 3 different kinds of core work.

## 5. Never — RULE
- Banned exercises; hinges on Pull or Upper days. A ban also hides the lift from swaps, the add list
  and the coach; only the user can lift it (Setup).
- A standing barbell overhead (no room; user, 2026-12-25). Seated and dumbbell presses are fine.
- More than 2 of one job: rows, triceps (incl. close-grip bench), rear-delt/upper-back, glute
  isolation, barbell/Smith presses. More than 1 barbell bench press, or 2 bench variants counting
  dumbbells. More than 3 pressing lifts, or 3 pressing lifts in a row.
- More than 2 big lifts (3 on Upper; 1 less in 30 minutes), or more than 2 small single-muscle lifts
  (3 on Lower; 1 more in 60 minutes).
- Two compound lifts in one circuit; an exercise before the compound that uses its main muscle.
- Drop sets on bodyweight/timed holds; planned reps outside the scheme.
- More than half of the last session of the same type, or "Give me something different" keeping more
  than half. A recent lift comes up less often; it is no longer shut out (user, 2026-12-25: "always
  recommends the same exercises").

## 6. Order and pairing — RULE
- Big lifts first, as straight sets.
- Circuits never pair two exercises on the same main muscle (core with core allowed on Core days).
- Core is never last — but never by moving a big lift behind smaller exercises.

## 7. Reps and rest (Reduce bodyweight goal)
- 2–3 hard sets per exercise (user, 2026-12-25).
- Big lifts 3 × 6–10, 1:00 rest. Accessories 3 × 15–20, 0:45. Isolations 3 × 10–12, 0:40.
  Core 3 × 12–20, 0:35.
- A coach training block can set its own rep ranges per kind (compound, accessory, isolation,
  core; 1–30 reps, at most 10 apart) while it runs; rest stays as above and the goal's ranges
  return when the block ends (user, 2026-11-15, v51).

## 8. Progression
- One step up at a time, also after a set well over the top of the range.
- 1 or 2 reps short of the range: the same weight again. 3 or more short: lighter (v52).
- Coming back after a break: the coach's return plan sets a percentage of the normal weights per week
  (e.g. 70, 80, 90) and the most sets per lift. The normal weights are kept and come back when it ends.
- A weight, sets or reps the coach gives for a lift replace the app's own for that workout.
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
  press, half-kneeling Pallof press, decline Russian twist.
  Barbell hip thrust is no longer (+) (user, 2026-10-19).
- Lifts that work several muscles come first: rows, chin-ups, dips, 30° incline dumbbell press,
  trap-bar deadlift and squat, one-arm dumbbell bench, half-kneeling kettlebell press, one-arm cable
  row, dumbbell front squat, B-stance dumbbell RDL (user, 2026-12-25: "more bang for my buck").
- Off unless switched on in the library: seated barbell press, dumbbell floor fly, front raise, bench
  dip, triceps kickback, straight-bar and reverse-grip pushdown, band pull-apart, superman.
- Out of the library: every lift the user has banned (user, 2026-12-25). Never suggest them again.
- Stale preference ids for exercises that no longer exist are cleared (v46).
