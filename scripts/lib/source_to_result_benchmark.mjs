/** Input contract for the fixed-run Source-to-Result benchmark generator. */
export const benchmarkInputSchema = Object.freeze({
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'source-to-result-benchmark-input-v1',
  title: 'Source-to-Result benchmark input',
  type: 'object',
  required: ['routeIds', 'runs'],
  properties: {
    routeIds: { type: 'array', minItems: 1, uniqueItems: true, items: { type: 'string', minLength: 1, pattern: '.*\\S.*' } },
    observedRouteIds: { type: 'array', uniqueItems: true, items: { type: 'string', minLength: 1, pattern: '.*\\S.*' } },
    routeCoverageBasis: { type: 'string' },
    routeOutcomes: {
      type: 'array',
      items: {
        type: 'object',
        required: ['routeId'],
        properties: {
          routeId: { type: 'string', minLength: 1, pattern: '.*\\S.*' },
          acceptedResult: { type: 'boolean' },
          boundary: { type: 'string' },
          outcome: { type: 'string' },
        },
      },
    },
    runs: {
      type: 'array',
      items: {
        type: 'object',
        required: ['runId', 'taskId', 'context', 'routeId', 'activationUnits', 'acceptedResult'],
        properties: {
          runId: { type: 'string', minLength: 1, pattern: '.*\\S.*' },
          taskId: { type: 'string', minLength: 1, pattern: '.*\\S.*' },
          context: { type: 'string', minLength: 1, pattern: '.*\\S.*' },
          routeId: { type: 'string', minLength: 1, pattern: '.*\\S.*' },
          activationUnits: { type: 'integer', minimum: 0 },
          requiredDecisions: { type: ['integer', 'null'], minimum: 0 },
          pointerClicks: { type: ['integer', 'null'], minimum: 0 },
          recoveryCount: { type: ['integer', 'null'], minimum: 0 },
          backwardTransitions: { type: ['integer', 'null'], minimum: 0 },
          acceptedResult: { type: 'boolean' },
          elapsedMs: { type: ['number', 'null'], minimum: 0 },
        },
      },
    },
    coverageNote: { type: 'string' },
  },
});

const CONFIDENCE_Z = Object.freeze({
  0.9: 1.6448536269514722,
  0.95: 1.959963984540054,
  0.99: 2.5758293035489004,
});

function assertIdList(ids, label) {
  if (!Array.isArray(ids) || ids.length === 0) throw new TypeError(`${label} must be a non-empty array`);
  const seen = new Set();
  for (const id of ids) {
    if (typeof id !== 'string' || !id.trim()) throw new TypeError(`${label} must contain non-empty string IDs`);
    if (seen.has(id)) throw new TypeError(`${label} contains duplicate ID: ${id}`);
    seen.add(id);
  }
  return seen;
}

function nonNegativeInteger(value, field, index) {
  if (!Number.isInteger(value) || value < 0) {
    throw new TypeError(`runs[${index}].${field} must be a non-negative integer`);
  }
}

function validateRuns(routeSet, runs) {
  if (!Array.isArray(runs)) throw new TypeError('runs must be an array');
  const runIds = new Set();
  for (const [index, run] of runs.entries()) {
    if (!run || typeof run !== 'object' || Array.isArray(run)) throw new TypeError(`runs[${index}] must be an object`);
    for (const field of ['runId', 'taskId', 'context', 'routeId']) {
      if (typeof run[field] !== 'string' || !run[field].trim()) throw new TypeError(`runs[${index}].${field} is required`);
    }
    if (!routeSet.has(run.routeId)) throw new TypeError(`runs[${index}] has unknown routeId: ${run.routeId}`);
    if (runIds.has(run.runId)) throw new TypeError(`duplicate runId: ${run.runId}`);
    runIds.add(run.runId);
    for (const field of ['activationUnits']) {
      nonNegativeInteger(run[field], field, index);
    }
    for (const field of ['requiredDecisions', 'pointerClicks', 'recoveryCount', 'backwardTransitions']) {
      if (run[field] != null) nonNegativeInteger(run[field], field, index);
    }
    if (typeof run.acceptedResult !== 'boolean') throw new TypeError(`runs[${index}].acceptedResult must be boolean`);
    if (run.elapsedMs != null && (!Number.isFinite(run.elapsedMs) || run.elapsedMs < 0)) {
      throw new TypeError(`runs[${index}].elapsedMs must be a non-negative number or null`);
    }
  }
  return runs;
}

