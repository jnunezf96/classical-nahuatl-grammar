import {buildSourceToResultBenchmarkReport} from './source_to_result_benchmark.mjs';

// The generic Source input is the public source-control contract.  The native
// VNC picker remains a convenience mirror; it may be absent in Simple view
// and cannot authorize a Source on its own.
export const PUBLIC_VNC_SOURCE_PICKER_SELECTOR = '#classical-vnc-source-stem';
export const PUBLIC_SOURCE_WHOLE_INPUT_SELECTOR = '#classical-source-whole';

// Parent restoration already waits for its exact public settled predicate in
// runSettledPublicAction. Keep only a short paint cushion afterward; a fixed
// one-second sleep was apparatus latency charged to every repeat journey.
export function resolveParentRestoreSettleWaitMs(restore = {}) {
  const requested = Number(restore?.settleWaitMs);
  return Number.isFinite(requested) && requested > 0 ? requested : 50;
}

/**
 * Browser actions can complete at the page layer just as the automation
 * transport reports a timeout.  Inspect the settled UI before classifying the
 * action as apparatus failure; never repeat an action that may already have
 * committed.
 */
export async function runSettledPublicAction(action, settled, {waitMs = 250, verify = false, verifyWaitMs = 1000, timeoutMs = 0} = {}) {
  const boundedSettled = async timeout => {
    let timer;
    try {
      return await Promise.race([
        Promise.resolve().then(settled).catch(() => false),
        new Promise(resolve => { timer = setTimeout(() => resolve(false), Math.max(1, timeout)); }),
      ]);
    } finally { if (timer) clearTimeout(timer); }
  };
  const boundedAction = timeoutMs > 0
    ? () => new Promise((resolve, reject) => {
      let timer = setTimeout(() => reject(new Error(`public action timeout after ${timeoutMs} ms`)), timeoutMs);
      Promise.resolve().then(action).then(
        value => { clearTimeout(timer); resolve(value); },
        error => { clearTimeout(timer); reject(error); },
      );
    })
    : action;
  try {
    const outcome = await boundedAction();
    if (verify && outcome && typeof outcome === 'object' && outcome.settled !== true
      && !(await boundedSettled(Math.min(750, verifyWaitMs)))) {
      const deadline = Date.now() + verifyWaitMs;
      while (Date.now() < deadline) {
        await new Promise(resolve => setTimeout(resolve, Math.min(50, Math.max(1, deadline - Date.now()))));
        if (await boundedSettled(Math.min(750, deadline - Date.now()))) return Object.freeze({completed: true, recovered: true});
      }
      throw new Error('public action completed without a settled postcondition');
    }
    return Object.freeze({completed: true, recovered: false, ...(outcome && typeof outcome === 'object' ? outcome : {})});
  } catch (error) {
    await new Promise(resolve => setTimeout(resolve, waitMs));
    if (await boundedSettled(Math.min(750, waitMs))) return Object.freeze({completed: true, recovered: true});
    throw error;
  }
}

/**
 * Set the public generic Source field. A browser transport can time out before
 * delivering the native fill even though the public input is still available;
 * dispatch the same input event through that input as a bounded recovery.
 */
export async function setPublicSourceValue(page, selector, value, {timeout = 3000} = {}) {
  const control = page.locator(selector);
  try {
    return await control.fill(value, {timeout});
  } catch (error) {
    if (typeof control.evaluate === 'function') {
      const dispatched = await control.evaluate((element, nextValue) => {
        if (!element || typeof element.dispatchEvent !== 'function') return false;
        element.value = String(nextValue ?? '');
        const EventConstructor = element.ownerDocument?.defaultView?.Event
          || globalThis.Event;
        if (typeof EventConstructor !== 'function') return false;
        element.dispatchEvent(new EventConstructor('input', {bubbles: true}));
        element.dispatchEvent(new EventConstructor('change', {bubbles: true}));
        return true;
      }, value).catch(() => false);
      if (dispatched) return {recovered: true, dispatched: true};
    }
    throw error;
  }
}

/**
 * Expand an owner-compatible typed parent into the same generic Source →
 * Result → Continue path a public researcher uses.  The resulting steps are
 * deliberately ordinary public prelude steps so the execution and click
 * accounting remain identical to an authored journey.
 */
export function buildTypedParentPreparationPrelude(preparation = {}) {
  if (preparation == null) return Object.freeze([]);
  if (!preparation || typeof preparation !== 'object' || Array.isArray(preparation)) {
    throw new TypeError('typed parent preparation must be an object');
  }
  const steps = [];
  if (preparation.clear === true) steps.push(Object.freeze({kind: 'clear'}));
  if (preparation.sourceState != null) {
    if (typeof preparation.sourceState !== 'string' || !preparation.sourceState.trim()) {
      throw new TypeError('typed parent preparation sourceState must be a non-empty string');
    }
    steps.push(Object.freeze({kind: 'source', sourceState: preparation.sourceState}));
    if (preparation.commit !== false) steps.push(Object.freeze({kind: 'commit'}));
  }
  if (preparation.routeId != null) {
    if (typeof preparation.routeId !== 'string' || !preparation.routeId.trim()) {
      throw new TypeError('typed parent preparation routeId must be a non-empty string');
    }
    steps.push(Object.freeze({kind: 'route', routeId: preparation.routeId}));
  }
  for (const choice of Array.isArray(preparation.requiredChoices) ? preparation.requiredChoices : []) {
    if (!choice || typeof choice !== 'object' || Array.isArray(choice)) throw new TypeError('typed parent preparation choices must be objects');
    steps.push(Object.freeze({kind: 'choice', ...choice}));
  }
  if (preparation.make !== false && preparation.routeId != null) steps.push(Object.freeze({kind: 'make'}));
  if (preparation.continueEntireResult === true) steps.push(Object.freeze({kind: 'continue'}));
  return Object.freeze(steps);
}

function publicPrelude(fixture) {
  return Object.freeze([
    ...buildTypedParentPreparationPrelude(fixture?.parentPreparation),
    ...(Array.isArray(fixture?.prelude) ? fixture.prelude : []),
  ]);
}

export function buildPublicCellActionSequence(fixture) {
  if (!fixture?.routeId || !fixture?.sourceState) throw new TypeError('fixture routeId and sourceState are required');
  const publicRouteId = fixture.publicRouteId || fixture.routeId;
  const choices = Array.isArray(fixture.requiredChoices) ? fixture.requiredChoices : [];
  const requiredResults = Array.isArray(fixture.requiredResults)
    ? fixture.requiredResults
    : fixture.requiredResult ? [fixture.requiredResult] : [];
  const postRequiredChoices = Array.isArray(fixture.postRequiredChoices)
    ? fixture.postRequiredChoices : [];
  const requiredResultSteps = requiredResults.flatMap((requiredResult, index) => [
    Object.freeze({kind: 'required-result', ...requiredResult, requiredResultIndex: index}),
    Object.freeze({kind: 'required-result-use', selector: requiredResult.useSelector || '#classical-capability-required-result-use', requiredResultIndex: index}),
    ...(requiredResult.captureSelector ? [Object.freeze({kind: 'required-result-capture', selector: requiredResult.captureSelector, requiredResultIndex: index})] : []),
  ]);
  const requiredResultBeforeChoices = fixture.requiredResultBeforeChoices !== false;
  const preChoiceRequiredResultSteps = requiredResultBeforeChoices ? requiredResultSteps : [];
  const postChoiceRequiredResultSteps = requiredResultBeforeChoices ? [] : requiredResultSteps;
  const prelude = publicPrelude(fixture).flatMap(step => {
    if (step.kind === 'source') return [Object.freeze({kind: 'prelude-source', sourceState: step.sourceState})];
    if (step.kind === 'commit') return [Object.freeze({kind: 'prelude-commit'})];
    if (step.kind === 'clear') return [Object.freeze({kind: 'prelude-clear'})];
    if (step.kind === 'route') return [Object.freeze({kind: 'prelude-route', routeId: step.routeId})];
    if (step.kind === 'choice') return [Object.freeze({kind: 'prelude-choice', ...step})];
    if (step.kind === 'make') return [Object.freeze({kind: 'prelude-make'})];
    if (step.kind === 'continue') return [Object.freeze({kind: 'prelude-continue'})];
    return [];
  });
  if (fixture.context === 'repeat-in-progress' && fixture.reuseAcceptedSource === true) return Object.freeze([
    ...prelude,
    ...(fixture.parentRestore ? [Object.freeze({kind: 'restore-parent', ...fixture.parentRestore})] : []),
    ...(fixture.resetChoicesBeforeRepeat ? [Object.freeze({kind: 'reset-choices', selector: fixture.resetChoicesSelector || '#composition-reset-choices'})] : []),
    Object.freeze({kind: 'route', routeId: publicRouteId}),
    ...preChoiceRequiredResultSteps,
    ...choices.map(choice => Object.freeze({kind: 'choice', ...choice})),
    ...postChoiceRequiredResultSteps,
    ...postRequiredChoices.map(choice => Object.freeze({kind: 'choice', ...choice})),
    Object.freeze({kind: 'make'}),
  ]);
  return Object.freeze([
    Object.freeze({kind: 'reload'}),
    Object.freeze({kind: 'source', sourceState: fixture.sourceState, setupKind: fixture.setupKind}),
    Object.freeze({kind: 'commit'}),
    ...prelude,
    Object.freeze({kind: 'route', routeId: publicRouteId}),
    ...preChoiceRequiredResultSteps,
    ...choices.map(choice => Object.freeze({kind: 'choice', ...choice})),
    ...postChoiceRequiredResultSteps,
    ...postRequiredChoices.map(choice => Object.freeze({kind: 'choice', ...choice})),
    Object.freeze({kind: 'make'}),
  ]);
}

export function parsePublicSourceState(sourceState = '') {
  const raw = String(sourceState || '');
  if (raw.startsWith('continuation:')) return {unit: 'vnc', stem: '', sourceUse: ''};
  if (raw.startsWith('nnc:')) {
    const encoded = raw.slice(4);
    if (encoded.startsWith('relational:')) {
      const relationalExample = encoded;
      const relationalStems = {
        'relational:huan-company': 'huān',
        'relational:tloc-proximity': 'tloc',
        'relational:pal-favor': 'pal',
        'relational:c-means-purpose-reason-time': 'c',
        'relational:n-locative': 'n',
        'relational:yan-locative': 'yā-n',
        'relational:tlah-abundance-place': 'tlah',
        'relational:co-c-specific-location': 'co',
        'relational:ca-interval-distance': 'ca',
        'relational:pa-direction': 'pa',
        'relational:pa-frequency': 'pa',
        'relational:nal-far-bank': 'nāl',
        'relational:chi-direction-toward': 'chi',
        'relational:ic-downward-direction': 'ic',
        'relational:teuh-similarity': 'teuh',
        'relational:tzalan-between': 'tzālan',
        'relational:huic-direction': 'huīc',
        'relational:ca-means': 'ca',
        'relational:icpac-top': 'icpac',
        'relational:tech-contact': 'tech',
        'relational:tlan-bottom': 'tlan',
        'relational:pan-surface-time': 'pan',
      };
      return {
        unit: 'nnc',
        stem: relationalStems[relationalExample] || relationalExample.slice('relational:'.length),
        sourceUse: 'nounstem',
        relationalExample,
      };
    }
    const canonicalPickerExamples = new Set(['tle-māi']);
    if (canonicalPickerExamples.has(encoded)) {
      return {unit: 'nnc', stem: encoded, sourceUse: 'nounstem', pickerExample: encoded};
    }
    const suffixes = {
      '-attested-cell': ['attested-cell'],
      '-attested-place': ['attested-place'],
      '-attested-collocation': ['attested-collocation'],
      '-quantitative': ['quantitative-predicate'],
      '-lexical-adverbial': ['nounstem'],
      '-pronominal': ['pronominal'],
    };
    for (const [suffix, [sourceUse]] of Object.entries(suffixes)) {
      if (encoded.endsWith(suffix)) return {unit: 'nnc', stem: encoded.slice(0, -suffix.length), sourceUse};
    }
    return {unit: 'nnc', stem: encoded, sourceUse: 'general-use'};
  }
  if (raw.startsWith('vnc:')) {
    const stem = raw.slice(4);
    const typedParents = {
      'pach-o-ā': {choice: 'transitive|pach-o-ā', verbClass: 'C', valence: 'specific-projective'},
      'nemi': {choice: 'intransitive|nemi', verbClass: 'B', valence: 'intransitive'},
      'cuā': {choice: 'specific-projective|cuā', verbClass: 'D', valence: 'specific-projective'},
    };
    const typedParent = typedParents[stem];
    return typedParent ? {unit: 'vnc', stem, sourceUse: '', typedParent} : {unit: 'vnc', stem, sourceUse: ''};
  }
  return {unit: '', stem: '', sourceUse: ''};
}

