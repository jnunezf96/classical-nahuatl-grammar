import assert from 'node:assert/strict';
import test from 'node:test';
import { createRuntimeInstance } from '../runtime/create_runtime.mjs';

async function proveInceptiveTi({ nounStem, nounSurface, nounFormula, verbStem, verbSurface, verbClass, perfective, perfectiveFormula, sourceClass }) {
  const { runtimeObject: runtime } = await createRuntimeInstance({
    documentObject: { getElementById: () => null, addEventListener() {} },
  });
  const issue = (operationId, ...args) =>
    runtime.executeClassicalGrammarApplicationRequest({ operationId, args });
  const source = runtime.issueCanonicalNncSourceFrame({ stem: nounStem, sourceClass });
  const noun = issue('nnc:ordinary', source,
    runtime.issueCanonicalNncOperationFrame(source, { subject: '3common', state: 'absolutive' }));
  assert.equal(noun.authorizationStatus, 'authorized', noun.blockReason);
  const parent = noun.canonicalResult;
  assert.equal(parent.wordSurface, nounSurface);
  assert.equal(parent.formulaRealization, nounFormula);
  const inventory = runtime.getClassicalNahuatlDenominalVncOperationPathInventory({ canonicalNncResult: parent });
  const paths = inventory.pathChoices.filter(path => path.operationPath.join('>') === 'inceptive-ti');
  const makeRequest = (verbClass, tense) => {
    const path = paths.find(candidate => candidate.finalClassChoice === verbClass);
    assert.ok(path);
    return {
      canonicalNncResult: parent, operationPath: path.operationPath, classChoices: path.classChoices,
      subject: '3sg', mood: 'indicative', tense,
    };
  };
  const present = makeRequest(verbClass, 'present');
  const preview = runtime.evaluateClassicalNahuatlDenominalVnc(present);
  assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
  assert.equal(runtime.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const made = issue('vnc:denominal', present);
  assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
  const verb = made.canonicalResult;
  assert.equal(verb.canonicalNncResult, parent);
  assert.equal(verb.operationFrame.targetStem, verbStem);
  assert.equal(verb.operationFrame.targetClass, verbClass);
  assert.equal(verb.operationFrame.objectCount, 0);
  assert.equal(verb.formulaRealization, `#0-0(${verbStem})0+0-0#`);
  assert.equal(verb.surfaceRealization, verbSurface);
  // Canvas 23080 makes consonant-final nounstems Class A here.
  const preterit = issue('vnc:denominal', makeRequest(verbClass, 'preterit'));
  assert.equal(preterit.authorizationStatus, 'authorized', preterit.blockReason);
  assert.equal(preterit.canonicalResult.surfaceRealization, perfective);
  assert.equal(preterit.canonicalResult.formulaRealization, perfectiveFormula);
  assert.equal(paths.some(candidate => candidate.finalClassChoice === 'B'), false);
  assert.throws(() => issue('vnc:denominal', { ...present, canonicalNncResult: { ...parent } }), /forbidden-authority/u);
}


test('§54.2.1 mahuiztli → Class A mahuizti → mahuiztic “become respected”', async () => {
  await proveInceptiveTi({
    nounStem: 'mahui-z', sourceClass: 'tli-1', nounSurface: 'mahuiztli', nounFormula: '#0-0(mahui-z)tli-0#',
    verbStem: 'mahui-z-ti', verbSurface: 'mahuizti', verbClass: 'A', perfective: 'mahuiztic',
    perfectiveFormula: '#0-0(mahui-z-ti)0+c-0#',
  });
});
