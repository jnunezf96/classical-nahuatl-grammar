import assert from 'node:assert/strict';
import test from 'node:test';
import {decodePortableRequestGraph, encodePortableRequestGraph} from '../application/classical/portable_request_graph.mjs';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§2.5 verbal incorporation writes qu before e and i, preserving the issued embed', async () => {
  const boot = async () => (await createRuntimeInstance({
    portableMakeEnabled: true,
    documentObject: {getElementById: () => null, addEventListener() {}},
  })).runtimeObject;
  const runtime = await boot();
  const sender = runtime.classicalPortableMake;
  const receiver = (await boot()).classicalPortableMake;
  const make = (operationId, ...args) => {
    const receipt = sender.make({operationId, args});
    assert.equal(receipt.authorizationStatus, 'authorized', receipt.blockReason);
    return receipt.canonicalResult;
  };
  const request = {
    constructionKind: 'patientive', patientiveSourceFamily: 'root-or-stock',
    source: {sourceStage: 'root-or-stock', sourceStem: 'yēc-a-hui', verbClass: 'A',
      sourceVoice: 'active', sourceValence: 'intransitive', sourceObjectPattern: 'none', sourceSubject: '3sg'},
    subject: '3common', state: 'absolutive', animacy: 'nonanimate',
  };
  const embed = make('nnc:deverbal-construction', request);
  assert.equal(embed.wordSurface, 'yēctli');
  const embedAddress = sender.addressFor(embed);
  assert.ok(embedAddress);
  const restoredEmbed = receiver.open(embedAddress)?.canonicalResult;
  assert.equal(restoredEmbed?.wordSurface, 'yēctli');
  assert.equal(restoredEmbed.sourceFrame.sourceStem, 'yēc-a-hui');
  assert.equal(restoredEmbed.operationFrame.operationId, 'patientive:root-or-stock');
  const capture = runtime.captureClassicalNahuatlPatientiveNncResultForMatrixContinuation(embed);
  const bridge = runtime.issueClassicalNahuatlPatientiveEmbedConstituentFrame(capture);
  const finite = {subject: '3sg', mood: 'indicative', tense: 'present'};
  for (const [stem, verbClass, objectKind, initialI, expected, adverbRole = 'manner'] of [
    ['ēhua', 'A', 'none', 'real', 'niyēquēhua'],
    ['iht-o-ā', 'C', 'specific-projective', 'contextual', 'quiyēquihtoa'],
    ['iht-o-ā', 'C', 'nonspecific-human', 'contextual', 'tēyēquihtoa'],
    ['iht-o-ā', 'C', 'nonspecific-human', 'contextual', 'tēyēquihtoa', 'means'],
    ['āna', 'B', 'specific-projective', 'real', 'quiyēcāna'],
  ]) {
    const coordinate = {...finite, subject: stem === 'ēhua' ? '1sg' : finite.subject};
    const valence = objectKind === 'none' ? 'intransitive'
      : objectKind === 'nonspecific-human' ? 'projective-human' : objectKind;
    const application = make('vnc:application', {
      ...coordinate, sourceStem: stem, verbClass, sourceValence: valence, objectKind, sourceInitialISelection: initialI,
    });
    const matrix = application;
    const compoundRequest = {
      constructionKind: 'nominal-embed-vnc', relation: 'adverb', route: 'direct-adverb',
      adverbRole, ...coordinate, voice: 'active',
      source: {embedStem: 'yēc', embedClass: 'tli',
        embedConstituent: {kind: 'patientive-nnc', stem: 'yēc', resultFrame: embed, bridgeFrame: bridge},
        matrixStem: stem, matrixVerbClass: verbClass, matrixValence: valence,
        matrixConstituent: {kind: 'vnc-result', stem, resultFrame: matrix}},
    };
    const result = make('grammar:nominal-construction', compoundRequest);
    assert.equal(result.wordSurface, expected);
    assert.match(result.formulaRealization, /\(yēc-/u);
    if (stem !== 'āna') {
      const projection = result.nominalWritingProjection;
      assert.equal(projection.canonicalFiniteResult, result.canonicalResult);
      assert.match(projection.targetTypedSlotFrame.slots.predicate.stem, /^yēqu-/u);
      assert.equal(projection.boundarySpellingFrame.selectedRuleId, 'cn-l2-25-stem-final-k-before-e-i-qu');
      const address = sender.addressFor(result);
      assert.ok(address, stem);
      const restored = receiver.open(address)?.canonicalResult;
      assert.equal(restored?.wordSurface, expected);
      assert.deepEqual(restored.nominalWritingProjection.targetTypedSlotFrame.slots.subject, projection.targetTypedSlotFrame.slots.subject);
      assert.equal(restored.sourceAuthorizationFrame.nominalEmbedSelections.adverbRole, adverbRole);
      const replay = receiver.requestFor(restored);
      assert.equal(replay.serialized, sender.requestFor(result).serialized);
      const facts = restored.sourceAuthorizationFrame.lexicalFacts;
      assert.ok(replay.dependencies.includes(facts.capturedEmbedResult));
      assert.ok(replay.dependencies.includes(facts.capturedMatrixVncResult));
      const entries = decodePortableRequestGraph(address);
      const root = entries.at(-1);
      const savedRequest = JSON.parse(root[0]);
      assert.equal(savedRequest.args[0].subject, coordinate.subject);
      savedRequest.args[0].subject = '';
      root[0] = JSON.stringify(savedRequest);
      const incomplete = encodePortableRequestGraph(entries);
      assert.ok(incomplete);
      assert.equal(Boolean(receiver.open(incomplete)), false);

    }
  }
});
