import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3b.iii yamāniya retains the destockal yam-ā-ni Source and its contextual readings', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  const passage = canvas.match(/\(yam-ā-ni-ya\)[^\n]*\n[^\n]*\n[^\n]*\n[^\n]*/u)?.[0];
  assert.ok(passage);
  assert.match(passage, /normal temperature.*weather/u);
  assert.match(passage, /calm and serene.*hide\/wax/u);
  assert.match(passage, /\(yam-a-z-ti-ya\)/u);
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const finite = {subject: '3sg', subjectHumanness: 'nonhuman', subjectAnimacy: 'nonanimate', mood: 'indicative'};
  const base = issue('vnc:application', {...finite, sourceStem: 'yam-ā-ni', verbClass: 'B',
    sourceValence: 'intransitive', tense: 'present'});
  assert.equal(base.authorizationStatus, 'authorized', base.blockReason);
  assert.equal(base.canonicalResult.resultFrame.formulaRealization, '#0-0(yam-ā-ni)0+0-0#');
  const sourceVerbStem = base.canonicalResult.normalizedRequest.sourceStem;
  const source = {sourceVerbStem, sourceKind: 'destockal-ni-hui-vnc', sourceState: 'derived'};
  const inventory = r.getClassicalNahuatlDenominalVncOperationPathInventory(source);
  assert.ok(inventory.pathChoices.some(path => path.operationId === 'destockal-ya'));
  const request = {...source, ...finite, operationId: 'destockal-ya'};
  for (const [tense, surface, formula] of [
    ['present', 'yamāniya', '#0-0(yam-ā-ni-ya)0+0-0#'],
    ['preterit', 'yamānix', '#0-0(yam-ā-ni-x)0+⎕-0#'],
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
    assert.equal(result.operationFrame.targetStem, 'yam-ā-ni-ya');
    assert.equal(result.operationFrame.targetClass, 'B');
    assert.equal(result.operationFrame.objectCount, 0);
    assert.equal(result.surfaceRealization, surface);
    assert.equal(result.formulaRealization, formula);
  }
  assert.equal(issue('vnc:denominal', {...request, sourceVerbStem: 'yam-a-ni', tense: 'present'})
    .authorizationStatus, 'blocked');
  assert.equal(issue('vnc:denominal', {...request, sourceKind: 'lexical-o-a-vnc', tense: 'present'})
    .authorizationStatus, 'blocked');
});
