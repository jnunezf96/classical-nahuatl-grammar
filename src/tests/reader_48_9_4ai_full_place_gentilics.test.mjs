import assert from 'node:assert/strict';
import test from 'node:test';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';

const {runtimeObject:r} = await createRuntimeInstance({
  documentObject:{getElementById:()=>null,addEventListener(){}},
});
const authorized = result => {
  assert.equal(result.authorizationStatus,'authorized',result.blockReason);
  return result;
};
const make = (operationId,...args) =>
  authorized(r.executeClassicalGrammarApplicationRequest({operationId,args})).canonicalResult;

for(const [embedStem,formation,placeMatrix,surfaceStem] of [
  ['Huexō','tlah','tlah','Huexōtlah'],['Cōā','tzalan','tzālan','Cōātzālan'],
]) for(const [subject,person,number,ending] of [['1sg','ni','tl-0','tl'],['1pl','ti','0-h','h']]) {
  test(person+surfaceStem+'ca'+ending,()=>{
    const place=make('nnc:place-gentilic',{constructionKind:'place-name',formation,usage:'adverbial',source:{embedStem}});
    const request={constructionKind:'gentilic',formation:'ca-full-place',canonicalNncResult:place,subject};
    const preview=authorized(r.evaluatePlaceGentilicNnc(request));
    assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
    const result=make('nnc:place-gentilic',request);
    assert.equal(result.canonicalNncResult,place);
    assert.equal(result.wordSurface,person+surfaceStem+'ca'+ending);
    assert.equal(result.formulaRealization,`#${person}-0(${embedStem}-${placeMatrix}-ca)${number}#`);
  });
}
