import test from 'node:test';
import assert from 'node:assert/strict';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';
const r=(await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}})).runtimeObject;
const kind='classical-nahuatl-nnc-nounstem-request';
const parent=(noun,extra={})=>r.evaluateClassicalNahuatlRelationalNnc({subjectMode:'adverbialized',...extra,nounstem:{kind,stemId:'huic-direction',operation:'relational-nnc',...noun}});
const outer=(p,extra={},noun={})=>r.evaluateClassicalNahuatlRelationalNnc({state:'absolutive',subjectMode:'adverbialized',...extra,nounstem:{kind,stemId:'pa-direction',operation:'relational-nnc',formation:'option-two',sourceFormation:'relational-nnc-predicate',upstreamResult:p,...noun}});
for(const [name,noun,extra,expected] of [
 ['compound',{formation:'option-two',sourceKind:'relational-compound',sourceEmbedStem:'tlani'},{},'tlanihuīcpa'],
 ['possessor',{formation:'option-one',sourceKind:'possessor'},{state:'possessive',possessorId:'nonspecific-human'},'tēhuīcpa'],
 ['negative',{formation:'option-two',sourceKind:'negative-particle',sourceEmbedStem:'ah'},{},'ahhuīcpa']]){
 test(`genuine ${name} huic Result continues into pa with exact inner custody`,()=>{
  const p=parent(noun,extra);assert.equal(p.authorizationStatus,'authorized');
  const result=outer(p);assert.equal(result.authorizationStatus,'authorized',JSON.stringify(result.diagnostics));
  assert.equal(result.surface,expected);assert.equal(result.sourceFrame.state,'absolutive');assert.equal(result.sourceFrame.possessorId,'');
  const c=result.sourceFrame.upstreamSourceCarrier;assert.equal(c.ownerResult,p);assert.equal(c.canonicalTypedSlotFrame,p.nncSlotFrame);
  const binding=r.issueClassicalNahuatlFormationResultBindingFrame('nnc:relational',p);
  assert.ok(binding.bindingChoices.some(c=>c.id==='relational-source:relational-nnc-predicate:pa-direction'));
  for(const invalid of [{...p},JSON.parse(JSON.stringify(p))]){
   assert.notEqual(outer(invalid).authorizationStatus,'authorized');
   const b=r.issueClassicalNahuatlFormationResultBindingFrame('nnc:relational',invalid);
   assert.ok(!b.bindingChoices?.some(c=>c.id==='relational-source:relational-nnc-predicate:pa-direction'));
  }
  assert.notEqual(outer(p,{}, {sourceEmbedStem:'forged'}).authorizationStatus,'authorized');
  assert.notEqual(outer(p,{state:'possessive',possessorId:'nonspecific-human'}).authorizationStatus,'authorized');
  assert.notEqual(outer(p,{negative:true}).authorizationStatus,'authorized');
 });
}
test('existing co/c predicate continuation and incompatible huic boundary',()=>{
 const p=r.evaluateClassicalNahuatlRelationalNnc({subjectMode:'adverbialized',nounstem:{kind,stemId:'co-c-specific-location',operation:'relational-nnc',formation:'option-two',sourceKind:'nounstem',sourceEmbedStem:'cal'}});
 assert.equal(p.authorizationStatus,'authorized');
 const result = outer(p);
 assert.equal(result.surface,'calcopa');
 assert.deepEqual(result.diagrammaticProjection.rows.filter(row => row.role.startsWith('Location '))
   .map(({role, expression}) => [role, expression]), [['Location embed', 'cal'], ['Location matrix', 'co']]);
 assert.notEqual(outer({...p}).authorizationStatus,'authorized');
 const normal=parent({formation:'option-two',sourceKind:'relational-compound',sourceEmbedStem:'tlani'},{subjectMode:'normal'});
 assert.notEqual(outer(normal).authorizationStatus,'authorized');
});

test('the possessive relational projection shows its typed affixes', () => {
 const result = r.evaluateClassicalNahuatlRelationalNnc({
   state: 'possessive', possessorId: '3sg', subjectMode: 'adverbialized',
   nounstem: {kind, stemId: 'pan-surface-time', operation: 'relational-nnc',
     formation: 'option-one', sourceKind: 'possessor', affective: 'honorific'},
 });
 assert.equal(result.authorizationStatus, 'authorized', result.blockReason);
 assert.equal(result.surface, 'īpantzinco');
 const roles = ['Possessor', 'Affective', 'Adverbializer'];
 assert.deepEqual(result.diagrammaticProjection.rows.filter(row => roles.includes(row.role))
   .map(({role, expression}) => [role, expression]),
   [['Possessor', 'ī'], ['Affective', 'tzin'], ['Adverbializer', 'co']]);
});

