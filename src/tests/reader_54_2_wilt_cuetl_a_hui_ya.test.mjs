import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3b.iii cuetlāhuiya “wilt or wither” retains the destockal cuetl-ā-hui Source', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  assert.match(canvas, /\(cuetl-ā-hui-ya\).*to wilt\/wither.*\(cuetl-ā-hui\)/u);
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const finite = {subject: '3sg', subjectHumanness: 'nonhuman', subjectAnimacy: 'nonanimate', mood: 'indicative'};
  const base = issue('vnc:application', {...finite, sourceStem: 'cuetl-ā-hui', verbClass: 'B',
    sourceValence: 'intransitive', tense: 'present'});
  assert.equal(base.authorizationStatus, 'authorized', base.blockReason);
  assert.equal(base.canonicalResult.resultFrame.formulaRealization, '#0-0(cuetl-ā-hui)0+0-0#');
  const sourceVerbStem = base.canonicalResult.normalizedRequest.sourceStem;
  const source = {sourceVerbStem, sourceKind: 'destockal-ni-hui-vnc', sourceState: 'derived'};
  const inventory = r.getClassicalNahuatlDenominalVncOperationPathInventory(source);
  assert.ok(inventory.pathChoices.some(path => path.operationId === 'destockal-ya'));
  const request = {...source, ...finite, operationId: 'destockal-ya'};
  for (const [tense, surface, formula] of [
    ['present', 'cuetlāhuiya', '#0-0(cuetl-ā-hui-ya)0+0-0#'],
    ['preterit', 'cuetlāhuix', '#0-0(cuetl-ā-hui-x)0+⎕-0#'],
  ]) {
    const selected = {...request, tense};
    const preview = r.evaluateClassicalNahuatlDenominalVnc(selected);
    assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
    assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
    const made = issue('vnc:denominal', selected);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    const result = made.canonicalResult;
    assert.equal(result.sourceFrame.sourceStem, sourceVerbStem);
    const copiedSource = {...result.sourceFrame};
    assert.equal(r.isClassicalNahuatlDenominalVncSourceFrame(result.sourceFrame), true);
    assert.equal(r.isClassicalNahuatlDenominalVncSourceFrame(copiedSource), false);
    const forged = {...selected, sourceOperationFrame: {...result.operationFrame, sourceFrame: copiedSource}};
    assert.equal(r.evaluateClassicalNahuatlDenominalVnc(forged).authorizationStatus, 'blocked');
    const registered = issue('vnc:denominal', forged);
    assert.equal(registered.authorizationStatus, 'blocked');
    assert.equal(result.operationFrame.targetStem, 'cuetl-ā-hui-ya');
    assert.equal(result.operationFrame.targetClass, 'B');
    assert.equal(result.operationFrame.objectCount, 0);
    assert.equal(result.surfaceRealization, surface);
    assert.equal(result.formulaRealization, formula);
  }
  assert.equal(issue('vnc:denominal', {...request, sourceVerbStem: 'cuetl-a-hui', tense: 'present'})
    .authorizationStatus, 'blocked');
  assert.equal(issue('vnc:denominal', {...request, sourceKind: 'lexical-o-a-vnc', tense: 'present'})
    .authorizationStatus, 'blocked');
});
