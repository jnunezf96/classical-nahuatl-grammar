import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

const names = [
  ['Ōl', 'Ōlmān'],
  ['Chīchī', 'Chīchīmān'],
  ['Ā-cōl', 'Ācōlmān'],
  ['Ōztō', 'Ōztōmān'],
];

for (const [embedStem, wordSurface] of names) {
  test(`§48.2.3 ${wordSurface} preserves the area-place matrix`, async () => {
    const {runtimeObject:r} = await createRuntimeInstance({
      documentObject:{getElementById:()=>null,addEventListener(){}},
    });
    const request = {constructionKind:'place-name', formation:'n-man',
      source:{embedStem}, usage:'adverbial'};
    const preview = r.evaluatePlaceGentilicNnc(request);
    assert.equal(preview.authorizationStatus, 'authorized', preview.blockReason);
    assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
    const made = r.executeClassicalGrammarApplicationRequest({
      operationId:'nnc:place-gentilic', args:[request],
    });
    assert.equal(made.authorizationStatus, 'authorized', made.blockReason);
    const result = made.canonicalResult;
    assert.equal(result.wordSurface, wordSurface);
    assert.equal(result.formulaRealization, `#Ø-Ø(${embedStem}-mā-n)⎕-Ø#`);
    assert.equal(result.formationFrame.sourceStem, embedStem);
    assert.equal(result.finiteFrame.subjectReference, 'unique-socially-designated-place');
    if (embedStem === 'Chīchī') {
      const dogContrast = r.evaluatePlaceGentilicNnc({...request,source:{embedStem:'Chichi'}});
      assert.notEqual(dogContrast.formulaRealization, result.formulaRealization);
      assert.notEqual(dogContrast.wordSurface, wordSurface);
    }
  });
}
