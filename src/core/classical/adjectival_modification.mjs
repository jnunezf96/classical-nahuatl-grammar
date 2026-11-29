import {recordPortableSource} from '../../application/classical/portable_build_request.mjs';
// Canonical multiple-nucleus adjectival modification (Andrews Lessons 40-43).
//
// Lessons 40 and 41 describe lexical/source classes and operations owned by
// the ordinary-NNC, nominal-construction, and deverbal-NNC services.  They do
// not create an "adjectival" source or a no-op conversion.  This owner accepts
// only already-issued canonical clause Results and performs the one operation
// introduced here: multiple-nucleus adjectival modification.

const VERSION = 2;
const CONTRACT_KIND = "classical-nahuatl-adjectival-modification-grammar-frame";
const RESULT_CONTRACT_KIND = "classical-nahuatl-adjectival-modification-result-frame";
const SELECTED_CLAUSE_KIND =
  "classical-nahuatl-adjectival-modification-selected-clause";
const INCORPORATION_FRAME_KIND =
  "classical-nahuatl-adjectival-modification-incorporation-frame";
const OPERATION_KIND = "adjectival-modification";
const GCD_IDENTITY =
  "typed-nnc-head+typed-clausal-modifier+licensed-shared-referent-contact+canonical-dual-projection";

const MODIFICATION_TOPOLOGIES = Object.freeze([
  "ordinary",
  "cooperating-preposed-nonpreposed",
  "discontinuous",
]);
const MODIFICATION_ORDERS = Object.freeze([
  "head-modifier",
  "modifier-head-preposed",
  "cooperating-preposed-nonpreposed",
  "discontinuous-head-first",
  "discontinuous-modifier-first",
]);
const ADJUNCTOR_PATTERNS = Object.freeze([
  "none",
  "in",
  "preposed-in",
  "nonpreposed-in",
  "both-in",
]);
const LINK_ROLES = Object.freeze([
  "shared-subject",
  "supplement-possessor",
  "vnc-subject",
  "vnc-object",
]);
const COMPOUND_HEAD_TARGETS = Object.freeze([
  "simple-head",
  "compound-matrix",
  "compound-whole",
]);

// These are the genuine operation coordinates.  Clause class, rank, scope,
// ambiguity, recursion, and exceptional agreement are derived from issued
// Sources and from these selections.
const LCM_AXES = Object.freeze([
  Object.freeze({
    id: "modification-topology",
    values: MODIFICATION_TOPOLOGIES,
    semanticFactRole: "genuine-user-choice",
  }),
  Object.freeze({
    id: "modifier-head-order",
    values: MODIFICATION_ORDERS,
    semanticFactRole: "genuine-user-choice",
  }),
  Object.freeze({
    id: "adjunctor",
    values: ADJUNCTOR_PATTERNS,
    semanticFactRole: "genuine-user-choice",
  }),
  Object.freeze({
    id: "transitive-reference-contact",
    values: Object.freeze(["not-applicable", "vnc-subject", "vnc-object"]),
    semanticFactRole: "genuine-user-choice",
  }),
  Object.freeze({
    id: "compound-head-target",
    values: COMPOUND_HEAD_TARGETS,
    semanticFactRole: "genuine-user-choice",
  }),
]);

const ALLOWED_REQUEST_KEYS = Object.freeze(new Set([
  "operationKind",
  "head",
  "modifier",
  "additionalModifiers",
  "interveningClauses",
  "topology",
  "order",
  "adjunctor",
  "linkRole",
  "additionalLinkRoles",
  "compoundHeadTarget",
  "discourseSourceContextFrame",
]));

// Retired source-classification and caller-selected derived lanes fail closed.
const FORBIDDEN_AUTHORITY_KEYS = Object.freeze(new Set([
  "answer",
  "ambiguityType",
  "canvasAnswer",
  "citation",
  "compositionScope",
  "sentencePunctuation",
  "evidenceSource",
  "formula",
  "formulaArtifact",
  "generationAllowed",
  "headRank",
  "incorporationStatus",
  "lesson",
  "lesson40FormationFamily",
  "lesson41FormationFamily",
  "lessonMetadata",
  "modifierClauseType",
  "modifierRank",
  "recursionDepth",
  "result",
  "resultSurface",
  "scope",
  "sourceClassificationFrame",
  "storedAnswer",
  "surface",
  "surfaceForms",
  "targetSurface",
  "word",
]));

const OWNER_STATE_BY_TARGET = new WeakMap();
const ISSUED_INCORPORATION_ANALYSES = new WeakSet();
const ISSUED_INCORPORATION_FRAMES = new WeakSet();

function normalizeToken(value = "") {
  return String(value ?? "").normalize("NFC").trim();
}

function normalizeKey(value = "") {
  return normalizeToken(value).toLowerCase().replace(/[\s_]+/gu, "-");
}

function normalizeStem(value = "") {
  return normalizeKey(value)
    .replace(/[()[\]{}#]/gu, "")
    .replace(/^-+|-+$/gu, "");
}

function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) {
    return value;
  }
  Object.values(value).forEach(deepFreeze);
  return Object.freeze(value);
}

function clone(value) {
  if (Array.isArray(value)) return value.map(clone);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, clone(item)]),
  );
}

function choose(value, values, fallback = "") {
  const normalized = normalizeKey(value);
  return values.includes(normalized) ? normalized : fallback;
}

function stripSentenceBoundary(value = "") {
  return normalizeToken(value).replace(/[.?!]+$/u, "");
}

function capitalizeInitial(value = "") {
  const text = normalizeToken(value);
  return text ? `${text.charAt(0).toUpperCase()}${text.slice(1)}` : "";
}

function getOwnerState(targetObject = globalThis) {
  let state = OWNER_STATE_BY_TARGET.get(targetObject);
  if (!state) {
    state = Object.freeze({
      grammarFrames: new WeakSet(),
      incorporationAnalyses: new WeakSet(),
      incorporationFrames: new WeakSet(),
      results: new WeakSet(),
      selectedClauses: new WeakSet(),
    });
    OWNER_STATE_BY_TARGET.set(targetObject, state);
  }
  return state;
}

function issue(targetObject, collection, value) {
  if (value && typeof value === "object") {
    getOwnerState(targetObject)[collection].add(value);
  }
  return value;
}

function issueSelectedClause(targetObject, value) {
  return issue(targetObject, "selectedClauses", deepFreeze({
    kind: SELECTED_CLAUSE_KIND,
    version: VERSION,
    authorizationStatus: "authorized",
    ...value,
    typedFrameAuthority: true,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
  }));
}

function getCapturedCanonicalResult(targetObject, input = null) {
  if (!input || typeof input !== "object") return null;
  if (targetObject.isAdverbialAdjunctionResult?.(input) === true) return input;
  if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(input) === true
    || targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame?.(input) === true) return input;
  if (targetObject.isClassicalNahuatlClosureFrame?.(input) === true
    && input.authorizationStatus === "authorized"
    && ["purposive", "compound"].includes(input.operationFrame?.operation)) return input;
  if (
    getOwnerState(targetObject).results.has(input)
    && input.authorizationStatus === "authorized"
  ) {
    return input;
  }
  if (
    typeof targetObject?.captureClassicalGrammarApplicationResult
      !== "function"
    || typeof targetObject?.isClassicalGrammarApplicationResultCapture
      !== "function"
  ) {
    return null;
  }
  const slotId = "adjectival-modification-source";
  const capture = targetObject.captureClassicalGrammarApplicationResult(
    input,
    slotId,
  );
  return targetObject.isClassicalGrammarApplicationResultCapture(
    capture,
    slotId,
  )
    ? capture.canonicalResult
    : null;
}

function subjectFromNncSlotFrame(slotFrame = null) {
  return normalizeKey(slotFrame?.slots?.subject?.subject || "");
}

function predicateFromNncSlotFrame(slotFrame = null) {
  return normalizeStem(slotFrame?.slots?.predicate?.stem || "");
}

function stateArityFromNncSlotFrame(slotFrame = null) {
  return normalizeKey(slotFrame?.slots?.state?.arity || "");
}

function isCompoundNncSource(sourceFrame = null, slotFrame = null) {
  return sourceFrame?.compoundSource === true
    || normalizeKey(slotFrame?.sourceStructure) === "compound"
    || normalizeKey(slotFrame?.sourceFrameKind).includes("compound");
}

function buildNncSelectedClause(
  targetObject,
  {
    canonicalInput,
    role,
    slotFrame,
    formula,
    surface,
    sourceFrame = null,
    clauseClass = "ordinary-nnc",
    pronominalFamily = "",
    isComposition = false,
  } = {},
) {
  if (
    typeof targetObject?.isClassicalNahuatlNncSlotFrame !== "function"
    || !targetObject.isClassicalNahuatlNncSlotFrame(slotFrame)
    || !normalizeToken(formula)
    || !normalizeToken(surface)
  ) {
    return null;
  }
  const ownedSentence = targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame?.(canonicalInput) === true
    ? canonicalInput : targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame?.(canonicalInput?.sentenceFrame) === true
      ? canonicalInput.sentenceFrame : null;
  const sentencePunctuation = ownedSentence?.sourceNncSlotFrame === slotFrame
    && [".", "?", "!"].includes(ownedSentence.finalPunctuation)
    ? ownedSentence.finalPunctuation : ".";
  return issueSelectedClause(targetObject, {
    role: normalizeKey(role) || "unknown",
    sourceResult: canonicalInput,
    unitKind: "nnc",
    sentencePunctuation,
    clauseClass: normalizeKey(clauseClass) || "ordinary-nnc",
    formula: normalizeToken(formula),
    unitSurface: stripSentenceBoundary(surface),
    subjectId: subjectFromNncSlotFrame(slotFrame),
    predicateStem: predicateFromNncSlotFrame(slotFrame),
    stateArity: stateArityFromNncSlotFrame(slotFrame),
    sourceValence: "not-applicable",
    objectPerson: "",
    objectKind: "",
    compoundHead: isCompoundNncSource(sourceFrame, slotFrame),
    pronominalFamily: normalizeKey(pronominalFamily),
    typedSlotFrame: slotFrame,
    isComposition,
  });
}

function getVncFiniteProjection(frame = null) {
  const finite = frame?.resultFrame?.finiteSurfaceFrame
    || frame?.finiteSurfaceFrame
    || frame?.resultFrame
    || null;
  const formula = normalizeToken(
    finite?.formulaProjection?.result
      || finite?.formulaRealization
      || frame?.formulaRealization,
  );
  const surface = normalizeToken(
    finite?.writtenProjection?.result
      || finite?.surfaceRealization
      || finite?.wordSurface
      || frame?.surfaceRealization
      || frame?.wordSurface,
  );
  return { finite, formula, surface };
}