test('portable directional pa retains the location analysis, parent and diagram', async () => {
 const boot = async () => (await createRuntimeInstance({
   portableMakeEnabled: true,
   documentObject: {getElementById: () => null, addEventListener() {}},
 })).runtimeObject.classicalPortableMake;
 const sender = await boot();
 const receiver = await boot();
 const make = (engine, request) => engine.make({
   operationId: 'nnc:relational', args: [request],
 })?.canonicalResult;
 const base = {state: 'possessive', possessorId: '1pl', subjectMode: 'adverbialized'};
 const location = {
   kind, stemId: 'co-c-specific-location', operation: 'relational-nnc',
   formation: 'option-two', sourceMode: 'embed-matrix', sourceFormation: 'plain-nounstem',
   sourceEmbedStem: 'mā', sourceMatrixStem: 'c',
 };
 const noun = make(sender, {...base, nounstem: {...location, sourceKind: 'nounstem'}});
 const bodyPart = make(sender, {...base, nounstem: {...location, sourceKind: 'body-part-stem'}});
 assert.ok(noun && bodyPart);
 assert.equal(noun.formula, bodyPart.formula);
 assert.notEqual(sender.addressFor(noun), sender.addressFor(bodyPart));

 const request = upstreamResult => ({...base, nounstem: {
   kind, stemId: 'pa-direction', operation: 'relational-nnc', formation: 'option-two',
   sourceMode: 'embed-matrix', sourceFormation: 'relational-nnc-predicate', upstreamResult,
 }});
 const child = make(sender, request(bodyPart));
 assert.equal(child?.surface, 'tomācpa');
 assert.equal(child.sourceFrame.upstreamSourceCarrier.ownerResult, bodyPart);
 assert.equal(make(sender, request({...bodyPart})), undefined);
 const address = sender.addressFor(child);
 assert.ok(address);
 const restored = receiver.open(address)?.canonicalResult;
 assert.equal(restored?.formula, child.formula);
 const [restoredLocation] = receiver.requestFor(restored).dependencies;
 assert.equal(restored.sourceFrame.upstreamSourceCarrier.ownerResult, restoredLocation);
 assert.equal(restoredLocation.sourceFrame.sourceKind, 'body-part-stem');
 assert.deepEqual(restored.diagrammaticProjection.rows.filter(row => row.role.startsWith('Location '))
   .map(({role, expression}) => [role, expression]), [['Location embed', 'mā'], ['Location matrix', 'c']]);
});

test('legacy directional location numbers reopen with their exact body-part analysis', async () => {
 const {encodeClassicalConstructionNumber} = await import('../application/classical/construction_number_codec.mjs');
 const {translateClassicalConstructionLink} = await import('../application/classical/construction_link_reload.mjs');
 const {replayClassicalResultReloadRecipe} = await import('../application/classical/result_reload.mjs');
 const node = (stem, extra, slots = []) => ({
   nodeKind: 'application', operationId: 'nnc:relational', inputRefs: [], slots,
   choices: Object.entries({'stem-id': stem, possessor: '1pl', subject: '3common',
     'sentence-position': 'noninitial', 'source-profile': 'typed', ...extra})
     .map(([choiceId, value]) => ({choiceId, value})),
 });
 const blueprint = {kind: 'classical-construction-blueprint', version: 1, root: 1, nodes: [
   node('co-c-specific-location', {'location-stems': ['mā', 'c', 'body-part-stem']}),
   node('pa-direction', {}, [{roleId: 'location-parent', nodeRef: 0}]),
 ]};
 const address = encodeClassicalConstructionNumber(blueprint);
 assert.match(address, /^58\//u);
 const recipe = translateClassicalConstructionLink(r, address);
 assert.ok(recipe);
 const result = replayClassicalResultReloadRecipe(r, recipe)?.result;
 assert.equal(result?.surface, 'tomācpa');
 assert.equal(result.sourceFrame.upstreamSourceCarrier.ownerResult.sourceFrame.sourceKind, 'body-part-stem');
 blueprint.nodes[1].choices.find(choice => choice.choiceId === 'possessor').value = '2pl';
 assert.equal(translateClassicalConstructionLink(r, encodeClassicalConstructionNumber(blueprint)), null);
});
