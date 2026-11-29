import assert from "node:assert/strict";
import test from "node:test";
import { createRuntimeInstance } from "../runtime/create_runtime.mjs";
const { runtimeObject: r } = await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}});

test("§27.6 suppletive departure stock retains long ī under frequentative prefixing",()=>{
  const x=r.requestClassicalLateVncOperation({sourceStem:"ya-uh",verbClass:"D",sourceValence:"intransitive",objectKind:"none",subject:"3sg",mood:"indicative",tense:"present",requestedVoice:"impersonal",nonactiveOptionId:"lo-hua:huī-lo-hua",lateOperation:"frequentative",lateVariant:"ordinary-short-glottal"});
  assert.equal(x.authorizationStatus,"authorized",x.blockReason);assert.equal(x.baseApplicationFrame.normalizedRequest.verbClass,"D");assert.equal(x.baseApplicationFrame.normalizedRequest.sourceValence,"intransitive");assert.equal(x.operationFrame.sourceMachineryFrame,x.baseApplicationFrame.resultFrame.selectedMachineryFrame);assert.equal(x.operationFrame.operationFacts.coordinateSelectedSourceStem,"huī-lo-hua");assert.equal(x.operationFrame.targetStem,"huih-huī-lo-hua");assert.equal(x.surfaceRealization,"huihhuīlohua");
  assert.equal(r.isClassicalNahuatlVncApplicationFrame({...x.baseApplicationFrame}),false);
});
test("§27.6 sigh stock deletes hui, preserves short i, and compensates with ō",()=>{
  const x=r.requestClassicalLateVncOperation({sourceStem:"ihc-i-hui",verbClass:"B",sourceValence:"intransitive",objectKind:"none",sourceInitialISelection:"supportive",subject:"3sg",mood:"indicative",tense:"imperfect",requestedVoice:"impersonal",nonactiveOptionId:"o-hua:ihc-i-ō-hua",lateOperation:"frequentative",lateVariant:"ordinary-short"});
  assert.equal(x.authorizationStatus,"authorized",x.blockReason);assert.equal(x.baseApplicationFrame.normalizedRequest.verbClass,"B");assert.equal(x.baseApplicationFrame.normalizedRequest.sourceValence,"intransitive");assert.equal(x.operationFrame.sourceMachineryFrame,x.baseApplicationFrame.resultFrame.selectedMachineryFrame);assert.equal(x.operationFrame.operationFacts.sourceStemAfterSupportiveIDeletion,"hc-i-ō-hua");assert.equal(x.operationFrame.operationFacts.copiedVowel,"i");assert.equal(x.operationFrame.targetStem,"ci-hc-i-ō-hua");assert.equal(x.surfaceRealization,"cihciōhuaya");
  assert.equal(r.isClassicalNahuatlVncApplicationFrame({...x.baseApplicationFrame}),false);
});
