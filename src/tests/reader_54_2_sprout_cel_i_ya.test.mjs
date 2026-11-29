import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a celiya “sprout” preserves the reconstructed cel-i stock', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  const passage = canvas.match(/\(cel-i-ya\) =\(fora plant\)[^\n]*\n[^\n]*\(eel-ti\)[^\n]*\n[^\n]*/u)?.[0];
  assert.ok(passage);
  assert.match(passage, /\(eel-ti\).*\nbecome freshly green/u);
  assert.match(passage, /\*\(cel-i\)-tl-/u);
  const source = r.buildClassicalNahuatlBoundNominalSourceFrame({nounStem: 'cel-i'});
  assert.equal(source.authorizationStatus, 'authorized', source.blockReason);
  assert.equal(source.lexicalAnalysis.sourceAttestation, 'unattested-reconstructed-stock');
  assert.equal(source.lexicalAnalysis.baseRoot, 'cel');
  assert.equal(source.lexicalAnalysis.stockFormative, 'i');
  assert.deepEqual(source.lexicalAnalysis.contextualReadings, ['to sprout', 'to take root', 'to put forth shoots']);
  assert.equal(source.ordinaryNncAuthorized, false);
  assert.equal(source.ordinaryNounClassClaimed, false);
  const nav = r.getClassicalGrammarApplicationCapabilityNavigator(source);
  assert.equal(nav.exactSource, source);
  const bind = (pathChoiceId, tense = 'present') => r.issueClassicalGrammarTypedSourceOperationBindingFrame(nav, 'vnc:denominal', {
    pathChoiceId, subject: '3sg', mood: 'indicative', tense,
  });
  for (const [classChoice, tense, surface, formula] of [
    ['A', 'present', 'celiya', '#0-0(cel-i-ya)0+0-0#'],
    ['A', 'preterit', 'celiyac', '#0-0(cel-i-ya)0+c-0#'],
    ['B', 'preterit', 'celiz', '#0-0(cel-i-z)0+⎕-0#'],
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
    assert.equal(result.operationFrame.targetStem, 'cel-i-ya');
    assert.notEqual(result.operationFrame.targetStem, 'eel-ti');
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
