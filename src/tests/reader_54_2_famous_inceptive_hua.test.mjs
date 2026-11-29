import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.4 tōcā-yō-hua uses the name yō nominal and Class A hua', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  const passage = canvas.slice(canvas.indexOf('5. The inceptive/stative suffix hua'), canvas.indexOf('(ix-xip-tla-yō-hua) = to become', canvas.indexOf('5. The inceptive/stative suffix hua')));
  assert.match(passage, /\(tōcā-yō-hua\)[^\n]*to become famous/u);
  assert.match(passage, /\(tōcā-yō\)-tl-, "name"/u);
  assert.match(passage, /55\.3[\s\S]*Class C and these hua\s+stems belong to Class A/u);

  const parent = runtime.requestClassicalNominalConstructionResult({
    constructionKind: 'compound-nnc',
    source: {embedStem: 'tōcā', embedClass: 'tl', embedSourceClass: 'tl',
      matrixStem: 'yō', matrixClass: 'tl', matrixSourceClass: 'tl-1-b'},
    embedRole: 'association', subject: '3common', state: 'absolutive', animacy: 'nonanimate',
  });
  assert.equal(parent.authorizationStatus, 'authorized', parent.blockReason);
  assert.equal(parent.formulaRealization, '#0-0(tōcā-yō)tl-0#');
  assert.equal(parent.wordSurface, 'tōcāyōtl');
  assert.ok(parent.operationFrame.yoMatrixFrame);

  const request = {canonicalNncResult: parent, operationId: 'deverbal-yo-hua',
    subject: '3sg', mood: 'indicative', tense: 'present'};
  const make = args => runtime.executeClassicalGrammarApplicationRequest({
    operationId: 'vnc:denominal', args: [args],
  });
  const preview = runtime.evaluateClassicalNahuatlDenominalVnc(request);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(runtime.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const issued = make(request);
  assert.equal(issued.authorizationStatus, 'authorized', issued.blockReason);
  const result = issued.canonicalResult;
  assert.equal(result.canonicalNncResult, parent);
  assert.equal(result.canonicalNncSourceProjection.sourceKind, 'deverbal-yo-nounstem');
  assert.equal(result.operationFrame.targetStem, 'tōcā-yō-hua');
  assert.equal(result.operationFrame.targetClass, 'A');
  assert.equal(result.operationFrame.objectCount, 0);
  assert.equal(result.formulaRealization, '#0-0(tōcā-yō-hua)0+0-0#');
  assert.equal(result.surfaceRealization, 'tōcāyōhua');
  assert.equal(make({...request, operationId: 'inceptive-a'}).authorizationStatus, 'blocked');
  assert.throws(() => make({...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});
