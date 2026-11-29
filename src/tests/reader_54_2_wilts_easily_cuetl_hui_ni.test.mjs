import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3b.iii cuetlāhuini “a thing that wilts easily” nominalizes the customary destockal source', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const make = (operationId, ...args) => {
    const made = issue(operationId, ...args);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    return made.canonicalResult;
  };
  const finite = {subject: '3sg', mood: 'indicative', tense: 'customary-present'};
  const base = make('vnc:application', {...finite, sourceStem: 'cuetl-ā-hui', verbClass: 'B', sourceValence: 'intransitive'});
  assert.equal(base.resultFrame.surfaceRealization, 'cuetlāhuini');
  const parent = make('vnc:sentence-result', base);
  const request = {constructionKind: 'predicate-nominalization', nominalizationKind: 'customary-agentive-full',
    canonicalVncResult: parent, subject: '3common', state: 'absolutive', animacy: 'nonanimate', numberConnector: 'silent'};
  const preview = r.evaluateClassicalNahuatlDeverbalNnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const result = make('nnc:deverbal-construction', request);
  assert.equal(result.sourceFrame.canonicalVncResult, parent);
  assert.equal(parent.canonicalSourceFrame, base);
  assert.equal(result.wordSurface, 'cuetlāhuini');
  assert.equal(result.formulaRealization, '#0-0(cuetl-ā-hui-ni)⎕-0#');

  const ya = make('vnc:application', {...finite, sourceStem: 'cuetl-ā-hui-ya', verbClass: 'B', sourceValence: 'intransitive'});
  const contrast = make('nnc:deverbal-construction', {...request, canonicalVncResult: make('vnc:sentence-result', ya)});
  assert.equal(contrast.wordSurface, 'cuetlāhuiyani');
  assert.equal(contrast.formulaRealization, '#0-0(cuetl-ā-hui-ya-ni)⎕-0#');
  assert.throws(() => issue('nnc:deverbal-construction', {...request, canonicalVncResult: {...parent}}), /forbidden-authority/u);
});