function buildVncSelectedClause(
  targetObject,
  canonicalInput,
  role,
) {
  const { finite, formula, surface } = getVncFiniteProjection(canonicalInput);
  const slotFrame = canonicalInput?.resultFrame?.finalTypedVncSlotFrame
    || canonicalInput?.finalTypedVncSlotFrame
    || finite?.typedSlotFrame
    || null;
  const selectedMachinery = canonicalInput?.resultFrame?.selectedMachineryFrame
    || canonicalInput?.selectedMachineryFrame;
  if (!finite || !formula || !surface || !slotFrame) return null;
  // The selected clause is the completed Result, not the pre-derivation
  // request. Voice may remove an object or promote it to the subject.
  const transitive = slotFrame.valenceArity !== "vacant";
  const objectProfile = transitive ? slotFrame.objectProfile || {} : {};
  const objectPosition = transitive
    ? slotFrame.slots?.prePredicate?.map(slot => slot.objectPositionFrame)
      .find(position => position?.objectPerson) || {}
    : {};
  const specificObjectPosition = transitive
    ? slotFrame.slots?.prePredicate?.map(slot => slot.objectPositionFrame)
      .find(hasIndependentObjectReference) || null : null;
  const independentObject = hasIndependentObjectReference(objectProfile)
    ? objectProfile : specificObjectPosition;
  const sourceValence = normalizeKey(
    !transitive ? "intransitive" : selectedMachinery?.valence
      || selectedMachinery?.classTargetValence || objectProfile.objectKind,
  );
  return issueSelectedClause(targetObject, {
    role: normalizeKey(role) || "unknown",
    sourceResult: canonicalInput,
    unitKind: "vnc",
    clauseClass: transitive
      ? "transitive-vnc"
      : "intransitive-vnc",
    formula,
    unitSurface: stripSentenceBoundary(surface),
    subjectId: normalizeKey(
      slotFrame.slots?.subject?.subject || slotFrame.subject
        || selectedMachinery?.subject || selectedMachinery?.targetSubject
        || selectedMachinery?.priorVncFrame?.subject
        || (targetObject.isClassicalNahuatlClosureFrame?.(canonicalInput) === true
          && ["purposive", "compound"].includes(canonicalInput.operationFrame?.operation)
          ? canonicalInput.normalizedRequest?.subject : ""),
    ),
    predicateStem: normalizeStem(
      slotFrame.slots?.predicate?.stem
        || slotFrame.predicateStem,
    ),
    stateArity: "not-applicable",
    sourceValence: sourceValence || "intransitive",
    objectPerson: normalizeKey(
      objectProfile.objectPerson || objectPosition.objectPerson,
    ),
    objectKind: normalizeKey(
      objectProfile.objectKind || objectPosition.objectKind,
    ),
    independentObjectContact: Boolean(independentObject),
    independentObjectPerson: normalizeKey(independentObject?.objectPerson || ""),
    compoundHead: false,
    pronominalFamily: "",
    typedSlotFrame: slotFrame,
    isComposition: false,
  });
}

function buildSupplementationPossessorContact(targetObject, source) {
  if (source.referenceFrame?.referenceMode !== "shared"
    || source.referenceFrame.headRole !== "subject"
    || source.referenceFrame.supplementContactRole !== "subject"
    || source.principalClause?.unitKind !== "nnc"
    || source.supplementClause?.unitKind !== "nnc"
    || source.principalContinuationFrames?.length
    || source.supplementContinuationFrames?.length
    || source.interveningClauses?.length) return null;
  const canonicalPrincipalSource = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(source.principalClause);
  const canonicalSupplementSource = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(source.supplementClause);
  const principal = getSelectedCanonicalClause(targetObject, canonicalPrincipalSource, "inner-principal");
  const supplement = getSelectedCanonicalClause(targetObject, canonicalSupplementSource, "inner-supplement");
  const ownsInnerNominalSlot = (clause, canonicalSource, envelope) => {
    if (targetObject.isClassicalNahuatlNncSlotFrame?.(clause?.typedSlotFrame) === true) return true;
    // A privately issued name retains its own outer shell rather than the
    // ordinary NNC slot shape. It may be the nonpossessed inner clause only;
    // the possessed clause below still supplies the actual dyadic NNC slots.
    const slot = clause?.typedSlotFrame;
    return clause?.clauseClass === "personal-name"
      && clause.stateArity === "vacant" && !envelope.possessor
      && targetObject.isPersonalNameNncResult?.(canonicalSource) === true
      && slot === canonicalSource.typedSlotFrame && Object.isFrozen(slot)
      && targetObject.isPersonalNameNncSourceFrame?.(slot.downgradedSource) === true
      && slot.grammarOperation?.sourceFrame === slot.downgradedSource
      && slot.outerSubject?.person === canonicalSource.outerSubject
      && slot.outerNumber === canonicalSource.outerNumberDyad;
  };
  if (principal?.unitKind !== "nnc" || supplement?.unitKind !== "nnc"
    || !ownsInnerNominalSlot(principal, canonicalPrincipalSource, source.principalClause)
    || !ownsInnerNominalSlot(supplement, canonicalSupplementSource, source.supplementClause)) return null;
  const candidates = [
    [source.principalClause, principal.typedSlotFrame],
    [source.supplementClause, supplement.typedSlotFrame],
  ].filter(([envelope, slots]) => envelope.possessor?.participantFrame?.hasReferent === true
    && slots.slots?.state?.arity === "dyadic"
    && slots.slots.state.slots?.length === 2
    && slots.slots.state.slots.every(slot => slot.possessorPerson === envelope.possessor.category));
  if (candidates.length !== 1) return null;
  const [possessedEnvelope, possessorSlotFrame] = candidates[0];
  return deepFreeze({
    kind: "classical-nahuatl-adjectival-supplementation-possessor-contact-frame",
    exactSupplementationResult: source,
    canonicalPrincipalSource,
    canonicalSupplementSource,
    principalSlotFrame: principal.typedSlotFrame,
    supplementSlotFrame: supplement.typedSlotFrame,
    sharedSubjectReferenceFrame: source.referenceFrame,
    possessedEnvelope,
    possessorSlotFrame,
    possessorContact: possessedEnvelope.possessor,
    possessorCategory: possessedEnvelope.possessor.category,
    contactRole: "supplement-possessor",
    factsAreReadOnly: true,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
  });
}

function isPreposedModifierContext({order = "", topology = ""} = {}) {
  return order === "modifier-head-preposed"
    || topology === "cooperating-preposed-nonpreposed";
}

function selectCoordinatedObjectModifier(targetObject, group, role) {
  const relation = group.relationFrame;
  const alternative = relation?.coordinationType === "alternative";
  if (!(role === "modifier" || role.startsWith("modifier-"))
    || group.operationKind !== "conjunction"
    || relation?.relation !== "unmarked"
    || !(alternative || relation.coordinationType === "additive")
    || relation.level !== "adjoined" || relation.adjoinedFunction !== "adjectival-modifier"
    || relation.boundaryPunctuation !== (alternative ? "none" : "comma") || relation.rightwardModifier
    || group.sharedSupplement || group.conjuncts.length !== 2) return null;

  const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
  const [first, markedSecond] = group.conjuncts.map(node => sourceOf?.(node.envelope));
  if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(markedSecond) !== true
    || markedSecond.particleResultFrame?.particleId !== (alternative ? "l3-ahno-zo" : "l3-in")) return null;
  const predicates = [first, markedSecond.canonicalInputFrame];
  const requests = predicates.map(source => source?.vncApplicationFrame?.normalizedRequest);
  if (!predicates.every((source, index) => {
    const request = requests[index];
    return targetObject.isClassicalNahuatlVncSentenceResultFrame?.(source) === true
      && request?.subject === "3sg" && request.mood === "indicative" && request.tense === "present";
  })) return null;

  const [leftVerb, rightVerb] = requests;
  const matchingVerbs = alternative
    ? leftVerb.sourceStem === "cua" && leftVerb.verbClass === "D"
      && rightVerb.sourceStem === "ī" && rightVerb.verbClass === "A"
    : ((leftVerb.sourceStem === "tēm-o-ā" && leftVerb.verbClass === "C")
      || (leftVerb.sourceStem === "tēmoa" && leftVerb.verbClass === "A"))
      && rightVerb.sourceStem === "cuā" && rightVerb.verbClass === "D";
  if (!matchingVerbs) return null;

  const leaves = group.conjuncts.map((node, index) => {
    const object = node.envelope?.objects?.find(contact =>
      contact.category === (alternative ? "3common" : "3pl")
      && contact.participantFrame?.humanness === "nonhuman"
      && (alternative || contact.participantFrame.animacy === "animate")
      && contact.participantFrame.referenceId);
    return object && Object.freeze({
      ...object, referenceId: object.participantFrame.referenceId,
      sourceObjectRequest: requests[index].sourceObjectRequests.find(request => request.objectId === object.id),
    });
  });
  const [left, right] = leaves;
  if (!left || !right || left.referenceId !== right.referenceId) return null;
  const nucleus = getSelectedCanonicalClause(targetObject, first, role);
  if (!nucleus || !hasIndependentObjectContact(nucleus)) return null;

  const contact = Object.freeze({
    ...left,
    exactLeafContacts: Object.freeze(leaves),
    exactPredicateResults: Object.freeze(predicates),
    ...(alternative ? {
      exactMarkedDrinking: markedSecond,
      exactAdverbialModifier: markedSecond.particleResultFrame,
      canonicalModifierResult: group,
    } : {exactMarkedEating: markedSecond}),
  });
  return issueSelectedClause(targetObject, {
    ...nucleus,
    sourceResult: group,
    formula: group.formulaRealization,
    unitSurface: stripSentenceBoundary(group.surfaceRealization)
      .replace(/^./u, initial => initial.toLowerCase()),
    ...(alternative ? {alternativeObjectContact: contact} : {nightWatchObjectContact: contact}),
    isComposition: true,
  });
}

