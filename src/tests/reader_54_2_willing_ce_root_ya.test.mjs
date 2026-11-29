import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a ceya and ciya “be willing” preserve the reconstructed bound root', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const source = r.buildClassicalNahuatlBoundNominalSourceFrame({nounStem: 'ce'});
  assert.equal(source.authorizationStatus, 'authorized', source.blockReason);
  assert.equal(source.lexicalAnalysis.sourceAttestation, 'unattested-reconstructed-root');
  assert.deepEqual(source.lexicalAnalysis.contextualReadings, ['to be willing']);
  assert.equal(source.ordinaryNncAuthorized, false);
  assert.equal(source.ordinaryNounClassClaimed, false);
  const nav = r.getClassicalGrammarApplicationCapabilityNavigator(source);
  assert.equal(nav.exactSource, source);
  const bind = (pathChoiceId, tense = 'present') => r.issueClassicalGrammarTypedSourceOperationBindingFrame(nav, 'vnc:denominal', {
    pathChoiceId, subject: '3sg', mood: 'indicative', tense,
  });
  for (const [classChoice, tense, surface, formula] of [
    ['A', 'present', 'ceya', '#0-0(ce-ya)0+0-0#'],
    ['A', 'preterit', 'ceyac', '#0-0(ce-ya)0+c-0#'],
    ['B', 'preterit', 'cez', '#0-0(ce-z)0+⎕-0#'],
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
    assert.equal(result.operationFrame.targetStem, 'ce-ya');
    assert.equal(result.surfaceRealization, surface);
    assert.equal(result.formulaRealization, formula);
    assert.equal(r.executeClassicalGrammarTypedSourceOperationBindingFrame({...staged}), null);
  }
  assert.equal(bind('nounstem|inceptive-ti:A').bindingStatus, 'rejected');
  assert.equal(r.getClassicalGrammarApplicationCapabilityNavigator({...source}), null);
  assert.equal(r.executeClassicalGrammarApplicationRequest({operationId: 'vnc:denominal',
    args: [{canonicalBoundNominalSourceFrame: {...source}, operationId: 'inceptive-root-ya',
      subject: '3sg', mood: 'indicative', tense: 'present'}]}).authorizationStatus, 'blocked');
  const variant = r.buildClassicalNahuatlBoundNominalSourceFrame({nounStem: 'ci'});
  assert.equal(variant.authorizationStatus, 'authorized', variant.blockReason);
  assert.equal(variant.lexicalAnalysis.variantOf, 'ce');
  assert.equal(variant.lexicalAnalysis.sourceAttestation, 'bound-variant-of-reconstructed-root');
  const variantNav = r.getClassicalGrammarApplicationCapabilityNavigator(variant);
  const variantStage = r.issueClassicalGrammarTypedSourceOperationBindingFrame(variantNav, 'vnc:denominal', {
    pathChoiceId: 'nounroot-or-stem-as-root|inceptive-root-ya:A', subject: '3sg', mood: 'indicative', tense: 'present',
  });
  assert.equal(variantStage.bindingStatus, 'ready', variantStage.blockReason);
  assert.equal(r.captureClassicalGrammarApplicationResult(variantStage, 'preview-check').authorizationStatus, 'blocked');
  const variantMade = r.executeClassicalGrammarTypedSourceOperationBindingFrame(variantStage);
  assert.equal(variantMade.authorizationStatus, 'authorized', variantMade.blockReason);
  assert.equal(variantMade.canonicalResult.sourceFrame.canonicalBoundNominalSourceFrame, variant);
  assert.equal(variantMade.canonicalResult.surfaceRealization, 'ciya');
  assert.equal(variantMade.canonicalResult.formulaRealization, '#0-0(ci-ya)0+0-0#');

});
