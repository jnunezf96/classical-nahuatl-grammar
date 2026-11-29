import {wilsonInterval} from './source_to_result_benchmark.mjs';

const OUTCOMES = Object.freeze(['accepted', 'apparatus-error', 'fixture-setup', 'not-ready', 'other']);

export const UX_TARGETS = Object.freeze({
  firstUseMaxPointerClicks: 4,
  repeatMinClicksSaved: 2,
  repeatMinP90Reduction: 0.25,
  apparatusErrorRateMax: 0.05,
  setupBoundaryRateMax: 0.03,
});

function integerGcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

/** Validate the arithmetic identity used to reject malformed measurements. */
export function validateGcdLcmIdentity(a, b) {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || a < 0 || b < 0) {
    throw new TypeError('a and b must be non-negative safe integers');
  }
  const gcd = integerGcd(a, b);
  const lcm = gcd === 0 ? 0 : (a / gcd) * b;
  return Object.freeze({a, b, gcd, lcm, lhs: gcd * lcm, rhs: a * b, valid: gcd * lcm === a * b});
}

export function evaluateUxTargetStatus({firstUsePointerClicks, repeatClicksSaved, repeatP90Reduction, apparatusErrorRate, setupBoundaryRate, witnessedRoutes, authoredRoutes} = {}) {
  const finite = value => Number.isFinite(value);
  return Object.freeze({
    firstUseClicks: finite(firstUsePointerClicks) ? Object.freeze({observed: firstUsePointerClicks, target: UX_TARGETS.firstUseMaxPointerClicks, pass: firstUsePointerClicks <= UX_TARGETS.firstUseMaxPointerClicks}) : null,
    repeatClicks: finite(repeatClicksSaved) ? Object.freeze({observed: repeatClicksSaved, target: UX_TARGETS.repeatMinClicksSaved, pass: repeatClicksSaved >= UX_TARGETS.repeatMinClicksSaved}) : null,
    repeatP90: finite(repeatP90Reduction) ? Object.freeze({observed: repeatP90Reduction, target: UX_TARGETS.repeatMinP90Reduction, pass: repeatP90Reduction >= UX_TARGETS.repeatMinP90Reduction}) : null,
    apparatus: finite(apparatusErrorRate) ? Object.freeze({observed: apparatusErrorRate, target: UX_TARGETS.apparatusErrorRateMax, pass: apparatusErrorRate <= UX_TARGETS.apparatusErrorRateMax}) : null,
    setup: finite(setupBoundaryRate) ? Object.freeze({observed: setupBoundaryRate, target: UX_TARGETS.setupBoundaryRateMax, pass: setupBoundaryRate <= UX_TARGETS.setupBoundaryRateMax}) : null,
    routeCoverage: finite(witnessedRoutes) && finite(authoredRoutes) ? Object.freeze({observed: witnessedRoutes, target: authoredRoutes, pass: witnessedRoutes >= authoredRoutes}) : null,
  });
}

export function buildRepeatReplicationPlan({canonicalRouteIds = [], witnessedRouteIds = canonicalRouteIds, measuredRouteIds = [], candidateRouteIds = []} = {}) {
  if (!Array.isArray(canonicalRouteIds) || !Array.isArray(witnessedRouteIds) || !Array.isArray(measuredRouteIds) || !Array.isArray(candidateRouteIds)) throw new TypeError('route lists must be arrays');
  const canonical = new Set(canonicalRouteIds.filter(Boolean));
  const witnessed = new Set(witnessedRouteIds.filter(routeId => canonical.has(routeId)));
  const measured = new Set(measuredRouteIds.filter(routeId => canonical.has(routeId)));
  const candidates = [...new Set(candidateRouteIds.filter(routeId => witnessed.has(routeId) && !measured.has(routeId)))].sort();
  return Object.freeze({canonicalRouteCount: canonical.size, witnessedRouteCount: witnessed.size, measuredRouteCount: measured.size, remainingRouteCount: canonical.size - measured.size, nextTargets: Object.freeze(candidates)});
}

export function buildRepeatBatchFixtures({routeFamily, parentResultId, trials = 10} = {}) {
  if (typeof routeFamily !== 'string' || !routeFamily.trim() || typeof parentResultId !== 'string' || !parentResultId.trim()) throw new TypeError('routeFamily and parentResultId are required');
  if (!Number.isInteger(trials) || trials < 1) throw new TypeError('trials must be a positive integer');
  return Object.freeze(Array.from({length: trials}, (_, index) => Object.freeze({
    runId: `repeat/${routeFamily}/${index + 1}`,
    routeFamily,
    routeId: routeFamily,
    context: 'repeat-in-progress',
    parentResultId,
    repetition: index + 1,
  })));
}