function getSelectedCanonicalClause(
  targetObject,
  input = null,
  role = "unknown",
) {
  const canonicalInput = getCapturedCanonicalResult(targetObject, input);
  if (role === "modifier"
    && targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(canonicalInput) === true
    && canonicalInput.operationKind === "object-complement"
    && canonicalInput.relationFrame?.semanticCategory === "designation"
    && canonicalInput.relationFrame?.designationStructure === "ordinary-object-complement") {
    const principalSource = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(
      canonicalInput.principalClause?.envelope);
    const principal = getSelectedCanonicalClause(targetObject, principalSource, role);
    const name = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(
      canonicalInput.complementClause?.envelope);
    const nightWindNaming = targetObject.isPersonalNameNncResult?.(name) === true
      && name.sourceFamily === "conjunctorless-personal-name-unit"
      && name.surfaceRealization === "Yohualli Ehehcatl"
      && principalSource?.canonicalSourceFrame?.operationFrame?.targetStem === "tōcā-yō-ti-ā"
      && principalSource?.canonicalSourceFrame?.operationFrame?.operationId === "ti-a-causative-single";
    if (nightWindNaming) {
      const envelope = canonicalInput.principalClause.envelope;
      const [object] = envelope.objects || [];
      if (canonicalInput.relationFrame.referenceIdentityUnified !== true
        || envelope.subject?.category !== "3pl" || envelope.objects?.length !== 1
        || object?.category !== "3sg" || object.participantFrame?.hasReferent !== true) return null;
      const contact = Object.freeze({id: object.id, category: object.category,
        referenceId: object.referenceId, participantFrame: object.participantFrame,
        exactOwnerDerivedContact: true, canonicalModifierResult: canonicalInput});
      return issueSelectedClause(targetObject, {
        ...principal, role, sourceResult: canonicalInput, unitKind: "vnc", clauseClass: "transitive-vnc",
        subjectId: envelope.subject.category, subjectParticipantFrame: envelope.subject.participantFrame,
        predicateStem: "tōcā-yō-ti-h", typedSlotFrame: envelope.typedSlotFrame,
        formula: canonicalInput.formulaRealization, unitSurface: stripSentenceBoundary(canonicalInput.embeddedSurface),
        sourceValence: "specific-projective", objectKind: "specific-projective", objectPerson: object.category,
        objectContacts: Object.freeze([contact]), selectedObjectContact: contact,
        independentObjectContact: true, independentObjectPerson: object.category, isComposition: true,
      });
    }
  }

  if (!canonicalInput) return null;

  if (targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(canonicalInput) === true) {
    const coordinated = selectCoordinatedObjectModifier(targetObject, canonicalInput, role);
    if (coordinated) return coordinated;
    // §§52.2, 52.6 supply whole conjoined clauses as modifiers. The
    // supplementation owner validates their common/shared subject contacts;
    // no member's single predicate slot represents the whole group.
    const envelope = targetObject.buildClassicalNahuatlSupplementationClauseEnvelope?.(canonicalInput);
    const lexical = envelope?.sharedLexicalConjunctionSubjectContact === true;
    const adjectivalGroup = envelope?.sharedCommonNominalContact === true
      && canonicalInput.operationKind === "conjunction"
      && canonicalInput.relationFrame?.level === "adjoined"
      && canonicalInput.relationFrame?.adjoinedFunction === "adjectival-modifier"
      && (role === "modifier" || role.startsWith("modifier-"));
    if (targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(envelope) !== true
      || !(lexical || adjectivalGroup)
      || envelope.canonicalConjunctionResult !== canonicalInput
      || targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(envelope) !== canonicalInput) return null;
    return issueSelectedClause(targetObject, {
      role: normalizeKey(role) || "unknown",
      sourceResult: canonicalInput,
      unitKind: "nnc",
      clauseClass: lexical ? "lexical-conjunction-nnc" : "adjoined-adjectival-conjunction-nnc",
      formula: envelope.formulaRealization,
      unitSurface: stripSentenceBoundary(envelope.surface),
      subjectId: envelope.subject.category,
      predicateStem: "",
      stateArity: "not-applicable",
      sourceValence: "not-applicable",
      objectPerson: "",
      objectKind: "",
      compoundHead: false,
      pronominalFamily: "",
      typedSlotFrame: null,
      ...(lexical ? {
        lexicalConjunctionEnvelope: envelope,
        lexicalConjunctionMembers: envelope.lexicalConjunctionMembers,
      } : {adjectivalConjunctionEnvelope: envelope}),
      ownedModifierAdjunctor: ["in-before-each", "in-before-left-only"].includes(
        canonicalInput.relationFrame.adjunctorDistribution) ? "in" : "",
      ownedAdjunctorDistribution: canonicalInput.relationFrame.adjunctorDistribution,
      isComposition: true,
    });
  }

  if (role === "modifier"
    && targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(canonicalInput) === true
    && canonicalInput.operationKind === "object-complement"
    && canonicalInput.relationFrame?.semanticCategory === "designation"
    && canonicalInput.relationFrame?.designationStructure === "ordinary-object-complement") {
    const principalSource = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(
      canonicalInput.principalClause?.envelope);
    const principal = getSelectedCanonicalClause(targetObject, principalSource, role);
    if (principal?.unitKind !== "vnc"
      || principal.subjectId !== "3pl" || principal.predicateStem !== "tēn-ē-hu-a") return null;
    return issueSelectedClause(targetObject, {
      ...principal,
      sourceResult: canonicalInput,
      formula: canonicalInput.formulaRealization,
      unitSurface: stripSentenceBoundary(canonicalInput.embeddedSurface),
      isComposition: true,
    });
  }

  if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(canonicalInput) === true) {
    const nucleus = getSelectedCanonicalClause(targetObject,
      canonicalInput.canonicalInputFrame, role);
    if (!nucleus) return null;
    return issueSelectedClause(targetObject, {
      ...nucleus,
      sourceResult: canonicalInput,
      formula: stripSentenceBoundary(canonicalInput.sentenceFormulaDisplay),
      unitSurface: stripSentenceBoundary(canonicalInput.sentenceSurfaceDisplay)
        .replace(/^./u, initial => initial.toLowerCase()),
      leadingClauseMarker: targetObject.isClassicalNahuatlParticleResultFrame?.(canonicalInput.particleResultFrame) === true
        ? canonicalInput.particleResultFrame.semanticMarker || '' : '',
      leadingClauseMarkerFrame: canonicalInput.particleResultFrame,
    });
  }

  if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(canonicalInput) === true) {
    const application = canonicalInput.vncApplicationFrame;
    // This issued whole may own an internal application holder which was not
    // separately registered as a public Result. Its exact owned nucleus still
    // supplies the contacts; the complete Sentence remains the selected Source.
    const matchingApplication = application
      && targetObject.isClassicalNahuatlVncApplicationFrame?.(application) === true
      && canonicalInput.canonicalSourceFrame === application
      && canonicalInput.canonicalResultFrame === application.resultFrame
      && canonicalInput.vncApplicationResultFrame === application.resultFrame;
    const denominal = canonicalInput.canonicalSourceFrame;
    const exactProxy = targetObject.isClassicalNahuatlDenominalVncResultFrame?.(denominal) === true
      && canonicalInput.canonicalResultFrame === denominal
      && denominal.operationFrame?.operationId === "included-possessor-ti"
      && denominal.operationFrame.targetStem === "tē-ix-xip-tla-ti"
      && targetObject.isClassicalNahuatlVncApplicationFrame?.(denominal.canonicalVncFrame) === true;
    const nucleus = exactProxy
      ? buildVncSelectedClause(targetObject, denominal.canonicalVncFrame, role)
      : application
        ? matchingApplication
          ? buildVncSelectedClause(targetObject, application, role) : null
        : getSelectedCanonicalClause(targetObject,
          canonicalInput.lateOperationClosureFrame, role);
    if (!nucleus || nucleus.unitKind !== "vnc") return null;
    return issueSelectedClause(targetObject, {
      ...nucleus,
      sourceResult: canonicalInput,
      formula: canonicalInput.sentenceFormulaDisplay.replace(/[.?!]+$/u, ""),
      unitSurface: stripSentenceBoundary(canonicalInput.sentenceSurfaceDisplay)
        .replace(/^./u, initial => initial.toLowerCase()),
    });
  }

  // Adverbial modification preserves the principal clause's contact features;
  // the whole issued composition, not its spelling, becomes the selected unit.
  if (targetObject.isAdverbialAdjunctionResult?.(canonicalInput) === true) {
    const principal = getSelectedCanonicalClause(targetObject,
      canonicalInput.sourceContract?.principal?.issuedResult, role);
    if (!principal || !["nnc", "vnc"].includes(principal.unitKind)) return null;
    const adjoined = canonicalInput.sourceContract?.adjoined?.issuedResult;
    let formula = canonicalInput.formulaRecord?.formula;
    if (role === "modifier" && canonicalInput.ruleProfile?.relation === "manner"
      && canonicalInput.ruleProfile?.order === "modifier-head") {
      const kinswomenModifier = canonicalInput.ruleProfile.degree === "first"
        && targetObject.isClassicalNahuatlRelationalResult?.(adjoined) === true
        && adjoined.sourceFrame?.stemId === "huan-company"
        && adjoined.sourceFrame?.possessorId === "2sg"
        && principal.formula === "#0-0(yōl-0)qu-eh#";
      const whiteFaceModifier = targetObject.isClassicalNahuatlAdverbialNuclearResult?.(adjoined) === true
        && adjoined.wordSurface === "cencah" && principal.formula === "#0-0(iztā-0)c-0#";
      if (kinswomenModifier) {
        const companyFormula = adjoined.formula.replaceAll("Ø", "0").replace("+mo-0(", "+m-o(");
        formula = `${companyFormula} + ${principal.formula}`;
      } else if (whiteFaceModifier) {
        formula = `${adjoined.formulaRealization} + ${principal.formula}`;
      }
    }
    if (role === "modifier" && principal.unitKind === "vnc" && canonicalInput.ruleProfile?.relation === "place") {
      const typed = canonicalInput.typedClauseFormulaProjection;
      if (typed?.formula && typed.exactPrincipalResult === principal.sourceResult
        && typed.exactAdjoinedResult === adjoined) {
        formula = typed.formula;
      } else if (canonicalInput.ruleProfile.degree === "first"
        && canonicalInput.ruleProfile.structure === "simple"
        && canonicalInput.ruleProfile.order === "modifier-head"
        && canonicalInput.ruleProfile.marking === "unmarked"
        && targetObject.isClassicalNahuatlRelationalResult?.(adjoined) === true
        && adjoined.sourceFrame?.stemId === "ca-interval-distance"
        && adjoined.formula === "#Ø-Ø(ne-ch-ca)Ø-Ø#" && principal.formula === "#0-0(ca-h)0+⎕-0#") {
        formula = `${adjoined.formula.replaceAll("Ø", "0")} + ${principal.formula}`;
      }
    }
    return issueSelectedClause(targetObject, {
      ...principal,
      sourceResult: canonicalInput,
      clauseClass: principal.unitKind === "nnc"
        ? "adverbially-modified-nnc"
        : principal.clauseClass,
      formula,
      unitSurface: stripSentenceBoundary(
        canonicalInput.embeddedSurface ?? canonicalInput.surface),
      isComposition: true,
    });
  }

  if (
    canonicalInput.kind === RESULT_CONTRACT_KIND
    && getOwnerState(targetObject).results.has(canonicalInput)
    && canonicalInput.authorizationStatus === "authorized"
  ) {
    const headSource = canonicalInput.selectedClauses?.[0] || null;
    if (!headSource) return null;
    return issueSelectedClause(targetObject, {
      role: normalizeKey(role) || "unknown",
      sourceResult: canonicalInput,
      unitKind: "nnc",
      clauseClass: "adjectival-modification-result",
      formula: canonicalInput.formulaProjection?.result,
      unitSurface: canonicalInput.writtenProjection?.unitSurface,
      subjectId: headSource.subjectId,
      predicateStem: headSource.predicateStem,
      stateArity: headSource.stateArity,
      sourceValence: "not-applicable",
      objectPerson: "",
      objectKind: "",
      compoundHead: headSource.compoundHead === true,
      pronominalFamily: headSource.pronominalFamily || "",
      typedSlotFrame: headSource.typedSlotFrame,
      sentencePunctuation: headSource.sentencePunctuation || ".",
      isComposition: true,
    });
  }

  const attestedAdjective = targetObject
    .getClassicalNahuatlAttestedNncCellExternalProjection?.(canonicalInput);
  if (attestedAdjective?.canonicalResultFrame === canonicalInput
    && attestedAdjective.canonicalSourceFrame === canonicalInput.sourceFrame
    && attestedAdjective.adjectivalFunction === "predicative-quality"
    && attestedAdjective.subjectParticipantFrame === canonicalInput.subjectParticipantFrame
    && attestedAdjective.subjectParticipantFrame?.hasReferent === true) {
    // The selected external NNC assertion is known; its inner primitive,
    // ordinary slots and paradigm are not thereby supplied.
    return issueSelectedClause(targetObject, {
      role: normalizeKey(role) || "unknown",
      sourceResult: canonicalInput,
      unitKind: "nnc",
      clauseClass: "attested-adjectival-nnc",
      formula: normalizeToken(attestedAdjective.formulaRealization),
      unitSurface: stripSentenceBoundary(attestedAdjective.wordSurface),
      subjectId: attestedAdjective.subjectParticipantFrame.category,
      subjectParticipantFrame: attestedAdjective.subjectParticipantFrame,
      attestedCellExternalProjection: attestedAdjective,
      predicateStem: "",
      stateArity: "unclaimed",
      sourceValence: "not-applicable",
      objectPerson: "",
      objectKind: "",
      compoundHead: false,
      pronominalFamily: "",
      typedSlotFrame: null,
      sentencePunctuation: canonicalInput.sentenceSurface?.match(/[.?!]$/u)?.[0] || ".",
      isComposition: false,
    });
  }

  if (
    typeof targetObject?.isClassicalNahuatlOrdinaryNncResult === "function"
    && targetObject.isClassicalNahuatlOrdinaryNncResult(canonicalInput)
  ) {
    return buildNncSelectedClause(targetObject, {
      canonicalInput,
      role,
      slotFrame: canonicalInput.typedSlotFrame,
      formula: canonicalInput.formulaProjection?.formulaRealization,
      surface: canonicalInput.writtenProjection?.surfaceRealization,
      sourceFrame: canonicalInput.sourceFrame,
      clauseClass: "ordinary-nnc",
    });
  }

  if (targetObject.isPlaceGentilicNncFrame?.(canonicalInput) === true
    && canonicalInput.authorizationStatus === "authorized") {
    // The derived people retain the complete place/gentilic Result as Source.
    // Their owned agreement slots differ from the captured city's slots.
    return buildNncSelectedClause(targetObject, {
      canonicalInput,
      role,
      slotFrame: canonicalInput.finiteFrame?.typedSlotFrame,
      formula: canonicalInput.formulaRealization,
      surface: canonicalInput.wordSurface,
      sourceFrame: canonicalInput.sourceAnalysis,
      clauseClass: "place-gentilic-nnc",
    });
  }

  if (
    typeof targetObject?.isClassicalNahuatlPronominalNncResult === "function"
    && targetObject.isClassicalNahuatlPronominalNncResult(canonicalInput)
  ) {
    return buildNncSelectedClause(targetObject, {
      canonicalInput,
      role,
      slotFrame: canonicalInput.typedSlotFrame,
      formula: stripSentenceBoundary(canonicalInput.sentenceFrame?.sentenceFormulaDisplay
        || canonicalInput.formulaProjection?.formulaRealization),
      surface: canonicalInput.sentenceFrame?.embeddedSentenceSurface
        || canonicalInput.writtenProjection?.surfaceRealization,
      sourceFrame: canonicalInput.sourceFrame,
      clauseClass: "pronominal-nnc",
      pronominalFamily: canonicalInput.sourceFrame?.familyId,
    });
  }

  if (
    typeof targetObject?.isClassicalNahuatlIssuedNncSentenceSurfaceFrame
      === "function"
    && targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame(
      canonicalInput,
    )
  ) {
    return buildNncSelectedClause(targetObject, {
      canonicalInput,
      role,
      slotFrame: canonicalInput.sourceNncSlotFrame,
      formula: stripSentenceBoundary(canonicalInput.sentenceFormulaDisplay),
      surface: stripSentenceBoundary(canonicalInput.sentenceSurface)
        .replace(/^./u, initial => initial.toLowerCase()),
      clauseClass: canonicalInput.sourceNncSlotFrame?.nncFamily || "nnc",
      pronominalFamily:
        canonicalInput.sourceNncSlotFrame?.pronominalSubtypeDetail || "",
    });
  }

  if (
    typeof targetObject?.isClassicalNahuatlDeverbalNncGrammarFrame
      === "function"
    && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame(canonicalInput)
    && canonicalInput.canonicalResult?.nncSlotFrame
  ) {
    return buildNncSelectedClause(targetObject, {
      canonicalInput,
      role,
      slotFrame: canonicalInput.canonicalResult.nncSlotFrame,
      formula: canonicalInput.formulaRealization,
      surface: canonicalInput.wordSurface,
      sourceFrame: canonicalInput.sourceFrame,
      clauseClass: canonicalInput.constructionKind,
    });
  }

  if (
    typeof targetObject?.isClassicalNahuatlNominalConstructionResult
      === "function"
    && targetObject.isClassicalNahuatlNominalConstructionResult(
      canonicalInput,
    )
  ) {
    const slotFrame = canonicalInput.nncSlotFrame
      || canonicalInput.canonicalResult?.nncSlotFrame
      || null;
    if (slotFrame) {
      return buildNncSelectedClause(targetObject, {
        canonicalInput,
        role,
        slotFrame,
        formula: canonicalInput.formulaRealization,
        surface: canonicalInput.constructionKind === "calendar-date-nnc"
          ? canonicalInput.wordSurface : stripSentenceBoundary(
          canonicalInput.sentenceSurface || canonicalInput.wordSurface,
        ).replace(/^./u, initial => initial.toLowerCase()),
        sourceFrame: canonicalInput.sourceAuthorizationFrame,
        clauseClass: canonicalInput.constructionKind,
      });
    }
  }

  if (
    typeof targetObject?.isClassicalNahuatlRelationalResult === "function"
    && targetObject.isClassicalNahuatlRelationalResult(canonicalInput)
    && canonicalInput.sourceFrame?.subjectMode === "adverbialized"
    && canonicalInput.typedSlotFrame === canonicalInput.nncSlotFrame
  ) {
    return buildNncSelectedClause(targetObject, {
      canonicalInput,
      role,
      slotFrame: canonicalInput.typedSlotFrame,
      formula: canonicalInput.formulaProjection?.formulaRealization,
      surface: canonicalInput.surface,
      sourceFrame: canonicalInput.sourceFrame,
      clauseClass: "adverbialized-nnc",
    });
  }

  if (
    typeof targetObject?.isClassicalNahuatlAdverbialNuclearResult
      === "function"
    && targetObject.isClassicalNahuatlAdverbialNuclearResult(canonicalInput)
    && canonicalInput.operationFrame?.typedSlotFrame
  ) {
    return buildNncSelectedClause(targetObject, {
      canonicalInput,
      role,
      slotFrame: canonicalInput.operationFrame.typedSlotFrame,
      formula: canonicalInput.formulaProjection?.formulaRealization,
      surface: canonicalInput.writtenProjection?.wordSurface,
      clauseClass: "adverbialized-nnc",
    });
  }

  if (
    typeof targetObject?.isPersonalNameNncResult === "function"
    && targetObject.isPersonalNameNncResult(canonicalInput)
    && canonicalInput.formulaProjection?.derivedFromWrittenProjection
      === false
    && canonicalInput.writtenProjection?.derivedFromFormulaProjection
      === false
  ) {
    return issueSelectedClause(targetObject, {
      role: normalizeKey(role) || "unknown",
      sourceResult: canonicalInput,
      unitKind: "nnc",
      clauseClass: "personal-name",
      formula: canonicalInput.formulaProjection.result,
      unitSurface: canonicalInput.writtenProjection.result,
      subjectId: normalizeKey(canonicalInput.outerSubject),
      predicateStem: normalizeStem(
        canonicalInput.typedSlotFrame?.downgradedSource?.sourceFamily
          || "personal-name",
      ),
      stateArity: "vacant",
      sourceValence: "not-applicable",
      objectPerson: "",
      objectKind: "",
      compoundHead: false,
      pronominalFamily: "",
      typedSlotFrame: canonicalInput.typedSlotFrame,
      isComposition: false,
    });
  }

  if (
    typeof targetObject?.isClassicalNahuatlVncApplicationFrame === "function"
    && targetObject.isClassicalNahuatlVncApplicationFrame(canonicalInput)
    || targetObject.isClassicalNahuatlClosureFrame?.(canonicalInput) === true
      && canonicalInput.authorizationStatus === "authorized"
      && ["purposive", "compound"].includes(canonicalInput.operationFrame?.operation)
  ) {
    return buildVncSelectedClause(targetObject, canonicalInput, role);
  }

  if (
    typeof targetObject?.isClassicalNahuatlSupplementationFrame === "function"
    && targetObject.isClassicalNahuatlSupplementationFrame(canonicalInput)
  ) {
    const principal = canonicalInput.principalClause || {};
    const recipient = canonicalInput.referenceFrame?.principalHead;
    const gift = principal.objects?.find(contact => contact.id === "gift");
    const giving = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(principal);
    const givingRequest = giving?.vncApplicationFrame?.normalizedRequest;
    const giftContact = canonicalInput.supplementClause?.clarifyingRuler
      && canonicalInput.referenceFrame?.headRole === "object"
      && canonicalInput.referenceFrame.referenceIdentityUnified
      && recipient?.id === "recipient" && recipient.participantFrame?.humanness === "human"
      && givingRequest?.sourceStem === "maca" && givingRequest.subject === "2pl"
      && givingRequest.tense === "future" && principal.objects?.length === 2
      && gift?.objectKind === "specific-projective" && gift.participantFrame?.humanness === "nonhuman"
      && gift.referenceId !== recipient.referenceId
      ? Object.freeze({exactSupplementationResult: canonicalInput, exactContact: gift}) : null;
    return issueSelectedClause(targetObject, {
      role: normalizeKey(role) || "unknown",
      sourceResult: canonicalInput,
      unitKind: giftContact ? "vnc" : "supplementation",
      clauseClass: giftContact ? "transitive-vnc" : "supplementation-structure",
      ...(giftContact ? {supplementationObjectContact: giftContact,
        independentObjectContact: true, independentObjectPerson: gift.category} : {}),
      supplementationPossessorContactFrame: buildSupplementationPossessorContact(targetObject, canonicalInput),
      formula: canonicalInput.formulaProjection?.formulaRealization
        || canonicalInput.formulaRealization,
      unitSurface: stripSentenceBoundary(
        canonicalInput.writtenProjection?.surfaceRealization
          || canonicalInput.surfaceRealization,
      ).replace(/^./u, initial => initial.toLowerCase()),
      subjectId: normalizeKey(
        principal.subject?.subject
          || principal.subject?.category
          || principal.subjectId
          || principal.subject?.features?.category
          || principal.subject?.features?.identity,
      ),
      predicateStem: normalizeStem(
        principal.sourceStem
          || principal.predicateStem
          || "",
      ),
      stateArity: "not-applicable",
      sourceValence: "not-applicable",
      objectPerson: "",
      objectKind: "",
      compoundHead: false,
      pronominalFamily: "",
      typedSlotFrame: principal.typedSlotFrame || null,
      isComposition: true,
    });
  }

  return null;
}

