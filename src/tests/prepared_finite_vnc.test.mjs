import test from 'node:test';
import assert from 'node:assert/strict';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';
const o=(await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}})).runtimeObject;
const makeSource=()=>o.evaluateClassicalNahuatlVncApplication({sourceStem:'chōca',verbClass:'A',sourceValence:'intransitive',subject:'3sg',mood:'indicative',tense:'present',requestedDerivation:'direct',requestedVoice:'active'}).resultFrame;
const selected={subject:'1sg',mood:'indicative',tense:'imperfect',requestedDerivation:'direct',requestedVoice:'active'};
test('typed finite preview and Make retain the selected target without consuming or replacing its owner binding',()=>{
 const source=makeSource().sourceMachineryFrame,nav=o.getClassicalGrammarApplicationCapabilityNavigator(source),binding=o.issueClassicalGrammarTypedSourceOperationBindingFrame(nav,'vnc:application',selected);
 assert.equal(binding.bindingStatus,'ready',binding.blockReason);const p=o.prepareClassicalGrammarApplicationRequest(binding);assert(p);assert.equal(o.prepareClassicalGrammarApplicationRequest(binding),p);assert.equal(p.request.args[0],binding.ownerBindingFrame);assert.equal(p.canonicalResult.normalizedRequest.tense,'imperfect');assert.equal(o.previewClassicalGrammarTypedSourceOperationBindingFrame(binding).canonicalResult,p.canonicalResult);assert.equal(o.prepareClassicalGrammarApplicationRequest({...binding}),null);
 assert.equal(o.executeClassicalGrammarTypedSourceOperationBindingFrame(binding).canonicalResult,p.canonicalResult);assert.equal(o.executeClassicalGrammarTypedSourceOperationBindingFrame(binding),null);
 const next=o.issueClassicalGrammarTypedSourceOperationBindingFrame(nav,'vnc:application',selected),discarded=o.prepareClassicalGrammarApplicationRequest(next);assert(discarded);o.discardClassicalGrammarPreparedApplicationRequest(discarded);assert.equal(o.previewClassicalGrammarTypedSourceOperationBindingFrame(next),null);assert.equal(o.executeClassicalGrammarTypedSourceOperationBindingFrame(next),null);
});
test('exact finite and ordered voice preparation reuse their actual owner preflight and exact arguments',()=>{
 const ordinary=makeSource();
 const inherent=o.evaluateClassicalNahuatlVncApplication({sourceStem:'yohua',verbClass:'A',sourceValence:'intransitive',subject:'1sg',mood:'indicative',tense:'present',requestedDerivation:'direct',requestedVoice:'impersonal',nonactiveOptionId:'inherent-impersonal'}).resultFrame;
 const typed=o.issueClassicalGrammarTypedSourceOperationBindingFrame(o.getClassicalGrammarApplicationCapabilityNavigator(inherent.sourceMachineryFrame),'vnc:application',{subject:'3sg',mood:'indicative',tense:'present',requestedDerivation:'direct',requestedVoice:'impersonal',nonactiveOptionId:'inherent-impersonal'});
 const rendering=readFileSync(new URL('../ui/rendering/rendering.mjs',import.meta.url),'utf8'),body=rendering.slice(rendering.indexOf('    function getClassicalVncSubjectControlContract('),rendering.indexOf('    function syncClassicalPendingInherentSubjectPresentation('));
 const subjectContract=Function('targetObject','getActiveClassicalGrammarTypedSourceOperationBinding',`${body}return getClassicalVncSubjectControlContract;`)(o,()=>typed)(null,typed);
 assert.equal(subjectContract.fixed,true);assert.equal(subjectContract.participantFrame,o.prepareClassicalGrammarApplicationRequest(typed).canonicalResult.resultFrame.participantProjection.targetSubject);
 for(const [id,source,intent] of [['vnc:application',ordinary,selected],['vnc:ordered-voice-application',inherent,{operations:['inherent-impersonal','tla-impersonal','nonactive-lō']}]] ){
  const b=o.issueClassicalNahuatlVncContinuationBindingFrame(id,source,intent);assert.equal(b.bindingStatus,'ready',b.blockReason);const p=o.prepareClassicalGrammarApplicationRequest(b);assert(p);assert.equal(p.canonicalResult,b.ownerPreflightResult);assert.equal(p.request.args,b.executionArgs);assert.equal(o.previewClassicalGrammarApplicationRequest(p.request,p).canonicalResult,b.ownerPreflightResult);assert.equal(o.prepareClassicalGrammarApplicationRequest({...b}),null);assert.equal(o.executeClassicalGrammarApplicationRequest(p.request,p).canonicalResult,b.ownerPreflightResult);assert.equal(o.executeClassicalGrammarApplicationRequest(p.request,p).canonicalResult,b.ownerPreflightResult,'existing publication receipt remains idempotent');
 }
});
import {createConstructionSession} from '../ui/composition/construction_session.mjs';
import * as a from '../ui/composition/issued_binding_operation_transaction.mjs';
import {projectOwnerOperationChoice} from '../ui/composition/owner_operation_protocol.mjs?issuedBinding=20261028-1&ownerDecision=20261031-1';
import {previewConstructionPacket} from '../ui/composition/construction_preview.mjs';
import {executeConstructionPacket} from '../ui/composition/construction_packet.mjs';
test('ordered voice projects both actual cascade decisions and their complete exact operation intent',()=>{
 const source=o.evaluateClassicalNahuatlVncApplication({sourceStem:'yohua',verbClass:'A',sourceValence:'intransitive',subject:'1sg',mood:'indicative',tense:'present',requestedDerivation:'direct',requestedVoice:'impersonal',nonactiveOptionId:'inherent-impersonal'}).resultFrame;
 const nav=o.getClassicalGrammarApplicationCapabilityNavigator(source),session=createConstructionSession({isSource:x=>x===source}),issue=x=>o.issueClassicalNahuatlVncContinuationBindingFrame('vnc:ordered-voice-application',source,x),scope=a.createIssuedBindingOperationScope({owner:o,source,operationId:'vnc:ordered-voice-application',ingressKind:'exact',navigator:nav,session,getIngress:()=>nav,reissue:issue});
 const first=issue({}),s=a.issueIssuedBindingOperationSnapshot(scope,first,nav);assert.equal(s.contract.ready,false);const layer2=projectOwnerOperationChoice(s,'voiceLayer2');assert(layer2);const choice=layer2.options.find(x=>x.optionId==='tla-impersonal');assert.deepEqual(choice.nextSelections.operations,['inherent-impersonal','tla-impersonal']);
 const next=issue(choice.nextSelections),n=a.issueIssuedBindingOperationSnapshot(scope,next,nav),layer3=projectOwnerOperationChoice(n,'voiceLayer3');assert(layer3.options.some(x=>x.optionId==='nonactive-lō'));const final=issue(layer3.options.find(x=>x.optionId==='nonactive-lō').nextSelections),snapshot=a.issueIssuedBindingOperationSnapshot(scope,final,nav),packet=a.projectOrderedVoiceExecution(snapshot);assert(packet);assert.equal(packet.request.args,final.executionArgs);assert.equal(packet.prepared.canonicalResult,final.ownerPreflightResult);assert.equal(previewConstructionPacket(o,packet).canonicalResult,final.ownerPreflightResult);assert.equal(executeConstructionPacket(o,packet).canonicalResult,final.ownerPreflightResult);
 const bad=issue({operations:['inherent-impersonal','forged']}),blocked=a.issueIssuedBindingOperationSnapshot(scope,bad,nav);assert.equal(blocked.contract.ready,false);assert.equal(projectOwnerOperationChoice(blocked,'voiceLayer2').authoredValue,'forged');assert(projectOwnerOperationChoice(blocked,'voiceLayer2').options.some(x=>x.optionId==='tla-impersonal'));assert.equal(a.projectOrderedVoiceExecution(blocked),null);
});

