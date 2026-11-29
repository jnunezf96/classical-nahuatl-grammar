import test from 'node:test';
import assert from 'node:assert/strict';
import {getClassicalNahuatlInherentImpersonalSourceAnalysis, getClassicalNahuatlTlaImpersonalSourceAnalysis} from '../core/classical/vnc_lessons20_22_grammar.mjs';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

const {runtimeObject:r}=await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}});
const nucleus=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:application',args:[{
 sourceStem:'cuīca',verbClass:'A',sourceValence:'intransitive',subject:'2sg',sourceSubject:'2sg',
 mood:'indicative',tense:'present',requestedDerivation:'direct',requestedVoice:'active',
}]}).canonicalResult;

test('ordinary sentence continuation consumes the exact registered nucleus and retains its graph edge',()=>{
 const binding=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',nucleus,{sentenceType:'affirmative-assertion'});
 assert.equal(binding.bindingStatus,'ready',binding.blockReason);
 assert.equal(binding.exactInputResult,nucleus);
 assert(binding.executionArgs[0]===nucleus,'sentence choices must not replace the accepted nucleus');
 const made=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:binding.executionArgs});
 assert.equal(made.authorizationStatus,'authorized',made.blockReason);
 assert(made.canonicalResult.canonicalSourceFrame===nucleus);
 assert.equal(made.canonicalResult.sentenceSurfaceDisplay,'Ticuīca.');
 const graph=r.getClassicalGrammarApplicationLayerGraph(made);
 assert(r.isClassicalGrammarApplicationLayerGraph(graph));
 assert(graph.nodes.some(node=>node.canonicalResult===nucleus));
 assert(graph.edges.some(edge=>edge.innerApplicationResult.canonicalResult===nucleus
   && edge.exactInnerResultIdentityObservedInOuterArguments===true));
});

test('ordinary sentence selections change the envelope while retaining nuclear Source and agreement',()=>{
 const binding=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',nucleus,{sentenceType:'question'});
 assert.equal(binding.bindingStatus,'ready',binding.blockReason);
 assert(binding.executionArgs[0]===nucleus);
 const made=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:binding.executionArgs});
 assert.equal(made.authorizationStatus,'authorized',made.blockReason);
 assert(made.canonicalResult.canonicalSourceFrame===nucleus);
 assert.equal(made.canonicalResult.consumedNuclearSurface,nucleus.resultFrame.surfaceRealization);
 assert.equal(made.canonicalResult.sentenceSurfaceDisplay,'Ticuīca?');
 assert.equal(nucleus.normalizedRequest.subject,'2sg');
});

test('sentence marking retains the finite subject when the lexical Source has a different subject', () => {
 const madeClause = r.executeClassicalGrammarApplicationRequest({
  operationId: 'vnc:application',
  args: [{
   sourceStem: 'itt-a', verbClass: 'A', sourceValence: 'specific-projective',
   subject: '3sg', sourceSubject: '1sg', mood: 'indicative', tense: 'preterit',
   requestedDerivation: 'direct', requestedVoice: 'active',
  }],
 });
 assert.equal(madeClause.authorizationStatus, 'authorized', madeClause.blockReason);
 const clause = madeClause.canonicalResult;
 const navigator = r.getClassicalGrammarApplicationCapabilityNavigator(clause);
 const sentenceOperation = navigator.operations.find(operation => operation.operationId === 'vnc:sentence-result');
 assert.equal(sentenceOperation?.availabilityStatus, 'available', sentenceOperation?.availabilityReason);
 const binding = r.issueClassicalNahuatlVncContinuationBindingFrame(
  'vnc:sentence-result', clause, {sentenceAntecessive: true},
 );
 assert.equal(binding.bindingStatus, 'ready', binding.blockReason);
 assert.equal(binding.executionArgs[0], clause);
 const refreshedNavigator = r.getClassicalGrammarApplicationCapabilityNavigator(clause);
 assert.equal(refreshedNavigator.exactResult, clause);
 assert.equal(refreshedNavigator.operations.find(operation =>
  operation.operationId === 'vnc:sentence-result')?.availabilityStatus, 'available');
 assert.equal(clause.resultFrame.surfaceRealization, 'quittac');
 const nounSource = r.issueCanonicalNncSourceFrame({stem: 'Petoloh', sourceClass: 'zero'});
 const noun = r.executeClassicalGrammarApplicationRequest({
  operationId: 'nnc:ordinary',
  args: [nounSource, r.issueCanonicalNncOperationFrame(nounSource, {subject: '3sg', state: 'absolutive'})],
 }).canonicalResult;
 assert.ok(noun);
 const nounNavigator = r.getClassicalGrammarApplicationCapabilityNavigator(noun);
 assert.equal(nounNavigator.exactResult, noun);
 assert.notEqual(nounNavigator.operations.find(operation =>
  operation.operationId === 'vnc:sentence-result')?.availabilityStatus, 'available');
 assert.notEqual(r.issueClassicalNahuatlVncContinuationBindingFrame(
  'vnc:sentence-result', noun, {sentenceAntecessive: true},
 ).bindingStatus, 'ready');
 const sentence = r.executeClassicalGrammarApplicationRequest({
  operationId: 'vnc:sentence-result', args: binding.executionArgs,
 });
 assert.equal(sentence.authorizationStatus, 'authorized', sentence.blockReason);
 assert.equal(sentence.canonicalResult.canonicalSourceFrame, clause);
 assert.equal(sentence.canonicalResult.sentenceSurfaceDisplay, 'Ōquittac.');
});

