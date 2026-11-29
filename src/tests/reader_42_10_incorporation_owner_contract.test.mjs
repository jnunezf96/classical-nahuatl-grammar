import test from 'node:test';
import assert from 'node:assert/strict';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';
const r=(await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}})).runtimeObject;
const noun=(stem,sourceClass,extra={})=>{const source=r.buildClassicalNahuatlOrdinaryNncSourceFrame({stem,sourceClass});const result=r.requestClassicalOrdinaryNncResult(source,r.buildClassicalNahuatlOrdinaryNncOperationFrame(source,{subject:'3common',state:'absolutive',...extra}));assert.equal(result?.authorizationStatus,'authorized',source.blockReason);return result};
const water=noun('ā','tl-1-a'),great=noun('huē-i','zero'),shore=noun('tēn','tli-1');
const ocean=r.requestClassicalAdjectivalModificationResult({operationKind:'adjectival-modification',topology:'ordinary',head:water,modifier:great,order:'modifier-head-preposed',adjunctor:'none',linkRole:'shared-subject'});
const bridge=()=>r.projectClassicalNahuatlAdjectivalModificationForIncorporation(ocean,r.buildClassicalNahuatlAdjectivalModificationIncorporationAnalysis({sequenceStatus:'lexicalized-concatenate'}));
const request=projection=>({constructionKind:'compound-nnc',structure:'integrated',embedRole:'association',possessorOrientation:'matrix',subject:'3common',state:'absolutive',animacy:'nonanimate',source:{embedStem:projection.incorporatedStem,embedClass:'zero',embedConstituent:{kind:'adjectival-modification',stem:projection.incorporatedStem,resultFrame:projection.canonicalAdjectivalModificationResult,bridgeFrame:projection},matrixStem:'tēn',matrixClass:'tli',matrixSourceClass:'tli-1',matrixConstituent:{kind:'ordinary-nnc',stem:'tēn',resultFrame:shore}}});

test('actual runtime exposes the existing exact whole incorporation Source and preserves both source subjects and head-only number deletion',()=>{
 const projection=bridge();
 assert.equal(r.isClassicalNahuatlAdjectivalModificationIncorporationAnalysis(projection.incorporationAnalysis),true);
 assert.equal(r.isClassicalNahuatlAdjectivalModificationIncorporationFrame(projection),true);
 assert.equal(projection.canonicalAdjectivalModificationResult,ocean);
 assert.equal(projection.modifierPart.clause.sourceResult,great);
 assert.equal(projection.modifierPart.clause.typedSlotFrame,great.typedSlotFrame);
 assert.equal(projection.headPart.clause.sourceResult,water);
 assert.equal(projection.headPart.clause.typedSlotFrame,water.typedSlotFrame);
 assert.deepEqual(projection.modifierPart.subjectPersonCarriers,['0','0']);
 assert.equal(projection.modifierNumberDyadPreserved,true);
 assert.equal(projection.headNumberDyadDeleted,true);
 assert.equal(projection.incorporatedStem,'huēi-ā');
 for(const bad of [{...ocean},{...ocean,selectedClauses:[...ocean.selectedClauses].reverse()}])assert.equal(r.projectClassicalNahuatlAdjectivalModificationForIncorporation(bad,projection.incorporationAnalysis),null);
 assert.equal(r.projectClassicalNahuatlAdjectivalModificationForIncorporation(ocean,{...projection.incorporationAnalysis}),null);
});