function subjectsCompatible(left = "", right = "") {
  const a = normalizeKey(left);
  const b = normalizeKey(right);
  if (!a || !b) return false;
  if (a === b) return true;
  return ["3sg", "3common", "3sg-or-common"].includes(a)
    && ["3sg", "3common", "3sg-or-common"].includes(b);
}

function subjectPerson(subjectId = "") {
  return normalizeKey(subjectId).match(/^([123])/u)?.[1] || "";
}

function subjectIsPlural(subjectId = "") {
  return /(?:^|-)pl(?:$|-)/u.test(normalizeKey(subjectId))
    || ["1pl", "2pl", "3pl"].includes(normalizeKey(subjectId));
}

function isOneOrNoneStem(stem = "") {
  return [
    "cem",
    "ce",
    "cē",
    "a-c-ah",
    "acah",
    "ayac",
    "ayāc",
  ].includes(normalizeStem(stem));
}

function isOquichFirstPluralClause(clause = null) {
  return ["oquich", "oquichtli"].includes(
    normalizeStem(clause?.predicateStem),
  ) && normalizeKey(clause?.subjectId) === "1pl";
}

function isQuantitiveClause(clause = null) {
  return normalizeKey(clause?.pronominalFamily).includes("quantitive");
}

function isPersonalNameClause(clause = null) {
  return ["personal-name", "name-nnc"].includes(
    normalizeKey(clause?.clauseClass),
  );
}

function getSourceConditionedExceptionProfilesForPair(
  head,
  modifier,
  discourseSourceContextFrame = null,
) {
  const headStem = normalizeStem(head?.predicateStem);
  const profiles = [];
  if (
    (isOneOrNoneStem(headStem)
      || head?.pronominalFamily === "interrogative-who"
        && head.sourceResult?.operationFrame?.polarity === "negative")
    && subjectIsPlural(modifier?.subjectId)
  ) {
    profiles.push("one-or-none-of-group");
  }
  if (
    (
      isOquichFirstPluralClause(head)
      || isOquichFirstPluralClause(modifier)
    )
    && discourseSourceContextFrame?.speakerGender === "male"
    && discourseSourceContextFrame?.speakerGroupMembership === "member"
  ) {
    profiles.push("male-bonding");
  }
  if (
    (isQuantitiveClause(head) || isQuantitiveClause(modifier))
    && subjectPerson(head?.subjectId)
      === subjectPerson(modifier?.subjectId)
    && Boolean(subjectPerson(head?.subjectId))
  ) {
    profiles.push("quantitive-number-nonagreement");
  }
  if (
    isPersonalNameClause(modifier)
    && subjectIsPlural(head?.subjectId)
    && subjectPerson(modifier?.subjectId) === "3"
    && discourseSourceContextFrame
    && discourseSourceContextFrame?.namedPartnerKnownParticipant
      !== "none"
  ) {
    profiles.push("named-partner");
  }
  return Object.freeze(profiles);
}

