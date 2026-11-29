// Andrews §57.1.2c, PDF p624: this future-perfect example joins two clauses with a comma.
export function getFuturePerfectBoundary(target, principal, arriving, marker) {
  if (target.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(principal) !== true
    || principal.particleResultFrame?.particleId !== "l3-ye"
    || target.isClassicalNahuatlVncSentenceResultFrame?.(arriving) !== true
    || target.isClassicalNahuatlParticleResultFrame?.(marker) !== true
    || marker?.particleId !== "l3-in") return null;
  const death = principal.canonicalInputFrame;
  const deathRequest = death?.vncApplicationFrame?.normalizedRequest;
  const arrivalRequest = arriving.vncApplicationFrame?.normalizedRequest;

  if (deathRequest?.sourceStem !== "miqui" || deathRequest.subject !== "3sg"
    || deathRequest.tense !== "preterit" || death.sentenceSurfaceDisplay !== "Ōmic."
    || arrivalRequest?.sourceStem !== "yā" || arrivalRequest.subject !== "1pl"
    || arrivalRequest.tense !== "future" || arriving.sentenceSurfaceDisplay !== "Tihuāllāzqueh") return null;
  return {principal, arriving, marker};
}
