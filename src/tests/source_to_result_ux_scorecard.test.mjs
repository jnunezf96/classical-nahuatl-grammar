import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyRunOutcome,
  summarizeAudienceRuns,
  buildEvolvingUxBaseline,
  summarizeRouteWitnessCoverage,
  projectUxBenefits,
  buildCanonicalDenominatorProposal,
  validateRepeatParentBatch,
  UX_TARGETS,
  evaluateUxTargetStatus,
  buildRepeatReplicationPlan,
  buildRepeatBatchFixtures,
  evaluateRepeatBatchReadiness,
} from '../../scripts/lib/source_to_result_ux_scorecard.mjs';

function run({context = 'empty-first-use', acceptedResult = false, boundary, activationUnits = 4, pointerClicks = 3, elapsedMs = 5000, recoveryCount = 0} = {}) {
  return {runId: `${context}-${Math.random()}`, taskId: 'simple-whole-stem', context, routeId: 'route-a', acceptedResult, boundary, activationUnits, pointerClicks, elapsedMs, recoveryCount};
}

test('classifies accepted, apparatus, setup, and not-ready outcomes separately', () => {
  assert.equal(classifyRunOutcome(run({acceptedResult: true})), 'accepted');
  assert.equal(classifyRunOutcome(run({boundary: 'apparatus-error'})), 'apparatus-error');
  assert.equal(classifyRunOutcome(run({boundary: 'fixture-setup'})), 'fixture-setup');
  assert.equal(classifyRunOutcome(run({boundary: 'not-ready'})), 'not-ready');
});

test('summarizes audience denominators, outcomes, and click savings', () => {
  const runs = [
    ...Array.from({length: 34}, () => run({context: 'empty-first-use', acceptedResult: true})),
    ...Array.from({length: 1136}, () => run({context: 'empty-first-use', boundary: 'apparatus-error'})),
    ...Array.from({length: 31}, () => run({context: 'repeat-in-progress', acceptedResult: true})),
    ...Array.from({length: 1139}, () => run({context: 'repeat-in-progress', boundary: 'fixture-setup'})),
  ];
  const summary = summarizeAudienceRuns(runs, {plannedRunCount: 2340});
  assert.equal(summary.overall.outcomes.accepted, 65);
  assert.equal(summary.overall.outcomes['apparatus-error'], 1136);
  assert.equal(summary.audiences['empty-first-use'].trials, 1170);
  assert.equal(summary.audiences['repeat-in-progress'].trials, 1170);
  assert.equal(summary.clickSavings(1), 2340);
});

test('elapsed-time distributions exclude recovered transport intervals', () => {
  const summary = summarizeAudienceRuns([
    run({acceptedResult: true, elapsedMs: 5000, recoveryCount: 0}),
    run({acceptedResult: true, elapsedMs: 9000, recoveryCount: 1}),
  ]);
  assert.deepEqual(summary.overall.elapsedMs, {median: 5000, p90: 5000, count: 1});
});

test('repeat batch readiness requires accepted, timed, and click-complete trials', () => {
  const runs = [
    {acceptedResult: true, elapsedMs: 5000, recoveryCount: 0, pointerClicks: 2},
    {acceptedResult: true, elapsedMs: null, recoveryCount: 1, pointerClicks: 2},
  ];
  assert.deepEqual(evaluateRepeatBatchReadiness(runs, {trials: 2}), {
    observedTrials: 2,
    targetTrials: 2,
    accepted: 2,
    acceptanceRate: 1,
    acceptanceMinimum: 0.95,
    timingComplete: false,
    clickComplete: true,
    readyForCredit: false,
  });
});

test('evolving baseline requires provenance and records target deltas', () => {
  const baseline = {baselineId: 'baseline-20261115', overall: {completionRate: 0.0278, apparatusErrorRate: 0.8662}};
  const current = {baselineId: 'cycle-01', overall: {completionRate: 0.1, apparatusErrorRate: 0.04}};
  const result = buildEvolvingUxBaseline(baseline, current, {intervention: 'stabilize-public-navigation', decision: 'keep'});
  assert.equal(result.previousBaselineId, 'baseline-20261115');
  assert.equal(result.intervention, 'stabilize-public-navigation');
  assert.equal(result.decision, 'keep');
  assert.ok(Math.abs(result.deltas.completionRate - 0.0722) < 1e-12);
  assert.throws(() => buildEvolvingUxBaseline(baseline, current, {decision: 'keep'}), /intervention/i);
});

test('route witness coverage quantifies the next measurable denominator', () => {
  const summary = summarizeRouteWitnessCoverage(['a', 'b', 'c'], ['a', 'b']);
  assert.equal(summary.coverageRate, 2 / 3);
  assert.equal(summary.witnessedCells, 120);
  assert.equal(summary.unclaimedCells, 60);
  assert.deepEqual(summary.unclaimedRoutes, ['c']);
});

