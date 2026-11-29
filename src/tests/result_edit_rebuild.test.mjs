import test from 'node:test';
import assert from 'node:assert/strict';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';
import {createConstructionSession} from '../ui/composition/construction_session.mjs';
import * as edit from '../ui/composition/result_edit_rebuild.mjs';
const r = (await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}})).runtimeObject;
const capture = exact => r.captureClassicalGrammarApplicationResult(exact, 'result-edit-proof');
const project = exact => {
  const value = capture(exact);
  return r.isClassicalGrammarApplicationResultCapture(value, 'result-edit-proof')
    ? {canonicalResult:value.canonicalResult,applicationResult:value.applicationResult} : null;
};
const noun = stem => {
  const source = r.buildClassicalNahuatlOrdinaryNncSourceFrame({stem,sourceClass:'tli-1'});
  const exact = r.requestClassicalOrdinaryNncResult(source,
    r.buildClassicalNahuatlOrdinaryNncOperationFrame(source,{state:'absolutive',subject:'3common'}));
  assert.equal(exact.authorizationStatus,'authorized',exact.blockReason);
  return exact;
};
const selections = {relation:'supplementation',supplementationReferenceMode:'shared',
  supplementationHeadRole:'subject',supplementationContactRole:'subject',supplementationOrder:'principal-first'};
const relate = (principal,adjoined,extra={}) => {
  const controller = r.createClassicalClauseRelationController();
  for (const [role,exact] of [['principal',principal],['adjoined',adjoined]])
    assert.equal(controller.captureCurrentResult(role,exact).authorizationStatus,'authorized');
  const result = controller.compose({...selections,...extra});
  assert.equal(result.authorizationStatus,'authorized',result.blockReason);
  return result.canonicalResult;
};
const source = envelope => r.getClassicalNahuatlSupplementationClauseSourceFrame(envelope);

test('a selected child is rebuilt by its owner while its exact sibling and old Result survive',()=>{
  assert.equal(typeof edit.rebuildResultEdit,'function');
  const principal=noun('cal'),sibling=noun('cac'),replacement=noun('xōch');
  const root=relate(principal,sibling,{supplementationOrder:'supplement-first'});
  assert.equal(edit.canRebuildResultEdit(r,root,principal,project),true);
  const application=edit.rebuildResultEdit(r,root,principal,replacement,project);
  assert.equal(application?.authorizationStatus,'authorized');
  assert.equal(r.isClassicalGrammarApplicationResult(application),true);
  const next=application.canonicalResult;
  assert.notEqual(next,root);
  assert.equal(source(next.principalClause),replacement);
  assert.equal(source(next.supplementClause),sibling);
  assert.equal(next.linearizationFrame.order,'supplement-first');
  assert.equal(next.referenceFrame.headRole,root.referenceFrame.headRole);
  assert.equal(source(root.principalClause),principal,'accepted Result remains exact and unchanged');
});

test('rebuilding an inner composition retains both its sibling and the outer sibling',()=>{
  assert.equal(typeof edit.rebuildResultEdit,'function');
  const principal=noun('cal'),innerSibling=noun('cac'),outerSibling=noun('pan'),replacement=noun('xōch');
  const inner=relate(principal,innerSibling),root=relate(inner,outerSibling);
  const next=edit.rebuildResultEdit(r,root,principal,replacement,project)?.canonicalResult;
  assert.ok(next);
  const nextInner=next.principalContinuationFrames.at(-1);
  assert.notEqual(nextInner,inner);
  assert.equal(source(nextInner.principalClause),replacement);
  assert.equal(source(nextInner.supplementClause),innerSibling);
  assert.equal(source(next.supplementClause),outerSibling);
  assert.equal(root.principalContinuationFrames.at(-1),inner);
});

