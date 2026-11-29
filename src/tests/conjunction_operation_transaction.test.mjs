import {exportClassicalResultReloadRecipe as save,replayClassicalResultReloadRecipe as replay} from "../application/classical/result_reload.mjs";
import test from 'node:test';
import assert from 'node:assert/strict';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';
import {createConstructionSession} from '../ui/composition/construction_session.mjs';
import * as a from '../ui/composition/clause_operation_transaction.mjs';
const r=(await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}})).runtimeObject;
const noun=stem=>{const s=r.buildClassicalNahuatlOrdinaryNncSourceFrame({stem,sourceClass:'zero'});return r.executeClassicalGrammarApplicationRequest({operationId:'nnc:ordinary',args:[s,r.buildClassicalNahuatlOrdinaryNncOperationFrame(s,{subject:'3sg',state:'absolutive'})]}).canonicalResult;};
const left=noun('canāhuac'),right=noun('chicāhuac');
const cases=[
 {relation:'conjunction',coordinationRelation:'unmarked',coordinationType:'additive',clauseLevel:'principal',polarity:'positive',leftContext:'present',rightwardModifier:'none',modifierAdjunctor:'none',sharedModifierScope:'none',sharedModifier:'none',adjoinedFunction:'none',boundaryPunctuation:'none'},
 {relation:'correlative-conjunction',correlationType:'standard',correlativePattern:'ahzo-ahzo'},
 {relation:'lexical-conjunction',lexicalType:'lord-and-master',adjunctorDistribution:'none',stateRealization:'conjoined-stems'},
 {relation:'parallel-structure',parallelType:'rephrasive',rephraseAxis:'none',appositiveType:'none',boundaryPunctuation:'none'},
 {relation:'sentence-sequence',boundaryPunctuation:'semicolon'}];
for(const selections of cases)test(`${selections.relation} exact owner inputs and explicit session Make`,()=>{
 const c=r.createClassicalClauseRelationController();c.captureCurrentResult('principal',left);c.captureCurrentResult('adjoined',right);
 let s=a.issueClauseOperationSnapshot(c,selections,left);assert.ok(s);assert.equal(s.contract.authorizationStatus,'authorized',s.contract.blockReason);assert.equal(s.kind,'conjunction-operation-contract');
 const old=s;let x=a.transitionClauseOperationSnapshot(s,{type:'clear-capture',role:'adjoined'},s.contract.currentChoiceFrame);assert.equal(x.authorizationStatus,'authorized');s=x.snapshot;assert.equal(s.contract.authorizationStatus,'blocked');assert.equal(a.isCurrentClauseOperationSnapshot(old),false);
 assert.equal(a.transitionClauseOperationSnapshot(s,{type:'capture',role:'adjoined',result:{...right}},s.contract.currentChoiceFrame).authorizationStatus,'blocked');
 x=a.transitionClauseOperationSnapshot(s,{type:'capture',role:'adjoined',result:right},s.contract.currentChoiceFrame);s=x.snapshot;assert.equal(s.contract.authorizationStatus,'authorized');
 const session=createConstructionSession({isSource:x=>[left,right].includes(x),isResult:x=>r.isClassicalNahuatlClauseConjunctionResultFrame(x),execute:p=>c.compose(p.selections),present:()=>true});
 session.stage({source:left,route:{operation:'clause:composition'},slots:s.captures,choices:s.selections,operationContract:s,ready:true,execution:{selections:s.selections}});assert.equal(session.position.accepted.result,null);assert.equal(session.make(session.position.revision),true);const made=session.position.accepted.result;
 assert.equal(r.getClassicalNahuatlSupplementationClauseSourceFrame(made.conjuncts[0].envelope),left);assert.equal(r.getClassicalNahuatlSupplementationClauseSourceFrame(made.conjuncts[1].envelope),right);
 const reopened=replay(r,save(r,{result:made}))?.result;
 assert.ok(reopened,made.operationKind);
 assert.equal(reopened.surfaceRealization,made.surfaceRealization);
 assert.equal(reopened.formulaRealization,made.formulaRealization);
 if(selections.relation==='lexical-conjunction')assert.equal(made.relationFrame.lexicalInterpretationIndependentlyValidated,false);
});

