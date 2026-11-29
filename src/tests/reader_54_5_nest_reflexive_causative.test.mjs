import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.5.1a ta-pah-zol-ti-ā is a reflexive causative of nest possession', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  assert.match(canvas, /m-o-\(ta-pah-zol-ti-ā\) = to cause o.s. to have a nest; i\.e\., \(for a bird\) to build a nest for\s+itself/u);
  assert.match(canvas, /\(ta\)- is a variant of \(te\)-tl-, "egg,"/u);

  const issue = (operationId, ...args) => runtime.executeClassicalGrammarApplicationRequest({operationId, args});
  const make = (operationId, ...args) => {
    const issued = issue(operationId, ...args);
    assert.equal(issued.authorizationStatus, 'authorized', issued.blockReason);
    return issued.canonicalResult;
  };
  const matrixSource = runtime.issueCanonicalNncSourceFrame({stem: 'pah-zol', sourceClass: 'tli-1'});
  const matrix = make('nnc:ordinary', matrixSource, runtime.issueCanonicalNncOperationFrame(
    matrixSource, {subject: '3common', state: 'absolutive'}));
  const compound = embedStem => make('grammar:nominal-construction', {
    constructionKind: 'compound-nnc', embedRole: 'pertinence',
    subject: '3common', state: 'absolutive', animacy: 'nonanimate',
    source: {embedStem, embedClass: 'tl', embedSourceClass: 'tl-1-a',
      matrixStem: 'pah-zol', matrixClass: 'tli', matrixSourceClass: 'tli-1',
      matrixConstituent: {kind: 'ordinary-nnc', stem: 'pah-zol', resultFrame: matrix}},
  });
  const nest = compound('ta');
  assert.equal(nest.sourceAuthorizationFrame.lexicalFacts.capturedMatrixNncResult, matrix);
  assert.equal(nest.formulaRealization, '#0-0(ta-pah-zol)li-0#');
  assert.equal(nest.wordSurface, 'tapahzolli');

  const request = {canonicalNncResult: nest, operationPath: ['possession-ti', 'ti-a-causative-single'],
    classChoices: {'possession-ti': 'A'}, objectPeople: ['reflexive'], subject: '3sg',
    subjectAnimacy: 'animate', subjectHumanness: 'nonhuman', mood: 'indicative', tense: 'present'};
  const preview = runtime.evaluateClassicalNahuatlDenominalVnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(runtime.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const result = make('vnc:denominal', request);
  assert.equal(result.canonicalNncResult, nest);
  assert.equal(result.operationFrame.sourceFrame.priorOperationFrame.targetStem, 'ta-pah-zol-ti');
  assert.equal(result.operationFrame.targetStem, 'ta-pah-zol-ti-ā');
  assert.equal(result.operationFrame.targetClass, 'C');
  assert.equal(result.operationFrame.objectCount, 1);
  assert.equal(result.operationFrame.objectRequests[0].objectKind, 'reflexive');
  assert.equal(result.formulaRealization, '#0-0+m-o(ta-pah-zol-ti-a)0+0-0#');
  assert.equal(result.surfaceRealization, 'motapahzoltia');

  const te = compound('te');
  assert.equal(make('vnc:denominal', {...request, canonicalNncResult: te}).surfaceRealization, 'motepahzoltia');
  assert.equal(issue('vnc:denominal',
    {...request, operationPath: ['possession-ti', 'ti-ia-applicative']}).authorizationStatus, 'blocked');
  assert.throws(() => issue('vnc:denominal', {...request, canonicalNncResult: {...nest}}), /forbidden-authority/u);
});