function getSourceConditionedExceptionProfiles(
  head,
  modifiers,
  discourseSourceContextFrame = null,
) {
  return Object.freeze(Array.from(new Set(
    modifiers.flatMap(modifier => (
      getSourceConditionedExceptionProfilesForPair(
        head,
        modifier,
        discourseSourceContextFrame,
      )
    )),
  )));
}

function getPrimaryExceptionProfile(profiles = []) {
  if (!profiles.length) return "none";
  return profiles.length === 1
    ? profiles[0]
    : "multiple-source-conditioned";
}

function deriveModifierClauseType(modifier = null) {
  if (!modifier) return "";
  return modifier.clauseClass || modifier.unitKind || "";
}

function hasIndependentObjectReference(frame) {
  return Boolean(frame?.objectPerson && frame.objectReflectsSubject !== true
    && ["specific", "specific-projective"].includes(normalizeKey(frame.objectKind)));
}
function hasIndependentObjectContact(clause) {
  return Boolean(clause?.independentObjectContact === true && clause.independentObjectPerson);
}

function deriveAmbiguityType(head, modifiers, linkRoles) {
  const interrogative = [head, ...modifiers].some(item => (
    ["interrogative-who", "interrogative-what"].includes(
      normalizeKey(item.pronominalFamily),
    )
    || ["ā-0", "ac", "āc", "tl-eh", "tleh"].includes(
      normalizeStem(item.predicateStem),
    )
  ));
  if (interrogative) return "supplementation-or-modification";
  if (
    modifiers.some(item => item.clauseClass === "transitive-vnc" && hasIndependentObjectContact(item))
    && linkRoles.some(
      linkRole => ["vnc-subject", "vnc-object"].includes(linkRole),
    )
  ) {
    return "transitive-subject-or-object-contact";
  }
  return "structural-apposition";
}

function expectedOrderValues(topology) {
  if (topology === "ordinary") {
    return ["head-modifier", "modifier-head-preposed"];
  }
  if (topology === "cooperating-preposed-nonpreposed") {
    return ["cooperating-preposed-nonpreposed"];
  }
  if (topology === "discontinuous") {
    return [
      "discontinuous-head-first",
      "discontinuous-modifier-first",
    ];
  }
  return [];
}

function expectedAdjunctorValues(topology) {
  return topology === "cooperating-preposed-nonpreposed"
    ? ["none", "preposed-in", "nonpreposed-in", "both-in"]
    : ["none", "in"];
}

function adjectivalReferenceContacts(clause, context = {}) {
  if (!clause) return [];
  if (clause.alternativeObjectContact) return ["vnc-object"];
  if (clause.clauseClass === "supplementation-structure") {
    return isPreposedModifierContext(context)
      ? clause.supplementationPossessorContactFrame ? ["supplement-possessor"] : []
      : clause.supplementationPossessorContactFrame ? ["shared-subject", "supplement-possessor"] : ["shared-subject"];
  }
  return clause.clauseClass === "transitive-vnc"
    ? hasIndependentObjectContact(clause) ? ["vnc-subject", "vnc-object"] : ["vnc-subject"]
    : ["shared-subject"];
}
function adjectivalChoiceDomains(head, modifier, dependent, {topology = "", order = "", adjunctor = ""} = {}) {
  const {scope, retainedHeadIn} = adjectivalCompositionScope({topology, order, adjunctor}, head || {});
  return deepFreeze({scope, retainedHeadIn, topologies: MODIFICATION_TOPOLOGIES,
    orders: expectedOrderValues(topology), adjunctors: expectedAdjunctorValues(topology),
    dependentRequired: ["cooperating-preposed-nonpreposed", "discontinuous"].includes(topology),
    linkRoles: adjectivalReferenceContacts(modifier, {topology, order}),
    dependentLinkRoles: adjectivalReferenceContacts(dependent, {order: "head-modifier"}),
    compoundHeadTargets: head?.compoundHead ? ["compound-matrix", "compound-whole"] : ["simple-head"],
  });
}

function buildSelection(request, head, modifiers) {
  const topology = choose(
    request.topology || "ordinary",
    MODIFICATION_TOPOLOGIES,
    "",
  );
  const domains = adjectivalChoiceDomains(head, modifiers[0], modifiers[1], {topology, order: request.order});
  const allowedOrders = domains.orders;
  const defaultOrder = topology === "ordinary"
    ? "head-modifier"
    : topology === "cooperating-preposed-nonpreposed"
      ? "cooperating-preposed-nonpreposed"
      : "discontinuous-head-first";
  const order = choose(request.order || defaultOrder, allowedOrders, "");
  const allowedAdjunctors = domains.adjunctors;
  const adjunctor = choose(
    request.adjunctor || "none",
    allowedAdjunctors,
    "",
  );
  const hasAdditionalLinkRoles = Object.hasOwn(
    request,
    "additionalLinkRoles",
  );
  const additionalLinkRoleInputs = Array.isArray(
    request.additionalLinkRoles,
  )
    ? request.additionalLinkRoles
    : [];
  const additionalLinkRolesShapeValid = !hasAdditionalLinkRoles
    || (
      Array.isArray(request.additionalLinkRoles)
      && request.additionalLinkRoles.length === modifiers.length - 1
    );
  const modifierLinkRoles = modifiers.map((modifier, index) => {
    const supplied = index === 0
      ? request.linkRole
      : additionalLinkRoleInputs[index - 1];
    const suppliedPresent = index === 0
      ? Object.hasOwn(request, "linkRole")
      : index - 1 < additionalLinkRoleInputs.length;
    return modifier.clauseClass === "transitive-vnc"
      ? choose(supplied, adjectivalReferenceContacts(modifier, {topology, order}), "")
      : modifier.supplementationPossessorContactFrame
        && index === 0 && (isPreposedModifierContext({order, topology}) || supplied === "supplement-possessor")
        ? suppliedPresent ? choose(supplied, ["supplement-possessor"], "") : "supplement-possessor"
      : suppliedPresent
        ? choose(supplied, ["shared-subject"], "")
        : "shared-subject";
  });
  const linkRole = modifierLinkRoles[0] || "";
  const compoundHeadTarget = head.compoundHead
    ? choose(
        request.compoundHeadTarget || "compound-matrix",
        domains.compoundHeadTargets,
        "",
      )
    : Object.hasOwn(request, "compoundHeadTarget")
      ? choose(request.compoundHeadTarget, ["simple-head"], "")
      : "simple-head";
  return deepFreeze({
    topology,
    order,
    adjunctor,
    linkRole,
    modifierLinkRoles,
    additionalLinkRolesShapeValid,
    compoundHeadTarget,
    transitiveReferenceContact: modifiers.some(
      item => item.clauseClass === "transitive-vnc",
    )
      ? modifierLinkRoles.filter(
          (role, index) => (
            modifiers[index]?.clauseClass === "transitive-vnc"
          ),
        )
      : "not-applicable",
  });
}

function validateSelection(
  request,
  selection,
  head,
  modifiers,
  dependents,
  discourseSourceContextFrame,
) {
  if (!selection.topology) {
    return "lessons40-43-modification-topology-not-licensed";
  }
  if (!selection.order) {
    return "lessons40-43-modifier-head-order-not-licensed";
  }
  if (!selection.adjunctor) {
    return "lessons40-43-adjunctor-not-licensed";
  }
  if (
    !selection.linkRole
    || selection.modifierLinkRoles.some(linkRole => !linkRole)
  ) {
    return modifiers.some(item => item.clauseClass === "transitive-vnc")
      ? "lessons40-43-transitive-reference-contact-required"
      : "lessons40-43-shared-referent-contact-not-licensed";
  }
  if (!selection.additionalLinkRolesShapeValid) {
    return "lessons40-43-additional-reference-contact-count-mismatch";
  }
  if (!selection.compoundHeadTarget) {
    return head.compoundHead
      ? "lessons40-43-compound-head-target-required"
      : "lessons40-43-compound-head-target-not-applicable";
  }
  if (
    selection.topology === "cooperating-preposed-nonpreposed"
    && modifiers.length !== 2
  ) {
    return "lessons40-43-cooperating-topology-requires-exactly-two-modifiers";
  }
  if (
    selection.topology === "discontinuous"
    && dependents.length < 1
  ) {
    return "lessons40-43-discontinuous-topology-requires-intervening-clause";
  }
  if (
    selection.topology === "ordinary"
    && (modifiers.length !== 1 || dependents.length)
  ) {
    return "lessons40-43-ordinary-topology-requires-one-modifier";
  }
  // Modifier function does not require an adjectival nounstem's vacant state.
  // These are complete clauses (§42.2, §42.8); §43.1.3 explicitly uses a
  // possessive NNC as the following modifier of a personal pronominal head.
  if (
    (
      selection.order === "modifier-head-preposed"
      || selection.topology
        === "cooperating-preposed-nonpreposed"
    )
    && modifiers[0]?.clauseClass === "supplementation-structure"
    && !(modifiers[0].supplementationPossessorContactFrame
      && selection.modifierLinkRoles[0] === "supplement-possessor")
  ) {
    return "lessons40-43-preposed-modifier-cannot-contain-supplementation";
  }
  for (const [index, modifier] of modifiers.entries()) {
    const marksModifier = selection.topology === "cooperating-preposed-nonpreposed"
      ? (index === 0 ? ["preposed-in", "both-in"] : ["nonpreposed-in", "both-in"])
        .includes(selection.adjunctor)
      : selection.adjunctor === "in";
    if (modifier.ownedModifierAdjunctor === "in" && !marksModifier) {
      return "lessons40-43-owned-modifier-adjunctor-selection-mismatch";
    }
    const linkRole = selection.modifierLinkRoles[index];
    const referenceTarget = linkRole === "vnc-object"
      ? modifier.independentObjectPerson
      : linkRole === "supplement-possessor"
        ? modifier.supplementationPossessorContactFrame?.possessorCategory
      : modifier.subjectId;
    if (linkRole === "vnc-object" && !hasIndependentObjectContact(modifier)) {
      return "lessons40-43-typed-vnc-object-contact-required";
    }
    if (linkRole === "supplement-possessor" && !subjectsCompatible(head.subjectId, referenceTarget)) {
      return "lessons40-43-supplement-possessor-reference-not-satisfied";
    }
    const exceptionProfiles =
      getSourceConditionedExceptionProfilesForPair(
        head,
        modifier,
        discourseSourceContextFrame,
      );
    if (
      !subjectsCompatible(head.subjectId, referenceTarget)
      && !(linkRole === "vnc-object" && marksModifier && selection.topology === "ordinary"
        && !head.isComposition && head.predicateStem === "tl-eh"
        && head.subjectId === "3common" && modifier.nightWatchObjectContact)
      && exceptionProfiles.length === 0
    ) {
      return "lessons40-43-shared-referent-restriction-not-satisfied";
    }
  }
  if (
    Object.hasOwn(request, "additionalModifiers")
    && selection.topology !== "cooperating-preposed-nonpreposed"
  ) {
    return "lessons40-43-additional-modifier-topology-mismatch";
  }
  if (
    Object.hasOwn(request, "interveningClauses")
    && selection.topology !== "discontinuous"
  ) {
    return "lessons40-43-intervening-clause-topology-mismatch";
  }
  if (
    Object.hasOwn(request, "additionalLinkRoles")
    && selection.topology !== "cooperating-preposed-nonpreposed"
  ) {
    return "lessons40-43-additional-reference-contact-topology-mismatch";
  }
  return "";
}

