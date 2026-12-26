# Rack & Roll Training Coach — setup and use

Your coach is Claude, in the Claude app. Rack & Roll is the coach's memory and calculator:
it keeps the coach's notes and your training block, works out your numbers (trends, stalls,
weekly sets against your targets), and sends them in every brief. Everything goes by share and
paste: no API key, no account link, nothing leaves the phone unless you share it.

## One-time setup (optional, recommended)

1. In the Claude app, create a Project named **Rack & Roll Coach**.
2. Project instructions:
   > I'll share briefs from my Rack & Roll app. Each brief has your coaching rules, your notes
   > from earlier chats, my numbers and the reply format the app can import. Follow the brief.
   > You coach me (lifting and cardio); you don't change the app. If a new exercise would help,
   > recommend it in an "App request: new exercise" section and I'll take it to the app's developer.
3. Optional: add `COACHING.md` (from this repo) to the Project's files.

Without the Project it still works: every brief carries its own rules, notes and data. Keep each
check-in in the Project so its chats sit together; the app's notes carry what matters from one
chat to the next.

## The coach's routine

| When | Where | What happens |
|---|---|---|
| Weekly check-in | Train shows **Weekly check-in** on your check-in day (Setup → Claude Coach; default Sunday). Or Setup → **Check in now**. | Sends your week. Claude reviews it, gives at most 3 changes and updates its notes. The card stays until you check in or tap **Not this week** (a skip isn't reported to the coach as a check-in). Checking in up to 2 days early counts for that week. After you check in, the card becomes **Your coach's reply**: tap **Import reply** (or **No changes** if Claude only answered). It goes away by itself after 3 days. |
| A note's review date arrives | Train shows **Coach note due for review** (not when the check-in is due: the check-in covers it). | **Review with coach** sends a brief asking Claude to go through the due notes; **Later** hides the card until tomorrow. |
| After a workout | Log shows **Debrief with your coach?** right after Finish. Any session: Log → View → **Debrief with coach**. | A short review of that session and targets for next time. |
| During a workout | ••• → **Ask your coach about this workout** → Short on time / Something hurts / Equipment missing / Just a question. | The brief carries today's workout and your request; add the details in Claude. |
| Anything else | Setup → **Export to Claude**. | The full brief, no fixed request. |

Then: copy Claude's whole reply → **Import reply** on Train (also during a workout, or Setup → **Import from Claude**) →
paste → **Preview changes**. Every change is listed, and so is everything skipped and why.
Nothing happens until you tap **Apply**, and it's all or nothing.

The weekly reminder and the debrief offer can be turned off: Setup → Features → Coach check-in.

## What's in a brief

- **Coaching rules** — how the coach works (short answers, the app's weight steps, no
  coaching through pain, ask before big changes, use the app's numbers as given).
- **Coach notes** and the **training block** — the coach's memory.
- **Coach's numbers** — sessions logged (strength and cardio apart, against your plan), weekly
  sets per muscle and balance against your targets (COACHING.md), each lift's trend over 8 weeks
  (UP / FLAT / STALLED / DOWN) and the next weight the app will suggest (bars move in small
  steps with your change plates, see COACHING.md §8), new bests, effort,
  bodyweight, and your cardio: sessions and minutes over 4 weeks (hard or steady) and each
  drill's logged results over 8 weeks. Trends compare like with like: the same band, with or without added weight, a
  similar rep range; lighter recovery days are left out unless you lifted your normal weight.
- Your setup (including the sets × reps the app plans now), plan, equipment, recovery, recent
  sessions, the exercises you can do and the cardio drills you can do (with your heart-rate zones).

## What Claude can change

| Action | What it does |
|---|---|
| `workout` | Load a workout now, or save it to My Workouts (`"save": true`). Claude can set the weight, sets, reps, rest, effort, tempo, a reason and its own alternates for each lift; the card then shows "Coach: 225 → 130 lb". A workout that already has logged sets is never replaced; Claude's is saved instead. It can carry a cardio `finisher` (for example 6 sled sprints after Lower). |
| `cardio` | A cardio or conditioning session Claude designs: up to 8 blocks from your cardio drills (bike, SkiErg, sled, carries, kettlebell and dumbbell drills, complexes, burpees), each with Claude's target (e.g. "10 × 40s hard / 80s easy") and the rounds you log. Loaded as today's session (the app asks before replacing an unfinished one) or saved to My Workouts with `"save": true` (how the coach sends next week's sessions), with the same rules as a workout. Only drills your switched-on gear allows and you haven't banned; 10–90 minutes. |
| `adjust` | Change today's workout: weight, sets or reps of a lift, remove lifts, add lifts. Ticked sets stay as you logged them. |
| `swap` | Swap one lift for another, today or for good (`"for": "always"`). The new lift keeps the lighter plan of the old one unless Claude gives its own numbers. A swap for good also moves your pin; swaps for good are listed in Setup, where you can undo them. |
| `return_plan` / `end_return` | Coming back after a break: a percentage of your normal weights for each week, and the most sets per lift. It also lightens a workout you already have open, except lifts you have started. Your normal weights come back when it ends. |
| `ban` | Never plan an exercise. It also leaves today's open workout (the preview names what replaces it), unless you have started it. Only you can lift a ban, in Setup. |
| `pin` / `unpin` | Always include an exercise when it fits (built-in exercises only). |
| `prefer` / `avoid` / `neutral` | Make an exercise come up more, less, or normally (built-in exercises only). |
| `setting` | Default session length, goal, bike and SkiErg work/rest only. |
| `plan` | Set a day's morning and/or afternoon focus in the weekly planner. |
| `remove_custom` | Remove a custom exercise made by an earlier version (v48–v50). It disappears from the library, pins, preferences and saved workouts, but your logged sessions keep it. |
| `note_review` | A note that still applies gets a new review date (or none), so it leaves the "due" card on Train until then. |
| `note` / `note_remove` | Add a coach note (goal, decision or watch, with an optional review date) or remove one. The coach can add notes while there are fewer than 40; you can also remove them in Setup. Merging two devices' backups can hold up to 80 (the oldest go past that, and the import says so). |
| `block` / `end_block` | Start (or replace) a 2–16 week training block with a goal, targets and a deload week, or end it. Train shows the week. A block can also set the rep ranges the app plans while it runs (per kind: compound, accessory, isolation, core; e.g. compound 4–6); the app moves the weights to fit, and your goal's ranges come back when the block ends. In the deload week the app plans every exercise with one set fewer (never under 2) and about 10% less weight (dumbbells, kettlebells and the vest: the next lighter one you own if it's within about 20%), with no drop sets, and returns to your normal weights the week after (COACHING.md §8). |

**New exercises.** Claude can recommend one but can't add it. Its reply ends with an
"App request: new exercise" section; bring that to the Claude Code session that builds the
app, where it is checked (your equipment, injury flags, bans, what's already there) and added
as a built-in exercise. An import that tries to add one says so and skips it.

The app checks every exercise id against its library and your switched-on gear, every value
against its allowed range, and ignores anything else. Only one workout can be loaded per reply
(any others are saved to My Workouts), and a workout that already has logged sets or cardio is
never replaced.

Coach notes, the block and your check-in day are part of your backup. Restoring an older backup
never brings back a note you removed or a block you ended.