/** Route coverage is limited to the supplied inventory and observed run IDs. */
export function routeCoverage(routeIds = [], observed = []) {
  const routeSet = assertIdList(routeIds, 'routeIds');
  if (!Array.isArray(observed)) throw new TypeError('observed routes must be an array');
  const observedSet = new Set();
  for (const [index, item] of observed.entries()) {
    const routeId = typeof item === 'string' ? item : item?.routeId;
    if (typeof routeId !== 'string' || !routeId.trim()) throw new TypeError(`observed[${index}].routeId is required`);
    if (!routeSet.has(routeId)) throw new TypeError(`observed[${index}] has unknown routeId: ${routeId}`);
    observedSet.add(routeId);
  }
  const observedRouteIds = [...observedSet].sort();
  const missingRouteIds = [...routeSet].filter(routeId => !observedSet.has(routeId)).sort();
  return Object.freeze({
    expectedRouteCount: routeSet.size,
    observedRouteCount: observedRouteIds.length,
    observedRouteIds,
    missingRouteIds,
    coverageRate: observedRouteIds.length / routeSet.size,
    exhaustive: missingRouteIds.length === 0,
  });
}

/** Wilson score interval for a binomial rate; zero trials have no interval. */
export function wilsonInterval(successes = 0, trials = 0, confidenceLevel = 0.95) {
  if (!Number.isInteger(trials) || trials < 0) throw new TypeError('trials must be a non-negative integer');
  if (!Number.isInteger(successes) || successes < 0 || successes > trials) {
    throw new TypeError('successes must be an integer between zero and trials');
  }
  const z = CONFIDENCE_Z[confidenceLevel];
  if (!z) throw new TypeError('confidenceLevel must be one of 0.90, 0.95, or 0.99');
  if (trials === 0) return Object.freeze({ successes, trials, confidenceLevel, lower: null, upper: null });
  const p = successes / trials;
  const z2 = z * z;
  const denominator = 1 + z2 / trials;
  const center = (p + z2 / (2 * trials)) / denominator;
  const radius = (z * Math.sqrt((p * (1 - p) / trials) + (z2 / (4 * trials * trials)))) / denominator;
  return Object.freeze({
    successes,
    trials,
    confidenceLevel,
    lower: Math.max(0, center - radius),
    upper: Math.min(1, center + radius),
  });
}

function rate(numerator, trials, key) {
  return Object.freeze({ [key]: numerator, trials, rate: trials ? numerator / trials : null });
}

export function completionRate(runs = []) {
  const rows = Array.isArray(runs) ? runs : [];
  return rate(rows.filter(run => run?.acceptedResult === true).length, rows.length, 'successes');
}

export function recoveryRate(runs = []) {
  const rows = Array.isArray(runs) ? runs : [];
  const observed = rows.filter(run => Number.isInteger(run?.recoveryCount) && run.recoveryCount >= 0);
  return rate(observed.filter(run => run.recoveryCount > 0).length, observed.length, 'runsWithRecovery');
}

export function backwardTransitionRate(runs = []) {
  const rows = Array.isArray(runs) ? runs : [];
  const observed = rows.filter(run => Number.isInteger(run?.backwardTransitions) && run.backwardTransitions >= 0);
  return rate(observed.filter(run => run.backwardTransitions > 0).length, observed.length, 'runsWithBackwardTransition');
}

/** Summarize route-level boundary observations separately from accepted runs. */
export function summarizeRouteOutcomes(routeIds = [], outcomes = []) {
  const routeSet = assertIdList(routeIds, 'routeIds');
  if (!Array.isArray(outcomes)) throw new TypeError('routeOutcomes must be an array');
  const counts = {accepted: 0, notReady: 0, apparatusTimeout: 0, other: 0};
  const byRoute = {};
  for (const [index, outcome] of outcomes.entries()) {
    if (!outcome || typeof outcome !== 'object' || Array.isArray(outcome)) throw new TypeError(`routeOutcomes[${index}] must be an object`);
    if (typeof outcome.routeId !== 'string' || !outcome.routeId.trim()) throw new TypeError(`routeOutcomes[${index}].routeId is required`);
    if (!routeSet.has(outcome.routeId)) throw new TypeError(`routeOutcomes[${index}] has unknown routeId: ${outcome.routeId}`);
    const kind = outcome.acceptedResult === true ? 'accepted'
      : outcome.outcome === 'apparatus-timeout' ? 'apparatusTimeout'
        : outcome.boundary === 'not-ready' ? 'notReady' : 'other';
    counts[kind] += 1;
    byRoute[outcome.routeId] = kind;
  }
  return Object.freeze({total: outcomes.length, ...counts, byRoute: Object.freeze(byRoute)});
}

