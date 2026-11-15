QUEUE — approved work not yet built. Newest first. Check alongside mistake.md before
any build session. Remove an item once it ships (note the build number).

---
NOTED: 2026-11-15 — Training Coach (option A, share/paste, no API key) SHIPPED v49: check-in
and debrief briefs, coach notes, training blocks, the app's numbers, coaching rules in the brief.
Later, NOT approved yet (raise with the user, needs its own "yes" and an audit run):
16. Let a training block drive the planner: deload week builds lighter sessions by itself
   (fewer sets / lighter loads), block rep ranges. v49 only shows the week and the deload;
   the coach tells the user what to change.
17. (from v49 QA, needs the user's decision) COACHING.md §8 says +5 lb, +10 on "barbell
   lower-body"; the app's incFor gives +10 to ANY barbell lift working back/quads/hams/glutes
   (bb_row, pendlay, trap_row, bb_pause_row, bb_bb_shrug, bb_push_press, inverted_row) and +5
   to barbell calf raises. The v49 brief quotes the app's actual step per lift. Ask which is
   right; then change incFor or COACHING.md to match.

---
QUEUED: 2026-11-14 — app review. Items 1, 2, 3, 4, 9, 10, 11, 12 SHIPPED v47; items 6, 7, 8 and
the Claude Coach (13) SHIPPED v48, with fixes for 18 findings from independent QA (see the
v48 commit). Still open:

5. Weekly volume vs COACHING.md — WAITING ON THE USER'S CHOICE (changes COACHING.md or the
   planner, so it needs their agreement). v48 audit at the user's real settings (Nov 3 backup):
   chest 6.1 (target 8–14), calves 5.5 (6–10), glutes 18.3 HIGH (8–16); low back is now 4.4
   (in target since v48 made back extension/superman reachable). Measured: capping glute
   isolation at 1 per Lower day only moves glutes 18.3 -> 17.4 — most glute volume is the
   helper credit from every squat/hinge on two Lower days. Options to put to the user:
   chest — a 2nd Push exposure (Wed PM is empty) or a 3rd chest exercise on Push day;
   calves — 4 sets of the calf raise instead of 3; glutes — accept, or raise the target.
   push:pull is 1.21 (target 0.8–1.2) since v47 made triceps dips/bench dips reachable.

14. (new, from QA) COACHING.md §6 says "Big lifts first, as straight sets", but the generator
   pairs big lifts with accessories in circuits (e.g. Pendlay row + upright row, trap-bar
   squat + Smith calf raise + core) — consistent with v44's "compounds paired sensibly", and
   audit.js has no check for it. Ask the user which is right; if §6 is, add an audit RULE.
   (It is also why a Lower squat swap often can't find another barbell squat: station clash.)

15. (new, from QA, judgment not code) Start-weight suggestion for a good morning from a
   trap-bar RDL converts 1:1 (225x8 RDL -> 175 lb good morning); lifting norms put a good
   morning well below an RDL. Decide a rule (e.g. a factor for spine-loaded hinges) with the
   user, or leave it (the card says "suggested — adjust if it feels off").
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
