import { exportClassicalResultReloadRecipe, replayClassicalResultReloadRecipe }
  from "./result_reload.mjs?deverbalReload=20261024-8&innerParticle=20261024-1&remainingReload=20261024-1&conjunctReload=20261023-1&nominalReload=20261024-4&complexReload=20261027-1&placeReload=20261027-2&ownerDecision=20261031-2";

const CLASSICAL_GRAMMAR_WORKSPACE_HISTORY_KIND =
  "classical-grammar-workspace-history";
const CLASSICAL_GRAMMAR_WORKSPACE_COMPARISON_KIND =
  "classical-grammar-workspace-comparison";

function freezeList(values = []) {
  return Object.freeze([...values]);
}

function unique(values = []) {
  return [...new Set(values)];
}

export function createClassicalGrammarWorkspaceHistory({
  captureClassicalGrammarApplicationResult = null,
  isClassicalGrammarApplicationResultCapture = null,
  isClassicalGrammarApplicationResult = null,
  getClassicalGrammarApplicationCapabilityNavigator = null,
  isClassicalGrammarApplicationCapabilityNavigator = null,
  portableAddressFor = () => null,
  portableRequestFor = () => null,
  selectPortableAddress = () => false,
} = {}) {
  if (
    typeof captureClassicalGrammarApplicationResult !== "function"
    || typeof isClassicalGrammarApplicationResultCapture !== "function"
    || typeof isClassicalGrammarApplicationResult !== "function"
  ) {
    throw new TypeError(
      "classical-grammar-workspace-history-application-contract-required",
    );
  }

  let records = new Map();
  let branches = new Map();
  const preparedRecords = new WeakMap();
  const issuedSnapshots = new WeakSet();
  const issuedComparisons = new WeakSet();
  let nodeSequence = 0;
  let branchSequence = 0;
  let revision = 0;
  let currentNodeId = "";
  let currentBranchId = "";

  function createBranch(anchorNodeId = "", label = "") {
    branchSequence += 1;
    const branchId = `branch-${branchSequence}`;
    branches.set(branchId, {
      branchId,
      anchorNodeId,
      label: String(label || "").trim(),
      nodeIds: [],
    });
    currentBranchId = branchId;
    currentNodeId = anchorNodeId;
    revision += 1;
    return branchId;
  }

  function ensureBranch() {
    return currentBranchId || createBranch("", "Main");
  }

  function getCapture(value = null, nodeId = "") {
    if (
      value
      && typeof value === "object"
      && value.kind === "classical-grammar-application-result-capture"
      && isClassicalGrammarApplicationResultCapture(value)
    ) {
      return value;
    }
    const slotId = `grammar-workspace-history:${nodeId}`;
    const capture = captureClassicalGrammarApplicationResult(value, slotId);
    return isClassicalGrammarApplicationResultCapture(capture, slotId)
      ? capture
      : null;
  }

  function prepareRecord(value = null, options = {}) {
    const nextSequence = nodeSequence + 1;
    const nodeId = `history-${nextSequence}`;
    const capture = getCapture(value, nodeId);
    if (!capture) return null;
    const applicationResult = capture.applicationResult;
    if (!isClassicalGrammarApplicationResult(applicationResult)
      || applicationResult.authorizationStatus !== "authorized") return null;
    const independent = applicationResult.operationId === "particle:result";
    const parentNodeId = independent ? "" : Object.hasOwn(options, "parentNodeId")
      ? String(options.parentNodeId || "") : currentNodeId;
    if (parentNodeId && (!records.has(parentNodeId)
      || records.get(parentNodeId).recordRole === "semantic-dependency")) return null;
    const newBranch = independent || (!Object.hasOwn(options, "branchId") && !currentBranchId);
    const nextBranchSequence = branchSequence + (newBranch ? 1 : 0);
    const branchId = newBranch ? `branch-${nextBranchSequence}` : Object.hasOwn(options, "branchId")
      ? String(options.branchId || "") : currentBranchId;
    if (!newBranch && !branches.has(branchId)) return null;
    const nextRecords = new Map([...records].map(([key,row])=>[key,{...row,childrenIds:[...row.childrenIds]}]));
    const nextBranches = new Map([...branches].map(([key,row])=>[key,{...row,nodeIds:[...row.nodeIds]}]));
    if (newBranch) nextBranches.set(branchId,{branchId,anchorNodeId:"",label:independent?"Particle Result root":"Main",nodeIds:[]});
    const parent = parentNodeId ? nextRecords.get(parentNodeId) : null;
    nextRecords.set(nodeId,{nodeId,parentNodeId,branchId,depth:parent?parent.depth+1:1,sequence:nextSequence,
      label:independent?applicationResult.operationId:String(options.label || "").trim(),capture,childrenIds:[],
      portableAddress:portableAddressFor(capture.canonicalResult)});
    if(parent)parent.childrenIds.push(nodeId);
    nextBranches.get(branchId).nodeIds.push(nodeId);
    const token=Object.freeze({kind:"prepared-history-record",nodeId});
    preparedRecords.set(token,{revision,nextRecords,nextBranches,nextSequence,nextBranchSequence,nodeId,branchId,newBranch});
    return token;
  }
  function commitRecord(token) {
    const prepared=preparedRecords.get(token);
    if(!prepared || prepared.revision!==revision)return null;
    preparedRecords.delete(token);
    records=prepared.nextRecords;branches=prepared.nextBranches;
    nodeSequence=prepared.nextSequence;branchSequence=prepared.nextBranchSequence;
    currentNodeId=prepared.nodeId;currentBranchId=prepared.branchId;
    revision+=prepared.newBranch?2:1;
    return getNode(currentNodeId);
  }
  function record(value = null, options = {}) {
    return commitRecord(prepareRecord(value,options));
  }

  // Metadata cannot grant grammar authority. All Results are authenticated
  // before replacing any privately held history record.
  function restore(entries, branchRows, selection) {
    if (!Array.isArray(entries) || entries.length > 128
      || !Array.isArray(branchRows) || branchRows.length > 128
      || !selection || typeof selection.currentNodeId !== "string"
      || typeof selection.currentBranchId !== "string") return false;
    const nextRecords = new Map();
    const nextBranches = new Map();
    const boundedLabel = value => typeof value === "string" && value.length <= 200;
    let previousSequence = 0;
    for (const row of entries) {
      const semantic = row?.recordRole === "semantic-dependency";
      if (!row || Object.keys(row).some(key => ![
        "nodeId", "parentNodeId", "branchId", "sequence", "label", "result", "portableAddress", "recordRole", "dependencyNodeIds",
      ].includes(key)) || !Number.isSafeInteger(row.sequence)
        || row.sequence <= previousSequence || row.sequence > 1000000
        || row.nodeId !== `history-${row.sequence}`
        || (semantic ? row.branchId !== "" || row.parentNodeId !== ""
          : !/^branch-[1-9]\d{0,5}$/.test(row.branchId || ""))
        || row.recordRole !== undefined && ![ "semantic-dependency", "temporal-step" ].includes(row.recordRole)
        || typeof row.parentNodeId !== "string" || !boundedLabel(row.label)
        || row.parentNodeId && (!nextRecords.has(row.parentNodeId)
          || nextRecords.get(row.parentNodeId).recordRole === "semantic-dependency")) return false;
      const capture = getCapture(row.result, row.nodeId);
      if (!capture || !isClassicalGrammarApplicationResult(capture.applicationResult)
        || capture.applicationResult.authorizationStatus !== "authorized"
        || capture.operationId === "particle:result" && row.parentNodeId) return false;
      if (row.recordRole !== undefined || row.dependencyNodeIds !== undefined) {
        const dependencies = portableRequestFor(capture.canonicalResult)?.dependencies;
        if (!row.recordRole || !row.portableAddress || !dependencies
          || !Array.isArray(row.dependencyNodeIds) || row.dependencyNodeIds.length !== dependencies.length
          || row.dependencyNodeIds.some((id, index) =>
            nextRecords.get(id)?.capture.canonicalResult !== dependencies[index])) return false;
      }
      const parent = nextRecords.get(row.parentNodeId);
      const record = { ...row, capture,
        ...(row.dependencyNodeIds ? {dependencyNodeIds: freezeList(row.dependencyNodeIds)} : {}), depth: parent ? parent.depth + 1 : 1,
        childrenIds: [] };
      delete record.result;
      nextRecords.set(row.nodeId, record);
      if (parent) parent.childrenIds.push(row.nodeId);
      previousSequence = row.sequence;
    }
    for (const branch of branchRows) {
      if (!branch || Object.keys(branch).some(key => ![
        "branchId", "anchorNodeId", "label", "nodeIds",
      ].includes(key)) || !/^branch-[1-9]\d{0,5}$/.test(branch.branchId || "")
        || nextBranches.has(branch.branchId) || !boundedLabel(branch.label)
        || typeof branch.anchorNodeId !== "string"
        || branch.anchorNodeId && (!nextRecords.has(branch.anchorNodeId)
          || nextRecords.get(branch.anchorNodeId).recordRole === "semantic-dependency")
        || !Array.isArray(branch.nodeIds) || branch.nodeIds.length > 128) return false;
      const members = [...nextRecords.values()].filter(row => row.branchId === branch.branchId);
      if (JSON.stringify(members.map(row => row.nodeId)) !== JSON.stringify(branch.nodeIds)
        || members.length && members[0].parentNodeId !== branch.anchorNodeId) return false;
      nextBranches.set(branch.branchId, { ...branch, nodeIds: [...branch.nodeIds] });
    }
    if ([...nextRecords.values()].some(row =>
      row.recordRole !== "semantic-dependency" && !nextBranches.has(row.branchId))) return false;
    if (selection.currentNodeId && !nextRecords.has(selection.currentNodeId)
      || selection.currentBranchId && !nextBranches.has(selection.currentBranchId)) return false;
    const selectedBranch = nextBranches.get(selection.currentBranchId);
    if (nextRecords.size && (selection.currentNodeId || selection.currentBranchId) && (!selectedBranch || !selection.currentNodeId)
      || !nextRecords.size && (nextBranches.size || selection.currentNodeId || selection.currentBranchId)
      || selectedBranch && !selectedBranch.nodeIds.includes(selection.currentNodeId)
        && selectedBranch.anchorNodeId !== selection.currentNodeId) return false;
    records.clear(); branches.clear();
    for (const [id, row] of nextRecords) records.set(id, row);
    for (const [id, row] of nextBranches) branches.set(id, row);
    nodeSequence = previousSequence;
    branchSequence = Math.max(0, ...[...branches.keys()].map(id => Number(id.slice(7))));
    currentNodeId = selection.currentNodeId;
    currentBranchId = selection.currentBranchId;
    revision += 1;
    return true;
  }

  function getNode(nodeId = "") {
    const record = records.get(String(nodeId || ""));
    if (!record) return null;
    return Object.freeze({
      nodeId: record.nodeId,
      parentNodeId: record.parentNodeId,
      branchId: record.branchId,
      depth: record.depth,
      sequence: record.sequence,
      label: record.label,
      ...(record.portableAddress ? {portableAddress: record.portableAddress} : {}),
      ...(record.recordRole ? {recordRole: record.recordRole, dependencyNodeIds: record.dependencyNodeIds} : {}),
      operationId: record.capture.operationId,
      outputKind: record.capture.outputKind,
      capturedResultRole: record.capture.capturedResultRole,
      childNodeIds: freezeList(record.childrenIds),
      hasExactResult: true,
      exactResultRecoverable: true,
      grammarAuthority: false,
    });
  }

  function recover(nodeId = currentNodeId) {
    return records.get(String(nodeId || ""))?.capture || null;
  }

  function continueFrom(nodeId = "") {
    const record = records.get(String(nodeId || ""));
    if (!record) return null;
    if (record.recordRole === "semantic-dependency") return record.capture;
    currentNodeId = record.nodeId;
    currentBranchId = record.branchId;
    revision += 1;
    if (record.portableAddress) selectPortableAddress(record.capture.canonicalResult, record.portableAddress);
    return record.capture;
  }

  function canUndo() {
    const current = records.get(currentNodeId);
    const branch = branches.get(currentBranchId);
    return Boolean(
      current?.parentNodeId
      && current.branchId === currentBranchId
      && branch?.nodeIds.includes(current.nodeId)
      && records.has(current.parentNodeId)
    );
  }

  function undo() {
    if (!canUndo()) return null;
    const current = records.get(currentNodeId);
    const parent = records.get(current.parentNodeId);
    if (!parent) return null;
    currentNodeId = parent.nodeId;
    revision += 1;
    if (parent.portableAddress) selectPortableAddress(parent.capture.canonicalResult, parent.portableAddress);
    return parent.capture;
  }

  function fork(nodeId = currentNodeId, label = "") {
    const anchor = records.get(String(nodeId || ""));
    if (!anchor || anchor.recordRole === "semantic-dependency") return null;
    const branchId = createBranch(anchor.nodeId, label);
    return Object.freeze({
      branchId,
      anchorNodeId: anchor.nodeId,
      label: branches.get(branchId).label,
      exactAnchorResultRecoverable: true,
      grammarAuthority: false,
    });
  }

  function lineage(nodeId = "") {
    const path = [];
    let cursor = records.get(String(nodeId || "")) || null;
    while (cursor) {
      path.push(cursor);
      cursor = cursor.parentNodeId
        ? records.get(cursor.parentNodeId) || null
        : null;
    }
    return path.reverse();
  }

  function getNavigator(record = null) {
    if (
      !record
      || typeof getClassicalGrammarApplicationCapabilityNavigator
        !== "function"
      || typeof isClassicalGrammarApplicationCapabilityNavigator
        !== "function"
    ) return null;
    const navigator = getClassicalGrammarApplicationCapabilityNavigator(
      record.capture.canonicalResult,
    );
    return isClassicalGrammarApplicationCapabilityNavigator(navigator)
      ? navigator
      : null;
  }

  function compare(leftNodeId = "", rightNodeId = "") {
    const left = records.get(String(leftNodeId || ""));
    const right = records.get(String(rightNodeId || ""));
    if (!left || !right) return null;
    const leftLineage = lineage(left.nodeId);
    const rightLineage = lineage(right.nodeId);
    let sharedCount = 0;
    while (
      sharedCount < leftLineage.length
      && sharedCount < rightLineage.length
      && leftLineage[sharedCount].nodeId === rightLineage[sharedCount].nodeId
    ) sharedCount += 1;
    const ancestor = sharedCount
      ? leftLineage[sharedCount - 1]
      : null;
    const leftPath = leftLineage.slice(sharedCount);
    const rightPath = rightLineage.slice(sharedCount);
    const leftNavigator = getNavigator(left);
    const rightNavigator = getNavigator(right);
    const leftAvailable = leftNavigator?.operations
      ?.filter(operation => operation.availabilityStatus === "available")
      .map(operation => operation.operationId) || [];
    const rightAvailable = rightNavigator?.operations
      ?.filter(operation => operation.availabilityStatus === "available")
      .map(operation => operation.operationId) || [];
    const sharedAvailable = leftAvailable.filter(
      operationId => rightAvailable.includes(operationId),
    );
    const comparison = Object.freeze({
      kind: CLASSICAL_GRAMMAR_WORKSPACE_COMPARISON_KIND,
      version: 1,
      leftNodeId: left.nodeId,
      rightNodeId: right.nodeId,
      commonAncestorNodeId: ancestor?.nodeId || "",
      sameExactResult:
        left.capture.canonicalResult === right.capture.canonicalResult,
      leftOperationPath: freezeList(leftPath.map(
        record => record.capture.operationId,
      )),
      rightOperationPath: freezeList(rightPath.map(
        record => record.capture.operationId,
      )),
      sharedAvailableOperationIds: freezeList(unique(sharedAvailable)),
      leftOnlyAvailableOperationIds: freezeList(unique(
        leftAvailable.filter(operationId => !rightAvailable.includes(
          operationId,
        )),
      )),
      rightOnlyAvailableOperationIds: freezeList(unique(
        rightAvailable.filter(operationId => !leftAvailable.includes(
          operationId,
        )),
      )),
      exactResultsRecoverable: true,
      grammarAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
    });
    issuedComparisons.add(comparison);
    return comparison;
  }

  function isComparison(value = null) {
    return Boolean(
      value
      && issuedComparisons.has(value)
      && value.kind === CLASSICAL_GRAMMAR_WORKSPACE_COMPARISON_KIND
      && value.version === 1
      && value.exactResultsRecoverable === true
      && value.grammarAuthority === false
      && Object.isFrozen(value)
    );
  }

  function snapshot() {
    const value = Object.freeze({
      kind: CLASSICAL_GRAMMAR_WORKSPACE_HISTORY_KIND,
      version: 1,
      revision,
      currentNodeId,
      currentBranchId,
      canUndo: canUndo(),
      nodeCount: records.size,
      branchCount: branches.size,
      nodes: freezeList([...records.keys()].map(getNode)),
      branches: freezeList([...branches.values()].map(branch => Object.freeze({
        branchId: branch.branchId,
        anchorNodeId: branch.anchorNodeId,
        label: branch.label,
        nodeIds: freezeList(branch.nodeIds),
      }))),
      exactResultsStoredPrivately: true,
      grammarAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
    });
    issuedSnapshots.add(value);
    return value;
  }

  function isSnapshot(value = null) {
    return Boolean(
      value
      && issuedSnapshots.has(value)
      && value.kind === CLASSICAL_GRAMMAR_WORKSPACE_HISTORY_KIND
      && value.version === 1
      && value.nodeCount === value.nodes.length
      && value.branchCount === value.branches.length
      && typeof value.canUndo === "boolean"
      && value.exactResultsStoredPrivately === true
      && value.grammarAuthority === false
      && Object.isFrozen(value)
      && Object.isFrozen(value.nodes)
      && Object.isFrozen(value.branches)
    );
  }

  return Object.freeze({
    record,
    prepareRecord,
    commitRecord,
    restore,
    recover,
    continueFrom,
    canUndo,
    undo,
    fork,
    compare,
    isComparison,
    getNode,
    snapshot,
    isSnapshot,
  });
}

