export function resetCellState(state = {}) {
  return {
    ...state,
    source: null,
    result: null,
    history: [],
    ownerId: null,
    pendingMake: false,
  };
}

export function assertCellIsolation(before = {}, after = {}) {
  if (after.source != null || after.result != null || after.ownerId != null || after.pendingMake === true) {
    throw new Error('cell state leaked across replay boundary');
  }
  if (!Array.isArray(after.history) || after.history.length !== 0) {
    throw new Error('cell history leaked across replay boundary');
  }
  return true;
}

export function validateCheckpointTransition(checkpoint, row, manifestLength) {
  if (!checkpoint || !Number.isInteger(checkpoint.nextIndex)) throw new TypeError('checkpoint is invalid');
  if (!row || !Number.isInteger(row.manifestIndex)) throw new TypeError('row manifestIndex is invalid');
  if (row.manifestIndex !== checkpoint.nextIndex) throw new Error('checkpoint transition is not contiguous');
  if (checkpoint.nextIndex < 0 || checkpoint.nextIndex >= manifestLength) throw new RangeError('checkpoint transition is out of range');
  if (row.acceptedResult === true && row.lineagePreserved !== true) throw new Error('accepted Result must preserve lineage');
  return checkpoint.nextIndex + 1;
}

export function classifyApparatusBoundary(error, {acceptedResult = false, pointerClicks = null} = {}) {
  if (acceptedResult === true) return null;
  if (pointerClicks === 0 && error) return 'apparatus-timeout';
  if (error?.code === 'ECONNREFUSED' || error?.code === 'SERVER_UNAVAILABLE') return 'server-error';
  if (error?.name === 'TimeoutError') return 'apparatus-timeout';
  return 'apparatus-error';
}
