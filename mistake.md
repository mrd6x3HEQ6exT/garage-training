MISTAKE LOG — self-check file, not for human reading. Newest first.
Standing rule: before any build/code change, grep this file (tags below) as a
visible tool call. Grep again before shipping. No visible tool call = not done.

TAGS (newest first): new-rule-vs-other-states > preview-approximated > change-computed-from-a-changed-number > tests-after-the-summary > reply-ignored-silently > capped-one-direction > suggested-what-was-banned > test-disabled-by-comment > inline-comment-swallowed-code > computed-weight-not-checked-loadable > numbers-for-one-data-shape > merge-assumed-small-and-honest > shipped-before-qa > claimed-missing-feature > verified-at-wrong-settings > shell-mangled-code > zero-from-unproven-check > removed-option-backfill-unchecked > fixed-history-sim > partial-grep-full-count > test-duplicates-source-of-truth > over-merged-family > variety-cancelled-user-preference > bulk-delete-by-tag-collateral > no-coverage-audit > assumed-cost-negligible > claimed-exercises-without-checking > checked-queue-ignored-it > not-yet-means-next-build > scope-move-not-verified > dropped-open-item > unauthorized-build > repeat-wording-error > var-collision >
core-day-heuristic > threshold-drift-after-input-change > two-formulas-diverge >
n1-extrapolation > used-approx-not-authoritative-field > global-const-half-wired >
built-not-tested-on-real-data > cap-extrapolated-no-data > wrong-role-in-formula >
silent-reject-no-retry > rank-not-guarantee > guarantee-undone-downstream >
soft-weight-not-a-ceiling > hard-cap-fallback-fires-always > misdiagnosed-twice

---
TAG: new-rule-vs-other-states
IF: adding a rule that clears, cuts or replaces something (yesterday's plan, sets, a banned lift)
WHAT: v52 drafts cleared "untouched" plans that held typed cardio results or edits, cut the LAST set
     (often the heaviest) to even out a circuit, and planned a return plan's weights only if it had
     already begun on the day of the import.
WHY: "untouched" was judged by two marks only; the date and the uneven sets were never varied in tests
FIX: compare with a snapshot of what was opened, keep when unsure; remove the lightest open set; test
     every dated plan with start = yesterday, today, tomorrow and with 105/105/125/145 sets.

---
TAG: preview-approximated
IF: a preview, dry run or "what will happen" text is computed separately from the code that does it
WHAT: v52 draft worked out each line of a coach reply against the workout as it was BEFORE the reply.
     A return plan changed the plan's key, the plan was regenerated, and a swap in the same reply
     then refused the whole reply (11 of 20). One outdated line did the same.
WHY: tests applied one action per reply, or had a workout open
FIX: run the real code on a copy and show its result; test combinations of actions with nothing open,
     open, half done; a line that can't be used is skipped and named, never the whole reply.

---
TAG: change-computed-from-a-changed-number
IF: a temporary change (lighter day, coach reps) is combined with another adjustment
WHAT: the weight was first rescaled to the coach's reps, then the 70% cut remembered the RESCALED
     weight as "normal": 225 became 215 for good. Fewer sets kept the first sets of a ramp and lost
     the heaviest (105/105/125/145 as 2 sets came back as 105/105).
FIX: take every temporary change from the untouched normal; simulate the weeks after it and compare
     the end weight with the start weight, on real (uneven) sets.

---
TAG: tests-after-the-summary
IF: adding a block of tests at the end of tests.js
WHAT: pasted 51 checks after the "N passed" line; it said "514 passed, clear to ship" with a FAIL below
FIX: insert before the summary; check that the count went up by the number added.

---
TAG: reply-ignored-silently
IF: the app reads something the user pastes (coach reply, backup, file)
WHAT: v49-v51 took only exercise ids from the coach's workout and dropped weights, sets, reps and
     swaps without a word; the user trained the wrong weights and said "the app doesn't do shit".
     v52 draft still dropped {"do":"ban","id":"x"} because only "ids" was read.
WHY: tested only replies written the way my own format says; an unread field gave no message
FIX: every field that isn't used is named in the preview; accept the obvious variants (id / ids /
     comma list, "130 lb", "8-10"); test sloppy replies; preview text = what Apply does.

---
TAG: capped-one-direction
IF: limiting how far a computed number may move
WHAT: v52 draft capped weight increases at one step but left decreases at the full formula, so one
     rep short dropped 5-9%; lifts ending a simulated year lighter went from 10% to 22%
