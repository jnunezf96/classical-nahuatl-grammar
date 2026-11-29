import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.5.1a cal-ti-ā realizes reflexive and nonspecific human house-building', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  assert.match(canvas, /m-o- ~ tē-\(cal-ti-ā\) = to cause o.s.\/s.o to have a house; i\.e\., to build a house for o.s.\/s.o./u);
  assert.match(canvas, /\(cal\)-li-, "house"/u);

  const issue = (operationId, ...args) => runtime.executeClassicalGrammarApplicationRequest({operationId, args});
  const noun = runtime.issueCanonicalNncSourceFrame({stem: 'cal', sourceClass: 'tli-1'});
  const issuedNoun = issue('nnc:ordinary', noun, runtime.issueCanonicalNncOperationFrame(
    noun, {subject: '3common', state: 'absolutive'}));
  assert.equal(issuedNoun.authorizationStatus, 'authorized', issuedNoun.blockReason);
  const parent = issuedNoun.canonicalResult;
  assert.equal(parent.wordSurface, 'calli');
  assert.equal(parent.formulaRealization, '#0-0(cal)li-0#');
  const request = {canonicalNncResult: parent, operationPath: ['possession-ti', 'ti-a-causative-single'],
    classChoices: {'possession-ti': 'A'}, objectPeople: ['reflexive'],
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
  assert.equal(root.targetStem, 'cal-ti');
  assert.equal(root.targetClass, 'A');
  assert.equal(root.objectCount, 0);
  assert.equal(result.operationFrame.operationId, 'ti-a-causative-single');
  assert.equal(result.operationFrame.targetStem, 'cal-ti-ā');
  assert.equal(result.operationFrame.targetClass, 'C');
  assert.equal(result.operationFrame.objectCount, 1);
  assert.equal(result.operationFrame.objectRequests[0].objectKind, 'reflexive');
  assert.equal(result.formulaRealization, '#0-0+m-o(cal-ti-a)0+0-0#');
  assert.equal(result.surfaceRealization, 'mocaltia');
  const direct = issue('vnc:denominal', {...request, operationPath: ['possession-ti'],
    objectPeople: []});
  assert.equal(direct.authorizationStatus, 'authorized', direct.blockReason);
  assert.equal(direct.canonicalResult.surfaceRealization, 'calti');
  assert.equal(direct.canonicalResult.operationFrame.objectCount, 0);
  const forAnother = issue('vnc:denominal', {...request, objectPeople: ['non-specific-human']});
  assert.equal(forAnother.authorizationStatus, 'authorized', forAnother.blockReason);
  assert.equal(forAnother.canonicalResult.canonicalNncResult, parent);
  assert.equal(forAnother.canonicalResult.operationFrame.objectCount, 1);
  assert.equal(forAnother.canonicalResult.operationFrame.objectRequests[0].objectKind, 'non-specific-human');
  assert.equal(forAnother.canonicalResult.formulaRealization, '#0-0+tē(cal-ti-a)0+0-0#');
  assert.equal(forAnother.canonicalResult.surfaceRealization, 'tēcaltia');
  assert.equal(issue('vnc:denominal',
    {...request, operationPath: ['possession-ti', 'ti-ia-applicative']}).authorizationStatus, 'blocked');
  assert.throws(() => issue('vnc:denominal', {...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});
