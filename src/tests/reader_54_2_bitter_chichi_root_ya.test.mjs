import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a chichiya “become bitter” preserves the reconstructed chichi root', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const source = r.buildClassicalNahuatlBoundNominalSourceFrame({nounStem: 'chichi'});
  assert.equal(source.authorizationStatus, 'authorized', source.blockReason);
  assert.equal(source.lexicalAnalysis.sourceAttestation, 'unattested-reconstructed-root');
  assert.deepEqual(source.lexicalAnalysis.contextualReadings, ['to become bitter']);
  assert.equal(source.ordinaryNncAuthorized, false);
  assert.equal(source.ordinaryNounClassClaimed, false);
  const nav = r.getClassicalGrammarApplicationCapabilityNavigator(source);
  assert.equal(nav.exactSource, source);
  const bind = (pathChoiceId, tense = 'present') => r.issueClassicalGrammarTypedSourceOperationBindingFrame(nav, 'vnc:denominal', {
    pathChoiceId, subject: '3sg', mood: 'indicative', tense,
  });
  for (const [classChoice, tense, surface, formula] of [
    ['A', 'present', 'chichiya', '#0-0(chichi-ya)0+0-0#'],
    ['A', 'preterit', 'chichiyac', '#0-0(chichi-ya)0+c-0#'],
    ['B', 'preterit', 'chichix', '#0-0(chichi-x)0+⎕-0#'],
  ]) {
    const staged = bind(`nounroot-or-stem-as-root|inceptive-root-ya:${classChoice}`, tense);
    assert.equal(staged.bindingStatus, 'ready', staged.blockReason);
    assert.equal(staged.exactSource, source);
    assert.equal(r.captureClassicalGrammarApplicationResult(staged, 'preview-check').authorizationStatus, 'blocked');
    const made = r.executeClassicalGrammarTypedSourceOperationBindingFrame(staged);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    const result = made.canonicalResult;
    assert.equal(result.sourceFrame.canonicalBoundNominalSourceFrame, source);
    assert.equal(result.sourceFrame.sourceKind, 'nounroot-or-stem-as-root');
    assert.equal(result.canonicalNncResult, null);
    assert.equal(result.operationFrame.targetStem, 'chichi-ya');
    assert.equal(result.surfaceRealization, surface);
    assert.equal(result.formulaRealization, formula);
    assert.equal(r.executeClassicalGrammarTypedSourceOperationBindingFrame({...staged}), null);
  }
  assert.equal(bind('nounstem|inceptive-ti:A').bindingStatus, 'rejected');
  assert.equal(r.getClassicalGrammarApplicationCapabilityNavigator({...source}), null);
  assert.equal(r.executeClassicalGrammarApplicationRequest({operationId: 'vnc:denominal',
    args: [{canonicalBoundNominalSourceFrame: {...source}, operationId: 'inceptive-root-ya',
      subject: '3sg', mood: 'indicative', tense: 'present'}]}).authorizationStatus, 'blocked');
});
