import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

const {runtimeObject:r} = await createRuntimeInstance({
  documentObject:{getElementById:()=>null,addEventListener(){}},
});
const authorized = result => {
  assert.equal(result.authorizationStatus,'authorized',result.blockReason);
  return result;
};
const make = (operationId,...args) =>
  authorized(r.executeClassicalGrammarApplicationRequest({operationId,args})).canonicalResult;
for (const [stem, surface] of [['Xāl','Xāltipan'], ['Ohxi','Ohxitipan']]) test(surface,()=>{
  const request={constructionKind:'place-name',formation:'pan-connective-t',usage:'adverbial',source:{embedStem:stem}};
  const preview=authorized(r.evaluatePlaceGentilicNnc(request));
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const result=make('nnc:place-gentilic',request);
  assert.equal(result.wordSurface,surface);
  assert.equal(result.formulaRealization,`#Ø-Ø(${stem}-ti-pan)⎕-Ø#`);
  assert.equal(result.finiteFrame.subjectReference,'unique-socially-designated-place');
});