import {readFileSync} from 'node:fs';
import * as protocol from '../ui/composition/owner_operation_protocol.mjs?issuedBinding=20261028-1&ownerDecision=20261031-1';
test('actual ordered native capture keeps owner operation intent before DOM forwarding and fences legacy rewrites',()=>{
 const source=o.evaluateClassicalNahuatlVncApplication({sourceStem:'yohua',verbClass:'A',sourceValence:'intransitive',subject:'1sg',mood:'indicative',tense:'present',requestedDerivation:'direct',requestedVoice:'impersonal',nonactiveOptionId:'inherent-impersonal'}).resultFrame;
 const id='vnc:ordered-voice-application',nav=o.getClassicalGrammarApplicationCapabilityNavigator(source),session=createConstructionSession({isSource:x=>x===source}),issue=x=>o.issueClassicalNahuatlVncContinuationBindingFrame(id,source,x),binding=issue({});
 const code=readFileSync(new URL('../ui/rendering/rendering.mjs',import.meta.url),'utf8'),extract=(name,next)=>code.slice(code.indexOf(`    function ${name}(`),code.indexOf(next,code.indexOf(`    function ${name}(`)));
 const presentation=Function(`${extract('getClassicalIssuedBindingChoicePresentation','    function readClassicalIssuedBindingSnapshot')}return getClassicalIssuedBindingChoicePresentation;`)()(binding);
 const scope=a.createIssuedBindingOperationScope({owner:o,source,operationId:id,ingressKind:'exact',navigator:nav,session,getIngress:()=>nav,reissue:issue,presentation}),snapshot=a.issueIssuedBindingOperationSnapshot(scope,binding,nav);session.stage({source,route:{operation:id},operationContract:snapshot,ready:false});
 const control={id:'classical-rule-logic-voice-layer-2',tagName:'SELECT',value:'',dataset:{},options:[{value:'tla-impersonal',disabled:false,hidden:false}],replaceChildren(){throw Error('legacy changed owner options');}},doc={getElementById:id=>id===control.id?control:null,createElement(){throw Error('legacy invented option');}},transaction={};
 const dependencies={ClassicalConstructionSession:session,ClassicalChoicePreflightTransaction:transaction,targetObject:{document:doc},findOwnerOperationControlChoice:protocol.findOwnerOperationControlChoice,readOwnerOperationControlValue:protocol.readOwnerOperationControlValue,isOwnerOperationChoiceAllowed:protocol.isOwnerOperationChoiceAllowed,captureIssuedBindingChoiceFrame:a.captureIssuedBindingChoiceFrame,readOwnerOperationControlIntent:protocol.readOwnerOperationControlIntent};
 const capture=Function(...Object.keys(dependencies),`${extract('captureClassicalIssuedOwnerChoiceIntent','    function captureClassicalOwnerRequestChoiceIntent')}return captureClassicalIssuedOwnerChoiceIntent;`)(...Object.values(dependencies));assert.deepEqual(capture(control,'tla-impersonal').selections.operations,['inherent-impersonal','tla-impersonal']);assert.equal(control.value,'');assert.equal(capture(control,'forged'),null);
 const reader=Function('ClassicalConstructionSession','ClassicalChoicePreflightTransaction',`${extract('getClassicalVncContinuationBindingSelections','    function getClassicalFormationResultBindingSelections')}return getClassicalVncContinuationBindingSelections;`)(session,transaction);assert.deepEqual(reader(binding).operations,['inherent-impersonal','tla-impersonal']);
 const fence=Function('ClassicalConstructionSession','findOwnerOperationControlChoice',`${extract('isClassicalRuleLogicControlOwnerProjected','    function applyClassicalRuleLogicSelectOptionAvailability')}return isClassicalRuleLogicControlOwnerProjected;`)(session,protocol.findOwnerOperationControlChoice);
 const legacy=Function('targetObject','isClassicalRuleLogicControlOwnerProjected',`${extract('syncClassicalVoiceLayerCascadeControl','    function syncClassicalRelationalNncSourceOwnerPrecedence')}return syncClassicalVoiceLayerCascadeControl;`)({document:doc},fence);legacy(control.id,null,'forged','keep');assert.equal(control.value,'');
});
test('finite target factory retains contextual coordinate and envelope decisions before blocked result withdrawal',()=>{
 const request={sourceStem:'chōca',verbClass:'A',sourceValence:'intransitive',subject:'1sg',mood:'indicative',tense:'present',requestedDerivation:'direct',requestedVoice:'active'};
 const good=o.evaluateClassicalNahuatlVncApplication(request);assert.equal(good.authorizationStatus,'authorized');const choices=good.choiceOptionProjection;assert(choices);assert(choices.mood.options.some(x=>x.optionId==='optative'));assert(choices.tense.options.some(x=>x.optionId==='imperfect'));assert.equal(choices.subject.selectedValue,'1sg');assert(choices.negative.options.some(x=>x.optionId===true));assert.deepEqual(choices.negative.requestPath,['sentenceOptions','negative']);
 const bad=o.evaluateClassicalNahuatlVncApplication({...request,mood:'optative'});assert.equal(bad.authorizationStatus,'blocked');assert.equal(bad.choiceOptionProjection.tense.authoredValue,'present');assert(bad.choiceOptionProjection.tense.options.some(x=>x.optionId==='nonpast'));assert(!bad.choiceOptionProjection.tense.options.some(x=>x.optionId==='present'));assert.equal(bad.resultFrame.selectedMachineryFrame,null);
 const tla=o.evaluateClassicalNahuatlVncApplication({...request,sourceStem:'caqui',verbClass:'B',sourceValence:'projective-nonhuman'}),source=tla.resultFrame.sourceMachineryFrame,decision=o.getClassicalNahuatlVncTlaFusionContinuationChoice(source);
 assert(decision);assert.equal(decision.analysis.sourceMachineryFrame,source);assert.equal(decision.targetValence,'intransitive');assert.deepEqual(tla.choiceOptionProjection.tlaFusion.options.map(x=>x.optionId),[false,true]);assert.equal(o.getClassicalNahuatlVncTlaFusionContinuationChoice({...source}),null);
 const fused=o.issueClassicalNahuatlVncContinuationBindingFrame('vnc:application',tla.resultFrame,{subject:'1sg',mood:'indicative',tense:'present',requestedDerivation:'direct',requestedVoice:'active',tlaFusion:true});assert.equal(fused.bindingStatus,'ready',fused.blockReason);const fusionOperation=fused.ownerPreflightResult.resultFrame.selectedMachineryFrame.operationFrame;assert.equal(fusionOperation.sourceMachineryFrame,source);assert.equal(fusionOperation.targetValence,decision.targetValence);

});
test('applicative participant options and actual transform share contextual person and reflexive restrictions',()=>{
 const source=o.evaluateClassicalNahuatlVncApplication({sourceStem:'chōca',verbClass:'A',sourceValence:'intransitive',subject:'1sg',mood:'indicative',tense:'present',requestedDerivation:'direct',requestedVoice:'active'}).resultFrame.sourceMachineryFrame;
 const inv=o.getClassicalNahuatlVncDerivationOptionInventory(source,{derivationType:'applicative'}),request={derivationType:'applicative',optionId:inv.options[0].optionId,targetSubject:'1sg',applicativeObjectKind:'specific-projective',applicativeObjectPerson:'1sg'};
 const rejected=o.deriveClassicalNahuatlVncDerivationOperationFrame(source,request);assert.equal(rejected.blockReason,'classical-vnc-applicative-coreferential-specific-object-must-be-reflexive');
 const domain=o.getClassicalNahuatlApplicativeParticipantChoiceDecision(source,request);assert.equal(domain.blockReason,rejected.blockReason);assert(!domain.objectPersons.includes('1sg'));assert(domain.objectPersons.includes('2sg'));assert(domain.objectKinds.includes('reflexive'));
 const fixed=o.deriveClassicalNahuatlVncDerivationOperationFrame(source,{...request,applicativeObjectKind:'reflexive'});assert.equal(fixed.authorizationStatus,'authorized');assert.equal(fixed.participantTransformFrame.applicativeChoiceDecision.objectKinds.includes('reflexive'),true);assert.equal(o.getClassicalNahuatlApplicativeParticipantChoiceDecision({...source},request),null);
 const direct=o.evaluateClassicalNahuatlVncApplication({sourceStem:'chōca',verbClass:'A',sourceValence:'intransitive',subject:'1sg',mood:'indicative',tense:'present',requestedDerivation:'direct',requestedVoice:'active'}).resultFrame;const bad=o.issueClassicalNahuatlVncContinuationBindingFrame('vnc:application',direct,{subject:'2sg',mood:'indicative',tense:'present',requestedDerivation:'applicative',requestedVoice:'active',derivationOptionId:inv.options[0].optionId,applicativeObjectKind:'nonspecific-human'});assert.equal(bad.bindingStatus,'rejected');assert.equal(bad.ownerChoiceOptionProjection.subject.authoredValue,'2sg');assert.equal(bad.ownerChoiceOptionProjection.subject.editable,true);assert.deepEqual(bad.ownerChoiceOptionProjection.subject.options.map(x=>x.optionId),['1sg']);const recovered=o.issueClassicalNahuatlVncContinuationBindingFrame('vnc:application',direct,{...bad.callerSelections,subject:'1sg'});assert.equal(recovered.bindingStatus,'ready',recovered.blockReason);assert.equal(recovered.ownerChoiceOptionProjection.subject.editable,false);
});
test('finite issued decision projects the same target and retained sentence layers across typed and exact ingress',()=>{
 const base=makeSource();
 for(const [source,kind] of [[base.sourceMachineryFrame,'typed'],[base,'exact']]){
  const id='vnc:application',nav=o.getClassicalGrammarApplicationCapabilityNavigator(source),session=createConstructionSession({isSource:x=>x===source}),issue=x=>kind==='typed'?o.issueClassicalGrammarTypedSourceOperationBindingFrame(nav,id,x):o.issueClassicalNahuatlVncContinuationBindingFrame(id,source,x),binding=issue({...selected,sentenceOptions:{negative:true}}),scope=a.createIssuedBindingOperationScope({owner:o,source,operationId:id,ingressKind:kind,navigator:nav,session,getIngress:()=>nav,reissue:issue}),snapshot=a.issueIssuedBindingOperationSnapshot(scope,binding,nav,null,{layers:{adverbialId:'l3-oc'}});
  assert.equal(snapshot.contract.ready,true,snapshot.contract.blockReason);assert.equal(projectOwnerOperationChoice(snapshot,'negative').selectedValue,true);assert(projectOwnerOperationChoice(snapshot,'adverbialId'));
  const packet=a.projectFiniteVncExecution(snapshot);assert(packet);assert.equal(packet.preparedSentence.host,packet.prepared.canonicalResult);assert.equal(packet.preparedLayers[0].host,packet.preparedSentence.prepared.canonicalResult);assert.equal(previewConstructionPacket(o,packet).canonicalResult,packet.preparedLayers[0].prepared.canonicalResult);assert.equal(executeConstructionPacket(o,packet).canonicalResult,packet.preparedLayers[0].prepared.canonicalResult);
  const bad=issue({...selected,mood:'optative',tense:'present'}),blocked=a.issueIssuedBindingOperationSnapshot(scope,bad,nav);assert.equal(blocked.contract.ready,false);assert.equal(a.projectFiniteVncExecution(blocked),null);assert(projectOwnerOperationChoice(blocked,'tense').options.some(x=>x.optionId==='nonpast'));
 }
});
test('finite native controls and derivation buttons admit the exact owner delta before legacy repaint',()=>{
 const source=makeSource(),id='vnc:application',nav=o.getClassicalGrammarApplicationCapabilityNavigator(source),session=createConstructionSession({isSource:x=>x===source}),issue=x=>o.issueClassicalNahuatlVncContinuationBindingFrame(id,source,x),binding=issue({...selected,negative:false});
 const code=readFileSync(new URL('../ui/rendering/rendering.mjs',import.meta.url),'utf8'),extract=(name,next)=>code.slice(code.indexOf(`    function ${name}(`),code.indexOf(next,code.indexOf(`    function ${name}(`)));
 const nuclear=Function(`${extract('getClassicalNuclearSentencePresentation','    const ClassicalNuclearSentenceScopes')}return getClassicalNuclearSentencePresentation;`)();
 const presentation=Function('getClassicalNuclearSentencePresentation',`${extract('getClassicalIssuedBindingChoicePresentation','    function readClassicalIssuedBindingSnapshot')}return getClassicalIssuedBindingChoicePresentation;`)(nuclear)(binding);
 assert.equal(presentation.choices.irregularStemChoice.controlId,'classical-rule-logic-irregular-alternative');assert.equal(presentation.choices.directionalIttaContraction.controlId,'classical-rule-logic-directional-contraction');
 const scope=a.createIssuedBindingOperationScope({owner:o,source,operationId:id,ingressKind:'exact',navigator:nav,session,getIngress:()=>nav,reissue:issue,presentation}),snapshot=a.issueIssuedBindingOperationSnapshot(scope,binding,nav);session.stage({source,route:{operation:id},operationContract:snapshot,ready:true});
 const control={id:'classical-rule-logic-polarity',tagName:'SELECT',value:'positive',dataset:{}},doc={getElementById:id=>id===control.id?control:null},transaction={};
 const dependencies={ClassicalConstructionSession:session,ClassicalChoicePreflightTransaction:transaction,targetObject:{document:doc},findOwnerOperationControlChoice:protocol.findOwnerOperationControlChoice,readOwnerOperationControlValue:protocol.readOwnerOperationControlValue,isOwnerOperationChoiceAllowed:protocol.isOwnerOperationChoiceAllowed,captureIssuedBindingChoiceFrame:a.captureIssuedBindingChoiceFrame,readOwnerOperationControlIntent:protocol.readOwnerOperationControlIntent};
 const capture=Function(...Object.keys(dependencies),`${extract('captureClassicalIssuedOwnerChoiceIntent','    function stageClassicalIssuedFiniteChoice')}return captureClassicalIssuedOwnerChoiceIntent;`)(...Object.values(dependencies));
 const delta=capture(control,'negative');assert.equal(control.value,'positive');assert.equal(delta.selections.sentenceOptions.negative,true);assert.equal(Object.hasOwn(delta.selections,'negative'),false);const next=issue(delta.selections);assert.equal(next.bindingStatus,'ready',next.blockReason);assert.equal(next.ownerPreflightResult.normalizedRequest.sentenceOptions.negative,true);assert.equal(capture(control,'invented'),null);
 control.id='classical-rule-logic-mood';control.value='indicative';const moodDelta=capture(control,'optative');assert(moodDelta);assert.equal(moodDelta.selections.mood,'optative');assert.equal(control.value,'indicative');
 const packet=a.projectFiniteVncExecution(snapshot);assert.equal(a.matchesIssuedBindingExecutionPacket(snapshot,{...packet,preparedLayers:[]}),false);
 const state=readFileSync(new URL('../ui/state.mjs',import.meta.url),'utf8'),stateExtract=(name,next)=>state.slice(state.indexOf(`    function ${name}(`),state.indexOf(next,state.indexOf(`    function ${name}(`)));
 const derivation={value:'direct',disabled:false,options:[{value:'direct',disabled:false,hidden:false},{value:'causative',disabled:false,hidden:false},{value:'applicative',disabled:true,hidden:false}],addEventListener(){}},calls=[],buttons=['direct','causative','applicative'].map(type=>({getAttribute:()=>type,classList:{toggle(){}},setAttribute(){},addEventListener(_type,fn){this.click=fn;}}));
 const target={document:{getElementById:()=>derivation,querySelectorAll:selector=>selector==='[data-derivation-type]'?buttons:[]},isClassicalRuleLogicControlOwnerProjected:()=>true,getClassicalConstructionPosition:()=>snapshot,dispatchClassicalConstructionChoice:(control,value)=>calls.push([control,value])};
 const update=Function('targetObject',`${stateExtract('updateDerivationTypeControl','    function initDerivationTypeControl')}return updateDerivationTypeControl;`)(target);update();assert.equal(buttons[1].disabled,false);assert.equal(buttons[2].disabled,true);
 const init=Function('targetObject','runCompositionAction','updateDerivationTypeControl',`${stateExtract('initDerivationTypeControl','    function getCalcTransitivityLabel')}return initDerivationTypeControl;`)(target,(_doc,_button,fn)=>fn(),update);init();buttons[1].click({});assert.deepEqual(calls,[[derivation,'causative']]);
});