test('copied nuclei and contradictory or finite-replacing sentence selections remain rejected',()=>{
 for(const input of [{...nucleus},JSON.parse(JSON.stringify(nucleus))]) {
   const binding=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',input,{sentenceType:'question'});
   assert.notEqual(binding.bindingStatus,'ready');
   assert.equal(r.buildClassicalNahuatlVncSentenceResultFrame(input,{sentenceType:'question'}).authorizationStatus,'blocked');
   try {
     assert.equal(r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:[input,{sentenceType:'question'}]}).authorizationStatus,'blocked');
   } catch(error) {assert.match(error.message,
     /classical-vnc-continuation-exact-issued-result-required|classical-grammar-application-request-invalid:forbidden-authority:lesson9PrefaceParticle/);}
 }
 const conflict=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',nucleus,{
   sentenceType:'affirmative-assertion',negative:false,negativePrefix:'ah',requestedNegativePrefix:'ah',
 });
 assert.notEqual(conflict.bindingStatus,'ready');
 const changeNucleus=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',nucleus,{subject:'1pl',sentenceType:'question'});
 assert.notEqual(changeNucleus.bindingStatus,'ready','finite changes use the VNC operation before sentence formation');
});

test('clearing a retained negative sentence preserves explicit false and empty selections through Make',()=>{
 const negative=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:application',args:[{
   sourceStem:'cuīca',verbClass:'A',sourceValence:'intransitive',subject:'1sg',mood:'indicative',tense:'present',
   sentenceType:'negative-assertion',negative:true,
 }]}).canonicalResult;
 const binding=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',negative,{
   sentenceType:'affirmative-assertion',negative:false,outsidePrefixes:[],requestedNegativePrefix:'',negativePrefix:'',
 });
 assert.equal(binding.bindingStatus,'ready',binding.blockReason);
 assert.equal(binding.ownerRequest.negative,false);
 assert.deepEqual(binding.ownerRequest.outsidePrefixes,[]);
 assert.equal(binding.ownerRequest.requestedNegativePrefix,'');
 assert(binding.executionArgs[0]===negative);
 const made=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:binding.executionArgs});
 assert.equal(made.authorizationStatus,'authorized',made.blockReason);
 assert(made.canonicalResult.canonicalSourceFrame===negative);
 assert.equal(made.canonicalResult.sentenceSurfaceDisplay,'Nicuīca.');
 const explicitConflict=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',negative,{
   sentenceType:'affirmative-assertion',negative:false,outsidePrefixes:['ah#'],
 });
 assert.notEqual(explicitConflict.bindingStatus,'ready');
});

