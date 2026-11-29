import test from 'node:test';
import assert from 'node:assert/strict';
import {createRuntimeInstance} from '../runtime/create_runtime.mjs';
import {exportClassicalGrammarWorkspaceHistoryReloadState as save,restoreClassicalGrammarWorkspaceHistoryReloadState as restore} from '../application/classical/grammar_workspace_history.mjs';
const runtime=async()=>{const r=(await createRuntimeInstance({documentObject:{getElementById:()=>null,addEventListener(){}}})).runtimeObject;return r;};
const record=(r,result,label)=>r.completeClassicalGrammarWorkspaceUserAction(r.beginClassicalGrammarWorkspaceUserAction(label),result);
const numeral=(r,value)=>r.executeClassicalGrammarApplicationRequest({operationId:'grammar:nominal-construction',args:[{constructionKind:'cardinal-numeral-nnc',value,classifier:'basic',countKind:'ordinary',subject:'3common',state:'absolutive',animacy:'nonanimate'}]}).canonicalResult;
test('partial history preserves ancestor-complete siblings, clears omitted selection, and next Make starts a real root',async()=>{
 const r=await runtime(),a=numeral(r,1),b=numeral(r,2),c=numeral(r,3);
 const first=record(r,a,'Supported');
 const lost=record(r,b,'Unavailable');
 const dependent=record(r,c,'Dependent');
 r.forkClassicalGrammarWorkspaceHistory(first.nodeId,'Supported sibling');
 const sibling=record(r,numeral(r,5),'Sibling');
 r.continueClassicalGrammarWorkspaceFrom(dependent.nodeId);
 // Simulate a genuinely issued future family without its replay adapter, not a forged Result.
 const limited=Object.create(r);Object.defineProperty(limited,'getClassicalNahuatlNominalConstructionReloadInputs',{value:v=>v===b?null:r.getClassicalNahuatlNominalConstructionReloadInputs(v)});
 const saved=save(limited);assert.equal(saved.status,'partial');assert.deepEqual(saved.nodes.map(n=>n.nodeId),[first.nodeId,sibling.nodeId]);assert.equal(saved.branches.find(b=>b.branchId===sibling.branchId).anchorNodeId,first.nodeId);assert.deepEqual(saved.omitted.map(n=>[n.nodeId,n.reason]),[[lost.nodeId,'unsupported-result'],[dependent.nodeId,'ancestor-unavailable']]);assert.equal(saved.currentNodeId,'');assert.equal(saved.currentBranchId,'');
 const fresh=await runtime();assert(restore(fresh,JSON.parse(JSON.stringify(saved))));const snapshot=fresh.getClassicalGrammarWorkspaceHistorySnapshot();assert.equal(snapshot.currentNodeId,'');assert.equal(snapshot.currentBranchId,'');assert.equal(snapshot.nodes.length,2);assert.equal(fresh.recoverClassicalGrammarWorkspaceResult(),null);
 const made=numeral(fresh,4),next=record(fresh,made,'New Make');assert.equal(next.parentNodeId,'');assert.notEqual(next.branchId,first.branchId);
 for(const mutation of [s=>s.omitted.push({...s.omitted[0]}),s=>s.omitted[0].nodeId=s.nodes[0].nodeId]){const bad=structuredClone(saved);mutation(bad);assert.equal(restore(fresh,bad),false);}
});
test('one replay graph preserves accepted Result identity in History and rejects copied shared roots',async()=>{
 const {exportClassicalResultReloadRecipe:exportGraph,replayClassicalResultReloadRecipe:replayGraph}=await import('../application/classical/result_reload.mjs');
 const r=await runtime(),a=numeral(r,1),node=record(r,a,'Accepted numeral'),history=save(r);
 const graph=exportGraph(r,{result:a,historyEntry0:a});assert.equal(graph.roots.result,graph.roots.historyEntry0);
 const fresh=await runtime(),roots=replayGraph(fresh,structuredClone(graph));assert(restore(fresh,history,{[node.nodeId]:roots.historyEntry0}));assert.equal(fresh.recoverClassicalGrammarWorkspaceResult(node.nodeId).canonicalResult,roots.result);
 assert.equal(restore(fresh,history,{[node.nodeId]:{...roots.result}}),false);assert.equal(restore(fresh,history,{wrong:roots.result}),false);
});
test('History graph budget cannot evict supported accepted work', async () => {
 const {readFileSync} = await import('node:fs');
 const vm = await import('node:vm');
 const {MAX_RESULT_LINK_NODES} = await import('../application/classical/compact_result_link.mjs');
 const {exportClassicalResultReloadRecipe: exportGraph} = await import('../application/classical/result_reload.mjs');
 const r = await runtime();
 const current = numeral(r, 1);
 const historyRoots = Object.fromEntries(Array.from({length: MAX_RESULT_LINK_NODES}, (_, index) => [
  `historyEntry${index}`, numeral(r, 2),
 ]));
 assert.equal(exportGraph(r, historyRoots)?.nodes.length, MAX_RESULT_LINK_NODES);
 assert.equal(exportGraph(r, {result: current, ...historyRoots}), null);

 const code = readFileSync(new URL('../ui/rendering/rendering.mjs', import.meta.url), 'utf8');
 const start = code.indexOf('          const coreRoots = { result: current');
 const end = code.indexOf('          // A portable Result already supplies the edit root', start);
 assert.ok(start >= 0 && end > start, 'combined History export fallback is present');
 const ctx = vm.createContext({
  targetObject: r, exportClassicalResultReloadRecipe: exportGraph, current,
  source: null, captures: {}, operandRoots: {}, historyRoots, history: {status: 'supported'},
  historyGraphRoots: {}, historyEntries: Object.keys(historyRoots),
 });
 const result = vm.runInContext(code.slice(start, end) + '\n({mixedRecipe,mixedHistory,mixedHistoryRoots})', ctx);
 assert.ok(result.mixedRecipe);
 assert.equal(result.mixedHistory.status, 'unsupported');
 assert.equal(result.mixedHistory.reason, 'combined-graph-limit');
 assert.equal(result.mixedHistoryRoots, undefined);
 assert.deepEqual(Object.keys(result.mixedRecipe.roots), ['result']);
});