export function validateRouteFixtureCatalog(catalog = {}, routeIds = []) {
  const routes = [...assertIdList(routeIds, 'routeIds')];
  if (!catalog || typeof catalog !== 'object' || Array.isArray(catalog)) throw new TypeError('catalog must be an object');
  const keys = Object.keys(catalog);
  for (const key of keys) if (!routes.includes(key)) throw new TypeError(`unknown route fixture: ${key}`);
  for (const routeId of routes) {
    const fixture = catalog[routeId];
    if (!fixture || typeof fixture !== 'object' || Array.isArray(fixture)) throw new TypeError(`missing route fixture: ${routeId}`);
    if (typeof fixture.sourceState !== 'string' || !fixture.sourceState.trim()) throw new TypeError(`fixture sourceState is required: ${routeId}`);
    if (!['public-source', 'owner-issued'].includes(fixture.setupKind)) throw new TypeError(`fixture setupKind is invalid: ${routeId}`);
    if (!Array.isArray(fixture.requiredChoices)) throw new TypeError(`fixture requiredChoices must be an array: ${routeId}`);
  }
  return Object.freeze({routeCount: routes.length, routeIds: Object.freeze([...routes])});
}

export function buildCellFixture(catalog = {}, routeId, context, taskId) {
  if (!Object.prototype.hasOwnProperty.call(catalog, routeId)) throw new TypeError(`missing route fixture: ${routeId}`);
  if (typeof context !== 'string' || !context.trim()) throw new TypeError('context is required');
  if (typeof taskId !== 'string' || !taskId.trim()) throw new TypeError('taskId is required');
  const fixture = catalog[routeId];
  return Object.freeze({
    routeId,
    context,
    taskId,
    sourceState: fixture.sourceState,
    setupKind: fixture.setupKind,
    requiredChoices: Object.freeze([...fixture.requiredChoices]),
    ...(Array.isArray(fixture.prelude) ? {prelude: Object.freeze(fixture.prelude.map(step => Object.freeze({...step})))} : {}),
    ...(fixture.parentPreparation ? {parentPreparation: Object.freeze({...fixture.parentPreparation,
      ...(Array.isArray(fixture.parentPreparation.requiredChoices)
        ? {requiredChoices: Object.freeze(fixture.parentPreparation.requiredChoices.map(choice => Object.freeze({...choice})))} : {}),
    })} : {}),
    ...(fixture.publicRouteId ? {publicRouteId: fixture.publicRouteId} : {}),
  });
}

/**
 * Create an explicit, auditable run plan before collecting live observations.
 * Planning is deliberately separate from measured `runs`: planned cells do
 * not contribute to completion, timing, or click denominators.
 */
export function buildBenchmarkPlan({routeIds = [], contexts = [], repetitions = 10, minimumRepetitions = 10} = {}) {
  const routes = [...assertIdList(routeIds, 'routeIds')].sort();
  if (!Array.isArray(contexts) || contexts.length === 0) throw new TypeError('contexts must be a non-empty array');
  const seenContexts = new Set();
  for (const context of contexts) {
    if (!context || typeof context !== 'object' || Array.isArray(context)) throw new TypeError('contexts must contain objects');
    for (const field of ['context', 'taskId']) {
      if (typeof context[field] !== 'string' || !context[field].trim()) throw new TypeError(`contexts[].${field} is required`);
    }
    const key = `${context.context}\u0000${context.taskId}`;
    if (seenContexts.has(key)) throw new TypeError(`duplicate context/task cell: ${context.context}/${context.taskId}`);
    seenContexts.add(key);
  }
  if (!Number.isInteger(minimumRepetitions) || minimumRepetitions < 1) throw new TypeError('minimumRepetitions must be a positive integer');
  if (!Number.isInteger(repetitions) || repetitions < minimumRepetitions) throw new TypeError(`repetitions must be at least ${minimumRepetitions}`);
  const cells = [];
  for (const routeId of routes) for (const cell of contexts) for (let repetition = 1; repetition <= repetitions; repetition++) {
    cells.push(Object.freeze({
      runId: `${cell.context}/${cell.taskId}/${routeId}/rep-${String(repetition).padStart(2, '0')}`,
      routeId, context: cell.context, taskId: cell.taskId, repetition, status: 'planned',
    }));
  }
  return Object.freeze({routeCount: routes.length, cellCount: contexts.length, repetitions, plannedRunCount: cells.length, cells: Object.freeze(cells)});
}