test('omitted sentence options retain an expanded nucleus directional prefix',()=>{
 const expanded=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:application',args:[{
   sourceStem:'panō',verbClass:'A',sourceValence:'intransitive',subject:'1pl',sourceSubject:'1pl',
   mood:'indicative',tense:'future',directionalPrefix:'on',sentenceType:'affirmative-assertion',
 }]}).canonicalResult;
 const binding=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',expanded,{
   sentenceType:'affirmative-assertion',negative:false,
 });
 assert.equal(binding.bindingStatus,'ready',binding.blockReason);
 assert(binding.executionArgs[0]===expanded);
 const made=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:binding.executionArgs});
 assert.equal(made.authorizationStatus,'authorized',made.blockReason);
 assert(made.canonicalResult.canonicalSourceFrame===expanded);
 assert.equal(made.canonicalResult.consumedNuclearSurface,expanded.resultFrame.surfaceRealization);
 assert.match(made.canonicalResult.sentenceSurfaceDisplay,/^[Tt]o[mp]panōzqueh\.$/u);
});

test('passive and impersonal sentence envelopes retain their issued nonactive coordinate',()=>{
 for(const c of [
  {sourceStem:'āna',verbClass:'B',sourceValence:'specific-projective',objectKind:'specific-projective',objectPerson:'1sg',subject:'2pl',targetSubject:'1sg',tense:'future',requestedVoice:'passive',nonactiveOptionId:'ō:ān-ō',expected:'Nānōz.'},
  {sourceStem:'mayāna',verbClass:'B',sourceValence:'intransitive',objectKind:'none',subject:'3pl',targetSubject:'3sg',tense:'present',requestedVoice:'impersonal',nonactiveOptionId:'lō:mayāna-lō',expected:'Mayānalo.'},
 ]) {
  const parent=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:application',args:[{
   sourceStem:c.sourceStem,verbClass:c.verbClass,sourceValence:c.sourceValence,objectKind:c.objectKind,
   ...(c.objectPerson?{objectPerson:c.objectPerson}:{}),subject:c.subject,sourceSubject:c.subject,
   mood:'indicative',tense:c.tense,requestedVoice:'active',requestedDerivation:'direct',
  }]}).canonicalResult;
  const voice=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:application',parent,{
   requestedVoice:c.requestedVoice,subject:c.targetSubject,mood:'indicative',tense:c.tense,
   requestedDerivation:'direct',nonactiveOptionId:c.nonactiveOptionId,
  });
  assert.equal(voice.bindingStatus,'ready',voice.blockReason);
  const derived=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:application',args:voice.executionArgs}).canonicalResult;
  const sentence=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',derived,{sentenceType:'affirmative-assertion',negative:false});
  assert.equal(sentence.bindingStatus,'ready',sentence.blockReason);
  assert(sentence.executionArgs[0]===derived,'Nonactive sentence keeps exact issued Result');
  const made=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:sentence.executionArgs});
  assert.equal(made.authorizationStatus,'authorized',made.blockReason);
  assert.equal(made.canonicalResult.sentenceSurfaceDisplay,c.expected);
  assert(made.canonicalResult.canonicalSourceFrame===derived);
 }
});

test('tla-impersonal sentence consumes the exact derived clause and realizes its antecessive order',()=>{
 const parent=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:application',args:[{
  sourceStem:'nēci',verbClass:'B',sourceValence:'intransitive',objectKind:'none',subject:'3sg',sourceSubject:'3sg',
  sourceSubjectAnimacy:'nonanimate',sourceSubjectHumanness:'nonhuman',mood:'indicative',tense:'preterit',requestedVoice:'active',requestedDerivation:'direct',
 }]}).canonicalResult;
 const binding=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:application',parent,{
  requestedVoice:'impersonal',nonactiveOptionId:'tla-impersonal',subject:'3sg',mood:'indicative',tense:'preterit',requestedDerivation:'direct',antecessive:true,
 });
 assert.equal(binding.bindingStatus,'ready',binding.blockReason);
 const clause=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:application',args:binding.executionArgs}).canonicalResult;
 const sentence=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',clause,{
  sentenceType:'affirmative-assertion',sentenceAntecessive:true,antecessive:true,outsidePrefixes:['ō#'],
 });
 assert.equal(sentence.bindingStatus,'ready',sentence.blockReason);
 assert(sentence.executionArgs[0]===clause);
 const made=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:sentence.executionArgs});
 assert.equal(made.authorizationStatus,'authorized',made.blockReason);
 assert.equal(made.canonicalResult.sentenceSurfaceDisplay,'Ōtlanēz.');
 assert(made.canonicalResult.canonicalSourceFrame===clause);
});

