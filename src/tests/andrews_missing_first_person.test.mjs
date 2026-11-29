import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';
const {runtimeObject:r}=await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}});
const v=(sourceStem,subject='1sg',extra={})=>{
 const made=r.executeClassicalGrammarApplicationRequest({operationId:'vnc:application',args:[{sourceStem,verbClass:sourceStem==='mati'?'B':'A',sourceValence:'intransitive',subject,mood:'indicative',tense:'present',...extra}]});
 assert.equal(made.authorizationStatus,'authorized',made.blockReason);return made.canonicalResult;
};
const conjunction={relation:'conjunction',coordinationRelation:'unmarked',coordinationType:'additive',clauseLevel:'principal',polarity:'positive',leftContext:'present',rightwardModifier:'none',modifierAdjunctor:'none',sharedModifierScope:'none',sharedModifier:'none',adjoinedFunction:'none'};
const supplement={relation:'supplementation',supplementationReferenceMode:'shared',supplementationHeadRole:'subject',supplementationContactRole:'subject',supplementationOrder:'principal-first'};
const controller=(a,b)=>{const c=r.createClassicalClauseRelationController();c.captureCurrentResult('principal',a);c.captureCurrentResult('adjoined',b);return c;};
const neutralSequence = (left, right) => {
 const conjuncts = [left, right].map((result, index) =>
  r.isClassicalNahuatlClauseConjunctionResultFrame(result) ? result
   : r.buildClassicalNahuatlClauseCompositionSourceFrame(result, {referenceId: `sequence-${index}`}));
 const request = {operationKind: 'sentence-sequence', conjuncts, options: {boundaryPunctuation: 'comma'}};
 const sequence = r.evaluateClassicalNahuatlClauseConjunction(request);
 assert.equal(sequence.authorizationStatus, 'authorized', sequence.blockReason);
 assert.equal(sequence.kind, 'classical-nahuatl-sentence-sequence-result-frame');
 assert.equal(r.isClassicalNahuatlClauseConjunctionResultFrame(sequence), true);
 assert.equal(r.isClassicalNahuatlClauseConjunctionResultFrame({...sequence}), false);
 assert.equal(Object.hasOwn(sequence, 'balancedRelation'), false);
 assert.equal(sequence.leastCommonMultiple.selectedValues['balanced-rank'], undefined);
 const source = node => node.envelope ? r.getClassicalNahuatlSupplementationClauseSourceFrame(node.envelope) : node;
 assert.equal(source(sequence.conjuncts[0]), left);
 assert.equal(source(sequence.conjuncts[1]), right);
 assert.notEqual(r.evaluateClassicalNahuatlClauseConjunction({...request, options: {}}).authorizationStatus, 'authorized');
 return sequence.surfaceRealization;
};
test('57.6 conjunction offers optional later first-person silence while retaining its first-person source',()=>{
 const first=v('cuīca'),later=v('mati'),c=controller(first,later);
 const d=c.buildDecisionContract({...conjunction,contextualSilentFirstPerson:'absent'});
 assert.deepEqual(d.decisions.find(x=>x.id==='contextual-silent-first-person')?.values,['absent','present']);
 for(const [mark,surface] of [['unmarked','Nicuīca mati.'],['marked','Nicuīca auh mati.']]){
  const made=c.compose({...conjunction,coordinationRelation:mark,contextualSilentFirstPerson:'present'});
  assert.equal(made.authorizationStatus,'authorized',made.blockReason);assert.equal(made.canonicalResult.surfaceRealization,surface);
  assert.match(made.canonicalResult.formulaRealization,/#0-0\(mati\)/u);
  const projection=made.canonicalResult.contextualFirstPersonProjections[1];
  assert.equal(projection.contextualTypedSlotFrame.slots.subject.pers1,'0');
  assert.equal(projection.sourceTypedSlotFrame.slots.subject.pers1,'ni');
  assert.equal(made.canonicalResult.conjuncts[1].subject.features.person,'1');
 }
 assert.equal(c.getCapturedCanonicalResult('adjoined'),later);
 assert.equal(c.compose({...conjunction,contextualSilentFirstPerson:'absent'}).canonicalResult.surfaceRealization,'Nicuīca nimati.');
});
test('57.6 nominalized-VNC priest supplement retains person one when its pers1 becomes silent',()=>{
 const future=v('maca','1pl',{sourceValence:'projective-nonhuman',objectKind:'nonspecific-nonhuman',tense:'future'});
 const made=r.executeClassicalGrammarApplicationRequest({operationId:'nnc:deverbal-construction',args:[{constructionKind:'predicate-nominalization',nominalizationKind:'future-agentive',canonicalVncResult:future,subject:'1pl',state:'absolutive',humanness:'human',animacy:'animate',numberConnector:'qui'}]});
 assert.equal(made.authorizationStatus,'authorized',made.blockReason);const priest=made.canonicalResult,c=controller(v('cuīca','1pl'),priest);
 const d=c.buildDecisionContract({...supplement,contextualSilentFirstPerson:'present'});
 assert.deepEqual(d.decisions.find(x=>x.id==='contextual-silent-first-person')?.values,['absent','present']);
 const result=c.compose({...supplement,contextualSilentFirstPerson:'present'});
 assert.equal(result.authorizationStatus,'authorized',result.blockReason);assert.equal(result.canonicalResult.surfaceRealization,'Ticuīcah tlamacazqueh.');
 assert.equal(result.canonicalResult.supplementClause.subject.features.person,'1');
 const f=result.canonicalResult.operationFrames.find(x=>x.kind==='classical-nahuatl-contextual-silent-first-person-frame');
 assert.equal(f.contextualProjection.sourceTypedSlotFrame.slots.subject.pers1,'ti');
 assert.equal(f.contextualProjection.contextualTypedSlotFrame.slots.subject.pers1,'0');
 assert.equal(r.isClassicalNahuatlContextualFirstPersonNncSlotFrame(f.contextualProjection.contextualTypedSlotFrame),true);
 assert.equal(r.isClassicalNahuatlContextualFirstPersonNncSlotFrame({...f.contextualProjection.contextualTypedSlotFrame}),false);
 assert.equal(r.buildClassicalNahuatlNncSentenceSurfaceFrame(structuredClone(f.contextualProjection.contextualTypedSlotFrame),{sentenceType:'assertion',polarity:'positive'}).authorizationStatus,'blocked');
 assert.equal(c.getCapturedCanonicalResult('adjoined'),priest);
 assert.equal(c.compose({...supplement,contextualSilentFirstPerson:'absent'}).canonicalResult.surfaceRealization,'Ticuīcah titlamacazqueh.');
});
test('57.6 silence rejects mismatched persons or groups and independent nonreflexive requests',()=>{
 for(const later of [v('mati','3sg'),v('mati','1pl')]){
  const result=controller(v('cuīca'),later).compose({...conjunction,contextualSilentFirstPerson:'present'});
  assert.equal(result.authorizationStatus,'blocked');
 }
 const c=controller(v('mati'),v('cuīca'));
 assert.equal(c.compose({relation:'contextual-first-person-realization',contextualSilentFirstPerson:'present'}).authorizationStatus,'blocked');
});

test('concatenated first-person owner rejects copied envelopes and distinct first-plural referents',()=>{
 const a=r.buildClassicalNahuatlSupplementationClauseEnvelope(v('cuīca','1pl'),{referenceId:'group-a'});
 const b=r.buildClassicalNahuatlSupplementationClauseEnvelope(v('mati','1pl'),{referenceId:'group-b'});
 assert.equal(r.buildClassicalNahuatlConcatenatedFirstPersonProjection(a,b),null);
 assert.equal(r.buildClassicalNahuatlConcatenatedFirstPersonProjection({...a},b),null);
 assert.equal(r.buildClassicalNahuatlConcatenatedFirstPersonProjection(a,{...b,subject:a.subject}),null);
});

test('the existing distinctive reflexive standalone silence remains available',()=>{
 for(const subject of ['1sg','1pl']){
  const source=v('mati',subject,{sourceValence:'mainline-reflexive',objectKind:'reflexive'});
  const principalClause=r.buildClassicalNahuatlSupplementationClauseEnvelope(source,{referenceId:'speaker'});
  const made=r.evaluateClassicalNahuatlSupplementationOperation({operationKind:'contextual-first-person-realization',principalClause,options:{contextualSilentFirstPerson:true}});
  assert.equal(made.authorizationStatus,'authorized',made.blockReason);
  assert.equal(made.principalClause.subject.features.person,'1');
 }
});

test('57.6 three first-singular predicates retain both reflexives under contextual silence',()=>{
 const first=v('xoco-hcihui','1sg',{verbClass:'B',objectKind:'none'});
 const reflexive={sourceValence:'mainline-reflexive',objectKind:'reflexive'};
 const salivate=v('iztlac-mēya','1sg',{...reflexive,verbClass:'B',sourceInitialISelection:'supportive'});
 const sour=v('xoco-liā','1sg',{...reflexive,verbClass:'C'});
 assert.equal(salivate.resultFrame.formulaRealization,'#ni-0+n-o(ztlac-mēya)0+0-0#');
 const c=controller(first,salivate);
 assert.equal(c.captureCurrentResult('dependent',sour).authorizationStatus,'authorized');
 const choices={...conjunction,boundaryPunctuation:'comma',contextualSilentFirstPerson:'present'};
 const preview=c.buildDecisionContract(choices);
 assert.equal(preview.authorizationStatus,'authorized',preview.blockReason);
 assert.equal(r.isClassicalGrammarApplicationResult(preview),false);
 const result=c.compose(choices);
 assert.equal(result.authorizationStatus,'authorized',result.blockReason);
 assert.equal(result.presentation.surface,'Nixocohcihui, noztlacmēya, noxocolia.');
 assert.match(result.presentation.formula,/#0-0\+n-o\(ztlac-mēya\).*#0-0\+n-o\(xoco-lia\)/u);
 const projections=result.canonicalResult.contextualFirstPersonProjections;
 for (const index of [1,2]) {
  assert.equal(projections[index].sourceTypedSlotFrame.slots.subject.pers1,'ni');
  assert.equal(projections[index].contextualTypedSlotFrame.slots.subject.pers1,'0');
  assert.equal(result.canonicalResult.conjuncts[index].subject.features.person,'1');
 }
 assert.equal(c.compose({...choices,contextualSilentFirstPerson:'absent'}).presentation.surface,'Nixocohcihui, ninoztlacmēya, ninoxocolia.');
 const incompatible=v('iztlac-mēya','3sg',{...reflexive,verbClass:'B',sourceInitialISelection:'supportive'});
 assert.equal(controller(first,incompatible).compose(choices).authorizationStatus,'blocked');
 const canvas=readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md',import.meta.url),'utf8');
 assert.ok(canvas.includes(result.presentation.surface));
});

test('57.6 contest retains silent first plural and forms its independent question',()=>{
 const first=v('ne-hui-huī','1pl',{mood:'optative',tense:'nonpast',objectKind:'none'});
 const later=v('mati','1pl',{sourceValence:'projective-nonhuman',objectKind:'nonspecific-nonhuman',tense:'future'});
 const c=controller(first,later);
 const selections={...conjunction,contextualSilentFirstPerson:'present'};
 const preview=c.buildDecisionContract(selections);
 assert.equal(preview.authorizationStatus,'authorized',preview.blockReason);
 assert.equal(r.isClassicalGrammarApplicationResult(preview),false);
 const silent=c.compose(selections);
 assert.equal(silent.authorizationStatus,'authorized',silent.blockReason);
 assert.equal(silent.presentation.surface,'Tinehuihuīcān tlamatizqueh.');
 assert.equal(silent.presentation.formula,'#ti-0(ne-hui-huī)0+c-ān# + #0-0+tla(mati)z+qu-eh#');
 const projection=silent.canonicalResult.contextualFirstPersonProjections[1];
 assert.equal(projection.sourceTypedSlotFrame.slots.subject.pers1,'ti');
 assert.equal(projection.contextualTypedSlotFrame.slots.subject.pers1,'0');
 assert.equal(silent.canonicalResult.conjuncts[1].subject.features.person,'1');
 assert.equal(c.compose({...selections,contextualSilentFirstPerson:'absent'}).presentation.surface,'Tinehuihuīcān titlamatizqueh.');
 const make=(operationId,...args)=>{
   const x=r.executeClassicalGrammarApplicationRequest({operationId,args});
   assert.equal(x.authorizationStatus,'authorized',x.blockReason);
   return x.canonicalResult;
 };
 const pronoun=(stem,extra={})=>{
   const source=r.buildClassicalNahuatlPronominalNncSourceFrame({stem});
   return make('nnc:pronominal',source,r.buildClassicalNahuatlPronominalNncOperationFrame(source,{subject:'3sg',...extra}));
 };
 const who=pronoun('ā-0',{clausePosition:'initial'}), yeh=pronoun('yeh');
 const source=r.issueCanonicalNncSourceFrame({stem:'tlani',sourceClass:'zero'});
 const low=make('nnc:ordinary',source,r.issueCanonicalNncOperationFrame(source,{subject:'3common',state:'absolutive'}));
 const fall=v('huetzi','3sg',{verbClass:'B',tense:'future',objectKind:'none'});
 const compose=(p,a,o)=>{
   const draft=controller(p,a);
   const check=draft.buildDecisionContract(o);
   assert.equal(check.authorizationStatus,'authorized',check.blockReason);
   const result=draft.compose(o);
   assert.equal(result.authorizationStatus,'authorized',result.blockReason);
   return result.canonicalResult;
 };
 const below=compose(fall,low,{relation:'place',degree:'first',order:'modifier-head',structureProfile:'modification'});
 const subject=compose(below,yeh,{...supplement,supplementationOrder:'supplement-first'});
 const question=compose(who,subject,supplement);
 assert.equal(question.surfaceRealization,'Āc yeh tlani huetziz?');
 const capture = r.captureClassicalGrammarApplicationResult(question, 'contest');
 assert.equal(r.isClassicalGrammarApplicationResultCapture(capture, 'contest'), true);
 assert.equal(capture.canonicalResult, question);
 assert.equal(neutralSequence(silent.canonicalResult, question), 'Tinehuihuīcān tlamatizqueh, āc yeh tlani huetziz.');
 assert.equal(r.createClassicalClauseRelationController().captureCurrentResult('adjoined',{...later}).authorizationStatus,'blocked');
});

test('57.6 arrested priests are the first-plural speakers and ca retains overt second singular',()=>{
 const arrest=v('ahci','1pl',{verbClass:'A',sourceValence:'specific-projective',
  objectKind:'specific-projective',objectPerson:'2sg',tense:'preterit',antecessive:true});
 const future=v('maca','1pl',{sourceValence:'projective-nonhuman',objectKind:'nonspecific-nonhuman',tense:'future'});
 const make=(operationId,...args)=>{
  const x=r.executeClassicalGrammarApplicationRequest({operationId,args});assert.equal(x.authorizationStatus,'authorized',x.blockReason);return x.canonicalResult;
 };
 const priest=make('nnc:deverbal-construction',{constructionKind:'predicate-nominalization',nominalizationKind:'future-agentive',
  canonicalVncResult:future,subject:'1pl',state:'absolutive',humanness:'human',animacy:'animate',numberConnector:'qui'});
 const c=controller(arrest,priest);
 const selections={...supplement,contextualSilentFirstPerson:'present'};
 const preview=c.buildDecisionContract(selections);
 assert.equal(preview.authorizationStatus,'authorized',preview.blockReason);
 const left=c.compose(selections);
 assert.equal(left.authorizationStatus,'authorized',left.blockReason);
 assert.equal(left.presentation.surface,'Ōtimitzahciqueh tlamacazqueh.');
 assert.equal(left.canonicalResult.supplementClause.subject.features.person,'1');
 assert.equal(left.canonicalResult.referenceFrame.referenceIdentityUnified,true);
 const projection=left.canonicalResult.operationFrames.find(x=>x.kind==='classical-nahuatl-contextual-silent-first-person-frame').contextualProjection;
 assert.equal(projection.sourceTypedSlotFrame.slots.subject.pers1,'ti');
 assert.equal(projection.contextualTypedSlotFrame.slots.subject.pers1,'0');
 assert.equal(c.compose({...selections,contextualSilentFirstPerson:'absent'}).presentation.surface,'Ōtimitzahciqueh titlamacazqueh.');
 const upset=v('mimil-oa','2sg',{verbClass:'C',sourceValence:'projective-nonhuman',objectKind:'nonspecific-nonhuman',tense:'preterit',antecessive:true});
 assert.equal(upset.resultFrame.formulaRealization,'#ti-0+tla(mimil-oh)0+⎕-0#');
 const ca=make('sentence:particle-adjunction',{particleResultFrame:r.requestClassicalParticleResult('l3-ca'),
  nuclearResultFrame:r.requestClassicalVncSentenceResultFrame(upset)});
 assert.match(ca.sentenceSurfaceDisplay, /ca ōtitlamimiloh/iu);
 assert.equal(neutralSequence(left.canonicalResult, ca), 'Ōtimitzahciqueh tlamacazqueh, ca ōtitlamimiloh.');
});
