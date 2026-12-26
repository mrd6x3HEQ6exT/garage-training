QUEUE — work not yet built. Newest first. Check alongside mistake.md before any build
session. A build "yes" includes every buildable item here (user, 2026-11-15); items waiting
on the user stay. Remove an item once it ships (note the build number).

---
SHIPPED v52 — 2026-12-25 — items A-K of the 2026-12-25 review (coach import applies weights, sets, reps,
swaps and a return plan; no standing barbell overhead; card buttons back; log editing; new picker and
Train screen; circuits round by round; five new lifts, nine off by default; swaps follow the coach; banned
lifts gone; Upper / Lower week) and the 2026-11-15 items (damaged sessions, block Swap list, "x 10" counts).
STILL OPEN, waiting on the user:
- a REAL coach reply to test the import with (everything so far was tested with replies I wrote);
- on the phone: rest countdown with the screen off; the first tap after a long-press;
- bring back only if the user agrees: Arnold press, EZ-bar curl.
OFFERED 2026-12-26 (needs a "yes"):
- fresh review of the last 13 v52 fixes (2474ace vs a2edbc4): tested, but no independent reviewer saw them;
- a check in tests.js that fails when a // comment sits in the middle of a line of code;
- reword COACHING.md section 6: in circuits, at most one big lift per circuit; alone in normal sets.

---
NOTED: 2026-11-15 — Training Coach (option A, share/paste, no API key) SHIPPED v49. Items 16
(deload week builds lighter sessions) and 17 (weight steps: user has 0.5/1/2.5/5 lb change
plates; COACHING.md §8 rewritten to the new rule) SHIPPED v50, with the Today reply card and
due-notes card. Block rep ranges driving the planner SHIPPED v51 (with coach cardio sessions,
the KB Iron Trident, and new exercises going through the app session).

---
QUEUED: 2026-11-14 — app review. Items 1, 2, 3, 4, 9, 10, 11, 12 SHIPPED v47; items 6, 7, 8 and
the Claude Coach (13) SHIPPED v48. Items 5 (weekly volume: chest/calves low, glutes high),
14 (big lifts paired in circuits vs COACHING.md §6) and 15 (good-morning start weight) were
HANDED TO THE COACH by the user on 2026-11-15 ("the coach can find through my logs"): the
check-in brief carries the volume vs targets and every session's pairing and weights. Don't
change the planner or COACHING.md for them unless the user asks (e.g. after a check-in).
---
SHIPPED v36 (pending on-device confirmation) — 2026-08-24 — screen lock re-activates after tapping Ungroup
Reported: mid-workout, tapping Ungroup let the phone's lock screen come back on (the
wake-lock stopped holding). Root-cause theory (from the original trace): the Wake Lock
API silently drops the lock on events like a screen dim, and some browsers refuse a
re-request unless it is tied closely to a user gesture — and Ungroup only re-requested
from renderToday(), AFTER a full DOM rebuild, far enough from the tap that the browser
could reject it. requestWake()'s catch block was also empty, so any failure was invisible.
FIX (v36): the main click handler now calls requestWake() synchronously at the top, inside
the user-gesture window, on EVERY tap during an active workout (before the action's own
async render) — so Ungroup and every other button keep the screen awake. requestWake()
no-ops when the lock is already held, so it's cheap. Also: requestWake() now records the
last failure in `_wakeErr` instead of swallowing it silently, for future diagnosis.
FIX (v42, 2026-10-18): found a race — the click handler's requestWake() and renderToday()'s
both fired while the first request was still awaiting, so ONE tap was granted TWO locks and
the first was orphaned (releaseWake() freed only one; the screen stayed held after Finish).
requestWake() now shares a single in-flight request and drops a late grant if the workout
ended. Failures are no longer only in `_wakeErr`: a refusal (e.g. battery saver) or a
system release while the app is on screen shows a 6 s toast "Screen may lock: <reason>"
once per workout, and a system release re-requests immediately.
STILL NEEDS: confirmation on the actual Pixel 9 Pro Fold that the lock screen no longer
returns after Ungroup mid-workout. If it still recurs, the "Screen may lock: …" toast now
shows the reason on screen (no console needed). Remove this entry once confirmed on device.
