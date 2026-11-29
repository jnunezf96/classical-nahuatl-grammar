import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§2.5 verbal incorporation writes qu before e and i, preserving the issued embed', async () => {
  const {runtimeObject: runtime} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const make = (operationId, ...args) => {
    const receipt = runtime.executeClassicalGrammarApplicationRequest({operationId, args});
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
    const result = make('grammar:nominal-construction', {
      constructionKind: 'nominal-embed-vnc', relation: 'adverb', route: 'direct-adverb',
      adverbRole, ...coordinate, voice: 'active',
      source: {embedStem: 'yēc', embedClass: 'tli',
        embedConstituent: {kind: 'patientive-nnc', stem: 'yēc', resultFrame: embed, bridgeFrame: bridge},
        matrixStem: stem, matrixVerbClass: verbClass, matrixValence: valence,
        matrixConstituent: {kind: 'vnc-result', stem, resultFrame: matrix}},
    });
    assert.equal(result.wordSurface, expected);
    assert.match(result.formulaRealization, /\(yēc-/u);
    if (stem !== 'āna') {
      const projection = result.nominalWritingProjection;
      assert.equal(projection.canonicalFiniteResult, result.canonicalResult);
      assert.match(projection.targetTypedSlotFrame.slots.predicate.stem, /^yēqu-/u);
      assert.equal(projection.boundarySpellingFrame.selectedRuleId, 'cn-l2-25-stem-final-k-before-e-i-qu');

    }
  }
});
