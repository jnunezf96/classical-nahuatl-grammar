// Andrews §52.2.1: the temporal adjunct and both conjuncts must be issued Results.
export function getTemporalConjunctionWriting(target, principal, adjoined) {
  const temporal = adjoined;
  const timed = principal;
  const wash = temporal?.canonicalInputFrame;
  const conjunction = timed?.sourceContract?.principal?.issuedResult;
  const collocation = timed?.sourceContract?.adjoined?.issuedResult;
  const immediately = collocation?.sourceContract?.adjoined?.issuedResult;
  const ye = collocation?.sourceContract?.principal?.issuedResult;
  const ic = ye?.canonicalInputFrame;
  if (target.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(temporal) !== true
    || temporal.particleResultFrame?.particleId !== "l3-in"
    || target.isClassicalNahuatlVncSentenceResultFrame?.(wash) !== true
    || wash.vncApplicationFrame?.resultFrame?.selectedNonactiveOptionId !== "lō:ma-ā-tēqu-ī-lō"
    || wash.vncApplicationFrame.resultFrame.selectedVoice !== "impersonal"
    || wash.vncApplicationFrame.normalizedRequest?.tense !== "preterit"
    || !wash.sentenceSurfaceFrame?.sentencePrefixalStack?.includes("ō#")
    || target.isAdverbialAdjunctionResult?.(timed) !== true || target.isAdverbialAdjunctionResult?.(collocation) !== true
    || immediately?.lexicalEntryId !== "44.6-niman"
    || target.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(ye) !== true
    || ye.kind !== "classical-nahuatl-sentence-adverbial-layer-frame"
    || ye.particleResultFrame?.particleId !== "l3-ye"
    || target.isClassicalNahuatlRelationalResult?.(ic) !== true
    || ic.sourceFrame?.stemId !== "c-means-purpose-reason-time"
    || target.isClassicalNahuatlClauseConjunctionResultFrame?.(conjunction) !== true
    || conjunction.relationFrame?.level !== "principal"
    || conjunction.relationFrame?.unmarkedAsyndeton !== true
    || conjunction.relationFrame?.coordinationType !== "additive"
    || conjunction.relationFrame?.boundaryPunctuation !== "comma"
    || conjunction.conjuncts.length !== 2) return null;
  const sourceOf = target.getClassicalNahuatlSupplementationClauseSourceFrame;
  const [serve, eat] = conjunction.conjuncts.map(node => sourceOf?.(node.envelope));
  if (![serve, eat].every(parent =>
    target.isClassicalNahuatlVncSentenceResultFrame?.(parent) === true
    && parent.vncApplicationFrame?.resultFrame?.selectedVoice === "impersonal"
    && parent.vncApplicationFrame?.normalizedRequest?.tense === "present")
    || serve.vncApplicationFrame.resultFrame.selectedNonactiveOptionId !== "ō:tla-mac-ō"
    || eat.vncApplicationFrame.resultFrame.selectedNonactiveOptionId !== "lō:cua-lō") return null;
  const formulaFor = result => {
    const envelope = target.buildClassicalNahuatlSupplementationClauseEnvelope?.(result, {referenceId: "conjunction-writing"});
    return target.isClassicalNahuatlSupplementationClauseEnvelope?.(envelope) === true
      ? envelope.formulaRealization : "";
  };
  const formulas = [formulaFor(temporal), formulaFor(collocation), conjunction.formulaRealization];
  if (!formulas.every(Boolean)) return null;
  const formula = formulas.join(" + ");
  const documentedWash = "otēmaātēquilōc";
  const documentedIc = "ic";
  const lowerInitial = value => value.charAt(0).toLocaleLowerCase() + value.slice(1);
  const embeddedSurface = `${temporal.particleResultFrame.surface} ${documentedWash}, ${immediately.wordSurface} ${ye.particleResultFrame.surface} ${documentedIc} ${lowerInitial(conjunction.surfaceRealization).replace(/\.$/u, "")}`;
  return Object.freeze({
    kind: "classical-nahuatl-52.2.1-temporal-conjunction-writing",
    exactTemporalAdjunct: temporal, exactTimedConjunction: timed,
    exactConjunction: conjunction, exactCollocation: collocation,
    exactWash: wash, exactServe: serve, exactEat: eat,
    traditionalWashWriting: "otematequiloc",
    canonicalWashWriting: wash.sentenceSurfaceDisplay,
    documentedWash, documentedIc,
    callerSuppliedAuthorityAccepted: false,
    formula, embeddedSurface, surface: `I${embeddedSurface.slice(1)}.`,
  });
}
