import assert from 'node:assert/strict';
import test from 'node:test';
import { createRuntimeInstance } from '../runtime/create_runtime.mjs';

async function proveInceptiveTi({ nounStem, nounSurface, nounFormula, verbStem, verbSurface, verbClass, perfective, perfectiveFormula, classContrast, sourceClass = 'tl-1-a', animalSubject = false }) {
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
      ...(animalSubject ? { subjectAnimacy: 'animate', subjectHumanness: 'nonhuman' } : {}),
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
  // Canvas 23080–83 contrasts ā-ti (Class A) with tlāca-t (Class B).
  const preterit = issue('vnc:denominal', makeRequest(verbClass, 'preterit'));
  assert.equal(preterit.authorizationStatus, 'authorized', preterit.blockReason);
  assert.equal(preterit.canonicalResult.surfaceRealization, perfective);
  assert.equal(preterit.canonicalResult.formulaRealization, perfectiveFormula);
  if (animalSubject) {
    for (const result of [verb, preterit.canonicalResult]) {
      const participant = result.canonicalVncFrame.resultFrame.participantProjection.targetSubject;
      assert.equal(participant.animacy, 'animate');
      assert.equal(participant.humanness, 'nonhuman');
      assert.equal(participant.category, '3sg');
    }
  }
  if (classContrast) {
    const differentClass = issue('vnc:denominal', makeRequest(verbClass === 'A' ? 'B' : 'A', 'preterit'));
    assert.equal(differentClass.authorizationStatus, 'authorized', differentClass.blockReason);
    assert.equal(differentClass.canonicalResult.surfaceRealization, classContrast);
  } else {
    assert.equal(paths.some(candidate => candidate.finalClassChoice === 'B'), false);
  }
  assert.throws(() => issue('vnc:denominal', { ...present, canonicalNncResult: { ...parent } }), /forbidden-authority/u);
}

test('§54.2.1 ātl → Class A āti → ātic', async () => {
  await proveInceptiveTi({
    nounStem: 'ā', nounSurface: 'ātl', nounFormula: '#0-0(ā)tl-0#',
    verbStem: 'ā-ti', verbSurface: 'āti', verbClass: 'A', perfective: 'ātic',
    perfectiveFormula: '#0-0(ā-ti)0+c-0#', classContrast: 'āt',
  });
});

test('§54.2.1 tlācatl → Class B tlācati → tlācat “be born”', async () => {
  // Canvas 23006–07 glosses tlāca-ti “be born” and also applies it to animals.
  await proveInceptiveTi({
    nounStem: 'tlāca', nounSurface: 'tlācatl', nounFormula: '#0-0(tlāca)tl-0#',
    verbStem: 'tlāca-ti', verbSurface: 'tlācati', verbClass: 'B', perfective: 'tlācat',
    perfectiveFormula: '#0-0(tlāca-t)0+⎕-0#', classContrast: 'tlācatic',
  });
});

test('§54.2.1 tlācati and tlācat admit a 3sg animate nonhuman subject', async () => {
  await proveInceptiveTi({
    nounStem: 'tlāca', nounSurface: 'tlācatl', nounFormula: '#0-0(tlāca)tl-0#',
    verbStem: 'tlāca-ti', verbSurface: 'tlācati', verbClass: 'B', perfective: 'tlācat',
    perfectiveFormula: '#0-0(tlāca-t)0+⎕-0#', classContrast: 'tlācatic', animalSubject: true,
  });
});

test('§54.2.1 tlācohtli → Class A tlācohti → tlācohtic “work hard”', async () => {
  await proveInceptiveTi({
    nounStem: 'tlācoh', sourceClass: 'tli-1', nounSurface: 'tlācohtli', nounFormula: '#0-0(tlācoh)tli-0#',
    verbStem: 'tlācoh-ti', verbSurface: 'tlācohti', verbClass: 'A', perfective: 'tlācohtic',
    perfectiveFormula: '#0-0(tlācoh-ti)0+c-0#',
  });
});
