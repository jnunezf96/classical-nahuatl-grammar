import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';
import {exportClassicalResultReloadRecipe,replayClassicalResultReloadRecipe} from '../application/classical/result_reload.mjs';

test('reload reissues an ordinary frequentative from its underlying Source and voice',async()=>{
  const makeRuntime = async () => (await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}})).runtimeObject;
  const r=await makeRuntime();
  const result=r.requestClassicalLateVncOperation({sourceStem:'ca-h',verbClass:'A',sourceValence:'intransitive',subject:'3sg',mood:'indicative',tense:'future',requestedVoice:'impersonal',nonactiveOptionId:'tla-impersonal',lateOperation:'frequentative',lateVariant:'ordinary-short-glottal'});
  const sentence=r.requestClassicalVncSentenceResultFrame(result);
  const recipe=r.exportClassicalNahuatlVncApplicationRecipe(sentence);
  assert.ok(recipe,'the accepted frequentative sentence must have an input recipe');
  assert.deepEqual(recipe.steps.map(s=>s.operationId||'vnc:application'),['vnc:application','vnc:derivational-operation','vnc:sentence-result']);
  assert.equal(recipe.steps[0].request.sourceStem,'ca-h');
  assert.equal(recipe.steps[1].request.lateVariant,'ordinary-short-glottal');
  assert.equal(JSON.stringify(recipe).includes('tla-yeh-ye'),false,'written target is never replay authority');
  assert.equal(r.exportClassicalNahuatlVncApplicationRecipe({...result}),null);
  const mixed=exportClassicalResultReloadRecipe(r,{result:sentence});
  const fresh=await makeRuntime();
  const replayed=replayClassicalResultReloadRecipe(fresh,JSON.parse(JSON.stringify(mixed)));
  assert.ok(replayed);
  assert.equal(replayed.result.sentenceSurfaceDisplay,sentence.sentenceSurfaceDisplay);
  assert.equal(replayed.result.consumedNuclearSurface,'tlayehyez');
  assert.notEqual(replayed.result,sentence);
  assert.equal(fresh.isClassicalNahuatlClosureFrame(replayed.result.lateOperationClosureFrame),true);
  const forged=JSON.parse(JSON.stringify(mixed));
  forged.nodes[0].recipe.steps[1].request.targetStem='stored-answer';
  assert.equal(replayClassicalResultReloadRecipe(fresh,forged),null);
});

const bootPortableRuntime = async () => (await createRuntimeInstance({
  portableMakeEnabled: true,
  documentObject: {getElementById: () => null, addEventListener() {}},
})).runtimeObject;

function makePortable(owner, operationId, args) {
  const result = owner.make({operationId, args});
  assert.equal(result?.authorizationStatus, 'authorized', result?.blockReason || operationId);
  return result.canonicalResult;
}

test('construction replay retains the exact reflexive parent and reduplication target', async () => {
  const original = await bootPortableRuntime();
  const owner = original.classicalPortableMake;
  const make = (operationId, args) => makePortable(owner, operationId, args);
  const fresh = await bootPortableRuntime();
  for (const [selection, target] of [['real', 'lexical-stem'], ['supportive', 'mainline-reflexive']]) {
    const request = {sourceStem: 'ilpi-ā', verbClass: 'C', sourceValence: 'mainline-reflexive',
      objectKind: 'reflexive', sourceInitialISelection: selection, subject: '3pl', mood: 'indicative', tense: 'present'};
    const parent = make('vnc:application', [request]);
    const derived = make('vnc:derivational-operation', [{...request, sourceApplicationFrame: parent,
      lateOperation: 'frequentative', lateVariant: 'ordinary-short-glottal', frequentativeTarget: target}]);
    const capture = owner.requestFor(derived);
    assert.equal(capture.dependencies[0], parent);
    const number = owner.addressFor(derived);
    assert.ok(number);
    const restored = fresh.classicalPortableMake.open(number).canonicalResult;
    const replay = fresh.classicalPortableMake.requestFor(restored);
    assert.equal(replay.serialized, capture.serialized);
    assert.ok(restored.baseApplicationFrame === replay.dependencies[0]);
    assert.equal(restored.baseApplicationFrame.normalizedRequest.sourceInitialISelection, selection);
    assert.equal(restored.operationFrame.operationFacts.reduplicationTarget, target);
    assert.equal(restored.formulaRealization, derived.formulaRealization);
  }
});