test('genuine current conjunction owner prepares a principal replacement; copied and stale frames cannot',()=>{
 const c=r.createClassicalClauseRelationController(),selections=cases[0];c.captureCurrentResult('principal',left);c.captureCurrentResult('adjoined',right);let s=a.issueClauseOperationSnapshot(c,selections,left);const priorFrame=s.contract.currentChoiceFrame;
 const owner=r.issueClassicalClauseRelationBindingFrame('clause:composition',left,['principal']);const id=owner.bindingChoices.find(x=>x.relation==='conjunction'&&x.captureRole==='principal').id;
 s=a.transitionClauseOperationSnapshot(s,{type:'clear-capture',role:'principal'},s.contract.currentChoiceFrame).snapshot;
 const prepare=(result,frame=s.contract.currentChoiceFrame)=>c.prepareConjunctionAnchorReplacement(owner,id,'principal',result,s.selections,frame);
 assert.equal(prepare({...right}),null);assert.equal(prepare(right,{...s.contract.currentChoiceFrame}),null);assert.equal(prepare(right,priorFrame),null);assert.equal(c.getCapturedCanonicalResult('principal'),null);assert.equal(c.getCapturedCanonicalResult('adjoined'),right);assert.ok(prepare(right));
});

test('actual production choice handler publishes conjunction session without writing legacy intent',async()=>{
 const {readFileSync}=await import('node:fs'),{default:vm}=await import('node:vm');const code=readFileSync(new URL('../ui/rendering/rendering.mjs',import.meta.url),'utf8');
 for(const [i,selections]of cases.entries()){
 const c=r.createClassicalClauseRelationController();c.captureCurrentResult('principal',left);c.captureCurrentResult('adjoined',right);const snapshot=a.issueClauseOperationSnapshot(c,selections,left);
 const session=createConstructionSession({isSource:x=>[left,right].includes(x),isResult:()=>false});const proposal=s=>({source:left,route:{operation:'clause:composition'},slots:s.captures,choices:s.selections,operationContract:s,ready:false});session.stage(proposal(snapshot));
 const ctx=vm.createContext({issueComparisonOperationSnapshot:a.issueClauseOperationSnapshot,isCurrentComparisonOperationSnapshot:a.isCurrentClauseOperationSnapshot,readComparisonOperationSelections:a.readClauseOperationSelections,transitionComparisonOperationSnapshot:a.transitionClauseOperationSnapshot,ClassicalConstructionSession:session,ClassicalClauseRelationSelections:selections,ClassicalComparisonTransitionDraft:null,ActiveClassicalGrammarCapabilityNavigator:{exactSource:left},ClassicalPositionExecuting:false,ClassicalPositionStaging:false,ActiveClassicalClauseRelationResult:null,ClassicalClauseRelationStatusMessage:'',getClassicalClauseRelationControllerForRendering:()=>c,refreshClassicalClauseRelationWorkflow:()=>session.stage(proposal(ctx.ClassicalComparisonTransitionDraft||session.position.operationContract))});
 for(const name of ['getClassicalComparisonOperationSnapshot','readClassicalClauseSelections','readClassicalClauseContract','applyClassicalComparisonChoiceIntent']){const start=code.indexOf(`    function ${name}(`);vm.runInContext(code.slice(start,code.indexOf('\n    function ',start+20)),ctx);}
 const [key,value]=[['coordinationType','alternative'],['correlativePattern','ahmo-no-ahmo-no'],['stateRealization','compound-handoff'],['parallelType','progressive']][i];
 ctx.applyClassicalComparisonChoiceIntent(c,{type:'set-choice',key,value},snapshot.contract.currentChoiceFrame);assert.equal(ctx.ClassicalClauseRelationSelections,selections);assert.equal(session.position.operationContract.selections[key],value);assert.equal(ctx.readClassicalClauseContract(c),session.position.operationContract.contract);assert.equal(session.position.accepted.result,null);
 const fresh={relation:'conjunction',coordinationRelation:'marked',clauseLevel:'principal'};ctx.ClassicalClauseRelationSelections=fresh;assert.equal(ctx.readClassicalClauseSelections(),fresh,'explicit auh ingress wins');
 }
});

