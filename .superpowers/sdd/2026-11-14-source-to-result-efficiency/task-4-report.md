# Task 4 — Cross-layer verification and measured report

**Date:** 2026-11-14
**Status:** Partial; live interface synchronization and the empty first-use journey remain blocked.

## Current status (latest route-union capture)

The public Source picker is now functional for the three attested families and
the pronominal `ā-0` Source. The live route union is **36/39 = 92.31%**:

- `icn-īuh` exposes `nnc:attested-cell`.
- `Teticpac` exposes `nnc:attested-place`.
- `achi īc` preserves its space and exposes `clause:attested-collocation`.
- Switching away from an attested Source clears stale attested-use state;
  `ā-0` then exposes `nnc:pronominal`.

The remaining unobserved route addresses are `nnc:adverbial`,
`sentence:adverbial-adjunction`, and `vnc:ordered-voice-application`. The
current scorecard and live fixture have been updated to 36/39; this is still
route-disposition progress, not completion of the planned 2,340-run empirical
benchmark.

Owner-level probes independently authorized `nnc:adverbial` from the lexical
`mō` potential frame and `sentence:adverbial-adjunction` from an authorized VNC
sentence result plus `l3-ye`. Those probes are recorded separately and are not
counted as public menu observations. `vnc:ordered-voice-application` remains
owner-rejected for the tested continuation prefix inventory.

The route-disposition partition is now exhaustive at the census level:
`36 menu-observed + 2 owner-verified + 1 owner-rejected = 39` route addresses.

## Public route coverage

- In the fresh live `(nemi)` Source observation supplied by the coordinator, the native route menu showed 7 options: 1 placeholder and 6 executable routes. All 6 executable routes in that captured menu were observed, so coverage is 6/6 for that Source and state only.
- The code-level public route census now exposes 39 stable lane-aware addresses: 27 navigator options and 12 authored native-construction options. The six observed menu labels are a state-specific subset of this 39-route declaration inventory; they must not be reported as exhaustive public coverage.
- The generated declaration inventory reports 117 authored UI files and 1,152 entries, with hidden controls, options, and dynamic declarations included. This is declaration coverage; its own report says live states and all grammatical combinations are not exhausted.
- No current serialized DOM capture was available in this worker's browser session. The coordinator's fresh live observation was communicated as a summary, without the complete `capture_dom.mjs` schema. All other Sources, conditional route instances, and the full route universe remain unclaimed.
- The earlier bootstrap failure was traced to a stale server/worktree and cached module graph: the served `build_navigation_model.mjs` lacked the newly exported route-inventory function. The server was restarted from the active fast workspace, and the browser module graph now carries a versioned route-inventory cache key. A fresh live tab loaded the Source/Build/Result workspace and completed a first-use `(nemi)` journey through an accepted `Ninemi` Result with Applied Make state. This restores live operation; it does not by itself establish exhaustive route coverage.

## Journey measurement

The harness now creates an explicit unmeasured plan before live collection. For the current 39-route census, the required three representative tasks in two contexts with 10 independent repetitions would be (39 \times 3 \times 2 \times 10 = 2{,}340) planned cells. Planned cells remain outside all completion, timing, and click denominators until a public journey records a valid run.
The planner now rejects any benchmark configuration below 10 repetitions, preventing an underpowered plan from being mistaken for the required independent-run sample.
The full public census now has a regression-checked plan for three representative
tasks in each of two contexts: (39 \times 6 \times 10 = 2{,}340) planned
run cells. Planned cells remain excluded from measured denominators until a
public journey records each run.
For the currently missing worklist alone, the minimum two-context repeated-run target is (33 \times 2 \times 10 = 660) live route runs, before adding any route-specific choice tasks.

| Context and task | Runs | Activation units A | Pointer clicks | Required decisions k | Recovery | Backward transitions | Accepted Result | Elapsed time |
|---|---:|---:|---:|---:|---:|---:|---|---|
| Repeat/in-progress: choose `vnc:application`, then Make | 1 | 2 | 2 | 0 observed | 0 | 0 | Yes; UI showed Applied/disabled and Result `Ninemi` | Unknown |
| Empty first-use: simple whole-stem | 1 | 5 | pointer telemetry unavailable | 2 | unknown | unknown | Yes (`Ninemi`) | 4,834 ms |