function adjectivalCompositionScope(selection, head) {
  const retainedHeadIn = selection.topology === 'ordinary'
    && selection.order === 'modifier-head-preposed' && head.leadingClauseMarker === 'in';
  const markedPreposed = retainedHeadIn || (
    selection.order === "modifier-head-preposed"
      && selection.adjunctor === "in"
  ) || (
    selection.topology === "cooperating-preposed-nonpreposed"
      && ["preposed-in", "both-in"].includes(selection.adjunctor)
  );
  return {scope: markedPreposed ? "adjoined-unit" : "complete-sentence", retainedHeadIn};
}

function deriveReadOnlyFacts(
  selection,
  head,
  modifiers,
  discourseSourceContextFrame,
) {
  const exceptionProfiles = getSourceConditionedExceptionProfiles(
    head,
    modifiers,
    discourseSourceContextFrame,
  );
  const exceptionProfile = getPrimaryExceptionProfile(exceptionProfiles);
  const {scope, retainedHeadIn} = adjectivalCompositionScope(selection, head);
  const alternativeContact = modifiers[0]?.alternativeObjectContact;
  const alternativeRawObjectWriting = modifiers.length === 1 && alternativeContact
    && selection.linkRole === "vnc-object" && selection.adjunctor === "in"
    && selection.topology === "ordinary" && selection.order === "head-modifier"
    && head.sourceResult?.particleResultFrame?.particleId === "l3-zan"
    && head.typedSlotFrame?.slots?.predicate?.stem === "xo-xō-uh-0"
    ? Object.freeze({
      sourceSection: "52.4.2.a", exactHead: head.sourceResult,
      exactAlternativeGroup: modifiers[0].sourceResult, exactObjectContact: alternativeContact,
      restrictionScope: "raw-state-shared-object",
      contextualReading: "He eats or drinks it only uncooked.",
    }) : null;
  return deepFreeze({
    operationKind: OPERATION_KIND,
    modifierClauseType: modifiers.length > 1
      ? "cooperating-clausal-modifiers"
      : deriveModifierClauseType(modifiers[0]),
    compositionScope: scope,
    alternativeRawObjectWriting,
    sentencePunctuation: alternativeRawObjectWriting ? "" : head.sentencePunctuation || ".",
    retainedHeadMarker: retainedHeadIn ? 'in' : '',
    retainedHeadMarkerOrigin: retainedHeadIn ? 'owner-issued-head-layer' : '',
    linkRole: selection.linkRole,
    modifierLinkRoles: selection.modifierLinkRoles,
    ambiguityType: deriveAmbiguityType(
      head,
      modifiers,
      selection.modifierLinkRoles,
    ),
    exceptionProfile,
    exceptionProfiles,
    recursionDepth: [head, ...modifiers].some(
      item => item.isComposition === true,
    )
      ? "one-or-more"
      : "zero",
    incorporationStatus: "free",
    headRank: "principal",
    modifierRank: modifiers.length > 1
      ? "cooperating-adjoined"
      : "adjoined",
    headClauseType: head.clauseClass,
    compoundHead: head.compoundHead === true,
    discourseSourceContextPresent:
      Boolean(discourseSourceContextFrame),
    factsAreReadOnly: true,
    callerSelectionAuthority: false,
  });
}

function buildGrammarFrame(
  targetObject,
  selection,
  derived,
  selectedClauses,
  discourseSourceContextFrame = null,
) {
  const selected = {
    "modification-topology": selection.topology,
    "modifier-head-order": selection.order,
    adjunctor: selection.adjunctor,
    "transitive-reference-contact":
      selection.transitiveReferenceContact,
    "compound-head-target": selection.compoundHeadTarget,
  };
  return issue(targetObject, "grammarFrames", deepFreeze({
    kind: CONTRACT_KIND,
    version: VERSION,
    authorizationStatus: "authorized",
    greatestCommonDivisor: {
      identityId: GCD_IDENTITY,
      satisfied: selectedClauses.length >= 2,
      sourceConstituentCount: selectedClauses.length,
      constituentsAreCanonicalSelectedResults: selectedClauses.every(
        clause => getOwnerState(targetObject).selectedClauses.has(clause),
      ),
      nncHeadIsTyped: selectedClauses[0]?.unitKind === "nnc",
      adjectivalRoleIsTyped: true,
      sharedReferentRelationIsTyped: Boolean(selection.linkRole),
      canonicalResultRequired: true,
    },
    leastCommonMultiple: {
      axisIds: LCM_AXES.map(axis => axis.id),
      axes: clone(LCM_AXES),
      selectedAxisIds: LCM_AXES.map(axis => axis.id),
      selected,
      licensedAxisSetComplete: true,
    },
    derivedReadOnlyFacts: derived,
    sourceConstituents: {
      clauseResults: selectedClauses.map(
        clause => clause.sourceResult,
      ),
      discourseSourceContextFrame,
    },
    typedGrammarAuthority: true,
    callerSuppliedCoordinateAuthority: false,
    lessonMetadataAuthority: false,
    citationAuthority: false,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
  }));
}

function isGrammarFrame(targetObject, frame = null) {
  if (
    !frame
    || frame.kind !== CONTRACT_KIND
    || frame.version !== VERSION
    || frame.authorizationStatus !== "authorized"
    || !getOwnerState(targetObject).grammarFrames.has(frame)
    || frame.greatestCommonDivisor?.identityId !== GCD_IDENTITY
    || frame.greatestCommonDivisor?.satisfied !== true
    || frame.greatestCommonDivisor?.constituentsAreCanonicalSelectedResults
      !== true
    || frame.greatestCommonDivisor?.nncHeadIsTyped !== true
    || frame.greatestCommonDivisor?.adjectivalRoleIsTyped !== true
    || frame.greatestCommonDivisor?.sharedReferentRelationIsTyped !== true
    || frame.leastCommonMultiple?.licensedAxisSetComplete !== true
    || frame.leastCommonMultiple?.axisIds?.join("|")
      !== LCM_AXES.map(axis => axis.id).join("|")
    || frame.leastCommonMultiple?.selectedAxisIds?.join("|")
      !== LCM_AXES.map(axis => axis.id).join("|")
    || frame.derivedReadOnlyFacts?.factsAreReadOnly !== true
    || frame.derivedReadOnlyFacts?.callerSelectionAuthority !== false
    || frame.typedGrammarAuthority !== true
    || frame.callerSuppliedCoordinateAuthority !== false
    || frame.lessonMetadataAuthority !== false
    || frame.citationAuthority !== false
    || frame.formulaStringAuthority !== false
    || frame.surfaceStringAuthority !== false
  ) {
    return false;
  }
  const discourseSourceContextFrame =
    frame.sourceConstituents?.discourseSourceContextFrame || null;
  if (
    discourseSourceContextFrame
    && (
      typeof targetObject
        ?.isClassicalNahuatlDiscourseSourceContextFrame !== "function"
      || !targetObject.isClassicalNahuatlDiscourseSourceContextFrame(
        discourseSourceContextFrame,
      )
    )
  ) {
    return false;
  }
  const selected = frame.leastCommonMultiple.selected || {};
  return MODIFICATION_TOPOLOGIES.includes(
    selected["modification-topology"],
  )
    && MODIFICATION_ORDERS.includes(selected["modifier-head-order"])
    && ADJUNCTOR_PATTERNS.includes(selected.adjunctor)
    && (
      selected["transitive-reference-contact"] === "not-applicable"
      || (
        Array.isArray(selected["transitive-reference-contact"])
        && selected["transitive-reference-contact"].length > 0
        && selected["transitive-reference-contact"].every(
          linkRole => ["vnc-subject", "vnc-object"].includes(linkRole),
        )
      )
    )
    && COMPOUND_HEAD_TARGETS.includes(
      selected["compound-head-target"],
    );
}

function buildLinearizationTokens(
  selection,
  head,
  modifiers,
  dependents,
) {
  const marker = () => ({ kind: "adjunctor", value: "in" });
  const headToken = { kind: "clause", clause: head };
  const modifierTokens = modifiers.map(clause => ({
    kind: "clause",
    clause,
  }));
  const dependentTokens = dependents.map(clause => ({
    kind: "clause",
    clause,
  }));
  const marked = selection.adjunctor === "in";
  const newMarker = index => modifiers[index]?.ownedModifierAdjunctor === "in" ? [] : [marker()];
  if (selection.topology === "cooperating-preposed-nonpreposed") {
    const markPreposed = [
      "preposed-in",
      "both-in",
    ].includes(selection.adjunctor);
    const markNonpreposed = [
      "nonpreposed-in",
      "both-in",
    ].includes(selection.adjunctor);
    return [
      ...(markPreposed ? newMarker(0) : []),
      modifierTokens[0],
      headToken,
      ...(markNonpreposed ? newMarker(1) : []),
      modifierTokens[1],
    ];
  }
  if (selection.topology === "discontinuous") {
    const markedModifier = marked
      ? [...newMarker(0), modifierTokens[0]]
      : [modifierTokens[0]];
    return selection.order === "discontinuous-modifier-first"
      ? [...markedModifier, ...dependentTokens, headToken]
      : [headToken, ...dependentTokens, ...markedModifier];
  }
  if (selection.order === "modifier-head-preposed") {
    return [
      ...(marked ? newMarker(0) : []),
      modifierTokens[0],
      headToken,
    ];
  }
  return [
    headToken,
    ...(marked ? newMarker(0) : []),
    modifierTokens[0],
  ];
}

function projectFormula(tokens) {
  return tokens.map(token => (
    token.kind === "adjunctor"
      ? token.value
      : token.clause.formula
  )).join(" ");
}

function projectWritten(tokens, compositionScope, sentencePunctuation = ".") {
  const unitSurface = tokens.map(token => (
    token.kind === "adjunctor"
      ? token.value
      : token.clause.unitSurface
  )).join(" ");
  return {
    unitSurface,
    result: compositionScope === "complete-sentence"
      ? `${capitalizeInitial(unitSurface)}${sentencePunctuation}`
      : unitSurface,
  };
}

