import test from 'node:test';
import assert from 'node:assert/strict';
import {executePublicCell, buildPublicCellActionSequence, parsePublicSourceState, PUBLIC_VNC_SOURCE_PICKER_SELECTOR, resolveParentRestoreSettleWaitMs} from '../../scripts/lib/source_to_result_benchmark_runner.mjs';

test('parent restoration uses the settled predicate without charging a fixed one-second delay', () => {
  assert.equal(resolveParentRestoreSettleWaitMs({}), 50);
  assert.equal(resolveParentRestoreSettleWaitMs({settleWaitMs: 240}), 240);
  assert.equal(resolveParentRestoreSettleWaitMs({settleWaitMs: 0}), 50);
});

function fakePage() {
  const calls = [];
  const fake = {
    async goto(url, options) { calls.push(['goto', url, options]); },
    async waitForTimeout(ms) { calls.push(['wait', ms]); },
    locator(selector) {
      const item = {
        nth() { return item; },
        async scrollIntoViewIfNeeded() { calls.push(['scroll', selector]); },
        async click() { calls.push(['click', selector]); },
        async fill(value) { calls.push(['fill', selector, value]); },
        async selectOption(value) { calls.push(['select', selector, value]); },
        async count() { return 1; },
        async getAttribute(name) {
          if (selector === '#classical-capability-apply-operation' && name === 'data-classical-capability-apply-state') return undefined;
          return null;
        },
        async isEnabled() { return true; },
        async innerText() { return selector === '#classical-result-panel' ? 'Result ready.' : ''; },
        async evaluateAll(callback) {
          if (selector === '#classical-capability-required-result option') {
            const options = [{value: 'history-7', textContent: 'Teticpac. — Use an attested place name'}];
            return callback ? callback(options) : options;
          }
          if (selector === '#classical-build-task option') return [
            'route-a', 'vnc:application', 'clause:adverbial-adjunction',
          ];
          return [];
        },
      };
      return item;
    },
    getByRole(role, options) {
      const selector = `role:${role}:${options.name}`;
      return {
        async selectOption(value) { calls.push(['select', selector, value]); },
        async click() { calls.push(['click', selector]); },
      };
    },
  };
  fake.calls = calls;
  return fake;
}

function checkboxChoicePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let checked = false;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-rule-logic-nnc-metaphorical-use') {
      item.isVisible = async () => true;
      item.isEnabled = async () => true;
      item.evaluate = async callback => callback({checked});
      item.click = async () => {
        checked = true;
        page.calls.push(['click', selector]);
      };
    }
    return item;
  };
  return page;
}

function collapsedSourceEditorPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let visible = false;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-source-whole') {
      item.isVisible = async () => visible;
    }
    if (selector === '#classical-source-whole') {
      const originalClick = page.getByRole;
      page.getByRole = (role, options) => {
        const control = originalClick(role, options);
        const click = control.click;
        control.click = async (...args) => {
          visible = true;
          return click.apply(control, args);
        };
        return control;
      };
    }
    return item;
  };
  return page;
}

function unavailableRoutePage() {
  const page = fakePage();
  page.locator = selector => {
    const item = {
      nth() { return item; },
      async scrollIntoViewIfNeeded() {},
      async click() {},
      async fill() {},
      async selectOption(value) {
        if (selector === '#classical-build-task') throw new Error('TimeoutError: did not find some options');
      },
      async evaluateAll() {
        if (selector === '#classical-build-task option') return ['route-present'];
        return [];
      },
      async isEnabled() { return true; },
      async innerText() { return 'Result ready.'; },
    };
    return item;
  };
  return page;
}

function hiddenRequiredResultChooserPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-capability-required-result-field') {
      item.isVisible = async () => false;
      item.waitFor = async () => { throw new Error('hidden required Result chooser'); };
    }
    return item;
  };
  return page;
}

function hiddenNativeRequiredResultPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-capability-required-result-field') item.isVisible = async () => true;
    if (selector === '#classical-capability-required-result') {
      item.isVisible = async () => false;
      item.selectOption = async () => { throw new Error('native required Result select is hidden'); };
    }
    if (selector === 'button[data-composition-candidate-node="history-7"]') {
      item.isVisible = async () => true;
      item.click = async () => { page.calls.push(['click', selector]); };
    }
    return item;
  };
  return page;
}

function nativeRequiredResultUsePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-capability-required-result-use') {
      item.evaluate = async () => { page.calls.push(['dispatch', selector]); return true; };
    }
    return item;
  };
  return page;
}

function hiddenHistoryMirrorPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-grammar-workspace-history-node') {
      item.isVisible = async () => false;
      item.selectOption = async () => { throw new Error('hidden native history control must use its public mirror'); };
    }
    if (selector === '[data-composition-choice-for="#classical-grammar-workspace-history-node"] button[data-composition-choice-value="history-1"]') {
      item.count = async () => 1;
    }
    if (selector === '#history-close') {
      item.isVisible = async () => false;
      item.click = async () => { throw new Error('hidden history close control should not be clicked'); };
    }
    if (selector === '#composition-reset-choices') {
      item.isVisible = async () => false;
      item.isEnabled = async () => false;
      item.click = async () => { throw new Error('unavailable reset control should not be clicked'); };
    }
    if (selector === '#classical-result-panel') item.innerText = async () => 'Result ready.';
    if (selector === '#classical-capability-apply-operation') item.getAttribute = async name => name === 'data-classical-capability-apply-state' ? 'applied' : null;
    return item;
  };
  return page;
}

function hiddenHistoryDispatchPage() {
  const page = hiddenHistoryMirrorPage();
  const originalLocator = page.locator;
  let selected = '';
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-grammar-workspace-history-node') {
      item.selectOption = async () => { throw new Error('hidden native history control requires public dispatch'); };
      item.evaluate = async (callback, value) => {
        if (value !== undefined) {
          selected = value;
          page.calls.push(['dispatch', selector, value]);
        }
        const element = {
          value: selected,
          disabled: false,
          ownerDocument: {defaultView: {Event: class {}}},
          dispatchEvent() { return true; },
        };
        return callback(element, value);
      };
    }
    if (selector.startsWith('[data-composition-choice-for=')) item.count = async () => 0;
    return item;
  };
  return page;
}

function sourceModeAttributePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector.includes('[data-classical-basal-unit="nnc"]')) item.isVisible = async () => true;
    return item;
  };
  return page;
}

function canonicalTypedParentPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-rule-logic-class') item.isEnabled = async () => false;
    return item;
  };
  return page;
}

function timeoutAfterGenericSourceMutationPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-source-whole') {
      const fill = item.fill;
      item.fill = async (...args) => {
        await fill.apply(item, args);
        throw new Error('transport timeout after Source fill');
      };
    }
    if (selector === '#classical-rule-logic-class' || selector === '#classical-rule-logic-valence') {
      const select = item.selectOption;
      item.selectOption = async (...args) => {
        await select.apply(item, args);
        throw new Error('transport timeout after Source identity selection');
      };
    }
    if (selector === '#verb-entry-apply') {
      const click = item.click;
      item.click = async (...args) => {
        await click.apply(item, args);
        throw new Error('transport timeout after Source commit');
      };
    }
    if (selector === '#classical-source-commit-status') {
      item.innerText = async () => 'Applied Using (pachōlo).';
    }
    return item;
  };
  return page;
}

function continuedReadOnlyVncSourcePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector.includes('[data-classical-basal-unit="vnc"]')) {
      item.nth = () => item;
      item.getAttribute = async name => name === 'aria-pressed' ? 'true' : null;
      item.isVisible = async () => true;
    }
    if (selector === '#classical-rule-logic-class' || selector === '#classical-rule-logic-valence') {
      item.isEnabled = async () => false;
    }
    return item;
  };
  return page;
}

function continuedReadOnlyVncTransportTimeoutPage() {
  const page = continuedReadOnlyVncSourcePage();
  const originalLocator = page.locator;
  let basalClicks = 0;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector.includes('[data-classical-basal-unit="vnc"]')) {
      item.nth = () => item;
      item.click = async () => {
        basalClicks++;
        if (basalClicks > 1) throw new Error('transport timeout after active basal reset click');
        page.calls.push(['click', selector]);
      };
      item.evaluate = async callback => {
        page.calls.push(['evaluate-click', selector]);
        return callback ? callback({click() { page.calls.push(['dom-click', selector]); }}) : true;
      };
    }
    return item;
  };
  return page;
}

function continuedNncToVncSourcePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let activeUnit = 'nnc';
  let sourceEnabled = false;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-source-whole') {
      item.isVisible = async () => activeUnit === 'vnc';
      item.isEnabled = async () => sourceEnabled;
    }
    if (selector.includes('[data-classical-basal-unit="vnc"]')) {
      item.isVisible = async () => true;
      item.getAttribute = async name => name === 'aria-pressed' ? String(activeUnit === 'vnc') : null;
      item.click = async () => { activeUnit = 'vnc'; page.calls.push(['click', selector]); };
    }
    if (selector === '#verb-entry-clear') {
      item.isVisible = async () => true;
      item.isEnabled = async () => true;
      item.click = async () => { sourceEnabled = true; page.calls.push(['click', selector]); };
    }
    if (selector === '#classical-rule-logic-class' || selector === '#classical-rule-logic-valence') {
      item.isEnabled = async () => activeUnit === 'vnc';
    }
    return item;
  };
  return page;
}

function sourceClearTransportTimeoutPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#verb-entry-clear') {
      item.click = async () => { throw new Error('transport timeout after Source clear click'); };
      item.evaluate = async callback => {
        page.calls.push(['evaluate-click', selector]);
        return callback ? callback({click() { page.calls.push(['dom-click', selector]); }}) : true;
      };
    }
    return item;
  };
  return page;
}

function continuationSettlementPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let continued = false;
  let settled = false;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '[data-classical-result-continuation-kind="exact-result-to-source"]') {
      item.click = async () => {
        continued = true;
        page.calls.push(['click', selector]);
      };
    }
    if (selector === '#classical-continuation-target') {
      item.waitFor = async ({state}) => {
        assert.equal(state, 'visible');
        assert.equal(continued, true);
        settled = true;
        page.calls.push(['wait-visible', selector]);
      };
    }
    if (selector === '#classical-source-whole') {
      const originalFill = item.fill;
      item.fill = async value => {
        if (continued && !settled) throw new Error('Source staged before continuation settled');
        return originalFill.call(item, value);
      };
    }
    return item;
  };
  return page;
}

function continuationTransportFallbackPage() {
  const page = continuationSettlementPage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '[data-classical-result-continuation-kind="exact-result-to-source"]') {
      item.click = async () => { throw new Error('continuation transport expired'); };
      item.evaluate = async callback => {
        page.calls.push(['evaluate-click', selector]);
        return callback({click() { page.calls.push(['dom-click', selector]); }});
      };
    }
    if (selector === '#classical-continuation-target') {
      item.waitFor = async () => { page.calls.push(['wait-visible', selector]); };
    }
    return item;
  };
  return page;
}

function continuationNativeTransportPreferredPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '[data-classical-result-continuation-kind="exact-result-to-source"]') {
      item.click = async options => { page.calls.push(['native-click', selector, options]); };
      item.evaluate = async callback => {
        page.calls.push(['evaluate-click', selector]);
        return callback({click() { page.calls.push(['dom-click', selector]); }});
      };
    }
    if (selector === '#classical-continuation-target') {
      item.waitFor = async () => { page.calls.push(['wait-visible', selector]); };
    }
    return item;
  };
  return page;
}

function hiddenContinuationDuplicatePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '[data-classical-result-continuation-kind="exact-result-to-source"]') {
      const visibleCandidate = {
        async isVisible() { return true; },
        async scrollIntoViewIfNeeded() { page.calls.push(['scroll-visible', selector]); },
        async click() { page.calls.push(['click', selector]); },
      };
      const hiddenCandidate = {
        async isVisible() { return false; },
        async scrollIntoViewIfNeeded() {
          page.calls.push(['scroll-hidden', selector]);
          throw new Error('hidden continuation duplicate must not be scrolled');
        },
      };
      item.count = async () => 2;
      item.nth = index => index === 0 ? hiddenCandidate : visibleCandidate;
    }
    return item;
  };
  return page;
}

function staleAppliedResultPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-capability-apply-operation') item.getAttribute = async name => name === 'data-classical-capability-apply-state' ? 'ready' : null;
    return item;
  };
  return page;
}

function recoveringRoutePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let firstAttempt = true;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-build-task') {
      item.selectOption = async value => {
        if (firstAttempt) {
          firstAttempt = false;
          throw new Error('TimeoutError: route event transport expired');
        }
      };
      item.getAttribute = async name => name === 'value' ? 'route-a' : null;
    }
    return item;
  };
  return page;
}

function settledRouteNoopPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-build-task') {
      item.evaluate = async (callback, expected) => callback({value: 'route-a'}, expected);
      item.selectOption = async value => { page.calls.push(['unexpected-select', value]); };
    }
    if (selector === '#classical-build-task option') {
      item.evaluateAll = async () => ['route-a'];
    }
    return item;
  };
  return page;
}

function settledRouteDataAttributePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-build-task') {
      item.evaluate = async (callback, expected) => callback({
        value: 'vnc:application',
        getAttribute(name) { return name === 'data-build-task-operation' ? 'vnc:application' : null; },
      }, expected);
      item.selectOption = async value => { page.calls.push(['unexpected-select', value]); };
    }
    if (selector === '#classical-build-task option') {
      item.evaluateAll = async () => ['option:id%3Aclassical-capability-navigator-operation:vnc%3Aapplication'];
    }
    return item;
  };
  return page;
}

function mismatchedRouteDataAttributePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let currentValue = 'option:id%3Aclassical-construction-operation:none';
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-build-task') {
      item.evaluate = async (callback, expected) => callback({
        get value() { return currentValue; },
        getAttribute(name) { return name === 'data-build-task-operation' ? 'vnc:application' : null; },
      }, expected);
      item.selectOption = async value => {
        currentValue = value;
        page.calls.push(['select', selector, value]);
      };
    }
    if (selector === '#classical-build-task option') {
      item.evaluateAll = async () => ['option:id%3Aclassical-capability-navigator-operation:vnc%3Aapplication'];
    }
    return item;
  };
  return page;
}

function routePlanResetPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  const target = 'option:id%3Aclassical-construction-operation:none';
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-build-task') {
      item.evaluate = async (callback, expected) => callback({value: target}, expected);
      item.selectOption = async value => { page.calls.push(['select', selector, value]); };
    }
    if (selector === '#classical-build-task option') item.evaluateAll = async () => [target];
    if (selector === '#classical-capability-operation-plan-status') item.innerText = async () => 'Choose an available operation for this Source.';
    return item;
  };
  return page;
}

function dispatchRoutePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-build-task') {
      item.selectOption = async () => { throw new Error('route transport expired before native select'); };
      item.evaluate = async (callback, value) => {
        page.calls.push(['evaluate', selector, value]);
        const element = {
          value: '',
          disabled: false,
          readOnly: false,
          options: [{value, disabled: false, hidden: false, parentElement: {disabled: false, hidden: false}}],
          ownerDocument: {defaultView: {Event: class Event { constructor(type, init) { this.type = type; this.init = init; } }}},
          dispatchEvent() { page.calls.push(['dispatch', selector, value]); return true; },
        };
        return callback(element, value);
      };
    }
    return item;
  };
  return page;
}

function canonicalRouteDispatchPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-build-task') {
      item.selectOption = async () => { throw new Error('display route transport expired'); };
      item.evaluate = async () => false;
    }
    if (selector === '#classical-capability-navigator-operation') {
      item.evaluate = async (callback, value) => {
        page.calls.push(['canonical-route-evaluate', selector, value]);
        const element = {ownerDocument: {defaultView: {dispatchClassicalConstructionChoice(control, nextValue) {
          page.calls.push(['canonical-route-dispatch', nextValue]);
          return true;
        }}}};
        return callback(element, value);
      };
    }
    return item;
  };
  return page;
}

function encodedCanonicalRouteOwnerPreferredPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let routeSelected = false;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-build-task') {
      item.selectOption = async () => {
        page.calls.push(['display-route-native-select']);
        throw new Error('display route transport expired');
      };
      item.evaluate = async (callback, expected) => callback({value: routeSelected ? expected.value : ''}, expected);
    }
    if (selector === '#classical-build-task option') {
      item.evaluateAll = async () => ['option:id%3Aclassical-capability-navigator-operation:clause%3Acomposition'];
    }
    if (selector === '#classical-capability-navigator-operation') {
      item.evaluate = async (callback, value) => {
        page.calls.push(['canonical-route-evaluate', selector, value]);
        const element = {
          disabled: false,
          readOnly: false,
          options: [{value, disabled: false, hidden: false, parentElement: {disabled: false, hidden: false}}],
          ownerDocument: {defaultView: {Event: class Event { constructor(type, init) { this.type = type; this.init = init; } }}},
          dispatchEvent() { routeSelected = true; page.calls.push(['canonical-route-dispatch', value]); return true; },
        };
        return callback(element, value);
      };
    }
    return item;
  };
  return page;
}

function canonicalRouteNativeOwnerPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-build-task') {
      item.selectOption = async () => { throw new Error('display route transport expired'); };
      item.evaluate = async () => false;
    }
    if (selector === '#classical-build-task option') {
      item.evaluateAll = async () => ['option:id%3Aclassical-capability-navigator-operation:clause%3Acomposition'];
    }
    if (selector === '#classical-capability-navigator-operation') {
      item.evaluate = async () => false;
      item.selectOption = async value => { page.calls.push(['canonical-route-native-select', value]); };
    }
    return item;
  };
  return page;
}

function recoveringMakePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let firstAttempt = true;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-capability-apply-operation') {
      item.click = async () => {
        if (firstAttempt) {
          firstAttempt = false;
          throw new Error('TimeoutError: Make transport expired');
        }
      };
      item.getAttribute = async name => name === 'data-classical-capability-apply-state' ? 'applied' : null;
    }
    return item;
  };
  return page;
}

function hangingMakeInspectionPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let applied = false;
  let firstInspection = true;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-capability-apply-operation') {
      item.click = async () => new Promise(() => {});
      item.getAttribute = async name => {
        if (name !== 'data-classical-capability-apply-state') return null;
        if (applied) return 'applied';
        if (firstInspection) {
          firstInspection = false;
          return new Promise(() => {});
        }
        return null;
      };
      item.evaluate = async callback => {
        const element = {click() { applied = true; }};
        const result = callback(element);
        await new Promise(resolve => setTimeout(resolve, 0));
        return result;
      };
    }
    return item;
  };
  return page;
}

function lingeringMakeTransportPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let applied = false;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-capability-apply-operation') {
      item.click = async options => {
        page.calls.push(['make-click', options]);
        return new Promise((_, reject) => setTimeout(() => reject(new Error('native Make transport expired')), options?.timeout ?? 5000));
      };
      item.getAttribute = async name => name === 'data-classical-capability-apply-state' && applied ? 'applied' : null;
      item.evaluate = async callback => {
        const element = {click() { applied = true; }};
        const result = callback(element);
        await new Promise(resolve => setTimeout(resolve, 0));
        return result;
      };
    }
    return item;
  };
  return page;
}

function longSettlingMakePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let applied = false;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-capability-apply-operation') {
      item.click = async options => {
        page.calls.push(['make-click', options]);
        await new Promise(resolve => setTimeout(resolve, 800));
        applied = true;
      };
      item.getAttribute = async name => name === 'data-classical-capability-apply-state'
        ? (applied ? 'applied' : 'ready') : null;
    }
    if (selector === '#classical-result-panel') {
      item.innerText = async () => applied ? 'Result ready. New.' : 'Result ready. Old.';
    }
    return item;
  };
  return page;
}

function canonicalProjectionMakePage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let applied = false;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-capability-apply-operation') {
      item.click = async () => { applied = true; };
      item.getAttribute = async name => name === 'data-classical-capability-apply-state'
        ? (applied ? 'applied' : 'ready') : null;
    }
    if (selector === '#classical-result-panel') {
      item.innerText = async () => applied ? 'Ninemi\nWork with Result' : 'Waiting';
    }
    if (selector === '#classical-result-panel [data-classical-result-primary-answer="true"]') {
      item.count = async () => applied ? 1 : 0;
    }
    return item;
  };
  return page;
}

function hiddenChoiceMirrorPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-rule-logic-vnc-voice') item.isVisible = async () => false;
    return item;
  };
  return page;
}

function inventoryChoiceMirrorPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-rule-logic-late-variant') {
      item.isVisible = async () => false;
      item.selectOption = async () => { throw new Error('hidden native choice must use its inventory mirror'); };
    }
    if (selector.includes('[data-composition-choice-for="classical-rule-logic-late-variant"]')) {
      item.count = async () => 0;
    }
    if (selector === '#classical-rule-logic-late-variant-choices') {
      item.isVisible = async () => true;
      item.isEnabled = async () => true;
      item.selectOption = async value => { page.calls.push(['inventory-select', selector, value]); };
    }
    return item;
  };
  return page;
}

function inventoryChoiceDispatchPage() {
  const page = inventoryChoiceMirrorPage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-rule-logic-late-variant-choices') {
      item.selectOption = async () => { throw new Error('inventory native transport stalled'); };
      item.evaluate = async (callback, value) => {
        const element = {
          value: '',
          disabled: false,
          readOnly: false,
          options: [{value, disabled: false, hidden: false, parentElement: {disabled: false, hidden: false}}],
          ownerDocument: {defaultView: {Event: class Event { constructor(type, init) { this.type = type; this.init = init; } }}},
          dispatchEvent() { page.calls.push(['inventory-dispatch', selector, value]); return true; },
        };
        return callback(element, value);
      };
    }
    return item;
  };
  return page;
}

function capabilityChoiceDispatchPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let selected = '';
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector.includes('data-classical-capability-choice-id="subject"')) {
      item.selectOption = async () => { throw new Error('capability native transport stalled'); };
      item.evaluate = async (callback, nextValue) => {
        const element = {
          get value() { return selected; },
          set value(value) { selected = value; },
          disabled: false, readOnly: false,
          options: [{value: '3sg', disabled: false, hidden: false}],
          ownerDocument: {defaultView: {Event: class Event { constructor(type, init) { this.type = type; this.init = init; } }}},
          dispatchEvent() { page.calls.push(['capability-dispatch', selector, selected]); return true; },
        };
        return callback(element, nextValue);
      };
    }
    return item;
  };
  return page;
}

function constructionChoiceDispatchPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let selected = '';
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector === '#classical-deverbal-nnc-patientive-family') {
      item.selectOption = async () => { throw new Error('construction native transport stalled'); };
      item.evaluate = async (callback, nextValue) => {
        const element = {
          get value() { return selected; },
          set value(value) { selected = value; },
          disabled: false, readOnly: false,
          options: [{value: 'passive-core', disabled: false, hidden: false}],
          ownerDocument: {defaultView: {Event: class Event { constructor(type, init) { this.type = type; this.init = init; } }}},
          dispatchEvent() { page.calls.push(['construction-dispatch', selector, selected]); return true; },
        };
        return callback(element, nextValue);
      };
    }
    return item;
  };
  return page;
}

function relationChoiceMirrorPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector.includes('[data-composition-choice-for="clause-choice:relation"]')) {
      item.count = async () => 1;
    }
    return item;
  };
  return page;
}

function relationChoiceNativeTransportPage() {
  const page = relationChoiceMirrorPage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector.includes('[data-composition-choice-for="clause-choice:relation"]')) {
      item.evaluate = async () => { page.calls.push(['dispatch', selector]); return true; };
    }
    return item;
  };
  return page;
}

function relationChoiceDispatchPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector.includes('[data-composition-choice-for="clause-choice:relation"]')) {
      item.count = async () => 0;
    }
    if (selector.includes('data-classical-clause-relation-decision')) {
      item.isVisible = async () => true;
      item.selectOption = async () => { throw new Error('stale native decision control'); };
      item.evaluate = async (callback, value) => {
        page.calls.push(['evaluate', selector, value]);
        const element = {
          value: '',
          disabled: false,
          readOnly: false,
          options: [{value: 'manner', disabled: false, hidden: false}],
          ownerDocument: {defaultView: {Event: class Event { constructor(type, init) { this.type = type; this.init = init; } }}},
          dispatchEvent() { page.calls.push(['dispatch', selector, value]); return true; },
        };
        return callback(element, value);
      };
    }
    return item;
  };
  return page;
}

function relationChoicePublicTransportPreferredPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  let value = '';
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector.includes('[data-composition-choice-for="clause-choice:')) item.count = async () => 0;
    if (selector.includes('data-classical-clause-relation-decision')) {
      item.isVisible = async () => true;
      item.selectOption = async nextValue => { page.calls.push(['native-select', selector, nextValue]); value = nextValue; };
      item.evaluate = async (callback, nextValue) => {
        const element = {
          value,
          disabled: false,
          readOnly: false,
          options: [{value: nextValue, disabled: false, hidden: false}],
          ownerDocument: {defaultView: {
            Event: class Event { constructor(type, init) { this.type = type; this.init = init; } },
            dispatchClassicalConstructionChoice() { page.calls.push(['owner-dispatch', selector, nextValue]); return true; },
          }},
          dispatchEvent() { value = nextValue; page.calls.push(['public-dispatch', selector, nextValue]); return true; },
        };
        const result = await callback(element, nextValue);
        return result;
      };
    }
    return item;
  };
  return page;
}

function hiddenRelationChoiceDispatchPage() {
  const page = fakePage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector.includes('[data-composition-choice-for="clause-choice:')) item.count = async () => 0;
    if (selector.includes('data-classical-clause-relation-decision')) {
      item.isVisible = async () => false;
      item.count = async () => selector.includes(':not([aria-hidden="true"])') ? 0 : 1;
      item.selectOption = async () => { throw new Error('hidden native decision control requires public dispatch'); };
      item.evaluate = async (callback, value) => {
        page.calls.push(['evaluate-hidden', selector, value]);
        const element = {
          value: '', disabled: false, readOnly: false,
          options: [{value: 'none', disabled: false, hidden: false}],
          ownerDocument: {defaultView: {Event: class Event { constructor(type, init) { this.type = type; this.init = init; } }}},
          dispatchEvent() { page.calls.push(['dispatch-hidden', selector, value]); return true; },
        };
        return callback(element, value);
      };
    }
    return item;
  };
  return page;
}

function rightwardChoicePublicSelectPage() {
  const page = relationChoicePublicTransportPreferredPage();
  const originalLocator = page.locator;
  page.locator = selector => {
    const item = originalLocator(selector);
    if (selector.includes('[data-composition-choice-for="clause-choice:rightward-modifier"]')) {
      item.count = async () => 1;
      item.isVisible = async () => true;
      item.click = async () => { page.calls.push(['mirror-click', selector]); };
    }
    if (selector.includes('data-classical-clause-relation-decision="rightward-modifier"')) item.isVisible = async () => false;
    return item;
  };
  return page;
}

test('public journey uses settled navigation, visible controls, and explicit click accounting', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'run-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {baseUrl: 'http://example.test', readyWaitMs: 7, actionTimeout: 99});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.equal(result.pointerClicks, 4);
  assert.equal(result.recoveryCount, 0);
  assert.equal(result.readinessWaitMs, 7);
  assert.equal(result.actionTimings.length, 4);
  assert.deepEqual(page.calls[0], ['goto', 'http://example.test', {waitUntil: 'domcontentloaded', timeout: 60000}]);
  assert.ok(page.calls.some(call => call[0] === 'scroll'));
});

test('public route timeout is recovered from the settled selected route', async () => {
  const page = recoveringRoutePage();
  const result = await executePublicCell(page, {
    runId: 'route-recovery-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.recoveryCount, 1);
  assert.equal(result.pointerClicks, 4);
  assert.equal(result.elapsedMs, null);
  assert.equal(result.actionTimings.find(timing => timing.kind === 'route-select').elapsedMs, null);
});

test('continuation timeout falls back to the public DOM click before staging the next Source', async () => {
  const page = continuationTransportFallbackPage();
  const result = await executePublicCell(page, {
    runId: 'continuation-transport-fallback-1', taskId: 'clause-composition', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    prelude: [{kind: 'continue'}], requiredChoices: [],
  }, {readyWaitMs: 0, actionTimeout: 99});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.recoveryCount, 1);
  assert.ok(page.calls.some(call => call[0] === 'dom-click' && call[1].includes('continuation-kind')));
});

test('continuation uses the native click transport before DOM recovery', async () => {
  const page = continuationNativeTransportPreferredPage();
  const result = await executePublicCell(page, {
    runId: 'continuation-native-first-1', taskId: 'clause-composition', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    prelude: [{kind: 'continue'}], requiredChoices: [],
  }, {readyWaitMs: 0, actionTimeout: 99});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.recoveryCount, 0);
  const transportCalls = page.calls.filter(call => ['native-click', 'evaluate-click', 'dom-click'].includes(call[0]));
  assert.equal(transportCalls[0][0], 'native-click');
  assert.equal(transportCalls[0][2].force, true);
  assert.equal(transportCalls[0][2].noWaitAfter, true);
  assert.equal(transportCalls.some(call => call[0] === 'evaluate-click'), false);
});

