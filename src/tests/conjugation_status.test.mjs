import assert from 'node:assert/strict';
import test from 'node:test';
import { createAgreementModule } from '../core/agreement/agreement.mjs';
import { createUiStateModule } from '../ui/state.mjs';

function element(value = '') {
  const classes = new Set();
  return {
    value,
    dataset: {},
    classList: {
      add: (...names) => names.forEach(name => classes.add(name)),
      remove: (...names) => names.forEach(name => classes.delete(name)),
      contains: name => classes.has(name),
      toggle: (name, enabled) => enabled ? classes.add(name) : classes.delete(name),
    },
  };
}

test('calculator status distinguishes incompatible inputs from unavailable forms', () => {
  const status = element();
  const verb = element('caqui');
  const row = element();
  let hasRows = true;
  const target = {
    document: {
      getElementById: id => ({ 'calc-status': status, verb })[id],
      querySelector: selector => {
        if (selector.endsWith('.conjugation-row')) return hasRows ? row : null;
        return row.classList.contains(selector.split('.').at(-1)) ? row : null;
      },
    },
    getVerbInputMeta: () => ({ displayVerb: verb.value }),
    isComposerTemplateOnlyBaseValue: () => false,
    getSearchInputBase: value => value,
    getUiCopyLabel: (_id, fallback) => fallback,
    TenseModeState: { mode: 'verb' },
    TENSE_MODE: { particula: 'particle' },
  };
  const agreement = createAgreementModule(target);
  const ui = createUiStateModule(target);
  const renderError = diagnostic => agreement.applyConjugationEvaluationPresentation({
    value: row,
    evaluation: { diagnosticIds: [diagnostic], shouldMaskRow: true, isErrorRow: true },
  });

  renderError(agreement.CONJUGATION_DIAGNOSTIC_IDS.personAgreement);
  ui.updateCalcStatus();
  assert.equal(status.classList.contains('is-error'), true);
  assert.match(status.textContent, /incompatibles/u);

  renderError(agreement.CONJUGATION_DIAGNOSTIC_IDS.resultError);
  ui.updateCalcStatus();
  assert.equal(row.classList.contains('conjugation-error'), true);
  assert.equal(status.classList.contains('is-error'), false);

  hasRows = false;
  ui.updateCalcStatus();
  assert.equal(status.classList.contains('is-no-result'), true);
  assert.match(status.textContent, /Sin resultados/u);

  target.TenseModeState.mode = 'particle';
  ui.updateCalcStatus();
  assert.equal(status.classList.contains('is-error'), false);
  assert.match(status.textContent, /sin inventario/u);
});
