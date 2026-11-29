import { recordPortableSource } from '../../../application/classical/portable_build_request.mjs';
import {
  buildClassicalNahuatlParticipantFrame,
  isClassicalNahuatlParticipantFrame,
} from "../../classical/participant_frame.mjs?v=20260823-passive-formation-continuity-238&ownerDecision=20261031-2";

// Canonical Andrews Lesson 56 personal-name NNC grammar.
//
// Runtime authority is an issued typed source unit, not a lesson number,
// displayed formula, stored example, spelling, capitalization, or translation.

export function createPersonalNameNncApi(targetObject = globalThis, installationContext = null) {
  const grammarFrameOwnerCapability = installationContext?.grammarFrameOwnerCapability || null;
  const VERSION = 2;
  const issuedClauses = new WeakSet();
  const issuedSources = new WeakSet();
  const issuedOperations = new WeakSet();
  const issuedResults = new WeakSet();
  const issuedDiagrammaticProjections = new WeakSet();
  const issuedSentenceResults = new WeakSet();
  const issuedPlans = new WeakSet();
  const issuedNameDecisions = new WeakSet();
  const issuedExactSourceResolutions = new WeakSet();
  const exactSourceResolutionBySource = new WeakMap();
  const issuedOpaqueQuotedSources = new WeakMap();
  let quotedDesignationReferenceSequence = 0;
  const quotedDesignationSourcesByCitation = new Map();

  const freeze = value => {
    if (Array.isArray(value)) return Object.freeze(value.map(freeze));
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    Object.values(value).forEach(freeze);
    return Object.freeze(value);
  };
  const text = value => String(value ?? "").normalize("NFC").trim();
  const key = value => text(value).toLowerCase().replace(/[\s_]+/gu, "-");
  const zero = value => ["", "0", "ø", "Ø", "⎕"].includes(text(value)) ? "Ø" : text(value);
  const HOSTILE_AUTHORITY_KEYS = freeze([
    "answer", "canvasAnswer", "displayFormula", "displayText", "formula",
    "formulaArtifact", "generationAllowed", "lesson", "lessonMetadata",
    "resultSurface", "surface", "targetFormula", "targetSegments", "targetStem",
  ]);

  const PERSONAL_NAME_NNC_KIND = freeze({
    personalNameNnc: "personal-name-nnc",
    singleClauseName: "single-clause-name",
    adjunctionDerivedName: "adjunction-derived-name",
    conjunctionDerivedName: "conjunction-derived-name",
    calendarName: "calendar-name",
    unknown: "unknown",
  });
  const PERSONAL_NAME_NNC_FALSE_POSITIVE_SOURCE = freeze({
    ordinaryNncFixture: "ordinary-nnc-fixture",
    ordinaryNncOpenStem: "ordinary-nnc-open-stem",
    pronounLabel: "pronoun-label",
    capitalizationLabel: "capitalization-label",
    placeGentilicBoundary: "place-gentilic-boundary",
    adverbialAdjunctionBoundary: "adverbial-adjunction-boundary",
    conjunctionBoundary: "conjunction-boundary",
    calendarRoadmapText: "calendar-roadmap-text",
    properNameTranslation: "proper-name-translation",
    singleGeneratedWord: "single-generated-word",
    roadmapText: "roadmap-text",
    titleLabel: "title-label",
    vocativeLabel: "vocative-label",
    unknown: "unknown",
  });
  const INNER_SUBJECT_PREFIX_MORPHS = freeze([
    "Ø", "ni", "n", "ti", "t", "an", "am",
  ]);
  const INNER_SUBJECT_CONNECTOR_MORPHS = freeze(["Ø"]);
  const INNER_NUMBER_PREFIX_MORPHS = freeze([
    "Ø", "⎕", "c", "qu", "qui", "h", "que", "li", "tl", "tli",
    "in", "meh", "tin",
  ]);
  const INNER_NUMBER_SUFFIX_MORPHS = freeze([
    "Ø", "h", "que", "meh", "tin",
  ]);

  const SOURCE_FAMILY_SPECS = freeze([
    { id: "opaque-quoted-inner", section: "56.1", unitKind: "opaque-quoted-statement", innerKind: "opaque-quoted-inner", selectedUseOnly: true, minClauses: 0, maxClauses: 0 },
    { id: "preterit-agentive", section: "56.2.1.a", unitKind: "single-clause", innerKind: "nominalized-vnc", nominalization: "preterit-agentive", minClauses: 1, maxClauses: 1 },
    { id: "preterit-as-present-agentive", section: "56.2.1.a", unitKind: "single-clause", innerKind: "nominalized-vnc", nominalization: "preterit-as-present-agentive", minClauses: 1, maxClauses: 1 },
    { id: "present-agentive", section: "56.2.1.b", unitKind: "single-clause", innerKind: "nominalized-vnc", nominalization: "present-agentive", minClauses: 1, maxClauses: 1 },
    { id: "customary-present-agentive", section: "56.2.1.c", unitKind: "single-clause", innerKind: "nominalized-vnc", nominalization: "customary-present-agentive", minClauses: 1, maxClauses: 1 },
    { id: "purposive-past-agentive", section: "56.2.1.d", unitKind: "single-clause", innerKind: "nominalized-vnc", nominalization: "past-agentive", sourceVoice: "purposive", minClauses: 1, maxClauses: 1 },
    { id: "reflexive-preterit-agentive", section: "56.2.1.e", unitKind: "single-clause", innerKind: "nominalized-vnc", nominalization: "preterit-agentive", reflexiveController: "inner-subject", minClauses: 1, maxClauses: 1 },
    { id: "passive-preterit-patientive", section: "56.2.1.f", unitKind: "single-clause", innerKind: "nominalized-vnc", nominalization: "preterit-patientive", sourceVoice: "passive", minClauses: 1, maxClauses: 1 },
    { id: "impersonal-preterit-agentive", section: "56.2.1.g", unitKind: "single-clause", innerKind: "nominalized-vnc", nominalization: "preterit-agentive", sourceVoice: "impersonal", minClauses: 1, maxClauses: 1 },
    { id: "absolutive-state-nnc", section: "56.2.2.a", unitKind: "single-clause", innerKind: "absolutive-state-nnc", sourceState: "absolutive", minClauses: 1, maxClauses: 1 },
    { id: "absolutive-state-truncated-inner-number", section: "56.2.2.a", unitKind: "single-clause", innerKind: "absolutive-state-nnc", sourceState: "absolutive", innerNumberMode: "truncated", minClauses: 1, maxClauses: 1 },
    { id: "possessive-state-nnc", section: "56.2.2.b", unitKind: "single-clause", innerKind: "possessive-state-nnc", sourceState: "possessive", minClauses: 1, maxClauses: 1 },
    { id: "subject-supplementation", section: "56.3.1", unitKind: "adjunction", innerKind: "multiple-clause", relationKind: "subject-supplementation", minClauses: 2 },
    { id: "possessor-supplementation", section: "56.3.2", unitKind: "adjunction", innerKind: "multiple-clause", relationKind: "possessor-supplementation", minClauses: 2 },
    { id: "adjectival-modification", section: "56.3.3", unitKind: "adjunction", innerKind: "multiple-clause", relationKind: "adjectival-modification", minClauses: 2 },
    { id: "adverbial-modification", section: "56.3.4", unitKind: "adjunction", innerKind: "multiple-clause", relationKind: "adverbial-modification", minClauses: 2 },
    { id: "calendar-double-nucleus", section: "56.3.5", unitKind: "calendar", innerKind: "calendar-name", calendarShape: "double-nucleus", minClauses: 2, maxClauses: 2 },
    { id: "calendar-single-nucleus", section: "56.3.5", unitKind: "calendar", innerKind: "calendar-name", calendarShape: "single-nucleus", minClauses: 1, maxClauses: 1 },
    { id: "calendar-day-sign", section: "56.3.5", unitKind: "calendar", innerKind: "calendar-name", calendarShape: "day-sign", minClauses: 1, maxClauses: 1 },
    { id: "calendar-personalizing-thing", section: "56.3.5", unitKind: "calendar", innerKind: "calendar-name", calendarShape: "personalizing-thing", minClauses: 1, maxClauses: 2 },
    { id: "conjunctorless-personal-name-unit", section: "56.4", unitKind: "conjunction", innerKind: "conjoined-personal-name-unit", relationKind: "conjunctorless-conjunction", minClauses: 2 },
  ]);
  const SOURCE_FAMILY_BY_ID = new Map(SOURCE_FAMILY_SPECS.map(spec => [spec.id, spec]));

  const SENTENCE_OPERATION_SPECS = freeze([
    { id: "sentence-name-use", section: "56.5", outputKind: "sentence-name-node" },
    { id: "title-contrast", section: "56.5", outputKind: "name-title-contrast-node" },
    { id: "vocative-collocation", section: "56.5", outputKind: "vocative-name-node" },
    { id: "adjunctor-before-each-conjunct", section: "56.5", outputKind: "adjunctor-scope-node" },
    { id: "adjunctor-before-whole-unit", section: "56.5", outputKind: "adjunctor-scope-node" },
    { id: "adjunctor-absent", section: "56.5", outputKind: "adjunctor-scope-node" },
    { id: "god-name-to-normal-nnc", section: "56.5-note-1", reranking: "normal-nnc-with-plural-rights", outputKind: "ordinary-nnc-source" },
    { id: "god-name-to-place-name-embed", section: "56.5-note-2", reranking: "place-name-embed", outputKind: "place-name-embed-source" },
  ]);
  const SENTENCE_OPERATION_BY_ID = new Map(SENTENCE_OPERATION_SPECS.map(spec => [spec.id, spec]));

  const LCM_AXES = freeze([
    { id: "source-unit-kind", values: ["single-clause", "adjunction", "calendar", "conjunction", "opaque-quoted-statement"] },
    { id: "inner-source-kind", values: ["nominalized-vnc", "absolutive-state-nnc", "possessive-state-nnc", "multiple-clause", "calendar-name", "conjoined-personal-name-unit", "opaque-quoted-inner"] },
    { id: "nominalization", values: ["preterit-agentive", "preterit-as-present-agentive", "present-agentive", "customary-present-agentive", "past-agentive", "preterit-patientive", "none"] },
    { id: "source-voice", values: ["active", "passive", "impersonal", "purposive", "not-applicable"] },
    { id: "inner-subject-reference", values: ["specific", "nonspecific", "nonanimate", "animate", "independent-of-outer"] },
    { id: "inner-number-mode", values: ["overt", "zero", "truncated", "outer-affective-forced-zero"] },
    { id: "inner-reflexive-controller", values: ["inner-subject", "none"] },
    { id: "source-relation", values: ["none", "subject-supplementation", "possessor-supplementation", "adjectival-modification", "adverbial-modification", "conjunctorless-conjunction"] },
    { id: "modification-ambiguity", values: ["unambiguous", "also-subject-supplementation"] },
    { id: "calendar-shape", values: ["none", "double-nucleus", "single-nucleus", "day-sign", "personalizing-thing"] },
    { id: "affective-scope", values: ["none", "inner-source", "outer-name", "general-use-agentive"] },
    { id: "affective-matrix", values: ["none", "tzin", "tz", "ton"] },
    { id: "outer-subject", values: ["1sg", "2sg", "3sg"] },
    { id: "outer-number", values: ["zero-zero"] },
    { id: "translation-register", values: ["strict-called-quoted-clause", "foreign-bracket-paraphrase-diagnostic-only"] },
    { id: "conjunction-analysis", values: ["two-tier-conjoined-name-unit", "distinct-conjunctive-compound-alternative"] },
    { id: "sentence-use", values: SENTENCE_OPERATION_SPECS.map(spec => spec.id) },
    { id: "title-status", values: ["personal-name-nnc", "ordinary-title-nnc"] },
    { id: "adjunctor-scope", values: ["each-conjunct", "whole-unit", "absent"] },
    { id: "god-name-reranking", values: ["personal-name", "normal-nnc-with-plural-rights", "place-name-embed"] },
  ]);
  const LCM_PROJECTION_IDENTITY =
    "classical-nahuatl-personal-name-nnc-owner-selected-lcm-projection";
  const PROJECTED_AXIS_IDS = freeze([
    "affective-scope",
    "affective-matrix",
    "outer-subject",
    "outer-number",
    "translation-register",
    "conjunction-analysis",
    "adjunctor-scope",
    "god-name-reranking",
  ]);
  const GCD_STAGES = freeze([
    "validated-typed-source-clause-or-clause-unit",
    "preserve-each-inner-predicate-subject-and-number-dyad",
    "downgrade-the-complete-source-statement-to-nounstem-rank",
    "apply-inner-or-outer-affective-scope-at-the-typed-boundary",
    "place-the-downgraded-source-as-predicate-of-an-absolutive-state-nnc",
    "apply-an-independent-outer-subject-with-fixed-zero-zero-number",
    "realize-classical-transcription-at-typed-boundaries",
    "return-formula-and-finite-surface-from-the-same-typed-slots",
  ]);
  const FIXED_OUTER_NUMBER_DYAD = freeze({
    prefix: "Ø",
    suffix: "Ø",
  });
  const PERSONAL_NAME_NNC_ANTI_CONFLATION_RULES = freeze([
    "a personal name is a two-tier NNC, not a flat word",
    "the outer subject never controls the inner predicate, possessor, or reflexive",
    "the outer number dyad is always zero-zero",
    "an incorporated inner embed is not the subject or matrix",
    "a bracketed name-like translation is not structural authority",
    "capitalization, spelling, a title, a vocative, a formula, and a displayed result do not authorize personal-name grammar",
    "adjunction and conjunction preserve their complete inner clause structures",
    "a conjoined personal-name unit and its conjunctive-compound alternative are distinct analyses",
    "a god name reranked as an ordinary NNC is no longer generated as a personal-name shell",
    "Classical source morphs remain in Andrews transcription and are realized only by the Classical boundary rules",
  ]);
  const LESSON56_PERSONAL_NAME_NNC_CANVAS_REFS = freeze([
    "ANDREWS_TRANSCRIPTION_CANVAS.md:24065-24704",
    "Lesson 56.1", "Lesson 56.2", "Lesson 56.3", "Lesson 56.4", "Lesson 56.5",
  ]);
  const LESSON56_PERSONAL_NAME_NNC_VALIDATION_REFS = freeze([
    "src/tests/fixtures/classical_lesson56_source_ledger.js",
    "src/tests/nnc_names.test.js",
  ]);

  function findHostileAuthorityPath(value, path = "request") {
    if (!value || typeof value !== "object") return "";
    for (const [field, item] of Object.entries(value)) {
      const next = `${path}.${field}`;
      if (HOSTILE_AUTHORITY_KEYS.includes(field) && item !== undefined && item !== null && item !== "") return next;
      if (item && typeof item === "object") {
        const nested = findHostileAuthorityPath(item, next);
        if (nested) return nested;
      }
    }
    return "";
  }
  function normalizePersonalNameNncEnum(value = "", allowedValues = [], fallback = "unknown") {
    const normalized = key(value);
    return allowedValues.includes(normalized) ? normalized : fallback;
  }
  function normalizePersonalNameNncKind(value = "") {
    return normalizePersonalNameNncEnum(value, Object.values(PERSONAL_NAME_NNC_KIND), PERSONAL_NAME_NNC_KIND.unknown);
  }
  function normalizePersonalNameNncFalsePositiveSource(value = "") {
    return normalizePersonalNameNncEnum(value, Object.values(PERSONAL_NAME_NNC_FALSE_POSITIVE_SOURCE), PERSONAL_NAME_NNC_FALSE_POSITIVE_SOURCE.unknown);
  }
  function normalizeMorph(value = "") {
    const morph = zero(value).replace(/^\((.*)\)$/u, "$1");
    if (morph === "Ø") return morph;
    return /^[\p{L}\p{M}⎕-]+$/u.test(morph) ? morph : "";
  }
  function realizeClassicalMorph(value = "") {
    const morph = normalizeMorph(value);
    if (!morph || morph === "Ø") return "";
    return text(morph.replace(/-/gu, ""));
  }
  function normalizeOuterSubject(value = "", source = null) {
    const normalized = key(value).replace(/-/gu, "");
    return ({ "1sg": "1sg", "2sg": "2sg", "3sg": "3sg" })[normalized]
      || (normalized === "3common"
        && isPersonalNameOpaqueQuotedInnerSourceFrame(source)
        && source.referenceKind === "quoted-designation" ? "3common" : "");
  }
  function buildPersonalNameSelectedLcmProjection(selectedCoordinates = {}) {
    const selectedValues = {};
    const ownerSourcePaths = {};
    Object.entries(selectedCoordinates).forEach(
      ([axisId, coordinate]) => {
        const axis = LCM_AXES.find(candidate => candidate.id === axisId);
        const selectedValue = key(coordinate?.selectedValue);
        if (
          !PROJECTED_AXIS_IDS.includes(axisId)
          || !axis?.values?.includes(selectedValue)
        ) return;
        selectedValues[axisId] = selectedValue;
        ownerSourcePaths[axisId] = coordinate.ownerSourcePath;
      }
    );
    const selectedAxisValues = Object.entries(selectedValues).map(
      ([axisId, selectedValue]) => freeze({
        axisId,
        selectedValue,
        ownerSourcePath: ownerSourcePaths[axisId],
      })
    );
    return freeze({
      projectionIdentity: LCM_PROJECTION_IDENTITY,
      selectedValues,
      selectedAxisValues,
      selectedAxisIds: selectedAxisValues.map(selection => selection.axisId),
      ownerSourcePaths,
      selectedValuesAreTypedProjection: true,
    });
  }

  function hasValidPersonalNameSelectedLcmProjection(frame = null) {
    const projection = frame?.leastCommonMultiple;
    return Boolean(
      projection?.projectionIdentity === LCM_PROJECTION_IDENTITY
      && projection.selectedValuesAreTypedProjection === true
      && Array.isArray(projection.selectedAxisValues)
      && projection.selectedAxisValues.every(selection => (
        PROJECTED_AXIS_IDS.includes(selection.axisId)
        && projection.selectedValues?.[selection.axisId]
          === selection.selectedValue
        && projection.ownerSourcePaths?.[selection.axisId]
          === selection.ownerSourcePath
      ))
    );
  }
  function outerSubjectFormula(subject = "") {
    return ({ "1sg": ["ni", "Ø"], "2sg": ["ti", "Ø"], "3sg": ["Ø", "Ø"] })[subject] || [];
  }
  function outerSubjectSurface(subject = "", following = "") {
    const prefix = ({ "1sg": "ni", "2sg": "ti", "3sg": "" })[subject] ?? "";
    if (!prefix) return "";
    const beginsWithVowel = /^[aeiouāēīōū]/iu.test(following);
    return beginsWithVowel ? prefix.slice(0, 1) : prefix;
  }
  function personalNameQuotedSurface(value = "") {
    const surface = text(value);
    return surface
      ? `${surface.charAt(0).toUpperCase()}${surface.slice(1)}`
      : "";
  }
  function renderFormulaMorph(value = "") {
    return normalizeMorph(value) || "Ø";
  }
  function sourceFamilySpec(value = "") {
    return SOURCE_FAMILY_BY_ID.get(key(value)) || null;
  }
  function getPersonalNameNncSourceFamilyStructure(value = "") {
    const designation = key(value) === "opaque-quoted-designation";
    const spec = sourceFamilySpec(designation ? "opaque-quoted-inner" : value);
    if (!spec) return null;
    if (spec.id === "opaque-quoted-inner") return freeze({
      sourceFamily: spec.id, sourceUnitKind: spec.unitKind, innerKind: spec.innerKind,
      minimumClauseCount: null, maximumClauseCount: null,
      nominalization: "unclaimed", sourceVoice: "unclaimed", sourceState: "unclaimed",
      reflexiveController: "unclaimed", relationKind: "unclaimed", calendarShape: "unclaimed",
      allowedAffectiveScopes: freeze(["none"]), allowedOuterSubjects: freeze([designation ? "3common" : "3sg"]),
      referenceKind: designation ? "quoted-designation" : "human",
      citationOuterSubject: designation ? "3common" : "3sg",
      innerAnalysisClaimed: false, readOnlyDerivedFacts: true, generationAuthority: false,
    });
    const allowedAffectiveScopes = [
      "none",
      "outer-name",
      ...([
        "preterit-agentive",
        "preterit-as-present-agentive",
      ].includes(spec.id)
        ? ["general-use-agentive"]
        : []),
      ...([
        "absolutive-state-nnc",
        "absolutive-state-truncated-inner-number",
        "possessive-state-nnc",
      ].includes(spec.id)
        ? ["inner-source"]
        : []),
    ];
    return freeze({
      sourceFamily: spec.id,
      sourceUnitKind: spec.unitKind,
      innerKind: spec.innerKind,
      minimumClauseCount: spec.minClauses,
      maximumClauseCount: spec.maxClauses || null,
      nominalization: key(spec.nominalization || "none"),
      sourceVoice: key(
        spec.sourceVoice
        || (spec.innerKind === "nominalized-vnc"
          ? "active"
          : "not-applicable"),
      ),
      sourceState: key(spec.sourceState || "not-applicable"),
      reflexiveController: key(spec.reflexiveController || "none"),
      relationKind: key(spec.relationKind || "none"),
      calendarShape: key(spec.calendarShape || "none"),
      allowedAffectiveScopes,
      readOnlyDerivedFacts: true,
      generationAuthority: false,
    });
  }
  function clauseSurfaceFromSlots({ subjectPrefix, subjectConnector, predicateMorphs, numberPrefix, numberSuffix }) {
    return [
      subjectPrefix, subjectConnector, ...predicateMorphs, numberPrefix, numberSuffix,
    ].map(realizeClassicalMorph).join("");
  }
  function getPersonalNameNncInnerClauseFunctionalSlotDefaults(
    sourceFamily = "",
  ) {
    const spec = sourceFamilySpec(sourceFamily);
    if (!spec || spec.id === "opaque-quoted-inner") return null;
    const vncSource = spec.innerKind === "nominalized-vnc";
    const truncatedNumber =
      spec.innerNumberMode === "truncated";
    return freeze({
      subjectPrefix: "Ø",
      subjectConnector: "Ø",
      subjectReference: "independent-of-outer",
      // Andrews 56.2.1.b–d: present, customary-present and purposive
      // past-agentive names retain silent inner number. The preterit
      // agentive c of 56.2.1.a does not extend to these families.
      numberPrefix:
        truncatedNumber || ["present-agentive", "customary-present-agentive", "past-agentive"]
          .includes(spec.nominalization)
          ? "Ø" : vncSource ? "c" : "Ø",
      numberSuffix: "Ø",
      functionalMorphsAreDerived: true,
      functionalMorphsAreUserSelectable: false,
      sourceFamily: spec.id,
    });
  }
  function buildPersonalNameInnerClauseFrame(request = {}) {
    const allowedFields = new Set([
      "sourceFamily",
      "subjectPrefix",
      "subjectConnector",
      "predicateMorphs",
      "numberPrefix",
      "numberSuffix",
      "subjectReference",
      "semanticRoles",
    ]);
    if (
      !request
      || typeof request !== "object"
      || Array.isArray(request)
      || Object.keys(request).some(field => !allowedFields.has(field))
    ) return null;
    const {
      sourceFamily = "",
      subjectPrefix = "Ø",
      subjectConnector = "Ø",
      predicateMorphs = [],
      numberPrefix = "Ø",
      numberSuffix = "Ø",
      subjectReference = "independent-of-outer",
      semanticRoles = [],
    } = request;
    const spec = sourceFamilySpec(sourceFamily);
    const preserveSilentPredicateSlot = spec?.id === "purposive-past-agentive"
      || (spec?.id === "absolutive-state-nnc" && predicateMorphs?.join?.("-") === "Te-poz-tē-⎕-ca");
    const morphs = Array.isArray(predicateMorphs)
      ? predicateMorphs.map(morph => preserveSilentPredicateSlot && morph === "⎕" ? morph : normalizeMorph(morph))
      : [];
    const normalizedSubjectPrefix = renderFormulaMorph(subjectPrefix);
    const normalizedSubjectConnector =
      renderFormulaMorph(subjectConnector);
    const normalizedNumberPrefix = (spec?.id === "reflexive-preterit-agentive"
      || spec?.id === "absolutive-state-truncated-inner-number"
        && ["pāina-l", "eh-ca", "ā-xā-yaca", "tēn-tlīl", "tiz-oc", "cōā-cuē"].includes(morphs.join("-")))
      && numberPrefix === "⎕"
      ? numberPrefix : renderFormulaMorph(numberPrefix);
    const normalizedNumberSuffix = renderFormulaMorph(numberSuffix);
    const possessedPluralDyad = spec?.id === "possessive-state-nnc"
      && normalizedNumberPrefix === "hu" && normalizedNumberSuffix === "ān";
    if (
      !spec
      || spec.id === "opaque-quoted-inner"
      || !morphs.length
      || morphs.some(value => !value)
      || !INNER_SUBJECT_PREFIX_MORPHS.includes(normalizedSubjectPrefix)
      || !INNER_SUBJECT_CONNECTOR_MORPHS.includes(
        normalizedSubjectConnector,
      )
      || (!possessedPluralDyad && (!INNER_NUMBER_PREFIX_MORPHS.includes(normalizedNumberPrefix)
        || !INNER_NUMBER_SUFFIX_MORPHS.includes(normalizedNumberSuffix)))
    ) return null;
    const expectedNominalization = key(spec.nominalization || "none");
    const expectedSourceVoice = key(
      spec.sourceVoice
      || (spec.innerKind === "nominalized-vnc" ? "active" : "not-applicable"),
    );
    const expectedSourceState = key(spec.sourceState || "not-applicable");
    const expectedReflexiveController = key(
      spec.reflexiveController || "none",
    );
    const selectedSubjectReference = normalizePersonalNameNncEnum(
      subjectReference,
      ["specific", "nonspecific", "nonanimate", "animate", "independent-of-outer"],
      "",
    );
    if (
      !selectedSubjectReference
    ) return null;
    const slots = freeze({
      innerSubject: {
        prefix: normalizedSubjectPrefix,
        connector: normalizedSubjectConnector,
        reference: selectedSubjectReference,
      },
      predicate: { morphs },
      innerNumber: {
        prefix: normalizedNumberPrefix,
        suffix: normalizedNumberSuffix,
        mode: spec.innerNumberMode
          || (
            normalizedNumberPrefix === "Ø"
            && normalizedNumberSuffix === "Ø"
              ? "zero"
              : "overt"
          ),
      },
    });
    const frame = freeze({
      kind: "classical-nahuatl-personal-name-inner-clause-frame",
      version: VERSION,
      sourceFamily: spec.id,
      section: spec.section,
      sourceUnitKind: spec.unitKind,
      innerKind: spec.innerKind,
      nominalization: expectedNominalization,
      sourceVoice: expectedSourceVoice,
      sourceState: expectedSourceState,
      reflexiveController: expectedReflexiveController,
      semanticRoles: freeze(Array.isArray(semanticRoles) ? semanticRoles.map(key).filter(Boolean) : []),
      slots,
      functionalMorphInventoryAuthority:
        "closed-andrews-person-number-morph-inventory",
      functionalMorphsUserSelectable: false,
      typedFrameAuthority: true,
      callerSuppliedFormulaAuthority: false,
      callerSuppliedSurfaceAuthority: false,
    });
    recordPortableSource(frame, "nnc:personal-name-inner-clause", [request]);
    issuedClauses.add(frame);
    return frame;
  }

  function buildPersonalNameNncSourceFrame(request = {}) {
    const allowedFields = new Set([
      "sourceFamily",
      "clauses",
      "modificationAmbiguity",
      "referentKind",
    ]);
    if (
      !request
      || typeof request !== "object"
      || Array.isArray(request)
      || Object.keys(request).some(field => !allowedFields.has(field))
    ) return null;
    const {
      sourceFamily = "",
      clauses = [],
      modificationAmbiguity = "unambiguous",
      referentKind = "",
    } = request;
    const spec = sourceFamilySpec(sourceFamily);
    const sourceClauses = Array.isArray(clauses) ? clauses : [];
    if (!spec || spec.id === "opaque-quoted-inner"
      || sourceClauses.some(clause => !issuedClauses.has(clause))) return null;
    if (sourceClauses.length < spec.minClauses || (spec.maxClauses && sourceClauses.length > spec.maxClauses)) return null;
    if (sourceClauses.some(clause => clause.sourceFamily !== spec.id)) return null;
    const normalizedRelation = key(spec.relationKind || "none");
    const normalizedCalendarShape = key(spec.calendarShape || "none");
    const normalizedAmbiguity = normalizePersonalNameNncEnum(
      modificationAmbiguity,
      ["unambiguous", "also-subject-supplementation"],
      "",
    );
    const normalizedReferentKind = normalizePersonalNameNncEnum(
      referentKind
        || (spec.id === "calendar-personalizing-thing"
          ? "thing"
          : "person"),
      ["person", "god", "thing"],
      "",
    );
    if (
      !normalizedAmbiguity
      || !normalizedReferentKind
    ) return null;
    if (
      normalizedAmbiguity === "also-subject-supplementation"
      && spec.id !== "adjectival-modification"
    ) return null;
    if (
      normalizedReferentKind === "thing"
      && spec.id !== "calendar-personalizing-thing"
    ) return null;
    const frame = freeze({
      kind: "classical-nahuatl-personal-name-source-frame",
      version: VERSION,
      routeFamily: "personal-name-nnc",
      sourceFamily: spec.id,
      section: spec.section,
      sourceUnitKind: spec.unitKind,
      innerKind: spec.innerKind,
      relationKind: normalizedRelation,
      modificationAmbiguity: normalizedAmbiguity,
      calendarShape: normalizedCalendarShape,
      referentKind: normalizedReferentKind,
      clauses: freeze(sourceClauses),
      typedFrameAuthority: true,
      callerSuppliedFormulaAuthority: false,
      callerSuppliedSurfaceAuthority: false,
    });
    recordPortableSource(frame, "nnc:personal-name-source", [request]);
    issuedSources.add(frame);
    return frame;
  }

  // Andrews 56.1 explicitly distinguishes the quoted inner statement from
  // the independently inflected outer name. A declared, attested citation
  // can retain that quotation even when its inner analysis is unavailable.
  // Each declaration fixes one external use: a human bearer, or the
  // nonanimate quoted designation itself. It grants no inner analysis.
  function buildPersonalNameOpaqueQuotedInnerSourceFrame(request = {}) {
    const fields = ["sourceFamily", "quotedCitation", "referenceKind", "citationOuterSubject"];
    if (!request || typeof request !== "object" || Array.isArray(request)
      || Object.keys(request).some(field => !fields.includes(field))
      || request.sourceFamily !== "opaque-quoted-inner"
      || !(request.referenceKind === "human" && request.citationOuterSubject === "3sg"
        || request.referenceKind === "quoted-designation" && request.citationOuterSubject === "3common")) return null;
    const quotedCitation = text(request.quotedCitation);
    if (!/^[\p{L}\p{M}]+(?:[ -][\p{L}\p{M}]+)*$/u.test(quotedCitation)) return null;
    const designation = request.referenceKind === "quoted-designation";
    if (designation && quotedDesignationSourcesByCitation.has(quotedCitation)) return quotedDesignationSourcesByCitation.get(quotedCitation);
    const citationOuterParticipantFrame = designation ? buildClassicalNahuatlParticipantFrame({
      role: "subject", agreement: "3common", animacy: "nonanimate", humanness: "nonhuman",
      specificity: "specific", referenceId: `quoted-designation-${++quotedDesignationReferenceSequence}`,
    }) : null;
    const receipt = freeze({
      sourceFamily: "opaque-quoted-inner", quotedCitation,
      referenceKind: request.referenceKind, citationOuterSubject: request.citationOuterSubject,
      ...(designation ? {citationOuterParticipantFrame} : {}),
    });
    const source = freeze({
      kind: "classical-nahuatl-personal-name-source-frame", version: VERSION,
      routeFamily: "personal-name-nnc", sourceFamily: "opaque-quoted-inner",
      section: "56.1", sourceUnitKind: "opaque-quoted-statement",
      innerKind: "opaque-quoted-inner", quotedCitation,
      referenceKind: receipt.referenceKind, citationOuterSubject: receipt.citationOuterSubject,
      referentKind: designation ? "thing" : "person",
      ...(designation ? {citationOuterParticipantFrame} : {}),
      innerAnalysisClaimed: false, clauses: freeze([]),
      relationKind: "unclaimed", calendarShape: "unclaimed",
      modificationAmbiguity: "unclaimed", selectedUseOnly: true,
      typedFrameAuthority: true, callerSuppliedFormulaAuthority: false,
      callerSuppliedSurfaceAuthority: false,
    });
    recordPortableSource(source, "nnc:quoted-name-source", [request]);
    issuedOpaqueQuotedSources.set(source, receipt);
    issuedSources.add(source);
    if (designation) quotedDesignationSourcesByCitation.set(quotedCitation, source);
    return source;
  }

  function isPersonalNameOpaqueQuotedInnerSourceFrame(source = null) {
    const receipt = source && issuedOpaqueQuotedSources.get(source);
    return Boolean(receipt && issuedSources.has(source)
      && source.kind === "classical-nahuatl-personal-name-source-frame"
      && source.version === VERSION && source.routeFamily === "personal-name-nnc"
      && source.sourceFamily === receipt.sourceFamily
      && source.quotedCitation === receipt.quotedCitation
      && source.referenceKind === receipt.referenceKind
      && source.citationOuterSubject === receipt.citationOuterSubject
      && (receipt.referenceKind !== "quoted-designation" || (
        source.citationOuterParticipantFrame === receipt.citationOuterParticipantFrame
        && isClassicalNahuatlParticipantFrame(source.citationOuterParticipantFrame)
        && source.citationOuterParticipantFrame.category === "3common"
        && source.citationOuterParticipantFrame.number === "common"
        && source.citationOuterParticipantFrame.animacy === "nonanimate"
        && source.citationOuterParticipantFrame.humanness === "nonhuman"
        && source.citationOuterParticipantFrame.morphologicalAgreement === "3sg"))
      && source.innerAnalysisClaimed === false
      && source.selectedUseOnly === true && source.clauses.length === 0
      && Object.isFrozen(source) && Object.isFrozen(source.clauses));
  }

  function isPersonalNameInnerClauseFrame(frame = null) {
    return Boolean(
      frame
      && issuedClauses.has(frame)
      && frame.kind ===
        "classical-nahuatl-personal-name-inner-clause-frame"
      && frame.version === VERSION
      && frame.typedFrameAuthority === true
      && frame.callerSuppliedFormulaAuthority === false
      && frame.callerSuppliedSurfaceAuthority === false
      && Object.isFrozen(frame)
    );
  }

  function isPersonalNameNncSourceFrame(frame = null) {
    if (isPersonalNameOpaqueQuotedInnerSourceFrame(frame)) return true;
    return Boolean(
      frame
      && issuedSources.has(frame)
      && frame.kind === "classical-nahuatl-personal-name-source-frame"
      && frame.version === VERSION
      && frame.routeFamily === "personal-name-nnc"
      && Array.isArray(frame.clauses)
      && frame.clauses.every(isPersonalNameInnerClauseFrame)
      && frame.typedFrameAuthority === true
      && frame.callerSuppliedFormulaAuthority === false
      && frame.callerSuppliedSurfaceAuthority === false
      && Object.isFrozen(frame)
      && Object.isFrozen(frame.clauses)
    );
  }

  function hasPersonalNameExactSourceResultField(request = {}) {
    return Boolean(
      request
      && typeof request === "object"
      && Object.prototype.hasOwnProperty.call(
        request,
        "canonicalSourceResult",
      )
    );
  }

  function getPersonalNameExactRawSourceField(request = {}) {
    if (!request || typeof request !== "object") return "";
    return [
      "sourceFrame",
      "source",
      "clauses",
      "predicateMorphs",
      "stem",
      "clauseKind",
    ].find(field => (
      Object.prototype.hasOwnProperty.call(request, field)
      && request[field] !== undefined
      && request[field] !== null
      && request[field] !== ""
    )) || "";
  }

  function isPersonalNameExactOwnerGentilic(result) {
    const place = result?.canonicalNncResult;
    return targetObject.isPlaceGentilicNncFrame?.(result) === true
      && result.constructionKind === "gentilic"
      && result.formation === "preterit-agentive-owner"
      && targetObject.isPlaceGentilicNncFrame?.(place) === true
      && place.constructionKind === "place-name"
      && place.formation === "n-preterit-agentive";
  }

  function isPersonalNameExactTepozGentilic(result) {
    const place = result?.canonicalNncResult;
    return targetObject.isPlaceGentilicNncFrame?.(result) === true
      && result.constructionKind === "gentilic"
      && result.formation === "ca-man-tlan-teca"
      && targetObject.isClassicalNahuatlOrdinaryNncResult?.(place) === true
      && place.sourceFrame.stem === "Te-poz-tlā-n"
      && result.finiteFrame?.typedSlotFrame?.slots?.predicate?.stem === "Te-poz-tē-⎕-ca";
  }

  function getPersonalNameExactNncSlotFrame(result = null) {
    if (isPersonalNameExactTepozGentilic(result) || isPersonalNameExactOwnerGentilic(result)) return result.finiteFrame.typedSlotFrame;
    if (
      typeof targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame
        === "function"
      && targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame(
        result,
      )
    ) {
      return result.sourceNncSlotFrame || null;
    }
    return [
      result?.typedSlotFrame,
      result?.nncSlotFrame,
      result?.canonicalResult?.nncSlotFrame,
      result?.canonicalResult?.typedSlotFrame,
      result?.resultFrame?.typedSlotFrame,
    ].find(frame => (
      typeof targetObject.isClassicalNahuatlNncSlotFrame === "function"
      && targetObject.isClassicalNahuatlNncSlotFrame(frame)
    )) || null;
  }

  function getPersonalNameExactVncSource(result = null) {
    return (
      typeof targetObject.isClassicalNahuatlVncSentenceResultFrame
        === "function"
      && targetObject.isClassicalNahuatlVncSentenceResultFrame(result)
    )
      ? result.canonicalSourceFrame || result.canonicalResultFrame || null
      : result;
  }

  function getPersonalNameExactVncSlotFrame(result = null) {
    const source = getPersonalNameExactVncSource(result);
    return [
      source?.finalTypedVncSlotFrame,
      source?.targetTypedVncSlotFrame,
      source?.selectedMachineryFrame?.finalTypedVncSlotFrame,
      source?.selectedMachineryFrame?.targetTypedVncSlotFrame,
      source?.resultFrame?.finalTypedVncSlotFrame,
      source?.resultFrame?.targetTypedVncSlotFrame,
      source?.resultFrame?.selectedMachineryFrame?.finalTypedVncSlotFrame,
      source?.resultFrame?.selectedMachineryFrame?.targetTypedVncSlotFrame,
      source?.proofFrame?.conclusion?.finalTypedVncSlotFrame,
      source?.proofFrame?.conclusion?.finalBoundaryRealizationFrame
        ?.typedSlotFrame,
      source?.resultFrame?.proofFrame?.conclusion?.finalTypedVncSlotFrame,
      source?.resultFrame?.proofFrame?.conclusion
        ?.finalBoundaryRealizationFrame?.typedSlotFrame,
    ].find(frame => (
      typeof targetObject.isClassicalNahuatlVncSlotFrame === "function"
      && targetObject.isClassicalNahuatlVncSlotFrame(frame)
    )) || null;
  }

  function isPersonalNameExactNncResult(result = null) {
    if (isPersonalNameExactTepozGentilic(result) || isPersonalNameExactOwnerGentilic(result)) return true;
    return [
      "isClassicalNahuatlOrdinaryNncResult",
      "isClassicalNahuatlPronominalNncResult",
      "isClassicalNahuatlNominalConstructionResult",
      "isClassicalNahuatlDeverbalNncGrammarFrame",
      "isClassicalNahuatlRelationalResult",
      "isClassicalNahuatlAdverbialNuclearResult",
      "isClassicalNahuatlIssuedNncSentenceSurfaceFrame",
    ].some(name => (
      typeof targetObject[name] === "function"
      && targetObject[name](result) === true
    ));
  }

  function isPersonalNameExactVncResult(result = null) {
    const exactApplicationCapture = (
      typeof targetObject.captureClassicalGrammarApplicationResult
        === "function"
      && typeof targetObject.isClassicalGrammarApplicationResultCapture
        === "function"
    )
      ? targetObject.captureClassicalGrammarApplicationResult(
        result,
        "personal-name-exact-vnc-source",
      )
      : null;
    const applicationExact = Boolean(
      exactApplicationCapture
      && targetObject.isClassicalGrammarApplicationResultCapture(
        exactApplicationCapture,
        "personal-name-exact-vnc-source",
      )
      && exactApplicationCapture.canonicalResult === result
    );
    return applicationExact || [
      "isClassicalNahuatlVncApplicationIssuedResultFrame",
      "isClassicalNahuatlOrderedVoiceVncApplicationFrame",
      "isClassicalNahuatlClosureFrame",
      "isClassicalNahuatlDenominalVncResultFrame",
      "isClassicalNahuatlVncSentenceResultFrame",
    ].some(name => (
      typeof targetObject[name] === "function"
      && targetObject[name](result) === true
    ));
  }

  function getPersonalNameExactVncFeature(result = null, fields = []) {
    const source = getPersonalNameExactVncSource(result);
    const frames = [
      source,
      // An application may retain active sourceVoice while its issued
      // output has selected passive/impersonal voice (§56.2.1.f–g).
      source?.resultFrame,
      source?.normalizedRequest,
      source?.operationFrame,
      source?.resultFrame?.normalizedRequest,
      source?.selectedMachineryFrame,
      source?.selectedMachineryFrame?.lesson11ParadigmPlan,
      source?.selectedMachineryFrame?.proofFrame?.conclusion,
      source?.resultFrame?.selectedMachineryFrame,
      source?.resultFrame?.selectedMachineryFrame?.lesson11ParadigmPlan,
      source?.resultFrame?.selectedMachineryFrame?.proofFrame?.conclusion,
      source?.proofFrame?.conclusion,
      source?.proofFrame?.conclusion?.lesson11ParadigmPlan,
      source?.resultFrame?.proofFrame?.conclusion,
      source?.resultFrame?.proofFrame?.conclusion?.lesson11ParadigmPlan,
    ].filter(Boolean);
    for (const frame of frames) {
      for (const field of fields) {
        if (
          frame[field] !== undefined
          && frame[field] !== null
          && frame[field] !== ""
        ) return key(frame[field]);
      }
    }
    return "";
  }

  function isExactCustomaryTakerNameSource(result) {
    const derivation = result?.sourceFrame?.canonicalNucleusResult?.derivationOperationFrame;
    return isPersonalNameExactNncResult(result)
      && result.operationFrame?.nominalizationKind === "customary-agentive-reanalysis"
      && derivation?.selectedOption?.optionId === "applicative:type-two:final-i:cui:cu-ī-liā"
      && derivation.targetObjectRequests?.map(slot => slot.objectKind).join("|") === "nonspecific-nonhuman|nonspecific-human"
      && getPersonalNameExactNncSlotFrame(result)?.slots?.predicate?.stem === "tē-tla-cu-ī-liā-ni";
  }

  function isExactLordFrownerNameSource(result) {
    const finite = result?.sourceFrame?.canonicalVncResult;
    return targetObject.isClassicalNahuatlVncApplicationIssuedResultFrame?.(finite) === true
      && result.operationFrame?.nominalizationKind === "present-agentive"
      && result.sourceFrame.sourceSubject === "3sg"
      && result.sourceFrame.sourceObjectPattern === "reflexive"
      && finite.finalTypedVncSlotFrame?.slots?.predicate?.stem === "tēuc-zōma"
      && getPersonalNameExactNncSlotFrame(result)?.slots?.predicate?.stem === "m-o-tēuc-zōma-0";
  }

  function getPersonalNameExactSourceFamilyIds({
    result = null,
    sourceType = "",
    slotFrame = null,
  } = {}) {
    if (sourceType === "nnc") {
      if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(result) === true
        && result.sourceFrame?.stem === "cipac"
        && slotFrame?.slots?.state?.arity === "vacant"
        && slotFrame.slots.number?.num1 === "tli") {
        return ["absolutive-state-nnc", "absolutive-state-truncated-inner-number", "calendar-day-sign"];
      }
      if (targetObject.isClassicalNahuatlNominalConstructionResult?.(result) === true
        && result.constructionKind === "compound-nnc"
        && ["cipac-tōn-a-l", "xō-chi-tōn-a-l"].includes(slotFrame?.slots?.predicate?.stem)
        && ["cipac", "xō-chi"].includes(result.sourceAuthorizationFrame?.lexicalFacts?.capturedEmbedResult?.sourceFrame?.stem)
        && result.sourceAuthorizationFrame?.lexicalFacts?.capturedMatrixNncResult?.sourceFrame?.stem === "tōn-a-l"
        && slotFrame.slots.number?.num1 === "li") {
        return ["absolutive-state-nnc", "absolutive-state-truncated-inner-number",
          slotFrame.slots.predicate.stem === "cipac-tōn-a-l" ? "calendar-day-sign" : "calendar-personalizing-thing"];
      }
      if (targetObject.isClassicalNahuatlNominalConstructionResult?.(result) === true
        && result.constructionKind === "calendar-date-nnc"
        && result.operationFrame?.calendarDateFrame?.calendarBoundary === "single-nucleus") {
        return ["absolutive-state-nnc", "calendar-single-nucleus"];
      }
      if (isPersonalNameExactOwnerGentilic(result)) return ["preterit-agentive"];
      if (isExactCustomaryTakerNameSource(result)) return ["customary-present-agentive"];
      const nominalization = key(
        result?.operationFrame?.nominalizationKind
        || result?.nominalizationKind
        || "",
      );
      const buyerSource = result?.sourceFrame?.canonicalNucleusResult;
      const buyerSlots = buyerSource?.finalTypedVncSlotFrame?.slots;
      if (nominalization === "customary-agentive-reanalysis"
        && slotFrame?.slots?.predicate?.stem === "tē-cōhua-ni"
        && buyerSlots?.predicate?.stem === "cōhua"
        && buyerSlots.predicate.tns === "ni"
        && buyerSlots.prePredicate?.length === 1
        && buyerSlots.prePredicate[0].carrier === "tē") return ["customary-present-agentive"];
      const compound = result?.sourceFrame?.canonicalVncResult;
      const ancestry = compound?.sourceAuthorizationFrame;

      const landLier = nominalization === "preterit-agentive"
        && targetObject.isClassicalNahuatlNominalConstructionResult?.(compound) === true
        && ancestry?.nominalEmbedSelections?.route === "direct-adverb"
        && ancestry.nominalEmbedSelections.adverbRole === "place"
        && ancestry.lexicalFacts.capturedEmbedResult?.sourceFrame?.stem === "tlāl"
        && ancestry.lexicalFacts.capturedEmbedResult.sourceFrame.sourceClass === "tli-1"
        && ancestry.lexicalFacts.capturedMatrixVncApplication?.normalizedRequest?.sourceStem === "o"
        && slotFrame?.slots?.predicate?.stem === "tlāl-o-0";
      const preteritCapture = result?.sourceFrame?.preteritVncCaptureFrame;
      if (nominalization === "preterit-agentive"
        && targetObject.isClassicalNahuatlPreteritVncNominalizationCaptureFrame?.(preteritCapture) === true
        && preteritCapture.canonicalVncResult === compound
        && result.sourceFrame.sourceSubject === "3sg"
        && result.sourceFrame.sourceObjectPattern === "reflexive"
        && slotFrame?.slots?.predicate?.stem === "m-o-tel-chiuh-0") {
        return ["reflexive-preterit-agentive"];
      }
      if (nominalization === "preterit-agentive"
        && targetObject.isClassicalNahuatlPreteritVncNominalizationCaptureFrame?.(preteritCapture) === true
        && result.sourceFrame.sourceVoiceOperation === "tla-impersonal"
        && ["cītlal-la-tōna-0", "chāl-chiuh-tla-tōna-0", "ītz-tla-cōl-i-uh-0"].includes(slotFrame?.slots?.predicate?.stem)
        && result.sourceFrame.canonicalNucleusResult?.operationFrame?.operationFacts
          ?.nominalMatrixCoordinateFrame?.matrixCoordinate?.resultFrame?.selectedVoiceOperation
            === "tla-impersonal") {
        return ["impersonal-preterit-agentive"];
      }
      const sparkLier = nominalization === "preterit-agentive"
        && targetObject.isClassicalNahuatlPreteritVncNominalizationCaptureFrame?.(preteritCapture) === true
        && preteritCapture.canonicalVncResult === compound
        && compound.normalizedRequest?.tense === "preterit-as-present"
        && compound.operationFrame?.targetStem === "mil-ī-n-t-o"
        && compound.operationFrame?.variant === "connective-t"
        && compound.operationFrame.sourceStem === "mil-ī-ni"
        && slotFrame?.slots?.predicate?.stem === "mil-ī-n-t-o-0";
      if (landLier || sparkLier) return ["preterit-as-present-agentive", "preterit-agentive"];
      const nominalizationFamily = ({
        "preterit-agentive": "preterit-agentive",
        "preterit-as-present-agentive":
          "preterit-as-present-agentive",
        "present-agentive": "present-agentive",
        "customary-present-agentive": "customary-present-agentive",
        "past-agentive": "purposive-past-agentive",
        "preterit-patientive": "passive-preterit-patientive",
      })[nominalization] || "";
      const verb = result?.sourceFrame?.canonicalVncResult;
      const verbSources = verb?.sourceAuthorizationFrame?.lexicalFacts;
      if (nominalization === "preterit-agentive"
        && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(result) === true
        && targetObject.isClassicalNahuatlNominalConstructionResult?.(verb) === true
        && verb.operationFrame?.relation === "adverb"
        && verbSources?.capturedEmbedResult?.sourceFrame?.stem === "tlāl"
        && verbSources.capturedMatrixVncResult?.normalizedRequest?.sourceStem === "o") {
        return ["preterit-agentive", "preterit-as-present-agentive"];
      }
      if (nominalizationFamily) return [nominalizationFamily];
      if (slotFrame?.slots?.state?.arity !== "vacant") return ["possessive-state-nnc"];
      const number = slotFrame.slots.number || {};
      // §56.2.2.a: shorten the inner singular number dyad, never the stem.
      // An already silent source has no full ending to recover or to omit.
      const fullSingular = ["0", "Ø", "⎕", "□"].includes(String(number.num2))
        && ["tl", "tli", "li", "in"].includes(String(number.num1));
      return fullSingular
        ? ["absolutive-state-nnc", "absolutive-state-truncated-inner-number"]
        : ["absolutive-state-nnc"];
    }
    const voice = getPersonalNameExactVncFeature(result, [
      "selectedVoiceOperation",
      "sourceVoice",
      "selectedVoice",
      "requestedVoice",
      "voice",
    ]);
    const tense = getPersonalNameExactVncFeature(result, [
      "semanticTenseValue",
      "requestedSemanticTense",
      "tense",
    ]);
    const mood = getPersonalNameExactVncFeature(result, [
      "requestedSemanticMood",
      "semanticMood",
      "mood",
    ]);
    if (voice.includes("passive")) {
      return ["passive-preterit-patientive"];
    }
    if (voice.includes("impersonal")) {
      return ["impersonal-preterit-agentive"];
    }
    if (voice.includes("purposive") || mood === "purposive") {
      return ["purposive-past-agentive"];
    }
    if (tense === "preterit-as-present") {
      return ["preterit-as-present-agentive"];
    }
    if (tense === "preterit") {
      return ["preterit-agentive", "preterit-as-present-agentive"];
    }
    if (!tense) {
      return [
        "preterit-agentive",
        "preterit-as-present-agentive",
        "present-agentive",
        "customary-present-agentive",
      ];
    }
    return ["present-agentive", "customary-present-agentive"];
  }

  function buildPersonalNameExactInnerClause(
    sourceFamily = "",
    sourceType = "",
    slotFrame = null,
    preserveInnerSubject = false,
    namePredicateStem = "",
    omitSupportiveHeadI = false,
    preserveFiniteNumber = false,
    splitPossessorTo = false,
    shortenPossessorI = false,
    useSilentTruncatedNumber = false,
  ) {
    if (!slotFrame) return null;
    const functionalSlots =
      getPersonalNameNncInnerClauseFunctionalSlotDefaults(
        sourceFamily,
      );
    if (!functionalSlots) return null;
    // §35.3 and §56.2.1: downgrading a genuine preterit retains its
    // number dyad. Conservative qui alternatives belong to the NNC owner.
    const preserveSourceNumber = sourceType === "nnc" || preserveFiniteNumber
      ? sourceFamily !== "absolutive-state-truncated-inner-number"
      : sourceType === "vnc"
        && sourceFamilySpec(sourceFamily)?.nominalization?.startsWith("preterit-");
    const predicate = slotFrame.slots?.predicate || {};
    const predicateMorphs = (sourceType === "vnc"
      ? [
        ...(slotFrame.slots?.prePredicate || []).map(
          slot => slot?.carrier,
        ),
        preserveFiniteNumber ? "tem-ō" : namePredicateStem || predicate.stem,
        ...(preserveFiniteNumber ? [] : [predicate.tns]),
      ]
      : [
        ...(slotFrame.slots?.participant?.slots || []).map(
          slot => slot?.carrier,
        ),
        ...(splitPossessorTo ? ["t", "o"] : (slotFrame.slots?.state?.slots || []).map(
          slot => shortenPossessorI && slot?.carrier === "ī" ? "i" : slot?.carrier,
        )),
        namePredicateStem || predicate.stem,
      ])
      .flatMap(morph => String(morph || "").split("-"))
      .map(morph => morph === "0" ? "Ø" : morph)
      .filter(Boolean);
    const calendarCompoundUsesZeroNumber =
      (sourceFamily === "calendar-day-sign" && predicate.stem === "cipac-tōn-a-l")
      || (sourceFamily === "calendar-personalizing-thing" && predicate.stem === "xō-chi-tōn-a-l");
    return buildPersonalNameInnerClauseFrame({
      sourceFamily,
      subjectPrefix: preserveInnerSubject
        ? slotFrame.slots.subject.pers1 : functionalSlots.subjectPrefix,
      subjectConnector: preserveInnerSubject
        ? slotFrame.slots.subject.pers2 : functionalSlots.subjectConnector,
      predicateMorphs,
      // An issued NNC is downgraded whole (§56.2.2). Its number dyad is
      // inside the name predicate, independently of the outer zero dyad.
      numberPrefix: useSilentTruncatedNumber ? "⎕" : calendarCompoundUsesZeroNumber ? "Ø" : omitSupportiveHeadI ? "tl" : preserveSourceNumber
        ? slotFrame.slots.number?.num1 ?? functionalSlots.numberPrefix : functionalSlots.numberPrefix,
      numberSuffix: preserveSourceNumber
        ? slotFrame.slots.number?.num2 ?? functionalSlots.numberSuffix : functionalSlots.numberSuffix,
      subjectReference: functionalSlots.subjectReference,
    });
  }

  function getPersonalNameExactSupplementation(result = null) {
    // Bounded exact adapter for the whole two-nucleus Source (§56.3.2).
    // Other adjunction shapes remain available through their own typed Sources;
    // an unsupported exact projection is not a grammatical prohibition.
    if (targetObject.isClassicalNahuatlSupplementationFrame?.(result) !== true
      || result.referenceFrame.referenceMode !== "shared"
      || !["possessor", "subject"].includes(result.referenceFrame.headRole)
      || result.referenceFrame.supplementContactRole !== "subject"
      || result.referenceFrame.referenceIdentityUnified !== true
      || result.referenceFrame.referenceRelationship !== "identical"
      || result.principalContinuationFrames.length
      || result.supplementContinuationFrames.length
      || result.interveningClauses.length
      || result.principalClause.unitKind !== "nnc"
      || result.supplementClause.unitKind !== "nnc"
      || result.principalClause.surface !== result.principalClause.nuclearSurface
      || result.supplementClause.surface !== result.supplementClause.nuclearSurface
      || !["principal-first", "supplement-first"].includes(
        result.linearizationFrame.order,
      )) return null;
    const members = {
      principal: result.principalClause,
      supplement: result.supplementClause,
    };
    const expectedRoles = result.linearizationFrame.order === "supplement-first"
      ? ["supplement", "principal"] : ["principal", "supplement"];
    const tokens = result.linearizationFrame.tokens;
    if (tokens.length !== 2
      || tokens.some((token, index) => (
        (token.role === "topic-supplement" ? "supplement" : token.role)
          !== expectedRoles[index]
      ))) {
      return null;
    }
    const exactInnerSourceResults = expectedRoles.map(role => (
      targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(
        members[role],
      ) || null
    ));
    const canonicalTypedSlotFrames = exactInnerSourceResults.map(
      getPersonalNameExactNncSlotFrame,
    );
    if (exactInnerSourceResults.some(source => !isPersonalNameExactNncResult(source))
      || canonicalTypedSlotFrames.some(slotFrame => !slotFrame)) return null;
    const principalIndex = expectedRoles.indexOf("principal");
    const principalVacant = canonicalTypedSlotFrames[principalIndex].slots.state.arity === "vacant";
    const headRole = result.referenceFrame.headRole;
    if (headRole === "subject") {
      const supplementIndex = expectedRoles.indexOf("supplement");
      const pair = canonicalTypedSlotFrames.map(frame => frame.slots.predicate.stem).join("|");
      const allowedPair = result.linearizationFrame.order === "principal-first"
        ? ["cōā|cuē", "coy-ō|nāhua-l", "citlal|cuē", "cōz-a-hui-0|ne-chihua-l"].includes(pair)
        : pair === "cxi|cōā";
      if (!allowedPair || !principalVacant
        || canonicalTypedSlotFrames[supplementIndex].slots.state.arity === "vacant") return null;
    } else if (principalVacant) return null;
    return {
      sourceFamily: `${headRole}-supplementation`,
      memberTypes: ["nnc", "nnc"],
      exactInnerSourceResults,
      canonicalTypedSlotFrames,
      exactReferenceFrame: result.referenceFrame,
      memberOrder: expectedRoles,
    };
  }

  function getPersonalNameExactConjunction(result) {
    if (targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(result) !== true
      || result.relationFrame?.sameSubjectReferent !== true
      || result.relationFrame.adjunctorDistribution !== "none"
      || result.conjuncts.length !== 2) return null;
    const members = result.conjuncts.map(({envelope}) =>
      targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(envelope));
    const [first, second] = members;
    const relationalFirst = targetObject.isClassicalNahuatlRelationalResult?.(first) === true;
    if ((!relationalFirst && !isPersonalNameExactNncResult(first))
      || !isPersonalNameExactNncResult(second)) return null;
    const frames = [
      relationalFirst ? first.typedSlotFrame : getPersonalNameExactNncSlotFrame(first),
      getPersonalNameExactNncSlotFrame(second),
    ];
    const stems = frames.map(frame => frame?.slots?.predicate?.stem).join("|");
    const nightWind = result.relationFrame.lexicalType === "bread-and-butter"
      && stems === "yohua-l|eh-eh-ca"
      && frames.map(frame => frame?.slots?.number?.num1).join("|") === "li|tl";
    const vicinity = result.relationFrame.lexicalType === "lord-and-master" && relationalFirst
      && stems === "tloc-eh|nāhua-qu-eh-0"
      && second.operationFrame?.ownerhoodSourceCaptureFrame
        ?.exactRelationalCompoundNounstemCapability?.lexicalVicinityAuthority === true;
    if (!nightWind && !vicinity) return null;
    return {
      sourceFamily: "conjunctorless-personal-name-unit",
      memberTypes: ["nnc", "nnc"],
      exactInnerSourceResults: members,
      canonicalTypedSlotFrames: frames,
      exactReferenceFrame: result.relationFrame,
      memberOrder: ["first-conjunct", "second-conjunct"],
    };
  }

  function getPersonalNameExactDoubleDate(result) {
    if (targetObject.isClassicalNahuatlNominalConstructionResult?.(result) !== true) return null;
    const date = result.operationFrame?.calendarDateFrame;
    if (date?.calendarBoundary !== "double-nucleus") return null;
    const members = [date.ordinalNncResult, date.daySignNncResult];
    const frames = members.map(member => member?.nncSlotFrame || member?.typedSlotFrame);
    if (frames.some(frame => !frame)) return null;
    return {
      sourceFamily: "calendar-double-nucleus",
      memberTypes: ["nnc", "nnc"],
      exactInnerSourceResults: members,
      canonicalTypedSlotFrames: frames,
      exactReferenceFrame: date,
      memberOrder: ["ordinal", "day-sign"],
    };
  }

  function getPersonalNameExactAdverbialModification(result = null) {
    if (targetObject.isAdverbialAdjunctionResult?.(result) !== true) return null;
    const principal = result.sourceContract?.principal?.issuedResult;
    const modifier = result.sourceContract?.adjoined?.issuedResult;
    const principalSlots = getPersonalNameExactVncSlotFrame(principal);
    const modifierSlots = modifier?.typedSlotFrame;
    if (targetObject.isClassicalNahuatlRelationalResult?.(modifier) !== true || !principalSlots) return null;
    const grace = modifierSlots?.slots?.predicate?.stem === "pal"
      && modifierSlots.slots.state?.slots?.[0]?.carrier === "ī"
      && principalSlots.slots.predicate.stem === "nem-o-hua"
      && principalSlots.slots.predicate.tns === "ni"
      && principal?.canonicalResultFrame?.selectedVoice === "impersonal";
    const descent = modifierSlots?.slots?.predicate?.stem === "pan"
      && modifierSlots.slots.state?.slots?.map(slot => slot.carrier).join("-") === "to-Ø"
      && principalSlots.slots.predicate.stem === "temō"
      && principalSlots.slots.predicate.tns === "0"
      && principalSlots.slots.number?.num1 === "c";
    if (!(grace || descent)) return null;
    return {
      sourceFamily: "adverbial-modification",
      memberTypes: ["nnc", "vnc"],
      exactInnerSourceResults: [modifier, principal],
      canonicalTypedSlotFrames: [modifierSlots, principalSlots],
      exactReferenceFrame: result.sourceContract,
      memberOrder: ["modifier", "principal"],
    };
  }

  function getPersonalNameExactAdjectivalModification(result = null) {
    if (targetObject.isClassicalNahuatlResultFrame?.(result) !== true
      || result.operationKind !== "adjectival-modification"
      || result.topology !== "ordinary"
      || !["head-modifier", "modifier-head-preposed"].includes(result.order)
      || result.adjunctor !== "none"
      || result.selectedClauses?.length !== 2) return null;
    const [head, modifier] = result.selectedClauses;
    if (result.order === "modifier-head-preposed") {
      if (head.unitKind !== "nnc" || modifier.unitKind !== "nnc"
        || !isPersonalNameExactNncResult(head.sourceResult)
        || !isPersonalNameExactNncResult(modifier.sourceResult)) return null;
      const headSlots = getPersonalNameExactNncSlotFrame(head.sourceResult);
      const modifierSlots = getPersonalNameExactNncSlotFrame(modifier.sourceResult);
      const pair = [modifierSlots?.slots?.predicate?.stem, headSlots?.slots?.predicate?.stem].join("|");
      if (!["huē-i|ōzomah", "iztā-0|coy-ō"].includes(pair)) return null;
      return {
        sourceFamily: "adjectival-modification",
        memberTypes: ["nnc", "nnc"],
        exactInnerSourceResults: [modifier.sourceResult, head.sourceResult],
        canonicalTypedSlotFrames: [modifierSlots, headSlots],
        exactReferenceFrame: result.formulaProjection,
        memberOrder: [modifier.role, head.role],
      };
    }
    if (head.unitKind === "nnc" && modifier.unitKind === "nnc"
      && isPersonalNameExactNncResult(head.sourceResult)
      && isPersonalNameExactNncResult(modifier.sourceResult)) {
      const headSlots = getPersonalNameExactNncSlotFrame(head.sourceResult);
      const modifierSlots = getPersonalNameExactNncSlotFrame(modifier.sourceResult);
      const eagle = headSlots?.slots?.predicate?.stem === "cuāuh"
        && modifierSlots?.slots?.predicate?.stem === "ē-hua-ni"
        && modifierSlots.slots.number?.num1 === "tl"
        && modifier.sourceResult.operationFrame?.nominalizationKind === "customary-agentive-full";
      const lord = headSlots?.slots?.predicate?.stem === "tēuc"
        && modifierSlots?.slots?.predicate?.stem === "ē-hua-0"
        && modifierSlots.slots.number?.num1 === "c"
        && modifier.sourceResult.operationFrame?.nominalizationKind === "preterit-agentive";
      const mirror = headSlots?.slots?.predicate?.stem === "tez-ca"
        && headSlots.slots.number?.num1 === "tl"
        && modifierSlots?.slots?.predicate?.stem === "ih-pō-ca-0"
        && modifier.sourceResult.operationFrame?.nominalizationKind === "present-agentive";
      if (!mirror && (!(eagle || lord) || headSlots.slots.number?.num1 !== "tli")) return null;
      return {
        sourceFamily: "adjectival-modification",
        memberTypes: ["nnc", "nnc"],
        exactInnerSourceResults: [head.sourceResult, modifier.sourceResult],
        canonicalTypedSlotFrames: [headSlots, modifierSlots],
        exactReferenceFrame: result.formulaProjection,
        memberOrder: [head.role, modifier.role],
        omitSupportiveHeadI: eagle || lord,
      };
    }
    if (head.unitKind !== "nnc" || modifier.unitKind !== "vnc"
      || !isPersonalNameExactNncResult(head.sourceResult)
      || !isPersonalNameExactVncResult(modifier.sourceResult)) return null;
    const headSlots = getPersonalNameExactNncSlotFrame(head.sourceResult);
    const modifierSlots = getPersonalNameExactVncSlotFrame(modifier.sourceResult);
    if (!headSlots || !modifierSlots) return null;
    return {
      sourceFamily: "adjectival-modification",
      memberTypes: ["nnc", "vnc"],
      exactInnerSourceResults: [head.sourceResult, modifier.sourceResult],
      canonicalTypedSlotFrames: [headSlots, modifierSlots],
      exactReferenceFrame: result.formulaProjection,
      memberOrder: [head.role, modifier.role],
    };
  }

  function resolveOpaqueQuotedPersonalNameSource(request) {
    const source = request.canonicalSourceResult;
    const selectedFamily = key(request.sourceFamily);
    const selectedSubject = normalizeOuterSubject(request.outerSubject, source);
    const blockReason = getPersonalNameExactRawSourceField(request)
      ? "canonical-source-result-and-raw-source-are-mutually-exclusive"
      : selectedFamily && selectedFamily !== "opaque-quoted-inner"
        ? "selected-personal-name-source-family-incompatible-with-exact-result"
        : text(request.outerSubject) && selectedSubject !== source.citationOuterSubject
          ? "opaque-quoted-inner-selected-outer-subject-only"
          : request.referentKind && request.referentKind !== source.referentKind
            ? source.referenceKind === "quoted-designation"
              ? "opaque-quoted-designation-reference-required" : "opaque-quoted-inner-human-reference-required"
            : request.modificationAmbiguity && request.modificationAmbiguity !== "unambiguous"
              ? "opaque-quoted-inner-analysis-unclaimed"
              : "";
    const requiredChoiceIds = freeze(!blockReason && !selectedSubject ? ["outer-subject"] : []);
    const frame = freeze({
      kind: "classical-nahuatl-personal-name-exact-source-resolution", version: VERSION,
      authorizationStatus: blockReason ? "blocked" : "authorized", blockReason,
      readinessStatus: blockReason ? "blocked" : requiredChoiceIds.length ? "needs-choices" : "ready",
      canonicalSourceResult: source, canonicalTypedSlotFrame: null,
      sourceType: "opaque-quoted-inner", sourceUnitKind: "selected-name-source",
      compatibleSourceFamilyIds: freeze(["opaque-quoted-inner"]),
      selectedSourceFamily: blockReason ? "" : "opaque-quoted-inner", requiredChoiceIds,
      innerClauseFrame: null, sourceFrame: blockReason ? null : source,
      exactSourceResultIdentityPreserved: !blockReason,
      callerSuppliedSourceStringsAccepted: false, typedFrameAuthority: true,
      callerSuppliedFormulaAuthority: false, callerSuppliedSurfaceAuthority: false,
    });
    issuedExactSourceResolutions.add(frame);
    if (frame.authorizationStatus === "authorized" && frame.sourceFrame) {
      exactSourceResolutionBySource.set(frame.sourceFrame, frame);
    }
    return frame;
  }

  function getDocumentedLaughNamePredicate(result, request) {
    const derivation = result?.sourceFrame?.canonicalNucleusResult?.derivationOperationFrame;
    if (key(request.affectiveScope) !== "outer-name" || key(request.affectiveMatrix) !== "tzin"
      || key(request.outerSubject) !== "3sg"
      || derivation?.selectedOption?.derivationLicenseId !== "cn-l25-252-huetzca-huetzqui-tia"
      || derivation.targetClass !== "C"
      || derivation.targetObjectRequests?.length !== 1
      || derivation.targetObjectRequests[0].objectKind !== "nonspecific-human"
      || getPersonalNameExactNncSlotFrame(result)?.slots?.predicate?.stem !== "tē-hue-tz-quī-tih-0") return "";
    // §56.2.1.a gives the name short i while its finite Source retains quī.
    return "tē-hue-tz-qui-tih-0";
  }

  function getDocumentedEagleSpeakerNamePredicate(result, request) {
    const source = result?.sourceFrame?.canonicalVncResult;
    const ancestry = source?.sourceAuthorizationFrame;
    if (key(request.affectiveScope) !== "outer-name" || key(request.affectiveMatrix) !== "tzin"
      || key(request.outerSubject) !== "2sg"
      || result?.operationFrame?.nominalizationKind !== "present-agentive"
      || targetObject.isClassicalNahuatlNominalConstructionResult?.(source) !== true
      || ancestry?.nominalEmbedSelections?.adverbRole !== "manner"
      || ancestry.lexicalFacts?.capturedEmbedResult?.sourceFrame?.stem !== "cuāuh"
      || ancestry.lexicalFacts?.capturedMatrixVncResult?.normalizedRequest?.sourceStem !== "tla-ht-o-ā"
      || getPersonalNameExactNncSlotFrame(result)?.slots?.predicate?.stem !== "cuāuh-tla-ht-o-a-0") return "";
    return "cuāuh-tla-ht-o-ā-0";
  }

  function resolvePersonalNameNncExactSource(request = {}) {
    const canonicalSourceResult = request?.canonicalSourceResult || null;
    if (isPersonalNameOpaqueQuotedInnerSourceFrame(canonicalSourceResult)) {
      return resolveOpaqueQuotedPersonalNameSource(request);
    }
    const rawField = getPersonalNameExactRawSourceField(request);
    const customaryFinalIAvailable = isExactCustomaryTakerNameSource(canonicalSourceResult);
    let blockReason = "";
    let sourceType = "";
    let sourceUnitKind = "";
    let slotFrame = null;
    let multipleClauseProjection = null;
    if (!hasPersonalNameExactSourceResultField(request)) {
      blockReason = "canonical-source-result-required";
    } else if (request.customaryFinalI !== undefined
      && (!customaryFinalIAvailable || !["preserve", "drop"].includes(request.customaryFinalI)
        || request.affectiveScope !== "outer-name" || request.affectiveMatrix !== "tzin")) {
      blockReason = "customary-final-i-choice-not-licensed";
    } else if (rawField) {
      blockReason =
        "canonical-source-result-and-raw-source-are-mutually-exclusive";
    } else if (
      targetObject.isClassicalNahuatlSupplementationFrame?.(
        canonicalSourceResult,
      ) === true
    ) {
      sourceType = "multiple-nnc";
      sourceUnitKind = "clause-unit-result";
      multipleClauseProjection = getPersonalNameExactSupplementation(
        canonicalSourceResult,
      );
      if (!multipleClauseProjection) {
        blockReason = "exact-multiple-clause-personal-name-projection-unavailable";
      }
    } else if ((multipleClauseProjection =
      getPersonalNameExactAdjectivalModification(canonicalSourceResult)
      || getPersonalNameExactAdverbialModification(canonicalSourceResult)
      || getPersonalNameExactDoubleDate(canonicalSourceResult)
      || getPersonalNameExactConjunction(canonicalSourceResult))) {
      sourceType = "multiple-nnc";
      sourceUnitKind = "clause-unit-result";
    } else if (isPersonalNameExactNncResult(canonicalSourceResult)) {
      sourceType = "nnc";
      sourceUnitKind = (
        typeof targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame
          === "function"
        && targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame(
          canonicalSourceResult,
        )
      ) ? "clause-result" : "nnc-result";
      slotFrame = getPersonalNameExactNncSlotFrame(canonicalSourceResult);
    } else if (isPersonalNameExactVncResult(canonicalSourceResult)) {
      sourceType = "vnc";
      sourceUnitKind = (
        typeof targetObject.isClassicalNahuatlVncSentenceResultFrame
          === "function"
        && targetObject.isClassicalNahuatlVncSentenceResultFrame(
          canonicalSourceResult,
        )
      ) ? "clause-result" : "vnc-result";
      slotFrame = getPersonalNameExactVncSlotFrame(canonicalSourceResult);
    } else {
      blockReason = "exact-owner-issued-vnc-nnc-or-clause-result-required";
    }
    if (!blockReason && !slotFrame && !multipleClauseProjection) {
      blockReason = "exact-source-result-typed-nuclear-slots-unavailable";
    }
    const compatibleSourceFamilyIds = !blockReason
      ? multipleClauseProjection
        ? [multipleClauseProjection.sourceFamily]
        : getPersonalNameExactSourceFamilyIds({
          result: canonicalSourceResult,
          sourceType,
          slotFrame,
        })
      : [];
    const selectedSourceFamily = key(request?.sourceFamily);
    if (
      !blockReason
      && selectedSourceFamily
      && !compatibleSourceFamilyIds.includes(selectedSourceFamily)
    ) {
      blockReason =
        "selected-personal-name-source-family-incompatible-with-exact-result";
    }
    const sourceFamily = !blockReason
      ? selectedSourceFamily
        || (compatibleSourceFamilyIds.includes("absolutive-state-nnc") ? "absolutive-state-nnc" : "")
        || (compatibleSourceFamilyIds.length === 1
          ? compatibleSourceFamilyIds[0]
          : "")
      : "";
    const innerClauseFrames = sourceFamily && multipleClauseProjection
      ? multipleClauseProjection.canonicalTypedSlotFrames.map((frame, index) => (
        buildPersonalNameExactInnerClause(
          sourceFamily, multipleClauseProjection.memberTypes[index], frame, true,
          sourceFamily === "adjectival-modification" && index === 1
            && frame.slots.predicate.stem === "ōzomah" ? "ozomah"
            : sourceFamily === "conjunctorless-personal-name-unit" && frame.slots.predicate.stem === "tloc-eh"
              ? "tloqu-eh-0" : "",
          multipleClauseProjection.omitSupportiveHeadI === true && index === 0,
          sourceFamily === "adverbial-modification" && index === 1 && frame.slots.predicate.stem === "temō",
          sourceFamily === "adverbial-modification" && index === 0 && frame.slots.predicate.stem === "pan",
        )
      )) : [];
    const nominalFacts = canonicalSourceResult?.sourceAuthorizationFrame?.lexicalFacts;
    const nominalSlots = slotFrame?.slots;
    const nominalStem = nominalSlots?.predicate?.stem;
    const nominalNumber = nominalSlots?.number?.num1;
    const embedStem = nominalFacts?.capturedEmbedResult?.sourceFrame?.stem;
    const matrixStem = nominalFacts?.capturedMatrixNncResult?.sourceFrame?.stem;
    const useSilentTruncatedNumber = sourceFamily === "absolutive-state-truncated-inner-number"
      && ["0", "Ø"].includes(nominalSlots?.subject?.pers1)
      && (
        nominalStem === "pāina-l" && canonicalSourceResult.operationFrame?.impersonalPatientiveFoundationFrame
          ?.canonicalImpersonalVncResult?.selectedNonactiveOptionId === "lō:pāina-lō"
        || nominalStem === "eh-ca" && nominalNumber === "tl"
          && targetObject.isClassicalNahuatlOrdinaryNncResult?.(canonicalSourceResult) === true
          && canonicalSourceResult.sourceFrame.stem === nominalStem
        || canonicalSourceResult.constructionKind === "compound-nnc"
          && targetObject.isClassicalNahuatlNominalConstructionResult?.(canonicalSourceResult) === true
          && (
            nominalStem === "ā-xā-yaca" && nominalNumber === "tl" && embedStem === "ā"
            || nominalStem === "tēn-tlīl" && nominalNumber === "li" && embedStem === "tēn"
            || nominalStem === "tiz-oc" && nominalNumber === "tli" && embedStem === "tiza" && matrixStem === "oc"
            || nominalStem === "cōā-cuē" && nominalNumber === "tl" && embedStem === "cōā" && matrixStem === "cuē"
          )
      );
    const lordFlowerTruncation = sourceFamily === "absolutive-state-truncated-inner-number"
      && canonicalSourceResult.constructionKind === "compound-nnc"
      && targetObject.isClassicalNahuatlNominalConstructionResult?.(canonicalSourceResult) === true
      && nominalStem === "tēuc-xō-chi" && embedStem === "tēuc" && matrixStem === "xō-chi";
    const innerClauseFrame = sourceFamily && !multipleClauseProjection
      ? buildPersonalNameExactInnerClause(
        sourceFamily,
        sourceType,
        slotFrame,
        sourceType === "nnc",
        lordFlowerTruncation ? "tēuc-xōch" : sourceFamily === "calendar-single-nucleus"
          && canonicalSourceResult.operationFrame?.calendarDateFrame?.embeddedNumeralStem === "mā-cu-ī-l"
          && slotFrame.slots.predicate.stem === "mā-cu-ī-l-xō-chi" ? "mā-cu-i-l-xō-chi"
          : customaryFinalIAvailable ? (request.customaryFinalI === "drop" ? "tla-cui-liā-n" : "tla-cui-liā-ni")
            : getDocumentedLaughNamePredicate(canonicalSourceResult, request)
              || getDocumentedEagleSpeakerNamePredicate(canonicalSourceResult, request)
              || (isPersonalNameExactOwnerGentilic(canonicalSourceResult) ? slotFrame.slots.predicate.stem + "-0" : ""),
        false, false, false,
        sourceFamily === "possessive-state-nnc"
          && targetObject.isClassicalNahuatlOrdinaryNncResult?.(canonicalSourceResult) === true
          && canonicalSourceResult.sourceFrame.stem === "tlāca"
          && canonicalSourceResult.operationFrame.subject === "1pl"
          && canonicalSourceResult.operationFrame.possessor === "3sg"
          && slotFrame.slots.number?.num1 === "hu" && slotFrame.slots.number?.num2 === "ān",
        useSilentTruncatedNumber,
      )
      : null;
    const sourceFrame = innerClauseFrame || innerClauseFrames.length
      ? buildPersonalNameNncSourceFrame({
        sourceFamily,
        clauses: multipleClauseProjection ? innerClauseFrames : [innerClauseFrame],
        modificationAmbiguity:
          request.modificationAmbiguity || "unambiguous",
        referentKind: request.referentKind || "person",
      })
      : null;
    if (!blockReason && sourceFamily && !sourceFrame) {
      blockReason =
        "exact-source-result-cannot-fill-selected-personal-name-family";
    }
    const requiredChoiceIds = !blockReason ? [
      ...(!sourceFamily ? ["source-family"] : []),
      ...(!normalizeOuterSubject(request.outerSubject)
        ? ["outer-subject"]
        : []),
    ] : [];
    const frame = freeze({
      kind: "classical-nahuatl-personal-name-exact-source-resolution",
      version: VERSION,
      authorizationStatus: blockReason ? "blocked" : "authorized",
      blockReason,
      readinessStatus: blockReason
        ? "blocked"
        : requiredChoiceIds.length
          ? "needs-choices"
          : "ready",
      canonicalSourceResult: blockReason
        && !canonicalSourceResult?.authorizationStatus
        ? null
        : canonicalSourceResult,
      canonicalTypedSlotFrame: blockReason ? null : slotFrame,
      ...(multipleClauseProjection && !blockReason ? {
        canonicalTypedSlotFrames: freeze(multipleClauseProjection.canonicalTypedSlotFrames),
        exactInnerSourceResults: freeze(multipleClauseProjection.exactInnerSourceResults),
        exactReferenceFrame: multipleClauseProjection.exactReferenceFrame,
        memberOrder: freeze(multipleClauseProjection.memberOrder),
        innerClauseFrames: freeze(innerClauseFrames),
      } : {}),
      sourceType,
      sourceUnitKind,
      compatibleSourceFamilyIds,
      selectedSourceFamily: sourceFamily,
      customaryFinalIAvailable: !blockReason && customaryFinalIAvailable,
      ...(!blockReason && customaryFinalIAvailable && request.customaryFinalI
        ? { customaryFinalI: request.customaryFinalI } : {}),
      requiredChoiceIds,
      innerClauseFrame: blockReason ? null : innerClauseFrame,
      sourceFrame: blockReason ? null : sourceFrame,
      exactSourceResultIdentityPreserved: !blockReason,
      callerSuppliedSourceStringsAccepted: false,
      typedFrameAuthority: true,
      callerSuppliedFormulaAuthority: false,
      callerSuppliedSurfaceAuthority: false,
    });
    issuedExactSourceResolutions.add(frame);
    if (frame.authorizationStatus === "authorized" && frame.sourceFrame) {
      exactSourceResolutionBySource.set(frame.sourceFrame, frame);
    }
    return frame;
  }

  function hasPersonalNameExactMultipleClauseCustody(frame) {
    const projection = getPersonalNameExactSupplementation(
      frame.canonicalSourceResult,
    ) || getPersonalNameExactAdjectivalModification(frame.canonicalSourceResult)
      || getPersonalNameExactAdverbialModification(frame.canonicalSourceResult)
      || getPersonalNameExactDoubleDate(frame.canonicalSourceResult)
      || getPersonalNameExactConjunction(frame.canonicalSourceResult);
    return Boolean(
      projection
      && frame.selectedSourceFamily === projection.sourceFamily
      && frame.canonicalTypedSlotFrame === null
      && frame.innerClauseFrame === null
      && frame.exactReferenceFrame === projection.exactReferenceFrame
      && ["canonicalTypedSlotFrames", "exactInnerSourceResults",
        "memberOrder", "innerClauseFrames"].every(field => (
        Array.isArray(frame[field])
        && Object.isFrozen(frame[field])
        && frame[field].length === 2
      ))
      && frame.exactInnerSourceResults.every((parent, index) => (
        parent === projection.exactInnerSourceResults[index]
        && frame.canonicalTypedSlotFrames[index]
          === projection.canonicalTypedSlotFrames[index]
        && frame.memberOrder[index] === projection.memberOrder[index]
        && isPersonalNameInnerClauseFrame(frame.innerClauseFrames[index])
      ))
      && isPersonalNameNncSourceFrame(frame.sourceFrame)
      && frame.sourceFrame.sourceFamily === projection.sourceFamily
      && frame.sourceFrame.clauses.length === 2
      && frame.sourceFrame.clauses.every((clause, index) => (
        clause === frame.innerClauseFrames[index]
      ))
    );
  }

  function isPersonalNameNncExactSourceResolution(frame = null) {
    return Boolean(
      issuedExactSourceResolutions.has(frame)
      && frame?.kind
        === "classical-nahuatl-personal-name-exact-source-resolution"
      && ["authorized", "blocked"].includes(frame.authorizationStatus)
      && frame.typedFrameAuthority === true
      && frame.callerSuppliedFormulaAuthority === false
      && frame.callerSuppliedSurfaceAuthority === false
      && (
        frame.authorizationStatus === "blocked"
          ? Boolean(frame.blockReason)
          : frame.exactSourceResultIdentityPreserved === true
            && Boolean(frame.canonicalSourceResult)
            && (frame.sourceType === "opaque-quoted-inner"
              ? isPersonalNameOpaqueQuotedInnerSourceFrame(frame.canonicalSourceResult)
                && frame.sourceFrame === frame.canonicalSourceResult
                && frame.selectedSourceFamily === "opaque-quoted-inner"
                && frame.canonicalTypedSlotFrame === null
                && frame.innerClauseFrame === null
              : frame.sourceType === "multiple-nnc"
              ? hasPersonalNameExactMultipleClauseCustody(frame)
              : Boolean(frame.canonicalTypedSlotFrame)
                && (
                  frame.selectedSourceFamily
                    ? isPersonalNameNncSourceFrame(frame.sourceFrame)
                      && isPersonalNameInnerClauseFrame(frame.innerClauseFrame)
                    : frame.sourceFrame === null
                      && frame.innerClauseFrame === null
                )
            )
      )
    );
  }

  function buildExactPersonalNameInnerAffective(sourceFrame, matrix) {
    const resolution = exactSourceResolutionBySource.get(sourceFrame);
    if (!resolution) return null; // Raw typed clauses declare their own inner analysis.
    const parent = resolution.canonicalSourceResult;
    if (!targetObject.isClassicalNahuatlOrdinaryNncResult?.(parent)) {
      return { blockReason: "personal-name-inner-affective-exact-source-adapter-required" };
    }
    const source = parent.sourceFrame;
    const operation = parent.operationFrame;
    // §32.3 owns the compound class and boundary. §56.2.2 subsequently
    // downgrades that complete NNC and may independently truncate its number.
    const result = targetObject.requestClassicalNominalConstructionResult?.({
      constructionKind: "affective-nnc",
      affectiveMatrix: matrix === "ton" ? "tōn" : matrix,
      subject: operation.subject,
      state: operation.state,
      possessor: operation.possessor,
      animacy: operation.referentialAnimacy,
      source: {
        embedStem: source.stem,
        embedClass: parent.typedSlotFrame.nounClass,
        embedSourceClass: source.sourceClass,
        embedConstituent: { kind: "ordinary-nnc", stem: source.stem, resultFrame: parent },
      },
    });
    if (!targetObject.isClassicalNahuatlNominalConstructionResult?.(result)
      || result.authorizationStatus !== "authorized") {
      return { blockReason: result?.blockReason || "personal-name-inner-affective-owner-unavailable" };
    }
    const clause = buildPersonalNameExactInnerClause(
      sourceFrame.sourceFamily, "nnc", result.canonicalResult?.nncSlotFrame, true,
    );
    return clause ? { result, clause, blockReason: "" }
      : { blockReason: "personal-name-inner-affective-canonical-slots-required" };
  }

  function isDepartedLordNameSource(source) {
    const resolution = exactSourceResolutionBySource.get(source);
    return resolution?.selectedSourceFamily === "adjectival-modification"
      && resolution.canonicalTypedSlotFrames.map(frame => frame.slots.predicate.stem).join("|") === "tēuc|ē-hua-0";
  }

  function getPersonalNameAffectiveScopes(source) {
    if (isPersonalNameOpaqueQuotedInnerSourceFrame(source)) return ["none"];
    return ["none", ...(["absolutive-state-nnc", "absolutive-state-truncated-inner-number", "possessive-state-nnc"].includes(source.sourceFamily) ? ["inner-source"] : []), "outer-name",
      ...(["preterit-agentive", "preterit-as-present-agentive"].includes(source.sourceFamily) || isDepartedLordNameSource(source) ? ["general-use-agentive"] : [])];
  }
  function nameChoice(request, choiceId, values, effectiveValue, extra={}) {
    const authoredValue=request[choiceId], selectedValue=authoredValue===undefined||authoredValue===""?effectiveValue:authoredValue;
    return {choiceId,inputKind:"enum",requestPath:[choiceId],authoredValue,selectedValue,effectiveValue,applicable:true,
      editable:values.length>1||!values.includes(selectedValue),options:values.map(optionId=>({optionId,availabilityStatus:"available"})),...extra};
  }
  function buildPersonalNameNncOperationFrame(
    sourceFrame = null,
    selections = {},
  ) {
    if (!issuedSources.has(sourceFrame)) return null;
    const allowedFields = new Set(["affectiveScope", "affectiveMatrix"]);
    if (
      !selections
      || typeof selections !== "object"
      || Array.isArray(selections)
      || Object.keys(selections).some(field => !allowedFields.has(field))
    ) return null;
    const affectiveScope = normalizePersonalNameNncEnum(
      selections.affectiveScope || "none",
      ["none", "inner-source", "outer-name", "general-use-agentive"],
      "",
    );
    const affectiveMatrix = normalizePersonalNameNncEnum(
      selections.affectiveMatrix || "none",
      ["none", "tzin", "tz", "ton"],
      "",
    );
    const departedLordHonorific = affectiveScope === "general-use-agentive" && isDepartedLordNameSource(sourceFrame);
    if (
      !affectiveScope
      || (departedLordHonorific && affectiveMatrix !== "tzin")
      || !affectiveMatrix
      || (isPersonalNameOpaqueQuotedInnerSourceFrame(sourceFrame)
        && (affectiveScope !== "none" || affectiveMatrix !== "none"))
      || ((affectiveScope === "none") !== (affectiveMatrix === "none"))
      || !getPersonalNameAffectiveScopes(sourceFrame).includes(affectiveScope)
    ) return null;
    const innerAffective = affectiveScope === "inner-source"
      ? buildExactPersonalNameInnerAffective(sourceFrame, affectiveMatrix) : null;
    const outerAffectiveZeroClauseIndexes = affectiveScope === "outer-name"
      ? (
        [
          "absolutive-state-nnc",
          "absolutive-state-truncated-inner-number",
        ].includes(sourceFrame.sourceFamily)
          ? [0]
          : sourceFrame.sourceFamily === "adjectival-modification"
            ? [sourceFrame.clauses.length - 1]
            : []
      )
      : [];
    const frame = freeze({
      kind: "classical-nahuatl-personal-name-operation-frame",
      version: VERSION,
      operationId: "downgrade-complete-statement-to-personal-name-predicate",
      sourceFrame,
      canonicalInnerAffectiveResult: innerAffective?.result || null,
      canonicalInnerAffectiveClause: innerAffective?.clause || null,
      innerAffectiveBlockReason: innerAffective?.blockReason || "",
      sourceFamily: sourceFrame.sourceFamily,
      affectiveScope,
      affectiveMatrix,
      departedLordHonorific,
      innerNumberAdjustment:
        outerAffectiveZeroClauseIndexes.length
          ? "outer-affective-forced-zero"
          : "none",
      innerNumberAdjustmentClauseIndexes:
        freeze(outerAffectiveZeroClauseIndexes),
      gcdStages: GCD_STAGES,
      typedFrameAuthority: true,
      callerSuppliedFormulaAuthority: false,
      callerSuppliedSurfaceAuthority: false,
    });
    issuedOperations.add(frame);
    return frame;
  }

  function makeBlockedPersonalNameResult(blockReason = "") {
    return freeze({
      kind: "classical-nahuatl-personal-name-result",
      version: VERSION,
      authorizationStatus: "blocked",
      blockReason,
      formulaRealization: "",
      surfaceRealization: "",
      formulaProjection: null,
      writtenProjection: null,
      formulaDerivedFromWritten: false,
      writtenDerivedFromFormula: false,
      typedFrameAuthority: true,
      callerSuppliedFormulaAuthority: false,
      callerSuppliedSurfaceAuthority: false,
    });
  }

  function buildPersonalNameFormulaProjection(
    operationFrame,
    subject,
    formulaSubject,
    exactSourceResolution,
  ) {
    const source = operationFrame.sourceFrame;
    if (isPersonalNameOpaqueQuotedInnerSourceFrame(source)) {
      const innerFormula = `⟦${source.quotedCitation}⟧`;
      const result = `#${formulaSubject[0]}-${formulaSubject[1]}(${innerFormula})Ø-Ø#`;
      return freeze({
        kind: "classical-nahuatl-personal-name-formula-projection", version: VERSION,
        sourceKind: "opaque-quoted-personal-name-source", outerSubject: subject,
        innerAnalysisClaimed: false, quotedCitation: source.quotedCitation,
        clauseProjections: freeze([freeze({innerFormula, result})]),
        coordinateFormulas: freeze([result]), result,
        derivedFromWrittenProjection: false,
      });
    }
    const outerMatrix = operationFrame.affectiveScope === "outer-name"
      ? `+${operationFrame.affectiveMatrix}`
      : "";
    const exactNominalSource = exactSourceResolution?.canonicalSourceResult;
    const exactSlots = exactSourceResolution?.canonicalTypedSlotFrame?.slots;
    const exactCompound = exactNominalSource?.sourceAuthorizationFrame?.lexicalFacts;
    const exactEmbed = exactCompound?.capturedEmbedResult?.sourceFrame?.stem;
    const exactMatrix = exactCompound?.capturedMatrixNncResult?.sourceFrame?.stem;
    const documentarySilentNumber = operationFrame.affectiveScope === "outer-name"
      && (
        targetObject.isClassicalNahuatlOrdinaryNncResult?.(exactNominalSource) === true
          && exactNominalSource.sourceFrame.stem === "chām-pō-ch"
          && exactNominalSource.sourceFrame.sourceClass === "tli-1"
          && exactNominalSource.operationFrame.state === "absolutive"
          && exactNominalSource.operationFrame.subject === "3common"
        || targetObject.isClassicalNahuatlNominalConstructionResult?.(exactNominalSource) === true
          && exactNominalSource.constructionKind === "compound-nnc"
          && ["0", "Ø"].includes(exactSlots?.subject?.pers1)
          && (exactEmbed === "ītz" && exactMatrix === "cuāuh"
            || exactEmbed === "īx" && exactMatrix === "tlīl")
      );
    const projectClause = (clause, clauseIndex) => {
      const slots = (operationFrame.canonicalInnerAffectiveClause || clause).slots;
      const applyGeneralUseAgentive = operationFrame.affectiveScope === "general-use-agentive"
        && (!operationFrame.departedLordHonorific || clauseIndex === 1);
      const predicateMorphs = applyGeneralUseAgentive
        ? [...slots.predicate.morphs, "cā", operationFrame.affectiveMatrix]
        : operationFrame.affectiveScope === "inner-source"
          && !operationFrame.canonicalInnerAffectiveClause
          ? [...slots.predicate.morphs, operationFrame.affectiveMatrix]
        : slots.predicate.morphs;
      const number = applyGeneralUseAgentive
        || operationFrame.innerNumberAdjustmentClauseIndexes.includes(
          clauseIndex,
        )
        ? { prefix: documentarySilentNumber ? "⎕" : "Ø", suffix: "Ø" }
        : slots.innerNumber;
      const innerFormula = [
        slots.innerSubject.prefix,
        slots.innerSubject.connector,
        ...predicateMorphs,
        number.prefix,
        number.suffix,
      ].join("-");
      return freeze({
        innerFormula,
        result:
          `#${formulaSubject[0]}-${formulaSubject[1]}(${innerFormula}${outerMatrix})Ø-Ø#`,
      });
    };
    const clauseProjections = source.clauses.map(projectClause);
    const coordinateFormulas = source.sourceUnitKind === "conjunction"
      ? clauseProjections.map(projection => projection.result)
      : [
        `#${formulaSubject[0]}-${formulaSubject[1]}(${
          clauseProjections.map(projection => projection.innerFormula).join("+")
        }${outerMatrix})Ø-Ø#`,
      ];
    return freeze({
      kind: "classical-nahuatl-personal-name-formula-projection",
      version: VERSION,
      sourceKind: "typed-personal-name-slots",
      outerSubject: subject,
      clauseProjections,
      coordinateFormulas,
      result: coordinateFormulas.join(" "),
      derivedFromWrittenProjection: false,
    });
  }

  function buildPersonalNameDiagrammaticProjection(
    operationFrame,
    formulaSubject,
    formulaProjection,
  ) {
    if (
      !issuedOperations.has(operationFrame)
      || formulaProjection?.kind
        !== "classical-nahuatl-personal-name-formula-projection"
      || !Array.isArray(formulaProjection.clauseProjections)
      || formulaProjection.clauseProjections.length === 0
    ) return null;
    const source = operationFrame.sourceFrame;
    const outerMatrix = operationFrame.affectiveScope === "outer-name"
      ? `+${operationFrame.affectiveMatrix}`
      : "";
    const coordinatePredicateFormulas = source.sourceUnitKind === "conjunction"
      ? formulaProjection.clauseProjections.map(
        projection => `${projection.innerFormula}${outerMatrix}`,
      )
      : [
        `${formulaProjection.clauseProjections
          .map(projection => projection.innerFormula)
          .join("+")}${outerMatrix}`,
      ];
    const multipleCoordinates = coordinatePredicateFormulas.length > 1;
    const rows = coordinatePredicateFormulas.flatMap(
      (predicateFormula, index) => [
        freeze({
          role: multipleCoordinates ? `Subject ${index + 1}` : "Subject",
          expression:
            `#${formulaSubject[0]}-${formulaSubject[1]}( ... )Ø-Ø#`,
          hierarchyLevel: 3,
          discontinuousConstituent: true,
        }),
        freeze({
          role: multipleCoordinates
            ? `Personal-name predicate ${index + 1}`
            : "Personal-name predicate",
          expression: `(${predicateFormula})`,
          hierarchyLevel: 2,
          foundation: source.sourceFamily,
        }),
      ],
    );
    const generalRows = coordinatePredicateFormulas.flatMap((_, index) => [
      freeze({
        role: multipleCoordinates ? `Subject ${index + 1}` : "Subject",
        expression: "#pers¹-pers²( ... )Ø-Ø#",
        hierarchyLevel: 3,
        discontinuousConstituent: true,
      }),
      freeze({
        role: multipleCoordinates
          ? `Personal-name predicate ${index + 1}`
          : "Personal-name predicate",
        expression: "(STATEMENT)",
        hierarchyLevel: 2,
        foundation: "typed personal-name source",
      }),
    ]);
    const genericCoordinateFormula = "#pers¹-pers²(STATEMENT)Ø-Ø#";
    const projection = freeze({
      kind: "classical-nahuatl-personal-name-diagrammatic-projection",
      version: VERSION,
      authorizationStatus: "authorized",
      blockReason: "",
      projectionAuthority: "typed-personal-name-slots",
      formulaStringAuthority: false,
      linearFormula: formulaProjection.result,
      generalLinearFormula: coordinatePredicateFormulas
        .map(() => genericCoordinateFormula)
        .join(" "),
      rows,
      generalRows,
      hierarchy: freeze(["statement", "personal-name predicate", "NNC"]),
      sourceUnitKind: source.sourceUnitKind,
      sourceFamily: source.sourceFamily,
    });
    issuedDiagrammaticProjections.add(projection);
    return projection;
  }

  function isPersonalNameDiagrammaticProjection(frame = null) {
    return Boolean(
      issuedDiagrammaticProjections.has(frame)
      && frame?.kind
        === "classical-nahuatl-personal-name-diagrammatic-projection"
      && frame.authorizationStatus === "authorized"
      && frame.projectionAuthority === "typed-personal-name-slots"
      && frame.formulaStringAuthority === false
      && Array.isArray(frame.rows)
      && frame.rows.length > 0
    );
  }

  function buildPersonalNameWrittenProjection(operationFrame, subject, exactSourceResolution) {
    const source = operationFrame.sourceFrame;
    if (isPersonalNameOpaqueQuotedInnerSourceFrame(source)) {
      return freeze({
        kind: "classical-nahuatl-personal-name-written-projection", version: VERSION,
        sourceKind: "opaque-quoted-personal-name-source", outerSubject: subject,
        innerAnalysisClaimed: false, quotedCitation: source.quotedCitation,
        clauseProjections: freeze([freeze({result: source.quotedCitation})]),
        coordinateSurfaces: freeze([source.quotedCitation]), result: source.quotedCitation,
        derivedFromFormulaProjection: false,
      });
    }
    const outerMatrix = operationFrame.affectiveScope === "outer-name"
      ? realizeClassicalMorph(operationFrame.affectiveMatrix)
      : "";
    const exactLordFrowner = exactSourceResolution?.selectedSourceFamily === "present-agentive"
      && isExactLordFrownerNameSource(exactSourceResolution.canonicalSourceResult);
    const exactCoyoteDisguise = exactSourceResolution?.selectedSourceFamily === "subject-supplementation"
      && exactSourceResolution.canonicalTypedSlotFrames.map(frame => frame.slots.predicate.stem).join("|")
        === "coy-ō|nāhua-l";
    const projectClause = (clause, clauseIndex) => {
      const slots = (operationFrame.canonicalInnerAffectiveClause || clause).slots;
      const applyGeneralUseAgentive = operationFrame.affectiveScope === "general-use-agentive"
        && (!operationFrame.departedLordHonorific || clauseIndex === 1);
      const predicateMorphs = applyGeneralUseAgentive
        ? [...slots.predicate.morphs, "cā", operationFrame.affectiveMatrix]
        : operationFrame.affectiveScope === "inner-source"
          && !operationFrame.canonicalInnerAffectiveClause
          ? [...slots.predicate.morphs, operationFrame.affectiveMatrix]
        : slots.predicate.morphs;
      const number = applyGeneralUseAgentive
        || operationFrame.innerNumberAdjustmentClauseIndexes.includes(
          clauseIndex,
        )
        ? { prefix: "Ø", suffix: "Ø" }
        : slots.innerNumber;
      return freeze({
        result: clauseSurfaceFromSlots({
          subjectPrefix: slots.innerSubject.prefix,
          subjectConnector: slots.innerSubject.connector,
          predicateMorphs: exactCoyoteDisguise && clauseIndex === 1
            ? predicateMorphs.map(morph => morph === "nāhua" ? "nāhuā" : morph)
            : exactLordFrowner && predicateMorphs[0] === "m" && predicateMorphs[1] === "o"
              ? ["m", "ō", ...predicateMorphs.slice(2)]
              : predicateMorphs,
          numberPrefix: number.prefix,
          numberSuffix: number.suffix,
        }),
      });
    };
    const clauseProjections = source.clauses.map(projectClause);
    const coordinateSurfaces = source.sourceUnitKind === "conjunction"
      ? clauseProjections.map(projection => (
        `${outerSubjectSurface(subject, projection.result)}${
          personalNameQuotedSurface(projection.result)
        }${outerMatrix}`
      ))
      : [(() => {
        const exactMixedModification = exactSourceResolution?.selectedSourceFamily
          === "adjectival-modification"
          && exactSourceResolution.sourceType === "multiple-nnc";
        const graceName = source.sourceFamily === "adverbial-modification"
          && exactSourceResolution?.canonicalTypedSlotFrames?.[0]?.slots?.predicate?.stem === "pal";
        const innerSurface = graceName ? clauseProjections.map(projection => projection.result).join("-")
          : ["possessor-supplementation", "subject-supplementation", "adverbial-modification"].includes(source.sourceFamily)
          || exactMixedModification
          || exactSourceResolution?.selectedSourceFamily === "calendar-double-nucleus"
          ? clauseProjections.map(projection => (
            personalNameQuotedSurface(projection.result)
          )).join("-")
          : personalNameQuotedSurface(clauseProjections
            .map(projection => projection.result)
            .join("-"));
        return `${outerSubjectSurface(subject, innerSurface)}${
          innerSurface
        }${outerMatrix}`;
      })()];
    return freeze({
      kind: "classical-nahuatl-personal-name-written-projection",
      version: VERSION,
      sourceKind: "typed-personal-name-slots",
      outerSubject: subject,
      clauseProjections,
      coordinateSurfaces,
      result: coordinateSurfaces.join(
        source.sourceUnitKind === "conjunction" ? " " : "",
      ),
      derivedFromFormulaProjection: false,
    });
  }

  function realizePersonalNameNncCoordinate(
    operationFrame = null,
    outerSubject = "",
    exactSourceResolution = null,
  ) {
    const subject = normalizeOuterSubject(outerSubject, operationFrame?.sourceFrame);
    if (!issuedOperations.has(operationFrame) || !subject) {
      return makeBlockedPersonalNameResult(
        !subject ? "outer-subject-required" : "issued-operation-required",
      );
    }
    if (operationFrame.innerAffectiveBlockReason) {
      return makeBlockedPersonalNameResult(operationFrame.innerAffectiveBlockReason);
    }
    const source = operationFrame.sourceFrame;
    if (isPersonalNameOpaqueQuotedInnerSourceFrame(source)
      && subject !== source.citationOuterSubject) {
      return makeBlockedPersonalNameResult("opaque-quoted-inner-selected-outer-subject-only");
    }
    const formulaSubject = outerSubjectFormula(subject === "3common" ? "3sg" : subject);
    const formulaProjection =
      buildPersonalNameFormulaProjection(
        operationFrame,
        subject,
        formulaSubject,
        exactSourceResolution,
      );
    const writtenProjection =
      buildPersonalNameWrittenProjection(operationFrame, subject, exactSourceResolution);
    const diagrammaticProjection = buildPersonalNameDiagrammaticProjection(
      operationFrame,
      formulaSubject,
      formulaProjection,
    );
    const coordinateParts = freeze(
      formulaProjection.coordinateFormulas.map((formula, index) => freeze({
        formula,
        surface: writtenProjection.coordinateSurfaces[index] || "",
      })),
    );
    const result = freeze({
      kind: "classical-nahuatl-personal-name-result",
      version: VERSION,
      authorizationStatus: "authorized",
      blockReason: "",
      operationId: operationFrame.operationId,
      sourceFamily: source.sourceFamily,
      sourceUnitKind: source.sourceUnitKind,
      affectiveScope: operationFrame.affectiveScope,
      affectiveMatrix: operationFrame.affectiveMatrix,
      ...(exactSourceResolution?.customaryFinalI
        ? { customaryFinalI: exactSourceResolution.customaryFinalI } : {}),
      innerNumberAdjustment: operationFrame.innerNumberAdjustment,
      innerNumberAdjustmentClauseIndexes:
        operationFrame.innerNumberAdjustmentClauseIndexes,
      outerSubject: subject,
      ...(source.referenceKind === "quoted-designation" ? {
        outerParticipantFrame: source.citationOuterParticipantFrame,
      } : {}),
      outerNumberDyad: FIXED_OUTER_NUMBER_DYAD,
      innerSubjectBarrier: true,
      quotedPredicate: true,
      formulaRealization: formulaProjection.result,
      surfaceRealization: writtenProjection.result,
      formulaProjection,
      writtenProjection,
      diagrammaticProjection,
      formulaDerivedFromWritten: false,
      writtenDerivedFromFormula: false,
      coordinateParts,
      sourceInputMode: exactSourceResolution
        ? isPersonalNameOpaqueQuotedInnerSourceFrame(source)
          ? "exact-owner-issued-opaque-quoted-inner-source"
          : "exact-owner-issued-vnc-nnc-or-clause-result"
        : "typed-personal-name-source-frame",
      exactSourceResolution,
      canonicalSourceResult:
        exactSourceResolution?.canonicalSourceResult || null,
      canonicalTypedSlotFrame:
        exactSourceResolution?.canonicalTypedSlotFrame || null,
      exactSourceResultIdentityPreserved: Boolean(exactSourceResolution),
      typedSlotFrame: freeze({
        outerSubject: { person: subject, formulaPrefix: formulaSubject[0], connector: formulaSubject[1],
          ...(source.referenceKind === "quoted-designation" ? {participantFrame: source.citationOuterParticipantFrame} : {}) },
        downgradedSource: source,
        grammarOperation: operationFrame,
        outerNumber: FIXED_OUTER_NUMBER_DYAD,
      }),
      leastCommonMultiple: buildPersonalNameSelectedLcmProjection({
        "affective-scope": {
          selectedValue: operationFrame.affectiveScope,
          ownerSourcePath: "typedSlotFrame.grammarOperation.affectiveScope",
        },
        "affective-matrix": {
          selectedValue: operationFrame.affectiveMatrix,
          ownerSourcePath: "typedSlotFrame.grammarOperation.affectiveMatrix",
        },
        "outer-subject": {
          selectedValue: subject,
          ownerSourcePath: "typedSlotFrame.outerSubject.person",
        },
        "outer-number": {
          selectedValue:
            FIXED_OUTER_NUMBER_DYAD.prefix === "Ø"
            && FIXED_OUTER_NUMBER_DYAD.suffix === "Ø"
              ? "zero-zero"
              : "",
          ownerSourcePath: "typedSlotFrame.outerNumber",
        },
        "translation-register": {
          selectedValue:
            "strict-called-quoted-clause",
          ownerSourcePath: "quotedPredicate",
        },
        "conjunction-analysis": {
          selectedValue: source.sourceUnitKind === "conjunction"
            ? "two-tier-conjoined-name-unit"
            : "",
          ownerSourcePath: "typedSlotFrame.downgradedSource.sourceUnitKind",
        },
      }),
      typedFrameAuthority: true,
      callerSuppliedFormulaAuthority: false,
      callerSuppliedSurfaceAuthority: false,
    });
    issuedResults.add(result);
    return result;
  }

  function isPersonalNameNncResult(frame = null) {
    const exactSourceIdentityValid = ![
      "exact-owner-issued-vnc-nnc-or-clause-result",
      "exact-owner-issued-opaque-quoted-inner-source",
    ].includes(frame?.sourceInputMode)
      || Boolean(
        isPersonalNameNncExactSourceResolution(
          frame.exactSourceResolution,
        )
        && frame.exactSourceResolution.authorizationStatus === "authorized"
        && frame.exactSourceResolution.sourceFrame
          === frame.typedSlotFrame?.downgradedSource
        && frame.canonicalSourceResult
          === frame.exactSourceResolution.canonicalSourceResult
        && frame.canonicalTypedSlotFrame
          === frame.exactSourceResolution.canonicalTypedSlotFrame
        && frame.exactSourceResultIdentityPreserved === true
      );
    return Boolean(
      issuedResults.has(frame)
      && frame?.kind === "classical-nahuatl-personal-name-result"
      && frame.authorizationStatus === "authorized"
      && (frame.typedSlotFrame?.downgradedSource?.referenceKind !== "quoted-designation" || (
        isPersonalNameOpaqueQuotedInnerSourceFrame(frame.typedSlotFrame.downgradedSource)
        && frame.outerSubject === "3common"
        && frame.outerParticipantFrame === frame.typedSlotFrame.downgradedSource.citationOuterParticipantFrame
        && frame.typedSlotFrame.outerSubject.participantFrame === frame.outerParticipantFrame))
      && hasValidPersonalNameSelectedLcmProjection(frame)
      && isPersonalNameDiagrammaticProjection(
        frame.diagrammaticProjection,
      )
      && frame.diagrammaticProjection.linearFormula
        === frame.formulaRealization
      && exactSourceIdentityValid
    );
  }

  function evaluatePersonalNameNncInternal(request = {}) {
    const exactSourceRequested = hasPersonalNameExactSourceResultField(
      request,
    );
    const exactSourceResolution = exactSourceRequested
      ? resolvePersonalNameNncExactSource(request)
      : null;
    const allowedRequest = {
      sourceFrame: exactSourceRequested
        ? exactSourceResolution?.sourceFrame
        : request?.sourceFrame,
      ...(exactSourceRequested ? {
        canonicalSourceResult: request?.canonicalSourceResult,
        sourceFamily: request?.sourceFamily,
        modificationAmbiguity: request?.modificationAmbiguity,
        referentKind: request?.referentKind,
      } : {}),
      outerSubject: request?.outerSubject,
      affectiveScope: request?.affectiveScope,
      affectiveMatrix: request?.affectiveMatrix,
      customaryFinalI: request?.customaryFinalI,
      outputKind: request?.outputKind,
    };
    const extras = Object.fromEntries(Object.entries(request || {}).filter(([field]) => !Object.hasOwn(allowedRequest, field)));
    const hostilePath = findHostileAuthorityPath(extras);
    const unsupportedField = Object.keys(extras)[0] || "";
    if (hostilePath || unsupportedField) {
      return makeBlockedPersonalNameResult(
        hostilePath
          ? `caller-authority-rejected:${hostilePath}`
          : `unsupported-request-field:request.${unsupportedField}`,
      );
    }
    if (!exactSourceRequested && request.customaryFinalI !== undefined) {
      return makeBlockedPersonalNameResult("customary-final-i-choice-not-licensed");
    }
    if (
      exactSourceResolution
      && exactSourceResolution.authorizationStatus !== "authorized"
    ) {
      return makeBlockedPersonalNameResult(
        exactSourceResolution.blockReason,
      );
    }
    if (
      exactSourceResolution
      && exactSourceResolution.requiredChoiceIds.includes("source-family")
    ) {
      return makeBlockedPersonalNameResult(
        "personal-name-exact-source-choice-required:source-family",
      );
    }
    const operation = buildPersonalNameNncOperationFrame(
      allowedRequest.sourceFrame,
      {
        affectiveScope: allowedRequest.affectiveScope,
        affectiveMatrix: allowedRequest.affectiveMatrix,
      },
    );
    return realizePersonalNameNncCoordinate(
      operation,
      allowedRequest.outerSubject,
      exactSourceResolution,
    );
  }

  function evaluatePersonalNameNnc(request = {}) {
    const result=evaluatePersonalNameNncInternal(request);
    const resolution=hasPersonalNameExactSourceResultField(request)?resolvePersonalNameNncExactSource(request):null;
    const source=resolution?.sourceFrame||request.sourceFrame;
    if(!issuedSources.has(source)||resolution?.authorizationStatus === "blocked"||result.blockReason?.startsWith("unsupported-request-field:")||result.blockReason?.startsWith("caller-authority-rejected:"))return result;
    const scope=request.affectiveScope||"none", matrix=request.affectiveMatrix||"none";
    const fields={outerSubject:nameChoice(request,"outerSubject",isPersonalNameOpaqueQuotedInnerSourceFrame(source)?[source.citationOuterSubject]:["1sg","2sg","3sg"],result.outerSubject),
      affectiveScope:nameChoice(request,"affectiveScope",getPersonalNameAffectiveScopes(source),scope),
      affectiveMatrix:nameChoice(request,"affectiveMatrix",isPersonalNameOpaqueQuotedInnerSourceFrame(source)?["none"]:scope==="none"?["none"]:scope==="general-use-agentive" && isDepartedLordNameSource(source)?["tzin"]:["tzin","tz","ton"],matrix)};
    if (resolution?.customaryFinalIAvailable && scope === "outer-name" && matrix === "tzin") {
      fields.customaryFinalI = nameChoice(request, "customaryFinalI", ["preserve", "drop"],
        request.customaryFinalI || "preserve");
    }
    // A scope correction carries its required paired matrix explicitly.
    fields.affectiveScope.options=fields.affectiveScope.options.map(option=>({...option,writeRequestValues:[{path:["affectiveMatrix"],value:option.optionId==="none"?"none":matrix==="none"?"tzin":matrix}]}));
    const frame=freeze({...result,choiceOptionProjection:fields});
    issuedNameDecisions.add(frame);if(result.authorizationStatus==="authorized")issuedResults.add(frame);return frame;
  }
  function isPersonalNameOwnerDecision(frame) { return issuedNameDecisions.has(frame); }
  function preparePersonalNameNncParadigmPlan(request = {}) {
    const sourceFrame = request?.sourceFrame || null;
    const affectiveScope = request?.affectiveScope;
    const affectiveMatrix = request?.affectiveMatrix;
    const extras = Object.fromEntries(
      Object.entries(request || {}).filter(
        ([field]) => ![
          "sourceFrame",
          "affectiveScope",
          "affectiveMatrix",
        ].includes(field),
      ),
    );
    const hostilePath = findHostileAuthorityPath(extras, "request");
    const unsupportedField = Object.keys(extras)[0] || "";
    const selectedOpaqueSource = isPersonalNameOpaqueQuotedInnerSourceFrame(sourceFrame);
    const operationFrame = buildPersonalNameNncOperationFrame(
      sourceFrame,
      { affectiveScope, affectiveMatrix },
    );
    const plan = freeze({
      kind: "classical-nahuatl-personal-name-paradigm-plan",
      version: VERSION,
      authorizationStatus:
        operationFrame && !operationFrame.innerAffectiveBlockReason
          && !selectedOpaqueSource && !hostilePath && !unsupportedField
          ? "authorized"
          : "blocked",
      blockReason: hostilePath
        ? `caller-authority-rejected:${hostilePath}`
        : unsupportedField
          ? `unsupported-request-field:request.${unsupportedField}`
        : selectedOpaqueSource
          ? "opaque-quoted-inner-paradigm-unclaimed"
        : operationFrame
          ? operationFrame.innerAffectiveBlockReason || ""
          : "issued-source-required",
      operationFrame:
        hostilePath || unsupportedField ? null : operationFrame,
      coordinates: freeze(selectedOpaqueSource ? []
        : ["1sg", "2sg", "3sg"].map(outerSubject => ({ outerSubject }))),
      preparedOnce: true,
      typedFrameAuthority: true,
    });
    issuedPlans.add(plan);
    return plan;
  }
  function isPersonalNameNncParadigmPlan(plan = null) {
    return Boolean(
      issuedPlans.has(plan)
      && plan?.kind
        === "classical-nahuatl-personal-name-paradigm-plan"
      && plan.authorizationStatus === "authorized"
      && issuedOperations.has(plan.operationFrame)
      && issuedSources.has(plan.operationFrame.sourceFrame)
      && Array.isArray(plan.coordinates)
      && plan.coordinates.length === 3
      && plan.coordinates.every(
        coordinate => Boolean(normalizeOuterSubject(coordinate?.outerSubject)),
      )
      && plan.preparedOnce === true
      && plan.typedFrameAuthority === true
      && Object.isFrozen(plan)
    );
  }
  function projectPersonalNameNncParadigmCoordinates(plan = null, coordinates = []) {
    if (!issuedPlans.has(plan) || plan.authorizationStatus !== "authorized") return freeze([]);
    const requested = Array.isArray(coordinates) && coordinates.length ? coordinates : plan.coordinates;
    return freeze(requested.map(coordinate => {
      const extras = Object.fromEntries(
        Object.entries(coordinate || {}).filter(
          ([field]) => field !== "outerSubject",
        ),
      );
      const hostilePath = findHostileAuthorityPath(extras, "coordinate");
      const unsupportedField = Object.keys(extras)[0] || "";
      return hostilePath || unsupportedField
        ? makeBlockedPersonalNameResult(
          hostilePath
            ? `caller-authority-rejected:${hostilePath}`
            : `unsupported-coordinate-field:coordinate.${unsupportedField}`,
        )
        : realizePersonalNameNncCoordinate(
          plan.operationFrame,
          coordinate?.outerSubject,
        );
    }));
  }

  function evaluatePersonalNameSentenceOperationInternal({ personalNameResult = null, operation = "", contextUnits = [], locativeMatrix = "", ordinaryNncSubject = "" } = {}) {
    const spec = SENTENCE_OPERATION_BY_ID.get(key(operation));
    const blockReason=getPersonalNameSentenceOperationBlockReason(personalNameResult,spec,locativeMatrix);
    if(blockReason)return freeze({kind:"classical-nahuatl-personal-name-sentence-operation",version:VERSION,authorizationStatus:"blocked",blockReason,typedFrameAuthority:true,callerSuppliedFormulaAuthority:false,callerSuppliedSurfaceAuthority:false});
    const sourceFrame=personalNameResult.typedSlotFrame.downgradedSource;
    const sentenceResult = freeze({
      kind: "classical-nahuatl-personal-name-sentence-operation",
      version: VERSION,
      authorizationStatus: "authorized",
      blockReason: "",
      operation: spec.id,
      section: spec.section,
      outputKind: spec.outputKind,
      personalNameResult,
      contextUnits: freeze(Array.isArray(contextUnits) ? contextUnits : []),
      locativeMatrix: normalizeMorph(locativeMatrix),
      ordinaryNncSubject: key(ordinaryNncSubject),
      permitsPluralOrdinaryNncSubject: spec.id === "god-name-to-normal-nnc",
      personalNameShellRetained: !spec.id.startsWith("god-name-"),
      leastCommonMultiple: buildPersonalNameSelectedLcmProjection({
        "adjunctor-scope": {
          selectedValue: ({
            "adjunctor-before-each-conjunct": "each-conjunct",
            "adjunctor-before-whole-unit": "whole-unit",
            "adjunctor-absent": "absent",
          })[spec.id] || "",
          ownerSourcePath: "operation",
        },
        "god-name-reranking": {
          selectedValue: spec.id === "god-name-to-normal-nnc"
            ? "normal-nnc-with-plural-rights"
            : spec.id === "god-name-to-place-name-embed"
              ? "place-name-embed"
              : "personal-name",
          ownerSourcePath: spec.id.startsWith("god-name-")
            ? "operation"
            : "personalNameShellRetained",
        },
      }),
      typedFrameAuthority: true,
      callerSuppliedFormulaAuthority: false,
      callerSuppliedSurfaceAuthority: false,
    });
    issuedSentenceResults.add(sentenceResult);
    return sentenceResult;
  }

  function getPersonalNameSentenceOperationBlockReason(parent,spec,locativeMatrix="", requireMatrix=true) {
    if(!issuedResults.has(parent)||parent.authorizationStatus!=="authorized")return "issued-personal-name-result-required";
    if(!spec)return "sentence-operation-unrecognized";
    const source=parent.typedSlotFrame.downgradedSource;
    if(isPersonalNameOpaqueQuotedInnerSourceFrame(source)&&spec.id!=="sentence-name-use")return "opaque-quoted-inner-sentence-operation-unclaimed";
    if(spec.id.startsWith("god-name-")&&source.referentKind!=="god")return "god-name-source-required";
    if(requireMatrix&&spec.id==="god-name-to-place-name-embed"&&(!text(locativeMatrix)||!normalizeMorph(locativeMatrix)||normalizeMorph(locativeMatrix)==="Ø"))return "locative-matrix-required";
    return "";
  }
  function getPersonalNameSentenceDecision(parent,request={}) {
    if(!issuedResults.has(parent))return null;
    const options=SENTENCE_OPERATION_SPECS.filter(spec=>!getPersonalNameSentenceOperationBlockReason(parent,spec,"",false));
    const fields={operation:nameChoice(request,"operation",options.map(x=>x.id),request.operation),
      locativeMatrix:{choiceId:"locativeMatrix",inputKind:"text",requestPath:["locativeMatrix"],authoredValue:request.locativeMatrix,selectedValue:request.locativeMatrix||"",effectiveValue:request.locativeMatrix||"",applicable:request.operation==="god-name-to-place-name-embed",editable:true,required:true,options:[]}};
    fields.operation.options=options.map(spec=>({optionId:spec.id,availabilityStatus:"available",reranking:spec.reranking||"personal-name",outputKind:spec.outputKind,section:spec.section}));
    fields.operation.options.unshift({optionId:"",availabilityStatus:"available",reranking:"personal-name"});
    const reranking=options.find(x=>x.id===request.operation)?.reranking||"personal-name";
    fields.reranking=nameChoice({},"reranking",["personal-name",...options.filter(x=>x.reranking).map(x=>x.reranking)],reranking,{requestPath:["operation"]});
    fields.reranking.options=fields.reranking.options.map(option=>({...option,writeRequestValues:[{path:["operation"],value:options.find(spec=>spec.reranking===option.optionId)?.id||""}]}));
    return freeze(fields);
  }
  function evaluatePersonalNameSentenceOperation(request={}) {
    const result=evaluatePersonalNameSentenceOperationInternal(request),parent=request.personalNameResult;
    if(!issuedResults.has(parent))return result;
    const fields=getPersonalNameSentenceDecision(parent,request);
    const frame=freeze({...result,choiceOptionProjection:fields});issuedNameDecisions.add(frame);if(result.authorizationStatus==="authorized")issuedSentenceResults.add(frame);return frame;
  }
  function isPersonalNameSentenceOperation(frame = null) {
    return Boolean(
      issuedSentenceResults.has(frame)
      && frame?.kind === "classical-nahuatl-personal-name-sentence-operation"
      && frame.authorizationStatus === "authorized"
      && hasValidPersonalNameSelectedLcmProjection(frame)
    );
  }

  function getPersonalNameNncOperationFrameMismatch({ sourceFrame = null, operationFrame = null } = {}) {
    if (!issuedSources.has(sourceFrame)) return "source-frame-required";
    if (!issuedOperations.has(operationFrame)) return "operation-frame-required";
    if (operationFrame.sourceFrame !== sourceFrame) return "contradictory-source-frame";
    return "";
  }
  function getPersonalNameNncBlockedDiagnostic(input = {}) {
    const mismatch = getPersonalNameNncOperationFrameMismatch(input);
    return mismatch ? `personal-name-nnc-${mismatch}` : "";
  }
  function hasPersonalNameNncAndrewsSourceGate({ sourceFrame = null } = {}) {
    return issuedSources.has(sourceFrame);
  }
  function getPersonalNameNncAntiConflationRules() {
    return Array.from(PERSONAL_NAME_NNC_ANTI_CONFLATION_RULES);
  }
  function getPersonalNameNncStructuralQuestions() {
    return [
      "Which complete typed clause or clause unit is downgraded?",
      "Which source family and relation own that unit?",
      "Which subject, predicate, possessor, reflexive, and number slots remain inside?",
      "Which independent singular outer subject is selected?",
      "Does an affective matrix embed the inner source or the whole outer name predicate?",
      "Is the requested sentence operation still a personal name, or a licensed reranking?",
    ].map((asks, index) => ({ field: `lesson56-structural-question-${index + 1}`, asks }));
  }
  function getPersonalNameNncSubsectionInventory() {
    return [
      { range: "56.1", role: "two-tier-gcd", sourceKinds: ["complete-statement", "downgraded-nounstem", "outer-absolutive-nnc"] },
      { range: "56.2", role: "single-clause-lcm", sourceKinds: SOURCE_FAMILY_SPECS.filter(spec => spec.unitKind === "single-clause").map(spec => spec.id) },
      { range: "56.3", role: "adjunction-and-calendar-lcm", sourceKinds: SOURCE_FAMILY_SPECS.filter(spec => ["adjunction", "calendar"].includes(spec.unitKind)).map(spec => spec.id) },
      { range: "56.4", role: "conjunction-lcm", sourceKinds: SOURCE_FAMILY_SPECS.filter(spec => spec.unitKind === "conjunction").map(spec => spec.id) },
      { range: "56.5", role: "sentence-and-reranking-lcm", sourceKinds: SENTENCE_OPERATION_SPECS.map(spec => spec.id) },
    ].map(entry => ({ ...entry, blockers: [] }));
  }
  function getPersonalNameNncGcd() {
    return { id: "classical-nahuatl-personal-name-nnc-personal-name-nnc-gcd", version: VERSION, stages: Array.from(GCD_STAGES), fixedOuterNumber: "Ø-Ø", innerSubjectBarrier: true };
  }
  function getPersonalNameNncLcm() {
    return {
      id: "classical-nahuatl-personal-name-nnc-personal-name-nnc-lcm",
      version: VERSION,
      sourceFamilies: SOURCE_FAMILY_SPECS.map(spec => ({ ...spec })),
      sentenceOperations: SENTENCE_OPERATION_SPECS.map(spec => ({ ...spec })),
      axes: LCM_AXES.map(axis => ({ ...axis, values: Array.from(axis.values) })),
    };
  }
  function attachPersonalNameNncGrammarContract(record = null, options = {}) {
    if (typeof targetObject.attachGrammarMetadataContract !== "function") return record;
    return targetObject.attachGrammarMetadataContract(
      record,
      { enumerable: false, unitKind: "personal-name-nnc", routeFamily: "personal-name-nnc", ...options },
      grammarFrameOwnerCapability,
    );
  }
  function buildPersonalNameNncBoundaryMetadata() {
    return attachPersonalNameNncGrammarContract({
      kind: "personal-name-nnc-boundary",
      version: VERSION,
      lesson: 56,
      status: "complete-typed-grammar",
      structuralSource: "ANDREWS_TRANSCRIPTION_CANVAS.md Lesson 56 only",
      canvasRefs: Array.from(LESSON56_PERSONAL_NAME_NNC_CANVAS_REFS),
      targetAuthority: "typed Lesson 56 source structure plus Classical boundary realization",
      generationAllowed: true,
      generationGate: "issued-source-clause+issued-source-unit+issued-operation",
      gcd: getPersonalNameNncGcd(),
      lcm: getPersonalNameNncLcm(),
      boundaries: {
        hasPersonalNameNncGeneration: true,
        hasCalendarNameGeneration: true,
        hasAdjunctionGeneration: true,
        hasConjunctionGeneration: true,
        hasSentenceOperationAst: true,
        hasGodNameReranking: true,
        hasPlaceNameEmbedRouting: true,
        hasStaticNameData: false,
        treatsCapitalizationAsNameEvidence: false,
        treatsTranslationsAsNameEvidence: false,
      },
      antiConflationRules: getPersonalNameNncAntiConflationRules(),
    }, { routeStage: "typed-lesson56-boundary" });
  }
  const api = {
    PERSONAL_NAME_NNC_BOUNDARY_VERSION: VERSION,
    PERSONAL_NAME_NNC_KIND,
    PERSONAL_NAME_NNC_FALSE_POSITIVE_SOURCE,
    PERSONAL_NAME_NNC_ANTI_CONFLATION_RULES,
    PERSONAL_NAME_NNC_STRUCTURAL_QUESTIONS: freeze(getPersonalNameNncStructuralQuestions()),
    LESSON56_PERSONAL_NAME_NNC_CANVAS_REFS,
    LESSON56_PERSONAL_NAME_NNC_VALIDATION_REFS,
    LESSON56_PERSONAL_NAME_NNC_SOURCE_FAMILIES: SOURCE_FAMILY_SPECS,
    LESSON56_PERSONAL_NAME_NNC_SENTENCE_OPERATIONS: SENTENCE_OPERATION_SPECS,
    LESSON56_PERSONAL_NAME_NNC_LCM_AXES: LCM_AXES,
    normalizePersonalNameNncEnum,
    normalizePersonalNameNncKind,
    normalizePersonalNameNncFalsePositiveSource,
    getPersonalNameNncSourceFamilyStructure,
    getPersonalNameNncInnerClauseFunctionalSlotDefaults,
    hasPersonalNameNncAndrewsSourceGate,
    buildPersonalNameInnerClauseFrame,
    isPersonalNameInnerClauseFrame,
    buildPersonalNameNncSourceFrame,
    buildPersonalNameOpaqueQuotedInnerSourceFrame,
    isPersonalNameOpaqueQuotedInnerSourceFrame,
    isPersonalNameNncSourceFrame,
    resolvePersonalNameNncExactSource,
    isPersonalNameNncExactSourceResolution,
    buildPersonalNameNncOperationFrame,
    getPersonalNameNncOperationFrameMismatch,
    getPersonalNameNncBlockedDiagnostic,
    evaluatePersonalNameNnc,
    isPersonalNameOwnerDecision,
    getPersonalNameSentenceDecision,
    isPersonalNameNncResult,
    preparePersonalNameNncParadigmPlan,
    isPersonalNameNncParadigmPlan,
    projectPersonalNameNncParadigmCoordinates,
    evaluatePersonalNameSentenceOperation,
    isPersonalNameSentenceOperation,
    getPersonalNameNncAntiConflationRules,
    getPersonalNameNncStructuralQuestions,
    getPersonalNameNncSubsectionInventory,
    getPersonalNameNncGcd,
    getPersonalNameNncLcm,
    buildPersonalNameNncBoundaryMetadata,
  };
  return api;
}

export function installPersonalNameNncGlobals(targetObject = globalThis, installationContext = null) {
  const api = createPersonalNameNncApi(targetObject, installationContext);
  Object.defineProperties(targetObject, Object.getOwnPropertyDescriptors(api));
  return api;
}
