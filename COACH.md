# Claude Coach — setup and use

The app talks to Claude through copy and paste: no API key, no account link, nothing leaves the
phone unless you share it.

## One-time setup (optional, recommended)

1. In the Claude app, create a Project named **Rack & Roll Coach**.
2. Project instructions:
   > I'll share coach briefs from my Rack & Roll app. Each brief explains my setup, recent
   > training and the reply format the app can import. Follow the brief's instructions, and use
   > COACHING.md as my coaching standard unless I say otherwise.
3. Add `COACHING.md` (from this repo) to the Project's files.

Without the Project it still works: every brief carries its own instructions and data.

## Each time

1. **Export:** Setup → Claude Coach → **Export to Claude** (or, during a workout,
   ••• → **Ask Claude about this workout**). The share sheet opens; pick Claude. If sharing
   isn't available, the brief is copied: paste it into a Claude chat.
2. **Ask:** e.g. "Review my last two weeks", "Build me a 45-minute Push day with more chest",
   "Swap out anything that bothers a cranky shoulder", "Move a Push day to Wednesday".
3. **Import:** copy Claude's whole reply → Setup → Claude Coach → **Import from Claude** →
   paste → **Preview changes**. Every change is listed, and so is everything skipped and why.
   Nothing happens until you tap **Apply**.

## What Claude can change

| Action | What it does |
|---|---|
| `workout` | Load a workout now, or save it to My Workouts (`"save": true`). A workout that already has logged sets is never replaced; Claude's is saved instead. |
| `ban` / `unban` | Never / again allow an exercise. |
| `pin` / `unpin` | Always include an exercise when it fits (built-in exercises only). |
| `prefer` / `avoid` / `neutral` | Make an exercise come up more, less, or normally (built-in exercises only). |
| `setting` | Default session length, goal, bike and SkiErg work/rest only. |
| `plan` | Set a day's morning and/or afternoon focus in the weekly planner. |
| `custom_exercise` / `remove_custom` | Add (or remove) an exercise the app doesn't have. Custom exercises can be used in Claude's workouts and added by hand; the app never picks them automatically. A removed one disappears from the library, pins, preferences and saved workouts, but your logged sessions keep it. |

The app checks every exercise id against its library and your switched-on gear, every value
against its allowed range, and ignores anything else. Applying is all or nothing: if any
change fails, none are kept. Only one workout can be loaded per reply (any others are saved
to My Workouts), and a workout that already has logged sets or cardio is never replaced.