test('a surrounding particle layer keeps its exact particle input and rebuilt whole host',()=>{
  assert.equal(typeof edit.rebuildResultEdit,'function');
  const principal=noun('cal'),sibling=noun('cac'),replacement=noun('xōch');
  const whole=relate(principal,sibling),particle=r.requestClassicalParticleResult('in');
  const root=r.requestClassicalSentenceParticleFrame({particleResultFrame:particle,nuclearResultFrame:whole});
  assert.equal(root.authorizationStatus,'authorized',root.blockReason);
  const next=edit.rebuildResultEdit(r,root,principal,replacement,project)?.canonicalResult;
  assert.ok(next);
  assert.equal(r.isClassicalNahuatlIssuedParticleSentenceLayerFrame(next),true);
  assert.equal(next.inputParticleResultFrame,particle);
  assert.equal(next.speakerGender,root.speakerGender);
  assert.equal(source(next.canonicalInputFrame.principalClause),replacement);
  assert.equal(source(next.canonicalInputFrame.supplementClause),sibling);
  assert.equal(root.canonicalInputFrame,whole);
});

test('copied, foreign and ambiguous targets cannot enter an edit path',()=>{
  assert.equal(typeof edit.canRebuildResultEdit,'function');
  const principal=noun('cal'),sibling=noun('cac'),replacement=noun('xōch');
  const root=relate(principal,sibling);
  assert.equal(edit.canRebuildResultEdit(r,{...root},principal,project),false);
  assert.equal(edit.canRebuildResultEdit(r,root,{...principal},project),false);
  assert.equal(edit.canRebuildResultEdit(r,root,replacement,project),false);
  assert.equal(edit.rebuildResultEdit(r,root,principal,{...replacement},project),null);
  const repeated=relate(principal,principal);
  assert.equal(edit.canRebuildResultEdit(r,repeated,principal,project),false,
    'an identity occurring in two roles requires an explicit occurrence path');
});

test('owner availability exposes native order choices without composing a Result',()=>{
  assert.equal(typeof edit.getResultEditReorder,'function');
  const root=relate(noun('cal'),noun('cac'),{supplementationOrder:'supplement-first'});
  let composeCalls=0;
  const checked=Object.create(r);
  Object.defineProperty(checked,'createClassicalClauseRelationController',{value:()=>{
    const controller=r.createClassicalClauseRelationController();
    return {...controller,compose(...args){composeCalls++;return controller.compose(...args);}};
  }});
  const offer=edit.getResultEditReorder(checked,root,project);
  assert.ok(offer);
  assert.equal(offer.decisionId,'supplementation-order');
  assert.equal(offer.currentValue,'supplement-first');
  assert.ok(offer.values.some(option=>option.value==='principal-first'));
  assert.equal(composeCalls,0,'availability never executes');
  assert.equal(offer.controller.getCapturedCanonicalResult('principal'),source(root.principalClause));
  const changed=offer.controller.compose({...offer.choices,supplementationOrder:'principal-first'});
  assert.equal(changed.authorizationStatus,'authorized',changed.blockReason);
  assert.equal(changed.canonicalResult.linearizationFrame.order,'principal-first');
});

test('replacing the whole returns the replacement application without rebuilding unrelated frames',()=>{
  assert.equal(typeof edit.rebuildResultEdit,'function');
  const root=relate(noun('cal'),noun('cac')),replacement=noun('xōch');
  assert.equal(edit.canRebuildResultEdit(r,root,root,project),true);
  const application=edit.rebuildResultEdit(r,root,root,replacement,project);
  assert.equal(application?.canonicalResult,replacement);
  assert.equal(edit.getResultEditReorder(r,replacement,project),null);
});

