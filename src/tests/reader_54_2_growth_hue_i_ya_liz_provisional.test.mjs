import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3a provisional huēiyaliztli “growth” retains ya and preserves the raw Canvas contrast', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const make = (operationId, ...args) => {
    const made = issue(operationId, ...args);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    return made.canonicalResult;
  };
  const source = r.issueCanonicalNncSourceFrame({stem: 'huē-i', sourceClass: 'zero'});
  const big = make('nnc:ordinary', source,
    r.issueCanonicalNncOperationFrame(source, {subject: '3common', state: 'absolutive'}));
  assert.equal(big.wordSurface, 'huēi');
  const verb = tense => make('vnc:denominal', {canonicalNncResult: big,
    operationId: 'inceptive-root-ya', classChoice: 'A', subject: '3sg', mood: 'indicative', tense});
  const future = verb('future');
  const core = future.canonicalVncFrame.resultFrame;
  assert.equal(future.canonicalNncResult, big);
  assert.equal(future.operationFrame.targetStem, 'huē-i-ya');
  const request = {constructionKind: 'deverbal-action', actionKind: 'active-action', actionSuffix: 'liz',
    canonicalVncResult: core, subject: '3common', state: 'absolutive', animacy: 'nonanimate'};
  const preview = r.evaluateClassicalNahuatlDeverbalNnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const result = make('nnc:deverbal-construction', request);
  assert.equal(result.sourceFrame.canonicalVncResult, core);
  assert.equal(result.wordSurface, 'huēiyaliztli');
  assert.equal(result.formulaRealization, '#0-0(huē-i-ya-liz)tli-0#');
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  assert.match(canvas, /\(hue-ī-ya-liz\)-tli- = an\/the action of becoming bigger\/growing/u);
  assert.match(canvas, /\(huē-i-ya-liz\)-tli- = growth\/increase/u);
  assert.notEqual(result.formulaRealization, '#0-0(hue-ī-ya-liz)tli-0#');
  assert.equal(issue('nnc:deverbal-construction', {...request, actionStemVariant: 'root-plus-ya-delete'})
    .authorizationStatus, 'blocked');
  assert.equal(issue('nnc:deverbal-construction', {...request,
    canonicalVncResult: verb('distant-past').canonicalVncFrame.resultFrame}).authorizationStatus, 'blocked');
  assert.equal(issue('nnc:deverbal-construction', {...request, canonicalVncResult: {...core}}).authorizationStatus, 'blocked');
});
