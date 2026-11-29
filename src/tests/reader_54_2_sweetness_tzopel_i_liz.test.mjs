import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a tzopēliliztli “sweetness” deletes ya from the exact tzopēliya future core', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const make = (operationId, ...args) => {
    const made = issue(operationId, ...args);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    return made.canonicalResult;
  };
  const source = r.buildClassicalNahuatlBoundNominalSourceFrame({nounStem: 'tzopēl-i'});
  assert.equal(source.authorizationStatus, 'authorized', source.blockReason);
  assert.equal(source.lexicalAnalysis.stockFormative, 'i');
  const verb = tense => make('vnc:denominal', {canonicalBoundNominalSourceFrame: source,
    operationId: 'inceptive-root-ya', classChoice: 'A', subject: '3sg', mood: 'indicative', tense});
  const future = verb('future');
  const core = future.canonicalVncFrame.resultFrame;
  assert.equal(future.sourceFrame.canonicalBoundNominalSourceFrame, source);
  assert.equal(future.operationFrame.targetStem, 'tzopēl-i-ya');
  const request = {constructionKind: 'deverbal-action', actionKind: 'active-action', actionSuffix: 'liz',
    canonicalVncResult: core, subject: '3common', state: 'absolutive', animacy: 'nonanimate'};
  const preview = r.evaluateClassicalNahuatlDeverbalNnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const result = make('nnc:deverbal-construction', request);
  assert.equal(result.sourceFrame.canonicalVncResult, core);
  assert.equal(result.wordSurface, 'tzopēliliztli');
  assert.equal(result.formulaRealization, '#0-0(tzopēl-i-liz)tli-0#');
  const retention = make('nnc:deverbal-construction', {...request, actionStemVariant: 'none'});
  assert.equal(retention.wordSurface, 'tzopēliyaliztli');
  assert.equal(retention.formulaRealization, '#0-0(tzopēl-i-ya-liz)tli-0#');
  assert.equal(issue('nnc:deverbal-construction', {...request,
    canonicalVncResult: verb('distant-past').canonicalVncFrame.resultFrame}).authorizationStatus, 'blocked');
  assert.equal(issue('nnc:deverbal-construction', {...request, canonicalVncResult: {...core}}).authorizationStatus, 'blocked');
});
