import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3b.iii cuetlax tanned hide retains its short root-stock Source', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const issue = request => r.executeClassicalGrammarApplicationRequest({
    operationId: 'nnc:deverbal-construction', args: [request],
  });
  const request = {constructionKind: 'patientive', patientiveSourceFamily: 'root-or-stock',
    source: {sourceStage: 'root-or-stock', sourceStem: 'cuetl-a-hui', verbClass: 'A',
      sourceVoice: 'active', sourceValence: 'intransitive', sourceObjectPattern: 'none', sourceSubject: '3sg'},
    subject: '3common', state: 'absolutive', animacy: 'nonanimate'};
  const preview = r.evaluateClassicalNahuatlDeverbalNnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const made = issue(request);
  assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
  const result = made.canonicalResult;
  const stock = result.operationFrame.rootStockPatientiveFrame;
  assert.equal(stock.sourceStem, 'cuetl-a-hui');
  assert.equal(stock.selectedAllomorph, 'x');
  assert.equal(stock.targetStem, 'cuetl-a-x');
  assert.ok(stock.allomorphFamilyFrame.resultReadings.includes('tanned-hide'));
  assert.equal(result.wordSurface, 'cuetlaxtli');
  assert.equal(result.formulaRealization, '#0-0(cuetl-a-x)tli-0#');
  assert.equal(issue({...request, source: {...request.source, sourceStem: 'cuetl-ā-hui-ya'}}).authorizationStatus, 'blocked');
  assert.equal(issue({...request, rootStockAllomorph: 'c'}).authorizationStatus, 'blocked');
  const copy = {...result};
  assert.equal(r.isClassicalNahuatlDeverbalNncGrammarFrame(copy), false);
  const continuation = {constructionKind: 'patientive', patientiveKind: 'characteristic-property',
    canonicalNncResult: result, characteristicReading: 'inherent-quality',
    subject: '3common', state: 'absolutive', animacy: 'nonanimate'};
  const accepted = issue(continuation);
  assert.equal(accepted.authorizationStatus, 'authorized', accepted.blockReason);
  assert.equal(accepted.canonicalResult.sourceFrame.characteristicPatientiveNncCaptureFrame.canonicalNncResult, result.canonicalResult);
  assert.throws(() => issue({...continuation, canonicalNncResult: copy}), /forbidden-authority/u);
});
