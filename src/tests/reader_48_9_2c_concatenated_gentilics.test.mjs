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



const place=make('nnc:place-gentilic',{constructionKind:'place-name',formation:'co-compound-ticpac',usage:'adverbial',source:{embedStem:'Ā'}});

for (const [headStem,singular,plural] of [
  ['tlāca','nitlācatl','titlācah'],['cal-ca','nicalcatl','ticalcah'],
  ['cal','nicalqui','ticalqueh'],['chān-eh','nichāneh','tichānehqueh'],
]) for (const [subject,head] of [['1sg',singular],['1pl',plural]]) test(head,()=>{
  const request={constructionKind:'gentilic',formation:'two-clause-concatenate',
    canonicalNncResult:place,headStem,subject};
  const preview=authorized(r.evaluatePlaceGentilicNnc(request));
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const result=make('nnc:place-gentilic',request);
  assert.equal(result.wordSurface,place.wordSurface+' '+head);
  assert.equal(result.canonicalNncResult,place);
  assert.equal(result.finiteFrame.canonicalPlaceResult,place);
  const person=subject==='1sg' ? 'ni' : 'ti';
  const agentive=['cal','chān-eh'].includes(headStem);
  const stem=agentive ? headStem+'-0' : headStem;
  const number=subject==='1pl' ? (agentive ? 'qu-eh' : '0-h') : headStem==='cal' ? 'qui-0' : headStem==='chān-eh' ? '⎕-0' : 'tl-0';
  assert.equal(result.formulaRealization,`${place.formulaRealization} + #${person}-0(${stem})${number}#`);
  const copied={...request,canonicalNncResult:{...place}};
  assert.equal(r.evaluatePlaceGentilicNnc(copied).authorizationStatus,'blocked');
  assert.equal(r.executeClassicalGrammarApplicationRequest({operationId:'nnc:place-gentilic',args:[copied]}).authorizationStatus,'blocked');
  assert.equal(result.finiteFrame.clauseStructure,'place-name-adjoined-to-absolutive-head-nnc');
});
