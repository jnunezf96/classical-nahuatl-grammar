import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a tlapoyelia retains reconstructed poye Source and one nonspecific nonhuman causee', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const source = r.buildClassicalNahuatlBoundNominalSourceFrame({nounStem: 'poye'});
  assert.equal(source.authorizationStatus, 'authorized', source.blockReason);
  assert.equal(source.lexicalAnalysis.sourceAttestation, 'unattested-reconstructed-root');
  assert.equal(source.lexicalAnalysis.yaLiaContextualReading, 'to add salt to something during food preparation');
  const sourceRequest = {canonicalBoundNominalSourceFrame: source};
  const inventory = r.getClassicalNahuatlDenominalVncOperationPathInventory(sourceRequest);
  const choice = inventory.pathChoices.find(path =>
    path.pathChoiceId === 'nounroot-or-stem-as-root|inceptive-root-ya:B>ya-lia-causative:C');
  assert.deepEqual(choice.controlRequirements.resultObjectKinds, ['non-specific-nonhuman']);
  const request = {...sourceRequest, operationPath: choice.operationPath, classChoices: choice.classChoices,
    subject: '3sg', mood: 'indicative', tense: 'present', objectPeople: ['non-specific-nonhuman']};
  const preview = r.evaluateClassicalNahuatlDenominalVnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const issue = args => r.executeClassicalGrammarApplicationRequest({operationId: 'vnc:denominal', args: [args]});
  const made = issue(request);
  assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
  const result = made.canonicalResult;
  assert.equal(result.surfaceRealization, 'tlapoyelia');
  assert.equal(result.formulaRealization, '#0-0+tla(poye-lia)0+0-0#');
  const operation = result.operationFrame;
  assert.equal(operation.targetStem, 'poye-liā');
  assert.equal(operation.targetClass, 'C');
  assert.equal(operation.objectCount, 1);
  assert.equal(operation.objectRequests[0].objectKind, 'non-specific-nonhuman');
  assert.equal(operation.objectRequests[0].governor, 'causative');
  const ya = operation.sourceFrame.priorOperationFrame;
  assert.equal(ya.targetStem, 'poye-ya');
  assert.equal(ya.targetClass, 'B');
  assert.equal(ya.sourceFrame.canonicalBoundNominalSourceFrame, source);
  assert.equal(result.sourceFrame.canonicalBoundNominalSourceFrame, source);
  assert.equal(issue({...request, operationPath: ['inceptive-root-ya', 'ya-lia-applicative']})
    .authorizationStatus, 'blocked');
  assert.equal(issue({...request, canonicalBoundNominalSourceFrame: {...source}}).authorizationStatus, 'blocked');
  const specific = issue({...request, objectPeople: ['3common']});
  assert.equal(specific.authorizationStatus, 'authorized', specific.blockReason);
  assert.equal(specific.canonicalResult.operationFrame.objectRequests[0].objectKind, 'specific-projective');
  assert.notEqual(specific.canonicalResult.surfaceRealization, result.surfaceRealization);
});
