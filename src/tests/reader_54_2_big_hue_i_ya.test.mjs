import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a huēiya “become big” preserves exact downgraded nominal ancestry', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const source = r.issueCanonicalNncSourceFrame({stem: 'huē-i', sourceClass: 'zero'});
  const nominal = issue('nnc:ordinary', source,
    r.issueCanonicalNncOperationFrame(source, {subject: '3common', state: 'absolutive'}));
  assert.equal(nominal.authorizationStatus, 'authorized', nominal.blockReason);
  const noun = nominal.canonicalResult;
  assert.equal(noun.wordSurface, 'huēi');
  assert.equal(noun.formulaRealization, '#0-0(huē-i)0-0#');
  const request = {canonicalNncResult: noun, operationId: 'inceptive-root-ya',
    subject: '3sg', mood: 'indicative'};
  for (const [classChoice, tense, surface, formula] of [
    ['B', 'present', 'huēiya', '#0-0(huē-i-ya)0+0-0#'],
    ['B', 'preterit', 'huēix', '#0-0(huē-i-x)0+⎕-0#'],
    ['A', 'preterit', 'huēiyac', '#0-0(huē-i-ya)0+c-0#'],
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
    assert.equal(result.operationFrame.targetStem, 'huē-i-ya');
    assert.equal(result.operationFrame.targetClass, classChoice);
    assert.equal(result.operationFrame.objectCount, 0);
    assert.equal(result.sourceFrame.nounStem, 'huē-i');
    assert.equal(result.surfaceRealization, surface);
    assert.equal(result.formulaRealization, formula);
  }
  assert.throws(() => issue('vnc:denominal', {...request, classChoice: 'B', tense: 'present',
    canonicalNncResult: {...noun}}), /forbidden-authority/u);
});

test('§54.2.3a huiya and §40.9 huīya keep distinct direct variant spellings', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  for (const [sourceStem, surface, formula] of [
    ['hui-ya', 'huiya', '#0-0(hui-ya)0+0-0#'],
    ['huī-ya', 'huīya', '#0-0(huī-ya)0+0-0#'],
  ]) {
    const request = {sourceStem, verbClass: 'A', sourceValence: 'intransitive',
      subject: '3sg', mood: 'indicative', tense: 'present'};
    const preview = r.evaluateClassicalNahuatlVncApplication(request);
    assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
    assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
    const made = r.executeClassicalGrammarApplicationRequest({operationId: 'vnc:application', args: [request]});
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    assert.equal(made.canonicalResult.normalizedRequest.sourceStem, sourceStem);
    assert.equal(made.canonicalResult.resultFrame.surfaceRealization, surface);
    assert.equal(made.canonicalResult.resultFrame.formulaRealization, formula);
    assert.notEqual(made.canonicalResult.resultFrame.surfaceRealization, 'huēiya');
    assert.notEqual(made.canonicalResult.resultFrame.formulaRealization, '#0-0(huē-i-ya)0+0-0#');
  }
});