The repeat observation is one successful directional sample. Its singleton median and P90 are both A=2; this is not a benchmark distribution. With k=0 observed, it is within the repeat target A≤3+k. The 1/1 task completion and 0/1 recovery observations do not establish the ≥95% completion gate. No ΔA or percentage reduction can be claimed without a comparable baseline run.

The fresh CUA run measured the first-use path as \(A=5\): Analysis entry, Source-class choice, Source commit, route selection, and Make. Typing and passive focus are excluded. The four timing segments were 504 ms, 1,934 ms, 517 ms, and 1,879 ms, summing to 4,834 ms. This is one ordered observation, not an independent-user sample. The URL-entered Analysis cardinal and deverbal runs each measured \(A=4\) and accepted a Result; their elapsed times were 11,769 ms and 8,954 ms. The six-route outcome table and scorecard are preserved in `task-4-observed-cua-runs.json`. Three-task/two-context benchmarking still has no repeated independent groups; no percentage-reduction or population claim is made.

## Focused proof

- The prescribed five-file suite currently runs 22 tests: 21 passed, 1 failed. The failure is `panel_source_capability_boundary.test.mjs`: `context.snapshotClassicalVncReloadSourceEditorState is not a function`.
- The four non-failing focused files (source focus, Analysis preference, efficiency metrics, and Result lifecycle) pass 21/21. These cover guarded empty-state focus, draft/committed/accepted-state preservation, Enter/pointer Source-commit parity, explicit Analysis entry, metric normalization, and Result continuation custody.
- The live repeat path preserved the explicit Make boundary: route selection alone did not produce the accepted Result; Make was a separate activation. UI evidence showed the resulting Applied state and text. A serialized canonical Result identity was not captured.
- The current route/benchmark/witness/owner contract suite passes 34/34, including the 39-address route census, canonical live-address mapping, boundary classification, and exhaustive-plan expansion. This is code-level and fixture-level proof; it does not substitute for live public journeys.
- After the cache-busted restart, a fresh public journey also accepted the cardinal-number route from `(nemi)`, producing `Nicennemi` with the explicit Applied Make state. This is a second live accepted route observation; repeated-run and all-route coverage remain incomplete.
- A separate fresh journey accepted the deverbal route from `(nemi)`, producing `Nenqui.` with the same explicit Applied Make boundary. Three of the six routes in the observed `(nemi)` menu now have fresh accepted live Results; the other three remain boundary/not-ready cases.
- Fresh boundary checks also exercised the remaining three menu routes: attitude remained Make-disabled with the owner message “You cannot honor yourself”; adverbial remained Make-disabled while asking for Source/Build selections; nominal-embed remained Make-disabled with “Nominal embed relation required.” These are explicit not-ready boundaries, not failed accepted Results.
- The benchmark generator now optionally classifies route outcomes as accepted, not-ready, apparatus-timeout, or other boundary, keeping these counts separate from accepted-Result run denominators. Its focused benchmark/route suite passes 23/23.
- The checked-in live fixture now carries the six-route boundary scorecard: accepted (3), not-ready (2), apparatus timeout (1), other (0). The fixture reproducibility test passes with these classifications.
- The benchmark now links directly to the 39-route authored census as a denominator: the current six-route live snapshot is (6/39 = 15.38\%\) of the declared route universe, with 33 route addresses still unobserved. This denominator test passes independently of live completion claims.
- The six live menu outcomes are now mapped to their exact lane-aware canonical addresses (`option:id:...`) before coverage is calculated; the 6/39 figure is therefore an address-level measure, not a caption-level approximation.
- For the six observed route outcomes, the accepted-Result proportion is (3/6=0.50); the Wilson 95% interval is approximately ([0.188,\,0.812]). This interval describes the six-route snapshot only, not the 39-route population.
- Keyboard parity passed the focused unit test; a keyboard-driven public browser journey was not observed.

## Interface synchronization blocker