function buildCanonicalProjectionBundle(
  targetObject,
  tokens,
  derived,
) {
  const formula = projectFormula(tokens);
  const written = projectWritten(tokens, derived.compositionScope, derived.sentencePunctuation);
  // Andrews §57.3, PDF p625: the topicalized mask heads the discontinuous
  // modification and keeps its comma before the jade predicate.
  const [mask, jade, marker, manufacture] = tokens;

  if (tokens.length === 4 && mask?.clause?.unitSurface === "in īxāyac"
    && jade?.clause?.sourceResult?.sourceFrame?.stem === "chālchi-hui"
    && marker?.kind === "adjunctor" && marker.value === "in"
    && manufacture?.clause?.sourceResult?.sourceFrame?.stem === "tla-chīhua-l") {
    const maskSource = mask.clause.sourceResult;
    if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(maskSource) === true
      && maskSource.particleResultFrame?.particleId === "l3-in"
      && maskSource.canonicalInputFrame?.sourceNncSlotFrame?.slots?.predicate?.stem === "xā-yac") {
      written.unitSurface = written.unitSurface.replace(/^in īxāyac /u, "in īxāyac, ");
      written.result = written.result.replace(/^In īxāyac /u, "In īxāyac, ");
    }
  }
  const idSeed = tokens.map(token => (
    token.kind === "adjunctor"
      ? "in"
      : normalizeToken(token.clause.formula)
  )).join("+");
  const formulaRecord = targetObject.buildGrammarFormulaRecord({
    id: `lessons40-43:${idSeed}`,
    unit: "MULTIPLE-NUCLEUS-ADJECTIVAL-MODIFICATION",
    formula,
    formulaSlots: Object.fromEntries(tokens.map((token, index) => [
      `token${index + 1}`,
      {
        slot: token.kind === "adjunctor"
          ? "ADJUNCTOR"
          : `CLAUSE${index + 1}`,
        formulaValue: token.kind === "adjunctor"
          ? token.value
          : token.clause.formula,
      },
    ])),
  });
  const formulaRealizationRecord =
    targetObject.buildGrammarFormulaRealizationRecord({
      id: `${formulaRecord.id}:realization`,
      formulaRecord,
      segmentFrames: tokens.map((token, index) => ({
        slot: `token${index + 1}`,
        formulaValue: token.kind === "adjunctor"
          ? token.value
          : token.clause.formula,
        surface: token.kind === "adjunctor"
          ? token.value
          : token.clause.unitSurface,
      })),
      surfaceForms: [written.result],
    });
  const canonicalResultFrame = deepFreeze({
    ...targetObject.buildGrammarResultFrame({
      ok: true,
      formulaRecord,
      formulaRealizationRecord,
    }),
    surface: written.result,
    surfaceForms: [written.result],
    formulaRecord,
    formulaRecords: [formulaRecord],
    formulaRealizationRecord,
    formulaRealizationRecords: [formulaRealizationRecord],
    formulaProjection: {
      result: formula,
      source: "typed-linearization-tokens",
      derivedFromWrittenProjection: false,
    },
    writtenProjection: {
      result: written.result,
      unitSurface: written.unitSurface,
      source: "typed-linearization-tokens-plus-boundary-realization",
      derivedFromFormulaProjection: false,
    },
  });
  return deepFreeze({
    tokens,
    formulaRecord,
    formulaRealizationRecord,
    canonicalResultFrame,
    formulaProjection: canonicalResultFrame.formulaProjection,
    writtenProjection: canonicalResultFrame.writtenProjection,
  });
}

function buildBlockedResult(
  targetObject,
  blockReason,
  request = {},
  extra = {},
) {
  return issue(targetObject, "results", deepFreeze({
    kind: RESULT_CONTRACT_KIND,
    version: VERSION,
    authorizationStatus: "blocked",
    blockReason: normalizeKey(blockReason)
      || "lessons40-43-request-blocked",
    operationKind: normalizeKey(request.operationKind),
    typedFrameAuthority: true,
    callerSuppliedAuthorityAccepted: false,
    lessonMetadataAuthority: false,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
    ...extra,
  }));
}

function evaluateModification(
  targetObject,
  request,
  grammarFrameOwnerCapability,
) {
  const discourseSourceContextFrame =
    request.discourseSourceContextFrame || null;
  if (
    discourseSourceContextFrame
    && (
      typeof targetObject
        ?.isClassicalNahuatlDiscourseSourceContextFrame !== "function"
      || !targetObject.isClassicalNahuatlDiscourseSourceContextFrame(
        discourseSourceContextFrame,
      )
    )
  ) {
    return buildBlockedResult(
      targetObject,
      "lessons40-43-issued-discourse-source-context-required",
      request,
    );
  }
  const additional = Array.isArray(request.additionalModifiers)
    ? request.additionalModifiers
    : [];
  const intervening = Array.isArray(request.interveningClauses)
    ? request.interveningClauses
    : [];
  const head = getSelectedCanonicalClause(
    targetObject,
    request.head,
    "head",
  );
  const primaryModifier = getSelectedCanonicalClause(
    targetObject,
    request.modifier,
    "modifier",
  );
  const additionalModifiers = additional.map((input, index) => (
    getSelectedCanonicalClause(
      targetObject,
      input,
      `modifier-${index + 2}`,
    )
  ));
  const dependents = intervening.map((input, index) => (
    getSelectedCanonicalClause(
      targetObject,
      input,
      `intervening-${index + 1}`,
    )
  ));
  if (!head) {
    return buildBlockedResult(
      targetObject,
      "lessons40-43-canonical-head-result-required",
      request,
    );
  }
  if (head.unitKind !== "nnc") {
    return buildBlockedResult(
      targetObject,
      "lessons40-43-head-must-be-nnc",
      request,
    );
  }
  if (!primaryModifier) {
    return buildBlockedResult(
      targetObject,
      "lessons40-43-canonical-modifier-result-required",
      request,
    );
  }
  if (
    additionalModifiers.some(item => !item)
    || dependents.some(item => !item)
  ) {
    return buildBlockedResult(
      targetObject,
      "lessons40-43-every-dependent-must-be-canonical-result",
      request,
    );
  }
  const modifiers = [primaryModifier, ...additionalModifiers];
  const selection = buildSelection(request, head, modifiers);
  const selectionError = validateSelection(
    request,
    selection,
    head,
    modifiers,
    dependents,
    discourseSourceContextFrame,
  );
  if (selectionError) {
    return buildBlockedResult(targetObject, selectionError, request);
  }
  const derived = deriveReadOnlyFacts(
    selection,
    head,
    modifiers,
    discourseSourceContextFrame,
  );
  const selectedClauses = [head, ...modifiers, ...dependents];
  const grammarFrame = buildGrammarFrame(
    targetObject,
    selection,
    derived,
    selectedClauses,
    discourseSourceContextFrame,
  );
  if (!isGrammarFrame(targetObject, grammarFrame)) {
    return buildBlockedResult(
      targetObject,
      "lessons40-43-grammar-frame-invalid",
      request,
    );
  }
  const tokens = buildLinearizationTokens(
    selection,
    head,
    modifiers,
    dependents,
  );
  const bundle = buildCanonicalProjectionBundle(
    targetObject,
    tokens,
    derived,
  );
  const result = deepFreeze({
    kind: RESULT_CONTRACT_KIND,
    version: VERSION,
    authorizationStatus: "authorized",
    blockReason: "",
    operationKind: OPERATION_KIND,
    grammarFrame,
    selectedClauses,
    discourseSourceContextFrame,
    selection,
    derived,
    topology: selection.topology,
    order: selection.order,
    adjunctor: selection.adjunctor,
    linkRole: selection.linkRole,
    modifierLinkRoles: selection.modifierLinkRoles,
    ...(selection.linkRole === "vnc-object" && selectedClauses[1]?.supplementationObjectContact
      ? {selectedModifierObjectContacts: Object.freeze([selectedClauses[1].supplementationObjectContact])} : {}),
    compoundHeadTarget: selection.compoundHeadTarget,
    linearizationTokens: tokens,
    selectedFormulaRecordId: bundle.formulaRecord.id,
    selectedFormulaRealizationRecordId:
      bundle.formulaRealizationRecord.id,
    selectedVariantId:
      `${bundle.formulaRealizationRecord.id}::surface-0`,
    formulaRecord: bundle.formulaRecord,
    formulaRealizationRecord: bundle.formulaRealizationRecord,
    canonicalResultFrame: bundle.canonicalResultFrame,
    formulaProjection: bundle.formulaProjection,
    writtenProjection: bundle.writtenProjection,
    formulaRealization: bundle.formulaProjection.result,
    surfaceRealization: bundle.writtenProjection.result,
    wordSurface: bundle.writtenProjection.unitSurface,
    sentenceSurface: derived.compositionScope === "complete-sentence"
      ? bundle.writtenProjection.result
      : "",
    surface: bundle.writtenProjection.result,
    surfaceForms: [bundle.writtenProjection.result],
    grammarFrameEnvelope: targetObject.buildGrammarFrame({
      resultFrame: bundle.canonicalResultFrame,
    }, grammarFrameOwnerCapability),
    formulaAndWrittenGeneratedIndependently: true,
    scalarEvaluatorIdentity: "evaluateClassicalNahuatlAdjectivalModification",
    typedFrameAuthority: true,
    callerSuppliedAuthorityAccepted: false,
    lessonMetadataAuthority: false,
    citationAuthority: false,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
  });
  return issue(targetObject, "results", result);
}

function evaluate(
  targetObject,
  request = {},
  grammarFrameOwnerCapability = null,
) {
  if (!request || typeof request !== "object" || Array.isArray(request)) {
    return buildBlockedResult(
      targetObject,
      "lessons40-43-request-object-required",
    );
  }
  const forbiddenKey = Reflect.ownKeys(request).find(key => (
    typeof key !== "string" || FORBIDDEN_AUTHORITY_KEYS.has(key)
  ));
  if (forbiddenKey !== undefined) {
    return buildBlockedResult(
      targetObject,
      "lessons40-43-caller-authority-forbidden",
      request,
      { rejectedAuthorityKey: String(forbiddenKey) },
    );
  }
  const unknownKey = Object.keys(request).find(
    key => !ALLOWED_REQUEST_KEYS.has(key),
  );
  if (unknownKey) {
    return buildBlockedResult(
      targetObject,
      "lessons40-43-request-field-not-licensed",
      request,
      { rejectedRequestKey: unknownKey },
    );
  }
  if (normalizeKey(request.operationKind) !== OPERATION_KIND) {
    return buildBlockedResult(
      targetObject,
      "lessons40-43-operation-kind-not-licensed",
      request,
    );
  }
  return evaluateModification(
    targetObject,
    request,
    grammarFrameOwnerCapability,
  );
}

function isResultFrame(targetObject, frame = null) {
  if (
    !frame
    || frame.kind !== RESULT_CONTRACT_KIND
    || frame.version !== VERSION
    || !getOwnerState(targetObject).results.has(frame)
    || !["authorized", "blocked"].includes(frame.authorizationStatus)
    || frame.typedFrameAuthority !== true
    || frame.callerSuppliedAuthorityAccepted !== false
    || frame.lessonMetadataAuthority !== false
    || frame.formulaStringAuthority !== false
    || frame.surfaceStringAuthority !== false
  ) {
    return false;
  }
  if (frame.authorizationStatus === "blocked") {
    return Boolean(frame.blockReason);
  }
  return frame.operationKind === OPERATION_KIND
    && isGrammarFrame(targetObject, frame.grammarFrame)
    && Array.isArray(frame.selectedClauses)
    && frame.selectedClauses.length >= 2
    && frame.selectedClauses.every(
      clause => getOwnerState(targetObject).selectedClauses.has(clause),
    )
    && frame.discourseSourceContextFrame
      === frame.grammarFrame.sourceConstituents
        ?.discourseSourceContextFrame
    && frame.formulaProjection?.result
      === frame.canonicalResultFrame?.formulaProjection?.result
    && frame.formulaProjection?.derivedFromWrittenProjection === false
    && frame.writtenProjection?.result
      === frame.canonicalResultFrame?.writtenProjection?.result
    && frame.writtenProjection?.derivedFromFormulaProjection === false
    && frame.formulaAndWrittenGeneratedIndependently === true
    && frame.scalarEvaluatorIdentity
      === "evaluateClassicalNahuatlAdjectivalModification"
    && Boolean(
      frame.selectedFormulaRecordId
      && frame.selectedFormulaRealizationRecordId
      && frame.selectedVariantId
      && frame.canonicalResultFrame,
    );
}

function realizeNncCarriers(targetObject, carriers = []) {
  if (
    typeof targetObject?.realizeClassicalNahuatlNncSurfaceCarriers
      === "function"
  ) {
    return normalizeStem(
      targetObject.realizeClassicalNahuatlNncSurfaceCarriers(carriers),
    );
  }
  return normalizeStem(carriers.map(value => (
    normalizeStem(value).replace(/[0Ø⎕-]/gu, "")
  )).join(""));
}