test('weather Sources retain their attested impersonal analysis and reading choices', () => {
 const snow = getClassicalNahuatlInherentImpersonalSourceAnalysis('ce-pāy-a-hu-i');
 assert.equal(snow.semanticClass, 'meteorological-snow');
 assert.equal(snow.inherentImpersonalFixedByKnownLexicon, true);
 const opportunity = getClassicalNahuatlTlaImpersonalSourceAnalysis('cua-l-cā-n-ti');
 assert.equal(opportunity.derivedTargetStem, 'tla-cua-l-cā-n-ti');
 assert.equal(opportunity.readingSelectionIsUserChoice, true);
 assert.deepEqual(opportunity.availableReadings, ['become-good-weather', 'become-an-opportune-time']);
 const rainySeason = getClassicalNahuatlTlaImpersonalSourceAnalysis('xō-pan-tlah-ti');
 assert.equal(rainySeason.derivedTargetStem, 'tla-xō-pan-tlah-ti');
 assert.equal(rainySeason.canvasExampleMatch, true);
 assert.deepEqual(rainySeason.availableReadings, ['become-the-time-of-the-rainy-season']);
});

test('inherently impersonal sentence does not require a referential finite Source recapture',()=>{
 const clause=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:application',args:[{
  sourceStem:'yohua',verbClass:'A',sourceValence:'intransitive',objectKind:'none',subject:'3sg',sourceSubject:'1sg',
  mood:'indicative',tense:'preterit',requestedVoice:'impersonal',nonactiveOptionId:'inherent-impersonal',requestedDerivation:'direct',
  antecessive:true,sentenceAntecessive:true,outsidePrefixes:['ō#'],directionalPrefix:'on',
 }]}).canonicalResult;
 assert.equal(clause?.authorizationStatus,'authorized',clause?.blockReason);
 const sentence=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',clause);
 assert.equal(sentence.bindingStatus,'ready',sentence.blockReason);
 assert(sentence.executionArgs[0]===clause);
 const made=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:sentence.executionArgs});
 assert.equal(made.authorizationStatus,'authorized',made.blockReason);
 assert.equal(made.canonicalResult.sentenceSurfaceDisplay,'Ōonyohuac.');
 assert(made.canonicalResult.canonicalSourceFrame===clause);
 const cleared=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',clause,{sentenceAntecessive:false,outsidePrefixes:[]});
 assert.equal(cleared.bindingStatus,'ready',cleared.blockReason);
 const withoutAntecessive=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:cleared.executionArgs});
 assert.equal(withoutAntecessive.canonicalResult.sentenceSurfaceDisplay,'Onyohuac.');
 assert(withoutAntecessive.canonicalResult.canonicalSourceFrame===clause);
 assert.equal(r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',structuredClone(clause)).bindingStatus,'rejected');
});

test('denominal sentence continuation retains obligatory exclamation and exact nominal parent',()=>{
 const clause=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:denominal',args:[{
  nounStem:'tlahu-ēl-i-l',sourceKind:'possessive-nnc-predicate',sourceState:'possessive',possessor:'1sg',
  operationId:'included-possessor-ti',classChoice:'A',subject:'3sg',mood:'indicative',tense:'preterit',exclamatory:true,
  sentenceOptions:{sentenceAntecessive:true,exclamatory:true,punctuation:'!'},
 }]}).canonicalResult;
 assert.equal(clause?.authorizationStatus,'authorized',clause?.blockReason);
 const sentence=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',clause);
 assert.equal(sentence.bindingStatus,'ready',sentence.blockReason);
 assert(sentence.executionArgs[0]===clause);
 const made=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:sentence.executionArgs});
 assert.equal(made.authorizationStatus,'authorized',made.blockReason);
 assert.equal(made.canonicalResult.sentenceSurfaceDisplay,'Ōnotlahuēliltic!');
 assert(made.canonicalResult.canonicalSourceFrame===clause);
 assert.equal(r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',clause,{punctuationMode:'statement'}).bindingStatus,'rejected');
 assert.equal(r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',structuredClone(clause)).bindingStatus,'rejected');
});