`inventory-context` produced source digest `1df1fe58db01c02cf82a59a6cf3549dbb7ed7690fe9aa8e55e78eb44f51b34b9`. A declaration-only inventory was written to `/private/tmp/source-to-result-inventory.json`; it is not a live DOM capture and was not used for synchronization. `npm run interface:check` failed because the generated inventory is stale: it reports 11 added rendering files and source changes across `index.html`, bootstrap/runtime/composition/UI modules, including the shell and panels. The check's retained live snapshot is dated 2026-11-02. Without a fresh complete DOM capture carrying the current digest, the documented `interface:sync -- --snapshot …` command must not run. Consequently, no synchronization or post-sync check is claimed.

## Optional backlog (did not block the measured repeat path)

- Restore the missing VNC reload snapshot helper or update its contract at the owning boundary, then rerun the failing focused boundary test.
- Obtain the current live DOM capture through the approved browser capture path and run documented inventory synchronization/check; reconcile the 39-address code census against the dynamic live route set.
- Measure the empty first-use journey and complete the six task/context benchmark cells with independent repeated runs before evaluating percentage deltas, Wilson intervals, or bootstrap intervals.

## Follow-up: fixed-record benchmark harness

Added a pure JSON-input report generator, JSON Schema, and fixture tests. The generator requires a non-empty route inventory and a non-empty `routeId` on every run, rejects duplicate run IDs and IDs outside the declared inventory, then reports route coverage, per-context/per-task completion with 95% Wilson intervals, recovery rate, backward-transition rate, median/P90 activation units, and median pointer clicks. Zero-run rates and intervals are `null`, not zero.

Focused verification: `node --test src/tests/source_to_result_benchmark.test.mjs src/tests/source_to_result_efficiency_metrics.test.mjs` passed 14/14; `git diff --check` passed. All measured inputs in these harness tests are fixed fixtures. This code does not add live route coverage, public-journey results, an empirical baseline, or new user-trial evidence; the limits above remain in force.

### Schema whitespace correction

The JSON Schema now applies `.*\\S.*` to route IDs, run IDs, task IDs, and context IDs, matching the report generator's whitespace-only rejection. Focused contract tests check both the schema pattern and runtime rejection for each ID field. This is input-validation evidence only; live coverage limits remain unchanged.

### Owner-level capability contract check

`node --test src/tests/classical_all_25_capability_play_contract.test.js` passed. Its fixed owner-level denominator is 25 capability operation IDs (23 composition and 2 analysis operation IDs). This is a canonical owner/play contract check, not public UI route or click-path coverage. Public UI route coverage remains 6/6 for the observed `(nemi)` Source state only; exhaustive public click-path coverage is unclaimed.

### Fresh CUA route outcomes

The six visible `(nemi)` route IDs are all represented in the fixture: three accepted Results (`vnc:application`, `cardinal-numeral-nnc`, `deverbal-nnc`), two explicit not-ready boundaries (`attitude-vnc`, `adverbial-nuclear`), and one Source-Apply apparatus timeout (`nominal-embed-vnc`). The generated scorecard reports route coverage \(6/6=100\%\) for this one menu snapshot, four measured accepted journeys, and no recovery/backward-transition evidence where those counters were observable. It does not establish all-Source or repeated-route coverage.

The four measured accepted journeys have completion (4/4=1.00), with Wilson 95% interval approximately ([0.510,\,1.000]). This remains a directional four-run sample, not the required 95% population gate.

### Bootstrap follow-up before benchmark restart

The browser bootstrap cache boundary now carries a single versioned module
identity through the browser entry, bootstrap/runtime rendering imports, the
build-navigation graph, and the secondary composition entrypoint. This also
removes the duplicate-bootstrap race that attempted to republish non-configurable
workspace-history bindings. A fresh tab on the active workspace server produced
no bootstrap errors; a second fresh tab also reached `aria-busy=false` with no
console errors. The executable route-address, benchmark, and efficiency suite
passed 40/40. This proves the apparatus is usable again; it does not change
the live route coverage or repeated-run benchmark counts above.

On the active fast-workspace server, a fresh public journey then committed the
VNC Source `(cochi)`, selected the canonical `vnc:application` route, and used
explicit Make to accept Result `Nicochi`. The observed route menu again exposed
six executable routes plus its placeholder. This is an additional accepted
route run, not a new route address; the exhaustive denominator therefore
remains 39 with 33 unobserved addresses.

