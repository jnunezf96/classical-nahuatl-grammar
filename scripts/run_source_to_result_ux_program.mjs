import {buildEvolvingUxBaseline} from '../src/ui/diagnostics/source_to_result_ux_scorecard.mjs';

export function buildUxProgramCycleReport({previous, current, intervention, decision, plannedRunCount = 2340, routeWitnessCoverage = null, repeatBatchReadiness = null} = {}) {
  if (!Number.isInteger(plannedRunCount) || plannedRunCount < 0) throw new TypeError('plannedRunCount must be a non-negative integer');
  const evolution = buildEvolvingUxBaseline(previous, current, {intervention, decision});
  const previousClicks = previous?.overall?.pointerClicks?.median;
  const currentClicks = current?.overall?.pointerClicks?.median;
  const clickDeltaPerJourney = Number.isFinite(previousClicks) && Number.isFinite(currentClicks)
    ? currentClicks - previousClicks : null;
  const apparatusErrorRate = current?.overall?.apparatusErrorRate;
  const cleanEstimateEligible = Number.isFinite(apparatusErrorRate) && apparatusErrorRate <= 0.05;
  const coverageEligible = !routeWitnessCoverage || routeWitnessCoverage.unclaimedRoutes?.length === 0;
  const batchEligible = !repeatBatchReadiness || repeatBatchReadiness.readyForCredit === true;
  return Object.freeze({
    ...evolution,
    plannedRunCount,
    clickDeltaPerJourney,
    deltaC: clickDeltaPerJourney === null ? null : plannedRunCount * clickDeltaPerJourney,
    cleanEstimateEligible: cleanEstimateEligible && coverageEligible && batchEligible,
    cleanEstimateReason: !cleanEstimateEligible
      ? 'apparatus-error rate exceeds 5%; treat outcomes as apparatus-contaminated'
      : !coverageEligible
        ? 'route witness coverage is incomplete; treat the cycle as partial'
        : !batchEligible
          ? 'repeat batch readiness gate is incomplete; treat repeat timing/click outcomes as partial'
        : 'apparatus-error rate is at or below 5% and route coverage is complete',
    coverageEligible,
    routeWitnessCoverage,
    repeatBatchReadiness,
    measured: Object.freeze({
      apparatusErrorRate: Number.isFinite(apparatusErrorRate) ? apparatusErrorRate : null,
      setupBoundaryRate: Number.isFinite(current?.overall?.setupBoundaryRate) ? current.overall.setupBoundaryRate : null,
      completionRate: Number.isFinite(current?.overall?.completionRate) ? current.overall.completionRate : null,
    }),
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.error('Use buildUxProgramCycleReport({previous, current, intervention, decision}).');
  process.exitCode = 2;
}
