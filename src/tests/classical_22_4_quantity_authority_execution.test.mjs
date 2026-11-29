import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';
const {runtimeObject:r}=await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}});

test('§22.4 ya-uh/D selects RUL-owned huī-lo-hua with short lo',()=>{
 const q={sourceStem:'ya-uh',verbClass:'D',sourceValence:'intransitive',objectKind:'none',subject:'3sg',mood:'indicative',tense:'present',requestedVoice:'impersonal',nonactiveOptionId:'lo-hua:huī-lo-hua'};
 const x=r.evaluateClassicalNahuatlVncApplication(q);
 assert.equal(x.authorizationStatus,'authorized',x.blockReason);
 assert.equal(x.normalizedRequest.sourceStem,'ya-uh');
 assert.equal(x.normalizedRequest.verbClass,'D');
 assert.equal(x.normalizedRequest.sourceValence,'intransitive');
 assert.equal(x.resultFrame.surfaceRealization,'huīlohua');
 const o=x.controlFrame.nonactiveOptionInventory.options.find(v=>v.optionId==='lo-hua:huī-lo-hua');
 assert.equal(o.nonactiveStem,'huī-lo-hua');
 assert.equal(o.ruleId,'cn-l20-3-yauh');
 assert.equal(o.formationAuthority,'suppletive-lexical-rule');
 assert.equal(x.controlFrame.nonactiveOptionInventory.options.some(v=>v.nonactiveStem==='huī-lō-hua'),false);
 const forged=r.evaluateClassicalNahuatlVncApplication({...q,nonactiveOptionId:'lo-hua:huī-lō-hua'});
 assert.notEqual(forged.resultFrame?.selectedNonactiveOptionId,'lo-hua:huī-lō-hua');
 assert.equal(r.isClassicalNahuatlVncApplicationFrame({...x}),false);
});