test('legacy portable verbal links reissue the exact six-node Owner graph', async () => {
 const link = '19/3enuqcjbp2c3t080gfcdnm6q64lcmn8q9ddhks90as10rbldhq6is3cckmmuojaclhn810oorfcdkc9apdehks90as18srgclhmipj9ccmn0sjfd9im6t39epig8corfcdk6i8a81vp1j3dthmgq9418srgclhmipj9ccmn0sjfd9im6t39epio8cbjcu1dkmsp39cdgn8qbmcm11o74pbjcln78a911jedjo12cdgnasr1ehkncp9qehsn0p9dehrmuej8elgjkorfcdkc9apdd1qm30a76s35cdkmcqb35lo74rraclhn8qbmcko0n07vm4333dthmhh5b5lq6jh41bg53je1im6qb6d5hiqs3idtl6aorkd5r6b0a76s35cdkmcqb35lo74rraclhn8qbmcm232sr7gbd5n68qb3c5q6itj5g8e1p6asr5dpq2236sr7ki0eb1e1o6oqb3c5q6itj579q7is355lq7erpqcpkmsobc5lkm2ej3dthmhh5b5lq6jh4179hmuor8oiliqt395lm6jh41g53je1im6qb6d5hiqs3idtl6aorkd5r6b11jedjj01e0fvo87m6rr3d32ambbkd4mmoqe4g5e0gdlqmot39e1m6abbfc9l6aorkg43delm78qbgdhiiqrr2d9im6t4465pmf0mqbechkm6obkd5r6b0gs3iclpmarjk446dpmf940vm2s3gdhkm6obkd5r6aejkf5o6abbketnjkpj9dpgmobb9c4t66rr3d32ambbkd4mmoqe4g4t66rr3d32ambbkd4mmoq9ddhks90c14rjfdppn0pb3d5j6iopdd1qmqobeic0/p1/W251bGwsbnVsbCxudWxsLFsie1wib3BlcmF0aW9uSWRcIjpcInZuYzphcHBsaWNhdGlvblwiLFwiYXJnc1wiOlt7XCJzb3VyY2VTdGVtXCI6XCJjb2NoaVwiLFwidmVyYkNsYXNzXCI6XCJCXCIsXCJzb3VyY2VWYWxlbmNlXCI6XCJpbnRyYW5zaXRpdmVcIixcInNvdXJjZVN1YmplY3RcIjpcIjNzZ1wiLFwic3ViamVjdFwiOlwiMXNnXCIsXCJtb29kXCI6XCJpbmRpY2F0aXZlXCIsXCJ0ZW5zZVwiOlwicHJlc2VudFwiLFwiZGVyaXZhdGlvblR5cGVcIjpcImNhdXNhdGl2ZVwiLFwiY2F1c2F0aXZlT2JqZWN0S2luZFwiOlwic3BlY2lmaWMtcHJvamVjdGl2ZVwiLFwiZGVyaXZhdGlvbk9wdGlvbklkXCI6XCJjYXVzYXRpdmU6dHlwZS10d286aHVhOmNvY2jEqy1odWFcIn1dfSIsW11dLFsie1wib3BlcmF0aW9uSWRcIjpcInZuYzpzZW50ZW5jZS1yZXN1bHRcIixcImFyZ3NcIjpbe1wiJGRlcGVuZGVuY3lcIjowfV19IixbM11dLFsie1wib3BlcmF0aW9uSWRcIjpcInZuYzphcHBsaWNhdGlvblwiLFwiYXJnc1wiOlt7XCIkZGVwZW5kZW5jeVwiOjB9LHtcInN1YmplY3RcIjpcIjFzZ1wiLFwibW9vZFwiOlwiaW5kaWNhdGl2ZVwiLFwidGVuc2VcIjpcInByZXNlbnRcIixcInJlcXVlc3RlZERlcml2YXRpb25cIjpcImFwcGxpY2F0aXZlXCIsXCJyZXF1ZXN0ZWRWb2ljZVwiOlwiYWN0aXZlXCIsXCJhcHBsaWNhdGl2ZU9iamVjdEtpbmRcIjpcInNwZWNpZmljLXByb2plY3RpdmVcIixcImFwcGxpY2F0aXZlT2JqZWN0UGVyc29uXCI6XCIzc2dcIn0se31dLFwiaW5wdXRJc3N1ZXJcIjpcInZuYy1jb250aW51YXRpb25cIn0iLFs0XV0sWyJ7XCJvcGVyYXRpb25JZFwiOlwidm5jOnNlbnRlbmNlLXJlc3VsdFwiLFwiYXJnc1wiOlt7XCIkZGVwZW5kZW5jeVwiOjB9XX0iLFs1XV0sWyJ7XCJvcGVyYXRpb25JZFwiOlwidm5jOmFwcGxpY2F0aW9uXCIsXCJhcmdzXCI6W3tcIiRkZXBlbmRlbmN5XCI6MH0se1wic3ViamVjdFwiOlwiMXNnXCIsXCJtb29kXCI6XCJpbmRpY2F0aXZlXCIsXCJ0ZW5zZVwiOlwicHJlc2VudFwiLFwicmVxdWVzdGVkRGVyaXZhdGlvblwiOlwiYXBwbGljYXRpdmVcIixcInJlcXVlc3RlZFZvaWNlXCI6XCJhY3RpdmVcIixcImFwcGxpY2F0aXZlT2JqZWN0S2luZFwiOlwibm9uc3BlY2lmaWMtaHVtYW5cIixcImFwcGxpY2F0aXZlT2JqZWN0UGVyc29uXCI6XCJcIn0se31dLFwiaW5wdXRJc3N1ZXJcIjpcInZuYy1jb250aW51YXRpb25cIn0iLFs2XV0sWyJ7XCJvcGVyYXRpb25JZFwiOlwidm5jOnNlbnRlbmNlLXJlc3VsdFwiLFwiYXJnc1wiOlt7XCIkZGVwZW5kZW5jeVwiOjB9XX0iLFs3XV1d';
 const {replayLegacyPortableVncLink} = await import('../application/classical/construction_link_reload.mjs');
 const {decodeClassicalConstructionNumber, encodeClassicalConstructionNumber} =
  await import('../application/classical/construction_number_codec.mjs');
 const events = new EventTarget();
 const notifications = [];
 events.addEventListener('classical:grammar-workspace-history-updated', event => notifications.push(event.detail));
 const {runtimeObject: r} = await createRuntimeInstance({
  portableMakeEnabled: true,
  documentObject: {
   getElementById: () => null,
   addEventListener() {},
   dispatchEvent(event) {
    events.dispatchEvent(event);
    if (event.type === 'classical:grammar-workspace-history-updated') {
     throw new Error('simulated History notification failure');
    }
   },
  },
 });
 const imported = replayLegacyPortableVncLink(r, link);
 assert.ok(imported);
 assert.equal(imported.result.sentenceSurfaceDisplay, 'Nictēcochītililia');
 assert.equal(imported.results.length, 6);
 assert.equal(imported.results.at(-1), imported.result);
 assert.deepEqual(imported.results.filter(result => result.vncApplicationFrame)
  .map(result => result.sentenceSurfaceDisplay), ['Niccochītia', 'Niccochītilia', 'Nictēcochītililia']);
 for (let index = 1; index < imported.results.length; index++) {
  assert.deepEqual(r.classicalPortableMake.requestFor(imported.results[index]).dependencies,
   [imported.results[index - 1]]);
 }
 const {importClassicalPortableHistory} = await import('../application/classical/grammar_workspace_history.mjs');
 notifications.length = 0;
 const emptyHistory = r.getClassicalGrammarWorkspaceHistorySnapshot();
 for (const invalid of [
  imported.results.slice(1),
  [...imported.results.slice(0, -1), {...imported.result}],
  [...imported.results, imported.result],
  [...imported.results].reverse(),
 ]) {
  assert.equal(importClassicalPortableHistory(r, invalid), false);
  assert.deepEqual(r.getClassicalGrammarWorkspaceHistorySnapshot(), emptyHistory);
 }
 assert.equal(importClassicalPortableHistory(r, imported.results), true);
 const history = r.getClassicalGrammarWorkspaceHistorySnapshot();
 assert.equal(importClassicalPortableHistory(r, imported.results), false);
 assert.deepEqual(r.getClassicalGrammarWorkspaceHistorySnapshot(), history);
 assert.deepEqual(notifications, [history]);
 assert.equal(history.nodes.length, 6);
 for (const [index, entry] of history.nodes.entries()) {
  assert.equal(r.recoverClassicalGrammarWorkspaceResult(entry.nodeId).canonicalResult, imported.results[index]);
  assert.equal(entry.recordRole, index === 5 ? 'temporal-step' : 'semantic-dependency');
  assert.deepEqual(entry.dependencyNodeIds, index ? [history.nodes[index - 1].nodeId] : []);
 }
 assert.deepEqual(history.branches[0].nodeIds, [history.nodes[5].nodeId]);
 assert.equal(history.canUndo, false);
 assert.equal(r.continueClassicalGrammarWorkspaceFrom(history.nodes[3].nodeId).canonicalResult, imported.results[3]);
 assert.equal(r.getClassicalGrammarWorkspaceHistorySnapshot().currentNodeId, history.currentNodeId);
 assert.equal(r.forkClassicalGrammarWorkspaceHistory(history.nodes[3].nodeId), null);
 const advanced = record(r, numeral(r, 2), 'New Make');
 assert.equal(advanced.parentNodeId, history.currentNodeId);
 const saved = structuredClone(save(r));
 assert.equal(saved.status, 'supported');
 const {runtimeObject: fresh} = await createRuntimeInstance({
  portableMakeEnabled: true,
  documentObject: {getElementById: () => null, addEventListener() {}},
 });
 const invalid = structuredClone(saved);
 invalid.nodes[2].dependencyNodeIds = [invalid.nodes[0].nodeId];
 assert.equal(restore(fresh, invalid), false);
 const forgedBranch = structuredClone(saved);
 forgedBranch.branches.push({branchId: 'branch-2', anchorNodeId: saved.nodes[0].nodeId, label: 'Forged', nodeIds: []});
 forgedBranch.currentNodeId = saved.nodes[0].nodeId;
 forgedBranch.currentBranchId = 'branch-2';
 assert.equal(restore(fresh, forgedBranch), false);
 assert.equal(restore(fresh, saved), true);
 const reopened = fresh.getClassicalGrammarWorkspaceHistorySnapshot();
 assert.equal(reopened.nodes.length, 7);
 assert.equal(reopened.currentNodeId, advanced.nodeId);
 const read = id => fresh.recoverClassicalGrammarWorkspaceResult(id).canonicalResult;
 for (const entry of reopened.nodes.slice(0, 6)) {
  assert.deepEqual(fresh.classicalPortableMake.requestFor(read(entry.nodeId)).dependencies,
   entry.dependencyNodeIds.map(read));
 }
 const [version, payload, format, suffix] = link.split('/');
 const {blueprint} = decodeClassicalConstructionNumber(version + '/' + payload);
 const conflicting = structuredClone(blueprint);
 conflicting.nodes[3].choices.find(choice => choice.choiceId === 'subject').value = '2sg';
 const alteredNumber = encodeClassicalConstructionNumber(conflicting);
 assert.ok(alteredNumber);
 assert.equal(replayLegacyPortableVncLink(r, alteredNumber + '/' + format + '/' + suffix), null);
});