/** Quantify whether a fixed-parent repeat batch is eligible for UX credit. */
export function evaluateRepeatBatchReadiness(runs = [], {trials = 10, acceptanceMinimum = 0.95} = {}) {
  if (!Array.isArray(runs)) throw new TypeError('runs must be an array');
  if (!Number.isInteger(trials) || trials < 1) throw new TypeError('trials must be a positive integer');
  if (!Number.isFinite(acceptanceMinimum) || acceptanceMinimum < 0 || acceptanceMinimum > 1) throw new TypeError('acceptanceMinimum must be between 0 and 1');
  const rows = runs.filter(Boolean);
  const accepted = rows.filter(row => row.acceptedResult === true);
  const timed = accepted.filter(row => Number.isFinite(row.elapsedMs) && row.recoveryCount === 0);
  const clicked = accepted.filter(row => Number.isInteger(row.pointerClicks) && row.pointerClicks >= 0);
  const acceptanceRate = rows.length ? accepted.length / rows.length : null;
  return Object.freeze({
    observedTrials: rows.length,
    targetTrials: trials,
    accepted: accepted.length,
    acceptanceRate,
    acceptanceMinimum,
    timingComplete: timed.length === trials,
    clickComplete: clicked.length === trials,
    readyForCredit: rows.length === trials
      && accepted.length / trials >= acceptanceMinimum
      && timed.length === trials
      && clicked.length === trials,
  });
}

export function classifyRunOutcome(run = {}) {
  if (run.acceptedResult === true) return 'accepted';
  if (OUTCOMES.includes(run.boundary)) return run.boundary;
  return 'other';
}

function outcomeCounts(rows) {
  const counts = Object.fromEntries(OUTCOMES.map(name => [name, 0]));
  for (const row of rows) counts[classifyRunOutcome(row)] += 1;
  return counts;
}

function distribution(rows, field) {
  const values = rows
    .filter(row => field !== 'elapsedMs' || row.recoveryCount === 0 || row.recoveryCount == null)
    .map(row => row[field])
    .filter(value => Number.isFinite(value))
    .sort((a, b) => a - b);
  if (!values.length) return Object.freeze({median: null, p90: null, count: 0});
  return Object.freeze({median: values[Math.floor((values.length - 1) / 2)], p90: values[Math.ceil(values.length * 0.9) - 1], count: values.length});
}

function summarizeRows(rows) {
  const outcomes = outcomeCounts(rows);
  const completion = wilsonInterval(outcomes.accepted, rows.length, 0.95);
  return Object.freeze({
    trials: rows.length,
    outcomes: Object.freeze(outcomes),
    completionRate: rows.length ? outcomes.accepted / rows.length : null,
    apparatusErrorRate: rows.length ? outcomes['apparatus-error'] / rows.length : null,
    setupBoundaryRate: rows.length ? outcomes['fixture-setup'] / rows.length : null,
    notReadyRate: rows.length ? outcomes['not-ready'] / rows.length : null,
    wilson95: completion,
    activationUnits: distribution(rows, 'activationUnits'),
    pointerClicks: distribution(rows, 'pointerClicks'),
    elapsedMs: distribution(rows, 'elapsedMs'),
  });
}

export function summarizeAudienceRuns(runs = [], {plannedRunCount = runs.length} = {}) {
  if (!Array.isArray(runs)) throw new TypeError('runs must be an array');
  if (!Number.isInteger(plannedRunCount) || plannedRunCount < 0) throw new TypeError('plannedRunCount must be a non-negative integer');
  const rows = runs.filter(Boolean);
  const audiences = {};
  for (const audience of new Set(rows.map(row => row.context).filter(Boolean))) audiences[audience] = summarizeRows(rows.filter(row => row.context === audience));
  return Object.freeze({
    plannedRunCount,
    overall: summarizeRows(rows),
    audiences: Object.freeze(audiences),
    clickSavings: clicksPerJourney => {
      if (!Number.isFinite(clicksPerJourney) || clicksPerJourney < 0) throw new TypeError('clicksPerJourney must be non-negative');
      return plannedRunCount * clicksPerJourney;
    },
  });
}

export function buildEvolvingUxBaseline(previous, current, {intervention, decision} = {}) {
  if (!previous?.baselineId || !current?.baselineId) throw new TypeError('previous and current baselineId are required');
  if (typeof intervention !== 'string' || !intervention.trim()) throw new TypeError('intervention is required');
  if (typeof decision !== 'string' || !decision.trim()) throw new TypeError('decision is required');
  const previousOverall = previous.overall || {};
  const currentOverall = current.overall || {};
  const delta = (key) => Number.isFinite(currentOverall[key]) && Number.isFinite(previousOverall[key]) ? currentOverall[key] - previousOverall[key] : null;
  return Object.freeze({
    previousBaselineId: previous.baselineId,
    baselineId: current.baselineId,
    intervention,
    decision,
    deltas: Object.freeze({completionRate: delta('completionRate'), apparatusErrorRate: delta('apparatusErrorRate'), setupBoundaryRate: delta('setupBoundaryRate'), repeatP90ElapsedMs: delta('repeatP90ElapsedMs')}),
  });
}

