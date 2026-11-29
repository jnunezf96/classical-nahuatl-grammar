import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a xocoya “become sour like fruit” preserves exact downgraded nominal ancestry', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const source = r.issueCanonicalNncSourceFrame({stem: 'xoco', sourceClass: 'tl-1-a'});
  const nominal = issue('nnc:ordinary', source,
    r.issueCanonicalNncOperationFrame(source, {subject: '3common', state: 'absolutive'}));
  assert.equal(nominal.authorizationStatus, 'authorized', nominal.blockReason);
  const noun = nominal.canonicalResult;
  assert.equal(noun.wordSurface, 'xocotl');
  assert.equal(noun.formulaRealization, '#0-0(xoco)tl-0#');
  const request = {canonicalNncResult: noun, operationId: 'inceptive-root-ya',
    subject: '3sg', mood: 'indicative'};
  for (const [classChoice, tense, surface, formula] of [
    ['A', 'present', 'xocoya', '#0-0(xoco-ya)0+0-0#'],
    ['A', 'preterit', 'xocoyac', '#0-0(xoco-ya)0+c-0#'],
  ]) {
    const selected = {...request, classChoice, tense};
    const preview = r.evaluateClassicalNahuatlDenominalVnc(selected);
    assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
    assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
    const made = issue('vnc:denominal', selected);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    const result = made.canonicalResult;
    assert.equal(result.canonicalNncResult, noun);
    assert.equal(result.canonicalNncSourceProjection.canonicalSourceFrame, source);
    assert.equal(result.operationFrame.targetStem, 'xoco-ya');
    assert.equal(result.operationFrame.targetClass, classChoice);
    assert.equal(result.operationFrame.objectCount, 0);
    assert.equal(result.surfaceRealization, surface);
    assert.equal(result.formulaRealization, formula);
  }
  assert.throws(() => issue('vnc:denominal', {...request, classChoice: 'A', tense: 'present',
    canonicalNncResult: {...noun}}), /forbidden-authority/u);
});
