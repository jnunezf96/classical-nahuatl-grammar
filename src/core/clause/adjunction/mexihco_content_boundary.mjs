// Andrews §57.5, p628. The content clause is an independent adjunct.
export function getMexihcoContentBoundary(target, principal, content) {
  if (target.isAdverbialAdjunctionResult?.(principal) !== true
    || principal.ruleProfile?.relation !== "place"
    || principal.ruleProfile?.order !== "head-modifier"
    || principal.sourceContract?.marker?.issuedResult?.particleId !== "l3-in"
    || target.isClassicalNahuatlSupplementationFrame?.(content) !== true
    || content.referenceFrame?.headRole !== "subject") return null;

  const command = principal.sourceContract.principal.issuedResult;
  const place = principal.sourceContract.adjoined.issuedResult;
  const request = command?.vncApplicationFrame?.normalizedRequest;
  const sourceOf = target.getClassicalNahuatlSupplementationClauseSourceFrame;
  const interrogative = sourceOf?.(content.principalClause);
  const supplement = sourceOf?.(content.supplementClause);
  if (target.isClassicalNahuatlVncSentenceResultFrame?.(command) !== true
    || request?.sourceStem !== "tla-chiya" || request.subject !== "2pl" || request.mood !== "optative"
    || request.sentenceOptions?.introductoryParticle !== "tlā" || request.sentenceOptions?.directionalPrefix !== "on"
    || target.isPlaceGentilicNncFrame?.(place) !== true
    || place.formation !== "co" || place.wordSurface !== "Mēxihco"
    || interrogative?.sourceFrame?.stem !== "tl-eh"
    || supplement?.particleResultFrame?.particleId !== "l3-ye"
    || !content.linearizationFrame?.tokens.some(token => token.role === "adjunctor" && token.surface === "in")
    || content.formulaRealization !== "#0-0(tl-eh)0-0# + in + ye #0-0+m-o(chīhua)0+0-0#") return null;

  return Object.freeze({principal, content, participantContact: "none",
    surface: `${principal.surface.replace(/\.$/u, "")}, ${content.surfaceRealization.replace(/^T/u, "t").replace(/\?$/u, ".")}`});
}
