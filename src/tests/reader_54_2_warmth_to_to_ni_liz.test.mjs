import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3b.iii totōniliztli “warmth or heat” nominalizes the destockal base', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const make = (operationId, ...args) => {
    const made = issue(operationId, ...args);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    return made.canonicalResult;
  };
  const verb = tense => make('vnc:application', {sourceStem: 'to-tō-ni', verbClass: 'B',
    sourceValence: 'intransitive', subject: '3sg', mood: 'indicative', tense});
  const future = verb('future');
  const core = future.resultFrame;
  assert.equal(future.normalizedRequest.sourceStem, 'to-tō-ni');
  const request = {constructionKind: 'deverbal-action', actionKind: 'active-action', actionSuffix: 'liz',
    canonicalVncResult: core, subject: '3common', state: 'absolutive', animacy: 'nonanimate'};
  const preview = r.evaluateClassicalNahuatlDeverbalNnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const result = make('nnc:deverbal-construction', request);
  assert.equal(result.sourceFrame.canonicalVncResult, core);
  assert.equal(result.wordSurface, 'totōniliztli');
  assert.equal(result.formulaRealization, '#0-0(to-tō-ni-liz)tli-0#');
  const derived = make('vnc:application', {sourceStem: 'to-tō-ni-ya', verbClass: 'B',
    sourceValence: 'intransitive', subject: '3sg', mood: 'indicative', tense: 'future'});
  const contrast = make('nnc:deverbal-construction', {...request, canonicalVncResult: derived.resultFrame,
    actionStemVariant: 'none'});
  assert.equal(contrast.wordSurface, 'totōniyaliztli');
  assert.equal(contrast.formulaRealization, '#0-0(to-tō-ni-ya-liz)tli-0#');
  assert.equal(issue('nnc:deverbal-construction', {...request,
    canonicalVncResult: verb('distant-past').resultFrame}).authorizationStatus, 'blocked');
  assert.equal(issue('nnc:deverbal-construction', {...request, canonicalVncResult: {...core}}).authorizationStatus, 'blocked');
});
