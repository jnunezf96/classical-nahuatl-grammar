import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.4 mahui-z-zō-hua uses the honor zō nominal and Class A hua', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  const passage = canvas.slice(canvas.indexOf('5. The inceptive/stative suffix hua'), canvas.indexOf('(tōcā-yō-hua) = to become', canvas.indexOf('5. The inceptive/stative suffix hua')));
  assert.match(passage, /\(mahui-z-zō-hua\)[^\n]*to become honored/u);
  assert.match(passage, /receive honor[\s\S]*misspelled \(mahuizoa\)[\s\S]*a single z/u);
  assert.match(passage, /55\.3[\s\S]*Class C and these hua\s+stems belong to Class A/u);

  const parent = runtime.requestClassicalNominalConstructionResult({
    constructionKind: 'compound-nnc',
    source: {embedStem: 'mahui-z', embedClass: 'tli', embedSourceClass: 'tli',
      matrixStem: 'yō', matrixClass: 'tl', matrixSourceClass: 'tl-1-b'},
    embedRole: 'association', subject: '3common', state: 'absolutive', animacy: 'nonanimate',
  });
  assert.equal(parent.authorizationStatus, 'authorized', parent.blockReason);
  assert.equal(parent.formulaRealization, '#0-0(mahui-z-zō)tl-0#');
  assert.equal(parent.wordSurface, 'mahuizzōtl');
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
  assert.equal(result.operationFrame.targetStem, 'mahui-z-zō-hua');
  assert.equal(result.operationFrame.targetClass, 'A');
  assert.equal(result.operationFrame.objectCount, 0);
  assert.equal(result.formulaRealization, '#0-0(mahui-z-zō-hua)0+0-0#');
  assert.equal(result.surfaceRealization, 'mahuizzōhua');
  assert.equal(make({...request, operationId: 'inceptive-a'}).authorizationStatus, 'blocked');
  assert.throws(() => make({...request, canonicalNncResult: {...parent}}), /forbidden-authority/u);
});
