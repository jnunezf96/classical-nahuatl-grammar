import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.4 tequi-ti expresses having work or paying tribute', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  const start = canvas.indexOf('54.4. The Intransitive Suffix ti of Possession.');
  const passage = canvas.slice(start, canvas.indexOf('(xi-yo-ti)', start));
  assert.match(passage, /cannot form a\s+deverbal verbstem with ya/u);
  assert.match(passage, /\(tequi-ti\) = to have work; i\.e\., to work; \(for a vassal\) to have tribute[\s\S]*to pay tribute/u);

  const issue = (operationId, ...args) => runtime.executeClassicalGrammarApplicationRequest({operationId, args});
  const noun = runtime.issueCanonicalNncSourceFrame({stem: 'tequi', sourceClass: 'tl-1-a'});
  const issuedNoun = issue('nnc:ordinary', noun, runtime.issueCanonicalNncOperationFrame(
    noun, {subject: '3common', state: 'absolutive'}));
  assert.equal(issuedNoun.authorizationStatus, 'authorized', issuedNoun.blockReason);
  const parent = issuedNoun.canonicalResult;
  assert.equal(parent.wordSurface, 'tequitl');
  assert.equal(parent.formulaRealization, '#0-0(tequi)tl-0#');
  const request = {canonicalNncResult: parent, operationId: 'possession-ti', semanticReading: 'have', classChoice: 'A',
    subject: '3sg', mood: 'indicative', tense: 'present'};
  const preview = runtime.evaluateClassicalNahuatlDenominalVnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(runtime.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const issued = issue('vnc:denominal', request);
  assert.equal(issued.authorizationStatus, 'authorized', issued.blockReason);
  const result = issued.canonicalResult;
  assert.equal(result.canonicalNncResult, parent);
  assert.equal(result.operationFrame.operationId, 'possession-ti');
  assert.equal(result.operationFrame.semanticReading, 'have');
  assert.equal(result.operationFrame.targetClass, 'A');
  assert.equal(result.operationFrame.objectCount, 0);
  assert.equal(result.formulaRealization, '#0-0(tequi-ti)0+0-0#');
  assert.equal(result.surfaceRealization, 'tequiti');
  const {operationId, ...sourceRequest} = request;

  const ya = {...sourceRequest, operationPath: [operationId, 'inceptive-ti-ya']};
  assert.equal(runtime.evaluateClassicalNahuatlDenominalVnc(ya).authorizationStatus, 'blocked');
  assert.equal(issue('vnc:denominal', ya).authorizationStatus, 'blocked');
  assert.throws(() => issue('vnc:denominal', {...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});
