import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a iztaya “become white like salt” preserves exact downgraded nominal ancestry', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const source = r.issueCanonicalNncSourceFrame({stem: 'izta', sourceClass: 'tl-1-a', supportiveInitialI: true});
  const nominal = issue('nnc:ordinary', source,
    r.issueCanonicalNncOperationFrame(source, {subject: '3common', state: 'absolutive'}));
  assert.equal(nominal.authorizationStatus, 'authorized', nominal.blockReason);
  const noun = nominal.canonicalResult;
  assert.equal(noun.wordSurface, 'iztatl');
  assert.equal(noun.formulaRealization, '#0-0(izta)tl-0#');
  const request = {canonicalNncResult: noun, operationId: 'inceptive-root-ya',
    subject: '3sg', mood: 'indicative'};
  for (const [classChoice, tense, surface, formula] of [
    ['B', 'present', 'iztaya', '#0-0(izta-ya)0+0-0#'],
    ['B', 'preterit', 'iztaz', '#0-0(izta-z)0+⎕-0#'],
    ['A', 'preterit', 'iztayac', '#0-0(izta-ya)0+c-0#'],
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
    assert.equal(result.operationFrame.targetStem, 'izta-ya');
    assert.equal(result.operationFrame.targetClass, classChoice);
    assert.equal(result.operationFrame.objectCount, 0);
    assert.equal(result.canonicalNncSourceProjection.canonicalSourceFrame.supportiveInitialI, true);
    assert.equal(result.surfaceRealization, surface);
    assert.equal(result.formulaRealization, formula);
  }
  assert.throws(() => issue('vnc:denominal', {...request, classChoice: 'B', tense: 'present',
    canonicalNncResult: {...noun}}), /forbidden-authority/u);
});
