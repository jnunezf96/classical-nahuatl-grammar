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


const examples=[
  ['Otompan','Otom','pan',null,'Otom-pan'],
  ['Mixtēcapan','Mix-tē-⎕-ca','pan',null,'Mix-tē-⎕-ca-pan'],
  ['Tepanēcapan','Te-pan-ē-ca','pan',null,'Te-pan-ē-ca-pan'],
  ['Teōhuahcatlān','Teō-huah-0-⎕-ca','tlā-n',null,'Teō-huah-0-⎕-ca-tlā-n'],
  ['Chichimēcatlālpan','Chichi-mē-⎕-ca','tlāl-pan',null,'Chichi-mē-⎕-ca-tlāl-pan'],
  ['Mēxihcatzinco','Mē-xi-h-⎕-ca',null,'tzin','Mē-xi-h-⎕-ca-tzin-co'],
  ['Cōlhuahtzinco','Cōl-huah-0',null,'tzin','Cōl-huah-0-tzin-co'],
  ['Cōlhuahcatōnco','Cōl-huah-0-⎕-ca',null,'tōn','Cōl-huah-0-⎕-ca-tōn-co'],
];
for(const [surface,gentilicStem,matrixStem,affectiveMatrix,predicate] of examples)test(surface,()=>{
  const source=affectiveMatrix?{gentilicStem,affectiveMatrix}:{gentilicStem,matrixStem};
  const request={constructionKind:'place-name',formation:affectiveMatrix?'gentilic-affective-co':'gentilic-incorporated-place',
    source,usage:'adverbial'};
  const preview=authorized(r.evaluatePlaceGentilicNnc(request));
  assert.equal(r.captureClassicalGrammarApplicationResult(preview, 'preview-check').authorizationStatus, 'blocked');
  const result=make('nnc:place-gentilic',request);
  assert.equal(result.wordSurface,surface);
  assert.equal(result.formulaRealization,`#Ø-Ø(${predicate})⎕-Ø#`);
});
