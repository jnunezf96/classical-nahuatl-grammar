import assert from 'node:assert/strict';
import test from 'node:test';
import { createRuntimeInstance } from '../runtime/create_runtime.mjs';

test('40.7 customary patientives preserve the two productive quantities and deific exception', async () => {
  const { runtimeObject: r } = await createRuntimeInstance({
    documentObject: { getElementById: () => null, addEventListener() {} },
  });
  const cases = [
    { stem: 'chīhua', cls: 'B', valence: 'specific-projective', option: 'lō:chīhua-lō', nonactive: 'chīhua-lō', word: 'chīhualōni' },
    { stem: 'nel-ti-liā', cls: 'C', valence: 'specific-projective', option: 'lō:nel-ti-lī-lō', nonactive: 'nel-ti-lī-lō', word: 'neltilīlōni' },
    {
      stem: 'teō-ti-ā', cls: 'C', valence: 'multiple-object', option: 'lō:teō-ti-lō', nonactive: 'teō-ti-lō', word: 'neteōtilōni',
      sourceObjectRequests: [
        { objectId: 'source-object-1', objectKind: 'specific-projective', objectPerson: '3sg', governor: 'lexical', derivationalLevel: 1 },
        { objectId: 'source-object-2', objectKind: 'reflexive', objectPerson: '3sg', governor: 'lexical', derivationalLevel: 2 },
      ],
    },
  ];
  for (const item of cases) {
    const application = r.requestClassicalVncApplicationResult({ sourceStem: item.stem,
      verbClass: item.cls,
      sourceValence: item.valence,
      ...(!item.sourceObjectRequests ? { objectKind: 'specific-projective', objectPerson: '3sg' } : {}),
      ...(item.sourceObjectRequests ? { sourceObjectRequests: item.sourceObjectRequests } : {}),
      subject: '3sg',
      mood: 'indicative',
      tense: 'customary-present',
      requestedVoice: 'passive',
      nonactiveOptionId: item.option,
    });
    assert.equal(application.authorizationStatus, 'authorized', `${item.stem}: ${application.blockReason}`);
    assert.equal(application.normalizedRequest.verbClass, item.cls);
    assert.equal(application.normalizedRequest.sourceValence, item.valence);
    const record = application.resultFrame.selectedMachineryFrame.nonactiveStemRecord;
    assert.equal(record.nonactiveStem, item.nonactive);
    if (item.stem === 'chīhua') {
      assert.equal(record.sourceIdentityFrame.identityRuleId, 'cn-l20-2-chihua-quantity-allomorphy');
      assert.equal(record.sourceIdentityFrame.nonactiveBasePolicy, 'preserve-long-i-in-both-nonactive-aspects');
    } else if (item.stem === 'nel-ti-liā') {
      assert.equal(record.selectedRuleId, 'cn-l20-2-class-c-final-i-lengthening');
    } else {
      assert.equal(record.selectedRuleId, 'cn-l20-2-class-c-final-i-short');
      const lengthRule = record.optionInventory.options.find(({ optionId }) => optionId === item.option).vowelLengthRuleFrame;
      assert.equal(lengthRule.lexicalAnalysis.analysisId, 'lesson40-documented-deific-short-i-nonactive-exception');
      assert.equal(lengthRule.sourceLengthClass, 'preserve-short-final-i');
    }
    const parent = r.requestClassicalVncSentenceResultFrame(application);
    const request = {
      constructionKind: 'predicate-nominalization',
      nominalizationKind: 'customary-patientive',
      canonicalVncResult: parent,
      subject: '3common',
      state: 'absolutive',
      animacy: 'nonanimate',
    };
    const noun = r.evaluateClassicalNahuatlDeverbalNnc(request);
    assert.equal(noun.authorizationStatus, 'authorized', `${item.stem}: ${noun.blockReason}`);
    assert.equal(noun.wordSurface, item.word);
    assert.ok(noun.sourceFrame.predicateNominalizationVncCaptureFrame.canonicalVncResult === parent);
    const bare = r.evaluateClassicalNahuatlDeverbalNnc({...request, canonicalVncResult: application.resultFrame});
    assert.equal(bare.wordSurface, item.word);
    assert.notEqual(r.evaluateClassicalNahuatlDeverbalNnc({
      ...request,
      canonicalVncResult: { ...parent },
    }).authorizationStatus, 'authorized');
  }
});
