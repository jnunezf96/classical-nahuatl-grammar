import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3b tlīltiya “become black” preserves exact tlīlli → ti → ya ancestry', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const source = r.issueCanonicalNncSourceFrame({stem: 'tlīl', sourceClass: 'tli-1'});
  const nominal = issue('nnc:ordinary', source,
    r.issueCanonicalNncOperationFrame(source, {subject: '3common', state: 'absolutive'}));
  assert.equal(nominal.authorizationStatus, 'authorized', nominal.blockReason);
  const noun = nominal.canonicalResult;
  assert.equal(noun.wordSurface, 'tlīlli');
  assert.equal(noun.formulaRealization, '#0-0(tlīl)li-0#');
  const request = {canonicalNncResult: noun, operationPath: ['inceptive-ti', 'inceptive-ti-ya'],
    subject: '3sg', mood: 'indicative'};
  for (const [classChoice, tense, surface, formula] of [
    ['A', 'present', 'tlīltiya', '#0-0(tlīl-ti-ya)0+0-0#'],
    ['B', 'present', 'tlīltiya', '#0-0(tlīl-ti-ya)0+0-0#'],
  ]) {
    const selected = {...request, classChoices: {'inceptive-ti': 'A', 'inceptive-ti-ya': classChoice}, tense};
    const preview = r.evaluateClassicalNahuatlDenominalVnc(selected);
    assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
    assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
    const made = issue('vnc:denominal', selected);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    const result = made.canonicalResult;
    assert.equal(result.canonicalNncResult, noun);
    assert.equal(result.canonicalNncSourceProjection.canonicalSourceFrame, source);
    assert.equal(result.operationFrame.targetStem, 'tlīl-ti-ya');
    assert.equal(result.operationFrame.sourceFrame.priorOperationFrame.targetStem, 'tlīl-ti');
    assert.equal(result.operationFrame.sourceFrame.priorOperationFrame.sourceFrame.canonicalNncResult, noun);
    assert.equal(result.operationFrame.targetClass, classChoice);
    assert.equal(result.operationFrame.objectCount, 0);
    assert.equal(result.surfaceRealization, surface);
    assert.equal(result.formulaRealization, formula);
  }
  assert.throws(() => issue('vnc:denominal', {...request, classChoice: 'A', tense: 'present',
    canonicalNncResult: {...noun}}), /forbidden-authority/u);
  const simple = issue('vnc:denominal', {canonicalNncResult: noun, operationId: 'inceptive-ti',
    subject: '3sg', mood: 'indicative', tense: 'present'});
  assert.equal(simple.authorizationStatus, 'authorized', simple.blockReason);
  assert.equal(simple.canonicalResult.surfaceRealization, 'tlīlti');
  assert.notEqual(simple.canonicalResult.formulaRealization, '#0-0(tlīl-ti-ya)0+0-0#');

});