test('specialized finite bindings retain their own envelope restriction through common preparation',()=>{
 const source=o.resolveClassicalNahuatlImperfectiveVncSourceFrame({enteredStem:'mo-ca',valence:'intransitive'}),nav=o.getClassicalGrammarApplicationCapabilityNavigator(source);
 const intent={subject:'1sg',subjectAnimacy:'animate',subjectHumanness:'human',mood:'indicative',tense:'present',requestedVoice:'active',requestedDerivation:'direct'};
 const issue=x=>o.issueClassicalGrammarTypedSourceOperationBindingFrame(nav,'vnc:application',x),binding=issue(intent),session=createConstructionSession({isSource:x=>x===source}),scope=a.createIssuedBindingOperationScope({owner:o,source,operationId:'vnc:application',ingressKind:'typed',navigator:nav,session,getIngress:()=>nav,reissue:issue});
 assert.equal(binding.bindingStatus,'ready',binding.blockReason);const snapshot=a.issueIssuedBindingOperationSnapshot(scope,binding,nav),negative=projectOwnerOperationChoice(snapshot,'negative');
 assert.deepEqual(negative.options.map(x=>x.optionId),[false]);assert.equal(negative.editable,false);
 const bad=issue({...intent,sentenceOptions:{negative:true}}),blocked=a.issueIssuedBindingOperationSnapshot(scope,bad,nav),recovery=projectOwnerOperationChoice(blocked,'negative');assert.equal(bad.bindingStatus,'rejected');assert.equal(recovery.authoredValue,true);assert.equal(recovery.editable,true);assert.deepEqual(recovery.options.map(x=>x.optionId),[false]);assert.equal(a.projectFiniteVncExecution(blocked),null);
 const corrected=issue(protocol.readOwnerOperationChoiceIntent(blocked,blocked.contract.authoredSelections,'negative',false));assert.equal(corrected.bindingStatus,'ready',corrected.blockReason);
 const packet=a.projectFiniteVncExecution(snapshot);assert.equal(previewConstructionPacket(o,packet).canonicalResult,packet.preparedSentence.prepared.canonicalResult);assert.equal(executeConstructionPacket(o,packet).canonicalResult,packet.preparedSentence.prepared.canonicalResult);
});