function buildIncorporatedClauseStem(
  targetObject,
  clause,
  { deleteNumberDyad = false } = {},
) {
  const slotFrame = clause?.typedSlotFrame || null;
  if (
    clause?.unitKind !== "nnc"
    || typeof targetObject?.isClassicalNahuatlNncSlotFrame !== "function"
    || !targetObject.isClassicalNahuatlNncSlotFrame(slotFrame)
  ) {
    return null;
  }
  const carriers = [
    slotFrame.slots?.subject?.pers1,
    slotFrame.slots?.subject?.pers2,
    ...(slotFrame.slots?.state?.slots || []).map(slot => slot.carrier),
    slotFrame.slots?.predicate?.stem,
    ...(deleteNumberDyad
      ? []
      : [
        slotFrame.slots?.number?.num1,
        slotFrame.slots?.number?.num2,
      ]),
  ];
  const stem = realizeNncCarriers(targetObject, carriers);
  const parent = clause.sourceResult;
  const ordinarySource = targetObject.isClassicalNahuatlOrdinaryNncResult?.(parent) === true
    && targetObject.isClassicalNahuatlOrdinaryNncSourceFrame?.(parent.sourceFrame) === true
      ? parent.sourceFrame : null;
  const preteritSource = targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(parent) === true
    ? parent.sourceFrame?.preteritVncCaptureFrame?.canonicalVncSourceAnalysisFrame : null;
  const canonicalInitialISourceFrame = ordinarySource || preteritSource || null;
  const sourceInitialISelection = ordinarySource && typeof ordinarySource.supportiveInitialI === "boolean"
    ? ordinarySource.supportiveInitialI ? "supportive" : "real"
    : ["real", "supportive"].includes(preteritSource?.sourceInitialIKind)
      ? preteritSource.sourceInitialIKind : "";
  return stem ? deepFreeze({
    clause,
    stem,
    formulaCarriers: deepFreeze(carriers.filter(Boolean)),
    subjectPersonCarriers: deepFreeze([
      slotFrame.slots?.subject?.pers1 || "",
      slotFrame.slots?.subject?.pers2 || "",
    ]),
    numberDyadDeleted: deleteNumberDyad,
    numberDyadPreserved: !deleteNumberDyad,
    sourceInitialISelection, canonicalInitialISourceFrame,
    derivedOnlyFromOwnerIssuedTypedSlots: true,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
  }) : null;
}

function buildIncorporationAnalysis(targetObject, source = {}) {
  if (
    !source
    || typeof source !== "object"
    || Array.isArray(source)
    || Reflect.ownKeys(source).some(
      key => typeof key !== "string" || key !== "sequenceStatus",
    )
    || normalizeKey(source.sequenceStatus)
      !== "lexicalized-concatenate"
  ) {
    return null;
  }
  const frame = issue(targetObject, "incorporationAnalyses", deepFreeze({
    kind:
      "classical-nahuatl-adjectival-modification-incorporation-analysis",
    version: VERSION,
    authorizationStatus: "authorized",
    sequenceStatus: "lexicalized-concatenate",
    typedSourceAnalysisRequired: true,
    CanvasExampleMembershipRequired: false,
    grammarAuthority: false,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
    lessonMetadataAuthority: false,
  }));
  ISSUED_INCORPORATION_ANALYSES.add(frame);
  recordPortableSource(frame, 'nnc:fixed-modification-analysis', [{sequenceStatus: frame.sequenceStatus}]);
  return frame;
}

function isIncorporationAnalysis(targetObject, frame = null) {
  return Boolean(
    frame
    && ISSUED_INCORPORATION_ANALYSES.has(frame)
    && frame.kind
      === "classical-nahuatl-adjectival-modification-incorporation-analysis"
    && frame.authorizationStatus === "authorized"
    && frame.sequenceStatus === "lexicalized-concatenate"
    && frame.typedSourceAnalysisRequired === true
    && frame.CanvasExampleMembershipRequired === false
    && frame.grammarAuthority === false
    && Object.isFrozen(frame)
  );
}

function projectResultForIncorporation(
  targetObject,
  result = null,
  incorporationAnalysis = null,
) {
  if (
    !isResultFrame(targetObject, result)
    || !isIncorporationAnalysis(targetObject, incorporationAnalysis)
    || result.authorizationStatus !== "authorized"
    || result.topology !== "ordinary"
    || result.order !== "modifier-head-preposed"
    || result.adjunctor !== "none"
    || result.selectedClauses?.length !== 2
    || result.linearizationTokens?.length !== 2
  ) {
    return null;
  }
  const [head, modifier] = result.selectedClauses;
  if (
    result.linearizationTokens[0]?.clause !== modifier
    || result.linearizationTokens[1]?.clause !== head
  ) {
    return null;
  }
  const modifierPart = buildIncorporatedClauseStem(
    targetObject,
    modifier,
  );
  const headPart = buildIncorporatedClauseStem(
    targetObject,
    head,
    { deleteNumberDyad: true },
  );
  if (!modifierPart || !headPart) return null;
  const frame = deepFreeze({
    kind: INCORPORATION_FRAME_KIND,
    version: VERSION,
    authorizationStatus: "authorized",
    canonicalAdjectivalModificationResult: result,
    incorporationAnalysis,
    exactResultIdentityPreserved: true,
    modifierPart,
    headPart,
    incorporatedStem: `${modifierPart.stem}-${headPart.stem}`,
    constituentSubjectPronounsPreserved: true,
    modifierNumberDyadPreserved: true,
    headNumberDyadDeleted: true,
    fixedModifierHeadConcatenationRequired: true,
    lexicalizationStillRequiresTypedSourceAnalysis: true,
    grammarAuthority: false,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
    lessonMetadataAuthority: false,
  });
  issue(targetObject, "incorporationFrames", frame);
  ISSUED_INCORPORATION_FRAMES.add(frame);
  recordPortableSource(frame, 'nnc:fixed-modification-constituent', [result, incorporationAnalysis]);
  return frame;
}

function isIncorporationFrame(targetObject, frame = null) {
  return Boolean(
    frame
    && ISSUED_INCORPORATION_FRAMES.has(frame)
    && frame.kind === INCORPORATION_FRAME_KIND
    && frame.authorizationStatus === "authorized"
    && frame.canonicalAdjectivalModificationResult
      ?.kind === RESULT_CONTRACT_KIND
    && frame.canonicalAdjectivalModificationResult
      ?.authorizationStatus === "authorized"
    && isIncorporationAnalysis(
      targetObject,
      frame.incorporationAnalysis,
    )
    && frame.exactResultIdentityPreserved === true
    && frame.modifierPart?.numberDyadPreserved === true
    && frame.headPart?.numberDyadDeleted === true
    && frame.incorporatedStem
      === `${frame.modifierPart.stem}-${frame.headPart.stem}`
    && frame.constituentSubjectPronounsPreserved === true
    && frame.grammarAuthority === false
    && frame.formulaStringAuthority === false
    && frame.surfaceStringAuthority === false
    && frame.lessonMetadataAuthority === false
    && Object.isFrozen(frame)
  );
}

export function isClassicalNahuatlAdjectivalModificationIncorporationFrame(
  frame = null,
  targetObject = globalThis,
) {
  return isIncorporationFrame(targetObject, frame);
}

function getLcmAxes() {
  return clone(LCM_AXES);
}

export function createClassicalNahuatlClosureModule(
  targetObject = globalThis,
  installationContext = null,
) {
  const grammarFrameOwnerCapability =
    installationContext?.grammarFrameOwnerCapability || null;
  getOwnerState(targetObject);
  return {
    CLASSICAL_NAHUATL_LESSONS40_43_VERSION: VERSION,
    CLASSICAL_NAHUATL_LESSONS40_43_GCD_IDENTITY: GCD_IDENTITY,
    CLASSICAL_NAHUATL_LESSONS40_43_OPERATION_KIND: OPERATION_KIND,
    CLASSICAL_NAHUATL_LESSONS42_43_MODIFICATION_TOPOLOGIES:
      MODIFICATION_TOPOLOGIES,
    CLASSICAL_NAHUATL_LESSONS42_43_MODIFICATION_ORDERS:
      MODIFICATION_ORDERS,
    CLASSICAL_NAHUATL_LESSONS42_43_LINK_ROLES: LINK_ROLES,
    CLASSICAL_NAHUATL_LESSONS42_43_COMPOUND_HEAD_TARGETS:
      COMPOUND_HEAD_TARGETS,
    getClassicalNahuatlLcmAxes: getLcmAxes,
    getClassicalNahuatlAdjectivalModifierClauseType:
      source => getSelectedCanonicalClause(targetObject, source, "modifier")
        ?.clauseClass || "",
    getClassicalNahuatlAdjectivalModifierReferenceContacts: (source, context = {}) =>
      Object.freeze(adjectivalReferenceContacts(getSelectedCanonicalClause(targetObject, source, "modifier"), context)),
    getClassicalNahuatlAdjectivalModificationChoiceDomains: (request = {}) => {
      const head = request.head ? getSelectedCanonicalClause(targetObject, request.head, "head") : null;
      const modifier = request.modifier ? getSelectedCanonicalClause(targetObject, request.modifier, "modifier") : null;
      const dependentRequired = ["cooperating-preposed-nonpreposed", "discontinuous"].includes(request.topology);
      const dependent = dependentRequired && request.dependent ? getSelectedCanonicalClause(targetObject, request.dependent, "modifier-2") : null;
      if (request.head && !head || request.modifier && !modifier || dependentRequired && request.dependent && !dependent) return null;
      return adjectivalChoiceDomains(head, modifier, dependent, request);
    },
    getClassicalNahuatlAdjectivalSupplementationPossessorContactFrame: (head, modifier) => {
      const headClause = getSelectedCanonicalClause(targetObject, head, "head");
      const modifierClause = getSelectedCanonicalClause(targetObject, modifier, "modifier");
      const contact = modifierClause?.supplementationPossessorContactFrame;
      return headClause?.unitKind === "nnc" && contact ? deepFreeze({
        ...contact,
        canonicalHeadSource: headClause.sourceResult,
        headSlotFrame: headClause.typedSlotFrame,
        headSubject: headClause.subjectId,
        headSubjectMatchesPossessor: subjectsCompatible(headClause.subjectId, contact.possessorCategory),
      }) : null;
    },
    isClassicalNahuatlAdjectivalModificationGrammarFrame:
      frame => isGrammarFrame(targetObject, frame),
    isClassicalNahuatlResultFrame:
      frame => isResultFrame(targetObject, frame),
    buildClassicalNahuatlAdjectivalModificationIncorporationAnalysis:
      source => buildIncorporationAnalysis(targetObject, source),
    isClassicalNahuatlAdjectivalModificationIncorporationAnalysis:
      frame => isIncorporationAnalysis(targetObject, frame),
    projectClassicalNahuatlAdjectivalModificationForIncorporation:
      (result, analysis) => projectResultForIncorporation(
        targetObject,
        result,
        analysis,
      ),
    isClassicalNahuatlAdjectivalModificationIncorporationFrame:
      frame => isIncorporationFrame(targetObject, frame),
    evaluateClassicalNahuatlAdjectivalModification:
      request => evaluate(
        targetObject,
        request,
        grammarFrameOwnerCapability,
      ),
  };
}

export function installClassicalNahuatlClosureGlobals(
  targetObject = globalThis,
  installationContext = null,
) {
  const api = createClassicalNahuatlClosureModule(
    targetObject,
    installationContext,
  );
  for (const [key, value] of Object.entries(api)) {
    Object.defineProperty(targetObject, key, {
      configurable: true,
      enumerable: true,
      writable: true,
      value,
    });
  }
  return api;
}