export function installClassicalGrammarWorkspaceHistoryGlobals(
  targetObject = globalThis,
) {
  const history = createClassicalGrammarWorkspaceHistory({
    portableAddressFor: result => targetObject.classicalPortableMake?.addressFor(result),
    portableRequestFor: result => targetObject.classicalPortableMake?.requestFor(result),
    selectPortableAddress: (result, address) => targetObject.classicalPortableMake?.selectAddress(result, address),
    captureClassicalGrammarApplicationResult:
      targetObject.captureClassicalGrammarApplicationResult,
    isClassicalGrammarApplicationResultCapture:
      targetObject.isClassicalGrammarApplicationResultCapture,
    isClassicalGrammarApplicationResult:
      targetObject.isClassicalGrammarApplicationResult,
    getClassicalGrammarApplicationCapabilityNavigator:
      targetObject.getClassicalGrammarApplicationCapabilityNavigator,
    isClassicalGrammarApplicationCapabilityNavigator:
      targetObject.isClassicalGrammarApplicationCapabilityNavigator,
  });
  const observedApplicationResults = new WeakSet();
  const issuedUserActionTokens = new WeakSet();
  let userActionSequence = 0;
  const dispatchHistoryUpdate = () => {
    try {
      const EventConstructor = targetObject.CustomEvent
        || globalThis.CustomEvent;
      targetObject.document?.dispatchEvent?.(new EventConstructor(
        "classical:grammar-workspace-history-updated",
        { detail: history.snapshot() },
      ));
    } catch {
      // Workspace history is observational and cannot interrupt grammar.
    }
  };
  const getAuthorizedApplicationResult = value => {
    if (
      value
      && typeof targetObject.isClassicalGrammarApplicationResult
        === "function"
      && targetObject.isClassicalGrammarApplicationResult(value)
      && value.authorizationStatus === "authorized"
    ) return value;
    const slotId = `grammar-workspace-user-action:${userActionSequence}`;
    const capture = targetObject.captureClassicalGrammarApplicationResult?.(
      value,
      slotId,
    ) || null;
    return targetObject.isClassicalGrammarApplicationResultCapture?.(
      capture,
      slotId,
    ) && capture.applicationResult?.authorizationStatus === "authorized"
      ? capture.applicationResult
      : null;
  };
  const beginUserAction = (operationId = "") => {
    userActionSequence += 1;
    const token = Object.freeze({
      kind: "classical-grammar-workspace-user-action",
      sequence: userActionSequence,
      operationId: String(operationId || "").trim(),
      grammarAuthority: false,
    });
    issuedUserActionTokens.add(token);
    return token;
  };
  const finishUserAction = (
    token = null,
    exactResult = null,
    { record = true, recordExistingResult = false } = {},
  ) => {
    if (!token || !issuedUserActionTokens.delete(token)) return null;
    if (!record) return null;
    const applicationResult = getAuthorizedApplicationResult(exactResult);
    if (
      !applicationResult
      || observedApplicationResults.has(applicationResult) && !recordExistingResult
    ) return null;
    const node = history.record(applicationResult, {
      label: token.operationId || applicationResult.operationId,
    });
    if (!node) return null;
    observedApplicationResults.add(applicationResult);
    dispatchHistoryUpdate();
    return node;
  };
  const prepareUserAction = (token, exactResult, {recordExistingResult=false,parentNodeId}={}) => {
    if (!token || !issuedUserActionTokens.has(token)) return null;
    const applicationResult=getAuthorizedApplicationResult(exactResult);
    if (!applicationResult || observedApplicationResults.has(applicationResult) && !recordExistingResult) return null;
    const prepared=history.prepareRecord(applicationResult,{label:token.operationId || applicationResult.operationId,
      ...(parentNodeId!==undefined?{parentNodeId,branchId:history.getNode(parentNodeId)?.branchId}: {})});
    if (!prepared) return null;
    let committed=false;
    return Object.freeze({
      commit() {
        if(committed || !issuedUserActionTokens.has(token))return null;
        const node=history.commitRecord(prepared);
        if(!node)return null;
        committed=true;issuedUserActionTokens.delete(token);observedApplicationResults.add(applicationResult);
        return node;
      },
      publish() { if(committed)dispatchHistoryUpdate(); },
      cancel() { if(!committed)issuedUserActionTokens.delete(token); }
    });
  };
  // Owner probes and projections may issue many internal application
  // receipts while one visible control is being evaluated. Build history is
  // the child's action history, so only the explicit user-action transaction
  // above may add a node. The Atlas observes the internal receipts separately.
  const unsubscribe = () => false;
  const api = Object.freeze({
    CLASSICAL_GRAMMAR_WORKSPACE_HISTORY_KIND,
    CLASSICAL_GRAMMAR_WORKSPACE_COMPARISON_KIND,
    getClassicalGrammarWorkspaceHistory: () => history,
    getClassicalGrammarWorkspaceHistorySnapshot: () => history.snapshot(),
    recordClassicalGrammarWorkspaceResult: (value, options) => (
      history.record(value, options)
    ),
    restoreClassicalGrammarWorkspaceHistory: (entries, branches, selection) => {
      if (!history.restore(entries, branches, selection)) return false;
      for (const node of history.snapshot().nodes) {
        observedApplicationResults.add(history.recover(node.nodeId).applicationResult);
      }
      dispatchHistoryUpdate();
      return true;
    },
    recoverClassicalGrammarWorkspaceResult: nodeId => (
      history.recover(nodeId)
    ),
    continueClassicalGrammarWorkspaceFrom: nodeId => (
      history.continueFrom(nodeId)
    ),
    undoClassicalGrammarWorkspaceHistory: () => history.undo(),
    forkClassicalGrammarWorkspaceHistory: (nodeId, label) => (
      history.fork(nodeId, label)
    ),
    compareClassicalGrammarWorkspaceHistory: (leftNodeId, rightNodeId) => (
      history.compare(leftNodeId, rightNodeId)
    ),
    beginClassicalGrammarWorkspaceUserAction: operationId => (
      beginUserAction(operationId)
    ),
    prepareClassicalGrammarWorkspaceUserAction: prepareUserAction,
    completeClassicalGrammarWorkspaceUserAction: (
      token,
      exactResult,
      {recordExistingResult = false} = {},
    ) => finishUserAction(token, exactResult, { record: true, recordExistingResult }),
    cancelClassicalGrammarWorkspaceUserAction: token => {
      if (!token || !issuedUserActionTokens.has(token)) return false;
      finishUserAction(token, null, { record: false });
      return true;
    },
    isClassicalGrammarWorkspaceHistorySnapshot: value => (
      history.isSnapshot(value)
    ),
    isClassicalGrammarWorkspaceComparison: value => (
      history.isComparison(value)
    ),
    disconnectClassicalGrammarWorkspaceHistory: () => unsubscribe(),
  });
  Object.defineProperties(
    targetObject,
    Object.getOwnPropertyDescriptors(api),
  );
  return api;
}

