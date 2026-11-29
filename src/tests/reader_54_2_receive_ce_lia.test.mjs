import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a tlacelia retains reconstructed ce Source and one nonspecific nonhuman applicative object', async () => {
  const boot = async () => (await createRuntimeInstance({
    portableMakeEnabled: true,
    documentObject: {getElementById: () => null, addEventListener() {}},
  })).runtimeObject;
  const r = await boot();
  const source = r.buildClassicalNahuatlBoundNominalSourceFrame({nounStem: 'ce'});
  assert.equal(source.authorizationStatus, 'authorized', source.blockReason);
  assert.equal(source.lexicalAnalysis.sourceAttestation, 'unattested-reconstructed-root');
  assert.equal(source.lexicalAnalysis.yaLiaApplicativeReading, 'to be willing with regard to something; to receive it');
  const sourceRequest = {canonicalBoundNominalSourceFrame: source};
  const inventory = r.getClassicalNahuatlDenominalVncOperationPathInventory(sourceRequest);
  const choice = inventory.pathChoices.find(path =>
    path.pathChoiceId === 'nounroot-or-stem-as-root|inceptive-root-ya:B>ya-lia-applicative:C');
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
  assert.equal(result.surfaceRealization, 'tlacelia');
  assert.equal(result.formulaRealization, '#0-0+tla(ce-lia)0+0-0#');
  const operation = result.operationFrame;
  assert.equal(operation.targetStem, 'ce-liā');
  assert.equal(operation.targetClass, 'C');
  assert.equal(operation.objectCount, 1);
  assert.equal(operation.objectRequests[0].objectKind, 'non-specific-nonhuman');
  assert.equal(operation.objectRequests[0].governor, 'applicative');
  const ya = operation.sourceFrame.priorOperationFrame;
  assert.equal(ya.targetStem, 'ce-ya');
  assert.equal(ya.targetClass, 'B');
  assert.equal(ya.sourceFrame.canonicalBoundNominalSourceFrame, source);
  assert.equal(result.sourceFrame.canonicalBoundNominalSourceFrame, source);
  const sender = r.classicalPortableMake;
  const sent = sender.make({operationId: 'vnc:denominal', args: [request]})?.canonicalResult;
  assert.ok(sent);
  const address = sender.addressFor(sent);
  assert.ok(address);
  const fresh = await boot();
  const restored = fresh.classicalPortableMake.open(address)?.canonicalResult;
  assert.ok(restored);
  assert.equal(restored.formulaRealization, result.formulaRealization);
  assert.equal(restored.operationFrame.objectRequests[0].governor, 'applicative');
  assert.ok(restored.sourceFrame.canonicalBoundNominalSourceFrame
    === fresh.buildClassicalNahuatlBoundNominalSourceFrame({nounStem: 'ce'}));
  assert.equal(fresh.classicalPortableMake.requestFor(restored).serialized,
    sender.requestFor(sent).serialized);
  const ci = r.buildClassicalNahuatlBoundNominalSourceFrame({nounStem: 'ci'});
  assert.equal(issue({...request, canonicalBoundNominalSourceFrame: ci}).authorizationStatus, 'blocked');
  assert.equal(issue({...request, canonicalBoundNominalSourceFrame: {...source}}).authorizationStatus, 'blocked');
  const specific = issue({...request, objectPeople: ['3common']});
  assert.equal(specific.authorizationStatus, 'authorized', specific.blockReason);
  assert.equal(specific.canonicalResult.operationFrame.objectRequests[0].objectKind, 'specific-projective');
  assert.notEqual(specific.canonicalResult.surfaceRealization, result.surfaceRealization);
});
