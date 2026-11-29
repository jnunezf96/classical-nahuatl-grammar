import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';
import {projectCanonicalStructure,projectClauseStructure} from '../ui/composition/structure_design.mjs';
const r=(await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}})).runtimeObject;
const project=exact=>{const c=r.captureClassicalGrammarApplicationResult(exact,'spatial-test');return r.isClassicalGrammarApplicationResultCapture(c,'spatial-test')?{canonicalResult:exact,surface:exact.surfaceRealization||exact.sentenceSurfaceDisplay||'',operationId:c.operationId}:null;};
const noun=(stem,sourceClass='tli-1')=>{const s=r.buildClassicalNahuatlOrdinaryNncSourceFrame({stem,sourceClass});return r.requestClassicalOrdinaryNncResult(s,r.buildClassicalNahuatlOrdinaryNncOperationFrame(s,{subject:'3common'}));};
const head=noun('cuēi','tl-2-a'),modifier=noun('cal');
const layer=r.requestClassicalSentenceParticleFrame({particleId:'l3-in',nuclearResultFrame:head.sentenceFrame});
const adjective=(h=head,marker='none',order='modifier-head-preposed')=>r.requestClassicalAdjectivalModificationResult({operationKind:'adjectival-modification',head:h,modifier,topology:'ordinary',order,adjunctor:marker,linkRole:'shared-subject'});

test('spatial accepted tiles follow issued token order and retain the exact inner marker scope',()=>{
 const result=adjective(layer);assert.equal(result.authorizationStatus,'authorized',result.blockReason);
 const tree=projectCanonicalStructure(r,result,project);
 assert.ok(tree.spatial,'native linearization must be projected');
 assert.deepEqual(tree.spatial.pieces.map(p=>p.role),['Modifier','Head']);
 assert.equal(tree.spatial.pieces[0].source,modifier);assert.equal(tree.spatial.pieces[1].source,layer);
 const inner=tree.children.find(c=>c.exact===layer);assert.equal(inner.spatial.pieces[0].text,'in');assert.equal(inner.spatial.pieces[1].source,layer.canonicalInputFrame);
 assert.equal(projectCanonicalStructure(r,{...result},project),null);
});

test('new adjective and outer supplement markers remain separate from a retained head marker',()=>{
 const result=adjective(layer,'in');const tree=projectCanonicalStructure(r,result,project);
 assert.equal(tree.spatial.pieces[0].text,'in');assert.equal(tree.spatial.pieces[1].source,modifier);assert.equal(tree.spatial.pieces[2].source,layer);
 const verb=r.requestClassicalVncSentenceResultFrame(r.requestClassicalVncApplicationResult({sourceStem:'namaca',verbClass:'A',sourceValence:'specific-projective',subject:'3sg',objectKind:'specific-projective',objectPerson:'3sg',mood:'indicative',tense:'present'}));
 const c=r.createClassicalClauseRelationController();c.captureCurrentResult('principal',verb);c.captureCurrentResult('adjoined',result);c.captureCurrentResult('marker',r.requestClassicalParticleResult('in'));
 const outer=c.compose({relation:'supplementation',supplementationReferenceMode:'shared',supplementationHeadRole:'object',supplementationContactRole:'subject',supplementationOrder:'supplement-first'});assert.equal(outer.authorizationStatus,'authorized',outer.blockReason);
 const spatial=projectCanonicalStructure(r,outer.canonicalResult,project).spatial;
 assert.deepEqual(spatial.pieces.map(p=>p.kind),['marker','unit','unit']);assert.equal(spatial.pieces[1].source,result);assert.equal(spatial.pieces[2].source,verb);
 assert.equal(c.getCapturedCanonicalResult('adjoined'),result);
});

test('resolved draft order and marker layouts never replace captures or manufacture unresolved choices',()=>{
 const c=r.createClassicalClauseRelationController();c.captureCurrentResult('principal',layer);c.captureCurrentResult('adjoined',modifier);
 const values={relation:'adjectival-modification',topology:'ordinary',order:'modifier-head-preposed',modifierAdjunctor:'in'};
 const draft=projectClauseStructure(r,c,values,project);assert.ok(draft.spatial?.pending);assert.deepEqual(draft.spatial.pieces.map(p=>p.kind),['marker','unit','unit']);assert.equal(draft.spatial.pieces[2].source,layer);
 const after=projectClauseStructure(r,c,{...values,order:'head-modifier'},project);assert.deepEqual(after.spatial.pieces.map(p=>p.kind),['unit','marker','unit']);assert.equal(after.spatial.pieces[0].source,layer);
 assert.equal(projectClauseStructure(r,c,{relation:'adjectival-modification',topology:'ordinary'},project).spatial,null);
 assert.equal(c.getCapturedCanonicalResult('principal'),layer);assert.equal(c.getCapturedCanonicalResult('adjoined'),modifier);
});