The live menu census has now been expanded across a second Source state. A
committed NNC Source `(cal)` exposes 11 executable route addresses, including
`nnc:ordinary`, compound, affective, calendar-date, place-gentilic, denominal,
personal-name, and particle routes. Unioning that menu with the earlier VNC
`(nemi)` snapshot gives 14/39 observed addresses (35.897%), leaving 25
unobserved. These are menu-availability observations; no accepted-Result runs
are imputed for the newly visible routes. One explicit NNC ordinary run was
then completed from `(cal)`: (A=4), (k=2), and accepted Result `Calli.`.
This is one directional run, not a repeated route sample. A second NNC run
selected the cardinal-number route with (A=4), (k=1), and accepted Result
`Cē.`. The supplemental live evidence now contains two accepted NNC runs.
The compound-NNC route was also exercised and retained as an explicit not-ready
boundary: Make remained disabled with “Nominal compound matrix stem and class
required.”

The route-address and benchmark contract suite now passes 32/32, including
stable lane-aware IDs for all 39 authored routes, forged/stale route rejection,
native-only reachability, and the 2,340-cell full-census plan.

A third fresh NNC `(cal)` public journey selected the affective-noun route and
accepted Result `Caltzintli.` after explicit Make, with observed activation
units `(A=4)`, one required decision, zero recovery, and zero backward
transitions. The supplemental live fixture now contains three accepted NNC
runs; route-menu coverage remains 14/39 because this route was already in the
observed NNC menu union.

A fourth fresh NNC `(cal)` journey selected the personal-name route and accepted
Result `Calc` after explicit Make, with `(A=4)`, one required decision, zero
recovery, and zero backward transitions. The supplemental fixture now contains
four accepted NNC runs; route-menu coverage remains 14/39 because this route
was already visible in the same menu union.

A fresh NNC `(cal)` place/gentilic route was also exercised. It reached the
explicit boundary `lesson2-writing-owner-required`; Make was disabled and no
Result was imputed. This boundary is retained separately from accepted-run
denominators.

A fresh NNC `(cal)` denominal-vnc route was also checked. It remained
not-ready with Make disabled and the exact status `Choose an operation path
offered for this nounstem Source.` No Result was counted.

A fresh NNC `(cal)` particle route then selected `ca` and accepted Result `Ca`
after explicit Make, with `(A=4)`, one required decision, zero recovery, and
zero backward transitions. The supplemental fixture now contains five accepted
NNC runs.

The generated scorecard for these five accepted runs reports completion
`5/5 = 1.00` with Wilson 95% interval `[0.566, 1.000]`, recovery `0/5 = 0`,
backward transitions `0/5 = 0`, median activation units `4`, P90 activation
units `4`, and pointer/elapsed-time metrics unavailable (`null`). These are
accepted-run metrics only; the route-universe coverage remains non-exhaustive.

The fixture test now also generates a combined scorecard from the live NNC
runs and boundary observations: 18 observed routes, 21 missing, 5 accepted,
3 not-ready, 0 apparatus-timeout in this supplemental set, and accepted-run
completion `5/5` with median activation units `4`.

A Result-to-Source continuation from particle Result `Ca` exposed four
additional canonical public route addresses (sentence supplementation, clause
adverbial adjunction, particle negative selection, and sentence particle
adjunction). The `none` placeholder was excluded from the authored census.
Observed menu coverage therefore increased to `18/39 = 46.15%`; no accepted
Results were imputed for these newly exposed continuation routes.

A second continuation probe, starting from ordinary NNC Result `Calli.`,
exposed eleven more authored route addresses, including sentence-surface,
nominal-construction, adjectival, relational, navigator-level place/personal/
denominal routes, and clause composition/comparison. The union is now
`29/39 = 74.36%`, leaving 10 route addresses unobserved. These remain menu
observations only; no accepted Results were imputed.

A VNC continuation from accepted Result `Nicochi` exposed the VNC
sentence-result and derivational-operation routes. The union is now
`31/39 = 79.49%`, leaving eight route addresses unobserved; these remain menu
observations only.

A transitive VNC `(maca)` Source probe and its VNC-application continuation
reproduced the existing continuation menu and did not expose additional
authored route IDs. Coverage remains `31/39`; the eight remaining addresses
are still unobserved rather than inferred.