WHY: fixed the reported direction only; seen because the audit's progression line was compared
FIX: change both directions together; compare every audit summary line with the last build, not just
     the RULE result.

---
TAG: suggested-what-was-banned
IF: proposing new or replacement exercises
WHAT: offered lifts the user had already banned in older backups
FIX: check BANNED_EVER in index.html (every ban in any backup) before naming a lift.

---
TAG: test-disabled-by-comment
IF: adding a // comment to a one-line test
WHAT: a mid-line // switched off the v46 must-have check, so it could never fail; it had hidden Lower
     plans without a hamstring hinge
FIX: use /* */ in one-line code; a changed test is shown to fail on a mutated copy.

---
TAG: inline-comment-swallowed-code (again in v52, 2026-12-25: a // comment before `const prs=` in the Finish
     handler; the suite caught it at once. Use /* */ inside a line, always.)
IF: adding a // comment to a line of index.html (the app is many statements per line)
WHAT: v51 draft: appended "// v51: sled lengths ..." mid-line in condRounds; it commented out
     the rest of the line, including `if(m){ ... return n; }`, so every "8 × ..." plan logged
     1 round. Also: a cardio-minutes total used the app timer (8 s for a session logged
     afterwards) while 17:06 was logged in the block; caught on the real backup, not in tests.
WHY: edited a long one-line function as if the comment ended the statement; trusted the
     timer field without looking at real sessions (same root as used-approx-not-authoritative-field)
     Same build: a sed edit in Git Bash turned "\\n" into a real line break inside a test string
     (shell-mangled-code again), and an unescaped "save":true inside a double-quoted JS string.
     Independent QA then found 17 more (cardio load skipped the replace question, a cardio id
     in a workout's groups lost the whole reply, stale prefill weight, preview/apply mismatches,
     "try heavier" after a rep-range change, numbers mislabeling intervals/metcons).
RESULT: caught by the suite (3 fails) and the real-backup brief check before shipping
FIX: inside a line, use /* */ or put the comment on its own line; after any comment edit, read
     the whole line back. For any duration/total, look at real sessions' fields first. Edit
     code only with the Edit tool. A new action that loads a workout: grep every place that
     checks kind==="workout" (confirm, tab switch, one-load rule) and include it.

---
TAG: computed-weight-not-checked-loadable
IF: computing a weight the user will load (a step up, a deload, a cut)
WHAT: v50 draft rounded bar targets to the smallest plate pair and assumed the total could be
     loaded (with other plate counts 4,060 targets couldn't; half-pound bases went past the
     step cap); vest and single-dumbbell lifts got "+1 lb" or a dumbbell the user doesn't own;
     the deload cut a 10 lb dumbbell to 5 and left weighted holds untouched; a deload still
     printed a drop set. Same draft: any imported reply cleared the check-in reply card.
WHY: tested the default inventory and plain barbell/dumbbell lifts only; tied state to "an
     import happened" instead of "the check-in's reply arrived"
RESULT: caught by the independent QA before shipping; all fixed with regression tests
FIX: every computed load is checked against the real loader (platesPerSide / owned loads) and
     swept over plate counts and half-pound bases; list every load kind (bar, db, kb, vest,
     single implement, plate, cable, timed, carry) and test one of each.

---
TAG: numbers-for-one-data-shape
IF: computing a summary number (trend, stall, %) from the log, or quoting an app rule in text
WHAT: v49 draft liftTrends compared every session by est. max or reps only. Bands (a harder band
     read as DOWN), bodyweight + one vest day (the lift vanished), a goal change of rep range
     (-15% DOWN), timed holds (Epley on seconds) and a full-weight "cut" day were all wrong. The
     brief quoted COACHING.md's "+5, +10 on barbell lower body" while the app's incFor gives +10
     to barbell rows too. The session export dated every session as the export day (UTC).
WHY: tested only plain loaded lifts; wrote the rule from the doc, not from the code
RESULT: caught by the independent QA before shipping; all fixed with regression tests
FIX: list every way a set is measured (weight, reps, band, seconds, added weight, rep range,
     cut flags) and test one of each. Quote rules by calling the code (nextStepLb -> incFor),
     never by retyping a doc. Same root as two-formulas-diverge.

---
TAG: merge-assumed-small-and-honest
IF: writing ids, limits or merge rules for data that syncs between devices or comes from backups
WHAT: v49 draft note ids were time + 1 of 1,296 random values (two notes in one Apply could
     share an id: removing one removed both); a merge cut the backup's notes to fit 40 without
     saying so; removed-note ids were capped at 200 (old notes came back); future times in a
     backup pinned the block forever.
