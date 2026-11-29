import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.3.2a nocnōpilti retains the first-person possessor of recompense', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  const section = canvas.slice(canvas.indexOf('nocnōpilti ='), canvas.indexOf('tocnōpiltiz ='));
  assert.match(section, /nocnōpilti = #Ø-Ø\(n-o-cn-ō-pil-ti\)Ø\+Ø-Ø#/u);
  assert.match(section, /it is my recompense; i\.e\., I deserve it, I\s+merit it/u);

  const issue = (operationId, ...args) => runtime.executeClassicalGrammarApplicationRequest({operationId, args});
  const source = runtime.issueCanonicalNncSourceFrame({stem: 'icn-ō-pil', sourceClass: 'tli-1', supportiveInitialI: true});
  const nominal = options => issue('nnc:ordinary', source,
    runtime.issueCanonicalNncOperationFrame(source, {subject: '3common', ...options}));
  const possessive = nominal({state: 'possessive', possessor: '1sg'});
  assert.equal(possessive.authorizationStatus, 'authorized', possessive.blockReason);
  const parent = possessive.canonicalResult;
  assert.equal(parent.formulaRealization, '#0-0+n-o(cn-ō-pil)0-0#');

  const request = {canonicalNncResult: parent, operationId: 'included-possessor-ti',
    subject: '3common', subjectAnimacy: 'nonanimate', subjectHumanness: 'nonhuman', mood: 'indicative', tense: 'present'};
  const preview = runtime.evaluateClassicalNahuatlDenominalVnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(runtime.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const make = args => issue('vnc:denominal', args);
  const execution = make(request);
  assert.equal(execution.authorizationStatus, 'authorized', execution.blockReason);
  const result = execution.canonicalResult;
  assert.equal(result.canonicalNncResult, parent);
  assert.equal(result.sourceFrame.possessor, 'n-o');
  assert.equal(result.sourceFrame.includedPossessorFamily, 'recompense');
  assert.equal(result.operationFrame.targetClass, 'A');
  assert.equal(result.operationFrame.objectCount, 0);
  assert.equal(result.sourceFrame.possessorPerson, '1sg');
  assert.equal(result.canonicalVncFrame.normalizedRequest.subject, '3sg');
  assert.equal(result.formulaRealization, '#0-0(n-o-cn-ō-pil-ti)0+0-0#');
  assert.equal(result.surfaceRealization, 'nocnōpilti');
  assert.equal(make({...request, tense: 'imperfect'}).authorizationStatus, 'blocked');

  const absolute = nominal({state: 'absolutive'});
  assert.equal(absolute.authorizationStatus, 'authorized', absolute.blockReason);
  assert.equal(make({...request, canonicalNncResult: absolute.canonicalResult}).authorizationStatus, 'blocked');
  assert.throws(() => make({...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});