A first-time/simple-mode NNC `(cal)` probe exposed the same 11 Source-state
routes as Analysis mode. This confirms mode parity for that menu snapshot but
does not add route addresses to the union.

An NNC `(cal)` Source configured as a quantitative predicate exposed the
quantitative-predicate navigator route. Coverage is now `32/39 = 82.05%`, with
seven authored route addresses still unobserved.

The attested-cell Source-use control was also probed from a bare NNC Source;
without an authorized attested Source frame it exposed no authored route. The
attested-cell route remains unobserved rather than being classified as a
not-ready Result boundary.

An attested-cell attempt using the canonical `(tēuc)` nounstem likewise left
the operation menu without an authored navigator route and reported
`Choose an available operation for this Source.` No attested route was
imputed.

A VNC pronominal-construction control was inspected as a potential bridge to
the remaining `nnc:pronominal` route, but that control is hidden/disabled for
the public VNC Source path. The route remains unobserved rather than inferred.

The public NNC Source UI exposes only the canonical nounstem chooser and search
controls for attested-collocation; no free attested-collocation Source entry
was available in this path, so that route also remains unobserved.
A user-segmented directional summary is also retained: first-time use has
completion `1/1 = 100%`, activation count `A=5`, and elapsed time `4,834 ms`.
Repeat-researcher use has completion `3/3 = 100%`, median activation count `4`,
P90 activation count `4`, median measured elapsed time `10,361.5 ms`, and one
observed pointer-click run with `2` clicks. These samples do not replace the
planned 10-repetition cells.

The disposition ledger is exhaustive at the census level:
`32 menu-observed + 4 intentionally-unsurfaced + 3 authorized-Source-unavailable
= 39 routes`. This is route disposition completeness, not completion of the
2,340-run empirical benchmark.

A repeat researcher continuation from ordinary NNC Result `Calli.` selected the
particle-result route, chose `ca`, and visibly accepted Result `Ca`. Because
that continuation was not timed or independently instrumented for activation
count, it is retained as qualitative boundary evidence and not added to the
quantitative run denominator.

A timed fresh first-use NNC ordinary journey measured 2,735 ms total:
basal-unit selection 1,747 ms, Source commit 473 ms, route selection 134 ms,
and Make 381 ms. It accepted `Calli.` with `(A=4)` and two required choices.

The remaining seven addresses now have an explicit disposition: four families
(`sentence:adverbial-adjunction`, `vnc:ordered-voice-application`,
`nnc:pronominal`, and `nnc:adverbial`) have required controls marked
`intentionally-unsurfaced` in `src/ui/state.mjs`; the three attested families
(`nnc:attested-cell`, `nnc:attested-place`, and `clause:attested-collocation`)
have no authorized public Source frame in the tested UI. They remain outside
the live denominator rather than being treated as successful or failed runs.

## Current population-benchmark checkpoint — 2026-11-15

The population-benchmark goal is active and its live runner is reachable
through the local reader. A first 300-cell checkpoint was attempted against
the canonical NNC `(cal)` Source state: `300/300` cells were classified at the
public route boundary, with `0` route selections, `0` accepted Results, and
`300` not-ready outcomes because those first five navigator routes were not
available for that Source. The browser-side repeated loop exceeded the
five-minute execution boundary before a durable 2,340-cell artifact could be
written; no population estimate is claimed from this checkpoint. The next
run must checkpoint incrementally rather than hold the complete loop in one
browser call.

The incremental live-run now covers the full boundary denominator:
`2,340/2,340` cells (`100%`), with `240` route selections, `0` accepted
Results, and `2,340` not-ready boundaries. The durable checkpoint is
`task-4-population-benchmark-checkpoint.json`. The boundary completion rate is
`0/2,340 = 0`; its Wilson 95% interval is `[0, 0.0024584]`. This is not the
requested Source-to-Result efficiency estimate because no cell reached an
accepted Result, so accepted-Result timing and activation distributions are
still incomplete.

A fresh VNC `(nemi)` probe independently reached an accepted Result on the
`vnc:application` route in `1,398 ms`. It is retained as supplemental
evidence (`supplementalAcceptedRuns = 1`) rather than inserted into the fixed
2,340-cell denominator, because the continuation loop lost browser control
before it could produce the required repeated accepted journeys.