test('construction replay reissues the honorific causative from the exact neutral parent', async () => {
  const original = await bootPortableRuntime();
  const owner = original.classicalPortableMake;
  const make = (operationId, args) => makePortable(owner, operationId, args);

  const parent = make('vnc:application', [{sourceStem: 'calaqui', verbClass: 'B',
    sourceValence: 'intransitive', subject: '3sg', tense: 'present', mood: 'indicative'}]);
  const operationId = 'vnc:derivational-operation';
  const numbers = new Set();
  const fresh = await bootPortableRuntime();
  for (const [formation, surface, tense] of [
    ['causative:type-one:addition:cal-aqui:cal-aqui-ā', 'mocalaquia', 'present'],
    ['causative:type-two:o-hua:cal-ac-o-hua', 'mocalactia', 'present'],
    ['causative:type-one:addition:cal-aqui:cal-aqui-ā', 'mocalaquih', 'preterit'],
    ['causative:type-one:addition:cal-aqui:cal-aqui-ā', 'mocalaquīz', 'future'],
  ]) {
    const binding = original.issueClassicalNahuatlVncContinuationBindingFrame(operationId, parent, {
      lateOperation: 'honorific', lateVariant: 'causative', honoredParticipant: 'subject',
      honorificDerivationOptionId: formation, tense,
    });
    assert.equal(binding.bindingStatus, 'ready');
    const honorific = make(operationId, binding.executionArgs);
    assert.equal(honorific.surfaceRealization, surface);
    assert.ok(honorific.exactHonorificCausativeSource === parent);
    assert.equal(honorific.honorificCausativeFormationId, formation);
    const capture = owner.requestFor(honorific);
    assert.ok(capture);
    assert.equal(capture.dependencies[0], parent);
    const number = owner.addressFor(honorific);
    numbers.add(number);
    const restored = fresh.classicalPortableMake.open(number);
    assert.ok(restored);
    const result = restored.canonicalResult;
    assert.equal(result.formulaRealization, honorific.formulaRealization);
    assert.equal(result.normalizedRequest.tense, tense);
    const [replayedParent] = fresh.classicalPortableMake.requestFor(result).dependencies;
    assert.equal(replayedParent.normalizedRequest.tense, 'present');
    assert.ok(result.exactHonorificCausativeSource === replayedParent);
    assert.equal(result.honorificCausativeFormationId, formation);
    assert.equal(fresh.classicalPortableMake.requestFor(replayedParent).serialized,
      owner.requestFor(parent).serialized);
    assert.ok(fresh.classicalPortableMake.requestFor(result).serialized.includes(formation));
    assert.equal(result.operationFrame.operation, 'honorific');
    assert.equal(result.operationFrame.variant, 'causative');
    assert.equal(result.operationFrame.operationFacts.reflexiveCoreference, 'result-subject');
  }
  assert.equal(numbers.size, 4);
});

test('construction replay preserves either target of the same pejorative form', async () => {
  const original = await bootPortableRuntime();
  const owner = original.classicalPortableMake;
  const make = (operationId, args) => makePortable(owner, operationId, args);
  const parent = make('vnc:application', [{sourceStem: 'chīhua', verbClass: 'B',
    sourceValence: 'specific-projective', objectKind: 'specific-projective', objectPerson: '3sg',
    subject: '1sg', tense: 'present', mood: 'indicative'}]);
  const fresh = await bootPortableRuntime();
  const numbers = new Set();
  for (const target of ['subject', 'object']) {
    const operationId = 'vnc:derivational-operation';
    const binding = original.issueClassicalNahuatlVncContinuationBindingFrame(operationId, parent, {
      lateOperation: 'pejorative', lateVariant: 'preterit-embed', honoredParticipant: target,
    });
    assert.equal(binding.bindingStatus, 'ready');
    const result = make(operationId, binding.executionArgs);
    assert.equal(result.surfaceRealization, 'nicchīuhpōloa');
    assert.equal(result.operationFrame.operationFacts.disparagedParticipant, target);
    const capture = owner.requestFor(result);
    assert.ok(capture);
    assert.equal(capture.dependencies[0], parent);
    const number = owner.addressFor(result);
    numbers.add(number);
    const restored = fresh.classicalPortableMake.open(number);
    assert.ok(restored);
    const replay = fresh.classicalPortableMake.requestFor(restored.canonicalResult);
    assert.equal(replay.serialized, capture.serialized);
    assert.ok(restored.canonicalResult.baseApplicationFrame === replay.dependencies[0]);
    assert.equal(restored.canonicalResult.formulaRealization, result.formulaRealization);
    assert.equal(restored.canonicalResult.operationFrame.operationFacts.disparagedParticipant, target);
  }
  assert.equal(numbers.size, 2);
});