test('a native ca comment or reused intervener cannot claim the simple in draft layout',()=>{
 const c=r.createClassicalClauseRelationController();c.captureCurrentResult('principal',head);c.captureCurrentResult('adjoined',modifier);c.captureCurrentResult('marker',r.requestClassicalParticleResult('ca'));
 const values={relation:'supplementation',supplementationReferenceMode:'shared',supplementationHeadRole:'subject',supplementationContactRole:'subject',supplementationOrder:'supplement-first'};
 assert.equal(c.buildDecisionContract(values).operationSelections.markerSemantic,'ca');
 assert.equal(projectClauseStructure(r,c,values,project).spatial,null);
 assert.equal(c.getCapturedCanonicalResult('principal'),head);
});


test('compact Source keeps authenticated in-use identity while source drafts and accepted Results differ',()=>{
 const code=readFileSync(new URL('../ui/rendering/rendering.mjs',import.meta.url),'utf8');const start=code.indexOf('    function getClassicalCommittedSourcePresentation(');const fn=code.slice(start,code.indexOf('\n    function ',start+20));
 const capture=r.captureClassicalGrammarApplicationResult(head,'spatial-source');
 const target=Object.create(r);Object.defineProperty(target,'ClassicalSourcePartsCommittedSignature',{value:JSON.stringify({mode:'whole-stem',sourceWholeStem:'cuā'}),writable:true});
 const context=vm.createContext({targetObject:target,ActiveClassicalGrammarResultSourceCapture:capture,ActiveClassicalGrammarCapabilityNavigator:r.getClassicalGrammarApplicationCapabilityNavigator(modifier),getClassicalOwnerIssuedResultProjection:project,
  getClassicalComparisonSourceSummary:()=>null});vm.runInContext(fn,context);
 assert.equal(context.getClassicalCommittedSourcePresentation(),head.surfaceRealization,'actual Source capture outranks unrelated current Result');
 context.ActiveClassicalGrammarResultSourceCapture={...capture,canonicalResult:modifier};context.ActiveClassicalGrammarCapabilityNavigator=null;
 assert.equal(context.getClassicalCommittedSourcePresentation(),'cuā','copied capture cannot overwrite the committed Source');
 target.ClassicalSourcePartsCommittedSignature=JSON.stringify({mode:'embed-matrix',sourceEmbedStem:'iztāc',sourceMatrixStem:'chipāhua'});
 assert.equal(context.getClassicalCommittedSourcePresentation(),'iztāc-chipāhua');
 target.ClassicalSourcePartsCommittedSignature='malformed';assert.equal(context.getClassicalCommittedSourcePresentation(),'');
});


test('reusing one exact Source in two roles retains each issued clause role in word order',()=>{
 const result=r.requestClassicalAdjectivalModificationResult({operationKind:'adjectival-modification',head,modifier:head,topology:'ordinary',order:'modifier-head-preposed',adjunctor:'none',linkRole:'shared-subject'});assert.equal(result.authorizationStatus,'authorized',result.blockReason);
 const tree=projectCanonicalStructure(r,result,project);assert.deepEqual(tree.spatial.pieces.map(p=>p.role),['Modifier','Head']);assert.equal(tree.spatial.pieces[0].source,head);assert.equal(tree.spatial.pieces[1].source,head);
});

test('discontinuous adjective drafts keep the marker with the modifier on either side', () => {
  const controller = r.createClassicalClauseRelationController();
  controller.captureCurrentResult('principal', head);
  controller.captureCurrentResult('adjoined', modifier);
  controller.captureCurrentResult('dependent', noun('tlazoh'));
  const choices = {
    relation: 'adjectival-modification',
    topology: 'discontinuous',
    modifierAdjunctor: 'in',
  };
  for (const [order, expected] of [
    ['discontinuous-head-first', ['Head', 'Intervening clause', 'in', 'Modifier']],
    ['discontinuous-modifier-first', ['in', 'Modifier', 'Intervening clause', 'Head']],
  ]) {
    const draft = projectClauseStructure(r, controller, { ...choices, order }, project);
    assert.deepEqual(draft.spatial?.pieces.map(piece => piece.text || piece.role), expected);
  }
  const unresolved = projectClauseStructure(r, controller, choices, project);
  assert.equal(unresolved.spatial, null);
});