test('UX benefit projection converts per-journey savings into program totals', () => {
  const benefits = projectUxBenefits({plannedJourneys: 2340, clicksBefore: 4, clicksAfter: 3, medianMsBefore: 5000, medianMsAfter: 4200, acceptanceLowerBound: 0.8});
  assert.equal(benefits.totalClickDelta, -2340);
  assert.equal(benefits.clickReductionRate, 0.25);
  assert.equal(benefits.totalElapsedDeltaMs, -1872000);
  assert.equal(benefits.conservativeTotalClickDelta, -1872);
});

test('canonical denominator proposal quantifies an explicit retired route without mutating the authored denominator', () => {
  const proposal = buildCanonicalDenominatorProposal({
    authoredRoutes: ['a', 'b', 'c'],
    witnessedRoutes: ['a', 'b'],
    retireRoutes: ['c'],
  });
  assert.equal(proposal.authoredDenominator, 180);
  assert.equal(proposal.proposedDenominator, 120);
  assert.equal(proposal.omittedCells, 60);
  assert.equal(proposal.omittedShare, 1 / 3);
  assert.deepEqual(proposal.retiredRouteIds, ['c']);
  assert.deepEqual(proposal.clickSavings, {one: 120, two: 240, three: 360});
});

test('repeat batch validation rejects chained-parent contamination', () => {
  const fixtures = [
    {context: 'repeat-in-progress', parentResultId: 'result:huel'},
    {context: 'repeat-in-progress', parentResultId: 'result:huel'},
  ];
  assert.deepEqual(validateRepeatParentBatch(fixtures, {parentResultId: 'result:huel'}), {
    parentResultId: 'result:huel',
    trials: 2,
    valid: true,
  });
  assert.throws(
    () => validateRepeatParentBatch([...fixtures, {context: 'repeat-in-progress', parentResultId: 'result:mec-huel'}], {parentResultId: 'result:huel'}),
    /parent mismatch/,
  );
});

test('UX target constants encode the audience and measurement gates', () => {
  assert.deepEqual(UX_TARGETS, {
    firstUseMaxPointerClicks: 4,
    repeatMinClicksSaved: 2,
    repeatMinP90Reduction: 0.25,
    apparatusErrorRateMax: 0.05,
    setupBoundaryRateMax: 0.03,
  });
});

test('target status reports pass/fail without collapsing audience metrics', () => {
  const status = evaluateUxTargetStatus({
    firstUsePointerClicks: 4,
    repeatClicksSaved: 2,
    repeatP90Reduction: 0.84365,
    apparatusErrorRate: 0.8662,
    setupBoundaryRate: 0.1026,
    witnessedRoutes: 38,
    authoredRoutes: 39,
  });
  assert.equal(status.firstUseClicks.pass, true);
  assert.equal(status.repeatClicks.pass, true);
  assert.equal(status.repeatP90.pass, true);
  assert.equal(status.apparatus.pass, false);
  assert.equal(status.setup.pass, false);
  assert.equal(status.routeCoverage.pass, false);
});

test('repeat replication plan excludes measured routes and reconciles remaining count', () => {
  const plan = buildRepeatReplicationPlan({
    canonicalRouteIds: ['a', 'b', 'c', 'd'],
    measuredRouteIds: ['a', 'a', 'x'],
    candidateRouteIds: ['a', 'c', 'c', 'd'],
  });
  assert.equal(plan.canonicalRouteCount, 4);
  assert.equal(plan.witnessedRouteCount, 4);
  assert.equal(plan.measuredRouteCount, 1);
  assert.equal(plan.remainingRouteCount, 3);
  assert.deepEqual(plan.nextTargets, ['c', 'd']);
});

test('repeat replication targets are deterministic regardless of candidate order', () => {
  const plan = buildRepeatReplicationPlan({
    canonicalRouteIds: ['a', 'b', 'c'],
    measuredRouteIds: ['a'],
    candidateRouteIds: ['c', 'b'],
  });
  assert.deepEqual(plan.nextTargets, ['b', 'c']);
});

test('repeat replication plan excludes unwitnessed candidate routes', () => {
  const plan = buildRepeatReplicationPlan({
    canonicalRouteIds: ['a', 'b', 'c'],
    witnessedRouteIds: ['a', 'b'],
    measuredRouteIds: ['a'],
    candidateRouteIds: ['b', 'c'],
  });
  assert.deepEqual(plan.nextTargets, ['b']);
});

test('repeat batch fixtures carry one fixed parent across repetitions', () => {
  const fixtures = buildRepeatBatchFixtures({routeFamily: 'sentence:adverbial-adjunction', parentResultId: 'result:huel', trials: 3});
  assert.equal(fixtures.length, 3);
  assert.deepEqual(fixtures.map(fixture => fixture.routeId), ['sentence:adverbial-adjunction', 'sentence:adverbial-adjunction', 'sentence:adverbial-adjunction']);
  assert.deepEqual(fixtures.map(fixture => fixture.parentResultId), ['result:huel', 'result:huel', 'result:huel']);
  assert.deepEqual(fixtures.map(fixture => fixture.repetition), [1, 2, 3]);
  assert.deepEqual(validateRepeatParentBatch(fixtures, {parentResultId: 'result:huel'}), {parentResultId: 'result:huel', trials: 3, valid: true});
});
