import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';
test('achi requires its pronominal adverbial derivation, while ach remains a particle',async()=>{
 const {runtimeObject:r}=await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}});
 for(const input of ['achi','cn-achi','l16-achi-adverbial']) assert.equal(r.buildClassicalNahuatlParticleSourceFrame(input).authorizationStatus,'blocked');
 assert.equal(r.getClassicalNahuatlSentenceParticleEntries().some(e=>['cn-achi','l16-achi-adverbial'].includes(e.id)),false);
 assert.equal(r.buildClassicalNahuatlParticleSourceFrame('ach').authorizationStatus,'authorized');
 const s=r.buildClassicalNahuatlPronominalNncSourceFrame({stem:'a-chi',embedStem:'a',matrixStem:'chi'});
 const n=r.requestClassicalPronominalNncResult(s,r.buildClassicalNahuatlPronominalNncOperationFrame(s,{subject:'3common'}));
 const a=r.requestClassicalAdverbialNncResult({canonicalSourceResult:n});
 assert.equal(a.authorizationStatus,'authorized',a.blockReason);
 const modified=r.requestClassicalSentenceAdverbialFrame({adverbialId:'l3-oc',nuclearResultFrame:a});
 assert.equal(modified.authorizationStatus,'authorized',modified.blockReason);
});

test('the documentary liaison analysis accepts exact pronominal-derived achi', async () => {
 const {runtimeObject:r}=await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}});
 const source=r.buildClassicalNahuatlPronominalNncSourceFrame({stem:'a-chi',embedStem:'a',matrixStem:'chi'});
 const pronoun=r.requestClassicalPronominalNncResult(source,r.buildClassicalNahuatlPronominalNncOperationFrame(source,{subject:'3common'}));
 const achi=r.requestClassicalAdverbialNncResult({canonicalSourceResult:pronoun});
 const ach=r.requestClassicalParticleResult('l3-ach');
 const authorize=achiResult=>{
  const input=r.buildClassicalParticleLexicalDistinctionSource({
   analysisDomain:'classical-particle-lexical-distinction',
   requestedAnalysisKind:'achi-ach-liaison-contrast',
   participantChoice:'achi→ach/_iuh|iuhqui',
   prerequisites:{achResult:ach,achiResult},
  });
  return r.executeClassicalGrammarApplicationRequest({
   operationId:'classical.particle.lexical-distinction.authorize',args:[input],
  }).canonicalResult;
 };
 const result=authorize(achi);
 assert.equal(result.authorizationStatus,'authorized');
 assert.equal(result.payload.liaisonForm,'ach');
 assert.equal(result.payload.writtenSurfaceExecutionClaimed,false);
 assert.throws(()=>authorize({...achi}),/forbidden-authority/u);
 assert.equal(authorize(ach).authorizationStatus,'blocked');
});