test('already-settled public route skips duplicate native selection', async () => {
  const page = settledRouteNoopPage();
  const result = await executePublicCell(page, {
    runId: 'route-noop-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.recoveryCount, 0);
  assert.equal(result.pointerClicks, 3);
  assert.equal(page.calls.some(call => call[0] === 'unexpected-select'), false);
});

test('already-settled encoded route skips duplicate selection from operation data attribute', async () => {
  const page = settledRouteDataAttributePage();
  const result = await executePublicCell(page, {
    runId: 'route-data-noop-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'option:id%3Aclassical-capability-navigator-operation:vnc%3Aapplication', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.equal(result.pointerClicks, 3);
  assert.equal(page.calls.some(call => call[0] === 'unexpected-select'), false);
});

test('route data attribute does not mask a different selected route value', async () => {
  const page = mismatchedRouteDataAttributePage();
  const result = await executePublicCell(page, {
    runId: 'route-data-mismatch-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'option:id%3Aclassical-capability-navigator-operation:vnc%3Aapplication', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.equal(result.pointerClicks, 4);
  assert.equal(page.calls.some(call => call[0] === 'select' && call[1] === '#classical-build-task'), true);
});

test('matching route is reselected when the operation plan has reset', async () => {
  const page = routePlanResetPage();
  const result = await executePublicCell(page, {
    runId: 'route-plan-reset-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'option:id%3Aclassical-construction-operation:none', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.equal(result.pointerClicks, 4);
  assert.equal(page.calls.some(call => call[0] === 'select' && call[1] === '#classical-build-task'), true);
});

test('route selection dispatches the public change when native select transport stalls', async () => {
  const page = dispatchRoutePage();
  const result = await executePublicCell(page, {
    runId: 'route-dispatch-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.recoveryCount, 0);
  assert.ok(page.calls.some(call => call[0] === 'dispatch' && call[2] === 'route-a'));
});

test('route selection can dispatch through the canonical owner navigator', async () => {
  const page = canonicalRouteDispatchPage();
  const result = await executePublicCell(page, {
    runId: 'route-canonical-dispatch-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'canonical-route-dispatch' && call[1] === 'route-a'));
});

test('encoded navigator routes prefer the canonical owner before the display menu', async () => {
  const page = encodedCanonicalRouteOwnerPreferredPage();
  const result = await executePublicCell(page, {
    runId: 'route-canonical-owner-first-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'option:id%3Aclassical-capability-navigator-operation:clause%3Acomposition', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'canonical-route-dispatch' && call[1] === 'clause:composition'));
  assert.equal(page.calls.some(call => call[0] === 'display-route-native-select'), false);
});

test('route selection falls back to the canonical owner native control', async () => {
  const page = canonicalRouteNativeOwnerPage();
  const result = await executePublicCell(page, {
    runId: 'route-canonical-native-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'option:id%3Aclassical-capability-navigator-operation:clause%3Acomposition', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'canonical-route-native-select' && call[1] === 'clause:composition'));
});

test('public Make timeout is recovered from the applied Result state', async () => {
  const page = recoveringMakePage();
  const result = await executePublicCell(page, {
    runId: 'make-recovery-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.recoveryCount, 1);
  assert.equal(result.elapsedMs, null);
  assert.equal(result.actionTimings.find(timing => timing.kind === 'make').elapsedMs, null);
});

test('public Make watchdog bypasses a hanging state inspection before DOM recovery', async () => {
  const page = hangingMakeInspectionPage();
  const result = await executePublicCell(page, {
    runId: 'make-inspection-hang-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0, actionTimeout: 1200});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.equal(result.recoveryCount, 1);
  assert.equal(result.elapsedMs, null);
});

test('public Make watchdog bounds the abandoned native transport', async () => {
  const page = lingeringMakeTransportPage();
  const result = await executePublicCell(page, {
    runId: 'make-transport-bound-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha', requiredChoices: [],
  }, {readyWaitMs: 0, actionTimeout: 5000});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  const makeCall = page.calls.find(call => call[0] === 'make-click');
  assert.ok(makeCall, 'native Make transport should be attempted first');
  assert.ok(makeCall[1].timeout <= 750, `native timeout was ${makeCall[1].timeout}`);
});

test('canonical Result projection settles Make without the legacy ready prose', async () => {
  const page = canonicalProjectionMakePage();
  const result = await executePublicCell(page, {
    runId: 'make-canonical-projection-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha', requiredChoices: [], expectedResultText: 'Ninemi',
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.equal(result.lineagePreserved, true);
});

test('prepared parent may use a bounded long Make transport without recovery credit loss', async () => {
  const page = longSettlingMakePage();
  const result = await executePublicCell(page, {
    runId: 'make-long-parent-1', taskId: 'prepared-parent', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha', requiredChoices: [],
    makeTransportTimeoutMs: 1200,
  }, {readyWaitMs: 0, actionTimeout: 2000});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.equal(result.recoveryCount, 0, JSON.stringify(result));
  assert.equal(result.actionTimings.find(timing => timing.kind === 'make').recovered, false);
  assert.equal(page.calls.find(call => call[0] === 'make-click')[1].timeout, 1200);
});

test('hidden native choices use the visible public choice mirror', async () => {
  const page = hiddenChoiceMirrorPage();
  const result = await executePublicCell(page, {
    runId: 'mirror-choice-1', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    requiredChoices: [{selector: '#classical-rule-logic-vnc-voice', value: 'passive'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'click' && call[1].includes('data-composition-choice-for="classical-rule-logic-vnc-voice"')));
});

test('hidden native choices use the visible inventory mirror select', async () => {
  const page = inventoryChoiceMirrorPage();
  const result = await executePublicCell(page, {
    runId: 'inventory-mirror-choice-1', taskId: 'vnc-derivational-operation', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    requiredChoices: [{selector: '#classical-rule-logic-late-variant', value: 'ordinary-long'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'inventory-select' && call[2] === 'ordinary-long'));
});

test('inventory mirror choices dispatch the public change before native select transport', async () => {
  const page = inventoryChoiceDispatchPage();
  const result = await executePublicCell(page, {
    runId: 'inventory-dispatch-choice-1', taskId: 'vnc-derivational-operation', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    requiredChoices: [{selector: '#classical-rule-logic-late-variant', value: 'ordinary-long'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.recoveryCount, 0);
  assert.ok(page.calls.some(call => call[0] === 'inventory-dispatch' && call[2] === 'ordinary-long'));
  assert.equal(page.calls.some(call => call[0] === 'inventory-select'), false);
});

test('capability choices dispatch the public owner change before native select transport', async () => {
  const page = capabilityChoiceDispatchPage();
  const result = await executePublicCell(page, {
    runId: 'capability-dispatch-choice-1', taskId: 'vnc-application', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    requiredChoices: [{selector: '[data-classical-capability-choice-id="subject"]', value: '3sg'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.recoveryCount, 0);
  assert.ok(page.calls.some(call => call[0] === 'capability-dispatch' && call[2] === '3sg'));
  assert.equal(page.calls.some(call => call[0] === 'select' && call[1].includes('data-classical-capability-choice-id="subject"')), false);
});

test('construction choices dispatch the public owner change before native select transport', async () => {
  const page = constructionChoiceDispatchPage();
  const result = await executePublicCell(page, {
    runId: 'construction-dispatch-choice-1', taskId: 'nnc-deverbal', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    requiredChoices: [{selector: '#classical-deverbal-nnc-patientive-family', value: 'passive-core'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.recoveryCount, 0);
  assert.ok(page.calls.some(call => call[0] === 'construction-dispatch' && call[2] === 'passive-core'));
  assert.equal(page.calls.some(call => call[0] === 'select' && call[1] === '#classical-deverbal-nnc-patientive-family'), false);
});

test('clause-relation choices use their visible owner mirror before native dispatch', async () => {
  const page = relationChoiceMirrorPage();
  const result = await executePublicCell(page, {
    runId: 'relation-mirror-1', taskId: 'clause-adverbial', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    requiredChoices: [{selector: 'select[data-classical-clause-relation-decision="relation"]:visible', value: 'manner'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'click' && call[1].includes('data-composition-choice-for="clause-choice:relation"')));
});

test('clause-relation mirror choices prefer the public pointer transport before DOM recovery', async () => {
  const page = relationChoiceNativeTransportPage();
  const result = await executePublicCell(page, {
    runId: 'relation-mirror-transport-1', taskId: 'clause-adverbial', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    requiredChoices: [{selector: 'select[data-classical-clause-relation-decision="relation"]', value: 'manner'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(page.calls.some(call => call[0] === 'dispatch'), false);
  assert.ok(page.calls.some(call => call[0] === 'click' && call[1].includes('data-composition-choice-for="clause-choice:relation"')));
});

test('clause-relation choices dispatch through the public select when the native node can be replaced', async () => {
  const page = relationChoiceDispatchPage();
  const result = await executePublicCell(page, {
    runId: 'relation-dispatch-1', taskId: 'clause-adverbial', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    requiredChoices: [{selector: 'select[data-classical-clause-relation-decision="relation"]:visible', value: 'manner'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.recoveryCount, 0);
  assert.ok(page.calls.some(call => call[0] === 'dispatch' && call[2] === 'manner'));
});

test('clause-relation choices prefer the public semantic change before owner staging', async () => {
  const page = relationChoicePublicTransportPreferredPage();
  const result = await executePublicCell(page, {
    runId: 'relation-public-transport-1', taskId: 'clause-composition', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    requiredChoices: [{selector: 'select[data-classical-clause-relation-decision="relation"]:visible', value: 'manner'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'public-dispatch' && call[2] === 'manner'));
  assert.equal(page.calls.some(call => call[0] === 'owner-dispatch'), false);
});

test('hidden clause choices fall back to the raw public select when the visible projection is absent', async () => {
  const page = hiddenRelationChoiceDispatchPage();
  const result = await executePublicCell(page, {
    runId: 'hidden-relation-dispatch-1', taskId: 'clause-composition', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    requiredChoices: [{selector: 'select[data-classical-clause-relation-decision="rightward-modifier"]', value: 'none'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.ok(page.calls.some(call => call[0] === 'dispatch-hidden' && call[2] === 'none'), JSON.stringify(page.calls));
});

test('rightward clause choice prefers the public select transition over a stale mirror', async () => {
  const page = rightwardChoicePublicSelectPage();
  const result = await executePublicCell(page, {
    runId: 'rightward-public-transport-1', taskId: 'clause-composition', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:chihcha',
    requiredChoices: [{selector: 'select[data-classical-clause-relation-decision="rightward-modifier"]', value: 'none'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.ok(page.calls.some(call => call[0] === 'public-dispatch' && call[2] === 'none'));
  assert.equal(page.calls.some(call => call[0] === 'mirror-click'), false);
});

test('route-required choices occur after route selection and are counted once', () => {
  const sequence = buildPublicCellActionSequence({routeId: 'route-a', sourceState: 'vnc:chihcha', requiredChoices: [{selector: 'x', value: 'y'}]});
  assert.deepEqual(sequence.map(step => step.kind), ['reload', 'source', 'commit', 'route', 'choice', 'make']);
});

test('repeat-in-progress can reuse an accepted Source without reload or Source commit', async () => {
  const sequence = buildPublicCellActionSequence({routeId: 'route-a', sourceState: 'nnc:cal', context: 'repeat-in-progress', reuseAcceptedSource: true, requiredChoices: []});
  assert.deepEqual(sequence.map(step => step.kind), ['route', 'make']);
  const page = fakePage();
  const result = await executePublicCell(page, {runId: 'repeat-1', taskId: 'simple-whole-stem', context: 'repeat-in-progress', reuseAcceptedSource: true, routeId: 'route-a', sourceState: 'nnc:cal', requiredChoices: []}, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.pointerClicks, 2);
  assert.equal(result.activationUnits, 2);
  assert.equal(page.calls.filter(call => call[0] === 'goto').length, 0);
});

test('prepared parent can start from a fresh page through generic public Source input', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'generic-parent-stage-1', taskId: 'particle-result',
    context: 'repeat-in-progress', reuseAcceptedSource: true,
    stageParentFromGenericInput: true,
    routeId: 'route-a', sourceState: 'continuation:vnc-application',
    parentPreparation: {
      sourceState: 'vnc:nemi', routeId: 'vnc:application',
      make: true, continueEntireResult: true,
    },
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.equal(page.calls.filter(call => call[0] === 'goto').length, 1);
  const sourceIndex = page.calls.findIndex(call => call[0] === 'fill' && call[1] === '#classical-source-whole');
  const routeIndex = page.calls.findIndex(call => call[0] === 'select' && call[1] === '#classical-build-task');
  assert.ok(sourceIndex < routeIndex, JSON.stringify(page.calls));
});

test('repeat continuation Source state remains executable without rebuilding the parent', async () => {
  const sequence = buildPublicCellActionSequence({routeId: 'route-a', sourceState: 'continuation:vnc-application', context: 'repeat-in-progress', reuseAcceptedSource: true, requiredChoices: []});
  assert.deepEqual(sequence.map(step => step.kind), ['route', 'make']);
  const page = fakePage();
  const result = await executePublicCell(page, {runId: 'repeat-continuation-1', taskId: 'ordered-voice', context: 'repeat-in-progress', reuseAcceptedSource: true, routeId: 'route-a', sourceState: 'continuation:vnc-application', requiredChoices: []}, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.pointerClicks, 2);
});

test('repeat route can reset stale choices before selecting a restored route', () => {
  const sequence = buildPublicCellActionSequence({routeId: 'route-a', sourceState: 'nnc:cal', context: 'repeat-in-progress', reuseAcceptedSource: true, resetChoicesBeforeRepeat: true});
  assert.deepEqual(sequence.map(step => step.kind), ['reset-choices', 'route', 'make']);
});

test('repeat route restores an exact parent before resetting and making', () => {
  const sequence = buildPublicCellActionSequence({
    routeId: 'route-a', sourceState: 'nnc:cal', context: 'repeat-in-progress', reuseAcceptedSource: true,
    parentRestore: {
      openSelector: '#history-open', nodeSelector: '#history-node', nodeValue: 'history-1',
      actionSelector: '#history-continue', closeSelector: '#history-close', settledSelector: '#result-panel', expectedParentText: 'Pachōlo',
    }, resetChoicesBeforeRepeat: true,
  });
  assert.deepEqual(sequence.map(step => step.kind), ['restore-parent', 'reset-choices', 'route', 'make']);
});

test('repeat execution restores the parent before route selection', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'repeat-parent-1', taskId: 'clause-adverbial', context: 'repeat-in-progress',
    routeId: 'route-a', sourceState: 'nnc:cal', reuseAcceptedSource: true,
    parentRestore: {
      openSelector: '#history-open', nodeSelector: '#history-node', nodeValue: 'history-1', closeSelector: '#history-close',
      actionSelector: '#history-continue', settledSelector: '#classical-result-panel', expectedParentText: 'Result ready.',
    }, requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  const restoreIndex = page.calls.findIndex(call => call[0] === 'click' && call[1] === '#history-continue');
  const closeIndex = page.calls.findIndex(call => call[0] === 'click' && call[1] === '#history-close');
  const routeIndex = page.calls.findIndex(call => call[0] === 'select' && call[1] === '#classical-build-task');
  assert.ok(restoreIndex >= 0 && closeIndex > restoreIndex && routeIndex > closeIndex);
});

test('repeat execution restores a hidden history select through its public mirror', async () => {
  const page = hiddenHistoryMirrorPage();
  const result = await executePublicCell(page, {
    runId: 'repeat-hidden-history-mirror-1', taskId: 'repeat-parent', context: 'repeat-in-progress',
    routeId: 'route-a', sourceState: 'continuation:vnc-application', reuseAcceptedSource: true,
    parentRestore: {
      openSelector: '#history-open', nodeSelector: '#classical-grammar-workspace-history-node', nodeValue: 'history-1',
      actionSelector: '#history-continue', closeSelector: '#history-close', settledSelector: '#classical-result-panel',
      expectedParentText: 'Result ready.',
    },
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'click' && call[1].includes('data-composition-choice-for')));
});

test('repeat execution stages a hidden history parent through generic public dispatch when no mirror exists', async () => {
  const page = hiddenHistoryDispatchPage();
  const result = await executePublicCell(page, {
    runId: 'repeat-hidden-history-dispatch-1', taskId: 'repeat-parent', context: 'repeat-in-progress',
    routeId: 'route-a', sourceState: 'continuation:vnc-application', reuseAcceptedSource: true,
    parentRestore: {
      openSelector: '#history-open', nodeSelector: '#classical-grammar-workspace-history-node', nodeValue: 'history-1',
      actionSelector: '#history-continue', closeSelector: '#history-close', settledSelector: '#classical-result-panel',
      expectedParentText: 'Result ready.',
    },
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.ok(page.calls.some(call => call[0] === 'dispatch' && call[1] === '#classical-grammar-workspace-history-node' && call[2] === 'history-1'), JSON.stringify(page.calls));
});

test('repeat route measurements can report parent setup separately from route execution', async () => {
  const page = hiddenHistoryMirrorPage();
  const result = await executePublicCell(page, {
    runId: 'repeat-route-only-1', taskId: 'repeat-parent', context: 'repeat-in-progress',
    routeId: 'route-a', sourceState: 'continuation:vnc-application', reuseAcceptedSource: true,
    measureRouteOnlyAfterParentRestore: true,
    parentRestore: {
      openSelector: '#history-open', nodeSelector: '#classical-grammar-workspace-history-node', nodeValue: 'history-1',
      actionSelector: '#history-continue', closeSelector: '#history-close', settledSelector: '#classical-result-panel',
      expectedParentText: 'Result ready.',
    },
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(Number.isFinite(result.setupElapsedMs), true);
});

test('repeat execution can use the public one-click exact-build reuse affordance', async () => {
  const page = hiddenHistoryMirrorPage();
  const result = await executePublicCell(page, {
    runId: 'repeat-quick-history-1', taskId: 'repeat-parent', context: 'repeat-in-progress',
    routeId: 'route-a', sourceState: 'continuation:vnc-application', reuseAcceptedSource: true,
    parentRestore: {
      openSelector: '#history-open', quickUseSelector: '[data-classical-history-quick-use-node="history-1"]',
      closeSelector: '#history-close', settledSelector: '#classical-result-panel', expectedParentText: 'Result ready.',
    },
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'click' && call[1].includes('data-classical-history-quick-use-node')));
  assert.equal(page.calls.some(call => call[0] === 'select' && call[1] === '#classical-grammar-workspace-history-node'), false);
});

test('NNC Source mode targets the semantic basal-unit button instead of positional visibility', async () => {
  const page = sourceModeAttributePage();
  const result = await executePublicCell(page, {
    runId: 'semantic-nnc-source-mode-1', taskId: 'simple-whole-stem', context: 'first-use',
    routeId: 'route-a', sourceState: 'nnc:cal', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'click' && call[1] === '#classical-basal-unit-controls button[data-classical-basal-unit="nnc"]'));
});

test('repeat execution skips an unavailable reset-choices control', async () => {
  const page = hiddenHistoryMirrorPage();
  const result = await executePublicCell(page, {
    runId: 'repeat-hidden-reset-1', taskId: 'repeat-parent', context: 'repeat-in-progress',
    routeId: 'route-a', sourceState: 'continuation:vnc-application', reuseAcceptedSource: true,
    resetChoicesBeforeRepeat: true,
    parentRestore: {openSelector:'#history-open', nodeSelector:'#classical-grammar-workspace-history-node', nodeValue:'history-1', actionSelector:'#history-continue', closeSelector:'#history-close', settledSelector:'#classical-result-panel', expectedParentText:'Result ready.'},
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(page.calls.some(call => call[0] === 'click' && call[1] === '#composition-reset-choices'), false);
});

test('encoded Source fixtures preserve route-specific NNC source use', () => {
  assert.deepEqual(parsePublicSourceState('nnc:cal-quantitative'), {unit: 'nnc', stem: 'cal', sourceUse: 'quantitative-predicate'});
  assert.deepEqual(parsePublicSourceState('nnc:icn-īuh-attested-cell'), {unit: 'nnc', stem: 'icn-īuh', sourceUse: 'attested-cell'});
  assert.deepEqual(parsePublicSourceState('nnc:huel-lexical-adverbial'), {unit: 'nnc', stem: 'huel', sourceUse: 'nounstem'});
  assert.deepEqual(parsePublicSourceState('nnc:tle-māi'), {unit: 'nnc', stem: 'tle-māi', sourceUse: 'nounstem', pickerExample: 'tle-māi'});
  assert.deepEqual(parsePublicSourceState('vnc:nemi'), {
    unit: 'vnc', stem: 'nemi', sourceUse: '',
    typedParent: {choice: 'intransitive|nemi', verbClass: 'B', valence: 'intransitive'},
  });
});

test('canonical relational Source fixtures preserve their picker identity', () => {
  assert.deepEqual(parsePublicSourceState('nnc:relational:huan-company'), {
    unit: 'nnc', stem: 'huān', sourceUse: 'nounstem', relationalExample: 'relational:huan-company',
  });
});

test('canonical adverbial route can select its public construction alias', () => {
  const sequence = buildPublicCellActionSequence({
    routeId: 'option:id%3Aclassical-capability-navigator-operation:nnc%3Aadverbial',
    publicRouteId: 'option:id%3Aclassical-construction-operation:adverbial-nuclear',
    sourceState: 'nnc:huel-lexical-adverbial',
    context: 'first-use',
  });
  assert.equal(sequence.at(-2).kind, 'route');
  assert.equal(sequence.at(-2).routeId, 'option:id%3Aclassical-construction-operation:adverbial-nuclear');
});

test('retained generic VNC parent uses the canonical nominal owner route', () => {
  const canonical = 'option:id%3Aclassical-capability-navigator-operation:grammar%3Anominal-construction';
  const sequence = buildPublicCellActionSequence({
    routeId: canonical,
    publicRouteId: canonical,
    sourceState: 'vnc:nemi',
    context: 'repeat-in-progress',
    reuseAcceptedSource: true,
    prelude: [{kind: 'continue'}],
  });
  assert.equal(sequence.at(-2).kind, 'route');
  assert.equal(sequence.at(-2).routeId, canonical);
  assert.equal(sequence.at(-3).kind, 'prelude-continue');
  assert.equal(sequence.some(step => step.kind === 'route' && step.routeId.includes('classical-construction-operation:nominal-embed-vnc')), false,
    'the retained Result path must not silently switch to the Source-editor alias');
});

test('generic VNC parent input resolves to the typed pach-o-ā source contract', () => {
  assert.deepEqual(parsePublicSourceState('vnc:pach-o-ā'), {
    unit: 'vnc',
    stem: 'pach-o-ā',
    sourceUse: '',
    typedParent: {choice: 'transitive|pach-o-ā', verbClass: 'C', valence: 'specific-projective'},
  });
});

test('generic VNC repeat parent input resolves to the typed nemi source contract', () => {
  assert.deepEqual(parsePublicSourceState('vnc:nemi'), {
    unit: 'vnc',
    stem: 'nemi',
    sourceUse: '',
    typedParent: {choice: 'intransitive|nemi', verbClass: 'B', valence: 'intransitive'},
  });
});

test('typed VNC parent retains the native picker as an optional convenience mirror', () => {
  assert.equal(PUBLIC_VNC_SOURCE_PICKER_SELECTOR, '#classical-vnc-source-stem');
});

test('generic VNC parent stages through the public stem input and typed identity controls', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'generic-parent-1', taskId: 'typed-parent', context: 'first-use',
    routeId: 'vnc:application', sourceState: 'vnc:pach-o-ā', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'fill' && call[1] === '#classical-source-whole' && call[2] === 'pach-o-ā'));
  assert.equal(page.calls.some(call => call[0] === 'select' && call[1] === PUBLIC_VNC_SOURCE_PICKER_SELECTOR), false);
});

test('generic VNC parent opens the collapsed public Source editor before filling', async () => {
  const page = collapsedSourceEditorPage();
  const result = await executePublicCell(page, {
    runId: 'generic-parent-collapsed-1', taskId: 'typed-parent', context: 'first-use',
    routeId: 'vnc:application', sourceState: 'vnc:pach-o-ā', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  const openIndex = page.calls.findIndex(call => call[0] === 'click' && call[1] === 'role:button:Source');
  const fillIndex = page.calls.findIndex(call => call[0] === 'fill' && call[1] === '#classical-source-whole');
  assert.ok(openIndex >= 0 && fillIndex > openIndex);
});

test('generic VNC parent recovers Source transport timeouts from settled public state', async () => {
  const page = timeoutAfterGenericSourceMutationPage();
  const result = await executePublicCell(page, {
    runId: 'generic-parent-timeout-recovery-1', taskId: 'typed-parent', context: 'first-use',
    routeId: 'vnc:application', sourceState: 'vnc:pach-o-ā', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'fill' && call[1] === '#classical-source-whole'));
  assert.ok(page.calls.some(call => call[0] === 'select' && call[1] === '#classical-rule-logic-valence'));
  assert.ok(page.calls.some(call => call[0] === 'click' && call[1] === '#verb-entry-apply'));
});

test('continued read-only VNC Source reselects the active public basal-unit control before staging', async () => {
  const page = continuedReadOnlyVncSourcePage();
  const result = await executePublicCell(page, {
    runId: 'continued-vnc-reset-1', taskId: 'typed-parent', context: 'first-use',
    routeId: 'vnc:application', sourceState: 'vnc:nemi',
    prelude: [{kind: 'source', sourceState: 'vnc:nemi'}, {kind: 'commit'}],
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'click' && call[1].includes('[data-classical-basal-unit="vnc"]')));
});

test('continued read-only VNC Source dispatches the active basal reset after transport timeout', async () => {
  const page = continuedReadOnlyVncTransportTimeoutPage();
  const result = await executePublicCell(page, {
    runId: 'continued-vnc-reset-timeout-1', taskId: 'typed-parent', context: 'first-use',
    routeId: 'vnc:application', sourceState: 'vnc:nemi',
    prelude: [{kind: 'source', sourceState: 'vnc:nemi'}, {kind: 'commit'}],
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'evaluate-click' && call[1].includes('[data-classical-basal-unit="vnc"]')));
});

test('cross-basal continuation selects VNC before opening its generic Source input', async () => {
  const page = continuedNncToVncSourcePage();
  const result = await executePublicCell(page, {
    runId: 'continued-nnc-to-vnc-1', taskId: 'typed-parent', context: 'repeat-in-progress',
    routeId: 'vnc:application', sourceState: 'vnc:nemi', reuseAcceptedSource: true,
    prelude: [{kind: 'source', sourceState: 'vnc:nemi'}, {kind: 'commit'}],
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  const modeIndex = page.calls.findIndex(call => call[0] === 'click' && call[1].includes('[data-classical-basal-unit="vnc"]'));
  const clearIndex = page.calls.findIndex(call => call[0] === 'click' && call[1] === '#verb-entry-clear');
  const fillIndex = page.calls.findIndex(call => call[0] === 'fill' && call[1] === '#classical-source-whole');
  assert.ok(modeIndex >= 0 && clearIndex > modeIndex && fillIndex > clearIndex);
});

test('public Source clear recovers from a settled transport timeout before the next Source', async () => {
  const page = sourceClearTransportTimeoutPage();
  const result = await executePublicCell(page, {
    runId: 'source-clear-timeout-recovery-1', taskId: 'changed-source', context: 'first-use',
    routeId: 'vnc:application', sourceState: 'vnc:nemi',
    prelude: [{kind: 'clear'}, {kind: 'source', sourceState: 'vnc:nemi'}, {kind: 'commit'}],
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'evaluate-click' && call[1] === '#verb-entry-clear'));
});

test('canonical generic VNC parent skips an owner-fixed disabled class control', async () => {
  const page = canonicalTypedParentPage();
  const result = await executePublicCell(page, {
    runId: 'generic-parent-fixed-class-1', taskId: 'typed-parent', context: 'first-use',
    routeId: 'vnc:application', sourceState: 'vnc:pach-o-ā', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(page.calls.some(call => call[0] === 'select' && call[1] === '#classical-rule-logic-class'), false);
  assert.ok(page.calls.some(call => call[0] === 'select' && call[1] === '#classical-rule-logic-valence'));
});

test('typed VNC parent prelude stages Pachōlo before ordered voice', () => {
  const sequence = buildPublicCellActionSequence({
    routeId: 'option:id%3Aclassical-capability-navigator-operation:vnc%3Aordered-voice-application',
    sourceState: 'vnc:pach-o-ā',
    prelude: [
      {kind: 'route', routeId: 'option:id%3Aclassical-capability-navigator-operation:vnc%3Aapplication'},
      {kind: 'choice', selector: '#classical-rule-logic-vnc-voice', value: 'passive'},
      {kind: 'make'},
      {kind: 'continue'},
    ],
    requiredChoices: [{selector: '#classical-rule-logic-voice-layer-2', value: 'impersonalize-passive'}],
  });
  assert.deepEqual(sequence.map(step => step.kind), ['reload', 'source', 'commit', 'prelude-route', 'choice', 'prelude-make', 'prelude-continue', 'route', 'choice', 'make']);
});

test('public prelude can clear an accepted Result before generic Source staging', () => {
  const sequence = buildPublicCellActionSequence({
    routeId: 'route-a', sourceState: 'vnc:nemi', context: 'first-use',
    prelude: [{kind: 'clear'}, {kind: 'source', sourceState: 'vnc:nemi'}, {kind: 'commit'}],
  });
  assert.deepEqual(sequence.map(step => step.kind), [
    'reload', 'source', 'commit', 'prelude-clear', 'prelude-source', 'prelude-commit', 'route', 'make',
  ]);
});

test('typed VNC parent prelude uses the generic Source identity contract', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'typed-parent-prelude-1', taskId: 'ordered-voice', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:nemi',
    prelude: [
      {kind: 'source', sourceState: 'vnc:pach-o-ā'},
      {kind: 'commit'},
    ],
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'fill' && call[1] === '#classical-source-whole' && call[2] === 'pach-o-ā'));
  assert.ok(page.calls.some(call => call[0] === 'select' && call[1] === '#classical-rule-logic-class' && call[2] === 'C'));
  assert.ok(page.calls.some(call => call[0] === 'select' && call[1] === '#classical-rule-logic-valence' && call[2] === 'specific-projective'));
});

test('first-use route measurements can report parent-prelude clicks separately', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'first-use-route-only-clicks-1', taskId: 'ordered-voice', context: 'first-use',
    routeId: 'route-a', sourceState: 'vnc:nemi', measureRouteOnlyAfterPrelude: true,
    prelude: [
      {kind: 'source', sourceState: 'vnc:pach-o-ā'},
      {kind: 'commit'},
    ],
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.setupPointerClicks + result.routePointerClicks, result.pointerClicks);
  assert.ok(result.setupPointerClicks > 0);
  assert.ok(result.routePointerClicks > 0);
  assert.equal(result.setupElapsedMs !== null, true);
});

test('repeat clause-adverbial fixtures can supply a fixed saved Result without rebuilding it', () => {
  const sequence = buildPublicCellActionSequence({
    routeId: 'clause:adverbial-adjunction',
    sourceState: 'continuation:vnc-application',
    context: 'repeat-in-progress',
    reuseAcceptedSource: true,
    requiredResult: {selector: '#classical-capability-required-result', value: 'history:teticpac', useSelector: '#classical-capability-required-result-use'},
    requiredChoices: [
      {selector: '#classical-capability-navigator-binding-choices', value: 'manner-principal'},
      {selector: '#classical-rule-logic-sentence-degree', value: 'first'},
      {selector: '#classical-rule-logic-sentence-order', value: 'head-modifier'},
    ],
  });
  assert.deepEqual(sequence.map(step => step.kind), ['route', 'required-result', 'required-result-use', 'choice', 'choice', 'choice', 'make']);
});

test('first-use multi-Result fixtures stage the saved Result before owner choices', () => {
  const sequence = buildPublicCellActionSequence({
    routeId: 'clause:adverbial-adjunction', sourceState: 'vnc:pach-o-ā', context: 'empty-first-use',
    requiredResult: {selector: '#classical-capability-required-result', value: 'history:teticpac'},
    requiredChoices: [{selector: '#classical-capability-navigator-binding', value: 'manner-principal'}],
  });
  assert.deepEqual(sequence.map(step => step.kind), ['reload', 'source', 'commit', 'route', 'required-result', 'required-result-use', 'choice', 'make']);
});

test('multi-slot routes preserve ordered public Result supplies', () => {
  const sequence = buildPublicCellActionSequence({
    routeId: 'sentence:supplementation', sourceState: 'continuation:particle-result',
    context: 'repeat-in-progress', reuseAcceptedSource: true,
    requiredResultBeforeChoices: false,
    requiredChoices: [{selector: '#classical-capability-navigator-binding', value: 'supplementation:marker'}],
    requiredResults: [
      {selector: '#classical-capability-required-result', value: 'history:principal'},
      {selector: '#classical-capability-required-result', value: 'history:adjoined'},
    ],
  });
  assert.deepEqual(sequence.map(step => step.kind), [
    'route', 'choice', 'required-result', 'required-result-use',
    'required-result', 'required-result-use', 'make',
  ]);
});

test('multi-slot routes can defer a choice until all Results are supplied', () => {
  const sequence = buildPublicCellActionSequence({
    routeId: 'sentence:supplementation', sourceState: 'continuation:particle-result',
    context: 'repeat-in-progress', reuseAcceptedSource: true,
    requiredResultBeforeChoices: false,
    requiredChoices: [{selector: '#classical-capability-navigator-binding', value: 'supplementation:marker'}],
    requiredResults: [
      {selector: '#classical-capability-required-result', value: 'history:principal'},
      {selector: '#classical-capability-required-result', value: 'history:adjoined'},
    ],
    postRequiredChoices: [{selector: 'select[data-classical-clause-relation-decision="supplementation-reference-mode"]', value: 'shared'}],
  });
  assert.deepEqual(sequence.map(step => step.kind), [
    'route', 'choice', 'required-result', 'required-result-use',
    'required-result', 'required-result-use', 'choice', 'make',
  ]);
});

test('first-use fixtures can stage an initial role before resolving the saved Result', () => {
  const sequence = buildPublicCellActionSequence({
    routeId: 'clause:adverbial-adjunction', sourceState: 'vnc:pach-o-ā', context: 'empty-first-use',
    requiredResultBeforeChoices: false,
    requiredResult: {selector: '#classical-capability-required-result', value: 'history:teticpac'},
    requiredChoices: [{selector: '#classical-capability-navigator-binding', value: 'manner-principal'}],
  });
  assert.deepEqual(sequence.map(step => step.kind), ['reload', 'source', 'commit', 'route', 'choice', 'required-result', 'required-result-use', 'make']);
});

test('repeat fixtures can prepare a saved adjoined Result before restoring the fixed parent', () => {
  const sequence = buildPublicCellActionSequence({
    routeId: 'clause:adverbial-adjunction', sourceState: 'vnc:pach-o-ā',
    context: 'repeat-in-progress', reuseAcceptedSource: true,
    prelude: [
      {kind: 'source', sourceState: 'nnc:Teticpac-attested-place'},
      {kind: 'commit'},
      {kind: 'route', routeId: 'nnc:attested-place'},
      {kind: 'make'},
      {kind: 'continue'},
    ],
    parentRestore: {openSelector: '#history-open', nodeSelector: '#history-node', nodeValue: 'history-1', actionSelector: '#history-continue'},
    requiredChoices: [],
  });
  assert.deepEqual(sequence.map(step => step.kind), [
    'prelude-source', 'prelude-commit', 'prelude-route', 'prelude-make', 'prelude-continue',
    'restore-parent', 'route', 'make',
  ]);
});

test('repeat fixtures can explicitly capture a saved Result into the adjoined slot', () => {
  const sequence = buildPublicCellActionSequence({
    routeId: 'clause:adverbial-adjunction', sourceState: 'continuation:vnc-application',
    context: 'repeat-in-progress', reuseAcceptedSource: true,
    requiredResult: {
      selector: '#classical-capability-required-result', value: 'history:teticpac',
      captureSelector: 'button[aria-label="Capture current Result as adjoined"]',
    },
    requiredChoices: [],
  });
  assert.deepEqual(sequence.map(step => step.kind), [
    'route', 'required-result', 'required-result-use', 'required-result-capture', 'make',
  ]);
});

test('repeat execution performs the saved-Result prelude before parent restoration', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'repeat-prelude-1', taskId: 'clause-adverbial', context: 'repeat-in-progress',
    routeId: 'route-a', sourceState: 'vnc:pach-o-ā', reuseAcceptedSource: true,
    prelude: [
      {kind: 'source', sourceState: 'nnc:Teticpac-attested-place'},
      {kind: 'commit'}, {kind: 'route', routeId: 'route-a'}, {kind: 'make'}, {kind: 'continue'},
    ],
    parentRestore: {
      openSelector: '#history-open', nodeSelector: '#history-node', nodeValue: 'history-1',
      actionSelector: '#history-continue', closeSelector: '#history-close', settledSelector: '#classical-result-panel',
      expectedParentText: 'Result ready.',
    },
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  const teticpacIndex = page.calls.findIndex(call => call[0] === 'fill' && call[1] === '#classical-source-whole' && call[2] === 'Teticpac');
  const restoreIndex = page.calls.findIndex(call => call[0] === 'click' && call[1] === '#history-continue');
  assert.ok(teticpacIndex >= 0 && restoreIndex > teticpacIndex);
});

test('repeat prelude waits for the visible continuation target before staging another Source', async () => {
  const page = continuationSettlementPage();
  const result = await executePublicCell(page, {
    runId: 'repeat-continuation-settlement-1', taskId: 'clause-adverbial',
    context: 'repeat-in-progress', routeId: 'route-a', sourceState: 'vnc:pach-o-ā',
    reuseAcceptedSource: true, setupOnly: true,
    prelude: [
      {kind: 'source', sourceState: 'nnc:Teticpac-attested-place'},
      {kind: 'commit'}, {kind: 'route', routeId: 'route-a'}, {kind: 'make'}, {kind: 'continue'},
      {kind: 'source', sourceState: 'nnc:Nemi-attested-place'},
    ],
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.boundary, 'setup-only');
  const settleIndex = page.calls.findIndex(call => call[0] === 'wait-visible' && call[1] === '#classical-continuation-target');
  const nextSourceIndex = page.calls.findIndex(call => call[0] === 'fill' && call[1] === '#classical-source-whole' && call[2] === 'Nemi');
  assert.ok(settleIndex >= 0 && nextSourceIndex > settleIndex);
});

test('repeat continuation skips hidden duplicate controls before scrolling the visible control', async () => {
  const page = hiddenContinuationDuplicatePage();
  const result = await executePublicCell(page, {
    runId: 'repeat-hidden-continuation-duplicate-1', taskId: 'denominal-vnc',
    context: 'repeat-in-progress', routeId: 'route-a', sourceState: 'vnc:eh',
    reuseAcceptedSource: true, setupOnly: true,
    prelude: [{kind: 'continue'}],
    requiredChoices: [],
  }, {readyWaitMs: 0, actionTimeout: 100});
  assert.equal(result.boundary, 'setup-only');
  assert.deepEqual(page.calls.filter(call => call[0].startsWith('scroll')), [['scroll-visible', '[data-classical-result-continuation-kind="exact-result-to-source"]']]);
});

test('repeat execution selects and uses the fixed saved Result before Make', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'repeat-clause-1', taskId: 'clause-adverbial', context: 'repeat-in-progress',
    routeId: 'clause:adverbial-adjunction', sourceState: 'nnc:Teticpac-attested-place',
    reuseAcceptedSource: true,
    requiredResult: {selector: '#classical-capability-required-result', value: 'history:teticpac'},
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.equal(result.requiredDecisions, 2);
  const selectIndex = page.calls.findIndex(call => call[0] === 'select' && call[1] === '#classical-capability-required-result');
  const useIndex = page.calls.findIndex(call => call[0] === 'click' && call[1] === '#classical-capability-required-result-use');
  const makeIndex = page.calls.findIndex(call => call[0] === 'click' && call[1] === '#classical-capability-apply-operation');
  assert.ok(selectIndex >= 0 && useIndex > selectIndex && makeIndex > useIndex);
  const routeIndex = page.calls.findIndex(call => call[0] === 'select' && call[1] === '#classical-build-task');
  assert.ok(page.calls.slice(routeIndex + 1, selectIndex).some(call => call[0] === 'wait' && call[1] === 500));
});

test('required Result use prefers the public click transport before DOM recovery', async () => {
  const page = nativeRequiredResultUsePage();
  const result = await executePublicCell(page, {
    runId: 'required-result-use-transport-1', taskId: 'clause-adverbial', context: 'repeat-in-progress',
    routeId: 'clause:adverbial-adjunction', sourceState: 'nnc:Teticpac-attested-place',
    reuseAcceptedSource: true,
    requiredResult: {selector: '#classical-capability-required-result', value: 'history-7'},
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  const dispatch = page.calls.findIndex(call => call[0] === 'dispatch');
  const click = page.calls.findIndex(call => call[0] === 'click' && call[1] === '#classical-capability-required-result-use');
  assert.equal(dispatch, -1);
  assert.ok(click >= 0);
});

test('repeat execution stages a fixed saved Result before owner role choices', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'repeat-clause-order-1', taskId: 'clause-adverbial', context: 'repeat-in-progress',
    routeId: 'clause:adverbial-adjunction', sourceState: 'vnc:pach-o-ā', reuseAcceptedSource: true,
    requiredResult: {selector: '#classical-capability-required-result', value: 'history:teticpac'},
    requiredChoices: [{selector: '#classical-capability-navigator-binding', value: 'manner-principal'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  const useIndex = page.calls.findIndex(call => call[0] === 'click' && call[1] === '#classical-capability-required-result-use');
  const choiceIndex = page.calls.findIndex(call => call[0] === 'select' && call[1] === '#classical-capability-navigator-binding');
  assert.ok(useIndex >= 0 && choiceIndex >= 0 && useIndex < choiceIndex);
});

test('repeat execution resolves a saved Result by exact visible option text', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'repeat-clause-text-1', taskId: 'clause-adverbial', context: 'repeat-in-progress',
    routeId: 'clause:adverbial-adjunction', sourceState: 'nnc:Teticpac-attested-place', reuseAcceptedSource: true,
    requiredResult: {selector: '#classical-capability-required-result', optionText: 'Teticpac. — Use an attested place name'},
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'select' && call[1] === '#classical-capability-required-result' && call[2] === 'history-7'));
});

test('repeat execution classifies a hidden required-Result chooser as not-ready', async () => {
  const page = hiddenRequiredResultChooserPage();
  const result = await executePublicCell(page, {
    runId: 'repeat-required-result-hidden-1', taskId: 'sentence-particle', context: 'repeat-in-progress',
    routeId: 'route-a', sourceState: 'continuation:particle-result', reuseAcceptedSource: true,
    requiredResult: {selector: '#classical-capability-required-result', optionText: 'Teticpac. — Use an attested place name'},
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, false);
  assert.equal(result.boundary, 'not-ready');
});

test('repeat execution uses the visible saved-Result candidate when native select is hidden', async () => {
  const page = hiddenNativeRequiredResultPage();
  const result = await executePublicCell(page, {
    runId: 'repeat-required-result-card-1', taskId: 'sentence-particle', context: 'repeat-in-progress',
    routeId: 'route-a', sourceState: 'continuation:particle-result', reuseAcceptedSource: true,
    requiredResult: {selector: '#classical-capability-required-result', optionText: 'Teticpac. — Use an attested place name'},
    requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'click' && call[1] === 'button[data-composition-candidate-node="history-7"]'));
});

test('repeat execution can apply a button-backed clause ordering choice', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'repeat-clause-choice-1', taskId: 'clause-adverbial', context: 'repeat-in-progress',
    routeId: 'clause:adverbial-adjunction', sourceState: 'vnc:pach-o-ā', reuseAcceptedSource: true,
    requiredResult: {selector: '#classical-capability-required-result', value: 'history:teticpac'},
    requiredChoices: [{action: 'click', selector: 'button[data-composition-choice-value="head-modifier"]'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true);
  assert.ok(page.calls.some(call => call[0] === 'click' && call[1] === 'button[data-composition-choice-value="head-modifier"]'));
});

test('repeat execution rejects an accepted-looking Result with broken lineage', async () => {
  const page = fakePage();
  const result = await executePublicCell(page, {
    runId: 'repeat-lineage-mismatch-1', taskId: 'clause-adverbial', context: 'repeat-in-progress',
    routeId: 'clause:adverbial-adjunction', sourceState: 'nnc:Teticpac-attested-place',
    reuseAcceptedSource: true,
    expectedResultText: 'Pachōlo Teticpac.',
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, false);
  assert.equal(result.lineagePreserved, false);
  assert.equal(result.boundary, 'other');
  assert.match(result.error, /expected Result mismatch/);
});

test('repeat execution rejects a stale ready Result without a Make transition', async () => {
  const result = await executePublicCell(staleAppliedResultPage(), {
    runId: 'repeat-stale-ready-1', taskId: 'clause-adverbial', context: 'repeat-in-progress',
    routeId: 'clause:adverbial-adjunction', sourceState: 'nnc:Teticpac-attested-place', reuseAcceptedSource: true,
    expectedResultText: 'Pachōlo Teticpac.', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, false);
  assert.equal(result.appliedTransition, false);
  assert.equal(result.boundary, 'other');
});

test('unavailable authored route is classified as fixture setup, not apparatus failure', async () => {
  const result = await executePublicCell(unavailableRoutePage(), {
    runId: 'run-unavailable', taskId: 'simple-whole-stem', context: 'empty-first-use',
    routeId: 'route-missing-for-source', sourceState: 'nnc:cal', requiredChoices: [],
  }, {readyWaitMs: 0});
  assert.equal(result.boundary, 'fixture-setup');
  assert.equal(result.setupReason, 'route-unavailable-for-source');
});

test('public journey supports an explicit checkbox choice in a Source contract', async () => {
  const page = checkboxChoicePage();
  const result = await executePublicCell(page, {
    runId: 'checkbox-choice-1', taskId: 'calendar-date', context: 'empty-first-use',
    routeId: 'route-a', sourceState: 'nnc:cal',
    requiredChoices: [{action: 'check', selector: '#classical-rule-logic-nnc-metaphorical-use'}],
  }, {readyWaitMs: 0});
  assert.equal(result.acceptedResult, true, JSON.stringify(result));
  assert.ok(page.calls.some(call => call[0] === 'click' && call[1] === '#classical-rule-logic-nnc-metaphorical-use'));
});
