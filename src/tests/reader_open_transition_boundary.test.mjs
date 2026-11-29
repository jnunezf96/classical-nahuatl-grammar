import assert from 'node:assert/strict';
import test from 'node:test';
import { createRuntimeInstance } from '../runtime/create_runtime.mjs';

test('the open transition Owner checks the boundary and requested spelling', async () => {
  const { runtimeObject: runtime } = await createRuntimeInstance({
    documentObject: { getElementById: () => null, addEventListener() {} },
  });
  const input = { stemFinalPhoneme: '/k/', followingVowel: 'i' };

  for (const boundary of [{}, { boundaryType: 'compound' }]) {
    const result = runtime.buildClassicalNahuatlOpenTransitionFrame({ ...input, ...boundary });
    assert.equal(result.authorizationStatus, 'authorized');
    assert.equal(result.outputSpelling, 'qu');
  }

  const invalidBoundary = runtime.buildClassicalNahuatlOpenTransitionFrame({
    ...input, boundaryType: 'word',
  });
  assert.equal(invalidBoundary.authorizationStatus, 'blocked');

  const unsupportedSpelling = runtime.buildClassicalNahuatlOpenTransitionFrame({
    ...input, stemFinalPhoneme: '/t/', requestedSpelling: 'qu',
  });
  assert.equal(unsupportedSpelling.authorizationStatus, 'blocked');
});
