import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.5.1a cem-ēl-ti-ā gives pleasure to a nonspecific human causee', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  assert.match(canvas, /tē-\(cem-ēl-ti-ā\) = to cause s.o. to have a whole liver; i\.e\., to amuse\/entertain s.o., to\s+give s.o. pleasure/u);
  assert.match(canvas, /\(cem-ēl\)-li-, "a whole liver," i\.e\., "a pleased heart"/u);

  const issue = (operationId, ...args) => runtime.executeClassicalGrammarApplicationRequest({operationId, args});
  const noun = runtime.issueCanonicalNncSourceFrame({stem: 'cem-ēl', sourceClass: 'tli-1'});
  const issuedNoun = issue('nnc:ordinary', noun, runtime.issueCanonicalNncOperationFrame(
    noun, {subject: '3common', state: 'absolutive'}));
  assert.equal(issuedNoun.authorizationStatus, 'authorized', issuedNoun.blockReason);
  const parent = issuedNoun.canonicalResult;
  assert.equal(parent.wordSurface, 'cemēlli');
  assert.equal(parent.formulaRealization, '#0-0(cem-ēl)li-0#');
  const request = {canonicalNncResult: parent, operationPath: ['possession-ti', 'ti-a-causative-single'],
    classChoices: {'possession-ti': 'A'}, objectPeople: ['non-specific-human'],
    subject: '3sg', mood: 'indicative', tense: 'present'};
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
  assert.equal(root.targetStem, 'cem-ēl-ti');
  assert.equal(root.targetClass, 'A');
  assert.equal(root.objectCount, 0);
  assert.equal(result.operationFrame.operationId, 'ti-a-causative-single');
  assert.equal(result.operationFrame.targetStem, 'cem-ēl-ti-ā');
  assert.equal(result.operationFrame.targetClass, 'C');
  assert.equal(result.operationFrame.objectCount, 1);
  assert.equal(result.operationFrame.objectRequests[0].objectKind, 'non-specific-human');
  assert.equal(result.formulaRealization, '#0-0+tē(cem-ēl-ti-a)0+0-0#');
  assert.equal(result.surfaceRealization, 'tēcemēltia');
  const direct = issue('vnc:denominal', {...request, operationPath: ['possession-ti'],
    objectPeople: []});
  assert.equal(direct.authorizationStatus, 'authorized', direct.blockReason);
  assert.equal(direct.canonicalResult.surfaceRealization, 'cemēlti');
  assert.equal(direct.canonicalResult.operationFrame.objectCount, 0);
  assert.throws(() => issue('vnc:denominal', {...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});
