// Andrews §57.6 note, PDF p629: the complete Nomati example ends in a period.
export function licensesNomatiTerminalPeriod(target, principal, content) {
  if (target.isClassicalNahuatlSupplementationFrame?.(principal) !== true
    || principal.operationKind !== "contextual-first-person-realization"
    || principal.operationFrames?.[0]?.pers1Realization !== "silent"
    || principal.formulaRealization !== "#0-0+n-o(mati)0+0-0#"
    || target.isClassicalNahuatlSupplementationFrame?.(content) !== true
    || content.referenceFrame?.referenceMode !== "shared"
    || content.referenceFrame?.headRole !== "subject"
    || content.surfaceRealization !== "Aoc tleh oc itlah in tictehtēmictoc.") return false;
  const sourceOf = target.getClassicalNahuatlSupplementationClauseSourceFrame;
  const negative = sourceOf(content.principalClause);
  const dreamClause = content.supplementContinuationFrames?.at(-1);
  const dream = sourceOf(dreamClause?.supplementClause);
  return negative?.particleResultFrame?.particleId === "l3-aoc"
    && dreamClause.referenceFrame?.supplementContactRole === "object"
    && dream?.consumedNuclearFormula === "#ti-0+c-0(teh-tēmic-t-o)0+c-0#";
}
