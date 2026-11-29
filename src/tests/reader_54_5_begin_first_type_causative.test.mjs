import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.5.1a tzin-ti-a adds a nonspecific nonhuman causee to having a beginning', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  assert.match(canvas, /tla-\(tzin-ti-a\) = to cause s.th. to have a beginning; i\.e\., to begin\/originate s.th./u);

  const issue = (operationId, ...args) => runtime.executeClassicalGrammarApplicationRequest({operationId, args});
  const noun = runtime.issueCanonicalNncSourceFrame({stem: 'tzin', sourceClass: 'tli-1'});
  const issuedNoun = issue('nnc:ordinary', noun, runtime.issueCanonicalNncOperationFrame(
    noun, {subject: '3common', state: 'absolutive'}));
  assert.equal(issuedNoun.authorizationStatus, 'authorized', issuedNoun.blockReason);
  const parent = issuedNoun.canonicalResult;
  assert.equal(parent.wordSurface, 'tzintli');
  assert.equal(parent.formulaRealization, '#0-0(tzin)tli-0#');
  const request = {canonicalNncResult: parent, operationPath: ['possession-ti', 'ti-a-causative-single'],
    classChoices: {'possession-ti': 'A'}, objectPeople: ['non-specific-nonhuman'],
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
  assert.equal(root.targetStem, 'tzin-ti');
  assert.equal(root.targetClass, 'A');
  assert.equal(root.objectCount, 0);
  assert.equal(result.operationFrame.operationId, 'ti-a-causative-single');
  assert.equal(result.operationFrame.targetStem, 'tzin-ti-ā');
  assert.equal(result.operationFrame.targetClass, 'C');
  assert.equal(result.operationFrame.objectCount, 1);
  assert.equal(result.operationFrame.objectRequests[0].objectKind, 'non-specific-nonhuman');
  assert.equal(result.formulaRealization, '#0-0+tla(tzin-ti-a)0+0-0#');
  assert.equal(result.surfaceRealization, 'tlatzintia');
  const direct = issue('vnc:denominal', {...request, operationPath: ['possession-ti'],
    objectPeople: []});
  assert.equal(direct.authorizationStatus, 'authorized', direct.blockReason);
  assert.equal(direct.canonicalResult.surfaceRealization, 'tzinti');
  assert.equal(direct.canonicalResult.operationFrame.objectCount, 0);
  assert.throws(() => issue('vnc:denominal', {...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});

test('§54.5.1b the long tzīn causative retains Class C perfective h', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  assert.match(canvas, /tla-\(tzīn-ti-ā\) > perf, tla-\(tzīn-ti-h\)/u);
  const issue = (operationId, ...args) => runtime.executeClassicalGrammarApplicationRequest({operationId, args});
  const parentFor = stem => {
    const source = runtime.issueCanonicalNncSourceFrame({stem, sourceClass: 'tli-1'});
    return issue('nnc:ordinary', source, runtime.issueCanonicalNncOperationFrame(
      source, {subject: '3common', state: 'absolutive'})).canonicalResult;
  };
  const parent = parentFor('tzīn');
  assert.equal(parent.formulaRealization, '#0-0(tzīn)tli-0#');
  const request = {canonicalNncResult: parent, operationPath: ['possession-ti', 'ti-a-causative-single'],
    classChoices: {'possession-ti': 'A'}, objectPeople: ['non-specific-nonhuman'],
    subject: '3sg', mood: 'indicative', tense: 'preterit'};
  const preview = runtime.evaluateClassicalNahuatlDenominalVnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(runtime.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const made = issue('vnc:denominal', request);
  assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
  const result = made.canonicalResult;
  assert.equal(result.canonicalNncResult, parent);
  assert.equal(result.operationFrame.sourceFrame.priorOperationFrame.targetStem, 'tzīn-ti');
  assert.equal(result.operationFrame.targetStem, 'tzīn-ti-ā');
  assert.equal(result.operationFrame.targetClass, 'C');
  assert.equal(result.operationFrame.objectRequests[0].objectKind, 'non-specific-nonhuman');
  assert.equal(result.formulaRealization, '#0-0+tla(tzīn-ti-h)0+⎕-0#');
  assert.equal(result.surfaceRealization, 'tlatzīntih');
  const short = issue('vnc:denominal', {...request, canonicalNncResult: parentFor('tzin')});
  assert.equal(short.canonicalResult.surfaceRealization, 'tlatzintih');
  assert.equal(short.canonicalResult.formulaRealization, '#0-0+tla(tzin-ti-h)0+⎕-0#');
  assert.throws(() => issue('vnc:denominal', {...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});