export function summarizeRouteWitnessCoverage(routeIds = [], witnessedRouteIds = [], {contextsPerRoute = 6, repetitions = 10} = {}) {
  if (!Array.isArray(routeIds) || !Array.isArray(witnessedRouteIds)) throw new TypeError('route IDs must be arrays');
  if (!Number.isInteger(contextsPerRoute) || contextsPerRoute < 1 || !Number.isInteger(repetitions) || repetitions < 1) throw new TypeError('contextsPerRoute and repetitions must be positive integers');
  const expected = new Set(routeIds.filter(Boolean));
  const witnessed = new Set(witnessedRouteIds.filter(routeId => expected.has(routeId)));
  const unclaimed = [...expected].filter(routeId => !witnessed.has(routeId)).sort();
  const cellsPerRoute = contextsPerRoute * repetitions;
  return Object.freeze({
    expectedRoutes: expected.size,
    witnessedRoutes: witnessed.size,
    unclaimedRoutes: Object.freeze(unclaimed),
    coverageRate: expected.size ? witnessed.size / expected.size : null,
    witnessedCells: witnessed.size * cellsPerRoute,
    unclaimedCells: unclaimed.length * cellsPerRoute,
    fixedDenominator: expected.size * cellsPerRoute,
  });
}

export function projectUxBenefits({plannedJourneys, clicksBefore, clicksAfter, medianMsBefore = null, medianMsAfter = null, acceptanceLowerBound = null} = {}) {
  for (const [name, value] of Object.entries({plannedJourneys, clicksBefore, clicksAfter})) {
    if (!Number.isFinite(value) || value < 0) throw new TypeError(`${name} must be non-negative`);
  }
  const clickDeltaPerJourney = clicksAfter - clicksBefore;
  const elapsedDeltaPerJourney = Number.isFinite(medianMsBefore) && Number.isFinite(medianMsAfter)
    ? medianMsAfter - medianMsBefore : null;
  if (acceptanceLowerBound !== null && (!Number.isFinite(acceptanceLowerBound) || acceptanceLowerBound < 0 || acceptanceLowerBound > 1)) {
    throw new TypeError('acceptanceLowerBound must be between 0 and 1');
  }
  return Object.freeze({
    plannedJourneys,
    clickDeltaPerJourney,
    totalClickDelta: plannedJourneys * clickDeltaPerJourney,
    clickReductionRate: clicksBefore ? (clicksBefore - clicksAfter) / clicksBefore : null,
    elapsedDeltaPerJourney,
    totalElapsedDeltaMs: elapsedDeltaPerJourney === null ? null : plannedJourneys * elapsedDeltaPerJourney,
    conservativeTotalClickDelta: acceptanceLowerBound === null ? null : plannedJourneys * clickDeltaPerJourney * acceptanceLowerBound,
  });
}

export function buildCanonicalDenominatorProposal({
  authoredRoutes = [],
  witnessedRoutes = [],
  retireRoutes = [],
  contextsPerRoute = 6,
  repetitions = 10,
} = {}) {
  if (!Array.isArray(authoredRoutes) || !Array.isArray(witnessedRoutes) || !Array.isArray(retireRoutes)) {
    throw new TypeError('route lists must be arrays');
  }
  if (!Number.isInteger(contextsPerRoute) || contextsPerRoute < 1
    || !Number.isInteger(repetitions) || repetitions < 1) {
    throw new TypeError('contextsPerRoute and repetitions must be positive integers');
  }
  const authored = new Set(authoredRoutes.filter(Boolean));
  const witnessed = new Set(witnessedRoutes.filter(routeId => authored.has(routeId)));
  const retired = new Set(retireRoutes.filter(routeId => authored.has(routeId)));
  const active = [...authored].filter(routeId => !retired.has(routeId));
  const cellsPerRoute = contextsPerRoute * repetitions;
  const omittedCells = retired.size * cellsPerRoute;
  const authoredCells = authored.size * cellsPerRoute;
  const activeCells = active.length * cellsPerRoute;
  return Object.freeze({
    authoredRouteCount: authored.size,
    witnessedRouteCount: witnessed.size,
    retiredRouteIds: Object.freeze([...retired].sort()),
    activeRouteCount: active.length,
    contextsPerRoute,
    repetitions,
    authoredDenominator: authoredCells,
    proposedDenominator: activeCells,
    omittedCells,
    omittedShare: authoredCells ? omittedCells / authoredCells : null,
    witnessedActiveRoutes: witnessed.size - [...witnessed].filter(routeId => retired.has(routeId)).length,
    clickSavings: Object.freeze({
      one: activeCells,
      two: activeCells * 2,
      three: activeCells * 3,
    }),
  });
}

/** Reject repeat batches whose trials do not reuse one fixed accepted parent. */
export function validateRepeatParentBatch(fixtures = [], {parentResultId} = {}) {
  if (!Array.isArray(fixtures)) throw new TypeError('fixtures must be an array');
  if (typeof parentResultId !== 'string' || !parentResultId.trim()) throw new TypeError('parentResultId is required');
  const invalid = fixtures.filter(fixture => fixture?.context !== 'repeat-in-progress' || fixture?.parentResultId !== parentResultId);
  if (invalid.length) throw new TypeError(`repeat batch parent mismatch: ${invalid.length} fixture(s) do not use ${parentResultId}`);
  return Object.freeze({parentResultId, trials: fixtures.length, valid: true});
}
