import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

test('§54.2.4 tlāhuia “glow” is an intransitive Class C denominal', async () => {
  const {runtimeObject: r} = await createRuntimeInstance({
    documentObject: {getElementById: () => null, addEventListener() {}},
  });
  const canvas = readFileSync(new URL('../../ANDREWS_TRANSCRIPTION_CANVAS.md', import.meta.url), 'utf8');
  const passage = canvas.match(/^\(tlāhui-ā\)[^\n]*\n[^\n]*\n[^\n]*/mu)?.[0];
  assert.ok(passage);
  assert.match(passage, /to glow; \(for a candle, etc\.\) to cast a light\/radiate\nlight/u);
  assert.match(passage, /\(for a person with a torch, etc\.\) to light the way/u);
  assert.match(passage, /Contrast the transitive stem tla-\(tlā-huiā\)/u);
  const issue = (operationId, ...args) => r.executeClassicalGrammarApplicationRequest({operationId, args});
  const source = r.issueCanonicalNncSourceFrame({stem: 'tlāhui', sourceClass: 'tl-2-b-i'});
  const nominal = issue('nnc:ordinary', source,
    r.issueCanonicalNncOperationFrame(source, {subject: '3common', state: 'absolutive'}));
  assert.equal(nominal.authorizationStatus, 'authorized', nominal.blockReason);
  const noun = nominal.canonicalResult;
  assert.equal(noun.wordSurface, 'tlāhuitl');
  assert.equal(noun.formulaRealization, '#0-0(tlāhui)tl-0#');
  const request = {canonicalNncResult: noun, operationId: 'inceptive-a',
    subject: '3sg', mood: 'indicative'};
  for (const [classChoice, tense, surface, formula] of [
    ['C', 'present', 'tlāhuia', '#0-0(tlāhui-a)0+0-0#'],
    ['C', 'preterit', 'tlāhuih', '#0-0(tlāhui-h)0+⎕-0#'],
  ]) {
    const selected = {...request, classChoice, tense};
    const preview = r.evaluateClassicalNahuatlDenominalVnc(selected);
    assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
    assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
    const made = issue('vnc:denominal', selected);
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    const result = made.canonicalResult;
    assert.equal(result.canonicalNncResult, noun);
    assert.equal(result.canonicalNncSourceProjection.canonicalSourceFrame, source);
    assert.equal(result.operationFrame.targetStem, 'tlāhui-ā');
    assert.equal(result.operationFrame.targetClass, classChoice);
    assert.equal(result.operationFrame.objectCount, 0);
    assert.equal(result.surfaceRealization, surface);
    assert.equal(result.formulaRealization, formula);
  }
  assert.throws(() => issue('vnc:denominal', {...request, classChoice: 'C', tense: 'present',
    canonicalNncResult: {...noun}}), /forbidden-authority/u);
  const contrast = issue('vnc:application', {sourceStem: 'tlā-huiā', verbClass: 'C',
    sourceValence: 'projective-nonhuman', objectKind: 'nonspecific-nonhuman',
    subject: '3sg', mood: 'indicative', tense: 'present'});
  assert.equal(contrast.authorizationStatus, 'authorized', contrast.blockReason);
  assert.equal(contrast.canonicalResult.resultFrame.surfaceRealization, 'tlatlāhuia');
  assert.equal(contrast.canonicalResult.resultFrame.formulaRealization, '#0-0+tla(tlā-huia)0+0-0#');

});