test('the same actual installed signer is accepted by nominal owner and application gateway without trusting copied whole/bridge',()=>{
 const projection=bridge(),q=request(projection);
 const direct=r.evaluateClassicalNahuatlNominalConstruction(q);
 assert.equal(direct.authorizationStatus,'authorized',direct.blockReason);
 assert.equal(direct.wordSurface,'huēiātēntli');
 const receipt=r.executeClassicalGrammarApplicationRequest({operationId:'grammar:nominal-construction',args:[q,ocean,shore]});
 assert.equal(receipt.authorizationStatus,'authorized',receipt.blockReason);
 const made=receipt.canonicalResult;
 assert.equal(made.wordSurface,'huēiātēntli');
 assert.equal(made.formulaProjection.incorporationFormula, '#0-0(0-0-huē-i-0-0+0-0-ā-tēn)tli-0#');
 assert.equal(made.operationFrame.adjectivalModificationIncorporationFrame,projection);
 assert.equal(made.sourceAuthorizationFrame.lexicalFacts.capturedEmbedResult,ocean);
 assert.equal(made.sourceAuthorizationFrame.lexicalFacts.capturedMatrixNncResult,shore);
 for(const bad of [{...projection},{...projection,headPart:{...projection.headPart}},{...projection,canonicalAdjectivalModificationResult:{...ocean}}]){
  assert.equal(r.isClassicalNahuatlAdjectivalModificationIncorporationFrame(bad),false);
  assert.notEqual(r.evaluateClassicalNahuatlNominalConstruction(request(bad)).authorizationStatus,'authorized');
  try{assert.notEqual(r.executeClassicalGrammarApplicationRequest({operationId:'grammar:nominal-construction',args:[request(bad)]}).authorizationStatus,'authorized')}catch(e){assert.match(e.message,/forbidden-authority|canonical|source/)}
 }
 const altered={...q,source:{...q.source,embedConstituent:{...q.source.embedConstituent,resultFrame:{...ocean}}}};
 assert.notEqual(r.evaluateClassicalNahuatlNominalConstruction(altered).authorizationStatus,'authorized');
 try{assert.notEqual(r.executeClassicalGrammarApplicationRequest({operationId:'grammar:nominal-construction',args:[altered]}).authorizationStatus,'authorized')}catch(e){assert.match(e.message,/forbidden-authority/)}
});

test('whole incorporation retains the first modifier original initial-i analysis through nominal retained spelling',()=>{
 const verb=r.requestClassicalVncSentenceResultFrame(r.requestClassicalVncApplicationResult({sourceStem:'izta-ya',verbClass:'B',sourceValence:'intransitive',sourceInitialISelection:'real',subject:'3sg',mood:'indicative',tense:'present'}));
 const white=r.requestClassicalDeverbalNncResult({constructionKind:'predicate-nominalization',nominalizationKind:'preterit-agentive',canonicalVncResult:verb,preteritSourceAnalysis:'obsolete-root',nominalSpelling:'retained-lexical',subject:'3common',state:'absolutive',animacy:'nonanimate'});
 const fixed=r.requestClassicalAdjectivalModificationResult({operationKind:'adjectival-modification',topology:'ordinary',head:water,modifier:white,order:'modifier-head-preposed',adjunctor:'none'});
 const projection=r.projectClassicalNahuatlAdjectivalModificationForIncorporation(fixed,r.buildClassicalNahuatlAdjectivalModificationIncorporationAnalysis({sequenceStatus:'lexicalized-concatenate'}));
 assert.equal(projection.modifierPart.sourceInitialISelection,'real');
 assert.equal(projection.modifierPart.canonicalInitialISourceFrame,white.sourceFrame.preteritVncCaptureFrame.canonicalVncSourceAnalysisFrame);
 assert.equal(projection.modifierPart.clause.sourceResult,white);
 assert.equal(projection.incorporatedStem,'iztāc-ā');
});
test('the installed nominal owner and formation picker pin the original incorporation signer instead of mutable public validators',()=>{
 const projection=bridge(),q=request(projection),validate=r.isClassicalNahuatlAdjectivalModificationIncorporationFrame;
 try {
  r.isClassicalNahuatlAdjectivalModificationIncorporationFrame=()=>true;
  assert.equal(r.evaluateClassicalNahuatlNominalConstruction(q).authorizationStatus,'authorized');
  const bad={...projection};assert.notEqual(r.evaluateClassicalNahuatlNominalConstruction(request(bad)).authorizationStatus,'authorized');
  const picker=r.issueClassicalNahuatlFormationResultBindingFrame('grammar:nominal-construction',{...ocean},{fixedSequenceAnalysis:'lexicalized-concatenate'});
  assert.equal(picker.authorizationStatus,'blocked');
 } finally {r.isClassicalNahuatlAdjectivalModificationIncorporationFrame=validate;}
});

