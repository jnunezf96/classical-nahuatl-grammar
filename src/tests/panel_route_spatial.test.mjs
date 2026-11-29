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