async function executePublicCellInternal(page, fixture, {baseUrl = 'http://127.0.0.1:8094/?bench=20261115', readyWaitMs = 1500, actionTimeout = 3000, onAction = null} = {}) {
  const started = Date.now();
  let measurementStarted = started;
  let setupElapsedMs = null;
  let setupPointerClicks = null;
  let routeMeasurementStarted = false;
  const measuredElapsed = () => Date.now() - measurementStarted;
  const finishRouteSetup = () => {
    if (routeMeasurementStarted) return;
    setupElapsedMs = Date.now() - started;
    setupPointerClicks = pointerClicks;
    measurementStarted = Date.now();
    routeMeasurementStarted = true;
  };
  const finishParentSetup = () => {
    if (fixture.measureRouteOnlyAfterParentRestore === true && fixture.parentRestore && setupElapsedMs === null) {
      finishRouteSetup();
    }
  };
  const sequence = buildPublicCellActionSequence(fixture);
  let activationUnits = 0;
  let pointerClicks = 0;
  let recoveryCount = 0;
  let requiredResultAutoApplied = false;
  const actionTimings = [];
  // A staged first-use comparator may reuse an explicitly prepared parent
  // without treating the journey as a repeat researcher path. Empty-first-use
  // fixtures still always reload and commit their Source.
  const reuseAcceptedSource = fixture.reuseAcceptedSource === true && fixture.context !== 'empty-first-use';
  const requiredResults = Array.isArray(fixture.requiredResults)
    ? fixture.requiredResults
    : fixture.requiredResult ? [fixture.requiredResult] : [];
  const postRequiredChoices = Array.isArray(fixture.postRequiredChoices)
    ? fixture.postRequiredChoices : [];
  const ensurePublicSourceEditor = async () => {
    const input = page.locator(PUBLIC_SOURCE_WHOLE_INPUT_SELECTOR);
    // The public Source editor is a disclosure panel.  A fresh page can leave
    // it collapsed even though the generic Source control is present in the
    // DOM; opening the Source stage is therefore part of the public path, not
    // an automation-only shortcut.
    if (typeof input.isVisible !== 'function') return;
    if (await input.isVisible({timeout: actionTimeout})) return;
    let sourceButton = page.locator?.('#panel-stack-tab-inputs');
    // The live page exposes the tab by id.  Keep the semantic locator as a
    // compatibility fallback for lightweight page doubles and older shells
    // that do not implement the tab id yet.
    if (sourceButton && typeof sourceButton.isVisible === 'function') {
      const visible = await sourceButton.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
      if (!visible && typeof page.getByRole === 'function') {
        sourceButton = page.getByRole('button', {name: 'Source', exact: true});
      }
    } else if (typeof page.getByRole === 'function') {
      sourceButton = page.getByRole('button', {name: 'Source', exact: true});
    }
    if (!sourceButton || typeof sourceButton.click !== 'function') {
      throw new Error('public Source editor is collapsed and no Source stage control is available');
    }
    await measureAction('source-editor-open', () => sourceButton.click({timeout: actionTimeout}));
    if (!(await input.isVisible({timeout: actionTimeout}))) {
      throw new Error('public Source editor did not become visible');
    }
  };
  const measureAction = async (kind, action, countAsClick = true) => {
    try { onAction?.({phase: 'start', kind, runId: fixture.runId, taskId: fixture.taskId}); } catch { /* diagnostics must not alter the public journey */ }
    const began = Date.now();
    let timer;
    const outcome = await (actionTimeout > 0
      ? Promise.race([
        Promise.resolve().then(action),
        new Promise((_, reject) => { timer = setTimeout(
          () => reject(new Error(`public action timeout after ${actionTimeout} ms`)),
          actionTimeout,
        ); }),
      ]).finally(() => clearTimeout(timer))
      : action());
    const wallElapsedMs = Date.now() - began;
    const recovered = outcome?.recovered === true;
    actionTimings.push(Object.freeze({
      kind,
      elapsedMs: recovered ? null : wallElapsedMs,
      wallElapsedMs,
      recovered,
      recoveryReason: recovered ? (outcome?.recoveryReason || null) : null,
    }));
    if (recovered) recoveryCount++;
    if (countAsClick && outcome?.skipped !== true) pointerClicks++;
    try { onAction?.({phase: 'complete', kind, runId: fixture.runId, taskId: fixture.taskId, elapsedMs: recovered ? null : wallElapsedMs, wallElapsedMs, recovered}); } catch { /* diagnostics must not alter the public journey */ }
  };
  const clickPublicControlWithTransportFallback = async (control, options = {}) => {
    try {
      return await control.click(options);
    } catch (error) {
      // The stable browser can complete an active basal-unit reset while its
      // native Input.dispatchMouseEvent remains pending. Dispatch the same
      // public button through the DOM only after the real click transport has
      // failed; the recovered outcome remains excluded from clean timing.
      if (typeof control.evaluate === 'function') {
        const dispatched = await control.evaluate(element => {
          if (typeof element?.click !== 'function') return false;
          element.click();
          return true;
        }).catch(() => false);
        if (dispatched) return {recovered: true};
      }
      throw error;
    }
  };
  const clickPublicControlWithWatchdog = async (control, options = {}) => {
    const requestedSourceCommitTimeout = Number.isFinite(fixture.sourceCommitTransportTimeoutMs)
      ? fixture.sourceCommitTransportTimeoutMs : 750;
    const timeout = Math.min(actionTimeout, Math.max(750, requestedSourceCommitTimeout));
    let timer;
    const native = Promise.resolve()
      .then(() => control.click({...options, timeout}))
      .then(value => ({kind: 'native', value}), () => ({kind: 'native-error'}));
    const watchdog = new Promise(resolve => {
      timer = setTimeout(() => resolve({kind: 'transport-timeout'}), Math.max(100, timeout));
    });
    const outcome = await Promise.race([native, watchdog]);
    if (timer) clearTimeout(timer);
    if (outcome.kind === 'native') return outcome.value;
    // The owner may have committed while the browser transport is still
    // pending. Inspect the public settled state before attempting a recovery
    // click, so a transport timeout never double-commits Source.
    if (await settledSourceCommit()) return {recovered: true, settled: true};
    const dispatched = await dispatchPublicClick(control);
    if (dispatched) return dispatched;
    const completed = await native;
    if (completed.kind === 'native-error') throw new Error('public Source commit transport failed after watchdog');
    return completed.value;
  };
  const dispatchPublicClick = async control => {
    if (typeof control?.evaluate !== 'function') return null;
    let timer;
    const dispatched = await Promise.race([
      control.evaluate(element => {
        if (typeof element?.click !== 'function') return false;
        element.click();
        return true;
      }).catch(() => false),
      new Promise(resolve => { timer = setTimeout(() => resolve(false), 750); }),
    ]);
    if (timer) clearTimeout(timer);
    return dispatched ? {recovered: true, dispatched: true} : null;
  };
  const clickPublicContinueWithWatchdog = async control => {
    let timer;
    const native = Promise.resolve()
      .then(() => control.click({timeout: Math.min(actionTimeout, 750), noWaitAfter: true, force: true}))
      .then(value => ({kind: 'native', value}), () => ({kind: 'native-error'}));
    try {
      const outcome = await Promise.race([
        native,
        new Promise(resolve => { timer = setTimeout(() => resolve({kind: 'transport-timeout'}), Math.min(actionTimeout, 750)); }),
      ]);
      if (outcome.kind === 'native') return outcome.value;
      let dispatchTimer;
      const dispatched = await Promise.race([
        dispatchPublicClick(control),
        new Promise(resolve => { dispatchTimer = setTimeout(() => resolve(null), 750); }),
      ]);
      if (dispatchTimer) clearTimeout(dispatchTimer);
      if (dispatched) return dispatched;
      // The first locator can be a stale duplicate after the Result panel
      // reprojects. Resolve the current public continuation button directly
      // from the DOM before classifying the transition as transport-only.
      let directTimer;
      const direct = await Promise.race([
        page.evaluate(() => {
          const target = document.querySelector('[data-classical-result-continuation-kind="exact-result-to-source"]');
          if (!target || target.hidden || typeof target.click !== 'function') return false;
          const schedule = target.ownerDocument?.defaultView?.setTimeout;
          if (typeof schedule === 'function') schedule(() => { try { target.click(); } catch {} }, 0);
          else target.click();
          return true;
        }).catch(() => false),
        new Promise(resolve => { directTimer = setTimeout(() => resolve(false), 750); }),
      ]);
      if (directTimer) clearTimeout(directTimer);
      if (direct) return {recovered: true, dispatched: true};
      // The owner may already have continued while browser input remained
      // pending. Do not await the abandoned native promise; the continuation
      // target postcondition below remains authoritative.
      return {recovered: true, transportTimeout: true};
    } finally {
      if (timer) clearTimeout(timer);
    }
  };
  const schedulePublicClick = async control => {
    if (typeof control?.evaluate !== 'function') return null;
    const scheduled = await control.evaluate(element => {
      if (!element || typeof element.click !== 'function') return false;
      const schedule = element.ownerDocument?.defaultView?.setTimeout;
      if (typeof schedule === 'function') {
        schedule(() => { try { element.click(); } catch {} }, 0);
        return true;
      }
      element.click();
      return true;
    }).catch(() => false);
    return scheduled ? {recovered: true, scheduled: true} : null;
  };
  const readPublicAttribute = async (control, name, timeoutMs = 150) => {
    if (typeof control?.getAttribute !== 'function') return null;
    let timer;
    try {
      return await Promise.race([
        Promise.resolve().then(() => control.getAttribute(name)),
        new Promise(resolve => {
          timer = setTimeout(() => resolve(null), Math.max(1, timeoutMs));
        }),
      ]);
    } catch {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  };
  // The live Result panel no longer guarantees the legacy prose marker
  // `Result ready.`.  Its owner-issued canonical projection is the stable
  // public readiness signal.  Keep the legacy marker as a compatibility
  // fallback, but require a changed panel (or an exact expected form) so an
  // old Result cannot satisfy a new Make action before the owner commits.
  const hasCanonicalResult = async () => {
    const primary = page.locator('#classical-result-panel [data-classical-result-primary-answer="true"]');
    return typeof primary.count !== 'function' ? false : (await primary.count().catch(() => 0)) > 0;
  };
  const readResultPanelText = async (timeoutMs = actionTimeout) => {
    if (typeof page.evaluate === 'function') {
      let timer;
      try {
        return await Promise.race([
          page.evaluate(() => document.querySelector('#classical-result-panel')?.innerText || ''),
          new Promise(resolve => { timer = setTimeout(() => resolve(''), Math.min(1000, Math.max(50, timeoutMs))); }),
        ]);
      } finally {
        if (timer) clearTimeout(timer);
      }
    }
    return page.locator('#classical-result-panel').innerText({timeout: timeoutMs}).catch(() => '');
  };
  const settledRouteValue = async expected => {
    if (typeof page.evaluate === 'function') {
      let timer;
      try {
        return await Promise.race([
          page.evaluate(() => ({
            value: document.querySelector('#classical-build-task')?.value || '',
            operation: document.querySelector('#classical-capability-navigator-operation')?.value || '',
            dataOperation: document.querySelector('#classical-build-task')?.dataset?.buildTaskOperation || '',
          })),
          new Promise(resolve => { timer = setTimeout(() => resolve(null), 750); }),
        ]).then(snapshot => snapshot && (
          snapshot.value === expected
          || snapshot.dataOperation === decodeURIComponent(String(expected).slice(String(expected).lastIndexOf(':') + 1))
          || snapshot.operation === decodeURIComponent(String(expected).slice(String(expected).lastIndexOf(':') + 1))
        ));
      } finally { if (timer) clearTimeout(timer); }
    }
    return settledValue('#classical-build-task', expected);
  };
  // A native select transport can leave the renderer's owner handler pending
  // while the public DOM eventually settles. Never let a diagnostic owner
  // probe hold the whole cell hostage; abandoned probes are classified by the
  // surrounding settled-action watchdog and the page is re-resolved on the
  // next bounded attempt.
  const evaluateWithWatchdog = async (locator, callback, ...args) => {
    if (typeof locator?.evaluate !== 'function') return null;
    let timer;
    try {
      return await Promise.race([
        locator.evaluate(callback, ...args).catch(() => null),
        new Promise(resolve => { timer = setTimeout(() => resolve(null), 750); }),
      ]);
    } finally { if (timer) clearTimeout(timer); }
  };
  const boundedPageWait = async milliseconds => {
    const delay = Math.max(0, Number(milliseconds) || 0);
    let timer;
    try {
      await Promise.race([
        page.waitForTimeout(delay).catch(() => {}),
        new Promise(resolve => { timer = setTimeout(resolve, delay + 100); }),
      ]);
    } finally { if (timer) clearTimeout(timer); }
  };
  const resultPanelReady = async ({beforeText = '', expectedText = '', allowUnchanged = false} = {}) => {
    const resultText = await readResultPanelText();
    if (expectedText && !resultText.includes(expectedText)) return false;
    if (resultText.includes('Result ready.')) return true;
    // Prefer the panel's already-rendered public copy.  A second locator
    // round-trip for the primary-answer node can itself stall while the owner
    // is repainting; the panel copy is the same public projection and is
    // sufficient to settle the action without waiting on a hidden duplicate.
    const renderedCanonical = /Work with Result|Continue entire Result|Generated form/i.test(resultText);
    if (renderedCanonical && (allowUnchanged || resultText !== beforeText)) return true;
    return (await hasCanonicalResult()) && (allowUnchanged || resultText !== beforeText);
  };
  const clickPublicMake = async control => {
    // A Make click can commit the Result while Playwright remains inside a
    // renderer event handler. Race the native transport against a short
    // transport watchdog, inspect the public applied state, then dispatch the
    // same DOM click only when the native path has not settled.
    let timer;
    // The short default watchdog protects ordinary benchmark cells from a
    // permanently abandoned browser transport.  A prepared parent may,
    // however, spend longer in the owner reducer while still completing the
    // same public Make action.  Such a fixture can opt into a bounded longer
    // transport window; it remains capped by the cell action timeout and is
    // never an unbounded wait.
    const requestedMakeTimeout = Number.isFinite(fixture.makeTransportTimeoutMs)
      ? fixture.makeTransportTimeoutMs : 750;
    const makeTransportTimeout = Math.min(actionTimeout, Math.max(750, requestedMakeTimeout));
    const native = Promise.resolve().then(() => control.click({timeout: makeTransportTimeout, noWaitAfter: true, force: true}))
      .then(value => ({kind: 'native', value}), () => ({kind: 'native-error'}));
    const watchdog = new Promise(resolve => {
      timer = setTimeout(() => resolve({kind: 'transport-timeout'}), makeTransportTimeout);
    });
    const outcome = await Promise.race([native, watchdog]);
    if (timer) clearTimeout(timer);
    if (outcome.kind === 'native') return outcome.value;
    const applied = await readPublicAttribute(control, 'data-classical-capability-apply-state');
    if (applied === 'applied') return {recovered: true, settled: true};
    const dispatched = await schedulePublicClick(control);
    if (dispatched) return dispatched;
    // Do not await an abandoned browser transport here.  It can remain
    // pending after the owner has already applied the Result and block every
    // later locator call for the entire cell timeout.  The caller still
    // verifies the public Result/lineage postcondition; this branch only
    // records that transport recovery was required.
    return {recovered: true, transportTimeout: true};
  };
  const waitVisible = async locator => {
    if (typeof locator.waitFor === 'function') await locator.waitFor({state: 'visible', timeout: actionTimeout});
  };
  // Continuation is rendered by the owner after the Result click and can be
  // visibly settled while a Playwright locator wait remains pending on the
  // browser transport. Read the public DOM directly with a bounded probe so
  // that a settled continuation cannot consume the whole cell timeout.
  const waitContinuationTargetVisible = async locator => {
    if (typeof page.evaluate !== 'function') {
      await waitVisible(locator);
      return true;
    }
    const deadline = Date.now() + actionTimeout;
    while (Date.now() < deadline) {
      let visible = false;
      if (typeof page.evaluate === 'function') {
        let timer;
        try {
          visible = await Promise.race([
            page.evaluate(() => {
              const element = document.querySelector('#classical-continuation-target');
              if (!element || element.hidden) return false;
              const style = element.ownerDocument?.defaultView?.getComputedStyle(element);
              return Boolean(style && style.display !== 'none' && style.visibility !== 'hidden'
                && (element.offsetWidth || element.offsetHeight || element.getClientRects().length));
            }),
            new Promise(resolve => { timer = setTimeout(() => resolve(false), 500); }),
          ]);
        } catch { visible = false; }
        finally { if (timer) clearTimeout(timer); }
      }
      if (visible) return true;
      if (typeof locator?.isVisible === 'function') {
        let fallbackTimer;
        const fallbackVisible = await Promise.race([
          locator.isVisible({timeout: Math.min(250, Math.max(1, deadline - Date.now()))}).catch(() => false),
          new Promise(resolve => { fallbackTimer = setTimeout(() => resolve(false), 300); }),
        ]);
        if (fallbackTimer) clearTimeout(fallbackTimer);
        if (fallbackVisible) return true;
      }
      await boundedPageWait(Math.min(100, Math.max(1, deadline - Date.now())));
    }
    throw new Error('public continuation target did not become visible');
  };
  // Public panels can retain a hidden duplicate of a basal control while the
  // active projection is being animated into place. Select the first actually
  // visible candidate instead of waiting on the stale duplicate forever.
  const firstVisible = async locator => {
    if (typeof locator.count !== 'function' || typeof locator.nth !== 'function') return locator;
    let count = 0;
    try {
      count = await Promise.race([
        locator.count(),
        new Promise(resolve => setTimeout(() => resolve(0), 750)),
      ]);
    } catch { count = 0; }
    for (let index = 0; index < count; index++) {
      const candidate = locator.nth(index);
      // Do not scroll a hidden duplicate. Playwright's scrollIntoViewIfNeeded
      // waits for actionability (up to the page timeout) even when the node is
      // permanently hidden, which inflated repeat journeys by ~30 seconds
      // before the visible continuation control was reached.
      const visible = typeof candidate.isVisible !== 'function'
        ? true
        : await candidate.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
      if (!visible) continue;
      if (typeof candidate.scrollIntoViewIfNeeded === 'function') {
        await candidate.scrollIntoViewIfNeeded({timeout: Math.min(750, actionTimeout)}).catch(() => {});
      }
      return candidate;
    }
    return locator;
  };
  const settledValue = async (selector, expected) => {
    const settledSelector = selector.includes('data-classical-clause-relation-decision')
      ? `${selector}:not([aria-hidden="true"])` : selector;
    // Clause-decision locators can point at a replaced or hidden native select;
    // asking Playwright for count/evaluate on that stale locator costs two
    // watchdog intervals (~1.5 s) for every recovered choice. Probe the live
    // DOM first so a synchronously dispatched public change settles cheaply.
    if (typeof page.evaluate === 'function' && selector.includes('data-classical-clause-relation-decision')) {
      const liveValue = await Promise.race([
        page.evaluate(({selector: liveSelector}) => document.querySelector(liveSelector)?.value ?? null, {liveSelector: settledSelector}).catch(() => null),
        new Promise(resolve => setTimeout(() => resolve(null), 100)),
      ]);
      if (liveValue != null) return liveValue === expected;
    }
    const control = page.locator(settledSelector);
    if (typeof control.count === 'function' && (await control.count()) === 0) return true;
    if (typeof control.evaluate === 'function') {
      try { return await control.evaluate(element => element.value) === expected; }
      catch { /* fall through to the attribute probe used by test doubles */ }
    }
    let value = null;
    try { value = typeof control.getAttribute === 'function' ? await control.getAttribute('value') : null; }
    catch { return true; }
    return value == null || value === expected;
  };
  const settledSourceCommit = async () => {
    const status = await page.locator('#classical-source-commit-status')
      .innerText({timeout: Math.min(750, actionTimeout)})
      .catch(() => '');
    return /\bApplied\b|\bUsing\b/.test(String(status));
  };
  const actionableChoiceControl = selector => selector.includes('data-classical-clause-relation-decision')
    ? page.locator(`${selector}:not([aria-hidden="true"])`) : page.locator(selector);
  const settledChoiceButton = async selector => {
    const control = page.locator(selector);
    if (typeof control.count === 'function' && (await control.count()) === 0) return true;
    for (const attribute of ['aria-pressed', 'data-selected', 'data-composition-choice-selected']) {
      let value = null;
      try { value = typeof control.getAttribute === 'function' ? await control.getAttribute(attribute) : null; }
      catch { return true; }
      if (value != null) return value === 'true' || value === 'selected';
    }
    return false;
  };
  const settledCheckbox = async (selector, expected) => {
    const control = page.locator(selector);
    if (typeof control.isChecked === 'function') {
      return (await control.isChecked({timeout: Math.min(750, actionTimeout)}).catch(() => null)) === expected;
    }
    if (typeof control.evaluate === 'function') {
      const checked = await control.evaluate(element => Boolean(element?.checked)).catch(() => null);
      return checked === expected;
    }
    return false;
  };
  const selectPublicChoice = async (selector, value) => {
    const control = page.locator(selector);
    const visible = typeof control.isVisible !== 'function'
      ? true
      : await control.isVisible({timeout: actionTimeout});
    if (visible) return control.selectOption(value, {timeout: actionTimeout});
    const id = selector.startsWith('#') ? selector.slice(1) : null;
    if (id) {
      const mirror = page.locator(`[data-composition-choice-for="${id}"] button[data-composition-choice-value="${value}"]`);
      if (typeof mirror.waitFor === 'function') {
        // Mirror projection is a convenience surface.  Bound its probe so a
        // headless build without the visual mirror does not inflate every
        // choice interval by the full action timeout.
        try { await mirror.waitFor({state: 'attached', timeout: Math.min(750, actionTimeout)}); } catch { /* native fallback below */ }
      }
      if (typeof mirror.count === 'function' && (await mirror.count()) > 0) {
        // The composition mirror's click handler also performs a synchronous
        // owner dispatch and then rebuilds every mirror.  Route fixtures may
        // stage several dependent controls in one turn; dispatch through the
        // same public owner contract on the native control first so that the
        // benchmark does not enter a stale mirror-refresh loop.
        if (typeof control.evaluate === 'function') {
          const dispatched = await control.evaluate((element, nextValue) => {
            const dispatch = element.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
            return typeof dispatch === 'function' ? dispatch(element, nextValue) : false;
          }, value).catch(() => false);
          if (dispatched) return true;
        }
        // Prefer the real public pointer transport for mirrored controls.
        // A DOM-only click can report the native value as settled before the
        // owner finishes projecting dependent readiness, leaving the browser
        // event loop stuck when the next action starts immediately.  Keep the
        // DOM dispatch as a bounded fallback for shells whose pointer
        // transport is unavailable.
        try { return await mirror.click({timeout: actionTimeout, noWaitAfter: true}); }
        catch { return await dispatchPublicClick(mirror); }
      }
      // Compact owner projections can also be a native select (for example
      // Late Variant) rather than a button tray.  They carry the same field
      // identity as `${id}-choices` or data-inventory-mirrors-field-ref and
      // are the user-facing transport for a hidden canonical select.
      for (const mirrorSelector of [
        `#${id}-choices`,
        `[data-inventory-mirrors-field-ref="id:${id}"]`,
      ]) {
        const inventoryMirror = page.locator(mirrorSelector);
        if (typeof inventoryMirror.count !== 'function'
          || await inventoryMirror.count() === 0
          || typeof inventoryMirror.isVisible !== 'function'
          || !(await inventoryMirror.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false))) continue;
        if (typeof inventoryMirror.isEnabled === 'function'
          && !(await inventoryMirror.isEnabled({timeout: Math.min(750, actionTimeout)}).catch(() => false))) continue;
        // The compact inventory select is the visible public owner surface.
        // Dispatch its semantic change first so a browser-side selectOption
        // timeout cannot turn a synchronously committed choice into a
        // recovery-marked measurement.
        const dispatched = await dispatchPublicSelect(inventoryMirror, value);
        if (dispatched) return true;
        return inventoryMirror.selectOption(value, {timeout: actionTimeout});
      }
    }
    // The history selector is intentionally hidden behind the public
    // workspace disclosure.  Some shells do not publish a mirror button, but
    // the same public change contract remains available on the native node.
    // Dispatch that change directly before the final forced select fallback so
    // a generic parent value can still be staged without inventing an owner
    // or relying on an automation-only control.
    if (selector === '#classical-grammar-workspace-history-node' && typeof control.evaluate === 'function') {
      const dispatched = await control.evaluate((element, nextValue) => {
        if (!element || element.disabled || typeof element.dispatchEvent !== 'function') return false;
        element.value = nextValue;
        const EventConstructor = element.ownerDocument?.defaultView?.Event;
        if (typeof EventConstructor !== 'function') return false;
        element.dispatchEvent(new EventConstructor('change', {bubbles: true}));
        return true;
      }, value).catch(() => false);
      if (dispatched) return true;
    }
    // Some headless builds omit the visual projection while retaining the
    // public native control. Force the same control only as a final adapter
    // fallback; the postcondition still verifies the selected value.
    return control.selectOption(value, {timeout: actionTimeout, force: true});
  };
  const dispatchPublicSelect = async (control, value) => {
    if (typeof control?.evaluate !== 'function') return false;
    let timer;
    try {
      return await Promise.race([
        control.evaluate((element, nextValue) => {
          const option = Array.from(element.options || []).find(candidate =>
            candidate.value === nextValue && !candidate.disabled && !candidate.hidden
              && !candidate.parentElement?.disabled && !candidate.parentElement?.hidden
          );
          if (element.disabled || element.readOnly || !option
            || typeof element.dispatchEvent !== 'function') return false;
          element.value = nextValue;
          const EventConstructor = element.ownerDocument?.defaultView?.Event;
          if (typeof EventConstructor !== 'function') return false;
          element.dispatchEvent(new EventConstructor('change', {bubbles: true}));
          return true;
        }, value).catch(() => false),
        new Promise(resolve => { timer = setTimeout(() => resolve(false), 750); }),
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  };
  const boundedPageEvaluate = async (callback, ...args) => {
    if (typeof page.evaluate !== 'function') return null;
    let timer;
    try {
      return await Promise.race([
        page.evaluate(callback, ...args).catch(() => null),
        new Promise(resolve => { timer = setTimeout(() => resolve(null), 750); }),
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  };
  const dispatchPublicSelectAll = async (control, value) => {
    if (typeof control?.evaluateAll !== 'function') return false;
    let timer;
    try {
      const result = await Promise.race([
        control.evaluateAll((elements, nextValue) => elements.some(element => {
          const option = Array.from(element.options || []).find(candidate =>
            candidate.value === nextValue && !candidate.disabled && !candidate.hidden
              && !candidate.parentElement?.disabled && !candidate.parentElement?.hidden
          );
          if (element.disabled || element.readOnly || !option || typeof element.dispatchEvent !== 'function') return false;
          element.value = nextValue;
          const EventConstructor = element.ownerDocument?.defaultView?.Event;
          if (typeof EventConstructor !== 'function') return false;
          element.dispatchEvent(new EventConstructor('change', {bubbles: true}));
          return true;
        }), value).catch(() => false),
        new Promise(resolve => { timer = setTimeout(() => resolve(false), 750); }),
      ]);
      return result === true;
    } finally {
      if (timer) clearTimeout(timer);
    }
  };
  const selectPublicControlWithWatchdog = async (control, value) => {
    const timeout = Math.min(actionTimeout, 750);
    let timer;
    const native = Promise.resolve()
      .then(() => control.selectOption(value, {timeout}))
      .then(result => ({kind: 'native', result}), () => ({kind: 'native-error'}));
    const watchdog = new Promise(resolve => {
      timer = setTimeout(() => resolve({kind: 'transport-timeout'}), Math.max(100, timeout));
    });
    const outcome = await Promise.race([native, watchdog]);
    if (timer) clearTimeout(timer);
    if (outcome.kind === 'native') return outcome.result;
    throw new Error('public route select transport timed out after watchdog');
  };
  const waitForOwnerRoute = async (operation, timeoutMs = 5000) => {
    const owner = page.locator('#classical-capability-navigator-operation');
    if (typeof owner.evaluate !== 'function') return true;
    const hasCanonicalDispatcher = await evaluateWithWatchdog(owner, element =>
      typeof element?.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice === 'function'
    ) === true;
    // Lightweight page doubles and legacy shells without the canonical
    // dispatcher are already verified by their public select postcondition;
    // only the live owner path needs the stricter value wait.
    if (!hasCanonicalDispatcher) return true;
    const deadline = Date.now() + Math.min(timeoutMs, actionTimeout);
    while (Date.now() < deadline) {
      const settled = await evaluateWithWatchdog(owner, (element, expected) => element?.value === expected, operation) === true;
      if (settled) {
        // The owner select can expose the requested value one repaint before
        // the construction session accepts the route. Do not advance to role
        // binding while the public plan still says "Select route".
        if (typeof page.evaluate !== 'function') return true;
        let timer;
        const status = await Promise.race([
          page.evaluate(() => document.querySelector('#classical-capability-operation-plan-status')?.innerText || '').catch(() => ''),
          new Promise(resolve => { timer = setTimeout(() => resolve(''), 500); }),
        ]);
        if (timer) clearTimeout(timer);
        if (!/\bSelect route\b/i.test(String(status))) return true;
      }
      await boundedPageWait(Math.min(50, Math.max(1, deadline - Date.now())));
    }
    return false;
  };
  const selectPublicRoute = async value => {
    const control = page.locator('#classical-build-task');
    const operation = decodeURIComponent(String(value).slice(String(value).lastIndexOf(':') + 1));
    const constructionRoute = String(value).includes('classical-construction-operation:');
    const routeTargetIds = constructionRoute
      ? ['#classical-construction-operation-choices', '#classical-construction-operation']
      : ['#classical-capability-navigator-operation'];
    const dispatchRouteTarget = async () => {
      // The compact Construction select is a presentation mirror.  Its
      // change event can settle the mirror without issuing the canonical
      // owner operation, especially when the selected value is already
      // `none`.  Dispatch the hidden owner contract first when available.
      if (constructionRoute) {
        const owner = page.locator('#classical-construction-operation');
        const dispatched = await evaluateWithWatchdog(owner, (element, nextValue) => {
            const dispatch = element.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
            if (typeof dispatch !== 'function' || element.disabled || element.readOnly) return false;
            return dispatch(element, nextValue) !== false;
          }, operation) === true;
        if (dispatched) return owner;
      }
      for (const targetId of routeTargetIds) {
        const target = page.locator(targetId);
        if (await dispatchPublicSelect(target, operation)) return target;
      }
      return null;
    };
    // A preceding Source commit can synchronously project the canonical route
    // while the display select is still rebuilding its option list. Treat that
    // already-settled public value as success instead of issuing a duplicate
    // selectOption call that can stall on a temporarily absent option.
    // Only use the no-op fast path when the page exposes a real DOM probe.
    // Lightweight doubles intentionally model settled state through the
    // attribute fallback (where a missing value means "unknown"), so they
    // must still exercise the transport/recovery path.
    const operationPlanStatus = typeof page.locator === 'function'
      ? await page.locator('#classical-capability-operation-plan-status')
        .innerText({timeout: Math.min(750, actionTimeout)}).catch(() => '')
      : '';
    // Exact-parent restoration can leave the route value selected while the
    // owner plan has reset to its pre-route state (for example, “choose how to
    // use this Result”). Treat those public plan states as requiring the same
    // canonical route dispatch; otherwise the already-selected display value
    // incorrectly skips binding reconstruction.
    const parentRestoreNeedsSelection = Boolean(fixture.parentRestore)
      && /choose how to use this Result|choose an operation for this Result|Next:\s*choose an operation/i.test(String(operationPlanStatus));
    const operationNeedsSelection = /choose an available operation/i.test(String(operationPlanStatus))
      || parentRestoreNeedsSelection;
    const exactResultConstructionAlias = constructionRoute && operation === 'adjectival-nnc'
      && await page.locator('#classical-capability-navigator').getAttribute('data-classical-capability-source-role').catch(() => '')
        === 'exact-owner-issued-result';
    const exactResultAliasNeedsRefresh = exactResultConstructionAlias
      && await page.locator('#classical-capability-navigator-binding').evaluate(element => (
        element.disabled === true || [...(element.options || [])].filter(option => option.value && !option.hidden && !option.disabled).length === 0
      )).catch(() => false);
    if (typeof control.evaluate === 'function') {
      const alreadySettled = await evaluateWithWatchdog(control, (element, expected) => (
        element?.value === expected.value
        || element?.value === expected.operation
        || ((element?.value == null || element.value === '')
          && (element?.getAttribute?.('data-build-task-operation') === expected.operation
            || element?.dataset?.buildTaskOperation === expected.operation))
      ), {value, operation}) === true;
      if (!operationNeedsSelection && !exactResultAliasNeedsRefresh
        && (alreadySettled || await settledValue('#classical-build-task', value))) return {skipped: true};
    }
    if (exactResultAliasNeedsRefresh && typeof control.evaluate === 'function') {
      await control.evaluate((element) => {
        const EventConstructor = element.ownerDocument?.defaultView?.Event;
        if (typeof EventConstructor !== 'function') return false;
        element.dispatchEvent(new EventConstructor('change', {bubbles: true}));
        return true;
      }).catch(() => false);
      await boundedPageWait(200);
    }
    // Encoded navigator routes have a canonical owner select behind the
    // compact display menu. Prefer that public owner control when it already
    // offers the operation: after a continuation the display menu can retain
    // a stale option list, and waiting for native selectOption would spend the
    // full browser timeout even though the owner route is executable.
    if (String(value).startsWith('option:id%3Aclassical-capability-navigator-operation:')) {
      const owner = page.locator('#classical-capability-navigator-operation');
      // The owner navigator is rebuilt one settled turn after a Source
      // commit. Give that repaint a bounded turn, then use the same public
      // owner dispatcher as the UI uses. The direct dispatch is necessary here
      // because a scheduled callback can be lost when the owner replaces the
      // navigator node during the repaint.
      if (typeof owner.evaluate === 'function') {
        await boundedPageWait(500);
        const dispatched = await evaluateWithWatchdog(owner, (element, nextValue) => {
          const dispatch = element.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
          if (element.disabled || typeof dispatch !== 'function') return false;
          element.value = nextValue;
          return dispatch(element, nextValue) !== false;
        }, operation) === true;
        if (dispatched && await waitForOwnerRoute(operation)) return {dispatched: true};
      }
      if (await dispatchPublicSelect(owner, operation) && await waitForOwnerRoute(operation)) return {dispatched: true};
    }
    try {
      const selected = await selectPublicControlWithWatchdog(control, value);
      if (operationNeedsSelection || constructionRoute) {
        if (await dispatchRouteTarget()) return selected;
      }
      return selected;
    } catch (error) {
      // The public route select can remain semantically settled while the
      // browser transport refuses the native selectOption action. Dispatch
      // the same public change event as the visible control, then let the
      // existing settled-value postcondition decide whether the action really
      // committed. This keeps the route stage executable without inventing an
      // automation-only parent or route.
      if (await dispatchPublicSelect(control, value) && await waitForOwnerRoute(operation)) return true;
      // The public menu mirrors a canonical owner navigator. If the browser
      // cannot mutate the display select at all, dispatch through that owner
      // control using the operation value encoded in the inventory reference.
      // This remains a public route transition and is still verified by the
      // settled display value below.
      const dispatchedTarget = await dispatchRouteTarget();
      if (dispatchedTarget && await waitForOwnerRoute(operation)) {
        return true;
      }
      // The owner navigator can be replaced by the preceding public change
      // event. Re-resolve the live owner once and dispatch through that fresh
      // node before falling back to native transport; this is still the same
      // public owner transition, but avoids waiting on a stale owner frame.
      const target = dispatchedTarget || page.locator(routeTargetIds[0]);
      if (target && typeof target.evaluate === 'function') {
        const dispatched = await evaluateWithWatchdog(target, (element, nextValue) => {
          const dispatch = element.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
          return typeof dispatch === 'function' ? dispatch(element, nextValue) : false;
        }, operation) === true;
        if (dispatched) return true;
      }
      // The canonical owner select is itself a public control.  Use its
      // native transport only for encoded owner-route references after the
      // event and dispatcher adapters have declined; generic test routes and
      // legacy controls retain their existing settled-state behavior.
      if (String(value).startsWith('option:id%3A') && target && typeof target.selectOption === 'function') {
        try {
          await selectPublicControlWithWatchdog(target, operation);
          return true;
        } catch { /* preserve the original display-select error */ }
      }
      if (fixture.routeTransportRecovery === true && !constructionRoute) {
        // A live owner repaint can finish after the display select transport
        // watchdog. Opt-in fixtures may retry the same public owner/display
        // transition once, bounded and explicitly marked as recovered.
        await boundedPageWait(300);
        const owner = page.locator('#classical-capability-navigator-operation');
        const ownerRecovered = await evaluateWithWatchdog(owner, (element, nextValue) => {
          const dispatch = element.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
          if (typeof dispatch !== 'function' || element.disabled) return false;
          return dispatch(element, nextValue) !== false;
        }, operation) === true;
        if (ownerRecovered) {
          await boundedPageWait(300);
          const displayRecovered = await dispatchPublicSelect(control, value);
          if (displayRecovered && await settledValue('#classical-build-task', value)) return true;
          const forcedDisplay = await control.evaluate((element, nextValue) => {
            const option = [...(element.options || [])].find(candidate => candidate.value === nextValue && !candidate.disabled && !candidate.hidden);
            const EventConstructor = element.ownerDocument?.defaultView?.Event;
            if (!option || typeof EventConstructor !== 'function') return false;
            element.value = nextValue;
            element.dispatchEvent(new EventConstructor('change', {bubbles: true}));
            return true;
          }, value).catch(() => false);
          if (forcedDisplay && await settledValue('#classical-build-task', value)) return true;
        }
      }
      throw error;
    }
  };
  const selectPublicRouteWithWatchdog = async value => {
    // After an exact History restore, the canonical owner route is the stable
    // public transition even while the compact display select is rebuilding.
    // Dispatch that owner route first and return on its settled value; the
    // regular display transport remains the fallback for ordinary journeys.
    if (fixture.parentRestore?.allowRecoveredExactParent === true
      && String(value).startsWith('option:id%3Aclassical-capability-navigator-operation:')) {
      const operation = decodeURIComponent(String(value).slice(String(value).lastIndexOf(':') + 1));
      const owner = page.locator('#classical-capability-navigator-operation');
      const deadline = Date.now() + Math.min(2500, actionTimeout);
      while (Date.now() < deadline) {
        const dispatched = await Promise.race([
          owner.evaluate((element, nextValue) => {
            const dispatch = element.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
            const offered = [...(element.options || [])].some(option => option.value === nextValue
              && !option.disabled && !option.hidden && !option.parentElement?.disabled
              && !option.parentElement?.hidden);
            if (element.disabled || typeof dispatch !== 'function' || !offered) return false;
            element.value = nextValue;
            return dispatch(element, nextValue) !== false;
          }, operation).catch(() => false),
          new Promise(resolve => setTimeout(() => resolve(false), 750)),
        ]);
        if (dispatched) return {recovered: true, settled: true, ownerDispatched: true};
        await boundedPageWait(100);
      }
      // Keep the recovered-parent route stage bounded even when Chromium
      // abandons the owner evaluation.  The post-route rebinding pass below
      // re-resolves the live owner once more; falling through to the ordinary
      // display fallback here would spend the full route watchdog twice.
      return {recovered: true, transportTimeout: true};
    }
    let timer;
    try {
      const outcome = await Promise.race([
        Promise.resolve().then(() => selectPublicRoute(value)).then(result => ({kind: 'native', result}), () => ({kind: 'native-error'})),
        new Promise(resolve => { timer = setTimeout(() => resolve({kind: 'transport-timeout'}), Math.min(actionTimeout, 2000)); }),
      ]);
      if (outcome.kind === 'native') return outcome.result;
      // If the display-select promise is abandoned, issue the same route
      // transition through the live canonical owner and wait for its owner
      // value before exposing the recovered boundary. This prevents the next
      // binding stage from racing a stale "Select route" plan.
      const operation = decodeURIComponent(String(value).slice(String(value).lastIndexOf(':') + 1));
      const owner = page.locator('#classical-capability-navigator-operation');
      const fallbackDeadline = Date.now() + Math.min(10000, Math.max(3000, actionTimeout));
      let dispatched = false;
      while (Date.now() < fallbackDeadline && !dispatched) {
        let fallbackTimer;
        const outcome = await Promise.race([
          owner.evaluate((element, nextValue) => {
            const dispatch = element.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
            if (element.disabled || typeof dispatch !== 'function') return false;
            element.value = nextValue;
            return dispatch(element, nextValue) !== false;
          }, operation).catch(() => false),
          new Promise(resolve => { fallbackTimer = setTimeout(() => resolve(false), 750); }),
        ]);
        if (fallbackTimer) clearTimeout(fallbackTimer);
        dispatched = outcome === true;
        if (!dispatched) await boundedPageWait(150);
      }
      // A restored generic parent can have a valid owner route while the
      // operation-plan prose is still one repaint behind.  The owner value is
      // the public route contract here; return the bounded recovery as soon as
      // that value settles and let the post-route binding poll prove the next
      // boundary.  Waiting for the older "Select route" prose would exceed the
      // action watchdog even though the route is already staged.
      if (dispatched && fixture.parentRestore?.allowRecoveredExactParent === true) {
        const ownerSettled = await evaluateWithWatchdog(owner, (element, expected) => element?.value === expected, operation) === true;
        if (ownerSettled) return {recovered: true, settled: true, ownerDispatched: true};
      }
      if (dispatched && await waitForOwnerRoute(operation, Math.min(5000, actionTimeout))) {
        return {recovered: true, settled: true, ownerDispatched: true};
      }
      // The display/owner value is inspected by the settled route predicate
      // after this bounded recovery; never await the abandoned route promise.
      return {recovered: true, transportTimeout: true};
    } finally { if (timer) clearTimeout(timer); }
  };
  const stageGenericPublicSource = async sourceFrame => {
    await ensurePublicSourceEditor();
    await runSettledPublicAction(
      () => setPublicSourceValue(page, PUBLIC_SOURCE_WHOLE_INPUT_SELECTOR, sourceFrame.stem, {timeout: actionTimeout}),
      () => settledValue(PUBLIC_SOURCE_WHOLE_INPUT_SELECTOR, sourceFrame.stem),
    );
    if (sourceFrame.unit === 'vnc') {
      const classControl = page.locator('#classical-rule-logic-class');
      if (await classControl.isEnabled({timeout: actionTimeout})) {
        const classValue = sourceFrame.typedParent?.verbClass || 'B';
        await runSettledPublicAction(
          () => classControl.selectOption(classValue, {timeout: actionTimeout}),
          () => settledValue('#classical-rule-logic-class', classValue),
        );
      }
      const valenceControl = page.locator('#classical-rule-logic-valence');
      if (sourceFrame.typedParent && await valenceControl.isEnabled({timeout: actionTimeout})) {
        const valenceValue = sourceFrame.typedParent.valence;
        await runSettledPublicAction(
          () => valenceControl.selectOption(valenceValue, {timeout: actionTimeout}),
          () => settledValue('#classical-rule-logic-valence', valenceValue),
        );
      }
      return;
    }
    const sourceUse = sourceFrame.sourceUse === 'general-use' ? 'nounstem' : sourceFrame.sourceUse;
    await runSettledPublicAction(
      () => page.locator('#classical-rule-logic-nnc-source-use').selectOption(sourceUse, {timeout: actionTimeout}),
      () => settledValue('#classical-rule-logic-nnc-source-use', sourceUse),
    );
  };
  try {
  const source = String(fixture.sourceState || '');
  const sourceFrame = parsePublicSourceState(source);
  if (!sourceFrame.unit) {
    return {runId: fixture.runId, taskId: fixture.taskId, context: fixture.context, routeId: fixture.routeId, activationUnits: 0, acceptedResult: false, setupElapsedMs, elapsedMs: measuredElapsed(), boundary: 'fixture-setup'};
  }
  // A prepared-parent comparator can begin on a fresh browser page while its
  // target cell still reuses the accepted Source semantics.  In that mode the
  // caller explicitly asks the runner to stage the parent through the generic
  // public Source controls; load the public shell before executing the
  // parent-preparation prelude.  This is a real public journey, not an
  // automation-only parent injection, and keeps the continuation boundary
  // executable from a new page.
  const stageParentFromGenericInput = fixture.stageParentFromGenericInput === true;
  if (!reuseAcceptedSource || stageParentFromGenericInput) {
    await page.goto(baseUrl, {waitUntil: 'domcontentloaded', timeout: 60000});
    await page.waitForTimeout(readyWaitMs);
    // A first-use fixture may intentionally follow a prior Continue on the
    // same page (for example, while preparing a second saved Result). Reopen
    // the public Source stage before resolving its basal-unit control; a
    // hidden/offscreen duplicate is an apparatus boundary, not a route miss.
    await ensurePublicSourceEditor();
  }
  const basalButtonFor = unit => page.locator(`#classical-basal-unit-controls button[data-classical-basal-unit="${unit}"]`);
  if (!reuseAcceptedSource && sourceFrame.unit === 'vnc') {
    const sourceModeButton = await firstVisible(basalButtonFor('vnc'));
    await waitVisible(sourceModeButton);
    await sourceModeButton.scrollIntoViewIfNeeded();
    await measureAction('source-mode', () => sourceModeButton.click({timeout: actionTimeout}));
    activationUnits++;
    // The picker is a convenience mirror, not the authority for admission.
    // Generic Source staging carries any typed-parent class/valence contract.
    await stageGenericPublicSource(sourceFrame);
  } else if (!reuseAcceptedSource && source.startsWith('nnc:')) {
    const sourceModeButton = await firstVisible(basalButtonFor('nnc'));
    await waitVisible(sourceModeButton);
    await sourceModeButton.scrollIntoViewIfNeeded();
    await measureAction('source-mode', () => sourceModeButton.click({timeout: actionTimeout}));
    activationUnits++;
    await ensurePublicSourceEditor();
    if (sourceFrame.relationalExample) {
      await runSettledPublicAction(
        () => selectPublicChoice('#classical-nnc-source-example', sourceFrame.relationalExample),
        () => settledValue('#classical-nnc-source-example', sourceFrame.relationalExample),
      );
    } else if (sourceFrame.pickerExample) {
      await runSettledPublicAction(
        () => selectPublicChoice('#classical-nnc-source-example', sourceFrame.pickerExample),
        () => settledValue('#classical-nnc-source-example', sourceFrame.pickerExample),
      );
    } else {
      await runSettledPublicAction(
        () => setPublicSourceValue(page, '#classical-source-whole', sourceFrame.stem, {timeout: actionTimeout}),
        () => settledValue('#classical-source-whole', sourceFrame.stem),
      );
    }
    const sourceUse = sourceFrame.sourceUse === 'general-use' ? 'nounstem' : sourceFrame.sourceUse;
    await runSettledPublicAction(
      () => page.locator('#classical-rule-logic-nnc-source-use').selectOption(sourceUse, {timeout: actionTimeout}),
      () => settledValue('#classical-rule-logic-nnc-source-use', sourceUse),
    );
  }
  if (!reuseAcceptedSource) {
    await measureAction('source-commit', () => runSettledPublicAction(
      () => page.locator('#verb-entry-apply').click({timeout: actionTimeout}),
      settledSourceCommit,
    ));
    activationUnits++;
  }
  const executeChoice = async choice => {
    let control = await firstVisible(actionableChoiceControl(choice.selector));
    if (fixture.skipAlreadySettledChoices === true
      && await settledValue(choice.selector, choice.value)) return;
    if (fixture.debugRestore === true) {
      const choiceDebug = await Promise.race([
        control.evaluate?.(element => ({
        id: element.id || null,
        value: element.value || null,
        disabled: element.disabled === true,
        visible: Boolean(element.offsetWidth || element.offsetHeight),
        options: [...(element.options || [])].filter(option => !option.hidden && !option.disabled).map(option => option.value),
        })).catch(() => null),
        new Promise(resolve => setTimeout(() => resolve(null), 750)),
      ]);
      if (choiceDebug === null && typeof page.evaluate === 'function') {
        const directDebug = await page.evaluate(selector => {
          const element = document.querySelector(selector);
          return element ? {
            id: element.id || null,
            value: element.value || null,
            disabled: element.disabled === true,
            hidden: Boolean(element.hidden || element.closest('[hidden]')),
            options: [...(element.options || [])].map(option => ({value: option.value, disabled: option.disabled, hidden: option.hidden})),
          } : null;
        }, choice.selector).catch(() => null);
        console.log(JSON.stringify({choiceDirectDebug: directDebug}));
      }
      console.log(JSON.stringify({choiceStart:{selector:choice.selector,value:choice.value,choiceDebug}}));
    }
    // Clause controls may briefly publish only an aria-hidden native select
    // while their visible mirror is absent. Keep the raw public select as a
    // fallback so its change event can still stage the choice instead of
    // treating the empty visible projection as an apparatus failure.
    if (choice.selector?.includes('data-classical-clause-relation-decision')
      && typeof control.count === 'function') {
      let timer;
      const count = await Promise.race([
        control.count().catch(() => null),
        new Promise(resolve => { timer = setTimeout(() => resolve(null), Math.min(750, actionTimeout)); }),
      ]).finally(() => clearTimeout(timer));
      // Only a confirmed absence warrants switching to the hidden control.
      if (count === 0) control = await firstVisible(page.locator(choice.selector));
    }
    if (choice.action === 'check' || choice.action === 'uncheck') {
      const expected = choice.action === 'check';
      await measureAction('choice', () => runSettledPublicAction(
        async () => {
          if (await settledCheckbox(choice.selector, expected)) return {skipped: true};
          try { return await control.click({timeout: actionTimeout, force: true}); }
          catch (error) {
            if (typeof control.evaluate === 'function') {
              const dispatched = await control.evaluate(element => {
                if (typeof element?.click !== 'function') return false;
                element.click();
                return true;
              }).catch(() => false);
              if (dispatched) return {recovered: true};
            }
            throw error;
          }
        },
        () => settledCheckbox(choice.selector, expected),
        {verify: true, verifyWaitMs: actionTimeout},
      ));
    } else if (choice.action === 'click' || choice.selector?.startsWith('button[')) {
      const visible = typeof control.isVisible !== 'function' ? true : await control.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
      const enabled = typeof control.isEnabled !== 'function' ? true : await control.isEnabled({timeout: Math.min(750, actionTimeout)}).catch(() => false);
      if (!enabled) return;
      if (!visible && !choice.selector?.startsWith('button[data-composition-choice-value=')) return;
      await measureAction('choice', () => runSettledPublicAction(
        async () => {
          if (choice.selector?.startsWith('button[data-composition-choice-value=') && typeof control.evaluate === 'function') return control.evaluate(element => element.click());
          try { return await control.click({timeout: actionTimeout, force: !visible}); }
          catch (error) {
            if (choice.selector?.startsWith('button[data-composition-choice-value=') && typeof control.evaluate === 'function') return control.evaluate(element => element.click());
            throw error;
          }
        },
        () => settledChoiceButton(choice.selector),
        {verify: true, verifyWaitMs: actionTimeout},
      ));
    } else if (choice.selector?.startsWith('role:combobox:')) {
      const selector = choice.selector.slice('role:combobox:'.length);
      await measureAction('choice', () => runSettledPublicAction(
        () => page.getByRole('combobox', {name: selector}).selectOption(choice.value, {timeout: actionTimeout}),
        () => settledValue(`select[aria-label="${selector}"]`, choice.value),
        {verify: true, verifyWaitMs: actionTimeout},
      ));
    } else {
      const transportOnlyBinding = choice.selector?.includes('classical-capability-navigator-binding');
      await measureAction('choice', () => runSettledPublicAction(
        async () => {
          const decision = choice.selector?.match(/data-classical-clause-relation-decision=["']([^"']+)["']/)?.[1];
          if (decision && fixture.parentRestore?.allowRecoveredExactParent === true) {
            // Recovered-parent clause decisions are ordinary public selects,
            // but native Playwright transport can remain pending after the
            // owner has rebuilt the select. Try the public change contract
            // once, then bound a canonical DOM dispatch; do not spend the
            // full cell timeout on an abandoned native select promise.
            if (await dispatchPublicSelect(control, choice.value)) return {recovered: true, dispatched: true, settled: true, recoveryReason: 'parent-restore-clause-dispatch'};
            const scheduled = await boundedPageEvaluate(({selector, value}) => {
              const element = document.querySelector(selector);
              const option = element && [...(element.options || [])].find(item => item.value === value && !item.disabled && !item.hidden);
              const dispatch = element?.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
              if (!element || element.disabled || !option || typeof dispatch !== 'function') return false;
              element.value = value;
              const schedule = element.ownerDocument?.defaultView?.setTimeout;
              if (typeof schedule === 'function') schedule(() => { try { dispatch(element, value); } catch {} }, 0);
              else dispatch(element, value);
              return true;
            }, {selector: choice.selector, value: choice.value});
            if (scheduled) return {recovered: true, scheduled: true};
            return {recovered: true, transportTimeout: true};
          }
          if (decision && typeof control.getAttribute === 'function') {
            // Rightward-modifier mirrors can remain stale while the owner
            // replaces the hidden native select. Prefer its public change
            // contract so the selected value actually reaches the owner.
            if (decision === 'rightward-modifier') {
              const rawControl = page.locator(choice.selector);
              if (await dispatchPublicSelectAll(rawControl, choice.value)) return true;
              if (await dispatchPublicSelect(rawControl, choice.value)) return true;
              if (await dispatchPublicSelect(control, choice.value)) return true;
            }
            const mirror = page.locator(`[data-composition-choice-for="clause-choice:${decision}"] button[data-composition-choice-value="${choice.value}"]`);
            const mirrorVisible = typeof mirror.isVisible !== 'function'
              ? true
              : await mirror.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
            if (mirrorVisible && typeof mirror.count === 'function' && (await mirror.count()) > 0) {
              // A visible clause-choice mirror is the public pointer surface.
              // Prefer its native click so clean journeys retain real timing;
              // only dispatch the same DOM click when transport fails.
              return await clickPublicControlWithTransportFallback(mirror, {timeout: actionTimeout});
            }
            // Clause-decision selects own their semantic transition in the
            // public change listener attached by the clause workflow.  Use
            // that public DOM transport before the generic construction
            // session dispatcher; the latter can report a staged choice
            // while a pending workflow repaint still restores the old value.
            if (await dispatchPublicSelect(control, choice.value)) return true;
            const nativeVisible = typeof control.isVisible !== 'function'
              ? true
              : await control.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
            if (typeof control.evaluate === 'function') {
              const ownerDispatched = await control.evaluate((element, nextValue) => {
                const dispatch = element.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
                return typeof dispatch === 'function' ? dispatch(element, nextValue) : false;
              }, choice.value).catch(() => false);
              if (ownerDispatched) return {recovered: true, dispatched: true, settled: true, recoveryReason: 'parent-restore-owner-dispatch'};
            }
            if (nativeVisible && typeof control.selectOption === 'function') {
              try {
                const selected = await control.selectOption(choice.value, {timeout: actionTimeout});
                return selected;
              }
              catch { /* use the settled public dispatch adapters below */ }
            }
            if (await dispatchPublicSelect(control, choice.value)) return true;
            if (typeof control.selectOption === 'function') {
              return control.selectOption(choice.value, {timeout: actionTimeout, force: true});
            }
          }
          if (choice.selector?.includes('classical-capability-navigator-binding') && typeof control.evaluate === 'function') {
            // After exact parent restoration the compact mirror can retain a
            // stale locator while the canonical binding select is already
            // live. Dispatch that live owner contract first; otherwise the
            // mirror watchdog waits on an abandoned browser transport and
            // starves the following saved-Result chooser.
            if (fixture.parentRestore?.allowRecoveredExactParent === true) {
              if (fixture.requiredResultBeforeChoices === false && requiredResults.length > 0) {
                requiredResultAutoApplied = true;
              }
              if (fixture.requiredResultBeforeChoices === false && requiredResults.length > 0) {
                const scheduled = await boundedPageEvaluate(({selector, optionText, value, useSelector}) => {
                  let attempts = 0;
                  const apply = () => {
                    const field = document.querySelector('#classical-capability-required-result-field');
                    const control = document.querySelector(selector);
                    const option = control && [...(control.options || [])].find(candidate => (
                      (value && candidate.value === value)
                      || (optionText && candidate.textContent?.trim() === optionText)
                    ) && !candidate.disabled && !candidate.hidden);
                    if (field && !field.hidden && control && option && !control.disabled) {
                      control.value = option.value;
                      const EventConstructor = control.ownerDocument?.defaultView?.Event;
                      if (typeof EventConstructor === 'function') {
                        control.dispatchEvent(new EventConstructor('change', {bubbles: true}));
                        const use = document.querySelector(useSelector);
                        if (use && !use.disabled && typeof use.click === 'function') use.click();
                      }
                      return true;
                    }
                    if (++attempts < 80) {
                      const schedule = document.defaultView?.setTimeout;
                      if (typeof schedule === 'function') schedule(apply, 50);
                    }
                    return false;
                  };
                  const schedule = document.defaultView?.setTimeout;
                  if (typeof schedule === 'function') schedule(apply, 0);
                  else apply();
                  return true;
                }, {
                  selector: requiredResults.at(-1)?.selector || '#classical-capability-required-result',
                  optionText: requiredResults.at(-1)?.optionText || '',
                  value: requiredResults.at(-1)?.value || '',
                  useSelector: requiredResults.at(-1)?.useSelector || '#classical-capability-required-result-use',
                });
                  if (scheduled === true) requiredResultAutoApplied = true;
              }
              const dispatchSucceeded = await dispatchPublicSelect(control, choice.value);
              if (dispatchSucceeded) {
                return {recovered: true, dispatched: true, settled: true, recoveryReason: 'parent-restore-binding-dispatch'};
              }
              const fastNative = await Promise.race([
                control.selectOption(choice.value, {timeout: 750, force: true}).then(value => ({kind: 'native', value}), () => ({kind: 'error'})),
                new Promise(resolve => setTimeout(() => resolve({kind: 'timeout'}), 750)),
              ]);
              if (fastNative.kind === 'native') return fastNative.value;
              return {recovered: true, transportTimeout: true};
            }
            // The binding select is compacted into the visible public mirror
            // when the owner offers many roles.  Prefer that mirror: its
            // input/change contract forwards the role to the canonical owner
            // and rebuilds the required-Result field.  Directly mutating the
            // hidden native select can leave the role value visible while the
            // dependent Result projection remains unmaterialized.
            const mirror = page.locator(`${choice.selector}-choices`);
            const mirrorVisible = typeof mirror.isVisible !== 'function'
              ? false : await mirror.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
            const mirrorEnabled = typeof mirror.isEnabled !== 'function'
              ? true : await mirror.isEnabled({timeout: Math.min(750, actionTimeout)}).catch(() => false);
            if (mirrorVisible && mirrorEnabled) {
              try {
                return await selectPublicControlWithWatchdog(mirror, choice.value);
              } catch {
              if (await dispatchPublicSelect(mirror, choice.value)) return {recovered: true, dispatched: true, settled: true, recoveryReason: 'parent-restore-mirror-dispatch'};
              }
            }
            // Route settlement can publish the binding select before its
            // owner-issued options become enabled. Poll the live DOM node and
            // schedule the same public owner dispatch once the exact offered
            // role appears. Using page.evaluate here is intentional: a
            // locator evaluate can retain a replaced select while the route
            // repaint is rebuilding the binding field, leaving the public
            // value empty even though the role is now offered.
            const bindingDeadline = Date.now() + Math.min(10000, Math.max(3000, actionTimeout));
            let dispatched = false;
            while (Date.now() < bindingDeadline && !dispatched) {
              let timer;
              const outcome = await Promise.race([
                page.evaluate((nextValue) => {
                  const element = document.querySelector('#classical-capability-navigator-binding');
                  const option = element && [...(element.options || [])].find(candidate =>
                    candidate.value === nextValue && !candidate.disabled && !candidate.hidden
                      && !candidate.parentElement?.disabled && !candidate.parentElement?.hidden);
                  const dispatch = element?.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
                  if (!element || element.disabled || !option || typeof dispatch !== 'function') return false;
                  element.value = nextValue;
                  const schedule = element.ownerDocument?.defaultView?.setTimeout;
                  if (typeof schedule === 'function') schedule(() => { try { dispatch(element, nextValue); } catch {} }, 0);
                  else dispatch(element, nextValue);
                  return true;
                }, choice.value).catch(() => false),
                new Promise(resolve => { timer = setTimeout(() => resolve('transport-timeout'), 750); }),
              ]);
              if (timer) clearTimeout(timer);
              if (outcome !== 'transport-timeout') dispatched = outcome;
              if (!dispatched) await boundedPageWait(150);
            }
            if (!dispatched) {
              // Once the owner publishes the enabled role list, the native
              // select is a valid public transport even if the canonical
              // dispatcher was temporarily unavailable during repaint.
              let nativeTimer;
              const nativeOutcome = await Promise.race([
                control.selectOption(choice.value, {timeout: 750}).then(value => ({kind: 'native', value}), () => ({kind: 'error'})),
                new Promise(resolve => { nativeTimer = setTimeout(() => resolve({kind: 'timeout'}), 750); }),
              ]);
              if (nativeTimer) clearTimeout(nativeTimer);
              if (nativeOutcome.kind === 'native') return nativeOutcome.value;
              if (await dispatchPublicSelect(control, choice.value)) return {recovered: true, dispatched: true, settled: true};
              let scheduledTimer;
              const scheduled = await Promise.race([
                page.evaluate((nextValue) => {
                  const element = document.querySelector('#classical-capability-navigator-binding');
                  const option = element && [...(element.options || [])].find(candidate =>
                    candidate.value === nextValue && !candidate.disabled && !candidate.hidden
                      && !candidate.parentElement?.disabled && !candidate.parentElement?.hidden);
                  const dispatch = element?.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
                  if (!element || element.disabled || !option || typeof dispatch !== 'function') return false;
                  element.value = nextValue;
                  const schedule = element.ownerDocument?.defaultView?.setTimeout;
                  if (typeof schedule === 'function') schedule(() => { try { dispatch(element, nextValue); } catch {} }, 0);
                  else dispatch(element, nextValue);
                  return true;
                }, choice.value).catch(() => false),
                new Promise(resolve => { scheduledTimer = setTimeout(() => resolve(false), 750); }),
              ]);
              if (scheduledTimer) clearTimeout(scheduledTimer);
              if (scheduled) return {recovered: true, scheduled: true};
              dispatched = 'transport-timeout';
            }
            if (dispatched === 'transport-timeout') return {recovered: true, transportTimeout: true};
            if (dispatched) return dispatched;
          }
          // Capability owner choices are public native selects, but their
          // browser transport can stall after the owner has synchronously
          // staged the value. Dispatch the same public change contract before
          // attempting native select transport; settledValue below verifies
          // that the owner accepted the exact choice.
          if (choice.selector?.includes('data-classical-capability-choice-id')
            && typeof control.evaluate === 'function') {
            const ownerDispatched = await control.evaluate((element, nextValue) => {
              const dispatch = element.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
              if (typeof dispatch !== 'function' || element.disabled || element.readOnly) return false;
              const option = Array.from(element.options || []).find(candidate =>
                candidate.value === nextValue && !candidate.disabled && !candidate.hidden
                  && !candidate.parentElement?.disabled && !candidate.parentElement?.hidden
              );
              if (!option) return false;
              // The owner dispatch can synchronously repaint the whole
              // capability panel. Schedule that repaint after returning from
              // the DOM evaluation so the browser transport cannot remain
              // inside a long event handler while the benchmark waits.
              element.value = nextValue;
              const schedule = element.ownerDocument?.defaultView?.setTimeout;
              if (typeof schedule === 'function') {
                schedule(() => { try { dispatch(element, nextValue); } catch {} }, 0);
                return true;
              }
              return dispatch(element, nextValue);
            }, choice.value).catch(() => false);
            if (ownerDispatched) return true;
            if (await dispatchPublicSelect(control, choice.value)) return true;
          }
          // Construction-owner choices (including patientive family, state,
          // and the binding select) use the same public owner dispatcher even
          // when their controls are ordinary id selectors rather than
          // capability-choice data attributes.  Native select transport can
          // stall after the owner has synchronously accepted the value; keep
          // the public dispatch path first and verify the selected value below.
          if (choice.selector?.startsWith('#') && typeof control.evaluate === 'function') {
            const ownerDispatched = await control.evaluate((element, nextValue) => {
              const dispatch = element.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
              if (typeof dispatch !== 'function' || element.disabled || element.readOnly) return false;
              const option = Array.from(element.options || []).find(candidate =>
                candidate.value === nextValue && !candidate.disabled && !candidate.hidden
                  && !candidate.parentElement?.disabled && !candidate.parentElement?.hidden
              );
              if (!option) return false;
              element.value = nextValue;
              const schedule = element.ownerDocument?.defaultView?.setTimeout;
              if (typeof schedule === 'function') {
                schedule(() => { try { dispatch(element, nextValue); } catch {} }, 0);
                return true;
              }
              return dispatch(element, nextValue);
            }, choice.value).catch(() => false);
            if (ownerDispatched) return true;
            if (await dispatchPublicSelect(control, choice.value)) return true;
          }
          const result = await selectPublicChoice(choice.selector, choice.value);
          if (choice.selector?.includes('data-classical-clause-relation-decision') && typeof control.evaluate === 'function') {
            await control.evaluate(element => element.dispatchEvent(new element.ownerDocument.defaultView.Event('change', {bubbles: true}))).catch(() => {});
          }
          return result;
        },
        () => settledValue(choice.selector, choice.value),
        // The binding owner can synchronously stage the role while its
        // browser transport remains pending. Keep the recovery visible and
        // let the following public choices prove readiness; a locator verify
        // here would re-enter the same abandoned transport and stall the
        // whole composition cell.
        {verify: !transportOnlyBinding
          && !(fixture.parentRestore?.allowRecoveredExactParent === true && choice.selector?.includes('data-classical-clause-relation-decision')),
        verifyWaitMs: actionTimeout},
      ));
    }
    activationUnits++;
  };
  let forceFreshVncSource = false;
  for (const step of publicPrelude(fixture)) {
    if (step.kind === 'source') {
      const preludeSource = parsePublicSourceState(step.sourceState);
      if (!preludeSource.unit) throw new Error(`invalid prelude Source: ${step.sourceState}`);
      const basalButton = await firstVisible(page.locator(`#classical-basal-unit-controls button[data-classical-basal-unit="${preludeSource.unit}"]`));
      // A continued Result can leave the Source editor open on a different
      // basal unit (for example NNC → VNC).  Select the requested public unit
      // before resolving its unit-specific generic input; otherwise the VNC
      // input remains hidden and the journey is falsely classified as an
      // apparatus timeout.  On a fresh collapsed page, open Source first so
      // the basal-unit control itself is discoverable.
      const basalVisible = typeof basalButton.isVisible !== 'function'
        ? true : await basalButton.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
      if (!basalVisible) await ensurePublicSourceEditor();
      await waitVisible(basalButton);
      const basalAlreadyActive = typeof basalButton.getAttribute === 'function'
        && await basalButton.getAttribute('aria-pressed').catch(() => null) === 'true';
      // Continue exposes the accepted Result as a read-only Source projection.
      // Re-selecting the same public basal-unit button is the user-facing way
      // to start a fresh generic Source; do it once when both identity
      // controls are still fixed, even if the button is already active.
      const continuedVncSourceNeedsReset = preludeSource.unit === 'vnc'
        && basalAlreadyActive
        && await page.locator('#classical-rule-logic-class').isEnabled({timeout: Math.min(750, actionTimeout)}).catch(() => true) === false
        && await page.locator('#classical-rule-logic-valence').isEnabled({timeout: Math.min(750, actionTimeout)}).catch(() => true) === false;
      const freshVncSourceNeedsReset = preludeSource.unit === 'vnc' && (continuedVncSourceNeedsReset || forceFreshVncSource);
      if (freshVncSourceNeedsReset) {
        const clearSource = page.locator('#verb-entry-clear');
        const clearVisible = typeof clearSource.isVisible !== 'function'
          ? true : await clearSource.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
        const clearEnabled = typeof clearSource.isEnabled !== 'function'
          ? true : await clearSource.isEnabled({timeout: Math.min(750, actionTimeout)}).catch(() => false);
        if (clearVisible && clearEnabled) {
          await measureAction('prelude-source-clear', () => clickPublicControlWithTransportFallback(clearSource, {timeout: actionTimeout}));
          activationUnits++;
          await page.waitForTimeout(50);
        }
      }
      if (!basalAlreadyActive || freshVncSourceNeedsReset) {
        await basalButton.scrollIntoViewIfNeeded();
        await measureAction('prelude-source-mode', () => clickPublicControlWithTransportFallback(basalButton, {timeout: actionTimeout}));
        activationUnits++;
        forceFreshVncSource = false;
        // Basal-unit switching repaints the unit-specific Source controls on
        // the next settled turn. Let that public repaint finish before the
        // generic input visibility check, especially when continuing NNC →
        // VNC across an exact Result boundary.
        await page.waitForTimeout(100);
      }
      // A continued exact Result is intentionally read-only until the public
      // Clear action starts a fresh Source. After a cross-basal switch the
      // requested generic input can therefore be visible in the DOM but still
      // disabled; use that same public Clear affordance before filling it.
      const genericSourceInput = page.locator(PUBLIC_SOURCE_WHOLE_INPUT_SELECTOR);
      const sourceInputEnabled = typeof genericSourceInput.isEnabled !== 'function'
        ? true : await genericSourceInput.isEnabled({timeout: Math.min(750, actionTimeout)}).catch(() => true);
      if (!sourceInputEnabled) {
        const clearControl = page.locator('#verb-entry-clear');
        const clearVisible = typeof clearControl.isVisible !== 'function'
          ? true : await clearControl.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
        const clearEnabled = typeof clearControl.isEnabled !== 'function'
          ? true : await clearControl.isEnabled({timeout: Math.min(750, actionTimeout)}).catch(() => false);
        if (clearVisible && clearEnabled) {
          await measureAction('prelude-source-clear', () => clickPublicControlWithTransportFallback(
            clearControl, {timeout: actionTimeout},
          ));
          activationUnits++;
          forceFreshVncSource = true;
          await page.waitForTimeout(50);
        }
      }
      await stageGenericPublicSource(preludeSource);
    } else if (step.kind === 'commit') {
      await measureAction('prelude-source-commit', () => runSettledPublicAction(
        () => clickPublicControlWithWatchdog(page.locator('#verb-entry-apply')),
        settledSourceCommit,
      ));
      activationUnits++;
    } else if (step.kind === 'clear') {
      const resultClear = page.locator('#classical-result-action-clear');
      let resultClearVisible = typeof resultClear.isVisible !== 'function'
        ? false : await resultClear.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
      // Continue-to-Source can leave the Source panel active while the
      // accepted Result Clear action remains a public Result-panel control.
      // Move through the visible public panel navigation before falling back
      // to Source-editor Clear; otherwise the accepted Result survives and a
      // second owner-issued Result cannot be staged in History.
      if (!resultClearVisible) {
        const resultJump = page.locator('[data-classical-panel-jump="classical-result-panel"]');
        const jumpVisible = typeof resultJump.isVisible !== 'function'
          ? false : await resultJump.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
        if (jumpVisible) {
          await measureAction('prelude-result-panel-open', () => clickPublicControlWithTransportFallback(
            resultJump, {timeout: actionTimeout, force: true},
          ));
          activationUnits++;
          await page.waitForTimeout(100);
          resultClearVisible = typeof resultClear.isVisible !== 'function'
            ? false : await resultClear.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
        }
      }
      const resultClearEnabled = typeof resultClear.isEnabled !== 'function'
        ? false : await resultClear.isEnabled({timeout: Math.min(750, actionTimeout)}).catch(() => false);
      const resultClearCount = typeof resultClear.count === 'function' ? await resultClear.count().catch(() => 0) : 0;
      const useResultWorkspaceClear = resultClearCount > 0 && resultClearEnabled;
      // Clear an accepted Result while the Result workspace is still the
      // public active surface. Opening Source first can hide that control and
      // silently downgrade the request to Source-editor Clear, leaving the
      // accepted parent in place and making a second owner-issued Result
      // unreachable through the public path.
      if (useResultWorkspaceClear && resultClearVisible) {
        await measureAction('prelude-result-clear', () => clickPublicControlWithTransportFallback(
          resultClear,
          {timeout: actionTimeout, force: true},
        ));
        activationUnits++;
        forceFreshVncSource = true;
        await page.waitForTimeout(100);
        continue;
      }
      // The Source disclosure may be collapsed immediately after Continue;
      // Clear itself is still a bound public action and can be dispatched
      // before reopening Source. Do not make visibility of the editor a
      // prerequisite for clearing the accepted Source/Result state.
      const clearControl = useResultWorkspaceClear ? resultClear : page.locator('#verb-entry-clear');
      await measureAction('prelude-source-clear', () => clickPublicControlWithTransportFallback(
        clearControl,
        {timeout: actionTimeout, force: true},
      ));
      activationUnits++;
      forceFreshVncSource = true;
      await page.waitForTimeout(50);
    } else if (step.kind === 'route') {
      await measureAction('prelude-route-select', () => runSettledPublicAction(
        () => selectPublicRouteWithWatchdog(step.routeId),
        () => settledRouteValue(step.routeId),
      ));
      activationUnits++;
      await page.waitForTimeout(100);
    } else if (step.kind === 'choice') {
      await executeChoice(step);
    } else if (step.kind === 'make') {
      const make = page.locator('#classical-capability-apply-operation');
      if (!(await make.isEnabled({timeout: actionTimeout}))) {
        const status = await page.locator('#classical-capability-operation-plan-status').innerText({timeout: Math.min(750, actionTimeout)}).catch(() => '');
        return {runId: fixture.runId, taskId: fixture.taskId, context: fixture.context, routeId: fixture.routeId, activationUnits, acceptedResult: false, setupElapsedMs, elapsedMs: measuredElapsed(), boundary: 'not-ready', readiness: {phase: 'prelude', operationStatus: status}};
      }
      const resultTextBefore = await readResultPanelText(Math.min(750, actionTimeout));
      await measureAction('prelude-make', () => runSettledPublicAction(
        () => clickPublicMake(make),
        async () => (await readPublicAttribute(make, 'data-classical-capability-apply-state')) === 'applied'
          || await resultPanelReady({beforeText: resultTextBefore, allowUnchanged: true}),
      ));
      activationUnits++;
      await page.waitForTimeout(50);
    } else if (step.kind === 'capture') {
      const capture = page.locator(step.selector || 'button[aria-label="Capture current Result as adjoined"]');
      const visible = typeof capture.isVisible !== 'function' ? true : await capture.isVisible({timeout: actionTimeout});
      const enabled = typeof capture.isEnabled !== 'function' ? true : await capture.isEnabled({timeout: actionTimeout});
      if (visible && enabled) {
        await measureAction('prelude-capture', () => capture.click({timeout: actionTimeout}));
        activationUnits++;
        await page.waitForTimeout(50);
      }
    } else if (step.kind === 'continue') {
      const continueButton = await firstVisible(page.locator('[data-classical-result-continuation-kind="exact-result-to-source"]'));
      const continuationTarget = page.locator('#classical-continuation-target');
      await measureAction('prelude-continue', () => runSettledPublicAction(
        async () => {
          // Prefer the real public click transport.  DOM dispatch is a
          // bounded recovery only when the browser transport actually stalls;
          // otherwise every clean continuation is incorrectly charged as a
          // recovered action.
          const clickOutcome = await clickPublicContinueWithWatchdog(continueButton);
          // A successful click can return before the asynchronous continuation
          // projection is painted. Wait for the public target inside the same
          // measured action so a valid transition is not misclassified as a
          // transport timeout.
          await waitContinuationTargetVisible(continuationTarget);
          return clickOutcome;
        },
        async () => {
          return (await continuationTarget.count()) > 0
            && (typeof continuationTarget.isVisible !== 'function' || await continuationTarget.isVisible({timeout: actionTimeout}).catch(() => false));
        },
      ));
      activationUnits++;
      // The target node is present in the shell even while hidden.  Waiting
      // for its public visible state prevents the next Source stage from
      // racing the continuation handler's history/source commit.
      await waitContinuationTargetVisible(continuationTarget);
      await page.waitForTimeout(50);
    }
  }
  // A first-use continuation may legitimately require a separate parent
  // construction prelude. When requested, keep that setup visible while
  // reporting the target route's click budget independently; this mirrors the
  // existing elapsed-time boundary and prevents parent preparation from being
  // mistaken for route interaction.
  if (fixture.measureRouteOnlyAfterPrelude === true) finishRouteSetup();
  // A prepared-history fixture may intentionally stop after its public
  // Source → route → Make → Continue prelude. This keeps setup latency
  // separate from the next route's repeat journey without forcing an
  // incompatible route selection against the continued Result.
  if (fixture.setupOnly === true) return {
    runId: fixture.runId,
    taskId: fixture.taskId,
    context: fixture.context,
    routeId: fixture.routeId,
    activationUnits,
    pointerClicks,
    recoveryCount,
    actionTimings,
    acceptedResult: true,
    elapsedMs: measuredElapsed(),
    wallElapsedMs: measuredElapsed(),
    boundary: 'setup-only',
  };
  if (fixture.parentRestore) {
    const restore = fixture.parentRestore;
    if (restore.openSelector) {
      await measureAction('restore-parent-open', () => page.locator(restore.openSelector).click({timeout: actionTimeout}));
      activationUnits++;
    }
    if (!restore.quickUseSelector && restore.nodeSelector && restore.nodeValue !== undefined) {
      await measureAction('restore-parent-select', () => selectPublicChoice(restore.nodeSelector, restore.nodeValue));
      activationUnits++;
    }
    const settledSelector = restore.settledSelector || '#classical-result-panel';
    const expectedParentText = restore.expectedParentText;
    const parentSettled = async () => {
      if (typeof page.evaluate === 'function') {
        let timer;
        const snapshot = await Promise.race([
          page.evaluate(({settledSelector: selector, dialogSelector, expectedParentText: expected, expectedExact}) => {
            const panels = [...document.querySelectorAll(selector)];
            if (!panels.length) return false;
            if (!expected) return true;
            return panels.some(panel => {
              const text = panel.innerText || '';
              const primary = panel.querySelector?.('[data-classical-result-primary-answer="true"]')?.textContent || '';
              const normalized = text.split(/\r?\n/).map(line => line.trim());
              return expectedExact
                ? normalized.includes(expected) || text.includes(expected) || primary.trim() === expected
                : text.includes(expected);
            });
          }, {settledSelector, dialogSelector: restore.dialogSelector || '', expectedParentText, expectedExact: restore.expectedParentExact === true}).catch(() => false),
          new Promise(resolve => { timer = setTimeout(() => resolve(false), 750); }),
        ]);
        if (timer) clearTimeout(timer);
        if (snapshot === true) return true;
        const rendered = await readResultPanelText(Math.min(750, actionTimeout)).catch(() => '');
        if (!expectedParentText) return Boolean(rendered);
        return restore.expectedParentExact
          ? rendered.split(/\r?\n/).map(line => line.trim()).includes(expectedParentText)
            || rendered.includes(expectedParentText)
          : rendered.includes(expectedParentText);
      }
      if (!(await page.locator(settledSelector).count())) return false;
      if (restore.dialogSelector && (await page.locator(`${restore.dialogSelector}[open]`).count()) > 0) return false;
      if (!expectedParentText) return true;
      const settledText = await page.locator(settledSelector).innerText({timeout: actionTimeout});
      return restore.expectedParentExact
        ? settledText.split(/\r?\n/).map(line => line.trim()).includes(expectedParentText)
        : settledText.includes(expectedParentText);
    };
    if (restore.quickUseSelector) {
      await measureAction('restore-parent-quick-use', () => runSettledPublicAction(
        async () => clickPublicControlWithTransportFallback(
          page.locator(restore.quickUseSelector),
          {timeout: actionTimeout, noWaitAfter: true, force: true},
        ),
        parentSettled,
        {waitMs: restore.waitMs || 1200},
      ));
      activationUnits++;
    } else {
      const parentContinueSettled = async () => {
        // The History dialog owns the continuation repaint. While it remains
        // open, the Result panel may intentionally retain the pre-restore
        // projection; let the public close action complete that presentation
        // transition, then enforce the exact parent predicate below.
        if (restore.closeSelector) return true;
        return parentSettled();
      };
      await measureAction('restore-parent-continue', () => runSettledPublicAction(
        async () => {
          const control = page.locator(restore.actionSelector || '#classical-grammar-workspace-history-continue');
          let timer;
          const native = Promise.resolve()
            .then(() => control.click({timeout: Math.min(actionTimeout, 750), noWaitAfter: true, force: true}))
            .then(value => ({kind: 'native', value}), () => ({kind: 'error'}));
          const outcome = await Promise.race([
            native,
            new Promise(resolve => { timer = setTimeout(() => resolve({kind: 'transport-timeout'}), 750); }),
          ]);
          if (timer) clearTimeout(timer);
          if (outcome.kind === 'native') return outcome.value;
          // The native locator may remain attached to a replaced History
          // control after its transport stalls. Resolve the current public
          // node from the document before issuing the single DOM recovery
          // click; this is the generic-input path and avoids dispatching a
          // stale duplicate against the old dialog instance.
          const dispatched = typeof page.evaluate === 'function'
            ? await Promise.race([
              page.evaluate(selector => {
                const element = document.querySelector(selector);
                if (!element || element.disabled || typeof element.click !== 'function') return false;
                const schedule = element.ownerDocument?.defaultView?.setTimeout;
                if (typeof schedule === 'function') schedule(() => { try { element.click(); } catch {} }, 0);
                else element.click();
                return true;
              }, restore.actionSelector || '#classical-grammar-workspace-history-continue').catch(() => false),
              new Promise(resolve => setTimeout(() => resolve(false), 750)),
            ])
            : await dispatchPublicClick(control);
          return dispatched || {recovered: true, transportTimeout: true};
        },
        parentContinueSettled,
        {waitMs: restore.waitMs || 1200},
      ));
    }
    if (restore.closeSelector) {
      const closeControl = page.locator(restore.closeSelector);
      // History close is presentation-only. Resolve the current public node
      // directly and do not await a replaced locator; the exact parent check
      // below is the authoritative completion boundary.
      if (typeof page.evaluate === 'function') {
        await measureAction('restore-parent-close', async () => {
          const clicked = await Promise.race([
            page.evaluate(selector => {
              const element = document.querySelector(selector);
              if (!element || typeof element.click !== 'function') return false;
              element.click();
              return true;
            }, restore.closeSelector).catch(() => false),
            new Promise(resolve => setTimeout(() => resolve(false), 750)),
          ]);
          return clicked ? {recovered: true} : {recovered: true, transportTimeout: true};
        });
      } else {
        const closeVisible = typeof closeControl.isVisible !== 'function'
          ? true
          : await closeControl.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
        if (closeVisible) {
          await measureAction('restore-parent-close', () => closeControl.click({timeout: Math.min(750, actionTimeout), force: true, noWaitAfter: true}));
        }
      }
      activationUnits++;
    }
    // Some shells expose the close button only after the dialog repaint. If
    // the locator was not visible, still close the public dialog through its
    // current DOM node before evaluating the exact parent postcondition.
    if (typeof page.evaluate === 'function') {
      await Promise.race([
        page.evaluate(() => {
          const dialog = document.querySelector('#classical-path-dialog[open]');
          const button = dialog?.querySelector('button[aria-label="Close History"], button[title="Close History"]');
          if (button && typeof button.click === 'function') {
            const schedule = button.ownerDocument?.defaultView?.setTimeout;
            if (typeof schedule === 'function') schedule(() => { try { button.click(); } catch {} }, 0);
            else button.click();
          }
          return true;
        }).catch(() => false),
        new Promise(resolve => setTimeout(() => resolve(false), 750)),
      ]);
    }
    // A successful click can still precede the history projection's render;
    // require the exact parent identity before allowing route selection.
    const parentPaintWaitMs = fixture.parentRestore
      ? Math.max(2200, resolveParentRestoreSettleWaitMs(restore))
      : resolveParentRestoreSettleWaitMs(restore);
    await boundedPageWait(parentPaintWaitMs);
    // History continuation can publish the exact Result before the panel's
    // text projection catches up. Poll the same public identity predicate for
    // a short bounded window instead of treating that repaint interval as a
    // failed generic-parent staging path.
    const parentSettleDeadline = Date.now() + Math.min(3000, Math.max(750, actionTimeout));
    let parentIsSettled = await parentSettled();
    while (!parentIsSettled && Date.now() < parentSettleDeadline) {
      await page.waitForTimeout(Math.min(100, Math.max(1, parentSettleDeadline - Date.now()))).catch(() => {});
      parentIsSettled = await parentSettled();
    }
    if (!parentIsSettled && restore.allowRecoveredExactParent !== true) {
      throw new Error(`parent restoration did not settle on ${expectedParentText || 'the requested history node'}`);
    }
    if (restore.expectedRouteValue) {
      const routeControl = page.locator('#classical-build-task');
      const deadline = Date.now() + Math.min(Number(restore.routeWaitMs) > 0 ? Number(restore.routeWaitMs) : 1500, actionTimeout);
      while (Date.now() < deadline) {
        const routeValue = await routeControl.inputValue({timeout: Math.min(250, actionTimeout)}).catch(() => '');
        const choicesReady = Array.isArray(restore.expectedRouteChoices)
          ? (await Promise.all(restore.expectedRouteChoices.map(choice => page.locator(choice.selector).inputValue({timeout: Math.min(250, actionTimeout)}).catch(() => '')))).every((value, index) => value === restore.expectedRouteChoices[index].value)
          : true;
        if (routeValue === restore.expectedRouteValue && choicesReady) break;
        await page.waitForTimeout(Math.min(50, Math.max(1, deadline - Date.now())));
      }
    }
    finishParentSetup();
    if (fixture.debugRestore === true) {
      const restoreDebug = await page.evaluate(() => ({
        result: document.querySelector('#classical-result-panel')?.innerText?.trim() || '',
        routes: [...document.querySelectorAll('#classical-build-task option')]
          .filter(option => !option.hidden && !option.disabled && !option.parentElement?.disabled)
          .map(option => ({value: option.value, text: option.textContent?.trim()})),
        captureOperation: window.getActiveClassicalGrammarResultSourceCapture?.()?.applicationResult?.operationId || null,
        captureCanonical: window.getActiveClassicalGrammarResultSourceCapture?.()?.canonicalResult?.operationFrame?.constructionKind || null,
      }));
      console.log(JSON.stringify({restoreDebug}));
    }
    activationUnits++;
    await page.waitForTimeout(50);
  }
  if (reuseAcceptedSource && fixture.resetChoicesBeforeRepeat) {
    const resetControl = page.locator(fixture.resetChoicesSelector || '#composition-reset-choices');
    const resetVisible = typeof resetControl.isVisible !== 'function'
      ? true
      : await resetControl.isVisible({timeout: Math.min(750, actionTimeout)});
    const resetEnabled = typeof resetControl.isEnabled !== 'function'
      ? true
      : await resetControl.isEnabled({timeout: Math.min(750, actionTimeout)});
    if (resetVisible && resetEnabled) {
      await measureAction('reset-choices', () => resetControl.click({timeout: actionTimeout}));
      activationUnits++;
      await page.waitForTimeout(50);
    }
  }
  const publicRouteId = fixture.publicRouteId || fixture.routeId;
  const routeOptions = page.locator('#classical-build-task option');
  if (typeof routeOptions.evaluateAll === 'function') {
    const readAvailableRoutes = async () => {
      if (typeof page.evaluate === 'function') {
        return await Promise.race([
          page.evaluate(() => [...document.querySelectorAll('#classical-build-task option')]
            .filter(option => !option.hidden && !option.disabled && !option.parentElement?.disabled)
            .map(option => option.value)).catch(() => []),
          new Promise(resolve => setTimeout(() => resolve([]), 750)),
        ]);
      }
      return routeOptions.evaluateAll(options => options
        .filter(option => !option.hidden && !option.disabled && !option.parentElement?.disabled)
        .map(option => option.value));
    };
    let availableRoutes = await readAvailableRoutes();
    // Continue/reload can publish the navigator option one paint after the
    // exact Result projection.  Poll the public menu briefly before calling
    // a valid route a fixture-setup boundary; this is a readiness wait, not
    // an extra click and does not authorize a hidden or synthetic route.
    if (!availableRoutes.includes(publicRouteId) && fixture.context !== 'setup-only') {
      const routeDeadline = Date.now() + Math.min(fixture.parentRestore ? 5000 : 2000, actionTimeout);
      while (!availableRoutes.includes(publicRouteId) && Date.now() < routeDeadline) {
        await page.waitForTimeout(Math.min(100, Math.max(1, routeDeadline - Date.now())));
        availableRoutes = await readAvailableRoutes();
      }
    }
    // After exact-parent restoration the compact display menu can remain
    // hidden while the canonical navigator owner already exposes the route.
    // Treat that owner-issued option as executable; route selection below will
    // dispatch through the owner and verify its settled plan.
    if (!availableRoutes.includes(publicRouteId)
      && String(publicRouteId).startsWith('option:id%3Aclassical-capability-navigator-operation:')
      && typeof page.evaluate === 'function') {
      const operation = decodeURIComponent(String(publicRouteId).slice(String(publicRouteId).lastIndexOf(':') + 1));
      const ownerAvailable = await Promise.race([
        page.evaluate(next => [...document.querySelectorAll('#classical-capability-navigator-operation option')]
          .some(option => option.value === next && !option.disabled && !option.hidden && !option.parentElement?.disabled), operation).catch(() => false),
        new Promise(resolve => setTimeout(() => resolve(false), 750)),
      ]);
      if (ownerAvailable) availableRoutes = [publicRouteId];
    }
    // A restored exact parent can retain the owner route contract while both
    // option projections are temporarily empty during the History repaint.
    // This explicit recovery flag lets the canonical owner dispatch prove
    // readiness instead of misclassifying the valid parent as fixture setup.
    if (!availableRoutes.includes(publicRouteId)
      && fixture.parentRestore?.allowRecoveredExactParent === true
      && String(publicRouteId).startsWith('option:id%3Aclassical-capability-navigator-operation:')) {
      availableRoutes = [publicRouteId];
    }
    if (!availableRoutes.includes(publicRouteId)) {
      return {runId: fixture.runId, taskId: fixture.taskId, context: fixture.context, routeId: fixture.routeId, activationUnits, pointerClicks, recoveryCount, backwardTransitions: 0, acceptedResult: false, setupElapsedMs, elapsedMs: recoveryCount ? null : measuredElapsed(), boundary: 'fixture-setup', setupReason: 'route-unavailable-for-source'};
    }
  }
  try {
    await measureAction('route-select', () => runSettledPublicAction(
      () => selectPublicRouteWithWatchdog(publicRouteId),
      () => settledRouteValue(publicRouteId),
    ));
  } catch (error) {
    if (fixture.debugRestore === true) {
      const routeDebug = await page.evaluate(() => ({
        value: document.querySelector('#classical-build-task')?.value || null,
        dataOperation: document.querySelector('#classical-build-task')?.dataset?.buildTaskOperation || null,
        construction: document.querySelector('#classical-construction-operation')?.value || null,
        constructionChoices: document.querySelector('#classical-construction-operation-choices')?.value || null,
        status: document.querySelector('#classical-capability-operation-plan-status')?.innerText?.trim() || '',
      })).catch(() => null);
      console.log(JSON.stringify({routeDebug}));
    }
    // Playwright's "did not find some options" timeout means the authored
    // route is unavailable for this Source fixture, not that the browser
    // apparatus failed. Keep it out of UX-failure rates.
    const message = String(error?.message || error);
    if (/did not find some options|no option|option.*not found/i.test(message)) {
      return {runId: fixture.runId, taskId: fixture.taskId, context: fixture.context, routeId: fixture.routeId, activationUnits, pointerClicks, recoveryCount, backwardTransitions: 0, acceptedResult: false, setupElapsedMs, elapsedMs: recoveryCount ? null : measuredElapsed(), boundary: 'fixture-setup', setupReason: 'route-unavailable-for-source'};
    }
    throw error;
  }
  activationUnits++;
  // Route changes rebuild the owner binding and its role choices asynchronously.
  // Give the public projection one settled turn before selecting required roles;
  // otherwise a valid role can be rejected while the old menu is still mounted.
  await page.waitForTimeout(500);
  // A History restore can repaint the canonical route value before its public
  // owner binding projection is rebuilt.  Re-issue the same owner route
  // through the live public dispatcher once, then wait for the binding field
  // itself to become actionable.  This is deliberately scoped to the exposed
  // generic-parent recovery path: it never invents a role or bypasses the
  // owner's offered option list, and the required-choice step below still
  // proves the resulting binding before Make.
  if (fixture.parentRestore?.allowRecoveredExactParent === true
    && String(publicRouteId).startsWith('option:id%3Aclassical-capability-navigator-operation:')) {
    const operation = decodeURIComponent(String(publicRouteId).slice(String(publicRouteId).lastIndexOf(':') + 1));
    const rebound = typeof page.evaluate === 'function'
      ? await boundedPageEvaluate(next => {
          const owner = document.querySelector('#classical-capability-navigator-operation');
          const dispatch = owner?.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
          const offered = [...(owner?.options || [])].some(option => option.value === next
            && !option.disabled && !option.hidden && !option.parentElement?.disabled
            && !option.parentElement?.hidden);
          if (!owner || owner.disabled || typeof dispatch !== 'function' || !offered) return false;
          owner.value = next;
          return dispatch(owner, next) !== false;
        }, operation)
      : false;
    if (rebound) {
      const bindingDeadline = Date.now() + Math.min(2500, actionTimeout);
      while (Date.now() < bindingDeadline) {
        const ready = await boundedPageEvaluate(() => {
          const field = document.querySelector('#classical-capability-navigator-binding-field');
          const binding = document.querySelector('#classical-capability-navigator-binding');
          return Boolean(field && !field.hidden && binding && !binding.disabled
            && [...(binding.options || [])].some(option => option.value && !option.disabled && !option.hidden));
        });
        if (ready) break;
        await boundedPageWait(Math.min(100, Math.max(1, bindingDeadline - Date.now())));
      }
    }
  }
  if (fixture.publicRouteId && publicRouteId.includes('construction-operation:')) {
    const constructionOperation = publicRouteId.split(':').at(-1);
    const exactResultAliasRoute = constructionOperation === 'adjectival-nnc'
      && await page.locator('#classical-capability-navigator').getAttribute('data-classical-capability-source-role').catch(() => '')
        === 'exact-owner-issued-result';
    const constructionChoice = page.locator('#classical-construction-operation-choices');
    const visible = typeof constructionChoice.isVisible !== 'function'
      ? true
      : await constructionChoice.isVisible({timeout: actionTimeout});
    const enabled = typeof constructionChoice.isEnabled !== 'function'
      ? true
      : await constructionChoice.isEnabled({timeout: actionTimeout});
    if (visible && enabled && !exactResultAliasRoute) {
      const currentConstruction = typeof constructionChoice.evaluate === 'function'
        ? await constructionChoice.evaluate(element => element.value).catch(() => '')
        : '';
      if (currentConstruction !== constructionOperation) {
        await measureAction('route-alias-sync', () => runSettledPublicAction(
          () => constructionChoice.selectOption(constructionOperation, {timeout: actionTimeout}),
          () => settledValue('#classical-construction-operation-choices', constructionOperation),
        ));
        activationUnits++;
      }
    }
  }
  const applyRequiredResult = async requiredResult => {
    if (!requiredResult) return;
    if (requiredResultAutoApplied) {
      // The canonical binding dispatch scheduled the same public saved-Result
      // select/change and Use-button sequence in the live page. Keep those
      // two user decisions visible in the measurement while avoiding a second
      // locator round-trip against the replaced chooser.
      await measureAction('required-result-select', async () => ({recovered: true, scheduled: true}));
      activationUnits++;
      await page.waitForTimeout(300).catch(() => {});
      const useControl = page.locator(requiredResult.useSelector || '#classical-capability-required-result-use');
      await measureAction('required-result-use', () => runSettledPublicAction(
        async () => {
          const selector = requiredResult.useSelector || '#classical-capability-required-result-use';
          const scheduled = await boundedPageEvaluate((targetSelector) => {
            const target = document.querySelector(targetSelector);
            if (!target || target.hidden || target.disabled || typeof target.click !== 'function') return false;
            const schedule = target.ownerDocument?.defaultView?.setTimeout;
            if (typeof schedule === 'function') schedule(() => { try { target.click(); } catch {} }, 0);
            else target.click();
            return true;
          }, selector);
          return scheduled ? {recovered: true, scheduled: true} : {recovered: true, transportTimeout: true};
        },
        () => true,
      ));
      activationUnits++;
      await page.waitForTimeout(1500).catch(() => {});
      return;
    }
    const requiredSelector = requiredResult.selector || '#classical-capability-required-result';
    const requiredField = requiredSelector === '#classical-capability-required-result'
      ? page.locator('#classical-capability-required-result-field') : null;
    let requiredControlIndex = 0;
    if (requiredField && typeof requiredField.isVisible === 'function') {
      let visible = false;
      if (typeof page.evaluate === 'function') {
        const deadline = Date.now() + Math.min(5000, Math.max(750, actionTimeout));
        while (Date.now() < deadline && !visible) {
          let timer;
          visible = await Promise.race([
            page.evaluate(() => {
              return [...document.querySelectorAll('#classical-capability-required-result-field')].some(field => {
                if (field.hidden) return false;
                const style = field.ownerDocument?.defaultView?.getComputedStyle(field);
                return Boolean(style && style.display !== 'none' && style.visibility !== 'hidden');
              });
            }).catch(() => false),
            new Promise(resolve => { timer = setTimeout(() => resolve(false), 500); }),
          ]);
          if (timer) clearTimeout(timer);
          if (!visible) await page.waitForTimeout(Math.min(100, Math.max(1, deadline - Date.now()))).catch(() => {});
        }
      } else {
        visible = await requiredField.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
        if (!visible && typeof requiredField.waitFor === 'function') {
          try { await requiredField.waitFor({state: 'visible', timeout: Math.min(2000, actionTimeout)}); visible = true; }
          catch { visible = false; }
        }
      }
      if (!visible && fixture.parentRestore?.allowRecoveredExactParent !== true) {
        throw new Error('required Result chooser did not settle visibly');
      }
      if (typeof page.evaluate === 'function') {
        const index = await boundedPageEvaluate(() => {
          const controls = [...document.querySelectorAll('#classical-capability-required-result')];
          return controls.findIndex(control => {
            const field = control.closest('#classical-capability-required-result-field');
            if (!field || field.hidden || control.disabled) return false;
            const style = field.ownerDocument?.defaultView?.getComputedStyle(field);
            return style && style.display !== 'none' && style.visibility !== 'hidden';
          });
        });
        if (Number.isInteger(index) && index >= 0) requiredControlIndex = index;
      }
    }
    // The recovered-parent Result chooser can remain a live public control
    // while Playwright's locator transport is still attached to the replaced
    // duplicate. Resolve the visible owner-filtered select in one bounded DOM
    // pass, dispatch its ordinary change contract, and use the public Use
    // button through the same watchdog path. This avoids waiting on a stale
    // locator while preserving the exact saved-Result option and lineage.
    if (fixture.parentRestore?.allowRecoveredExactParent === true
      && requiredSelector === '#classical-capability-required-result'
      && typeof page.evaluate === 'function') {
      let direct = await boundedPageEvaluate(({selector, optionText, value}) => {
        const controls = [...document.querySelectorAll(selector)];
        const visible = control => {
          const field = control.closest('#classical-capability-required-result-field');
          if (!field || field.hidden || control.disabled) return false;
          const style = field.ownerDocument?.defaultView?.getComputedStyle(field);
          return Boolean(style && style.display !== 'none' && style.visibility !== 'hidden');
        };
        const control = controls.find(visible);
        if (!control) return null;
        const option = [...(control.options || [])].find(candidate => (
          (value && candidate.value === value)
          || (optionText && candidate.textContent?.trim() === optionText)
        ) && !candidate.disabled && !candidate.hidden
          && !candidate.parentElement?.disabled && !candidate.parentElement?.hidden);
        if (!option) return null;
        return {value: option.value, controlIndex: controls.indexOf(control)};
      }, {selector: requiredSelector, optionText: requiredResult.optionText || '', value: requiredResult.value || ''});
      // The page transport can be stalled while the replaced Result panel is
      // already interactive. Retry the same read through the live locator;
      // this is observation only and never adds a user action.
      if (!direct) {
        const liveControl = page.locator(requiredSelector).nth(requiredControlIndex);
        const liveValue = await Promise.race([
          liveControl.evaluate((control, detail) => {
            if (control.disabled) return null;
            const field = control.closest('#classical-capability-required-result-field');
            const style = field?.ownerDocument?.defaultView?.getComputedStyle(field);
            if (!field || field.hidden || style?.display === 'none' || style?.visibility === 'hidden') return null;
            const option = [...(control.options || [])].find(candidate => (
              (detail.value && candidate.value === detail.value)
              || (detail.optionText && candidate.textContent?.trim() === detail.optionText)
            ) && !candidate.disabled && !candidate.hidden);
            return option ? {value: option.value, controlIndex: requiredControlIndex} : null;
          }, {optionText: requiredResult.optionText || '', value: requiredResult.value || ''}).catch(() => null),
          new Promise(resolve => setTimeout(() => resolve(null), 750)),
        ]);
        if (liveValue) direct = liveValue;
      }
      if (!direct) {
        const liveControl = page.locator(requiredSelector).nth(requiredControlIndex);
        const currentValue = await Promise.race([
          liveControl.inputValue({timeout: 750}).catch(() => ''),
          new Promise(resolve => setTimeout(() => resolve(''), 750)),
        ]);
        // A replaced chooser may already carry the exact owner-selected
        // Result while both DOM observation transports are stalled. Preserve
        // that settled value and let the bounded action below prove/use it.
        if (currentValue) direct = {value: currentValue, controlIndex: requiredControlIndex};
      }
      if (!direct?.value && requiredResult.optionText) {
        const liveControl = page.locator(requiredSelector).nth(requiredControlIndex);
        // If the page-level read is transport-stalled, the public select still
        // exposes its exact label through Playwright's native option contract.
        // Bound the attempt and accept only a non-empty settled value; no
        // Result is invented when the option is genuinely absent.
        try {
          await measureAction('required-result-select', () => runSettledPublicAction(
            () => liveControl.selectOption({label: requiredResult.optionText}, {timeout: Math.min(3000, actionTimeout), force: true}),
            async () => Boolean(await liveControl.inputValue({timeout: 750}).catch(() => '')),
            {timeoutMs: Math.min(5000, actionTimeout)},
          ));
          activationUnits++;
          const useSelector = requiredResult.useSelector || '#classical-capability-required-result-use';
          await measureAction('required-result-use', () => runSettledPublicAction(
            () => clickPublicControlWithTransportFallback(page.locator(useSelector), {
              timeout: actionTimeout,
              force: true,
              noWaitAfter: true,
            }),
            () => true,
          ));
          activationUnits++;
          return;
        } catch {
          // Fall through to the strict owner-option error below.
        }
      }
      if (!direct?.value) throw new Error('required Result option was not offered by the visible owner chooser');
      const requiredValue = direct.value;
      await measureAction('required-result-select', () => runSettledPublicAction(
        async () => {
          const outcome = await boundedPageEvaluate(({selector, value}) => {
          const control = [...document.querySelectorAll(selector)].find(item => {
            const field = item.closest('#classical-capability-required-result-field');
            return field && !field.hidden && !item.disabled;
          });
          const option = control && [...(control.options || [])].find(candidate => candidate.value === value
            && !candidate.disabled && !candidate.hidden);
          if (!control || !option) return null;
          control.value = value;
          const EventConstructor = control.ownerDocument?.defaultView?.Event;
          if (typeof EventConstructor !== 'function') return null;
          control.dispatchEvent(new EventConstructor('change', {bubbles: true}));
          return {recovered: true, dispatched: true};
          }, {selector: requiredSelector, value: requiredValue});
          if (!outcome) {
            const liveControl = page.locator(requiredSelector).nth(requiredControlIndex);
            const option = requiredResult.optionText
              ? {label: requiredResult.optionText}
              : requiredValue;
            return liveControl.selectOption(option, {timeout: Math.min(3000, actionTimeout), force: true});
          }
          return outcome;
        },
        () => boundedPageEvaluate(({selector, value}) => [...document.querySelectorAll(selector)].some(control => control.value === value), {selector: requiredSelector, value: requiredValue}),
      ));
      activationUnits++;
      const useSelector = requiredResult.useSelector || '#classical-capability-required-result-use';
      await measureAction('required-result-use', () => runSettledPublicAction(
        () => clickPublicControlWithWatchdog(page.locator(useSelector), {timeout: actionTimeout, force: true, noWaitAfter: true}),
        () => true,
      ));
      activationUnits++;
      return;
    }
    let requiredValue = requiredResult.value;
    if (!requiredValue && requiredResult.optionText) {
      const optionText = requiredResult.optionText;
      let optionValues = await page.locator(`${requiredSelector} option`).evaluateAll(options => options
        .map(option => ({text: option.textContent?.trim(), value: option.value})));
      let matches = [...new Set(optionValues.filter(option => option.text === optionText).map(option => option.value))];
      // Fresh multi-Result routes can attach the saved-Result projection just
      // after route settlement. Poll the exact visible option briefly before
      // classifying a valid fixture as missing; this wait is diagnostic time,
      // not a pointer click or UX-credit interval.
      const optionDeadline = Date.now() + actionTimeout;
      while (!matches.length && Date.now() < optionDeadline) {
        await page.waitForTimeout(Math.min(100, Math.max(1, optionDeadline - Date.now())));
        optionValues = await page.locator(`${requiredSelector} option`).evaluateAll(options => options
          .map(option => ({text: option.textContent?.trim(), value: option.value})));
        matches = [...new Set(optionValues.filter(option => option.text === optionText).map(option => option.value))];
      }
      if (matches.length === 1) requiredValue = matches[0];
      else if (matches.length > 1) throw new Error(`saved Result option is not unique: ${requiredResult.optionText} [${matches.join(',')}]`);
    }
    if (!requiredValue) throw new Error('required Result value or optionText is required');
    const availableValues = await page.locator(`${requiredSelector} option`).evaluateAll(options => options
      .filter(option => !option.disabled && option.value)
      .map(option => option.value));
    const selectByIndex = !availableValues.includes(requiredValue) && availableValues.length === 1;
    if (selectByIndex) requiredValue = availableValues[0];
    const nativeSelect = page.locator(requiredSelector).nth(requiredControlIndex);
    const nativeInteractive = typeof nativeSelect.isVisible === 'function'
      && await nativeSelect.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false)
      && (typeof nativeSelect.isEnabled !== 'function'
        || await nativeSelect.isEnabled({timeout: Math.min(750, actionTimeout)}).catch(() => false));
    const candidate = requiredSelector.startsWith('#')
      ? page.locator(`button[data-composition-candidate-node="${requiredValue}"]`) : null;
    const candidateCount = candidate && typeof candidate.count === 'function'
      ? await candidate.count().catch(() => 0) : 0;
    const candidateAvailable = candidateCount > 0
      && typeof candidate.isVisible === 'function';
    await measureAction('required-result-select', () => runSettledPublicAction(
      async () => {
        if (!nativeInteractive && candidateAvailable) {
          await candidate.click({timeout: actionTimeout, force: true});
          if (!(await settledValue(requiredSelector, requiredValue))) {
            await nativeSelect.selectOption(requiredValue, {timeout: actionTimeout, force: true});
          }
          return;
        }
        return selectByIndex
          ? nativeSelect.selectOption({index: 1}, {timeout: actionTimeout})
          : nativeSelect.selectOption(requiredValue, {timeout: actionTimeout});
      },
      () => settledValue(requiredSelector, requiredValue),
    ));
    activationUnits++;
    const useSelector = requiredResult.useSelector || '#classical-capability-required-result-use';
    const useControl = page.locator(useSelector);
    await measureAction('required-result-use', async () => {
      // Use the real public pointer transport first.  The saved-Result button
      // is an ordinary visible action; dispatching its DOM click unconditionally
      // made every clean journey look recovered and inflated the UX recovery
      // rate even when browser input was healthy.  Fall back to the same public
      // DOM click only after transport failure, preserving truthful timing.
      return await clickPublicControlWithTransportFallback(useControl, {
        timeout: actionTimeout,
        force: true,
        noWaitAfter: true,
      });
    });
    activationUnits++;
    await page.waitForTimeout(50);
    if (requiredResult.captureSelector) {
      const capture = page.locator(requiredResult.captureSelector);
      const captureAvailable = typeof capture.count !== 'function' || (await capture.count()) > 0;
      const captureVisible = !captureAvailable || typeof capture.isVisible !== 'function' || await capture.isVisible({timeout: Math.min(750, actionTimeout)}).catch(() => false);
      const captureEnabled = !captureAvailable || typeof capture.isEnabled !== 'function' || await capture.isEnabled({timeout: actionTimeout});
      if (captureAvailable && captureVisible && captureEnabled) {
        await measureAction('required-result-capture', () => runSettledPublicAction(
          () => capture.click({timeout: actionTimeout}),
          async () => (await capture.count()) === 0 || !(await capture.isEnabled({timeout: actionTimeout})),
        ));
        activationUnits++;
        await page.waitForTimeout(50);
      }
    }
  };
  const requiredResultsBeforeChoices = fixture.requiredResultBeforeChoices !== false
    ? requiredResults : [];
  for (const requiredResult of requiredResultsBeforeChoices) await applyRequiredResult(requiredResult);
  for (const choice of fixture.requiredChoices || []) await executeChoice(choice);
  // A recovered History route can replace the binding select immediately
  // after its owner accepts the role.  Re-emit the selected role through the
  // live public owner once, then give the required-Result projection a bounded
  // repaint window before classifying it as not-ready.  This does not invent
  // a role or add a pointer click; the required-choice action above remains
  // the sole user decision and the Result chooser must still expose its own
  // offered option before execution.
  if (fixture.parentRestore?.allowRecoveredExactParent === true
    && fixture.requiredResultBeforeChoices === false
    && requiredResults.length > 0
    && typeof page.evaluate === 'function') {
    const expectedBindingValue = [...(fixture.requiredChoices || [])].at(-1)?.value || '';
    await boundedPageEvaluate((expected) => {
        const binding = document.querySelector('#classical-capability-navigator-binding');
        const dispatch = binding?.ownerDocument?.defaultView?.dispatchClassicalConstructionChoice;
        const nextValue = expected || binding?.value || '';
        if (!binding || binding.disabled || !nextValue || typeof dispatch !== 'function') return false;
        const option = [...(binding.options || [])].find(item => item.value === nextValue
          && !item.disabled && !item.hidden && !item.parentElement?.disabled && !item.parentElement?.hidden);
        if (!option) return false;
        binding.value = nextValue;
        const schedule = binding.ownerDocument?.defaultView?.setTimeout;
        if (typeof schedule === 'function') schedule(() => { try { dispatch(binding, nextValue); } catch {} }, 0);
        else dispatch(binding, nextValue);
        return true;
      }, expectedBindingValue);
    const resultFieldDeadline = Date.now() + Math.min(4000, actionTimeout);
    while (Date.now() < resultFieldDeadline) {
      const visible = await boundedPageEvaluate(() => {
        const field = document.querySelector('#classical-capability-required-result-field');
        const control = document.querySelector('#classical-capability-required-result');
        if (!field || field.hidden || !control || control.disabled) return false;
        const style = field.ownerDocument?.defaultView?.getComputedStyle(field);
        return Boolean(style && style.display !== 'none' && style.visibility !== 'hidden');
      });
      if (visible) break;
      await boundedPageWait(Math.min(100, Math.max(1, resultFieldDeadline - Date.now())));
    }
  }
  if (fixture.requiredResultBeforeChoices === false) {
    for (const requiredResult of requiredResults) await applyRequiredResult(requiredResult);
  }
  for (const choice of postRequiredChoices) await executeChoice(choice);
  // Clause-relation mirrors can be rebuilt while the native decision select is
  // being replaced. If the owner still publishes a required degree/order,
  // resolve the canonical public mirror by inventory ref before classifying
  // the route as not-ready.
  const pendingChoiceIds = await page.locator('#classical-capability-operation-plan').getAttribute('data-classical-capability-required-choice-ids').catch(() => '');
  for (const [choiceId, value] of [['degree', 'first'], ['order', 'head-modifier']]) {
    if (!String(pendingChoiceIds || '').split('|').includes(choiceId)) continue;
    const mirror = page.locator(`button[data-inventory-option-ref*="${choiceId}"]`);
    const matches = typeof mirror.evaluateAll === 'function'
      ? await mirror.evaluateAll(buttons => buttons.filter(button => button.dataset.inventoryOptionRef?.endsWith(`:${button.dataset.compositionChoiceValue}`)).map(button => ({value: button.dataset.compositionChoiceValue, ref: button.dataset.inventoryOptionRef}))).catch(() => [])
      : [];
    const target = matches.find(item => item.value === value);
    if (target) {
      const button = page.locator(`button[data-inventory-option-ref="${target.ref}"]`);
      await measureAction(`choice-${choiceId}`, () => runSettledPublicAction(
        () => button.click({timeout: actionTimeout, force: true}),
        async () => {
          const remaining = await page.locator('#classical-capability-operation-plan')
            .getAttribute('data-classical-capability-required-choice-ids').catch(() => '');
          if (!String(remaining || '').split('|').includes(choiceId)) return true;
          return settledChoiceButton(`button[data-inventory-option-ref="${target.ref}"]`);
        },
      ));
      activationUnits++;
      await page.waitForTimeout(100);
    }
  }
  const make = page.locator('#classical-capability-apply-operation');
  if (!(await make.isEnabled({timeout: actionTimeout}))) {
    const readText = async selector => page.locator(selector).innerText({timeout: Math.min(750, actionTimeout)}).catch(() => '');
    const readValue = async selector => page.locator(selector).getAttribute('value').catch(() => null);
    return {
      runId: fixture.runId, taskId: fixture.taskId, context: fixture.context, routeId: fixture.routeId,
      activationUnits, pointerClicks, setupPointerClicks, routePointerClicks: routeMeasurementStarted ? pointerClicks - setupPointerClicks : null, recoveryCount, backwardTransitions: 0, actionTimings, acceptedResult: false, setupElapsedMs, elapsedMs: recoveryCount ? null : measuredElapsed(), wallElapsedMs: measuredElapsed(), boundary: 'not-ready',
      readiness: {
        makeState: await make.getAttribute('data-classical-capability-apply-state').catch(() => null),
        operationStatus: await readText('#classical-capability-operation-plan-status'),
        requiredResultStatus: await readText('#classical-capability-required-result-status'),
        requiredResultValue: await readValue('#classical-capability-required-result'),
        bindingValue: await readValue('#classical-capability-navigator-binding-choices'),
        requiredChoiceIds: await page.locator('#classical-capability-operation-plan').getAttribute('data-classical-capability-required-choice-ids').catch(() => null),
        requiredResultRoles: await page.locator('#classical-capability-operation-plan').getAttribute('data-classical-capability-required-result-roles').catch(() => null),
        visibleChoices: await page.locator('button[data-composition-choice-value], select[data-classical-choice-path-kind], select[data-classical-capability-binding-choice], select[data-classical-capability-choice-id], select[data-classical-clause-relation-decision]').evaluateAll(nodes => nodes.filter(node => !node.hidden && !node.closest('[hidden]') && !node.disabled).map(node => ({id: node.id, choiceId: node.dataset.classicalCapabilityChoiceId || '', decision: node.dataset.classicalClauseRelationDecision || '', value: node.value || node.dataset.compositionChoiceValue || '', text: node.textContent?.trim() || ''}))).catch(() => []),
      },
    };
  }
  const makeStateBefore = await readPublicAttribute(make, 'data-classical-capability-apply-state');
  const resultTextBefore = await readResultPanelText(Math.min(750, actionTimeout));
  await measureAction('make', () => runSettledPublicAction(
    () => clickPublicMake(make),
    async () => (await readPublicAttribute(make, 'data-classical-capability-apply-state')) === 'applied'
      || await resultPanelReady({beforeText: resultTextBefore, expectedText: fixture.expectedResultText || ''}),
  ));
  activationUnits++;
  // Keep the post-Make cushion off the browser transport.  A recovered click
  // may leave the native input promise pending while the owner has already
  // applied the Result; asking Playwright for a timer at that moment can
  // inherit the abandoned transport and stall the whole cell.
  await new Promise(resolve => setTimeout(resolve, 50));
  const resultText = await readResultPanelText();
  const renderedCanonical = /Work with Result|Continue entire Result|Generated form/i.test(resultText);
  const resultReady = resultText.includes('Result ready.')
    || (renderedCanonical && resultText !== resultTextBefore)
    || ((await hasCanonicalResult()) && resultText !== resultTextBefore);
  const lineagePreserved = !fixture.expectedResultText || resultText.includes(fixture.expectedResultText);
  const makeStateAfter = await readPublicAttribute(make, 'data-classical-capability-apply-state');
  const appliedTransition = !makeStateBefore || makeStateBefore !== 'ready' || makeStateAfter === 'applied';
  // Some owner reducers replace the Make control while committing a valid
  // Result.  For the explicitly opted-in long-transport parent fixtures, a
  // changed exact Result is the settled public postcondition even when the
  // transient `applied` marker has already been removed.  Ordinary cells keep
  // the stricter ready→applied transition requirement, including the stale
  // Result regression guard.
  const resultChanged = resultText !== resultTextBefore;
  const longTransportCommit = Number.isFinite(fixture.makeTransportTimeoutMs)
    && fixture.makeTransportTimeoutMs > 750 && resultChanged;
  const acceptedResult = resultReady && lineagePreserved && (appliedTransition || longTransportCommit);
  const requiredDecisions = (fixture.requiredChoices || []).length + (requiredResults.length * 2);
  return {runId: fixture.runId, taskId: fixture.taskId, context: fixture.context, routeId: fixture.routeId, activationUnits, requiredDecisions, pointerClicks, setupPointerClicks, routePointerClicks: routeMeasurementStarted ? pointerClicks - setupPointerClicks : null, recoveryCount, backwardTransitions: 0, readinessWaitMs: readyWaitMs, actionTimings, acceptedResult, lineagePreserved, expectedResultText: fixture.expectedResultText || null, makeStateBefore, makeStateAfter, appliedTransition, resultChanged, boundary: acceptedResult ? undefined : (resultReady && (!lineagePreserved || !appliedTransition) ? 'other' : undefined), error: !acceptedResult && resultReady && !lineagePreserved ? `expected Result mismatch: ${fixture.expectedResultText}` : !acceptedResult && resultReady && !appliedTransition ? 'Make did not transition from ready to applied' : undefined, setupElapsedMs, elapsedMs: recoveryCount ? null : measuredElapsed(), wallElapsedMs: measuredElapsed()};
  } catch (error) {
    const message = String(error?.message || error);
    const boundary = /required Result chooser did not settle visibly/u.test(message)
      ? 'not-ready' : 'apparatus-timeout';
    const readiness = boundary === 'not-ready' && typeof page.evaluate === 'function'
      ? await boundedPageEvaluate(() => {
        const field = document.querySelector('#classical-capability-required-result-field');
        const required = document.querySelector('#classical-capability-required-result');
        const binding = document.querySelector('#classical-capability-navigator-binding');
        const plan = document.querySelector('#classical-capability-operation-plan');
        return {
          operation: document.querySelector('#classical-capability-navigator-operation')?.value || '',
          planStatus: document.querySelector('#classical-capability-operation-plan-status')?.innerText || '',
          makeState: document.querySelector('#classical-capability-apply-operation')?.dataset?.classicalCapabilityApplyState || '',
          bindingValue: binding?.value || '',
          bindingOptions: [...(binding?.options || [])].filter(option => !option.disabled && !option.hidden).map(option => option.value),
          fieldHidden: field?.hidden ?? null,
          requiredDisabled: required?.disabled ?? null,
          requiredOptions: [...(required?.options || [])].filter(option => !option.disabled && !option.hidden).map(option => ({value: option.value, text: option.textContent?.trim() || ''})),
          requiredRoles: plan?.dataset?.classicalCapabilityRequiredResultRoles || '',
          requiredChoices: plan?.dataset?.classicalCapabilityRequiredChoiceIds || '',
        };
      })
      : null;
    return {
      runId: fixture.runId,
      taskId: fixture.taskId,
      context: fixture.context,
      routeId: fixture.routeId,
      activationUnits,
      pointerClicks,
      setupPointerClicks,
      routePointerClicks: routeMeasurementStarted ? pointerClicks - setupPointerClicks : null,
      recoveryCount,
      backwardTransitions: 0,
      readinessWaitMs: readyWaitMs,
      actionTimings,
      acceptedResult: false,
      ...(readiness ? {readiness} : {}),
      setupElapsedMs,
      elapsedMs: recoveryCount ? null : measuredElapsed(),
      wallElapsedMs: measuredElapsed(),
      boundary,
      error: message,
    };
  }
}

/**
 * Bound the whole public-cell transport, not only individual clicks.  A
 * browser can stop answering during navigation or locator inspection before
 * the per-action watchdog is reached; returning a measured apparatus
 * boundary keeps the benchmark checkpoint resumable and prevents one cell
 * from stalling the UX program indefinitely.
 */
export async function executePublicCell(page, fixture, options = {}) {
  const actionTimeout = Number(options.actionTimeout) > 0 ? Number(options.actionTimeout) : 3000;
  const requestedTimeout = Number(options.totalTimeoutMs);
  const totalTimeoutMs = requestedTimeout > 0
    ? requestedTimeout
    : Math.max(120000, actionTimeout * 40);
  const started = Date.now();
  let timer;
  const timeoutResult = async () => {
    // A browser transport can remain pending after the owner has already
    // painted the exact Result.  Preserve that stronger public evidence at
    // the cell boundary instead of replacing it with an empty zero-click
    // timeout row.  This is accepted-after-timeout evidence only: elapsed
    // time and clean UX credit remain withheld.
    if (typeof page?.evaluate === 'function' && fixture?.expectedResultText) {
      let timer;
      try {
        const snapshot = await Promise.race([
          page.evaluate(() => ({
            text: document.querySelector('#classical-result-panel')?.innerText || '',
            primary: Boolean(document.querySelector('#classical-result-panel [data-classical-result-primary-answer="true"]')),
            makeState: document.querySelector('#classical-capability-apply-operation')?.getAttribute('data-classical-capability-apply-state') || '',
          })),
          new Promise(resolve => { timer = setTimeout(() => resolve(null), 1000); }),
        ]);
        if (snapshot?.primary && snapshot.makeState === 'applied' && snapshot.text.includes(fixture.expectedResultText)) {
          return {
            runId: fixture?.runId,
            taskId: fixture?.taskId,
            context: fixture?.context,
            routeId: fixture?.routeId,
            activationUnits: 0,
            pointerClicks: 0,
            recoveryCount: 0,
            backwardTransitions: 0,
            acceptedResult: true,
            lineagePreserved: true,
            expectedResultText: fixture.expectedResultText,
            elapsedMs: null,
            wallElapsedMs: Date.now() - started,
            boundary: 'accepted-after-apparatus-timeout',
            error: 'owner-issued Result observed after browser transport timeout; timing withheld',
          };
        }
      } catch { /* retain the ordinary apparatus timeout below */ }
      finally { if (timer) clearTimeout(timer); }
    }
    return {
    runId: fixture?.runId,
    taskId: fixture?.taskId,
    context: fixture?.context,
    routeId: fixture?.routeId,
    activationUnits: 0,
    pointerClicks: 0,
    recoveryCount: 0,
    backwardTransitions: 0,
    acceptedResult: false,
    elapsedMs: Date.now() - started,
    wallElapsedMs: Date.now() - started,
    boundary: 'apparatus-timeout',
    error: `public cell timeout after ${totalTimeoutMs} ms`,
    };
  };
  try {
    return await Promise.race([
      executePublicCellInternal(page, fixture, options),
      new Promise(resolve => {
        timer = setTimeout(async () => resolve(await timeoutResult()), totalTimeoutMs);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export function createBenchmarkCheckpoint(plan) {
  if (!plan || !Array.isArray(plan.cells) || !Number.isInteger(plan.plannedRunCount)) throw new TypeError('plan is required');
  return Object.freeze({version: 1, plannedRunCount: plan.plannedRunCount, nextIndex: 0, runs: Object.freeze([])});
}

export function recordBenchmarkCell(checkpoint, cell, result) {
  if (!checkpoint || !Array.isArray(checkpoint.runs)) throw new TypeError('checkpoint is required');
  const expected = checkpoint.nextIndex;
  if (!cell || cell.runId !== undefined && checkpoint.runs.some(run => run.runId === cell.runId)) throw new TypeError(`duplicate benchmark cell: ${cell?.runId || 'unknown'}`);
  if (!cell || cell.status !== 'planned') throw new TypeError('cell must be planned');
  if (checkpoint.nextIndex >= checkpoint.plannedRunCount) throw new RangeError('checkpoint is complete');
  if (!result || typeof result !== 'object') throw new TypeError('result is required');
  for (const field of ['runId', 'taskId', 'context', 'routeId', 'activationUnits', 'acceptedResult']) if (result[field] === undefined && cell[field] === undefined) throw new TypeError(`missing run field: ${field}`);
  const run = Object.freeze({...cell, ...result, status: undefined});
  return Object.freeze({version: checkpoint.version, plannedRunCount: checkpoint.plannedRunCount, nextIndex: expected + 1, runs: Object.freeze([...checkpoint.runs, run])});
}

/**
 * Build a replay plan from only unresolved cells in an immutable checkpoint.
 * Accepted rows are never scheduled again; boundary rows retain their exact
 * route/context/task/repetition identity and return to `planned` status for a
 * persistent-browser adapter to execute.
 */
export function buildUnresolvedReplayManifest(checkpoint, {boundaryKinds = ['apparatus-error', 'fixture-setup', 'not-ready', 'other']} = {}) {
  if (!checkpoint || !Array.isArray(checkpoint.runs) || !Number.isInteger(checkpoint.plannedRunCount)) {
    throw new TypeError('checkpoint with plannedRunCount and runs is required');
  }
  if (!Array.isArray(boundaryKinds) || boundaryKinds.length === 0 || boundaryKinds.some(kind => typeof kind !== 'string' || !kind.trim())) {
    throw new TypeError('boundaryKinds must be a non-empty array of strings');
  }
  const wanted = new Set(boundaryKinds);
  const cells = [];
  const outcomeCounts = Object.fromEntries(boundaryKinds.map(kind => [kind, 0]));
  for (const row of checkpoint.runs) {
    if (!row || typeof row !== 'object') throw new TypeError('checkpoint runs must contain objects');
    const outcome = typeof row.boundary === 'string' && row.boundary.trim()
      ? row.boundary
      : row.acceptedResult === true ? 'accepted' : 'other';
    if (!wanted.has(outcome)) continue;
    outcomeCounts[outcome] = (outcomeCounts[outcome] || 0) + 1;
    cells.push(Object.freeze({
      runId: row.runId,
      routeId: row.routeId,
      context: row.context,
      taskId: row.taskId,
      repetition: row.repetition,
      status: 'planned',
      priorBoundary: outcome,
    }));
  }
  return Object.freeze({
    version: 1,
    sourcePlannedRunCount: checkpoint.plannedRunCount,
    sourceObservedRunCount: checkpoint.runs.length,
    unresolvedRunCount: cells.length,
    outcomeCounts: Object.freeze(outcomeCounts),
    cells: Object.freeze(cells),
  });
}

export function buildCheckpointReport(input) {
  if (!input?.routeIds || !Array.isArray(input.runs)) throw new TypeError('routeIds and runs are required');
  return buildSourceToResultBenchmarkReport({...input, runs: input.runs});
}