function median(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function summarizeRuns(rows) {
  const completion = completionRate(rows);
  return Object.freeze({
    runCount: rows.length,
    completion: Object.freeze({
      ...completion,
      wilson95: wilsonInterval(completion.successes, completion.trials),
    }),
    recovery: recoveryRate(rows),
    backwardTransition: backwardTransitionRate(rows),
    medianActivationUnits: median(rows.map(row => row.activationUnits)),
    p90ActivationUnits: rows.length
      ? [...rows.map(row => row.activationUnits)].sort((a, b) => a - b)[Math.ceil(0.9 * rows.length) - 1]
      : null,
    medianPointerClicks: median(rows.map(row => row.pointerClicks).filter(Number.isInteger)),
    medianElapsedMs: median(rows.map(row => row.elapsedMs).filter(Number.isFinite)),
    p90ElapsedMs: rows.some(row => Number.isFinite(row.elapsedMs))
      ? [...rows.map(row => row.elapsedMs).filter(Number.isFinite)].sort((a, b) => a - b)[Math.ceil(0.9 * rows.filter(row => Number.isFinite(row.elapsedMs)).length) - 1]
      : null,
  });
}

/** Aggregate independently recorded runs by context, then by task. */
export function aggregateBenchmarkByContextAndTask(runs = []) {
  if (!Array.isArray(runs)) throw new TypeError('runs must be an array');
  const contexts = new Map();
  for (const run of runs) {
    if (!run?.context || !run?.taskId) throw new TypeError('each run requires context and taskId');
    if (!contexts.has(run.context)) contexts.set(run.context, new Map());
    const tasks = contexts.get(run.context);
    if (!tasks.has(run.taskId)) tasks.set(run.taskId, []);
    tasks.get(run.taskId).push(run);
  }
  const contextEntries = [...contexts.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([contextId, taskMap]) => {
    const tasks = Object.fromEntries([...taskMap.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([taskId, rows]) => [taskId, summarizeRuns(rows)]));
    const allRows = [...taskMap.values()].flat();
    return [contextId, Object.freeze({ taskCount: taskMap.size, ...summarizeRuns(allRows), tasks: Object.freeze(tasks) })];
  });
  return Object.freeze({ contexts: Object.freeze(Object.fromEntries(contextEntries)) });
}

/** Validate and create a JSON-serializable scorecard without implying live coverage. */
export function buildSourceToResultBenchmarkReport(input = {}) {
  const routeSet = assertIdList(input.routeIds, 'routeIds');
  const runs = validateRuns(routeSet, input.runs);
  const observedRoutes = input.observedRouteIds == null ? runs : input.observedRouteIds;
  const coverage = routeCoverage([...routeSet], observedRoutes);
  const routeOutcomes = input.routeOutcomes == null
    ? null : summarizeRouteOutcomes([...routeSet], input.routeOutcomes);
  const routeRunCounts = Object.fromEntries([...routeSet].sort().map(routeId => [
    routeId,
    runs.filter(run => run.routeId === routeId).length,
  ]));
  return Object.freeze({
    schemaVersion: 1,
    routeCoverage: coverage,
    routeCoverageBasis: typeof input.routeCoverageBasis === 'string' ? input.routeCoverageBasis : 'route IDs observed in benchmark runs',
    routeRunCounts: Object.freeze(routeRunCounts),
    ...(routeOutcomes ? {routeOutcomes} : {}),
    aggregate: aggregateBenchmarkByContextAndTask(runs),
    runCount: runs.length,
    coverageNote: typeof input.coverageNote === 'string' ? input.coverageNote : '',
  });
}