test('stacked particle and adverbial layers retain their own inputs and enclosing siblings',()=>{
  const principal=noun('cal'),sibling=noun('cac'),replacement=noun('xōch');
  const whole=relate(principal,sibling);
  const inner=r.requestClassicalSentenceAdverbialFrame({adverbialId:'l3-oc',nuclearResultFrame:whole});
  assert.equal(inner.authorizationStatus,'authorized',inner.blockReason);
  const root=r.requestClassicalSentenceParticleFrame({particleSourceFrame:r.buildClassicalNahuatlParticleSourceFrame('in'),
    consumedSentenceFrame:inner,speakerGender:'female'});
  assert.equal(root.authorizationStatus,'authorized',root.blockReason);
  const next=edit.rebuildResultEdit(r,root,principal,replacement,project)?.canonicalResult;
  assert.ok(next);
  assert.equal(next.speakerGender,'female');
  assert.equal(next.particleSourceFrame,root.particleSourceFrame);
  assert.equal(next.canonicalInputFrame.particleSourceFrame,inner.particleSourceFrame);
  const rebuiltWhole=next.canonicalInputFrame.canonicalInputFrame;
  assert.equal(source(rebuiltWhole.principalClause),replacement);
  assert.equal(source(rebuiltWhole.supplementClause),sibling);
});

test('marked ancestry retains its particle and incompatible replacement is rejected by grammar',()=>{
  const principal=noun('cal'),sibling=noun('cac');
  const controller=r.createClassicalClauseRelationController();
  controller.captureCurrentResult('principal',principal);
  controller.captureCurrentResult('adjoined',sibling);
  controller.captureCurrentResult('marker',r.requestClassicalParticleResult('in'));
  const marked=controller.compose(selections).canonicalResult;
  assert.equal(marked.authorizationStatus,'authorized');
  const rebuilt = edit.rebuildResultEdit(r,marked,principal,noun('xōch'),project)?.canonicalResult;
  assert.ok(rebuilt);
  assert.match(rebuilt.surfaceRealization, /\bin\b/u);
  assert.equal(source(rebuilt.supplementClause),sibling);
  const root=relate(principal,sibling);
  const incompatible=r.requestClassicalVncSentenceResultFrame(r.requestClassicalVncApplicationResult({
    sourceStem:'nemi',verbClass:'A',sourceValence:'intransitive',subject:'1sg',mood:'indicative',tense:'present'}));
  assert.equal(incompatible.authorizationStatus,'authorized',incompatible.blockReason);
  assert.equal(edit.rebuildResultEdit(r,root,principal,incompatible,project),null);
  assert.equal(source(root.principalClause),principal);
  assert.equal(source(root.supplementClause),sibling);
});

test('an edit packet stays pending beside its accepted Result until explicit Make',()=>{
  const principal=noun('cal'),sibling=noun('cac'),replacement=noun('xōch'),root=relate(principal,sibling);
  let calls=0,presented=null;
  const session=createConstructionSession({isSource:exact=>Boolean(project(exact)),isResult:exact=>Boolean(project(exact)),
    execute:packet=>{calls++;return edit.rebuildResultEdit(r,packet.root,packet.target,packet.replacement,project);},
    present:application=>{presented=application;return true;}});
  session.restore(root);
  session.stage({source:root,route:{operation:'sentence:supplementation'},slots:[{role:'principal',exact:replacement},{role:'adjoined',exact:sibling}],
    choices:{},ready:true,execution:Object.freeze({root,target:principal,replacement})});
  assert.equal(calls,0);
  assert.equal(presented,null);
  assert.equal(session.position.accepted.result,root);
  assert.equal(session.make(session.position.revision),true);
  assert.equal(calls,1);
  assert.equal(session.position.accepted.result,presented.canonicalResult);
  assert.equal(source(session.position.accepted.result.supplementClause),sibling);
});

