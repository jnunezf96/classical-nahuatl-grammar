import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.3.3 Ōnotlahuēliltic! retains the first-person possessor in a misfortune exclamation', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  const section = canvas.slice(canvas.indexOf('Ōnotlahuēliltic!'), canvas.indexOf('Ōtotlahuēliltic!'));
  assert.match(section, /Ōnotlahuēliltic! = ō#Ø-Ø\(n-o-tlahu-ēl-i-l-ti\)Ø\+c-Ø# = How unfortunate I am!/u);

  const issue = (operationId, ...args) => runtime.executeClassicalGrammarApplicationRequest({operationId, args});
  const source = runtime.issueCanonicalNncSourceFrame({stem: 'tlahu-ēl-i-l', sourceClass: 'tli-1'});
  const nominal = options => issue('nnc:ordinary', source,
    runtime.issueCanonicalNncOperationFrame(source, {subject: '3common', ...options}));
  const possessive = nominal({state: 'possessive', possessor: '1sg'});
  assert.equal(possessive.authorizationStatus, 'authorized', possessive.blockReason);
  const parent = possessive.canonicalResult;
  assert.equal(parent.formulaRealization, '#0-0+n-o(tlahu-ēl-i-l)0-0#');

  const request = {canonicalNncResult: parent, operationId: 'included-possessor-ti',
    subject: '3common', subjectAnimacy: 'nonanimate', subjectHumanness: 'nonhuman', mood: 'indicative', tense: 'preterit', exclamatory: true};
  const preview = runtime.evaluateClassicalNahuatlDenominalVnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(runtime.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const make = args => issue('vnc:denominal', args);
  const execution = make(request);
  assert.equal(execution.authorizationStatus, 'authorized', execution.blockReason);
  const result = execution.canonicalResult;
  assert.equal(result.canonicalNncResult, parent);
  assert.equal(result.sourceFrame.possessor, 'n-o');
  assert.equal(result.sourceFrame.includedPossessorFamily, 'misfortune');
  assert.equal(result.operationFrame.targetClass, 'A');
  assert.equal(result.operationFrame.objectCount, 0);
  assert.equal(result.formulaRealization, '#0-0(n-o-tlahu-ēl-i-l-ti)0+c-0#');
  assert.equal(result.surfaceRealization, 'notlahuēliltic');
  const sentence = issue('vnc:sentence-result', result, {antecessive: true, punctuationMode: 'exclamation'});
  assert.equal(sentence.authorizationStatus, 'authorized', sentence.blockReason);
  assert.equal(sentence.canonicalResult.sentenceSurfaceDisplay, 'Ōnotlahuēliltic!');
  assert.equal(sentence.canonicalResult.sentenceFormulaDisplay, 'ō#0-0(n-o-tlahu-ēl-i-l-ti)0+c-0#!');
  assert.equal(make({...request, tense: 'present'}).authorizationStatus, 'blocked');
  assert.equal(make({...request, exclamatory: false}).authorizationStatus, 'blocked');

  const absolute = nominal({state: 'absolutive'});
  assert.equal(absolute.authorizationStatus, 'authorized', absolute.blockReason);
  assert.equal(make({...request, canonicalNncResult: absolute.canonicalResult}).authorizationStatus, 'blocked');
  assert.throws(() => make({...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});
