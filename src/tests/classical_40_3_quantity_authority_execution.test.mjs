import assert from 'node:assert/strict';
import test from 'node:test';
import { createRuntimeInstance } from '../runtime/create_runtime.mjs';

test('40.3 temō keeps short internal e and selects conditioned final o', async () => {
  const { runtimeObject: r } = await createRuntimeInstance({
    documentObject: { getElementById: () => null, addEventListener() {} },
  });
  const application = r.requestClassicalVncApplicationResult({
    sourceStem: 'temō',
    verbClass: 'A',
    sourceValence: 'intransitive',
    subject: '3sg',
    mood: 'indicative',
    tense: 'present',
    requestedVoice: 'active',
    sentenceOptions: { negative: true },
  });
  assert.equal(application.authorizationStatus, 'authorized', application.blockReason);
  assert.equal(application.normalizedRequest.sourceStem, 'temō');
  assert.equal(application.resultFrame.surfaceRealization, 'temo');
  assert.equal(application.resultFrame.selectedMachineryFrame.quantityAuthorityBlock.authorityId, 'cn-q-40-3');
  const rule = application.resultFrame.selectedMachineryFrame.predicateFormationRuleFrame;
  assert.equal(rule.subclass, 'A-2');
  assert.equal(rule.stemVariant, 'temo');
  assert.equal(rule.vowelLengthOperation, 'shorten-class-a2-vowel-at-zero-tense-boundary');
  assert.equal(rule.sourceFinalVowel, 'ō');
  assert.equal(rule.selectedFinalVowel, 'o');
  assert.equal(rule.vowelLengthEnvironment, 'indicative:present:singular');
  const sentence = r.requestClassicalVncSentenceResultFrame(application);
  assert.equal(sentence.sentenceSurfaceDisplay, 'Ahtemo.');
  assert.equal(r.isClassicalNahuatlVncApplicationFrame({ ...application }), false);
  assert.throws(() => r.requestClassicalVncSentenceResultFrame({ ...application }));
});