WHY: assumed one device, a few notes, and correct clocks
RESULT: caught by the independent QA before shipping; all fixed with regression tests
FIX: ids unique by construction (counter + check against ids in use); merges never drop
     silently (tell the user); tombstone lists sized for years; cap incoming times at now.

---
TAG: shipped-before-qa
IF: about to push logic that changes the user's planned weights or writes their data
WHAT: v47 shipped the one-day worn-muscle cut to the live app; the independent QA ran
     after, and found 4 weight bugs already on the phone: restore needed the EXACT cut
     number (lifting 5 lb more made the drop permanent — 135 walked down to 95), cuts to
     dumbbell/kettlebell sizes the user doesn't own, no rescale after a goal change, and a
     card saying "try 140" and "10% lighter" at once. My own test even asserted the wrong
     rule ("a weight you typed yourself is kept" for one between the cut and normal).
WHY: tested only the happy path (log exactly the cut weight); treated the independent-QA
     rule as being for backup tools only
RESULT: fixed in v48, but the user ran v47 in the meantime
FIX: run the independent QA (fresh reviewers given the code) BEFORE pushing anything that
     changes planned weights or writes user data. For any "return to normal" rule, test the
     neighbours of the happy path: a bit more, a bit less, other implements, a goal change.

---
TAG: claimed-missing-feature
IF: about to tell the user the app LACKS a feature, or to queue "add X"
WHAT: 2026-11-14 review said "add a one-tap backup via the Web Share API (share sheet → Save
     to Drive)". It already existed: shareBackup(), the "Send to Drive" button and the
     "Send to Drive" auto-backup option. I had grepped for storage.persist and
     showDirectoryPicker only — never for navigator.share / "Drive". The user approved and
     queued work that was already built.
WHY: searched for the specific API I had in mind, not for the user-facing capability
RESULT: a wrong item in an approved queue; corrected mid-build, told the user
FIX: before saying "missing", grep by the CAPABILITY (share, Drive, backup, export) and read
     the Setup screen text, not just one API name. Same root as partial-grep-full-count.

---
TAG: verified-at-wrong-settings
IF: about to claim a fix holds "every X day" / "always"
WHAT: v44 claimed "every Lower day has 2 quad exercises" — verified only at 60 min. The user
     runs Lower at 45 (_durPicked=true), where 25% still had 1. Every v40-v44 sim also used a
     hand-typed weekly plan (push/pull/lower/core); the user's real planner had pre-merge
     names (legs_quad/legs_post) the app silently ignored, so their actual week had almost no
     leg work. And v43 left close-grip bench out of every job, so incline + push press +
     close-grip + 2 triceps moves passed all checks — the user found it mid-workout.
WHY: tested the settings I assumed, not the ones in the user's backup
RESULT: a claim the user's own sessions contradicted
FIX: verify against the user's real settings (duration, _durPicked, planner, goal) — that is
     what audit.js now does by default — and say which settings a claim was checked at.
     When adding a job/family, sweep the library for near-members (bench variants, presses).

---
TAG: shell-mangled-code
IF: passing code containing backslashes (regex \d \s) through node -e, sed or a heredoc on
     Windows Git Bash
WHAT: twice the regex lost its backslashes in transit (/^(\d+)/ became /^(d+)/), silently
     matching nothing — once in an audit check, once in a shipped-candidate app edit
     (caught only because a test kept failing)
WHY: MSYS/Windows argument handling strips backslashes; the edit "succeeded"
FIX: write code to a file with the Write/Edit tool, never through node -e/sed; then grep the
     result for the exact expected text before running anything.

---
TAG: zero-from-unproven-check
IF: an audit/sim check reports 0% (or a test passes) on something you expected to see
WHAT: v43->v44 coaching audit: the "planned reps outside the scheme" check reported nothing,
     though the sample session plainly had I-Y-T 5x10 vs 15-20. The regex had lost its
     backslashes in a shell-quoted script and could never match. Same pass: per-set counting
     gave ">100%" rates, and a guard (typeof jobOf) made a v42 regression test vacuously pass.
WHY: trusted a clean result without proving the check can fire
RESULT: caught only because a printed sample contradicted the zero
FIX: every new check must be shown to FAIL on the known-bad case (old build, or a printed
     example) before its zero is believed. Count once per session, not per set/group.

---
TAG: removed-option-backfill-unchecked
IF: removing/excluding exercises from a focus, or adding a rule that shrinks the pool
     (rotation, bans, "keep X off Y day")
