import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.5.3b.ii tlanāmictia is the nonhuman-object causative “match something” or “interpret a dream”', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  assert.match(canvas, /caus-1: tla-\(nāmic-ti-ā\) = to bring together\/match s.th. with s.th. else; also, \(when\s*speaking of dreams\) to interpret s.th./u);

  const issue = (operationId, ...args) => runtime.executeClassicalGrammarApplicationRequest({operationId, args});
  const noun = runtime.issueCanonicalNncSourceFrame({stem: 'nāmic', sourceClass: 'tli-1'});
  const issuedNoun = issue('nnc:ordinary', noun, runtime.issueCanonicalNncOperationFrame(
    noun, {subject: '3common', state: 'absolutive'}));
  assert.equal(issuedNoun.authorizationStatus, 'authorized', issuedNoun.blockReason);
  const parent = issuedNoun.canonicalResult;
  assert.equal(parent.wordSurface, 'nāmictli');
  assert.equal(parent.formulaRealization, '#0-0(nāmic)tli-0#');
  const request = {canonicalNncResult: parent, operationPath: ['possession-ti', 'ti-a-causative-single'],
    classChoices: {'possession-ti': 'A'}, objectPeople: ['non-specific-nonhuman'],
    subject: '3sg', subjectAnimacy: 'animate', subjectHumanness: 'human', mood: 'indicative', tense: 'present'};
  const preview = runtime.evaluateClassicalNahuatlDenominalVnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(runtime.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const issued = issue('vnc:denominal', request);
  assert.equal(issued.authorizationStatus, 'authorized', issued.blockReason);
  const result = issued.canonicalResult;
  assert.equal(result.canonicalNncResult, parent);
  const root = result.operationFrame.sourceFrame.priorOperationFrame;
  assert.equal(root.sourceFrame.canonicalNncResult, parent);
  assert.equal(root.operationId, 'possession-ti');
  assert.equal(root.targetStem, 'nāmic-ti');
  assert.equal(root.targetClass, 'A');
  assert.equal(root.objectCount, 0);
  assert.equal(result.operationFrame.operationId, 'ti-a-causative-single');
  assert.equal(result.operationFrame.targetStem, 'nāmic-ti-ā');
  assert.equal(result.operationFrame.targetClass, 'C');
  assert.equal(result.operationFrame.objectCount, 1);
  assert.equal(result.operationFrame.objectRequests[0].objectKind, 'non-specific-nonhuman');
  assert.equal(result.formulaRealization, '#0-0+tla(nāmic-ti-a)0+0-0#');
  assert.equal(result.surfaceRealization, 'tlanāmictia');
  const direct = issue('vnc:denominal', {...request, operationPath: ['possession-ti'],
    objectPeople: []});
  assert.equal(direct.authorizationStatus, 'authorized', direct.blockReason);
  assert.equal(direct.canonicalResult.surfaceRealization, 'nāmicti');
  assert.equal(direct.canonicalResult.operationFrame.objectCount, 0);
  assert.equal(issue('vnc:denominal',
    {...request, operationPath: ['possession-ti', 'ti-ia-applicative']}).authorizationStatus, 'blocked');
  assert.throws(() => issue('vnc:denominal', {...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});
