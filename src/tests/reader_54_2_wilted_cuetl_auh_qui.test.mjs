import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3b.iii cuetlāuhqui “a wilted thing” nominalizes the destockal source', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const make = (operationId, ...args) => {
    const made = issue(operationId, ...args);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    return made.canonicalResult;
  };
  const finite = {subject: '3sg', mood: 'indicative', tense: 'preterit'};
  const base = make('vnc:application', {...finite, sourceStem: 'cuetl-ā-hui', verbClass: 'B', sourceValence: 'intransitive'});
  assert.equal(base.resultFrame.surfaceRealization, 'cuetlāuh');
  const parent = make('vnc:sentence-result', base);
  const request = {constructionKind: 'predicate-nominalization', nominalizationKind: 'preterit-agentive',
    canonicalVncResult: parent, subject: '3common', state: 'absolutive', animacy: 'nonanimate', numberConnector: 'qui'};
  const preview = r.evaluateClassicalNahuatlDeverbalNnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const result = make('nnc:deverbal-construction', request);
  assert.equal(result.sourceFrame.canonicalVncResult, parent);
  assert.equal(parent.canonicalSourceFrame, base);
  assert.equal(result.wordSurface, 'cuetlāuhqui');
  assert.equal(result.formulaRealization, '#0-0(cuetl-ā-uh-0)qui-0#');

  const ya = make('vnc:denominal', {...finite, sourceVerbStem: 'cuetl-ā-hui',
    sourceKind: 'destockal-ni-hui-vnc', sourceState: 'derived', operationId: 'destockal-ya'});
  const contrast = make('nnc:deverbal-construction', {...request, canonicalVncResult: make('vnc:sentence-result', ya)});
  assert.equal(contrast.wordSurface, 'cuetlāhuixqui');
  assert.equal(contrast.formulaRealization, '#0-0(cuetl-ā-hui-x-0)qui-0#');
  assert.throws(() => issue('nnc:deverbal-construction', {...request, canonicalVncResult: {...parent}}), /forbidden-authority/u);
});