test('actual operation departure and relation ingress separate comparison, conjunction and complement ingress',async()=>{
 const left=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:application',args:[{sourceStem:'chīhua',verbClass:'A',sourceValence:'specific-projective',subject:'1sg',objectKind:'specific-projective',objectPerson:'3sg',requestedDerivation:'direct',requestedVoice:'active',mood:'indicative',tense:'present'}]}).canonicalResult;assert.ok(left);
 const {readFileSync}=await import('node:fs'),{default:vm}=await import('node:vm');const code=readFileSync(new URL('../ui/rendering/rendering.mjs',import.meta.url),'utf8');
 const c=r.createClassicalClauseRelationController();c.captureCurrentResult('principal',left);c.captureCurrentResult('adjoined',right);const legacy=cases[0],snapshot=a.issueClauseOperationSnapshot(c,legacy,left),session=createConstructionSession({isSource:x=>[left,right].includes(x)});session.stage({source:left,operationContract:snapshot});
 const owner=r.issueClassicalClauseRelationBindingFrame('clause:composition',left,['principal']);const complement=owner.bindingChoices.find(x=>x.relation.endsWith('complement')&&x.captureRole==='principal');assert.ok(complement);
 const ctx=vm.createContext({issueComparisonOperationSnapshot:a.issueClauseOperationSnapshot,isCurrentComparisonOperationSnapshot:a.isCurrentClauseOperationSnapshot,readComparisonOperationSelections:a.readClauseOperationSelections,ClassicalConstructionSession:session,ClassicalClauseRelationSelections:legacy,ClassicalComparisonTransitionDraft:null,ActiveClassicalGrammarCapabilityNavigator:{exactSource:left},ClassicalPositionExecuting:false,ClassicalPositionStaging:false,ActiveClassicalGrammarResultSourceCapture:null,PendingClassicalOrdinaryGrammarBinding:null,getActiveClassicalCapabilityApplicationResult:()=>({canonicalResult:left}),updateClassicalNativeApplyOperationState:()=>null,ActiveClassicalGrammarResultBinding:{family:'clause-relation',operationId:'clause:composition',exactResult:left,ownerBindingFrame:owner,selectedBindingId:'conjunction:principal',bindingIds:owner.bindingIds},targetObject:{...r,document:{getElementById:()=>null}},CLASSICAL_CLAUSE_RELATION_DECISION_KEYS:{relation:'relation'},CLASSICAL_CLAUSE_RELATION_DECISION_LABELS:{},ActiveClassicalSentenceConjunctorSource:null,ActiveClassicalSentenceRelationalEntry:null,ActiveClassicalClauseRelationMarkerResult:null,ActiveClassicalClauseRelationMarkerOptionId:'',ActiveClassicalClauseRelationResult:null,ClassicalExplicitClauseRelationIntent:'',ClassicalClauseRelationStatusMessage:'',getClassicalClauseRelationControllerForRendering:()=>c,enterClassicalGrammarResultBindingChoice:()=>true,refreshClassicalClauseRelationWorkflow(){}});
 for(const name of ['getClassicalComparisonOperationSnapshot','readClassicalClauseSelections','syncClassicalCapabilityApplyOperationState','setClassicalClauseRelationDecision']){const start=code.indexOf(`    function ${name}(`);vm.runInContext(code.slice(start,code.indexOf('\n    function ',start+20)),ctx);}
 ctx.syncClassicalCapabilityApplyOperationState({value:'clause:comparison'});assert.notEqual(ctx.ClassicalClauseRelationSelections,legacy);assert.equal(ctx.ClassicalClauseRelationSelections.coordinationType,'additive');assert.equal(ctx.getClassicalComparisonOperationSnapshot(),null);
 ctx.ClassicalClauseRelationSelections=legacy;assert.equal(ctx.setClassicalClauseRelationDecision('relation',complement.relation),true);const next=ctx.ClassicalClauseRelationSelections;assert.equal(next.relation,complement.relation);assert.equal(ctx.getClassicalComparisonOperationSnapshot(),null);ctx.syncClassicalCapabilityApplyOperationState({value:'clause:composition'});assert.equal(ctx.ClassicalClauseRelationSelections,next);assert.equal(a.issueClauseOperationSnapshot(c,next,left).kind,'complement-operation-contract');
 assert.equal(ctx.setClassicalClauseRelationDecision('relation','conjunction'),true);assert.equal(ctx.ClassicalClauseRelationSelections.relation,'conjunction');assert.notEqual(ctx.ClassicalClauseRelationSelections,legacy);assert.ok(a.issueClauseOperationSnapshot(c,ctx.ClassicalClauseRelationSelections,left));
 const comparison={relation:'comparison',comparisonRoute:'equality-ihuan'};session.stage({source:left,operationContract:a.issueClauseOperationSnapshot(c,comparison,left)});ctx.ClassicalClauseRelationSelections=comparison;ctx.syncClassicalCapabilityApplyOperationState({value:'clause:composition'});assert.notEqual(ctx.ClassicalClauseRelationSelections,comparison);assert.equal(ctx.ClassicalClauseRelationSelections.comparisonRoute,'equality-ihuan');
});

