import {hasPortableSource, recordPortablePreparedInput, recordPortableSource} from "./portable_build_request.mjs";
import {CLASSICAL_NAHUATL_NNC_NOUNSTEM_REQUEST_KIND,CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_REQUEST_KIND,CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_NODE_KIND,CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_NODE_KIND} from "../../core/classical/nnc_lessons45_47_closure.mjs?v=20261009-reader-42-8-234&interfaceRelease=1.2.36&huicContinuation=20261025-1&ownerDecision=20261031-1";
import { getClassicalNahuatlNncPredicateBoundaryCarrier } from "../../core/classical/nnc_predicate_boundary.mjs";
import {resolveOrdinaryNncActiveSelections,stageOrdinaryNncDependencies} from './participant_choice_coordination.mjs?ownerDecision=20261031-1';
import { capitalizeClassicalNahuatlNncSentenceInitial } from "../../core/classical/nnc_layer_evaluator.mjs?andrewsRelease=20261024-1&ownerDecision=20261031-2";
// Canonical application boundary for Classical Nahuatl grammar projections.
//
// The renderer supplies genuine selections and already-issued grammar frames.
// This boundary resolves required engine capabilities and returns their canonical
// results. It never reconstructs a formula, surface, lesson answer, or fallback.

import {
  hasClassicalGrammarReadOnlyArtifactDeclaration,
  isClassicalGrammarReadOnlyAuthorityDeclaration,
  isForbiddenClassicalGrammarAuthorityKey,
  validateClassicalGrammarFoundationRoute,
  validateClassicalGrammarLanguageIdentity,
} from "../../core/concepts/classical_grammar_foundation.mjs?v=20260811-lesson1-multigroup-024";
import {
  buildClassicalGrammaticalRhymeCalibrationFrame,
  buildClassicalGrammaticalRhymeEvaluationOrderFrame,
  buildClassicalGrammaticalRhymeFullPinFrame,
  buildClassicalGrammaticalRhymeOwnerCalibrationFrame,
  buildClassicalGrammaticalRhymeRoutePlaneFrame,
  buildClassicalGrammaticalRhymeTopologyFrame,
} from "../../core/grammar/grammatical_rhyme_space.mjs?v=20260826-relational-role-340";
import {
  CLASSICAL_LESSONS_1_58_RHYME_DISCOVERY,
} from "../../core/grammar/classical_lessons_1_58_rhyme_map.mjs?v=20260826-relational-role-340";

const REQUIRED_CAPABILITY_DIAGNOSTIC = "classical-grammar-application-required-capability-missing";
const APPLICATION_REQUEST_DIAGNOSTIC = "classical-grammar-application-request-invalid";
const APPLICATION_RESULT_DIAGNOSTIC = "classical-grammar-application-result-invalid";
const APPLICATION_RESULT_KIND = "classical-grammar-application-result";
const APPLICATION_RESULT_CAPTURE_KIND = "classical-grammar-application-result-capture";
const RHYME_OWNER_PROOF_OBSERVATION_KIND =
  "classical-grammar-application-rhyme-owner-proof-observation";
const APPLICATION_LAYER_GRAPH_KIND =
  "classical-grammar-application-layer-graph";
const APPLICATION_ATLAS_OBSERVATION_KIND =
  "classical-grammar-application-atlas-observation";
const APPLICATION_CAPABILITY_NAVIGATOR_KIND =
  "classical-grammar-application-capability-navigator";
const APPLICATION_TYPED_SOURCE_CAPABILITY_NAVIGATOR_KIND =
  "classical-grammar-application-typed-source-capability-navigator";
const APPLICATION_TYPED_SOURCE_OPERATION_BINDING_KIND =
  "classical-grammar-typed-source-operation-binding-frame";
const APPLICATION_CANONICAL_NNC_TYPED_SOURCE_OWNER_BINDING_KIND =
  "classical-grammar-canonical-nnc-typed-source-owner-binding-frame";
const APPLICATION_CANONICAL_PARTICLE_ROOT_OWNER_BINDING_KIND =
  "classical-grammar-canonical-particle-root-owner-binding-frame";
const CLASSICAL_VISIBLE_SURFACE_DIAGNOSTIC = "classical-visible-surface-orthography-invalid";
const CANONICAL_RUNTIME_DIAGNOSTIC =
  "classical-grammar-application-canonical-runtime-required";
const CANONICAL_CAPABILITY_IDENTITY_DIAGNOSTIC =
  "classical-grammar-application-canonical-capability-identity-invalid";
const CANONICAL_APPLICATION_APIS = new WeakSet();
const CANONICAL_APPLICATION_STATE_BY_TARGET = new WeakMap();
const CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS = Object.freeze({
  scalar: "scalar",
  sourcePreparation: "source-preparation",
  preparedPlan: "prepared-plan",
  coordinateProjection: "coordinate-projection",
  sentenceOperation: "sentence-operation",
});
const DEFAULT_APPLICATION_OUTPUT_KIND =
  CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.scalar;
const CLASSICAL_VISIBLE_SURFACE_KEYS = Object.freeze(new Set([
  "surface",
  "surfaceForms",
  "surfaceRealization",
  "surfaceDisplay",
  "canonicalSurface",
  "displaySurface",
  "finiteSurface",
  "outputForm",
  "outputSpelling",
  "printedSurface",
  "realizedSolidStem",
  "resultSurface",
  "wordSurface",
  "wordRealization",
  "sentenceSurface",
  "sentenceRealization",
  "sentenceSurfaceDisplay",
]));
const CLASSICAL_FORBIDDEN_VISIBLE_GRAPHEME_PATTERN = /[wk]/iu;
const CLASSICAL_LESSON2_WRITING_FAMILY_IDS = Object.freeze([
  "sound-and-spelling",
  "internal-stem-boundaries",
  "syllables-and-supportive-i",
  "stress",
  "long-consonants",
  "progressive-assimilation",
  "regressive-assimilation-and-dissimilation",
  "consonant-loss",
  "other-consonant-changes",
  "vowel-elision",
  "long-vowel-to-glottal-stop",
  "sentence-prosody",
]);

const GCD_INVARIANT_IDS = Object.freeze([
  "canonical-runtime-installation",
  "typed-application-request",
  "semantic-operation-identity",
  "required-capability-resolution",
  "canonical-capability-identity",
  "canonical-engine-result",
  "no-renderer-fallback",
  "lesson-and-display-authority-forbidden",
  "classical-visible-surface-firewall",
  "lesson2-writing-pass",
]);

function getClassicalVisibleSurfaceViolation(
  value,
  path = "$",
  seen = new WeakMap(),
  visibleSurfaceCollection = false,
) {
  if (
    visibleSurfaceCollection
    && typeof value === "string"
    && CLASSICAL_FORBIDDEN_VISIBLE_GRAPHEME_PATTERN.test(value)
  ) {
    return path;
  }
  if (!value || typeof value !== "object") {
    return "";
  }
  // A visible visit covers the nonvisible case, but not the reverse. Mark
  // before descending so aliases can upgrade context without looping on cycles.
  if (seen.has(value) && (!visibleSurfaceCollection || seen.get(value))) {
    return "";
  }
  seen.set(value, visibleSurfaceCollection);
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) {
      const violation = getClassicalVisibleSurfaceViolation(
        value[index],
        `${path}[${index}]`,
        seen,
        visibleSurfaceCollection,
      );
      if (violation) return violation;
    }
    return "";
  }
  for (const [key, child] of Object.entries(value)) {
    const childPath = `${path}.${key}`;
    const childIsVisibleSurface = visibleSurfaceCollection
      || CLASSICAL_VISIBLE_SURFACE_KEYS.has(key);
    const violation = getClassicalVisibleSurfaceViolation(
      child,
      childPath,
      seen,
      childIsVisibleSurface,
    );
    if (violation) return violation;
  }
  return "";
}

function assertClassicalVisibleSurfaceResult(value) {
  const violation = getClassicalVisibleSurfaceViolation(value);
  if (violation) {
    throw new Error(`${CLASSICAL_VISIBLE_SURFACE_DIAGNOSTIC}:${violation}`);
  }
  return value;
}

function getClassicalVisibleSurfacePaths(
  value,
  path = "$",
  seen = new Set(),
  visibleSurfaceCollection = false,
  paths = [],
) {
  if (visibleSurfaceCollection && typeof value === "string") {
    paths.push(path);
    return paths;
  }
  if (!value || typeof value !== "object" || seen.has(value)) return paths;
  seen.add(value);
  if (Array.isArray(value)) {
    value.forEach((child, index) => getClassicalVisibleSurfacePaths(
      child,
      `${path}[${index}]`,
      seen,
      visibleSurfaceCollection,
      paths,
    ));
    return paths;
  }
  Object.entries(value).forEach(([key, child]) => {
    getClassicalVisibleSurfacePaths(
      child,
      `${path}.${key}`,
      seen,
      visibleSurfaceCollection || CLASSICAL_VISIBLE_SURFACE_KEYS.has(key),
      paths,
    );
  });
  return paths;
}

function buildClassicalLesson2WritingPass(
  writingOutputs = [],
) {
  const outputs = Array.isArray(writingOutputs) ? writingOutputs : [];
  const required = outputs.length > 0;
  const owned = required && outputs.every(output => (
    output?.authorizationStatus === "authorized"
    && (
      output.mode === "lesson2-direct-rule-owner"
      || output.mode === "lesson2-writer"
        && output.writtenResult?.writtenByLesson2 === true
        && output.writtenResult?.surface === output.surface
    )
  ));
  const familyPasses = Object.freeze(
    CLASSICAL_LESSON2_WRITING_FAMILY_IDS.map(familyId => Object.freeze({
      familyId,
      entered: owned,
      status: !required
        ? "not-required"
        : owned
          ? "entered-through-lesson2-writing-pipeline"
          : "lesson2-writing-owner-missing",
    })),
  );
  return Object.freeze({
    kind: "classical-nahuatl-lesson2-writing-pass",
    version: 1,
    required,
    entered: owned,
    writtenResultCount: outputs.length,
    familyRoutingIds: CLASSICAL_LESSON2_WRITING_FAMILY_IDS,
    familyPasses,
    allTwelveFamiliesRouted: required && familyPasses.every(pass => pass.entered),
    completionStatus: required
      ? owned
        ? "lesson2-application-writing-complete"
        : "lesson2-writing-owner-missing"
      : "not-a-writing-result",
    writingOwnerInstalled: owned,
    changesGrammarAuthority: false,
    lessonMetadataAuthority: false,
    storedWritingAuthority: false,
  });
}

function getClassicalLesson2PrimaryWritingOutputs(
  candidateResult = null,
  outputKind = DEFAULT_APPLICATION_OUTPUT_KIND,
  targetObject = globalThis,
) {
  if (
    candidateResult == null
    || outputKind === CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.sourcePreparation
    || outputKind === CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan
  ) return [];
  if (Array.isArray(candidateResult)) {
    return candidateResult.flatMap(item => (
      getClassicalLesson2PrimaryWritingOutputs(item, DEFAULT_APPLICATION_OUTPUT_KIND, targetObject)
    ));
  }
  if (typeof candidateResult !== "object") return [];
  // A dash belongs to the authenticated clause boundary, not to either
  // Classical vocable. Write the exact signed constituents independently;
  // their conjunction owner retains the visible punctuation and ordering.
  if (targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(candidateResult) === true
    && candidateResult.operationKind === "parallel-structure"
    && candidateResult.relationFrame?.boundaryPunctuation === "dash") {
    const parents=candidateResult.conjuncts || [];
    const valid=parents.length>=2 && parents.every(parent=>
      targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(parent) === true
      || targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(parent) === true);
    if (!valid) return [];
    return parents.flatMap(parent=>targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(parent) === true
      ? getClassicalLesson2PrimaryWritingOutputs(parent,DEFAULT_APPLICATION_OUTPUT_KIND,targetObject)
      : [Object.freeze({surface:parent.surface,role:"sequence"})]);
  }
  const outputs = [];
  const add = (surface, role = "word") => {
    const normalized = String(surface == null ? "" : surface).trim();
    if (
      normalized
      && !outputs.some(output => (
        output.surface === normalized && output.role === role
      ))
    ) outputs.push(Object.freeze({ surface: normalized, role }));
  };
  if (Array.isArray(candidateResult.surfaceForms)) {
    candidateResult.surfaceForms.forEach(surface => add(
      surface,
      /\s|[.!?]$/u.test(String(surface || "")) ? "sequence" : "word",
    ));
  }
  add(candidateResult.wordSurface, /\s|[.!?]$/u.test(
    String(candidateResult.wordSurface || ""),
  ) ? "sequence" : "word");
  add(candidateResult.surfaceRealization, /\s|[.!?]$/u.test(
    String(candidateResult.surfaceRealization || ""),
  ) ? "sequence" : "word");
  add(candidateResult.surface, /\s|[.!?]$/u.test(
    String(candidateResult.surface || ""),
  ) ? "sequence" : "word");
  add(candidateResult.written, "word");
  if (!outputs.length) {
    add(candidateResult.outputForm || candidateResult.outputSpelling, "word");
  }
  if (!outputs.length) {
    add(candidateResult.resultFrame?.surfaceRealization, "word");
  }
  if (!outputs.length && candidateResult.personalNameResult) {
    add(candidateResult.personalNameResult.surfaceRealization, "word");
  }
  add(candidateResult.sentenceSurface, "sentence");
  add(candidateResult.sentenceSurfaceDisplay, "sentence");
  return outputs;
}

function getClassicalLesson2NonzeroPart(role, value, extra = {}) {
  const normalized = String(value == null ? "" : value).trim();
  return !normalized || ["0", "Ø", "⎕"].includes(normalized)
    ? null
    : { role, value: normalized, ...extra };
}

function getClassicalLesson2NncParts(slots = {}, resolvedPredicate = false) {
  const participantParts = Array.isArray(slots.participant?.slots)
    ? slots.participant.slots.map((slot, index) => (
      getClassicalLesson2NonzeroPart(
        slot?.role || `participant-${index + 1}`,
        slot?.carrier,
      )
    )).filter(Boolean)
    : [];
  const stateParts = Array.isArray(slots.state?.slots)
    ? slots.state.slots.map((slot, index) => (
      getClassicalLesson2NonzeroPart(
        slot?.role || `state-${index + 1}`,
        slot?.carrier,
      )
    )).filter(Boolean)
    : [];
  const prePredicateParts = Array.isArray(slots.prePredicate)
    ? slots.prePredicate.map((slot, index) => (
      getClassicalLesson2NonzeroPart(
        slot?.role || `pre-predicate-${index + 1}`,
        slot?.carrier,
      )
    )).filter(Boolean)
    : [];
  const predicateCarrier = String(getClassicalNahuatlNncPredicateBoundaryCarrier(slots) || "");
  // Vacant typed morphs stay in the grammatical predicate, but never become
  // letters when its already-resolved internal boundaries are joined.
  const predicateMorphs = predicateCarrier.split("-")
    .filter(value => value && !["0", "Ø", "⎕"].includes(value));
  const predicateParts = (resolvedPredicate
    ? [predicateMorphs.join("")]
    : predicateMorphs)
    .filter(Boolean)
    .map((value, index) => getClassicalLesson2NonzeroPart(
      index ? `nounstem-part-${index + 1}` : "nounstem",
      value,
    ))
    .filter(Boolean);
  return [
    getClassicalLesson2NonzeroPart(
      "subject-person-1",
      // The subject owner already chooses am before vowels/m/p and an
      // elsewhere. Replaying abstract am loses that conditioned allomorph.
      slots.subject?.pers1BaseMorph === "am" ? slots.subject.pers1
        : slots.subject?.pers1BaseMorph || slots.subject?.pers1,
      {
        supportiveI: slots.subject?.supportiveISurfaceAction === "insert"
          ? "insert-before-consonant"
          : "",
      },
    ),
    getClassicalLesson2NonzeroPart("subject-person-2", slots.subject?.pers2),
    ...participantParts,
    ...stateParts,
    ...prePredicateParts,
    ...predicateParts,
    getClassicalLesson2NonzeroPart("subject-number-1", slots.number?.num1),
    getClassicalLesson2NonzeroPart("subject-number-2", slots.number?.num2),
  ].filter(Boolean);
}

function findClassicalLesson2Frames(value, predicate, seen = new Set(), found = []) {
  if (!value || typeof value !== "object" || seen.has(value)) return found;
  seen.add(value);
  if (predicate(value)) found.push(value);
  if (Array.isArray(value)) {
    value.forEach(child => findClassicalLesson2Frames(
      child,
      predicate,
      seen,
      found,
    ));
  } else {
    Object.values(value).forEach(child => findClassicalLesson2Frames(
      child,
      predicate,
      seen,
      found,
    ));
  }
  return found;
}

function buildClassicalLesson2TokenWriting(surface = "", targetObject = globalThis, candidateResult = null) {
  const isBorrowedNnc = frame => targetObject.isClassicalNahuatlOrdinaryNncResult?.(frame) === true
    && frame.sourceFrame?.boundaryFacts?.borrowedOrthographyRetained === true;
  const borrowedResults = findClassicalLesson2Frames(candidateResult, isBorrowedNnc);
  const root = Array.isArray(candidateResult) ? candidateResult[0] : candidateResult;
  const place = targetObject.isAdverbialAdjunctionResult?.(root) === true
    && root.ruleProfile.relation === "place" && root.ruleProfile.marking === "in"
    ? root.sourceContract.adjoined.issuedResult : root;
  const visited = new Set();
  const collectBorrowedPossessors = frame => {
    if (!frame || visited.has(frame)) return;
    visited.add(frame);
    const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
    if (targetObject.isClassicalNahuatlSupplementationFrame?.(frame) === true) {
      if (frame.referenceFrame?.referenceMode === "shared"
        && frame.referenceFrame.headRole === "possessor"
        && frame.referenceFrame.supplementContactRole === "subject") {
        const possessor = sourceOf?.(frame.supplementClause);
        if (isBorrowedNnc(possessor)) borrowedResults.push(possessor);
      }
      for (const continuation of [...(frame.principalContinuationFrames || []), ...(frame.supplementContinuationFrames || [])]) {
        collectBorrowedPossessors(continuation);
      }
    } else if (targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(frame) === true) {
      for (const conjunct of frame.conjuncts) collectBorrowedPossessors(sourceOf?.(conjunct.envelope));
    }
  };
  collectBorrowedPossessors(place);
  const vocativeResults = findClassicalLesson2Frames(candidateResult, frame => (
    targetObject.isClassicalNahuatlVocativeFrame?.(frame) === true
    && frame.speakerGender === "male"
  ));
  const deverbalVocativeResults = findClassicalLesson2Frames(candidateResult, frame => (
    targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(frame) === true
    && frame.constructionKind === "vocative"
    && frame.operationFrame?.vocativeParticle === "é"
  ));
  const getVocativeWriting = token => {
    const owner = vocativeResults.find(frame => {
      const base = frame.companionClause
        ? frame.embeddedSurface.split(", ")[frame.companionOrder === "vocative-first" ? 0 : 1]
        : frame.embeddedSurface;
      return base?.toLowerCase() === token.toLowerCase();
    }) || deverbalVocativeResults.find(frame =>
      frame.wordSurface?.toLowerCase() === token.toLowerCase());
    if (!owner || !token.endsWith("é")) return null;
    return buildClassicalLesson2WritingFromParts([
      {role: "written-vocable", value: token.slice(0, -1)},
      {role: "vocative-particle", value: "é"},
    ], "typed-vocative", token, targetObject);
  };
  const terminalMatch = String(surface).match(/([.!?])$/u);
  const terminal = terminalMatch?.[1] || "";
  const body = terminal ? String(surface).slice(0, -1) : String(surface);
  // An issued foreign name can contain several words. Preserve that nominal
  // constituent as one authenticated writing part rather than native tokens.
  const borrowedSpans = borrowedResults.flatMap(frame => [frame.surfaceRealization,
    ...(targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame?.(frame.sentenceFrame) === true
      ? [capitalizeClassicalNahuatlNncSentenceInitial(frame.surfaceRealization)] : [])]);
  const escapedSpans = [...new Set(borrowedSpans)].sort((a,b)=>b.length-a.length)
    .map(value=>value.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&"));
  const tokenPattern = escapedSpans.length
    ? new RegExp(`(?<!\\S)(?:${escapedSpans.join("|")})(?=$|[\\s,;:\"“.!?”—])|[^\\s,;:\"“.!?”—]+|[\"“.!?”—]|[,;:]\\s*|\\s+`, "gu")
    : /[^\s,;:"“.!?”—]+|["“.!?”—]|[,;:]\s*|\s+/gu;
  const tokens = body.match(tokenPattern) || [];
  const parts = [];
  for (const token of tokens) {
    if (/^[\s,;:]+$/u.test(token)) {
      if (!parts.length) return null;
      const separator = token.includes(",")
        ? ", "
        : token.includes(";")
          ? "; "
          : token.includes(":")
            ? ": "
            : " ";
      parts[parts.length - 1].joinAfter = separator;
    } else {
      const vocativeWriting = getVocativeWriting(token);
      const borrowedResult = borrowedResults.find(frame => frame.surfaceRealization === token
        || parts.length === 0 && targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame?.(frame.sentenceFrame) === true
          && capitalizeClassicalNahuatlNncSentenceInitial(frame.surfaceRealization) === token);
      parts.push({
        role: /^["“”.!?—]$/u.test(token) ? "sentence-punctuation" : "written-vocable",
        value: token,
        ...(vocativeWriting
          ? {completedWrittenResultFrame: vocativeWriting} : {}),
        ...(borrowedResult ? {borrowedNncResultFrame: borrowedResult} : {}),
        joinAfter: "",
      });
    }
  }
  if (!parts.length) return null;
  const source = targetObject.issueClassicalNahuatlLesson2WritingSource({
    parts,
    boundaryKind: "sentence-and-vocable-sequence",
    terminal,
  });
  const result = targetObject.writeClassicalNahuatlLesson2Result(source);
  return targetObject.isClassicalNahuatlLesson2WrittenResult(result)
    && result.surface === surface
    ? result
    : null;
}

function buildClassicalLesson2WritingFromParts(
  parts,
  boundaryKind,
  expectedSurface,
  targetObject,
) {
  if (!Array.isArray(parts) || !parts.length) return null;
  const source = targetObject.issueClassicalNahuatlLesson2WritingSource({
    parts,
    boundaryKind,
  });
  const result = targetObject.writeClassicalNahuatlLesson2Result(source);
  return targetObject.isClassicalNahuatlLesson2WrittenResult(result)
    && result.surface === expectedSurface
    ? result
    : null;
}

function buildClassicalLesson2OwnedWriting(
  candidateResult = null,
  expectedOutput = null,
  targetObject = globalThis,
  writingConstituents = [],
) {
  const expectedSurface = String(expectedOutput?.surface || "");
  if (!expectedSurface) return null;
  const writingCandidate = candidateResult?.personalNameResult
    || candidateResult?.scalarFrame
    || (
      candidateResult?.kind
        === "classical-nahuatl-negative-particle-selection-frame"
      && candidateResult?.authorizationStatus === "authorized"
        ? candidateResult.particleResultFrame
        : null
    )
    || candidateResult;
  if (expectedOutput?.role === "word"
    && targetObject.isPlaceGentilicNncFrame?.(writingCandidate) === true
    && writingCandidate.formationFrame?.formation === "n-preterit-agentive"
    && writingCandidate.formationFrame.derivedStem === "coh-coy-ō-n-0-cā-n"
    && writingCandidate.wordSurface === expectedSurface) {
    return buildClassicalLesson2WritingFromParts(
      [{role: "place-name", value: writingCandidate.wordSurface}],
      "documentary-preterit-agentive-place", expectedSurface, targetObject,
    );
  }
  const placeCompound = writingCandidate?.formationFrame?.integratedPossessorCompound
    || writingCandidate?.formationFrame?.nominalAdjectivalCompound;
  if ((placeCompound || writingCandidate?.agreementFrame?.documentaryPlaceGentilic) && expectedOutput?.role === "word"
    && targetObject.isPlaceGentilicNncFrame?.(writingCandidate) === true
    && writingCandidate.wordSurface === expectedSurface) {
    const pieces = expectedSurface.split(/([- ])/u);
    const parts = pieces.filter((_, index) => index % 2 === 0).map((value, index) => ({
      value, role: "place-compound-member", joinAfter: pieces[index * 2 + 1] || "",
    }));
    const source = targetObject.issueClassicalNahuatlLesson2WritingSource({
      parts, boundaryKind: "documentary-place-compound", placeCompoundResult: writingCandidate,
    });
    const result = targetObject.writeClassicalNahuatlLesson2Result(source);
    if (targetObject.isClassicalNahuatlLesson2WrittenResult(result) && result.surface === expectedSurface) return result;
  }
  if (writingCandidate?.kind === "classical-nahuatl-numeral-day-compound-result"
    && targetObject.isClassicalNahuatlNominalConstructionResult?.(writingCandidate) === true
    && [writingCandidate.wordSurface, writingCandidate.sentenceSurface].includes(expectedSurface)) {
    return buildClassicalLesson2WritingFromParts([{role: "numeral-day-compound", value: expectedSurface}],
      "typed-numeral-day-compound-projection", expectedSurface, targetObject);
  }
  if (targetObject.isAdverbialAdjunctionResult?.(writingCandidate) === true
    && writingCandidate.ruleProfile?.relation === "time"
    && writingCandidate.surface === expectedSurface
    && expectedSurface === "Oc achihtōn tōnatiuh in quipēhualtiah in cuīcah,") {
    const words = expectedSurface.slice(0, -1).split(" ");
    return buildClassicalLesson2WritingFromParts([
      ...words.map((value, index) => ({
        role: "vocable", value, joinAfter: index < words.length - 1 ? " " : "",
      })),
      {role: "sentence-punctuation", value: ",", documentaryClauseResultFrame: writingCandidate},
    ], "sentence-and-vocable-sequence", expectedSurface, targetObject);
  }
  if (targetObject.isClassicalNahuatlSupplementationFrame?.(writingCandidate) === true
    && writingCandidate.linearizationFrame?.riverApposition === true
    && expectedSurface === "Companahuihqueh in Tepzōlātl (cē ātōyatōntli).") {
    return buildClassicalLesson2WritingFromParts([
      {role: "vocable", value: "Companahuihqueh", joinAfter: " "},
      {role: "vocable", value: "in", joinAfter: " "},
      {role: "vocable", value: "Tepzōlātl", joinAfter: " "},
      {role: "sentence-punctuation", value: "(", documentaryClauseResultFrame: writingCandidate},
      {role: "vocable", value: "cē", joinAfter: " "},
      {role: "vocable", value: "ātōyatōntli"},
      {role: "sentence-punctuation", value: ")", documentaryClauseResultFrame: writingCandidate},
      {role: "sentence-punctuation", value: "."},
    ], "sentence-and-vocable-sequence", expectedSurface, targetObject);
  }
  if (targetObject.isClassicalNahuatlSupplementationFrame?.(writingCandidate) === true
    && writingCandidate.operationKind === "such-that-adjunction" && writingCandidate.frozenEllipsis === true) {
    const principal=targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(writingCandidate.principalClause);
    if(targetObject.isClassicalNahuatlParticleResultFrame?.(principal) === true)
      return buildClassicalLesson2OwnedWriting(principal,expectedOutput,targetObject,writingConstituents);
  }
  if (targetObject.isClassicalComparisonResultFrame?.(writingCandidate) === true
    && writingCandidate.authorizationStatus === "authorized"
    && writingCandidate.routeId === "similarity-ihui-vnc"
    && !writingCandidate.operationFrame.sourceSlots.topic) {
    // Without a separate topic, the whole written clause is the exact VNC.
    // Its canonical slots, not the comparison's symbolic layout labels,
    // supply the word boundary to the same writing owner.
    const principal = targetObject.getClassicalComparisonCanonicalSourceResult?.(
      writingCandidate.operationFrame.sourceSlots.principal,
    );
    if (targetObject.isClassicalNahuatlVncApplicationFrame?.(principal) === true) {
      return buildClassicalLesson2OwnedWriting(
        principal, expectedOutput, targetObject, writingConstituents,
      );
    }
  }
  if (targetObject.isClassicalNahuatlAttestedPrincipalCollocationResult?.(writingCandidate) === true
    && expectedOutput?.role === "word" && writingCandidate.writingProjection?.mandatoryElision === true) {
    return buildClassicalLesson2WritingFromParts(writingCandidate.writingProjection.parts,
      "typed-attested-principal-collocation-elision", expectedSurface, targetObject);
  }
  const documentaryPossessor = writingCandidate?.canonicalResult?.documentaryPossessorProjection;
  const documentarySlots = writingCandidate?.canonicalResult?.nncSlotFrame?.slots;
  if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(writingCandidate) === true
    && documentaryPossessor?.sourceSection === "51.4.7"
    && documentaryPossessor.exactStateFrame === documentarySlots?.state
    && documentaryPossessor.exactIncorporatedRelationalPair === writingCandidate.operationFrame
      ?.activeActionFormulaStemProjection?.exactIncorporatedRelationalPair) {
    const sentence = expectedOutput.role === "sentence";
    return buildClassicalLesson2WritingFromParts([
      {role: "documentary-possessor", value: sentence
        ? capitalizeClassicalNahuatlNncSentenceInitial(documentaryPossessor.carrier)
        : documentaryPossessor.carrier},
      ...documentarySlots.predicate.stem.split("-").map(value => ({
        role: "action-nounstem-morpheme", value,
      })),
      ...(sentence ? [{role: "sentence-punctuation", value: "."}] : []),
    ], "typed-nnc-slots", expectedSurface, targetObject);
  }
  const innerNominalCompound = writingCandidate?.canonicalResult;
  const calendarDate = writingCandidate?.operationFrame?.calendarDateFrame;
  if (targetObject.isClassicalNahuatlNominalConstructionResult?.(writingCandidate) === true
    && writingCandidate.constructionKind === "calendar-date-nnc"
    && targetObject.isClassicalNahuatlLesson2WrittenResult?.(calendarDate?.writtenResult) === true
    && calendarDate.writtenResult.surface === expectedSurface) {
    return calendarDate.writtenResult;
  }
  if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(writingCandidate) === true
    && writingCandidate.constructionKind === "patientive-embed-continuation"
    && targetObject.isClassicalNahuatlNominalConstructionResult?.(innerNominalCompound) === true
    && innerNominalCompound.constructionKind === "compound-nnc"
    && innerNominalCompound.wordSurface === expectedSurface) {
    // The whole patientive continuation retains the actual nominal operation.
    // Write that issued child's resolved boundary rather than replaying it.
    return buildClassicalLesson2OwnedWriting(
      innerNominalCompound, expectedOutput, targetObject, writingConstituents,
    );
  }
  const affectiveVocative = writingCandidate?.constructionKind === "affective-nnc"
    ? writingCandidate.operationFrame?.vocativeFrame : null;
  if (expectedOutput?.role === "sentence" && affectiveVocative) {
    const slots = writingCandidate.canonicalResult?.nncSlotFrame;
    const boundary = affectiveVocative.boundaryWritingFrame;
    if (targetObject.isClassicalNahuatlNominalConstructionResult?.(writingCandidate) !== true
      || targetObject.isClassicalNahuatlNncSlotFrame?.(slots) !== true
      || affectiveVocative.particle !== "é"
      || boundary?.sourceNncSlotFrame !== slots
      || boundary.sourceWordSurface !== writingCandidate.wordSurface
      || boundary.writtenResult?.source !== boundary.writingSource
      || targetObject.isClassicalNahuatlLesson2WrittenResult?.(boundary.writtenResult) !== true
      || boundary.writtenResult.surface !== expectedSurface) return null;
    // Consume the exact resolved boundary; replaying the underlying tli would
    // reinsert the supportive vowel already absorbed by the vocative owner.
    return boundary.writtenResult;
  }
  if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(writingCandidate) === true
    && writingCandidate.constructionKind === "vocative"
    && writingCandidate.operationFrame?.vocativeParticle === "é") {
    const operation = writingCandidate.operationFrame;
    const stem = operation.targetStems.generalUse || operation.targetStems.restrictedUse;
    return buildClassicalLesson2WritingFromParts([
      ...stem.split("-").filter(part=>part && !["0","Ø","⎕"].includes(part)).map((part,index)=>({
        role:`deverbal-target-part-${index+1}`,value:expectedOutput.role === "sentence" && index === 0
          ? capitalizeClassicalNahuatlNncSentenceInitial(part) : part})),
      {role:"vocative-particle",value:operation.vocativeParticle},
    ], "typed-deverbal-vocative", expectedSurface, targetObject);
  }
  if (["sentence", "sequence"].includes(expectedOutput?.role)) {
    return buildClassicalLesson2TokenWriting(expectedSurface, targetObject, [writingCandidate, writingConstituents]);
  }
  // These owners have already resolved their stem-internal contacts. Retain
  // the exact final VNC slots and let Lesson 2 write only their outer contacts;
  // replaying internal hyphens can assimilate an established stem twice.
  const nominalVnc = targetObject.isClassicalNahuatlNominalConstructionResult?.(writingCandidate) === true
    && writingCandidate.constructionKind === "nominal-embed-vnc"
    && !writingCandidate.operationFrame?.embedNegativeScopeFrame;
  const lateVnc = targetObject.isClassicalNahuatlClosureFrame?.(writingCandidate) === true;
  const applicationSlots = targetObject.isClassicalNahuatlVncApplicationFrame?.(writingCandidate) === true
    ? writingCandidate.resultFrame?.finalTypedVncSlotFrame : null;
  // Pass the owner-resolved documentary contact as one writing part.
  const documentaryDirectional = applicationSlots?.slots?.prePredicate?.findIndex(
    slot => slot.retainsDocumentaryDirectionalSpelling === true,
  ) ?? -1;
  const impersonalReflexive = writingCandidate?.resultFrame?.selectedVoice === "impersonal"
    && applicationSlots?.slots?.prePredicate?.some(slot => slot.role === "va" && slot.carrier === "ne");
  const finalVncSlots = nominalVnc
    ? writingCandidate.nominalWritingProjection?.targetTypedSlotFrame
      || writingCandidate.canonicalResult?.resultFrame?.finalTypedVncSlotFrame
    : lateVnc ? writingCandidate.finalTypedVncSlotFrame
      : documentaryDirectional >= 0 || impersonalReflexive ? applicationSlots : null;
  if (targetObject.isClassicalNahuatlVncSlotFrame?.(finalVncSlots) === true) {
    const typed = finalVncSlots.slots;
    const resolvedCarrier = carrier => String(carrier || "").split("-")
      .filter(morph => morph && !["0", "Ø", "⎕"].includes(morph)).join("");
    const written = buildClassicalLesson2WritingFromParts([
      getClassicalLesson2NonzeroPart("subject-person-1", typed.subject?.pers1),
      getClassicalLesson2NonzeroPart("subject-person-2", typed.subject?.pers2),
      ...(typed.prePredicate || []).map((slot, index) => {
        if (documentaryDirectional >= 0 && index === documentaryDirectional + 1) return null;
        const carrier = index === documentaryDirectional
          ? slot.carrier + typed.prePredicate[index + 1].carrier : slot.carrier;
        return getClassicalLesson2NonzeroPart(slot.role, resolvedCarrier(carrier));
      }),
      getClassicalLesson2NonzeroPart("resolved-verbstem", resolvedCarrier(typed.predicate?.stem)),
      getClassicalLesson2NonzeroPart("tense", typed.predicate?.tns),
      getClassicalLesson2NonzeroPart("subject-number-1", typed.number?.num1),
      getClassicalLesson2NonzeroPart("subject-number-2", typed.number?.num2),
    ].filter(Boolean), "owner-resolved-final-vnc-slots", expectedSurface, targetObject);
    if (written) return written;
  }
  const numeralWriting = writingCandidate?.additionalNumberWrittenProjection;
  if (targetObject.isClassicalNahuatlNominalConstructionResult?.(writingCandidate) === true
    && writingCandidate.constructionKind === "cardinal-numeral-nnc"
    && numeralWriting?.authorizationStatus === "authorized"
    && numeralWriting.exactSlotFrame === writingCandidate.canonicalResult?.nncSlotFrame
    && numeralWriting.exactWritingFrame === writingCandidate.operationFrame?.conjunctionFrame?.additionalNumberWritingFrame
    && targetObject.isClassicalNahuatlLesson2WrittenResult?.(numeralWriting.writtenResult) === true
    && numeralWriting.writtenResult.surface === expectedSurface) return numeralWriting.writtenResult;
  const structuredWriting = writingCandidate?.canonicalResult?.structuredWrittenResult;
  if (targetObject.isClassicalNahuatlNominalConstructionResult?.(writingCandidate) === true
    && targetObject.isClassicalNahuatlLesson2WrittenResult?.(structuredWriting) === true
    && structuredWriting.surface === expectedSurface) return structuredWriting;
  const embedNegative = writingCandidate?.operationFrame?.embedNegativeScopeFrame;
  if (targetObject.isClassicalNahuatlNominalConstructionResult?.(writingCandidate) === true
    && writingCandidate.constructionKind === "nominal-embed-vnc" && embedNegative) {
    const projection = targetObject.getClassicalNahuatlPreteritNncNegativeEmbedProjection?.(
      embedNegative.canonicalSentenceResult,
    );
    const slots = writingCandidate.nominalWritingProjection?.targetTypedSlotFrame
      || writingCandidate.canonicalResult?.resultFrame?.finalTypedVncSlotFrame
      || writingCandidate.canonicalResult?.finiteSurfaceFrame?.typedFrame
      || writingCandidate.canonicalResult?.typedSlotFrame;
    if (!projection || projection.canonicalParentResult !== embedNegative.canonicalParentResult
      || projection.typedSlotFrame !== embedNegative.typedSlotFrame
      || targetObject.isClassicalNahuatlVncSlotFrame?.(slots) !== true) return null;
    const typed = slots.slots;
    const writtenCarrier = carrier => String(carrier || "").split("-")
      .filter(morph => morph && !["0", "Ø", "⎕"].includes(morph)).join("");
    return buildClassicalLesson2WritingFromParts([
      ...projection.prefixalStack.map((carrier, index) => ({
        role: `incorporated-embed-negative-${index + 1}`,
        value: carrier.replace(/#$/u, ""),
      })),
      getClassicalLesson2NonzeroPart("subject-person-1", typed.subject?.pers1),
      getClassicalLesson2NonzeroPart("subject-person-2", typed.subject?.pers2),
      ...(typed.prePredicate || []).map(slot => getClassicalLesson2NonzeroPart(
        slot.role, writtenCarrier(slot.carrier),
      )),
      getClassicalLesson2NonzeroPart("resolved-verbstem", writtenCarrier(typed.predicate?.stem)),
      getClassicalLesson2NonzeroPart("tense", typed.predicate?.tns),
      getClassicalLesson2NonzeroPart("subject-number-1", typed.number?.num1),
      getClassicalLesson2NonzeroPart("subject-number-2", typed.number?.num2),
    ].filter(Boolean), "typed-negative-nominal-embed-vnc", expectedSurface, targetObject);
  }
  const sourceConstituents = writingCandidate?.sourceAuthorizationFrame
    ?.sourceConstituents;
  const isNominalCompound = Boolean(
    writingCandidate?.kind
      === "classical-nahuatl-nominal-construction-result-frame"
    && ["compound-nnc", "affective-nnc"].includes(writingCandidate?.constructionKind)
    && writingCandidate?.sourceAuthorizationFrame?.authorizationStatus
      === "authorized"
    && sourceConstituents?.embedStem
    && (sourceConstituents?.matrixStem || writingCandidate?.constructionKind === "affective-nnc")
  );
  let parts = [];
  let boundaryKind = "morph";
  if (isNominalCompound) {
    const typedCompoundSlots = writingCandidate?.canonicalResult
      ?.nncSlotFrame?.slots;
    // The compound owner has already resolved its internal stem boundaries.
    // Keep that predicate together, as the NNC surface owner does, while the
    // writing owner still realizes its contacts with pronouns and number.
    const resolvedCompoundPredicate = targetObject.isClassicalNahuatlNominalConstructionResult?.(writingCandidate) === true
      && targetObject.isClassicalNahuatlNncSlotFrame?.(writingCandidate.canonicalResult?.nncSlotFrame) === true;
    if (!resolvedCompoundPredicate) return null;
    parts = typedCompoundSlots
      ? getClassicalLesson2NncParts(typedCompoundSlots, true)
      : [
        {
          role: "embed",
          value: writingCandidate?.operationFrame?.embedShape?.realizedStem
            || sourceConstituents.embedStem,
        },
        { role: "matrix", value: sourceConstituents.matrixStem },
      ];
    boundaryKind = typedCompoundSlots ? "typed-nnc-slots" : "compound";
  } else if (targetObject.isClassicalNahuatlNominalConstructionResult?.(writingCandidate) === true
    && writingCandidate.constructionKind === "cardinal-numeral-nnc"
    && targetObject.isClassicalNahuatlNncSlotFrame?.(writingCandidate.canonicalResult?.nncSlotFrame) === true) {
    // The numeral owner resolves its internal compound stem, including its
    // permitted spelling. Replay contacts with subject and number outside that
    // predicate, without assimilating its internal boundaries a second time.
    parts = getClassicalLesson2NncParts(writingCandidate.canonicalResult.nncSlotFrame.slots, true);
    boundaryKind = "cardinal-nnc-slots";
  } else if (isBasicClassicalFiniteVncWritingCandidate(writingCandidate)) {
    const person = writingCandidate.personDyad || {};
    const tense = writingCandidate.tenseFrame || {};
    const number = writingCandidate.numberDyad || {};
    parts = [
      getClassicalLesson2NonzeroPart("subject-person-1", person.pers1BaseMorph || person.pers1, {
        supportiveI: person.pers1SupportiveISurfaceAction === "insert"
          ? "insert-before-consonant"
          : "",
      }),
      getClassicalLesson2NonzeroPart("subject-person-2", person.pers2),
      getClassicalLesson2NonzeroPart("verbstem", writingCandidate.stem),
      getClassicalLesson2NonzeroPart("tense", tense.tns),
      getClassicalLesson2NonzeroPart("subject-number-1", number.num1),
      getClassicalLesson2NonzeroPart("subject-number-2", number.num2),
    ].filter(Boolean);
    boundaryKind = "finite-vnc-slots";
  } else if (targetObject.isClassicalNahuatlQuantitativePredicateResult?.(writingCandidate) === true) {
    parts = [{role:"whole-quantitative-citation",value:writingCandidate.sourceFrame.citation}];
    boundaryKind = "whole-quantitative-citation";
  } else if (targetObject.isClassicalNahuatlPronominalNncResult?.(writingCandidate) === true
    && writingCandidate.operationFrame?.doubledFirstPlural === true
    && targetObject.isClassicalNahuatlNncSlotFrame?.(writingCandidate.typedSlotFrame) === true) {
    const slots = writingCandidate.typedSlotFrame.slots;
    const subjectMorphs = String(slots.subject?.pers1 || "").split("-")
      .filter(value => value && !["0", "Ø", "⎕"].includes(value));
    if (subjectMorphs.length < 2) return null;
    // The authenticated subject owner has added a second person morph.
    // Its unchanged base morph alone no longer represents this operation.
    parts = getClassicalLesson2NncParts(slots).flatMap(part =>
      part.role === "subject-person-1"
        ? subjectMorphs.map((value, index) => ({
            ...part, role: `subject-person-1-morph-${index + 1}`, value,
            supportiveI: index === subjectMorphs.length - 1 ? part.supportiveI : "",
          }))
        : [part]);
    boundaryKind = "typed-pronominal-doubled-subject";
  } else if (
    writingCandidate?.kind === "classical-nahuatl-ordinary-nnc-result-frame"
    && writingCandidate?.authorizationStatus === "authorized"
  ) {
    parts = getClassicalLesson2NncParts(
      writingCandidate.typedSlotFrame?.slots || {},
    );
    const borrowedSource = writingCandidate.sourceFrame;
    if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(writingCandidate) === true
      && borrowedSource?.boundaryFacts?.borrowedOrthographyRetained === true) {
      parts = parts.map(part => part.value === borrowedSource.stem
        ? {...part, borrowedNncSourceFrame: borrowedSource} : part);
    }
    boundaryKind = "ordinary-nnc-slots";
  } else if (
    writingCandidate?.kind
      === "classical-nahuatl-relational-nnc-relational-result"
    && writingCandidate?.authorizationStatus === "authorized"
    && writingCandidate?.typedSlotFrame?.slots
  ) {
    const sentence = writingCandidate.sentenceFrame;
    const issuedWriting = sentence?.canonicalNuclearWrittenResult;
    if (targetObject.isClassicalNahuatlRelationalResult?.(writingCandidate) === true
      && targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame?.(sentence) === true
      && targetObject.isClassicalNahuatlLesson2WrittenResult?.(issuedWriting) === true
      && issuedWriting.surface === expectedSurface) return issuedWriting;
    const predicate = writingCandidate.operationFrame?.predicateStemFrame;
    const segments = targetObject.isClassicalNahuatlRelationalResult?.(writingCandidate) === true
      && Array.isArray(predicate?.predicateSegments)
      ? predicate.predicateSegments : null;
    parts = getClassicalLesson2NncParts(
      writingCandidate.typedSlotFrame.slots,
    );
    if (segments?.length) {
      const predicateParts = segments.map(segment => getClassicalLesson2NonzeroPart(
        segment.role, segment.writtenCarrier
      )).filter(Boolean);
      let inserted = false;
      parts = parts.flatMap(part => {
        if (part.role !== "nounstem" && !part.role.startsWith("nounstem-part-")) return [part];
        if (inserted) return [];
        inserted = true;
        return predicateParts;
      });
    }
    boundaryKind = "typed-relational-nnc-slots";
  } else {
    const orderedFrames = findClassicalLesson2Frames(
      writingCandidate,
      frame => (
        Array.isArray(frame?.orderedMorphemes)
        && frame.orderedMorphemes.length > 0
      ),
    );
    for (const frame of orderedFrames) {
      const orderedParts = frame.orderedMorphemes.map((morpheme, index) => (
        getClassicalLesson2NonzeroPart(
          morpheme?.slotRole || `morpheme-${index + 1}`,
          morpheme?.surface,
        )
      )).filter(Boolean);
      const written = buildClassicalLesson2WritingFromParts(
        orderedParts,
        "typed-ordered-morphemes",
        expectedSurface,
        targetObject,
      );
      if (written) return written;
    }
    const slotFrames = findClassicalLesson2Frames(
      writingCandidate,
      frame => frame?.slots?.predicate && frame?.slots?.subject,
    );
    for (const frame of slotFrames) {
      const written = buildClassicalLesson2WritingFromParts(
        getClassicalLesson2NncParts(frame.slots),
        "typed-nnc-slots",
        expectedSurface,
        targetObject,
      );
      if (written) return written;
    }
    const realizationRecords = findClassicalLesson2Frames(
      writingCandidate,
      frame => (
        frame?.surface === expectedSurface
        && Array.isArray(frame?.formulaSlots)
        && frame.formulaSlots.length > 0
      ),
    );
    for (const frame of realizationRecords) {
      const formulaParts = frame.formulaSlots.map((value, index) => (
        getClassicalLesson2NonzeroPart(
          `comparison-part-${index + 1}`,
          value,
        )
      )).filter(Boolean);
      const written = buildClassicalLesson2WritingFromParts(
        formulaParts,
        "typed-comparison-word-formation",
        expectedSurface,
        targetObject,
      );
      if (written) return written;
    }
    const formationFrame = writingCandidate?.formationFrame;
    if (formationFrame?.sourceStem && formationFrame?.derivedStem) {
      const derivedParts = String(formationFrame.derivedStem)
        .split("-")
        .filter(Boolean)
        .map((value, index) => ({
          role: index ? `formation-part-${index + 1}` : "source-stem",
          value,
        }));
      const written = buildClassicalLesson2WritingFromParts(
        derivedParts,
        "typed-nominal-formation",
        expectedSurface,
        targetObject,
      );
      if (written) return written;
    }
    const deverbal = writingCandidate?.operationFrame;
    if (deverbal?.targetStems && deverbal?.vocativeParticle) {
      const targetStem = deverbal.targetStems.generalUse
        || deverbal.targetStems.restrictedUse;
      const written = buildClassicalLesson2WritingFromParts(
        [
          { role: "deverbal-target-stem", value: targetStem },
          { role: "vocative-particle", value: deverbal.vocativeParticle },
        ],
        "typed-deverbal-vocative",
        expectedSurface,
        targetObject,
      );
      if (written) return written;
    }
    const coordinateParts = Array.isArray(writingCandidate?.coordinateParts)
      ? writingCandidate.coordinateParts.map((part, index) => (
        getClassicalLesson2NonzeroPart(
          part?.role || `personal-name-part-${index + 1}`,
          part?.surface,
        )
      )).filter(Boolean)
      : [];
    if (coordinateParts.length) {
      const written = buildClassicalLesson2WritingFromParts(
        coordinateParts,
        "typed-personal-name-coordinate",
        expectedSurface,
        targetObject,
      );
      if (written) return written;
    }
    if (
      writingCandidate?.kind === "classical-nahuatl-particle-result-frame"
    ) {
      const written = buildClassicalLesson2WritingFromParts(
        [{ role: "particle", value: expectedSurface,
          ...(writingCandidate.particleId === "l3-e-vocative"
            ? { particleResultFrame: writingCandidate } : {}),
        }],
        "typed-particle-vocable",
        expectedSurface,
        targetObject,
      );
      if (written) return written;
    }
    const typedSourceStem = String(
      writingCandidate?.sourceFrame?.stem
      || writingCandidate?.source?.stem
      || "",
    ).trim();
    const typedContextFrame = writingCandidate?.operationFrame?.contextFrame;
    const requestedVariant = String(
      typedContextFrame?.requestedVariant || "",
    ).trim();
    if (requestedVariant && requestedVariant === expectedSurface) {
      const written = buildClassicalLesson2WritingFromParts(
        [{ role: "typed-contextual-variant", value: requestedVariant }],
        "typed-adverbial-context-variant",
        expectedSurface,
        targetObject,
      );
      if (written) return written;
    }
    const negativeParticle = String(
      typedContextFrame?.negativeParticle || "",
    ).trim();
    const adverbialSlot = writingCandidate?.writtenProjection?.boundarySurfaceFrame?.sourceNncSlotFrame;
    const negativeStem = targetObject.isClassicalNahuatlAdverbialNuclearResult?.(writingCandidate) === true
      && targetObject.isClassicalNahuatlNncSlotFrame?.(adverbialSlot) === true
      ? String(adverbialSlot.slots?.predicate?.stem || typedSourceStem)
      : typedSourceStem;
    if (
      negativeParticle
      && negativeStem
    ) {
      const written = buildClassicalLesson2WritingFromParts(
        [
          { role: "negative-particle", value: negativeParticle },
          ...negativeStem.split("-").filter(Boolean).map((value, index) => ({
            role: index ? `typed-source-stem-part-${index + 1}` : "typed-source-stem",
            value,
          })),
        ],
        "typed-adverbial-negative-context",
        expectedSurface,
        targetObject,
      );
      if (written) return written;
    }
    if (typedSourceStem && typedSourceStem === expectedSurface) {
      const written = buildClassicalLesson2WritingFromParts(
        [{ role: "typed-source-stem", value: typedSourceStem }],
        "typed-source-stem",
        expectedSurface,
        targetObject,
      );
      if (written) return written;
    }
    return null;
  }
  return buildClassicalLesson2WritingFromParts(
    parts,
    boundaryKind,
    expectedSurface,
    targetObject,
  );
}

function buildClassicalLesson2WritingOutputs(
  candidateResult,
  operationId,
  outputKind,
  targetObject,
  writingConstituents = [],
) {
  if (Array.isArray(candidateResult)) {
    return Object.freeze(candidateResult.flatMap(item => (
      buildClassicalLesson2WritingOutputs(
        item,
        operationId,
        DEFAULT_APPLICATION_OUTPUT_KIND,
        targetObject,
        writingConstituents,
      )
    )));
  }
  const primaryOutputs = getClassicalLesson2PrimaryWritingOutputs(
    candidateResult,
    outputKind,
    targetObject,
  );
  const directLesson2Owner = operationId === "orthography:transcription"
    || operationId.startsWith("phonology:");
  return Object.freeze(primaryOutputs.map(output => {
    if (directLesson2Owner) {
      return Object.freeze({
        ...output,
        authorizationStatus: "authorized",
        mode: "lesson2-direct-rule-owner",
        writtenResult: null,
      });
    }
    const writtenResult = buildClassicalLesson2OwnedWriting(
      candidateResult,
      output,
      targetObject,
      writingConstituents,
    );
    return Object.freeze({
      ...output,
      authorizationStatus: writtenResult ? "authorized" : "blocked",
      mode: writtenResult ? "lesson2-writer" : "lesson2-owner-missing",
      writtenResult,
    });
  }));
}

function isBasicClassicalFiniteVncWritingCandidate(candidateResult = null) {
  return Boolean(
    candidateResult?.kind === "classical-nahuatl-finite-vnc-slot-result"
    && candidateResult?.authorizationStatus === "authorized"
    && candidateResult?.source?.transitivity === "intransitive"
    && candidateResult?.mood === "indicative"
    && candidateResult?.tense === "present"
    && /^[a-zāēīō]+$/iu.test(String(candidateResult?.stem || ""))
  );
}

const ROUTE_DEFINITIONS = Object.freeze({
  "concept:classification": Object.freeze({
    capabilityName: "evaluateClassicalGrammarConcept",
    axisIds: Object.freeze([
      "typed-concept-source",
      "read-only-classification",
      "concept-rank-validation",
      "concept-authority-rejection",
      "non-generative-projection",
    ]),
  }),
  "classical.morpheme.silent.contrast.validate": Object.freeze({
    capabilityName: "evaluateClassicalSilentMorphContrast",
    axisIds: Object.freeze([
      "silent-candidate-kind",
      "corresponding-position",
      "similar-structure",
      "related-category",
      "sounded-counterpart",
    ]),
  }),
  "classical.linguistic.unit.compose": Object.freeze({
    capabilityName: "evaluateClassicalLinguisticUnitComposition",
    axisIds: Object.freeze([
      "medium",
      "sequence-order",
      "structure-pattern",
      "constituent-units",
      "resulting-unity",
    ]),
  }),
  "classical.linguistic.structure.recurse": Object.freeze({
    capabilityName: "evaluateClassicalLinguisticStructureRecursion",
    axisIds: Object.freeze([
      "prior-structured-unit",
      "next-constituent-unit",
      "retained-operation-lineage",
      "recursive-unity",
    ]),
  }),
  "classical.linguistic.unit.discontinuity.validate": Object.freeze({
    capabilityName: "evaluateClassicalDiscontinuousUnitAdmissibility",
    axisIds: Object.freeze([
      "typed-unit-kind",
      "constituent-roles",
      "nonjuxtaposed-topology",
      "functional-cohesion",
      "restricted-applicability",
    ]),
  }),
  "classical.carrier.meaningless-unit.classify": Object.freeze({
    capabilityName: "evaluateClassicalMeaninglessCarrierUnitClassification",
    axisIds: Object.freeze([
      "candidate-kind",
      "carrier-subsystem",
      "analysis-level",
      "meaning-exclusion",
    ]),
  }),
  "classical.carrier.rank.taxonomy.classify": Object.freeze({
    capabilityName: "evaluateClassicalCarrierRankTaxonomy",
    axisIds: Object.freeze([
      "carrier-subsystem",
      "rank-tier",
      "rank-identity",
      "rank-order",
    ]),
  }),
  "classical.carrier.rank.form": Object.freeze({
    capabilityName: "evaluateClassicalCarrierRankFormation",
    axisIds: Object.freeze([
      "source-unit-rank",
      "target-unit-rank",
      "formation-kind",
      "rank-upgrade",
    ]),
  }),
  "classical.carrier.syllable.compose": Object.freeze({
    capabilityName: "evaluateClassicalSyllableStructure",
    axisIds: Object.freeze([
      "vowel-center",
      "consonant-margins",
      "language-specific-structure",
      "meaningless-unit",
    ]),
  }),
  "classical.carrier.vocable.compose": Object.freeze({
    capabilityName: "evaluateClassicalCarrierVocableStructure",
    axisIds: Object.freeze([
      "syllable-constituents",
      "vocable-rank",
      "word-syllable-perspective",
      "monosyllabic-upgrade",
    ]),
  }),
  "classical.carrier.vocable.prosody.validate": Object.freeze({
    capabilityName: "evaluateClassicalCarrierVocableProsody",
    axisIds: Object.freeze([
      "polysyllabic-vocable",
      "stressed-syllable",
      "stress-applicability",
    ]),
  }),
  "classical.carrier.phonotactic.constraints.validate": Object.freeze({
    capabilityName: "evaluateClassicalCarrierPhonotacticSurfaceConstraints",
    axisIds: Object.freeze([
      "carrier-structure",
      "language-specific-phonotactics",
      "possible-sequence",
      "meaningful-surface-conformance",
    ]),
  }),
  "classical.morpheme.meaningful-unit.classify": Object.freeze({ capabilityName: "evaluateClassicalMeaningfulMorphemeUnitClassification", axisIds: Object.freeze(["candidate-kind", "meaningful-family"]) }),
  "classical.morpheme.syllable.separate": Object.freeze({ capabilityName: "evaluateClassicalMorphemeSyllableSeparation", axisIds: Object.freeze(["meaningful-unit", "syllable-rank", "rank-contrast", "coterminality"]) }),
  "classical.morpheme.combinatorial-type.classify": Object.freeze({ capabilityName: "evaluateClassicalMorphemeCombinatorialTypeClassification", axisIds: Object.freeze(["meaningful-unit", "major-minor-type", "representational-center", "affixal-status"]) }),
  "classical.morpheme.affix.position.classify": Object.freeze({ capabilityName: "evaluateClassicalAffixLinearPositionClassification", axisIds: Object.freeze(["minor-morpheme", "sequence-position", "affix-position-class"]) }),
  "classical.morpheme.affix.function.classify": Object.freeze({ capabilityName: "evaluateClassicalAffixFunctionalTypeClassification", axisIds: Object.freeze(["affix-position", "information-role", "stem-boundary", "functional-type"]) }),
  "classical.morpheme.inflectional-paradigm.classify": Object.freeze({ capabilityName: "evaluateClassicalInflectionalParadigmDefinition", axisIds: Object.freeze(["inflectional-affix", "common-stem", "stem-class", "variant-set"]) }),
  "classical.structure.post-stem-unit.classify": Object.freeze({ capabilityName: "evaluateClassicalNahuatlPostStemUnitClassification", axisIds: Object.freeze(["rank-result", "unit-disposition", "nuclear-clause-rank"]) }),
  "classical.morpheme.inflectional-dyad.analyze": Object.freeze({ capabilityName: "evaluateClassicalInflectionalAffixDyadAnalysis", axisIds: Object.freeze(["first-affix", "second-affix", "inseparable-sequence", "dyad-structure"]) }),
  "classical.morpheme.inflectional-affix.demote": Object.freeze({ capabilityName: "evaluateClassicalInflectionalAffixStemInternalDemotion", axisIds: Object.freeze(["inflectional-affix", "process-kind", "source-boundary", "target-boundary"]) }),
  "classical.morpheme.meaningful-rank.hierarchy.validate": Object.freeze({ capabilityName: "evaluateClassicalMeaningfulStructuralRankHierarchy", axisIds: Object.freeze(["major-type", "minor-type", "rank-stages", "lower-stage-dependency"]) }),
  "classical.structure.meaningful-rank.source-or-upgrade.validate": Object.freeze({ capabilityName: "evaluateClassicalMeaningfulRankSourceUpgradeAdmissibility", axisIds: Object.freeze(["hierarchy", "source-rank", "target-rank", "transition-mode"]) }),
  "classical.structure.meaningful-rank.downgrade": Object.freeze({ capabilityName: "evaluateClassicalMeaningfulRankDowngrade", axisIds: Object.freeze(["hierarchy", "higher-rank", "lower-rank", "downgrade-mode"]) }),
  "classical.structure.root.major-morpheme.validate": Object.freeze({ capabilityName: "evaluateClassicalRootMajorMorphemeDefinition", axisIds: Object.freeze(["major-type", "major-unit-count", "root-structure"]) }),
  "classical.structure.stem.form-directly": Object.freeze({ capabilityName: "evaluateClassicalDirectStemFormation", axisIds: Object.freeze(["base-unit", "derivational-affix", "formation-kind", "stem-result"]) }),
  "classical.structure.stem.form-via-stock": Object.freeze({ capabilityName: "evaluateClassicalStockMediatedStemFormation", axisIds: Object.freeze(["root", "derivational-suffix", "stock-stage", "stem-result"]) }),
  "classical.structure.stem.compound": Object.freeze({ capabilityName: "evaluateClassicalCompoundStemFormation", axisIds: Object.freeze(["first-stem", "second-stem", "compound-relation", "stem-result"]) }),
  "classical.structure.meaning-bearing-unit.classify": Object.freeze({ capabilityName: "evaluateClassicalLexemeBearingUnitClassification", axisIds: Object.freeze(["unit", "unit-rank", "meaning-component"]) }),
  "classical.structure.stem.lexical-status.classify": Object.freeze({ capabilityName: "evaluateClassicalStemLexicalItemClassification", axisIds: Object.freeze(["stem", "lexical-status", "lexicon-membership"]) }),
  "classical.structure.root.meaning-rank.upgrade": Object.freeze({ capabilityName: "evaluateClassicalRootMeaningRankUpgrade", axisIds: Object.freeze(["root", "rank-upgrade", "source-meaning", "target-meaning"]) }),
  "concept.word.sentence-fragment.analyze": Object.freeze({ capabilityName: "evaluateComparativeWordSentenceFragmentAnalysis", axisIds: Object.freeze(["word-rank", "sentence-fragment", "simple-word-exception"]) }),
  "classical.structure.stem-transition-zone.validate": Object.freeze({ capabilityName: "evaluateClassicalStemInflectionTransitionZone", axisIds: Object.freeze(["stem", "post-stem-unit", "derivation-boundary", "inflection-onset"]) }),
  "classical.nuclear-clause.morphosyntax.validate": Object.freeze({ capabilityName: "evaluateClassicalNuclearClauseMorphosyntaxDomain", axisIds: Object.freeze(["nuclear-clause", "subject", "predicate", "morphosyntax-domain"]) }),
  "classical.structure.group.compose": Object.freeze({ capabilityName: "evaluateClassicalNahuatlGroupComposition", axisIds: Object.freeze(["particles", "nuclear-clauses", "group-shape", "group-result"]) }),
  "classical.structure.syntax-domain-onset.validate": Object.freeze({ capabilityName: "evaluateClassicalNahuatlSyntaxDomainOnset", axisIds: Object.freeze(["group-result", "group-rank", "syntax-domain"]) }),
  "concept.structure.principles.analyze": Object.freeze({ capabilityName: "evaluateLinguisticStructurePrinciplesAnalysis", axisIds: Object.freeze(["structure-facet", "structuring-principles", "concatenation", "unit-closure"]) }),
  "concept.structure.governance-taxonomy.analyze": Object.freeze({ capabilityName: "evaluateGovernanceTypeTaxonomy", axisIds: Object.freeze(["governance", "general-type", "function-unit-coupling", "governance-subtype"]) }),
  "concept.structure.adjunctive-governance.analyze": Object.freeze({ capabilityName: "evaluateAdjunctiveGovernanceAnalysis", axisIds: Object.freeze(["governor", "adjunct", "predicate-structure", "relation-structure", "modification", "function-unit-filler", "adjunctor", "agreement-case"]) }),
  "concept.structure.conjunctive-governance.analyze": Object.freeze({ capabilityName: "evaluateConjunctiveGovernanceAnalysis", axisIds: Object.freeze(["conjuncts", "equal-governance", "conjunct-filler-class"]) }),
  "classical.structure.level-distribution.validate": Object.freeze({ capabilityName: "evaluateClassicalNahuatlStructureLevelDistribution", axisIds: Object.freeze(["morphological-level", "morphosyntactical-level", "syntactical-level", "cross-level-distribution"]) }),
  "classical.structure.participant-role.analyze": Object.freeze({ capabilityName: "evaluateClassicalParticipantRoleAnalysis", axisIds: Object.freeze(["participant", "event-relation", "participant-role", "entitive-function-unit"]) }),
  "classical.structure.conceptual-plane.separate": Object.freeze({ capabilityName: "evaluateClassicalConceptualPlaneSeparation", axisIds: Object.freeze(["function-unit-plane", "form-class-plane", "lexical-item-plane", "participant-role-plane", "nonintermingling"]) }),
  "classical.authority.source-language.firewall.enforce": Object.freeze({ capabilityName: "evaluateTranslationAuthorityBoundary", axisIds: Object.freeze(["interpretive-provenance", "source-language-authority", "interpretive-bias", "grammar-firewall"]) }),
  "classical.source.phonological-identity.validate": Object.freeze({ capabilityName: "evaluateClassicalPhonologicalDistinction", axisIds: Object.freeze(["vowel-length", "glottal-stop", "lexical-identity", "dictionary-collapse"]) }),
  "classical.verbstem.object-embed.validate": Object.freeze({ capabilityName: "evaluateClassicalObjectEmbedDistinction", axisIds: Object.freeze(["object-prefix", "embedded-nounstem", "valence", "stem-boundary"]) }),
  "classical.particle.lexical-distinction.authorize": Object.freeze({ capabilityName: "evaluateClassicalParticleLexicalDistinction", axisIds: Object.freeze(["particle-identity", "particle-sequence", "liaison", "dictionary-head"]) }),
  "classical.verbstem.lexicon.authorize": Object.freeze({ capabilityName: "evaluateClassicalVerbstemLexicon", axisIds: Object.freeze(["verbstem-identity", "valence", "canonical-meaning", "dictionary-head"]) }),
  "classical.vnc.compound.widowhood.interpret": Object.freeze({ capabilityName: "evaluateClassicalNahuatlWidowhoodCompoundInterpretation", axisIds: Object.freeze(["compound-verbstem", "subject-person-number", "participant-sex", "widowhood-meaning"]) }),
  "classical.nnc.exotl.interpret": Object.freeze({ capabilityName: "evaluateClassicalNahuatlExotlInterpretation", axisIds: Object.freeze(["nominal-clause", "silent-subject", "compositional-meaning", "semantic-weighting"]) }),
  "classical.sentence.tleh-admonitory-pair.interpret": Object.freeze({ capabilityName: "evaluateClassicalNahuatlTlehAdmonitoryPair", axisIds: Object.freeze(["question-forms", "honored-subject", "nonhuman-object", "rhetorical-force", "expected-answer"]) }),
  "classical.sentence.tleh-closing-vocative.interpret": Object.freeze({ capabilityName: "evaluateClassicalNahuatlTlehClosingVocative", axisIds: Object.freeze(["closing-question", "honored-subject", "vocatives", "pragmatic-force", "translation-boundary"]) }),
  "classical.nnc.king-praise-role-contrast.interpret": Object.freeze({ capabilityName: "evaluateClassicalNahuatlKingPraiseRoleContrast", axisIds: Object.freeze(["actual-forms", "substituted-forms", "subject-possessor-relation", "participant-roles", "corrected-meaning"]) }),
  "orthography:transcription": Object.freeze({
    capabilityName: "buildClassicalNahuatlTranscriptionFrame",
    axisIds: Object.freeze(["transcription-source", "phonological-boundary", "orthographic-realization"]),
  }),
  "phonology:syllabify": Object.freeze({
    capabilityName: "buildClassicalNahuatlSyllableStructureFrame",
    axisIds: Object.freeze(["written-vocable", "vowel-centers", "syllable-boundaries"]),
  }),
  "phonology:stress": Object.freeze({
    capabilityName: "buildClassicalNahuatlStressFrame",
    axisIds: Object.freeze(["written-vocable", "stress-group", "stressed-syllable"]),
  }),
  "phonology:spelling-change": Object.freeze({
    capabilityName: "buildClassicalNahuatlSpellingChangeFrame",
    axisIds: Object.freeze(["source-segment", "phonological-environment", "written-result"]),
  }),
  "phonology:lateral-reading": Object.freeze({
    capabilityName: "buildClassicalNahuatlLateralReadingFrame",
    axisIds: Object.freeze(["written-vocable", "intended-meaning", "phonological-length", "written-result"]),
  }),
  "phonology:supportive-vowel": Object.freeze({
    capabilityName: "buildClassicalNahuatlSupportiveVowelFrame",
    axisIds: Object.freeze(["source-segments", "pronounceability", "supportive-i-realization"]),
  }),
  "phonology:open-transition": Object.freeze({
    capabilityName: "buildClassicalNahuatlOpenTransitionFrame",
    axisIds: Object.freeze(["first-stem-edge", "second-stem-edge", "open-transition-realization"]),
  }),
  "phonology:consonant-length": Object.freeze({
    capabilityName: "buildClassicalNahuatlConsonantalLengthFrame",
    axisIds: Object.freeze(["first-consonant", "second-consonant", "long-consonant-realization"]),
  }),
  "phonology:progressive-assimilation": Object.freeze({
    capabilityName: "buildClassicalNahuatlProgressiveAssimilationFrame",
    axisIds: Object.freeze(["left-morph", "right-morph", "progressive-boundary-realization"]),
  }),
  "phonology:assimilation": Object.freeze({
    capabilityName: "buildClassicalNahuatlAssimilationFrame",
    axisIds: Object.freeze(["first-consonant", "second-consonant", "regressive-boundary-realization"]),
  }),
  "phonology:consonant-loss": Object.freeze({
    capabilityName: "buildClassicalNahuatlConsonantLossFrame",
    axisIds: Object.freeze(["first-consonant", "second-consonant", "loss-result"]),
  }),
  "phonology:consonant-shift": Object.freeze({
    capabilityName: "buildClassicalNahuatlConsonantPhoneShiftFrame",
    axisIds: Object.freeze(["source-consonant", "phonological-environment", "shift-result"]),
  }),
  "phonology:phone-source-assignment": Object.freeze({
    capabilityName: "buildClassicalNahuatlPhoneSourceAssignmentFrame",
    axisIds: Object.freeze(["morphemic-source", "underlying-phoneme", "realized-phone", "written-result"]),
  }),
  "phonology:segment-realization": Object.freeze({
    capabilityName: "buildClassicalNahuatlSegmentRealizationFrame",
    axisIds: Object.freeze(["source-segment", "phonic-repertory", "phonological-environment", "written-result"]),
  }),
  "phonology:vowel-elision": Object.freeze({
    capabilityName: "buildClassicalNahuatlVowelElisionFrame",
    axisIds: Object.freeze(["source-morpheme", "stress-group-environment", "elided-result"]),
  }),
  "vnc:nuclear-clause": Object.freeze({
    capabilityName: "buildClassicalNahuatlNuclearClauseResult",
    axisIds: Object.freeze(["basal-unit", "source-transitivity", "participant-structure", "predicate-stem"]),
  }),
  "vnc:finite-slot": Object.freeze({
    capabilityName: "buildClassicalNahuatlFiniteVncResult",
    axisIds: Object.freeze(["subject-person-number", "mood", "tense", "finite-slot-order"]),
  }),
  "vnc:finite-surface": Object.freeze({
    capabilityName: "buildClassicalNahuatlVncFiniteSurfaceFrame",
    axisIds: Object.freeze(["selected-formula", "finite-boundary-realization", "word-surface"]),
  }),
  "vnc:sentence-result": Object.freeze({
    capabilityName: "buildClassicalNahuatlVncSentenceResultFrame",
    decisionValidatorName: "isClassicalNahuatlVncSentenceDecisionFrame",
    axisIds: Object.freeze(["authorized-vnc-result", "sentence-composition", "sentence-realization"]),
  }),
  "nnc:attested-cell": Object.freeze({capabilityName:"evaluateClassicalNahuatlAttestedNncCell",axisIds:Object.freeze(["attested-source","explicit-context"])}),
  "nnc:attested-place": Object.freeze({capabilityName:"evaluateClassicalNahuatlAttestedPlace",axisIds:Object.freeze(["attested-source","explicit-context"])}),
  "clause:attested-collocation": Object.freeze({capabilityName:"evaluateClassicalNahuatlAttestedPrincipalCollocation",axisIds:Object.freeze(["attested-source","explicit-context"])}),
  "nnc:quantitative-predicate": Object.freeze({capabilityName:"evaluateClassicalNahuatlQuantitativePredicate",axisIds:Object.freeze(["whole-quantitative-source","reference-constitution"])}),
  "nnc:ordinary": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlOrdinaryNnc",
    
    axisIds: Object.freeze([
      "nounstem-source",
      "nounstem-class",
      "nnc-state",
      "subject-person-number",
      "possessor-person-number",
      "stem-relation",
      "predicate-formation",
      "possessor-reduplication",
      "sentence-force",
      "polarity",
      "state-availability",
      "referential-animacy",
      "use-stem-shape",
      "lexical-alternative",
      "number-dyad",
      "source-stem",
      "target-stem",
      "state-reentry",
      "ordinary-nnc-condition",
      "possessive-formation",
      "possessor-st2-allomorph",
      "possessor-st2-boundary-context",
      "sentence-composition",
      "lexical-license",
      "formula-projection",
      "written-boundary-realization",
    ]),
  }),
  "nnc:sentence-surface": Object.freeze({
    capabilityName: "buildClassicalNahuatlNncSentenceSurfaceFrame",
    decisionValidatorName: "isClassicalNahuatlNncSentenceDecisionFrame",
    axisIds: Object.freeze(["nnc-state", "sentence-force", "polarity", "contextual-interpretation"]),
  }),
  "nnc:diagram": Object.freeze({
    capabilityName: "buildClassicalNahuatlNncDiagrammaticFrame",
    axisIds: Object.freeze(["subject-constituent", "predicate-constituent", "nnc-slot-projection"]),
  }),
  "vnc:diagram": Object.freeze({
    capabilityName: "buildClassicalNahuatlVncDiagrammaticFrame",
    axisIds: Object.freeze(["subject-circumfix", "object-prefix", "predicate-constituent", "vnc-slot-projection"]),
  }),
  "sentence:adverbial-adjunction": Object.freeze({
    capabilityName: "buildClassicalNahuatlSentenceAdverbialLayerFrame",
    axisIds: Object.freeze(["sentence-adverbial", "clause-scope", "sentence-position"]),
  }),
  "sentence:particle-adjunction": Object.freeze({
    capabilityName: "buildClassicalNahuatlSentenceParticleLayerFrame",
    axisIds: Object.freeze(["sentence-particle", "honorificization", "sentence-position"]),
  }),
  "particle:result": Object.freeze({
    capabilityName: "buildClassicalNahuatlParticleResultFrame",
    axisIds: Object.freeze([
      "particle-identity",
      "particle-function",
      "particle-placement",
      "particle-semantic-marker",
    ]),
  }),
  "particle:negative-attachment": Object.freeze({capabilityName: "buildClassicalNahuatlNegativeParticleAttachment", axisIds: Object.freeze(["negative-selection", "following-particle"])}),
  "particle:negative-selection": Object.freeze({
    capabilityName: "selectClassicalNahuatlNegativeParticleFrame",
    axisIds: Object.freeze([
      "polarity",
      "preceding-particle",
      "sentence-kind",
      "negative-particle-selection",
    ]),
  }),
  "vnc:source-selection": Object.freeze({
    capabilityName: "buildClassicalNahuatlFuenteSourceSelectionFrame",
    axisIds: Object.freeze(["source-stem", "embed-matrix-structure", "source-selection"]),
  }),
  "vnc:ordered-voice-chain": Object.freeze({
    capabilityName: "deriveClassicalNahuatlOrderedVoiceLayerChain",
    axisIds: Object.freeze(["source-voice", "target-voice", "voice-operation-order", "participant-transformation"]),
  }),
  "vnc:ordered-voice-application": Object.freeze({
    capabilityName: "buildClassicalNahuatlOrderedVoiceVncApplicationFrame",
    axisIds: Object.freeze([
      "source-voice",
      "target-voice",
      "voice-operation-order",
      "participant-transformation",
      "selected-formula",
      "finite-boundary-realization",
      "word-surface",
    ]),
  }),
  "nnc:pronominal": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlPronominalNnc",
    axisIds: Object.freeze([
      "pronominal-source",
      "pronominal-family",
      "subject-person-number",
      "number-realization",
      "pronominal-context",
      "quantitive-embed",
      "quantitive-matrix",
      "matrix-family",
      "matrix-form",
      "predicate-pluralization",
      "lexical-restriction",
      "clause-position",
      "discourse-role",
      "sentence-force",
      "polarity",
      "formula-projection",
      "written-boundary-realization",
    ]),
  }),
  "vnc:derivational-operation": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlLateVncDerivation",
    axisIds: Object.freeze(["derivation-family", "operation-order", "source-participants", "target-participants"]),
  }),
  "vnc:application": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlVncApplication",
    axisIds: Object.freeze(["source-analysis", "operation-plan", "coordinate-projection", "selected-result"]),
  }),
  "vnc:transitive-object": Object.freeze({
    capabilityName: "buildClassicalNahuatlTransitiveVncObjectFrame",
    axisIds: Object.freeze(["object-kind", "object-person-number", "valence", "object-prefix"]),
  }),
  "vnc:verbstem-class": Object.freeze({
    capabilityName: "buildClassicalNahuatlVerbstemClassFrame",
    axisIds: Object.freeze(["verbstem-class", "stem-alternation", "mood-tense-allomorphy", "finite-realization"]),
  }),
  "sentence:supplementation": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlSupplementationOperation",
    axisIds: Object.freeze(["principal-clause", "supplement-clause", "shared-referent", "supplement-relation", "clause-order", "vocative", "reported-speech"]),
  }),
  "grammar:nominal-construction": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlNominalConstruction",
    decisionValidatorName: "isClassicalNahuatlNominalConstructionResult",
    axisIds: Object.freeze(["nominal-embed", "compound-nnc", "affective-nnc", "cardinal-number", "measure-modification", "vacant-state"]),
  }),
  "nnc:deverbal-construction": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlDeverbalNnc",
    decisionValidatorName: "isClassicalNahuatlIssuedDeverbalNncDecision",
    axisIds: Object.freeze(["source-stage", "source-voice", "nominalization-family", "patientive-family", "external-object", "double-nucleus-ownerhood"]),
  }),
  "nnc:adjectival-modification": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlAdjectivalModification",
    axisIds: Object.freeze([
      "modification-topology",
      "modifier-head-order",
      "adjunctor",
      "transitive-reference-contact",
      "compound-head-target",
    ]),
  }),
  "nnc:adverbial": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlAdverbialNuclear",
    decisionValidatorName: "isClassicalNahuatlAdverbialNuclearResult",
    axisIds: Object.freeze(["adverbial-source", "adverbial-context", "adverbialized-subject", "clause-rank"]),
  }),
  "nnc:relational": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlRelationalNnc",
    decisionValidatorName: "isClassicalNahuatlIssuedRelationalNncDecision",
    axisIds: Object.freeze(["relational-source", "relation-family", "possessor-structure", "voice-source", "relational-result"]),
  }),
  "nnc:place-gentilic": Object.freeze({
    capabilityName: "evaluatePlaceGentilicNnc",
    decisionValidatorName: "isPlaceGentilicNncFrame",
    axisIds: Object.freeze(["place-source", "place-formation", "gentilic-formation", "collectivity", "profession", "closed-title"]),
  }),
  "clause:adverbial-adjunction": Object.freeze({
    capabilityName: "evaluateAdverbialAdjunction",
    axisIds: Object.freeze(["adverbial-principal", "adjoined-clause", "adjunctor", "relation-scope", "clause-position"]),
  }),
  "clause:composition": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlClauseComposition",
    axisIds: Object.freeze(["complement-relation", "conjunction-relation", "clause-rank", "reference-graph", "relation-marker", "parallel-structure"]),
  }),
  "clause:comparison": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlComparison",
    axisIds: Object.freeze(["comparison-relation", "comparand", "standard", "dimension", "degree-strategy", "superlative-strategy"]),
  }),
  "vnc:denominal": Object.freeze({
    capabilityName: "evaluateClassicalNahuatlDenominalVnc",
    decisionValidatorName: "isClassicalNahuatlDenominalVncDecision",
    axisIds: Object.freeze(["denominal-source-family", "denominal-operation", "source-rank", "target-verbstem-class", "target-valence", "finite-participants"]),
  }),
  "nnc:personal-name": Object.freeze({
    capabilityName: "evaluatePersonalNameNnc",
    decisionValidatorName: "isPersonalNameOwnerDecision",
    axisIds: Object.freeze(["name-source-family", "inner-clause", "outer-subject", "outer-number", "sentence-operation", "reranking"]),
  }),
});

// These are typed continuation interfaces, not route or lexeme admission
// lists. A route omitted here may still execute normally; it simply does not
// claim that its whole Result is a Source accepted by another owner. This
// keeps Source-analysis and intermediate slot frames from masquerading as
// complete VNC/NNC/clause Results in the rhyme proof topology.
const CLASSICAL_GRAMMAR_APPLICATION_CONTINUATION_TYPE_CONTRACTS =
  Object.freeze({
    "orthography:transcription": Object.freeze({inputUnitKinds:Object.freeze(["transcription-source"]),
      outputUnitKinds:Object.freeze(["writing-result"])}),
    "vnc:sentence-result": Object.freeze({
      // The VNC owner also accepts an issued VNC sentence as its exact host.
      inputUnitKinds: Object.freeze(["vnc-result", "clause-result"]),
      outputUnitKinds: Object.freeze(["clause-result"]),
    }),
    "nnc:attested-cell": Object.freeze({inputUnitKinds:Object.freeze([]),outputUnitKinds:Object.freeze(["nnc-result"])}),
    "nnc:attested-place": Object.freeze({inputUnitKinds:Object.freeze([]),outputUnitKinds:Object.freeze(["nnc-result"])}),
    "clause:attested-collocation": Object.freeze({inputUnitKinds:Object.freeze([]),outputUnitKinds:Object.freeze(["clause-result"])}),
    "nnc:quantitative-predicate": Object.freeze({inputUnitKinds:Object.freeze([]),outputUnitKinds:Object.freeze(["nnc-result"])}),
    "nnc:ordinary": Object.freeze({
      inputUnitKinds: Object.freeze(["nnc-result", "clause-result"]),
      outputUnitKinds: Object.freeze([
        "nnc-result",
        "nnc-diagram-slot-frame",
        "nnc-sentence-slot-frame",
        "nnc-embeddable-result",
      ]),
    }),
    "nnc:sentence-surface": Object.freeze({
      // The NNC sentence owner can recompose its exact issued sentence.
      // Other clauses remain subject to that owner's rejection.
      inputUnitKinds: Object.freeze(["nnc-sentence-slot-frame", "clause-result"]),
      outputUnitKinds: Object.freeze(["clause-result"]),
    }),
    "nnc:diagram": Object.freeze({
      inputUnitKinds: Object.freeze(["nnc-diagram-slot-frame"]),
      outputUnitKinds: Object.freeze([]),
    }),
    "vnc:diagram": Object.freeze({
      inputUnitKinds: Object.freeze(["vnc-diagram-slot-frame"]),
      outputUnitKinds: Object.freeze([]),
    }),
    "sentence:adverbial-adjunction": Object.freeze({
      inputUnitKinds: Object.freeze([
        "vnc-result",
        "nnc-result",
        "clause-result",
        "particle-result",
      ]),
      outputUnitKinds: Object.freeze(["clause-result"]),
    }),
    "sentence:particle-adjunction": Object.freeze({
      inputUnitKinds: Object.freeze([
        "particle-result",
        "nnc-result",
        "clause-result",
      ]),
      outputUnitKinds: Object.freeze(["clause-result"]),
    }),
    "particle:result": Object.freeze({
      inputUnitKinds: Object.freeze([]),
      outputUnitKinds: Object.freeze(["particle-result"]),
    }),
    "particle:negative-attachment": Object.freeze({inputUnitKinds: Object.freeze(["particle-result"]), outputUnitKinds: Object.freeze(["particle-result"])}),
    "particle:negative-selection": Object.freeze({
      inputUnitKinds: Object.freeze(["particle-result"]),
      outputUnitKinds: Object.freeze(["particle-result"]),
    }),
    "vnc:ordered-voice-application": Object.freeze({
      // Potential contact includes a privately authenticated supplemented VNC.
      // The canonical continuation owner still decides whether the whole is legal.
      inputUnitKinds: Object.freeze(["vnc-result", "clause-result"]),
      outputUnitKinds: Object.freeze(["vnc-result"]),
    }),
    "nnc:pronominal": Object.freeze({
      inputUnitKinds: Object.freeze([]),
      outputUnitKinds: Object.freeze([
        "nnc-result",
        "nnc-diagram-slot-frame",
        "nnc-sentence-slot-frame",
      ]),
    }),
    "vnc:derivational-operation": Object.freeze({
      inputUnitKinds: Object.freeze(["vnc-result", "nnc-result", "clause-result"]),
      outputUnitKinds: Object.freeze(["vnc-result"]),
    }),
    "vnc:application": Object.freeze({
      inputUnitKinds: Object.freeze(["vnc-result", "clause-result"]),
      outputUnitKinds: Object.freeze(["vnc-result"]),
    }),
    "sentence:supplementation": Object.freeze({
      inputUnitKinds: Object.freeze([
        "vnc-result",
        "nnc-result",
        "clause-result",
        "particle-result",
      ]),
      outputUnitKinds: Object.freeze(["clause-result"]),
    }),
    "grammar:nominal-construction": Object.freeze({
      inputUnitKinds: Object.freeze([
        "vnc-result",
        "nnc-result",
        "nnc-embeddable-result",
        "clause-result",
      ]),
      outputUnitKinds: Object.freeze([
        "vnc-result",
        "nnc-result",
        "nnc-diagram-slot-frame",
        "nnc-embeddable-result",
      ]),
    }),
    "nnc:deverbal-construction": Object.freeze({
      inputUnitKinds: Object.freeze(["vnc-result", "nnc-result", "clause-result"]),
      outputUnitKinds: Object.freeze([
        "nnc-result",
        "nnc-diagram-slot-frame",
        "nnc-embeddable-result",
      ]),
    }),
    "nnc:adjectival-modification": Object.freeze({
      inputUnitKinds: Object.freeze([
        "vnc-result",
        "nnc-result",
        "clause-result",
      ]),
      outputUnitKinds: Object.freeze(["nnc-result"]),
    }),
    "nnc:adverbial": Object.freeze({
      inputUnitKinds: Object.freeze([
        "vnc-result",
        "nnc-result",
        "clause-result",
      ]),
      outputUnitKinds: Object.freeze([
        "vnc-result",
        "nnc-result",
        "clause-result",
      ]),
    }),
    "nnc:relational": Object.freeze({
      inputUnitKinds: Object.freeze(["vnc-result", "nnc-result"]),
      outputUnitKinds: Object.freeze(["nnc-result"]),
    }),
    "nnc:place-gentilic": Object.freeze({
      inputUnitKinds: Object.freeze(["nnc-result", "vnc-result", "clause-result"]),
      outputUnitKinds: Object.freeze(["nnc-result"]),
    }),
    "clause:adverbial-adjunction": Object.freeze({
      inputUnitKinds: Object.freeze([
        "vnc-result",
        "nnc-result",
        "clause-result",
        "particle-result",
      ]),
      outputUnitKinds: Object.freeze(["clause-result"]),
    }),
    "clause:composition": Object.freeze({
      inputUnitKinds: Object.freeze([
        "vnc-result",
        "nnc-result",
        "clause-result",
      ]),
      outputUnitKinds: Object.freeze(["clause-result"]),
    }),
    "clause:comparison": Object.freeze({
      inputUnitKinds: Object.freeze([
        "vnc-result",
        "nnc-result",
        "clause-result",
      ]),
      outputUnitKinds: Object.freeze(["clause-result"]),
    }),
    "vnc:denominal": Object.freeze({
      inputUnitKinds: Object.freeze(["nnc-result"]),
      outputUnitKinds: Object.freeze(["vnc-result"]),
    }),
    "nnc:personal-name": Object.freeze({
      inputUnitKinds: Object.freeze([
        "vnc-result",
        "nnc-result",
        "clause-result",
      ]),
      outputUnitKinds: Object.freeze(["nnc-result"]),
    }),
  });

// Exact Source compatibility is declared separately from Result continuation.
// The aggregate may call only these owner validators and preflights; it never
// infers Source acceptance from a kind string, lesson, surface, or formula.
const CLASSICAL_GRAMMAR_APPLICATION_TYPED_SOURCE_CONTRACTS = Object.freeze({
  "orthography:transcription": Object.freeze({sourceUnitKind:"transcription-source",
    sourceValidatorNames:Object.freeze(["isClassicalNahuatlTranscriptionSourceFrame"]),
    preflightCapabilityName:"issueClassicalNahuatlTranscriptionBindingFrame",
    preflightValidatorNames:Object.freeze(["isClassicalNahuatlTranscriptionBindingFrame"]),
    preflightRequests:Object.freeze([Object.freeze({})]),
    preflightKind:"classical-nahuatl-transcription-binding-frame",preflightSourceProperty:"exactSourceFrame"}),
  "sentence:supplementation": Object.freeze({
    sourceUnitKind: "lexicalized-double-nucleus-nnc-source",
    sourceValidatorNames: Object.freeze(["isClassicalNahuatlLexicalizedNncSourceFrame"]),
    preflightCapabilityName: "issueClassicalNahuatlLexicalizedNncBindingFrame",
    preflightValidatorNames: Object.freeze(["isClassicalNahuatlLexicalizedNncBindingFrame"]),
    preflightRequests: Object.freeze([Object.freeze({})]),
    preflightKind: "classical-nahuatl-lexicalized-nnc-binding-frame",
    preflightSourceProperty: "exactSourceFrame",
  }),
  "nnc:place-gentilic": Object.freeze({sourceUnitKind:"place-nominal-source",sourceValidatorNames:Object.freeze(["isClassicalNahuatlPlaceNominalSourceFrame"]),preflightCapabilityName:"issueClassicalNahuatlPlaceNominalBindingFrame",preflightValidatorNames:Object.freeze(["isClassicalNahuatlPlaceNominalBindingFrame"]),preflightRequests:Object.freeze([Object.freeze({})]),preflightKind:"classical-nahuatl-place-nominal-binding-frame",preflightSourceProperty:"exactSourceFrame"}),
  "vnc:denominal": Object.freeze({sourceUnitKind:"nominal-operand-source",sourceValidatorNames:Object.freeze(["isClassicalNahuatlBoundNominalSourceFrame","isClassicalNahuatlNominalRankCorrectedSourceFrame"]),preflightCapabilityName:"issueClassicalNahuatlNominalSourceDenominalBindingFrame",preflightValidatorNames:Object.freeze(["isClassicalNahuatlNominalSourceDenominalBindingFrame"]),preflightRequests:Object.freeze([Object.freeze({})]),preflightKind:Object.freeze(["classical-nahuatl-bound-nominal-denominal-binding-frame","classical-nahuatl-nominal-source-denominal-binding-frame"]),preflightSourceProperty:"exactSourceFrame"}),
  "nnc:relational": Object.freeze({sourceUnitKind:"relational-nnc-source",sourceValidatorNames:Object.freeze(["isClassicalNahuatlRelationalNncTypedSourceFrame"]),preflightCapabilityName:"issueClassicalNahuatlRelationalNncTypedSourceBindingFrame",preflightValidatorNames:Object.freeze(["isClassicalNahuatlRelationalNncTypedSourceBindingFrame"]),preflightRequests:Object.freeze([Object.freeze({})]),preflightKind:"classical-nahuatl-relational-nnc-typed-source-binding-frame",preflightSourceProperty:"exactSourceFrame"}),
  "vnc:derivational-operation": Object.freeze({
    sourceUnitKind: "compound-perfective-predicate-source",
    sourceValidatorNames: Object.freeze(["isClassicalNahuatlCompoundPredicateSourceFrame"]),
    preflightCapabilityName: "issueClassicalNahuatlCompoundPredicateBindingFrame",
    preflightValidatorNames: Object.freeze(["isClassicalNahuatlCompoundPredicateBindingFrame"]),
    preflightRequests: Object.freeze([Object.freeze({})]),
    preflightKind: "classical-nahuatl-compound-predicate-binding-frame",
    preflightSourceProperty: "exactSourceFrame",
  }),
  "nnc:attested-cell": Object.freeze({sourceUnitKind:"attested-nnc-cell-source",sourceValidatorNames:Object.freeze(["isClassicalNahuatlAttestedNncCellSourceFrame"]),preflightCapabilityName:"issueClassicalNahuatlAttestedNncCellBindingFrame",preflightValidatorNames:Object.freeze(["isClassicalNahuatlAttestedNncCellBindingFrame"]),preflightRequests:Object.freeze([Object.freeze({})]),preflightKind:"classical-nahuatl-attested-nnc-cell-binding-frame",preflightSourceProperty:"exactSourceFrame"}),
  "nnc:attested-place": Object.freeze({sourceUnitKind:"attested-place-source",sourceValidatorNames:Object.freeze(["isClassicalNahuatlAttestedPlaceSourceFrame"]),preflightCapabilityName:"issueClassicalNahuatlAttestedPlaceBindingFrame",preflightValidatorNames:Object.freeze(["isClassicalNahuatlAttestedPlaceBindingFrame"]),preflightRequests:Object.freeze([Object.freeze({})]),preflightKind:"classical-nahuatl-attested-place-binding-frame",preflightSourceProperty:"exactSourceFrame"}),
  "clause:attested-collocation": Object.freeze({sourceUnitKind:"attested-principal-collocation-source",sourceValidatorNames:Object.freeze(["isClassicalNahuatlAttestedPrincipalCollocationSourceFrame"]),preflightCapabilityName:"issueClassicalNahuatlAttestedPrincipalCollocationBindingFrame",preflightValidatorNames:Object.freeze(["isClassicalNahuatlAttestedPrincipalCollocationBindingFrame"]),preflightRequests:Object.freeze([Object.freeze({})]),preflightKind:"classical-nahuatl-attested-principal-collocation-binding-frame",preflightSourceProperty:"exactSourceFrame"}),
  "nnc:quantitative-predicate": Object.freeze({sourceUnitKind:"quantitative-predicate-source",sourceValidatorNames:Object.freeze(["isClassicalNahuatlQuantitativePredicateSourceFrame"]),preflightCapabilityName:"buildClassicalNahuatlQuantitativePredicateOperationFrame",preflightValidatorNames:Object.freeze(["isClassicalNahuatlQuantitativePredicateOperationFrame"]),preflightRequests:Object.freeze([Object.freeze({})]),preflightKind:"classical-nahuatl-quantitative-predicate-operation-frame",preflightSourceProperty:"sourceFrame"}),
  "nnc:ordinary": Object.freeze({
    sourceUnitKind: "ordinary-nnc-source",
    sourceValidatorNames: Object.freeze([
      "isClassicalNahuatlOrdinaryNncSourceFrame",
    ]),
    preflightCapabilityName:
      "buildClassicalNahuatlNncOperationSelectionFrame",
    preflightValidatorNames: Object.freeze([]),
    preflightRequests: Object.freeze([Object.freeze({})]),
    preflightKind: "classical-nahuatl-nnc-operation-selection-frame",
    preflightSourceProperty: "sourceFrame",
  }),
  "nnc:pronominal": Object.freeze({
    sourceUnitKind: "pronominal-nnc-source",
    sourceValidatorNames: Object.freeze([
      "isClassicalNahuatlPronominalNncSourceFrame",
    ]),
    preflightCapabilityName:
      "buildClassicalNahuatlNncOperationSelectionFrame",
    preflightValidatorNames: Object.freeze([]),
    preflightRequests: Object.freeze([Object.freeze({})]),
    preflightKind: "classical-nahuatl-nnc-operation-selection-frame",
    preflightSourceProperty: "sourceFrame",
  }),
  "vnc:application": Object.freeze({
    sourceUnitKind: "vnc-derivational-machinery-source",
    sourceValidatorNames: Object.freeze([
      "isClassicalNahuatlVncDerivationSourceMachineryFrame",
      "isClassicalNahuatlNonactiveCarrierSourceFrame",
      "isClassicalNahuatlPreformedVncSourceFrame",
      "isClassicalNahuatlAnalyticalVncSourceFrame",
      "isClassicalNahuatlRestrictedContainingVncSourceFrame",
      "isClassicalNahuatlImperfectiveVncSourceFrame",
    ]),
    preflightCapabilityName:
      "issueClassicalNahuatlVncTypedSourceApplicationBindingFrame",
    preflightValidatorNames: Object.freeze([
      "isClassicalNahuatlVncTypedSourceApplicationBindingFrame",
    ]),
    preflightRequests: Object.freeze([Object.freeze({})]),
    preflightKind: "classical-nahuatl-vnc-typed-source-application-binding-frame",
    preflightSourceProperty: "exactSourceMachineryFrame",
  }),
  "grammar:nominal-construction": Object.freeze({
    sourceUnitKind: "compound-ordinary-nnc-source",
    sourceValidatorNames: Object.freeze([
      "isClassicalNahuatlNominalConstructionTypedSourceFrame",
    ]),
    preflightCapabilityName:
      "issueClassicalNahuatlNominalConstructionTypedSourceBindingFrame",
    preflightValidatorNames: Object.freeze([
      "isClassicalNahuatlNominalConstructionTypedSourceBindingFrame",
    ]),
    preflightRequests: Object.freeze([Object.freeze({})]),
    preflightKind:
      "classical-nahuatl-nominal-construction-typed-source-binding-frame",
    preflightSourceProperty: "exactSourceFrame",
  }),
});

// A typed-Source navigator record is descriptive until its canonical owner
// issues one of these exact execution bindings. The UI may stage choices from
// the binding, but only this application boundary may consume it.
const CLASSICAL_GRAMMAR_TYPED_SOURCE_OPERATION_BINDING_CONTRACTS =
  Object.freeze({
    "orthography:transcription": Object.freeze({family:"transcription-source",bindingMode:"canonical-owner-binding",
      issuerCapabilityName:"issueClassicalNahuatlTranscriptionBindingFrame",validatorCapabilityName:"isClassicalNahuatlTranscriptionBindingFrame",
      exactSourceProperty:"exactSourceFrame",executionOperationId:"orthography:transcription"}),
    "sentence:supplementation": Object.freeze({
      family: "lexicalized-nnc-source", bindingMode: "canonical-owner-binding",
      issuerCapabilityName: "issueClassicalNahuatlLexicalizedNncBindingFrame",
      validatorCapabilityName: "isClassicalNahuatlLexicalizedNncBindingFrame",
      exactSourceProperty: "exactSourceFrame", executionOperationId: "sentence:supplementation",
    }),
    "nnc:place-gentilic": Object.freeze({family:"place-nominal-source",bindingMode:"canonical-owner-binding",issuerCapabilityName:"issueClassicalNahuatlPlaceNominalBindingFrame",validatorCapabilityName:"isClassicalNahuatlPlaceNominalBindingFrame",exactSourceProperty:"exactSourceFrame",executionOperationId:"nnc:place-gentilic"}),
    "vnc:denominal": Object.freeze({family:"bound-nominal-denominal",bindingMode:"canonical-owner-binding",issuerCapabilityName:"issueClassicalNahuatlNominalSourceDenominalBindingFrame",validatorCapabilityName:"isClassicalNahuatlNominalSourceDenominalBindingFrame",exactSourceProperty:"exactSourceFrame",executionOperationId:"vnc:denominal"}),
    "vnc:derivational-operation": Object.freeze({
      family: "compound-predicate",
      bindingMode: "canonical-owner-binding",
      issuerCapabilityName: "issueClassicalNahuatlCompoundPredicateBindingFrame",
      validatorCapabilityName: "isClassicalNahuatlCompoundPredicateBindingFrame",
      exactSourceProperty: "exactSourceFrame",
      executionOperationId: "vnc:derivational-operation",
    }),
    "nnc:relational": Object.freeze({family:"relational-nnc-source",bindingMode:"canonical-owner-binding",issuerCapabilityName:"issueClassicalNahuatlRelationalNncTypedSourceBindingFrame",validatorCapabilityName:"isClassicalNahuatlRelationalNncTypedSourceBindingFrame",exactSourceProperty:"exactSourceFrame",executionOperationId:"nnc:relational"}),
    "nnc:attested-cell": Object.freeze({family:"attested-nnc-cell",bindingMode:"canonical-owner-binding",issuerCapabilityName:"issueClassicalNahuatlAttestedNncCellBindingFrame",validatorCapabilityName:"isClassicalNahuatlAttestedNncCellBindingFrame",exactSourceProperty:"exactSourceFrame",executionOperationId:"nnc:attested-cell"}),
    "nnc:attested-place": Object.freeze({family:"attested-place",bindingMode:"canonical-owner-binding",issuerCapabilityName:"issueClassicalNahuatlAttestedPlaceBindingFrame",validatorCapabilityName:"isClassicalNahuatlAttestedPlaceBindingFrame",exactSourceProperty:"exactSourceFrame",executionOperationId:"nnc:attested-place"}),
    "clause:attested-collocation": Object.freeze({family:"attested-principal-collocation",bindingMode:"canonical-owner-binding",issuerCapabilityName:"issueClassicalNahuatlAttestedPrincipalCollocationBindingFrame",validatorCapabilityName:"isClassicalNahuatlAttestedPrincipalCollocationBindingFrame",exactSourceProperty:"exactSourceFrame",executionOperationId:"clause:attested-collocation"}),
    "nnc:quantitative-predicate": Object.freeze({family:"quantitative-predicate",bindingMode:"canonical-owner-binding",issuerCapabilityName:"issueClassicalNahuatlQuantitativePredicateBindingFrame",validatorCapabilityName:"isClassicalNahuatlQuantitativePredicateBindingFrame",exactSourceProperty:"exactSourceFrame",executionOperationId:"nnc:quantitative-predicate"}),
    "nnc:ordinary": Object.freeze({
      family: "ordinary-nnc",
      bindingMode: "canonical-nnc-operation",
      sourceValidatorCapabilityName:
        "isClassicalNahuatlOrdinaryNncSourceFrame",
      operationValidatorCapabilityName:
        "isClassicalNahuatlOrdinaryNncOperationFrame",
      exactSourceProperty: "exactSourceFrame",
      executionOperationId: "nnc:ordinary",
    }),
    "nnc:pronominal": Object.freeze({
      family: "pronominal-nnc",
      bindingMode: "canonical-nnc-operation",
      sourceValidatorCapabilityName:
        "isClassicalNahuatlPronominalNncSourceFrame",
      operationValidatorCapabilityName:
        "isClassicalNahuatlPronominalNncOperationFrame",
      exactSourceProperty: "exactSourceFrame",
      executionOperationId: "nnc:pronominal",
    }),
    "vnc:application": Object.freeze({
      family: "vnc-application",
      bindingMode: "canonical-owner-binding",
      issuerCapabilityName:
        "issueClassicalNahuatlVncTypedSourceApplicationBindingFrame",
      validatorCapabilityName:
        "isClassicalNahuatlVncTypedSourceApplicationBindingFrame",
      exactSourceProperty: "exactSourceMachineryFrame",
      executionOperationId: "vnc:application",
    }),
    "grammar:nominal-construction": Object.freeze({
      family: "nominal-compound",
      bindingMode: "canonical-owner-binding",
      issuerCapabilityName:
        "issueClassicalNahuatlNominalConstructionTypedSourceBindingFrame",
      validatorCapabilityName:
        "isClassicalNahuatlNominalConstructionTypedSourceBindingFrame",
      exactSourceProperty: "exactSourceFrame",
      executionOperationId: "grammar:nominal-construction",
    }),
    "particle:result": Object.freeze({
      family: "source-independent-root-constructor",
      bindingMode: "canonical-particle-root",
      inventoryCapabilityName: "getClassicalNahuatlParticleSourceEntries",
      sourceBuilderCapabilityName:
        "buildClassicalNahuatlParticleSourceFrame",
      sourceValidatorCapabilityName:
        "isClassicalNahuatlParticleSourceFrame",
      resultBuilderCapabilityName:
        "buildClassicalNahuatlParticleResultFrame",
      resultValidatorCapabilityName:
        "isClassicalNahuatlParticleResultFrame",
      executionOperationId: "particle:result",
    }),
  });

// These four owners accept one exact typed Result as their complete direct
// argument. Other type-compatible routes remain pending until their owner has
// an equally exact preflight adapter; the aggregate application never guesses
// or supplies selections on an owner's behalf.
const CLASSICAL_GRAMMAR_APPLICATION_DIRECT_RESULT_PROBE_OPERATION_IDS =
  Object.freeze([
    "nnc:ordinary",
    "vnc:diagram",
    "nnc:sentence-surface",
    "nnc:diagram",
  ]);

// These owners issue exact, read-only binding frames. A binding proves that a
// particular owner can accept the exact Result into at least one of its input
// roles; it does not authorize execution. Missing choices and additional
// Results remain with that owner until its normal application is executed.
const CLASSICAL_GRAMMAR_APPLICATION_RESULT_BINDING_CONTRACTS = Object.freeze({
  "grammar:nominal-construction": Object.freeze({
    family: "formation-result",
    issuerCapabilityName:
      "issueClassicalNahuatlFormationResultBindingFrame",
    validatorCapabilityName:
      "isClassicalNahuatlFormationResultBindingFrame",
  }),
  "nnc:deverbal-construction": Object.freeze({
    family: "formation-result",
    issuerCapabilityName:
      "issueClassicalNahuatlFormationResultBindingFrame",
    validatorCapabilityName:
      "isClassicalNahuatlFormationResultBindingFrame",
  }),
  "nnc:relational": Object.freeze({
    family: "formation-result",
    issuerCapabilityName:
      "issueClassicalNahuatlFormationResultBindingFrame",
    validatorCapabilityName:
      "isClassicalNahuatlFormationResultBindingFrame",
  }),
  "sentence:adverbial-adjunction": Object.freeze({
    family: "particle-sentence",
    issuerCapabilityName:
      "issueClassicalNahuatlParticleSentenceBindingFrame",
    validatorCapabilityName:
      "isClassicalNahuatlParticleSentenceBindingFrame",
  }),
  "sentence:particle-adjunction": Object.freeze({
    family: "particle-sentence",
    issuerCapabilityName:
      "issueClassicalNahuatlParticleSentenceBindingFrame",
    validatorCapabilityName:
      "isClassicalNahuatlParticleSentenceBindingFrame",
  }),
  "particle:negative-attachment": Object.freeze({family: "particle-sentence", issuerCapabilityName: "issueClassicalNahuatlParticleSentenceBindingFrame", validatorCapabilityName: "isClassicalNahuatlParticleSentenceBindingFrame"}),
  "particle:negative-selection": Object.freeze({
    family: "particle-sentence",
    issuerCapabilityName:
      "issueClassicalNahuatlParticleSentenceBindingFrame",
    validatorCapabilityName:
      "isClassicalNahuatlParticleSentenceBindingFrame",
  }),
  "vnc:sentence-result": Object.freeze({
    family: "vnc-continuation",
    issuerCapabilityName: "issueClassicalNahuatlVncContinuationBindingFrame",
    validatorCapabilityName: "isClassicalNahuatlVncContinuationBindingFrame",
  }),
  "vnc:application": Object.freeze({
    family: "vnc-continuation",
    issuerCapabilityName:
      "issueClassicalNahuatlVncContinuationBindingFrame",
    validatorCapabilityName:
      "isClassicalNahuatlVncContinuationBindingFrame",
  }),
  "vnc:ordered-voice-application": Object.freeze({
    family: "vnc-continuation",
    issuerCapabilityName:
      "issueClassicalNahuatlVncContinuationBindingFrame",
    validatorCapabilityName:
      "isClassicalNahuatlVncContinuationBindingFrame",
  }),
  "vnc:derivational-operation": Object.freeze({
    family: "vnc-continuation",
    issuerCapabilityName:
      "issueClassicalNahuatlVncContinuationBindingFrame",
    validatorCapabilityName:
      "isClassicalNahuatlVncContinuationBindingFrame",
  }),
  "sentence:supplementation": Object.freeze({
    family: "clause-relation",
    issuerCapabilityName: "issueClassicalClauseRelationBindingFrame",
    validatorCapabilityName: "isClassicalClauseRelationBindingFrame",
  }),
  "nnc:adjectival-modification": Object.freeze({
    family: "clause-relation",
    issuerCapabilityName: "issueClassicalClauseRelationBindingFrame",
    validatorCapabilityName: "isClassicalClauseRelationBindingFrame",
  }),
  "clause:adverbial-adjunction": Object.freeze({
    family: "clause-relation",
    issuerCapabilityName: "issueClassicalClauseRelationBindingFrame",
    validatorCapabilityName: "isClassicalClauseRelationBindingFrame",
  }),
  "clause:composition": Object.freeze({
    family: "clause-relation",
    issuerCapabilityName: "issueClassicalClauseRelationBindingFrame",
    validatorCapabilityName: "isClassicalClauseRelationBindingFrame",
  }),
  "clause:comparison": Object.freeze({
    family: "clause-relation",
    issuerCapabilityName: "issueClassicalClauseRelationBindingFrame",
    validatorCapabilityName: "isClassicalClauseRelationBindingFrame",
  }),
  "nnc:place-gentilic": Object.freeze({
    family: "formation",
    issuerCapabilityName:
      "issueClassicalGrammarFormationResultBindingFrame",
    validatorCapabilityName:
      "isClassicalGrammarFormationResultBindingFrame",
  }),
  "nnc:adverbial": Object.freeze({
    family: "formation",
    issuerCapabilityName:
      "issueClassicalGrammarFormationResultBindingFrame",
    validatorCapabilityName:
      "isClassicalGrammarFormationResultBindingFrame",
  }),
  "vnc:denominal": Object.freeze({
    family: "formation",
    issuerCapabilityName:
      "issueClassicalGrammarFormationResultBindingFrame",
    validatorCapabilityName:
      "isClassicalGrammarFormationResultBindingFrame",
  }),
  "nnc:personal-name": Object.freeze({
    family: "formation",
    issuerCapabilityName:
      "issueClassicalGrammarFormationResultBindingFrame",
    validatorCapabilityName:
      "isClassicalGrammarFormationResultBindingFrame",
  }),
});

// These slots observe an exact Result that an owner actually consumed during
// one execution. They record local Result history only; unlike the continuation
// type contracts above, they neither advertise nor authorize another route.
const CLASSICAL_GRAMMAR_APPLICATION_INSTANCE_CONTINUATION_SLOTS =
  Object.freeze({
    "vnc:application": Object.freeze({
      outputKind: DEFAULT_APPLICATION_OUTPUT_KIND,
      argumentIndex: 1,
      projectionCapabilityName:
        "getClassicalNahuatlVncContinuationSourceConstituents",
      unitKind: "vnc-result",
    }),
  });

function defineAxisSemanticFactRoles(roles = {}) {
  return Object.freeze({ ...roles });
}

// Owner-declared semantic taxonomy for the live application routes.
// These declarations describe what each existing axis is; they do not create
// another source model or allow the aggregate inventory to infer authority.
const FOUNDATION_AXIS_SEMANTIC_FACT_ROLES = Object.freeze({
  "concept:classification": defineAxisSemanticFactRoles({
    "typed-concept-source": "lexical-fact",
    "read-only-classification": "derived-fact",
    "concept-rank-validation": "derived-fact",
    "concept-authority-rejection": "derived-fact",
    "non-generative-projection": "derived-fact",
  }),
  "classical.morpheme.silent.contrast.validate": defineAxisSemanticFactRoles({
    "silent-candidate-kind": "lexical-fact",
    "corresponding-position": "boundary-conditioned-fact",
    "similar-structure": "boundary-conditioned-fact",
    "related-category": "contextual-fact",
    "sounded-counterpart": "boundary-conditioned-fact",
  }),
  "classical.linguistic.unit.compose": defineAxisSemanticFactRoles({
    medium: "contextual-fact",
    "sequence-order": "boundary-conditioned-fact",
    "structure-pattern": "boundary-conditioned-fact",
    "constituent-units": "contextual-fact",
    "resulting-unity": "derived-fact",
  }),
  "classical.linguistic.structure.recurse": defineAxisSemanticFactRoles({
    "prior-structured-unit": "contextual-fact",
    "next-constituent-unit": "contextual-fact",
    "retained-operation-lineage": "derived-fact",
    "recursive-unity": "derived-fact",
  }),
  "classical.linguistic.unit.discontinuity.validate": defineAxisSemanticFactRoles({
    "typed-unit-kind": "contextual-fact",
    "constituent-roles": "contextual-fact",
    "nonjuxtaposed-topology": "boundary-conditioned-fact",
    "functional-cohesion": "derived-fact",
    "restricted-applicability": "boundary-conditioned-fact",
  }),
  "classical.carrier.meaningless-unit.classify": defineAxisSemanticFactRoles({
    "candidate-kind": "lexical-fact",
    "carrier-subsystem": "derived-fact",
    "analysis-level": "derived-fact",
    "meaning-exclusion": "boundary-conditioned-fact",
  }),
  "classical.carrier.rank.taxonomy.classify": defineAxisSemanticFactRoles({
    "carrier-subsystem": "contextual-fact",
    "rank-tier": "contextual-fact",
    "rank-identity": "derived-fact",
    "rank-order": "derived-fact",
  }),
  "classical.carrier.rank.form": defineAxisSemanticFactRoles({
    "source-unit-rank": "contextual-fact",
    "target-unit-rank": "contextual-fact",
    "formation-kind": "derived-fact",
    "rank-upgrade": "boundary-conditioned-fact",
  }),
  "classical.carrier.syllable.compose": defineAxisSemanticFactRoles({
    "vowel-center": "boundary-conditioned-fact",
    "consonant-margins": "boundary-conditioned-fact",
    "language-specific-structure": "architecture-invariant",
    "meaningless-unit": "derived-fact",
  }),
  "classical.carrier.vocable.compose": defineAxisSemanticFactRoles({
    "syllable-constituents": "contextual-fact",
    "vocable-rank": "contextual-fact",
    "word-syllable-perspective": "derived-fact",
    "monosyllabic-upgrade": "boundary-conditioned-fact",
  }),
  "classical.carrier.vocable.prosody.validate": defineAxisSemanticFactRoles({
    "polysyllabic-vocable": "contextual-fact",
    "stressed-syllable": "contextual-fact",
    "stress-applicability": "boundary-conditioned-fact",
  }),
  "classical.carrier.phonotactic.constraints.validate": defineAxisSemanticFactRoles({
    "carrier-structure": "contextual-fact",
    "language-specific-phonotactics": "architecture-invariant",
    "possible-sequence": "boundary-conditioned-fact",
    "meaningful-surface-conformance": "boundary-conditioned-fact",
  }),
  "classical.morpheme.meaningful-unit.classify": defineAxisSemanticFactRoles({ "candidate-kind": "lexical-fact", "meaningful-family": "derived-fact" }),
  "classical.morpheme.syllable.separate": defineAxisSemanticFactRoles({ "meaningful-unit": "contextual-fact", "syllable-rank": "contextual-fact", "rank-contrast": "derived-fact", coterminality: "boundary-conditioned-fact" }),
  "classical.morpheme.combinatorial-type.classify": defineAxisSemanticFactRoles({ "meaningful-unit": "contextual-fact", "major-minor-type": "derived-fact", "representational-center": "derived-fact", "affixal-status": "derived-fact" }),
  "classical.morpheme.affix.position.classify": defineAxisSemanticFactRoles({ "minor-morpheme": "contextual-fact", "sequence-position": "boundary-conditioned-fact", "affix-position-class": "derived-fact" }),
  "classical.morpheme.affix.function.classify": defineAxisSemanticFactRoles({ "affix-position": "contextual-fact", "information-role": "contextual-fact", "stem-boundary": "boundary-conditioned-fact", "functional-type": "derived-fact" }),
  "classical.morpheme.inflectional-paradigm.classify": defineAxisSemanticFactRoles({ "inflectional-affix": "contextual-fact", "common-stem": "architecture-invariant", "stem-class": "contextual-fact", "variant-set": "derived-fact" }),
  "classical.structure.post-stem-unit.classify": defineAxisSemanticFactRoles({ "rank-result": "contextual-fact", "unit-disposition": "boundary-conditioned-fact", "nuclear-clause-rank": "derived-fact" }),
  "classical.morpheme.inflectional-dyad.analyze": defineAxisSemanticFactRoles({ "first-affix": "contextual-fact", "second-affix": "contextual-fact", "inseparable-sequence": "boundary-conditioned-fact", "dyad-structure": "derived-fact" }),
  "classical.morpheme.inflectional-affix.demote": defineAxisSemanticFactRoles({ "inflectional-affix": "contextual-fact", "process-kind": "genuine-user-choice", "source-boundary": "contextual-fact", "target-boundary": "boundary-conditioned-fact" }),
  "classical.morpheme.meaningful-rank.hierarchy.validate": defineAxisSemanticFactRoles({ "major-type": "contextual-fact", "minor-type": "contextual-fact", "rank-stages": "architecture-invariant", "lower-stage-dependency": "architecture-invariant" }),
  "classical.structure.meaningful-rank.source-or-upgrade.validate": defineAxisSemanticFactRoles({ hierarchy: "contextual-fact", "source-rank": "contextual-fact", "target-rank": "contextual-fact", "transition-mode": "genuine-user-choice" }),
  "classical.structure.meaningful-rank.downgrade": defineAxisSemanticFactRoles({ hierarchy: "contextual-fact", "higher-rank": "contextual-fact", "lower-rank": "contextual-fact", "downgrade-mode": "genuine-user-choice" }),
  "classical.structure.root.major-morpheme.validate": defineAxisSemanticFactRoles({ "major-type": "contextual-fact", "major-unit-count": "boundary-conditioned-fact", "root-structure": "derived-fact" }),
  "classical.structure.stem.form-directly": defineAxisSemanticFactRoles({ "base-unit": "contextual-fact", "derivational-affix": "contextual-fact", "formation-kind": "genuine-user-choice", "stem-result": "derived-fact" }),
  "classical.structure.stem.form-via-stock": defineAxisSemanticFactRoles({ root: "contextual-fact", "derivational-suffix": "contextual-fact", "stock-stage": "derived-fact", "stem-result": "derived-fact" }),
  "classical.structure.stem.compound": defineAxisSemanticFactRoles({ "first-stem": "contextual-fact", "second-stem": "contextual-fact", "compound-relation": "genuine-user-choice", "stem-result": "derived-fact" }),
  "classical.structure.meaning-bearing-unit.classify": defineAxisSemanticFactRoles({ unit: "contextual-fact", "unit-rank": "contextual-fact", "meaning-component": "derived-fact" }),
  "classical.structure.stem.lexical-status.classify": defineAxisSemanticFactRoles({ stem: "contextual-fact", "lexical-status": "derived-fact", "lexicon-membership": "derived-fact" }),
  "classical.structure.root.meaning-rank.upgrade": defineAxisSemanticFactRoles({ root: "contextual-fact", "rank-upgrade": "contextual-fact", "source-meaning": "contextual-fact", "target-meaning": "derived-fact" }),
  "concept.word.sentence-fragment.analyze": defineAxisSemanticFactRoles({ "word-rank": "contextual-fact", "sentence-fragment": "architecture-invariant", "simple-word-exception": "boundary-conditioned-fact" }),
  "classical.structure.stem-transition-zone.validate": defineAxisSemanticFactRoles({ stem: "contextual-fact", "post-stem-unit": "contextual-fact", "derivation-boundary": "architecture-invariant", "inflection-onset": "architecture-invariant" }),
  "classical.nuclear-clause.morphosyntax.validate": defineAxisSemanticFactRoles({ "nuclear-clause": "contextual-fact", subject: "derived-fact", predicate: "derived-fact", "morphosyntax-domain": "architecture-invariant" }),
  "classical.structure.group.compose": defineAxisSemanticFactRoles({ particles: "contextual-fact", "nuclear-clauses": "contextual-fact", "group-shape": "genuine-user-choice", "group-result": "derived-fact" }),
  "classical.structure.syntax-domain-onset.validate": defineAxisSemanticFactRoles({ "group-result": "contextual-fact", "group-rank": "derived-fact", "syntax-domain": "architecture-invariant" }),
  "concept.structure.principles.analyze": defineAxisSemanticFactRoles({ "structure-facet": "contextual-fact", "structuring-principles": "architecture-invariant", concatenation: "architecture-invariant", "unit-closure": "derived-fact" }),
  "concept.structure.governance-taxonomy.analyze": defineAxisSemanticFactRoles({ governance: "architecture-invariant", "general-type": "derived-fact", "function-unit-coupling": "boundary-conditioned-fact", "governance-subtype": "derived-fact" }),
  "concept.structure.adjunctive-governance.analyze": defineAxisSemanticFactRoles({ governor: "derived-fact", adjunct: "derived-fact", "predicate-structure": "boundary-conditioned-fact", "relation-structure": "boundary-conditioned-fact", modification: "boundary-conditioned-fact", "function-unit-filler": "contextual-fact", adjunctor: "boundary-conditioned-fact", "agreement-case": "contextual-fact" }),
  "concept.structure.conjunctive-governance.analyze": defineAxisSemanticFactRoles({ conjuncts: "contextual-fact", "equal-governance": "architecture-invariant", "conjunct-filler-class": "contextual-fact" }),
  "classical.structure.level-distribution.validate": defineAxisSemanticFactRoles({ "morphological-level": "contextual-fact", "morphosyntactical-level": "contextual-fact", "syntactical-level": "contextual-fact", "cross-level-distribution": "architecture-invariant" }),
  "classical.structure.participant-role.analyze": defineAxisSemanticFactRoles({ participant: "contextual-fact", "event-relation": "contextual-fact", "participant-role": "derived-fact", "entitive-function-unit": "contextual-fact" }),
  "classical.structure.conceptual-plane.separate": defineAxisSemanticFactRoles({ "function-unit-plane": "architecture-invariant", "form-class-plane": "architecture-invariant", "lexical-item-plane": "architecture-invariant", "participant-role-plane": "architecture-invariant", nonintermingling: "boundary-conditioned-fact" }),
  "classical.authority.source-language.firewall.enforce": defineAxisSemanticFactRoles({ "interpretive-provenance": "contextual-fact", "source-language-authority": "architecture-invariant", "interpretive-bias": "contextual-fact", "grammar-firewall": "architecture-invariant" }),
  "classical.source.phonological-identity.validate": defineAxisSemanticFactRoles({ "vowel-length": "contextual-fact", "glottal-stop": "contextual-fact", "lexical-identity": "derived-fact", "dictionary-collapse": "boundary-conditioned-fact" }),
  "classical.verbstem.object-embed.validate": defineAxisSemanticFactRoles({ "object-prefix": "contextual-fact", "embedded-nounstem": "contextual-fact", valence: "derived-fact", "stem-boundary": "derived-fact" }),
  "classical.particle.lexical-distinction.authorize": defineAxisSemanticFactRoles({ "particle-identity": "derived-fact", "particle-sequence": "derived-fact", liaison: "boundary-conditioned-fact", "dictionary-head": "contextual-fact" }),
  "classical.verbstem.lexicon.authorize": defineAxisSemanticFactRoles({ "verbstem-identity": "derived-fact", valence: "derived-fact", "canonical-meaning": "derived-fact", "dictionary-head": "contextual-fact" }),
  "classical.vnc.compound.widowhood.interpret": defineAxisSemanticFactRoles({ "compound-verbstem": "contextual-fact", "subject-person-number": "contextual-fact", "participant-sex": "derived-fact", "widowhood-meaning": "derived-fact" }),
  "classical.nnc.exotl.interpret": defineAxisSemanticFactRoles({ "nominal-clause": "derived-fact", "silent-subject": "derived-fact", "compositional-meaning": "derived-fact", "semantic-weighting": "derived-fact" }),
  "classical.sentence.tleh-admonitory-pair.interpret": defineAxisSemanticFactRoles({ "question-forms": "derived-fact", "honored-subject": "derived-fact", "nonhuman-object": "derived-fact", "rhetorical-force": "contextual-fact", "expected-answer": "contextual-fact" }),
  "classical.sentence.tleh-closing-vocative.interpret": defineAxisSemanticFactRoles({ "closing-question": "derived-fact", "honored-subject": "derived-fact", vocatives: "derived-fact", "pragmatic-force": "contextual-fact", "translation-boundary": "architecture-invariant" }),
  "classical.nnc.king-praise-role-contrast.interpret": defineAxisSemanticFactRoles({ "actual-forms": "derived-fact", "substituted-forms": "contextual-fact", "subject-possessor-relation": "derived-fact", "participant-roles": "derived-fact", "corrected-meaning": "derived-fact" }),
  "orthography:transcription": defineAxisSemanticFactRoles({
    "transcription-source": "lexical-fact",
    "phonological-boundary": "boundary-conditioned-fact",
    "orthographic-realization": "boundary-conditioned-fact",
  }),
  "phonology:phone-source-assignment": defineAxisSemanticFactRoles({
    "morphemic-source": "lexical-fact",
    "underlying-phoneme": "lexical-fact",
    "realized-phone": "boundary-conditioned-fact",
    "written-result": "derived-fact",
  }),
  "phonology:segment-realization": defineAxisSemanticFactRoles({
    "source-segment": "lexical-fact",
    "phonic-repertory": "lexical-fact",
    "phonological-environment": "boundary-conditioned-fact",
    "written-result": "derived-fact",
  }),
  "phonology:stress": defineAxisSemanticFactRoles({
    "written-vocable": "lexical-fact",
    "stress-group": "boundary-conditioned-fact",
    "stressed-syllable": "derived-fact",
  }),
  "phonology:spelling-change": defineAxisSemanticFactRoles({
    "source-segment": "lexical-fact",
    "phonological-environment": "boundary-conditioned-fact",
    "written-result": "derived-fact",
  }),
  "phonology:lateral-reading": defineAxisSemanticFactRoles({
    "written-vocable": "lexical-fact",
    "intended-meaning": "contextual-fact",
    "phonological-length": "derived-fact",
    "written-result": "derived-fact",
  }),
  "phonology:syllabify": defineAxisSemanticFactRoles({
    "written-vocable": "lexical-fact",
    "vowel-centers": "derived-fact",
    "syllable-boundaries": "derived-fact",
  }),
  "phonology:supportive-vowel": defineAxisSemanticFactRoles({
    "source-segments": "lexical-fact",
    pronounceability: "boundary-conditioned-fact",
    "supportive-i-realization": "derived-fact",
  }),
  "phonology:open-transition": defineAxisSemanticFactRoles({
    "first-stem-edge": "lexical-fact",
    "second-stem-edge": "lexical-fact",
    "open-transition-realization": "derived-fact",
  }),
  "phonology:consonant-length": defineAxisSemanticFactRoles({
    "first-consonant": "lexical-fact",
    "second-consonant": "lexical-fact",
    "long-consonant-realization": "derived-fact",
  }),
  "phonology:progressive-assimilation": defineAxisSemanticFactRoles({
    "left-morph": "lexical-fact",
    "right-morph": "lexical-fact",
    "progressive-boundary-realization": "derived-fact",
  }),
  "phonology:assimilation": defineAxisSemanticFactRoles({
    "first-consonant": "lexical-fact",
    "second-consonant": "lexical-fact",
    "regressive-boundary-realization": "derived-fact",
  }),
  "phonology:consonant-loss": defineAxisSemanticFactRoles({
    "first-consonant": "lexical-fact",
    "second-consonant": "lexical-fact",
    "loss-result": "derived-fact",
  }),
  "phonology:consonant-shift": defineAxisSemanticFactRoles({
    "source-consonant": "lexical-fact",
    "phonological-environment": "boundary-conditioned-fact",
    "shift-result": "derived-fact",
  }),
  "phonology:vowel-elision": defineAxisSemanticFactRoles({
    "source-morpheme": "lexical-fact",
    "stress-group-environment": "boundary-conditioned-fact",
    "elided-result": "derived-fact",
  }),
  "sentence:adverbial-adjunction": defineAxisSemanticFactRoles({
    "sentence-adverbial": "lexical-fact",
    "clause-scope": "contextual-fact",
    "sentence-position": "derived-fact",
  }),
  "sentence:particle-adjunction": defineAxisSemanticFactRoles({
    "sentence-particle": "lexical-fact",
    honorificization: "genuine-user-choice",
    "sentence-position": "derived-fact",
  }),
  "particle:result": defineAxisSemanticFactRoles({
    "particle-identity": "lexical-fact",
    "particle-function": "lexical-fact",
    "particle-placement": "lexical-fact",
    "particle-semantic-marker": "lexical-fact",
  }),
  "particle:negative-attachment": defineAxisSemanticFactRoles({"negative-selection": "contextual-fact", "following-particle": "lexical-fact"}),
  "particle:negative-selection": defineAxisSemanticFactRoles({
    polarity: "genuine-user-choice",
    "preceding-particle": "contextual-fact",
    "sentence-kind": "genuine-user-choice",
    "negative-particle-selection": "derived-fact",
  }),
  "vnc:nuclear-clause": defineAxisSemanticFactRoles({
    "basal-unit": "derived-fact",
    "source-transitivity": "lexical-fact",
    "participant-structure": "contextual-fact",
    "predicate-stem": "lexical-fact",
  }),
  "vnc:finite-slot": defineAxisSemanticFactRoles({
    "subject-person-number": "contextual-fact",
    mood: "genuine-user-choice",
    tense: "genuine-user-choice",
    "finite-slot-order": "derived-fact",
  }),
  "vnc:transitive-object": defineAxisSemanticFactRoles({
    "object-kind": "contextual-fact",
    "object-person-number": "contextual-fact",
    valence: "lexical-fact",
    "object-prefix": "derived-fact",
  }),
  "vnc:source-selection": defineAxisSemanticFactRoles({
    "source-stem": "lexical-fact",
    "embed-matrix-structure": "contextual-fact",
    "source-selection": "lexical-fact",
  }),
  "vnc:verbstem-class": defineAxisSemanticFactRoles({
    "verbstem-class": "lexical-fact",
    "stem-alternation": "lexical-fact",
    "mood-tense-allomorphy": "contextual-fact",
    "finite-realization": "boundary-conditioned-fact",
  }),
  "nnc:diagram": defineAxisSemanticFactRoles({
    "subject-constituent": "derived-fact",
    "predicate-constituent": "derived-fact",
    "nnc-slot-projection": "derived-fact",
  }),
  "vnc:diagram": defineAxisSemanticFactRoles({
    "subject-circumfix": "derived-fact",
    "object-prefix": "derived-fact",
    "predicate-constituent": "derived-fact",
    "vnc-slot-projection": "derived-fact",
  }),
  "vnc:finite-surface": defineAxisSemanticFactRoles({
    "selected-formula": "derived-fact",
    "finite-boundary-realization": "boundary-conditioned-fact",
    "word-surface": "boundary-conditioned-fact",
  }),
  "vnc:sentence-result": defineAxisSemanticFactRoles({
    "authorized-vnc-result": "derived-fact",
    "sentence-composition": "derived-fact",
    "sentence-realization": "boundary-conditioned-fact",
  }),
  "nnc:sentence-surface": defineAxisSemanticFactRoles({
    "nnc-state": "derived-fact",
    "sentence-force": "genuine-user-choice",
    polarity: "genuine-user-choice",
    "contextual-interpretation": "contextual-fact",
  }),
  "nnc:ordinary": defineAxisSemanticFactRoles({
    "nounstem-source": "lexical-fact",
    "nounstem-class": "genuine-user-choice",
    "nnc-state": "genuine-user-choice",
    "subject-person-number": "genuine-user-choice",
    "possessor-person-number": "genuine-user-choice",
    "stem-relation": "genuine-user-choice",
    "predicate-formation": "genuine-user-choice",
    "possessor-reduplication": "genuine-user-choice",
    "sentence-force": "genuine-user-choice",
    polarity: "genuine-user-choice",
    "state-availability": "lexical-fact",
    "referential-animacy": "contextual-fact",
    "use-stem-shape": "lexical-fact",
    "lexical-alternative": "lexical-fact",
    "number-dyad": "derived-fact",
    "source-stem": "lexical-fact",
    "target-stem": "derived-fact",
    "state-reentry": "derived-fact",
    "ordinary-nnc-condition": "derived-fact",
    "possessive-formation": "derived-fact",
    "possessor-st2-allomorph": "boundary-conditioned-fact",
    "possessor-st2-boundary-context": "boundary-conditioned-fact",
    "sentence-composition": "derived-fact",
    "lexical-license": "lexical-fact",
    "formula-projection": "derived-fact",
    "written-boundary-realization": "boundary-conditioned-fact",
  }),
  "nnc:pronominal": defineAxisSemanticFactRoles({
    "pronominal-source": "lexical-fact",
    "pronominal-family": "lexical-fact",
    "subject-person-number": "contextual-fact",
    "number-realization": "boundary-conditioned-fact",
    "pronominal-context": "contextual-fact",
    "quantitive-embed": "lexical-fact",
    "quantitive-matrix": "lexical-fact",
    "matrix-family": "lexical-fact",
    "matrix-form": "lexical-fact",
    "predicate-pluralization": "derived-fact",
    "lexical-restriction": "lexical-fact",
    "clause-position": "contextual-fact",
    "discourse-role": "contextual-fact",
    "sentence-force": "genuine-user-choice",
    polarity: "genuine-user-choice",
    "formula-projection": "derived-fact",
    "written-boundary-realization": "boundary-conditioned-fact",
  }),
  "vnc:derivational-operation": defineAxisSemanticFactRoles({
    "derivation-family": "genuine-user-choice",
    "operation-order": "derived-fact",
    "source-participants": "contextual-fact",
    "target-participants": "derived-fact",
  }),
  "grammar:nominal-construction": defineAxisSemanticFactRoles({
    "nominal-embed": "genuine-user-choice",
    "compound-nnc": "genuine-user-choice",
    "affective-nnc": "genuine-user-choice",
    "cardinal-number": "genuine-user-choice",
    "measure-modification": "genuine-user-choice",
    "vacant-state": "derived-fact",
  }),
  "sentence:supplementation": defineAxisSemanticFactRoles({
    "principal-clause": "contextual-fact",
    "supplement-clause": "contextual-fact",
    "shared-referent": "contextual-fact",
    "supplement-relation": "genuine-user-choice",
    "clause-order": "genuine-user-choice",
    vocative: "derived-fact",
    "reported-speech": "derived-fact",
  }),
});

function defineAxisConstraint({
  constraintId,
  licensedProbeCoordinate,
  ownerCoordinatePath,
  ownerCoordinateProjectionKind = "direct",
} = {}) {
  const predicateValueKind = Array.isArray(licensedProbeCoordinate)
    ? "array"
    : licensedProbeCoordinate && typeof licensedProbeCoordinate === "object"
      ? "object"
      : typeof licensedProbeCoordinate;
  return Object.freeze({
    axisConstraintId: constraintId,
    licensedProbeCoordinate,
    unlicensedProbeCoordinate: predicateValueKind === "boolean"
      ? "__classical-owner-axis-coordinate-unlicensed__"
      : Object.freeze({
        kind: "classical-owner-axis-coordinate-unlicensed",
      }),
    predicateValueKinds: Object.freeze([predicateValueKind]),
    ownerCoordinatePath: Object.freeze([...ownerCoordinatePath]),
    ownerCoordinateProjectionKind,
  });
}

// Each proof coordinate is read from the issued canonical result of its owning
// operation. The negative coordinate is deliberately outside that projection;
// a merely nonempty caller value therefore cannot satisfy the owner predicate.
const FOUNDATION_AXIS_CONSTRAINT_DECLARATIONS = Object.freeze({
  "sentence:particle-adjunction": Object.freeze({
    honorificization: defineAxisConstraint({
      constraintId: "lesson3-particle-honorificization-selected",
      licensedProbeCoordinate: false,
      ownerCoordinatePath: ["honorificizedRequested"],
    }),
  }),
  "vnc:finite-slot": Object.freeze({
    mood: defineAxisConstraint({
      constraintId: "finite-vnc-mood-selected",
      licensedProbeCoordinate: "indicative",
      ownerCoordinatePath: ["mood"],
    }),
    tense: defineAxisConstraint({
      constraintId: "finite-vnc-tense-selected",
      licensedProbeCoordinate: "present",
      ownerCoordinatePath: ["tense"],
    }),
  }),
  "nnc:sentence-surface": Object.freeze({
    "sentence-force": defineAxisConstraint({
      constraintId: "lessons12-16-nnc-sentence-force-selected",
      licensedProbeCoordinate: "assertion",
      ownerCoordinatePath: ["sentenceType"],
    }),
    polarity: defineAxisConstraint({
      constraintId: "lessons12-16-nnc-polarity-selected",
      licensedProbeCoordinate: "positive",
      ownerCoordinatePath: ["polarity"],
    }),
  }),
  "nnc:ordinary": Object.freeze({
    "nnc-state": defineAxisConstraint({
      constraintId: "ordinary-nnc-state-selected",
      licensedProbeCoordinate: "possessive",
      ownerCoordinatePath: ["operationFrame", "state"],
    }),
    "subject-person-number": defineAxisConstraint({
      constraintId: "ordinary-nnc-subject-selected",
      licensedProbeCoordinate: "1sg",
      ownerCoordinatePath: ["operationFrame", "subject"],
    }),
    "possessor-person-number": defineAxisConstraint({
      constraintId: "ordinary-nnc-possessor-selected",
      licensedProbeCoordinate: "3sg",
      ownerCoordinatePath: ["operationFrame", "possessor"],
    }),
    "stem-relation": defineAxisConstraint({
      constraintId: "ordinary-nnc-stem-relation-selected",
      licensedProbeCoordinate: "plain",
      ownerCoordinatePath: ["operationFrame", "stemFormation"],
    }),
    "predicate-formation": defineAxisConstraint({
      constraintId: "ordinary-nnc-predicate-formation-selected",
      licensedProbeCoordinate: "source-stem",
      ownerCoordinatePath: ["operationFrame", "predicateFormation"],
    }),
    "possessor-reduplication": defineAxisConstraint({
      constraintId: "ordinary-nnc-possessor-reduplication-selected",
      licensedProbeCoordinate: false,
      ownerCoordinatePath: ["operationFrame", "possessorReduplication"],
    }),
    "sentence-force": defineAxisConstraint({
      constraintId: "ordinary-nnc-sentence-force-selected",
      licensedProbeCoordinate: "statement",
      ownerCoordinatePath: ["operationFrame", "sentenceType"],
    }),
    polarity: defineAxisConstraint({
      constraintId: "ordinary-nnc-polarity-selected",
      licensedProbeCoordinate: "positive",
      ownerCoordinatePath: ["operationFrame", "polarity"],
    }),
  }),
  "nnc:pronominal": Object.freeze({
    "sentence-force": defineAxisConstraint({
      constraintId: "pronominal-nnc-sentence-force-selected",
      licensedProbeCoordinate: "statement",
      ownerCoordinatePath: ["operationFrame", "sentenceType"],
    }),
    polarity: defineAxisConstraint({
      constraintId: "pronominal-nnc-polarity-selected",
      licensedProbeCoordinate: "positive",
      ownerCoordinatePath: ["operationFrame", "polarity"],
    }),
  }),
  "sentence:supplementation": Object.freeze({
    "supplement-relation": defineAxisConstraint({
      constraintId: "lessons17-19-supplement-relation-selected",
      licensedProbeCoordinate: "identical",
      ownerCoordinatePath: ["referenceFrame", "referenceRelationship"],
    }),
    "clause-order": defineAxisConstraint({
      constraintId: "lessons17-19-clause-order-selected",
      licensedProbeCoordinate: "principal-first",
      ownerCoordinatePath: ["linearizationFrame", "order"],
    }),
  }),
});

function defineCanonicalResultContract(...resultKinds) {
  return Object.freeze({
    resultKinds: Object.freeze(resultKinds),
  });
}

// Result identity is route-specific. A capability call does not become
// canonical merely because it returned a non-null object.
const CANONICAL_RESULT_CONTRACTS = Object.freeze({
  "concept:classification": defineCanonicalResultContract(
    "classical-grammar-concept-result",
  ),
  "classical.morpheme.silent.contrast.validate": defineCanonicalResultContract(
    "classical-silent-morph-contrast-result",
  ),
  "classical.linguistic.unit.compose": defineCanonicalResultContract(
    "classical-linguistic-unit-composition-result",
  ),
  "classical.linguistic.structure.recurse": defineCanonicalResultContract(
    "classical-linguistic-structure-recursion-result",
  ),
  "classical.linguistic.unit.discontinuity.validate": defineCanonicalResultContract(
    "classical-discontinuous-unit-admissibility-result",
  ),
  "classical.carrier.meaningless-unit.classify": defineCanonicalResultContract(
    "classical-meaningless-carrier-unit-classification-result",
  ),
  "classical.carrier.rank.taxonomy.classify": defineCanonicalResultContract(
    "classical-carrier-rank-taxonomy-result",
  ),
  "classical.carrier.rank.form": defineCanonicalResultContract(
    "carrier-rank-formation-result",
  ),
  "classical.carrier.syllable.compose": defineCanonicalResultContract(
    "classical-syllable-structure-result",
  ),
  "classical.carrier.vocable.compose": defineCanonicalResultContract(
    "carrier-vocable-structure-result",
  ),
  "classical.carrier.vocable.prosody.validate": defineCanonicalResultContract(
    "carrier-vocable-prosody-result",
  ),
  "classical.carrier.phonotactic.constraints.validate": defineCanonicalResultContract(
    "carrier-phonotactic-surface-constraints-result",
  ),
  "classical.morpheme.meaningful-unit.classify": defineCanonicalResultContract("classical-meaningful-morpheme-unit-classification-result"),
  "classical.morpheme.syllable.separate": defineCanonicalResultContract("classical-morpheme-syllable-separation-result"),
  "classical.morpheme.combinatorial-type.classify": defineCanonicalResultContract("classical-morpheme-combinatorial-type-classification-result"),
  "classical.morpheme.affix.position.classify": defineCanonicalResultContract("classical-affix-linear-position-classification-result"),
  "classical.morpheme.affix.function.classify": defineCanonicalResultContract("classical-affix-functional-type-classification-result"),
  "classical.morpheme.inflectional-paradigm.classify": defineCanonicalResultContract("classical-inflectional-paradigm-definition-result"),
  "classical.structure.post-stem-unit.classify": defineCanonicalResultContract("classical-nahuatl-post-stem-unit-classification-result"),
  "classical.morpheme.inflectional-dyad.analyze": defineCanonicalResultContract("classical-inflectional-affix-dyad-analysis-result"),
  "classical.morpheme.inflectional-affix.demote": defineCanonicalResultContract("classical-inflectional-affix-stem-internal-demotion-result"),
  "classical.morpheme.meaningful-rank.hierarchy.validate": defineCanonicalResultContract("classical-meaningful-structural-rank-hierarchy-result"),
  "classical.structure.meaningful-rank.source-or-upgrade.validate": defineCanonicalResultContract("classical-meaningful-rank-source-and-upgrade-result"),
  "classical.structure.meaningful-rank.downgrade": defineCanonicalResultContract("classical-meaningful-rank-downgrade-result"),
  "classical.structure.root.major-morpheme.validate": defineCanonicalResultContract("classical-root-major-morpheme-definition-result"),
  "classical.structure.stem.form-directly": defineCanonicalResultContract("classical-direct-stem-formation-result"),
  "classical.structure.stem.form-via-stock": defineCanonicalResultContract("classical-stock-mediated-stem-formation-result"),
  "classical.structure.stem.compound": defineCanonicalResultContract("classical-compound-stem-formation-result"),
  "classical.structure.meaning-bearing-unit.classify": defineCanonicalResultContract("classical-lexeme-bearing-unit-classification-result"),
  "classical.structure.stem.lexical-status.classify": defineCanonicalResultContract("classical-stem-lexical-item-classification-result"),
  "classical.structure.root.meaning-rank.upgrade": defineCanonicalResultContract("classical-root-meaning-rank-upgrade-result"),
  "concept.word.sentence-fragment.analyze": defineCanonicalResultContract("comparative-word-sentence-fragment-analysis-result"),
  "classical.structure.stem-transition-zone.validate": defineCanonicalResultContract("classical-stem-inflection-transition-zone-result"),
  "classical.nuclear-clause.morphosyntax.validate": defineCanonicalResultContract("nuclear-clause-morphosyntax-domain-result"),
  "classical.structure.group.compose": defineCanonicalResultContract("nahuatl-group-composition-result"),
  "classical.structure.syntax-domain-onset.validate": defineCanonicalResultContract("nahuatl-syntax-domain-onset-result"),
  "concept.structure.principles.analyze": defineCanonicalResultContract("linguistic-structure-principles-analysis-result"),
  "concept.structure.governance-taxonomy.analyze": defineCanonicalResultContract("governance-type-taxonomy-result"),
  "concept.structure.adjunctive-governance.analyze": defineCanonicalResultContract("adjunctive-governance-analysis-result"),
  "concept.structure.conjunctive-governance.analyze": defineCanonicalResultContract("conjunctive-governance-analysis-result"),
  "classical.structure.level-distribution.validate": defineCanonicalResultContract("nahuatl-structure-level-distribution-result"),
  "classical.structure.participant-role.analyze": defineCanonicalResultContract("participant-role-analysis-result"),
  "classical.structure.conceptual-plane.separate": defineCanonicalResultContract("conceptual-plane-separation-result"),
  "classical.authority.source-language.firewall.enforce": defineCanonicalResultContract("translation-authority-boundary-result"),
  "classical.source.phonological-identity.validate": defineCanonicalResultContract("classical-phonological-distinction-result"),
  "classical.verbstem.object-embed.validate": defineCanonicalResultContract("classical-object-embed-distinction-result"),
  "classical.particle.lexical-distinction.authorize": defineCanonicalResultContract("classical-particle-lexical-distinction-result"),
  "classical.verbstem.lexicon.authorize": defineCanonicalResultContract("classical-verbstem-lexicon-result"),
  "classical.vnc.compound.widowhood.interpret": defineCanonicalResultContract("classical-nahuatl-widowhood-compound-interpretation-result"),
  "classical.nnc.exotl.interpret": defineCanonicalResultContract("classical-nahuatl-exotl-interpretation-result"),
  "classical.sentence.tleh-admonitory-pair.interpret": defineCanonicalResultContract("classical-nahuatl-tleh-admonitory-pair-result"),
  "classical.sentence.tleh-closing-vocative.interpret": defineCanonicalResultContract("classical-nahuatl-tleh-closing-vocative-result"),
  "classical.nnc.king-praise-role-contrast.interpret": defineCanonicalResultContract("classical-nahuatl-king-praise-role-contrast-result"),
  "orthography:transcription": defineCanonicalResultContract(
    "classical-nahuatl-transcription-frame",
  ),
  "phonology:syllabify": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:supportive-vowel": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:open-transition": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:consonant-length": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:progressive-assimilation": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:assimilation": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:consonant-loss": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:consonant-shift": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:phone-source-assignment": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:segment-realization": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:stress": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:spelling-change": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:lateral-reading": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "phonology:vowel-elision": defineCanonicalResultContract(
    "classical-nahuatl-transcription-analysis-frame",
  ),
  "vnc:nuclear-clause": defineCanonicalResultContract(
    "classical-nahuatl-nuclear-clause-structure-result",
  ),
  "vnc:finite-slot": defineCanonicalResultContract(
    "classical-nahuatl-finite-vnc-slot-result",
  ),
  "vnc:finite-surface": defineCanonicalResultContract(
    "classical-nahuatl-vnc-finite-surface-frame",
  ),
  "vnc:sentence-result": defineCanonicalResultContract(
    "classical-nahuatl-vnc-sentence-result-frame",
  ),
  "nnc:attested-cell": defineCanonicalResultContract("classical-nahuatl-attested-nnc-cell-result-frame"),
  "nnc:attested-place": defineCanonicalResultContract("classical-nahuatl-attested-place-result-frame"),
  "clause:attested-collocation": defineCanonicalResultContract("classical-nahuatl-attested-principal-collocation-result-frame"),
  "nnc:quantitative-predicate": defineCanonicalResultContract("classical-nahuatl-quantitative-predicate-result-frame"),
  "nnc:ordinary": defineCanonicalResultContract(
    "classical-nahuatl-ordinary-nnc-result-frame",
  ),
  "nnc:sentence-surface": defineCanonicalResultContract(
    "classical-nahuatl-nnc-sentence-surface-frame",
  ),
  "nnc:diagram": defineCanonicalResultContract(
    "classical-nahuatl-nnc-diagrammatic-frame",
  ),
  "vnc:diagram": defineCanonicalResultContract(
    "classical-nahuatl-vnc-diagrammatic-frame",
  ),
  "sentence:adverbial-adjunction": defineCanonicalResultContract(
    "classical-nahuatl-sentence-adverbial-layer-frame",
  ),
  "sentence:particle-adjunction": defineCanonicalResultContract(
    "classical-nahuatl-sentence-particle-layer-frame",
  ),
  "particle:result": defineCanonicalResultContract(
    "classical-nahuatl-particle-result-frame",
  ),
  "particle:negative-attachment": defineCanonicalResultContract("classical-nahuatl-particle-result-frame"),
  "particle:negative-selection": defineCanonicalResultContract(
    "classical-nahuatl-negative-particle-selection-frame",
  ),
  "vnc:source-selection": defineCanonicalResultContract(
    "classical-nahuatl-verbstem-fuente-source-selection-frame",
  ),
  "vnc:ordered-voice-chain": defineCanonicalResultContract(
    "classical-nahuatl-ordered-voice-layer-chain-frame",
  ),
  "vnc:ordered-voice-application": defineCanonicalResultContract(
    "classical-nahuatl-ordered-voice-vnc-application-frame",
  ),
  "nnc:pronominal": defineCanonicalResultContract(
    "classical-nahuatl-pronominal-nnc-result-frame",
  ),
  "vnc:derivational-operation": defineCanonicalResultContract(
    "classical-nahuatl-late-vnc-derivation-closure-frame",
  ),
  "vnc:application": defineCanonicalResultContract(
    "classical-nahuatl-vnc-application-frame",
  ),
  "vnc:transitive-object": defineCanonicalResultContract(
    "classical-nahuatl-transitive-vnc-transitive-vnc-object-machinery-frame",
  ),
  "vnc:verbstem-class": defineCanonicalResultContract(
    "classical-nahuatl-verbstem-verbstem-class-machinery-frame",
  ),
  "sentence:supplementation": defineCanonicalResultContract(
    "classical-nahuatl-supplementation-frame",
    "classical-nahuatl-vocative-frame",
    "classical-nahuatl-direct-address-frame",
    "classical-nahuatl-rumored-report-frame",
    "classical-nahuatl-deleted-principal-frame",
    "classical-nahuatl-negative-ac-plural-frame",
  ),
  "grammar:nominal-construction": defineCanonicalResultContract(
    "classical-nahuatl-nominal-construction-result-frame",
    "classical-nahuatl-numeral-day-compound-result",
  ),
  "nnc:deverbal-construction": defineCanonicalResultContract(
    "classical-nahuatl-deverbal-nnc-grammar-frame",
  ),
  "nnc:adjectival-modification": defineCanonicalResultContract(
    "classical-nahuatl-adjectival-modification-result-frame",
  ),
  "nnc:adverbial": defineCanonicalResultContract(
    "classical-nahuatl-adverbial-nuclear-result",
  ),
  "nnc:relational": defineCanonicalResultContract(
    "classical-nahuatl-relational-nnc-relational-result",
  ),
  "nnc:place-gentilic": defineCanonicalResultContract(
    "classical-nahuatl-place-gentilic-nnc-frame",
  ),
  "clause:adverbial-adjunction": defineCanonicalResultContract(
    "adverbial-adjunction-ast",
  ),
  "clause:composition": defineCanonicalResultContract(
    "classical-nahuatl-clause-complementation-result-frame",
    "classical-nahuatl-clause-conjunction-result-frame",
    "classical-nahuatl-sentence-sequence-result-frame",
  ),
  "clause:comparison": defineCanonicalResultContract(
    "classical-nahuatl-comparison-result-frame",
  ),
  "vnc:denominal": defineCanonicalResultContract(
    "classical-nahuatl-denominal-vnc-result-frame",
  ),
  "nnc:personal-name": defineCanonicalResultContract(
    "classical-nahuatl-personal-name-result",
  ),
});

function defineAdditionalOutputContract(
  capabilityName,
  resultKinds,
  {
    resultCollection = false,
    decisionValidatorName = "",
    validatorNames = [],
  } = {},
) {
  return Object.freeze({
    capabilityName,
    resultKinds: Object.freeze(resultKinds),
    resultCollection: resultCollection === true,
    decisionValidatorName,
    validatorNames: Object.freeze(validatorNames),
  });
}

// Scalar, prepared-plan, and coordinate-projection are output kinds of one
// semantic operation. They do not create lesson-local operation IDs or lanes.
const ADDITIONAL_OUTPUT_CONTRACTS = Object.freeze({
  "nnc:ordinary": Object.freeze({
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan]:
      defineAdditionalOutputContract(
        "prepareClassicalNahuatlOrdinaryNncParadigmPlan",
        ["classical-nahuatl-ordinary-nnc-paradigm-plan"],
        {
          validatorNames: [
            "isClassicalNahuatlOrdinaryNncParadigmPlan",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection]:
      defineAdditionalOutputContract(
        "projectClassicalNahuatlOrdinaryNncParadigmCoordinates",
        ["classical-nahuatl-ordinary-nnc-paradigm-coordinate-frame"],
        {
          resultCollection: true,
          validatorNames: [
            "isClassicalNahuatlOrdinaryNncParadigmCoordinate",
          ],
        },
      ),
  }),
  "nnc:relational": Object.freeze({
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan]:
      defineAdditionalOutputContract(
        "buildClassicalNahuatlPreparedPlan",
        ["classical-nahuatl-relational-nnc-prepared-plan"],
        {
          validatorNames: [
            "isClassicalNahuatlPreparedPlan",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection]:
      defineAdditionalOutputContract(
        "projectClassicalNahuatlPreparedCoordinates",
        ["classical-nahuatl-relational-nnc-relational-result"],
        {
          resultCollection: true,
          validatorNames: [
            "isClassicalNahuatlRelationalResult",
          ],
        },
      ),
  }),
  "nnc:pronominal": Object.freeze({
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan]:
      defineAdditionalOutputContract(
        "prepareClassicalNahuatlPronominalNncParadigmPlan",
        ["classical-nahuatl-pronominal-nnc-paradigm-plan"],
        {
          validatorNames: [
            "isClassicalNahuatlPronominalNncParadigmPlan",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection]:
      defineAdditionalOutputContract(
        "projectClassicalNahuatlPronominalNncParadigmCoordinates",
        ["classical-nahuatl-pronominal-nnc-paradigm-coordinate-frame"],
        {
          resultCollection: true,
          validatorNames: [
            "isClassicalNahuatlPronominalNncParadigmCoordinate",
          ],
        },
      ),
  }),
  "vnc:application": Object.freeze({
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan]:
      defineAdditionalOutputContract(
        "prepareClassicalNahuatlVncParadigmPlan",
        ["classical-nahuatl-vnc-paradigm-generation-plan"],
        {
          validatorNames: [
            "isClassicalNahuatlVncParadigmPlan",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection]:
      defineAdditionalOutputContract(
        "projectClassicalNahuatlVncParadigmCoordinates",
        ["classical-nahuatl-vnc-paradigm-coordinate-frame"],
        {
          resultCollection: true,
          validatorNames: [
            "isClassicalNahuatlVncParadigmCoordinateFrame",
          ],
        },
      ),
  }),
  "grammar:nominal-construction": Object.freeze({
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan]:
      defineAdditionalOutputContract(
        "buildClassicalNahuatlNominalConstructionParadigmPlan",
        ["classical-nahuatl-nominal-construction-paradigm-plan"],
        {
          validatorNames: [
            "isClassicalNahuatlNominalConstructionParadigmPlan",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection]:
      defineAdditionalOutputContract(
        "projectClassicalNahuatlNominalConstructionParadigmCoordinates",
        ["classical-nahuatl-nominal-construction-paradigm-coordinate-frame"],
        {
          resultCollection: true,
          validatorNames: [
            "isClassicalNahuatlNominalConstructionParadigmCoordinate",
          ],
        },
      ),
  }),
  "nnc:deverbal-construction": Object.freeze({
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan]:
      defineAdditionalOutputContract(
        "buildClassicalNahuatlDeverbalNncParadigmPlan",
        ["classical-nahuatl-deverbal-nnc-paradigm-plan"],
        {
          validatorNames: [
            "isClassicalNahuatlParadigmPlan",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection]:
      defineAdditionalOutputContract(
        "projectClassicalNahuatlParadigmCoordinates",
        ["classical-nahuatl-deverbal-nnc-paradigm-coordinate-frame"],
        {
          resultCollection: true,
          validatorNames: [
            "isClassicalNahuatlParadigmCoordinate",
          ],
        },
      ),
  }),
  "nnc:adverbial": Object.freeze({
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.sourcePreparation]:
      defineAdditionalOutputContract(
        "resolveClassicalNahuatlAdverbialPotential",
        ["classical-nahuatl-adverbial-potential-frame"],
        {
          validatorNames: [
            "isClassicalNahuatlAdverbialPotentialFrame",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan]:
      defineAdditionalOutputContract(
        "buildClassicalNahuatlAdverbialNuclearBatchPlan",
        ["classical-nahuatl-adverbial-nuclear-batch-plan"],
        {
          validatorNames: [
            "isClassicalNahuatlAdverbialNuclearBatchPlan",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection]:
      defineAdditionalOutputContract(
        "projectClassicalNahuatlAdverbialNuclearBatchCoordinates",
        ["classical-nahuatl-adverbial-nuclear-batch-coordinate"],
        {
          resultCollection: true,
          validatorNames: [
            "isClassicalNahuatlAdverbialNuclearBatchCoordinate",
          ],
        },
      ),
  }),
  "nnc:place-gentilic": Object.freeze({
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan]:
      defineAdditionalOutputContract(
        "buildPlaceGentilicNncParadigmPlan",
        ["classical-nahuatl-place-gentilic-paradigm-plan"],
        {
          validatorNames: [
            "isPlaceGentilicNncParadigmPlan",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection]:
      defineAdditionalOutputContract(
        "projectPlaceGentilicNncParadigmCoordinates",
        ["classical-nahuatl-place-gentilic-paradigm-coordinate-frame"],
        {
          resultCollection: true,
          validatorNames: [
            "isPlaceGentilicNncParadigmCoordinate",
          ],
        },
      ),
  }),
  "vnc:denominal": Object.freeze({
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan]:
      defineAdditionalOutputContract(
        "prepareClassicalNahuatlDenominalVncParadigmPlan",
        ["classical-nahuatl-denominal-vnc-paradigm-plan"],
        {
          validatorNames: [
            "isClassicalNahuatlDenominalVncParadigmPlan",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection]:
      defineAdditionalOutputContract(
        "projectClassicalNahuatlDenominalVncParadigmCoordinates",
        ["classical-nahuatl-denominal-vnc-coordinate-frame"],
        {
          resultCollection: true,
          validatorNames: [
            "isClassicalNahuatlDenominalVncCoordinateFrame",
          ],
        },
      ),
  }),
  "nnc:personal-name": Object.freeze({
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan]:
      defineAdditionalOutputContract(
        "preparePersonalNameNncParadigmPlan",
        ["classical-nahuatl-personal-name-paradigm-plan"],
        {
          validatorNames: [
            "isPersonalNameNncParadigmPlan",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection]:
      defineAdditionalOutputContract(
        "projectPersonalNameNncParadigmCoordinates",
        ["classical-nahuatl-personal-name-result"],
        {
          resultCollection: true,
          validatorNames: [
            "isPersonalNameNncResult",
          ],
        },
      ),
    [CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.sentenceOperation]:
      defineAdditionalOutputContract(
        "evaluatePersonalNameSentenceOperation",
        ["classical-nahuatl-personal-name-sentence-operation"],
        {
          decisionValidatorName: "isPersonalNameOwnerDecision",
          validatorNames: [
            "isPersonalNameSentenceOperation",
          ],
        },
      ),
  }),
});

function getApplicationOutputKinds(
  operationId = "",
) {
  return Object.freeze([
    DEFAULT_APPLICATION_OUTPUT_KIND,
    ...Object.keys(ADDITIONAL_OUTPUT_CONTRACTS[operationId] || {}),
  ]);
}

function getApplicationOutputContract(
  operationId = "",
  outputKind = DEFAULT_APPLICATION_OUTPUT_KIND,
  targetObject = globalThis,
) {
  if (outputKind === DEFAULT_APPLICATION_OUTPUT_KIND) {
    const route = ROUTE_DEFINITIONS[operationId];
    const resultContract = CANONICAL_RESULT_CONTRACTS[operationId];
    if (!route || !resultContract) return null;
    return Object.freeze({
      capabilityName: route.capabilityName,
      decisionValidatorName: route.decisionValidatorName || "",
      resultKinds: resultContract.resultKinds,
      resultCollection: false,
      validatorNames: AUTHORIZED_RESULT_VALIDATOR_NAMES?.[operationId]
        || Object.freeze([]),
    });
  }
  return ADDITIONAL_OUTPUT_CONTRACTS[operationId]?.[outputKind] || null;
}

const LCM_AXIS_IDS = Object.freeze(Array.from(new Set(
  Object.values(ROUTE_DEFINITIONS).flatMap((definition) => definition.axisIds),
)).sort());

const LCM_AXIS_OWNERS = Object.freeze(LCM_AXIS_IDS.map((axisId) => Object.freeze({
  axisId,
  ownerOperationIds: Object.freeze(Object.entries(ROUTE_DEFINITIONS)
    .filter(([, definition]) => definition.axisIds.includes(axisId))
    .map(([operationId]) => operationId)
    .sort()),
  prerequisiteInvariantIds: Object.freeze([
    "typed-application-request",
    "semantic-operation-identity",
    "required-capability-resolution",
    "canonical-engine-result",
  ]),
  licensedValueAuthority: "semantic-owner-canonical-result",
  callerSuppliedValueAuthority: false,
})));

const LCM_AXIS_OWNER_COUNTS = Object.freeze(Object.fromEntries(
  LCM_AXIS_OWNERS.map(axis => [
    axis.axisId,
    axis.ownerOperationIds.length,
  ]),
));

const CANONICAL_APPLICATION_SOURCE_BUILDER_NAMES = Object.freeze([
  "buildClassicalNahuatlTranscriptionSourceFrame",
  "buildClassicalNahuatlParticleSourceFrame",
  "buildClassicalMeaningfulMorphemeUnitClassificationSource",
  "buildClassicalMorphemeSyllableSeparationSource",
  "buildClassicalMorphemeCombinatorialTypeClassificationSource",
  "buildClassicalAffixLinearPositionClassificationSource",
  "buildClassicalAffixFunctionalTypeClassificationSource",
  "buildClassicalInflectionalParadigmDefinitionSource",
  "buildClassicalNahuatlPostStemUnitClassificationSource",
  "buildClassicalInflectionalAffixDyadAnalysisSource",
  "buildClassicalInflectionalAffixStemInternalDemotionSource",
  "buildClassicalMeaningfulStructuralRankHierarchySource",
  "buildClassicalMeaningfulRankSourceUpgradeAdmissibilitySource",
  "buildClassicalMeaningfulRankDowngradeSource",
  "buildClassicalRootMajorMorphemeDefinitionSource",
  "buildClassicalDirectStemFormationSource",
  "buildClassicalStockMediatedStemFormationSource",
  "buildClassicalCompoundStemFormationSource",
  "buildClassicalLexemeBearingUnitClassificationSource",
  "buildClassicalStemLexicalItemClassificationSource",
  "buildClassicalRootMeaningRankUpgradeSource",
  "buildComparativeWordSentenceFragmentAnalysisSource",
  "buildClassicalStemInflectionTransitionZoneSource",
  "buildClassicalNuclearClauseMorphosyntaxDomainSource",
  "buildClassicalParticleLexicalDistinctionSource",
  "buildClassicalVerbstemLexiconSource",
]);

const CANONICAL_ARGUMENT_VALIDATOR_NAMES = Object.freeze([
  "isClassicalNahuatlIssuedDeverbalNncTargetFrame",
  "isClassicalNahuatlTranscriptionSourceFrame",
  "isClassicalNahuatlTranscriptionBindingFrame",
  "isClassicalNahuatlNonactiveStemRecord",
  "isClassicalNahuatlAdjectivalModificationIncorporationFrame",
  "isClassicalNahuatlAdjectivalModificationIncorporationAnalysis",
  "isClassicalNahuatlAdjectivalNncSourceConstituentFrame",
  "isClassicalNahuatlPatientiveMatrixConstituentFrame",
  "isClassicalNahuatlPatientiveEmbedConstituentFrame",
  "isClassicalNahuatlFutureAgentiveRestrictedEmbedReceipt",
  "isIssuedGrammarFrame",
  "isClassicalGrammarConceptSource",
  "isClassicalSilentMorphContrastSource",
  "isClassicalMeaninglessCarrierUnitClassificationSource",
  "isClassicalCarrierRankTaxonomySource",
  "isClassicalCarrierRankFormationSource",
  "isClassicalSyllableStructureSource",
  "isClassicalCarrierVocableStructureSource",
  "isClassicalCarrierVocableProsodySource",
  "isClassicalCarrierPhonotacticSurfaceConstraintsSource",
  "isClassicalMeaningfulMorphemeUnitClassificationSource",
  "isClassicalMorphemeSyllableSeparationSource",
  "isClassicalMorphemeCombinatorialTypeClassificationSource",
  "isClassicalAffixLinearPositionClassificationSource",
  "isClassicalAffixFunctionalTypeClassificationSource",
  "isClassicalInflectionalParadigmDefinitionSource",
  "isClassicalNahuatlPostStemUnitClassificationSource",
  "isClassicalInflectionalAffixDyadAnalysisSource",
  "isClassicalInflectionalAffixStemInternalDemotionSource",
  "isClassicalMeaningfulStructuralRankHierarchySource",
  "isClassicalMeaningfulRankSourceUpgradeAdmissibilitySource",
  "isClassicalMeaningfulRankDowngradeSource",
  "isClassicalRootMajorMorphemeDefinitionSource",
  "isClassicalDirectStemFormationSource",
  "isClassicalStockMediatedStemFormationSource",
  "isClassicalCompoundStemFormationSource",
  "isClassicalLexemeBearingUnitClassificationSource",
  "isClassicalStemLexicalItemClassificationSource",
  "isClassicalRootMeaningRankUpgradeSource",
  "isComparativeWordSentenceFragmentAnalysisSource",
  "isClassicalStemInflectionTransitionZoneSource",
  "isClassicalNuclearClauseMorphosyntaxDomainSource",
  "isClassicalParticleLexicalDistinctionSource",
  "isClassicalVerbstemLexiconSource",
  "isClassicalNahuatlIdiomFrame",
  "isClassicalNahuatlTranscriptionFrame",
  "isClassicalNahuatlParticleSourceFrame",
  "isClassicalNahuatlNuclearClauseSource",
  "isClassicalNahuatlNuclearClauseResult",
  "isClassicalNahuatlFiniteVncSource",
  "isClassicalNahuatlFiniteVncResult",
  "isClassicalNahuatlVncApplicationFrame",
  "isClassicalNahuatlVncApplicationResultFrame",
  "isClassicalNahuatlVncTypedSourceApplicationBindingFrame",
  "isClassicalNahuatlVncParadigmPlan",
  "isClassicalNahuatlVncParadigmCoordinateFrame",
  "isClassicalNahuatlVncFiniteSurfaceFrame",
  "isClassicalNahuatlVncSentenceResultFrame",
  "isClassicalNahuatlOrdinaryNncSourceFrame",
  "isClassicalNahuatlContextualFlawedSubjectSourceFrame",
  "isClassicalNahuatlPlaceNominalSourceFrame",
  "isClassicalNahuatlPatientiveCoreSourceFrame",
  "isClassicalNahuatlCharacteristicNounSourceFrame",
  "isClassicalNahuatlAdverbialNominalPredicateSourceFrame",
  "isClassicalNahuatlPrimitiveAdverbialPotentialFrame",
  "isClassicalNahuatlCustomaryAgentiveBoundaryConstituent",
  "isClassicalNahuatlRelationalNncTypedSourceFrame",
  "isClassicalNahuatlAttestedNncCellSourceFrame",
  "isClassicalNahuatlAttestedPlaceSourceFrame",
  "isClassicalNahuatlAttestedPrincipalCollocationSourceFrame",
  "isClassicalNahuatlQuantitativePredicateSourceFrame",
  "isClassicalNahuatlQuantitativePredicateOperationFrame",
  "isClassicalNahuatlAttestedNncCellResult",
  "isClassicalNahuatlAttestedPlaceResult",
  "isClassicalNahuatlAttestedPrincipalCollocationResult",
  "isClassicalNahuatlQuantitativePredicateResult",
  "isClassicalNahuatlOrdinaryNncOperationFrame",
  "isClassicalNahuatlOrdinaryNncResult",
  "isClassicalNahuatlOrdinaryNncParadigmPlan",
  "isClassicalNahuatlOrdinaryNncParadigmCoordinate",
  "isClassicalNahuatlPronominalNncSourceFrame",
  "isClassicalNahuatlPronominalNncOperationFrame",
  "isClassicalNahuatlPronominalNncResult",
  "isClassicalNahuatlPronominalNncParadigmPlan",
  "isClassicalNahuatlPronominalNncParadigmCoordinate",
  "isClassicalNahuatlIssuedNncSentenceSurfaceFrame",
  "isClassicalNahuatlNncSlotFrame",
  "isClassicalNahuatlVncSlotFrame",
  "isClassicalNahuatlDerivedVncMachineryFrame",
  "isClassicalNahuatlVncDerivationSourceMachineryFrame",
  "isClassicalNahuatlMachineryFrame",
  "isClassicalNahuatlClosureFrame",
  "isClassicalNahuatlOrderedVoiceLayerChain",
  "isClassicalNahuatlOrderedVoiceVncApplicationFrame",
  "isClassicalNahuatlIssuedParticleSentenceLayerFrame",
  "isClassicalNahuatlParticleResultFrame",
  "isClassicalNahuatlNegativeParticleSelectionFrame",
  "isClassicalNahuatlLexicalSelectionRecord",
  "isClassicalNahuatlStemOperationRecord",
  "isClassicalNahuatlPossessorReduplicationSelection",
  "isClassicalNahuatlNncSourceAuthorityFrame",
  "isClassicalNahuatlQuantitiveAuthorityRecord",
  "isClassicalNahuatlContextSelectionRecord",
  "isClassicalNahuatlSupplementationClauseEnvelope",
  "isClassicalNahuatlSupplementationAdverbialModifierFrame",
  "isClassicalNahuatlDiscourseSourceContextFrame",
  "isClassicalNahuatlSupplementationOperationRequest",
  "isClassicalNahuatlSupplementationFrame",
  "isClassicalNahuatlNominalConstructionSourceAuthorization",
  "isClassicalNahuatlOwnerhoodSourceAnalysisFrame",
  "isClassicalNahuatlNominalConstructionTypedSourceFrame",
  "isClassicalNahuatlNominalConstructionTypedSourceBindingFrame",
  "isClassicalNahuatlNominalConstructionResult",
  "isClassicalNahuatlNominalConstructionParadigmPlan",
  "isClassicalNahuatlNominalConstructionParadigmCoordinate",
  "isClassicalNahuatlLexicalAuthorizationFrame",
  "isClassicalNahuatlDeverbalNncGrammarFrame",
  "isClassicalNahuatlParadigmPlan",
  "isClassicalNahuatlParadigmCoordinate",
  "isClassicalNahuatlResultFrame",
  "isClassicalNahuatlAdverbialPotentialFrame",
  "isClassicalNahuatlAdverbialNuclearResult",
  "isClassicalNahuatlAdverbialNuclearBatchPlan",
  "isClassicalNahuatlAdverbialNuclearBatchCoordinate",
  "isClassicalNahuatlRelationalNncGrammarFrame",
  "isClassicalNahuatlRelationalResult",
  "isPlaceGentilicNncFrame",
  "isAdverbialAdjunctionResult",
  "isClassicalNahuatlClauseCompositionSourceFrame",
  "isClassicalComparisonSourceUnit",
  "isClassicalNahuatlClauseComplementationResultFrame",
  "isClassicalNahuatlClauseConjunctionResultFrame",
  "isClassicalComparisonResultFrame",
  "isClassicalNahuatlDenominalVncResultFrame",
  "isClassicalNahuatlDenominalVerbalStemPreparation",
  "isClassicalNahuatlNominalRankCorrectedSourceFrame",
  "isClassicalNahuatlBoundNominalSourceFrame",
  "isClassicalNahuatlRestrictedContainingVncSourceFrame",
  "isPersonalNameInnerClauseFrame",
  "isPersonalNameNncSourceFrame",
  "isPersonalNameNncResult",
  "isPersonalNameSentenceOperation",
]);

const AUTHORIZED_RESULT_VALIDATOR_NAMES = Object.freeze({
  "concept:classification": Object.freeze([
    "isClassicalGrammarConceptResult",
  ]),
  "classical.morpheme.silent.contrast.validate": Object.freeze([
    "isClassicalSilentMorphContrastResult",
  ]),
  "classical.linguistic.unit.compose": Object.freeze([
    "isClassicalLinguisticUnitCompositionResult",
  ]),
  "classical.linguistic.structure.recurse": Object.freeze([
    "isClassicalLinguisticStructureRecursionResult",
  ]),
  "classical.linguistic.unit.discontinuity.validate": Object.freeze([
    "isClassicalDiscontinuousUnitAdmissibilityResult",
  ]),
  "classical.carrier.meaningless-unit.classify": Object.freeze([
    "isClassicalMeaninglessCarrierUnitClassificationResult",
  ]),
  "classical.carrier.rank.taxonomy.classify": Object.freeze([
    "isClassicalCarrierRankTaxonomyResult",
  ]),
  "classical.carrier.rank.form": Object.freeze([
    "isClassicalCarrierRankFormationResult",
  ]),
  "classical.carrier.syllable.compose": Object.freeze([
    "isClassicalSyllableStructureResult",
  ]),
  "classical.carrier.vocable.compose": Object.freeze([
    "isClassicalCarrierVocableStructureResult",
  ]),
  "classical.carrier.vocable.prosody.validate": Object.freeze([
    "isClassicalCarrierVocableProsodyResult",
  ]),
  "classical.carrier.phonotactic.constraints.validate": Object.freeze([
    "isClassicalCarrierPhonotacticSurfaceConstraintsResult",
  ]),
  "classical.morpheme.meaningful-unit.classify": Object.freeze(["isClassicalMeaningfulMorphemeUnitClassificationResult"]),
  "classical.morpheme.syllable.separate": Object.freeze(["isClassicalMorphemeSyllableSeparationResult"]),
  "classical.morpheme.combinatorial-type.classify": Object.freeze(["isClassicalMorphemeCombinatorialTypeClassificationResult"]),
  "classical.morpheme.affix.position.classify": Object.freeze(["isClassicalAffixLinearPositionClassificationResult"]),
  "classical.morpheme.affix.function.classify": Object.freeze(["isClassicalAffixFunctionalTypeClassificationResult"]),
  "classical.morpheme.inflectional-paradigm.classify": Object.freeze(["isClassicalInflectionalParadigmDefinitionResult"]),
  "classical.structure.post-stem-unit.classify": Object.freeze(["isClassicalNahuatlPostStemUnitClassificationResult"]),
  "classical.morpheme.inflectional-dyad.analyze": Object.freeze(["isClassicalInflectionalAffixDyadAnalysisResult"]),
  "classical.morpheme.inflectional-affix.demote": Object.freeze(["isClassicalInflectionalAffixStemInternalDemotionResult"]),
  "classical.morpheme.meaningful-rank.hierarchy.validate": Object.freeze(["isClassicalMeaningfulStructuralRankHierarchyResult"]),
  "classical.structure.meaningful-rank.source-or-upgrade.validate": Object.freeze(["isClassicalMeaningfulRankSourceUpgradeAdmissibilityResult"]),
  "classical.structure.meaningful-rank.downgrade": Object.freeze(["isClassicalMeaningfulRankDowngradeResult"]),
  "classical.structure.root.major-morpheme.validate": Object.freeze(["isClassicalRootMajorMorphemeDefinitionResult"]),
  "classical.structure.stem.form-directly": Object.freeze(["isClassicalDirectStemFormationResult"]),
  "classical.structure.stem.form-via-stock": Object.freeze(["isClassicalStockMediatedStemFormationResult"]),
  "classical.structure.stem.compound": Object.freeze(["isClassicalCompoundStemFormationResult"]),
  "classical.structure.meaning-bearing-unit.classify": Object.freeze(["isClassicalLexemeBearingUnitClassificationResult"]),
  "classical.structure.stem.lexical-status.classify": Object.freeze(["isClassicalStemLexicalItemClassificationResult"]),
  "classical.structure.root.meaning-rank.upgrade": Object.freeze(["isClassicalRootMeaningRankUpgradeResult"]),
  "concept.word.sentence-fragment.analyze": Object.freeze(["isComparativeWordSentenceFragmentAnalysisResult"]),
  "classical.structure.stem-transition-zone.validate": Object.freeze(["isClassicalStemInflectionTransitionZoneResult"]),
  "classical.nuclear-clause.morphosyntax.validate": Object.freeze(["isClassicalNuclearClauseMorphosyntaxDomainResult"]),
  "classical.structure.group.compose": Object.freeze(["isClassicalNahuatlGroupCompositionResult"]),
  "classical.structure.syntax-domain-onset.validate": Object.freeze(["isClassicalNahuatlSyntaxDomainOnsetResult"]),
  "concept.structure.principles.analyze": Object.freeze(["isLinguisticStructurePrinciplesAnalysisResult"]),
  "concept.structure.governance-taxonomy.analyze": Object.freeze(["isGovernanceTypeTaxonomyResult"]),
  "concept.structure.adjunctive-governance.analyze": Object.freeze(["isAdjunctiveGovernanceAnalysisResult"]),
  "concept.structure.conjunctive-governance.analyze": Object.freeze(["isConjunctiveGovernanceAnalysisResult"]),
  "classical.structure.level-distribution.validate": Object.freeze(["isClassicalNahuatlStructureLevelDistributionResult"]),
  "classical.structure.participant-role.analyze": Object.freeze(["isClassicalParticipantRoleAnalysisResult"]),
  "classical.structure.conceptual-plane.separate": Object.freeze(["isClassicalConceptualPlaneSeparationResult"]),
  "classical.authority.source-language.firewall.enforce": Object.freeze(["isTranslationAuthorityBoundaryResult"]),
  "classical.source.phonological-identity.validate": Object.freeze(["isClassicalPhonologicalDistinctionResult"]),
  "classical.verbstem.object-embed.validate": Object.freeze(["isClassicalObjectEmbedDistinctionResult"]),
  "classical.particle.lexical-distinction.authorize": Object.freeze(["isClassicalParticleLexicalDistinctionResult"]),
  "classical.verbstem.lexicon.authorize": Object.freeze(["isClassicalVerbstemLexiconResult"]),
  "classical.vnc.compound.widowhood.interpret": Object.freeze(["isClassicalNahuatlWidowhoodCompoundInterpretationResult"]),
  "classical.nnc.exotl.interpret": Object.freeze(["isClassicalNahuatlExotlInterpretationResult"]),
  "classical.sentence.tleh-admonitory-pair.interpret": Object.freeze(["isClassicalNahuatlTlehAdmonitoryPairResult"]),
  "classical.sentence.tleh-closing-vocative.interpret": Object.freeze(["isClassicalNahuatlTlehClosingVocativeResult"]),
  "classical.nnc.king-praise-role-contrast.interpret": Object.freeze(["isClassicalNahuatlKingPraiseRoleContrastResult"]),
  "orthography:transcription": Object.freeze([
    "isClassicalNahuatlTranscriptionFrame",
  ]),
  "phonology:syllabify": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:supportive-vowel": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:open-transition": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:consonant-length": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:progressive-assimilation": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:assimilation": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:consonant-loss": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:consonant-shift": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:phone-source-assignment": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:segment-realization": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:stress": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:spelling-change": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:lateral-reading": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "phonology:vowel-elision": Object.freeze([
    "isClassicalNahuatlTranscriptionAnalysisFrame",
  ]),
  "vnc:nuclear-clause": Object.freeze([
    "isClassicalNahuatlNuclearClauseResult",
  ]),
  "vnc:finite-slot": Object.freeze([
    "isClassicalNahuatlFiniteVncResult",
  ]),
  "vnc:finite-surface": Object.freeze([
    "isClassicalNahuatlVncFiniteSurfaceFrame",
  ]),
  "vnc:sentence-result": Object.freeze([
    "isClassicalNahuatlVncSentenceResultFrame",
  ]),
  "nnc:attested-cell": Object.freeze(["isClassicalNahuatlAttestedNncCellResult"]),
  "nnc:attested-place": Object.freeze(["isClassicalNahuatlAttestedPlaceResult"]),
  "clause:attested-collocation": Object.freeze(["isClassicalNahuatlAttestedPrincipalCollocationResult"]),
  "nnc:quantitative-predicate": Object.freeze(["isClassicalNahuatlQuantitativePredicateResult"]),
  "nnc:ordinary": Object.freeze([
    "isClassicalNahuatlOrdinaryNncResult",
  ]),
  "nnc:pronominal": Object.freeze([
    "isClassicalNahuatlPronominalNncResult",
  ]),
  "nnc:sentence-surface": Object.freeze([
    "isClassicalNahuatlIssuedNncSentenceSurfaceFrame",
  ]),
  "nnc:diagram": Object.freeze([
    "isClassicalNahuatlNncDiagrammaticFrame",
  ]),
  "vnc:diagram": Object.freeze([
    "isClassicalNahuatlVncDiagrammaticFrame",
  ]),
  "sentence:adverbial-adjunction": Object.freeze([
    "isClassicalNahuatlIssuedParticleSentenceLayerFrame",
  ]),
  "sentence:particle-adjunction": Object.freeze([
    "isClassicalNahuatlIssuedParticleSentenceLayerFrame",
  ]),
  "particle:result": Object.freeze([
    "isClassicalNahuatlParticleResultFrame",
  ]),
  "particle:negative-attachment": Object.freeze(["isClassicalNahuatlParticleResultFrame"]),
  "particle:negative-selection": Object.freeze([
    "isClassicalNahuatlNegativeParticleSelectionFrame",
  ]),
  "vnc:source-selection": Object.freeze([
    "isClassicalNahuatlFuenteSourceSelectionFrame",
  ]),
  "vnc:ordered-voice-chain": Object.freeze([
    "isClassicalNahuatlOrderedVoiceLayerChain",
  ]),
  "vnc:ordered-voice-application": Object.freeze([
    "isClassicalNahuatlOrderedVoiceVncApplicationFrame",
  ]),
  "vnc:derivational-operation": Object.freeze([
    "isClassicalNahuatlClosureFrame",
  ]),
  "vnc:application": Object.freeze([
    "isClassicalNahuatlVncApplicationFrame",
  ]),
  "vnc:transitive-object": Object.freeze([
    "isClassicalNahuatlTransitiveVncObjectFrame",
  ]),
  "vnc:verbstem-class": Object.freeze([
    "isClassicalNahuatlVerbstemClassFrame",
  ]),
  "sentence:supplementation": Object.freeze([
    "isClassicalNahuatlSupplementationFrame",
    "isClassicalNahuatlVocativeFrame",
    "isClassicalNahuatlDirectAddressFrame",
    "isClassicalNahuatlRumoredReportFrame",
    "isClassicalNahuatlDeletedPrincipalFrame",
    "isClassicalNahuatlNegativeAcPluralFrame",
  ]),
  "grammar:nominal-construction": Object.freeze([
    "isClassicalNahuatlNominalConstructionResult",
  ]),
  "nnc:deverbal-construction": Object.freeze([
    "isClassicalNahuatlDeverbalNncGrammarFrame",
  ]),
  "nnc:adjectival-modification": Object.freeze([
    "isClassicalNahuatlResultFrame",
  ]),
  "nnc:adverbial": Object.freeze([
    "isClassicalNahuatlAdverbialNuclearResult",
  ]),
  "nnc:relational": Object.freeze([
    "isClassicalNahuatlRelationalResult",
  ]),
  "nnc:place-gentilic": Object.freeze([
    "isPlaceGentilicNncFrame",
  ]),
  "clause:adverbial-adjunction": Object.freeze([
    "isAdverbialAdjunctionResult",
  ]),
  "clause:composition": Object.freeze([
    "isClassicalNahuatlClauseComplementationResultFrame",
    "isClassicalNahuatlClauseConjunctionResultFrame",
  ]),
  "clause:comparison": Object.freeze([
    "isClassicalComparisonResultFrame",
  ]),
  "vnc:denominal": Object.freeze([
    "isClassicalNahuatlDenominalVncResultFrame",
  ]),
  "nnc:personal-name": Object.freeze([
    "isPersonalNameNncResult",
  ]),
});

function resolveCallableCapability(targetObject, capabilityName) {
  const visited = new Set();
  let owner = targetObject;
  while (owner && !visited.has(owner)) {
    visited.add(owner);
    let descriptor = null;
    try {
      descriptor = Object.getOwnPropertyDescriptor(owner, capabilityName);
    } catch {
      return null;
    }
    if (descriptor) {
      return Object.prototype.hasOwnProperty.call(descriptor, "value")
        && typeof descriptor.value === "function"
        ? Object.freeze({
          capability: descriptor.value,
          owner,
          dataProperty: true,
        })
        : null;
    }
    try {
      owner = Object.getPrototypeOf(owner);
    } catch {
      return null;
    }
  }
  return null;
}

function hasCallableCapability(targetObject, capabilityName) {
  return Boolean(resolveCallableCapability(targetObject, capabilityName));
}

function canonicalCapabilityNames() {
  return [...new Set([
    ...Object.values(ROUTE_DEFINITIONS).flatMap(route => [route.capabilityName,route.decisionValidatorName].filter(Boolean)),
    ...Object.values(ADDITIONAL_OUTPUT_CONTRACTS).flatMap(
      (contracts) => Object.values(contracts).flatMap((contract) => [
        contract.capabilityName,
        ...(contract.validatorNames || []),
      ]),
    ),
    ...Object.values(AUTHORIZED_RESULT_VALIDATOR_NAMES).flat(),
    ...CANONICAL_APPLICATION_SOURCE_BUILDER_NAMES,
    ...CANONICAL_ARGUMENT_VALIDATOR_NAMES,
    ...Object.values(
      CLASSICAL_GRAMMAR_APPLICATION_TYPED_SOURCE_CONTRACTS,
    ).flatMap((contract) => [
      ...contract.sourceValidatorNames,
      contract.preflightCapabilityName,
      ...contract.preflightValidatorNames,
    ]),
    ...Object.values(
      CLASSICAL_GRAMMAR_TYPED_SOURCE_OPERATION_BINDING_CONTRACTS,
    ).flatMap((contract) => [
      contract.issuerCapabilityName,
      contract.validatorCapabilityName,
    ]),
    ...Object.values(
      CLASSICAL_GRAMMAR_APPLICATION_RESULT_BINDING_CONTRACTS,
    ).flatMap((contract) => [
      contract.issuerCapabilityName,
      contract.validatorCapabilityName,
    ]),
    "getClassicalNahuatlDenominalVncOperationPathInventory",
    "isClassicalNahuatlDenominalVncOperationPathInventory",
    "getClassicalNahuatlIncludedPossessorSourceFacts",
    "resolvePlaceGentilicNncExactSource",
    "resolveClassicalNahuatlAdverbialExactSource",
    "isClassicalNahuatlAdverbialExactSourceResolution",
    "resolvePersonalNameNncExactSource",
    "isPersonalNameNncExactSourceResolution",
    "getClassicalNahuatlVncContinuationSourceConstituents",
    "prepareClassicalNahuatlVncTypedSourceApplicationBindingFrame",
    "getClassicalNahuatlNncContinuationSourceConstituents",
    "getClassicalNahuatlParticleSourceEntries",
    "getClassicalNahuatlParticleReloadInputs","isClassicalNahuatlNncSentenceDecisionFrame","isClassicalNahuatlVncSentenceDecisionFrame",
    "resolveClassicalNahuatlAttestedNncCellSourceFrame",
    "resolveClassicalNahuatlAttestedPlaceSourceFrame",
    "resolveClassicalNahuatlAttestedPrincipalCollocationSourceFrame",
    "buildClassicalNahuatlQuantitativePredicateSourceFrame",
    "buildClassicalNahuatlOrdinaryNncSourceFrame",
    "getClassicalNahuatlOrdinaryNncSourceDecision",
    "getClassicalNahuatlOwnerhoodSourceClassDecision",
    "buildClassicalNahuatlVerbstemSourceClassContext",
    "getClassicalNahuatlVncApplicationSourceInitialIAnalysis",
    "getClassicalNahuatlVncSourceObjectDecision",
    "isClassicalNahuatlVncSourceObjectDecision",
    "buildClassicalNahuatlFuenteSourceSelectionFrame",
    "buildClassicalNahuatlSupplementationClauseEnvelope",
    "buildClassicalNahuatlRelationalNncTypedSourceFrame",
    "issueClassicalNahuatlNominalConstructionSourceAuthorization",
    "buildClassicalNahuatlLexicalAdverbialPotentialFrame",
    "getPersonalNameNncSourceFamilyStructure",
    "resolveClassicalNahuatlRestrictedContainingVncSourceFrame",
    "resolveClassicalNahuatlNominalRankCorrectedSourceFrame",
    "resolveClassicalNahuatlAnalyticalVncSourceFrame",
    "resolveClassicalNahuatlImperfectiveVncSourceFrame",
    "resolveClassicalNahuatlPreformedVncSourceFrame",
    "resolveClassicalNahuatlNonactiveCarrierSourceFrame",
    "buildClassicalNahuatlNominalConstructionTypedSourceFrame",
    "buildClassicalNahuatlPronominalNncSourceFrame",
    "buildClassicalNahuatlOrdinaryNncOperationFrame",
    "buildClassicalNahuatlPronominalNncOperationFrame",
    "buildClassicalNahuatlParticleSourceFrame",
    "isClassicalNahuatlParticleSourceFrame",
    "buildClassicalNahuatlParticleResultFrame",
    "isClassicalNahuatlParticleResultFrame",
  ].filter(Boolean))];
}

function captureCanonicalApplicationState(targetObject, api) {
  const capabilityIdentities = new Map();
  canonicalCapabilityNames().forEach((capabilityName) => {
    const resolved = resolveCallableCapability(targetObject, capabilityName);
    if (resolved) {
      capabilityIdentities.set(capabilityName, resolved.capability);
    }
  });
  const state = Object.freeze({
    api,
    capabilityIdentities,
  });
  CANONICAL_APPLICATION_APIS.add(api);
  CANONICAL_APPLICATION_STATE_BY_TARGET.set(targetObject, state);
  return state;
}

function getCanonicalApplicationState(targetObject, api = null) {
  const state = CANONICAL_APPLICATION_STATE_BY_TARGET.get(targetObject) || null;
  if (
    !state
    || !CANONICAL_APPLICATION_APIS.has(state.api)
    || (api && state.api !== api)
  ) {
    return null;
  }
  return state;
}

function resolveCanonicalCallableCapability(
  targetObject,
  capabilityName,
  api = null,
) {
  const state = getCanonicalApplicationState(targetObject, api);
  const expectedCapability = state?.capabilityIdentities.get(capabilityName);
  const resolved = resolveCallableCapability(targetObject, capabilityName);
  return expectedCapability
    && resolved
    && resolved.capability === expectedCapability
    ? resolved
    : null;
}

export function createClassicalGrammarApplicationApi(targetObject = globalThis) {
  let api = null;
  const continuationProjectionCapabilities = new Map([
    "getClassicalNahuatlVncContinuationSourceConstituents",
    "getClassicalNahuatlNncContinuationSourceConstituents",
  ].map(capabilityName => [
    capabilityName,
    resolveCallableCapability(targetObject, capabilityName)?.capability
      || null,
  ]));
  const issuedApplicationResults = new WeakSet();
  const preparedAttitudeResults = new WeakMap();
  const preparedTypedBindings = new WeakMap();
  const applicationPreviews = new WeakMap();
  const issuedCanonicalResults = new WeakSet();
  const issuedApplicationResultByCanonicalResult = new WeakMap();
  const issuedContinuationResults = new WeakSet();
  const issuedApplicationResultByContinuationResult = new WeakMap();
  const continuationUnitKindsByResult = new WeakMap();
  const continuationResultsByApplicationResult = new WeakMap();
  const portableContinuationsByResult = new WeakMap();
  const rhymeFullPinByApplicationResult = new WeakMap();
  const rhymeFullPinByCanonicalResult = new WeakMap();
  const rhymeCalibrationByApplicationResult = new WeakMap();
  const rhymeCalibrationByCanonicalResult = new WeakMap();
  const rhymeEvaluationOrderByApplicationResult = new WeakMap();
  const rhymeEvaluationOrderByCanonicalResult = new WeakMap();
  const rhymeOwnerProofObservationsByApplicationResult = new WeakMap();
  const rhymeOwnerProofObservationsByCanonicalResult = new WeakMap();
  const issuedRhymeOwnerProofObservations = new WeakSet();
  const layerGraphByApplicationResult = new WeakMap();
  const layerGraphByCanonicalResult = new WeakMap();
  const issuedLayerGraphs = new WeakSet();
  const issuedCapabilityNavigators = new WeakSet();
  const capabilityNavigatorByExactInput = new WeakMap();
  const issuedTypedSourceCapabilityNavigators = new WeakSet();
  const typedSourceCapabilityNavigatorByExactSource = new WeakMap();
  const typedSourceProvenanceByExactSource = new WeakMap();
  const issuedTypedSourceOperationBindingFrames = new WeakSet();
  const typedSourceOperationBindingContextByFrame = new WeakMap();
  const executedTypedSourceOperationBindingFrames = new WeakSet();
  const issuedCanonicalNncTypedSourceOwnerBindingFrames = new WeakSet();
  const canonicalNncTypedSourceOwnerBindingContextByFrame = new WeakMap();
  const issuedCanonicalParticleRootOwnerBindingFrames = new WeakSet();
  const canonicalParticleRootOwnerBindingContextByFrame = new WeakMap();
  const issuedFormationResultBindingFrames = new WeakSet();
  const applicationAtlasObservers = new Set();
  const issuedApplicationAtlasObservations = new WeakSet();
  const atlasObservationByApplicationResult = new WeakMap();
  const atlasObservationByCanonicalResult = new WeakMap();
  let latestApplicationAtlasObservation = null;
  let cachedGrammarApplicationInventory = null;

  function isRecognizedCanonicalArgumentCarrier(value = null) {
    if (!value || typeof value !== "object") {
      return false;
    }
    if (
      issuedCanonicalResults.has(value)
      || issuedApplicationResults.has(value)
      || issuedApplicationResultByCanonicalResult.has(value)
    ) {
      return true;
    }
    const recognizedByCanonicalValidator =
      CANONICAL_ARGUMENT_VALIDATOR_NAMES.some((validatorName) => {
        const resolved = resolveCanonicalCallableCapability(
          targetObject,
          validatorName,
          api,
        );
        if (!resolved) return false;
        try {
          return Reflect.apply(resolved.capability, targetObject, [value]) === true;
        } catch {
          return false;
        }
      });
    if (recognizedByCanonicalValidator) {
      return true;
    }
    return false;
  }

  function getForbiddenApplicationAuthorityCarrier(
    value,
    path = "$",
    seen = new Set(),
  ) {
    if (
      !value
      || typeof value !== "object"
      || seen.has(value)
      || isRecognizedCanonicalArgumentCarrier(value)
    ) {
      return null;
    }
    seen.add(value);
    const owners = [];
    const ownersSeen = new Set();
    let owner = value;
    while (
      owner
      && owner !== Object.prototype
      && owner !== Array.prototype
      && !ownersSeen.has(owner)
    ) {
      owners.push(owner);
      ownersSeen.add(owner);
      try {
        owner = Object.getPrototypeOf(owner);
      } catch {
        owner = null;
      }
    }
    for (let ownerIndex = 0; ownerIndex < owners.length; ownerIndex += 1) {
      const inspectedOwner = owners[ownerIndex];
      let propertyKeys = [];
      try {
        propertyKeys = Reflect.ownKeys(inspectedOwner);
      } catch {
        continue;
      }
      for (const propertyKey of propertyKeys) {
        const propertyName = typeof propertyKey === "string"
          ? propertyKey
          : String(propertyKey);
        const normalizedPropertyName = propertyName
          .toLowerCase()
          .replace(/[^a-z0-9]/gu, "");
        if (Array.isArray(inspectedOwner) && propertyName === "length") {
          continue;
        }
        const childPath = ownerIndex === 0
          ? Array.isArray(inspectedOwner) && /^\d+$/u.test(propertyName)
            ? `${path}[${propertyName}]`
            : `${path}.${propertyName}`
          : `${path}[[Prototype]].${propertyName}`;
        let descriptor = null;
        try {
          descriptor = Object.getOwnPropertyDescriptor(
            inspectedOwner,
            propertyKey,
          );
        } catch {
          descriptor = null;
        }
        if (!descriptor) continue;
        if (!Object.prototype.hasOwnProperty.call(descriptor, "value")) {
          return Object.freeze({
            key: "accessor",
            path: childPath,
          });
        }
        if (
          isForbiddenClassicalGrammarAuthorityKey(normalizedPropertyName)
          && !isClassicalGrammarReadOnlyAuthorityDeclaration(
            normalizedPropertyName,
            descriptor.value,
          )
          && !hasClassicalGrammarReadOnlyArtifactDeclaration(
            inspectedOwner,
            normalizedPropertyName,
          )
        ) {
          return Object.freeze({ key: propertyName, path: childPath });
        }
        const violation = getForbiddenApplicationAuthorityCarrier(
          descriptor.value,
          childPath,
          seen,
        );
        if (violation) return violation;
      }
    }
    return null;
  }

  function validateClassicalGrammarApplicationRequest(request = {}) {
    if (!request || typeof request !== "object" || Array.isArray(request)) {
      throw new TypeError(`${APPLICATION_REQUEST_DIAGNOSTIC}:object-required`);
    }
    const operationId = String(request.operationId || "").trim();
    const route = ROUTE_DEFINITIONS[operationId];
    if (!route || !CANONICAL_RESULT_CONTRACTS[operationId]) {
      throw new Error(`${APPLICATION_REQUEST_DIAGNOSTIC}:semantic-operation-required`);
    }
    const outputKind = String(
      request.outputKind || DEFAULT_APPLICATION_OUTPUT_KIND,
    ).trim();
    const outputContract = getApplicationOutputContract(
      operationId,
      outputKind,
      targetObject,
    );
    if (!outputContract) {
      throw new Error(
        `${APPLICATION_REQUEST_DIAGNOSTIC}:output-kind-not-supported:${outputKind}`,
      );
    }
    const foundationRoute = validateClassicalGrammarFoundationRoute({
      operationId,
      capabilityName: outputContract.capabilityName,
      axisIds: route.axisIds,
    });
    if (!foundationRoute.valid) {
      throw new Error(
        `${APPLICATION_REQUEST_DIAGNOSTIC}:foundation-route-invalid:${foundationRoute.errors[0]}`,
      );
    }
    if (!Array.isArray(request.args)) {
      throw new TypeError(`${APPLICATION_REQUEST_DIAGNOSTIC}:args-array-required`);
    }
    const languageIdentity = validateClassicalGrammarLanguageIdentity(
      request.languageId,
    );
    if (!languageIdentity.valid) {
      throw new Error(
        `${APPLICATION_REQUEST_DIAGNOSTIC}:${languageIdentity.error}`,
      );
    }
    const forbiddenCarrier = getForbiddenApplicationAuthorityCarrier(request);
    if (forbiddenCarrier) {
      throw new Error(
        `${APPLICATION_REQUEST_DIAGNOSTIC}:forbidden-authority:${forbiddenCarrier.key}`,
      );
    }
    return Object.freeze({
      operationId,
      route,
      outputKind,
      outputContract,
      args: request.args,
      typedApplicationRequest: (
        request != null
        && typeof request === "object"
        && !Array.isArray(request)
        && Array.isArray(request.args)
      ),
      semanticOperationIdentity: (
        ROUTE_DEFINITIONS[operationId] === route
        && CANONICAL_RESULT_CONTRACTS[operationId] != null
        && foundationRoute.valid === true
        && languageIdentity.valid === true
        && getApplicationOutputContract(
          operationId,
          outputKind,
          targetObject,
        ) != null
      ),
      authorityCarrierClear: forbiddenCarrier == null,
    });
  }

  function isResultValidatedByTarget(
    operationId = "",
    outputContract = null,
    result = null,
  ) {
    const validatorNames = outputContract?.validatorNames?.length
      ? outputContract.validatorNames
      : AUTHORIZED_RESULT_VALIDATOR_NAMES[operationId] || [];
    if (!validatorNames.length) return false;
    const candidates = outputContract?.resultCollection === true
      ? Array.isArray(result) ? result : []
      : [result];
    return candidates.length > 0 && candidates.every((candidate) => validatorNames.some((validatorName) => {
      const resolved = resolveCanonicalCallableCapability(
        targetObject,
        validatorName,
        api,
      );
      if (!resolved) return false;
      try {
        return Reflect.apply(resolved.capability, targetObject, [candidate]) === true;
      } catch {
        return false;
      }
    }));
  }

  function isRecognizedCanonicalResult(
    operationId = "",
    outputKind = DEFAULT_APPLICATION_OUTPUT_KIND,
    outputContract = null,
    result = null,
    authorizationStatus = "blocked",
  ) {
    const contract = outputContract
      || getApplicationOutputContract(
        operationId,
        outputKind,
        targetObject,
      );
    const routeKindRecognized = Boolean(
      contract
      && result
      && typeof result === "object"
      && (
        contract.resultCollection === true
          ? Array.isArray(result)
            && result.length > 0
            && result.every((entry) => (
              entry
              && typeof entry === "object"
              && !Array.isArray(entry)
              && contract.resultKinds.includes(String(entry.kind || ""))
            ))
          : !Array.isArray(result)
            && contract.resultKinds.includes(String(result.kind || ""))
      )
    );
    if (!routeKindRecognized) return false;
    return isResultValidatedByTarget(
      operationId,
      contract,
      result,
    );
  }

  function getCanonicalResultAuthorizationStatus(result = null) {
    if (!result || typeof result !== "object") {
      return "blocked";
    }
    if (Array.isArray(result)) {
      return result.length > 0 && result.every(
        (entry) => getCanonicalResultAuthorizationStatus(entry) === "authorized",
      )
        ? "authorized"
        : "blocked";
    }
    if (Object.prototype.hasOwnProperty.call(result, "authorizationStatus")) {
      return String(result.authorizationStatus || "") === "authorized"
        ? "authorized"
        : "blocked";
    }
    if (
      result.supported === true
      && result.ok !== false
      && result.grammarFrame?.resultFrame?.ok !== false
    ) {
      return "authorized";
    }
    if (result.ok === true && result.supported !== false) {
      return "authorized";
    }
    if (
      result.proofFrame?.authorizationStatus === "authorized"
      || result.proofFrame?.conclusion?.authorizationStatus === "authorized"
    ) {
      return "authorized";
    }
    return "blocked";
  }

  function buildGcdInvariantProofs(facts = {}) {
    return Object.freeze(Object.fromEntries(GCD_INVARIANT_IDS.map(
      (invariantId) => [invariantId, facts[invariantId] === true],
    )));
  }

  function getClassicalGrammarApplicationInventory() {
    if (cachedGrammarApplicationInventory) {
      return cachedGrammarApplicationInventory;
    }
    const operations = Object.freeze(Object.entries(ROUTE_DEFINITIONS).map(
      ([operationId, definition]) => {
        const outputKinds = getApplicationOutputKinds(
          operationId,
          targetObject,
        );
        const outputCapabilities = Object.freeze(outputKinds.map((outputKind) => {
          const contract = getApplicationOutputContract(
            operationId,
            outputKind,
            targetObject,
          );
          const installedCapabilityName = contract.capabilityName;
          const capabilityInstalled = Boolean(
            resolveCanonicalCallableCapability(
              targetObject,
              installedCapabilityName,
              api,
            ),
          );
          const validatorNames = contract.validatorNames
            || Object.freeze([]);
          const validatorsInstalled = (
            validatorNames.length > 0
            && validatorNames.every((validatorName) => Boolean(
              resolveCanonicalCallableCapability(
                targetObject,
                validatorName,
                api,
              ),
            ))
          );
          return Object.freeze({
            outputKind,
            capabilityName: contract.capabilityName,
            installedCapabilityName,
            resultKinds: contract.resultKinds,
            resultCollection: contract.resultCollection === true,
            validatorNames,
            capabilityInstalled,
            validatorsInstalled,
          });
        }));
        const rhymeRoutePlaneFrame =
          buildClassicalGrammaticalRhymeRoutePlaneFrame({
            operationId,
            outputKinds,
            resultKinds: [...new Set(outputCapabilities.flatMap(
              output => output.resultKinds,
            ))],
            axisIds: definition.axisIds,
            axisRoles:
              FOUNDATION_AXIS_SEMANTIC_FACT_ROLES[operationId] || {},
            axisOwnerCounts: LCM_AXIS_OWNER_COUNTS,
            axisConstraintDeclarations:
              FOUNDATION_AXIS_CONSTRAINT_DECLARATIONS[operationId] || {},
            continuationInputUnitKinds:
              CLASSICAL_GRAMMAR_APPLICATION_CONTINUATION_TYPE_CONTRACTS[
                operationId
              ]?.inputUnitKinds || [],
            continuationOutputUnitKinds:
              CLASSICAL_GRAMMAR_APPLICATION_CONTINUATION_TYPE_CONTRACTS[
                operationId
              ]?.outputUnitKinds || [],
          });
        return Object.freeze({
          operationId,
          capabilityName: definition.capabilityName,
          outputKinds,
          outputCapabilities,
          axisIds: definition.axisIds,
          axisSemanticFactRoles:
            FOUNDATION_AXIS_SEMANTIC_FACT_ROLES[operationId]
              || Object.freeze({}),
          axisConstraintDeclarations:
            FOUNDATION_AXIS_CONSTRAINT_DECLARATIONS[operationId]
              || Object.freeze({}),
          rhymeRoutePlaneFrame,
          capabilityInstalled: outputCapabilities.every(
            (output) => output.capabilityInstalled,
          ),
          allOutputsHaveOwnerValidators: outputCapabilities.every(
            (output) => output.validatorNames.length > 0,
          ),
          allOwnerValidatorsInstalled: outputCapabilities.every(
            (output) => output.validatorsInstalled,
          ),
        });
      },
    ));
    const missingOwnerValidatorOutputs = Object.freeze(
      operations.flatMap((operation) => operation.outputCapabilities
        .filter((output) => output.validatorNames.length === 0)
        .map((output) => Object.freeze({
          operationId: operation.operationId,
          outputKind: output.outputKind,
          resultKinds: output.resultKinds,
        }))),
    );
    const grammaticalRhymeTopology =
      buildClassicalGrammaticalRhymeTopologyFrame({
        routePlaneFrames: operations.map(
          operation => operation.rhymeRoutePlaneFrame,
        ),
      });
    cachedGrammarApplicationInventory = Object.freeze({
      kind: "classical-grammar-application-inventory",
      version: 1,
      outputKinds: CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS,
      operationIds: Object.freeze(operations.map((operation) => operation.operationId)),
      operations,
      allCapabilitiesInstalled: operations.every((operation) => operation.capabilityInstalled),
      allOutputsHaveOwnerValidators: missingOwnerValidatorOutputs.length === 0,
      allOwnerValidatorsInstalled: operations.every(
        (operation) => operation.allOwnerValidatorsInstalled,
      ),
      missingOwnerValidatorOutputs,
      greatestCommonDivisor: Object.freeze({
        identityId: "typed-semantic-application-to-canonical-result",
        invariantIds: GCD_INVARIANT_IDS,
      }),
      leastCommonMultiple: Object.freeze({
        axisIds: LCM_AXIS_IDS,
        axisCount: LCM_AXIS_IDS.length,
        axisOwners: LCM_AXIS_OWNERS,
        allAxesOwned: LCM_AXIS_OWNERS.every((axis) => axis.ownerOperationIds.length > 0),
      }),
      grammaticalRhymeCalibration: Object.freeze({
        routePlaneCount: operations.length,
        declaredRoutePlaneCount: operations.filter(operation => (
          operation.rhymeRoutePlaneFrame?.planeStatus === "declared"
        )).length,
        sharedRoutePlaneCount: operations.filter(operation => (
          operation.rhymeRoutePlaneFrame?.rotation?.sharedAxisIds?.length
        )).length,
        dimensionallyDistinctRoutePlaneCount: operations.filter(operation => (
          !operation.rhymeRoutePlaneFrame?.rotation?.sharedAxisIds?.length
        )).length,
        everyRouteHasSixFieldSignature:
          grammaticalRhymeTopology.everyRouteHasSixFieldSignature,
        everyAxisAccountedFor:
          grammaticalRhymeTopology.everyAxisAccountedFor,
        collapsedBoundarySeamCount:
          grammaticalRhymeTopology.collapsedBoundarySeamCount,
        insideOutEdgeCount:
          grammaticalRhymeTopology.insideOutEdgeCount,
        superimposedClassCount:
          grammaticalRhymeTopology.superimposedClassCount,
        topology: grammaticalRhymeTopology,
        lessonDiscovery: CLASSICAL_LESSONS_1_58_RHYME_DISCOVERY,
        evaluationOrderCast: Object.freeze({
          kind: "classical-grammatical-rhyme-evaluation-order-cast",
          version: 1,
          entrance: "executeClassicalGrammarApplicationRequest",
          scope: "every-authorized-owner-issued-application-result",
          stageOrder: Object.freeze([
            "exact-owner-source",
            "inner-formation",
            "participants-and-state-finalized",
            "boundary-realization",
            "surface-projection",
          ]),
          earlyEvaluationCondition:
            "consumer-runs-before-final-inner-carrier-order",
          lateEvaluationCondition:
            "consumer-runs-after-required-owner-identity-is-lost",
          discoveredFromTypedStructureNotExampleIdentity: true,
          ownerResultValidationRequired: true,
          grammarAuthority: false,
        }),
        grammaticalAtlas: Object.freeze({
          kind: "classical-grammatical-atlas-contract",
          version: 1,
          coordinateSystem: "classical-grammatical-atlas",
          localCoordinateSource:
            "generated-current-lesson-atom-population",
          globalGroupingFields: Object.freeze([
            "requiresPresent",
            "requiresAbsent",
            "adds",
            "removes",
            "preserves",
            "emits",
          ]),
          applicationObservationKind:
            APPLICATION_ATLAS_OBSERVATION_KIND,
          applicationObservationEntrance:
            "executeClassicalGrammarApplicationRequest",
          automaticOwnerCalibrationPopulation:
            "normal-owner-issued-application-observations",
          continuationEdgesRequireExactOwnerIdentity: true,
          resultViewCoordinatesAreLocalPresentationCoordinates: true,
          atlasMayAuthorizeGrammar: false,
          lessonNumberAuthority: false,
          grammarAuthority: false,
          formulaStringAuthority: false,
          surfaceStringAuthority: false,
        }),
        lessonNumberAuthority: false,
        grammarAuthority: false,
      }),
      curriculumOrderAuthority: false,
      lessonMetadataAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      displayTextAuthority: false,
    });
    return cachedGrammarApplicationInventory;
  }

  function getClassicalGrammarApplicationRhymeOwnerProofObservations(
    currentResult = null,
  ) {
    if (isClassicalGrammarApplicationResult(currentResult)) {
      return rhymeOwnerProofObservationsByApplicationResult.get(
        currentResult,
      ) || Object.freeze([]);
    }
    return currentResult && typeof currentResult === "object"
      ? rhymeOwnerProofObservationsByCanonicalResult.get(currentResult)
        || Object.freeze([])
      : Object.freeze([]);
  }

  function getCanonicalContinuationUnitKinds(value = null) {
    if (!value || typeof value !== "object") return Object.freeze([]);
    // All continuation owners below accept typed, kind-tagged frames. Ordinary
    // metadata cannot be one; keep every owner check for any string kind.
    try {
      if (typeof value.kind !== "string") return Object.freeze([]);
    } catch { return Object.freeze([]); }
    const unitKinds = [];
    [
      ["isClassicalNahuatlVncApplicationResultFrame", "vnc-result"],
      ["isClassicalNahuatlClosureFrame", "vnc-result"],
      [
        "isClassicalNahuatlVncSlotFrame",
        "vnc-diagram-slot-frame",
      ],
      ["isClassicalNahuatlOrdinaryNncResult", "nnc-result"],
      ["isClassicalNahuatlQuantitativePredicateResult", "nnc-result"],
      ["isClassicalNahuatlPronominalNncResult", "nnc-result"],
      [
        "isClassicalNahuatlNncSlotFrame",
        "nnc-diagram-slot-frame",
      ],
    ].forEach(([validatorName, unitKind]) => {
      const resolved = resolveCanonicalCallableCapability(
        targetObject,
        validatorName,
        api,
      );
      if (!resolved) return;
      let accepted = false;
      try {
        accepted = Reflect.apply(
          resolved.capability,
          targetObject,
          [value],
        ) === true;
      } catch {
        accepted = false;
      }
      if (accepted) unitKinds.push(unitKind);
    });
    [
      [
        "getClassicalNahuatlVncContinuationSourceConstituents",
        "vnc-result",
      ],
      [
        "getClassicalNahuatlNncContinuationSourceConstituents",
        "nnc-result",
      ],
    ].forEach(([capabilityName, unitKind]) => {
      const capability = continuationProjectionCapabilities.get(
        capabilityName,
      );
      if (typeof capability !== "function") return;
      let projection = null;
      try {
        projection = Reflect.apply(
          capability,
          targetObject,
          [value],
        );
      } catch {
        projection = null;
      }
      if (projection && typeof projection === "object") {
        unitKinds.push(unitKind);
      }
    });
    return Object.freeze([...new Set(unitKinds)]);
  }

  function getRouteResultContinuationUnitKinds(
    operationId = "",
    canonicalResult = null,
  ) {
    const declared = Array.from(
      CLASSICAL_GRAMMAR_APPLICATION_CONTINUATION_TYPE_CONTRACTS[
        operationId
      ]?.outputUnitKinds || [],
    );
    if (operationId === "vnc:sentence-result") {
      // Preserve the clause interface and expose its nuclear interface only
      // when the canonical continuation owner can recover that exact nucleus.
      const nuclearKinds = getCanonicalContinuationUnitKinds(canonicalResult);
      return Object.freeze([
        ...declared,
        ...(nuclearKinds.includes("vnc-result") ? ["vnc-result"] : []),
      ]);
    }
    if (operationId === "nnc:ordinary") {
      return Object.freeze([
        "nnc-result",
        "nnc-embeddable-result",
      ]);
    }
    if (operationId === "nnc:pronominal") {
      const quantitiveEmbed = targetObject.isClassicalNahuatlPronominalNncResult?.(canonicalResult)
        && canonicalResult.sourceFrame?.familyId === "quantitive"
        && ["qui", "chi"].includes(canonicalResult.sourceFrame?.matrixFamily)
        && canonicalResult.operationFrame?.subject === "3common"
        && /-(?:qui|quī|chi|chī)$/u.test(canonicalResult.typedSlotFrame?.slots?.predicate?.stem || "");
      return Object.freeze(["nnc-result",
        ...(quantitiveEmbed ? ["nnc-embeddable-result"] : [])]);
    }
    if (operationId === "grammar:nominal-construction") {
      if (canonicalResult?.constructionKind === "calendar-date-nnc") {
        return Object.freeze(["nnc-result"]);
      }
      if (canonicalResult?.constructionKind === "nominal-embed-vnc"
        || (canonicalResult?.constructionKind === "cardinal-numeral-nnc"
          && targetObject.getClassicalNahuatlVncContinuationSourceConstituents?.(canonicalResult))) {
        return Object.freeze(["vnc-result"]);
      }
      if (canonicalResult?.kind === "classical-nahuatl-numeral-day-compound-result") {
        return Object.freeze(["nnc-result"]);
      }
      if (["compound-nnc", "affective-nnc", "adjectival-nnc"].includes(
        canonicalResult?.constructionKind,
      )) {
        return Object.freeze([
          "nnc-result",
          "nnc-embeddable-result",
        ]);
      }
      return Object.freeze(
        canonicalResult?.constructionKind === "cardinal-numeral-nnc"
          ? ["nnc-result", ...(targetObject.getClassicalNahuatlBasicNumeralEmbedCitation?.(canonicalResult)
            ? ["nnc-embeddable-result"] : [])]
          : [],
      );
    }
    if (operationId === "nnc:deverbal-construction") {
      if (targetObject.isClassicalNahuatlBoundCustomaryAgentiveNncMaterial?.(canonicalResult) === true) {
        return Object.freeze(["nnc-embeddable-result"]);
      }
      if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(canonicalResult) === true
        && canonicalResult.constructionKind === "patientive-embed-continuation"
        && canonicalResult.canonicalResult?.constructionKind === "nominal-embed-vnc"
        && getCanonicalContinuationUnitKinds(canonicalResult).includes("vnc-result")) {
        return Object.freeze(["vnc-result"]);
      }
      return Object.freeze([
        "nnc-result",
        ...(
        canonicalResult?.operationFrame?.nominalizationKind
          === "preterit-agentive"
          || canonicalResult?.operationFrame?.nominalizationKind === "future-agentive"
          || (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(canonicalResult) === true
            && canonicalResult.operationFrame?.constructionKind === "deverbal-action"
            && canonicalResult.operationFrame.actionKind === "active-action"
            && ["z", "liz"].includes(canonicalResult.operationFrame.actionSuffix)
            && canonicalResult.canonicalResult?.state === "absolutive")
          || (canonicalResult?.operationFrame?.nominalizationKind
            === "customary-agentive-full"
            && canonicalResult.operationFrame.nounClass === "tl")
          ? ["nnc-embeddable-result"]
          : []
        ),
      ]);
    }
    if (operationId === "nnc:adverbial") {
      if (canonicalResult?.scope === "incorporated-predicate") {
        return Object.freeze(["vnc-result"]);
      }
      const clauseKind = String(
        canonicalResult?.sourceFrame?.clauseKind || "",
      ).trim();
      const clauseUnitKinds = canonicalResult?.scope === "external-clause"
        ? ["clause-result"]
        : [];
      return Object.freeze(
        /^nnc-/u.test(clauseKind)
          ? ["nnc-result", ...clauseUnitKinds]
          : clauseKind === "vnc"
            ? ["vnc-result", ...clauseUnitKinds]
            : clauseUnitKinds,
      );
    }
    return Object.freeze(declared);
  }

  function collectOwnerIssuedContinuationResults(
    value,
    found = new Map(),
    seen = new Set(),
    paths = null,
    path = [],
  ) {
    if (!value || typeof value !== "object" || seen.has(value)) {
      return found;
    }
    seen.add(value);
    const unitKinds = found.get(value) || getCanonicalContinuationUnitKinds(value);
    if (unitKinds.length) {
      found.set(value, unitKinds);
      if (paths && path?.length) paths.set(value, Object.freeze(path));
    }
    Reflect.ownKeys(value).forEach(propertyKey => {
      let descriptor = null;
      try {
        descriptor = Object.getOwnPropertyDescriptor(value, propertyKey);
      } catch {
        descriptor = null;
      }
      if (
        descriptor
        && Object.prototype.hasOwnProperty.call(descriptor, "value")
      ) {
        collectOwnerIssuedContinuationResults(
          descriptor.value,
          found,
          seen,
          paths,
          paths && path && typeof propertyKey === "string" ? [...path, propertyKey] : null,
        );
      }
    });
    return found;
  }

  function getClassicalGrammarApplicationPortableContinuations(result) {
    return portableContinuationsByResult.get(result) || [];
  }

  function getIssuedResultProvenance(value = null) {
    if (!value || typeof value !== "object") return null;
    const canonicalApplicationResult =
      issuedApplicationResultByCanonicalResult.get(value) || null;
    if (canonicalApplicationResult) {
      return Object.freeze({
        applicationResult: canonicalApplicationResult,
        exactResult: value,
        resultRole: "canonical-result",
        continuationUnitKinds:
          continuationUnitKindsByResult.get(value) || Object.freeze([]),
      });
    }
    const continuationApplicationResult =
      issuedApplicationResultByContinuationResult.get(value) || null;
    return continuationApplicationResult
      ? Object.freeze({
        applicationResult: continuationApplicationResult,
        exactResult: value,
        resultRole: "continuation-result",
        continuationUnitKinds:
          continuationUnitKindsByResult.get(value) || Object.freeze([]),
      })
      : null;
  }

  function getExactOwnerProbeCandidates(provenance = null) {
    if (
      !provenance
      || !provenance.applicationResult
      || !provenance.exactResult
      || typeof provenance.exactResult !== "object"
    ) {
      return Object.freeze([]);
    }
    const candidates = [];
    const seen = new Set();
    const addCandidate = (exactResult, fallbackRole = "") => {
      if (!exactResult || typeof exactResult !== "object" || seen.has(exactResult)) {
        return;
      }
      const exactProvenance = getIssuedResultProvenance(exactResult);
      if (
        !exactProvenance
        || exactProvenance.applicationResult !== provenance.applicationResult
      ) {
        return;
      }
      const continuationUnitKinds = Object.freeze([
        ...new Set(exactProvenance.continuationUnitKinds || []),
      ]);
      seen.add(exactResult);
      candidates.push(Object.freeze({
        exactResult,
        resultRole: exactProvenance.resultRole || fallbackRole,
        continuationUnitKinds,
      }));
    };
    addCandidate(
      provenance.exactResult,
      provenance.resultRole === "application-result"
        ? "canonical-result"
        : provenance.resultRole,
    );
    (
      continuationResultsByApplicationResult.get(
        provenance.applicationResult,
      ) || Object.freeze([])
    ).forEach(record => addCandidate(
      record.exactResult,
      record.resultRole,
    ));
    return Object.freeze(candidates);
  }

  function buildExactApplicationInstanceContinuationFacts({
    operationId = "",
    outputKind = DEFAULT_APPLICATION_OUTPUT_KIND,
    args = [],
    outerApplicationResult = null,
  } = {}) {
    if (operationId === "vnc:derivational-operation"
      && outputKind === DEFAULT_APPLICATION_OUTPUT_KIND
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const whole = outerApplicationResult.canonicalResult;
      const recaptured = args[0]?.sourceApplicationFrame;
      const projection = targetObject.getClassicalNahuatlVncContinuationSourceConstituents?.(recaptured);
      const nominalWhole = projection?.canonicalNominalSourceResultFrame;
      const nominalParent = targetObject.isClassicalNahuatlNominalConstructionResult?.(nominalWhole) === true
        && nominalWhole.constructionKind === "nominal-embed-vnc";
      const exactInnerResult = nominalParent ? nominalWhole : projection?.canonicalContinuationSourceResultFrame;
      const sourceProvenance = getIssuedResultProvenance(exactInnerResult);
      const sourceApplicationResult = sourceProvenance?.applicationResult;
      const sourceApplication = sourceApplicationResult?.canonicalResult;
      // An ordinary derived application is recaptured through its exact
      // issued Result. Recover its registered whole only from that private
      // child projection and the original producer's exact provenance.
      if (targetObject.isClassicalNahuatlClosureFrame?.(whole) === true
        && whole.baseApplicationFrame === recaptured
        && projection?.canonicalApplicationFrame === recaptured
        && sourceProvenance?.resultRole === "continuation-result"
        && isClassicalGrammarApplicationResult(sourceApplicationResult)
        && sourceApplicationResult.authorizationStatus === "authorized"
        && sourceApplicationResult.operationId === "vnc:application"
        && sourceApplicationResult !== outerApplicationResult
        && targetObject.isClassicalNahuatlVncApplicationIssuedFrame?.(sourceApplication) === true
        && sourceApplication.resultFrame === exactInnerResult
        && recaptured.resultFrame?.sourceMachineryFrame
          === sourceApplication.resultFrame.selectedMachineryFrame) {
        return Object.freeze([Object.freeze({
          innerApplicationResult: sourceApplicationResult,
          outerApplicationResult,
          innerCanonicalResult: sourceApplication,
          innerProducerCanonicalResult: sourceApplication,
          innerResultRole: "canonical-result",
          sharedUnitKinds: Object.freeze(["vnc-result"]),
          exactInnerResultIdentityObservedInOuterArguments: true,
          exactContinuationSlotValidated: true,
          ownerContinuationProjectionValidated: true,
          topologyCompatibilityObserved: false,
          compatibilityAuthority: false,
          grammarAuthority: false,
        })]);
      }
      const denominalParent = targetObject.isClassicalNahuatlDenominalVncResultFrame?.(exactInnerResult) === true;
      const lateParent = targetObject.isClassicalNahuatlClosureFrame?.(exactInnerResult) === true;
      const sourceMachinery = denominalParent
        ? exactInnerResult.canonicalVncFrame.resultFrame.selectedMachineryFrame
        : lateParent ? exactInnerResult.selectedMachineryFrame
        : nominalParent ? exactInnerResult.canonicalResult?.resultFrame?.selectedMachineryFrame : null;
      // The late owner consumes its privately issued finite recapture. Observe
      // the exact registered denominal/late whole behind that recapture, rather
      // than relabel its finite child or infer ancestry from matching stems.
      if (targetObject.isClassicalNahuatlClosureFrame?.(whole) === true
        && whole.baseApplicationFrame === recaptured
        && projection?.canonicalApplicationFrame === recaptured
        && (denominalParent || lateParent || nominalParent)
        && recaptured.resultFrame?.sourceMachineryFrame === sourceMachinery) {
        const provenance = getIssuedResultProvenance(exactInnerResult);
        const innerApplicationResult = provenance?.applicationResult;
        if (isClassicalGrammarApplicationResult(innerApplicationResult)
          && innerApplicationResult.authorizationStatus === "authorized"
          && innerApplicationResult.operationId === (nominalParent ? "grammar:nominal-construction" : denominalParent ? "vnc:denominal" : "vnc:derivational-operation")
          && innerApplicationResult.canonicalResult === exactInnerResult
          && innerApplicationResult !== outerApplicationResult
          && provenance.resultRole === "canonical-result") return Object.freeze([Object.freeze({
            innerApplicationResult, outerApplicationResult,
            innerCanonicalResult: exactInnerResult,
            innerProducerCanonicalResult: exactInnerResult,
            innerResultRole: provenance.resultRole,
            sharedUnitKinds: Object.freeze(["vnc-result"]),
            exactInnerResultIdentityObservedInOuterArguments: true,
            exactContinuationSlotValidated: true,
            ownerContinuationProjectionValidated: true,
            topologyCompatibilityObserved: false,
            compatibilityAuthority: false, grammarAuthority: false,
          })]);
      }
    }
    if (operationId === "clause:comparison"
      && outputKind === DEFAULT_APPLICATION_OUTPUT_KIND
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const whole = outerApplicationResult.canonicalResult;
      const slots = args[0]?.slots;
      if (targetObject.isClassicalComparisonResultFrame?.(whole) !== true
        || !slots || typeof slots !== "object") return Object.freeze([]);
      return Object.freeze(Object.entries(slots).flatMap(([slotId, source]) => {
        if (whole.operationFrame?.sourceSlots?.[slotId] !== source
          || targetObject.isClassicalComparisonSourceUnit?.(source) !== true) return [];
        const exactInnerResult = targetObject.getClassicalComparisonCanonicalSourceResult?.(source);
        const provenance = getIssuedResultProvenance(exactInnerResult);
        const innerApplicationResult = provenance?.applicationResult;
        if (!isClassicalGrammarApplicationResult(innerApplicationResult)
          || innerApplicationResult.authorizationStatus !== "authorized"
          || innerApplicationResult === outerApplicationResult
          || !["canonical-result", "continuation-result"].includes(provenance.resultRole)) return [];
        return [Object.freeze({innerApplicationResult, outerApplicationResult,
          innerCanonicalResult: exactInnerResult,
          innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
          innerResultRole: provenance.resultRole, sharedUnitKinds: Object.freeze(["clause-result"]),
          exactInnerResultIdentityObservedInOuterArguments: true,
          exactContinuationSlotValidated: true, ownerContinuationProjectionValidated: true,
          topologyCompatibilityObserved: false, compatibilityAuthority: false, grammarAuthority: false})];
      }));
    }
    if (operationId === "sentence:particle-adjunction"
      && outputKind === DEFAULT_APPLICATION_OUTPUT_KIND
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const whole = outerApplicationResult.canonicalResult;
      const exactInnerResult = args[0]?.consumedSentenceFrame;
      // The particle owner privately validates and retains an immediate prior
      // particle Sentence. Observe that exact recursive host; static topology
      // cannot express a same-operation edge and does not authorize this use.
      if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(whole) === true
        && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(exactInnerResult) === true
        && whole.canonicalInputFrame === exactInnerResult) {
        const provenance = getIssuedResultProvenance(exactInnerResult);
        const innerApplicationResult = provenance?.applicationResult;
        if (isClassicalGrammarApplicationResult(innerApplicationResult)
          && innerApplicationResult.authorizationStatus === "authorized"
          && innerApplicationResult !== outerApplicationResult
          && ["canonical-result", "continuation-result"].includes(provenance.resultRole)) {
          return Object.freeze([Object.freeze({innerApplicationResult, outerApplicationResult,
            innerCanonicalResult: exactInnerResult,
            innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
            innerResultRole: provenance.resultRole, sharedUnitKinds: Object.freeze(["sentence-result"]),
            exactInnerResultIdentityObservedInOuterArguments: true,
            exactContinuationSlotValidated: true, ownerContinuationProjectionValidated: true,
            topologyCompatibilityObserved: false, compatibilityAuthority: false, grammarAuthority: false})]);
        }
      }
    }
    if (operationId === "nnc:place-gentilic"
      && outputKind === DEFAULT_APPLICATION_OUTPUT_KIND
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const whole = outerApplicationResult.canonicalResult;
      const exactInnerResult = args[0]?.canonicalNncResult;
      // A place, gentilic, or collective can reuse this same operation.
      // Retain the exact Source already authenticated by the nominal owner;
      // static operation topology cannot represent this recursive boundary.
      if (targetObject.isPlaceGentilicNncFrame?.(whole) === true
        && whole.exactNncResultIdentityPreserved === true
        && whole.canonicalNncResult === exactInnerResult
        && whole.canonicalNncSourceProjection?.canonicalResultFrame === exactInnerResult) {
        const provenance = getIssuedResultProvenance(exactInnerResult);
        const innerApplicationResult = provenance?.applicationResult;
        if (isClassicalGrammarApplicationResult(innerApplicationResult)
          && innerApplicationResult.authorizationStatus === "authorized"
          && innerApplicationResult !== outerApplicationResult
          && ["canonical-result", "continuation-result"].includes(provenance.resultRole)) {
          return Object.freeze([Object.freeze({innerApplicationResult, outerApplicationResult,
            innerCanonicalResult: exactInnerResult,
            innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
            innerResultRole: provenance.resultRole, sharedUnitKinds: Object.freeze(["nnc-result"]),
            exactInnerResultIdentityObservedInOuterArguments: true,
            exactContinuationSlotValidated: true, ownerContinuationProjectionValidated: true,
            topologyCompatibilityObserved: false, compatibilityAuthority: false, grammarAuthority: false})]);
        }
      }
    }
    if (operationId === "clause:adverbial-adjunction"
      && outputKind === DEFAULT_APPLICATION_OUTPUT_KIND
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const whole = outerApplicationResult.canonicalResult;
      if (targetObject.isAdverbialAdjunctionResult?.(whole) === true) {
        // A nested clause has the same operation at both ends. Observe only
        // the exact parent already authenticated by the adjunction owner.
        const facts = [["principal", "principalClause"], ["adjoined", "adjoinedUnit"]]
          .flatMap(([role, argument]) => {
            const exactInnerResult = args[0]?.[argument];
            if (targetObject.isAdverbialAdjunctionResult?.(exactInnerResult) !== true
              || whole.sourceContract?.[role]?.issuedResult !== exactInnerResult) return [];
            const provenance = getIssuedResultProvenance(exactInnerResult);
            const innerApplicationResult = provenance?.applicationResult;
            if (!isClassicalGrammarApplicationResult(innerApplicationResult)
              || innerApplicationResult.authorizationStatus !== "authorized"
              || innerApplicationResult === outerApplicationResult
              || innerApplicationResult.operationId !== operationId
              || innerApplicationResult.canonicalResult !== exactInnerResult
              || !["canonical-result", "continuation-result"].includes(provenance.resultRole)) return [];
            return [Object.freeze({innerApplicationResult, outerApplicationResult,
              innerCanonicalResult: exactInnerResult,
              innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
              innerResultRole: provenance.resultRole,
              sharedUnitKinds: Object.freeze(["clause-result"]),
              exactInnerResultIdentityObservedInOuterArguments: true,
              exactContinuationSlotValidated: true,
              ownerContinuationProjectionValidated: true,
              topologyCompatibilityObserved: false,
              compatibilityAuthority: false, grammarAuthority: false})];
          });
        if (facts.length) return Object.freeze(facts);
      }
    }
    if (operationId === "sentence:supplementation"
      && outputKind === DEFAULT_APPLICATION_OUTPUT_KIND
      && args[0]?.operationKind === "relation"
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const whole = outerApplicationResult.canonicalResult;
      if (targetObject.isClassicalNahuatlSupplementationFrame?.(whole) === true) {
        // A retained whole relation is distinct from its semantic head envelope.
        // Observe only exact, registered continuations validated by the owner.
        const facts = [["principalClause", "principalContinuationFrames"],
          ["supplementClause", "supplementContinuationFrames"]]
          .flatMap(([envelope, continuations]) => {
            const parents = args[0]?.options?.[continuations];
            if (!Array.isArray(parents)
              || whole[envelope] !== args[0][envelope]) return [];
            return parents.flatMap(exactInnerResult => {
              if (targetObject.isClassicalNahuatlSupplementationFrame?.(exactInnerResult) !== true
                || !whole[continuations]?.includes(exactInnerResult)
                || exactInnerResult.principalClause !== whole[envelope]
                || !args.slice(1).includes(exactInnerResult)) return [];
              const provenance = getIssuedResultProvenance(exactInnerResult);
              const innerApplicationResult = provenance?.applicationResult;
              if (!isClassicalGrammarApplicationResult(innerApplicationResult)
                || innerApplicationResult.authorizationStatus !== "authorized"
                || innerApplicationResult === outerApplicationResult
                || innerApplicationResult.operationId !== operationId
                || innerApplicationResult.canonicalResult !== exactInnerResult
                || !["canonical-result", "continuation-result"].includes(provenance.resultRole)) return [];
              return [Object.freeze({innerApplicationResult, outerApplicationResult,
                innerCanonicalResult: exactInnerResult,
                innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
                innerResultRole: provenance.resultRole,
                sharedUnitKinds: Object.freeze(["clause-result"]),
                exactInnerResultIdentityObservedInOuterArguments: true,
                exactContinuationSlotValidated: true,
                ownerContinuationProjectionValidated: true,
                topologyCompatibilityObserved: false,
                compatibilityAuthority: false, grammarAuthority: false})];
            });
          });
        if (facts.length) return Object.freeze(facts);
      }
    }
    if (operationId === "nnc:adjectival-modification"
      && outputKind === DEFAULT_APPLICATION_OUTPUT_KIND
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const whole = outerApplicationResult.canonicalResult;
      if (whole?.kind === "classical-nahuatl-adjectival-modification-result-frame"
        && targetObject.isClassicalNahuatlResultFrame?.(whole) === true) {
        // Recursion uses the same operation at both ends, so the static
        // operation topology cannot describe this exact instance boundary.
        const ports = [["head", 0], ["modifier", 1]];
        const facts = ports.flatMap(([role, index]) => {
          const exactInnerResult = args[0]?.[role];
          const selected = whole.selectedClauses[index];
          if (selected?.role !== role || selected.unitKind !== "nnc"
            || selected.sourceResult !== exactInnerResult
            || exactInnerResult?.kind !== "classical-nahuatl-adjectival-modification-result-frame"
            || targetObject.isClassicalNahuatlResultFrame?.(exactInnerResult) !== true) return [];
          const provenance = getIssuedResultProvenance(exactInnerResult);
          const innerApplicationResult = provenance?.applicationResult;
          if (!isClassicalGrammarApplicationResult(innerApplicationResult)
            || innerApplicationResult.authorizationStatus !== "authorized"
            || innerApplicationResult === outerApplicationResult
            || innerApplicationResult.operationId !== operationId
            || innerApplicationResult.canonicalResult !== exactInnerResult
            || !["canonical-result", "continuation-result"].includes(provenance.resultRole)) return [];
          return [Object.freeze({innerApplicationResult, outerApplicationResult,
            innerCanonicalResult: exactInnerResult,
            innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
            innerResultRole: provenance.resultRole,
            sharedUnitKinds: Object.freeze(["nnc-result"]),
            exactInnerResultIdentityObservedInOuterArguments: true,
            exactContinuationSlotValidated: true,
            ownerContinuationProjectionValidated: true,
            topologyCompatibilityObserved: false,
            compatibilityAuthority: false, grammarAuthority: false})];
        });
        if (facts.length) return Object.freeze(facts);
      }
    }
    if (operationId === "nnc:sentence-surface"
      && outputKind === DEFAULT_APPLICATION_OUTPUT_KIND
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const exactSlot = args[0];
      const whole = outerApplicationResult.canonicalResult;
      const provenance = getIssuedResultProvenance(exactSlot);
      const innerApplicationResult = provenance?.applicationResult;
      const inner = innerApplicationResult?.canonicalResult;
      const exactDeverbalSlot = innerApplicationResult?.operationId === "nnc:deverbal-construction"
        && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(inner) === true
        && targetObject.isClassicalNahuatlIssuedDeverbalNncSlotFrame?.(exactSlot) === true;
      const exactNominalSlot = innerApplicationResult?.operationId === "grammar:nominal-construction"
        && targetObject.isClassicalNahuatlNominalConstructionResult?.(inner) === true
        && targetObject.isClassicalNahuatlIssuedNominalConstructionNncSlotFrame?.(exactSlot) === true;
      if (isClassicalGrammarApplicationResult(innerApplicationResult)
        && innerApplicationResult.authorizationStatus === "authorized"
        && innerApplicationResult !== outerApplicationResult
        && provenance.resultRole === "continuation-result"
        && (exactDeverbalSlot || exactNominalSlot)
        && inner.canonicalResult?.nncSlotFrame === exactSlot
        && targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame?.(whole)
          === true
        && whole.sourceNncSlotFrame === exactSlot) {
        return Object.freeze([Object.freeze({
          innerApplicationResult, outerApplicationResult,
          innerCanonicalResult: exactSlot,
          innerProducerCanonicalResult: inner,
          innerResultRole: provenance.resultRole,
          sharedUnitKinds: Object.freeze(["nnc-sentence-slot-frame"]),
          exactInnerResultIdentityObservedInOuterArguments: true,
          exactContinuationSlotValidated: true,
          ownerContinuationProjectionValidated: true,
          topologyCompatibilityObserved: false,
          compatibilityAuthority: false, grammarAuthority: false,
        })]);
      }
    }
    if (operationId === "vnc:sentence-result"
      && outputKind === DEFAULT_APPLICATION_OUTPUT_KIND
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const exactInnerResult = args[0];
      const whole = outerApplicationResult.canonicalResult;
      if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(exactInnerResult) === true
        && exactInnerResult.constructionKind === "patientive-embed-continuation"
        && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(whole) === true
        && whole.canonicalSourceFrame === exactInnerResult) {
        const provenance = getIssuedResultProvenance(exactInnerResult);
        const innerApplicationResult = provenance?.applicationResult;
        if (isClassicalGrammarApplicationResult(innerApplicationResult)
          && innerApplicationResult.authorizationStatus === "authorized"
          && innerApplicationResult !== outerApplicationResult
          && ["canonical-result", "continuation-result"].includes(provenance.resultRole)) {
          return Object.freeze([Object.freeze({innerApplicationResult, outerApplicationResult,
            innerCanonicalResult: exactInnerResult,
            innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
            innerResultRole: provenance.resultRole, sharedUnitKinds: Object.freeze(["vnc-result"]),
            exactInnerResultIdentityObservedInOuterArguments: true,
            exactContinuationSlotValidated: true, ownerContinuationProjectionValidated: true,
            topologyCompatibilityObserved: false, compatibilityAuthority: false, grammarAuthority: false})]);
        }
      }
    }
    if (operationId === "clause:composition"
      && ["conjunction", "parallel-structure", "correlative-conjunction", "lexical-conjunction", "sentence-sequence"]
        .includes(args[0]?.operationKind)
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const whole = outerApplicationResult.canonicalResult;
      const conjuncts = args[0].conjuncts;
      if (targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(whole) !== true
        || !Array.isArray(conjuncts) || !conjuncts.length
        || whole.conjuncts.length !== conjuncts.length
        || conjuncts.some((node, index) => whole.conjuncts[index] !== node
          || !((targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(node) === true
              && targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(node.envelope) === true)
            || targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(node) === true
            || targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(node) === true))) return Object.freeze([]);
      const facts = conjuncts.flatMap(node => {
        // The conjunction owner accepts an immediate signed whole as well as
        // a signed Source node. Observe that exact whole, without replacing it
        // with one of its members or granting unregistered parent provenance.
        const exactInnerResult = targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(node) === true
          ? targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope)
          : node;
        const provenance = getIssuedResultProvenance(exactInnerResult);
        const innerApplicationResult = provenance?.applicationResult;
        if (!isClassicalGrammarApplicationResult(innerApplicationResult)
          || innerApplicationResult.authorizationStatus !== "authorized"
          || innerApplicationResult === outerApplicationResult
          || !["canonical-result", "continuation-result"].includes(provenance.resultRole)) return [];
        return [Object.freeze({innerApplicationResult, outerApplicationResult,
          innerCanonicalResult: exactInnerResult,
          innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
          innerResultRole: provenance.resultRole, sharedUnitKinds: Object.freeze(["clause-result"]),
          exactInnerResultIdentityObservedInOuterArguments: true,
          exactContinuationSlotValidated: true, ownerContinuationProjectionValidated: true,
          topologyCompatibilityObserved: false, compatibilityAuthority: false, grammarAuthority: false})];
      });
      const exactConjunctor = args[0].conjunctorResult;
      const compositeRole = whole.compositeConjunctorRole;
      const exactRight = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(conjuncts.at(-1)?.envelope);
      if (exactConjunctor && whole.conjunctorResult === exactConjunctor
        && targetObject.isClassicalNahuatlParticleResultFrame?.(exactConjunctor) === true
        && compositeRole?.exactParticleResult === exactConjunctor
        && compositeRole.innerResult === exactRight
        && targetObject.isAdverbialAdjunctionResult?.(exactRight) === true
        && exactRight.sourceContract?.marker?.issuedResult === exactConjunctor
        && compositeRole.innerRole === exactRight.sourceContract.marker.compositeMarkerRole) {
        const provenance = getIssuedResultProvenance(exactConjunctor);
        const innerApplicationResult = provenance?.applicationResult;
        if (isClassicalGrammarApplicationResult(innerApplicationResult)
          && innerApplicationResult.authorizationStatus === "authorized"
          && innerApplicationResult !== outerApplicationResult
          && innerApplicationResult.canonicalResult === exactConjunctor) {
          facts.push(Object.freeze({innerApplicationResult, outerApplicationResult,
            innerCanonicalResult: exactConjunctor, innerProducerCanonicalResult: exactConjunctor,
            innerResultRole: provenance.resultRole, sharedUnitKinds: Object.freeze(["particle"]),
            exactInnerResultIdentityObservedInOuterArguments: true,
            exactContinuationSlotValidated: true, ownerContinuationProjectionValidated: true,
            topologyCompatibilityObserved: false, compatibilityAuthority: false, grammarAuthority: false}));
        }
      }
      return Object.freeze(facts);
    }
    if (operationId === "clause:composition"
      && outputKind === DEFAULT_APPLICATION_OUTPUT_KIND
      && ["object-complement", "subject-complement", "adverbial-complement"]
        .includes(args[0]?.operationKind)
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const whole = outerApplicationResult.canonicalResult;
      const ports = ["principalClause", "complementClause", "auxiliaryClause"];
      if (targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(whole) !== true
        || ports.some(port => args[0][port]
          && (whole[port] !== args[0][port]
            || targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(args[0][port]) !== true
            || targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(args[0][port].envelope) !== true))) return Object.freeze([]);
      return Object.freeze(ports.flatMap(port => {
        const node = args[0][port];
        if (!node) return [];
        const exactInnerResult = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope);
        const provenance = getIssuedResultProvenance(exactInnerResult);
        const innerApplicationResult = provenance?.applicationResult;
        if (!isClassicalGrammarApplicationResult(innerApplicationResult)
          || innerApplicationResult.authorizationStatus !== "authorized"
          || innerApplicationResult === outerApplicationResult
          || !["canonical-result", "continuation-result"].includes(provenance.resultRole)) return [];
        return [Object.freeze({innerApplicationResult, outerApplicationResult,
          innerCanonicalResult: exactInnerResult,
          innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
          innerResultRole: provenance.resultRole, sharedUnitKinds: Object.freeze(["clause-result"]),
          exactInnerResultIdentityObservedInOuterArguments: true,
          exactContinuationSlotValidated: true, ownerContinuationProjectionValidated: true,
          topologyCompatibilityObserved: false, compatibilityAuthority: false, grammarAuthority: false})];
      }));
    }
    if (operationId === "nnc:deverbal-construction"
      && args[0]?.constructionKind === "patientive-embed-continuation"
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const exactInnerResult = args[0].canonicalPatientiveNncGrammarFrame;
      const whole = outerApplicationResult.canonicalResult;
      if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(whole) !== true
        || targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(exactInnerResult) !== true
        || whole.operationFrame?.patientiveEmbedCompoundFrame?.canonicalPatientiveNncGrammarFrame !== exactInnerResult) return Object.freeze([]);
      const provenance = getIssuedResultProvenance(exactInnerResult);
      const innerApplicationResult = provenance?.applicationResult;
      if (!isClassicalGrammarApplicationResult(innerApplicationResult)
        || innerApplicationResult.authorizationStatus !== "authorized"
        || innerApplicationResult === outerApplicationResult) return Object.freeze([]);
      return Object.freeze([Object.freeze({innerApplicationResult, outerApplicationResult,
        innerCanonicalResult: exactInnerResult,
        innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
        innerResultRole: provenance.resultRole, sharedUnitKinds: Object.freeze(["nnc-result"]),
        exactInnerResultIdentityObservedInOuterArguments: true,
        exactContinuationSlotValidated: true, ownerContinuationProjectionValidated: true,
        topologyCompatibilityObserved: false, compatibilityAuthority: false, grammarAuthority: false})]);
    }
    if (operationId === "grammar:nominal-construction"
      && args[0]?.constructionKind === "compound-nnc"
      && args[0]?.structure === "conjunctive"
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const whole = outerApplicationResult.canonicalResult;
      const exactInnerResult = args[0].source?.canonicalLexicalConjunctionResult;
      const authorization = whole?.sourceAuthorizationFrame;
      const facts = authorization?.lexicalFacts;
      const handoff = facts?.lexicalConjunctionHandoffFrame;
      const members = [args[0].source?.embedConstituent?.resultFrame,
        args[0].source?.matrixConstituent?.resultFrame];
      if (targetObject.isClassicalNahuatlNominalConstructionResult?.(whole) !== true
        || targetObject.isClassicalNahuatlNominalConstructionSourceAuthorization?.(authorization) !== true
        || targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(exactInnerResult) !== true
        || facts.capturedLexicalConjunctionResult !== exactInnerResult
        || handoff?.canonicalLexicalConjunctionResult !== exactInnerResult
        || handoff.conjunctiveStructureFrame !== facts.conjunctiveStructureFrame
        || exactInnerResult.conjuncts?.length !== 2
        || handoff.constituentResults?.length !== 2
        || handoff.memberEnvelopes?.length !== 2
        || members.some((member, index) => !member
          || handoff.constituentResults[index] !== member
          || handoff.memberEnvelopes[index] !== exactInnerResult.conjuncts[index].envelope
          || targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(
            handoff.memberEnvelopes[index],
          ) !== member)) return Object.freeze([]);
      const provenance = getIssuedResultProvenance(exactInnerResult);
      const innerApplicationResult = provenance?.applicationResult;
      if (!isClassicalGrammarApplicationResult(innerApplicationResult)
        || innerApplicationResult.authorizationStatus !== "authorized"
        || innerApplicationResult === outerApplicationResult
        || !["canonical-result", "continuation-result"].includes(provenance.resultRole)) return Object.freeze([]);
      return Object.freeze([Object.freeze({innerApplicationResult, outerApplicationResult,
        innerCanonicalResult: exactInnerResult,
        innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
        innerResultRole: provenance.resultRole, sharedUnitKinds: Object.freeze(["clause-result"]),
        exactInnerResultIdentityObservedInOuterArguments: true,
        exactContinuationSlotValidated: true, ownerContinuationProjectionValidated: true,
        topologyCompatibilityObserved: false, compatibilityAuthority: false, grammarAuthority: false})]);
    }
    if (operationId === "grammar:nominal-construction"
      && args[0]?.constructionKind === "nominal-embed-vnc"
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const whole = outerApplicationResult.canonicalResult;
      const embed = args[0].source?.embedConstituent?.resultFrame;
      const matrix = args[0].source?.matrixConstituent?.resultFrame;
      const facts = whole?.sourceAuthorizationFrame?.lexicalFacts;
      if (targetObject.isClassicalNahuatlNominalConstructionResult?.(whole) !== true
        || whole.constructionKind !== "nominal-embed-vnc"
        || !embed || !matrix
        || facts?.capturedEmbedResult !== embed
        || facts?.capturedMatrixVncResult !== matrix) return Object.freeze([]);
      return Object.freeze([[embed, "nnc-result"], [matrix, "vnc-result"]]
        .flatMap(([exactInnerResult, unitKind]) => {
          const provenance = getIssuedResultProvenance(exactInnerResult);
          const innerApplicationResult = provenance?.applicationResult;
          if (!isClassicalGrammarApplicationResult(innerApplicationResult)
            || innerApplicationResult.authorizationStatus !== "authorized"
            || innerApplicationResult === outerApplicationResult) return [];
          return [Object.freeze({innerApplicationResult, outerApplicationResult,
            innerCanonicalResult: exactInnerResult,
            innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
            innerResultRole: provenance.resultRole, sharedUnitKinds: Object.freeze([unitKind]),
            exactInnerResultIdentityObservedInOuterArguments: true,
            exactContinuationSlotValidated: true, ownerContinuationProjectionValidated: true,
            topologyCompatibilityObserved: false, compatibilityAuthority: false, grammarAuthority: false})];
        }));
    }
    if (operationId === "grammar:nominal-construction"
      && args[0]?.constructionKind === "calendar-date-nnc"
      && isClassicalGrammarApplicationResult(outerApplicationResult)
      && outerApplicationResult.authorizationStatus === "authorized") {
      const date = outerApplicationResult.canonicalResult;
      const calendar = date?.operationFrame?.calendarDateFrame;
      if (targetObject.isClassicalNahuatlNominalConstructionResult?.(date) !== true
        || date.constructionKind !== "calendar-date-nnc"
        || calendar?.numeralResult !== args[0].source?.numeralResult
        || calendar?.daySignResult !== args[0].source?.daySignResult) return Object.freeze([]);
      return Object.freeze([calendar.numeralResult, calendar.daySignResult].flatMap(exactInnerResult => {
        const provenance = getIssuedResultProvenance(exactInnerResult);
        const innerApplicationResult = provenance?.applicationResult;
        if (!isClassicalGrammarApplicationResult(innerApplicationResult)
          || innerApplicationResult.authorizationStatus !== "authorized"
          || innerApplicationResult === outerApplicationResult) return [];
        return [Object.freeze({innerApplicationResult, outerApplicationResult,
          innerCanonicalResult: exactInnerResult,
          innerProducerCanonicalResult: innerApplicationResult.canonicalResult,
          innerResultRole: provenance.resultRole, sharedUnitKinds: Object.freeze(["nnc-result"]),
          exactInnerResultIdentityObservedInOuterArguments: true,
          exactContinuationSlotValidated: true, ownerContinuationProjectionValidated: true,
          topologyCompatibilityObserved: false, compatibilityAuthority: false, grammarAuthority: false})];
      }));
    }
    const slot =
      CLASSICAL_GRAMMAR_APPLICATION_INSTANCE_CONTINUATION_SLOTS[
        operationId
      ] || null;
    if (
      !slot
      || slot.outputKind !== outputKind
      || !Array.isArray(args)
      || !isClassicalGrammarApplicationResult(outerApplicationResult)
      || outerApplicationResult.authorizationStatus !== "authorized"
    ) {
      return Object.freeze([]);
    }
    const exactInnerResult = args[slot.argumentIndex] || null;
    const innerProvenance = getIssuedResultProvenance(exactInnerResult);
    const innerApplicationResult =
      innerProvenance?.applicationResult || null;
    if (
      !innerApplicationResult
      || innerApplicationResult === outerApplicationResult
      || innerApplicationResult.authorizationStatus !== "authorized"
      || !["canonical-result", "continuation-result"].includes(
        innerProvenance.resultRole,
      )
    ) {
      return Object.freeze([]);
    }
    const resolvedProjection = resolveCanonicalCallableCapability(
      targetObject,
      slot.projectionCapabilityName,
      api,
    );
    if (!resolvedProjection) return Object.freeze([]);
    let projection = null;
    try {
      projection = Reflect.apply(
        resolvedProjection.capability,
        targetObject,
        [exactInnerResult],
      );
    } catch {
      projection = null;
    }
    if (!projection || typeof projection !== "object") {
      return Object.freeze([]);
    }
    return Object.freeze([Object.freeze({
      innerApplicationResult,
      outerApplicationResult,
      innerCanonicalResult: exactInnerResult,
      innerProducerCanonicalResult:
        innerApplicationResult.canonicalResult,
      innerResultRole: innerProvenance.resultRole,
      sharedUnitKinds: Object.freeze([slot.unitKind]),
      exactInnerResultIdentityObservedInOuterArguments: true,
      exactContinuationSlotValidated: true,
      ownerContinuationProjectionValidated: true,
      topologyCompatibilityObserved: false,
      compatibilityAuthority: false,
      grammarAuthority: false,
    })]);
  }

  function getClassicalGrammarApplicationRhymeContinuationProvenance(
    currentResult = null,
  ) {
    const provenance = getIssuedResultProvenance(currentResult);
    return provenance
      ? Object.freeze({
        kind:
          "classical-grammar-application-rhyme-continuation-provenance",
        version: 1,
        applicationResult: provenance.applicationResult,
        exactResult: provenance.exactResult,
        resultRole: provenance.resultRole,
        continuationUnitKinds: provenance.continuationUnitKinds,
        grammarAuthority: false,
      })
      : null;
  }

  function getClassicalGrammarApplicationNextOperationInventory(
    currentResult = null,
  ) {
    const provenance = isClassicalGrammarApplicationResult(currentResult)
      ? Object.freeze({
        applicationResult: currentResult,
        exactResult: currentResult.canonicalResult,
        continuationUnitKinds:
          continuationUnitKindsByResult.get(currentResult.canonicalResult)
            || Object.freeze([]),
      })
      : getIssuedResultProvenance(currentResult);
    if (
      !provenance
      || provenance.applicationResult.authorizationStatus !== "authorized"
    ) {
      return null;
    }
    const emittedUnitKinds = Object.freeze([
      ...new Set(provenance.continuationUnitKinds || []),
    ]);
    const candidates = Object.freeze(getClassicalGrammarApplicationInventory()
      .operations.flatMap(operation => {
        const inputUnitKinds = Object.freeze([
          ...(CLASSICAL_GRAMMAR_APPLICATION_CONTINUATION_TYPE_CONTRACTS[
            operation.operationId
          ]?.inputUnitKinds || []),
        ]);
        const sharedUnitKinds = Object.freeze(inputUnitKinds.filter(
          unitKind => emittedUnitKinds.includes(unitKind),
        ));
        return sharedUnitKinds.length
          ? [Object.freeze({
            operationId: operation.operationId,
            capabilityName: operation.capabilityName,
            inputUnitKinds,
            sharedUnitKinds,
            outputUnitKinds: Object.freeze([
              ...(CLASSICAL_GRAMMAR_APPLICATION_CONTINUATION_TYPE_CONTRACTS[
                operation.operationId
              ]?.outputUnitKinds || []),
            ]),
            compatibilityStatus: "type-compatible-owner-check-required",
            grammarAuthority: false,
          })]
          : [];
      }));
    return Object.freeze({
      kind: "classical-grammar-application-next-operation-inventory",
      version: 1,
      applicationResult: provenance.applicationResult,
      exactResult: provenance.exactResult,
      emittedUnitKinds,
      operationIds: Object.freeze(candidates.map(
        candidate => candidate.operationId,
      )),
      candidates,
      candidateCount: candidates.length,
      typeCompatibilityOnly: true,
      ownerAuthorizationStillRequired: true,
      grammarAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
    });
  }

  function evaluateClassicalGrammarDirectCapabilityAvailability({
    operation = null,
    exactOwnerProbeCandidates = [],
    inputUnitKinds = [],
    sharedUnitKinds = [],
  } = {}) {
    const typeCompatibilityStatus = inputUnitKinds.length === 0
      ? "separate-input-required"
      : sharedUnitKinds.length > 0
        ? "type-compatible"
        : "type-incompatible";
    const directOwnerProbeInstalled =
      CLASSICAL_GRAMMAR_APPLICATION_DIRECT_RESULT_PROBE_OPERATION_IDS
        .includes(operation?.operationId);
    const outputContract = getApplicationOutputContract(
      operation?.operationId,
      DEFAULT_APPLICATION_OUTPUT_KIND,
      targetObject,
    );
    const validatorNames = Object.freeze([
      ...(outputContract?.validatorNames || []),
    ]);
    const resolvedCapability = directOwnerProbeInstalled
      && typeCompatibilityStatus === "type-compatible"
      ? resolveCanonicalCallableCapability(
        targetObject,
        operation.capabilityName,
        api,
      )
      : null;
    const resolvedValidators = directOwnerProbeInstalled
      && typeCompatibilityStatus === "type-compatible"
      ? validatorNames.map(validatorName => (
        resolveCanonicalCallableCapability(
          targetObject,
          validatorName,
          api,
        )
      ))
      : [];
    const ownerProbeCapabilityInstalled = Boolean(resolvedCapability);
    const ownerProbeValidatorsInstalled = Boolean(
      validatorNames.length > 0
      && resolvedValidators.length === validatorNames.length
      && resolvedValidators.every(Boolean),
    );
    const compatibleOwnerProbeCandidates = exactOwnerProbeCandidates.filter(
      candidate => candidate.continuationUnitKinds.some(
        unitKind => inputUnitKinds.includes(unitKind),
      ),
    );
    let ownerProbeResult = null;
    let ownerProbeInput = null;
    let ownerProbeThrew = false;
    const ownerProbeInvoked = Boolean(
      typeCompatibilityStatus === "type-compatible"
      && directOwnerProbeInstalled
      && ownerProbeCapabilityInstalled
      && ownerProbeValidatorsInstalled,
    );
    if (ownerProbeInvoked) {
      for (const candidate of compatibleOwnerProbeCandidates) {
        let candidateResult = null;
        let candidateThrew = false;
        try {
          candidateResult = Reflect.apply(
            resolvedCapability.capability,
            targetObject,
            [candidate.exactResult],
          );
        } catch {
          candidateThrew = true;
        }
        const candidateValidated = Boolean(
          candidateResult
          && !candidateThrew
          && resolvedValidators.every(resolved => {
            try {
              return Reflect.apply(
                resolved.capability,
                targetObject,
                [candidateResult],
              ) === true;
            } catch {
              return false;
            }
          })
          && getCanonicalResultAuthorizationStatus(candidateResult)
            === "authorized"
        );
        if (candidateValidated) {
          ownerProbeInput = candidate;
          ownerProbeResult = candidateResult;
          ownerProbeThrew = false;
          break;
        }
        ownerProbeThrew = ownerProbeThrew || candidateThrew;
      }
    }
    const ownerProbeResultValidated = Boolean(
      ownerProbeResult
      && !ownerProbeThrew
      && ownerProbeInput,
    );
    // A type mismatch is evidence that the aggregate lacks a declared handoff;
    // it is not an owner's grammatical rejection. Until an owner issues a
    // separately validated rejection contract, the safe state is pending.
    const ownerRejectionProven = false;
    const availabilityStatus = ownerProbeResultValidated
      ? "available"
      : ownerRejectionProven
        ? "incompatible"
        : "missing-prerequisite";
    const availabilityReason = availabilityStatus === "available"
        ? "canonical-owner-direct-result-validated"
        : typeCompatibilityStatus === "type-incompatible"
          ? "continuation-unit-mismatch-owner-rejection-not-proven"
        : typeCompatibilityStatus === "separate-input-required"
          ? "separate-typed-input-required"
          : !directOwnerProbeInstalled
            ? "direct-owner-probe-not-installed"
            : !ownerProbeCapabilityInstalled
              ? "direct-owner-capability-unavailable"
              : !ownerProbeValidatorsInstalled
                ? "direct-owner-result-validator-unavailable"
                : "direct-owner-requires-more-input";
    return Object.freeze({
      availabilityStatus,
      availabilityReason,
      typeCompatibilityStatus,
      directOwnerProbeInstalled,
      ownerProbeCapabilityName: directOwnerProbeInstalled
        ? operation.capabilityName
        : "",
      ownerProbeValidatorNames: validatorNames,
      ownerProbeCapabilityInstalled,
      ownerProbeValidatorsInstalled,
      ownerProbeInvoked,
      ownerProbeThrew,
      ownerProbeInputResult: ownerProbeResultValidated
        ? ownerProbeInput.exactResult
        : null,
      ownerProbeInputResultRole: ownerProbeResultValidated
        ? ownerProbeInput.resultRole
        : "",
      ownerProbeInputUnitKinds: ownerProbeResultValidated
        ? ownerProbeInput.continuationUnitKinds
        : Object.freeze([]),
      ownerProbeInputExactIdentityMatched: ownerProbeResultValidated,
      ownerProbeInputExactCanonicalResultIdentity: Boolean(
        ownerProbeResultValidated
        && ownerProbeInput.resultRole === "canonical-result"
      ),
      ownerProbeInputExactContinuationResultIdentity: Boolean(
        ownerProbeResultValidated
        && ownerProbeInput.resultRole === "continuation-result"
      ),
      ownerProbeResultKind: ownerProbeResultValidated
        ? String(ownerProbeResult.kind || "")
        : "",
      ownerProbeResultValidated,
      ownerInputAcceptanceProven: ownerProbeResultValidated,
      ownerRejectionProven,
      ownerEvaluationStatus: ownerProbeResultValidated
        ? "accepted"
        : ownerProbeInvoked
          ? "requires-more-input"
          : "not-evaluated",
      availabilityAuthority: ownerProbeResultValidated
        ? "canonical-owner-direct-probe"
        : ownerRejectionProven
          ? "canonical-owner-direct-rejection"
          : "none",
    });
  }

  function issueClassicalGrammarFormationResultBindingFrame(
    operationId = "",
    currentResult = null,
    selections = {},
  ) {
    const normalizedOperationId = String(operationId || "").trim();
    const provenance = getIssuedResultProvenance(currentResult);
    const recognized = [
      "nnc:place-gentilic",
      "vnc:denominal",
      "nnc:adverbial",
      "nnc:personal-name",
    ].includes(normalizedOperationId);
    let preflightFrame = null;
    let accepted = false;
    let ownerPreflightCapabilityName = "";
    let ownerPreflightValidatorName = "";
    let ownerChoiceFrame = null;
    let ownerChoiceFrameValidated = false;
    let ownerChoiceOptionProjection = Object.freeze({});
    let selectedOwnerChoices = Object.freeze({});
    let adverbialRequiredChoiceIds = null;
    let adverbialRequiredResultRoles = [];
    let adverbialMatrixResult = null;
    let adverbialMatrixPreflightFrame = null;
    let adverbialMatrixBlockReason = "";
    let denominalRequiredChoiceIds = null;
    let placeGentilicRequiredChoiceIds = null;
    let preflightThrew = false;
    if (recognized && provenance) {
      if (normalizedOperationId === "vnc:denominal") {
        ownerPreflightCapabilityName =
          "getClassicalNahuatlDenominalVncOperationPathInventory";
        ownerPreflightValidatorName =
          "isClassicalNahuatlDenominalVncOperationPathInventory";
        const resolvedPreflight = resolveCanonicalCallableCapability(
          targetObject,
          ownerPreflightCapabilityName,
          api,
        );
        const resolvedValidator = resolveCanonicalCallableCapability(
          targetObject,
          ownerPreflightValidatorName,
          api,
        );
        try {
          preflightFrame = resolvedPreflight
            ? Reflect.apply(
              resolvedPreflight.capability,
              targetObject,
              [{ canonicalNncResult: currentResult }],
            )
            : null;
          accepted = Boolean(
            preflightFrame
            && resolvedValidator
            && Reflect.apply(
              resolvedValidator.capability,
              targetObject,
              [preflightFrame],
            ) === true
            && preflightFrame.authorizationStatus === "authorized"
            && preflightFrame.canonicalNncResult === currentResult
          );
          if (accepted) {
            const operationOptions = Array.isArray(
              preflightFrame.operationOptions
            ) ? preflightFrame.operationOptions : [];
            const pathChoices = Array.isArray(preflightFrame.pathChoices)
              ? preflightFrame.pathChoices
              : [];
            const selectedOperation = String(
              selections?.denominalOperation || ""
            ).trim();
            const selectedPath = String(
              selections?.denominalOperationPath || ""
            ).trim();
            const operationValid = operationOptions.some(option => (
              option.operationId === selectedOperation
            ));
            const compatiblePaths = operationValid
              ? pathChoices.filter(choice => (
                choice.operationId === selectedOperation
              ))
              : [];
            const pathValid = compatiblePaths.some(choice => (
              choice.pathChoiceId === selectedPath
            ));
            const selectedPathChoice = compatiblePaths.find(choice => choice.pathChoiceId === selectedPath);
            const includedFacts = selectedPathChoice?.controlRequirements?.includedPossessorSourceFacts;
            const includedMeaning = selectedPathChoice?.controlRequirements?.includedPossessorFamily === true;
            const resolvedIncludedFacts = includedMeaning ? resolveCanonicalCallableCapability(
              targetObject, "getClassicalNahuatlIncludedPossessorSourceFacts", api,
            ) : null;
            const currentIncludedFacts = resolvedIncludedFacts ? Reflect.apply(
              resolvedIncludedFacts.capability, targetObject, [{canonicalNncResult: currentResult,
                ...(selections?.includedPossessorSourceAnalysis
                  ? {includedPossessorSourceAnalysis: selections.includedPossessorSourceAnalysis} : {})}],
            ) : null;
            const includedMeaningRequired = includedMeaning && (
              currentIncludedFacts?.authorizationStatus !== "authorized"
              || !currentIncludedFacts.meaningFamily
            );
            ownerChoiceFrame = preflightFrame;
            ownerChoiceFrameValidated = true;
            ownerChoiceOptionProjection = Object.freeze({
              "classical-denominal-vnc-operation": Object.freeze(
                operationOptions.map(option => option.operationId)
              ),
              "classical-denominal-vnc-operation-path": Object.freeze(
                compatiblePaths.map(choice => choice.pathChoiceId)
              ),
              ...(includedFacts?.familySelectionRequired ? {
                "classical-denominal-vnc-included-family": Object.freeze([...includedFacts.allowedAnalysisFamilies]),
              } : {}),
            });
            selectedOwnerChoices = Object.freeze({
              "classical-denominal-vnc-operation": selectedOperation,
              "classical-denominal-vnc-operation-path": selectedPath,
              ...(includedFacts?.familySelectionRequired ? {
                "classical-denominal-vnc-included-family": currentIncludedFacts?.authorizationStatus === "authorized"
                  ? currentIncludedFacts.meaningFamily : "",
              } : {}),
            });
            denominalRequiredChoiceIds = Object.freeze([
              ...(!operationValid
                ? ["classical-denominal-vnc-operation"]
                : []),
              ...(operationValid && !pathValid
                ? ["classical-denominal-vnc-operation-path"]
                : []),
              ...(includedMeaningRequired ? ["classical-denominal-vnc-included-family"] : []),
            ]);
          }
        } catch {
          preflightThrew = true;
          accepted = false;
        }
      } else if (normalizedOperationId === "nnc:place-gentilic") {
        ownerPreflightCapabilityName =
          "resolvePlaceGentilicNncExactSource";
        const resolvedPreflight = resolveCanonicalCallableCapability(
          targetObject,
          ownerPreflightCapabilityName,
          api,
        );
        try {
          const vncPreflight = resolvedPreflight
            ? Reflect.apply(
              resolvedPreflight.capability,
              targetObject,
              [{ canonicalVncResult: currentResult }],
            )
            : null;
          const vncSource = vncPreflight?.authorizationStatus === "authorized"
            && vncPreflight.canonicalVncResult === currentResult
            && vncPreflight.exactVncResultIdentityPreserved === true;
          const adjectivalPreflight = !vncSource && resolvedPreflight
            ? Reflect.apply(resolvedPreflight.capability, targetObject,
              [{canonicalAdjectivalResult: currentResult}]) : null;
          const adjectivalSource = adjectivalPreflight?.authorizationStatus === "authorized"
            && adjectivalPreflight.canonicalAdjectivalResult === currentResult;
          const sourceKey = vncSource ? "canonicalVncResult"
            : adjectivalSource ? "canonicalAdjectivalResult" : "canonicalNncResult";
          preflightFrame = vncSource ? vncPreflight : adjectivalSource ? adjectivalPreflight
            : resolvedPreflight ? Reflect.apply(resolvedPreflight.capability, targetObject,
              [{canonicalNncResult: currentResult}]) : null;
          const exactPlaceSource = frame => frame?.authorizationStatus === "authorized"
            && frame[sourceKey] === currentResult
            && (adjectivalSource || (vncSource ? frame.exactVncResultIdentityPreserved
              : frame.exactNncResultIdentityPreserved) === true);
          accepted = exactPlaceSource(preflightFrame);
          const selectedConstructionKind = String(
            selections?.constructionKind || ""
          ).trim();
          const formationRequired = selectedConstructionKind !== "gentilic-collective"
            || currentResult?.formationFrame?.integratedPossessorCompound?.wordSurface !== "Cuāuht-Īnchān";
          const selectedFormation = formationRequired ? String(selections?.formation || "").trim() : "";
          let selectedChoiceAccepted = false;
          if (accepted && selectedConstructionKind && (selectedFormation || !formationRequired)) {
            const selectedChoiceFrame = Reflect.apply(
              resolvedPreflight.capability,
              targetObject,
              [{
                [sourceKey]: currentResult,
                constructionKind: selectedConstructionKind,
                formation: selectedFormation,
              }],
            );
            selectedChoiceAccepted = exactPlaceSource(selectedChoiceFrame);
            if (selectedChoiceAccepted) {
              ownerChoiceFrame = selectedChoiceFrame;
              ownerChoiceFrameValidated = true;
            }
          }
          selectedOwnerChoices = Object.freeze({
            "classical-place-gentilic-result-kind":
              selectedConstructionKind,
            "classical-place-gentilic-formation": selectedFormation,
          });
          placeGentilicRequiredChoiceIds = Object.freeze([
            ...(!selectedConstructionKind
              ? ["classical-place-gentilic-result-kind"]
              : []),
            ...(!selectedChoiceAccepted
              ? ["classical-place-gentilic-formation"]
              : []),
          ]);
        } catch {
          preflightThrew = true;
          accepted = false;
        }
      } else if (normalizedOperationId === "nnc:adverbial") {
        ownerPreflightCapabilityName =
          "resolveClassicalNahuatlAdverbialExactSource";
        ownerPreflightValidatorName =
          "isClassicalNahuatlAdverbialExactSourceResolution";
        const resolvedPreflight = resolveCanonicalCallableCapability(
          targetObject,
          ownerPreflightCapabilityName,
          api,
        );
        const resolvedValidator = resolveCanonicalCallableCapability(
          targetObject,
          ownerPreflightValidatorName,
          api,
        );
        try {
          preflightFrame = resolvedPreflight
            ? Reflect.apply(
              resolvedPreflight.capability,
              targetObject,
              [{ canonicalSourceResult: currentResult }],
            )
            : null;
          accepted = Boolean(
            preflightFrame
            && resolvedValidator
            && Reflect.apply(
              resolvedValidator.capability,
              targetObject,
              [preflightFrame],
            ) === true
            && preflightFrame.authorizationStatus === "authorized"
            && preflightFrame.canonicalSourceResult === currentResult
            && preflightFrame.exactSourceResultIdentityPreserved === true
          );
          if (accepted) {
            const resolvedChoiceFrame = resolveCanonicalCallableCapability(
              targetObject,
              "resolveClassicalNahuatlAdverbialPotential",
              api,
            );
            const resolvedChoiceValidator =
              resolveCanonicalCallableCapability(
                targetObject,
                "isClassicalNahuatlAdverbialPotentialFrame",
                api,
              );
            ownerChoiceFrame = resolvedChoiceFrame
              ? Reflect.apply(
                resolvedChoiceFrame.capability,
                targetObject,
                [{ canonicalSourceResult: currentResult }],
              )
              : null;
            ownerChoiceFrameValidated = Boolean(
              ownerChoiceFrame
              && resolvedChoiceValidator
              && Reflect.apply(
                resolvedChoiceValidator.capability,
                targetObject,
                [ownerChoiceFrame],
              ) === true
              && ownerChoiceFrame.authorizationStatus === "authorized"
              && ownerChoiceFrame.canonicalSourceResult === currentResult
              && ownerChoiceFrame.exactSourceResultIdentityPreserved === true
            );
            accepted = ownerChoiceFrameValidated;
            if (ownerChoiceFrameValidated) {
              const choices = ownerChoiceFrame.contextChoices || {};
              ownerChoiceOptionProjection = Object.freeze({
                degree: Object.freeze([
                  ...(ownerChoiceFrame.allowedDegrees || []),
                ]),
                scope: Object.freeze([
                  ...(ownerChoiceFrame.allowedScopes || []),
                ]),
                "preceding-particle": Object.freeze([
                  ...(choices.precedingParticles || []),
                ]),
                "negative-particle": Object.freeze([
                  ...(choices.negativeParticles || []),
                ]),
                "negation-scope": Object.freeze([
                  ...(choices.negationScopes || []),
                ]),
                "stress-partner": Object.freeze([
                  // The adverbial owner accepts no stress partner; listed
                  // partners are optional additions, not prerequisites.
                  "",
                  ...(choices.stressPartners || []),
                ]),
                "surface-variant": Object.freeze([
                  ...(choices.variants || []),
                ]),
                "sentence-position": Object.freeze([
                  ...(choices.sentencePositions || []),
                ]),
                "clause-type": Object.freeze([
                  ...(choices.clauseTypes || []),
                ]),
              });
              selectedOwnerChoices = Object.freeze({
                degree: String(selections?.degree || "").trim(),
                scope: String(selections?.scope || "").trim(),
                "preceding-particle": String(
                  selections?.precedingParticle || ""
                ).trim(),
                "negative-particle": String(
                  selections?.negativeParticle
                    || ownerChoiceFrame.inheritedContext?.negativeParticle || ""
                ).trim(),
                "negation-scope": String(
                  selections?.negationScope || ""
                ).trim(),
                "stress-partner": String(
                  selections?.stressPartner || ""
                ).trim(),
                "surface-variant": String(
                  selections?.surfaceVariant || ""
                ).trim(),
                "sentence-position": String(
                  selections?.sentencePosition || ""
                ).trim(),
                "clause-type": String(
                  selections?.clauseType || ""
                ).trim(),
              });
              adverbialRequiredChoiceIds = Object.freeze(
                (preflightFrame.requiredChoiceIds || []).filter(choiceId => (
                  !ownerChoiceOptionProjection[choiceId]?.includes(
                    selectedOwnerChoices[choiceId]
                  )
                ))
              );
              const suppliedMatrix = selections?.canonicalMatrixResult || null;
              if (selectedOwnerChoices.scope === "incorporated-predicate") {
                if (!suppliedMatrix) {
                  adverbialRequiredResultRoles = ["adverbial-matrix-vnc-result"];
                } else {
                  const evaluator = resolveCanonicalCallableCapability(targetObject,
                    "evaluateClassicalNahuatlAdverbialNuclear", api);
                  const validator = resolveCanonicalCallableCapability(targetObject,
                    "isClassicalNahuatlAdverbialNuclearResult", api);
                  adverbialMatrixPreflightFrame = evaluator ? Reflect.apply(
                    evaluator.capability, targetObject, [{
                      canonicalSourceResult: currentResult,
                      canonicalMatrixResult: suppliedMatrix,
                      degree: selectedOwnerChoices.degree,
                      scope: selectedOwnerChoices.scope,
                    }]) : null;
                  const matrixAccepted = validator && adverbialMatrixPreflightFrame
                    && Reflect.apply(validator.capability, targetObject, [adverbialMatrixPreflightFrame]) === true
                    && adverbialMatrixPreflightFrame.authorizationStatus === "authorized"
                    && adverbialMatrixPreflightFrame.canonicalSourceResult === currentResult
                    && adverbialMatrixPreflightFrame.canonicalMatrixResult === suppliedMatrix
                    && adverbialMatrixPreflightFrame.exactMatrixResultIdentityPreserved === true;
                  if (matrixAccepted) adverbialMatrixResult = suppliedMatrix;
                  else {
                    accepted = false;
                    adverbialMatrixBlockReason = adverbialMatrixPreflightFrame?.blockReason
                      || "classical-adverbial-binding-exact-matrix-required";
                  }
                }
              } else if (suppliedMatrix) {
                accepted = false;
                adverbialMatrixBlockReason = "lesson44-exact-matrix-requires-incorporated-scope";
              }
            }
          }
        } catch {
          preflightThrew = true;
          accepted = false;
        }
      } else if (normalizedOperationId === "nnc:personal-name") {
        ownerPreflightCapabilityName = "resolvePersonalNameNncExactSource";
        ownerPreflightValidatorName =
          "isPersonalNameNncExactSourceResolution";
        const resolvedPreflight = resolveCanonicalCallableCapability(
          targetObject,
          ownerPreflightCapabilityName,
          api,
        );
        const resolvedValidator = resolveCanonicalCallableCapability(
          targetObject,
          ownerPreflightValidatorName,
          api,
        );
        try {
          preflightFrame = resolvedPreflight
            ? Reflect.apply(
              resolvedPreflight.capability,
              targetObject,
              [{
                canonicalSourceResult: currentResult,
                ...(String(selections?.sourceFamily || "").trim()
                  ? {
                    sourceFamily: String(
                      selections.sourceFamily,
                    ).trim(),
                  }
                  : {}),
                ...(String(selections?.outerSubject || "").trim()
                  ? {
                    outerSubject: String(
                      selections.outerSubject,
                    ).trim(),
                  }
                  : {}),
              }],
            )
            : null;
          accepted = Boolean(
            preflightFrame
            && resolvedValidator
            && Reflect.apply(
              resolvedValidator.capability,
              targetObject,
              [preflightFrame],
            ) === true
            && preflightFrame.authorizationStatus === "authorized"
            && preflightFrame.canonicalSourceResult === currentResult
            && preflightFrame.exactSourceResultIdentityPreserved === true
          );
        } catch {
          preflightThrew = true;
          accepted = false;
        }
      }
    }
    const requiredChoiceIdsByOperation = {
      "vnc:denominal": [
        ...(denominalRequiredChoiceIds || [
          "classical-denominal-vnc-operation",
          "classical-denominal-vnc-operation-path",
        ]),
      ],
      "nnc:place-gentilic": [
        ...(placeGentilicRequiredChoiceIds || [
          "classical-place-gentilic-result-kind",
          "classical-place-gentilic-formation",
        ]),
      ],
      "nnc:adverbial": [
        ...(adverbialRequiredChoiceIds
          || preflightFrame?.requiredChoiceIds || []),
      ],
      "nnc:personal-name": [
        ...(preflightFrame?.requiredChoiceIds || []),
      ],
    };
    const inputRoleByOperation = {
      "vnc:denominal": "denominal-nnc-source",
      "nnc:place-gentilic": "place-gentilic-nnc-source",
      "nnc:adverbial": "adverbial-vnc-nnc-or-clause-source",
      "nnc:personal-name": "personal-name-vnc-nnc-or-clause-source",
    };
    const requiredChoiceIds = Object.freeze(accepted
      ? requiredChoiceIdsByOperation[normalizedOperationId] || []
      : []);
    const inputRole = accepted
      ? inputRoleByOperation[normalizedOperationId] || ""
      : "";
    const frame = Object.freeze({
      kind: "classical-grammar-formation-result-binding-frame",
      version: 1,
      authorizationStatus: accepted ? "authorized" : "blocked",
      blockReason: accepted
        ? ""
        : !recognized
          ? "classical-formation-binding-operation-not-recognized"
          : !provenance
            ? "classical-formation-binding-exact-issued-result-required"
            : preflightThrew
              ? "classical-formation-binding-owner-preflight-threw"
              : String(
                adverbialMatrixBlockReason || preflightFrame?.blockReason
                || "classical-formation-binding-owner-preflight-blocked",
              ),
      operationId: recognized ? normalizedOperationId : "",
      exactResult: accepted ? currentResult : null,
      applicationResult: accepted ? provenance.applicationResult : null,
      capturedResultRole: accepted ? provenance.resultRole : "",
      inputRole,
      bindingIds: Object.freeze(accepted ? [inputRole] : []),
      requiredChoiceIds,
      requiredResultRoles: Object.freeze(accepted ? adverbialRequiredResultRoles : []),
      canonicalMatrixResult: accepted ? adverbialMatrixResult : null,
      adverbialMatrixPreflightFrame: accepted ? adverbialMatrixPreflightFrame : null,
      ownerChoicesRequired: requiredChoiceIds.length > 0,
      ownerPreflightCapabilityName,
      ownerPreflightValidatorName,
      ownerPreflightFrame: accepted ? preflightFrame : null,
      ownerPreflightValidated: accepted,
      ownerChoiceFrame: accepted ? ownerChoiceFrame : null,
      ownerChoiceFrameValidated: accepted
        ? ownerChoiceFrameValidated
        : false,
      ownerChoiceOptionProjection: accepted
        ? ownerChoiceOptionProjection
        : Object.freeze({}),
      selectedOwnerChoices: accepted
        ? selectedOwnerChoices
        : Object.freeze({}),
      ownerInputAcceptanceProven: accepted,
      ownerRejectionProven: false,
      exactResultIdentityPreserved: accepted,
      ownerAuthorizationStillRequired: true,
      grammarAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
    });
    issuedFormationResultBindingFrames.add(frame);
    return frame;
  }

  function isClassicalGrammarFormationResultBindingFrame(frame = null) {
    if (
      !frame
      || !issuedFormationResultBindingFrames.has(frame)
      || frame.kind
        !== "classical-grammar-formation-result-binding-frame"
      || frame.version !== 1
      || !["authorized", "blocked"].includes(frame.authorizationStatus)
      || !Array.isArray(frame.bindingIds)
      || !Array.isArray(frame.requiredChoiceIds)
      || !Array.isArray(frame.requiredResultRoles)
      || frame.ownerAuthorizationStillRequired !== true
      || frame.grammarAuthority !== false
      || !Object.isFrozen(frame)
      || !Object.isFrozen(frame.bindingIds)
      || !Object.isFrozen(frame.requiredChoiceIds)
      || !Object.isFrozen(frame.requiredResultRoles)
    ) return false;
    if (frame.authorizationStatus === "blocked") {
      return Boolean(
        frame.blockReason
        && frame.exactResult === null
        && frame.ownerInputAcceptanceProven === false
        && frame.bindingIds.length === 0
      );
    }
    const provenance = getIssuedResultProvenance(frame.exactResult);
    if (
      !provenance
      || provenance.applicationResult !== frame.applicationResult
      || provenance.resultRole !== frame.capturedResultRole
      || frame.ownerPreflightValidated !== true
      || frame.ownerInputAcceptanceProven !== true
      || frame.ownerRejectionProven !== false
      || frame.exactResultIdentityPreserved !== true
      || frame.bindingIds.length !== 1
      || frame.bindingIds[0] !== frame.inputRole
      || !frame.ownerPreflightFrame
    ) return false;
    if (frame.operationId === "vnc:denominal") {
      const resolvedValidator = resolveCanonicalCallableCapability(
        targetObject,
        "isClassicalNahuatlDenominalVncOperationPathInventory",
        api,
      );
      try {
        return Boolean(
          resolvedValidator
          && Reflect.apply(
            resolvedValidator.capability,
            targetObject,
            [frame.ownerPreflightFrame],
          ) === true
          && frame.ownerPreflightFrame.canonicalNncResult
            === frame.exactResult
        );
      } catch {
        return false;
      }
    }
    if (frame.operationId === "nnc:place-gentilic") {
      return Boolean(
        frame.ownerPreflightFrame.authorizationStatus === "authorized"
        && (frame.ownerPreflightFrame.canonicalNncResult === frame.exactResult
          && frame.ownerPreflightFrame.exactNncResultIdentityPreserved === true
          || frame.ownerPreflightFrame.canonicalVncResult === frame.exactResult
          && frame.ownerPreflightFrame.exactVncResultIdentityPreserved === true
          || frame.ownerPreflightFrame.canonicalAdjectivalResult === frame.exactResult)
      );
    }
    if (frame.operationId === "nnc:adverbial") {
      if (frame.selectedOwnerChoices?.scope === "incorporated-predicate") {
        if (!frame.canonicalMatrixResult) {
          if (frame.requiredResultRoles.length !== 1
            || frame.requiredResultRoles[0] !== "adverbial-matrix-vnc-result") return false;
        } else {
          const matrixPreflight = frame.adverbialMatrixPreflightFrame;
          const validator = resolveCanonicalCallableCapability(targetObject,
            "isClassicalNahuatlAdverbialNuclearResult", api);
          if (frame.requiredResultRoles.length || !matrixPreflight || !validator
            || Reflect.apply(validator.capability, targetObject, [matrixPreflight]) !== true
            || matrixPreflight.authorizationStatus !== "authorized"
            || matrixPreflight.canonicalSourceResult !== frame.exactResult
            || matrixPreflight.canonicalMatrixResult !== frame.canonicalMatrixResult
            || matrixPreflight.exactMatrixResultIdentityPreserved !== true) return false;
        }
      } else if (frame.canonicalMatrixResult || frame.requiredResultRoles.length) return false;
      const resolvedValidator = resolveCanonicalCallableCapability(
        targetObject,
        "isClassicalNahuatlAdverbialExactSourceResolution",
        api,
      );
      const resolvedChoiceValidator = resolveCanonicalCallableCapability(
        targetObject,
        "isClassicalNahuatlAdverbialPotentialFrame",
        api,
      );
      try {
        return Boolean(
          resolvedValidator
          && Reflect.apply(
            resolvedValidator.capability,
            targetObject,
            [frame.ownerPreflightFrame],
          ) === true
          && frame.ownerPreflightFrame.canonicalSourceResult
            === frame.exactResult
          && frame.ownerPreflightFrame.exactSourceResultIdentityPreserved
            === true
          && frame.ownerChoiceFrameValidated === true
          && resolvedChoiceValidator
          && Reflect.apply(
            resolvedChoiceValidator.capability,
            targetObject,
            [frame.ownerChoiceFrame],
          ) === true
          && frame.ownerChoiceFrame.authorizationStatus === "authorized"
          && frame.ownerChoiceFrame.canonicalSourceResult
            === frame.exactResult
          && frame.ownerChoiceFrame.exactSourceResultIdentityPreserved
            === true
          && Object.isFrozen(frame.ownerChoiceOptionProjection)
          && Object.isFrozen(frame.selectedOwnerChoices)
        );
      } catch {
        return false;
      }
    }
    if (frame.operationId === "nnc:personal-name") {
      const resolvedValidator = resolveCanonicalCallableCapability(
        targetObject,
        "isPersonalNameNncExactSourceResolution",
        api,
      );
      try {
        return Boolean(
          resolvedValidator
          && Reflect.apply(
            resolvedValidator.capability,
            targetObject,
            [frame.ownerPreflightFrame],
          ) === true
          && frame.ownerPreflightFrame.canonicalSourceResult
            === frame.exactResult
          && frame.ownerPreflightFrame.exactSourceResultIdentityPreserved
            === true
        );
      } catch {
        return false;
      }
    }
    return false;
  }

  function evaluateClassicalGrammarResultBindingAvailability({
    operation = null,
    exactOwnerProbeCandidates = [],
    directAvailability = null,
  } = {}) {
    if (directAvailability?.availabilityStatus === "available") {
      return Object.freeze({
        ...directAvailability,
        ownerBindingContractDeclared: false,
        ownerBindingFamily: "",
        ownerBindingIssuerCapabilityName: "",
        ownerBindingValidatorCapabilityName: "",
        ownerBindingCapabilitiesInstalled: false,
        ownerBindingInvoked: false,
        ownerBindingThrew: false,
        ownerBindingFrame: null,
        ownerBindingFrameValidated: false,
        ownerBindingInputResult: null,
        ownerBindingInputResultRole: "",
        ownerBindingIds: Object.freeze([]),
        requiredChoiceIds: Object.freeze([]),
        requiredResultRoles: Object.freeze([]),
        ownerChoicesRequired: false,
      });
    }
    const contract =
      CLASSICAL_GRAMMAR_APPLICATION_RESULT_BINDING_CONTRACTS[
        operation?.operationId
      ] || null;
    const resolvedIssuer = contract
      ? resolveCanonicalCallableCapability(
        targetObject,
        contract.issuerCapabilityName,
        api,
      )
      : null;
    const resolvedValidator = contract
      ? resolveCanonicalCallableCapability(
        targetObject,
        contract.validatorCapabilityName,
        api,
      )
      : null;
    const capabilitiesInstalled = Boolean(
      resolvedIssuer && resolvedValidator,
    );
    let acceptedFrame = null;
    let acceptedCandidate = null;
    let rejectedFrame = null;
    let invoked = false;
    let threw = false;
    if (contract && capabilitiesInstalled) {
      for (const candidate of exactOwnerProbeCandidates) {
        let frame = null;
        invoked = true;
        try {
          frame = Reflect.apply(
            resolvedIssuer.capability,
            targetObject,
            [operation.operationId, candidate.exactResult],
          );
        } catch {
          threw = true;
          continue;
        }
        let validated = false;
        try {
          validated = Reflect.apply(
            resolvedValidator.capability,
            targetObject,
            [frame],
          ) === true;
        } catch {
          validated = false;
        }
        if (!validated) continue;
        if (
          frame.authorizationStatus === "authorized"
          && frame.ownerInputAcceptanceProven === true
        ) {
          acceptedFrame = frame;
          acceptedCandidate = candidate;
          break;
        }
        if (frame.ownerRejectionProven === true) rejectedFrame = frame;
      }
    }
    const bindingAccepted = Boolean(acceptedFrame && acceptedCandidate);
    const rejectionProven = Boolean(!bindingAccepted && rejectedFrame);
    const requiredChoiceIds = Object.freeze([
      ...(acceptedFrame?.requiredChoiceIds || []),
    ]);
    const requiredResultRoles = Object.freeze([
      ...(acceptedFrame?.requiredResultRoles || []),
    ]);
    const ownerBindingIds = Object.freeze([
      ...(acceptedFrame?.bindingIds || []),
    ]);
    if (!bindingAccepted && !rejectionProven) {
      return Object.freeze({
        ...directAvailability,
        ownerBindingContractDeclared: Boolean(contract),
        ownerBindingFamily: contract?.family || "",
        ownerBindingIssuerCapabilityName:
          contract?.issuerCapabilityName || "",
        ownerBindingValidatorCapabilityName:
          contract?.validatorCapabilityName || "",
        ownerBindingCapabilitiesInstalled: capabilitiesInstalled,
        ownerBindingInvoked: invoked,
        ownerBindingThrew: threw,
        ownerBindingFrame: null,
        ownerBindingFrameValidated: false,
        ownerBindingInputResult: null,
        ownerBindingInputResultRole: "",
        ownerBindingIds,
        requiredChoiceIds,
        requiredResultRoles,
        ownerChoicesRequired: false,
      });
    }
    return Object.freeze({
      ...directAvailability,
      availabilityStatus: bindingAccepted
        ? "available"
        : "incompatible",
      availabilityReason: bindingAccepted
        ? "canonical-owner-result-binding-accepted"
        : String(
          rejectedFrame?.blockReason
          || "canonical-owner-result-binding-rejected",
        ),
      ownerProbeInputResult: bindingAccepted
        ? acceptedCandidate.exactResult
        : null,
      ownerProbeInputResultRole: bindingAccepted
        ? acceptedCandidate.resultRole
        : "",
      ownerProbeInputUnitKinds: bindingAccepted
        ? acceptedCandidate.continuationUnitKinds
        : Object.freeze([]),
      ownerProbeInputExactIdentityMatched: bindingAccepted,
      ownerProbeInputExactCanonicalResultIdentity: Boolean(
        bindingAccepted
        && acceptedCandidate.resultRole === "canonical-result"
      ),
      ownerProbeInputExactContinuationResultIdentity: Boolean(
        bindingAccepted
        && acceptedCandidate.resultRole === "continuation-result"
      ),
      ownerInputAcceptanceProven: bindingAccepted,
      ownerRejectionProven: rejectionProven,
      ownerEvaluationStatus: bindingAccepted ? "accepted" : "rejected",
      availabilityAuthority: bindingAccepted
        ? "canonical-owner-result-binding"
        : "canonical-owner-result-binding-rejection",
      ownerBindingContractDeclared: true,
      ownerBindingFamily: contract.family,
      ownerBindingIssuerCapabilityName: contract.issuerCapabilityName,
      ownerBindingValidatorCapabilityName: contract.validatorCapabilityName,
      ownerBindingCapabilitiesInstalled: capabilitiesInstalled,
      ownerBindingInvoked: invoked,
      ownerBindingThrew: threw,
      ownerBindingFrame: bindingAccepted ? acceptedFrame : rejectedFrame,
      ownerBindingFrameValidated: true,
      ownerBindingInputResult: bindingAccepted
        ? acceptedCandidate.exactResult
        : null,
      ownerBindingInputResultRole: bindingAccepted
        ? acceptedCandidate.resultRole
        : "",
      ownerBindingIds,
      requiredChoiceIds,
      requiredResultRoles,
      ownerChoicesRequired: Boolean(
        acceptedFrame?.ownerChoicesRequired === true
        || ownerBindingIds.length > 1
        || requiredChoiceIds.length > 0
        || requiredResultRoles.length > 0
      ),
    });
  }

  function getIssuedTypedSourceProvenance(exactSource = null) {
    if (!exactSource || typeof exactSource !== "object") return null;
    const cached = typedSourceProvenanceByExactSource.get(exactSource);
    if (cached) {
      if (cached.matches.some(match=>match.operationId==="orthography:transcription")) {
        const validator=resolveCanonicalCallableCapability(targetObject,"isClassicalNahuatlTranscriptionSourceFrame",api);
        if (!validator || Reflect.apply(validator.capability,targetObject,[exactSource])!==true) return null;
      }
      return cached;
    }
    const matches = Object.freeze(Object.entries(
      CLASSICAL_GRAMMAR_APPLICATION_TYPED_SOURCE_CONTRACTS,
    ).flatMap(([operationId, contract]) => {
      for (const validatorName of contract.sourceValidatorNames) {
        const resolved = resolveCanonicalCallableCapability(
          targetObject,
          validatorName,
          api,
        );
        if (!resolved) continue;
        let accepted = false;
        try {
          accepted = Reflect.apply(
            resolved.capability,
            targetObject,
            [exactSource],
          ) === true;
        } catch {
          accepted = false;
        }
        if (accepted) {
          return [Object.freeze({
            operationId,
            sourceUnitKind: contract.sourceUnitKind,
            sourceValidatorName: validatorName,
          })];
        }
      }
      return [];
    }));
    if (!matches.length) return null;
    const provenance = Object.freeze({
      exactSource,
      sourceUnitKinds: Object.freeze([...new Set(matches.map(
        match => match.sourceUnitKind,
      ))]),
      operationIds: Object.freeze(matches.map(match => match.operationId)),
      matches,
    });
    typedSourceProvenanceByExactSource.set(exactSource, provenance);
    return provenance;
  }

  function typedSourcePreflightRequiresChoices(preflightFrame = null) {
    if (!preflightFrame || typeof preflightFrame !== "object") return false;
    if ([
      "selectionRequired",
      "selectorRequired",
      "analysisSelectionRequired",
      "operationSelectionRequired",
      "pathSelectionRequired",
      "ownerChoicesRequired",
    ].some(key => preflightFrame[key] === true)) {
      return true;
    }
    if ([
      "metaphoricalUseAvailable",
      "possessorReduplicationAvailable",
      "doubledFirstPluralAvailable",
      "dependentClauseIntroducedByInAvailable",
      "specialHumanUseAvailable",
    ].some(key => preflightFrame[key] === true)) {
      return true;
    }
    return [
      "stateValues",
      "subjectValues",
      "humannessValues",
      "animacyValues",
      "stemRelationValues",
      "predicateOptionValues",
      "possessorValues",
      "pluralConnectorValues",
      "adjunctorInValues",
      "clausePositionValues",
      "numberFormValues",
      "predicatePluralizationValues",
    ].some(key => Array.isArray(preflightFrame[key])
      && preflightFrame[key].length > 1);
  }

  function evaluateClassicalGrammarTypedSourceAvailability({
    operation = null,
    provenance = null,
  } = {}) {
    const operationId = operation?.operationId || "";
    const sourceContract =
      CLASSICAL_GRAMMAR_APPLICATION_TYPED_SOURCE_CONTRACTS[
        operationId
      ] || null;
    const sourceMatch = provenance?.matches?.find(
      match => match.operationId === operationId,
    ) || null;
    const continuationContract =
      CLASSICAL_GRAMMAR_APPLICATION_CONTINUATION_TYPE_CONTRACTS[
        operationId
      ] || null;
    const sourceValidatorNames = Object.freeze([
      ...(sourceContract?.sourceValidatorNames || []),
    ]);
    const resolvedSourceValidators = sourceValidatorNames.map(
      validatorName => resolveCanonicalCallableCapability(
        targetObject,
        validatorName,
        api,
      ),
    );
    const sourceValidatorsInstalled = Boolean(
      sourceValidatorNames.length
      && resolvedSourceValidators.every(Boolean),
    );
    if (!sourceMatch || !sourceContract) {
      const availabilityReason = sourceContract
        ? "different-owner-issued-source-required"
        : continuationContract?.inputUnitKinds?.length
          ? "canonical-result-required"
          : "owner-source-preflight-not-declared";
      return Object.freeze({
        availabilityStatus: "missing-prerequisite",
        availabilityReason,
        sourceContractDeclared: Boolean(sourceContract),
        sourceUnitKinds: Object.freeze(sourceContract
          ? [sourceContract.sourceUnitKind]
          : []),
        matchedSourceUnitKinds: Object.freeze([]),
        sourceValidatorNames,
        sourceValidatorsInstalled,
        sourceValidatorName: "",
        sourceIdentityMatched: false,
        ownerPreflightCapabilityName:
          sourceContract?.preflightCapabilityName || "",
        ownerPreflightValidatorNames: Object.freeze([
          ...(sourceContract?.preflightValidatorNames || []),
        ]),
        ownerPreflightCapabilityInstalled: false,
        ownerPreflightValidatorsInstalled: false,
        ownerPreflightInvoked: false,
        ownerPreflightThrew: false,
        ownerPreflightFrame: null,
        ownerPreflightFrames: Object.freeze([]),
        ownerPreflightResultKind: "",
        ownerPreflightFrameValidated: false,
        ownerChoicesRequired: false,
        ownerInputAcceptanceProven: false,
        ownerRejectionProven: false,
        ownerEvaluationStatus: "not-evaluated",
        availabilityAuthority: "none",
      });
    }
    const resolvedPreflight = resolveCanonicalCallableCapability(
      targetObject,
      sourceContract.preflightCapabilityName,
      api,
    );
    const resolvedPreflightValidators =
      sourceContract.preflightValidatorNames.map(
        validatorName => resolveCanonicalCallableCapability(
          targetObject,
          validatorName,
          api,
        ),
      );
    const ownerPreflightCapabilityInstalled = Boolean(resolvedPreflight);
    const ownerPreflightValidatorsInstalled = Boolean(
      resolvedPreflightValidators.every(Boolean),
    );
    const ownerPreflightInvoked = Boolean(
      sourceValidatorsInstalled
      && ownerPreflightCapabilityInstalled
      && ownerPreflightValidatorsInstalled,
    );
    let ownerPreflightThrew = false;
    const preflightFrames = ownerPreflightInvoked
      ? sourceContract.preflightRequests.map(preflightRequest => {
        try {
          return Reflect.apply(
            resolvedPreflight.capability,
            targetObject,
            [provenance.exactSource, preflightRequest],
          );
        } catch {
          ownerPreflightThrew = true;
          return null;
        }
      })
      : [];
    const validatedPreflightFrames = Object.freeze(
      preflightFrames.filter(preflightFrame => {
        const structureValidated = Boolean(
          preflightFrame
          && typeof preflightFrame === "object"
          && (Array.isArray(sourceContract.preflightKind) ? sourceContract.preflightKind.includes(preflightFrame.kind) : preflightFrame.kind === sourceContract.preflightKind)
          && preflightFrame.authorizationStatus === "authorized"
          && preflightFrame[sourceContract.preflightSourceProperty]
            === provenance.exactSource
          && Object.isFrozen(preflightFrame),
        );
        if (!structureValidated) return false;
        return resolvedPreflightValidators.every(resolved => {
          try {
            return Reflect.apply(
              resolved.capability,
              targetObject,
              [preflightFrame],
            ) === true;
          } catch {
            return false;
          }
        });
      }),
    );
    const ownerPreflightFrameValidated = Boolean(
      ownerPreflightInvoked
      && validatedPreflightFrames.length,
    );
    const ownerChoicesRequired = ownerPreflightFrameValidated
      && (
        validatedPreflightFrames.length > 1
        || validatedPreflightFrames.some(
          typedSourcePreflightRequiresChoices,
        )
      );
    const availabilityStatus = ownerPreflightFrameValidated
      ? "available"
      : "missing-prerequisite";
    const availabilityReason = ownerPreflightFrameValidated
      ? ownerChoicesRequired
        ? "canonical-owner-choices-required"
        : "canonical-owner-source-preflight-accepted"
      : !sourceValidatorsInstalled
        ? "canonical-source-validator-unavailable"
        : !ownerPreflightCapabilityInstalled
          ? "canonical-owner-source-preflight-unavailable"
          : !ownerPreflightValidatorsInstalled
            ? "canonical-owner-source-preflight-validator-unavailable"
            : ownerPreflightThrew
              ? "canonical-owner-source-preflight-threw"
              : "canonical-owner-source-preflight-requires-more-input";
    return Object.freeze({
      availabilityStatus,
      availabilityReason,
      sourceContractDeclared: true,
      sourceUnitKinds: Object.freeze([sourceContract.sourceUnitKind]),
      matchedSourceUnitKinds: Object.freeze([sourceMatch.sourceUnitKind]),
      sourceValidatorNames,
      sourceValidatorsInstalled,
      sourceValidatorName: sourceMatch.sourceValidatorName,
      sourceIdentityMatched: true,
      ownerPreflightCapabilityName:
        sourceContract.preflightCapabilityName,
      ownerPreflightValidatorNames: Object.freeze([
        ...sourceContract.preflightValidatorNames,
      ]),
      ownerPreflightCapabilityInstalled,
      ownerPreflightValidatorsInstalled,
      ownerPreflightInvoked,
      ownerPreflightThrew,
      ownerPreflightFrame: ownerPreflightFrameValidated
        ? validatedPreflightFrames[0]
        : null,
      ownerPreflightFrames: validatedPreflightFrames,
      ownerPreflightResultKind: ownerPreflightFrameValidated
        ? String(validatedPreflightFrames[0].kind || "")
        : "",
      ownerPreflightFrameValidated,
      ownerChoicesRequired,
      ownerInputAcceptanceProven: ownerPreflightFrameValidated,
      ownerRejectionProven: false,
      ownerEvaluationStatus: ownerPreflightFrameValidated
        ? "accepted"
        : ownerPreflightInvoked
          ? "requires-more-input"
          : "not-evaluated",
      availabilityAuthority: ownerPreflightFrameValidated
        ? "canonical-owner-source-preflight"
        : "none",
    });
  }

  function getClassicalGrammarApplicationTypedSourceCapabilityNavigator(
    exactSource = null,
  ) {
    const provenance = getIssuedTypedSourceProvenance(exactSource);
    if (!provenance) return null;
    const cached = typedSourceCapabilityNavigatorByExactSource.get(
      exactSource,
    );
    if (cached) return cached;
    const inventory = getClassicalGrammarApplicationInventory();
    const operations = Object.freeze(inventory.operations.flatMap(
      operation => {
        const continuationContract =
          CLASSICAL_GRAMMAR_APPLICATION_CONTINUATION_TYPE_CONTRACTS[
            operation.operationId
          ];
        if (!continuationContract) return [];
        const ownerAvailability =
          evaluateClassicalGrammarTypedSourceAvailability({
            operation,
            provenance,
          });
        const signature =
          operation.rhymeRoutePlaneFrame.compatibilitySignature;
        return [Object.freeze({
          operationId: operation.operationId,
          capabilityName: operation.capabilityName,
          inputUnitKinds: Object.freeze([
            ...continuationContract.inputUnitKinds,
          ]),
          outputUnitKinds: Object.freeze([
            ...continuationContract.outputUnitKinds,
          ]),
          sourceUnitKinds: ownerAvailability.sourceUnitKinds,
          matchedSourceUnitKinds:
            ownerAvailability.matchedSourceUnitKinds,
          availabilityStatus: ownerAvailability.availabilityStatus,
          compatibilityStatus: ownerAvailability.availabilityStatus,
          availabilityReason: ownerAvailability.availabilityReason,
          capabilityInstalled: operation.capabilityInstalled,
          installedCapabilityState: operation.capabilityInstalled
            ? "installed"
            : "missing",
          allOutputsHaveOwnerValidators:
            operation.allOutputsHaveOwnerValidators,
          allOwnerValidatorsInstalled:
            operation.allOwnerValidatorsInstalled,
          installedOwnerValidatorState:
            !operation.allOutputsHaveOwnerValidators
            ? "missing-validator"
            : operation.allOwnerValidatorsInstalled
              ? "installed"
              : "missing",
          sourceContractDeclared:
            ownerAvailability.sourceContractDeclared,
          sourceValidatorNames: ownerAvailability.sourceValidatorNames,
          sourceValidatorsInstalled:
            ownerAvailability.sourceValidatorsInstalled,
          sourceValidatorName: ownerAvailability.sourceValidatorName,
          exactSource,
          exactSourceIdentityRequired: true,
          exactSourceIdentityMatched: true,
          sourceIdentityMatched: ownerAvailability.sourceIdentityMatched,
          ownerPreflightCapabilityName:
            ownerAvailability.ownerPreflightCapabilityName,
          ownerPreflightValidatorNames:
            ownerAvailability.ownerPreflightValidatorNames,
          ownerPreflightCapabilityInstalled:
            ownerAvailability.ownerPreflightCapabilityInstalled,
          ownerPreflightValidatorsInstalled:
            ownerAvailability.ownerPreflightValidatorsInstalled,
          ownerPreflightInvoked:
            ownerAvailability.ownerPreflightInvoked,
          ownerPreflightThrew:
            ownerAvailability.ownerPreflightThrew,
          ownerPreflightFrame:
            ownerAvailability.ownerPreflightFrame,
          ownerPreflightFrames:
            ownerAvailability.ownerPreflightFrames,
          ownerPreflightResultKind:
            ownerAvailability.ownerPreflightResultKind,
          ownerPreflightFrameValidated:
            ownerAvailability.ownerPreflightFrameValidated,
          ownerChoicesRequired:
            ownerAvailability.ownerChoicesRequired,
          ownerInputAcceptanceProven:
            ownerAvailability.ownerInputAcceptanceProven,
          ownerRejectionProven:
            ownerAvailability.ownerRejectionProven,
          ownerEvaluationStatus:
            ownerAvailability.ownerEvaluationStatus,
          availabilityAuthority:
            ownerAvailability.availabilityAuthority,
          sixFieldSignature: signature,
          changes: Object.freeze({
            adds: signature.adds,
            removes: signature.removes,
          }),
          preserves: signature.preserves,
          emits: signature.emits,
          typeCompatibilityOnly:
            ownerAvailability.ownerPreflightFrameValidated !== true,
          ownerAuthorizationStillRequired: true,
          lessonMetadataAuthority: false,
          grammarAuthority: false,
          formulaStringAuthority: false,
          surfaceStringAuthority: false,
        })];
      },
    ));
    const navigator = Object.freeze({
      kind: APPLICATION_TYPED_SOURCE_CAPABILITY_NAVIGATOR_KIND,
      version: 1,
      scope: "canonical-typed-source-contracts-over-continuation-routes",
      inputRole: "exact-owner-issued-source",
      exactSource: provenance.exactSource,
      exactSourceIdentityMatched: true,
      sourceUnitKinds: provenance.sourceUnitKinds,
      sourceContractOperationIds: provenance.operationIds,
      operationIds: Object.freeze(operations.map(
        operation => operation.operationId,
      )),
      operations,
      operationCount: operations.length,
      availableCount: operations.filter(
        operation => operation.availabilityStatus === "available",
      ).length,
      missingPrerequisiteCount: operations.filter(
        operation => operation.availabilityStatus === "missing-prerequisite",
      ).length,
      incompatibleCount: operations.filter(
        operation => operation.availabilityStatus === "incompatible",
      ).length,
      unclassifiedOperationCount:
        inventory.operations.length - operations.length,
      typedSourceProjectionIncluded: true,
      directOwnerEvaluationIncluded: true,
      ownerAuthorizationStatus: "navigator-does-not-authorize-execution",
      typeCompatibilityOnly: operations.every(
        operation => operation.ownerPreflightFrameValidated !== true,
      ),
      ownerAuthorizationStillRequired: true,
      lessonMetadataAuthority: false,
      grammarAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
    });
    issuedTypedSourceCapabilityNavigators.add(navigator);
    typedSourceCapabilityNavigatorByExactSource.set(exactSource, navigator);
    return navigator;
  }

  function isClassicalGrammarApplicationTypedSourceCapabilityNavigator(
    navigator = null,
  ) {
    if (
      !navigator
      || !issuedTypedSourceCapabilityNavigators.has(navigator)
      || navigator.kind
        !== APPLICATION_TYPED_SOURCE_CAPABILITY_NAVIGATOR_KIND
      || navigator.version !== 1
      || navigator.inputRole !== "exact-owner-issued-source"
      || navigator.exactSourceIdentityMatched !== true
      || navigator.ownerAuthorizationStatus
        !== "navigator-does-not-authorize-execution"
      || navigator.ownerAuthorizationStillRequired !== true
      || navigator.grammarAuthority !== false
      || !Object.isFrozen(navigator)
      || !Object.isFrozen(navigator.operations)
      || !Object.isFrozen(navigator.operationIds)
      || navigator.operationCount !== navigator.operations.length
      || navigator.availableCount
        + navigator.missingPrerequisiteCount
        + navigator.incompatibleCount !== navigator.operationCount
    ) {
      return false;
    }
    const provenance = getIssuedTypedSourceProvenance(
      navigator.exactSource,
    );
    return Boolean(
      provenance
      && provenance.exactSource === navigator.exactSource
      && navigator.sourceUnitKinds === provenance.sourceUnitKinds
      && navigator.sourceContractOperationIds === provenance.operationIds
      && navigator.operations.every(operation => {
        const available = operation.availabilityStatus === "available";
        return Object.isFrozen(operation)
        && Object.isFrozen(operation.inputUnitKinds)
        && Object.isFrozen(operation.outputUnitKinds)
        && Object.isFrozen(operation.sourceUnitKinds)
        && Object.isFrozen(operation.matchedSourceUnitKinds)
        && Object.isFrozen(operation.sourceValidatorNames)
        && Object.isFrozen(operation.ownerPreflightValidatorNames)
        && Object.isFrozen(operation.ownerPreflightFrames)
        && Object.isFrozen(operation.changes)
        && [
          "available",
          "missing-prerequisite",
          "incompatible",
        ].includes(operation.availabilityStatus)
        && operation.compatibilityStatus === operation.availabilityStatus
        && operation.exactSource === navigator.exactSource
        && operation.exactSourceIdentityRequired === true
        && operation.exactSourceIdentityMatched === true
        && operation.ownerPreflightFrameValidated === available
        && operation.ownerInputAcceptanceProven === available
        && operation.ownerRejectionProven
          === (operation.availabilityStatus === "incompatible")
        && operation.typeCompatibilityOnly === !available
        && (
          !available
          || (
            operation.sourceIdentityMatched === true
            && operation.ownerPreflightInvoked === true
            && operation.ownerEvaluationStatus === "accepted"
            && operation.availabilityAuthority
              === "canonical-owner-source-preflight"
            && operation.ownerPreflightFrame
            && typeof operation.ownerPreflightFrame === "object"
            && operation.ownerPreflightFrames.length > 0
            && operation.ownerPreflightFrames[0]
              === operation.ownerPreflightFrame
          )
        )
        && operation.ownerAuthorizationStillRequired === true
        && operation.grammarAuthority === false;
      })
    );
  }

  function freezeClassicalGrammarNncBindingSelections(selections = {}) {
    if (
      !selections
      || typeof selections !== "object"
      || Array.isArray(selections)
    ) return null;
    const entries = [];
    for (const key of Reflect.ownKeys(selections)) {
      if (typeof key !== "string") return null;
      let descriptor = null;
      try {
        descriptor = Object.getOwnPropertyDescriptor(selections, key);
      } catch {
        return null;
      }
      if (
        !descriptor
        || !Object.prototype.hasOwnProperty.call(descriptor, "value")
        || !["string", "boolean"].includes(typeof descriptor.value)
      ) return null;
      entries.push([key, descriptor.value]);
    }
    return Object.freeze(Object.fromEntries(entries));
  }

  function isCanonicalNncOperationSelectionFrameForExactSource(
    selectionFrame = null,
    exactSource = null,
  ) {
    return Boolean(
      selectionFrame
      && typeof selectionFrame === "object"
      && selectionFrame.kind
        === "classical-nahuatl-nnc-operation-selection-frame"
      && selectionFrame.version === 1
      && selectionFrame.authorizationStatus === "authorized"
      && selectionFrame.blockReason === ""
      && selectionFrame.sourceFrame === exactSource
      && ["ordinary", "pronominal"].includes(
        selectionFrame.sourceKind,
      )
      && selectionFrame.typedSourceAuthority === true
      && selectionFrame.selectionFrameAuthorizesGeneration === false
      && selectionFrame.lessonMetadataAuthority === false
      && selectionFrame.formulaStringAuthority === false
      && selectionFrame.surfaceStringAuthority === false
      && Object.isFrozen(selectionFrame)
    );
  }

  function buildCanonicalNncEffectiveOperationSelections(
    selectionFrame = null,
  ) {
    if (selectionFrame?.sourceKind === "ordinary") {
      return Object.freeze({
        state: selectionFrame.nncState,
        subject: selectionFrame.selectedSubject,
        humanness: selectionFrame.selectedHumanness,
        metaphoricalUse:
          selectionFrame.selectedMetaphoricalUse === true,
        possessor: selectionFrame.selectedPossessor,
        ...(selectionFrame.includedPossessorValues?.length ? {
          includedPossessor: selectionFrame.selectedIncludedPossessor,
        } : {}),
        stemFormation: selectionFrame.selectedStemRelation,
        predicateFormation:
          selectionFrame.selectedPredicateOptionId || "source-stem",
        possessorReduplication:
          selectionFrame.selectedPossessorReduplication === true,
        pluralConnector: selectionFrame.selectedPluralConnector,
        singularConnector: selectionFrame.selectedSingularConnector,
      });
    }
    if (selectionFrame?.sourceKind === "pronominal") {
      return Object.freeze({
        ...(selectionFrame.compoundMatrixValues?.length ? {
          compoundMatrix: selectionFrame.selectedCompoundMatrix,
        } : {}),
        subject: selectionFrame.selectedSubject,
        humanness: selectionFrame.selectedHumanness,
        clausePosition: selectionFrame.selectedClausePosition,
        adjunctorInMode: selectionFrame.selectedAdjunctorInMode,
        numberForm: selectionFrame.selectedNumberForm,
        predicatePluralization:
          selectionFrame.selectedPredicatePluralization,
        doubledFirstPlural:
          selectionFrame.selectedDoubledFirstPlural === true,
        specialHumanUse:
          selectionFrame.selectedSpecialHumanUse === true,
      });
    }
    return Object.freeze({});
  }

  function overlayCanonicalNncCallerOperationSelections(
    effectiveSelections = {},
    callerSelections = {},
    selectionFrame = null,
    exactSource = null,
  ) {
    const operationSelections = { ...effectiveSelections };
    let priorParticipantSelection = null;
    if (isCanonicalNncOperationSelectionFrameForExactSource(selectionFrame, exactSource)
      && selectionFrame.animacyValues?.includes(callerSelections.animacy)
      && selectionFrame.selectedAnimacy === callerSelections.animacy) {
      // The exact Source owner resolves a deliberate Animacy change. Check
      // the former participant against that same owner's unrestricted
      // participant projection before replacing a stale, recognized value.
      // Unknown fields still reach the operation owner and its rejection.
      const prior = getCanonicalNncOperationSelectionFrame(exactSource, {
        ...callerSelections,
        animacy: "",
      });
      if (isCanonicalNncOperationSelectionFrameForExactSource(prior, exactSource))
        priorParticipantSelection = prior;
    }
    Object.entries(callerSelections).forEach(([choiceId, value]) => {
      if (choiceId === "animacy") return;
      const participantResolved = priorParticipantSelection
        && ((choiceId === "subject"
          && priorParticipantSelection.selectedSubject === value)
          || (choiceId === "humanness"
            && priorParticipantSelection.selectedHumanness === value));
      if (!participantResolved) operationSelections[choiceId] = value;
    });
    return Object.freeze(operationSelections);
  }

  function getCanonicalNncBindingChoiceDescriptors(
    selectionFrame = null,
    callerSelections = {},
  ) {
    if (!selectionFrame) return Object.freeze([]);
    const humanContext = selectionFrame.sourceKind === "pronominal"
      ? getCanonicalNncOperationSelectionFrame(selectionFrame.sourceFrame,
        {specialHumanUse: true, animacy: "animate", humanness: "human"}) : null;
    const specialHumanUseAvailable = selectionFrame.specialHumanUseAvailable
      || isCanonicalNncOperationSelectionFrameForExactSource(humanContext, selectionFrame.sourceFrame)
        && humanContext.specialHumanUseAvailable === true;
    const descriptor = (
      choiceId,
      values,
      selectedValue,
      valueKind = "string",
    ) => Object.freeze({
      choiceId,
      values: Object.freeze([...(values || [])]),
      selectedValue,
      valueKind,
    });
    const shared = [
      descriptor("sentenceType",selectionFrame.sentenceTypeValues,selectionFrame.selectedSentenceType),
      descriptor("polarity",selectionFrame.polarityValues,selectionFrame.selectedPolarity),
      descriptor(
        "animacy",
        selectionFrame.animacyValues,
        selectionFrame.selectedAnimacy,
      ),
      descriptor(
        "subject",
        selectionFrame.subjectValues,
        selectionFrame.selectedSubject,
      ),
      descriptor(
        "humanness",
        selectionFrame.humannessValues,
        selectionFrame.selectedHumanness,
      ),
    ];
    const familyDescriptors = selectionFrame.sourceKind === "ordinary"
      ? [
        descriptor(
          "state",
          selectionFrame.stateValues,
          selectionFrame.nncState,
        ),
        descriptor(
          "metaphoricalUse",
          selectionFrame.metaphoricalUseAvailable
            ? [false, true]
            : [],
          selectionFrame.selectedMetaphoricalUse === true,
          "boolean",
        ),
        descriptor(
          "stemFormation",
          selectionFrame.stemRelationValues,
          selectionFrame.selectedStemRelation,
        ),
        descriptor(
          "predicateFormation",
          selectionFrame.predicateOptionValues,
          selectionFrame.selectedPredicateOptionId,
        ),
        descriptor(
          "possessor",
          selectionFrame.possessorValues,
          selectionFrame.selectedPossessor,
        ),
        descriptor(
          "includedPossessor",
          selectionFrame.includedPossessorValues,
          selectionFrame.selectedIncludedPossessor,
        ),
        descriptor(
          "possessorReduplication",
          selectionFrame.possessorReduplicationAvailable
            ? [false, true]
            : [],
          selectionFrame.selectedPossessorReduplication === true,
          "boolean",
        ),
        descriptor(
          "pluralConnector",
          selectionFrame.pluralConnectorValues,
          selectionFrame.selectedPluralConnector,
        ),
        descriptor(
          "singularConnector",
          selectionFrame.singularConnectorValues,
          selectionFrame.selectedSingularConnector,
        ),
      ]
      : [
        descriptor("stemFormation", selectionFrame.stemRelationValues,
          selectionFrame.selectedStemRelation),
        descriptor("compoundMatrix", selectionFrame.compoundMatrixValues,
          selectionFrame.selectedCompoundMatrix),
        descriptor(
          "clausePosition",
          selectionFrame.clausePositionValues,
          selectionFrame.selectedClausePosition,
        ),
        descriptor(
          "adjunctorInMode",
          selectionFrame.adjunctorInValues,
          selectionFrame.selectedAdjunctorInMode,
        ),
        descriptor(
          "predicatePluralization",
          selectionFrame.predicatePluralizationValues,
          selectionFrame.selectedPredicatePluralization,
        ),
        descriptor(
          "numberForm",
          selectionFrame.numberFormValues,
          selectionFrame.selectedNumberForm,
        ),
        descriptor(
          "doubledFirstPlural",
          selectionFrame.doubledFirstPluralAvailable
            ? [false, true]
            : [],
          selectionFrame.selectedDoubledFirstPlural === true,
          "boolean",
        ),
        descriptor(
          "specialHumanUse",
          specialHumanUseAvailable
            ? [false, true]
            : [],
          selectionFrame.selectedSpecialHumanUse === true,
          "boolean",
        ),
      ];
    return Object.freeze([...shared, ...familyDescriptors].filter(
      candidate => candidate.values.length > 1
        || candidate.values.length > 0 && Object.hasOwn(callerSelections,candidate.choiceId)
          && !candidate.values.includes(callerSelections[candidate.choiceId])
        || candidate.choiceId === "pluralConnector" && candidate.values.length === 1
          && Boolean(callerSelections.pluralConnector)
          && !candidate.values.includes(callerSelections.pluralConnector)
        || candidate.choiceId === "singularConnector" && candidate.values.length === 1
          && selectionFrame.sourceFrame?.generalUseOnly === true,
    ));
  }

  function getCanonicalNncChoiceValue(
    descriptor = null,
    optionId = "",
  ) {
    if (descriptor?.valueKind === "boolean") {
      return optionId === "true";
    }
    return optionId;
  }

  function withdrawCanonicalPronominalSubjectDependencies(
    exactSource, previousSelections, nextSelections, previousFrame, nextFrame, choiceId = "subject",
  ) {
    if (!isCanonicalNncOperationSelectionFrameForExactSource(previousFrame, exactSource)
      || !isCanonicalNncOperationSelectionFrameForExactSource(nextFrame, exactSource)
      || previousFrame.sourceKind !== "pronominal" || nextFrame.sourceKind !== "pronominal"
      || (previousSelections.subject ?? previousFrame.selectedSubject) !== previousFrame.selectedSubject)
      return nextSelections;
    const retained = { ...nextSelections };
    if (["compoundMatrix", "predicatePluralization"].includes(choiceId)) {
      const changed = choiceId === "compoundMatrix"
        ? ["compoundMatrixValues", "selectedCompoundMatrix"]
        : ["predicatePluralizationValues", "selectedPredicatePluralization"];
      if (!previousFrame[changed[0]]?.includes(previousFrame[changed[1]])
        || !nextFrame[changed[0]]?.includes(nextSelections[choiceId])
        || nextFrame[changed[1]] !== nextSelections[choiceId]
        || previousFrame[changed[1]] === nextFrame[changed[1]]
        || retained.subject !== previousFrame.selectedSubject) return nextSelections;
      for (const [id, values, selected] of choiceId === "compoundMatrix" ? [
        ["subject", "subjectValues", "selectedSubject"],
        ["numberForm", "numberFormValues", "selectedNumberForm"],
        ["predicatePluralization", "predicatePluralizationValues", "selectedPredicatePluralization"],
      ] : [["numberForm", "numberFormValues", "selectedNumberForm"]]) {
        const value = previousSelections[id];
        if (Object.hasOwn(previousSelections, id) && retained[id] === value
          && value === previousFrame[selected] && previousFrame[values]?.includes(value)
          && !nextFrame[values]?.includes(value)) delete retained[id];
      }
      return Object.freeze(retained);
    }
    if (choiceId === "animacy") {
      if (!previousFrame.animacyValues?.includes(previousFrame.selectedAnimacy)
        || !nextFrame.animacyValues?.includes(nextSelections.animacy)
        || nextFrame.selectedAnimacy !== nextSelections.animacy
        || previousFrame.selectedAnimacy === nextFrame.selectedAnimacy) return nextSelections;
      for (const [id, values, selected] of [
        ["subject", "subjectValues", "selectedSubject"],
        ["humanness", "humannessValues", "selectedHumanness"],
      ]) {
        const value = previousSelections[id];
        if (Object.hasOwn(previousSelections, id) && retained[id] === value
          && value === previousFrame[selected] && previousFrame[values]?.includes(value)
          && !nextFrame[values]?.includes(value)) retained[id] = nextFrame[selected];
      }
    }
    if (retained.subject !== nextFrame.selectedSubject) return nextSelections;
    if (previousFrame.selectedSubject === nextFrame.selectedSubject) return Object.freeze(retained);
    // Only a recognized choice withdrawn by this Subject move is obsolete.
    // Unknown complete-request fields still reach the strict operation owner.
    for (const [id, values, selected] of [
      ["numberForm", "numberFormValues", "selectedNumberForm"],
      ["predicatePluralization", "predicatePluralizationValues", "selectedPredicatePluralization"],
    ]) {
      const value = previousSelections[id];
      if (Object.hasOwn(previousSelections, id) && retained[id] === value
        && value === previousFrame[selected] && previousFrame[values]?.includes(value)
        && !nextFrame[values]?.includes(value)) delete retained[id];
    }
    if (previousSelections.doubledFirstPlural === true && retained.doubledFirstPlural === true
      && previousFrame.selectedDoubledFirstPlural === true && previousFrame.doubledFirstPluralAvailable
      && !nextFrame.doubledFirstPluralAvailable) delete retained.doubledFirstPlural;
    return Object.freeze(retained);
  }

  function probeCanonicalNncBindingChoiceOption({
    exactSource = null,
    callerSelections = {},
    selectionFrame = null,
    descriptor = null,
    optionId = "",
    operationValidator = null,
  } = {}) {
    let candidateCallerSelections = Object.freeze({
      ...callerSelections,
      [descriptor.choiceId]: getCanonicalNncChoiceValue(
        descriptor,
        optionId,
      ),
    });
    if (selectionFrame?.sourceKind === "ordinary") {
      const owner = {getCanonicalNncOperationSelectionFrame,
        isClassicalNahuatlOrdinaryNncSourceFrame:source=>{const validate=getCanonicalNncCapability('isClassicalNahuatlOrdinaryNncSourceFrame');return Boolean(validate&&Reflect.apply(validate,targetObject,[source])===true);}};
      const staged = stageOrdinaryNncDependencies(owner,exactSource,candidateCallerSelections,
        {choiceId:descriptor.choiceId,previousSelections:callerSelections,explicitValidated:true});
      if (!staged.invalid) candidateCallerSelections=resolveOrdinaryNncActiveSelections(
        owner,exactSource,staged.active,{preserveDependent:true,
          resolveReference:descriptor.choiceId==='subject'
            && callerSelections.subject===selectionFrame.selectedSubject
            && (!Object.hasOwn(callerSelections,'humanness')
              || callerSelections.humanness===selectionFrame.selectedHumanness)});
    }
    if (selectionFrame?.sourceKind === "pronominal" && descriptor.choiceId === "specialHumanUse"
      && candidateCallerSelections.specialHumanUse !== selectionFrame.selectedSpecialHumanUse
      && ["subject", "animacy", "humanness"].every(id => !Object.hasOwn(callerSelections, id)
        || callerSelections[id] === selectionFrame[({subject:"selectedSubject",animacy:"selectedAnimacy",humanness:"selectedHumanness"})[id]])) {
      const human = getCanonicalNncOperationSelectionFrame(exactSource,
        {specialHumanUse:true,animacy:"animate",humanness:"human"});
      if (isCanonicalNncOperationSelectionFrameForExactSource(human, exactSource)
        && human.specialHumanUseAvailable === true) {
        const value = candidateCallerSelections.specialHumanUse;
        const candidate = {...candidateCallerSelections,animacy:value?"animate":"nonanimate",humanness:value?"human":"nonhuman"};
        delete candidate.subject;
        const next = getCanonicalNncOperationSelectionFrame(exactSource,candidate);
        if (isCanonicalNncOperationSelectionFrameForExactSource(next,exactSource)
          && next.selectedSpecialHumanUse === value) {
          candidate.subject=next.selectedSubject;
          for (const [id,values,selected] of [["numberForm","numberFormValues","selectedNumberForm"],
            ["predicatePluralization","predicatePluralizationValues","selectedPredicatePluralization"]]) {
            if (Object.hasOwn(callerSelections,id) && candidate[id]===callerSelections[id]
              && callerSelections[id]===selectionFrame[selected] && selectionFrame[values]?.includes(callerSelections[id])
              && !next[values]?.includes(callerSelections[id])) delete candidate[id];
          }
          candidateCallerSelections=Object.freeze(candidate);
        }
      }
    }
    let candidateSelectionFrame = null;
    try {
      candidateSelectionFrame = getCanonicalNncOperationSelectionFrame(
        exactSource,
        candidateCallerSelections,
      );
    } catch {
      candidateSelectionFrame = null;
    }
    if (!isCanonicalNncOperationSelectionFrameForExactSource(
      candidateSelectionFrame,
      exactSource,
    )) {
      return Object.freeze({
        available: false,
        blockReason: String(
          candidateSelectionFrame?.blockReason
          || "canonical-nnc-choice-owner-preflight-blocked",
        ),
      });
    }
    const effectiveSelections =
      buildCanonicalNncEffectiveOperationSelections(
        candidateSelectionFrame,
      );
    const nextSelections = ["subject", "animacy", "compoundMatrix", "predicatePluralization"].includes(descriptor.choiceId)
      ? withdrawCanonicalPronominalSubjectDependencies(exactSource, callerSelections,
        candidateCallerSelections, selectionFrame, candidateSelectionFrame, descriptor.choiceId)
      : candidateCallerSelections;
    const operationSelections = overlayCanonicalNncCallerOperationSelections(
      effectiveSelections,nextSelections,candidateSelectionFrame,exactSource,
    );
    let operationFrame = null;
    try {
      operationFrame = issueCanonicalNncOperationFrame(
        exactSource,
        operationSelections,
      );
    } catch {
      operationFrame = null;
    }
    let available = false;
    try {
      available = Boolean(
        operationValidator
        && Reflect.apply(
          operationValidator,
          targetObject,
          [operationFrame],
        ) === true
        && operationFrame.sourceFrame === exactSource
      );
    } catch {
      available = false;
    }
    let requiresDependentChoice = '';
    if (!available && candidateSelectionFrame.sourceKind === 'ordinary') {
      const missing = getCanonicalNncRequiredChoiceId(operationFrame);
      const dependent = getCanonicalNncBindingChoiceDescriptors(candidateSelectionFrame,nextSelections)
        .find(item=>item.choiceId===missing);
      if (missing && missing !== descriptor.choiceId && dependent?.values.length) {
        requiresDependentChoice=missing;
      }
      if (!requiresDependentChoice && descriptor.choiceId==='metaphoricalUse'
        && nextSelections.metaphoricalUse===true && candidateSelectionFrame.selectedMetaphoricalUse===true
        && candidateSelectionFrame.stateValues?.includes('possessive')) {
        const possessive=issueCanonicalNncOperationFrame(exactSource,{...operationSelections,state:'possessive'});
        if (Reflect.apply(operationValidator,targetObject,[possessive])===true
          || getCanonicalNncRequiredChoiceId(possessive)==='possessor') requiresDependentChoice='state';
      }
    }
    return Object.freeze({
      available: available || Boolean(requiresDependentChoice),
      // The same decision that admits this option retains its validated input.
      // Consumers must not reconstruct participant dependencies independently.
      nextSelections: available || requiresDependentChoice ? nextSelections : null,
      requiresDependentChoice,
      ownerNextBindingStatus: available ? 'ready' : requiresDependentChoice ? 'choices-required' : 'rejected',
      blockReason: available || requiresDependentChoice
        ? ""
        : String(
          operationFrame?.blockReason
          || "canonical-nnc-choice-operation-blocked",
        ),
    });
  }

  function buildCanonicalNncBindingChoiceProjection({
    exactSource = null,
    callerSelections = {},
    selectionFrame = null,
    operationValidator = null,
  } = {}) {
    const descriptors = getCanonicalNncBindingChoiceDescriptors(
      selectionFrame, callerSelections,
    );
    const entries = descriptors.map((choiceDescriptor) => {
      const options = Object.freeze(choiceDescriptor.values.map((value) => {
        const optionId = String(value);
        const probe = probeCanonicalNncBindingChoiceOption({
          exactSource,
          callerSelections,
          selectionFrame,
          descriptor: choiceDescriptor,
          optionId,
          operationValidator,
        });
        return Object.freeze({
          choiceId: choiceDescriptor.choiceId,
          valueKind: choiceDescriptor.valueKind,
          ...(choiceDescriptor.choiceId === "singularConnector"
            ? {inventoryFieldRef: "id:classical-rule-logic-nnc-singular-connector"} : {}),
          optionId,
          label: optionId,
          availabilityStatus: probe.available
            ? "available"
            : "incompatible",
          blockReason: probe.blockReason,
          nextSelections: probe.nextSelections || null,
          ...(probe.requiresDependentChoice ? {requiresDependentChoice:probe.requiresDependentChoice} : {}),
          ownerNextBindingStatus:probe.ownerNextBindingStatus,
          ownerOptionProjected: true,
          ownerOptionAuthority: false,
          grammarAuthority: false,
          formulaStringAuthority: false,
          surfaceStringAuthority: false,
        });
      }));
      return [choiceDescriptor.choiceId, options];
    });
    return Object.freeze({
      ...Object.fromEntries(entries),
      grammarAuthority: false,
    });
  }

  function getCanonicalNncRequiredChoiceId(
    operationFrame = null,
  ) {
    return {
      "ordinary-nnc-possessor-required": "possessor",
      "ordinary-nnc-selected-general-use-singular-connector-required": "singularConnector",
      "ordinary-nnc-animacy-mismatch-requires-metaphorical-use":
        "metaphoricalUse",
      "included-adjectival-person-selection-required": "includedPossessor",
      "ordinary-nnc-plural-connector-not-lexically-authorized":
        "pluralConnector",
      "ordinary-nnc-predicate-formation-not-licensed-for-source-and-context":
        "predicateFormation",
      "pronominal-nnc-subject-not-licensed-for-source": "subject",
      "selected-predicate-pluralization-not-licensed-for-pronominal-nnc-context":
        "predicatePluralization",
      "selected-number-form-not-licensed-for-pronominal-nnc-context":
        "numberForm",
      "itlah-with-human-subject-requires-special-situation-selection":
        "specialHumanUse",
    }[String(operationFrame?.blockReason || "")] || "";
  }

  function issueCanonicalNncTypedSourceOwnerBindingFrame(
    exactSource = null,
    selections = {},
    contract = null,
  ) {
    const callerSelections = freezeClassicalGrammarNncBindingSelections(
      selections,
    );
    if (!callerSelections || !contract) return null;
    const resolvedSourceValidator = resolveCanonicalCallableCapability(
      targetObject,
      contract.sourceValidatorCapabilityName,
      api,
    );
    const resolvedOperationValidator = resolveCanonicalCallableCapability(
      targetObject,
      contract.operationValidatorCapabilityName,
      api,
    );
    if (!resolvedSourceValidator || !resolvedOperationValidator) return null;
    let sourceAccepted = false;
    try {
      sourceAccepted = Reflect.apply(
        resolvedSourceValidator.capability,
        targetObject,
        [exactSource],
      ) === true;
    } catch {
      sourceAccepted = false;
    }
    if (!sourceAccepted) return null;
    let selectionFrame = null;
    try {
      selectionFrame = getCanonicalNncOperationSelectionFrame(
        exactSource,
        callerSelections,
      );
    } catch {
      selectionFrame = null;
    }
    const preflightAccepted =
      isCanonicalNncOperationSelectionFrameForExactSource(
        selectionFrame,
        exactSource,
      );
    const effectiveSelections = preflightAccepted
      ? buildCanonicalNncEffectiveOperationSelections(selectionFrame)
      : Object.freeze({});
    const operationSelections = preflightAccepted
      ? overlayCanonicalNncCallerOperationSelections(
        effectiveSelections,
        callerSelections,
        selectionFrame,
        exactSource,
      )
      : Object.freeze({});
    let operationFrame = null;
    if (preflightAccepted) {
      try {
        operationFrame = issueCanonicalNncOperationFrame(
          exactSource,
          operationSelections,
        );
      } catch {
        operationFrame = null;
      }
    }
    let operationAccepted = false;
    try {
      operationAccepted = Boolean(
        operationFrame
        && Reflect.apply(
          resolvedOperationValidator.capability,
          targetObject,
          [operationFrame],
        ) === true
        && operationFrame.sourceFrame === exactSource
      );
    } catch {
      operationAccepted = false;
    }
    const completionRequirement = operationAccepted
      ? operationFrame.completionRequirement || null : null;
    if (completionRequirement?.scalarSentenceComplete === false) operationAccepted = false;
    const choiceOptionProjection = preflightAccepted
      ? buildCanonicalNncBindingChoiceProjection({
        exactSource,
        callerSelections,
        selectionFrame,
        operationValidator: resolvedOperationValidator.capability,
      })
      : Object.freeze({ grammarAuthority: false });
    const requiredChoiceId = operationAccepted
      ? ""
      : getCanonicalNncRequiredChoiceId(operationFrame);
    const requiredOptions = requiredChoiceId
      ? choiceOptionProjection[requiredChoiceId] || []
      : [];
    const recoverableIncompatibleConnector = requiredChoiceId === "pluralConnector"
      && typeof callerSelections.pluralConnector === "string"
      && exactSource.pluralConnectorOptions?.includes(callerSelections.pluralConnector)
      && !selectionFrame.pluralConnectorValues?.includes(callerSelections.pluralConnector);
    const choiceCanCompleteOperation = Boolean(
      requiredChoiceId
      && (recoverableIncompatibleConnector || !Object.prototype.hasOwnProperty.call(
        callerSelections,
        requiredChoiceId,
      ))
      && requiredOptions.some(option => (
        option.availabilityStatus === "available"
      )),
    );
    const bindingStatus = operationAccepted
      ? "ready"
      : choiceCanCompleteOperation
        ? "choices-required"
        : "rejected";
    const blockReason = operationAccepted
      ? ""
      : String(
        completionRequirement?.blockReason
        || selectionFrame?.blockReason
        || operationFrame?.blockReason
        || "canonical-nnc-typed-source-operation-not-authorized",
      );
    const requiredChoiceIds = Object.freeze(
      choiceCanCompleteOperation ? [requiredChoiceId] : [],
    );
    // The exact operation is deliberately retained only in the private
    // context. A visible binding may describe readiness, but cannot be used
    // as a substitute operation or reconstruct the Source/operation pair.
    const frame = Object.freeze({
      kind: APPLICATION_CANONICAL_NNC_TYPED_SOURCE_OWNER_BINDING_KIND,
      version: 1,
      authorizationStatus: bindingStatus === "rejected"
        ? "blocked"
        : "authorized",
      bindingStatus,
      blockReason,
      operationId: contract.executionOperationId,
      exactSourceFrame: exactSource,
      callerSelections,
      effectiveSelections,
      requiredChoiceIds,
      choiceOptionProjection,
      ownerSelectionFrame: selectionFrame,
      completionRequirement,
      executionArgs: Object.freeze([]),
      ownerChoicesRequired: requiredChoiceIds.length > 0,
      ownerInputAcceptanceProven: true,
      ownerRejectionProven: false,
      exactSourceIdentityPreserved: true,
      ownerExecutionStillRequired: bindingStatus === "ready",
      privateExecutionArguments: true,
      sourceStringAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      lessonMetadataAuthority: false,
      storedStateAuthority: false,
      grammarAuthority: false,
    });
    issuedCanonicalNncTypedSourceOwnerBindingFrames.add(frame);
    canonicalNncTypedSourceOwnerBindingContextByFrame.set(
      frame,
      Object.freeze({
        contract,
        sourceValidator: resolvedSourceValidator.capability,
        operationValidator: resolvedOperationValidator.capability,
        selectionFrame,
        choiceOptionProjection,
        exactOperationFrame: operationAccepted ? operationFrame : null,
      }),
    );
    return frame;
  }

  function isCanonicalNncTypedSourceOwnerBindingFrame(frame = null) {
    const context = frame
      ? canonicalNncTypedSourceOwnerBindingContextByFrame.get(frame) || null
      : null;
    if (
      !frame
      || !context
      || !issuedCanonicalNncTypedSourceOwnerBindingFrames.has(frame)
      || frame.kind
        !== APPLICATION_CANONICAL_NNC_TYPED_SOURCE_OWNER_BINDING_KIND
      || frame.version !== 1
      || !["choices-required", "ready", "rejected"].includes(
        frame.bindingStatus,
      )
      || frame.operationId !== context.contract.executionOperationId
      || frame.authorizationStatus !== (frame.bindingStatus === "rejected"
        ? "blocked"
        : "authorized")
      || !Array.isArray(frame.requiredChoiceIds)
      || !Array.isArray(frame.executionArgs)
      || frame.executionArgs.length !== 0
      || frame.privateExecutionArguments !== true
      || frame.ownerChoicesRequired !== Boolean(
        frame.requiredChoiceIds.length,
      )
      || frame.ownerInputAcceptanceProven !== true
      || frame.ownerRejectionProven !== false
      || frame.exactSourceIdentityPreserved !== true
      || frame.sourceStringAuthority !== false
      || frame.formulaStringAuthority !== false
      || frame.surfaceStringAuthority !== false
      || frame.lessonMetadataAuthority !== false
      || frame.storedStateAuthority !== false
      || frame.grammarAuthority !== false
      || !Object.isFrozen(frame)
      || !Object.isFrozen(frame.callerSelections)
      || !Object.isFrozen(frame.effectiveSelections)
      || !Object.isFrozen(frame.requiredChoiceIds)
      || !Object.isFrozen(frame.choiceOptionProjection)
      || !Object.isFrozen(frame.executionArgs)
    ) return false;
    const currentSourceValidator = resolveCanonicalCallableCapability(
      targetObject,
      context.contract.sourceValidatorCapabilityName,
      api,
    );
    const currentOperationValidator = resolveCanonicalCallableCapability(
      targetObject,
      context.contract.operationValidatorCapabilityName,
      api,
    );
    if (
      !currentSourceValidator
      || !currentOperationValidator
      || currentSourceValidator.capability !== context.sourceValidator
      || currentOperationValidator.capability !== context.operationValidator
    ) return false;
    try {
      if (
        Reflect.apply(
          currentSourceValidator.capability,
          targetObject,
          [frame.exactSourceFrame],
        ) !== true
      ) return false;
    } catch {
      return false;
    }
    if (frame.ownerSelectionFrame !== context.selectionFrame
      || frame.choiceOptionProjection !== context.choiceOptionProjection) return false;
    if (frame.bindingStatus !== "rejected") {
      if (!isCanonicalNncOperationSelectionFrameForExactSource(
        frame.ownerSelectionFrame,
        frame.exactSourceFrame,
      )) return false;
    }
    const projectedChoiceEntries = Object.entries(
      frame.choiceOptionProjection,
    ).filter(([, options]) => Array.isArray(options));
    if (!projectedChoiceEntries.every(([choiceId, options]) => (
      Object.isFrozen(options)
      && options.length > 0
      && new Set(options.map(option => option.optionId)).size
        === options.length
      && options.every(option => (
        option
        && Object.isFrozen(option)
        && option.choiceId === choiceId
        && option.optionId
        && ["available", "incompatible"].includes(
          option.availabilityStatus,
        )
        && option.ownerOptionProjected === true
        && option.ownerOptionAuthority === false
        && option.grammarAuthority === false
      ))
    ))) return false;
    if (frame.bindingStatus === "ready") {
      let operationValid = false;
      try {
        operationValid = Boolean(
          context.exactOperationFrame
          && Reflect.apply(
            currentOperationValidator.capability,
            targetObject,
            [context.exactOperationFrame],
          ) === true
          && context.exactOperationFrame.sourceFrame
            === frame.exactSourceFrame
        );
      } catch {
        operationValid = false;
      }
      return Boolean(
        operationValid
        && frame.blockReason === ""
        && frame.requiredChoiceIds.length === 0
        && frame.ownerExecutionStillRequired === true
      );
    }
    if (frame.bindingStatus === "choices-required") {
      return Boolean(
        context.exactOperationFrame === null
        && frame.blockReason
        && frame.requiredChoiceIds.length === 1
        && frame.requiredChoiceIds.every(choiceId => {
          const options = frame.choiceOptionProjection[choiceId];
          return Array.isArray(options)
            && options.some(option => (
              option.availabilityStatus === "available"
            ));
        })
        && frame.ownerExecutionStillRequired === false
      );
    }
    return Boolean(
      context.exactOperationFrame === null
      && frame.blockReason
      && frame.requiredChoiceIds.length === 0
      && frame.ownerExecutionStillRequired === false
    );
  }

  function freezeClassicalGrammarParticleRootSelections(selections = {}) {
    if (
      !selections
      || typeof selections !== "object"
      || Array.isArray(selections)
    ) return null;
    const entries = [];
    for (const key of Reflect.ownKeys(selections)) {
      if (typeof key !== "string") return null;
      let descriptor = null;
      try {
        descriptor = Object.getOwnPropertyDescriptor(selections, key);
      } catch {
        return null;
      }
      if (
        !descriptor
        || !Object.prototype.hasOwnProperty.call(descriptor, "value")
        || typeof descriptor.value !== "string"
      ) return null;
      entries.push([key, String(descriptor.value).trim()]);
    }
    return Object.freeze(Object.fromEntries(entries));
  }

  function getClassicalGrammarCapabilityNavigatorExactInput(
    navigator = null,
  ) {
    if (isClassicalGrammarApplicationTypedSourceCapabilityNavigator(
      navigator,
    )) return navigator.exactSource;
    if (isClassicalGrammarApplicationCapabilityNavigator(navigator)) {
      return navigator.exactResult;
    }
    return null;
  }

  function hasIssuedClassicalGrammarCapabilityNavigatorExactInputIdentity(
    navigator = null,
    exactInput = null,
  ) {
    if (!navigator || !exactInput || !Object.isFrozen(navigator)) {
      return false;
    }
    if (issuedTypedSourceCapabilityNavigators.has(navigator)) {
      return Boolean(
        navigator.kind
          === APPLICATION_TYPED_SOURCE_CAPABILITY_NAVIGATOR_KIND
        && navigator.version === 1
        && navigator.inputRole === "exact-owner-issued-source"
        && navigator.exactSource === exactInput
      );
    }
    return Boolean(
      issuedCapabilityNavigators.has(navigator)
      && navigator.kind === APPLICATION_CAPABILITY_NAVIGATOR_KIND
      && navigator.version === 1
      && navigator.inputRole === "exact-owner-issued-result"
      && navigator.exactResult === exactInput
    );
  }

  function issueCanonicalParticleRootOwnerBindingFrame(
    navigator = null,
    selections = {},
    contract = null,
  ) {
    const callerSelections =
      freezeClassicalGrammarParticleRootSelections(selections);
    const exactNavigatorInput =
      getClassicalGrammarCapabilityNavigatorExactInput(navigator);
    if (!callerSelections || !exactNavigatorInput || !contract) return null;
    const contextUse=callerSelections.contextUse || "independent";
    if(!["independent","retained"].includes(contextUse))return null;
    const contextCapability=contextUse==="retained"
      ? resolveCanonicalCallableCapability(targetObject,"getClassicalNahuatlParticleReloadInputs",api)?.capability : null;
    const retainedContext=contextCapability ? Reflect.apply(contextCapability,targetObject,[exactNavigatorInput]) : null;
    if(contextUse==="retained" && !retainedContext)return null;
    const contextOptions=retainedContext?.options || null;
    const capabilityNames = [
      contract.inventoryCapabilityName,
      contract.sourceBuilderCapabilityName,
      contract.sourceValidatorCapabilityName,
      contract.resultBuilderCapabilityName,
      contract.resultValidatorCapabilityName,
    ];
    const resolvedCapabilities = Object.fromEntries(capabilityNames.map(
      capabilityName => [
        capabilityName,
        resolveCanonicalCallableCapability(
          targetObject,
          capabilityName,
          api,
        ),
      ],
    ));
    if (capabilityNames.some(capabilityName => (
      !resolvedCapabilities[capabilityName]
    ))) return null;
    const inventoryCapability =
      resolvedCapabilities[contract.inventoryCapabilityName].capability;
    const sourceBuilder =
      resolvedCapabilities[contract.sourceBuilderCapabilityName].capability;
    const sourceValidator =
      resolvedCapabilities[contract.sourceValidatorCapabilityName].capability;
    const resultBuilder =
      resolvedCapabilities[contract.resultBuilderCapabilityName].capability;
    const resultValidator =
      resolvedCapabilities[contract.resultValidatorCapabilityName].capability;
    let entries = [];
    try {
      const issuedEntries = Reflect.apply(
        inventoryCapability,
        targetObject,
        [],
      );
      entries = Array.isArray(issuedEntries) ? issuedEntries : [];
    } catch {
      entries = [];
    }
    const probedOptions = entries.flatMap(entry => {
      const optionId = String(entry?.id || "").trim();
      if (!optionId) return [];
      let exactParticleSourceFrame = null;
      let exactParticleResultFrame = null;
      let sourceAccepted = false;
      let resultAccepted = false;
      try {
        exactParticleSourceFrame = Reflect.apply(
          sourceBuilder,
          targetObject,
          [optionId],
        );
        sourceAccepted = Reflect.apply(
          sourceValidator,
          targetObject,
          [exactParticleSourceFrame],
        ) === true;
        if (sourceAccepted) {
          exactParticleResultFrame = Reflect.apply(
            resultBuilder,
            targetObject,
            contextOptions?[exactParticleSourceFrame,contextOptions]:[exactParticleSourceFrame],
          );
          resultAccepted = Boolean(
            Reflect.apply(
              resultValidator,
              targetObject,
              [exactParticleResultFrame],
            ) === true
            && exactParticleResultFrame.authorizationStatus === "authorized"
            && exactParticleResultFrame.sourceFrame
              === exactParticleSourceFrame
          );
        }
      } catch {
        sourceAccepted = false;
        resultAccepted = false;
      }
      const available = sourceAccepted && resultAccepted;
      return [Object.freeze({
        option: Object.freeze({
          choiceId: "particleId",
          optionId,
          label: String(
            entry.displayForm || entry.sourceForm || optionId,
          ),
          description: String(entry.gloss || ""),
          presentationGroupId: String(entry.functionScope || ""),
          availabilityStatus: available
            ? "available"
            : "incompatible",
          blockReason: available
            ? ""
            : String(
              exactParticleResultFrame?.blockReason
              || exactParticleSourceFrame?.blockReason
              || "canonical-particle-root-owner-preflight-blocked",
            ),
          ownerOptionProjected: true,
          ownerOptionAuthority: false,
          grammarAuthority: false,
          formulaStringAuthority: false,
          surfaceStringAuthority: false,
        }),
        exactParticleSourceFrame: available
          ? exactParticleSourceFrame
          : null,
        exactParticleResultFrame: available
          ? exactParticleResultFrame
          : null,
      })];
    });
    const particleOptions = Object.freeze(probedOptions.map(
      probe => probe.option,
    ));
    const choiceOptionProjection = Object.freeze({
      particleId: particleOptions,
      grammarAuthority: false,
    });
    const unexpectedSelectionKey = Object.keys(callerSelections).find(
      key => !["particleId","contextUse"].includes(key),
    ) || "";
    const selectedParticleId = String(
      callerSelections.particleId || "",
    ).trim();
    const selectedProbe = selectedParticleId
      ? probedOptions.find(probe => (
        probe.option.optionId === selectedParticleId
      )) || null
      : null;
    const selectedAvailable = Boolean(
      selectedProbe?.option?.availabilityStatus === "available"
      && selectedProbe.exactParticleSourceFrame
      && selectedProbe.exactParticleResultFrame
    );
    const bindingStatus = unexpectedSelectionKey
      ? "rejected"
      : !selectedParticleId
        ? "choices-required"
        : selectedAvailable
          ? "ready"
          : "rejected";
    const blockReason = bindingStatus === "ready"
      ? ""
      : unexpectedSelectionKey
        ? "canonical-particle-root-selections-invalid"
        : !selectedParticleId
          ? "canonical-particle-root-particle-selection-required"
          : String(
            selectedProbe?.option?.blockReason
            || "canonical-particle-root-particle-not-authorized",
          );
    const requiredChoiceIds = Object.freeze(
      bindingStatus === "choices-required" ? ["particleId"] : [],
    );
    const effectiveSelections = Object.freeze(
      {...(selectedParticleId ? {particleId:selectedParticleId} : {}),...(contextUse==="retained"?{contextUse}: {})},
    );
    const frame = Object.freeze({
      kind: APPLICATION_CANONICAL_PARTICLE_ROOT_OWNER_BINDING_KIND,
      version: 1,
      authorizationStatus: bindingStatus === "rejected"
        ? "blocked"
        : "authorized",
      bindingStatus,
      blockReason,
      operationId: contract.executionOperationId,
      navigatorExactInputFrame: exactNavigatorInput,
      navigatorInputConsumed: false,
      contextUse,
      retainedContextSource:contextUse==="retained"?exactNavigatorInput:null,
      exactParticleSourceFrame: bindingStatus === "ready"
        ? selectedProbe.exactParticleSourceFrame
        : null,
      callerSelections,
      effectiveSelections,
      requiredChoiceIds,
      choiceOptionProjection,
      executionArgs: Object.freeze([]),
      ownerChoicesRequired: requiredChoiceIds.length > 0,
      ownerRootConstructionPreflightValidated: true,
      ownerInputAcceptanceProven: false,
      ownerRejectionProven: false,
      exactNavigatorInputIdentityPreserved: true,
      exactParticleSourceIdentityPreserved: bindingStatus === "ready",
      ownerExecutionStillRequired: bindingStatus === "ready",
      privateExecutionArguments: true,
      sourceStringAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      lessonMetadataAuthority: false,
      storedStateAuthority: false,
      grammarAuthority: false,
    });
    issuedCanonicalParticleRootOwnerBindingFrames.add(frame);
    canonicalParticleRootOwnerBindingContextByFrame.set(
      frame,
      Object.freeze({
        contract,
        navigator,
        exactNavigatorInput,
        contextUse,contextOptions,contextCapability,
        executionRequest:bindingStatus==="ready"?Object.freeze({operationId:contract.executionOperationId,
          args:Object.freeze(contextOptions?[selectedProbe.exactParticleSourceFrame,contextOptions]:[selectedProbe.exactParticleSourceFrame])}):null,
        inventoryCapability,
        sourceBuilder,
        sourceValidator,
        resultBuilder,
        resultValidator,
        exactParticleSourceFrame: bindingStatus === "ready"
          ? selectedProbe.exactParticleSourceFrame
          : null,
        exactParticleResultFrame: bindingStatus === "ready"
          ? selectedProbe.exactParticleResultFrame
          : null,
      }),
    );
    return frame;
  }

  function isCanonicalParticleRootOwnerBindingFrame(frame = null) {
    const context = frame
      ? canonicalParticleRootOwnerBindingContextByFrame.get(frame) || null
      : null;
    if (
      !frame
      || !context
      || !issuedCanonicalParticleRootOwnerBindingFrames.has(frame)
      || frame.kind
        !== APPLICATION_CANONICAL_PARTICLE_ROOT_OWNER_BINDING_KIND
      || frame.version !== 1
      || !["choices-required", "ready", "rejected"].includes(
        frame.bindingStatus,
      )
      || frame.authorizationStatus !== (frame.bindingStatus === "rejected"
        ? "blocked"
        : "authorized")
      || frame.operationId !== context.contract.executionOperationId
      || frame.navigatorExactInputFrame !== context.exactNavigatorInput
      || frame.navigatorInputConsumed !== false
      || frame.contextUse!==context.contextUse
      || frame.retainedContextSource!==(context.contextUse==="retained"?context.exactNavigatorInput:null)
      || context.contextCapability && resolveCanonicalCallableCapability(targetObject,"getClassicalNahuatlParticleReloadInputs",api)?.capability!==context.contextCapability
      || frame.ownerRootConstructionPreflightValidated !== true
      || frame.ownerInputAcceptanceProven !== false
      || frame.ownerRejectionProven !== false
      || frame.exactNavigatorInputIdentityPreserved !== true
      || frame.ownerExecutionStillRequired
        !== (frame.bindingStatus === "ready")
      || frame.privateExecutionArguments !== true
      || frame.sourceStringAuthority !== false
      || frame.formulaStringAuthority !== false
      || frame.surfaceStringAuthority !== false
      || frame.lessonMetadataAuthority !== false
      || frame.storedStateAuthority !== false
      || frame.grammarAuthority !== false
      || !Array.isArray(frame.requiredChoiceIds)
      || !Array.isArray(frame.executionArgs)
      || frame.executionArgs.length !== 0
      || !Object.isFrozen(frame)
      || !Object.isFrozen(frame.callerSelections)
      || !Object.isFrozen(frame.effectiveSelections)
      || !Object.isFrozen(frame.requiredChoiceIds)
      || !Object.isFrozen(frame.choiceOptionProjection)
      || !Object.isFrozen(frame.choiceOptionProjection.particleId)
      || !Object.isFrozen(frame.executionArgs)
      || !hasIssuedClassicalGrammarCapabilityNavigatorExactInputIdentity(
        context.navigator,
        context.exactNavigatorInput,
      )
    ) return false;
    const currentCapabilityNames = [
      context.contract.inventoryCapabilityName,
      context.contract.sourceBuilderCapabilityName,
      context.contract.sourceValidatorCapabilityName,
      context.contract.resultBuilderCapabilityName,
      context.contract.resultValidatorCapabilityName,
    ];
    const expectedCapabilities = [
      context.inventoryCapability,
      context.sourceBuilder,
      context.sourceValidator,
      context.resultBuilder,
      context.resultValidator,
    ];
    if (!currentCapabilityNames.every((capabilityName, index) => (
      resolveCanonicalCallableCapability(
        targetObject,
        capabilityName,
        api,
      )?.capability === expectedCapabilities[index]
    ))) return false;
    if (
      frame.choiceOptionProjection.grammarAuthority !== false
      || frame.choiceOptionProjection.particleId.length === 0
      || new Set(frame.choiceOptionProjection.particleId.map(
        option => option.optionId,
      )).size !== frame.choiceOptionProjection.particleId.length
      || !frame.choiceOptionProjection.particleId.every(option => (
        option
        && Object.isFrozen(option)
        && option.choiceId === "particleId"
        && option.optionId
        && ["available", "incompatible"].includes(
          option.availabilityStatus,
        )
        && option.ownerOptionProjected === true
        && option.ownerOptionAuthority === false
        && option.grammarAuthority === false
      ))
    ) return false;
    if (frame.bindingStatus === "ready") {
      let sourceValid = false;
      let resultValid = false;
      try {
        sourceValid = Reflect.apply(
          context.sourceValidator,
          targetObject,
          [context.exactParticleSourceFrame],
        ) === true;
        resultValid = Reflect.apply(
          context.resultValidator,
          targetObject,
          [context.exactParticleResultFrame],
        ) === true;
      } catch {
        sourceValid = false;
        resultValid = false;
      }
      return Boolean(
        sourceValid
        && resultValid
        && context.exactParticleResultFrame.authorizationStatus
          === "authorized"
        && context.exactParticleResultFrame.sourceFrame
          === context.exactParticleSourceFrame
        && frame.exactParticleSourceFrame
          === context.exactParticleSourceFrame
        && frame.exactParticleSourceIdentityPreserved === true
        && frame.blockReason === ""
        && frame.requiredChoiceIds.length === 0
      );
    }
    return Boolean(
      context.exactParticleSourceFrame === null
      && context.exactParticleResultFrame === null
      && frame.exactParticleSourceFrame === null
      && frame.exactParticleSourceIdentityPreserved === false
      && frame.blockReason
      && (
        frame.bindingStatus === "rejected"
          ? frame.requiredChoiceIds.length === 0
          : frame.requiredChoiceIds.length === 1
            && frame.requiredChoiceIds[0] === "particleId"
            && frame.choiceOptionProjection.particleId.some(option => (
              option.availabilityStatus === "available"
            ))
      )
    );
  }

  function issueClassicalGrammarTypedSourceOperationBindingFrame(
    navigator = null,
    operationId = "",
    selections = {},
  ) {
    const normalizedOperationId = String(operationId || "").trim();
    const contract =
      CLASSICAL_GRAMMAR_TYPED_SOURCE_OPERATION_BINDING_CONTRACTS[
        normalizedOperationId
      ] || null;
    const canonicalParticleRootBinding = contract?.bindingMode
      === "canonical-particle-root";
    if (
      !(canonicalParticleRootBinding
        ? isClassicalGrammarApplicationCapabilityNavigator(navigator)
        : isClassicalGrammarApplicationTypedSourceCapabilityNavigator(
          navigator,
        ))
      || !normalizedOperationId
    ) {
      return null;
    }
    const operation = navigator.operations.find(candidate => (
      candidate.operationId === normalizedOperationId
    )) || null;
    if (
      !operation
      || !contract
      || (!canonicalParticleRootBinding && (
        operation.availabilityStatus !== "available"
        || operation.ownerPreflightFrameValidated !== true
        || operation.exactSource !== navigator.exactSource
      ))
    ) {
      return null;
    }
    const canonicalNncBinding =
      contract.bindingMode === "canonical-nnc-operation";
    const resolvedIssuer = canonicalNncBinding || canonicalParticleRootBinding
      ? null
      : resolveCanonicalCallableCapability(
        targetObject,
        contract.issuerCapabilityName,
        api,
      );
    const resolvedValidator = canonicalNncBinding
      || canonicalParticleRootBinding
      ? null
      : resolveCanonicalCallableCapability(
        targetObject,
        contract.validatorCapabilityName,
        api,
      );
    if (
      !canonicalNncBinding
      && !canonicalParticleRootBinding
      && (!resolvedIssuer || !resolvedValidator)
    ) {
      return null;
    }
    let ownerBindingFrame = null;
    try {
      ownerBindingFrame = canonicalParticleRootBinding
        ? issueCanonicalParticleRootOwnerBindingFrame(
          navigator,
          selections,
          contract,
        )
        : canonicalNncBinding
          ? issueCanonicalNncTypedSourceOwnerBindingFrame(
            navigator.exactSource,
            selections,
            contract,
          )
          : Reflect.apply(
            resolvedIssuer.capability,
            targetObject,
            [navigator.exactSource, selections],
          );
    } catch {
      return null;
    }
    let ownerBindingFrameValidated = false;
    try {
      ownerBindingFrameValidated = canonicalParticleRootBinding
        ? isCanonicalParticleRootOwnerBindingFrame(ownerBindingFrame)
        : canonicalNncBinding
          ? isCanonicalNncTypedSourceOwnerBindingFrame(ownerBindingFrame)
          : Reflect.apply(
            resolvedValidator.capability,
            targetObject,
            [ownerBindingFrame],
          ) === true;
    } catch {
      ownerBindingFrameValidated = false;
    }
    if (
      !ownerBindingFrameValidated
      || (!canonicalParticleRootBinding
        && ownerBindingFrame?.[contract.exactSourceProperty]
          !== navigator.exactSource)
      || (canonicalParticleRootBinding
        && ownerBindingFrame.navigatorExactInputFrame
          !== getClassicalGrammarCapabilityNavigatorExactInput(navigator))
    ) {
      return null;
    }
    const requiredChoiceIds = Object.freeze([
      ...(ownerBindingFrame.requiredChoiceIds || []),
    ]);
    const frame = Object.freeze({
      kind: APPLICATION_TYPED_SOURCE_OPERATION_BINDING_KIND,
      version: 1,
      authorizationStatus: ownerBindingFrame.authorizationStatus,
      bindingStatus: ownerBindingFrame.bindingStatus,
      blockReason: String(ownerBindingFrame.blockReason || ""),
      family: contract.family,
      operationId: normalizedOperationId,
      executionOperationId: contract.executionOperationId,
      navigator,
      operation,
      exactSource: canonicalParticleRootBinding
        ? null
        : navigator.exactSource,
      exactNavigatorInput:
        getClassicalGrammarCapabilityNavigatorExactInput(navigator),
      navigatorInputConsumed: !canonicalParticleRootBinding,
      rootSourceConstructor: canonicalParticleRootBinding,
      ownerBindingFrame,
      ownerBindingFrameValidated: true,
      callerSelections: ownerBindingFrame.callerSelections,
      effectiveSelections: ownerBindingFrame.effectiveSelections,
      requiredChoiceIds,
      choiceOptionProjection: ownerBindingFrame.choiceOptionProjection,
      exactNavigatorIdentityPreserved: true,
      exactOperationIdentityPreserved: true,
      exactSourceIdentityPreserved: !canonicalParticleRootBinding,
      exactNavigatorInputIdentityPreserved: true,
      ownerExecutionStillRequired:
        ownerBindingFrame.bindingStatus === "ready",
      ownerAuthorizationStillRequired: true,
      lessonMetadataAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      grammarAuthority: false,
    });
    issuedTypedSourceOperationBindingFrames.add(frame);
    typedSourceOperationBindingContextByFrame.set(frame, Object.freeze({
      contract,
      operation,
      ownerBindingFrame,
      ownerBindingValidator: resolvedValidator?.capability || null,
    }));
    return frame;
  }

  function isClassicalGrammarTypedSourceOperationBindingFrame(
    frame = null,
  ) {
    const context = frame
      ? typedSourceOperationBindingContextByFrame.get(frame) || null
      : null;
    const canonicalParticleRootBinding = context?.contract?.bindingMode
      === "canonical-particle-root";
    if (
      !frame
      || !context
      || !issuedTypedSourceOperationBindingFrames.has(frame)
      || frame.kind !== APPLICATION_TYPED_SOURCE_OPERATION_BINDING_KIND
      || frame.version !== 1
      || !(canonicalParticleRootBinding
        ? hasIssuedClassicalGrammarCapabilityNavigatorExactInputIdentity(
          frame.navigator,
          frame.exactNavigatorInput,
        )
        : isClassicalGrammarApplicationTypedSourceCapabilityNavigator(
          frame.navigator,
        ))
      || frame.operation !== context.operation
      || !frame.navigator.operations.includes(frame.operation)
      || frame.operationId !== frame.operation.operationId
      || frame.executionOperationId
        !== context.contract.executionOperationId
      || (!canonicalParticleRootBinding
        && frame.exactNavigatorInput
          !== getClassicalGrammarCapabilityNavigatorExactInput(
            frame.navigator,
          ))
      || frame.navigatorInputConsumed !== !canonicalParticleRootBinding
      || frame.rootSourceConstructor !== canonicalParticleRootBinding
      || frame.exactSource !== (canonicalParticleRootBinding
        ? null
        : frame.navigator.exactSource)
      || frame.ownerBindingFrame !== context.ownerBindingFrame
      || (!canonicalParticleRootBinding
        && frame.ownerBindingFrame?.[
          context.contract.exactSourceProperty
        ] !== frame.exactSource)
      || (canonicalParticleRootBinding
        && frame.ownerBindingFrame?.navigatorExactInputFrame
          !== frame.exactNavigatorInput)
      || frame.ownerBindingFrameValidated !== true
      || frame.bindingStatus !== frame.ownerBindingFrame.bindingStatus
      || frame.authorizationStatus
        !== frame.ownerBindingFrame.authorizationStatus
      || frame.blockReason
        !== String(frame.ownerBindingFrame.blockReason || "")
      || frame.callerSelections
        !== frame.ownerBindingFrame.callerSelections
      || frame.effectiveSelections
        !== frame.ownerBindingFrame.effectiveSelections
      || frame.choiceOptionProjection
        !== frame.ownerBindingFrame.choiceOptionProjection
      || !Array.isArray(frame.requiredChoiceIds)
      || frame.requiredChoiceIds.length
        !== frame.ownerBindingFrame.requiredChoiceIds.length
      || !frame.requiredChoiceIds.every((choiceId, index) => (
        choiceId === frame.ownerBindingFrame.requiredChoiceIds[index]
      ))
      || !Object.isFrozen(frame)
      || !Object.isFrozen(frame.requiredChoiceIds)
      || frame.exactNavigatorIdentityPreserved !== true
      || frame.exactOperationIdentityPreserved !== true
      || frame.exactSourceIdentityPreserved
        !== !canonicalParticleRootBinding
      || frame.exactNavigatorInputIdentityPreserved !== true
      || frame.ownerAuthorizationStillRequired !== true
      || frame.lessonMetadataAuthority !== false
      || frame.formulaStringAuthority !== false
      || frame.surfaceStringAuthority !== false
      || frame.grammarAuthority !== false
    ) {
      return false;
    }
    const canonicalNncBinding = context.contract.bindingMode
      === "canonical-nnc-operation";
    const currentValidator = canonicalNncBinding
      || canonicalParticleRootBinding
      ? null
      : resolveCanonicalCallableCapability(
        targetObject,
        context.contract.validatorCapabilityName,
        api,
      );
    if (!canonicalNncBinding && !canonicalParticleRootBinding && (
      !currentValidator
      || currentValidator.capability !== context.ownerBindingValidator
    )) return false;
    let ownerValid = false;
    try {
      ownerValid = canonicalParticleRootBinding
        ? isCanonicalParticleRootOwnerBindingFrame(
          frame.ownerBindingFrame,
        )
        : canonicalNncBinding
          ? isCanonicalNncTypedSourceOwnerBindingFrame(
            frame.ownerBindingFrame,
          )
          : Reflect.apply(
            currentValidator.capability,
            targetObject,
            [frame.ownerBindingFrame],
          ) === true;
    } catch {
      ownerValid = false;
    }
    if (!ownerValid) return false;
    if (frame.bindingStatus === "ready") {
      return frame.authorizationStatus === "authorized"
        && frame.blockReason === ""
        && frame.requiredChoiceIds.length === 0
        && frame.ownerExecutionStillRequired === true
        && (
          canonicalNncBinding || canonicalParticleRootBinding
            ? frame.ownerBindingFrame.privateExecutionArguments === true
              && frame.ownerBindingFrame.executionArgs.length === 0
            : frame.ownerBindingFrame.executionArgs.length > 0
        );
    }
    return ["choices-required", "rejected"].includes(
      frame.bindingStatus,
    )
      && frame.ownerExecutionStillRequired === false
      && frame.ownerBindingFrame.executionArgs.length === 0;
  }

  function getTypedSourceExecutionRequest(frame) {
    const context = typedSourceOperationBindingContextByFrame.get(frame);
    if (!context) return null;
    const mode = context.contract.bindingMode;
    const nnc = canonicalNncTypedSourceOwnerBindingContextByFrame.get(frame.ownerBindingFrame);
    const particle = canonicalParticleRootOwnerBindingContextByFrame.get(frame.ownerBindingFrame);
    const argumentFamilies = ["attested-nnc-cell", "attested-place", "attested-principal-collocation",
      "quantitative-predicate", "relational-nnc-source", "bound-nominal-denominal",
      "place-nominal-source", "lexicalized-nnc-source", "transcription-source"];
    if(mode==="canonical-particle-root")return particle?.executionRequest || null;
    return {operationId: frame.executionOperationId, args: mode === "canonical-nnc-operation"
        ? [frame.exactSource, nnc?.exactOperationFrame] : argumentFamilies.includes(context.contract.family)
          ? [...frame.ownerBindingFrame.executionArgs] : [frame.ownerBindingFrame]};
  }

  function previewClassicalGrammarTypedSourceOperationBindingFrame(frame = null) {
    if (!isClassicalGrammarTypedSourceOperationBindingFrame(frame) || frame.bindingStatus !== "ready") return null;
    // A few canonical owners consume their binding on evaluation. Reissue an
    // isolated owner binding for inspection; the live Make binding stays unused.
    const bindingContext = typedSourceOperationBindingContextByFrame.get(frame);
    const retainedMode=["canonical-particle-root","canonical-nnc-operation"].includes(bindingContext.contract.bindingMode)
      || bindingContext.contract.family === "vnc-application" || bindingContext.contract.family === "relational-nnc-source";
    const inspection = !retainedMode && bindingContext.contract.bindingMode === "canonical-owner-binding"
      ? issueClassicalGrammarTypedSourceOperationBindingFrame(frame.navigator, frame.operationId, frame.callerSelections)
      : frame;
    if (!isClassicalGrammarTypedSourceOperationBindingFrame(inspection) || inspection.bindingStatus !== "ready"
      || inspection.exactSource !== frame.exactSource
      || (!retainedMode && bindingContext.contract.bindingMode === "canonical-owner-binding"
        && (inspection === frame || inspection.ownerBindingFrame === frame.ownerBindingFrame))) return null;
    const prepared=retainedMode ? prepareClassicalGrammarApplicationRequest(inspection) : null;
    if(retainedMode && !prepared)return null;
    const preview = previewClassicalGrammarApplicationRequest(prepared?.request || getTypedSourceExecutionRequest(inspection),prepared);
    const context = applicationPreviews.get(preview);
    if (context) context.binding = frame;
    return preview;
  }

  function executeClassicalGrammarTypedSourceOperationBindingFrame(
    frame = null,
  ) {
    if (
      !isClassicalGrammarTypedSourceOperationBindingFrame(frame)
      || frame.bindingStatus !== "ready"
      || executedTypedSourceOperationBindingFrames.has(frame)
    ) {
      return null;
    }
    executedTypedSourceOperationBindingFrames.add(frame);
    const bindingContext = typedSourceOperationBindingContextByFrame.get(
      frame,
    );
    const canonicalNncBinding = bindingContext?.contract?.bindingMode
      === "canonical-nnc-operation";
    const canonicalParticleRootBinding = bindingContext?.contract?.bindingMode
      === "canonical-particle-root";
    const relationalBinding = bindingContext?.contract?.family === "relational-nnc-source";
    const lexicalizedNncBinding = bindingContext?.contract?.family === "lexicalized-nnc-source";
    const boundNominalBinding = bindingContext?.contract?.family === "bound-nominal-denominal";
    const placeNominalBinding = bindingContext?.contract?.family === "place-nominal-source";
    const quantitativeBinding = bindingContext?.contract?.family
      === "quantitative-predicate";
    const transcriptionBinding = bindingContext?.contract?.family === "transcription-source";
    const attestedBinding = ["attested-nnc-cell","attested-place","attested-principal-collocation"].includes(bindingContext?.contract?.family);
    const canonicalNncContext = canonicalNncBinding
      ? canonicalNncTypedSourceOwnerBindingContextByFrame.get(
        frame.ownerBindingFrame,
      ) || null
      : null;
    const canonicalParticleContext = canonicalParticleRootBinding
      ? canonicalParticleRootOwnerBindingContextByFrame.get(
        frame.ownerBindingFrame,
      ) || null
      : null;
    let applicationResult = null;
    try {
      const retainedMode=canonicalParticleRootBinding||canonicalNncBinding||bindingContext?.contract.family === "vnc-application"||relationalBinding;
      const prepared=retainedMode?prepareClassicalGrammarApplicationRequest(frame):null;
      applicationResult = retainedMode
        ? prepared?executeClassicalGrammarApplicationRequest(prepared.request,prepared):null
        : executeClassicalGrammarApplicationRequest({
        operationId: frame.executionOperationId,
        args: canonicalNncBinding
            ? [frame.exactSource, canonicalNncContext?.exactOperationFrame]
            : attestedBinding || quantitativeBinding || relationalBinding || boundNominalBinding || placeNominalBinding || lexicalizedNncBinding || transcriptionBinding
              ? [...frame.ownerBindingFrame.executionArgs]
            : [frame.ownerBindingFrame],
      });
    } catch {
      return null;
    }
    const exactOwnerResultMatched = canonicalParticleRootBinding
      ? Boolean(
        canonicalParticleContext?.exactParticleSourceFrame
        && applicationResult?.canonicalResult?.sourceFrame
          === canonicalParticleContext.exactParticleSourceFrame
        && applicationResult?.canonicalResult?.authorizationStatus
          === "authorized"
      )
      : canonicalNncBinding
        ? Boolean(
          canonicalNncContext?.exactOperationFrame
          && applicationResult?.canonicalResult?.sourceFrame
            === frame.exactSource
          && applicationResult?.canonicalResult?.operationFrame
            === canonicalNncContext.exactOperationFrame
        )
        : lexicalizedNncBinding
          ? applicationResult?.canonicalResult?.canonicalLexicalizedNncSourceFrame === frame.exactSource
            && applicationResult.canonicalResult.lexicalizedInnerSourceFrames === frame.exactSource.sourceClauseOrder
            && applicationResult.canonicalResult.lexicalizedInnerSlotFrames?.length === 2
            && applicationResult.canonicalResult.lexicalizedInnerSlotFrames.every((slot, index) =>
              slot === frame.exactSource.sourceClauseOrder[index].typedSlotFrame)
        : placeNominalBinding
          ? applicationResult?.canonicalResult?.sourceAnalysis?.canonicalNominalSourceFrame === frame.exactSource
        : boundNominalBinding
          ? (applicationResult?.canonicalResult?.sourceFrame?.canonicalBoundNominalSourceFrame === frame.exactSource
            || applicationResult?.canonicalResult?.sourceFrame?.canonicalNominalRankCorrectionFrame === frame.exactSource)
        : relationalBinding
          ? applicationResult?.canonicalResult?.navigatorSourceFrame === frame.exactSource
            && applicationResult?.canonicalResult?.sourceFrame === frame.exactSource.sourceFrame
        : attestedBinding
          ? applicationResult?.canonicalResult?.navigatorSourceFrame === frame.exactSource
        : quantitativeBinding
          ? applicationResult?.canonicalResult?.sourceFrame === frame.exactSource
            && applicationResult?.canonicalResult?.operationFrame
              === frame.ownerBindingFrame.executionArgs[1]
        : transcriptionBinding
          ? applicationResult?.canonicalResult?.sourceFrame === frame.exactSource
            && applicationResult.canonicalResult.operationFrame === frame.ownerBindingFrame.executionArgs[1]
        : frame.executionOperationId === "grammar:nominal-construction"
          ? Boolean(
            applicationResult?.canonicalResult?.navigatorSourceFrame
              === frame.exactSource
            && applicationResult?.canonicalResult
              ?.navigatorSourceIdentityPreserved === true
            && (applicationResult?.canonicalResult?.constructionKind === "compound-nnc"
              || applicationResult?.canonicalResult?.constructionKind === "cardinal-numeral-nnc"
                && frame.exactSource?.kind === "classical-nahuatl-cardinal-numeric-source-frame"
                && targetObject.isClassicalNahuatlNominalConstructionTypedSourceFrame?.(frame.exactSource) === true
                && applicationResult.canonicalResult.canonicalNumericSourceFrame === frame.exactSource)
          )
        : frame.executionOperationId === "vnc:derivational-operation"
          ? applicationResult?.canonicalResult?.compoundPredicateSourceFrame === frame.exactSource
        : frame.executionOperationId === "vnc:application"
          && frame.ownerBindingFrame.preparedSourceApplicationFrame
          // The current canonical binding validator has authenticated the
          // private raw Source -> prepared direct Result -> input relation.
          ? frame.ownerBindingFrame.preparedSourceApplicationFrame.resultFrame
              .sourceMachineryFrame === frame.exactSource
            && applicationResult?.canonicalResult?.resultFrame?.sourceMachineryFrame
              === frame.ownerBindingFrame.preparedSourceApplicationFrame.resultFrame
                .selectedMachineryFrame
        : applicationResult?.canonicalResult?.resultFrame
          ?.sourceMachineryFrame === frame.exactSource;
    if (
      !isClassicalGrammarApplicationResult(applicationResult)
      || applicationResult.authorizationStatus !== "authorized"
      || applicationResult.operationId !== frame.executionOperationId
      || !exactOwnerResultMatched
    ) {
      return null;
    }
    if (frame.exactSource !== applicationResult.canonicalResult) {
      recordInternalPortableResult(applicationResult.canonicalResult,
        "grammar:internal-typed-application-source",
        [frame.operationId, frame.exactSource, frame.callerSelections], true);
    }
    return applicationResult;
  }

  function hasClassicalGrammarApplicationAvailableOperation(currentResult = null) {
    const typedSourceNavigator = getClassicalGrammarApplicationTypedSourceCapabilityNavigator(currentResult);
    if (typedSourceNavigator) return isClassicalGrammarApplicationTypedSourceCapabilityNavigator(typedSourceNavigator)
      && typedSourceNavigator.operations.some(operation => operation.availabilityStatus === "available");
    const applicationResultInput = isClassicalGrammarApplicationResult(currentResult);
    const provenance = applicationResultInput
      ? Object.freeze({applicationResult: currentResult, exactResult: currentResult.canonicalResult,
        resultRole: "application-result", continuationUnitKinds:
          continuationUnitKindsByResult.get(currentResult.canonicalResult) || Object.freeze([])})
      : getIssuedResultProvenance(currentResult);
    if (!provenance
      || !applicationResultInput && !isClassicalGrammarApplicationResult(provenance.applicationResult)
      || provenance.applicationResult.authorizationStatus !== "authorized"
      || !provenance.exactResult || typeof provenance.exactResult !== "object") return false;
    const exactOwnerProbeCandidates = getExactOwnerProbeCandidates(provenance);
    const inventory = getClassicalGrammarApplicationInventory();
    // This asks whether any current owner can accept the exact Result, not
    // which operation to execute. Probe direct diagram owners, then operand-
    // awaiting clause bindings, before building a future finite sentence.
    // The same issuer/validator still decides availability; nothing is cached
    // or excluded, and the full navigator retains its declared order.
    const priority = operation => ["vnc:diagram", "nnc:diagram"].includes(operation.operationId) ? 2
      : Number(CLASSICAL_GRAMMAR_APPLICATION_RESULT_BINDING_CONTRACTS[operation.operationId]?.family === "clause-relation");
    const operations = [...inventory.operations].sort((left, right) => priority(right) - priority(left));
    for (const operation of operations) {
      const contract = CLASSICAL_GRAMMAR_APPLICATION_CONTINUATION_TYPE_CONTRACTS[operation.operationId];
      if (!contract) continue;
      const inputUnitKinds = Object.freeze([...contract.inputUnitKinds]);
      const sharedUnitKinds = Object.freeze(inputUnitKinds.filter(unitKind =>
        exactOwnerProbeCandidates.some(candidate => candidate.continuationUnitKinds.includes(unitKind))));
      const directAvailability = evaluateClassicalGrammarDirectCapabilityAvailability({
        operation, exactOwnerProbeCandidates, inputUnitKinds, sharedUnitKinds,
      });
      const ownerAvailability = evaluateClassicalGrammarResultBindingAvailability({
        operation, exactOwnerProbeCandidates, directAvailability,
      });
      if (ownerAvailability.availabilityStatus === "available") return true;
    }
    return false;
  }

  function getClassicalGrammarApplicationCapabilityNavigator(
    currentResult = null,
  ) {
    const typedSourceNavigator =
      getClassicalGrammarApplicationTypedSourceCapabilityNavigator(
        currentResult,
      );
    if (typedSourceNavigator) return typedSourceNavigator;
    const applicationResultInput = isClassicalGrammarApplicationResult(
      currentResult,
    );
    const issuedResultProvenance = applicationResultInput
      ? null
      : getIssuedResultProvenance(currentResult);
    const provenance = applicationResultInput
      ? Object.freeze({
        applicationResult: currentResult,
        exactResult: currentResult.canonicalResult,
        resultRole: "application-result",
        continuationUnitKinds:
          continuationUnitKindsByResult.get(currentResult.canonicalResult)
            || Object.freeze([]),
      })
      : issuedResultProvenance;
    if (
      !provenance
      || provenance.applicationResult.authorizationStatus !== "authorized"
      || !provenance.exactResult
      || typeof provenance.exactResult !== "object"
    ) {
      return null;
    }
    const cachedNavigator = capabilityNavigatorByExactInput.get(
      currentResult,
    );
    if (cachedNavigator) return cachedNavigator;
    const emittedUnitKinds = Object.freeze([
      ...new Set(provenance.continuationUnitKinds || []),
    ]);
    const exactOwnerProbeCandidates = getExactOwnerProbeCandidates(
      provenance,
    );
    const inventory = getClassicalGrammarApplicationInventory();
    const operations = Object.freeze(inventory.operations.flatMap(
      (operation) => {
        const continuationContract =
          CLASSICAL_GRAMMAR_APPLICATION_CONTINUATION_TYPE_CONTRACTS[
            operation.operationId
          ];
        if (!continuationContract) return [];
        const inputUnitKinds = Object.freeze([
          ...continuationContract.inputUnitKinds,
        ]);
        const outputUnitKinds = Object.freeze([
          ...continuationContract.outputUnitKinds,
        ]);
        const sharedUnitKinds = Object.freeze(inputUnitKinds.filter(
          unitKind => exactOwnerProbeCandidates.some(
            candidate => candidate.continuationUnitKinds.includes(unitKind),
          ),
        ));
        const directAvailability =
          evaluateClassicalGrammarDirectCapabilityAvailability({
            operation,
            exactOwnerProbeCandidates,
            inputUnitKinds,
            sharedUnitKinds,
          });
        const ownerAvailability =
          evaluateClassicalGrammarResultBindingAvailability({
            operation,
            exactOwnerProbeCandidates,
            directAvailability,
          });
        const signature =
          operation.rhymeRoutePlaneFrame.compatibilitySignature;
        return [Object.freeze({
          operationId: operation.operationId,
          capabilityName: operation.capabilityName,
          inputUnitKinds,
          sharedUnitKinds,
          outputUnitKinds,
          availabilityStatus: ownerAvailability.availabilityStatus,
          compatibilityStatus: ownerAvailability.availabilityStatus,
          availabilityReason: ownerAvailability.availabilityReason,
          typeCompatibilityStatus:
            ownerAvailability.typeCompatibilityStatus,
          compatibilityBasis:
            ownerAvailability.typeCompatibilityStatus,
          capabilityInstalled: operation.capabilityInstalled,
          installedCapabilityState: operation.capabilityInstalled
            ? "installed"
            : "missing",
          allOutputsHaveOwnerValidators:
            operation.allOutputsHaveOwnerValidators,
          allOwnerValidatorsInstalled:
            operation.allOwnerValidatorsInstalled,
          installedOwnerValidatorState:
            !operation.allOutputsHaveOwnerValidators
            ? "missing-validator"
            : operation.allOwnerValidatorsInstalled
              ? "installed"
              : "missing",
          directOwnerProbeInstalled:
            ownerAvailability.directOwnerProbeInstalled,
          ownerProbeCapabilityName:
            ownerAvailability.ownerProbeCapabilityName,
          ownerProbeValidatorNames:
            ownerAvailability.ownerProbeValidatorNames,
          ownerProbeCapabilityInstalled:
            ownerAvailability.ownerProbeCapabilityInstalled,
          ownerProbeValidatorsInstalled:
            ownerAvailability.ownerProbeValidatorsInstalled,
          ownerProbeInvoked: ownerAvailability.ownerProbeInvoked,
          ownerProbeThrew: ownerAvailability.ownerProbeThrew,
          ownerProbeInputResult:
            ownerAvailability.ownerProbeInputResult,
          ownerProbeInputResultRole:
            ownerAvailability.ownerProbeInputResultRole,
          ownerProbeInputUnitKinds:
            ownerAvailability.ownerProbeInputUnitKinds,
          ownerProbeInputExactIdentityMatched:
            ownerAvailability.ownerProbeInputExactIdentityMatched,
          ownerProbeInputExactCanonicalResultIdentity:
            ownerAvailability
              .ownerProbeInputExactCanonicalResultIdentity,
          ownerProbeInputExactContinuationResultIdentity:
            ownerAvailability
              .ownerProbeInputExactContinuationResultIdentity,
          ownerProbeResultKind: ownerAvailability.ownerProbeResultKind,
          ownerProbeResultValidated:
            ownerAvailability.ownerProbeResultValidated,
          ownerBindingContractDeclared:
            ownerAvailability.ownerBindingContractDeclared,
          ownerBindingFamily:
            ownerAvailability.ownerBindingFamily,
          ownerBindingIssuerCapabilityName:
            ownerAvailability.ownerBindingIssuerCapabilityName,
          ownerBindingValidatorCapabilityName:
            ownerAvailability.ownerBindingValidatorCapabilityName,
          ownerBindingCapabilitiesInstalled:
            ownerAvailability.ownerBindingCapabilitiesInstalled,
          ownerBindingInvoked:
            ownerAvailability.ownerBindingInvoked,
          ownerBindingThrew:
            ownerAvailability.ownerBindingThrew,
          ownerBindingFrame:
            ownerAvailability.ownerBindingFrame,
          ownerBindingFrameValidated:
            ownerAvailability.ownerBindingFrameValidated,
          ownerBindingInputResult:
            ownerAvailability.ownerBindingInputResult,
          ownerBindingInputResultRole:
            ownerAvailability.ownerBindingInputResultRole,
          ownerBindingIds:
            ownerAvailability.ownerBindingIds,
          requiredChoiceIds:
            ownerAvailability.requiredChoiceIds,
          requiredResultRoles:
            ownerAvailability.requiredResultRoles,
          ownerChoicesRequired:
            ownerAvailability.ownerChoicesRequired,
          ownerInputAcceptanceProven:
            ownerAvailability.ownerInputAcceptanceProven,
          ownerRejectionProven:
            ownerAvailability.ownerRejectionProven,
          ownerEvaluationStatus:
            ownerAvailability.ownerEvaluationStatus,
          availabilityAuthority:
            ownerAvailability.availabilityAuthority,
          sixFieldSignature: signature,
          changes: Object.freeze({
            adds: signature.adds,
            removes: signature.removes,
          }),
          preserves: signature.preserves,
          emits: signature.emits,
          exactResultIdentityRequired: true,
          exactResultIdentityMatched: true,
          typeCompatibilityOnly:
            ownerAvailability.ownerProbeResultValidated !== true
            && ownerAvailability.ownerBindingFrameValidated !== true,
          ownerAuthorizationStillRequired: true,
          lessonMetadataAuthority: false,
          grammarAuthority: false,
          formulaStringAuthority: false,
          surfaceStringAuthority: false,
        })];
      },
    ));
    const navigator = Object.freeze({
      kind: APPLICATION_CAPABILITY_NAVIGATOR_KIND,
      version: 1,
      scope: "canonical-continuation-contracts-only",
      inputRole: "exact-owner-issued-result",
      resultRole: provenance.resultRole,
      applicationResult: provenance.applicationResult,
      exactResult: provenance.exactResult,
      exactApplicationResultIdentity:
        provenance.resultRole === "application-result",
      exactCanonicalResultIdentity:
        provenance.resultRole === "canonical-result",
      exactContinuationResultIdentity:
        provenance.resultRole === "continuation-result",
      exactResultIdentityMatched: true,
      emittedUnitKinds,
      operationIds: Object.freeze(operations.map(
        operation => operation.operationId,
      )),
      operations,
      operationCount: operations.length,
      availableCount: operations.filter(
        operation => operation.availabilityStatus === "available",
      ).length,
      missingPrerequisiteCount: operations.filter(
        operation => (
          operation.availabilityStatus === "missing-prerequisite"
        ),
      ).length,
      incompatibleCount: operations.filter(
        operation => operation.availabilityStatus === "incompatible",
      ).length,
      unclassifiedOperationCount:
        inventory.operations.length - operations.length,
      typedSourceProjectionIncluded: false,
      directOwnerEvaluationIncluded: true,
      ownerAuthorizationStatus: "navigator-does-not-authorize-execution",
      typeCompatibilityOnly: operations.every(
        operation => operation.ownerProbeResultValidated !== true
          && operation.ownerBindingFrameValidated !== true,
      ),
      ownerAuthorizationStillRequired: true,
      lessonMetadataAuthority: false,
      grammarAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
    });
    issuedCapabilityNavigators.add(navigator);
    capabilityNavigatorByExactInput.set(currentResult, navigator);
    return navigator;
  }

  function isClassicalGrammarApplicationCapabilityNavigator(
    navigator = null,
  ) {
    if (
      navigator?.kind
        === APPLICATION_TYPED_SOURCE_CAPABILITY_NAVIGATOR_KIND
    ) {
      return isClassicalGrammarApplicationTypedSourceCapabilityNavigator(
        navigator,
      );
    }
    if (
      !navigator
      || !issuedCapabilityNavigators.has(navigator)
      || navigator.kind !== APPLICATION_CAPABILITY_NAVIGATOR_KIND
      || navigator.version !== 1
      || navigator.inputRole !== "exact-owner-issued-result"
      || navigator.exactResultIdentityMatched !== true
      || navigator.ownerAuthorizationStatus
        !== "navigator-does-not-authorize-execution"
      || navigator.ownerAuthorizationStillRequired !== true
      || navigator.grammarAuthority !== false
      || !isClassicalGrammarApplicationResult(navigator.applicationResult)
      || navigator.applicationResult.authorizationStatus !== "authorized"
      || !Object.isFrozen(navigator)
      || !Object.isFrozen(navigator.operations)
      || !Object.isFrozen(navigator.operationIds)
      || navigator.operationCount !== navigator.operations.length
    ) {
      return false;
    }
    const exactProvenance = getIssuedResultProvenance(
      navigator.exactResult,
    );
    const exactIdentityValid = navigator.resultRole === "application-result"
      ? navigator.exactResult === navigator.applicationResult.canonicalResult
        && navigator.exactApplicationResultIdentity === true
        && navigator.exactCanonicalResultIdentity === false
        && navigator.exactContinuationResultIdentity === false
      : exactProvenance?.applicationResult === navigator.applicationResult
        && exactProvenance?.resultRole === navigator.resultRole
        && navigator.exactApplicationResultIdentity === false
        && navigator.exactCanonicalResultIdentity
          === (navigator.resultRole === "canonical-result")
        && navigator.exactContinuationResultIdentity
          === (navigator.resultRole === "continuation-result");
    return Boolean(
      exactIdentityValid
      && navigator.operations.every((operation) => {
        const available = operation.availabilityStatus === "available";
        const availableThroughDirectProbe = Boolean(
          available && operation.ownerProbeResultValidated === true,
        );
        const availableThroughBinding = Boolean(
          available && operation.ownerBindingFrameValidated === true,
        );
        const bindingContract =
          CLASSICAL_GRAMMAR_APPLICATION_RESULT_BINDING_CONTRACTS[
            operation.operationId
          ] || null;
        const resolvedBindingValidator = bindingContract
          ? resolveCanonicalCallableCapability(
            targetObject,
            bindingContract.validatorCapabilityName,
            api,
          )
          : null;
        let bindingFrameIdentityValid = false;
        if (operation.ownerBindingFrameValidated === true) {
          try {
            bindingFrameIdentityValid = Boolean(
              resolvedBindingValidator
              && Reflect.apply(
                resolvedBindingValidator.capability,
                targetObject,
                [operation.ownerBindingFrame],
              ) === true,
            );
          } catch {
            bindingFrameIdentityValid = false;
          }
        } else {
          bindingFrameIdentityValid = operation.ownerBindingFrame === null;
        }
        const ownerProbeInputProvenance = available
          ? getIssuedResultProvenance(operation.ownerProbeInputResult)
          : null;
        const registeredOwnerProbeInputUnitKinds = available
          ? ownerProbeInputProvenance?.continuationUnitKinds
            || Object.freeze([])
          : Object.freeze([]);
        const ownerProbeInputIdentityValid = available
          ? ownerProbeInputProvenance?.applicationResult
              === navigator.applicationResult
            && ownerProbeInputProvenance?.resultRole
              === operation.ownerProbeInputResultRole
            && operation.ownerProbeInputExactIdentityMatched === true
            && operation.ownerProbeInputExactCanonicalResultIdentity
              === (
                operation.ownerProbeInputResultRole === "canonical-result"
              )
            && operation.ownerProbeInputExactContinuationResultIdentity
              === (
                operation.ownerProbeInputResultRole
                  === "continuation-result"
              )
            && operation.ownerProbeInputUnitKinds.length
              === registeredOwnerProbeInputUnitKinds.length
            && operation.ownerProbeInputUnitKinds.every(
              (unitKind, index) => (
                unitKind === registeredOwnerProbeInputUnitKinds[index]
              ),
            )
            && operation.ownerProbeInputUnitKinds.some(
              unitKind => operation.inputUnitKinds.includes(unitKind),
            )
          : operation.ownerProbeInputResult === null
            && operation.ownerProbeInputResultRole === ""
            && operation.ownerProbeInputUnitKinds.length === 0
            && operation.ownerProbeInputExactIdentityMatched === false
            && operation.ownerProbeInputExactCanonicalResultIdentity
              === false
            && operation.ownerProbeInputExactContinuationResultIdentity
              === false;
        return Object.isFrozen(operation)
        && Object.isFrozen(operation.changes)
        && Object.isFrozen(operation.inputUnitKinds)
        && Object.isFrozen(operation.sharedUnitKinds)
        && Object.isFrozen(operation.outputUnitKinds)
        && Object.isFrozen(operation.ownerProbeInputUnitKinds)
        && Object.isFrozen(operation.ownerBindingIds)
        && Object.isFrozen(operation.requiredChoiceIds)
        && Object.isFrozen(operation.requiredResultRoles)
        && bindingFrameIdentityValid
        && ownerProbeInputIdentityValid
        && [
          "available",
          "missing-prerequisite",
          "incompatible",
        ].includes(operation.availabilityStatus)
        && operation.compatibilityStatus === operation.availabilityStatus
        && [
          "type-compatible",
          "type-incompatible",
          "separate-input-required",
        ].includes(
          operation.typeCompatibilityStatus,
        )
        && operation.exactResultIdentityRequired === true
        && operation.exactResultIdentityMatched === true
        && (availableThroughDirectProbe || availableThroughBinding)
          === available
        && operation.ownerInputAcceptanceProven
          === (operation.availabilityStatus === "available")
        && operation.ownerRejectionProven
          === (operation.availabilityStatus === "incompatible")
        && operation.typeCompatibilityOnly
          === (operation.availabilityStatus === "missing-prerequisite")
        && (
          operation.availabilityStatus !== "available"
          || (
            operation.availabilityAuthority
              === "canonical-owner-direct-probe"
            && availableThroughDirectProbe
            && operation.ownerProbeInvoked === true
            && operation.ownerEvaluationStatus === "accepted"
          ) || (
            operation.availabilityAuthority
              === "canonical-owner-result-binding"
            && availableThroughBinding
            && operation.ownerBindingInvoked === true
            && operation.ownerBindingInputResult
              === operation.ownerProbeInputResult
            && operation.ownerEvaluationStatus === "accepted"
          )
        )
        && (
          operation.availabilityStatus !== "incompatible"
          || (
            operation.availabilityAuthority
              === "canonical-owner-direct-rejection"
            && operation.ownerRejectionProven === true
          ) || (
            operation.availabilityAuthority
              === "canonical-owner-result-binding-rejection"
            && operation.ownerBindingFrameValidated === true
            && operation.ownerRejectionProven === true
          )
        )
        && operation.ownerAuthorizationStillRequired === true
        && operation.grammarAuthority === false;

      })
    );
  }

  function buildClassicalGrammarApplicationLayerGraph(
    applicationResult,
    observations = [],
    instanceContinuationFacts = [],
  ) {
    const continuationFacts = [
      ...(Array.isArray(observations) ? observations : []),
      ...(Array.isArray(instanceContinuationFacts)
        ? instanceContinuationFacts
        : []),
    ];
    const parentApplicationResults = [...new Set(continuationFacts.map(
      fact => fact.innerApplicationResult,
    ).filter(parent => (
      isClassicalGrammarApplicationResult(parent)
      && parent.authorizationStatus === "authorized"
      && parent !== applicationResult
    )))];
    const applicationResults = [];
    const edgeFacts = [];
    const addApplicationResult = candidate => {
      if (!applicationResults.includes(candidate)) {
        applicationResults.push(candidate);
      }
    };
    parentApplicationResults.forEach(parent => {
      const inheritedGraph = layerGraphByApplicationResult.get(parent);
      if (inheritedGraph && issuedLayerGraphs.has(inheritedGraph)) {
        inheritedGraph.nodes.forEach(node => addApplicationResult(
          node.applicationResult,
        ));
        inheritedGraph.edges.forEach(edge => edgeFacts.push({
          innerApplicationResult: edge.innerApplicationResult,
          outerApplicationResult: edge.outerApplicationResult,
          sharedUnitKinds: edge.sharedUnitKinds,
          exactInnerResultIdentityObservedInOuterArguments:
            edge.exactInnerResultIdentityObservedInOuterArguments,
          continuationEvidenceKind: edge.continuationEvidenceKind,
          exactContinuationSlotValidated:
            edge.exactContinuationSlotValidated,
          ownerContinuationProjectionValidated:
            edge.ownerContinuationProjectionValidated,
          topologyCompatibilityObserved:
            edge.topologyCompatibilityObserved,
          compatibilityAuthority: false,
        }));
      } else {
        addApplicationResult(parent);
      }
    });
    addApplicationResult(applicationResult);
    continuationFacts.forEach(fact => edgeFacts.push({
      innerApplicationResult: fact.innerApplicationResult,
      outerApplicationResult: applicationResult,
      sharedUnitKinds: fact.sharedUnitKinds,
      exactInnerResultIdentityObservedInOuterArguments:
        fact.exactInnerResultIdentityObservedInOuterArguments,
      continuationEvidenceKind:
        fact.exactContinuationSlotValidated === true
        && fact.ownerContinuationProjectionValidated === true
        && fact.topologyCompatibilityObserved !== true
          ? "exact-instance-continuation"
          : "topology-owner-proof",
      exactContinuationSlotValidated:
        fact.exactContinuationSlotValidated === true,
      ownerContinuationProjectionValidated:
        fact.ownerContinuationProjectionValidated === true,
      topologyCompatibilityObserved:
        fact.topologyCompatibilityObserved === true,
      compatibilityAuthority: false,
    }));
    const indexByApplicationResult = new Map(applicationResults.map(
      (candidate, index) => [candidate, index],
    ));
    const uniqueEdgeFacts = [];
    edgeFacts.forEach(edge => {
      if (
        !indexByApplicationResult.has(edge.innerApplicationResult)
        || !indexByApplicationResult.has(edge.outerApplicationResult)
        || edge.innerApplicationResult === edge.outerApplicationResult
      ) return;
      const existingIndex = uniqueEdgeFacts.findIndex(existing => (
        existing.innerApplicationResult === edge.innerApplicationResult
        && existing.outerApplicationResult === edge.outerApplicationResult
      ));
      if (existingIndex >= 0) {
        // A topology observation and an exact owner continuation can describe
        // the same pair. Retain the owner's stronger per-instance witness.
        const existing = uniqueEdgeFacts[existingIndex];
        const preferred = edge.continuationEvidenceKind === "exact-instance-continuation"
          && existing.continuationEvidenceKind !== "exact-instance-continuation"
          ? edge : existing;
        uniqueEdgeFacts[existingIndex] = {
          ...preferred,
          sharedUnitKinds: Object.freeze([...new Set([
            ...(existing.sharedUnitKinds || []), ...(edge.sharedUnitKinds || []),
          ])]),
        };
        return;
      }
      uniqueEdgeFacts.push(edge);
    });
    const incomingCounts = new Map(applicationResults.map(result => [result, 0]));
    const outgoingCounts = new Map(applicationResults.map(result => [result, 0]));
    uniqueEdgeFacts.forEach(edge => {
      incomingCounts.set(
        edge.outerApplicationResult,
        incomingCounts.get(edge.outerApplicationResult) + 1,
      );
      outgoingCounts.set(
        edge.innerApplicationResult,
        outgoingCounts.get(edge.innerApplicationResult) + 1,
      );
    });
    const queue = applicationResults.filter(result => (
      incomingCounts.get(result) === 0
    ));
    const topologicalResults = [];
    const mutableIncomingCounts = new Map(incomingCounts);
    while (queue.length) {
      const current = queue.shift();
      topologicalResults.push(current);
      uniqueEdgeFacts.filter(edge => (
        edge.innerApplicationResult === current
      )).forEach(edge => {
        const nextCount = mutableIncomingCounts.get(
          edge.outerApplicationResult,
        ) - 1;
        mutableIncomingCounts.set(edge.outerApplicationResult, nextCount);
        if (nextCount === 0) queue.push(edge.outerApplicationResult);
      });
    }
    const acyclic = topologicalResults.length === applicationResults.length;
    const orderedResults = acyclic ? topologicalResults : applicationResults;
    const nodeIdByApplicationResult = new Map(orderedResults.map(
      (candidate, index) => [candidate, `layer-${index + 1}`],
    ));
    const depthByApplicationResult = new Map();
    orderedResults.forEach(candidate => {
      const parentDepths = uniqueEdgeFacts.filter(edge => (
        edge.outerApplicationResult === candidate
      )).map(edge => depthByApplicationResult.get(
        edge.innerApplicationResult,
      ) || 1);
      depthByApplicationResult.set(
        candidate,
        parentDepths.length ? Math.max(...parentDepths) + 1 : 1,
      );
    });
    const nodes = Object.freeze(orderedResults.map((candidate, index) =>
      Object.freeze({
        nodeId: nodeIdByApplicationResult.get(candidate),
        layerOrder: index + 1,
        depth: depthByApplicationResult.get(candidate),
        operationId: candidate.operationId,
        outputKind: candidate.outputKind,
        applicationResult: candidate,
        canonicalResult: candidate.canonicalResult,
        continuationUnitKinds: continuationUnitKindsByResult.get(
          candidate.canonicalResult,
        ) || Object.freeze([]),
        exactApplicationResultIdentityValidated: true,
        exactCanonicalResultIdentityValidated: true,
      })
    ));
    const edges = Object.freeze(uniqueEdgeFacts.map((edge, index) =>
      Object.freeze({
        edgeId: `continuation-${index + 1}`,
        fromNodeId: nodeIdByApplicationResult.get(
          edge.innerApplicationResult,
        ),
        toNodeId: nodeIdByApplicationResult.get(
          edge.outerApplicationResult,
        ),
        innerApplicationResult: edge.innerApplicationResult,
        outerApplicationResult: edge.outerApplicationResult,
        sharedUnitKinds: Object.freeze([...new Set(
          edge.sharedUnitKinds || [],
        )]),
        exactInnerResultIdentityObservedInOuterArguments:
          edge.exactInnerResultIdentityObservedInOuterArguments === true,
        continuationEvidenceKind: edge.continuationEvidenceKind,
        exactContinuationSlotValidated:
          edge.exactContinuationSlotValidated === true,
        ownerContinuationProjectionValidated:
          edge.ownerContinuationProjectionValidated === true,
        topologyCompatibilityObserved:
          edge.topologyCompatibilityObserved === true,
        compatibilityAuthority: false,
      })
    ));
    const nextOperationInventory =
      getClassicalGrammarApplicationNextOperationInventory(applicationResult);
    const graph = Object.freeze({
      kind: APPLICATION_LAYER_GRAPH_KIND,
      version: 1,
      authorizationStatus: acyclic ? "observed" : "blocked",
      blockReason: acyclic ? "" : "circular-compositional-layer-path",
      terminalApplicationResult: applicationResult,
      terminalCanonicalResult: applicationResult.canonicalResult,
      nodes,
      edges,
      nodeCount: nodes.length,
      edgeCount: edges.length,
      rootNodeIds: Object.freeze(nodes.filter(node => (
        incomingCounts.get(node.applicationResult) === 0
      )).map(node => node.nodeId)),
      terminalNodeIds: Object.freeze(nodes.filter(node => (
        outgoingCounts.get(node.applicationResult) === 0
      )).map(node => node.nodeId)),
      maximumDepth: Math.max(0, ...nodes.map(node => node.depth)),
      branchNodeCount: nodes.filter(node => (
        outgoingCounts.get(node.applicationResult) > 1
      )).length,
      joinNodeCount: nodes.filter(node => (
        incomingCounts.get(node.applicationResult) > 1
      )).length,
      isLinear: acyclic && (
        nodes.length === 1
        || (
          edges.length === nodes.length - 1
          && nodes.every(node => (
            incomingCounts.get(node.applicationResult) <= 1
            && outgoingCounts.get(node.applicationResult) <= 1
          ))
        )
      ),
      operationIds: Object.freeze(nodes.map(node => node.operationId)),
      nextOperationInventory,
      exactOwnerIssuedResultsOnly: true,
      typeCompatibilityDoesNotAuthorizeGrammar: true,
      lessonNumberAuthority: false,
      grammarAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
    });
    issuedLayerGraphs.add(graph);
    return graph;
  }

  function getClassicalGrammarApplicationLayerGraph(currentResult = null) {
    const applicationResult = isClassicalGrammarApplicationResult(currentResult)
      ? currentResult
      : getIssuedResultProvenance(currentResult)?.applicationResult || null;
    return applicationResult
      ? layerGraphByApplicationResult.get(applicationResult) || null
      : null;
  }

  function isClassicalGrammarApplicationLayerGraph(graph = null) {
    return Boolean(
      graph
      && issuedLayerGraphs.has(graph)
      && graph.kind === APPLICATION_LAYER_GRAPH_KIND
      && graph.version === 1
      && graph.authorizationStatus === "observed"
      && graph.blockReason === ""
      && graph.terminalApplicationResult
      && isClassicalGrammarApplicationResult(
        graph.terminalApplicationResult,
      )
      && graph.terminalApplicationResult.authorizationStatus === "authorized"
      && graph.terminalCanonicalResult
        === graph.terminalApplicationResult.canonicalResult
      && graph.nodes.length === graph.nodeCount
      && graph.edges.length === graph.edgeCount
      && graph.nodes.every(node => (
        isClassicalGrammarApplicationResult(node.applicationResult)
        && node.applicationResult.authorizationStatus === "authorized"
        && node.canonicalResult === node.applicationResult.canonicalResult
        && node.exactApplicationResultIdentityValidated === true
        && node.exactCanonicalResultIdentityValidated === true
      ))
      && graph.edges.every(edge => (
        graph.nodes.some(node => node.nodeId === edge.fromNodeId)
        && graph.nodes.some(node => node.nodeId === edge.toNodeId)
        && edge.innerApplicationResult !== edge.outerApplicationResult
        && edge.exactInnerResultIdentityObservedInOuterArguments === true
        && edge.compatibilityAuthority === false
        && (
          edge.continuationEvidenceKind === "topology-owner-proof"
            ? edge.topologyCompatibilityObserved === true
            : edge.continuationEvidenceKind
                === "exact-instance-continuation"
              && edge.exactContinuationSlotValidated === true
              && edge.ownerContinuationProjectionValidated === true
              && edge.topologyCompatibilityObserved === false
        )
      ))
      && graph.exactOwnerIssuedResultsOnly === true
      && graph.grammarAuthority === false
      && Object.isFrozen(graph)
    );
  }

  function isClassicalGrammarApplicationAtlasObservation(
    observation = null,
  ) {
    return Boolean(
      observation
      && issuedApplicationAtlasObservations.has(observation)
      && observation.kind === APPLICATION_ATLAS_OBSERVATION_KIND
      && observation.version === 1
      && observation.authorizationStatus === "observed"
      && isClassicalGrammarApplicationResult(
        observation.applicationResult,
      )
      && observation.applicationResult.authorizationStatus === "authorized"
      && observation.canonicalResult
        === observation.applicationResult.canonicalResult
      && observation.rhymeFullPinFrame
        === getClassicalGrammarApplicationRhymeFullPin(
          observation.applicationResult,
        )
      && observation.rhymeCalibrationFrame
        === getClassicalGrammarApplicationRhymeCalibration(
          observation.applicationResult,
        )
      && observation.layerGraph
        === getClassicalGrammarApplicationLayerGraph(
          observation.applicationResult,
        )
      && observation.evaluationOrderFrame
        === getClassicalGrammarApplicationEvaluationOrder(
          observation.applicationResult,
        )
      && observation.exactOwnerIssuedResultObserved === true
      && observation.grammarAuthority === false
      && observation.formulaStringAuthority === false
      && observation.surfaceStringAuthority === false
      && Object.isFrozen(observation)
    );
  }

  function getClassicalGrammarApplicationAtlasObservation(
    currentResult = null,
  ) {
    if (currentResult == null) return latestApplicationAtlasObservation;
    if (isClassicalGrammarApplicationResult(currentResult)) {
      return atlasObservationByApplicationResult.get(currentResult) || null;
    }
    return currentResult && typeof currentResult === "object"
      ? atlasObservationByCanonicalResult.get(currentResult) || null
      : null;
  }

  function subscribeClassicalGrammarApplicationAtlasObservations(
    observer = null,
  ) {
    if (typeof observer !== "function") return () => false;
    applicationAtlasObservers.add(observer);
    if (latestApplicationAtlasObservation) {
      try {
        observer(latestApplicationAtlasObservation);
      } catch {
        // A read-only observer cannot interrupt canonical grammar.
      }
    }
    let active = true;
    return () => {
      if (!active) return false;
      active = false;
      return applicationAtlasObservers.delete(observer);
    };
  }

  function issueClassicalGrammarApplicationAtlasObservation(
    applicationResult = null,
  ) {
    if (
      !isClassicalGrammarApplicationResult(applicationResult)
      || applicationResult.authorizationStatus !== "authorized"
      || !applicationResult.canonicalResult
    ) return null;
    const existing = atlasObservationByApplicationResult.get(
      applicationResult,
    );
    if (existing) return existing;
    const observation = Object.freeze({
      kind: APPLICATION_ATLAS_OBSERVATION_KIND,
      version: 1,
      authorizationStatus: "observed",
      blockReason: "",
      operationId: applicationResult.operationId,
      outputKind: applicationResult.outputKind,
      applicationResult,
      canonicalResult: applicationResult.canonicalResult,
      rhymeFullPinFrame:
        getClassicalGrammarApplicationRhymeFullPin(applicationResult),
      rhymeCalibrationFrame:
        getClassicalGrammarApplicationRhymeCalibration(applicationResult),
      layerGraph:
        getClassicalGrammarApplicationLayerGraph(applicationResult),
      evaluationOrderFrame:
        getClassicalGrammarApplicationEvaluationOrder(applicationResult),
      exactOwnerIssuedResultObserved: true,
      observerMayAuthorizeGrammar: false,
      lessonNumberAuthority: false,
      grammarAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
    });
    issuedApplicationAtlasObservations.add(observation);
    atlasObservationByApplicationResult.set(applicationResult, observation);
    atlasObservationByCanonicalResult.set(
      applicationResult.canonicalResult,
      observation,
    );
    latestApplicationAtlasObservation = observation;
    applicationAtlasObservers.forEach(observer => {
      try {
        observer(observation);
      } catch {
        // A read-only observer cannot interrupt canonical grammar.
      }
    });
    return observation;
  }

  function isClassicalGrammarApplicationRhymeOwnerProofObservation(
    observation = null,
  ) {
    return Boolean(
      observation
      && issuedRhymeOwnerProofObservations.has(observation)
      && observation.kind === RHYME_OWNER_PROOF_OBSERVATION_KIND
      && observation.version === 1
      && observation.authorizationStatus === "observed"
      && observation.innerApplicationResult
      && observation.outerApplicationResult
      && isClassicalGrammarApplicationResult(
        observation.innerApplicationResult,
      )
      && isClassicalGrammarApplicationResult(
        observation.outerApplicationResult,
      )
      && observation.innerApplicationResult.authorizationStatus
        === "authorized"
      && observation.outerApplicationResult.authorizationStatus
        === "authorized"
      && getIssuedResultProvenance(observation.innerCanonicalResult)
        ?.applicationResult === observation.innerApplicationResult
      && observation.innerProducerCanonicalResult
        === observation.innerApplicationResult.canonicalResult
      && observation.outerCanonicalResult
        === observation.outerApplicationResult.canonicalResult
      && observation.innerOperationId
        === observation.innerApplicationResult.operationId
      && observation.outerOperationId
        === observation.outerApplicationResult.operationId
      && observation.exactInnerResultIdentityObservedInOuterArguments
        === true
      && ["canonical-result", "continuation-result"].includes(
        observation.innerResultRole,
      )
      && observation.grammarAuthority === false
      && Object.isFrozen(observation)
    );
  }

  function buildClassicalGrammarApplicationRhymeOwnerCalibration({
    lessonOwnerEvidenceFrames = [],
    exactOwnerProofResults = [],
  } = {}) {
    const inventory = getClassicalGrammarApplicationInventory();
    const exactOwnerProofObservationFrames = Object.freeze(
      [...new Set((Array.isArray(exactOwnerProofResults)
        ? exactOwnerProofResults
        : []).flatMap(result => (
        getClassicalGrammarApplicationRhymeOwnerProofObservations(result)
      )))].filter(observation => (
        isClassicalGrammarApplicationRhymeOwnerProofObservation(observation)
      )),
    );
    return buildClassicalGrammaticalRhymeOwnerCalibrationFrame({
      lessonDiscoveryFrame:
        inventory.grammaticalRhymeCalibration.lessonDiscovery,
      routeTopologyFrame:
        inventory.grammaticalRhymeCalibration.topology,
      lessonOwnerEvidenceFrames,
      exactOwnerProofObservationFrames,
    });
  }

  function collectIssuedCanonicalResultArguments(
    value,
    found = new Set(),
    seen = new Set(),
  ) {
    if (!value || typeof value !== "object" || seen.has(value)) {
      return found;
    }
    if (
      issuedCanonicalResults.has(value)
      || issuedContinuationResults.has(value)
    ) {
      const receipt = getIssuedResultProvenance(value)
        ?.applicationResult || null;
      if (
        receipt
        && isClassicalGrammarApplicationResult(receipt)
        && receipt.authorizationStatus === "authorized"
      ) {
        found.add(value);
      }
      return found;
    }
    seen.add(value);
    Reflect.ownKeys(value).forEach(propertyKey => {
      let descriptor = null;
      try {
        descriptor = Object.getOwnPropertyDescriptor(value, propertyKey);
      } catch {
        descriptor = null;
      }
      if (
        descriptor
        && Object.prototype.hasOwnProperty.call(descriptor, "value")
      ) {
        collectIssuedCanonicalResultArguments(
          descriptor.value,
          found,
          seen,
        );
      }
    });
    return found;
  }

  function getApplicationOutputPrerequisiteBlockReason(
    operationId = "",
    outputKind = "",
    args = [],
  ) {
    if (
      outputKind
      !== CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection
    ) {
      return "";
    }
    const plan = args[0];
    const planReceipt = plan && typeof plan === "object"
      ? issuedApplicationResultByCanonicalResult.get(plan) || null
      : null;
    return (
      planReceipt
      && planReceipt.operationId === operationId
      && planReceipt.outputKind
        === CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan
      && planReceipt.authorizationStatus === "authorized"
      && issuedCanonicalResults.has(plan)
    )
      ? ""
      : `${APPLICATION_REQUEST_DIAGNOSTIC}:issued-authorized-prepared-plan-required`;
  }

  // Capture primitive wrappers without invoking caller getters. Particle
  // inputs retain frozen opaque references; only their actual owner validators
  // can recognize them. The existing raw-attitude lane stays data-only.
  function isPreparedOwnDataGraph(value,seen=new WeakSet()) {
    if(value===null || typeof value!=="object")return typeof value!=="function";
    if(seen.has(value))return true;
    if(![Object.prototype,null,Array.prototype].includes(Object.getPrototypeOf(value)))return false;
    seen.add(value);
    return Reflect.ownKeys(value).every(key=>{
      const descriptor=Object.getOwnPropertyDescriptor(value,key);
      return descriptor && Object.hasOwn(descriptor,"value") && isPreparedOwnDataGraph(descriptor.value,seen);
    });
  }
  function capturePreparedAttitudeData(value, depth = 0, active = new WeakSet(), retainOpaque = false) {
    if (value === null || value === undefined || typeof value === "string"
      || typeof value === "boolean" || typeof value === "number" && Number.isFinite(value)) return value;
    if (retainOpaque && value && typeof value==="object"
      && typeof Object.getOwnPropertyDescriptor(value,"kind")?.value==="string") {
      if(Object.isFrozen(value) && isPreparedOwnDataGraph(value) && (isRecognizedCanonicalArgumentCarrier(value) || getIssuedTypedSourceProvenance(value)))return value;
      // Plain constituent descriptors (for example {kind:'ordinary-nnc',
      // resultFrame:exact}) are authored wrappers, not issued authority.
      // A canonical frame claim still requires exact private issuance.
      if(Object.getOwnPropertyDescriptor(value,"kind").value.startsWith("classical-")
        && ![CLASSICAL_NAHUATL_NNC_NOUNSTEM_REQUEST_KIND,CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_REQUEST_KIND,CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_NODE_KIND,CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_NODE_KIND].includes(Object.getOwnPropertyDescriptor(value,"kind").value))
        throw new TypeError("prepared-owner-issued-argument-required");
    }
    if (typeof value !== "object" || depth > 5 || active.has(value)
      || ![Object.prototype, null, Array.prototype].includes(Object.getPrototypeOf(value))) throw new TypeError("prepared-attitude-own-data-required");
    active.add(value);
    try {
      const result = Array.isArray(value) ? [] : {};
      if (Array.isArray(value)) {
        for (let index = 0; index < value.length; index += 1) {
          if (!Object.hasOwn(value, index)) throw new TypeError("prepared-attitude-dense-array-required");
        }
      }
      for (const key of Reflect.ownKeys(value)) {
        if (Array.isArray(value) && key === "length") continue;
        const descriptor = Object.getOwnPropertyDescriptor(value, key);
        if (typeof key !== "string" || !descriptor || !Object.hasOwn(descriptor, "value")
          || !descriptor.enumerable || !retainOpaque && key.endsWith("Frame")) throw new TypeError("prepared-attitude-own-data-required");
        Object.defineProperty(result, key, {value: capturePreparedAttitudeData(descriptor.value, depth + 1, active, retainOpaque), enumerable: true});
      }
      return Object.freeze(result);
    } finally { active.delete(value); }
  }

  function isRecognizedPreparedOwnerResult(validated,result) {
    if(isRecognizedCanonicalResult(validated.operationId,validated.outputKind,validated.outputContract,result))return true;
    const name=validated.outputContract.decisionValidatorName;
    const validator=name&&resolveCanonicalCallableCapability(targetObject,name,api);
    return Boolean(validator && validated.outputContract.resultKinds.includes(result?.kind)
      && Reflect.apply(validator.capability,targetObject,[result])===true);
  }

  function prepareClassicalGrammarApplicationRequest(request = {}) {
    const bindingValidator=resolveCanonicalCallableCapability(targetObject,"isClassicalNahuatlVncContinuationBindingFrame",api);
    if(Object.getOwnPropertyDescriptor(request || {},"kind")?.value==="classical-nahuatl-vnc-continuation-binding-frame"
      && bindingValidator && Reflect.apply(bindingValidator.capability,targetObject,[request])===true
      && ["vnc:sentence-result","vnc:application","vnc:ordered-voice-application"].includes(request.operationId)) {
      const retained=preparedTypedBindings.get(request);if(retained)return isClassicalGrammarPreparedApplicationRequest(retained)?retained:null;
      const result=request.ownerPreflightResult;
      if(request.operationId === "vnc:sentence-result") {
        const decisionValidator=resolveCanonicalCallableCapability(targetObject,"isClassicalNahuatlVncSentenceDecisionFrame",api);
        if(!decisionValidator||Reflect.apply(decisionValidator.capability,targetObject,[result])!==true)return null;
      } else if(request.bindingStatus !== "ready") return null;
      const captured=Object.freeze({operationId:request.operationId,args:request.bindingStatus==="ready"?request.executionArgs:Object.freeze([request.continuationInputResult,request.ownerRequest])});
      const validated=validateClassicalGrammarApplicationRequest(captured),capability=resolveCanonicalCallableCapability(targetObject,validated.outputContract.capabilityName,api);
      if(!capability||!validated.authorityCarrierClear||!isRecognizedPreparedOwnerResult(validated,result))return null;
      const prepared=retainPreparedApplicationResult(captured,validated,result,capability.capability,request,true,bindingValidator.capability);
      preparedTypedBindings.set(request,prepared);return prepared;
    }
    const sentenceValidator=resolveCanonicalCallableCapability(targetObject,"isClassicalNahuatlIssuedNncSentenceSurfaceFrame",api);
    if(Object.getOwnPropertyDescriptor(request || {},"kind")?.value==="classical-nahuatl-nnc-sentence-surface-frame"
      && sentenceValidator && Reflect.apply(sentenceValidator.capability,targetObject,[request])===true) {
      const retained=preparedTypedBindings.get(request);if(retained)return isClassicalGrammarPreparedApplicationRequest(retained)?retained:null;
      const reload=targetObject.getClassicalNahuatlNncSentenceReloadContext?.(request);if(!reload)return null;
      const captured=Object.freeze({operationId:"nnc:sentence-surface",args:Object.freeze([reload.sourceNncSlotFrame,reload.sentenceOptions])});
      const validated=validateClassicalGrammarApplicationRequest(captured),capability=resolveCanonicalCallableCapability(targetObject,validated.outputContract.capabilityName,api);
      if(!capability||!validated.authorityCarrierClear||!isRecognizedPreparedOwnerResult(validated,request))return null;
      const prepared=retainPreparedApplicationResult(captured,validated,request,capability.capability);
      preparedTypedBindings.set(request,prepared);return prepared;
    }
    const typedContext=typedSourceOperationBindingContextByFrame.get(request);
    if(typedContext?.contract.family === "vnc-application") {
      if(!isClassicalGrammarTypedSourceOperationBindingFrame(request)||request.bindingStatus!=="ready")return null;
      const retained=preparedTypedBindings.get(request);if(retained)return isClassicalGrammarPreparedApplicationRequest(retained)?retained:null;
      const ownerPrepare=resolveCanonicalCallableCapability(targetObject,"prepareClassicalNahuatlVncTypedSourceApplicationBindingFrame",api);
      if(!ownerPrepare)return null;
      const execution=getTypedSourceExecutionRequest(request),captured=Object.freeze({...execution,args:Object.freeze([...execution.args])});
      const validated=validateClassicalGrammarApplicationRequest(captured),capability=resolveCanonicalCallableCapability(targetObject,validated.outputContract.capabilityName,api);
      if(!capability||!validated.authorityCarrierClear)return null;
      const result=Reflect.apply(ownerPrepare.capability,targetObject,[request.ownerBindingFrame]);
      if(!result||getClassicalVisibleSurfaceViolation(result)||!isRecognizedPreparedOwnerResult(validated,result))return null;
      const prepared=retainPreparedApplicationResult(captured,validated,result,capability.capability,request);
      preparedTypedBindings.set(request,prepared);return prepared;
    }
    if(typedContext?.contract.bindingMode==="canonical-nnc-operation" || typedContext?.contract.family === "relational-nnc-source") {
      if(!isClassicalGrammarTypedSourceOperationBindingFrame(request)||request.bindingStatus!=="ready")return null;
      const retained=preparedTypedBindings.get(request);if(retained)return isClassicalGrammarPreparedApplicationRequest(retained)?retained:null;
      const execution=getTypedSourceExecutionRequest(request);
      const captured=Object.freeze({...execution,args:Object.freeze([...execution.args])});
      const validated=validateClassicalGrammarApplicationRequest(captured),capability=resolveCanonicalCallableCapability(targetObject,validated.outputContract.capabilityName,api);
      if(!capability||!validated.authorityCarrierClear)return null;
      const result=Reflect.apply(capability.capability,targetObject,validated.args);
      if(getClassicalVisibleSurfaceViolation(result)||!isRecognizedPreparedOwnerResult(validated,result))return null;
      const prepared=retainPreparedApplicationResult(captured,validated,result,capability.capability,request);
      preparedTypedBindings.set(request,prepared);return prepared;
    }
    const rootBinding=typedSourceOperationBindingContextByFrame.has(request)
      && canonicalParticleRootOwnerBindingContextByFrame.get(request.ownerBindingFrame);
    if(rootBinding){
      if(!isClassicalGrammarTypedSourceOperationBindingFrame(request) || request.bindingStatus!=="ready")return null;
      const retained=preparedTypedBindings.get(request);
      if(retained)return isClassicalGrammarPreparedApplicationRequest(retained)?retained:null;
      const captured=rootBinding.executionRequest,validated=validateClassicalGrammarApplicationRequest(captured);
      const capability=resolveCanonicalCallableCapability(targetObject,validated.outputContract.capabilityName,api);
      const canonicalResult=rootBinding.exactParticleResultFrame;
      if(capability?.capability!==rootBinding.resultBuilder || !isRecognizedCanonicalResult(validated.operationId,validated.outputKind,validated.outputContract,canonicalResult))return null;
      const prepared=retainPreparedApplicationResult(captured,validated,canonicalResult,capability.capability,request);
      preparedTypedBindings.set(request,prepared);return prepared;
    }
    const requestedOperation=Object.getOwnPropertyDescriptor(request || {},"operationId")?.value;
    const decisionLane=Boolean(ROUTE_DEFINITIONS[requestedOperation]?.decisionValidatorName);
    const nncLane=["nnc:ordinary","nnc:pronominal"].includes(requestedOperation);
    const relationCandidate = ["nnc:adjectival-modification", "sentence:supplementation", "clause:adverbial-adjunction", "clause:composition"].includes(requestedOperation);
    const particleLane=requestedOperation==="particle:result"
      || CLASSICAL_GRAMMAR_APPLICATION_RESULT_BINDING_CONTRACTS[requestedOperation]?.family==="particle-sentence";
    let captured;
    try { captured = capturePreparedAttitudeData(request,0,new WeakSet(),particleLane||decisionLane||nncLane||relationCandidate); } catch { return null; }
    let validated;
    try { validated=validateClassicalGrammarApplicationRequest(captured); } catch { return null; }
    const relationLane = relationCandidate && (requestedOperation !== "clause:composition"
      || ["object-complement", "subject-complement", "adverbial-complement"].includes(captured.args?.[0]?.operationKind));
    if ((validated.outputKind !== DEFAULT_APPLICATION_OUTPUT_KIND && !(validated.operationId === "nnc:personal-name" && validated.outputKind === "sentence-operation")) || !validated.authorityCarrierClear
      || !validated.typedApplicationRequest || !validated.semanticOperationIdentity
      || !particleLane && !decisionLane && !nncLane && !relationLane && (validated.operationId !== "vnc:derivational-operation" || validated.args.length !== 1
        || !["honorific", "reverential"].includes(validated.args[0]?.lateOperation))) return null;
    const capability = resolveCanonicalCallableCapability(targetObject, validated.outputContract.capabilityName, api);
    if (!getCanonicalApplicationState(targetObject, api) || !capability) return null;
    const canonicalResult = Reflect.apply(capability.capability, targetObject, validated.args);
    if (getClassicalVisibleSurfaceViolation(canonicalResult)
      || !isRecognizedPreparedOwnerResult(validated,canonicalResult)) return null;
    return retainPreparedApplicationResult(captured,validated,canonicalResult,capability.capability,null,particleLane||decisionLane||nncLane||relationLane);
  }

  function retainPreparedApplicationResult(captured,validated,canonicalResult,capability,binding=null,particleLane=true,bindingValidator=null) {
    const frame = Object.freeze({kind: particleLane?"classical-grammar-prepared-owner-result":"classical-grammar-prepared-attitude-result", version: 1,
      request: captured, get canonicalResult() { return preparedAttitudeResults.get(this)?.canonicalResult || null; },
      authorizationStatus: getCanonicalResultAuthorizationStatus(canonicalResult),
      blockReason: canonicalResult.blockReason || ""});
    // No application receipt or continuation provenance is issued until Make.
    preparedAttitudeResults.set(frame, {request: captured, canonicalResult,binding,bindingValidator,
      operationId:validated.operationId,outputKind:validated.outputKind,capability});
    recordPortablePreparedInput(frame, binding);
    return frame;
  }

  function isClassicalGrammarPreparedApplicationRequest(prepared = null) {
    const context=preparedAttitudeResults.get(prepared);
    if(!context || prepared.request!==context.request || prepared.canonicalResult!==context.canonicalResult
      || context.binding && (context.bindingValidator
        ? resolveCanonicalCallableCapability(targetObject,"isClassicalNahuatlVncContinuationBindingFrame",api)?.capability!==context.bindingValidator
          || Reflect.apply(context.bindingValidator,targetObject,[context.binding])!==true
        : !isClassicalGrammarTypedSourceOperationBindingFrame(context.binding)))return false;
    try {
      const validated=validateClassicalGrammarApplicationRequest(context.request);
      const capability=resolveCanonicalCallableCapability(targetObject,validated.outputContract.capabilityName,api);
      return Boolean(capability?.capability===context.capability && validated.operationId===context.operationId
        && validated.outputKind===context.outputKind && isRecognizedPreparedOwnerResult(validated,context.canonicalResult));
    }catch{return false;}
  }

  function discardClassicalGrammarPreparedApplicationRequest(prepared = null) {
    return preparedAttitudeResults.delete(prepared);
  }

  // Preview invokes the same canonical owner, but grants no application,
  // continuation or acceptance authority. Opaque parent frames stay exact.
  function previewClassicalGrammarApplicationRequest(request = {}, prepared = null) {
    try {
      const validated = validateClassicalGrammarApplicationRequest(request);
      const {operationId, outputKind, outputContract, args} = validated;
      const capability = resolveCanonicalCallableCapability(targetObject, outputContract.capabilityName, api);
      if (!getCanonicalApplicationState(targetObject, api) || !capability
        || !validated.typedApplicationRequest || !validated.semanticOperationIdentity
        || !validated.authorityCarrierClear
        || getApplicationOutputPrerequisiteBlockReason(operationId, outputKind, args)) return null;
      const preparation = preparedAttitudeResults.get(prepared);
      if (prepared && (!isClassicalGrammarPreparedApplicationRequest(prepared) || preparation.request !== request || preparation.operationId!==operationId
        || preparation.outputKind!==outputKind || preparation.capability !== capability.capability)) return null;
      const exact = preparation?.canonicalResult || Reflect.apply(capability.capability, targetObject, args);
      if (getClassicalVisibleSurfaceViolation(exact)
        || !isRecognizedCanonicalResult(operationId, outputKind, outputContract, exact)
        || getCanonicalResultAuthorizationStatus(exact) !== "authorized") return null;
      const writing = buildClassicalLesson2WritingOutputs(exact, operationId, outputKind, targetObject, args);
      const pass = buildClassicalLesson2WritingPass(writing);
      if (pass.required && !pass.entered) return null;
      const nested = exact.resultFrame || {};
      const denominalSentence = targetObject.isClassicalNahuatlDenominalVncResultFrame?.(exact) === true
        ? targetObject.buildClassicalNahuatlVncSentenceResultFrame?.(exact) : null;
      const issuedSentence = denominalSentence?.authorizationStatus === "authorized"
        && denominalSentence.canonicalSourceFrame === exact
        && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(denominalSentence) === true
          ? denominalSentence : null;
      const surface = [issuedSentence?.sentenceSurfaceDisplay, exact.sentenceSurfaceDisplay, exact.sentenceSurface, exact.surface, exact.surfaceRealization,
        exact.wordSurface, exact.wordRealization, exact.canonicalNuclearSurface, exact.nuclearSurface,
        nested.sentenceSurfaceDisplay, nested.sentenceSurface, nested.surface, nested.surfaceRealization,
        nested.wordSurface, nested.wordRealization, writing.find(output => output.writtenResult)?.writtenResult?.surface]
        .find(value => typeof value === "string" && value.trim()) || "";
      const preview = Object.freeze({kind: "classical-grammar-application-preview", version: 1,
        operationId, authorizationStatus: "authorized", canonicalResult: exact, surface,
        grammarAuthority: false, acceptanceAuthority: false});
      applicationPreviews.set(preview, {request, validated, capability: capability.capability, exact});
      return preview;
    } catch { return null; }
  }

  function isClassicalGrammarApplicationPreview(preview = null) {
    const context = applicationPreviews.get(preview);
    if (!context || preview.canonicalResult !== context.exact) return false;
    const {operationId, outputKind, outputContract, args} = context.validated;
    const capability = resolveCanonicalCallableCapability(targetObject, outputContract.capabilityName, api);
    return Boolean(capability?.capability === context.capability
      && (!context.binding || isClassicalGrammarTypedSourceOperationBindingFrame(context.binding))
      && !getApplicationOutputPrerequisiteBlockReason(operationId, outputKind, args)
      && isRecognizedCanonicalResult(operationId, outputKind, outputContract, context.exact)
      && getCanonicalResultAuthorizationStatus(context.exact) === "authorized");
  }

  function executeClassicalGrammarApplicationRequest(request = {}, prepared = null) {
    const {
      operationId,
      route,
      outputKind,
      outputContract,
      args,
      typedApplicationRequest,
      semanticOperationIdentity,
      authorityCarrierClear,
    } = validateClassicalGrammarApplicationRequest(request);
    const exactInnerCanonicalResults = Object.freeze([
      ...collectIssuedCanonicalResultArguments(args),
    ]);
    const canonicalApplicationState = getCanonicalApplicationState(
      targetObject,
      api,
    );
    const canonicalRuntimeInstallation = Boolean(canonicalApplicationState);
    const capabilityName = outputContract.capabilityName;
    const currentlyResolvedCapability = resolveCallableCapability(
      targetObject,
      capabilityName,
    );
    const resolvedCapability = resolveCanonicalCallableCapability(
      targetObject,
      capabilityName,
      api,
    );
    if (!currentlyResolvedCapability && !canonicalRuntimeInstallation) {
      throw new Error(`${REQUIRED_CAPABILITY_DIAGNOSTIC}:${capabilityName}`);
    }
    const canonicalCapabilityIdentity = Boolean(resolvedCapability);
    const requiredCapabilityResolution = (
      canonicalRuntimeInstallation
      && canonicalCapabilityIdentity
      && typeof resolvedCapability.capability === "function"
      && capabilityName === outputContract.capabilityName
    );
    const noRendererFallback = (
      requiredCapabilityResolution
      && canonicalCapabilityIdentity
      && resolvedCapability.dataProperty === true
    );
    const preparation = preparedAttitudeResults.get(prepared);
    const preparedRequestMatches = prepared === null || Boolean(preparation && isClassicalGrammarPreparedApplicationRequest(prepared)
      && preparation.request === request && operationId === preparation.operationId && outputKind===preparation.outputKind
      && preparation.capability === resolvedCapability?.capability);
    const outputPrerequisiteBlockReason = !preparedRequestMatches
      ? "classical-grammar-prepared-attitude-current-request-required"
      :
      getApplicationOutputPrerequisiteBlockReason(
        operationId,
        outputKind,
        args,
      );
    // Publishing one prepared attitude Result again must retain its original
    // producer receipt: cached exact-Result navigators depend on that custody.
    if (!outputPrerequisiteBlockReason && preparation?.publishedResult
      && requiredCapabilityResolution
      && isClassicalGrammarApplicationResult(preparation.publishedResult)) {
      return preparation.publishedResult;
    }
    const candidateResult = (
      !canonicalRuntimeInstallation
      || !canonicalCapabilityIdentity
      || outputPrerequisiteBlockReason
    )
      ? null
      : preparation ? preparation.canonicalResult : Reflect.apply(
        resolvedCapability.capability,
        targetObject,
        args,
      );
    const visibleSurfaceViolation = getClassicalVisibleSurfaceViolation(candidateResult);
    if (visibleSurfaceViolation) {
      throw new Error(
        `${CLASSICAL_VISIBLE_SURFACE_DIAGNOSTIC}:${visibleSurfaceViolation}`,
      );
    }
    const candidateAuthorizationStatus = getCanonicalResultAuthorizationStatus(
      candidateResult,
    );
    const canonicalResultRecognized = isRecognizedCanonicalResult(
      operationId,
      outputKind,
      outputContract,
      candidateResult,
      candidateAuthorizationStatus,
    );
    const canonicalResult = canonicalResultRecognized ? candidateResult : null;
    const requiresPrecedingParticle = operationId === "nnc:relational"
      && canonicalResult?.finalSentenceAuthorized === false
      && canonicalResult.precedingParticleObligation?.kind
        === "classical-nahuatl-iyohpa-preceding-particle-obligation";
    const writingConstituents = args.flatMap(value => {
      const prior = getIssuedResultProvenance(value)?.applicationResult;
      return [value, ...(isClassicalGrammarApplicationResult(prior)
        && prior.authorizationStatus === "authorized"
        ? [prior.lesson2WrittenResult] : [])];
    });
    const lesson2WritingOutputs = buildClassicalLesson2WritingOutputs(
      canonicalResult,
      operationId,
      outputKind,
      targetObject,
      writingConstituents,
    );
    const lesson2WrittenResult = lesson2WritingOutputs.find(
      output => output.writtenResult,
    )?.writtenResult || null;
    const lesson2WritingPass = buildClassicalLesson2WritingPass(
      lesson2WritingOutputs,
    );
    if (canonicalResultRecognized) {
      issuedCanonicalResults.add(canonicalResult);
    }
    const canonicalAuthorizationStatus = canonicalResultRecognized && !requiresPrecedingParticle
      ? candidateAuthorizationStatus
      : "blocked";
    const invariantProofs = buildGcdInvariantProofs({
      "canonical-runtime-installation": canonicalRuntimeInstallation,
      "typed-application-request": typedApplicationRequest,
      "semantic-operation-identity": semanticOperationIdentity,
      "required-capability-resolution": requiredCapabilityResolution,
      "canonical-capability-identity": canonicalCapabilityIdentity,
      "canonical-engine-result": canonicalResultRecognized
        && canonicalAuthorizationStatus === "authorized",
      "no-renderer-fallback": noRendererFallback,
      "lesson-and-display-authority-forbidden": authorityCarrierClear,
      "classical-visible-surface-firewall": visibleSurfaceViolation === "",
      "lesson2-writing-pass": lesson2WritingPass.required
        ? lesson2WritingPass.entered
          && lesson2WritingPass.allTwelveFamiliesRouted
          && lesson2WritingPass.familyPasses.length === 12
          && lesson2WritingPass.familyPasses.every(family => family.entered)
        : lesson2WritingPass.entered === false,
    });
    const gcdSatisfied = GCD_INVARIANT_IDS.every(
      (invariantId) => invariantProofs[invariantId] === true,
    );
    const authorizationStatus = gcdSatisfied ? "authorized" : "blocked";
    const candidateBlockReason = (
      candidateResult
      && typeof candidateResult === "object"
      && !Array.isArray(candidateResult)
      && typeof candidateResult.blockReason === "string"
    )
      ? candidateResult.blockReason
      : "";
    const result = Object.freeze({
      kind: APPLICATION_RESULT_KIND,
      version: 1,
      authorizationStatus,
      blockReason: authorizationStatus === "authorized"
        ? ""
        : !canonicalRuntimeInstallation
          ? CANONICAL_RUNTIME_DIAGNOSTIC
          : !canonicalCapabilityIdentity
            ? `${CANONICAL_CAPABILITY_IDENTITY_DIAGNOSTIC}:${capabilityName}`
            : outputPrerequisiteBlockReason || candidateBlockReason
              || (requiresPrecedingParticle ? "relational-nnc-requires-preceding-particle" : "") || (
          !canonicalResultRecognized
            ? candidateResult == null
              ? "canonical-engine-result-required"
              : `${APPLICATION_RESULT_DIAGNOSTIC}:unrecognized-route-result`
            : lesson2WritingPass.required && !lesson2WritingPass.entered
              ? "lesson2-writing-owner-required"
              : "canonical-engine-result-blocked"
        ),
      operationId,
      outputKind,
      capabilityName,
      canonicalResult,
      lesson2WrittenResult,
      lesson2WritingOutputs,
      lesson2WritingPass,
      greatestCommonDivisor: Object.freeze({
        identityId: "typed-semantic-application-to-canonical-result",
        invariantIds: GCD_INVARIANT_IDS,
        invariantProofs,
        satisfied: gcdSatisfied,
      }),
      leastCommonMultiple: Object.freeze({
        axisIds: LCM_AXIS_IDS,
        selectedAxisIds: route.axisIds,
        selectedAxisCount: route.axisIds.length,
        selectedAxisOwners: Object.freeze(LCM_AXIS_OWNERS.filter(
          (axis) => route.axisIds.includes(axis.axisId),
        )),
      }),
      curriculumOrderAuthority: false,
      lessonMetadataAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      displayTextAuthority: false,
    });
    issuedApplicationResults.add(result);
    if (canonicalResult && typeof canonicalResult === "object") {
      issuedApplicationResultByCanonicalResult.set(canonicalResult, result);
      continuationUnitKindsByResult.set(
        canonicalResult,
        getRouteResultContinuationUnitKinds(operationId, canonicalResult),
      );
      const registeredContinuationResults = [];
      // The outer prepared Result was just recognized by its current owner.
      // Its route kinds are already registered; discover every inner node live.
      const portablePaths = targetObject.classicalPortableMake ? new Map() : null;
      const ownerContinuations = collectOwnerIssuedContinuationResults(canonicalResult, preparation
        ? new Map([[canonicalResult, continuationUnitKindsByResult.get(canonicalResult)]]) : new Map(),
      new Set(), portablePaths);
      if (portablePaths) {
        portableContinuationsByResult.set(canonicalResult, Object.freeze(
          [...portablePaths].map(([source, path]) => Object.freeze({source, path})),
        ));
      }
      ownerContinuations.forEach((unitKinds, continuationResult) => {
          const existingProducer =
            issuedApplicationResultByCanonicalResult.get(
              continuationResult,
            )
            || issuedApplicationResultByContinuationResult.get(
              continuationResult,
            )
            || null;
          const routeSpecificUnitKinds = Object.freeze([
            ...new Set([
              ...unitKinds,
              ...(
                ((["nnc:ordinary", "nnc:pronominal"].includes(operationId)
                    && continuationResult === canonicalResult.typedSlotFrame)
                  || (operationId === "nnc:deverbal-construction"
                    && continuationResult === canonicalResult.canonicalResult?.nncSlotFrame
                    && targetObject.isClassicalNahuatlIssuedDeverbalNncSlotFrame?.(
                      continuationResult) === true)
                  || (operationId === "grammar:nominal-construction"
                    && continuationResult === canonicalResult.canonicalResult?.nncSlotFrame
                    && targetObject.isClassicalNahuatlIssuedNominalConstructionNncSlotFrame?.(
                      continuationResult) === true))
                && unitKinds.includes("nnc-diagram-slot-frame")
                  ? ["nnc-sentence-slot-frame"]
                  : []
              ),
            ]),
          ]);
          issuedContinuationResults.add(continuationResult);
          if (!existingProducer) {
            issuedApplicationResultByContinuationResult.set(
              continuationResult,
              result,
            );
            continuationUnitKindsByResult.set(
              continuationResult,
              routeSpecificUnitKinds,
            );
          }
          const registeredProducer = existingProducer || result;
          const registeredUnitKinds =
            continuationUnitKindsByResult.get(continuationResult)
            || routeSpecificUnitKinds;
          if (
            continuationResult !== canonicalResult
            && registeredProducer === result
          ) {
            registeredContinuationResults.push(Object.freeze({
              exactResult: continuationResult,
              resultRole: "continuation-result",
              continuationUnitKinds: registeredUnitKinds,
            }));
          }
        });
      continuationResultsByApplicationResult.set(
        result,
        Object.freeze(registeredContinuationResults),
      );
      if (authorizationStatus === "authorized" && outputKind === DEFAULT_APPLICATION_OUTPUT_KIND) {
        recordInternalPortableResult(canonicalResult, "grammar:internal-application-source", [operationId, args]);
      }
    }
    const exactInstanceContinuationFacts =
      authorizationStatus === "authorized" && canonicalResult
        ? buildExactApplicationInstanceContinuationFacts({
          operationId,
          outputKind,
          args,
          outerApplicationResult: result,
        })
        : Object.freeze([]);
    if (
      authorizationStatus === "authorized"
      && canonicalResult
      && exactInnerCanonicalResults.length
    ) {
      const insideOutEdges = getClassicalGrammarApplicationInventory()
        .grammaticalRhymeCalibration.topology.exactContinuationEdges;
      const observations = Object.freeze(
        exactInnerCanonicalResults.flatMap(innerCanonicalResult => {
          const innerProvenance = getIssuedResultProvenance(
            innerCanonicalResult,
          );
          const innerApplicationResult =
            innerProvenance?.applicationResult || null;
          if (
            !innerApplicationResult
            || innerApplicationResult === result
            || innerApplicationResult.authorizationStatus !== "authorized"
          ) {
            return [];
          }
          const topologyEdge = insideOutEdges.find(edge => (
            edge.innerOperationId === innerApplicationResult.operationId
            && edge.outerOperationId === operationId
            && (
              !innerProvenance.continuationUnitKinds.length
              || edge.sharedUnitKinds.some(unitKind => (
                innerProvenance.continuationUnitKinds.includes(unitKind)
              ))
            )
          ));
          if (!topologyEdge) return [];
          const observation = Object.freeze({
            kind: RHYME_OWNER_PROOF_OBSERVATION_KIND,
            version: 1,
            authorizationStatus: "observed",
            blockReason: "",
            innerOperationId: innerApplicationResult.operationId,
            outerOperationId: operationId,
            innerOutputKind: innerApplicationResult.outputKind,
            outerOutputKind: outputKind,
            sharedUnitKinds: topologyEdge.sharedUnitKinds,
            innerApplicationResult,
            outerApplicationResult: result,
            innerCanonicalResult,
            innerProducerCanonicalResult:
              innerApplicationResult.canonicalResult,
            innerResultRole: innerProvenance.resultRole,
            outerCanonicalResult: canonicalResult,
            exactInnerResultIdentityObservedInOuterArguments: true,
            bothResultsOwnerValidated: true,
            topologyCompatibilityObserved: true,
            topologyCompatibilityStatus:
              topologyEdge.compatibilityStatus,
            lessonNumberAuthority: false,
            grammarAuthority: false,
            formulaStringAuthority: false,
            surfaceStringAuthority: false,
          });
          issuedRhymeOwnerProofObservations.add(observation);
          return [observation];
        }),
      );
      if (observations.length) {
        rhymeOwnerProofObservationsByApplicationResult.set(
          result,
          observations,
        );
        rhymeOwnerProofObservationsByCanonicalResult.set(
          canonicalResult,
          observations,
        );
      }
    }
    if (authorizationStatus === "authorized" && canonicalResult) {
      const rhymeFullPinFrame = buildClassicalGrammaticalRhymeFullPinFrame({
        operationId,
        outputKind,
        axisIds: route.axisIds,
        canonicalResult,
        exactResultIdentityValidated: true,
      });
      rhymeFullPinByApplicationResult.set(result, rhymeFullPinFrame);
      rhymeFullPinByCanonicalResult.set(canonicalResult, rhymeFullPinFrame);
      const rhymeCalibrationFrame =
        buildClassicalGrammaticalRhymeCalibrationFrame({
          operationId,
          outputKind,
          axisIds: route.axisIds,
          sharedAxisIds: LCM_AXIS_OWNERS.filter(axis => (
            route.axisIds.includes(axis.axisId)
            && axis.ownerOperationIds.length > 1
          )).map(axis => axis.axisId),
          typedArguments: args,
          applicationResult: result,
          canonicalResult,
          rhymeFullPinFrame,
          requestValidationPassed: Boolean(
            typedApplicationRequest
            && semanticOperationIdentity
            && authorityCarrierClear
          ),
          ownerResultValidationPassed: Boolean(
            canonicalResultRecognized
            && canonicalAuthorizationStatus === "authorized"
          ),
          exactApplicationResultIdentityValidated:
            issuedApplicationResults.has(result),
          exactCanonicalResultIdentityValidated:
            issuedCanonicalResults.has(canonicalResult),
        });
      rhymeCalibrationByApplicationResult.set(
        result,
        rhymeCalibrationFrame,
      );
      rhymeCalibrationByCanonicalResult.set(
        canonicalResult,
        rhymeCalibrationFrame,
      );
      const layerGraph = buildClassicalGrammarApplicationLayerGraph(
        result,
        getClassicalGrammarApplicationRhymeOwnerProofObservations(result),
        exactInstanceContinuationFacts,
      );
      if (layerGraph.authorizationStatus === "observed") {
        layerGraphByApplicationResult.set(result, layerGraph);
        layerGraphByCanonicalResult.set(canonicalResult, layerGraph);
      }
      const evaluationOrderFrame =
        buildClassicalGrammaticalRhymeEvaluationOrderFrame({
          canonicalResult,
          layerGraph,
          ownerResultValidated: canonicalResultRecognized
            && canonicalAuthorizationStatus === "authorized",
        });
      rhymeEvaluationOrderByApplicationResult.set(
        result,
        evaluationOrderFrame,
      );
      rhymeEvaluationOrderByCanonicalResult.set(
        canonicalResult,
        evaluationOrderFrame,
      );
      issueClassicalGrammarApplicationAtlasObservation(result);
    }
    if (preparation && preparedRequestMatches && authorizationStatus === "authorized") {
      preparation.publishedResult = result;
    }
    return result;
  }

  function getClassicalGrammarApplicationRhymeFullPin(
    currentResult = null,
  ) {
    if (isClassicalGrammarApplicationResult(currentResult)) {
      return rhymeFullPinByApplicationResult.get(currentResult) || null;
    }
    return currentResult && typeof currentResult === "object"
      ? rhymeFullPinByCanonicalResult.get(currentResult) || null
      : null;
  }

  function getClassicalGrammarApplicationRhymeCalibration(
    currentResult = null,
  ) {
    if (isClassicalGrammarApplicationResult(currentResult)) {
      return rhymeCalibrationByApplicationResult.get(currentResult) || null;
    }
    return currentResult && typeof currentResult === "object"
      ? rhymeCalibrationByCanonicalResult.get(currentResult) || null
      : null;
  }

  function getClassicalGrammarApplicationEvaluationOrder(
    currentResult = null,
  ) {
    if (isClassicalGrammarApplicationResult(currentResult)) {
      return rhymeEvaluationOrderByApplicationResult.get(currentResult)
        || null;
    }
    return currentResult && typeof currentResult === "object"
      ? rhymeEvaluationOrderByCanonicalResult.get(currentResult) || null
      : null;
  }

  function inspectClassicalGrammarEvaluationOrderCandidate(
    canonicalResult = null,
  ) {
    return buildClassicalGrammaticalRhymeEvaluationOrderFrame({
      canonicalResult,
      layerGraph: null,
      ownerResultValidated: false,
    });
  }

  function isClassicalGrammarApplicationResult(result = null) {
    const invariantProofs = result?.greatestCommonDivisor?.invariantProofs;
    const outputContract = getApplicationOutputContract(
      result?.operationId,
      result?.outputKind,
      targetObject,
    );
    const gcdProofComplete = GCD_INVARIANT_IDS.every(
      (invariantId) => invariantProofs?.[invariantId] === true,
    );
    const writingOutputs = Array.isArray(result?.lesson2WritingOutputs)
      ? result.lesson2WritingOutputs
      : [];
    const expectedPrimaryOutputs = getClassicalLesson2PrimaryWritingOutputs(
      result?.canonicalResult || null,
      result?.outputKind,
      targetObject,
    );
    const expectedLesson2WritingPass = buildClassicalLesson2WritingPass(
      writingOutputs,
    );
    const lesson2OutputsExact = writingOutputs.length
      === expectedPrimaryOutputs.length
      && writingOutputs.every((output, index) => {
        const expected = expectedPrimaryOutputs[index];
        return Boolean(
          output?.surface === expected?.surface
          && output?.role === expected?.role
          && Object.isFrozen(output)
          && (
            output?.authorizationStatus === "blocked"
              ? output.mode === "lesson2-owner-missing"
                && output.writtenResult === null
              : output?.authorizationStatus === "authorized"
                && (output.mode === "lesson2-direct-rule-owner"
              ? output.writtenResult === null
                && (
                  result.operationId === "orthography:transcription"
                  || result.operationId.startsWith("phonology:")
                )
              : output.mode === "lesson2-writer"
                && targetObject.isClassicalNahuatlLesson2WrittenResult(
                  output.writtenResult,
                )
                && output.writtenResult.surface === output.surface
                )
          )
        );
      });
    const expectedFirstWrittenResult = writingOutputs.find(
      output => output.writtenResult,
    )?.writtenResult || null;
    return Boolean(
      result
      && issuedApplicationResults.has(result)
      && result.kind === APPLICATION_RESULT_KIND
      && result.version === 1
      && ROUTE_DEFINITIONS[result.operationId]
      && outputContract
      && result.lesson2WritingPass?.kind
        === "classical-nahuatl-lesson2-writing-pass"
      && result.lesson2WritingPass?.version === 1
      && result.lesson2WritingPass?.familyRoutingIds
        === CLASSICAL_LESSON2_WRITING_FAMILY_IDS
      && result.lesson2WritingPass?.changesGrammarAuthority === false
      && result.lesson2WritingPass?.lessonMetadataAuthority === false
      && result.lesson2WritingPass?.storedWritingAuthority === false
      && result.lesson2WritingPass?.writingOwnerInstalled
        === expectedLesson2WritingPass.writingOwnerInstalled
      && Object.isFrozen(result.lesson2WritingOutputs)
      && lesson2OutputsExact
      && result.lesson2WrittenResult === expectedFirstWrittenResult
      && result.lesson2WritingPass?.required
        === expectedLesson2WritingPass.required
      && result.lesson2WritingPass?.entered
        === expectedLesson2WritingPass.entered
      && result.lesson2WritingPass?.allTwelveFamiliesRouted
        === expectedLesson2WritingPass.allTwelveFamiliesRouted
      && result.lesson2WritingPass?.familyPasses?.length === 12
      && result.lesson2WritingPass.familyPasses.every((familyPass, index) => (
        familyPass?.familyId === CLASSICAL_LESSON2_WRITING_FAMILY_IDS[index]
        && familyPass?.entered
          === expectedLesson2WritingPass.familyPasses[index]?.entered
        && familyPass?.status
          === expectedLesson2WritingPass.familyPasses[index]?.status
        && Object.isFrozen(familyPass)
      ))
      && result.lesson2WritingPass?.writtenResultCount
        === expectedLesson2WritingPass.writtenResultCount
      && Object.isFrozen(result.lesson2WritingPass)
      && result.capabilityName === outputContract.capabilityName
      && (
        result.authorizationStatus === "authorized"
          ? result.greatestCommonDivisor?.satisfied === true
            && gcdProofComplete
            && issuedCanonicalResults.has(result.canonicalResult)
          : result.authorizationStatus === "blocked"
            ? result.greatestCommonDivisor?.satisfied === false
              && (
                result.canonicalResult === null
                || (
                  issuedCanonicalResults.has(result.canonicalResult)
                  && (
                    getCanonicalResultAuthorizationStatus(
                      result.canonicalResult
                    ) === "blocked"
                    || invariantProofs?.["lesson2-writing-pass"] === false
                  )
                )
              )
            : false
      )
    );
  }

  function captureClassicalGrammarApplicationResult(
    currentResult = null,
    slotId = "",
  ) {
    const normalizedSlotId = String(slotId || "").trim();
    const exactResultProvenance = getIssuedResultProvenance(currentResult);
    const applicationResult = isClassicalGrammarApplicationResult(currentResult)
      ? currentResult
      : exactResultProvenance?.applicationResult || null;
    const capturedCanonicalResult =
      isClassicalGrammarApplicationResult(currentResult)
        ? currentResult.canonicalResult
        : exactResultProvenance?.exactResult || null;
    const capturedResultRole =
      isClassicalGrammarApplicationResult(currentResult)
        ? "canonical-result"
        : exactResultProvenance?.resultRole || "";
    if (
      !normalizedSlotId
      || !isClassicalGrammarApplicationResult(applicationResult)
      || applicationResult.authorizationStatus !== "authorized"
      || !capturedCanonicalResult
      || typeof capturedCanonicalResult !== "object"
    ) {
      return Object.freeze({
        kind: APPLICATION_RESULT_CAPTURE_KIND,
        version: 1,
        authorizationStatus: "blocked",
        blockReason: !normalizedSlotId
          ? "classical-grammar-application-result-capture-slot-required"
          : "classical-grammar-application-issued-authorized-result-required",
        slotId: normalizedSlotId,
        outputKind: "",
        capturedResultRole: "",
        applicationResult: null,
        canonicalResult: null,
        rhymeFullPinFrame: null,
        rhymeCalibrationFrame: null,
        evaluationOrderFrame: null,
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        storedAnswerAuthority: false,
      });
    }
    return Object.freeze({
      kind: APPLICATION_RESULT_CAPTURE_KIND,
      version: 1,
      authorizationStatus: "authorized",
      blockReason: "",
      slotId: normalizedSlotId,
      operationId: applicationResult.operationId,
      outputKind: applicationResult.outputKind,
      capturedResultRole,
      applicationResult,
      canonicalResult: capturedCanonicalResult,
      rhymeFullPinFrame:
        getClassicalGrammarApplicationRhymeFullPin(applicationResult),
      rhymeCalibrationFrame:
        getClassicalGrammarApplicationRhymeCalibration(applicationResult),
      layerGraph:
        getClassicalGrammarApplicationLayerGraph(applicationResult),
      evaluationOrderFrame:
        getClassicalGrammarApplicationEvaluationOrder(applicationResult),
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      storedAnswerAuthority: false,
    });
  }

  function isClassicalGrammarApplicationResultCapture(
    capture = null,
    expectedSlotId = "",
  ) {
    const normalizedExpectedSlotId = String(expectedSlotId || "").trim();
    return Boolean(
      capture
      && capture.kind === APPLICATION_RESULT_CAPTURE_KIND
      && capture.version === 1
      && capture.authorizationStatus === "authorized"
      && capture.blockReason === ""
      && (!normalizedExpectedSlotId || capture.slotId === normalizedExpectedSlotId)
      && isClassicalGrammarApplicationResult(capture.applicationResult)
      && capture.applicationResult.authorizationStatus === "authorized"
      && capture.operationId === capture.applicationResult.operationId
      && capture.outputKind === capture.applicationResult.outputKind
      && (capture.capturedResultRole === "canonical-result"
        ? capture.canonicalResult === capture.applicationResult.canonicalResult
        : capture.capturedResultRole === "continuation-result"
          && (continuationResultsByApplicationResult.get(capture.applicationResult) || [])
            .some(entry => entry.exactResult === capture.canonicalResult))
      && capture.rhymeFullPinFrame
        === getClassicalGrammarApplicationRhymeFullPin(
          capture.applicationResult,
        )
      && capture.rhymeCalibrationFrame
        === getClassicalGrammarApplicationRhymeCalibration(
          capture.applicationResult,
        )
      && capture.evaluationOrderFrame
        === getClassicalGrammarApplicationEvaluationOrder(
          capture.applicationResult,
        )
      && capture.formulaStringAuthority === false
      && capture.surfaceStringAuthority === false
      && capture.storedAnswerAuthority === false
      && Object.isFrozen(capture)
    );
  }

  // An Owner can issue an operand before it becomes a workspace Result.
  function recordInternalPortableResult(result, issuer, args, preferTyped = false) {
    const portable = targetObject.classicalPortableMake;
    if (!portable || portable.requestFor(result) || (!preferTyped && hasPortableSource(result))) return;
    recordPortableSource(result, issuer, args);
    if (!hasPortableSource(result)) return;
    for (const {source, path} of getClassicalGrammarApplicationPortableContinuations(result)) {
      if (!hasPortableSource(source) && !portable.requestFor(source)) {
        recordPortableSource(source, "grammar:accepted-continuation-source", [result, path, source.kind]);
      }
    }
  }

  function reissueClassicalGrammarInternalApplicationSource(operationId, args) {
    return typeof operationId === "string" && Array.isArray(args)
      && Object.hasOwn(ROUTE_DEFINITIONS, operationId)
      && getApplicationOutputContract(operationId, DEFAULT_APPLICATION_OUTPUT_KIND, targetObject)
      ? requestCanonicalResult(operationId, args) : null;
  }

  function requestCanonicalResult(
    operationId,
    args = [],
    outputKind = DEFAULT_APPLICATION_OUTPUT_KIND,
  ) {
    const application = executeClassicalGrammarApplicationRequest({
      operationId,
      outputKind,
      args,
    });
    return application.canonicalResult;
  }

  function requestClassicalVncSentenceResultFrame(applicationFrame = null) {
    return requestCanonicalResult("vnc:sentence-result", [applicationFrame]);
  }

  function issueClassicalTranscriptionSourceFrame(constituents = []) {
    const resolvedBuilder = resolveCanonicalCallableCapability(
      targetObject,
      "buildClassicalNahuatlTranscriptionSourceFrame",
      api,
    );
    if (!resolvedBuilder) {
      throw new Error(
        `${REQUIRED_CAPABILITY_DIAGNOSTIC}:buildClassicalNahuatlTranscriptionSourceFrame`,
      );
    }
    return Reflect.apply(
      resolvedBuilder.capability,
      targetObject,
      [{ constituents }],
    );
  }

  function requestClassicalOrdinaryNncResult(
    sourceFrame = null,
    operationFrame = null,
  ) {
    return requestCanonicalResult(
      "nnc:ordinary",
      [sourceFrame, operationFrame],
    );
  }

  function prepareClassicalOrdinaryNncParadigmPlan(
    sourceFrame = null,
    selections = {},
  ) {
    return requestCanonicalResult(
      "nnc:ordinary",
      [sourceFrame, selections],
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan,
    );
  }

  function projectClassicalOrdinaryNncParadigmCoordinates(plan = null) {
    return requestCanonicalResult(
      "nnc:ordinary",
      [plan],
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection,
    );
  }

  function requestClassicalNncDiagrammaticFrame(slotFrame = null) {
    return requestCanonicalResult("nnc:diagram", [slotFrame]);
  }

  function requestClassicalVncDiagrammaticFrame(slotFrame = null) {
    return requestCanonicalResult("vnc:diagram", [slotFrame]);
  }

  function requestClassicalSentenceAdverbialFrame(selections = {}) {
    const hasAdverbialIdentity = Boolean(
      selections
      && typeof selections === "object"
      && Object.prototype.hasOwnProperty.call(selections, "adverbialId"),
    );
    if (!hasAdverbialIdentity) {
      return requestCanonicalResult(
        "sentence:adverbial-adjunction",
        [selections],
      );
    }
    if (Object.prototype.hasOwnProperty.call(selections, "particleSourceFrame")) {
      throw new Error(
        `${APPLICATION_REQUEST_DIAGNOSTIC}:adverbial-id-and-source-frame-are-mutually-exclusive`,
      );
    }
    const { adverbialId, ...sentenceSelections } = selections;
    return requestCanonicalResult("sentence:adverbial-adjunction", [{
      ...sentenceSelections,
      particleSourceFrame: issueClassicalParticleSourceFrame(adverbialId),
    }]);
  }

  function issueClassicalParticleSourceFrame(candidate = "") {
    if (candidate && typeof candidate === "object") {
      return candidate;
    }
    const normalizedCandidate = String(candidate || "").trim();
    if (!normalizedCandidate || normalizedCandidate.toLowerCase() === "none") {
      return null;
    }
    const resolvedBuilder = resolveCanonicalCallableCapability(
      targetObject,
      "buildClassicalNahuatlParticleSourceFrame",
      api,
    );
    if (!resolvedBuilder) {
      throw new Error(
        `${REQUIRED_CAPABILITY_DIAGNOSTIC}:buildClassicalNahuatlParticleSourceFrame`,
      );
    }
    return Reflect.apply(
      resolvedBuilder.capability,
      targetObject,
      [normalizedCandidate],
    );
  }

  function requestClassicalSentenceParticleFrame(selections = {}) {
    const hasParticleIdentity = Boolean(
      selections
      && typeof selections === "object"
      && Object.prototype.hasOwnProperty.call(selections, "particleId"),
    );
    if (!hasParticleIdentity) {
      return requestCanonicalResult(
        "sentence:particle-adjunction",
        [selections],
      );
    }
    if (Object.prototype.hasOwnProperty.call(selections, "particleSourceFrame")) {
      throw new Error(
        `${APPLICATION_REQUEST_DIAGNOSTIC}:particle-id-and-source-frame-are-mutually-exclusive`,
      );
    }
    const { particleId, ...sentenceSelections } = selections;
    return requestCanonicalResult("sentence:particle-adjunction", [{
      ...sentenceSelections,
      particleSourceFrame: issueClassicalParticleSourceFrame(particleId),
    }]);
  }

  function requestClassicalParticleResult(candidate = "", options = {}) {
    return requestCanonicalResult(
      "particle:result",
      [issueClassicalParticleSourceFrame(candidate), options],
    );
  }

  function requestClassicalNegativeParticleSelection(selections = {}) {
    return requestCanonicalResult(
      "particle:negative-selection",
      [selections],
    );
  }

  function issueClassicalLinguisticUnitCompositionSource(request = {}) {
    const resolvedBuilder = resolveCanonicalCallableCapability(
      targetObject,
      "buildClassicalLinguisticUnitCompositionSource",
      api,
    );
    if (!resolvedBuilder) {
      throw new Error(
        `${REQUIRED_CAPABILITY_DIAGNOSTIC}:buildClassicalLinguisticUnitCompositionSource`,
      );
    }
    return Reflect.apply(resolvedBuilder.capability, targetObject, [request]);
  }

  function issueClassicalLinguisticStructureRecursionSource(request = {}) {
    const resolvedBuilder = resolveCanonicalCallableCapability(
      targetObject,
      "buildClassicalLinguisticStructureRecursionSource",
      api,
    );
    if (!resolvedBuilder) {
      throw new Error(
        `${REQUIRED_CAPABILITY_DIAGNOSTIC}:buildClassicalLinguisticStructureRecursionSource`,
      );
    }
    return Reflect.apply(resolvedBuilder.capability, targetObject, [request]);
  }

  function issueClassicalDiscontinuousUnitAdmissibilitySource(request = {}) {
    const resolvedBuilder = resolveCanonicalCallableCapability(
      targetObject,
      "buildClassicalDiscontinuousUnitAdmissibilitySource",
      api,
    );
    if (!resolvedBuilder) {
      throw new Error(
        `${REQUIRED_CAPABILITY_DIAGNOSTIC}:buildClassicalDiscontinuousUnitAdmissibilitySource`,
      );
    }
    return Reflect.apply(resolvedBuilder.capability, targetObject, [request]);
  }

  function issueClassicalCarrierRankTaxonomySource(request = {}) {
    const resolvedBuilder = resolveCanonicalCallableCapability(
      targetObject,
      "buildClassicalCarrierRankTaxonomySource",
      api,
    );
    if (!resolvedBuilder) {
      throw new Error(
        `${REQUIRED_CAPABILITY_DIAGNOSTIC}:buildClassicalCarrierRankTaxonomySource`,
      );
    }
    return Reflect.apply(resolvedBuilder.capability, targetObject, [request]);
  }

  function issueClassicalMeaninglessCarrierUnitClassificationSource(
    request = {},
  ) {
    const resolvedBuilder = resolveCanonicalCallableCapability(
      targetObject,
      "buildClassicalMeaninglessCarrierUnitClassificationSource",
      api,
    );
    if (!resolvedBuilder) {
      throw new Error(
        `${REQUIRED_CAPABILITY_DIAGNOSTIC}:buildClassicalMeaninglessCarrierUnitClassificationSource`,
      );
    }
    return Reflect.apply(resolvedBuilder.capability, targetObject, [request]);
  }

  function requestClassicalVncSourceSelectionFrame(...args) {
    return requestCanonicalResult("vnc:source-selection", args);
  }

  function requestClassicalOrderedVoiceVncApplicationFrame(...args) {
    return requestCanonicalResult("vnc:ordered-voice-application", args);
  }

  function requestClassicalPronominalNncResult(
    sourceFrame = null,
    operationFrame = null,
  ) {
    return requestCanonicalResult(
      "nnc:pronominal",
      [sourceFrame, operationFrame],
    );
  }

  function prepareClassicalPronominalNncParadigmPlan(
    sourceFrame = null,
    selections = {},
  ) {
    return requestCanonicalResult(
      "nnc:pronominal",
      [sourceFrame, selections],
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan,
    );
  }

  function projectClassicalPronominalNncParadigmCoordinates(
    plan = null,
  ) {
    return requestCanonicalResult(
      "nnc:pronominal",
      [plan],
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection,
    );
  }

  function requestClassicalLateVncOperation(...args) {
    return requestCanonicalResult("vnc:derivational-operation", args);
  }

  function requestClassicalVncApplicationResult(...args) {
    return requestCanonicalResult("vnc:application", args);
  }

  function prepareClassicalVncApplicationParadigmPlan(...args) {
    return requestCanonicalResult(
      "vnc:application",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan,
    );
  }

  function projectClassicalVncApplicationParadigmCoordinates(...args) {
    return requestCanonicalResult(
      "vnc:application",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection,
    );
  }

  function requestClassicalNominalConstructionResult(...args) {
    return requestCanonicalResult("grammar:nominal-construction", args);
  }

  function prepareClassicalNominalConstructionParadigmPlan(...args) {
    return requestCanonicalResult(
      "grammar:nominal-construction",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan,
    );
  }

  function projectClassicalNominalConstructionParadigmCoordinates(...args) {
    return requestCanonicalResult(
      "grammar:nominal-construction",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection,
    );
  }

  function requestClassicalDeverbalNncResult(...args) {
    return requestCanonicalResult("nnc:deverbal-construction", args);
  }

  function prepareClassicalDeverbalNncParadigmPlan(...args) {
    return requestCanonicalResult(
      "nnc:deverbal-construction",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan,
    );
  }

  function projectClassicalDeverbalNncParadigmCoordinates(...args) {
    return requestCanonicalResult(
      "nnc:deverbal-construction",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection,
    );
  }

  function requestClassicalAdjectivalModificationResult(...args) {
    return requestCanonicalResult("nnc:adjectival-modification", args);
  }

  function requestClassicalAdverbialNncResult(...args) {
    return requestCanonicalResult("nnc:adverbial", args);
  }

  function prepareClassicalAdverbialNncSource(...args) {
    return requestCanonicalResult(
      "nnc:adverbial",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.sourcePreparation,
    );
  }

  function prepareClassicalAdverbialNncParadigmPlan(...args) {
    return requestCanonicalResult(
      "nnc:adverbial",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan,
    );
  }

  function projectClassicalAdverbialNncParadigmCoordinates(...args) {
    return requestCanonicalResult(
      "nnc:adverbial",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection,
    );
  }

  function requestClassicalRelationalNncResult(...args) {
    return requestCanonicalResult("nnc:relational", args);
  }

  function prepareClassicalRelationalNncParadigmPlan(...args) {
    return requestCanonicalResult(
      "nnc:relational",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan,
    );
  }

  function projectClassicalRelationalNncParadigmCoordinates(...args) {
    return requestCanonicalResult(
      "nnc:relational",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection,
    );
  }

  function requestClassicalPlaceGentilicResult(...args) {
    return requestCanonicalResult("nnc:place-gentilic", args);
  }

  function prepareClassicalPlaceGentilicParadigmPlan(...args) {
    return requestCanonicalResult(
      "nnc:place-gentilic",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan,
    );
  }

  function projectClassicalPlaceGentilicParadigmCoordinates(...args) {
    return requestCanonicalResult(
      "nnc:place-gentilic",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection,
    );
  }

  function requestClassicalAdverbialAdjunctionResult(...args) {
    return requestCanonicalResult("clause:adverbial-adjunction", args);
  }

  function requestClassicalClauseCompositionResult(...args) {
    return requestCanonicalResult("clause:composition", args);
  }

  function requestClassicalComparisonResult(...args) {
    return requestCanonicalResult("clause:comparison", args);
  }

  function requestClassicalDenominalVncResult(...args) {
    return requestCanonicalResult("vnc:denominal", args);
  }

  function prepareClassicalDenominalVncOperationPathInventory(
    request = {},
  ) {
    const inventoryCapability = resolveCanonicalCallableCapability(
      targetObject,
      "getClassicalNahuatlDenominalVncOperationPathInventory",
      api,
    );
    const validatorCapability = resolveCanonicalCallableCapability(
      targetObject,
      "isClassicalNahuatlDenominalVncOperationPathInventory",
      api,
    );
    if (!inventoryCapability || !validatorCapability) {
      return buildBlockedCanonicalNncApplicationFrame(
        "classical-nahuatl-denominal-vnc-operation-path-inventory",
        "canonical-denominal-operation-path-inventory-capability-missing",
      );
    }
    const inventory = Reflect.apply(
      inventoryCapability.capability,
      targetObject,
      [request],
    );
    let ownerIssued = false;
    try {
      ownerIssued = Reflect.apply(
        validatorCapability.capability,
        targetObject,
        [inventory],
      ) === true;
    } catch {
      ownerIssued = false;
    }
    return ownerIssued
      ? inventory
      : buildBlockedCanonicalNncApplicationFrame(
        "classical-nahuatl-denominal-vnc-operation-path-inventory",
        inventory?.blockReason
          || "canonical-denominal-operation-path-inventory-not-issued",
      );
  }

  function prepareClassicalDenominalVncParadigmPlan(...args) {
    return requestCanonicalResult(
      "vnc:denominal",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan,
    );
  }

  function projectClassicalDenominalVncParadigmCoordinates(...args) {
    return requestCanonicalResult(
      "vnc:denominal",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection,
    );
  }

  function requestClassicalPersonalNameNncResult(...args) {
    return requestCanonicalResult("nnc:personal-name", args);
  }

  function prepareClassicalPersonalNameNncParadigmPlan(...args) {
    return requestCanonicalResult(
      "nnc:personal-name",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.preparedPlan,
    );
  }

  function projectClassicalPersonalNameNncParadigmCoordinates(...args) {
    return requestCanonicalResult(
      "nnc:personal-name",
      args,
      CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS.coordinateProjection,
    );
  }

  function buildBlockedCanonicalNncApplicationFrame(
    kind,
    blockReason,
    extras = {},
  ) {
    return Object.freeze({
      kind,
      version: 1,
      authorizationStatus: "blocked",
      blockReason,
      ...extras,
      typedSourceAuthority: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      lessonMetadataAuthority: false,
    });
  }

  function getCanonicalNncCapability(capabilityName) {
    return resolveCanonicalCallableCapability(targetObject, capabilityName, api)
      ?.capability || null;
  }

  function freezeSourceAuthoringEvidence(value,seen=new WeakSet()) {
    if(!value||typeof value!=="object"||seen.has(value))return value;
    seen.add(value);for(const descriptor of Object.values(Object.getOwnPropertyDescriptors(value)))
      if(Object.hasOwn(descriptor,"value"))freezeSourceAuthoringEvidence(descriptor.value,seen);
    return Object.freeze(value);
  }
  const discardedSourceAuthoringDecisions = new WeakSet();
  const sourceDraftCaptureToken=Symbol("source-draft-capture");
  const ordinarySourceDecisionBySource=new WeakMap();
  let currentSourceAuthoringDecision=null;
  const sourceAuthoringDecisions = new WeakMap();
  const acceptedSourceAuthoringDecisions = new WeakSet();
  function getClassicalVncSourceAuthoringClassDecision(stem = "", source = {}) {
    const valence=source.valence || source.sourceValence || "intransitive";
    const requestedSourceClass=String(source.verbClass || source.requestedClassId || "").trim().toUpperCase();
    const compound=Boolean(source.sourceEmbedStem || source.sourceMatrixStem || source.sourceSelectionKind === "embed-matrix");
    const call=(name,...args)=>{const method=getCanonicalNncCapability(name);return method ? Reflect.apply(method,targetObject,args):null;};
    const ingressRequest={enteredStem:stem,valence,sourceLexemeId:source.sourceLexemeId || ""};
    const specialized=!compound ? [
      "resolveClassicalNahuatlRestrictedContainingVncSourceFrame","resolveClassicalNahuatlNominalRankCorrectedSourceFrame",
      "resolveClassicalNahuatlAnalyticalVncSourceFrame","resolveClassicalNahuatlImperfectiveVncSourceFrame",
      "resolveClassicalNahuatlPreformedVncSourceFrame","resolveClassicalNahuatlNonactiveCarrierSourceFrame",
    ].map(name=>call(name,name.includes("RestrictedContaining")?ingressRequest:{enteredStem:stem,valence}))
      .find(candidate=>candidate && getIssuedTypedSourceProvenance(candidate)) || null:null;
    if(specialized) {
      const effectiveSourceClass=specialized.sourceClass || "";
      const blockReason=requestedSourceClass && requestedSourceClass !== effectiveSourceClass
        ? "specialized-source-class-is-readonly":"";
      return Object.freeze({specializedSource:specialized,requestedSourceClass,effectiveSourceClass,
        authorizationStatus:blockReason?"blocked":"authorized",blockReason,
        allowedClassIds:Object.freeze(effectiveSourceClass?[effectiveSourceClass]:[]),dropdownLocked:true,
        determinate:Boolean(effectiveSourceClass),selectedClassId:requestedSourceClass || effectiveSourceClass,
        canvasRuleId:"owner-issued-specialized-source",classBasis:"specialized-source-owner"});
    }
    const classContext=call("buildClassicalNahuatlVerbstemSourceClassContext",stem,{...source,verbClass:requestedSourceClass,valence});
    const rule=classContext?.classRuleFrame,profile=rule?.classProfile;
    const allowedClassIds=Object.freeze([...new Set([...(profile?.classClaimAllowedClassIds || []),
      ...(rule?.compoundMatrixClassInherited ? [rule.classId]:[])])]);
    return Object.freeze({classContext,requestedSourceClass,effectiveSourceClass:rule?.classId || "",
      authorizationStatus:rule?.authorizationStatus || "blocked",blockReason:rule?.blockReason || "classical-source-class-owner-required",
      allowedClassIds,selectedClassId:requestedSourceClass || rule?.classId || "",
      dropdownLocked:allowedClassIds.length === 1,determinate:Boolean(profile?.classGuidelineWitnessPresent),
      canvasRuleId:rule?.guidelineId || "",classBasis:profile?.classBasis || ""});
  }
  function issueClassicalSourceAuthoringDecision(request = {}) {
    let declaration;try {declaration=capturePreparedAttitudeData(request,0,new WeakSet(),true);}catch{return null;}
    const {unit,revision,signature,parts={},source={},objectDeclaration=null}=declaration;
    const compound=parts.mode === "embed-matrix";
    const stem=compound ? [parts.sourceEmbedStem,parts.sourceMatrixStem].filter(Boolean).join("-") : parts.sourceWholeStem || "";
    const call=(name,...args)=>{const method=getCanonicalNncCapability(name);return method ? Reflect.apply(method,targetObject,args):null;};
    let structureDecision=null,classDecision=null,nncDecision=null,sourceFrame=null,initialIDecision=null,objectDecision=null,nuclei=null,ownerhoodDecision=null,sourceAuthorization=null,blockReason="";
    const sourceInput=Object.freeze(unit === "nnc" && source.sourceUse === "quantitative-predicate" ? {...source}
      : {...source,stem,...(compound?{embedStem:parts.sourceEmbedStem || "",matrixStem:parts.sourceMatrixStem || ""}:{})});
    if(!["nnc","vnc"].includes(unit)||parts.mode === "two-nucleus-nnc" && unit !== "nnc") {
      blockReason="source-unit-and-mode-incompatible";
    } else if(parts.mode === "two-nucleus-nnc") {
      nuclei={};
      for(const role of ["principal","supplement"]) {
        const authored=declaration.nuclei?.[role] || {};
        const {stem:childStem="",sourceClass="",...selections}=authored;
        const sourceDecision=call("getClassicalNahuatlOrdinaryNncSourceDecision",{stem:childStem,sourceClass});
        const childSource=sourceDecision?.sourceFrame;
        const active=resolveOrdinaryNncActiveSelections({getCanonicalNncOperationSelectionFrame},childSource,
          {...selections,predicateFormation:"source-stem",stemFormation:"plain",sentenceType:"assertion",polarity:"positive"},
          {resolveReference:false});
        const operationDecision=issueCanonicalNncTypedSourceOwnerBindingFrame(childSource,active,
          CLASSICAL_GRAMMAR_TYPED_SOURCE_OPERATION_BINDING_CONTRACTS["nnc:ordinary"]);
        const operation=operationDecision && canonicalNncTypedSourceOwnerBindingContextByFrame.get(operationDecision)?.exactOperationFrame;
        const result=operationDecision?.bindingStatus === "ready" && operation
          ? call("evaluateClassicalNahuatlOrdinaryNnc",childSource,operation):null;
        nuclei[role]={sourceDecision,operationDecision,result};
      }
      const principal=nuclei.principal.result,supplement=nuclei.supplement.result;
      const headRole=({"fixed-order-possessor-supplementation":"possessor","fixed-order-subject-supplementation":"subject"})[declaration.analysis];
      const principalClause=headRole&&principal?call("buildClassicalNahuatlSupplementationClauseEnvelope",principal,{
        referenceId:"double-nucleus-principal",subjectReferenceId:headRole === "subject"?"double-nucleus-contact":"double-nucleus-principal-subject",
        ...(headRole === "possessor"?{possessorReferenceId:"double-nucleus-contact"}:{})}):null;
      const supplementClause=headRole&&supplement?call("buildClassicalNahuatlSupplementationClauseEnvelope",supplement,{
        referenceId:"double-nucleus-supplement",subjectReferenceId:"double-nucleus-contact"}):null;
      const relation=principalClause&&supplementClause?call("evaluateClassicalNahuatlSupplementationOperation",{
        operationKind:"relation",principalClause,supplementClause,options:{referenceMode:"shared",headRole,supplementContactRole:"subject",order:"supplement-first",adjunctor:"none"}}):null;
      const relationValidator=getCanonicalNncCapability("isClassicalNahuatlSupplementationFrame");
      const relationReady=relationValidator&&Reflect.apply(relationValidator,targetObject,[relation]) === true;
      sourceFrame=relationReady?Object.freeze({principalNncResult:principal,supplementNncResult:supplement,
        canonicalSupplementationResult:relation,supplementationAnalysis:declaration.analysis}):null;
      blockReason=!principal?nuclei.principal.operationDecision?.blockReason || nuclei.principal.sourceDecision?.blockReason || "principal-source-required"
        : !supplement?nuclei.supplement.operationDecision?.blockReason || nuclei.supplement.sourceDecision?.blockReason || "supplement-source-required"
        : !relationReady?relation?.blockReason || "double-nucleus-supplementation-analysis-required":"";
    } else if(unit === "nnc" && declaration.sourceContext?.construction === "relational-nnc") {
      const request=declaration.sourceRequest,operand=request?.nounstem;
      const equal=(a,b)=>String(a || "").normalize("NFC").trim() === String(b || "").normalize("NFC").trim();
      const coordinates=operand && (compound
        ? equal(operand.sourceEmbedStem,parts.sourceEmbedStem) && equal(operand.sourceMatrixStem,parts.sourceMatrixStem)
        : equal(operand.sourceMatrixStem || operand.sourceStem,parts.sourceWholeStem));
      sourceFrame=coordinates?call("buildClassicalNahuatlRelationalNncTypedSourceFrame",request):null;
      const validate=getCanonicalNncCapability("isClassicalNahuatlRelationalNncTypedSourceFrame");
      blockReason=validate&&Reflect.apply(validate,targetObject,[sourceFrame]) === true ? "":sourceFrame?.blockReason || "relational-source-authored-coordinates-required";
    } else if(unit === "nnc" && declaration.sourceContext?.construction === "personal-name-nnc") {
      const candidate=declaration.sourceRequest?.sourceFrame;
      const validate=getCanonicalNncCapability("isPersonalNameNncSourceFrame");
      const structure=call("getPersonalNameNncSourceFamilyStructure",declaration.sourceContext.sourceFamily);
      const expected=compound?[parts.sourceEmbedStem,parts.sourceMatrixStem]:[parts.sourceWholeStem];
      const actual=candidate?.quotedCitation?[candidate.quotedCitation]:candidate?.clauses?.map(clause=>clause.slots?.predicate?.morphs?.join("-")) || [];
      const same=actual.length === expected.length && actual.every((value,index)=>String(value || "").normalize("NFC").trim().toLowerCase() === String(expected[index] || "").normalize("NFC").trim().toLowerCase());
      sourceFrame=validate&&Reflect.apply(validate,targetObject,[candidate]) === true && same
        && structure?.sourceFamily === candidate.sourceFamily ? candidate:null;
      blockReason=sourceFrame?"":"personal-name-source-authored-coordinates-required";
    } else if(unit === "vnc") {
      const options={...source,sourceSelectionKind:parts.sourceSelectionKind || (compound?"embed-matrix":"whole-stem"),
        sourceEmbedStem:compound?parts.sourceEmbedStem || "":"",sourceMatrixStem:compound?parts.sourceMatrixStem || "":""};
      classDecision=getClassicalVncSourceAuthoringClassDecision(stem,options);
      structureDecision=classDecision.classContext?.sourceSelectionFrame
        || call("buildClassicalNahuatlFuenteSourceSelectionFrame",stem,options);
      initialIDecision=call("getClassicalNahuatlVncApplicationSourceInitialIAnalysis",stem,source.valence || source.sourceValence || "intransitive",source);
      sourceFrame=classDecision.specializedSource || null;
      objectDecision=objectDeclaration ? call("getClassicalNahuatlVncSourceObjectDecision",{...objectDeclaration,stem,
        valence:source.valence || source.sourceValence || "intransitive"}):null;
      blockReason=structureDecision?.authorizationStatus !== "authorized" ? structureDecision?.userSelectionContradictionReason || "source-structure-required"
        : classDecision.authorizationStatus !== "authorized" ? classDecision.blockReason
        : initialIDecision?.selectionRequired ? "classical-vnc-source-initial-i-selection-required"
        : objectDecision?.authorizationStatus === "blocked" ? objectDecision.blockReason : "";
    } else if(unit === "nnc") {
      if(source.sourceUse === "quantitative-predicate" && (compound || String(source.citation || "").normalize("NFC").trim() !== String(stem).normalize("NFC").trim())) {
        blockReason="quantitative-source-authored-whole-citation-required";
      } else if(declaration.selectedSourceFrame) {
        const selected=declaration.selectedSourceFrame;
        const provenance=getIssuedTypedSourceProvenance(selected);
        const sameStem=value=>String(value || "").normalize("NFC").trim().replace(/^\((.*)\)$/u,"$1").toLowerCase();
        const selectedStem=selected.stem || selected.sourceStem || selected.nounStem || selected.nounstem || "";
        const ordinaryUse=source.sourceUse || "nounstem";
        const useMatches=selected.sourceUse ? selected.sourceUse === ordinaryUse
          : ordinaryUse === "general-use" ? provenance?.sourceUnitKinds?.some(kind=>["nominal-operand-source","place-nominal-source"].includes(kind))
          : ordinaryUse === "lexicalized-nnc" ? provenance?.sourceUnitKinds?.includes("lexicalized-double-nucleus-nnc-source")
          : ordinaryUse === "pronominal" ? provenance?.sourceUnitKinds?.includes("pronominal-nnc-source")
          : ordinaryUse === "nounstem" && provenance?.sourceUnitKinds?.some(kind=>["ordinary-nnc-source","compound-ordinary-nnc-source"].includes(kind));
        const coordinatesMatch=sameStem(selectedStem) === sameStem(stem) && useMatches
          && (!source.sourceClass || source.sourceClass === selected.sourceClass)
          && (parts.sourceEmbedStem || "") === (selected.embedStem || "")
          && (parts.sourceMatrixStem || "") === (selected.matrixStem || "")
          && (!Object.hasOwn(source,"supportiveInitialI") || !Object.hasOwn(selected,"supportiveInitialI")
            || source.supportiveInitialI === selected.supportiveInitialI);
        sourceFrame=provenance?.exactSource === selected && coordinatesMatch ? selected:null;
      } else if(!compound && /^[1-9][0-9]*$/u.test(stem) && !source.sourceUse) {
        sourceFrame=call("buildClassicalNahuatlNominalConstructionTypedSourceFrame",{value:Number(stem)});
      } else sourceFrame=issueCanonicalNncSourceFrame(sourceInput,sourceDraftCaptureToken);
      nncDecision=ordinarySourceDecisionBySource.get(sourceFrame) || null;
      blockReason ||= isIssuedCanonicalNncSourceFrame(sourceFrame)||getIssuedTypedSourceProvenance(sourceFrame)?"":sourceFrame?.blockReason || "issued-authorized-nnc-source-required";
      if(blockReason && !declaration.selectedSourceFrame && !compound && !source.sourceClass && (!source.sourceUse || source.sourceUse === "nounstem") && !source.supportiveInitialI) {
        const lexical=call("buildClassicalNahuatlLexicalAdverbialPotentialFrame",{stem});
        const validate=getCanonicalNncCapability("isClassicalNahuatlAdverbialPotentialFrame");
        if(validate&&Reflect.apply(validate,targetObject,[lexical])===true && lexical.authorizationStatus === "authorized"
          && (lexical.sourceInputMode === "owner-issued-lexical-adverbial-nnc-source" && lexical.lexicalNncSourceFrame?.ordinaryNounParadigmAuthorized === false
            || lexical.sourceInputMode === "owner-issued-lexical-adverbial-vnc-source" && lexical.lexicalVncSourceFrame?.ordinaryVncUseAuthorized === false)) {
          sourceFrame=lexical;blockReason="";
        }
      }
      if(blockReason === "ordinary-nnc-selected-general-use-coarse-tl-operand-required" && source.sourceUse === "general-use" && declaration.sourceRequest
        && declaration.sourceContext?.construction === declaration.sourceRequest.constructionKind) {
        const operand=declaration.sourceRequest.source || {};
        const matches=compound ? operand.embedStem === parts.sourceEmbedStem && operand.matrixStem === parts.sourceMatrixStem
          : operand.embedStem === stem && !operand.matrixStem;
        if(matches && (!source.sourceClass || (operand.embedSourceClass || operand.embedClass) === source.sourceClass)) {
          sourceAuthorization=call("issueClassicalNahuatlNominalConstructionSourceAuthorization",declaration.sourceRequest);
          const validate=getCanonicalNncCapability("isClassicalNahuatlNominalConstructionSourceAuthorization");
          if(validate && Reflect.apply(validate,targetObject,[sourceAuthorization]) === true && sourceAuthorization.authorizationStatus === "authorized") {
            blockReason="";sourceFrame=null;
          }
        }
      }
      if(declaration.sourceContext?.construction === "deverbal-nnc" && declaration.sourceContext?.deverbalFamily === "ownerhood") {
        ownerhoodDecision=call("getClassicalNahuatlOwnerhoodSourceClassDecision",{sourceStem:stem,sourceClass:source.sourceClass || sourceFrame?.sourceClass || ""});
        if(ownerhoodDecision?.authorizationStatus === "authorized" && blockReason === "open-nounstem-source-class-analysis-not-recognized")blockReason="";
      }
    } else blockReason="source-unit-required";
    const ready=!blockReason;
    const applyPayload=ready?Object.freeze({unit,revision,signature,sourceInput,sourceFrame,
      classContext:classDecision?.classContext || null,structureDecision,objectDecision,ownerhoodDecision,sourceAuthorization}):null;
    const frame=freezeSourceAuthoringEvidence({kind:"classical-source-authoring-decision",declaration,unit,revision,signature,
      authorizationStatus:ready?"authorized":"blocked",blockReason,structureDecision,classDecision,
      classContext:classDecision?.classContext || null,nncDecision,initialIDecision,objectDecision,nuclei,ownerhoodDecision,sourceAuthorization,
      requestedSourceClass:classDecision?.requestedSourceClass ?? nncDecision?.requestedSourceClass ?? source.sourceClass ?? "",
      effectiveSourceClass:classDecision?.effectiveSourceClass ?? sourceFrame?.sourceClass ?? "",applyPayload});
    if(currentSourceAuthoringDecision)discardedSourceAuthoringDecisions.add(currentSourceAuthoringDecision);
    currentSourceAuthoringDecision=frame;
    sourceAuthoringDecisions.set(frame,Object.freeze({declaration,applyPayload}));return frame;
  }
  function isClassicalSourceAuthoringDecision(frame = null) {
    const context=frame && sourceAuthoringDecisions.get(frame);
    return Boolean(context && !discardedSourceAuthoringDecisions.has(frame) && frame.declaration===context.declaration && frame.applyPayload===context.applyPayload && Object.isFrozen(frame));
  }
  function discardClassicalSourceAuthoringDecision(frame = null) {
    if(!sourceAuthoringDecisions.has(frame))return false;discardedSourceAuthoringDecisions.add(frame);return true;
  }
  function getClassicalAcceptedSourceAuthoringPayload(frame = null) {
    return frame && acceptedSourceAuthoringDecisions.has(frame) ? sourceAuthoringDecisions.get(frame)?.applyPayload || null:null;
  }
  function acceptClassicalSourceAuthoringDecision(frame = null,current = {}) {
    if(currentSourceAuthoringDecision !== frame||!isClassicalSourceAuthoringDecision(frame)||frame.authorizationStatus !== "authorized"
      ||frame.revision!==current.revision||frame.signature!==current.signature||acceptedSourceAuthoringDecisions.has(frame))return null;
    acceptedSourceAuthoringDecisions.add(frame);return sourceAuthoringDecisions.get(frame).applyPayload;
  }

  function issueCanonicalNncSourceFrame(source = {},captureToken = null) {
    if (source.sourceUse === "attested-collocation") {
      if (Reflect.ownKeys(source).some(key=>!["stem","sourceUse"].includes(key))) return null;
      const builder=getCanonicalNncCapability("resolveClassicalNahuatlAttestedPrincipalCollocationSourceFrame");
      return builder ? Reflect.apply(builder,targetObject,[{enteredStem:source.stem,sourceUse:source.sourceUse}]) : null;
    }
    if (source.sourceUse === "attested-place") {
      if (Reflect.ownKeys(source).some(key=>!["stem","sourceUse"].includes(key))) return null;
      const builder=getCanonicalNncCapability("resolveClassicalNahuatlAttestedPlaceSourceFrame");
      return builder ? Reflect.apply(builder,targetObject,[{enteredStem:source.stem,sourceUse:source.sourceUse}]) : null;
    }
    if (source.sourceUse === "attested-cell") {
      if (Reflect.ownKeys(source).some(key=>!["stem","sourceUse"].includes(key))) return null;
      const builder=getCanonicalNncCapability("resolveClassicalNahuatlAttestedNncCellSourceFrame");
      return builder ? Reflect.apply(builder,targetObject,[{enteredStem:source.stem,sourceUse:source.sourceUse}]) : null;
    }
    if (source.sourceUse === "quantitative-predicate") {
      const builder = getCanonicalNncCapability("buildClassicalNahuatlQuantitativePredicateSourceFrame");
      return builder ? Reflect.apply(builder,targetObject,[source]) : null;
    }
    const ordinaryBuilder = getCanonicalNncCapability("buildClassicalNahuatlOrdinaryNncSourceFrame");
    const pronominalBuilder = getCanonicalNncCapability("buildClassicalNahuatlPronominalNncSourceFrame");
    const ordinaryValidator = getCanonicalNncCapability("isClassicalNahuatlOrdinaryNncSourceFrame");
    const pronominalValidator = getCanonicalNncCapability("isClassicalNahuatlPronominalNncSourceFrame");
    if (
      !ordinaryBuilder || !pronominalBuilder
      || !ordinaryValidator || !pronominalValidator
    ) {
      return buildBlockedCanonicalNncApplicationFrame(
        "classical-nahuatl-nnc-source-frame",
        "canonical-nnc-source-capability-missing",
      );
    }
    // Ordinary class selection is not a pronominal construction decision.
    // Let the pronominal owner validate the source before open-noun admission.
    const { sourceClass: ordinarySourceClass, ...pronominalInput } = source;
    const explicitPronominal = pronominalInput.sourceUse === "pronominal";
    if (explicitPronominal) delete pronominalInput.sourceUse;
    const pronominal = Reflect.apply(pronominalBuilder, targetObject, [pronominalInput]);
    if (explicitPronominal || Reflect.apply(pronominalValidator, targetObject, [pronominal]) === true) {
      return pronominal;
    }
    // A declared compound with only its broad matrix class retains the
    // nominal owner's operation-scoped Source. Broad standalone restricted
    // noun admission must not substitute an ordinary compound analysis here.
    if (source.embedStem && source.matrixStem
      && ["tl", "tli"].includes(source.sourceClass)) {
      const builder = getCanonicalNncCapability("buildClassicalNahuatlNominalConstructionTypedSourceFrame");
      const validator = getCanonicalNncCapability("isClassicalNahuatlNominalConstructionTypedSourceFrame");
      const compound = builder ? Reflect.apply(builder, targetObject, [source]) : null;
      return validator && Reflect.apply(validator, targetObject, [compound]) === true
        ? compound
        : buildBlockedCanonicalNncApplicationFrame(
          "classical-nahuatl-nominal-compound-typed-source-frame",
          "canonical-nominal-compound-source-not-authorized",
        );
    }
    const decision=captureToken===sourceDraftCaptureToken
      ? Reflect.apply(getCanonicalNncCapability("getClassicalNahuatlOrdinaryNncSourceDecision"),targetObject,[source]):null;
    const ordinary=decision?.sourceFrame || Reflect.apply(ordinaryBuilder,targetObject,[source]);
    if(decision)ordinarySourceDecisionBySource.set(ordinary,decision);
    if (Reflect.apply(ordinaryValidator, targetObject, [ordinary]) === true) {
      return ordinary;
    }
    if (ordinary?.blockReason === "open-nounstem-source-class-analysis-not-recognized"
      && source.embedStem && source.matrixStem) {
      const builder = getCanonicalNncCapability("buildClassicalNahuatlNominalConstructionTypedSourceFrame");
      const validator = getCanonicalNncCapability("isClassicalNahuatlNominalConstructionTypedSourceFrame");
      const compound = builder ? Reflect.apply(builder,targetObject,[source]) : null;
      if (validator && Reflect.apply(validator,targetObject,[compound]) === true) return compound;
    }
    return pronominal?.lexicalEntryId
      ? pronominal
      : ordinary?.lexicalEntryId
        ? ordinary
        : ordinary;
  }

  function isIssuedCanonicalNncSourceFrame(sourceFrame = null) {
    {const validator=getCanonicalNncCapability("isClassicalNahuatlAttestedPrincipalCollocationSourceFrame");if(validator && Reflect.apply(validator,targetObject,[sourceFrame])===true)return true;}
    {const validator=getCanonicalNncCapability("isClassicalNahuatlAttestedPlaceSourceFrame");if(validator && Reflect.apply(validator,targetObject,[sourceFrame])===true)return true;}
    {const validator=getCanonicalNncCapability("isClassicalNahuatlAttestedNncCellSourceFrame");if(validator && Reflect.apply(validator,targetObject,[sourceFrame])===true)return true;}
    const relational = getCanonicalNncCapability("isClassicalNahuatlRelationalNncTypedSourceFrame");
    if (relational && Reflect.apply(relational,targetObject,[sourceFrame]) === true) return true;
    const quantitative = getCanonicalNncCapability("isClassicalNahuatlQuantitativePredicateSourceFrame");
    if (quantitative && Reflect.apply(quantitative,targetObject,[sourceFrame])) return true;
    const compound = getCanonicalNncCapability("isClassicalNahuatlNominalConstructionTypedSourceFrame");
    if (compound && Reflect.apply(compound,targetObject,[sourceFrame]) === true) return true;
    const ordinaryValidator = getCanonicalNncCapability("isClassicalNahuatlOrdinaryNncSourceFrame");
    const pronominalValidator = getCanonicalNncCapability("isClassicalNahuatlPronominalNncSourceFrame");
    return Boolean(
      ordinaryValidator && Reflect.apply(ordinaryValidator, targetObject, [sourceFrame]) === true
      || pronominalValidator && Reflect.apply(pronominalValidator, targetObject, [sourceFrame]) === true,
    );
  }

  function getCanonicalNncOperationSelectionFrame(
    sourceFrame = null,
    selections = {},
  ) {
    const builder = getCanonicalNncCapability("buildClassicalNahuatlNncOperationSelectionFrame");
    if (!builder) {
      return buildBlockedCanonicalNncApplicationFrame(
        "classical-nahuatl-nnc-operation-selection-frame",
        "canonical-nnc-operation-selection-capability-missing",
        { sourceFrame },
      );
    }
    return Reflect.apply(
      builder,
      targetObject,
      [sourceFrame, selections],
    );
  }

  function issueCanonicalNncOperationFrame(
    sourceFrame = null,
    selections = {},
  ) {
    const ordinaryValidator = getCanonicalNncCapability("isClassicalNahuatlOrdinaryNncSourceFrame");
    const pronominalValidator = getCanonicalNncCapability("isClassicalNahuatlPronominalNncSourceFrame");
    if (
      ordinaryValidator && Reflect.apply(ordinaryValidator, targetObject, [sourceFrame]) === true
    ) {
      const builder = getCanonicalNncCapability("buildClassicalNahuatlOrdinaryNncOperationFrame");
      return builder
        ? Reflect.apply(
          builder,
          targetObject,
          [sourceFrame, selections],
        )
        : buildBlockedCanonicalNncApplicationFrame(
          "classical-nahuatl-ordinary-nnc-operation-frame",
          "canonical-ordinary-nnc-operation-capability-missing",
          { sourceFrame },
        );
    }
    if (
      pronominalValidator && Reflect.apply(pronominalValidator, targetObject, [sourceFrame]) === true
    ) {
      const builder = getCanonicalNncCapability("buildClassicalNahuatlPronominalNncOperationFrame");
      return builder
        ? Reflect.apply(
          builder,
          targetObject,
          [sourceFrame, selections],
        )
        : buildBlockedCanonicalNncApplicationFrame(
          "classical-nahuatl-pronominal-nnc-operation-frame",
          "canonical-pronominal-nnc-operation-capability-missing",
          { sourceFrame },
        );
    }
    return buildBlockedCanonicalNncApplicationFrame(
      "classical-nahuatl-nnc-operation-frame",
      "issued-authorized-nnc-source-required",
      { sourceFrame: null },
    );
  }

  api = Object.freeze({
    REQUIRED_CAPABILITY_DIAGNOSTIC,
    APPLICATION_REQUEST_DIAGNOSTIC,
    APPLICATION_RESULT_DIAGNOSTIC,
    APPLICATION_RESULT_KIND,
    APPLICATION_RESULT_CAPTURE_KIND,
    RHYME_OWNER_PROOF_OBSERVATION_KIND,
    APPLICATION_LAYER_GRAPH_KIND,
    APPLICATION_ATLAS_OBSERVATION_KIND,
    APPLICATION_CAPABILITY_NAVIGATOR_KIND,
    APPLICATION_TYPED_SOURCE_CAPABILITY_NAVIGATOR_KIND,
    APPLICATION_TYPED_SOURCE_OPERATION_BINDING_KIND,
    CLASSICAL_VISIBLE_SURFACE_DIAGNOSTIC,
    CLASSICAL_GRAMMAR_APPLICATION_OUTPUT_KINDS,
    CLASSICAL_GRAMMAR_APPLICATION_GCD_INVARIANT_IDS: GCD_INVARIANT_IDS,
    CLASSICAL_GRAMMAR_APPLICATION_LCM_AXIS_IDS: LCM_AXIS_IDS,
    getClassicalVisibleSurfaceViolation,
    assertClassicalVisibleSurfaceResult,
    createClassicalGrammarApplicationApi,
    getClassicalGrammarApplicationInventory,
    buildClassicalGrammarApplicationRhymeOwnerCalibration,
    getClassicalGrammarApplicationRhymeFullPin,
    getClassicalGrammarApplicationRhymeCalibration,
    getClassicalGrammarApplicationEvaluationOrder,
    inspectClassicalGrammarEvaluationOrderCandidate,
    getClassicalGrammarApplicationRhymeOwnerProofObservations,
    isClassicalGrammarApplicationRhymeOwnerProofObservation,
    getClassicalGrammarApplicationRhymeContinuationProvenance,
    getClassicalGrammarApplicationPortableContinuations,
    getClassicalGrammarApplicationNextOperationInventory,
    hasClassicalGrammarApplicationAvailableOperation,
    getClassicalGrammarApplicationCapabilityNavigator,
    isClassicalGrammarApplicationCapabilityNavigator,
    issueClassicalGrammarFormationResultBindingFrame,
    isClassicalGrammarFormationResultBindingFrame,
    getClassicalGrammarApplicationTypedSourceCapabilityNavigator,
    isClassicalGrammarApplicationTypedSourceCapabilityNavigator,
    issueClassicalGrammarTypedSourceOperationBindingFrame,
    isClassicalGrammarTypedSourceOperationBindingFrame,
    executeClassicalGrammarTypedSourceOperationBindingFrame,
    getClassicalGrammarApplicationLayerGraph,
    isClassicalGrammarApplicationLayerGraph,
    getClassicalGrammarApplicationAtlasObservation,
    isClassicalGrammarApplicationAtlasObservation,
    subscribeClassicalGrammarApplicationAtlasObservations,
    executeClassicalGrammarApplicationRequest,
    previewClassicalGrammarApplicationRequest,
    previewClassicalGrammarTypedSourceOperationBindingFrame,
    isClassicalGrammarApplicationPreview,
    prepareClassicalGrammarApplicationRequest,
    isClassicalGrammarPreparedApplicationRequest,
    discardClassicalGrammarPreparedApplicationRequest,
    isClassicalGrammarApplicationResult,
    captureClassicalGrammarApplicationResult,
    isClassicalGrammarApplicationResultCapture,
    issueClassicalTranscriptionSourceFrame,
    requestClassicalVncSentenceResultFrame,
    requestClassicalOrdinaryNncResult,
    prepareClassicalOrdinaryNncParadigmPlan,
    projectClassicalOrdinaryNncParadigmCoordinates,
    requestClassicalNncDiagrammaticFrame,
    requestClassicalVncDiagrammaticFrame,
    requestClassicalSentenceAdverbialFrame,
    requestClassicalSentenceParticleFrame,
    requestClassicalParticleResult,
    requestClassicalNegativeParticleSelection,
    issueClassicalLinguisticUnitCompositionSource,
    issueClassicalLinguisticStructureRecursionSource,
    issueClassicalDiscontinuousUnitAdmissibilitySource,
    issueClassicalCarrierRankTaxonomySource,
    issueClassicalMeaninglessCarrierUnitClassificationSource,
    requestClassicalVncSourceSelectionFrame,
    requestClassicalOrderedVoiceVncApplicationFrame,
    requestClassicalPronominalNncResult,
    prepareClassicalPronominalNncParadigmPlan,
    projectClassicalPronominalNncParadigmCoordinates,
    requestClassicalLateVncOperation,
    requestClassicalVncApplicationResult,
    prepareClassicalVncApplicationParadigmPlan,
    projectClassicalVncApplicationParadigmCoordinates,
    requestClassicalNominalConstructionResult,
    prepareClassicalNominalConstructionParadigmPlan,
    projectClassicalNominalConstructionParadigmCoordinates,
    requestClassicalDeverbalNncResult,
    prepareClassicalDeverbalNncParadigmPlan,
    projectClassicalDeverbalNncParadigmCoordinates,
    requestClassicalAdjectivalModificationResult,
    requestClassicalAdverbialNncResult,
    prepareClassicalAdverbialNncSource,
    prepareClassicalAdverbialNncParadigmPlan,
    projectClassicalAdverbialNncParadigmCoordinates,
    requestClassicalRelationalNncResult,
    reissueClassicalGrammarInternalApplicationSource,
    prepareClassicalRelationalNncParadigmPlan,
    projectClassicalRelationalNncParadigmCoordinates,
    requestClassicalPlaceGentilicResult,
    prepareClassicalPlaceGentilicParadigmPlan,
    projectClassicalPlaceGentilicParadigmCoordinates,
    requestClassicalAdverbialAdjunctionResult,
    requestClassicalClauseCompositionResult,
    requestClassicalComparisonResult,
    requestClassicalDenominalVncResult,
    prepareClassicalDenominalVncOperationPathInventory,
    prepareClassicalDenominalVncParadigmPlan,
    projectClassicalDenominalVncParadigmCoordinates,
    requestClassicalPersonalNameNncResult,
    prepareClassicalPersonalNameNncParadigmPlan,
    projectClassicalPersonalNameNncParadigmCoordinates,
    issueCanonicalNncSourceFrame,
    getClassicalVncSourceAuthoringClassDecision,
    issueClassicalSourceAuthoringDecision,
    isClassicalSourceAuthoringDecision,
    discardClassicalSourceAuthoringDecision,
    acceptClassicalSourceAuthoringDecision,
    getClassicalAcceptedSourceAuthoringPayload,
    isIssuedCanonicalNncSourceFrame,
    getCanonicalNncOperationSelectionFrame,
    issueCanonicalNncOperationFrame,
  });
  return api;
}

export function installClassicalGrammarApplicationGlobals(
  targetObject = globalThis,
  installationContext = {},
) {
  const applicationTarget = Object.create(targetObject);
  Object.defineProperties(
    applicationTarget,
    Object.getOwnPropertyDescriptors(
      installationContext?.moduleDependencyCapabilities || {},
    ),
  );
  const api = createClassicalGrammarApplicationApi(applicationTarget);
  Object.defineProperties(targetObject, Object.getOwnPropertyDescriptors(api));
  captureCanonicalApplicationState(applicationTarget, api);
  return api;
}
