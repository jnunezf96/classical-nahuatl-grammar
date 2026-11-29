import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.3.3 Ōamocentzontlahuēliltic! retains the second-person plural possessor in a misfortune exclamation', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  const start = canvas.indexOf('Another emphatic expression is created');
  const section = canvas.slice(start, canvas.indexOf("4. In the fourth type", start));
  assert.match(section, /"four hundred misfortunes,"/u);
  assert.match(section, /How thoroughly unfortunate you\s+\(pl\) are!/u);
  assert.match(section, /Ōamocentzontlahuēliltic! = ō#Ø-Ø\(am-o-cen-tzon-tlahu-ēl-i-l-ti\)Ø\+c-Ø#/u);

  const issue = (operationId, ...args) => runtime.executeClassicalGrammarApplicationRequest({operationId, args});
  const matrixSource = runtime.issueCanonicalNncSourceFrame({stem: 'tlahu-ēl-i-l', sourceClass: 'tli-1'});
  const matrix = issue('nnc:ordinary', matrixSource, runtime.issueCanonicalNncOperationFrame(
    matrixSource, {subject: '3common', state: 'absolutive'}));
  assert.equal(matrix.authorizationStatus, 'authorized', matrix.blockReason);
  const nominal = ({state, possessor}) => runtime.requestClassicalNominalConstructionResult({
    constructionKind: 'compound-nnc', embedRole: 'association', subject: '3common',
    state, ...(possessor ? {possessor} : {}), animacy: 'nonanimate',
    source: {embedStem: 'cen-tzon', embedClass: 'tli', embedSourceClass: 'tli-1',
      matrixStem: 'tlahu-ēl-i-l', matrixClass: 'tli', matrixSourceClass: 'tli-1',
      matrixConstituent: {kind: 'ordinary-nnc', stem: 'tlahu-ēl-i-l', resultFrame: matrix.canonicalResult}},
  });
  const parent = nominal({state: 'possessive', possessor: '2pl'});
  assert.equal(parent.authorizationStatus, 'authorized', parent.blockReason);
  assert.equal(parent.sourceAuthorizationFrame.lexicalFacts.capturedMatrixNncResult, matrix.canonicalResult);
  assert.equal(parent.operationFrame.embedStem, 'cen-tzon');
  assert.equal(parent.formulaRealization, '#0-0+am-o(cen-tzon-tlahu-ēl-i-l)0-0#');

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
  assert.equal(result.sourceFrame.possessor, 'am-o');
  assert.equal(result.sourceFrame.includedPossessorFamily, 'misfortune');
  assert.equal(result.operationFrame.targetClass, 'A');
  assert.equal(result.operationFrame.objectCount, 0);
  assert.equal(result.formulaRealization, '#0-0(am-o-cen-tzon-tlahu-ēl-i-l-ti)0+c-0#');
  assert.equal(result.surfaceRealization, 'amocentzontlahuēliltic');
  const sentence = issue('vnc:sentence-result', result, {antecessive: true, punctuationMode: 'exclamation'});
  assert.equal(sentence.authorizationStatus, 'authorized', sentence.blockReason);
  assert.equal(sentence.canonicalResult.sentenceSurfaceDisplay, 'Ōamocentzontlahuēliltic!');
  assert.equal(sentence.canonicalResult.sentenceFormulaDisplay, 'ō#0-0(am-o-cen-tzon-tlahu-ēl-i-l-ti)0+c-0#!');
  assert.equal(make({...request, tense: 'present'}).authorizationStatus, 'blocked');
  assert.equal(make({...request, exclamatory: false}).authorizationStatus, 'blocked');

  const absolute = nominal({state: 'absolutive'});
  assert.equal(absolute.authorizationStatus, 'authorized', absolute.blockReason);
  assert.equal(make({...request, canonicalNncResult: absolute}).authorizationStatus, 'blocked');
  assert.throws(() => make({...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});
