import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.5.3b.ii type-two motēnāmictia retains a separate encountered human', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  assert.match(canvas, /caus-2: m-o\+tē-\(nāmic-tiā\).*encounter\/fight/u);
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const input = {sourceStem: 'nāmiqui', verbClass: 'B', sourceValence: 'projective-human',
    objectKind: 'nonspecific-human', subject: '3sg', mood: 'indicative', tense: 'present',
    requestedVoice: 'active'};
  const madeParent = issue('vnc:application', input);
  assert.equal(madeParent.authorizationStatus, 'authorized', madeParent.blockReason);
  const parent = madeParent.canonicalResult;
  assert.equal(parent.resultFrame.surfaceRealization, 'tēnāmiqui');
  const machinery = parent.resultFrame.selectedMachineryFrame;
  const inventory = r.getClassicalNahuatlVncDerivationOptionInventory(machinery, {derivationType: 'causative'});
  const option = inventory.options.find(o => o.derivationSubtype === 'type-two' && o.targetStem === 'nāmic-tiā');
  assert.ok(option);
  assert.equal(option.targetClass, 'C');
  const selections = {requestedDerivation: 'causative', derivationOptionId: option.optionId,
    causativeObjectKind: 'reflexive', requestedVoice: 'active',
    subject: '3sg', mood: 'indicative', tense: 'present'};
  const bind = exact => r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:application', exact, selections);
  const preview = bind(parent);
  assert.equal(preview.bindingStatus, 'ready', preview.blockReason);
  assert.equal(preview.exactInputResult, parent);
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const made = issue('vnc:application', ...preview.executionArgs);
  assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
  const result = made.canonicalResult.resultFrame;
  const operation = result.derivationOperationFrame;
  assert.equal(operation.sourceMachineryFrame, machinery);
  assert.equal(operation.targetStem, 'nāmic-tiā');
  assert.equal(option.targetConstruction.nonactiveStem, 'nāmic-ō');
  assert.deepEqual(operation.targetObjectRequests.map(({objectKind, governor, derivationalLevel}) =>
    [objectKind, governor, derivationalLevel]), [
    ['nonspecific-human', 'directive', 1], ['reflexive', 'causative', 2],
  ]);
  assert.equal(result.formulaRealization, '#0-0+m-o+tē(nāmic-tia)0+0-0#');
  assert.equal(result.surfaceRealization, 'motēnāmictia');
  assert.equal(bind({...parent}).bindingStatus, 'rejected');
  const noun = r.issueCanonicalNncSourceFrame({stem: 'nāmic', sourceClass: 'tli-1'});
  const spouse = issue('nnc:ordinary', noun,
    r.issueCanonicalNncOperationFrame(noun, {subject: '3common', state: 'absolutive'}));
  assert.equal(spouse.authorizationStatus, 'authorized', spouse.blockReason);
  assert.equal(bind(spouse.canonicalResult).bindingStatus, 'rejected');
});
