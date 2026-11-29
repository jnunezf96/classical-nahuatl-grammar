import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.5.3b.ii type-two tētlacualtia keeps tla in the separate food-object slot', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  assert.match(canvas, /caus-2: tē\+tla-\(cua-l-tiā\).*have s.o. eat s.th. \[<\s*tla-\(cuā\)/u);
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const input = {sourceStem: 'cuā', verbClass: 'D', sourceValence: 'projective-nonhuman',
    objectKind: 'nonspecific-nonhuman', subject: '3sg', mood: 'indicative', tense: 'present',
    requestedVoice: 'impersonal'};
  const voicePreview = r.evaluateClassicalNahuatlVncApplication(input);
  const lo = voicePreview.controlFrame.nonactiveOptionInventory.options.find(o => o.suffixFamily === 'lō');
  assert.equal(lo.nonactiveStem, 'cua-lō');
  const madeParent = issue('vnc:application', {...input, nonactiveOptionId: lo.optionId});
  assert.equal(madeParent.authorizationStatus, 'authorized', madeParent.blockReason);
  const parent = madeParent.canonicalResult;
  assert.equal(parent.resultFrame.surfaceRealization, 'tlacualo');
  const machinery = parent.resultFrame.selectedMachineryFrame;
  const inventory = r.getClassicalNahuatlVncDerivationOptionInventory(machinery, {derivationType: 'causative'});
  const option = inventory.options.find(o => o.derivationSubtype === 'type-two' && o.targetStem === 'cua-l-tiā');
  assert.ok(option);
  assert.equal(option.targetClass, 'C');
  const selections = {requestedDerivation: 'causative', derivationOptionId: option.optionId,
    causativeObjectKind: 'nonspecific-human', requestedVoice: 'active',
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
  assert.equal(operation.targetStem, 'cua-l-tiā');
  assert.deepEqual(operation.targetObjectRequests.map(({objectKind, governor, derivationalLevel}) =>
    [objectKind, governor, derivationalLevel]), [
    ['nonspecific-nonhuman', 'directive', 1], ['nonspecific-human', 'causative', 2],
  ]);
  assert.equal(result.formulaRealization, '#0-0+tē+tla(cua-l-tia)0+0-0#');
  assert.equal(result.surfaceRealization, 'tētlacualtia');
  assert.equal(bind({...parent}).bindingStatus, 'rejected');
  const patientive = issue('nnc:deverbal-construction', {constructionKind: 'patientive',
    patientiveSourceFamily: 'impersonal-core', canonicalVncResult: parent.resultFrame,
    subject: '3common', state: 'absolutive', animacy: 'nonanimate'});
  assert.equal(patientive.authorizationStatus, 'authorized', patientive.blockReason);
  assert.equal(bind(patientive.canonicalResult).bindingStatus, 'rejected');
  assert.notEqual(result.formulaRealization, '#0-0+tē(tla-cua-l-ti-a)0+0-0#');
});