test('specialized finite declarations reject contradictions and offer correlated explicit recovery from the same participant owner',()=>{
 const source=o.resolveClassicalNahuatlImperfectiveVncSourceFrame({enteredStem:'mo-ca',valence:'intransitive'}),nav=o.getClassicalGrammarApplicationCapabilityNavigator(source),intent={subject:'1sg',subjectAnimacy:'nonanimate',subjectHumanness:'nonhuman',mood:'indicative',tense:'present',requestedVoice:'active',requestedDerivation:'direct'},issue=x=>o.issueClassicalGrammarTypedSourceOperationBindingFrame(nav,'vnc:application',x);
 const bad=issue(intent);assert.equal(bad.bindingStatus,'rejected');assert.equal(bad.callerSelections.subjectAnimacy,'nonanimate');
 const session=createConstructionSession({isSource:x=>x===source}),scope=a.createIssuedBindingOperationScope({owner:o,source,operationId:'vnc:application',ingressKind:'typed',navigator:nav,session,getIngress:()=>nav,reissue:issue}),snapshot=a.issueIssuedBindingOperationSnapshot(scope,bad,nav),field=projectOwnerOperationChoice(snapshot,'subject');
 const next=protocol.readOwnerOperationChoiceIntent(snapshot,snapshot.contract.authoredSelections,'subject','1sg');assert.equal(next.subjectAnimacy,'animate');assert.equal(next.subjectHumanness,'human');assert.equal(issue(next).bindingStatus,'ready');
 const common=protocol.readOwnerOperationChoiceIntent(snapshot,snapshot.contract.authoredSelections,'subject','3common');assert.equal(common.subjectAnimacy,'nonanimate');assert.equal(issue(common).bindingStatus,'ready');
 const animate=issue({...next,subject:'3sg'}),s=a.issueIssuedBindingOperationSnapshot(scope,animate,nav),animacy=projectOwnerOperationChoice(s,'subjectAnimacy');assert(animacy.options.some(x=>x.optionId==='nonanimate'));const nonanimate=protocol.readOwnerOperationChoiceIntent(s,s.contract.authoredSelections,'subjectAnimacy','nonanimate');assert.equal(nonanimate.subject,'3sg');assert.equal(nonanimate.subjectHumanness,'nonhuman');assert.equal(issue(nonanimate).bindingStatus,'ready');
});

