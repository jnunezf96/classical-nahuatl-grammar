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
for(const [stem,nounClass,singular,plural] of [
  ['Otomi','tl','nOtomitl','tOtomih'],['Nāhua','tl','niNāhuatl','tiNāhuah'],
  ['Yopih','zero','niYopih','tiYopihmeh'],['Cuā-ta','tl','niCuātatl','tiCuātah'],
]) for(const [subject,name] of [['1sg',singular],['1pl',plural]]) test(name,()=>{
  const request={constructionKind:'gentilic',formation:'nonlocative-absolutive',
    source:{gentilicStem:stem},subject,nounClass,animacy:'animate'};
  const preview=authorized(r.evaluatePlaceGentilicNnc(request));
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const result=make('nnc:place-gentilic',request);
  assert.equal(result.wordSurface,name);
  const person = name.slice(0, name.indexOf(stem[0]));
  const number = subject === '1sg' ? (nounClass === 'zero' ? '0-0' : 'tl-0')
    : nounClass === 'zero' ? 'm-eh' : '0-h';
  assert.equal(result.formulaRealization,`#${person}-0(${stem})${number}#`);
});