export {
  CLASSICAL_GRAMMAR_WORKSPACE_COMPARISON_KIND,
  CLASSICAL_GRAMMAR_WORKSPACE_HISTORY_KIND,
};

const HISTORY_RELOAD_KIND = "classical-grammar-workspace-history-reload";

export function importClassicalPortableHistory(runtime, graph) {
  const history = runtime.getClassicalGrammarWorkspaceHistorySnapshot?.();
  const engine = runtime.classicalPortableMake;
  if (!history || !engine || !graph || history.branches.length >= 128) return false;
  const results = Array.isArray(graph) ? graph : [];
  if (!Array.isArray(graph)) {
    const seen = new Set();
    const visit = result => {
      if (seen.has(result)) return true;
      if (seen.size >= 128) return false;
      seen.add(result);
      const request = engine.requestFor(result);
      if (!request || !request.dependencies.every(visit)) return false;
      results.push(result);
      return true;
    };
    if (!visit(graph)) return false;
  }
  if (!results.length || results.length + history.nodes.length > 128) return false;
  const ids = new Map();
  const prerequisites = new Set();
  const branchNumber = Math.max(0, ...history.branches.map(branch => Number(branch.branchId.slice(7)))) + 1;
  const branchId = `branch-${branchNumber}`;
  const sequenceOffset = history.nodes.at(-1)?.sequence || 0;
  const rows = history.nodes.map(node => ({
    nodeId: node.nodeId, parentNodeId: node.parentNodeId, branchId: node.branchId,
    sequence: node.sequence, label: node.label,
    result: runtime.recoverClassicalGrammarWorkspaceResult(node.nodeId)?.canonicalResult,
    ...(node.portableAddress ? {portableAddress: node.portableAddress} : {}),
    ...(node.recordRole ? {recordRole: node.recordRole, dependencyNodeIds: node.dependencyNodeIds} : {}),
  }));
  for (const [index, result] of results.entries()) {
    const dependencies = engine.requestFor(result)?.dependencies;
    const portableAddress = engine.addressFor(result);
    if (!dependencies || !portableAddress || ids.has(result)
      || dependencies.some(dependency => !ids.has(dependency))) return false;
    for (const dependency of dependencies) prerequisites.add(dependency);
    const isRoot = index === results.length - 1;
    const sequence = sequenceOffset + index + 1;
    const nodeId = `history-${sequence}`;
    rows.push({
      nodeId, parentNodeId: "", branchId: isRoot ? branchId : "", sequence,
      label: isRoot ? "Imported Result" : "Imported prerequisite", result, portableAddress,
      recordRole: isRoot ? "temporal-step" : "semantic-dependency",
      dependencyNodeIds: dependencies.map(dependency => ids.get(dependency)),
    });
    ids.set(result, nodeId);
  }
  if (prerequisites.size !== results.length - 1) return false;
  const currentNodeId = rows.at(-1).nodeId;
  return runtime.restoreClassicalGrammarWorkspaceHistory(rows, [...history.branches, {
    branchId, anchorNodeId: "", label: "Imported Result", nodeIds: [currentNodeId],
  }], { currentNodeId, currentBranchId: branchId });
}

