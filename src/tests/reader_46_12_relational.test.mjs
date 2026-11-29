import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§46.12 far-bank and groundward forms reach Preview and Make',async()=>{
 const {runtimeObject:r}=await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}});
 const observed=[];
 for(const [stemId,sourceKind,sourceEmbedStem,sourceMatrixStem,expected,normal] of [
  ['nal-far-bank','water-stem','ā','nāl','ānāl'],
  ['nal-far-bank','water-stem','ā','nāl','ānālli',true],
  ['co-c-specific-location','nounstem','ā-nāl','co','ānālco'],
  ['pa-direction','nounstem','ā-nāl-co','pa','ānālcopa'],
  ['chi-direction-toward','ground-stem','tlāl','chi','tlālchi'],
  ['pa-direction','nounstem','tlāl-chi','pa','tlālchipa'],
  ['chi-direction-toward','rare-nounstem','ā-tēn','chi','ātēnchi'],
 ]){
  const request={state:'absolutive',subjectMode:normal?'normal':'adverbialized',subjectId:'3common',
   nounstem:{kind:'classical-nahuatl-nnc-nounstem-request',stemId,sourceKind,sourceEmbedStem,sourceMatrixStem,
    operation:'relational-nnc',formation:'option-two',sourceMode:'embed-matrix',
    ...(normal?{nounConnector:'li'}:{})}};
  const preview=r.evaluateClassicalNahuatlRelationalNnc(request);
  if(preview.authorizationStatus!=='authorized'){observed.push([expected,preview.diagnostics]);continue;}
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const made=r.executeClassicalGrammarApplicationRequest({operationId:'nnc:relational',args:[request]});
  if(made.canonicalResult?.surface!==expected)observed.push([expected,made.canonicalResult?.surface||made.blockReason]);
 }
 assert.deepEqual(observed,[]);
});