WHAT: v42 took hinges off Pull days and v41 added same-focus rotation. Checked that muscle
     coverage held — never checked WHAT FILLS THE SLOTS that were freed. The top-up loop
     after the core embed ignored patLimit, so the gap went to more horizontal pulls: 60-min
     Pull days stacking 3+ rear-delt moves rose 15% -> 54%. User found it ("three row
     workouts in a row?").
WHY: audited the thing removed, not the thing that replaced it. Coverage ≠ composition.
RESULT: shipped a regression the same day as the fix that caused it
FIX: after shrinking any pool, run the composition audit (same-job counts, 3-in-a-row,
     per pattern) at EVERY duration the focus can run (30/45/60), not just the user's
     default — before vs after. Caps must hold in every tier incl. top-up and grow (v43
     JOB_GROUPS/jobOK).

---
TAG: fixed-history-sim
IF: measuring a rate with a sim that calls generate() repeatedly without logging sessions
WHAT: reported "3+ rows on Pull: 17% -> 50% -> 46%" from 300 back-to-back generate() calls.
     With rotation, every call excluded the SAME last-logged Pull session, so the numbers
     described one history, not the long run. Sequential sim (log each session, weekly plan,
     3 runs): ~13% across v40-v42 at 45 min. Told the user a wrong regression size.
WHY: the sim didn't advance state that the code under test now depends on
RESULT: overstated my own regression to the user; had to correct it next turn
FIX: once selection depends on history (rotation, recency, readiness), measure with a
     sequential sim that logs each generated session, and average several runs.

---
TAG: partial-grep-full-count
IF: about to state a COUNT of something in the code (how many orphans, dupes, usages)
WHAT: reported "2 orphaned CUE entries" (kb_thruster, frontrack_carry) after grepping
     only for those two names. A full enumeration found 98 orphaned GUIDES entries —
     leftover help-text from the scrubbed library. Also nearly bulk-deleted them before
     checking that openHowto() reads GUIDES[id] for HISTORICAL exercises (farmer/calf_db/
     hlr are orphans that still appear in saved workouts), which would have stripped their
     guides — the bulk-delete-by-tag-collateral trap, one step away.
WHY: grepped to confirm the specific instances I already suspected, not to ENUMERATE the
     whole class. A targeted grep answers "does X exist", not "how many X are there".
RESULT: undercounted by 50×; the real cleanup is a separate, collateral-risky task, not
     the trivial 2-line delete I implied.
FIX: before stating a count, enumerate the full set programmatically (script/regex over
     all entries), not a grep for the names you already have in mind. A count is a
     coverage question — answer it like no-coverage-audit says: measure the whole space.

---
TAG: test-duplicates-source-of-truth
IF: writing a test that checks a rule which already exists as data in the app
WHAT: the "no same-family duplicates" test kept its OWN hardcoded copy of SIM_GROUPS.
     When the library was rebuilt the copy went stale and began asserting against
     exercises that no longer existed — the test failed while the app was correct.
WHY: same rule expressed in two places; the copy could not track the source.
RESULT: a real-looking failure that cost a debugging cycle to prove was the test's
     fault, not the code's
FIX: tests read the app's own constant (SIM_GROUPS, GOALS, FOCI) instead of
     re-declaring it. Duplicating the source of truth into a test is the same
     two-formulas-diverge bug, just wearing a lab coat.

---
TAG: over-merged-family
IF: grouping items into an exclusivity family ("only one of these per session")
WHAT: put all 9 rows in one family and all 5 squats in another. Only one member can
     appear per session, so 6 rows never surfaced in 50 sessions and lm_squat
     appeared 0/60 (it is accessory-role, so the compound anchor always won the slot).
WHY: grouped by CATEGORY ("these are all rows") instead of by REDUNDANCY ("doing two
     of these in one session would be pointless"). A barbell bent row and a one-arm DB
     row are not redundant with each other.
RESULT: 7 exercises unreachable; only caught because a coverage metric was in the sim
FIX: a family means "genuinely interchangeable", not "same movement category". After
     building families, measure appearance rates — anything at zero is over-merged.
     Watch role mismatches inside a family: an accessory grouped with compounds never wins.

---
TAG: variety-cancelled-user-preference
IF: adding a variety/diversity/balancing rule to a selection system
WHAT: added a core-FUNCTION variety down-weight (cfxVariety) one build after adding
     the glute-bridge pullover at an explicit user-requested 2.5x preference. Tagged
     the pullover "antiext" — the LARGEST category (14 members) — so the new variety
     penalty fought the preference and dropped it to 39/60 core days. User generated
     10 core workouts, saw it in none, and said "no glute pullover that I wanted."
WHY: treated variety as a global good and applied it uniformly, without checking
     whether it collided with something the user had explicitly asked to see MORE of.
     Never re-verified the earlier feature after shipping the later one.
RESULT: broke a specifically-requested feature one build after building it; user
     found it, not me
FIX: when adding any balancing/variety rule, list what explicit user preferences
     exist and verify each still holds AFTER the change. An explicit preference
     outranks an automatic variety heuristic — let the preference offset the
     penalty, and keep the hard cap for the actual diversity guarantee.

---
TAG: bulk-delete-by-tag-collateral
IF: deleting/removing a GROUP of items by a shared tag (pattern, category, family)
WHAT: user said "remove lunges"; deleted all 10 exercises tagged pattern="lunge".
     Two of them were NOT knee-stressing lunges — band_walk (banded lateral walk) was
     a lateral shuffle and the app's ONLY hip-abduction/glute-medius exercise. Deleting
     by tag silently wiped an entire muscle function. Went unnoticed for weeks.
WHY: treated the tag as if it perfectly described intent. Did not enumerate what was
     being deleted and ask "does anything here do a job nothing else does?"
RESULT: zero glute-medius coverage; only surfaced when the user asked an unrelated
     question about lower-back exercises and I audited the tags
FIX: before a bulk delete by tag, LIST the members and check each against the stated
     intent. For any that don't match, flag them. Then check whether the removal
     leaves any muscle/function at ZERO coverage — if so, say so before deleting.

---
TAG: no-coverage-audit
IF: asked "what exercises focus on X" or otherwise probing the DB's completeness
WHAT: had never audited the exercise DB for coverage GAPS — only ever added what was
     asked for. A single question ("what hits lower back?") exposed: zero spinal-
     extension isolation, zero hip abduction, zero tibialis, zero real grip work,
     and anti-rotation core down to ONE exercise — in a 180-exercise database.
WHY: measured the DB by size (180 exercises! 43 core!) not by coverage. Big counts
     hid the fact that whole functions had nothing, and that ~11 of the 43 "core"
     exercises were GHR-plank variations of each other.
RESULT: user had to discover the gaps by asking; called it a "massive oversight"
FIX: count coverage per FUNCTION, not per tag. A category with 43 entries can still
     have a sub-function at zero. Periodically audit: for each muscle and each
     movement function, how many exercises actually train it?

---
TAG: assumed-cost-negligible
IF: modeling how long a real-world action takes (setup, transition, changeover)
WHAT: modeled barbell-to-barbell changeover as ~free (only charged a flat 45s when
     the STATION differed) — but on a barbell-preferred garage setup, changing a bar
     between lifts is strip plates / check weight / reposition bar / load / reset
     safety straps: 2-4 min, and it's the DOMINANT time sink, not a rounding error.
     Spent weeks recalibrating rest-time overshoot while this bigger cost sat at zero.
WHY: assumed a cost was negligible from my own mental model instead of asking the
     person who does the physical workflow how long it actually takes
RESULT: session time estimates structurally wrong; user had to explain the actual
     teardown sequence before I saw it
FIX: when costing a real-world action, don't assume it's small — ask the person who
     performs it, or make it a user-set value rather than a baked-in guess. Physical
     workflow time is exactly the thing the person knows and the model doesn't.

---
TAG: claimed-exercises-without-checking
IF: about to describe/list what exercises exist (or their variety) in the app
WHAT: pitched "decline core" as a menu of available movements (decline reverse
     crunch, russian twist, leg raise) as if present; user searched "decline",
     found only 2, and caught that most of what I listed doesn't exist
WHY: generated plausible exercise names from general knowledge instead of grepping
     the actual EXERCISES database first — same root as misdiagnosed-twice /
     built-not-tested-on-real-data: asserting from memory over checking the data
RESULT: user had to correct me using the app's own search; eroded trust in every
     "the app has X" claim I make
FIX: before ANY claim about what exercises exist, how many, or how much variety,
     grep the database and answer from that count — never from what "should"
     be there. If suggesting additions, explicitly label them "not in the app,
     would need building" up front, not after being caught.

---
TAG: checked-queue-ignored-it
IF: starting a build session with items sitting in queue.md
WHAT: ran the pre-build queue check (saw both readiness items), then built an
     unrelated new request (core-in-rotation) and shipped WITHOUT addressing the
     queued items or even mentioning they were still open
WHY: treated the queue check as a box to tick, not as something that should
     actually change what happens — checked it, then ignored what it said
RESULT: user expected a build session to handle queued work, or at least surface
     it; got neither, and had to ask "did you fix the queue" then "why build this"
FIX: when starting a build with a non-empty queue, before building the new thing,
     explicitly say what's queued and ask whether to include it in THIS build.
     Building something unrelated while queued items sit untouched and unmentioned
     is the failure — the queue check only counts if it affects the plan.

---
TAG: not-yet-means-next-build
IF: user says "not yet" / "wait" / defers something instead of declining it outright
WHAT: treated "not yet" (core-day GHR clustering) as an open-ended shelving —
     kept it as passive background context instead of something to proactively
     queue and resurface
WHY: conflated "not right now" with "not until re-raised" — no distinction
     between "deprioritized indefinitely" and "next build, just not this one"
RESULT: user had to explicitly clarify the meaning of their own instruction
FIX: "not yet" / "wait" = queue for the next build/audit opportunity on this
     project, not indefinite purgatory. Surface it proactively then — don't wait
     to be asked again. Distinct from an outright "no" or "not a priority."

---
TAG: scope-move-not-verified
IF: intending to move code from inside a function to module/top-level scope
WHAT: str_replaced SIM_GROUPS/simFamilyOf to remove leading indentation (looked
     top-level) but never actually relocated the lines outside generate()'s
     braces — still nested inside it. swapCandidates() (a separate function)
     called simFamilyOf and crashed: "ReferenceError: simFamilyOf is not defined"
WHY: treated "reformatted to look top-level" as equivalent to "is top-level" —
     didn't verify the enclosing function's closing brace was actually crossed
RESULT: hard crash on every swap call, caught only by running the test suite
FIX: after any scope move, grep for the function's opening AND closing brace
     positions (or count braces) to confirm the moved code is actually outside
     them — indentation/formatting is not proof of scope, brace position is.

---
TAG: dropped-open-item
IF: diagnosed a bug with a ready fix, or asked a question, and the conversation
     moved on to other topics before getting a yes/no
WHAT: fully diagnosed the "ALL DONE" circuit bug with an exact fix proposed early
     on; conversation moved to generator work; never followed up or re-surfaced it.
     Never got an answer on kettlebell exercises either, same pattern.
WHY: treated "I explained it once" as done, didn't track it as a pending item
     needing a resolution
RESULT: user had to catch it themselves and ask "what else haven't you fixed" —
     an issue they'd already reported sat unfixed with no reminder from me
FIX: anything diagnosed-but-not-yet-authorized is a pending item, not a closed
     one. Track it. If a session goes quiet on it, surface it unprompted rather
     than waiting to be asked.

---
TAG: unauthorized-build
IF: about to build/ship anything and the "yes" on record was for a DIFFERENT finding
WHAT: shipped a wording fix after "yes" was given for an earlier, separate bug
WHY: treated one specific authorization as standing blanket permission
RESULT: user corrected directly; said this repeats across sessions, not first time
FIX: authorization = scoped to what it was given for. default to asking. current
     message must itself be the yes.

---
TAG: repeat-wording-error
IF: fixing a labeling/wording bug — check every other spot using similar phrasing
WHAT: fixed "clear" listed as a displayed state; wrote near-identical phrasing again
     in the very next build for a different hint string
WHY: fixed the instance, not the pattern
RESULT: caught before shipping this time, but evidence the first fix didn't stick
FIX: after any wording correction, grep the diff for the same phrasing elsewhere.

---
TAG: var-collision
IF: adding a new reference to a short/common var name (g, e, m, o) inside a large fn
WHAT: added `g.skipCoreEmbed` before generate()'s own later `const g=goalDef()` in
     same scope -> TDZ ReferenceError, crashed every call
WHY: didn't grep enclosing scope for existing use of the name first
RESULT: hard crash, caught only by running the test suite
FIX: grep function body for the var name before introducing a new reference to it.
     run suite immediately after every edit, don't reason about whether it "should" work.

---
TAG: core-day-heuristic
IF: need "is this actually focus X" and the real flag isn't in scope at that point
WHAT: gated a fix on `every exercise role==="core"` to detect core-focus days; real
     core-focus days include non-core-role exercises (secondary-muscle fallback) so
     heuristic was false for real ones -> gutted them to 1 exercise
WHY: took the heuristic shortcut instead of threading the real flag through
RESULT: caught by suite before ship, but same bad instinct as var-collision (avoid
     changing a signature) cost more rework than just changing it would have
FIX: pass the real flag/state through the call chain. don't infer from a proxy
     condition when the real one is one signature-change away.

---
TAG: threshold-drift-after-input-change
IF: changed a shared input/constant that a threshold or ratio was tuned against
WHAT: tying sCount to REST_REALISM shrank base fill size for non-circuit goals ->
     grow had to pad more -> core-scaling threshold (tuned assuming grow rarely
     ran) fired constantly -> general/push averaged 3.3 embedded core exercises
WHY: changed A, didn't re-check whether B (tuned against A's old behavior) still
     made sense
RESULT: real regression in goals not being worked on; found only via full sweep
FIX: after changing any shared input, full sweep across ALL goals/foci, not just
     the one in front of you. a fix to A can silently break B with no shared code
     path in the obvious sense.

---
TAG: two-formulas-diverge
IF: two formulas independently decide the same thing (grouped? cost-per-set?)
WHAT: sCount checked g.circuit (goal default) for "is this grouped"; actual
     assembly used mode param too -> diverged, sCount budgeted wrong model
   + separately: sCount used raw rest values, estimateSessionSec used
     REST_REALISM-adjusted -> two independently-tuned models, drifted apart
     when one got recalibrated
WHY: same decision computed twice, different inputs each time
RESULT: undershoot bugs surfaced only once divergence got large enough to trip
     the tolerance check — was wrong before that too, just not by enough to notice
FIX: compute a shared decision once, reuse it. don't let two formulas each grow
     their own copy of "how expensive is a set."

---
TAG: n1-extrapolation
IF: about to state a derived number from a single data point as solid
WHAT: assumed linear scaling, 9ex/62min -> 6ex/35min, no fixed-overhead term
WHY: no way to separate fixed vs per-exercise cost from N=1, didn't flag that
RESULT: told user a wrong number with confidence; corrected from their direct
     lived experience, not from re-examining my own math
FIX: N=1 extrapolation = state as rough + uncertain, not as a result. weight the
     person's direct experience over a one-sample derivation, every time.

---
TAG: used-approx-not-authoritative-field
IF: a precise logged field exists (actualSec) — don't use an inferred approximation
WHAT: used upload filename timestamps (~62min) instead of the app's own actualSec
     field (54.17min) sitting in the same backup file
WHY: didn't check for a more precise source before using what was in front of me
RESULT: downstream cap (6) was more conservative than the real data supported
FIX: check for a structured/authoritative field before inferring one.

---
TAG: global-const-half-wired
IF: changing a constant used by more than one formula (REST_REALISM etc.)
WHAT: raised REST_REALISM 2.2->3.0 to fix one goal's estimate; sCount didn't use
     it at all -> half the pipeline updated, half didn't -> other goals broke
WHY: didn't confirm every consumer of the constant was actually wired to it
RESULT: cascading regressions across goals not being worked on
FIX: before changing a shared constant, grep every place it's read. a partial
     update is worse than none — the two halves start disagreeing.

---
TAG: built-not-tested-on-real-data
IF: finished a fix that "should" work — before calling it done
WHAT: equipment-changeover logic added +0s on the exact real session that
     motivated it — "bench" required by almost every exercise, masked every
     real transition via false overlap
WHY: tested that the code ran, not that the output changed as expected
RESULT: would have shipped a no-op feature; only caught by re-running against
     the specific real session, not by trusting the implementation
FIX: after any fix, re-run against the real data point that motivated it and
     confirm the output actually moved in the right direction, not just "ran ok."

---
TAG: cap-extrapolated-no-data
IF: a cap/rate derived at one duration/goal/focus, extending to others
WHAT: scaled a 45-min exercise cap to 30/60min via flat rate, no data at those
     durations -> broke 60min (starved), then a fix broke 30min (undershot)
WHY: extrapolated without evidence it holds elsewhere, no per-condition check
     before shipping
RESULT: two rounds of suite regressions before scoping the fix to evidenced-only
FIX: a number from one condition doesn't travel to other conditions without
     either data or an explicit, scoped carve-out.

---
TAG: wrong-role-in-formula
IF: a formula blends multiple roles (compound/accessory/core) - check the 100% case
WHAT: sCount's session-size formula used compound/accessory rest even for
     100%-core sessions -> under-budgeted core-only days badly (3 exercises/30min
     under "strong" goal, which has long compound rest)
WHY: written once for the mixed case, never special-cased for single-role focus
RESULT: found while chasing an unrelated flaky test, not proactively
FIX: when a formula blends role properties, check what happens when one role is
     100% of the input.

---
TAG: silent-reject-no-retry
IF: a "guaranteed X" code path picks a candidate that might get rejected downstream
WHAT: guaranteed-core-exercise line didn't exclude simBlocked candidates; add()
     correctly rejected the blocked pick, silently, no retry -> guarantee
     sometimes guaranteed nothing (~3-5% zero-core sessions)
WHY: candidate filter and the actual add-time rejection used different criteria
RESULT: pre-existing bug hiding in exactly the area being worked on
FIX: candidate filter must use the SAME exclusion criteria as whatever gates the
     actual add — if add() can reject on X, the filter upstream must check X too.

---
TAG: rank-not-guarantee
IF: using relative ranking/ordering as a guarantee against something
WHAT: moved core from rank6(always-last) to rank4(before cable) to stop it being
     cut on time overrun — only helps if a session HAS cable exercises; without
     any, core still lands last by default (nothing to outrank). still last in
     63-95% of affected sessions
WHY: relative rank only protects if something else exists to rank below it
RESULT: stated fix didn't fix the actual reported problem for most cases;
     caught by a full sweep, not by reasoning about the numbers
FIX: relative-ordering fixes need an explicit fallback for "nothing to compare
     against" — verify empirically.

---
TAG: guarantee-undone-downstream
IF: an ordering/content guarantee established early in a pipeline with more
     mutation steps after it
WHAT: core-last-avoidance swap worked on pre-trim assembly; fitToDuration's trim
     only filters afterward (doesn't re-sort) — if trim removed what core got
     swapped ahead of, core drifted back to last by attrition
WHY: guarantee applied once, early, without checking later steps could undo it
RESULT: still failed in 65-95% of affected sessions despite the "fix"; caught
     only by full sweep, not the smaller spot-check right after
FIX: check every later pipeline step that mutates the same data for whether it
     can undo an earlier guarantee — reapply after the LAST mutation, not the first.
RECURRED (v45, v46): the core-last swap undid the no-3-presses order fix; fitToDuration's
     "drop the last isolation" removed the curl / lateral raise the v46 must-haves had just
     added (1-2% of Pull/Push), and the core-last swap moved a deadlift behind GHR work.
     Each caught by audit.js. Any new guarantee: add an audit RULE for it in the same build.

---
TAG: soft-weight-not-a-ceiling
IF: tempted to use down-weighting instead of a hard cap for a "never more than N"
WHAT: replaced a broken hard cap with pure soft weighting — failed WORSE, since a
     low-weight candidate still gets picked when it's the only one left (common
     with a large blocked list). one muscle hit 6x in a session
WHY: weighting reduces probability, never reaches zero, no help when there's no
     alternative to weight against
RESULT: worse than the thing it replaced
FIX: soft weighting = choosing among acceptable options. hard constraint = a real
     ceiling. don't substitute one for the other.

---
TAG: hard-cap-fallback-fires-always
IF: adding a relax-fallback to a hard constraint so the session doesn't fail to fill
WHAT: cap=3 per muscle with fallback-when-empty; for a 2-3-muscle focus the cap
     exhausted so early the fallback fired on nearly every remaining pick —
     cap was never actually enforced in practice. muscle hit 5x anyway
WHY: didn't check how OFTEN the fallback fires, only that it prevents failure
RESULT: looked fixed in casual spot-check, failed the real distribution check
FIX: when adding a relax-fallback, measure firing frequency, not just "doesn't
     fail." a fallback firing on most attempts isn't a backstop, it's the real
     behavior.

---
TAG: misdiagnosed-twice
IF: diagnosing a repetition/clustering complaint (same-type exercises back to back)
WHAT: blamed same-pattern repetition (horiz_push) first, corrected ("not the
     reps"), blamed pattern again, corrected again ("dumbbells too") — real cause
     was muscle-group overrepresentation, found on 3rd pass
WHY: stopped at the first plausible-looking correlation instead of checking
     every relevant exposure level (muscle, equipment, pattern)
RESULT: two wrong diagnoses stated with confidence before the real one
FIX: check muscle + equipment + pattern exposure together before naming a cause,
     don't stop at the first one that correlates.

---
META: consolidated lesson across soft-weight-not-a-ceiling,
hard-cap-fallback-fires-always, rank-not-guarantee, guarantee-undone-downstream:
A CONSTRAINT IS ONLY WHAT SURVIVES THE FULL PIPELINE. Weighting isn't a ceiling,
a fallback that fires often isn't a backstop, a rank isn't a guarantee, and an
early guarantee isn't one if later steps can undo it. In all four: verify the
constraint holds on FINAL OUTPUT, empirically, across the full sweep — never
just at the point where the constraint is written.
