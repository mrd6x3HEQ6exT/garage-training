QUEUE — approved work not yet built. Newest first. Check alongside mistake.md before
any build session. Remove an item once it ships (note the build number).

---
QUEUED: 2026-11-14 — app review (12 items). User: "I'll do all, please add this to a queue."
Found in a review of v46: tests 159/159, audit/v46.txt PASS. Browser checks were on a fresh
install with demo data (general goal), not the user's own settings. Each item still needs
its own "yes" before building. Suggested order: 1–4 first.

1. Mobile horizontal overflow. In an active workout the action row (Finish & log / ⏱ /
   ★ Save / Print / Export .txt / Clear) doesn't wrap: page scrollWidth 425 px on a 375 px
   viewport, and "Clear" (data-action="discard", throws away the whole workout) sits off-screen.
   The Fold's cover screen (~412 px) overflows too. Fix: let the row wrap; move Clear into
   "•••" behind a confirm. Verify: no element's right edge > clientWidth at 360/375/412 px.

2. Data durability on the phone. On GitHub Pages, window.storage (account storage) doesn't
   exist, so all data lives only in localStorage. Folder auto-backup uses showDirectoryPicker,
   which Android Chrome lacks, so on the Fold the only backup is a manual file. No
   navigator.storage.persist() call, so Chrome may evict the data under storage pressure.
   Fix: request persist() on boot (show the result in Setup), and add a one-tap backup via the
   Web Share API with a file (share sheet → Save to Drive), which works on Android.

3. Slow open on a weak signal. sw.js is network-first with no timeout, so opening the app
   waits on the network before falling back to cache. Fix: serve the cached copy at once
   (stale-while-revalidate, or a ~1.5 s network timeout) and show "update ready — reload".
   Keep the existing "reloadapp" path working.

4. Load progression drifts DOWN (most important coaching item). audit/v46.txt: lifts done 4+
   times, first vs last quarter of a simulated year: up 39%, flat 12%, down 49%. The
   simulated user follows the overload hint and logs planned reps -2..+3 (average slightly
   ABOVE planned), so loads should not trend down. Cause NOT traced yet. Hypothesis: the rules
   are asymmetric — weight comes off easily (one short set rescales via e1RM in buildLoggable;
   the readiness <0.4 cut of -10%) but only goes up when every set tops the range. Trace it
   first (misdiagnosed-twice: check every path that changes planned weight), then fix, then
   re-run audit.js and compare the up/down split.

5. Weekly volume vs COACHING.md (WARN, the user's call): chest 5.9 (target 8–14), calves 5.2
   (6–10), low back 2.8 (3–8), glutes 18.3 HIGH (8–16). Structural: one Push day against two
   Lower days. Options to put to the user: a second chest exposure (Wed PM is empty in the
   planner), fewer glute isolations on Lower, a calf raise on both Lower days. Changing
   targets means editing COACHING.md, which needs the user's agreement.

6. Swaps break the day's rules. Audit, after simulated swaps: Lower must-have broken 18% (e.g.
   bb_calf_raise→superman leaves no calves), repeat-from-last-session 32% Lower / 21% Push /
   9% Pull. Fix: swapCandidates ranks same-job replacements first (keeps the must-have
   covered) and avoids last session's picks. Add the after-swap rates to the audit's pass
   criteria.

7. Never generated in a simulated year (available, not banned): cgbp, bench_dip, tricep_dips,
   back_ext. Make them reachable (check families/caps that block them), or remove them with
   the user's OK. Check what each one's removal would leave uncovered first
   (bulk-delete-by-tag-collateral).

8. First-time loaded exercises show a blank weight (audit: ~14 per year). Suggest a starting
   weight from a similar lift's e1RM (same pattern/muscle, scaled by implement), marked as a
   suggestion.

9. Today screen: the recovery panel fills the whole first phone screen, so "Build workout" is
   below the fold. Put today's planned session (planner) and its Build button at the top;
   collapse readiness to one line, tap to expand.

10. Exercise cards are ~1.3 phone screens tall mid-workout: 8 chips (timer, Plates, Smith,
    How-to, Swap, History, Pin, •••) above the sets. Keep the timer, Swap and the sets;
    move How-to, History, Pin and Smith into "•••".

11. Two rest numbers on one card: the group header says "rest 2:00" and the timer chip says
    "⏱ 1:30" (seen on Smith front squat, fresh install, general goal). Find which is right
    (groupRestSec vs the exercise's restSec/overrides) and show one.

12. The Strength/Circuit style switch shows even when the goal forces it (weight/lean force
    circuits, strong forces straight sets — reconcileMode). Hide it, or show "set by goal".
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