test('generated typed choices keep descriptor-backed recovery and open inputs after required fields are satisfied',()=>{
 const code=readFileSync(new URL('../ui/rendering/rendering.mjs',import.meta.url),'utf8'),start=code.indexOf('    function getClassicalIssuedBindingInlineChoiceIds(');assert(start>=0);
 const fn=Function(`${code.slice(start,code.indexOf('\n    function ',start+20))}return getClassicalIssuedBindingInlineChoiceIds;`)();
 const offered=optionId=>({optionId,availabilityStatus:'available'}),projection={reading:{inputKind:'enum',applicable:true,editable:true,options:[offered('known')]},patientReferenceId:{inputKind:'text',applicable:true,editable:true,options:[]},fixed:{inputKind:'enum',applicable:true,editable:false,options:[offered('fact')]},absent:{inputKind:'enum',applicable:false,editable:true,options:[]},subject:{inputKind:'enum',applicable:true,editable:true,options:[offered('1sg')]}};
 assert.deepEqual(fn(projection,[],new Set(['subject'])),['reading','patientReferenceId']);
});

test('all five specialized finite issuers expose actual context, fixed recovery and the exact prepared target',()=>{
 const base={subject:'3sg',subjectAnimacy:'animate',subjectHumanness:'human',mood:'indicative',tense:'present'};
 const fixtures=[
  ['resolveClassicalNahuatlRestrictedContainingVncSourceFrame',{enteredStem:'itz',valence:'intransitive',sourceLexemeId:'cn-vnc-itz-motion-matrix'},{...base,embedStem:'hui'}],
  ['resolveClassicalNahuatlAnalyticalVncSourceFrame',{enteredStem:'chich-ī-ni',valence:'intransitive'},{...base,requestedDerivation:'causative',objectSelection:'specific-projective:2sg'}],
  ['resolveClassicalNahuatlImperfectiveVncSourceFrame',{enteredStem:'mo-ca',valence:'intransitive'},base],
  ['resolveClassicalNahuatlPreformedVncSourceFrame',{enteredStem:'cah-ca-h',valence:'intransitive'},base],
  ['resolveClassicalNahuatlNonactiveCarrierSourceFrame',{enteredStem:'nec-ō',valence:'intransitive'},{...base,requestedVoice:'passive',patientReferenceId:'patient'}],
 ];
 for(const [resolve,sourceRequest,intent]of fixtures){
  const source=o[resolve](sourceRequest);assert(source,resolve);const nav=o.getClassicalGrammarApplicationCapabilityNavigator(source),issue=x=>o.issueClassicalGrammarTypedSourceOperationBindingFrame(nav,'vnc:application',x),binding=issue(intent);assert.equal(binding.bindingStatus,'ready',`${resolve}: ${binding.blockReason}`);
  const session=createConstructionSession({isSource:x=>x===source}),scope=a.createIssuedBindingOperationScope({owner:o,source,operationId:'vnc:application',ingressKind:'typed',navigator:nav,session,getIngress:()=>nav,reissue:issue}),snapshot=a.issueIssuedBindingOperationSnapshot(scope,binding,nav),packet=a.projectFiniteVncExecution(snapshot);assert(packet,resolve);assert.equal(packet.prepared,o.prepareClassicalGrammarApplicationRequest(binding));assert.equal(packet.prepared.request.args[0],binding.ownerBindingFrame);
  const directBad=issue({...intent,subject:'1sg',subjectAnimacy:'nonanimate',subjectHumanness:'nonhuman'});assert.equal(directBad.bindingStatus,'rejected',resolve);assert.equal(directBad.callerSelections.subjectAnimacy,'nonanimate');
  const wrong=issue({...intent,requestedVoice:'forged'}),blocked=a.issueIssuedBindingOperationSnapshot(scope,wrong,nav),voice=projectOwnerOperationChoice(blocked,'requestedVoice');assert.equal(wrong.bindingStatus,'rejected');assert.equal(voice.authoredValue,'forged');assert.equal(voice.editable,true);const corrected=protocol.readOwnerOperationChoiceIntent(blocked,blocked.contract.authoredSelections,'requestedVoice',voice.options[0].optionId);assert.equal(issue(corrected).bindingStatus,'ready',resolve);
  if(source.sourceAnalysis?.containingFamily==='archaic-motion-matrix'){assert.deepEqual(binding.choiceOptionProjection.embedStem.options.map(x=>x.optionId),['hui']);for(const embedStem of ['itqui','huīca']){const unmet=issue({...intent,embedStem});assert.equal(unmet.bindingStatus,'rejected');assert.equal(unmet.blockReason,'restricted-containing-selection-not-licensed');assert.equal(o.prepareClassicalGrammarApplicationRequest(unmet),null);}}
  if(sourceRequest.enteredStem==='nec-ō')assert.equal(projectOwnerOperationChoice(snapshot,'patientReferenceId').inputKind,'text');
 }
 const source=o.resolveClassicalNahuatlImperfectiveVncSourceFrame({enteredStem:'mo-ca',valence:'intransitive'}),nav=o.getClassicalGrammarApplicationCapabilityNavigator(source),empty=o.issueClassicalGrammarTypedSourceOperationBindingFrame(nav,'vnc:application',{});const subject=empty.choiceOptionProjection.subject.options.find(x=>x.optionId==='3sg');assert.equal(subject.writeRequestValues.find(x=>x.path[0]==='subjectAnimacy').value,'','an unclaimed third-person reference is not invented');
});