test('actual saved required-slot supply and principal replacement keep owner source and fresh session exact',async()=>{
 const {readFileSync}=await import('node:fs'),{default:vm}=await import('node:vm');const code=readFileSync(new URL('../ui/rendering/rendering.mjs',import.meta.url),'utf8');const replacement=noun('tomāhuac');
 const c=r.createClassicalClauseRelationController();c.captureCurrentResult('principal',left);const selections=cases[0],snapshot=a.issueClauseOperationSnapshot(c,selections,left);
 const owner=r.issueClassicalClauseRelationBindingFrame('clause:composition',left,['principal']),binding={family:'clause-relation',operationId:'clause:composition',exactResult:left,ownerBindingFrame:owner,bindingIds:owner.bindingIds,selectedBindingId:'conjunction:principal',requiredResultRoles:['adjoined']};
 const session=createConstructionSession({isSource:x=>[left,right,replacement].includes(x),isResult:()=>false});session.stage({source:left,route:{operation:'clause:composition'},operationContract:snapshot,ready:false});
 const ctx=vm.createContext({issueComparisonOperationSnapshot:a.issueClauseOperationSnapshot,isCurrentComparisonOperationSnapshot:a.isCurrentClauseOperationSnapshot,readComparisonOperationSelections:a.readClauseOperationSelections,ActiveClassicalGrammarResultBinding:binding,ActiveClassicalGrammarResultSourceCapture:null,issueClassicalClauseRelationCurrentDiscourseSourceContextFrame:()=>null,ClassicalClauseRelationStatusMessage:'',syncClassicalContinuationTarget(){},syncClassicalGrammarWorkspaceHistory(){},targetObject:{...r,document:{getElementById:()=>null}},ActiveClassicalGrammarCapabilityNavigator:r.getClassicalGrammarApplicationCapabilityNavigator(left),ClassicalConstructionSession:session,ClassicalComparisonTransitionDraft:null,ClassicalClauseRelationSelections:selections,getClassicalClauseRelationControllerForRendering:()=>c,getClassicalResultEditProposal:()=>null,PendingClassicalOrdinaryGrammarBinding:null,PendingClassicalResultEdit:null,getActiveClassicalGrammarTypedSourceOperationBinding:()=>null,syncClassicalPositionFixedChoices(){},ClassicalPositionSources:new WeakSet(),getConstructionLayerReadiness:()=>({ready:true}),hasCurrentClauseProjection:()=>false,getClassicalOwnerIssuedResultProjection:x=>({canonicalResult:x}),getClassicalMissingSourceSlots:()=>[],ClassicalWritingSourceMode:false,freezeConstructionData:x=>x});
 // This fixture only supplies a clause snapshot. Other Source families have no input here.
 for(const family of ['ParticleOperation','PersonalName','Denominal','PlaceGentilic','VerbalDerivation','DerivedFormation','NominalOperation','IssuedBinding']){
  ctx[`readClassical${family}Snapshot`]=()=>null;
 }
 Object.assign(ctx,{
  isFinalSourceOperation:()=>false,
  isParticleOperation:()=>false,
  isDerivedFormationOperation:()=>false,
  getOwnerOperationDecisionControls:()=>[],
 });
 ctx.getActiveClassicalGrammarResultBinding=()=>ctx.ActiveClassicalGrammarResultBinding;
 ctx.enterClassicalGrammarResultBindingChoice=(id,options)=>{assert.equal(options.allowExecution,false);return c.applyBindingFrame(ctx.ActiveClassicalGrammarResultBinding.ownerBindingFrame,id).authorizationStatus==='authorized';};
 for(const name of ['getClassicalComparisonOperationSnapshot','readClassicalClauseSelections','readClassicalClauseContract','readClassicalConstructionProposal','canClassicalSavedResultFillBinding','supplyClassicalGrammarWorkspaceResultToBinding']){const start=code.indexOf(`    function ${name}(`);vm.runInContext(code.slice(start,code.indexOf('\n    function ',start+20)),ctx);}
 ctx.syncClassicalCapabilityApplyOperationState=()=>session.stage(ctx.readClassicalConstructionProposal({operationId:'clause:composition',ready:false}));
 assert.equal(ctx.canClassicalSavedResultFillBinding(binding,right),true);assert.equal(ctx.supplyClassicalGrammarWorkspaceResultToBinding({canonicalResult:right}),true);assert.equal(c.getCapturedCanonicalResult('adjoined'),right);assert.equal(ctx.getClassicalComparisonOperationSnapshot().source,left);
 const fresh=ctx.getClassicalComparisonOperationSnapshot(),missing=a.transitionClauseOperationSnapshot(fresh,{type:'clear-capture',role:'principal'},fresh.contract.currentChoiceFrame).snapshot;session.stage({source:left,route:{operation:'clause:composition'},operationContract:missing,ready:false});ctx.ActiveClassicalGrammarResultBinding={...ctx.ActiveClassicalGrammarResultBinding,requiredResultRoles:['principal']};
 assert.equal(ctx.canClassicalSavedResultFillBinding(ctx.ActiveClassicalGrammarResultBinding,{...replacement}),false);assert.equal(ctx.canClassicalSavedResultFillBinding(ctx.ActiveClassicalGrammarResultBinding,replacement),true);
 assert.equal(ctx.supplyClassicalGrammarWorkspaceResultToBinding({canonicalResult:replacement}),true);const final=ctx.getClassicalComparisonOperationSnapshot();assert.ok(a.isCurrentClauseOperationSnapshot(final));assert.equal(final.source,replacement);assert.equal(ctx.ActiveClassicalGrammarCapabilityNavigator.exactResult,replacement);assert.equal(ctx.ActiveClassicalGrammarResultBinding.exactResult,replacement);assert.equal(final.selections.coordinationType,'additive');assert.equal(c.getCapturedCanonicalResult('adjoined'),right);assert.equal(ctx.ClassicalComparisonTransitionDraft,null);assert.equal(session.position.accepted.result,null);
});

test('dispatcher preserves comparison authority and rejects incompatible complement principal',()=>{
 const c=r.createClassicalClauseRelationController();c.captureCurrentResult('principal',left);c.captureCurrentResult('adjoined',right);const selections={relation:'comparison',comparisonRoute:'equality-ihuan',icRelation:'no'},s=a.issueClauseOperationSnapshot(c,selections,left);assert.equal(s.kind,'comparison-operation-contract');assert.ok(a.isCurrentClauseOperationSnapshot(s));assert.equal(a.readClauseOperationSelections(s,selections,left),s.selections);const next=a.transitionClauseOperationSnapshot(s,{type:'set-choice',key:'sentenceType',value:'interrogative'},s.contract.currentChoiceFrame);assert.equal(next.authorizationStatus,'authorized');assert.equal(next.snapshot.selections.sentenceType,'interrogative');assert.equal(a.issueClauseOperationSnapshot(c,{relation:'object-complement'},left),null);
});
