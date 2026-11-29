import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.3b xoxōhuiya “become green” preserves Class B hui → hui-ya', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const source = r.issueCanonicalNncSourceFrame({stem: 'xō', sourceClass: 'tl-1-a'});
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const noun = issue('nnc:ordinary', source,
    r.issueCanonicalNncOperationFrame(source, {subject: '3common', state: 'absolutive'}));
  assert.equal(noun.authorizationStatus, 'authorized', noun.blockReason);
  assert.equal(noun.canonicalResult.wordSurface, 'xōtl');
  const preparation = r.issueClassicalNahuatlDenominalVerbalStemPreparation(source, {
    operationId: 'inceptive-hui', stemShape: 'short',
  });
  assert.equal(r.isClassicalNahuatlDenominalVerbalStemPreparation(preparation), true);
  const request = {canonicalNncSourceFrame: source, verbalStemPreparationFrame: preparation,
    operationPath: ['inceptive-hui', 'inceptive-hui-ya'],
    classChoices: {'inceptive-hui': 'B', 'inceptive-hui-ya': 'B'}, subject: '3sg', mood: 'indicative'};
  for (const [tense, surface, formula] of [
    ['present', 'xoxōhuiya', '#0-0(xo-xō-hui-ya)0+0-0#'],
    ['preterit', 'xoxōhuix', '#0-0(xo-xō-hui-x)0+⎕-0#'],
  ]) {
    const preview = r.evaluateClassicalNahuatlDenominalVnc({...request, tense});
    assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
    assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
    const made = issue('vnc:denominal', {...request, tense});
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    const result = made.canonicalResult;
    assert.equal(result.sourceFrame.canonicalNncSourceFrame, source);
    assert.equal(result.sourceFrame.verbalStemPreparationFrame, preparation);
    assert.equal(result.operationFrame.targetStem, 'xo-xō-hui-ya');
    const prior = result.operationFrame.sourceFrame.priorOperationFrame;
    assert.equal(prior.targetStem, 'xo-xō-hui');
    assert.equal(prior.targetClass, 'B');
    assert.equal(prior.sourceFrame.verbalStemPreparationFrame, preparation);
    assert.equal(result.operationFrame.targetClass, 'B');
    assert.equal(result.operationFrame.objectCount, 0);
    assert.equal(result.surfaceRealization, surface);
    assert.equal(result.formulaRealization, formula);
  }
  const plain = r.issueClassicalNahuatlDenominalVerbalStemPreparation(source, {
    operationId: 'inceptive-hui', stemShape: 'plain',
  });
  const comparison = issue('vnc:denominal', {...request, verbalStemPreparationFrame: plain, tense: 'present'});
  assert.equal(comparison.authorizationStatus, 'authorized', comparison.blockReason);
  assert.equal(comparison.canonicalResult.surfaceRealization, 'xōhuiya');
  assert.notEqual(comparison.canonicalResult.surfaceRealization, 'xoxōhuiya');
  assert.equal(r.evaluateClassicalNahuatlDenominalVnc({...request, verbalStemPreparationFrame: {...preparation},
    tense: 'present'}).authorizationStatus, 'blocked');
  assert.equal(issue('vnc:denominal', {...request, verbalStemPreparationFrame: {...preparation},
    tense: 'present'}).authorizationStatus, 'blocked');
});
