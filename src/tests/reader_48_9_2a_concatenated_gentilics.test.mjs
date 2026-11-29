import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

const boot = async () => (await createRuntimeInstance({
  portableMakeEnabled: true,
  documentObject:{getElementById:()=>null,addEventListener(){}},
})).runtimeObject;
const r = await boot();
const authorized = result => {
  assert.equal(result.authorizationStatus,'authorized',result.blockReason);
  return result;
};
const make = (operationId,...args) =>
  authorized(r.classicalPortableMake.make({operationId,args})).canonicalResult;



const finite=make('vnc:application',{sourceStem:'ā-tla-cui',verbClass:'B',nonactiveOptionId:'hua:ā-tla-cuī-hua',
  sourceValence:'intransitive',objectKind:'none',subject:'3sg',mood:'indicative',tense:'imperfect',requestedVoice:'impersonal'});
const place=make('nnc:place-gentilic',{constructionKind:'place-name',formation:'n-imperfect-nonactive',usage:'adverbial',
  canonicalVncResult:finite});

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


test('portable concatenation reissues the exact place and preserves the selected lexical head', async () => {
  const receiver = (await boot()).classicalPortableMake;
  const sender = r.classicalPortableMake;
  const results = ['tlāca', 'cal'].map(headStem => make('nnc:place-gentilic', {
    constructionKind: 'gentilic', formation: 'two-clause-concatenate',
    canonicalNncResult: place, headStem, subject: '1pl',
  }));
  const addresses = results.map(result => sender.addressFor(result));
  assert.ok(addresses.every(Boolean));
  assert.equal(new Set(addresses).size, results.length);
  for (const [index, result] of results.entries()) {
    const restored = receiver.open(addresses[index])?.canonicalResult;
    assert.ok(restored);
    const request = receiver.requestFor(restored);
    assert.equal(request.serialized, sender.requestFor(result).serialized);
    assert.equal(restored.wordSurface, result.wordSurface);
    assert.equal(restored.formulaRealization, result.formulaRealization);
    assert.ok(restored.canonicalNncResult === request.dependencies[0]);
    assert.ok(restored.finiteFrame.canonicalPlaceResult === request.dependencies[0]);
  }
});


test('the formation binding offers lexical heads before the Result can be made', () => {
  const choices = {constructionKind: 'gentilic', formation: 'two-clause-concatenate'};
  const binding = r.issueClassicalGrammarFormationResultBindingFrame('nnc:place-gentilic', place, choices);
  assert.equal(binding.authorizationStatus, 'authorized', binding.blockReason);
  const request = {...choices, canonicalNncResult: place};
  const decision = r.getPlaceGentilicNncFormationDecision(request);
  assert.ok(decision.formation.options.some(option => option.optionId === choices.formation));
  assert.deepEqual(decision.headStem.options.map(option => option.optionId), ['tlāca', 'cal-ca', 'cal', 'chān-eh']);
  assert.equal(r.evaluatePlaceGentilicNnc(request).authorizationStatus, 'blocked');
  assert.equal(r.evaluatePlaceGentilicNnc({...request, headStem: 'unlicensed'}).authorizationStatus, 'blocked');
});
