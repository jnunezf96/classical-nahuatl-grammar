import assert from 'node:assert/strict';
import test from 'node:test';
import { createRuntimeInstance } from '../runtime/create_runtime.mjs';

test('37.3 Class-C il-huiā retains its rule-derived long ī in active-action liz', async () => {
  const { runtimeObject: r } = await createRuntimeInstance({
    documentObject: { getElementById: () => null, addEventListener() {} },
  });
  const application = r.executeClassicalGrammarApplicationRequest({
    operationId: 'vnc:application',
    args: [{
      sourceStem: 'iht-o-ā',
      verbClass: 'C',
      sourceValence: 'projective-nonhuman',
      subject: '1sg',
      objectKind: 'nonspecific-nonhuman',
      mood: 'indicative',
      tense: 'future',
      requestedDerivation: 'applicative',
      derivationOptionId: 'applicative:type-two:exact:cn-l26-2691-ihtoa-ilhuia:iht-o-ā:il-huiā',
      applicativeObjectKind: 'nonspecific-human',
    }],
  }).canonicalResult;
  assert.equal(application.authorizationStatus, 'authorized', application.blockReason);
  assert.equal(application.resultFrame.derivationOperationFrame.targetStem, 'il-huiā');
  assert.equal(application.resultFrame.surfaceRealization, 'nitētlalhuīz');

  const sentence = r.requestClassicalVncSentenceResultFrame(application);
  const request = {
    constructionKind: 'deverbal-action',
    actionKind: 'active-action',
    actionSuffix: 'liz',
    actionStemVariant: '',
    canonicalVncResult: sentence,
    state: 'absolutive',
    subject: '3common',
    animacy: 'nonanimate',
  };
  const noun = r.evaluateClassicalNahuatlDeverbalNnc(request);
  assert.equal(noun.authorizationStatus, 'authorized', noun.blockReason);
  assert.equal(noun.operationFrame.deverbalActionFrame.lexicalSourceStem, 'iht-o-ā');
  assert.equal(noun.operationFrame.deverbalActionFrame.futureVncCore, 'l-huī');
  assert.equal(noun.operationFrame.deverbalActionFrame.verbClass, 'C');
  assert.equal(noun.wordSurface, 'tētlalhuīliztli');
  assert.equal(noun.quantityAuthorityBlock.authorityId, 'cn-q-37-3');
  assert.ok(noun.sourceFrame.deverbalActionVncCaptureFrame.canonicalVncResult === sentence);
  assert.equal(r.evaluateClassicalNahuatlDeverbalNnc({
    ...request,
    canonicalVncResult: { ...sentence },
  }).authorizationStatus, 'blocked');
});
