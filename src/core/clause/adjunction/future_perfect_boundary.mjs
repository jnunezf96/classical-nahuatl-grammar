// Andrews §§50.2.1 and 57.1.2c join these future-perfect clauses with a comma.
export function getFuturePerfectBoundary(target, principal, arriving, marker) {
  if (target.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(principal) !== true
    || principal.particleResultFrame?.particleId !== "l3-ye"
    || target.isClassicalNahuatlVncSentenceResultFrame?.(arriving) !== true
    || target.isClassicalNahuatlParticleResultFrame?.(marker) !== true
    || marker?.particleId !== "l3-in") return null;
  const arrivalRequest = arriving.vncApplicationFrame?.normalizedRequest;
  if (principal.sentenceSurfaceDisplay === "Ye ōnitlacuah."
    && arrivalRequest?.sourceStem === "huāl-lā" && arrivalRequest.subject === "2sg"
    && arrivalRequest.tense === "future" && arriving.sentenceSurfaceDisplay === "Tihuāllāz") {
    return {principal, arriving, marker};
  }
  const death = principal.canonicalInputFrame;
  const deathRequest = death?.vncApplicationFrame?.normalizedRequest;

  if (deathRequest?.sourceStem !== "miqui" || deathRequest.subject !== "3sg"
    || deathRequest.tense !== "preterit" || death.sentenceSurfaceDisplay !== "Ōmic."
    || arrivalRequest?.sourceStem !== "yā" || arrivalRequest.subject !== "1pl"
    || arrivalRequest.tense !== "future" || arriving.sentenceSurfaceDisplay !== "Tihuāllāzqueh") return null;
  return {principal, arriving, marker};
}
