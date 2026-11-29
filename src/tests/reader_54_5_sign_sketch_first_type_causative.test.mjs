import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.5.1a machi-yō-ti-ā takes the sign noun and a nonspecific nonhuman causee', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  assert.match(canvas, /tla-\(machi-yō-ti-ā\) = to sketch s.th., to put a mark on s.th., to put lines on paper/u);
  assert.match(canvas, /\(machi-yō\)-tl-, "sign, symbol, example, model"/u);

  const issue = (operationId, ...args) => runtime.executeClassicalGrammarApplicationRequest({operationId, args});
  const source = runtime.issueCanonicalNncSourceFrame({stem: 'machi', sourceClass: 'tl-1-a'});
  const base = issue('nnc:ordinary', source, runtime.issueCanonicalNncOperationFrame(
    source, {subject: '3common', state: 'absolutive'}));
  assert.equal(base.authorizationStatus, 'authorized', base.blockReason);
  const compound = issue('grammar:nominal-construction', {constructionKind: 'compound-nnc',
    source: {embedStem: 'machi', embedClass: 'tl', embedSourceClass: 'tl-1-a',
      embedConstituent: {kind: 'ordinary-nnc', stem: 'machi', resultFrame: base.canonicalResult},
      matrixStem: 'yō', matrixClass: 'tl', matrixSourceClass: 'tl-1-b'},
    embedRole: 'association', subject: '3common', state: 'absolutive', animacy: 'nonanimate'});
  assert.equal(compound.authorizationStatus, 'authorized', compound.blockReason);
  const parent = compound.canonicalResult;
  assert.equal(parent.sourceAuthorizationFrame.lexicalFacts.capturedEmbedResult, base.canonicalResult);
  assert.equal(parent.operationFrame.yoMatrixFrame.sourceStem, 'yō');
  assert.equal(parent.wordSurface, 'machiyōtl');
  assert.equal(parent.formulaRealization, '#0-0(machi-yō)tl-0#');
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
  assert.equal(root.targetStem, 'machi-yō-ti');
  assert.equal(root.targetClass, 'A');
  assert.equal(root.objectCount, 0);
  assert.equal(result.operationFrame.operationId, 'ti-a-causative-single');
  assert.equal(result.operationFrame.targetStem, 'machi-yō-ti-ā');
  assert.equal(result.operationFrame.targetClass, 'C');
  assert.equal(result.operationFrame.objectCount, 1);
  assert.equal(result.operationFrame.objectRequests[0].objectKind, 'non-specific-nonhuman');
  assert.equal(result.formulaRealization, '#0-0+tla(machi-yō-ti-a)0+0-0#');
  assert.equal(result.surfaceRealization, 'tlamachiyōtia');
  const direct = issue('vnc:denominal', {...request, operationPath: ['possession-ti'],
    objectPeople: []});
  assert.equal(direct.authorizationStatus, 'authorized', direct.blockReason);
  assert.equal(direct.canonicalResult.surfaceRealization, 'machiyōti');
  assert.equal(direct.canonicalResult.operationFrame.objectCount, 0);
  const bare = issue('vnc:denominal', {...request, canonicalNncResult: base.canonicalResult});
  assert.notEqual(bare.canonicalResult?.surfaceRealization, result.surfaceRealization);
  assert.equal(issue('vnc:denominal',
    {...request, operationPath: ['possession-ti', 'ti-ia-applicative']}).authorizationStatus, 'blocked');
  assert.throws(() => issue('vnc:denominal', {...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});