test('tla fusion follows the exact huel–mati embed and applies assimilation once', () => {
 const coordinate = {subject: '1sg', mood: 'indicative', tense: 'present'};
 const parent = o.evaluateClassicalNahuatlVncApplication({
   ...coordinate,
   sourceStem: 'huel-mati', sourceSelectionKind: 'embed-matrix',
   sourceEmbedStem: 'huel', sourceMatrixStem: 'mati',
   verbClass: 'A', sourceValence: 'projective-nonhuman',
 });
 assert.equal(parent.authorizationStatus, 'authorized', parent.blockReason);
 const selection = {...coordinate, requestedDerivation: 'direct', requestedVoice: 'active', tlaFusion: true};
 const binding = o.issueClassicalNahuatlVncContinuationBindingFrame('vnc:application', parent.resultFrame, selection);
 assert.equal(binding.bindingStatus, 'ready', binding.blockReason);
 const receipt = o.executeClassicalGrammarApplicationRequest({operationId: 'vnc:application', args: binding.executionArgs});
 assert.equal(receipt.authorizationStatus, 'authorized', receipt.blockReason);
 const result = receipt.canonicalResult.resultFrame;
 assert.equal(result.surfaceRealization, 'nihuellamati');
 assert.equal(result.formulaRealization, '#ni-0(huel-la-mati)0+0-0#');
 assert.ok(result.selectedMachineryFrame.operationFrame.sourceMachineryFrame === parent.resultFrame.sourceMachineryFrame);
 const copied = o.issueClassicalNahuatlVncContinuationBindingFrame('vnc:application', {...parent.resultFrame}, selection);
 assert.notEqual(copied?.bindingStatus, 'ready');
});
