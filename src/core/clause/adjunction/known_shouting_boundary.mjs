// Andrews §45.4.4.d, p452: the known-event clause precedes the shouting clause.
export function getKnownShoutingBoundary(target, shouting, known, marker) {
  if (target.isAdverbialAdjunctionResult?.(shouting) !== true
    || target.isClassicalNahuatlVncSentenceResultFrame?.(known) !== true
    || target.isClassicalNahuatlParticleResultFrame?.(marker) !== true
    || marker.particleId !== "l3-in") return null;
  const immediately = shouting.sourceContract?.adjoined?.issuedResult;
  const already = shouting.sourceContract?.principal?.issuedResult;
  if (target.isClassicalNahuatlAdverbialNuclearResult?.(immediately) !== true
    || immediately.lexicalEntryId !== "44.6-niman"
    || target.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(already) !== true
    || already.particleResultFrame?.particleId !== "l3-ye") return null;
  const knownRequest = known.vncApplicationFrame?.normalizedRequest;
  if (knownRequest?.sourceStem !== "mati"
    || knownRequest.tense !== "preterit"
    || known.sentenceSurfaceDisplay !== "Ōmachōc."
    || !/^niman ye īc tzahtzīhua\.?$/iu.test(shouting.surface)) return null;
  return {marker};
}
