import {encodeClassicalConstructionNumber} from '../application/classical/construction_number_codec.mjs';
import {translateClassicalConstructionLink} from '../application/classical/construction_link_reload.mjs';
import {replayClassicalResultReloadRecipe} from '../application/classical/result_reload.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

const cases=[['aqui','1sg'],['ciya-hui','1sg'],['huī-tequi','3sg']];
// Independently approved24.2/24.3/8.1 full short-final imperfective inputs.
// Present0 is shared without proving perfective A or B membership. These are
// constructed active personal intransitive contexts, no external object.
for(const [stem,subject]of cases)test('original intransitive '+stem+' retains unresolved class through genuine present finite and Sentence',async()=>{
 const {runtimeObject:r}=await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}});
 const lexical=r.resolveClassicalNahuatlCanonicalSourceStemRecord({enteredStem:stem,basalUnit:'vnc',valence:'intransitive'});
 assert.equal(r.isClassicalNahuatlCanonicalSourceStemRecord(lexical),true);
 const known=r.buildClassicalNahuatlFiniteVncResult(stem,{subject,mood:'indicative',tense:'present'});
 assert.equal(r.isClassicalNahuatlFiniteVncResult(known),true);assert.equal(known.source.verbClass,'');
 const source=r.resolveClassicalNahuatlImperfectiveVncSourceFrame({enteredStem:stem,valence:'intransitive'});
 assert.equal(r.isClassicalNahuatlImperfectiveVncSourceFrame(source),true,'Missing attested intransitive full-imperfective Source analysis for '+stem);
 assert.ok(source.canonicalSourceStemRecord===lexical);assert.equal(source.sourceStem,stem);assert.equal(source.perfectiveClassStatus,'unresolved');
 assert.equal(Object.hasOwn(source,'verbClass'),false);assert.equal(Object.hasOwn(source,'subject'),false);
 const q={subject,subjectAnimacy:'animate',subjectHumanness:'human',mood:'indicative',tense:'present',requestedDerivation:'direct',requestedVoice:'active'};
 const binding=r.issueClassicalGrammarTypedSourceOperationBindingFrame(r.getClassicalGrammarApplicationCapabilityNavigator(source),'vnc:application',q);
 assert.equal(binding.bindingStatus,'ready',binding.blockReason);
 const made=r.executeClassicalGrammarTypedSourceOperationBindingFrame(binding);assert.equal(made?.authorizationStatus,'authorized',made?.blockReason);
 const app=made.canonicalResult,result=app.resultFrame,finite=result.canonicalFiniteVncResult,slot=finite.vncSlotFrame;
 assert.ok(app.canonicalImperfectiveSourceFrame===source&&result.sourceMachineryFrame===source);
 assert.equal(app.normalizedRequest.verbClass,'');assert.equal(app.normalizedRequest.perfectiveClassStatus,'unresolved');
 assert.equal(r.isClassicalNahuatlFiniteVncResult(finite),true);assert.equal(r.isClassicalNahuatlImperfectiveVncFiniteResult(finite),true);
 assert.ok(result.finalTypedVncSlotFrame===slot&&r.getClassicalNahuatlFiniteVncSlotSource(slot)===finite.source);assert.equal(finite.source.verbClass,'');assert.equal(finite.source.stem,stem);
 assert.ok(result.finiteSurfaceFrame.machineryFrame===finite&&result.finiteSurfaceFrame.typedFrame===slot);
 assert.equal(r.isClassicalNahuatlVncFiniteSurfaceFrame(result.finiteSurfaceFrame),true);
 assert.equal(result.surfaceRealization.includes('-'),false);
 const participant=result.subjectParticipantFrame;
 assert.ok(participant===app.normalizedRequest.sourceSubjectFrame&&participant===result.participantProjection.targetSubject);
 for(const [key,value]of Object.entries({category:subject,person:subject[0],number:'singular',animacy:'animate',humanness:'human',hasReferent:true,morphologicalAgreement:subject}))assert.equal(participant[key],value);
 const projection=r.getClassicalNahuatlVncContinuationSourceConstituents(app);assert.equal(projection.verbClass,'');assert.equal(projection.perfectiveClassStatus,'unresolved');assert.ok(projection.canonicalFiniteVncResult===finite);
 const sentenceBinding=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',app,{});assert.equal(sentenceBinding.bindingStatus,'ready',sentenceBinding.blockReason);assert.ok(sentenceBinding.executionArgs[0]===app);
 const final=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:sentenceBinding.executionArgs});assert.equal(final.authorizationStatus,'authorized',final.blockReason);
 assert.ok(final.canonicalResult.canonicalSourceFrame===app&&final.canonicalResult.vncApplicationFrame.resultFrame.subjectParticipantFrame===participant);
 const graph=r.getClassicalGrammarApplicationLayerGraph(final);assert.equal(graph.nodeCount,2);assert.equal(graph.edgeCount,1);
 assert.equal(r.exportClassicalNahuatlVncApplicationRecipe(app),null);assert.equal(r.exportClassicalNahuatlVncApplicationRecipe(final.canonicalResult),null);
 assert.equal(r.isClassicalNahuatlImperfectiveVncSourceFrame({...source}),false);
 assert.equal(r.issueClassicalNahuatlVncTypedSourceApplicationBindingFrame(source,{...q,tense:'preterit'}).bindingStatus,'rejected');
 const transitive=r.resolveClassicalNahuatlCanonicalSourceStemRecord({enteredStem:stem,basalUnit:'vnc',valence:'transitive'});
 if(transitive?.canonicalImperfectiveAnalysis){
  const separate=r.resolveClassicalNahuatlImperfectiveVncSourceFrame({enteredStem:stem,valence:'transitive'});
  assert.ok(separate!==source&&separate.sourceAnalysis!==source.sourceAnalysis);assert.equal(separate.sourceValence,'specific-projective');
 }else assert.equal(r.resolveClassicalNahuatlImperfectiveVncSourceFrame({enteredStem:stem,valence:'transitive'}),null);
});