test('v16 frequentative links restore the original initial i and reduplication target', async () => {
  const {encodeClassicalConstructionNumber: encode} = await import('../application/classical/construction_number_codec.mjs');
  const {translateClassicalConstructionLink} = await import('../application/classical/construction_link_reload.mjs');
  const runtime = await bootPortableRuntime();
  const node = (operationId, input, choices) => ({
    nodeKind: 'application', operationId, inputRefs: [input], slots: [],
    choices: Object.entries(choices).map(([choiceId, value]) => ({choiceId, value})),
  });
  for (const [initialI, target] of [['real', 'lexical-stem'], ['supportive', 'mainline-reflexive']]) {
    const stem = 'ilpi-ā', verbClass = 'C', valence = 'mainline-reflexive';
    const blueprint = {kind: 'classical-construction-blueprint', version: 1, root: 2, nodes: [
      {nodeKind: 'source', constructorId: 'vnc:whole-stem', arguments: [stem, verbClass, valence]},
      node('vnc:application', 0, {'source-stem': stem, 'verb-class': verbClass,
        'source-valence': valence, 'object-kind': 'reflexive', subject: '3pl',
        mood: 'indicative', tense: 'present', 'introductory-particle': '', 'source-initial-i': initialI}),
      node('vnc:derivational-operation', 1, {variant: 'ordinary-short-glottal', target}),
    ]};
    const address = encode(blueprint);
    assert.match(address, /^16\//u);
    const recipe = translateClassicalConstructionLink(runtime, address);
    assert.ok(recipe);
    const restored = replayClassicalResultReloadRecipe(runtime, recipe, {recordPortableRequests: true})?.result;
    assert.equal(restored?.operationFrame.operationFacts.reduplicationTarget, target);
    assert.equal(restored.baseApplicationFrame.normalizedRequest.sourceInitialISelection, initialI);
    assert.ok(restored.baseApplicationFrame === runtime.classicalPortableMake.requestFor(restored).dependencies[0]);
    blueprint.nodes[2].choices[1].value = 'unlicensed-target';
    assert.equal(translateClassicalConstructionLink(runtime, encode(blueprint)), null);
  }
});

test('legacy honorific construction numbers retain their formation and optional tense', async () => {
  const {encodeClassicalConstructionNumber: encode} = await import('../application/classical/construction_number_codec.mjs');
  const {translateClassicalConstructionLink} = await import('../application/classical/construction_link_reload.mjs');
  const runtime = await bootPortableRuntime();
  const [sourceStem, verbClass, sourceValence] = ['calaqui', 'B', 'intransitive'];
  const node = (operationId, input, choices) => ({
    nodeKind: 'application', operationId, inputRefs: [input], slots: [],
    choices: Object.entries(choices).map(([choiceId, value]) => ({choiceId, value})),
  });
  for (const [tense, expected, version] of [['', 'mocalaquia', '41/'], ['future', 'mocalaquīz', '42/']]) {
    const blueprint = {kind: 'classical-construction-blueprint', version: 1, root: 2, nodes: [
      {nodeKind: 'source', constructorId: 'vnc:whole-stem', arguments: [sourceStem, verbClass, sourceValence]},
      node('vnc:application', 0, {'source-stem': sourceStem, 'verb-class': verbClass,
        'source-valence': sourceValence, 'object-kind': 'none',
        subject: '3sg', mood: 'indicative', tense: 'present', 'introductory-particle': ''}),
      node('vnc:derivational-operation', 1, {
        'honorific-participant': 'subject',
        'honorific-formation': 'causative:type-one:addition:cal-aqui:cal-aqui-ā',
        ...(tense ? {'honorific-tense': tense} : {}),
      }),
    ]};
    const address = encode(blueprint);
    assert.equal(address?.split("/")[0], version.slice(0, -1));
    const recipe = translateClassicalConstructionLink(runtime, address);
    assert.ok(recipe);
    const restored = replayClassicalResultReloadRecipe(runtime, recipe)?.result;
    assert.equal(restored?.surfaceRealization, expected);
    assert.equal(restored.normalizedRequest.tense, tense || 'present');
    const formation = blueprint.nodes[2].choices.find(({choiceId}) => choiceId === 'honorific-formation');
    assert.equal(restored.honorificCausativeFormationId, formation.value);
    formation.value = 'unlicensed-formation';
    assert.equal(translateClassicalConstructionLink(runtime, encode(blueprint)), null);
  }
});

test('reverential Share retains the exact honorific parent across current and older recipes', async () => {
  const sender = await bootPortableRuntime();
  const engine = sender.classicalPortableMake;
  const request = {sourceStem: 'calaqui', verbClass: 'B', sourceValence: 'intransitive',
    subject: '3sg', tense: 'present', mood: 'indicative'};
  const parent = makePortable(engine, 'vnc:application', [request]);
  const operation = 'vnc:derivational-operation';
  const honorificSelections = {
    lateOperation: 'honorific', lateVariant: 'causative', honoredParticipant: 'subject',
    honorificDerivationOptionId: 'causative:type-one:addition:cal-aqui:cal-aqui-ā', tense: 'present',
  };
  const reverentialSelections = {lateOperation: 'reverential'};
  const derive = (source, selections) => {
    const binding = sender.issueClassicalNahuatlVncContinuationBindingFrame(operation, source, selections);
    assert.equal(binding.bindingStatus, 'ready', binding.blockReason);
    return makePortable(engine, operation, binding.executionArgs);
  };
  const honorific = derive(parent, honorificSelections);
  const result = derive(honorific, reverentialSelections);
  const original = engine.requestFor(result);
  assert.ok(original.dependencies[0] === honorific);
  const address = engine.addressFor(result);
  assert.ok(address);

  const receiver = (await bootPortableRuntime()).classicalPortableMake;
  const reopened = receiver.open(address)?.canonicalResult;
  assert.equal(reopened?.surfaceRealization, result.surfaceRealization);
  assert.equal(reopened.formulaRealization, result.formulaRealization);
  const replayed = receiver.requestFor(reopened);
  assert.equal(replayed.serialized, original.serialized);
  assert.equal(receiver.requestFor(replayed.dependencies[0]).serialized, engine.requestFor(honorific).serialized);
  assert.ok(reopened.operationFrame.operationFacts.ownerIssuedHonorificSourceFrame === replayed.dependencies[0]);

  const legacyReader = await bootPortableRuntime();
  const legacyRecipe = {
    kind: 'classical-grammar-result-reload-recipe', version: 1,
    nodes: [
      {type: 'vnc:source-build', request},
      {type: 'vnc:late-continuation', source: 0, selections: honorificSelections, operands: {}},
      {type: 'vnc:late-continuation', source: 1, selections: reverentialSelections, operands: {}},
    ],
    roots: {honorific: 1, result: 2},
  };
  const legacy = replayClassicalResultReloadRecipe(legacyReader, legacyRecipe, {recordPortableRequests: true});
  assert.ok(legacy?.result);
  const legacyEngine = legacyReader.classicalPortableMake;
  const legacyRequest = legacyEngine.requestFor(legacy.result);
  assert.equal(legacyRequest?.serialized, original.serialized);
  assert.ok(legacyRequest.dependencies[0] === legacy.honorific);
  assert.ok(legacyEngine.addressFor(legacy.result));
  const forged = structuredClone(legacyRecipe);
  forged.nodes[0].request.formulaRealization = result.formulaRealization;
  assert.equal(replayClassicalResultReloadRecipe(legacyReader, forged), null);
});

test('legacy pejorative numbers keep both readings of the same written form', async () => {
  const {encodeClassicalConstructionNumber: encode} = await import('../application/classical/construction_number_codec.mjs');
  const {translateClassicalConstructionLink} = await import('../application/classical/construction_link_reload.mjs');
  const runtime = await bootPortableRuntime();
  const addresses = new Set();
  const node = (operationId, input, choices) => ({
    nodeKind: 'application', operationId, inputRefs: [input], slots: [],
    choices: Object.entries(choices).map(([choiceId, value]) => ({choiceId, value})),
  });
  for (const target of ['subject', 'object']) {
    const blueprint = {kind: 'classical-construction-blueprint', version: 1, root: 2, nodes: [
      {nodeKind: 'source', constructorId: 'vnc:whole-stem', arguments: ['chīhua', 'B', 'specific-projective']},
      node('vnc:application', 0, {'source-stem': 'chīhua', 'verb-class': 'B',
        'source-valence': 'specific-projective', 'object-kind': 'specific-projective',
        subject: '1sg', mood: 'indicative', tense: 'present', 'introductory-particle': '', 'object-person': '3sg'}),
      node('vnc:derivational-operation', 1, {'disparaged-participant': target}),
    ]};
    const address = encode(blueprint);
    assert.match(address, /^43\//u);
    addresses.add(address);
    const recipe = translateClassicalConstructionLink(runtime, address);
    assert.ok(recipe);
    const restored = replayClassicalResultReloadRecipe(runtime, recipe)?.result;
    assert.equal(restored?.surfaceRealization, 'nicchīuhpōloa');
    assert.equal(restored.operationFrame.operationFacts.disparagedParticipant, target);
    blueprint.nodes[2].choices[0].value = 'unknown';
    assert.equal(translateClassicalConstructionLink(runtime, encode(blueprint)), null);
  }
  assert.equal(addresses.size, 2);
});