test('reordering ordinary questions and exclamations derives punctuation from the exact principal',()=>{
  for (const [sentenceType,punctuation] of [['question','?'],['exclamation','!']]) {
    const sentence = stem => {
      const base=noun(stem);
      const application=r.executeClassicalGrammarApplicationRequest({operationId:'nnc:sentence-surface',
        args:[base.typedSlotFrame,{sentenceType,polarity:'positive'}]});
      assert.equal(application.authorizationStatus,'authorized',application.blockReason);
      return application.canonicalResult;
    };
    const principal=sentence('pah'),sibling=sentence('cal'),root=relate(principal,sibling);
    assert.equal(root.linearizationFrame.punctuation,punctuation);
    const offer=edit.getResultEditReorder(r,root,project);
    assert.ok(offer,`${sentenceType} punctuation must not hide an otherwise supported order choice`);
    assert.equal(offer.controller.getCapturedCanonicalResult('principal'),principal);
    assert.equal(offer.controller.getCapturedCanonicalResult('adjoined'),sibling);
    const result=offer.controller.compose({...offer.choices,supplementationOrder:'supplement-first'});
    assert.equal(result.authorizationStatus,'authorized',result.blockReason);
    assert.equal(result.canonicalResult.linearizationFrame.order,'supplement-first');
    assert.equal(result.canonicalResult.linearizationFrame.punctuation,punctuation);
    assert.equal(source(result.canonicalResult.principalClause),principal);
    assert.equal(source(result.canonicalResult.supplementClause),sibling);
    assert.equal(root.linearizationFrame.order,'principal-first','staging never edits the original frame');
  }
});


test('a rebuilt particle layer publishes the exact portable Make request', async () => {
  const boot = async () => (await createRuntimeInstance({portableMakeEnabled:true,
    documentObject:{getElementById:()=>null,addEventListener(){}}})).runtimeObject;
  const runtime = await boot();
  const owner = runtime.classicalPortableMake;
  const make = (operationId, ...args) => {
    const application = owner.make({operationId, args});
    assert.equal(application?.authorizationStatus, 'authorized', operationId);
    return application.canonicalResult;
  };
  const makeNoun = stem => {
    const source = runtime.buildClassicalNahuatlOrdinaryNncSourceFrame({stem,sourceClass:'tli-1'});
    return make('nnc:ordinary', source,
      runtime.buildClassicalNahuatlOrdinaryNncOperationFrame(source, {state:'absolutive',subject:'3common'}));
  };
  const principal = makeNoun('cal');
  const sibling = makeNoun('cac');
  const replacement = makeNoun('xōch');
  const controller = runtime.createClassicalClauseRelationController();
  controller.captureCurrentResult('principal',principal);
  controller.captureCurrentResult('adjoined',sibling);
  const whole = controller.compose(selections).canonicalResult;
  const particle = make('particle:result',runtime.buildClassicalNahuatlParticleSourceFrame('l3-in'));
  const root = make('sentence:particle-adjunction', {particleResultFrame:particle,nuclearResultFrame:whole});
  const exactProjection = canonicalResult => ({canonicalResult});
  assert.equal(edit.canRebuildResultEdit(runtime,root,principal,exactProjection), true);
  const edited = edit.rebuildResultEdit(runtime,root,principal,replacement,exactProjection)?.canonicalResult;
  assert.ok(edited);
  const sent = owner.requestFor(edited);
  assert.ok(sent.dependencies.includes(particle));
  assert.notEqual(edited.canonicalInputFrame,whole);
  const address = owner.addressFor(edited);
  assert.match(address,/^84\/p2\//);
  const fresh = await boot();
  const opened = fresh.classicalPortableMake.open(address)?.canonicalResult;
  assert.ok(opened);
  assert.equal(fresh.classicalPortableMake.requestFor(opened).serialized,sent.serialized);
  assert.equal(opened.surface,edited.surface);
  assert.equal(opened.inputParticleResultFrame,fresh.classicalPortableMake.requestFor(opened).dependencies[0]);
  const rebuilt = opened.canonicalInputFrame;
  assert.equal(fresh.getClassicalNahuatlSupplementationClauseSourceFrame(rebuilt.principalClause).sourceFrame.stem,'xōch');
  assert.equal(fresh.getClassicalNahuatlSupplementationClauseSourceFrame(rebuilt.supplementClause).sourceFrame.stem,'cac');
});