test('ordinary and obsolete-root preterit adjectives replay from the exact finite Result', async () => {
  const boot = async () => (await createRuntimeInstance({
    portableMakeEnabled: true,
    documentObject: { getElementById: () => null, addEventListener() {} },
  })).runtimeObject.classicalPortableMake;
  const sender = await boot();
  const receiver = await boot();

  for (const [sourceStem, verbClass, preteritSourceAnalysis, wordSurface, obsoleteSourceStem] of [
    ['al-a-c-ti-ya', 'B', 'obsolete-root', 'alactic', 'al-a-c-ti-ya'],
    ['al-ā-hua', 'A', 'ordinary', 'alāhuac', null],
  ]) {
    const finite = sender.make({
      operationId: 'vnc:application',
      args: [{ sourceStem, verbClass, sourceValence: 'intransitive',
        subject: '3sg', tense: 'preterit', mood: 'indicative' }],
    })?.canonicalResult;
    assert.ok(finite);
    const args = {
      constructionKind: 'predicate-nominalization', nominalizationKind: 'preterit-agentive',
      canonicalVncResult: finite.resultFrame, preteritSourceAnalysis,
      subject: '3common', state: 'absolutive', animacy: 'nonanimate',
    };
    const adjective = sender.make({
      operationId: 'nnc:deverbal-construction', args: [args],
    })?.canonicalResult;
    assert.equal(adjective?.wordSurface, wordSurface);
    assert.deepEqual(sender.requestFor(adjective).dependencies, [finite]);
    const address = sender.addressFor(adjective);
    assert.ok(address);

    const restored = receiver.open(address)?.canonicalResult;
    assert.equal(restored?.wordSurface, wordSurface);
    assert.equal(restored.formulaRealization, adjective.formulaRealization);
    assert.equal(receiver.requestFor(restored).serialized, sender.requestFor(adjective).serialized);
    const [restoredFinite] = receiver.requestFor(restored).dependencies;
    assert.equal(receiver.requestFor(restoredFinite).serialized, sender.requestFor(finite).serialized);
    const analysis = restored.sourceFrame.preteritVncCaptureFrame.obsoleteRootPreteritAnalysis;
    assert.equal(analysis?.originalSourceStem ?? null, obsoleteSourceStem);

    assert.equal(sender.make({
      operationId: 'nnc:deverbal-construction',
      args: [{ ...args, canonicalVncResult: { ...args.canonicalVncResult } }],
    }), null);
  }
});

test('legacy internal preterit addresses reconstruct their issued source analysis', async () => {
  const {encodeClassicalConstructionNumber} = await import('../application/classical/construction_number_codec.mjs');
  const {translateClassicalConstructionLink} = await import('../application/classical/construction_link_reload.mjs');
  const {replayClassicalResultReloadRecipe} = await import('../application/classical/result_reload.mjs');
  const runtime = (await createRuntimeInstance({
    portableMakeEnabled: true,
    documentObject: {getElementById: () => null, addEventListener() {}},
  })).runtimeObject;
  for (const [stem, verbClass, expected, obsolete] of [
    ['al-a-c-ti-ya', 'B', 'alactic', true], ['al-ā-hua', 'A', 'alāhuac', false],
  ]) {
    const choices = {
      'nominalization-kind': 'preterit-agentive', 'number-connector': '', subject: '3common',
      state: 'absolutive', animacy: 'nonanimate', humanness: 'nonhuman', 'matrix-verb-class': '',
      ...(obsolete ? {'obsolete-root-spelling': 'productive', 'internal-obsolete-root': ['3sg', '']}
        : {'internal-ordinary-preterit': ['3sg', '', verbClass]}),
    };
    const blueprint = {kind: 'classical-construction-blueprint', version: 1, root: 1, nodes: [
      {nodeKind: 'source', constructorId: 'vnc:whole-stem', arguments: [stem, verbClass, 'intransitive']},
      {nodeKind: 'application', operationId: 'nnc:deverbal-construction', inputRefs: [0], slots: [],
        choices: Object.entries(choices).map(([choiceId, value]) => ({choiceId, value}))},
    ]};
    const address = encodeClassicalConstructionNumber(blueprint);
    assert.ok(address?.startsWith(obsolete ? '45/' : '46/'));
    const recipe = translateClassicalConstructionLink(runtime, address);
    assert.ok(recipe, stem);
    const result = replayClassicalResultReloadRecipe(runtime, recipe)?.result;
    assert.equal(result?.wordSurface, expected);
    const analysis = result.sourceFrame.preteritVncCaptureFrame.obsoleteRootPreteritAnalysis;
    assert.equal(analysis?.originalSourceStem ?? null, obsolete ? stem : null);
    const profile = blueprint.nodes[1].choices.find(choice => choice.choiceId.startsWith('internal-'));
    profile.value[0] = '';
    assert.equal(translateClassicalConstructionLink(runtime, encodeClassicalConstructionNumber(blueprint)), null);
  }
});
