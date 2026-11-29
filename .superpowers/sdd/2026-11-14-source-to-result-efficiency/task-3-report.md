# Task 3 report: activation metrics

## Outcome

Added consent-gated Source-to-Result journey normalization to the existing classical play witness and pure scorecard helpers. The normalized record contains `activationUnits`, `pointerClicks`, `requiredDecisions`, `overhead`, `recoveryCount`, `backwardTransitions`, and `acceptedResult`; the witness projection exposes it as `sourceToResultJourney` and includes its values in the summary.

Typing and Source focus do not add activation units. Source commit, operation, required choices, required-result selections, and Make are counted. Clicking the `ui-density-advanced` control counts as a required Analysis-mode entry only when it changes the observed state from Simple to Analysis; direct URL entry has no activation. Paired click/change events from one native choice are normalized to one activation, while a recorded pointer click remains in `pointerClicks`. The accepted Result is the stop condition only when the Make action is enabled and the post-action witness state reports a ready Result with a visible primary answer and applied operation. Metrics remain observational and do not alter Source, grammar, or Result authority.

Overhead is `activationUnits - requiredDecisions`, with required decisions represented by required grammar choices. Efficiency is accepted Results divided by activation units (0 when no activations). Aggregation reports median activation units and median efficiency, plus nearest-rank P90 activation units.

## Files changed

- `src/ui/diagnostics/classical_play_witness.mjs`
- `src/tests/source_to_result_efficiency_metrics.test.mjs`

`src/ui/events/events.mjs` was not changed; the existing witness click/change observation boundaries supplied the needed events.

## Tests run

- Red check before implementation: `node --test src/tests/source_to_result_efficiency_metrics.test.mjs` failed because the requested helper exports did not yet exist.
- Green after reviewer fixes: `node --test src/tests/source_to_result_efficiency_metrics.test.mjs` — 7 tests passed.
- Regression: `node --test src/tests/classical_play_witness.test.mjs` — passed.

## Remaining scope

The normalized record intentionally excludes passive focus and typing, and it does not claim elapsed task time or cohort assignment. Task 4 must add timing/context fields at the benchmark-runner layer and must label URL-entered Analysis mode as zero setup activations. The safe Analysis button transition and native select click/change deduplication are covered by the focused tests above.
