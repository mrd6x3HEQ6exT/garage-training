QUEUE — work not yet built. Newest first. Check alongside mistake.md before any build
session. A build "yes" includes every buildable item here (user, 2026-11-15); items waiting
on the user stay. Remove an item once it ships (note the build number).

---
OFFERED: 2026-12-25 — waiting on the user's "yes" (publishing to GitHub needs to be part of that yes).
A. COACH IMPORT (user: "the app doesn't do shit"): apply the coach's weight / sets / reps per
   exercise, swaps (today or for good, ticked sets kept), a return-from-break plan (lighter
   weights over some weeks), changes to a started workout; preview shows old -> new and names
   every field it can't use. Test against a REAL coach reply (asked the user to paste one).
B. No room for a STANDING barbell overhead (user): never plan or accept bb_ohp, bb_push_press,
   bb_thruster_c, bb_complex. Seated Smith / barbell / dumbbell presses stay.
C. The uncommitted v52 draft (card buttons back on the card, normSession, cond swap, condRounds).
D. FULL REVIEW 2026-12-25 (two fresh reviewers + browser; probes rerun, all reproduced):
   Lost work: Regenerate over ticked sets, no question; Swap drops the exercise's ticked sets;
   normalizeGroupSets pops ticked sets of OTHER groups on swap / budget; two copies of the app
   open: last save wins; Reset says "Backed up" after a cancelled share; full storage loses the
   finished workout silently.
   Wrong plan / weight: Build uses recommendFocus, the highlight and coach plan use the planner
   (one selectedFocus() for highlight, Time row and Build); _durPicked makes the default length
   (Setup and coach) do nothing; one rep over the top jumps the weight (scaleW: 135x11 -> 145,
   225x12 -> 250; cap at nextLoad) and lands on weights not owned (DB rows 50, owned 45/55);
   editing set 1 rewrites ticked sets; ALL DONE after hand ticks logs the next round; plate Fill
   uses the old weight and keeps it for the next session; Smith seated calf never progresses.
   Setup: number fields stored as text (stationChangeSec "120" ignored; bike / ski seconds give
   1 round); HR max / rest lose focus after one digit.
   Data out: CSV uses the UTC date (28 of 52 wrong) and drops cardio load / steps; Sync leaves
   out My Workouts and bodyweight; sw.js caches a server error page over the app.
   Missing: edit / delete a logged session.
   Minor: rest timer (restart within 4.5 s of the alarm hides the bar; +15 after the alarm;
   blank seconds saves 0 s; keeps running after Clear); budget re-pads circuits to 2 sets;
   "Yesterday was hard" same day after steady sled; lap timer keeps last time's time; timed ->
   reps swap copies seconds; swap list shows default ranges; skipped exercise shown as "last
   time"; added band set has no band; drop set under the bar's weight; finish hours later logs
   the whole gap; 5 seed sessions return after Reset; 3 seed rest overrides on a new phone;
   folder "saves silently" text after a restore; "Start Cardio" shortcut and the opening tab;
   Log Print is blank; ban + pin together; import of unrelated JSON says "Imported"; reply card
   stays after another brief.
   Suspected, phone only: rest countdown lags with the screen off; first tap after a long-press.
E. SCREENS: picker folds to one line during a workout; one clear "today" pick; coach Import on
   Train; finished exercises fold to one line; circuit header on its own row; next set on the
   big rest timer; bigger tick / move / add-set targets; two columns unfolded.
F. NEW PICKER + TRAIN SCREEN (not a full rewrite; user: "always recommends the same exercises").
   Measured on the real log: Regenerate repeats db_fly_floor 93-95%, cable_upright 100%,
   heel_squat 100%, cable_adduction 95-99%; cause: 14-20 recent lifts are blocked outright, by
   workout count not days, so must-have slots have 1-2 choices. Goals: Regenerate changes at
   least half; nothing in over half of plans unless pinned / liked; recent = less often, not
   blocked; goal / time / style visibly change the plan; plan and coach first.
