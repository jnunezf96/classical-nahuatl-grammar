import assert from "node:assert/strict";
import test from "node:test";
import { createRuntimeInstance } from "../runtime/create_runtime.mjs";
const {runtimeObject:r}=await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}});
test("§29.5 cuī-hua-lō retains pre-hua ī in the executing purposive owner",()=>{
  const x=r.requestClassicalLateVncOperation({sourceStem:"cui",verbClass:"A",sourceValence:"specific-projective",objectKind:"specific-projective",objectPerson:"3sg",subject:"3sg",mood:"indicative",tense:"present",requestedVoice:"passive",nonactiveOptionId:"hua-lō:cuī-hua-lō",lateOperation:"purposive",purposiveSeries:"inbound-nonfuture-indicative",lateVariant:"inbound-nonfuture-indicative"});
  assert.equal(x.authorizationStatus,"authorized",x.blockReason);assert.equal(x.baseApplicationFrame.normalizedRequest.verbClass,"A");assert.equal(x.baseApplicationFrame.normalizedRequest.sourceValence,"specific-projective");assert.equal(x.operationFrame.sourceMachineryFrame,x.baseApplicationFrame.resultFrame.selectedMachineryFrame);assert.equal(x.operationFrame.sourceMachineryFrame.stem,"cuī-hua-lō");assert.equal(x.operationFrame.targetStem,"cuī-hua-lō-⎕-c-o");assert.equal(x.surfaceRealization,"cuīhualōco");assert.equal(x.operationFrame.operationFacts.nonactiveEmbedVoicePreserved,true);assert.equal(x.operationFrame.operationFacts.nonactiveEmbedFutureBoundaryOutsideStem,true);assert.equal(r.isClassicalNahuatlVncApplicationFrame({...x.baseApplicationFrame}),false);
});