export function exportClassicalGrammarWorkspaceHistoryReloadState(runtime) {
  const snapshot = runtime.getClassicalGrammarWorkspaceHistorySnapshot?.();
  if (!runtime.isClassicalGrammarWorkspaceHistorySnapshot?.(snapshot)) return null;
  const unsupported = () => ({ kind: HISTORY_RELOAD_KIND, version: 1,
    status: "unsupported", nodeCount: snapshot.nodeCount });
  if (snapshot.nodes.length > 128 || snapshot.branches.length > 128
    || snapshot.nodes.some(node => node.label.length > 200
      || node.sequence > 1000000 || node.nodeId !== `history-${node.sequence}`
      || (node.recordRole === "semantic-dependency" ? node.branchId !== ""
        : !/^branch-[1-9]\d{0,5}$/.test(node.branchId)))
    || snapshot.branches.some(branch => branch.label.length > 200
      || !/^branch-[1-9]\d{0,5}$/.test(branch.branchId))) return unsupported();
  const nodes = snapshot.nodes.map(node => ({ nodeId: node.nodeId,
    parentNodeId: node.parentNodeId, branchId: node.branchId,
    sequence: node.sequence, label: node.label,
    ...(node.recordRole ? {recordRole: node.recordRole, dependencyNodeIds: node.dependencyNodeIds} : {}),
    ...(node.portableAddress ? {portableAddress: node.portableAddress} : {}) }));
  const roots = Object.fromEntries(snapshot.nodes.map(node => [node.nodeId,
    runtime.recoverClassicalGrammarWorkspaceResult(node.nodeId)?.canonicalResult]));
  const version = nodes.some(row => row.portableAddress) ? 3 : 1;
  const legacyRows = rows => rows.filter(row => !row.portableAddress);
  const exportLegacy = rows => {
    const legacy = legacyRows(rows);
    return legacy.length ? exportClassicalResultReloadRecipe(runtime,
      Object.fromEntries(legacy.map(row => [row.nodeId, roots[row.nodeId]]))) : null;
  };
  let recipe = exportLegacy(nodes);
  if (!legacyRows(nodes).length || recipe) return { kind: HISTORY_RELOAD_KIND, version, status: "supported",
    nodes, branches: snapshot.branches, currentNodeId: snapshot.currentNodeId,
    currentBranchId: snapshot.currentBranchId, recipe };
  // Preserve complete supported branches only. Never reconnect across a lost parent.
  const retained=[],omitted=[],kept=new Set();
  for(const row of nodes){
    const ancestorMissing=Boolean(row.parentNodeId&&!kept.has(row.parentNodeId))
      || Boolean(row.dependencyNodeIds?.some(id => !kept.has(id)));
    if(ancestorMissing||(!row.portableAddress&&!exportClassicalResultReloadRecipe(runtime,{result:roots[row.nodeId]}))){
      omitted.push({nodeId:row.nodeId,label:row.label,reason:ancestorMissing?'ancestor-unavailable':'unsupported-result'});
    }else{retained.push(row);kept.add(row.nodeId);}
  }
  const branches=snapshot.branches.filter(row=>(!row.anchorNodeId||kept.has(row.anchorNodeId))
    &&row.nodeIds.some(id=>kept.has(id))).map(row=>({...row,nodeIds:row.nodeIds.filter(id=>kept.has(id))}));
  recipe=exportLegacy(retained);
  if(legacyRows(retained).length&&!recipe)return unsupported();
  const selected=kept.has(snapshot.currentNodeId)&&branches.some(b=>b.branchId===snapshot.currentBranchId);
  return {kind:HISTORY_RELOAD_KIND,version:version === 3 ? 3 : 2,status:'partial',nodes:retained,branches,omitted,
    currentNodeId:selected?snapshot.currentNodeId:'',currentBranchId:selected?snapshot.currentBranchId:'',recipe};
}