G. EXERCISE REFRESH (user: "replace exercises with good ones", bored of the seated overhead
   press on the bench). Off by default, still in the library: bb_seated_ohp (also off the liked
   list), front_raise, bench_dip, kickback_tri, pushdown_bar, pushdown_rev, band_pull_apart,
   superman, db_fly_floor.
   MULTI-MUSCLE FIRST (user, 2026-12-25: "main muscle groups but also secondary... more bang for my
   buck"; web research that day). Favor lifts already here but rarely planned: bb_row, chinup,
   inverted_row, dips, db_incl (cue: 30 degrees), trap_dl, trap_squat. Add 5: one-arm DB bench
   press, half-kneeling KB press, standing one-arm cable row, DB front squat (two DBs at the
   shoulders), B-stance DB RDL. Isolation max 2 per workout (3 on Lower), aimed at what the big
   lifts miss (10 papers read in full, 2026-12-25): long-head triceps (cable_oh_ext, skull),
   biceps, hamstrings (nordic / ghr every Lower day; squats don't grow them), front of the thigh
   (ADD cable leg extension), side / rear delts, calves. Incline has no proven edge over flat
   (Rodriguez-Ridao: upper chest 0 vs 30 degrees p = 0.69): variety, not first choice. Rotate
   bb_row with inverted_row; inverted first after a break (lowest spine load, Fenwick abstract).
   Dropped from the earlier list: cable fly, squeeze press, Meadows row (lm_row already covers it),
   the new curls / triceps extensions / leg curl, one-arm pulldown. Bring back only if the
   user agrees: Arnold press, EZ-bar curl. NOT cable lateral raise (banned), NOT standing landmine
   press (awkward). One KB only: nothing that needs two. Recheck erectors volume (superman) and
   update COACHING.md section 4 (2nd chest exercise = a press) with the user's yes.
H. CIRCUITS (mockup shown 2026-12-25, user: "looks good"): one card per circuit, worked round by
   round, tick per exercise, "Finish round" starts the rest once, edits never touch done rounds,
   Split up = Ungroup, rest screen lists the next round; Circuits / Normal sets choosable per
   workout whatever the goal. Train / workout / rest mockups shown the same day.
I. SWAPS FOLLOW THE COACH (user, 2026-12-25): coach sends its own alternates per exercise (shown
   first); prefer moves up, avoid moves down; the return plan's percentage and the coach's sets /
   reps carry over to the swapped-in lift (weight from that lift's own history); ticked sets kept;
   swap list shows the real sets x reps x weight; swaps reported in the next check-in.
J. BANNED = GONE (user, 2026-12-25: "remove all my banned exercises and do not consider them in the
   future"). Take out of the library (history keeps the names): pullup_wide, back_ext (banned now),
   bb_floor_press_bb, bench_legraise_thrust, bb_ohp, cable_yraise, decline_leg_raise, bb_push_press
   (banned before the Oct reset). A ban hides the lift from planner, swaps, add list and the coach's
   list; the coach can't unban or pin it back, only the user in Setup. Keep any newer bans on the
   phone. Never propose again anything ever banned (32, all backups): the 8 above + cable_lat,
   feet_up_pushup, hollow_rock, sissy_squat, bird_dog, db_floor, pushup, bb_deficit_dl, l_sit,
   pullup_globe_sm, flutter, bb_pin_ohp, vup, z_press, frontrack_carry, toes_to_bar,
   pullup_globe_lg, pullup_typewriter, db_thrust, step_up, ghr_curtsy, sl_calf, ghr_curl, bear_crawl.

K. WEEK FOR A MAN IN HIS MID-40s (user asked, 2026-12-25; OFFERED, changes his weekly plan and
   COACHING.md, so only with his yes). Mon Upper, Tue Lower, Thu Upper, Fri Lower (new "Upper"
   focus) instead of Mon Push, Tue Pull, Thu Lower, Fri Lower: every muscle twice a week, legs no
   longer two days running. Session: 1 big press, 1 big pull, 1 more of each, 1-2 small; Lower: 1
   squat, 1 hinge, hamstrings, front of thigh, calves; core in both; 2-3 hard sets, 45 min. Hard
   cardio Wed / Sat, easy on lifting mornings. Read in full: Donges 2013 (half lifting, half cardio
   = same strength, fat mass -6.1%), Kemmler 2016 (1 vs 2 sets: 37 vs 75 min, same health, less
   muscle without extra protein), Phillips 2017, Fernandes 2019 (heavy squat power -11% next day,
   -1% at 72 h, same as young), Steele 2023. Abstract only: Kerksick 2009 (2 upper + 2 lower, age
   35-50), Izquierdo 2005, Sillanpaa 2008, Gordon 2017. Recheck weekly volume in the audit.

---
QUEUED: 2026-11-15 — found by the v51 independent QA, older than v51 (S3): importData accepts
sessions whose conditioning / exercises / sets aren't lists (hand-edited or damaged backups),
and recent ones then break Today, Log, recovery and the coach brief's session list
(estimateSessionSec, workoutMuscleLoad, exportSessionTxt). Fix: normalize those fields on
import and on read; test with the malformed shapes in tests.js "QA51: malformed old sessions".
Also minor (S3, older): a cardio block's Swap list offers the drill it already is; condRounds
misses a count written after the multiplier ("40s / 80s × 10" gives 1 row).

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