test('§49.2a issues directional aqui without assigning a perfective class', async () => {
 const {runtimeObject:r}=await createRuntimeInstance({portableMakeEnabled:true,documentObject:{getElementById:()=>null,addEventListener(){}}});
 const source=r.resolveClassicalNahuatlImperfectiveVncSourceFrame({enteredStem:'aqui',valence:'intransitive'});
 const navigator=r.getClassicalGrammarApplicationCapabilityNavigator(source);
 const selections={subject:'3sg',subjectAnimacy:'animate',subjectHumanness:'human',
   mood:'indicative',tense:'present',directionalPrefix:'on'};
 const binding=r.issueClassicalGrammarTypedSourceOperationBindingFrame(navigator,'vnc:application',selections);
 assert.equal(binding.bindingStatus,'ready',binding.blockReason);
 const made=r.classicalPortableMake.make({typedBinding:binding});
 assert.equal(made?.authorizationStatus,'authorized',made?.blockReason);
 const application=made.canonicalResult;
 assert.equal(application.canonicalImperfectiveSourceFrame,source);
 assert.equal(application.normalizedRequest.verbClass,'');
 assert.equal(application.resultFrame.surfaceRealization,'onaqui');
 assert.equal(application.resultFrame.formulaRealization,'#0-0+on(aqui)0+0-0#');
 const address=r.classicalPortableMake.addressFor(application);
 const {runtimeObject:fresh}=await createRuntimeInstance({portableMakeEnabled:true,documentObject:{getElementById:()=>null,addEventListener(){}}});
 const replayed=fresh.classicalPortableMake.open(address)?.canonicalResult;
 assert.ok(replayed);
 assert.equal(replayed.resultFrame.formulaRealization,application.resultFrame.formulaRealization);
 assert.equal(replayed.canonicalImperfectiveSourceFrame,
  fresh.resolveClassicalNahuatlImperfectiveVncSourceFrame({enteredStem:'aqui',valence:'intransitive'}));

 const legacyChoices = {
  'source-stem':'aqui', 'verb-class':'', 'source-valence':'intransitive', 'object-kind':'',
  subject:'3sg', mood:'indicative', tense:'present', 'introductory-particle':'',
  'directional-prefix':'on', 'subject-animacy':'animate', 'subject-humanness':'human',
 };
 const legacy = {kind:'classical-construction-blueprint', version:1, root:1, nodes:[
  {nodeKind:'source', constructorId:'vnc:whole-stem', arguments:['aqui','','intransitive']},
  {nodeKind:'application', operationId:'vnc:application', inputRefs:[0], slots:[],
   choices:Object.entries(legacyChoices).map(([choiceId,value])=>({choiceId,value}))},
 ]};
 const number=encodeClassicalConstructionNumber(legacy);
 assert.match(number,/^11\//u);
 const recipe=translateClassicalConstructionLink(fresh,number);
 assert.ok(recipe);
 const restored=replayClassicalResultReloadRecipe(fresh,recipe,{recordPortableRequests:true})?.result;
 assert.ok(restored);
 assert.ok(fresh.isClassicalGrammarApplicationResultCapture(fresh.captureClassicalGrammarApplicationResult(restored,"reload-inputs"),"reload-inputs"));
 assert.ok(restored.canonicalImperfectiveSourceFrame === replayed.canonicalImperfectiveSourceFrame);
 assert.equal(restored.normalizedRequest.sourceSubjectAnimacy,'animate');
 assert.equal(restored.normalizedRequest.sourceSubjectHumanness,'human');
 assert.equal(restored.resultFrame.formulaRealization,application.resultFrame.formulaRealization);
 legacy.nodes[1].choices.find(choice=>choice.choiceId==='tense').value='future';
 assert.equal(translateClassicalConstructionLink(fresh,encodeClassicalConstructionNumber(legacy)),null);

 const sentence=r.issueClassicalNahuatlVncContinuationBindingFrame('vnc:sentence-result',application,{});
 assert.equal(sentence.bindingStatus,'ready',sentence.blockReason);
 const wrapped=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:sentence-result',args:sentence.executionArgs});
 assert.equal(wrapped.canonicalResult.sentenceSurfaceDisplay,'Onaqui.');
 assert.equal(wrapped.canonicalResult.canonicalSourceFrame,application);
 const outside=r.issueClassicalGrammarTypedSourceOperationBindingFrame(navigator,'vnc:application',{...selections,tense:'future'});
 assert.equal(outside.bindingStatus,'rejected');
 const conflict=r.issueClassicalGrammarTypedSourceOperationBindingFrame(navigator,'vnc:application',{
  ...selections,sentenceOptions:{directionalPrefix:'none'},
 });
 assert.equal(conflict.bindingStatus,'rejected');
});
