import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a xocoliztli “tartness” deletes ya from the exact xocoya future core', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const make = (operationId, ...args) => {
    const made = issue(operationId, ...args);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    return made.canonicalResult;
  };
  const source = r.issueCanonicalNncSourceFrame({stem: 'xoco', sourceClass: 'tl-1-a'});
  const fruit = make('nnc:ordinary', source,
    r.issueCanonicalNncOperationFrame(source, {subject: '3common', state: 'absolutive'}));
  assert.equal(fruit.wordSurface, 'xocotl');
  const verb = tense => make('vnc:denominal', {canonicalNncResult: fruit,
    operationId: 'inceptive-root-ya', classChoice: 'A', subject: '3sg', mood: 'indicative', tense});
  const future = verb('future');
  const core = future.canonicalVncFrame.resultFrame;
  assert.equal(future.canonicalNncResult, fruit);
  assert.equal(future.operationFrame.targetStem, 'xoco-ya');
  const request = {constructionKind: 'deverbal-action', actionKind: 'active-action', actionSuffix: 'liz',
    canonicalVncResult: core, subject: '3common', state: 'absolutive', animacy: 'nonanimate'};
  const preview = r.evaluateClassicalNahuatlDeverbalNnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const result = make('nnc:deverbal-construction', request);
  assert.equal(result.sourceFrame.canonicalVncResult, core);
  assert.equal(result.wordSurface, 'xocoliztli');
  assert.equal(result.formulaRealization, '#0-0(xoco-liz)tli-0#');
  const retention = make('nnc:deverbal-construction', {...request, actionStemVariant: 'none'});
  assert.equal(retention.wordSurface, 'xocoyaliztli');
  assert.equal(retention.formulaRealization, '#0-0(xoco-ya-liz)tli-0#');
  assert.equal(issue('nnc:deverbal-construction', {...request,
    canonicalVncResult: verb('distant-past').canonicalVncFrame.resultFrame}).authorizationStatus, 'blocked');
  assert.equal(issue('nnc:deverbal-construction', {...request, canonicalVncResult: {...core}}).authorizationStatus, 'blocked');
});
