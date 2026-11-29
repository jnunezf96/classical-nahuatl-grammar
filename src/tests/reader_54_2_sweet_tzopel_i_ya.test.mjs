import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a tzopēliya “become sweet” preserves the reconstructed tzopēl-i stock', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const source = r.buildClassicalNahuatlBoundNominalSourceFrame({nounStem: 'tzopēl-i'});
  assert.equal(source.authorizationStatus, 'authorized', source.blockReason);
  assert.equal(source.lexicalAnalysis.sourceAttestation, 'unattested-reconstructed-stock');
  assert.deepEqual(source.lexicalAnalysis.contextualReadings, ['to be sweet', 'to become sweet']);
  assert.equal(source.lexicalAnalysis.baseRoot, 'tzopēl');
  assert.equal(source.lexicalAnalysis.stockFormative, 'i');
  assert.equal(source.lexicalAnalysis.baseRootAttestation, 'unattested');
  assert.equal(source.ordinaryNncAuthorized, false);
  assert.equal(source.ordinaryNounClassClaimed, false);
  const nav = r.getClassicalGrammarApplicationCapabilityNavigator(source);
  assert.equal(nav.exactSource, source);
  const bind = pathChoiceId => r.issueClassicalGrammarTypedSourceOperationBindingFrame(nav, 'vnc:denominal', {
    pathChoiceId, subject: '3sg', mood: 'indicative', tense: 'present',
  });
  // The cited present stem supplies no perfective diagnostic for tzopēl-i.
  for (const classChoice of ['A', 'B']) {
    const staged = bind(`nounroot-or-stem-as-root|inceptive-root-ya:${classChoice}`);
    assert.equal(staged.bindingStatus, 'ready', staged.blockReason);
    assert.equal(staged.exactSource, source);
    assert.equal(r.captureClassicalGrammarApplicationResult(staged, 'preview-check').authorizationStatus, 'blocked');
    const made = r.executeClassicalGrammarTypedSourceOperationBindingFrame(staged);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    const result = made.canonicalResult;
    assert.equal(result.sourceFrame.canonicalBoundNominalSourceFrame, source);
    assert.equal(result.sourceFrame.sourceKind, 'nounroot-or-stem-as-root');
    assert.equal(result.canonicalNncResult, null);
    assert.equal(result.operationFrame.targetStem, 'tzopēl-i-ya');
    assert.equal(result.surfaceRealization, 'tzopēliya');
    assert.equal(result.formulaRealization, '#0-0(tzopēl-i-ya)0+0-0#');
    assert.equal(r.executeClassicalGrammarTypedSourceOperationBindingFrame({...staged}), null);
  }
  assert.equal(bind('nounstem|inceptive-ti:A').bindingStatus, 'rejected');
  assert.equal(r.getClassicalGrammarApplicationCapabilityNavigator({...source}), null);
  assert.equal(r.executeClassicalGrammarApplicationRequest({operationId: 'vnc:denominal',
    args: [{canonicalBoundNominalSourceFrame: {...source}, operationId: 'inceptive-root-ya',
      subject: '3sg', mood: 'indicative', tense: 'present'}]}).authorizationStatus, 'blocked');
});