export function restoreClassicalGrammarWorkspaceHistoryReloadState(runtime, saved, sharedRoots = null, linkedResult = null) {
  if (!saved || saved.kind !== HISTORY_RELOAD_KIND || ![1,2,3].includes(saved.version)
    || !([1,3].includes(saved.version)&&saved.status==="supported"||[2,3].includes(saved.version)&&saved.status==="partial") || Object.keys(saved).some(key => ![
      "kind", "version", "status", "nodes", "branches", "currentNodeId", "currentBranchId", "recipe", "omitted",
    ].includes(key)) || !Array.isArray(saved.nodes) || saved.nodes.length > 128
    || !Array.isArray(saved.branches) || saved.branches.length > 128
    || typeof runtime.restoreClassicalGrammarWorkspaceHistory !== "function"
    || saved.nodes.some(row => !row || Object.keys(row).some(key => ![
      "nodeId", "parentNodeId", "branchId", "sequence", "label", ...(saved.version === 3 ? ["portableAddress", "recordRole", "dependencyNodeIds"] : []),
    ].includes(key)))) return false;
  if(saved.status==="partial"&&(!Array.isArray(saved.omitted)||saved.omitted.length>128||new Set(saved.omitted.map(row=>row?.nodeId)).size!==saved.omitted.length||saved.omitted.some(row=>!row
    ||Object.keys(row).some(k=>!['nodeId','label','reason'].includes(k))
    ||!/^history-[1-9]\d{0,5}$/.test(row.nodeId)||typeof row.label!=='string'||row.label.length>200
    ||!['ancestor-unavailable','unsupported-result'].includes(row.reason)
    ||saved.nodes.some(n=>n.nodeId===row.nodeId))))return false;
  let roots;
  const portable = runtime.classicalPortableMake;
  if (saved.version === 3) {
    if (!portable || saved.nodes.some(row => Object.hasOwn(row, "portableAddress")
      && typeof row.portableAddress !== "string")) return false;
    const legacyRows = saved.nodes.filter(row => !row.portableAddress);
    const legacyRoots = legacyRows.length
      ? replayClassicalResultReloadRecipe(runtime, saved.recipe, {recordPortableRequests: true}) : {};
    if (!legacyRoots || !legacyRows.length && saved.recipe !== null
      || JSON.stringify(Object.keys(legacyRoots).sort()) !== JSON.stringify(legacyRows.map(row => row.nodeId).sort())) return false;
    const linkedAddress = linkedResult && portable.addressFor(linkedResult);
    const restored = new Map(linkedAddress ? [[linkedAddress, linkedResult]] : []);
    const replay = portable.createHistoryReplay(linkedResult);
    roots = Object.assign(Object.create(null), legacyRoots);
    try {
      for (const row of saved.nodes) {
        const address = row.portableAddress;
        if (!address) continue;
        const result = restored.get(address) || replay(address)?.canonicalResult;
        if (!result) return false;
        restored.set(address, result);
        roots[row.nodeId] = result;
      }
    } finally {
      if (linkedAddress) portable.selectAddress(linkedResult, linkedAddress);
    }
  } else {
    roots = sharedRoots || (saved.nodes.length ? replayClassicalResultReloadRecipe(runtime, saved.recipe,
      {recordPortableRequests: true}) : {});
  }
  if (!roots || !saved.nodes.length && saved.recipe !== null
    || JSON.stringify(Object.keys(roots).sort()) !== JSON.stringify(saved.nodes.map(row => row?.nodeId).sort())) return false;
  const entries = saved.nodes.map(row => {
    const result = roots[row.nodeId];
    const portableAddress = row.portableAddress ?? portable?.addressFor(result);
    return {...row, result, ...(portableAddress ? {portableAddress} : {})};
  });
  return runtime.restoreClassicalGrammarWorkspaceHistory(entries, saved.branches,
    { currentNodeId: saved.currentNodeId, currentBranchId: saved.currentBranchId });
}
