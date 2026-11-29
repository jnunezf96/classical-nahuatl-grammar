import {recordPortableSource} from '../../application/classical/portable_build_request.mjs';
// Canonical Lessons 45-47 relational-NNC grammar.
//
// The lesson numbers are evidence indexes. Runtime authority comes from the
// typed stem license, operation, participant/state mapping, and boundary
// realization encoded below.

const freeze = (value) => {
  if (value && typeof value === "object" && Object.isFrozen(value)) {
    return value;
  }
  if (Array.isArray(value)) {
    value.forEach(freeze);
  } else if (value && typeof value === "object") {
    Object.values(value).forEach(freeze);
  }
  return Object.freeze(value);
};

const OPTION = freeze({
  ONE: "option-one",
  TWO: "option-two",
  THREE: "option-three",
  FOUR: "option-four",
});

const STATE = freeze({
  ABSOLUTIVE: "absolutive",
  POSSESSIVE: "possessive",
});

// §§44.1, 44.4: third-person singular form mirrors an adverbial domain,
// not an entity. The old common-number transport token supplies no referent.
const ADVERBIAL_SUBJECT = freeze({
  formalSubjectId: "3sg",
  subjectDomain: "adverbial",
  subjectHasReferent: false,
  finiteSubjectAsserted: false,
});

const SUBJECT_PREFIXES = freeze({
  "1sg": "ni",
  "2sg": "ti",
  "3sg": "",
  "1pl": "ti",
  "2pl": "an",
  "3pl": "",
  "3common": "",
});

const IYOHPA_PRECEDING_PARTICLE_OBLIGATION = freeze({
  kind: "classical-nahuatl-iyohpa-preceding-particle-obligation",
  licensedParticleIds: freeze(["l3-zan", "l3-za", "l3-quin"]),
});
const POSSESSOR_PREFIXES = freeze({
  "1sg": "no",
  "2sg": "mo",
  "3sg": "ī",
  "3common": "ī",
  "1pl": "to",
  "2pl": "amo",
  "3pl": "īn",
  "nonspecific-human": "tē",
  "nonspecific-nonhuman": "tla",
  reciprocal: "ne",
});

const OPTION_GROUPS = freeze({
  "option-one-only": [OPTION.ONE],
  "option-two-only": [OPTION.TWO],
  "options-one-two": [OPTION.ONE, OPTION.TWO],
  "options-one-three": [OPTION.ONE, OPTION.THREE],
  "options-one-two-three": [OPTION.ONE, OPTION.TWO, OPTION.THREE],
});

const sourceKinds = (...values) => freeze(values);

export const CLASSICAL_NAHUATL_LESSONS45_47_RELATIONAL_STEMS = freeze([
  {
    stemId: "huan-company",
    optionGroup: "option-one-only",
    classicalMatrix: "huān",
    relationalKind: "company",
    allowedSourceKinds: sourceKinds("possessor"),
    affective: true,
  },
  {
    stemId: "tloc-proximity",
    optionGroup: "option-one-only",
    classicalMatrix: "tloc",
    relationalKind: "proximity",
    allowedSourceKinds: sourceKinds("possessor"),
    affective: true,
  },
  {
    stemId: "pal-favor",
    optionGroup: "option-one-only",
    classicalMatrix: "pal",
    relationalKind: "favor",
    allowedSourceKinds: sourceKinds("possessor"),
    affective: true,
  },
  {
    stemId: "c-means-purpose-reason-time",
    optionGroup: "option-one-only",
    classicalMatrix: "c",
    relationalKind: "means-purpose-reason-time",
    allowedSourceKinds: sourceKinds("possessor"),
    fixedPossessorId: "3common",
    affective: true,
    functions: ["means", "purpose", "reason", "time", "ordinal", "adverbial", "degree", "measurement"],
    initialInterrogativeFunctions: freeze(["time"]),
  },
  {
    stemId: "n-locative",
    optionGroup: "option-two-only",
    classicalMatrix: "n",
    relationalKind: "locative",
    allowedSourceKinds: sourceKinds(
      "nounstem",
      "preterit-agentive-general-use",
      "active-action",
      "interrogative-empty",
      "interrogative-modifier",
      "imperfect-predicate",
      "incorporated-adverb-imperfect-predicate"
    ),
    sourceFormationIds: [
      "plain-nounstem",
      "preterit-agentive",
      "active-action",
      "can-interrogative",
      "can-modified",
      "imperfect-active",
      "imperfect-passive",
      "imperfect-impersonal",
      "present-yohua",
    ],
    affective: true,
  },
  {
    stemId: "yan-locative",
    optionGroup: "option-two-only",
    classicalMatrix: "yā-n",
    relationalKind: "locative-perfective",
    allowedSourceKinds: sourceKinds(
      "perfective-core",
      "incorporated-adverb-perfective-core",
      "impersonal-tla-perfective-core"
    ),
    sourceFormationIds: ["perfective-active", "perfective-impersonal-tla"],
    affective: true,
  },
  {
    stemId: "tlah-abundance-place",
    optionGroup: "option-two-only",
    classicalMatrix: "tlah",
    relationalKind: "abundance-place",
    allowedSourceKinds: sourceKinds("nounstem", "varietal-nounstem"),
    affective: true,
  },
  {
    stemId: "co-c-specific-location",
    optionGroup: "option-two-only",
    classicalMatrix: "co/c",
    relationalKind: "specific-location",
    allowedSourceKinds: sourceKinds("nounstem", "compound-nounstem", "temporal-yo-stem", "body-part-stem", "possessed-stem"),
    affective: true,
  },
  {
    stemId: "ca-interval-distance",
    optionGroup: "option-two-only",
    classicalMatrix: "ca",
    relationalKind: "interval-distance",
    allowedSourceKinds: sourceKinds("quantitive", "hueh", "lexical"),
    affective: true,
  },
  {
    stemId: "pa-direction",
    optionGroup: "option-two-only",
    classicalMatrix: "pa",
    relationalKind: "direction",
    allowedSourceKinds: sourceKinds("particle", "nounstem", "relational-compound", "can-compound", "ican"),
    affective: true,
  },
  {
    stemId: "pa-frequency",
    optionGroup: "option-two-only",
    classicalMatrix: "pa",
    relationalKind: "frequency",
    allowedSourceKinds: sourceKinds("quantitive", "numeral"),
    defaultEmbeddedStem: "ōm",
    affective: true,
  },
  {
    stemId: "nal-far-bank",
    optionGroup: "option-two-only",
    classicalMatrix: "nāl",
    relationalKind: "far-bank",
    allowedSourceKinds: sourceKinds("water-stem"),
    fixedEmbeddedStem: "ā",
    affective: true,
  },
  {
    stemId: "chi-direction-toward",
    optionGroup: "option-two-only",
    classicalMatrix: "chi",
    relationalKind: "direction-toward",
    allowedSourceKinds: sourceKinds("ground-stem", "rare-nounstem"),
    affective: true,
  },
  {
    stemId: "ic-downward-direction",
    optionGroup: "option-two-only",
    classicalMatrix: "ic",
    relationalKind: "downward-direction",
    allowedSourceKinds: sourceKinds("body-part-stem"),
    affective: true,
  },
  {
    stemId: "teuh-similarity",
    optionGroup: "option-two-only",
    classicalMatrix: "teuh",
    relationalKind: "similarity-manner",
    allowedSourceKinds: sourceKinds("nounstem"),
    affective: true,
  },
  {
    stemId: "tzalan-between",
    optionGroup: "options-one-two",
    classicalMatrix: "tzālan",
    relationalKind: "between-among",
    // §45.2 prints caltzālan with the silent num1 variant; §44.2 makes
    // absolutive adverbialization lexical, rather than universal.
    absolutiveAdverbialDegree: "second",
    allowedSourceKinds: sourceKinds("possessor", "nounstem", "varietal-nounstem"),
    affective: true,
  },
  {
    stemId: "huic-direction",
    optionGroup: "options-one-two",
    classicalMatrix: "huīc",
    relationalKind: "direction",
    allowedSourceKinds: sourceKinds("possessor", "nounstem", "relational-compound", "negative-particle"),
    affective: true,
  },
  {
    stemId: "ca-means",
    optionGroup: "options-one-three",
    classicalMatrix: "ca",
    relationalKind: "means",
    allowedSourceKinds: sourceKinds("possessor", "nounstem", "numeral", "temporal-nounstem", "modified-structure"),
    affective: true,
  },
  {
    stemId: "icpac-top",
    optionGroup: "options-one-three",
    classicalMatrix: "icpa-c",
    supportiveInitialI: true,
    relationalKind: "top-location",
    allowedSourceKinds: sourceKinds("possessor", "nounstem"),
    affective: true,
  },
  {
    stemId: "tech-contact",
    optionGroup: "options-one-two-three",
    classicalMatrix: "tech",
    relationalKind: "contact",
    allowedSourceKinds: sourceKinds("possessor", "nounstem", "compound-nounstem"),
    affective: true,
  },
  {
    stemId: "tlan-bottom",
    optionGroup: "options-one-two-three",
    classicalMatrix: "tlan",
    relationalKind: "bottom-adjacency",
    allowedSourceKinds: sourceKinds("possessor", "nounstem", "body-part-stem", "compound-nounstem"),
    affective: true,
  },
  {
    stemId: "pan-surface-time",
    optionGroup: "options-one-two-three",
    classicalMatrix: "pan",
    relationalKind: "surface-place-time",
    allowedSourceKinds: sourceKinds("possessor", "nounstem", "body-part-stem", "compound-nounstem"),
    affective: true,
  },
]);

const CLASSICAL_NAHUATL_RELATIONAL_LEXICAL_SOURCE_ANALYSES = freeze({
  "tlah-abundance-place:xoch": {
    sourceKind: "varietal-nounstem",
  },
  "co-c-specific-location:cal": {
    sourceKind: "nounstem",
  },
  "co-c-specific-location:tecoma": {
    sourceKind: "nounstem",
  },
  "co-c-specific-location:tle": {
    sourceKind: "nounstem",
    sourceLexemeId: "tle-fire",
  },
  "co-c-specific-location:mōztlayō": {
    sourceKind: "temporal-yo-stem",
  },
  "co-c-specific-location:mā": {
    sourceKind: "body-part-stem",
  },
  "pa-direction:nē": {
    sourceKind: "particle",
  },
  "pa-frequency:miec": {
    sourceKind: "quantitive",
  },
  "chi-direction-toward:ātēn": {
    sourceKind: "rare-nounstem",
  },
});

const AXES = [
  "relational-nounstem-not-preposition",
  "translation-preposition-has-no-source-slot",
  "relational-context-role-locale-source-goal-path",
  "supplementary-possessor-cooperation",
  "affective-relational-tzin-or-ton-then-co",
  "usage-option-one-simple-possessive",
  "usage-option-two-integrated-matrix",
  "usage-option-three-linked-connective-t",
  "usage-option-four-compound-embed",
  "five-option-groups",
  "option-one-only-four-stems",
  "huan-reciprocal-downgrade",
  "huan-and-pan-numeral-link-not-conjunctor",
  "ic-fixed-third-common-possessor",
  "ic-means-purpose-reason-time-functions",
  "ic-initial-interrogative-vs-noninitial",
  "ic-canin-fusion-only-with-absent-adjunct",
  "ic-negative-noninterrogative",
  "ic-ordinal-adverb-degree-measurement",
  "option-two-only-eleven-matrices-not-suffixes",
  "locative-n-supportive-i-after-consonant",
  "locative-n-ca-two-source-attachments",
  "locative-n-active-action-possessor-agent",
  "locative-n-imperfect-active-passive-impersonal-state-mapping",
  "locative-n-yohua-present-exception",
  "locative-n-varietal-and-affective",
  "yan-perfective-source-subject-to-possessor",
  "yan-absolutive-incorporated-adverb-and-tla-impersonal",
  "tlah-abundance-absolutive-or-possessive",
  "co-c-conditioned-by-preceding-segment",
  "co-fire-after-vowel-exception",
  "co-c-temporal-yo-and-nested-location",
  "co-c-body-part-combinations-not-compound-prepositions",
  "co-c-affective-silent-replacement",
  "ca-interval-vs-locative-c-homonym",
  "pa-direction-vs-pa-frequency-source-gate",
  "pa-direction-can-embed-relational-compounds",
  "co-pa-composed-direction-source",
  "pa-frequency-boundary-assimilation",
  "nal-fixed-water-embed",
  "chi-favorite-ground-vs-rare-other-embed",
  "ic-downward-body-part-source",
  "teuh-similarity-manner",
  "options-one-two-tzalan-and-huic",
  "options-one-three-ca-and-icpac",
  "options-one-two-three-tech-tlan-pan",
  "associated-entity-ca-matrix",
  "associated-entity-co-c-silent-replacement",
  "associated-entity-not-gentilic",
  "pertinency-direct-relational-source",
  "pertinency-associated-entity-source",
  "embedded-possessor-does-not-control-outer-state",
  "ordinary-vs-adverbialized-subject-branch",
  "numeral-modifier-of-co-c-must-be-adverbialized",
  "contextual-translation-does-not-authorize-morphology",
];

export const CLASSICAL_NAHUATL_LESSONS45_47_GCD = freeze({
  identityId: "typed-nounstem+derived-lexical-class+licensed-formation+participant-state-mapping+boundary-realization+nnc-result",
  stageOrder: [
    "validate-one-nounstem",
    "derive-nounstem-lexical-class",
    "select-licensed-formation",
    "map-state-and-participants",
    "realize-relational-boundaries",
    "compose-nnc-result",
  ],
  typedSourceRequired: true,
  typedOperationRequired: true,
  canonicalResultRequired: true,
  formulaStringAuthority: false,
  surfaceStringAuthority: false,
  lessonMetadataAuthority: false,
});

export const CLASSICAL_NAHUATL_LESSONS45_47_LCM = freeze({
  identityId: "complete-lessons45-47-nounstem-relational-license-space",
  sourceCategory: "nounstem",
  derivedLexicalClasses: ["relational"],
  axes: AXES.map((axisId) => ({ axisId })),
  nounstemIds: CLASSICAL_NAHUATL_LESSONS45_47_RELATIONAL_STEMS.map(({ stemId }) => stemId),
  optionIds: Object.values(OPTION),
  optionGroupIds: Object.keys(OPTION_GROUPS),
  nounstemOperations: ["relational-nnc", "compound-embed", "associated-entity", "pertinency"],
});

export const CLASSICAL_NAHUATL_NNC_NOUNSTEM_REQUEST_KIND =
  "classical-nahuatl-nnc-nounstem-request";

const HUAN_YOLQUI_TYPED_SOURCE_KIND =
  "typed-relational-plus-nounstem-compound-source";
const HUAN_YOLQUI_TARGET_STEM = "yōlqui";
const HUAN_YOLQUI_OPERATION_ID =
  "relational-huan-yolqui-absolutive-lexicalization";
const HUAN_YOLQUI_TYPED_PREREQUISITE_IDENTITY =
  "classical-huan-yolqui-absolutive-lexicalization";

export const CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_REQUEST_KIND =
  "classical-nahuatl-relational-source-composition-request";
export const CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_NODE_KIND =
  "classical-nahuatl-relational-source-composition-stem-node";
export const CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_NODE_KIND =
  "classical-nahuatl-relational-source-composition-compound-node";

const CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_FRAME_KIND =
  "classical-nahuatl-relational-source-composition-frame";
const CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_FRAME_KIND =
  "classical-nahuatl-relational-source-composition-stem-frame";
const CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_FRAME_KIND =
  "classical-nahuatl-relational-source-composition-compound-frame";

const normalizeToken = (value) => String(value ?? "").trim().toLowerCase().replace(/[_\s]+/gu, "-");
const normalizeStemText = (value) => String(value ?? "")
  .trim()
  .replace(/^\((.*)\)$/u, "$1")
  .replace(/[#+={}]/gu, "")
  .replace(/[Øø⎕]/gu, "")
  .replace(/\s+/gu, "");

// Source analysis, not a target-form exception: §46.4.1 explicitly supplies
// this already formed active imperfect predicate. No perfective class or
// finite subject is reconstructed from its spelling.
const SELECTED_IMPERFECT_PREDICATE_SOURCE_ANALYSES = freeze([{
  id: "andrews-incorporated-no-hui-imperfect-predicate",
  enteredStems: ["nō-hui-yā", "nōhuiyā"],
  sourceRef: "Andrews 46.4.1, incorporated-adverb note",
  declaration: {
    sourceKind: "incorporated-adverb-imperfect-predicate",
    sourceFormation: "imperfect-active", sourceVoice: "active",
    incorporatedEmbed: {kind: "particle", stem: "nō"},
    predicateStem: "hui", tenseCarrier: "yā", initialI: "supportive-omitted",
  },
},{
  id: "andrews-48-2-1-quin-ehua", enteredStems: ["quin-ē-hua-yā"],
  sourceRef: "Andrews 48.2.1.a", particleId: "l3-quin", placeName: true,
  declaration: {
    sourceKind: "incorporated-adverb-imperfect-predicate", sourceFormation: "imperfect-active",
    sourceVoice: "active", incorporatedEmbed: {kind: "particle", stem: "quin"},
    predicateStem: "ē-hua", tenseCarrier: "yā", initialI: "not-applicable",
  },
},{
  id: "andrews-48-2-1-itztapal-nanatzca", enteredStems: ["itz-tapal-na-na-tz-ca-yā"],
  sourceRef: "Andrews 48.2.1.a", nounClass: "tli-1", placeName: true,
  declaration: {
    sourceKind: "incorporated-adverb-imperfect-predicate", sourceFormation: "imperfect-active",
    sourceVoice: "active", incorporatedEmbed: {kind: "nounstem", stem: "itz-tapal"},
    predicateStem: "na-na-tz-ca", tenseCarrier: "yā", initialI: "not-applicable",
  },
}]);

function isSelectedImperfectPredicateSource(frame, receipts) {
  const receipt = frame && receipts?.get(frame);
  return Boolean(receipt && Object.isFrozen(frame)
    && frame.kind === "classical-nahuatl-selected-imperfect-predicate-source-frame"
    && frame.authorizationStatus === "authorized"
    && frame.incorporatedEmbed === receipt.incorporatedEmbed
    && frame.predicateParts === receipt.predicateParts
    && frame.sourceStem === receipt.sourceStem
    && frame.predicateStem === receipt.predicateStem
    && frame.documentedSourceAnalysis === receipt.documentedSourceAnalysis
    && frame.sourceKind === "incorporated-adverb-imperfect-predicate"
    && frame.sourceFormation === "imperfect-active" && frame.sourceVoice === "active"
    && frame.tenseCarrier === "yā" && (frame.initialI === "supportive-omitted"
      || (receipt.documentedSourceAnalysis?.placeName === true && frame.initialI === "not-applicable"))
    && frame.selectedState === STATE.ABSOLUTIVE
    && frame.selectedSubjectMode === "adverbialized"
    && frame.perfectiveClassClaimed === false && frame.finiteActorClaimed === false
    && frame.ordinaryVncResultClaimed === false
    && Object.isFrozen(frame.incorporatedEmbed) && Object.isFrozen(frame.predicateParts)
    && frame.predicateParts.length === 3
    && frame.predicateParts[0].carrier === frame.incorporatedEmbed.stem
    && frame.predicateParts[1].carrier === frame.predicateStem
    && frame.predicateParts[2].carrier === frame.tenseCarrier);
}

const OWNER_ISSUED_DERIVED_SOURCE_FORMATIONS = freeze([
  "preterit-agentive",
  "active-action",
  "imperfect-active",
  "imperfect-passive",
  "imperfect-impersonal",
  "present-yohua",
  "perfective-active",
  "perfective-impersonal-tla",
]);

const VNC_DERIVED_SOURCE_FORMATIONS = freeze({
  "imperfect-active": {
    tense: "imperfect",
    voiceOperations: ["active"],
  },
  "imperfect-passive": {
    tense: "imperfect",
    voiceOperations: ["passive"],
  },
  "imperfect-impersonal": {
    tense: "imperfect",
    voiceOperations: ["impersonal", "inherent-impersonal", "tla-impersonal"],
  },
  "present-yohua": {
    tense: "present",
    voiceOperations: ["active"],
    requiredStemEnding: "yohua",
  },
  "perfective-active": {
    tense: "preterit",
    voiceOperations: ["active"],
  },
  "perfective-impersonal-tla": {
    tense: "preterit",
    voiceOperations: ["tla-impersonal"],
  },
});

function findStem(stemId) {
  const normalized = normalizeToken(stemId);
  return CLASSICAL_NAHUATL_LESSONS45_47_RELATIONAL_STEMS.find((entry) => entry.stemId === normalized) || null;
}

function realizeClassicalTranscription(value) {
  return String(value || "");
}

function endsInVowel(value) {
  return /[aeiouāēīō]$/u.test(String(value || ""));
}

function sourceFrameMatrixForCoC(sourceEmbedStem, sourceLexemeId = "") {
  return sourceLexemeId === "tle-fire" || !endsInVowel(sourceEmbedStem) ? "co" : "c";
}

function buildPredicateSegment({
  morpheme = "",
  role = "predicate",
  formulaCarrier = morpheme,
  writtenCarrier = morpheme,
  contextualRuleId = "",
  compositionPath = "",
  compositionRole = "",
  compositionDepth = null,
} = {}) {
  return {
    morpheme: String(morpheme || ""),
    role: String(role || "predicate"),
    formulaCarrier: String(formulaCarrier || ""),
    writtenCarrier: String(writtenCarrier || ""),
    contextualRuleId: String(contextualRuleId || ""),
    ...(compositionPath
      ? { compositionPath: String(compositionPath) }
      : {}),
    ...(compositionRole
      ? { compositionRole: String(compositionRole) }
      : {}),
    ...(Number.isInteger(compositionDepth)
      ? { compositionDepth }
      : {}),
  };
}

function buildPredicateSegmentsFromTypedCarrier(value, role = "source") {
  return String(value || "")
    .split("-")
    .filter(Boolean)
    .map((morpheme) => buildPredicateSegment({
      morpheme,
      role: morpheme === "0" ? "silent-boundary" : role,
      formulaCarrier: morpheme,
      writtenCarrier: morpheme === "0" ? "" : morpheme,
      contextualRuleId: morpheme === "0" ? "typed-zero-has-no-written-carrier" : "",
    }));
}

function buildRelationalSourceCompositionNode(
  candidate,
  path,
  role,
  diagnostics,
  depth = 0,
) {
  if (!candidate || typeof candidate !== "object" || depth > 6) {
    diagnostics.push(depth > 6
      ? "relational-source-composition-depth-exceeded"
      : "relational-source-composition-node-required");
    return null;
  }
  if (
    candidate.kind
      === CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_NODE_KIND
  ) {
    const stem = normalizeStemText(candidate.stem);
    if (!stem) {
      diagnostics.push("relational-source-composition-stem-required");
      return null;
    }
    if (stem.includes("-")) {
      diagnostics.push("relational-source-composition-leaf-must-be-atomic");
      return null;
    }
    return freeze({
      kind:
        CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_FRAME_KIND,
      contractKind:
        CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_FRAME_KIND,
      version: 1,
      nodeId: path,
      role,
      depth,
      stem,
      surface: stem,
      headStem: stem,
      typedSourceAuthority: true,
      callerSuppliedAuthorityAccepted: false,
    });
  }
  if (
    candidate.kind
      !== CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_NODE_KIND
  ) {
    diagnostics.push("relational-source-composition-node-kind-invalid");
    return null;
  }
  const embed = buildRelationalSourceCompositionNode(
    candidate.embed,
    `${path}.embed`,
    "embed",
    diagnostics,
    depth + 1,
  );
  const matrix = buildRelationalSourceCompositionNode(
    candidate.matrix,
    `${path}.matrix`,
    "matrix",
    diagnostics,
    depth + 1,
  );
  if (!embed || !matrix) return null;
  return freeze({
    kind:
      CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_FRAME_KIND,
    contractKind:
      CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_FRAME_KIND,
    version: 1,
    nodeId: path,
    role,
    depth,
    embed,
    matrix,
    surface: `${embed.surface}-${matrix.surface}`,
    headStem: matrix.headStem,
    typedSourceAuthority: true,
    callerSuppliedAuthorityAccepted: false,
  });
}

function relationalSourceCompositionSignature(node = null) {
  if (!node || typeof node !== "object") return "";
  if (
    node.kind
      === CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_FRAME_KIND
  ) {
    return node.stem;
  }
  if (
    node.kind
      !== CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_FRAME_KIND
  ) {
    return "";
  }
  const embed = relationalSourceCompositionSignature(node.embed);
  const matrix = relationalSourceCompositionSignature(node.matrix);
  return embed && matrix ? `(${embed}>${matrix})` : "";
}

function classifyRelationalSourceComposition(
  root,
  stem,
  option,
  constructionKind,
  sourceKind,
) {
  if (
    constructionKind !== "relational-nnc"
    || option !== OPTION.TWO
  ) {
    return {
      diagnostics: [
        "relational-source-composition-requires-integrated-relational-nnc",
      ],
    };
  }
  const signature = relationalSourceCompositionSignature(root);
  if (
    stem.stemId === "pa-direction"
    && sourceKind === "relational-compound"
  ) {
    if (signature === "(tech>pa)") {
      return {
        diagnostics: [],
        licenseId: "tech-embed-pa-copa-matrices",
        branchId: "tech-plus-pa",
      };
    }
    if (signature === "(tech>(co>pa))") {
      return {
        diagnostics: [],
        licenseId: "tech-embed-pa-copa-matrices",
        branchId: "tech-plus-copa",
      };
    }
  }
  if (
    stem.stemId === "tlan-bottom"
    && sourceKind === "compound-nounstem"
    && root.kind
      === CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_FRAME_KIND
    && root.matrix?.kind
      === CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_FRAME_KIND
    && root.matrix.stem === "tlan"
    && root.embed?.kind
      === CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_FRAME_KIND
    && root.embed.embed?.surface
    && root.embed.matrix?.kind
      === CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_FRAME_KIND
    && ["īx", "tzīn"].includes(root.embed.matrix.stem)
  ) {
    return {
      diagnostics: [],
      licenseId: "tlan-nested-bodypart-matrix-choice",
      branchId: root.embed.matrix.stem === "īx"
        ? "inner-matrix-ix"
        : "inner-matrix-tzin",
    };
  }
  return {
    diagnostics: ["relational-source-composition-not-licensed"],
  };
}

function buildRelationalSourceCompositionFrame(
  candidate,
  stem,
  option,
  constructionKind,
  sourceKind,
  issuedFrames,
) {
  const diagnostics = [];
  if (
    candidate?.kind
      !== CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_REQUEST_KIND
  ) {
    return {
      diagnostics: ["relational-source-composition-request-kind-invalid"],
      frame: null,
    };
  }
  const root = buildRelationalSourceCompositionNode(
    {
      kind:
        CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_NODE_KIND,
      embed: candidate.embed,
      matrix: candidate.matrix,
    },
    "root",
    "predicate",
    diagnostics,
  );
  if (!root || diagnostics.length) return { diagnostics, frame: null };
  const license = classifyRelationalSourceComposition(
    root,
    stem,
    option,
    constructionKind,
    sourceKind,
  );
  if (license.diagnostics.length) {
    return { diagnostics: license.diagnostics, frame: null };
  }
  const frame = freeze({
    kind: CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_FRAME_KIND,
    contractKind: CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_FRAME_KIND,
    version: 1,
    authorizationStatus: "authorized",
    licenseId: license.licenseId,
    branchId: license.branchId,
    root,
    surface: root.surface,
    compositionSignature: relationalSourceCompositionSignature(root),
    typedSourceAuthority: true,
    callerSuppliedAuthorityAccepted: false,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
    lessonMetadataAuthority: false,
  });
  issuedFrames.add(frame);
  return { diagnostics: [], frame };
}

function buildPredicateSegmentsFromSourceComposition(frame = null) {
  const walk = (node) => {
    if (
      node.kind
        === CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_FRAME_KIND
    ) {
      return [buildPredicateSegment({
        morpheme: node.stem,
        role: `source-composition-${node.role}`,
        compositionPath: node.nodeId,
        compositionRole: node.role,
        compositionDepth: node.depth,
      })];
    }
    return [...walk(node.embed), ...walk(node.matrix)];
  };
  return frame?.root ? walk(frame.root) : [];
}

function replaceFinalPredicateSegment(segments, replacement) {
  if (!segments.length) {
    return [];
  }
  return segments.map((segment, index) => (
    index === segments.length - 1
      ? { ...segment, ...replacement(segment) }
      : { ...segment }
  ));
}

function removeFinalSemanticSuffix(segments, suffixes) {
  if (!segments.length) {
    return [];
  }
  const finalSegment = segments.at(-1);
  const suffix = suffixes.find((candidate) => finalSegment.morpheme.endsWith(candidate));
  if (!suffix) {
    return segments.map((segment) => ({ ...segment }));
  }
  const trimSuffix = (value) => String(value || "").endsWith(suffix)
    ? String(value).slice(0, -suffix.length)
    : String(value || "");
  const retained = replaceFinalPredicateSegment(segments, (segment) => ({
    morpheme: trimSuffix(segment.morpheme),
    formulaCarrier: trimSuffix(segment.formulaCarrier),
    writtenCarrier: trimSuffix(segment.writtenCarrier),
  }));
  return retained.filter((segment) => (
    segment.morpheme || segment.formulaCarrier || segment.writtenCarrier
  ));
}

function applyFrequencyBoundaryToSegments(sourceSegments) {
  const finalMorpheme = sourceSegments.at(-1)?.morpheme || "";
  if (/m$/u.test(finalMorpheme)) {
    return [
      ...replaceFinalPredicateSegment(sourceSegments, (segment) => ({
        writtenCarrier: segment.writtenCarrier.slice(0, -1),
        contextualRuleId: "frequency-final-m-or-w-before-pa",
      })),
      buildPredicateSegment({
        morpheme: "pa",
        role: "matrix",
        formulaCarrier: "pa",
        writtenCarrier: "ppa",
        contextualRuleId: "frequency-final-m-or-w-before-pa",
      }),
    ];
  }
  if (/y$/u.test(finalMorpheme)) {
    return [
      ...replaceFinalPredicateSegment(sourceSegments, (segment) => ({
        writtenCarrier: segment.writtenCarrier.slice(0, -1),
        contextualRuleId: "frequency-final-y-before-pa",
      })),
      buildPredicateSegment({
        morpheme: "pa",
        role: "matrix",
        formulaCarrier: "pa",
        writtenCarrier: "xpa",
        contextualRuleId: "frequency-final-y-before-pa",
      }),
    ];
  }
  return [
    ...sourceSegments.map((segment) => ({ ...segment })),
    buildPredicateSegment({ morpheme: "pa", role: "matrix" }),
  ];
}

function applyAffectiveBoundaryToSegments(predicateSegments, affective) {
  if (!["honorific", "pejorative"].includes(affective)) {
    return predicateSegments.map((segment) => ({ ...segment }));
  }
  return [
    ...removeFinalSemanticSuffix(predicateSegments, ["co"]),
    buildPredicateSegment({
      morpheme: affective === "honorific" ? "tzin" : "tōn",
      role: "affective",
    }),
    buildPredicateSegment({ morpheme: "co", role: "adverbializer" }),
  ];
}

function buildPredicateRecord({
  predicateSegments = [],
  operationId = "",
  operationTrace = [],
  nounConnector = "",
} = {}) {
  const normalizedPredicateSegments = freeze(predicateSegments.map((segment, index) => ({
    segmentId: `predicate-${index + 1}`,
    morpheme: String(segment?.morpheme || ""),
    role: String(segment?.role || "predicate"),
    formulaCarrier: String(segment?.formulaCarrier || ""),
    writtenCarrier: String(segment?.writtenCarrier || ""),
    contextualRuleId: String(segment?.contextualRuleId || ""),
    ...(segment?.compositionPath
      ? { compositionPath: String(segment.compositionPath) }
      : {}),
    ...(segment?.compositionRole
      ? { compositionRole: String(segment.compositionRole) }
      : {}),
    ...(Number.isInteger(segment?.compositionDepth)
      ? { compositionDepth: segment.compositionDepth }
      : {}),
  })));
  const formulaPredicate = normalizedPredicateSegments
    .map((segment) => segment.formulaCarrier)
    .filter(Boolean)
    .join("-");
  const writtenPredicate = normalizedPredicateSegments
    .map((segment) => segment.writtenCarrier)
    .filter(Boolean)
    .join("");
  return {
    predicateSegments: normalizedPredicateSegments,
    formulaPredicate,
    writtenPredicate,
    classicalPredicate: writtenPredicate,
    formulaProjection: freeze({
      kind: "classical-nahuatl-relational-nnc-formula-predicate-projection",
      sourceKind: "typed-predicate-segments",
      segmentCarriers: normalizedPredicateSegments.map((segment) => segment.formulaCarrier),
      result: formulaPredicate,
      derivedFromWrittenProjection: false,
    }),
    writtenProjection: freeze({
      kind: "classical-nahuatl-relational-nnc-written-predicate-projection",
      sourceKind: "typed-predicate-segments",
      segmentCarriers: normalizedPredicateSegments.map((segment) => segment.writtenCarrier),
      result: writtenPredicate,
      derivedFromFormulaProjection: false,
    }),
    formulaDerivedFromWritten: false,
    writtenDerivedFromFormula: false,
    operationId,
    operationTrace: [...operationTrace],
    ...(nounConnector ? { nounConnector } : {}),
  };
}

function getAllowedOptions(stem) {
  return [...(OPTION_GROUPS[stem?.optionGroup] || []), OPTION.FOUR];
}

function getAllowedStates(option) {
  if (option === OPTION.ONE) {
    return [STATE.POSSESSIVE];
  }
  if (option === OPTION.TWO || option === OPTION.THREE) {
    return [STATE.ABSOLUTIVE, STATE.POSSESSIVE];
  }
  return [];
}

function deriveStateForSource(stemId, formationId, sourceVoice, sourceKind, requestedState) {
  if (stemId === "yan-locative") {
    return ["incorporated-adverb-perfective-core", "impersonal-tla-perfective-core"].includes(sourceKind)
      ? STATE.ABSOLUTIVE
      : STATE.POSSESSIVE;
  }
  if (stemId !== "n-locative") {
    return requestedState;
  }
  if (formationId === "preterit-agentive") {
    return STATE.ABSOLUTIVE;
  }
  if (formationId === "can-interrogative" || formationId === "can-modified") {
    return STATE.ABSOLUTIVE;
  }
  if (formationId === "active-action") {
    return STATE.POSSESSIVE;
  }
  if (formationId === "imperfect-passive") {
    return STATE.POSSESSIVE;
  }
  if (formationId === "imperfect-impersonal" || formationId === "present-yohua") {
    return STATE.ABSOLUTIVE;
  }
  if (formationId === "imperfect-active") {
    return sourceKind === "incorporated-adverb-imperfect-predicate"
      ? STATE.ABSOLUTIVE
      : STATE.POSSESSIVE;
  }
  if (sourceVoice === "impersonal") {
    return STATE.ABSOLUTIVE;
  }
  return requestedState;
}

function isHuanYolquiLexicalizationShape(normalized = {}) {
  return normalized.stemId === "huan-company"
    && normalized.constructionKind === "compound-embed"
    && normalized.option === OPTION.FOUR
    && normalized.sourceStemSupplied
    && normalized.sourceStem === "huān"
    && normalized.downstreamTargetStem === HUAN_YOLQUI_TARGET_STEM;
}

function resolveHuanYolquiAbsolutiveNumberFrame(targetObject, normalized) {
  if (
    typeof targetObject?.resolveClassicalNahuatlLesson12AbsolutiveNumberDyad
      !== "function"
  ) {
    return {
      diagnostics: ["lesson-12-absolutive-number-authority-required"],
      numberFrame: null,
    };
  }
  const plural = normalized.subjectId.endsWith("pl");
  const numberFrame =
    targetObject.resolveClassicalNahuatlLesson12AbsolutiveNumberDyad({
      subject: normalized.subjectId,
      nounClass: "tli",
      stem: "yōl",
      pluralConnector: plural ? "t-in" : "",
      animacy: "animate",
      metaphoricalOverride: false,
    });
  const expected = plural
    ? { subjectNumber: "plural", num1: "t", num2: "in" }
    : { subjectNumber: "singular", num1: "li", num2: "0" };
  if (
    numberFrame?.authorizationStatus !== "authorized"
    || numberFrame.subject !== normalized.subjectId
    || numberFrame.subjectNumber !== expected.subjectNumber
    || numberFrame.nounClass !== "tli"
    || numberFrame.stem !== "yōl"
    || numberFrame.num1 !== expected.num1
    || numberFrame.num2 !== expected.num2
    || numberFrame.numberBelongsTo !== "subject-personal-pronoun"
    || numberFrame.numberIsNounInflection !== false
  ) {
    return {
      diagnostics: ["huan-yolqui-lesson-12-number-branch-not-authorized"],
      numberFrame: null,
    };
  }
  return {
    diagnostics: [],
    numberFrame: freeze({ ...numberFrame }),
  };
}

function buildRelationalPredicate(targetObject, sourceFrame) {
  const {
    stem,
    option,
    constructionKind,
    affective,
    sourceKind,
    formationId,
    lexicalExceptionId,
  } = sourceFrame;
  const sourceStem = sourceFrame.predicateStemFrame.sourceEmbedStem
    || sourceFrame.predicateStemFrame.sourceStem;
  const targetStem = sourceFrame.predicateStemFrame.downstreamTargetStem;
  const matrix = sourceFrame.predicateStemFrame.sourceMatrixStem === "tlān" && stem.stemId === "tlan-bottom"
    ? "tlān" : stem.classicalMatrix;

  if (constructionKind === "indefinite-relational-compound") {
    return buildPredicateRecord({
      predicateSegments: [
        buildPredicateSegment({morpheme: "ca", role: "downgraded-can-base",
          contextualRuleId: "can-long-a-shortens-before-ah-matrix"}),
        buildPredicateSegment({morpheme: "n", role: "retained-locative-matrix"}),
        buildPredicateSegment({morpheme: "ah", role: "indefinite-matrix"}),
      ],
      operationId: "can-indefinite-ah-compound",
      operationTrace: ["retain-exact-can-relational-parent", "downgrade-can-result-to-embed",
        "remove-can-vowel-length-before-ah-matrix", "attach-indefinite-ah-matrix"],
    });
  }
  if (constructionKind === "compound-embed") {
    if (sourceFrame.huanYolquiAbsolutiveLexicalization === true) {
      const innerPossessor = POSSESSOR_PREFIXES[sourceFrame.possessorId] || "";
      return buildPredicateRecord({
        predicateSegments: [
          buildPredicateSegment({
            morpheme: innerPossessor,
            role: "embedded-relational-possessor",
          }),
          buildPredicateSegment({
            morpheme: "huān",
            role: "relational-source",
          }),
          buildPredicateSegment({
            morpheme: "yōl",
            role: "lexicalized-agentive-matrix",
            contextualRuleId: "huan-yolqui-agentive-qui-lexicalization",
          }),
        ],
        operationId: HUAN_YOLQUI_OPERATION_ID,
        operationTrace: [
          "retain-inner-relational-possessor",
          "lexicalize-huan-plus-yolqui-as-huan-yol-stem",
          "delegate-absolutive-number-to-lesson-12-owner",
        ],
      });
    }
    if (!targetStem) {
      return { error: "target-matrix-stem-required" };
    }
    const relationalEmbed = matrix.replace("/", "").replace(/-$/u, "");
    let relationalSegments = buildPredicateSegmentsFromTypedCarrier(relationalEmbed, "relational-source");
    const targetSegments = buildPredicateSegmentsFromTypedCarrier(targetStem, "target-matrix");
    const targetInitial = targetSegments[0]?.morpheme || "";
    const operationTrace = ["retain-relational-source", "place-relational-stem-in-embed"];
    if (/n$/u.test(relationalEmbed) && /^p/u.test(targetInitial)) {
      relationalSegments = replaceFinalPredicateSegment(relationalSegments, (segment) => ({
        writtenCarrier: segment.writtenCarrier.replace(/n$/u, "m"),
        contextualRuleId: "relational-n-before-p-as-m",
      }));
      operationTrace.push("realize-n-before-p-as-m");
    } else if (/c$/u.test(relationalEmbed) && /^[ei]/u.test(targetInitial)) {
      relationalSegments = replaceFinalPredicateSegment(relationalSegments, (segment) => ({
        writtenCarrier: segment.writtenCarrier.replace(/c$/u, "qu"),
        contextualRuleId: "relational-c-before-front-vowel-as-qu",
      }));
      operationTrace.push("realize-c-before-front-vowel-as-qu");
    }
    operationTrace.push("attach-selected-target-matrix");
    return buildPredicateRecord({
      predicateSegments: [...relationalSegments, ...targetSegments],
      operationId: "relational-option-four-compound-embed",
      operationTrace,
    });
  }

  if (option === OPTION.ONE) {
    const operationTrace = ["select-simple-relational-predicate", "require-possessive-state"];
    let selectedMatrix = matrix.replace("/", "");
    if (stem.supportiveInitialI === true) {
      // The citation remains icpa-c. At the plain possessive boundary it
      // follows the same supportive-i source variant as ordinary nounstems
      // (47.2.2: nocpac, īcpac, tlacpac; contrast tēicpac).
      const sourceVariant = targetObject?.buildClassicalNahuatlNounstemSourceFrame?.(
        selectedMatrix,
        {
          state: STATE.POSSESSIVE,
          nounClass: "tli",
          classSelectionAuthority: "canonical-lexical-inventory",
          supportiveInitialI: true,
          selectedInitialVariant: [
            "1sg", "2sg", "1pl", "2pl", "3sg", "3common",
            "nonspecific-nonhuman",
          ].includes(sourceFrame.possessorId) ? "omitted" : "retained",
        },
      );
      if (sourceVariant?.authorizationStatus !== "authorized") {
        return { error: "relational-supportive-initial-i-source-variant-required" };
      }
      selectedMatrix = sourceVariant.selectedUseStem;
      operationTrace.push(
        sourceVariant.lexicalSelectionRecord?.selectedInitialVariant === "omitted"
          ? "select-possessive-supportive-i-less-nounstem-variant"
          : "retain-possessive-supportive-i-nounstem-variant",
      );
    }
    let predicateSegments = buildPredicateSegmentsFromTypedCarrier(selectedMatrix, "relational-matrix");
    if (affective !== "none") {
      if (!stem.affective) {
        return { error: "affective-formation-not-licensed-for-stem" };
      }
      predicateSegments = applyAffectiveBoundaryToSegments(predicateSegments, affective);
      operationTrace.push("embed-relational-stem-in-affective", "validate-adverbiality-with-final-co");
    }
    return buildPredicateRecord({
      predicateSegments,
      operationId: "relational-option-one-simple-possessive",
      operationTrace,
    });
  }

  if (sourceFrame.sourceCompositionFrame) {
    let predicateSegments = buildPredicateSegmentsFromSourceComposition(
      sourceFrame.sourceCompositionFrame,
    );
    const operationTrace = [
      "retain-typed-recursive-source-composition",
      "preserve-embed-matrix-bracketing",
      `apply-${sourceFrame.sourceCompositionFrame.branchId}`,
    ];
    if (affective !== "none") {
      if (!stem.affective) {
        return { error: "affective-formation-not-licensed-for-stem" };
      }
      predicateSegments = applyAffectiveBoundaryToSegments(
        predicateSegments,
        affective,
      );
      operationTrace.push(
        "embed-relational-stem-in-affective",
        "validate-adverbiality-with-final-co",
      );
    }
    return buildPredicateRecord({
      predicateSegments,
      operationId: "relational-option-two-typed-source-composition",
      operationTrace,
    });
  }

  if (!sourceStem && sourceKind !== "interrogative-empty") {
    return { error: "embedded-source-required" };
  }

  let predicateSegments = [];
  let operationId = option === OPTION.THREE
    ? "relational-option-three-linked-matrix"
    : "relational-option-two-integrated-matrix";
  const operationTrace = ["retain-typed-embedded-source"];
  const sourceSegments = buildPredicateSegmentsFromTypedCarrier(sourceStem, "embedded-source");

  if (stem.stemId === "n-locative") {
    if (formationId === "can-interrogative") {
      predicateSegments = [
        buildPredicateSegment({ morpheme: "cā", role: "interrogative-base" }),
        buildPredicateSegment({ morpheme: "n", role: "locative-matrix" }),
      ];
      operationTrace.push("form-interrogative-ca-n");
    } else if (formationId === "can-modified") {
      predicateSegments = [
        ...sourceSegments,
        buildPredicateSegment({ morpheme: "cā", role: "interrogative-base" }),
        buildPredicateSegment({ morpheme: "n", role: "locative-matrix" }),
      ];
      operationTrace.push("attach-modifier-to-ca-n");
    } else if (formationId === "present-yohua") {
      predicateSegments = [
        ...sourceSegments,
        buildPredicateSegment({ morpheme: "n", role: "locative-matrix" }),
      ];
      operationTrace.push("retain-present-predicate-yohua", "attach-locative-n");
    } else {
      const protectedSourceSegments = formationId.startsWith("imperfect-")
        && sourceSegments.at(-1)?.morpheme === "ya"
        ? [...sourceSegments.slice(0, -1), buildPredicateSegment({
          morpheme: "yā", role: "protected-imperfect-tense",
          contextualRuleId: "imperfect-ya-quantity-protected-by-locative-n",
        })] : sourceSegments;
      predicateSegments = [
        ...protectedSourceSegments,
        buildPredicateSegment({
          morpheme: endsInVowel(sourceStem) ? "n" : "ni",
          role: "locative-matrix",
        }),
      ];
      operationTrace.push(
        formationId.startsWith("imperfect-") ? "retain-nominalized-imperfect-predicate" : "retain-licensed-source-stem",
        endsInVowel(sourceStem) ? "attach-locative-n" : "insert-supportive-i-before-locative-n"
      );
    }
  } else if (stem.stemId === "yan-locative") {
    predicateSegments = [
      ...sourceSegments,
      buildPredicateSegment({ morpheme: "yā", role: "perfective-relational-matrix" }),
      buildPredicateSegment({ morpheme: "n", role: "locative-matrix" }),
    ];
    operationTrace.push("retain-perfective-core", "attach-locative-ya-n");
  } else if (stem.stemId === "co-c-specific-location") {
    const useCo = sourceFrame.sourceLexemeId === "tle-fire" || !endsInVowel(sourceStem);
    predicateSegments = [
      ...sourceSegments,
      buildPredicateSegment({ morpheme: useCo ? "co" : "c", role: "specific-location-matrix" }),
    ];
    operationTrace.push(useCo ? "select-co-after-consonant-or-fire" : "select-c-after-vowel");
  } else if (stem.stemId === "tlah-abundance-place") {
    const matrixMorpheme = /l$/u.test(sourceStem) ? "lah" : "tlah";
    predicateSegments = [
      ...sourceSegments,
      buildPredicateSegment({ morpheme: matrixMorpheme, role: "abundance-place-matrix" }),
    ];
    operationTrace.push("attach-abundance-tlah", matrixMorpheme === "lah" ? "realize-l-plus-tl-as-l-l" : "retain-boundary");
  } else if (stem.stemId === "pa-frequency") {
    const frequencyAssimilates = /[my]$/u.test(sourceStem);
    predicateSegments = applyFrequencyBoundaryToSegments(sourceSegments);
    operationTrace.push("attach-frequency-pa", frequencyAssimilates ? "realize-frequency-assimilation" : "retain-boundary");
  } else if (stem.stemId === "tlan-bottom" && option === OPTION.TWO && /l$/u.test(sourceStem)) {
    predicateSegments = [
      ...sourceSegments,
      buildPredicateSegment({ morpheme: "lan", role: "integrated-relational-matrix" }),
    ];
    operationTrace.push("attach-integrated-relational-matrix", "realize-l-plus-tl-as-ll");
  } else if (stem.stemId === "nal-far-bank") {
    predicateSegments = [
      ...buildPredicateSegmentsFromTypedCarrier("ā", "water-source"),
      buildPredicateSegment({ morpheme: "nāl", role: "far-bank-matrix" }),
    ];
    operationTrace.push("require-water-embed", "attach-far-bank-nal");
  } else if (option === OPTION.THREE) {
    if (lexicalExceptionId === "ohtli-ca") {
      predicateSegments = [
        buildPredicateSegment({ morpheme: "oh", role: "lexical-exception-source" }),
        buildPredicateSegment({ morpheme: "tli", role: "retained-absolutive" }),
        buildPredicateSegment({ morpheme: "ca", role: "linked-relational-matrix" }),
      ];
      operationTrace.push("apply-licensed-ohtli-ca-retention");
    } else {
      const normalizedMatrix = matrix.replace("/", "");
      const connective = /^[aeiouāēīō]/u.test(normalizedMatrix) ? "t" : "ti";
      predicateSegments = [
        ...sourceSegments,
        buildPredicateSegment({ morpheme: connective, role: "connective" }),
        ...buildPredicateSegmentsFromTypedCarrier(normalizedMatrix, "linked-relational-matrix"),
      ];
      operationTrace.push(
        /^[aeiouāēīō]/u.test(normalizedMatrix)
          ? "insert-connective-t"
          : "insert-connective-t-with-supportive-i",
        "attach-linked-relational-matrix"
      );
    }
  } else {
    predicateSegments = [
      ...sourceSegments,
      ...buildPredicateSegmentsFromTypedCarrier(matrix.replace("/", ""), "integrated-relational-matrix"),
    ];
    operationTrace.push("attach-integrated-relational-matrix");
  }

  if (affective !== "none") {
    if (!stem.affective) {
      return { error: "affective-formation-not-licensed-for-stem" };
    }
    predicateSegments = applyAffectiveBoundaryToSegments(predicateSegments, affective);
    operationTrace.push("embed-relational-stem-in-affective", "validate-adverbiality-with-final-co");
  }

  if (stem.stemId === "co-c-specific-location" && sourceStem === "top"
    && sourceFrame.upstreamSourceCarrier?.exactOrdinaryNncResult) {
    predicateSegments = predicateSegments.map(segment => segment.morpheme === "top"
      ? {...segment, writtenCarrier: "tōp"} : segment);
  }
  const firstOccasion = stem.stemId === "pa-frequency" && option === OPTION.TWO
    && sourceFrame.sourceKind === "quantitive" && sourceStem === "ach-to"
    && sourceFrame.subjectMode === "adverbialized" && sourceFrame.state === STATE.ABSOLUTIVE
    && affective === "none";
  return buildPredicateRecord({
    predicateSegments,
    operationId,
    operationTrace,
    ...(firstOccasion ? {nounConnector: "⎕"} : {}),
  });
}

function buildDerivedPredicate(sourceFrame) {
  const source = sourceFrame.predicateStemFrame.sourceStem;
  if (!source) {
    return { error: "typed-relational-source-required" };
  }
  const sourceSegments = buildPredicateSegmentsFromTypedCarrier(source, "derived-relational-source");
  if (sourceFrame.constructionKind === "associated-entity") {
    const sourceEndsInCoOrC = /(?:co|c)$/u.test(source);
    const baseSegments = sourceEndsInCoOrC
      ? removeFinalSemanticSuffix(sourceSegments, ["co", "c"])
      : sourceSegments;
    return buildPredicateRecord({
      predicateSegments: [
        ...baseSegments,
        buildPredicateSegment({ morpheme: "ca", role: "associated-entity-matrix" }),
      ],
      nounConnector: "tl",
      operationId: "relational-associated-entity-ca",
      operationTrace: [
        "consume-compound-relational-source",
        ...(sourceEndsInCoOrC ? ["replace-final-co-or-c-with-silent-variant"] : []),
        "attach-associated-entity-ca",
      ],
    });
  }
  if (sourceFrame.constructionKind === "pertinency") {
    return buildPredicateRecord({
      predicateSegments: [
        ...sourceSegments,
        buildPredicateSegment({ morpheme: "yō", role: "pertinency-matrix" }),
      ],
      nounConnector: "tl",
      operationId: sourceFrame.pertinencySourceKind === "associated-entity"
        ? "relational-pertinency-from-associated-entity"
        : "relational-pertinency-direct",
      operationTrace: [
        sourceFrame.pertinencySourceKind === "associated-entity"
          ? "consume-associated-entity-stem"
          : "consume-adverbialized-relational-stem",
        "attach-pertinency-yo",
      ],
    });
  }
  return { error: "derived-construction-kind-invalid" };
}

function buildFormulaAndSurface(targetObject, sourceFrame, predicateRecord, normalNumberFrame = null) {
  const state = sourceFrame.state;
  const supportiveIhti = state === STATE.POSSESSIVE && sourceFrame.possessorId === "3sg"
    && sourceFrame.stemId === "co-c-specific-location"
    && sourceFrame.option === "option-two"
    && predicateRecord.formulaPredicate === "ihti-c"
    && predicateRecord.writtenPredicate === "ihtic";
  const formulaPredicate = supportiveIhti ? "hti-c" : predicateRecord.formulaPredicate;
  const writtenPredicate = supportiveIhti ? "htic" : predicateRecord.writtenPredicate;
  const predicateSegments = supportiveIhti
    ? predicateRecord.predicateSegments.map(segment => segment.role === "embedded-source"
      ? {...segment, formulaCarrier: "hti", writtenCarrier: "hti"}
      : segment)
    : predicateRecord.predicateSegments;

  // The issued impersonal brightness locative retains the locative y.
  const brightnessLocative = sourceFrame.stemId === "yan-locative"
    && sourceFrame.formationId === "perfective-impersonal-tla"
    && sourceFrame.upstreamSourceCarrier?.ownerResult?.normalizedRequest?.sourceStem === "nēci"
    && writtenPredicate === "tlanēzyān";
  const predicateSurface = brightnessLocative ? writtenPredicate : realizeClassicalTranscription(writtenPredicate);
  const possessorStateFrame = state === STATE.POSSESSIVE && sourceFrame.possessorId === "3pl"
    ? targetObject.buildClassicalNahuatlPossessiveStateFrame?.({
        possessor: "3pl", subject: sourceFrame.subjectId || "3sg", stem: writtenPredicate,
        nounstemRelationKind: "relational",
      }) : null;
  const canonicalPossessorDyad = possessorStateFrame?.authorizationStatus === "authorized"
    ? possessorStateFrame.slots : null;
  const possessorClassical = state === STATE.POSSESSIVE
    ? canonicalPossessorDyad ? canonicalPossessorDyad.map(slot => slot.carrier === "Ø" || slot.carrier === "0" ? "" : slot.carrier).join("")
      : POSSESSOR_PREFIXES[sourceFrame.possessorId] || ""
    : "";
  const writtenPossessor = supportiveIhti ? "i" : possessorClassical;
  const possessorSurface = realizeClassicalTranscription(writtenPossessor);
  const normalSubject = sourceFrame.subjectMode === "normal";
  const subjectClassical = normalSubject ? SUBJECT_PREFIXES[sourceFrame.subjectId] || "" : "";
  const subjectSurface = realizeClassicalTranscription(subjectClassical);
  const nounConnector = normalNumberFrame
    ? normalNumberFrame.num1 === "0" ? "" : normalNumberFrame.num1
    : sourceFrame.adverbializationDegree === "second"
    ? "⎕"
    : sourceFrame.nounConnector || predicateRecord.nounConnector || "";
  const nounConnectorSurface = nounConnector === "⎕"
    ? "" : realizeClassicalTranscription(nounConnector);
  const pluralConnector = normalNumberFrame
    ? normalNumberFrame.num2 === "0" ? "" : normalNumberFrame.num2
    : sourceFrame.numberConnector || "";
  const pluralConnectorSurface = realizeClassicalTranscription(pluralConnector);
  const formula = state === STATE.POSSESSIVE
    ? `#${normalSubject ? subjectClassical || "Ø" : "Ø"}-Ø+${canonicalPossessorDyad ? canonicalPossessorDyad.map(slot => slot.carrier || "Ø").join("-") : `${possessorClassical || "Ø"}-Ø`}(${formulaPredicate})${nounConnector || "Ø"}-${pluralConnector || "Ø"}#`
    : `#${normalSubject ? subjectClassical || "Ø" : "Ø"}-Ø(${formulaPredicate})${nounConnector || "Ø"}-${pluralConnector || "Ø"}#`;
  const fallbackSurface = `${subjectSurface}${possessorSurface}${predicateSurface}${nounConnectorSurface}${pluralConnectorSurface}`;
  const lesson2Parts = [
    normalSubject && subjectClassical
      ? { role: "subject-person", value: subjectClassical }
      : null,
    state === STATE.POSSESSIVE && possessorClassical
      ? { role: "possessor-person", value: writtenPossessor }
      : null,
    ...(brightnessLocative ? [{role: "relational-predicate", value: writtenPredicate}]
      : predicateSegments
      .map((segment, index) => segment.writtenCarrier
        ? {
          role: index
            ? `relational-predicate-${index + 1}`
            : "relational-predicate",
          value: segment.writtenCarrier,
        }
        : null)
      .filter(Boolean)),
    nounConnector && nounConnector !== "⎕"
      ? { role: "noun-connector", value: nounConnector }
      : null,
    pluralConnector
      ? { role: "number-connector", value: pluralConnector }
      : null,
  ].filter(Boolean);
  const lesson2WritingSource =
    typeof targetObject?.issueClassicalNahuatlLesson2WritingSource
      === "function"
      ? targetObject.issueClassicalNahuatlLesson2WritingSource({
        parts: lesson2Parts,
        boundaryKind: "typed-relational-nnc-slots",
      })
      : null;
  const lesson2WrittenResult = lesson2WritingSource
    && typeof targetObject?.writeClassicalNahuatlLesson2Result === "function"
    ? targetObject.writeClassicalNahuatlLesson2Result(
      lesson2WritingSource,
    )
    : null;
  const lesson2WritingAuthorized = Boolean(
    lesson2WrittenResult?.authorizationStatus === "authorized"
    && lesson2WrittenResult.writtenByLesson2 === true
    && typeof targetObject?.isClassicalNahuatlLesson2WrittenResult
      === "function"
    && targetObject.isClassicalNahuatlLesson2WrittenResult(
      lesson2WrittenResult,
    )
  );
  const surface = lesson2WritingAuthorized
    ? lesson2WrittenResult.surface
    : fallbackSurface;
  const formulaSlots = freeze({
    subject: subjectClassical,
    possessor: possessorClassical,
    predicate: formulaPredicate,
    writtenPredicate,
    nounConnector,
    numberConnector: pluralConnector,
    state,
    subjectMode: sourceFrame.subjectMode,
  });
  const writtenSlots = freeze({
    subject: subjectSurface,
    possessor: possessorSurface,
    predicate: predicateSurface,
    nounConnector: nounConnectorSurface,
    numberConnector: pluralConnectorSurface,
    state,
    subjectMode: sourceFrame.subjectMode,
  });
  return {
    predicate: writtenPredicate,
    formulaPredicate,
    writtenPredicate,
    predicateSegments,
    predicateSurface,
    possessorSurface,
    possessorStateFrame: canonicalPossessorDyad ? possessorStateFrame : null,
    subjectSurface,
    nounConnector,
    numberConnector: pluralConnector,
    formula,
    surface,
    lesson2WrittenResult: lesson2WritingAuthorized
      ? lesson2WrittenResult
      : null,
    formulaSlots,
    writtenSlots,
    formulaProjection: freeze({
      kind: "classical-nahuatl-relational-nnc-formula-projection",
      sourceKind: "typed-predicate-segments-and-typed-nnc-slots",
      predicateProjection: predicateRecord.formulaProjection,
      slots: formulaSlots,
      result: formula,
      formulaRealization: formula,
      derivedFromWrittenProjection: false,
    }),
    writtenProjection: freeze({
      kind: "classical-nahuatl-relational-nnc-written-projection",
      sourceKind: "typed-predicate-segments-and-typed-nnc-slots",
      predicateProjection: predicateRecord.writtenProjection,
      slots: writtenSlots,
      result: surface,
      surfaceRealization: surface,
      derivedFromFormulaProjection: false,
    }),
    formulaDerivedFromWritten: false,
    writtenDerivedFromFormula: false,
  };
}

const ISSUED_RELATIONAL_DECISIONS = new WeakSet();
function isClassicalNahuatlIssuedRelationalNncDecision(frame = null) {
  return ISSUED_RELATIONAL_DECISIONS.has(frame) && Object.isFrozen(frame)
    && frame.kind === "classical-nahuatl-relational-nnc-relational-result"
    && ["authorized", "blocked"].includes(frame.authorizationStatus);
}
function makeBlocked(request, diagnostics, partial = {}, choices = freeze({})) {
  const result = withRelationalDecision({
    kind: "classical-nahuatl-relational-nnc-relational-result",
    contractKind: "classical-nahuatl-relational-nnc-relational-result",
    version: 1,
    authorizationStatus: "blocked",
    generationAllowed: false,
    supported: false,
    result: "—",
    surface: "",
    surfaceForms: [],
    formula: "",
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
    callerSuppliedAuthorityAccepted: false,
    lessonMetadataAuthority: false,
    diagnostics: freeze([...diagnostics]),
    requestSnapshot: freeze({
      nounstemKind: String(request?.nounstem?.kind || ""),
      stemId: normalizeToken(request?.nounstem?.stemId),
      formation: normalizeToken(request?.nounstem?.formation),
      operation: normalizeToken(request?.nounstem?.operation || "relational-nnc"),
    }),
    ...partial,
  }, choices);
  ISSUED_RELATIONAL_DECISIONS.add(result);
  return result;
}

function resolveOwnerIssuedDerivedSourceCarrier(
  targetObject,
  normalized,
  issuedUpstreamSourceCarriers,
  selectedImperfectPredicateSources,
) {
  const townOwner = normalized.upstreamResult;
  if (normalized.stemId === "n-locative"
    && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(townOwner) === true
    && townOwner.constructionKind === "ownerhood") {
    const operation = townOwner.operationFrame;
    const exactNoun = operation?.ownerhoodSourceCaptureFrame?.canonicalNncResult;
    const stem = exactNoun?.sourceFrame?.stem;
    if (operation?.ownerhoodMatrix !== "huā"
      || targetObject.isClassicalNahuatlOrdinaryNncResult?.(exactNoun) !== true
      || !["ā", "tepē"].includes(stem) || exactNoun.sourceFrame.sourceClass !== "tl-1-a"
      || operation.targetStems?.restrictedUse !== `${stem}-huah-0`
      || normalized.option !== OPTION.TWO || normalized.constructionKind !== "relational-nnc"
      || normalized.state !== STATE.ABSOLUTIVE || !normalized.stateSupplied || normalized.possessorId
      || normalized.subjectMode !== "adverbialized" || normalized.subjectId !== "3common"
      || normalized.sourceStem || normalized.sourceEmbedStem || normalized.affective !== "none") {
      return {diagnostics: ["exact-town-site-ownerhood-source-required"], carrier: null, normalized};
    }
    const sourceStem = `${stem}-huah-cā`;
    const capability = freeze({
      kind: "classical-nahuatl-ownerhood-relic-n-locative-capability",
      authorizationStatus: "authorized", sourceSection: "52.6", absolutiveTownSite: true,
      exactOwnerhoodParent: townOwner, exactSourceNncResult: exactNoun,
      exactPossessiveStateFrame: null, possessorId: "", generalUsePredicateStem: sourceStem,
    });
    const carrier = freeze({
      kind: "classical-nahuatl-relational-derived-source-carrier", version: 1,
      authorizationStatus: "authorized", ownerOperationId: "ownerhood-town-site",
      ownerResult: townOwner, ownerhoodRelicLocativeCapability: capability,
      sourceKind: "nounstem", sourceFormation: "plain-nounstem",
      sourceVoice: "not-applicable", sourceStem,
      typedSourceAuthority: true, callerSuppliedAuthorityAccepted: false,
    });
    issuedUpstreamSourceCarriers.add(carrier);
    return {diagnostics: [], carrier, normalized: {...normalized,
      sourceKind: "nounstem", formationId: "plain-nounstem", sourceVoice: "not-applicable",
      sourceStem, sourceEmbedStem: sourceStem}};
  }
  const containerLocative = normalized.stemId === "co-c-specific-location"
    && normalized.option === OPTION.TWO && normalized.formationId === "ordinary-specific-location"
    && normalized.sourceMatrixStem === "co";
  const weatherLocative = normalized.stemId === "tlan-bottom"
    && normalized.option === OPTION.THREE && normalized.formationId === "plain-nounstem"
    && normalized.sourceMatrixStem === "tlan";
  if ((containerLocative || weatherLocative) && normalized.upstreamResult) {
    const exact = normalized.upstreamResult;
    const source = exact.sourceFrame;
    const operation = exact.operationFrame;
    const stems = containerLocative ? ["top", "petlacal"] : ["mix", "āyauh"];
    if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(exact) !== true
      || !stems.includes(source?.stem) || source.sourceClass !== "tli-1"
      || operation?.state !== STATE.ABSOLUTIVE || operation.predicateFormation !== "source-stem"
      || normalized.constructionKind !== "relational-nnc"
      || normalized.sourceKind !== "nounstem" || normalized.sourceMode !== "embed-matrix"
      || normalized.sourceStem || normalized.sourceEmbedStem
      || normalized.state !== STATE.ABSOLUTIVE || normalized.possessorId
      || normalized.subjectMode !== "adverbialized" || normalized.affective !== "none") {
      return {diagnostics: ["exact-lexical-pair-location-source-required"], carrier: null, normalized};
    }
    const sourceStem = source.stem;
    const carrier = freeze({
      kind: "classical-nahuatl-relational-derived-source-carrier", version: 1,
      authorizationStatus: "authorized", ownerOperationId: containerLocative
        ? "ordinary-specific-location" : "ordinary-connective-tlan",
      ownerResult: exact, ownerSource: source, exactOrdinaryNncResult: exact,
      exactOrdinaryNncSourceFrame: source, exactOrdinaryNncOperationFrame: operation,
      sourceKind: "nounstem", sourceFormation: normalized.formationId,
      sourceVoice: "not-applicable", sourceStem,
      typedSourceAuthority: true, callerSuppliedAuthorityAccepted: false,
    });
    issuedUpstreamSourceCarriers.add(carrier);
    return {diagnostics: [], carrier, normalized: {...normalized,
      sourceStem, sourceEmbedStem: sourceStem, sourceVoice: "not-applicable"}};
  }
  if (normalized.formationId === "ordinary-specific-location"
    && normalized.stemId === "co-c-specific-location" && normalized.option === OPTION.TWO
    && normalized.sourceMatrixStem === "c") {
    const exact = normalized.upstreamResult;
    if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(exact) === true
      && exact.sourceFrame?.stem === "yāō" && exact.sourceFrame.sourceClass === "tl-1-a"
      && exact.operationFrame?.state === STATE.POSSESSIVE && exact.operationFrame.possessor === "1sg"
      && normalized.constructionKind === "relational-nnc" && normalized.state === STATE.ABSOLUTIVE
      && normalized.subjectMode === "adverbialized" && !normalized.possessorId
      && normalized.sourceKind === "nounstem" && normalized.sourceMode === "embed-matrix"
      && !normalized.sourceStem && !normalized.sourceEmbedStem && normalized.affective === "none") {
      const sourceStem = exact.sourceFrame.stem;
      const carrier = freeze({
        kind: "classical-nahuatl-relational-derived-source-carrier", version: 1,
        authorizationStatus: "authorized", ownerOperationId: "ordinary-specific-location",
        ownerResult: exact, ownerSource: exact.sourceFrame, exactOrdinaryNncResult: exact,
        sourceKind: "nounstem", sourceFormation: "ordinary-specific-location",
        sourceVoice: "not-applicable", sourceStem,
        typedSourceAuthority: true, callerSuppliedAuthorityAccepted: false,
      });
      issuedUpstreamSourceCarriers.add(carrier);
      return {diagnostics: [], carrier, normalized: {...normalized,
        sourceStem, sourceEmbedStem: sourceStem, sourceVoice: "not-applicable"}};
    }
  }
  if (normalized.formationId === "ordinary-specific-location") {
    const exact = normalized.upstreamResult;
    const facts = exact?.sourceAuthorizationFrame?.lexicalFacts;
    const embed = facts?.capturedEmbedResult;
    const matrix = facts?.capturedMatrixNncResult;
    const sourceStem = exact?.operationFrame?.compoundStem;
    const school = sourceStem === "cal-me-ca"
      && embed?.sourceFrame?.stem === "cal" && embed.sourceFrame.sourceClass === "tli-1"
      && matrix?.sourceFrame?.stem === "me-ca" && ["tl-1-a", "tl-1-b"].includes(matrix.sourceFrame.sourceClass);
    const rockCranny = sourceStem === "tē-cama"
      && embed?.sourceFrame?.stem === "tē" && embed.sourceFrame.sourceClass === "tl-1-a"
      && matrix?.sourceFrame?.stem === "cama" && matrix.sourceFrame.sourceClass === "tl-1-a";
    if (targetObject.isClassicalNahuatlNominalConstructionResult?.(exact) !== true
      || exact.constructionKind !== "compound-nnc"
      || exact.sourceFrame?.structure !== "integrated" || exact.operationFrame?.embedRole !== "association"
      || exact.operationFrame?.state !== STATE.ABSOLUTIVE || !(school || rockCranny)
      || targetObject.isClassicalNahuatlOrdinaryNncResult?.(embed) !== true
      || targetObject.isClassicalNahuatlOrdinaryNncResult?.(matrix) !== true
      || normalized.stemId !== "co-c-specific-location" || normalized.option !== OPTION.TWO
      || normalized.constructionKind !== "relational-nnc" || normalized.state !== STATE.ABSOLUTIVE
      || normalized.possessorId || normalized.subjectMode !== "adverbialized"
      || normalized.sourceKind !== "nounstem" || normalized.sourceMode !== "embed-matrix"
      || normalized.sourceMatrixStem !== "c" || normalized.sourceStem || normalized.sourceEmbedStem
      || normalized.affective !== "none") {
      return {diagnostics: ["canonical-school-location-source-required"], carrier: null, normalized};
    }
    const carrier = freeze({
      kind: "classical-nahuatl-relational-derived-source-carrier", version: 1,
      authorizationStatus: "authorized", ownerOperationId: "ordinary-specific-location",
      ownerResult: exact, ownerSource: exact.sourceFrame,
      ...(school ? {exactHouseResult: embed, exactRopeResult: matrix} : {exactRockCranny: true}),
      sourceKind: "nounstem", sourceFormation: "ordinary-specific-location",
      sourceVoice: "not-applicable", sourceStem,
      typedSourceAuthority: true, callerSuppliedAuthorityAccepted: false,
    });
    issuedUpstreamSourceCarriers.add(carrier);
    return {diagnostics: [], carrier, normalized: {...normalized,
      sourceStem, sourceEmbedStem: sourceStem, sourceVoice: "not-applicable"}};
  }
  if (normalized.formationId === "possessed-specific-location") {
    const exact = normalized.upstreamResult;
    const projection = targetObject.getClassicalNahuatlNncContinuationSourceConstituents?.(exact);
    const lexical = projection?.canonicalSourceFrame;
    const predicate = exact?.typedSlotFrame?.slots?.predicate;
    const stem = predicate?.stem;
    const attestedBack = stem === "tepotz"
      && lexical?.lexicalEntryId === "open-nounstem:tepotz:tli-1"
      && lexical.naturalPossessionPolicy === "ordinary"
      && normalized.possessorId === "1sg";
    if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(exact) !== true
      || projection?.canonicalResultFrame !== exact
      || (!attestedBack && (lexical?.lexicalEntryId !== `ordinary-nounstem:${lexical?.stem}`
        || lexical?.naturalPossessionPolicy !== "naturally-possessed"))
      || exact.operationFrame?.state !== "possessive" || !exact.operationFrame?.possessor
      || !stem || normalized.stemId !== "co-c-specific-location" || normalized.option !== OPTION.TWO
      || normalized.state !== STATE.POSSESSIVE || normalized.possessorId !== exact.operationFrame.possessor
      || normalized.subjectMode !== "normal" || normalized.subjectId !== "3common"
      || normalized.sourceKind !== "possessed-stem"
      || normalized.sourceMatrixStem !== (/[aeiouāēīō]$/u.test(stem) ? "c" : "co")
      || normalized.sourceStem || normalized.sourceEmbedStem) {
      return {diagnostics: ["canonical-possessed-specific-location-coordinates-required"], carrier: null, normalized};
    }
    const identity = freeze({
      kind: "classical-nahuatl-possessed-specific-location-identity-frame", version: 1,
      authorizationStatus: "authorized", exactOrdinaryNncResult: exact,
      exactOrdinaryNncSourceFrame: lexical, exactOrdinaryNncOperationFrame: exact.operationFrame,
      canonicalSourceClass: lexical.sourceClass, naturalPossessionPolicy: lexical.naturalPossessionPolicy,
      exactRestrictedUsePredicate: predicate,
    });
    const relationalCompoundNounstemCapability = lexical.stem === "nāhua" ? freeze({
      kind: "classical-nahuatl-relational-c-compound-nounstem-capability", version: 1,
      authorizationStatus: "authorized", exactNahuaIdentityFrame: identity,
      exactOrdinaryNncResult: exact, typedCarrier: `${stem}-${normalized.sourceMatrixStem}`,
      sourceNounClass: "tli", sourceNounSubclass: "1", lexicalVicinityAuthority: true,
    }) : null;
    const carrier = freeze({
      kind: "classical-nahuatl-relational-derived-source-carrier", version: 1,
      authorizationStatus: "authorized", ownerOperationId: "possessed-specific-location",
      ownerResult: exact, ownerSource: lexical, exactOrdinaryNncResult: exact,
      exactOrdinaryNncSourceFrame: lexical, exactOrdinaryNncOperationFrame: exact.operationFrame,
      possessedSpecificLocationIdentityFrame: identity, relationalCompoundNounstemCapability,
      sourceKind: "possessed-stem", sourceFormation: "possessed-specific-location", sourceStem: stem,
      sourceSegments: freeze([freeze({morpheme: stem, role: "possessed-source",
        typedCarrier: stem, formulaCarrier: stem, writtenCarrier: stem})]),
      typedSourceAuthority: true, callerSuppliedAuthorityAccepted: false,
    });
    issuedUpstreamSourceCarriers.add(carrier);
    return {diagnostics: [], carrier, normalized: {...normalized,
      sourceStem: stem, sourceEmbedStem: stem, sourceVoice: "not-applicable"}};
  }
  if (normalized.selectedImperfectPredicateSourceSupplied) {
    const selected = normalized.selectedImperfectPredicateSource;
    const blocked = reason => ({diagnostics: [reason], carrier: null, normalized});
    if (!isSelectedImperfectPredicateSource(selected, selectedImperfectPredicateSources)) {
      return blocked("private-selected-imperfect-predicate-source-required");
    }
    if (normalized.stemId !== "n-locative" || normalized.option !== OPTION.TWO
      || normalized.constructionKind !== "relational-nnc"
      || normalized.formationId !== "imperfect-active"
      || normalized.sourceKind !== "incorporated-adverb-imperfect-predicate"
      || normalized.sourceVoice !== "active"
      || normalized.subjectMode !== "adverbialized"
      || !["3common", "3sg"].includes(normalized.subjectId)
      || normalized.stateSupplied && normalized.state !== STATE.ABSOLUTIVE
      || normalized.possessorId || normalized.upstreamResult
      || normalized.affective !== "none" || normalized.sourceCompositionSupplied
      || !["", "0"].includes(normalized.nounConnector)
      || !["", "0"].includes(normalized.numberConnector)
      || normalized.sourceMode && normalized.sourceMode !== "embed-matrix"
      || normalized.sourceMatrixStem && normalized.sourceMatrixStem !== "n"
      || [normalized.sourceStem, normalized.sourceEmbedStem].some(value => value && value !== selected.sourceStem)) {
      return blocked("selected-imperfect-predicate-n-absolutive-cell-required");
    }
    const carrier = freeze({
      kind: "classical-nahuatl-relational-derived-source-carrier",
      contractKind: "classical-nahuatl-relational-derived-source-carrier", version: 1,
      ownerOperationId: "selected-structured-imperfect-predicate-source",
      ownerResult: null, canonicalSelectedSourceFrame: selected,
      sourceKind: selected.sourceKind, sourceFormation: selected.sourceFormation,
      sourceVoice: selected.sourceVoice, sourceStem: selected.sourceStem,
      sourceState: STATE.ABSOLUTIVE, typedSourceAuthority: true,
      callerSuppliedAuthorityAccepted: false, formulaStringAuthority: false,
      surfaceStringAuthority: false, lessonMetadataAuthority: false,
    });
    issuedUpstreamSourceCarriers.add(carrier);
    return {diagnostics: [], carrier, normalized: {...normalized,
      sourceStem: selected.sourceStem, sourceEmbedStem: selected.sourceStem,
      sourceMatrixStem: "n", sourceMode: "embed-matrix", state: STATE.ABSOLUTIVE}};
  }
  if (normalized.formationId === "event-anaphoric-possessor") {
    const parent = normalized.upstreamResult;
    const blocked = reason => ({diagnostics: [reason], carrier: null, normalized});
    if (targetObject?.isClassicalNahuatlVncSentenceResultFrame?.(parent) !== true) {
      return blocked("canonical-whole-event-source-required");
    }
    if (normalized.stemId !== "huan-company" || normalized.option !== OPTION.ONE
      || normalized.constructionKind !== "relational-nnc" || normalized.state !== STATE.POSSESSIVE
      || normalized.possessorId !== "3common" || normalized.subjectMode !== "adverbialized"
      || normalized.sourceKindSupplied && normalized.sourceKind !== "possessor") {
      return blocked("event-anaphoric-relational-possessor-scope-mismatch");
    }
    const sourceStem = findStem(normalized.stemId).classicalMatrix;
    if (normalized.sourceStemSupplied && normalized.sourceStem !== sourceStem) {
      return blocked("caller-derived-source-claim-mismatch");
    }
    const carrier = freeze({kind: "classical-nahuatl-relational-derived-source-carrier",
      contractKind: "classical-nahuatl-relational-derived-source-carrier", version: 1,
      ownerOperationId: "vnc:sentence-result", ownerResult: parent,
      sourceKind: "possessor", sourceFormation: normalized.formationId,
      sourceVoice: "not-applicable", sourceStem, possessorReferentKind: "whole-event",
      typedSourceAuthority: true, callerSuppliedAuthorityAccepted: false,
      formulaStringAuthority: false, surfaceStringAuthority: false, lessonMetadataAuthority: false});
    issuedUpstreamSourceCarriers.add(carrier);
    return {diagnostics: [], carrier, normalized: {...normalized,
      sourceKind: "possessor", sourceVoice: "not-applicable", sourceStem}};
  }
  if (normalized.formationId === "relational-nnc-predicate") {
    const parent = normalized.upstreamResult;
    const source = parent?.sourceFrame;
    const blocked = reason => ({diagnostics: [reason], carrier: null, normalized});
    if (targetObject?.isClassicalNahuatlRelationalResult?.(parent) !== true) {
      return blocked("canonical-relational-upstream-result-required");
    }
    const wholeDirectionalEmbed = source?.stem?.stemId === "huic-direction";
    if (normalized.stemId !== "pa-direction" || normalized.option !== OPTION.TWO
      || normalized.constructionKind !== "relational-nnc"
      || (!wholeDirectionalEmbed && source?.stem?.stemId !== "co-c-specific-location")
      || source.constructionKind !== "relational-nnc" || source.affective !== "none"
      || source.negative === true || normalized.negative === true
      || (wholeDirectionalEmbed
        ? normalized.state !== STATE.ABSOLUTIVE || normalized.possessorId !== ""
          || source.subjectMode !== "adverbialized"
        : source.state !== normalized.state || source.possessorId !== normalized.possessorId)
      || source.subjectMode !== normalized.subjectMode) {
      return blocked("relational-direction-source-scope-mismatch");
    }
    // §47.1.2 embeds the whole huīc expression: its inner possessor belongs
    // inside the compound, while lexical ah is already a predicate segment.
    const predicateSegments = parent.operationFrame?.predicateStemFrame?.predicateSegments;
    const stateSegments = wholeDirectionalEmbed
      ? (parent.nncSlotFrame?.slots?.state?.slots || [])
        .filter(slot => slot.carrier && !["Ø", "0"].includes(slot.carrier))
        .map(slot => buildPredicateSegment({morpheme: slot.carrier, role: "embedded-possessor"}))
      : [];
    const segments = Array.isArray(predicateSegments) ? [...stateSegments, ...predicateSegments] : null;
    const sourceStem = Array.isArray(segments)
      ? segments.map(segment => normalizeStemText(segment?.morpheme)).filter(Boolean).join("-") : "";
    if (!sourceStem || [normalized.sourceStem, normalized.sourceEmbedStem].some(value => value && value !== sourceStem)
      || normalized.sourceKindSupplied && normalized.sourceKind !== "relational-compound") {
      return blocked("caller-derived-source-claim-mismatch");
    }
    const carrier = freeze({kind: "classical-nahuatl-relational-derived-source-carrier",
      contractKind: "classical-nahuatl-relational-derived-source-carrier", version: 1,
      ownerOperationId: parent.operationFrame.operationId, ownerResult: parent,
      canonicalTypedSlotFrame: parent.nncSlotFrame,
      sourceKind: "relational-compound", sourceFormation: normalized.formationId,
      sourceVoice: "not-applicable", sourceStem, sourceSegments: segments,
      typedSourceAuthority: true, callerSuppliedAuthorityAccepted: false,
      formulaStringAuthority: false, surfaceStringAuthority: false, lessonMetadataAuthority: false});
    issuedUpstreamSourceCarriers.add(carrier);
    return {diagnostics: [], carrier, normalized: {...normalized,
      sourceKind: "relational-compound", sourceVoice: "not-applicable", sourceStem, sourceEmbedStem: sourceStem}};
  }
  // Andrews 46.3.2b: characteristic-yō keeps the state of its actual
  // nominal Source. Its final-vowel inflection is not the compound embed.
  if (normalized.formationId === "can-modified" && normalized.upstreamResult) {
    const exact = normalized.upstreamResult;
    if (targetObject?.isClassicalNahuatlPronominalNncSourceFrame?.(exact) === true
      && exact.familyId === "locative-modifier" && ["on", "ni"].includes(exact.stem)
      && normalized.stemId === "n-locative" && normalized.option === OPTION.TWO
      && normalized.constructionKind === "relational-nnc" && normalized.sourceKind === "interrogative-modifier"
      && normalized.state === STATE.ABSOLUTIVE && normalized.subjectMode === "adverbialized"
      && !normalized.possessorId && !normalized.sourceStem && !normalized.sourceEmbedStem
      && normalized.sourceMatrixStem === "n") {
      const carrier = freeze({kind: "classical-nahuatl-relational-derived-source-carrier",
        contractKind: "classical-nahuatl-relational-derived-source-carrier", version: 1,
        ownerOperationId: "nnc:pronominal-source", canonicalSourceFrame: exact,
        sourceKind: "interrogative-modifier", sourceFormation: "can-modified",
        sourceStem: exact.stem, typedSourceAuthority: true, callerSuppliedAuthorityAccepted: false});
      issuedUpstreamSourceCarriers.add(carrier);
      return {diagnostics: [], carrier, normalized: {...normalized,
        sourceVoice: "not-applicable", sourceStem: exact.stem, sourceEmbedStem: exact.stem}};
    }
    if (normalized.stemId === "co-c-specific-location" && normalized.sourceKind === "patientive-nounstem") {
      const verb = exact?.sourceFrame?.canonicalVncResult;
      if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(exact) !== true
        || exact.constructionKind !== "patientive"
        || exact.canonicalResult?.nncSlotFrame?.slots?.state?.arity !== "vacant"
        || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(verb) !== true
        || verb.vncApplicationFrame?.normalizedRequest?.sourceStem !== "yohua"
        || normalized.option !== OPTION.TWO || normalized.constructionKind !== "relational-nnc"
        || normalized.state !== STATE.ABSOLUTIVE || normalized.subjectMode !== "adverbialized"
        || normalized.sourceMode !== "embed-matrix" || normalized.sourceMatrixStem !== "c"
        || normalized.possessorId || normalized.sourceStem || normalized.sourceEmbedStem
        || normalized.affective !== "none") {
        return {diagnostics: ["canonical-night-patientive-location-source-required"], carrier: null, normalized};
      }
      const sourceStem = verb.vncApplicationFrame.normalizedRequest.sourceStem;
      const carrier = freeze({kind: "classical-nahuatl-relational-derived-source-carrier", version: 1,
        authorizationStatus: "authorized", ownerOperationId: "patientive-specific-location",
        ownerResult: exact, ownerSource: exact.sourceFrame, sourceKind: "patientive-nounstem",
        sourceFormation: "can-modified", sourceVoice: "not-applicable", sourceStem,
        typedSourceAuthority: true, callerSuppliedAuthorityAccepted: false});
      issuedUpstreamSourceCarriers.add(carrier);
      return {diagnostics: [], carrier, normalized: {...normalized,
        sourceKind: "nounstem", sourceStem, sourceEmbedStem: sourceStem, sourceVoice: "not-applicable"}};
    }
    const projection = targetObject?.getClassicalNahuatlNncContinuationSourceConstituents?.(exact);
    const lexical = projection?.canonicalSourceFrame;
    const blocked = reason => ({diagnostics: [reason], carrier: null, normalized});
    if (targetObject?.isClassicalNahuatlOrdinaryNncResult?.(exact) !== true
      || projection?.canonicalResultFrame !== exact
      || projection.stemOperation?.predicateFormation !== "source-stem"
      || lexical?.compoundSource !== true
      || lexical.nounClass !== "tl" || lexical.subclass !== "tl-1-b"
      || lexical.matrixStem !== "yō" || !lexical.embedStem
      || lexical.sourceConstituents?.length !== 2
      || lexical.sourceConstituents[0] !== lexical.embedStem
      || lexical.sourceConstituents[1] !== "yō"
      || lexical.stem !== `${lexical.embedStem}-yō`) {
      return blocked("canonical-characteristic-yo-nnc-source-required");
    }
    const sourceState = projection.state;
    const sourcePossessor = sourceState === STATE.POSSESSIVE ? projection.possessor : "";
    if (normalized.stemId !== "n-locative" || normalized.option !== OPTION.TWO
      || normalized.constructionKind !== "relational-nnc"
      || normalized.stateSupplied && normalized.state !== sourceState
      || normalized.possessorId && normalized.possessorId !== sourcePossessor
      || normalized.sourceKindSupplied && normalized.sourceKind !== "nounstem"
      || [normalized.sourceStem, normalized.sourceEmbedStem].some(value => value && value !== lexical.stem)) {
      return blocked("characteristic-yo-source-state-or-constituent-mismatch");
    }
    const carrier = freeze({kind: "classical-nahuatl-relational-derived-source-carrier",
      contractKind: "classical-nahuatl-relational-derived-source-carrier", version: 1,
      ownerOperationId: "nnc:ordinary", ownerResult: exact,
      canonicalSourceFrame: lexical, canonicalTypedSlotFrame: projection.typedSlotFrame,
      sourceKind: "nounstem", sourceFormation: "can-modified", sourceVoice: "not-applicable",
      sourceStem: lexical.stem, sourceState, sourcePossessor,
      typedSourceAuthority: true, callerSuppliedAuthorityAccepted: false,
      formulaStringAuthority: false, surfaceStringAuthority: false, lessonMetadataAuthority: false});
    issuedUpstreamSourceCarriers.add(carrier);
    return {diagnostics: [], carrier, normalized: {...normalized,
      sourceKind: "nounstem", sourceVoice: "not-applicable", sourceStem: lexical.stem,
      sourceEmbedStem: lexical.stem, state: sourceState, possessorId: sourcePossessor}};
  }
  if (normalized.formationId === "ordinary-nnc-general-use") {
    const exact = normalized.upstreamResult;
    const projection = targetObject?.getClassicalNahuatlNncContinuationSourceConstituents?.(exact);
    const blocked = reason => ({ diagnostics: [reason], carrier: null, normalized });
    if (targetObject?.isClassicalNahuatlOrdinaryNncResult?.(exact) !== true
      || projection?.canonicalResultFrame !== exact
      || projection.stemOperation?.predicateFormation !== "source-stem") {
      return blocked("canonical-ordinary-nnc-source-result-required");
    }
    const lexical = projection.canonicalSourceFrame;
    if ([normalized.sourceStem, normalized.sourceEmbedStem].some(value =>
      value && value !== lexical.stem)) {
      return blocked("caller-derived-source-claim-mismatch");
    }
    const useStem = targetObject.buildClassicalNahuatlNounstemSourceFrame?.(lexical.stem, {
      state: "absolutive", nounClass: lexical.nounClass,
      classSelectionAuthority: lexical.lexicalSelectionAuthority,
      classMembershipOptions: lexical.classMembershipOptions,
      generalUseShape: lexical.useShape,
      tlSubclass: String(lexical.subclass || "").replace(/^tl-/u, ""),
      ephemeralFinalVowel: lexical.ephemeralFinalVowel,
      truncationRepair: lexical.truncationRepair,
    });
    if (useStem?.authorizationStatus !== "authorized") {
      return blocked("ordinary-nnc-general-use-analysis-required");
    }
    // Andrews 31.1 retains the ephemeral a of subclass 2-B in compounds.
    const retainFinalA = useStem.subclassSourceShapeFrame?.tlSubclass === "2B"
      && useStem.generalUseShape === "truncated"
      && useStem.ephemeralFinalVowel === "a";
    const sourceStem = normalizeStemText(retainFinalA
      ? useStem.selectedRestrictedUseStem : useStem.generalUseStem);
    if (!sourceStem) return blocked("ordinary-nnc-general-use-stem-required");
    const carrier = freeze({
      kind: "classical-nahuatl-relational-derived-source-carrier",
      contractKind: "classical-nahuatl-relational-derived-source-carrier",
      version: 1, ownerOperationId: "nnc:ordinary", ownerResult: exact,
      sourceKind: normalized.sourceKind, sourceFormation: normalized.formationId,
      sourceVoice: "not-applicable", sourceStem, sourceUseStemFrame: useStem,
      typedSourceAuthority: true, callerSuppliedAuthorityAccepted: false,
      formulaStringAuthority: false, surfaceStringAuthority: false,
      lessonMetadataAuthority: false,
    });
    issuedUpstreamSourceCarriers.add(carrier);
    return {diagnostics: [], carrier, normalized: {...normalized,
      sourceStem, sourceEmbedStem: sourceStem, sourceVoice: "not-applicable"}};
  }
  const associatedEntityPertinency =
    normalized.constructionKind === "pertinency"
    && normalized.pertinencySourceKind === "associated-entity";
  if (associatedEntityPertinency) {
    const upstreamResult = normalized.upstreamResult;
    const ownerValidator =
      targetObject?.isClassicalNahuatlRelationalResult;
    if (
      typeof ownerValidator !== "function"
      || ownerValidator(upstreamResult) !== true
      || upstreamResult.constructionKind !== "associated-entity"
    ) {
      return {
        diagnostics: ["canonical-associated-entity-upstream-result-required"],
        carrier: null,
        normalized,
      };
    }
    const sourceSegments =
      upstreamResult.operationFrame?.predicateStemFrame?.predicateSegments;
    const sourceMorphemes = Array.isArray(sourceSegments)
      ? sourceSegments.map((segment) => normalizeStemText(segment?.morpheme))
      : [];
    if (
      !sourceMorphemes.length
      || sourceMorphemes.some((morpheme) => !morpheme)
    ) {
      return {
        diagnostics: ["associated-entity-upstream-typed-segments-required"],
        carrier: null,
        normalized,
      };
    }
    const sourceStem = sourceMorphemes.join("-");
    if (normalized.sourceStemSupplied && normalized.sourceStem !== sourceStem) {
      return {
        diagnostics: ["caller-derived-source-claim-mismatch"],
        carrier: null,
        normalized,
      };
    }
    const carrier = Object.freeze({
      kind: "classical-nahuatl-relational-derived-source-carrier",
      contractKind: "classical-nahuatl-relational-derived-source-carrier",
      version: 1,
      ownerOperationId: upstreamResult.operationFrame?.operationId || "",
      ownerResult: upstreamResult,
      sourceKind: "associated-entity",
      sourceFormation: "associated-entity",
      sourceVoice: "not-applicable",
      sourceStem,
      sourceSegments,
      typedSourceAuthority: true,
      callerSuppliedAuthorityAccepted: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      lessonMetadataAuthority: false,
    });
    issuedUpstreamSourceCarriers.add(carrier);
    return {
      diagnostics: [],
      carrier,
      normalized: {
        ...normalized,
        sourceKind: carrier.sourceKind,
        formationId: carrier.sourceFormation,
        sourceVoice: carrier.sourceVoice,
        sourceStem,
      },
    };
  }
  if (!OWNER_ISSUED_DERIVED_SOURCE_FORMATIONS.includes(normalized.formationId)) {
    return { diagnostics: [], carrier: null, normalized };
  }
  const upstreamResult = normalized.upstreamResult;
  if (!upstreamResult || typeof upstreamResult !== "object") {
    return {
      diagnostics: ["owner-issued-upstream-result-required"],
      carrier: null,
      normalized,
    };
  }

  let ownerOperationId = "";
  let sourceKind = "";
  let sourceFormation = normalized.formationId;
  let sourceVoice = "";
  let sourceStem = "";
  let sourcePossessor = "";
  let sourceSubjectFrame = null;

  if (["preterit-agentive", "active-action"].includes(normalized.formationId)) {
    const ownerValidator = targetObject?.isClassicalNahuatlDeverbalNncGrammarFrame;
    if (
      typeof ownerValidator !== "function"
      || ownerValidator(upstreamResult) !== true
    ) {
      return {
        diagnostics: ["canonical-deverbal-upstream-result-required"],
        carrier: null,
        normalized,
      };
    }
    const expectedOperationId = `predicate-nominalization:${normalized.formationId}`;
    if (upstreamResult.operationFrame?.operationId !== expectedOperationId) {
      return {
        diagnostics: ["deverbal-upstream-operation-mismatch"],
        carrier: null,
        normalized,
      };
    }
    sourceStem = normalizeStemText(
      upstreamResult.operationFrame?.targetStems?.generalUse,
    );
    if (!sourceStem) {
      return {
        diagnostics: ["deverbal-upstream-general-use-stem-required"],
        carrier: null,
        normalized,
      };
    }
    ownerOperationId = expectedOperationId;
    sourceKind = normalized.formationId === "preterit-agentive"
      ? "preterit-agentive-general-use"
      : "active-action";
    sourceVoice = normalizeToken(
      upstreamResult.operationFrame?.sourceVoice || "active",
    );
  } else {
    const ownerValidator = targetObject?.isClassicalNahuatlVncApplicationFrame;
    const exactImperfectSentenceApplication = normalized.formationId === "imperfect-active"
      && targetObject?.isClassicalNahuatlVncSentenceResultFrame?.(upstreamResult) === true
      && upstreamResult.vncApplicationFrame?.resultFrame === upstreamResult.canonicalResultFrame
      ? upstreamResult.vncApplicationFrame : null;
    const exactVncApplication = exactImperfectSentenceApplication || upstreamResult;
    const ownerIssuerValidator = targetObject?.isClassicalNahuatlVncApplicationIssuedFrame;
    if (
      typeof ownerValidator !== "function"
      || ownerValidator(exactVncApplication) !== true
      || typeof ownerIssuerValidator !== "function"
      || ownerIssuerValidator(exactVncApplication) !== true
    ) {
      return {
        diagnostics: ["canonical-vnc-upstream-result-required"],
        carrier: null,
        normalized,
      };
    }
    const vncResult = exactVncApplication.resultFrame;
    const formationLicense =
      VNC_DERIVED_SOURCE_FORMATIONS[normalized.formationId];
    const selectedVoiceOperation = normalizeToken(
      vncResult?.selectedVoiceOperation || "active",
    );
    const selectedSourceVoice = normalizeToken(
      vncResult?.selectedSourceVoice
      || exactVncApplication.normalizedRequest?.sourceVoice
      || vncResult?.selectedVoice
      || "active",
    );
    const selectedTense = normalizeToken(
      exactVncApplication.normalizedRequest?.tense
      || exactVncApplication.normalizedRequest?.semanticTense
      || "",
    );
    const selectedVoiceMatchesFormation = Boolean(
      formationLicense?.voiceOperations.includes(selectedVoiceOperation)
      || (
        normalized.formationId === "present-yohua"
        && formationLicense?.voiceOperations.includes(selectedSourceVoice)
      )
    );
    const generalPastPerfectiveCore = normalized.formationId === "perfective-active"
      && (selectedTense === "general-past"
        || selectedTense === "distant-past-as-past"
          && vncResult?.activeMachineryFrame?.lesson11ParadigmPlan?.semanticTenseValue === "general-past")
      && selectedVoiceMatchesFormation
      && targetObject?.isClassicalNahuatlVncSlotFrame?.(vncResult?.finalTypedVncSlotFrame) === true
      && vncResult.finalTypedVncSlotFrame.slots?.predicate?.tns === "ca";
    if (
      !formationLicense
      || !selectedVoiceMatchesFormation
      || (selectedTense !== formationLicense.tense && !generalPastPerfectiveCore)
    ) {
      return {
        diagnostics: ["vnc-upstream-formation-mismatch"],
        carrier: null,
        normalized,
      };
    }
    const finitePredicateCarriers = Array.isArray(
      vncResult?.finiteSurfaceFrame?.orderedMorphemes,
    )
      ? vncResult.finiteSurfaceFrame.orderedMorphemes
        .filter(morpheme => [
          "pre-predicate",
          "predicate",
          "tense",
        ].includes(normalizeToken(morpheme?.slotRole))
          && (!generalPastPerfectiveCore || normalizeToken(morpheme?.slotRole) !== "tense"))
        .map(morpheme => normalizeStemText(
          morpheme?.formulaCarrier || morpheme?.sourceCarrier,
        ))
        .filter(carrier => (
          carrier
          && !/^(?:0|Ø)(?:-(?:0|Ø))*$/u.test(carrier)
        ))
      : [];
    const typedSlots = vncResult?.finalTypedVncSlotFrame?.slots || null;
    const typedPredicateSlot = typedSlots?.predicate || null;
    const typedPrePredicateCarriers = Array.isArray(typedSlots?.prePredicate)
      ? typedSlots.prePredicate
        .map(slot => normalizeStemText(slot?.carrier))
        .filter(carrier => (
          carrier
          && !/^(?:0|Ø)(?:-(?:0|Ø))*$/u.test(carrier)
        ))
      : [];
    const typedPredicateStem = normalizeStemText(typedPredicateSlot?.stem);
    const typedTenseCarrier = normalizeStemText(typedPredicateSlot?.tns);
    sourceStem = (finitePredicateCarriers.length
      ? finitePredicateCarriers
      : [
        ...typedPrePredicateCarriers,
        typedPredicateStem,
        !generalPastPerfectiveCore && typedTenseCarrier && typedTenseCarrier !== "0"
          ? typedTenseCarrier
          : "",
      ].filter(Boolean)
    ).join("-");
    if (
      !sourceStem
      || (
        formationLicense.requiredStemEnding
        && !sourceStem.endsWith(formationLicense.requiredStemEnding)
      )
    ) {
      return {
        diagnostics: ["vnc-upstream-predicate-stem-mismatch"],
        carrier: null,
        normalized,
      };
    }
    const incorporatedAdverb = normalizeStemText(
      exactVncApplication.normalizedRequest?.incorporatedAdverb,
    );
    if (normalized.formationId === "imperfect-active") {
      sourceKind = incorporatedAdverb
        ? "incorporated-adverb-imperfect-predicate"
        : "imperfect-predicate";
    } else if (normalized.formationId === "perfective-active") {
      sourceKind = incorporatedAdverb
        ? "incorporated-adverb-perfective-core"
        : "perfective-core";
    } else if (normalized.formationId === "perfective-impersonal-tla") {
      sourceKind = "impersonal-tla-perfective-core";
    } else {
      sourceKind = "imperfect-predicate";
    }
    // Andrews 46.4–46.5: ordinary imperfect n and active perfective yan transform the current
    // Source VNC subject into its possessor; this is not a target chooser.
    // Incorporated-adverb and impersonal-tla sources retain their absolutive
    // state and never enter this ordinary possessive mapping.
    if ((normalized.stemId === "yan-locative"
      && normalized.formationId === "perfective-active"
      && sourceKind === "perfective-core")
      || (normalized.stemId === "n-locative"
        && ["imperfect-active", "imperfect-passive"].includes(normalized.formationId)
        && sourceKind === "imperfect-predicate")) {
      const participant = vncResult?.participantProjection?.targetSubject;
      if (!participant || !Object.isFrozen(participant)
        || participant.kind !== "classical-nahuatl-participant-frame"
        || participant.role !== "subject" || participant.hasReferent !== true
        || participant.impersonal !== false
        || !["1sg", "2sg", "3sg", "1pl", "2pl", "3pl", "3common"].includes(participant.category)) {
        return {diagnostics: ["relational-derived-source-referential-subject-required"], carrier: null, normalized};
      }
      sourceSubjectFrame = participant;
      sourcePossessor = participant.category;
      if (normalized.possessorId && normalized.possessorId !== sourcePossessor) {
        return {diagnostics: ["relational-source-subject-possessor-mismatch"], carrier: null, normalized,
          upstreamRecovery:freeze({sourceState:STATE.POSSESSIVE,sourcePossessor,sourceSubjectFrame})};
      }
    }
    ownerOperationId = `vnc:application:${selectedVoiceOperation}:${selectedTense}`;
    sourceVoice = formationLicense.voiceOperations.includes(selectedSourceVoice)
      ? selectedSourceVoice
      : normalizeToken(vncResult?.selectedVoice || selectedVoiceOperation);
  }

  if (
    (normalized.sourceKindSupplied && normalized.sourceKind !== sourceKind)
    || (
      normalized.sourceFormationSupplied
      && normalized.formationId !== sourceFormation
    )
    || (
      normalized.sourceVoiceSupplied
      && normalized.sourceVoice !== sourceVoice
    )
    || (normalized.sourceEmbedStem && normalized.sourceEmbedStem !== sourceStem)
    || (
      normalized.sourceStemSupplied
      && normalized.sourceStem !== sourceStem
    )
  ) {
    return {
      diagnostics: ["caller-derived-source-claim-mismatch"],
      carrier: null,
      normalized,
    };
  }

  const carrier = Object.freeze({
    kind: "classical-nahuatl-relational-derived-source-carrier",
    contractKind: "classical-nahuatl-relational-derived-source-carrier",
    version: 1,
    ownerOperationId,
    ownerResult: upstreamResult,
    sourceKind,
    sourceFormation,
    sourceVoice,
    sourceStem,
    ...(sourcePossessor ? {sourceState: STATE.POSSESSIVE, sourcePossessor, sourceSubjectFrame} : {}),
    typedSourceAuthority: true,
    callerSuppliedAuthorityAccepted: false,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
    lessonMetadataAuthority: false,
  });
  issuedUpstreamSourceCarriers.add(carrier);
  return {
    diagnostics: [],
    carrier,
    normalized: {
      ...normalized,
      sourceKind,
      formationId: sourceFormation,
      sourceVoice,
      sourceStem,
      ...(sourcePossessor ? {state: STATE.POSSESSIVE, possessorId: sourcePossessor} : {}),
    },
  };
}

function normalizeRequest(request = {}) {
  const nounstem = request?.nounstem && typeof request.nounstem === "object"
    ? request.nounstem
    : null;
  return {
    nounstemRequestValid:
      nounstem?.kind === CLASSICAL_NAHUATL_NNC_NOUNSTEM_REQUEST_KIND,
    stemId: normalizeToken(nounstem?.stemId),
    option: normalizeToken(nounstem?.formation || OPTION.TWO),
    constructionKind: normalizeToken(nounstem?.operation || "relational-nnc"),
    sourceKind: normalizeToken(nounstem?.sourceKind || "nounstem"),
    sourceKindSupplied: Boolean(String(nounstem?.sourceKind ?? "").trim()),
    formationId: normalizeToken(nounstem?.sourceFormation || "plain-nounstem"),
    sourceFormationSupplied: Boolean(
      String(nounstem?.sourceFormation ?? "").trim(),
    ),
    sourceVoice: normalizeToken(nounstem?.sourceVoice || "active"),
    sourceVoiceSupplied: Boolean(String(nounstem?.sourceVoice ?? "").trim()),
    state: normalizeToken(request.state || ""),
    stateSupplied: Boolean(String(request.state ?? "").trim()),
    possessorId: normalizeToken(request.possessorId || ""),
    subjectMode: normalizeToken(request.subjectMode || "adverbialized"),
    subjectId: normalizeToken(request.subjectId || "3common"),
    sourceStem: normalizeStemText(nounstem?.sourceStem),
    sourceStemSupplied: Boolean(String(nounstem?.sourceStem ?? "").trim()),
    upstreamResult: nounstem?.upstreamResult || null,
    selectedImperfectPredicateSource: nounstem?.selectedImperfectPredicateSource || null,
    selectedImperfectPredicateSourceSupplied: nounstem?.selectedImperfectPredicateSource != null,
    sourceMode: normalizeToken(nounstem?.sourceMode),
    sourceEmbedStem: normalizeStemText(nounstem?.sourceEmbedStem),
    sourceMatrixStem: normalizeStemText(nounstem?.sourceMatrixStem),
    sourceComposition: nounstem?.sourceComposition || null,
    sourceCompositionSupplied: nounstem?.sourceComposition != null,
    downstreamTargetStem: normalizeStemText(nounstem?.downstreamTargetStem),
    affective: normalizeToken(nounstem?.affective || "none"),
    sourceLexemeId: normalizeToken(nounstem?.sourceLexemeId),
    lexicalExceptionId: normalizeToken(nounstem?.lexicalExceptionId),
    relationalFunction: normalizeToken(nounstem?.relationalFunction),
    sentencePosition: normalizeToken(request.sentencePosition || "initial"),
    adjunctorIn: request.adjunctorIn === true,
    dependentClausePresent: request.dependentClausePresent === true,
    negative: request.negative === true,
    sourceEndsInCoOrC: nounstem?.sourceEndsInCoOrC === true,
    pertinencySourceKind: normalizeToken(nounstem?.pertinencySourceKind || "direct-relational"),
    nounConnector: normalizeStemText(nounstem?.nounConnector),
    numberConnector: normalizeStemText(request.numberConnector),
  };
}

const RELATIONAL_SUBJECT_MODES = freeze(["normal", "adverbialized"]);
const RELATIONAL_AFFECTIVE_VALUES = freeze(["none", "honorific", "pejorative"]);
function relationalTargetDomains(normalized, stem, sourceFrame = null, upstreamRecovery = null) {
  if (!stem) return null;
  const lexicalized = isHuanYolquiLexicalizationShape(normalized);
  const carrier = sourceFrame?.upstreamSourceCarrier || upstreamRecovery;
  const stateFromSource = carrier?.sourceState || deriveStateForSource(stem.stemId,normalized.formationId,normalized.sourceVoice,normalized.sourceKind,"");
  const stateValues = lexicalized ? [STATE.ABSOLUTIVE] : stateFromSource ? [stateFromSource]
    : normalized.constructionKind === "relational-nnc" ? getAllowedStates(normalized.option) : Object.values(STATE);
  const state = sourceFrame?.state || stateFromSource || normalized.state || (normalized.option === OPTION.ONE ? STATE.POSSESSIVE : STATE.ABSOLUTIVE);
  const fixedPossessor = carrier?.sourcePossessor || stem.fixedPossessorId || "";
  const adverbial = normalized.constructionKind === "relational-nnc" && normalized.subjectMode === "adverbialized";
  return {stateValues,state,fixedPossessor,possessorValues:fixedPossessor?[fixedPossessor]:Object.keys(POSSESSOR_PREFIXES),
    subjectModes:lexicalized?["normal"]:RELATIONAL_SUBJECT_MODES,
    subjectValues:adverbial?[ADVERBIAL_SUBJECT.formalSubjectId,"3common"]:Object.keys(SUBJECT_PREFIXES).filter(id=>!lexicalized||id!=="3common"),
    adverbial,lexicalized,affectiveValues:!lexicalized&&normalized.constructionKind==="relational-nnc"&&stem.affective?RELATIONAL_AFFECTIVE_VALUES:["none"]};
}
function projectRelationalTargetChoices(request, source, constituted = false) {
  const normalized = source.normalized, facts = source.sourceFrame, domains = normalized && relationalTargetDomains(normalized,source.stem,facts,source.upstreamRecovery);
  if (!domains) return freeze({});
  const fields = {}, field = (id,values,effective,{path=[id],applicable=true,fixed=false}={}) => {
    const authored = path.reduce((value,key)=>value?.[key],request);
    const selected = authored === undefined || authored === "" ? effective : authored;
    fields[id] = {choiceId:id,inputKind:typeof effective === "boolean"?"boolean":"enum",requestPath:path,
      applicable,editable:!constituted&&applicable&&(!fixed||!values.includes(selected)),required:false,
      authoredValue:authored,selectedValue:fixed&&values.includes(selected)?effective:selected,effectiveValue:effective,
      options:applicable?values.map(optionId=>({optionId,value:optionId,availabilityStatus:"available"})):[]};
  };
  field("state",domains.stateValues,domains.state,{fixed:domains.stateValues.length===1});
  field("possessorId",domains.possessorValues,facts?.possessorId||normalized.possessorId||domains.fixedPossessor||"3sg",{applicable:domains.state===STATE.POSSESSIVE||domains.lexicalized,fixed:Boolean(domains.fixedPossessor)});
  field("subjectMode",domains.subjectModes,normalized.subjectMode,{fixed:domains.subjectModes.length===1});
  field("subjectId",domains.subjectValues,domains.adverbial?ADVERBIAL_SUBJECT.formalSubjectId:normalized.subjectId,{fixed:domains.adverbial});
  field("affective",domains.affectiveValues,normalized.affective,{path:["nounstem","affective"],fixed:domains.affectiveValues.length===1});
  field("sentencePosition",["initial","noninitial"],normalized.sentencePosition);
  field("negative",[false,true],normalized.negative);
  return freeze(fields);
}
function withRelationalDecision(record,choices) {
  Object.defineProperty(record,"choiceOptionProjection",{value:choices,enumerable:false});
  return freeze(record);
}

function buildSourceFrame(
  targetObject,
  issuedUpstreamSourceCarriers,
  issuedSourceCompositionFrames,
  request,
  selectedImperfectPredicateSources,
) {
  let normalized = normalizeRequest(request);
  if (!normalized.nounstemRequestValid) {
    return { diagnostics: ["nounstem-request-required"], normalized };
  }
  const documentaryId = normalizeToken(request.nounstem.documentaryWritingProfileId);
  if (normalized.constructionKind === "indefinite-relational-compound") {
    const parent = request.nounstem.canonicalRelationalResult;
    const source = parent?.sourceFrame;
    if (targetObject.isClassicalNahuatlRelationalResult?.(parent) !== true
      || source?.stemId !== "n-locative" || source.option !== OPTION.TWO
      || source.formationId !== "can-interrogative" || source.state !== STATE.ABSOLUTIVE
      || source.subjectMode !== "adverbialized" || source.negative || parent.surface !== "cān") {
      return {diagnostics: ["exact-interrogative-can-parent-required"], normalized};
    }
    if (normalized.stemId !== source.stemId || normalized.option !== source.option
      || normalized.sourceKind !== "relational-result" || normalized.sourceMode !== "embed-matrix"
      || normalized.formationId !== "downgraded-relational-embed-ah-matrix"
      || normalized.state !== STATE.ABSOLUTIVE || normalized.subjectMode !== "adverbialized"
      || normalized.possessorId || normalized.affective !== "none" || documentaryId
      || normalized.sourceStem || normalized.sourceEmbedStem || normalized.sourceMatrixStem
      || normalized.upstreamResult || normalized.sourceCompositionSupplied || normalized.negative
      || normalized.adjunctorIn || normalized.dependentClausePresent) {
      return {diagnostics: ["can-indefinite-ah-compound-shape-required"], normalized};
    }
    return {diagnostics: [], normalized, stem: source.stem, sourceFrame: freeze({
      ...source, constructionKind: normalized.constructionKind, sourceKind: normalized.sourceKind,
      formationId: normalized.formationId, sentencePosition: normalized.sentencePosition,
      adverbializationDegree: "second", canonicalRelationalResult: parent,
    })};
  }
  if (normalized.constructionKind === "relational-ordinal-composition") {
    const ordinal = request.nounstem.canonicalRelationalResult;
    const numeral = request.nounstem.canonicalNumeralResult;
    const blocked = reason => ({diagnostics: [reason], normalized});
    if (targetObject.isClassicalNahuatlRelationalResult?.(ordinal) !== true
      || ordinal.stemId !== "c-means-purpose-reason-time" || ordinal.option !== OPTION.ONE
      || ordinal.sourceFrame.relationalFunction !== "ordinal") {
      return blocked("exact-ordinal-relational-parent-required");
    }
    const cardinal = targetObject.isClassicalNahuatlNominalConstructionResult?.(numeral) === true
      && (numeral.constructionKind === "cardinal-numeral-nnc"
        || numeral.constructionKind === "cardinal-counted-noun-unit" && numeral.ordinalEligibleNumeralHead === true)
      && numeral.operationFrame?.countKind === "ordinary";
    const profile = numeral?.sourceFrame?.relationalOrdinalHeadProfile;
    const quantitive = targetObject.isClassicalNahuatlPronominalNncResult?.(numeral) === true
      && profile?.relation === "relational-ic-ordinal-head"
      && numeral.sourceFrame.familyId === profile.familyId
      && numeral.operationFrame?.sourceFrame === numeral.sourceFrame
      && numeral.operationFrame?.derivedSourceFrame === null
      && numeral.operationFrame?.stemFormation === profile.requiredStemFormation
      && numeral.typedSlotFrame?.slots?.participant?.arity === "vacant";
    if (!cardinal && !quantitive) return blocked("exact-ordinal-cardinal-or-quantitive-head-required");
    if (normalized.stemId !== ordinal.stemId || normalized.option !== OPTION.ONE
      || normalized.sourceKind !== "relational-result" || normalized.sourceMode !== "modifier-head"
      || normalized.formationId !== "ordinal-numeral-composition"
      || normalized.state !== STATE.ABSOLUTIVE || normalized.subjectMode !== "adverbialized"
      || normalized.subjectId !== "3common" || normalized.affective !== "none"
      || normalized.possessorId || normalized.nounConnector || normalized.numberConnector
      || normalized.sourceStem || normalized.sourceEmbedStem || normalized.sourceMatrixStem
      || normalized.upstreamResult || normalized.sourceCompositionSupplied
      || normalized.selectedImperfectPredicateSourceSupplied || normalized.negative
      || normalized.adjunctorIn || normalized.dependentClausePresent || request.nounstem.degree) {
      return blocked("relational-ordinal-composition-shape-required");
    }
    if (documentaryId && (documentaryId !== "andrews-58-8-ic-ei"
      || numeral.constructionKind !== "cardinal-numeral-nnc"
      || numeral.operationFrame.value !== 3 || numeral.wordSurface !== "ēyi")) {
      return blocked("relational-documentary-writing-profile-context-mismatch");
    }
    const {sourceFrame} = ordinal;
    return {diagnostics: [], normalized, stem: sourceFrame.stem, sourceFrame: freeze({
      ...sourceFrame, constructionKind: normalized.constructionKind,
      sourceKind: normalized.sourceKind, formationId: normalized.formationId,
      state: STATE.ABSOLUTIVE, possessorId: "",
      canonicalRelationalResult: ordinal, canonicalNumeralResult: numeral,
      documentaryWritingProfileId: documentaryId, quantitiveOrdinalHead: quantitive,
    })};
  }
  if (documentaryId) return {diagnostics: ["relational-documentary-writing-profile-not-licensed"], normalized};
  const upstreamSource = resolveOwnerIssuedDerivedSourceCarrier(
    targetObject,
    normalized,
    issuedUpstreamSourceCarriers,
    selectedImperfectPredicateSources,
  );
  if (upstreamSource.diagnostics.length) {
    return { diagnostics: upstreamSource.diagnostics, normalized,
      ...(upstreamSource.upstreamRecovery?{stem:findStem(normalized.stemId),upstreamRecovery:upstreamSource.upstreamRecovery}:{}) };
  }
  normalized = upstreamSource.normalized;
  const upstreamSourceCarrier = upstreamSource.carrier;
  const stem = findStem(normalized.stemId);
  if (!stem) {
    return { diagnostics: ["relational-stem-license-required"], normalized };
  }
  const constructionKind = normalized.constructionKind;
  const option = normalized.option;
  if (!RELATIONAL_AFFECTIVE_VALUES.includes(normalized.affective)) {
    return { diagnostics: ["relational-affective-selection-invalid"], normalized, stem };
  }
  const allowedConstructionKinds = CLASSICAL_NAHUATL_LESSONS45_47_LCM.nounstemOperations;
  if (!allowedConstructionKinds.includes(constructionKind)) {
    return { diagnostics: ["relational-construction-kind-invalid"], normalized, stem };
  }
  const targetDomains = relationalTargetDomains(normalized,stem);
  if (!targetDomains.subjectModes.includes(normalized.subjectMode))
    return {diagnostics:["relational-subject-mode-invalid"],normalized,stem};
  if (!targetDomains.subjectValues.includes(normalized.subjectId))
    return {diagnostics:["relational-subject-coordinate-incompatible"],normalized,stem};
  if (constructionKind === "relational-nnc" && normalized.subjectMode === "adverbialized") {
    if (!["3sg", "3common"].includes(normalized.subjectId)) {
      return { diagnostics: ["adverbial-subject-person-coordinate-incompatible"], normalized, stem };
    }
    normalized = { ...normalized, requestedSubjectId: normalized.subjectId,
      subjectId: ADVERBIAL_SUBJECT.formalSubjectId };
  }
  if (constructionKind === "relational-nnc" || constructionKind === "compound-embed") {
    if (!getAllowedOptions(stem).includes(option)) {
      return { diagnostics: ["relational-option-not-licensed-for-stem"], normalized, stem };
    }
    if (constructionKind === "compound-embed" && option !== OPTION.FOUR) {
      return { diagnostics: ["compound-embed-requires-option-four"], normalized, stem };
    }
  }
  const huanYolquiLexicalization =
    isHuanYolquiLexicalizationShape(normalized);
  const huanYolquiTypedSourceClaim =
    normalized.sourceKind === HUAN_YOLQUI_TYPED_SOURCE_KIND;
  if (huanYolquiLexicalization && !huanYolquiTypedSourceClaim) {
    return {
      diagnostics: ["huan-yolqui-typed-source-kind-required"],
      normalized,
      stem,
    };
  }
  if (huanYolquiTypedSourceClaim && !huanYolquiLexicalization) {
    return {
      diagnostics: ["huan-yolqui-typed-source-shape-mismatch"],
      normalized,
      stem,
    };
  }
  if (constructionKind === "associated-entity" || constructionKind === "pertinency") {
    if (!normalized.sourceStem) {
      return { diagnostics: ["typed-relational-source-required"], normalized, stem };
    }
  }
  if (constructionKind === "relational-nnc") {
    if (option === OPTION.ONE && normalized.sourceKind !== "possessor") {
      return { diagnostics: ["relational-option-one-requires-possessor-source"], normalized, stem };
    }
    if (option !== OPTION.ONE && normalized.sourceKind === "possessor") {
      return { diagnostics: ["relational-compound-option-requires-embedded-source"], normalized, stem };
    }
    if (
      option !== OPTION.ONE
      && !upstreamSourceCarrier
      && !normalized.sourceKindSupplied
    ) {
      return {
        diagnostics: ["relational-source-kind-selection-required"],
        normalized,
        stem,
      };
    }
    if (!stem.allowedSourceKinds.includes(normalized.sourceKind)) {
      return { diagnostics: ["relational-source-kind-not-licensed"], normalized, stem };
    }
    if (stem.fixedEmbeddedStem && normalized.sourceStem && normalized.sourceStem !== normalizeStemText(stem.fixedEmbeddedStem)) {
      return { diagnostics: ["relational-fixed-embed-mismatch"], normalized, stem };
    }
    if (stem.sourceFormationIds && !stem.sourceFormationIds.includes(normalized.formationId)) {
      return { diagnostics: ["relational-source-formation-not-licensed"], normalized, stem };
    }
  }
  let state = upstreamSourceCarrier?.sourceState || deriveStateForSource(
    stem.stemId,
    normalized.formationId,
    normalized.sourceVoice,
    normalized.sourceKind,
    normalized.state
  );
  if (!state) {
    state = option === OPTION.ONE ? STATE.POSSESSIVE : STATE.ABSOLUTIVE;
  }
  if (constructionKind === "relational-nnc" && !getAllowedStates(option).includes(state)) {
    return { diagnostics: ["relational-state-not-licensed-for-option"], normalized, stem };
  }
  let possessorId = normalized.possessorId;
  if (state === STATE.POSSESSIVE) {
    possessorId = possessorId || stem.fixedPossessorId || "3sg";
    if (stem.fixedPossessorId && possessorId !== stem.fixedPossessorId) {
      return { diagnostics: ["relational-fixed-possessor-mismatch"], normalized, stem };
    }
    if (!Object.hasOwn(POSSESSOR_PREFIXES, possessorId)) {
      return { diagnostics: ["relational-possessor-selection-required"], normalized, stem };
    }
  }
  let huanYolquiNumberFrame = null;
  if (huanYolquiLexicalization) {
    if (!normalized.stateSupplied || state !== STATE.ABSOLUTIVE) {
      return {
        diagnostics: ["huan-yolqui-lexicalization-requires-absolutive-state"],
        normalized,
        stem,
      };
    }
    if (!possessorId || !Object.hasOwn(POSSESSOR_PREFIXES, possessorId)) {
      return {
        diagnostics: ["huan-yolqui-inner-possessor-required"],
        normalized,
        stem,
      };
    }
    if (
      normalized.subjectMode !== "normal"
      || !Object.hasOwn(SUBJECT_PREFIXES, normalized.subjectId)
      || !/^(?:[123](?:sg|pl))$/u.test(normalized.subjectId)
    ) {
      return {
        diagnostics: ["huan-yolqui-person-number-subject-required"],
        normalized,
        stem,
      };
    }
    if (normalized.affective !== "none") {
      return {
        diagnostics: ["huan-yolqui-affective-operation-not-licensed"],
        normalized,
        stem,
      };
    }
    if (normalized.nounConnector || normalized.numberConnector) {
      return {
        diagnostics: ["huan-yolqui-caller-number-connector-rejected"],
        normalized,
        stem,
      };
    }
    const numberAuthority = resolveHuanYolquiAbsolutiveNumberFrame(
      targetObject,
      normalized,
    );
    if (numberAuthority.diagnostics.length) {
      return { diagnostics: numberAuthority.diagnostics, normalized, stem };
    }
    huanYolquiNumberFrame = numberAuthority.numberFrame;
  }
  if (stem.stemId === "pa-frequency" && !["quantitive", "numeral"].includes(normalized.sourceKind)) {
    return { diagnostics: ["frequency-pa-requires-quantitive-or-numeral-source"], normalized, stem };
  }
  if (stem.stemId === "nal-far-bank" && normalized.sourceKind !== "water-stem") {
    return { diagnostics: ["nal-requires-water-source"], normalized, stem };
  }
  if (stem.stemId === "ic-downward-direction" && normalized.sourceKind !== "body-part-stem") {
    return { diagnostics: ["downward-ic-requires-body-part-source"], normalized, stem };
  }
  if (stem.stemId === "n-locative" && normalized.formationId === "imperfect-impersonal" && state !== STATE.ABSOLUTIVE) {
    return { diagnostics: ["impersonal-imperfect-locative-requires-absolutive-state"], normalized, stem };
  }
  if (stem.stemId === "n-locative" && ["active-action", "imperfect-passive"].includes(normalized.formationId) && state !== STATE.POSSESSIVE) {
    return { diagnostics: ["selected-locative-source-requires-possessive-state"], normalized, stem };
  }
  if (stem.functions && normalized.relationalFunction && !stem.functions.includes(normalized.relationalFunction)) {
    return { diagnostics: ["relational-function-not-licensed-for-stem"], normalized, stem };
  }
  const sourceComposition = normalized.sourceCompositionSupplied
    ? buildRelationalSourceCompositionFrame(
      normalized.sourceComposition,
      stem,
      option,
      constructionKind,
      normalized.sourceKind,
      issuedSourceCompositionFrames,
    )
    : { diagnostics: [], frame: null };
  if (sourceComposition.diagnostics.length) {
    return {
      diagnostics: sourceComposition.diagnostics,
      normalized,
      stem,
    };
  }
  const sourceCompositionFrame = sourceComposition.frame;
  const compositionEmbedStem = sourceCompositionFrame?.root?.embed?.surface || "";
  const compositionMatrixStem = sourceCompositionFrame?.root?.matrix?.surface || "";
  if (
    sourceCompositionFrame
    && (
      (normalized.sourceStemSupplied
        && normalized.sourceStem !== compositionEmbedStem)
      || (normalized.sourceEmbedStem
        && normalized.sourceEmbedStem !== compositionEmbedStem)
      || (normalized.sourceMatrixStem
        && normalized.sourceMatrixStem !== compositionMatrixStem)
    )
  ) {
    return {
      diagnostics: ["relational-source-composition-flat-claim-mismatch"],
      normalized,
      stem,
    };
  }
  const predicateSourceStem = sourceCompositionFrame
    ? compositionEmbedStem
    : normalized.sourceStem || normalizeStemText(stem.fixedEmbeddedStem);
  const sourceMode = normalized.sourceMode || (option === OPTION.ONE ? "whole-stem" : "embed-matrix");
  const sourceEmbedStem = sourceCompositionFrame
    ? compositionEmbedStem
    : normalized.sourceEmbedStem || (option === OPTION.ONE ? "" : predicateSourceStem);
  // Lexical labels describe the effective Source; they cannot select another stem's rule.
  const sourceLexemeId = constructionKind === "relational-nnc"
    && option === OPTION.TWO && normalized.sourceKind === "nounstem"
    ? CLASSICAL_NAHUATL_RELATIONAL_LEXICAL_SOURCE_ANALYSES[
      `${stem.stemId}:${sourceEmbedStem}`
    ]?.sourceLexemeId || ""
    : "";
  const lexicalExceptionId = constructionKind === "relational-nnc"
    && option === OPTION.THREE && normalized.sourceKind === "nounstem"
    && stem.stemId === "ca-means" && sourceEmbedStem === "oh"
    ? "ohtli-ca" : "";
  if ((normalized.sourceLexemeId && normalized.sourceLexemeId !== sourceLexemeId)
    || (normalized.lexicalExceptionId && normalized.lexicalExceptionId !== lexicalExceptionId)) {
    return { diagnostics: ["relational-lexical-exception-source-mismatch"], normalized, stem };
  }
  const expectedMatrixStem = stem.stemId === "co-c-specific-location"
    ? sourceFrameMatrixForCoC(sourceEmbedStem, sourceLexemeId)
    : normalizeStemText(stem.classicalMatrix);
  const sourceMatrixStem = sourceCompositionFrame
    ? compositionMatrixStem
    : normalized.sourceMatrixStem || expectedMatrixStem;
  if (constructionKind === "relational-nnc") {
    if (option === OPTION.ONE && sourceMode !== "whole-stem") {
      return { diagnostics: ["relational-simple-source-requires-stem"], normalized, stem };
    }
    if (option !== OPTION.ONE && sourceMode !== "embed-matrix") {
      return { diagnostics: ["relational-compound-source-requires-embed-matrix"], normalized, stem };
    }
    const foot = upstreamSourceCarrier?.ownerResult;
    const licensedLongUnderfootMatrix = stem.stemId === "tlan-bottom" && option === OPTION.TWO
      && normalized.state === STATE.ABSOLUTIVE && normalized.subjectMode === "adverbialized"
      && sourceMatrixStem === "tlān" && !sourceCompositionFrame
      && upstreamSourceCarrier?.ownerOperationId === "nnc:ordinary"
      && targetObject.isClassicalNahuatlOrdinaryNncResult?.(foot) === true
      && foot.sourceFrame.stem === "icxi" && foot.sourceFrame.sourceClass === "tl-1-b"
      && foot.sourceFrame.supportiveInitialI === true;
    if (!licensedLongUnderfootMatrix && (
      sourceCompositionFrame
        ? sourceCompositionFrame.root.matrix.headStem !== expectedMatrixStem
        : sourceMatrixStem !== expectedMatrixStem
    )) {
      return { diagnostics: ["relational-source-matrix-mismatch"], normalized, stem };
    }
    if (option !== OPTION.ONE && !sourceEmbedStem && normalized.sourceKind !== "interrogative-empty") {
      return { diagnostics: ["relational-source-embed-required"], normalized, stem };
    }
  }
  const internalAnalysis = sourceCompositionFrame
    ? {
      kind: "typed-relational-source-composition-analysis",
      embed: compositionEmbedStem,
      matrix: compositionMatrixStem,
      connective: "",
      licenseId: sourceCompositionFrame.licenseId,
      branchId: sourceCompositionFrame.branchId,
      compositionSignature: sourceCompositionFrame.compositionSignature,
      composition: sourceCompositionFrame.root,
    }
    : constructionKind === "compound-embed"
    ? {
      embed: stem.classicalMatrix.replace("/", "").replace(/-$/u, ""),
      matrix: normalized.downstreamTargetStem,
      connective: "",
      ...(huanYolquiLexicalization
        ? {
          innerPossessor: possessorId,
          lexicalizedMatrixStem: "yōl",
        }
        : {}),
    }
    : constructionKind === "relational-nnc"
      ? {
        embed: option === OPTION.ONE ? "" : sourceEmbedStem,
        matrix: sourceMatrixStem,
        connective: option === OPTION.THREE ? "connective-t" : "",
      }
      : {
        sourcePredicate: predicateSourceStem,
        derivation: constructionKind,
      };
  const battleEdgeLocative = stem.stemId === "pan-surface-time"
    && option === OPTION.TWO && normalized.sourceKind === "compound-nounstem"
    && normalized.formationId === "plain-nounstem" && normalized.affective === "none"
    && ["teōā-tēm", "tlahchinōl-tēm"].includes(sourceEmbedStem);
  const predicateStemFrame = freeze({
    kind: "classical-nahuatl-relational-nnc-predicate-source-frame",
    contractKind: "classical-nahuatl-relational-nnc-predicate-source-frame",
    version: 1,
    oneNncPredicate: true,
    sourceCategory: "nounstem",
    lexicalClass: "relational",
    relationalKind: stem.relationalKind,
    stemId: stem.stemId,
    formation: option,
    operation: constructionKind,
    sourceKind: normalized.sourceKind,
    sourceFormation: normalized.formationId,
    sourceVoice: normalized.sourceVoice,
    sourceMode,
    sourceStem: huanYolquiLexicalization
      ? "huān-yōl"
      : constructionKind === "relational-nnc"
        ? sourceCompositionFrame
          ? sourceCompositionFrame.surface
          : option === OPTION.ONE
            ? sourceMatrixStem
            : [sourceEmbedStem, sourceMatrixStem].filter(Boolean).join("-")
        : predicateSourceStem,
    sourceEmbedStem: constructionKind === "relational-nnc" ? sourceEmbedStem : "",
    sourceMatrixStem: constructionKind === "relational-nnc" ? sourceMatrixStem : "",
    sourceCompositionFrame,
    downstreamTargetStem: normalized.downstreamTargetStem,
    affective: normalized.affective,
    internalAnalysis: freeze(internalAnalysis),
    callerSuppliedAuthority: false,
  });
  return {
    diagnostics: [],
    normalized,
    stem,
    sourceFrame: freeze({
      kind: "classical-nahuatl-relational-nnc-relational-source-frame",
      contractKind: "classical-nahuatl-relational-nnc-relational-source-frame",
      version: 1,
      stem,
      stemId: stem.stemId,
      option,
      optionGroup: stem.optionGroup,
      constructionKind,
      sourceKind: normalized.sourceKind,
      formationId: normalized.formationId,
      sourceVoice: normalized.sourceVoice,
      state,
      possessorId,
      subjectMode: normalized.subjectMode,
      adverbializationDegree: constructionKind === "relational-nnc"
        && normalized.subjectMode === "adverbialized"
          ? state === STATE.POSSESSIVE ? "first"
            : battleEdgeLocative || upstreamSourceCarrier?.ownerhoodRelicLocativeCapability?.absolutiveTownSite
              || normalized.selectedImperfectPredicateSource?.exactIncorporatedParticleResult?.particleId === "l3-no-adverbial"
              || (stem.stemId === "co-c-specific-location"
              && (upstreamSourceCarrier?.exactOrdinaryNncResult || upstreamSourceCarrier?.exactRockCranny)) ? "second" : stem.absolutiveAdverbialDegree || ""
          : "",
      subjectId: normalized.subjectId,
      requestedSubjectId: normalized.requestedSubjectId || normalized.subjectId,
      adverbialSubject: constructionKind === "relational-nnc" && normalized.subjectMode === "adverbialized"
        ? ADVERBIAL_SUBJECT : null,
      predicateStemFrame,
      sourceCompositionFrame,
      affective: normalized.affective,
      sourceLexemeId,
      lexicalExceptionId,
      relationalFunction: normalized.relationalFunction,
      sentencePosition: normalized.sentencePosition,
      adjunctorIn: normalized.adjunctorIn,
      dependentClausePresent: normalized.dependentClausePresent,
      negative: normalized.negative,
      sourceEndsInCoOrC: normalized.sourceEndsInCoOrC,
      pertinencySourceKind: normalized.pertinencySourceKind,
      nounConnector: huanYolquiLexicalization
        ? huanYolquiNumberFrame.num1 === "0"
          ? ""
          : huanYolquiNumberFrame.num1
        : normalized.nounConnector,
      numberConnector: huanYolquiLexicalization
        ? huanYolquiNumberFrame.num2 === "0"
          ? ""
          : huanYolquiNumberFrame.num2
        : normalized.numberConnector,
      huanYolquiAbsolutiveLexicalization: huanYolquiLexicalization,
      typedPrerequisiteIdentity: huanYolquiLexicalization
        ? HUAN_YOLQUI_TYPED_PREREQUISITE_IDENTITY
        : "",
      innerPossessorId: huanYolquiLexicalization ? possessorId : "",
      numberBranchId: huanYolquiLexicalization
        ? huanYolquiNumberFrame.subjectNumber === "plural"
          ? "absolutive-plural-t-in"
          : "absolutive-singular"
        : "",
      lesson12NumberFrame: huanYolquiNumberFrame,
      upstreamSourceCarrier,
      ...(normalized.selectedImperfectPredicateSourceSupplied
        ? {selectedImperfectPredicateSource: normalized.selectedImperfectPredicateSource}
        : {}),
      typedSourceAuthority: true,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      lessonMetadataAuthority: false,
    }),
  };
}

function buildOperationFrame(targetObject, sourceFrame) {
  if (sourceFrame.constructionKind === "relational-ordinal-composition") {
    const ordinal = sourceFrame.canonicalRelationalResult;
    const numeral = sourceFrame.canonicalNumeralResult;
    const parentOperation = ordinal.operationFrame;
    const formula = `${ordinal.formula} + ${numeral.formulaRealization}`;
    const numeralWritten = sourceFrame.documentaryWritingProfileId ? "ēi" : numeral.wordSurface;
    const surface = `${ordinal.surface} ${numeralWritten}`;
    const inherentInterrogative = sourceFrame.quantitiveOrdinalHead
      && numeral.discourse?.inherentInterrogative === true;
    return {diagnostics: [], operationFrame: freeze({
      ...parentOperation, sourceFrame, operationId: "relational-ordinal-numeral-composition",
      ordinalFrame: freeze({exactOrdinalParent: ordinal, exactNumeralParent: numeral,
        exactHeadSource: numeral.sourceFrame, exactHeadOperation: numeral.operationFrame,
        participantContact: "none", order: "modifier-head", degree: "first"}),
      contextualFacts: freeze({...parentOperation.contextualFacts,
        inherentInterrogative, interrogativeForce: inherentInterrogative}),
      formulaAndSurface: freeze({
        ...parentOperation.formulaAndSurface, formula, surface,
        formulaProjection: freeze({kind: "classical-nahuatl-relational-ordinal-formula-projection",
          exactOrdinalParent: ordinal, exactNumeralParent: numeral, result: formula}),
        writtenProjection: freeze({kind: "classical-nahuatl-relational-ordinal-written-projection",
          exactOrdinalParent: ordinal, exactNumeralParent: numeral, result: surface}),
      }),
    })};
  }
  const predicateRecord = ["associated-entity", "pertinency"].includes(sourceFrame.constructionKind)
    ? buildDerivedPredicate(sourceFrame)
    : buildRelationalPredicate(targetObject, sourceFrame);
  if (predicateRecord.error) {
    return { diagnostics: [predicateRecord.error] };
  }
  if (!sourceFrame.huanYolquiAbsolutiveLexicalization
    && (sourceFrame.nounConnector || sourceFrame.numberConnector)) {
    const num1 = sourceFrame.nounConnector || predicateRecord.nounConnector || "";
    const num2 = sourceFrame.numberConnector || "";
    const possessive = sourceFrame.state === STATE.POSSESSIVE;
    const singularPairs = possessive ? ["|", "uh|", "hui|"] : ["|", "tl|", "tli|", "li|", "in|"];
    const pluralPairs = possessive ? ["hu|ān"] : ["t|in", "m|eh", "|h"];
    const pair = `${num1}|${num2}`;
    const singular = singularPairs.includes(pair);
    const plural = pluralPairs.includes(pair);
    const predicate = predicateRecord.writtenPredicate;
    const vowelFinal = endsInVowel(predicate);
    const boundaryValid = num1 === "tl" || num1 === "uh" ? vowelFinal
      : num1 === "tli" ? !vowelFinal && !predicate.endsWith("l")
      : num1 === "li" ? predicate.endsWith("l")
      : num1 === "hui" ? !vowelFinal : true;
    if ((!singular && !plural) || !boundaryValid
      || (sourceFrame.subjectMode === "normal"
        && ((sourceFrame.subjectId.endsWith("sg") && !singular)
          || (sourceFrame.subjectId.endsWith("pl") && !plural)))) {
      return { diagnostics: ["relational-number-connector-dyad-incompatible"] };
    }
  }
  let normalNumberFrame = null;
  if (sourceFrame.subjectMode === "normal" && sourceFrame.subjectId.endsWith("pl")
    && !sourceFrame.huanYolquiAbsolutiveLexicalization) {
    const numberRequest = {subject: sourceFrame.subjectId, stem: predicateRecord.writtenPredicate};
    if (sourceFrame.state === STATE.POSSESSIVE) {
      normalNumberFrame = targetObject.resolveClassicalNahuatlLesson13PossessiveNumberDyad?.(numberRequest);
      if (!normalNumberFrame) return {diagnostics: ["lesson-13-possessive-number-owner-required"]};
    } else if (sourceFrame.constructionKind === "associated-entity") {
      // §47.4: the ca-tl matrix has animate Ø-h plural (timīllahcah).
      // Common-number nonanimate reference remains its separate subject value.
      normalNumberFrame = targetObject.resolveClassicalNahuatlLesson12AbsolutiveNumberDyad?.({
        ...numberRequest, nounClass: "tl", pluralConnector: "0-h", animacy: "animate",
      });
      if (!normalNumberFrame) return {diagnostics: ["lesson-12-absolutive-number-owner-required"]};
    }
    if (normalNumberFrame && normalNumberFrame.authorizationStatus !== "authorized")
      return {diagnostics: [normalNumberFrame.blockReason || "relational-normal-number-not-authorized"]};
  }
  const formulaAndSurface = buildFormulaAndSurface(targetObject, sourceFrame, predicateRecord, normalNumberFrame);
  const predicateStemFrame = freeze({
    kind: "classical-nahuatl-relational-nnc-predicate-stem-frame",
    contractKind: "classical-nahuatl-relational-nnc-predicate-stem-frame",
    version: 1,
    oneNncPredicate: true,
    sourceCategory: "nounstem",
    lexicalClass: "relational",
    relationalKind: sourceFrame.stem.relationalKind,
    predicateStem: formulaAndSurface.predicate,
    formulaPredicateStem: formulaAndSurface.formulaPredicate,
    writtenPredicateStem: formulaAndSurface.writtenPredicate,
    predicateSegments: formulaAndSurface.predicateSegments,
    formulaProjection: formulaAndSurface.formulaProjection,
    writtenProjection: formulaAndSurface.writtenProjection,
    formulaDerivedFromWritten: false,
    writtenDerivedFromFormula: false,
    formation: sourceFrame.option,
    operation: sourceFrame.constructionKind,
    internalAnalysis: sourceFrame.predicateStemFrame.internalAnalysis,
    boundaryOperations: freeze([...predicateRecord.operationTrace]),
    typedPredicateAuthority: true,
    callerSuppliedAuthority: false,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
  });
  // The unmodified interrogative base retains its force through directional
  // embedding. A modifier of that base (e.g. on) removes this reading.
  const embeddedMorphemes = String(sourceFrame.predicateStemFrame.sourceEmbedStem || "")
    .split("-").filter(Boolean);
  const inherentInterrogative =
    sourceFrame.stem.initialInterrogativeFunctions?.includes(sourceFrame.relationalFunction)
    || sourceFrame.formationId === "can-interrogative"
    || sourceFrame.stemId === "pa-direction"
      && sourceFrame.sourceKind === "can-compound"
      && embeddedMorphemes.length === 2
      && embeddedMorphemes[0] === "cā"
      && embeddedMorphemes[1] === "n";
  const contextualFacts = {
    inherentInterrogative,
    translationPrepositionIsMorphology: false,
    locativeContextRole: null,
    interrogativeForce: inherentInterrogative && sourceFrame.sentencePosition === "initial" && !sourceFrame.negative,
    fusedAdjunctorSurfaceAllowed: sourceFrame.adjunctorIn === true && sourceFrame.dependentClausePresent === false,
    supplementaryPossessorRequired:
      sourceFrame.option === OPTION.ONE
      || sourceFrame.huanYolquiAbsolutiveLexicalization === true,
    associatedEntityIsGentilic: false,
    embeddedPossessorControlsOuterState: false,
  };
  return {
    diagnostics: [],
    operationFrame: freeze({
      kind: "classical-nahuatl-relational-nnc-relational-operation-frame",
      contractKind: "classical-nahuatl-relational-nnc-relational-operation-frame",
      version: 1,
      operationId: predicateRecord.operationId,
      operationTrace: predicateRecord.operationTrace,
      sourceFrame,
      predicateStemFrame,
      predicateRecord: freeze(predicateRecord),
      normalNumberFrame: normalNumberFrame ? freeze(normalNumberFrame) : null,
      formulaAndSurface: freeze(formulaAndSurface),
      contextualFacts: freeze(contextualFacts),
      typedOperationAuthority: true,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      lessonMetadataAuthority: false,
    }),
  };
}

function buildGrammarFrame(sourceFrame, operationFrame) {
  const selectedAxisIds = new Set([
    "relational-nounstem-not-preposition",
    "translation-preposition-has-no-source-slot",
    "contextual-translation-does-not-authorize-morphology",
    sourceFrame.option === OPTION.ONE ? "usage-option-one-simple-possessive" : "",
    sourceFrame.option === OPTION.TWO ? "usage-option-two-integrated-matrix" : "",
    sourceFrame.option === OPTION.THREE ? "usage-option-three-linked-connective-t" : "",
    sourceFrame.option === OPTION.FOUR ? "usage-option-four-compound-embed" : "",
    sourceFrame.affective !== "none" ? "affective-relational-tzin-or-ton-then-co" : "",
    sourceFrame.constructionKind === "associated-entity" ? "associated-entity-ca-matrix" : "",
    sourceFrame.constructionKind === "pertinency" && sourceFrame.pertinencySourceKind === "associated-entity"
      ? "pertinency-associated-entity-source"
      : "",
    sourceFrame.constructionKind === "pertinency" && sourceFrame.pertinencySourceKind !== "associated-entity"
      ? "pertinency-direct-relational-source"
      : "",
  ].filter(Boolean));
  const stemAxes = {
    "n-locative": "locative-n-ca-two-source-attachments",
    "yan-locative": "yan-perfective-source-subject-to-possessor",
    "tlah-abundance-place": "tlah-abundance-absolutive-or-possessive",
    "co-c-specific-location": "co-c-conditioned-by-preceding-segment",
    "ca-interval-distance": "ca-interval-vs-locative-c-homonym",
    "pa-direction": "pa-direction-can-embed-relational-compounds",
    "pa-frequency": "pa-direction-vs-pa-frequency-source-gate",
    "nal-far-bank": "nal-fixed-water-embed",
    "chi-direction-toward": "chi-favorite-ground-vs-rare-other-embed",
    "ic-downward-direction": "ic-downward-body-part-source",
    "teuh-similarity": "teuh-similarity-manner",
    "tzalan-between": "options-one-two-tzalan-and-huic",
    "huic-direction": "options-one-two-tzalan-and-huic",
    "ca-means": "options-one-three-ca-and-icpac",
    "icpac-top": "options-one-three-ca-and-icpac",
    "tech-contact": "options-one-two-three-tech-tlan-pan",
    "tlan-bottom": "options-one-two-three-tech-tlan-pan",
    "pan-surface-time": "options-one-two-three-tech-tlan-pan",
  };
  if (stemAxes[sourceFrame.stemId]) {
    selectedAxisIds.add(stemAxes[sourceFrame.stemId]);
  }
  return freeze({
    kind: "classical-nahuatl-relational-nnc-grammar-frame",
    contractKind: "classical-nahuatl-relational-nnc-grammar-frame",
    version: 1,
    authorizationStatus: "authorized",
    greatestCommonDivisor: {
      identityId: CLASSICAL_NAHUATL_LESSONS45_47_GCD.identityId,
      stageOrder: CLASSICAL_NAHUATL_LESSONS45_47_GCD.stageOrder,
      satisfied: true,
    },
    leastCommonMultiple: {
      identityId: CLASSICAL_NAHUATL_LESSONS45_47_LCM.identityId,
      sourceCategory: CLASSICAL_NAHUATL_LESSONS45_47_LCM.sourceCategory,
      derivedLexicalClass: "relational",
      axisCount: CLASSICAL_NAHUATL_LESSONS45_47_LCM.axes.length,
      licensedAxisSetComplete: true,
      selectedAxisIds: [...selectedAxisIds],
    },
    sourceFrame,
    operationFrame,
    typedGrammarAuthority: true,
    callerSuppliedCoordinateAuthority: false,
    formulaStringAuthority: false,
    surfaceStringAuthority: false,
    lessonMetadataAuthority: false,
  });
}

export function createClassicalNahuatlNncClosureApi(targetObject = globalThis) {
  const issuedGrammarFrames = new WeakSet();
  const issuedRelationalResults = new WeakSet();
  const issuedUpstreamSourceCarriers = new WeakSet();
  const issuedSourceCompositionFrames = new WeakSet();
  const issuedPreparedPlans = new WeakSet();
  const issuedSourceAdmissionFrames = new WeakSet();
  const typedSources = new WeakMap();
  const typedBindings = new WeakSet();
  const predicateNounSources = new WeakMap();
  const predicateNounSourceParents = new WeakMap();
  const selectedImperfectPredicateSources = new WeakMap();

  function issueSelectedImperfectPredicateSource(request, documentedSourceAnalysis = null) {
    const fields = ["sourceKind", "sourceFormation", "sourceVoice", "incorporatedEmbed",
      "predicateStem", "tenseCarrier", "initialI"];
    const embed = request?.incorporatedEmbed;
    const morph = value => typeof value === "string"
      && /^[\p{L}\p{M}]+(?:-[\p{L}\p{M}]+)*$/u.test(value)
      ? value.normalize("NFC") : "";
    if (!request || typeof request !== "object" || Array.isArray(request)
      || Object.keys(request).some(field => !fields.includes(field))
      || request.sourceKind !== "incorporated-adverb-imperfect-predicate"
      || request.sourceFormation !== "imperfect-active" || request.sourceVoice !== "active"
      || request.tenseCarrier !== "yā" || (request.initialI !== "supportive-omitted"
        && !(documentedSourceAnalysis?.placeName === true && request.initialI === "not-applicable"))
      || !embed || typeof embed !== "object" || Array.isArray(embed)
      || Object.keys(embed).some(field => !["kind", "stem"].includes(field))
      || !["particle", "nounstem"].includes(embed.kind)
      || !morph(embed.stem) || !morph(request.predicateStem)) return null;
    const incorporatedEmbed = freeze({kind: embed.kind, stem: morph(embed.stem)});
    const predicateStem = morph(request.predicateStem);
    const predicateParts = freeze([
      {slotRole: "incorporated-adverb", sourceKind: embed.kind, carrier: incorporatedEmbed.stem},
      {slotRole: "predicate", carrier: predicateStem},
      {slotRole: "tense", carrier: "yā"},
    ]);
    const sourceStem = predicateParts.map(part => part.carrier).join("-");
    const source = freeze({
      kind: "classical-nahuatl-selected-imperfect-predicate-source-frame", version: 1,
      authorizationStatus: "authorized", sourceKind: request.sourceKind,
      sourceFormation: request.sourceFormation, sourceVoice: request.sourceVoice,
      incorporatedEmbed, predicateStem, tenseCarrier: "yā", initialI: request.initialI,
      predicateParts, sourceStem, documentedSourceAnalysis,
      ...(documentedSourceAnalysis?.canonicalEmbed?.particleId
        ? {exactIncorporatedParticleResult: documentedSourceAnalysis.canonicalEmbed} : {}),
      sourceUseScope: "n-locative-option-two-absolutive-adverbialized",
      selectedState: STATE.ABSOLUTIVE, selectedSubjectMode: "adverbialized",
      perfectiveClassClaimed: false, finiteActorClaimed: false, ordinaryVncResultClaimed: false,
      typedSourceAuthority: true, callerSuppliedFormulaAuthority: false,
      callerSuppliedSurfaceAuthority: false,
    });
    selectedImperfectPredicateSources.set(source, freeze({
      incorporatedEmbed, predicateStem, predicateParts, sourceStem, documentedSourceAnalysis,
    }));
    return source;
  }

  function buildClassicalNahuatlSelectedImperfectPredicateSourceFrame(request = {}) {
    const source = issueSelectedImperfectPredicateSource(request);
    if (source?.authorizationStatus === "authorized") {
      recordPortableSource(source, "nnc:selected-imperfect-source", [request]);
    }
    return source;
  }

  function resolveClassicalNahuatlSelectedImperfectPredicateSourceFrame(request = {}) {
    if (!request || typeof request !== "object" || Array.isArray(request)
      || Object.keys(request).some(field => !["enteredStem", "sourceKind", "sourceFormation",
        "canonicalParticleResult", "canonicalNncResult"].includes(field))
      || String(request.sourceKind || "").trim()
        && request.sourceKind !== "incorporated-adverb-imperfect-predicate"
      || request.sourceFormation !== "imperfect-active") return null;
    const enteredStem = String(request.enteredStem || "").normalize("NFC").trim()
      .replace(/^\(([\p{L}\p{M}-]+)\)$/u, "$1");
    const analysis = SELECTED_IMPERFECT_PREDICATE_SOURCE_ANALYSES.find(record => record.enteredStems.includes(enteredStem));
    const particle = request.canonicalParticleResult;
    const noun = request.canonicalNncResult;
    if (!analysis || (analysis.particleId
      ? noun || targetObject.isClassicalNahuatlParticleResultFrame?.(particle) !== true
        || particle.particleId !== analysis.particleId
      : analysis.nounClass
        ? particle || targetObject.isClassicalNahuatlOrdinaryNncResult?.(noun) !== true
          || noun.sourceFrame?.sourceClass !== analysis.nounClass
          || noun.sourceFrame?.stem !== analysis.declaration.incorporatedEmbed.stem
        : noun || particle && (analysis.declaration.incorporatedEmbed.stem !== "nō"
          || targetObject.isClassicalNahuatlParticleResultFrame?.(particle) !== true
          || particle.particleId !== "l3-no-adverbial"))) return null;
    const source = issueSelectedImperfectPredicateSource(analysis.declaration,
      particle || noun ? freeze({...analysis, canonicalEmbed: particle || noun}) : analysis);
    if (source?.authorizationStatus === "authorized") {
      recordPortableSource(source, "nnc:resolved-imperfect-source", [request]);
    }
    return source;
  }

  function isClassicalNahuatlSelectedImperfectPredicateSourceFrame(frame) {
    return isSelectedImperfectPredicateSource(frame, selectedImperfectPredicateSources);
  }
  function buildClassicalNahuatlRelationalPredicateNounSourceFrame(result) {
    const source=result?.sourceFrame;
    const slots=result?.nncSlotFrame?.slots;
    // §47.3 explicitly lexicalizes these possessive pan predicates. This
    // licenses the new nounstem, not an arbitrary relational spelling.
    const licensed=isClassicalNahuatlRelationalResult(result)
      && source.constructionKind==="relational-nnc" && source.stemId==="pan-surface-time"
      && source.option==="option-one" && source.sourceKind==="possessor"
      && source.formationId==="plain-nounstem" && source.state==="possessive"
      && ["nonspecific-nonhuman","reciprocal"].includes(source.possessorId)
      && source.affective==="none" && source.negative!==true
      && targetObject.isClassicalNahuatlNncSlotFrame?.(result.nncSlotFrame)===true
      && slots.state.arity==="dyadic" && slots.predicate.stem==="pan";
    if(!licensed)return freeze({kind:"classical-nahuatl-relational-predicate-noun-source-frame",
      authorizationStatus:"blocked",blockReason:"exact-licensed-possessive-pan-predicate-required"});
    const existing=predicateNounSources.get(result);if(existing)return existing;
    const includedPossessor=slots.state.slots.map(slot=>slot.carrier)
      .filter(carrier=>carrier && !["Ø","0","⎕"].includes(carrier));
    const stem=[...includedPossessor,slots.predicate.stem].join("-");
    const nounSource=targetObject.buildClassicalNahuatlOrdinaryNncSourceFrame?.({stem,sourceClass:"tli"});
    if(targetObject.isClassicalNahuatlOrdinaryNncSourceFrame?.(nounSource)!==true
      || nounSource.authorizationStatus!=="authorized")return nounSource;
    const parent=freeze({kind:"classical-nahuatl-relational-predicate-noun-source-parent",
      canonicalResult:result,canonicalSourceFrame:source,canonicalOperationFrame:result.operationFrame,
      canonicalTypedSlotFrame:result.nncSlotFrame,sourcePredicateStem:slots.predicate.stem,
      includedPossessorId:source.possessorId,sourceNounstem:stem,sourceClass:"tli",
      finerOrdinarySubclassAsserted:false,exactResultIdentityPreserved:true,
      callerSuppliedAuthorityAccepted:false,formulaStringAuthority:false,surfaceStringAuthority:false});
    predicateNounSources.set(result,nounSource);predicateNounSourceParents.set(nounSource,parent);
    recordPortableSource(nounSource, 'nnc:relational-predicate-source', [result]);
    return nounSource;
  }
  function getClassicalNahuatlRelationalPredicateNounSourceParent(source) {
    return predicateNounSourceParents.get(source)||null;
  }
  function buildClassicalNahuatlRelationalNncTypedSourceFrame(request = {}) {
    const built = buildSourceFrame(targetObject, issuedUpstreamSourceCarriers, issuedSourceCompositionFrames, request, selectedImperfectPredicateSources);
    if (built.diagnostics.length) return freeze({kind:"classical-nahuatl-relational-nnc-typed-source-frame",authorizationStatus:"blocked",blockReason:built.diagnostics.join(" ")});
    const frame = freeze({kind:"classical-nahuatl-relational-nnc-typed-source-frame",version:1,authorizationStatus:"authorized",
      familyId:"relational-nnc-source",sourceFrame:built.sourceFrame,typedSourceAuthority:true,callerSuppliedAuthorityAccepted:false});
    typedSources.set(frame,built);
    recordPortableSource(frame, 'nnc:relational-source', [request]);
    return frame;
  }
  function isClassicalNahuatlRelationalNncTypedSourceFrame(frame) {
    return Boolean(frame && typedSources.has(frame) && Object.isFrozen(frame) && frame.sourceFrame===typedSources.get(frame).sourceFrame);
  }
  function issueClassicalNahuatlRelationalNncTypedSourceBindingFrame(exactSourceFrame,selections={}) {
    if (!isClassicalNahuatlRelationalNncTypedSourceFrame(exactSourceFrame) || Object.keys(selections).length)
      return freeze({kind:"classical-nahuatl-relational-nnc-typed-source-binding-frame",authorizationStatus:"blocked",blockReason:"exact-relational-source-and-constituted-choices-required",bindingStatus:"rejected",executionArgs:[]});
    const operation = buildOperationFrame(targetObject, exactSourceFrame.sourceFrame);
    if(operation.diagnostics.length) return freeze({kind:"classical-nahuatl-relational-nnc-typed-source-binding-frame",authorizationStatus:"blocked",blockReason:operation.diagnostics.join(" "),bindingStatus:"rejected",executionArgs:[]});
    const frame=freeze({kind:"classical-nahuatl-relational-nnc-typed-source-binding-frame",authorizationStatus:"authorized",bindingStatus:"ready",blockReason:"",
      exactSourceFrame,requiredChoiceIds:[],choiceOptionProjection:{},executionArgs:[exactSourceFrame],callerSuppliedAuthorityAccepted:false});
    typedBindings.add(frame);return frame;
  }
  function isClassicalNahuatlRelationalNncTypedSourceBindingFrame(frame) {
    return Boolean(frame && typedBindings.has(frame) && isClassicalNahuatlRelationalNncTypedSourceFrame(frame.exactSourceFrame)
      && frame.executionArgs[0]===frame.exactSourceFrame && Object.isFrozen(frame));
  }


  function isClassicalNahuatlRelationalSourceCompositionFrame(frame = null) {
    return Boolean(
      frame
      && issuedSourceCompositionFrames.has(frame)
      && frame.kind
        === CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_FRAME_KIND
      && frame.contractKind === frame.kind
      && frame.version === 1
      && frame.authorizationStatus === "authorized"
      && [
        "tech-embed-pa-copa-matrices",
        "tlan-nested-bodypart-matrix-choice",
      ].includes(frame.licenseId)
      && String(frame.branchId || "")
      && String(frame.surface || "")
      && String(frame.compositionSignature || "")
      && frame.root?.kind
        === CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_FRAME_KIND
      && frame.typedSourceAuthority === true
      && frame.callerSuppliedAuthorityAccepted === false
      && frame.formulaStringAuthority === false
      && frame.surfaceStringAuthority === false
      && frame.lessonMetadataAuthority === false
      && Object.isFrozen(frame)
      && Object.isFrozen(frame.root)
    );
  }

  function buildClassicalNahuatlRelationalNncPresentation(
    sourceFrame,
    operationFrame,
  ) {
    const requiredCapabilities = [
      "buildClassicalNahuatlNncSlotFrame",
      "isClassicalNahuatlNncSlotFrame",
      "buildClassicalNahuatlNncSentenceSurfaceFrame",
      "isClassicalNahuatlIssuedNncSentenceSurfaceFrame",
      "buildClassicalNahuatlNncDiagrammaticFrame",
      "isClassicalNahuatlNncDiagrammaticFrame",
    ];
    if (requiredCapabilities.some(
      capability => typeof targetObject?.[capability] !== "function",
    )) {
      return null;
    }
    const formulaAndSurface = operationFrame?.formulaAndSurface || null;
    const formulaSlots = formulaAndSurface?.formulaSlots || null;
    if (!formulaSlots?.predicate) return null;
    const possessive = sourceFrame.state === STATE.POSSESSIVE;
    const stateOperationId = possessive
      ? "nnc-possessive-state"
      : "nnc-absolutive-state";
    const stateFrame = possessive && formulaAndSurface.possessorStateFrame || {
      authorizationStatus: "authorized",
      arity: possessive ? "dyadic" : "vacant",
      slots: possessive
        ? [
          {
            id: "state-person",
            role: "st1",
            carrier: formulaSlots.possessor || "Ø",
          },
          {
            id: "state-number-case",
            role: "st2",
            carrier: "Ø",
          },
        ]
        : [],
    };
    const personFrame = {
      authorizationStatus: "authorized",
      subject: sourceFrame.subjectId,
      pers1: formulaSlots.subject || "Ø",
      pers2: "Ø",
    };
    const numberFrame = operationFrame.normalNumberFrame || {
      authorizationStatus: "authorized",
      subject: sourceFrame.subjectId,
      subjectNumber: sourceFrame.subjectId.endsWith("pl")
        ? "plural"
        : sourceFrame.subjectId === "3common"
          ? "common"
          : "singular",
      num1: formulaSlots.nounConnector || "Ø",
      num2: formulaSlots.numberConnector || "Ø",
      numberBelongsTo: "subject-personal-pronoun",
    };
    const nncSlotFrame = targetObject.buildClassicalNahuatlNncSlotFrame({
      sourceFrameKind: sourceFrame.kind,
      sourceAuthorizationStatus: "authorized",
      stem: formulaSlots.predicate,
      stateFrame,
      personFrame,
      numberFrame,
      formulaArtifact: formulaAndSurface.formula,
      appliedOperationIds: ["nnc-clause-shell", stateOperationId],
      resultOperationId: stateOperationId,
      requestedOutputKind: possessive
        ? "selected-possessive-nnc-formula"
        : "selected-absolutive-nnc-formula",
      nncFamily: "relational",
    });
    if (!targetObject.isClassicalNahuatlNncSlotFrame(nncSlotFrame)) {
      return null;
    }
    const sentenceFrame =
      targetObject.buildClassicalNahuatlNncSentenceSurfaceFrame(
        nncSlotFrame,
        {
          sentenceType: "assertion",
          polarity: sourceFrame.negative ? "negative" : "positive",
          predicateKind: "relational",
          discourseFrame: freeze({
            kind: "classical-nahuatl-relational-nnc-discourse-frame",
            inherentInterrogative: operationFrame.contextualFacts.inherentInterrogative,
            interrogativeReadingActive: operationFrame.contextualFacts.interrogativeForce,
            clauseInitial: sourceFrame.sentencePosition === "initial",
            polarity: sourceFrame.negative ? "negative" : "positive",
          }),
          canonicalNuclearWrittenResult:
            formulaAndSurface.lesson2WrittenResult,
        },
      );
    if (!targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame(
      sentenceFrame,
    )) {
      return null;
    }
    const standardDiagrammaticFrame =
      targetObject.buildClassicalNahuatlNncDiagrammaticFrame(nncSlotFrame);
    if (!targetObject.isClassicalNahuatlNncDiagrammaticFrame(
      standardDiagrammaticFrame,
    ) || standardDiagrammaticFrame.authorizationStatus !== "authorized") {
      return null;
    }
    const internalAnalysis =
      sourceFrame.predicateStemFrame?.internalAnalysis || {};
    const sourceRows = internalAnalysis.embed
      ? [
        {
          role: "embed",
          expression: internalAnalysis.embed,
          hierarchyLevel: 1,
          sourceAnalysis: true,
        },
        {
          role: "matrix",
          expression: internalAnalysis.matrix || "—",
          hierarchyLevel: 1,
          sourceAnalysis: true,
        },
        ...(internalAnalysis.connective
          ? [{
            role: "connector",
            expression: internalAnalysis.connective,
            hierarchyLevel: 1,
            sourceAnalysis: true,
          }]
          : []),
      ]
      : internalAnalysis.sourcePredicate
        ? [
          {
            role: "source nounstem",
            expression: internalAnalysis.sourcePredicate,
            hierarchyLevel: 1,
            sourceAnalysis: true,
          },
          {
            role: "operation",
            expression:
              internalAnalysis.derivation || sourceFrame.constructionKind,
            hierarchyLevel: 1,
            sourceAnalysis: true,
          },
        ]
        : [{
          role: "stem",
          expression:
            internalAnalysis.matrix
            || sourceFrame.predicateStemFrame?.sourceMatrixStem
            || "—",
          hierarchyLevel: 1,
          sourceAnalysis: true,
        }];
    const upstream = sourceFrame.upstreamSourceCarrier;
    const nestedSourceRows = sourceFrame.stemId === "pa-direction"
      && upstream?.ownerResult?.nncSlotFrame === upstream?.canonicalTypedSlotFrame
      && upstream?.ownerResult?.sourceFrame?.stemId === "co-c-specific-location"
      ? (upstream.ownerResult.diagrammaticProjection?.sourceRows || []).map(row => ({
        ...row, role: `Location ${row.role}`, hierarchyLevel: 0,
      })) : [];
    const possessiveRoles = [];
    if (operationFrame.operationId === "relational-option-one-simple-possessive") {
      const possessor = formulaAndSurface.formulaSlots?.possessor;
      if (possessor) possessiveRoles.push({role: "Possessor", expression: possessor});
      for (const segment of formulaAndSurface.predicateSegments || []) {
        if (segment.role === "affective") {
          possessiveRoles.push({role: "Affective", expression: segment.morpheme});
        } else if (segment.role === "adverbializer") {
          possessiveRoles.push({role: "Adverbializer", expression: segment.morpheme});
        }
      }
    }
    const diagrammaticProjection = freeze({
      kind: "classical-nahuatl-relational-nnc-diagrammatic-projection",
      authorizationStatus: "authorized",
      blockReason: "",
      projectionAuthority: "typed-relational-nnc-slots",
      formulaStringAuthority: false,
      linearFormula: formulaAndSurface.formula,
      generalLinearFormula:
        standardDiagrammaticFrame.generalLinearFormula || "",
      generalRows: (standardDiagrammaticFrame.generalRows || []).map(
        row => ({ ...row }),
      ),
      rows: [
        ...standardDiagrammaticFrame.rows.map(row => ({ ...row })),
        ...sourceRows,
        ...nestedSourceRows,
        ...possessiveRoles,
      ],
      sourceRows,
      typedSlotFrame: nncSlotFrame,
      sourceDiagrammaticFrame: standardDiagrammaticFrame,
    });
    return freeze({
      nncSlotFrame,
      sentenceFrame,
      standardDiagrammaticFrame,
      diagrammaticProjection,
    });
  }

  function issueClassicalNahuatlRelationalSourceAdmissionFrame(request = {}) {
    const stemId = normalizeToken(request.stemId);
    const sourceEmbedStem = normalizeStemText(request.sourceEmbedStem);
    const requestedSourceKind = normalizeToken(request.requestedSourceKind);
    const sourceFormation = normalizeToken(
      request.sourceFormation || "plain-nounstem",
    );
    const stem = findStem(stemId);
    const lexicalAnalysis = stem
      ? CLASSICAL_NAHUATL_RELATIONAL_LEXICAL_SOURCE_ANALYSES[
        `${stem.stemId}:${sourceEmbedStem}`
      ] || null
      : null;
    const allowedSourceKinds = stem
      ? stem.stemId === "n-locative" && sourceFormation === "plain-nounstem"
        ? ["nounstem"]
        : stem.allowedSourceKinds.filter(kind =>
          // §45.2: options two/three require an embedded source. The
          // possessor-only source belongs to option one, as final validation
          // already enforces; do not offer an impossible compound choice.
          ![OPTION.TWO, OPTION.THREE].includes(normalizeToken(request.formation))
          || kind !== "possessor")
      : [];
    const diagnostics = [];
    if (!stem) diagnostics.push("relational-stem-license-required");
    if (!sourceEmbedStem && stem?.fixedEmbeddedStem == null) {
      diagnostics.push("relational-source-embed-required");
    }
    if (
      requestedSourceKind
      && !allowedSourceKinds.includes(requestedSourceKind)
    ) {
      diagnostics.push("relational-source-kind-not-licensed");
    }
    if (
      lexicalAnalysis?.sourceKind
      && requestedSourceKind
      && requestedSourceKind !== lexicalAnalysis.sourceKind
    ) {
      diagnostics.push(
        "relational-source-kind-conflicts-with-owner-lexical-analysis",
      );
    }
    const selectedSourceKind = diagnostics.length
      ? ""
      : lexicalAnalysis?.sourceKind
        || requestedSourceKind
        || (allowedSourceKinds.length === 1 ? allowedSourceKinds[0] : "");
    const sourceLexemeId = diagnostics.length
      ? ""
      : String(lexicalAnalysis?.sourceLexemeId || "");
    const sourceMatrixStem = stem
      ? stem.stemId === "co-c-specific-location"
        ? sourceFrameMatrixForCoC(sourceEmbedStem, sourceLexemeId)
        : normalizeStemText(stem.classicalMatrix)
      : "";
    // The existing structural classifier decides whether the supplied two
    // Source parts have a licensed analysis. This request is input data;
    // the final Source owner validates it again before issuing a Source.
    const compositionCandidate = {
      kind: CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_REQUEST_KIND,
      embed: { kind: CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_NODE_KIND,
        stem: sourceEmbedStem },
      matrix: { kind: CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_NODE_KIND,
        stem: sourceMatrixStem },
    };
    const composition = !diagnostics.length
      && selectedSourceKind === "relational-compound"
      && normalizeToken(request.formation) === OPTION.TWO
      && sourceFormation === "plain-nounstem"
      ? buildRelationalSourceCompositionFrame(compositionCandidate, stem,
        OPTION.TWO, "relational-nnc", selectedSourceKind, issuedSourceCompositionFrames)
      : null;
    const sourceCompositionRequest = composition?.frame
      ? freeze(compositionCandidate) : null;
    const frame = freeze({
      kind: "classical-nahuatl-relational-source-admission-frame",
      contractKind:
        "classical-nahuatl-relational-source-admission-frame",
      version: 1,
      authorizationStatus: diagnostics.length ? "blocked" : "authorized",
      diagnostics,
      stemId: stem?.stemId || "",
      sourceEmbedStem,
      sourceFormation,
      allowedSourceKinds,
      selectedSourceKind,
      selectionRequired: Boolean(
        !diagnostics.length && !selectedSourceKind,
      ),
      sourceLexemeId,
      sourceMatrixStem,
      sourceCompositionRequest,
      lexicalAnalysisApplied: Boolean(lexicalAnalysis),
      openSourceAdmission: true,
      canvasExampleMembershipRequired: false,
      typedSourceAuthority: true,
      callerSuppliedAuthorityAccepted: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      lessonMetadataAuthority: false,
    });
    issuedSourceAdmissionFrames.add(frame);
    return frame;
  }

  function isClassicalNahuatlRelationalSourceAdmissionFrame(frame = null) {
    return Boolean(
      frame
      && issuedSourceAdmissionFrames.has(frame)
      && frame.kind
        === "classical-nahuatl-relational-source-admission-frame"
      && frame.contractKind === frame.kind
      && frame.version === 1
      && ["authorized", "blocked"].includes(frame.authorizationStatus)
      && Array.isArray(frame.diagnostics)
      && Array.isArray(frame.allowedSourceKinds)
      && frame.openSourceAdmission === true
      && frame.canvasExampleMembershipRequired === false
      && frame.typedSourceAuthority === true
      && frame.callerSuppliedAuthorityAccepted === false
      && frame.formulaStringAuthority === false
      && frame.surfaceStringAuthority === false
      && frame.lessonMetadataAuthority === false
      && Object.isFrozen(frame)
      && Object.isFrozen(frame.diagnostics)
      && Object.isFrozen(frame.allowedSourceKinds)
      && (
        frame.authorizationStatus === "blocked"
          ? frame.diagnostics.length > 0
            && !frame.selectedSourceKind
            && frame.selectionRequired === false
          : frame.diagnostics.length === 0
            && frame.allowedSourceKinds.includes(frame.selectedSourceKind)
              === !frame.selectionRequired
      )
    );
  }

  function evaluateClassicalNahuatlRelationalNnc(request = {}) {
    const navigatorSourceFrame = isClassicalNahuatlRelationalNncTypedSourceFrame(request) ? request : null;
    const source = navigatorSourceFrame ? typedSources.get(navigatorSourceFrame) : buildSourceFrame(
      targetObject,
      issuedUpstreamSourceCarriers,
      issuedSourceCompositionFrames,
      request,
      selectedImperfectPredicateSources,
    );
    const choices=projectRelationalTargetChoices(navigatorSourceFrame?{}:request,source,Boolean(navigatorSourceFrame));
    if (source.diagnostics.length) {
      return makeBlocked(request, source.diagnostics,{},choices);
    }
    const operation = buildOperationFrame(targetObject, source.sourceFrame);
    if (operation.diagnostics.length) {
      return makeBlocked(request, operation.diagnostics, { sourceFrame: source.sourceFrame },choices);
    }
    const { sourceFrame } = source;
    const { operationFrame } = operation;
    const { formulaAndSurface } = operationFrame;
    const grammarFrame = buildGrammarFrame(sourceFrame, operationFrame);
    issuedGrammarFrames.add(grammarFrame);
    const ordinalComposition = sourceFrame.constructionKind === "relational-ordinal-composition";
    const presentation = ordinalComposition ? null
      : buildClassicalNahuatlRelationalNncPresentation(sourceFrame, operationFrame);
    const result = withRelationalDecision({
      kind: "classical-nahuatl-relational-nnc-relational-result",
      contractKind: "classical-nahuatl-relational-nnc-relational-result",
      version: 1,
      authorizationStatus: "authorized",
      generationAllowed: true,
      supported: true,
      outputKind: "relational-nnc",
      clauseKind: "nominal-nuclear-clause",
      routeStage: "generate-lessons45-47-relational-nnc",
      constructionKind: sourceFrame.constructionKind,
      stemId: sourceFrame.stemId,
      option: sourceFrame.option,
      optionGroup: sourceFrame.optionGroup,
      sourceCategory: "nounstem",
      lexicalClass: "relational",
      relationalKind: sourceFrame.stem.relationalKind,
      sourceState: sourceFrame.state,
      predicateState: sourceFrame.state,
      predicateStem: formulaAndSurface.predicate,
      predicateStemFrame: operationFrame.predicateStemFrame,
      formulaPredicateStem: formulaAndSurface.formulaPredicate,
      writtenPredicateStem: formulaAndSurface.writtenPredicate,
      formulaStem: `(${formulaAndSurface.formulaPredicate})`,
      formula: formulaAndSurface.formula,
      formulaEcho: formulaAndSurface.formula,
      formulaSlots: formulaAndSurface.formulaSlots,
      writtenSlots: formulaAndSurface.writtenSlots,
      surface: formulaAndSurface.surface,
      result: formulaAndSurface.surface,
      surfaceForms: [formulaAndSurface.surface],
      predicateSegments: formulaAndSurface.predicateSegments,
      formulaProjection: formulaAndSurface.formulaProjection,
      writtenProjection: formulaAndSurface.writtenProjection,
      // Andrews §46.11 licenses the nucleus only with one of three particles.
      ...(sourceFrame.stemId === "pa-frequency" && formulaAndSurface.formulaPredicate === "iyo-h-pa"
        ? {finalSentenceAuthorized: false, precedingParticleObligation: IYOHPA_PRECEDING_PARTICLE_OBLIGATION}
        : {}),
      formulaDerivedFromWritten: false,
      writtenDerivedFromFormula: false,
      ...(ordinalComposition ? {
        sentenceSurface: `${formulaAndSurface.surface[0].toUpperCase()}${formulaAndSurface.surface.slice(1)}${operationFrame.contextualFacts.interrogativeForce ? "?" : "."}`,
      } : {}),
      ...(presentation
        ? {
          nncSlotFrame: presentation.nncSlotFrame,
          typedSlotFrame: presentation.nncSlotFrame,
          sentenceFrame: presentation.sentenceFrame,
          sentenceSurface: presentation.sentenceFrame.sentenceSurface,
          sentenceSurfaceDisplay: presentation.sentenceFrame.sentenceSurface,
          sentenceFormula:
            presentation.sentenceFrame.sentenceFormulaDisplay,
          sentenceFormulaDisplay:
            presentation.sentenceFrame.sentenceFormulaDisplay,
          sentenceSurfaceAuthority:
            presentation.sentenceFrame.sentenceSurfaceAuthority,
          sentencePrefixalStack:
            presentation.sentenceFrame.sentencePrefixalStack,
          sentenceParticlesBecomeFormulaSlots: false,
          diagrammaticProjection: presentation.diagrammaticProjection,
        }
        : {}),
      sourceFrame,
      operationFrame,
      ...(navigatorSourceFrame ? {
        navigatorSourceFrame,
        navigatorSourceIdentityPreserved:true,
        savedStateCapability:source.predicateStemFrame?.stemId === "tloc-proximity"
          && !source.sourceCompositionFrame && !source.upstreamSourceCarrier
          && !source.selectedImperfectPredicateSource ? "supported" : "unclaimed",
      } : {}),
      grammarFrame,
      greatestCommonDivisor: freeze({
        ...grammarFrame.greatestCommonDivisor,
        writtenForm: formulaAndSurface.surface,
      }),
      leastCommonMultiple: freeze({
        ...grammarFrame.leastCommonMultiple,
        formulaForm: formulaAndSurface.formula,
      }),
      contextualFacts: operationFrame.contextualFacts,
      typedGrammarAuthority: true,
      callerSuppliedAuthorityAccepted: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      lessonMetadataAuthority: false,
      diagnostics: ["lessons45-47-relational-source-authorized", "lessons45-47-relational-operation-applied"],
    }, choices);
    issuedRelationalResults.add(result);
    ISSUED_RELATIONAL_DECISIONS.add(result);
    return result;
  }

  function isClassicalNahuatlRelationalNncGrammarFrame(frame) {
    if (
      !issuedGrammarFrames.has(frame)
      || !frame
      || frame.kind !== "classical-nahuatl-relational-nnc-grammar-frame"
    ) {
      return false;
    }
    if (frame.greatestCommonDivisor?.identityId !== CLASSICAL_NAHUATL_LESSONS45_47_GCD.identityId
      || frame.greatestCommonDivisor?.satisfied !== true) {
      return false;
    }
    if (frame.leastCommonMultiple?.identityId !== CLASSICAL_NAHUATL_LESSONS45_47_LCM.identityId
      || frame.leastCommonMultiple?.licensedAxisSetComplete !== true
      || frame.leastCommonMultiple?.axisCount !== CLASSICAL_NAHUATL_LESSONS45_47_LCM.axes.length) {
      return false;
    }
    return frame.typedGrammarAuthority === true
      && frame.callerSuppliedCoordinateAuthority === false
      && frame.formulaStringAuthority === false
      && frame.surfaceStringAuthority === false
      && frame.lessonMetadataAuthority === false;
  }

  function isClassicalNahuatlRelationalResult(frame = null) {
    return Boolean(
      issuedRelationalResults.has(frame)
      && frame?.kind
        === "classical-nahuatl-relational-nnc-relational-result"
      && frame.version === 1
      && frame.authorizationStatus === "authorized"
      && frame.generationAllowed === true
      && frame.supported === true
      && isClassicalNahuatlRelationalNncGrammarFrame(frame.grammarFrame)
      && frame.sourceFrame === frame.grammarFrame.sourceFrame
      && frame.operationFrame === frame.grammarFrame.operationFrame
      && (
        frame.sourceFrame.upstreamSourceCarrier == null
        || issuedUpstreamSourceCarriers.has(
          frame.sourceFrame.upstreamSourceCarrier,
        )
      )
      && (
        frame.sourceFrame.sourceCompositionFrame == null
        || isClassicalNahuatlRelationalSourceCompositionFrame(
          frame.sourceFrame.sourceCompositionFrame,
        )
      )
      && frame.greatestCommonDivisor?.satisfied === true
      && frame.leastCommonMultiple?.licensedAxisSetComplete === true
      && String(frame.formula || "").trim()
      && String(frame.surface || "").trim()
      && frame.callerSuppliedAuthorityAccepted === false
      && frame.formulaStringAuthority === false
      && frame.surfaceStringAuthority === false
      && frame.lessonMetadataAuthority === false
      && Object.isFrozen(frame)
    );
  }

  function buildClassicalNahuatlPreparedPlan(baseRequest = {}, coordinates = []) {
    const normalizedCoordinates = Array.isArray(coordinates) ? coordinates.map((coordinate, index) => freeze({
      coordinateId: String(coordinate?.coordinateId || `coordinate-${index + 1}`),
      request: freeze({ ...coordinate }),
    })) : [];
    if (!normalizedCoordinates.length) {
      return makeBlocked(baseRequest, ["relational-paradigm-coordinates-required"]);
    }
    const mergeCoordinateRequest = request => ({
      ...baseRequest,
      ...request,
      nounstem: request?.nounstem
        ? {
          ...(baseRequest?.nounstem || {}),
          ...request.nounstem,
        }
        : baseRequest?.nounstem,
    });
    const projected = normalizedCoordinates.map(({ request }) =>
      evaluateClassicalNahuatlRelationalNnc(mergeCoordinateRequest(request)));
    if (projected.some((result) => result.authorizationStatus !== "authorized")) {
      return makeBlocked(baseRequest, ["relational-paradigm-coordinate-blocked"], {
        coordinateResults: freeze(projected),
      });
    }
    const plan = freeze({
      kind: "classical-nahuatl-relational-nnc-prepared-plan",
      contractKind: "classical-nahuatl-relational-nnc-prepared-plan",
      version: 1,
      authorizationStatus: "authorized",
      coordinateCount: normalizedCoordinates.length,
      coordinates: normalizedCoordinates,
      coordinateResults: projected,
      baseRequest: freeze({ ...baseRequest }),
      scalarEvaluatorIdentity: "evaluateClassicalNahuatlRelationalNnc",
      callerSuppliedCoordinateAuthorityAccepted: false,
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      lessonMetadataAuthority: false,
    });
    issuedPreparedPlans.add(plan);
    return plan;
  }

  function isClassicalNahuatlPreparedPlan(plan = null) {
    return Boolean(
      issuedPreparedPlans.has(plan)
      && plan?.kind === "classical-nahuatl-relational-nnc-prepared-plan"
      && plan.contractKind
        === "classical-nahuatl-relational-nnc-prepared-plan"
      && plan.version === 1
      && plan.authorizationStatus === "authorized"
      && plan.coordinateCount === plan.coordinates?.length
      && plan.coordinateCount === plan.coordinateResults?.length
      && plan.scalarEvaluatorIdentity
        === "evaluateClassicalNahuatlRelationalNnc"
      && plan.callerSuppliedCoordinateAuthorityAccepted === false
      && plan.formulaStringAuthority === false
      && plan.surfaceStringAuthority === false
      && plan.lessonMetadataAuthority === false
      && Object.isFrozen(plan)
    );
  }

  function projectClassicalNahuatlPreparedCoordinate(plan, coordinateId) {
    if (!isClassicalNahuatlPreparedPlan(plan)) {
      return makeBlocked({}, ["authorized-relational-prepared-plan-required"]);
    }
    const index = plan.coordinates.findIndex((coordinate) => coordinate.coordinateId === String(coordinateId || ""));
    if (index < 0) {
      return makeBlocked({}, ["relational-prepared-coordinate-not-found"]);
    }
    return evaluateClassicalNahuatlRelationalNnc({
      ...plan.baseRequest,
      ...plan.coordinates[index].request,
      nounstem: plan.coordinates[index].request?.nounstem
        ? {
          ...(plan.baseRequest?.nounstem || {}),
          ...plan.coordinates[index].request.nounstem,
        }
        : plan.baseRequest?.nounstem,
    });
  }

  function projectClassicalNahuatlPreparedCoordinates(
    plan,
    coordinateIds = null,
  ) {
    if (!isClassicalNahuatlPreparedPlan(plan)) {
      return freeze([]);
    }
    const selectedIds =
      Array.isArray(coordinateIds) && coordinateIds.length
        ? coordinateIds.map(value => String(value || ""))
        : plan.coordinates.map(coordinate => coordinate.coordinateId);
    return freeze(selectedIds.map(coordinateId => (
      projectClassicalNahuatlPreparedCoordinate(
        plan,
        coordinateId,
      )
    )));
  }

  function getClassicalNahuatlRelationalStemInventory() {
    return CLASSICAL_NAHUATL_LESSONS45_47_RELATIONAL_STEMS.map((stem) => ({
      stemId: stem.stemId,
      classicalMatrix: stem.classicalMatrix,
      optionGroup: stem.optionGroup,
      relationalKind: stem.relationalKind,
      allowedOptions: getAllowedOptions(stem),
      allowedSourceKinds: [...stem.allowedSourceKinds],
      fixedEmbeddedStem: stem.fixedEmbeddedStem || "",
      defaultEmbeddedStem: stem.defaultEmbeddedStem || "",
      fixedPossessorId: stem.fixedPossessorId || "",
      adverbialSubject: ADVERBIAL_SUBJECT,
      affective: stem.affective === true,
    }));
  }

  return {
    CLASSICAL_NAHUATL_LESSONS45_47_GCD,
    CLASSICAL_NAHUATL_LESSONS45_47_LCM,
    CLASSICAL_NAHUATL_LESSONS45_47_RELATIONAL_STEMS,
    CLASSICAL_NAHUATL_NNC_NOUNSTEM_REQUEST_KIND,
    CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_REQUEST_KIND,
    CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_STEM_NODE_KIND,
    CLASSICAL_NAHUATL_RELATIONAL_SOURCE_COMPOSITION_COMPOUND_NODE_KIND,
    buildClassicalNahuatlRelationalNncTypedSourceFrame,
    buildClassicalNahuatlSelectedImperfectPredicateSourceFrame,
    resolveClassicalNahuatlSelectedImperfectPredicateSourceFrame,
    isClassicalNahuatlSelectedImperfectPredicateSourceFrame,
    buildClassicalNahuatlRelationalPredicateNounSourceFrame,
    getClassicalNahuatlRelationalPredicateNounSourceParent,
    isClassicalNahuatlRelationalNncTypedSourceFrame,
    issueClassicalNahuatlRelationalNncTypedSourceBindingFrame,
    isClassicalNahuatlRelationalNncTypedSourceBindingFrame,
    evaluateClassicalNahuatlRelationalNnc,
    isClassicalNahuatlRelationalNncGrammarFrame,
    isClassicalNahuatlRelationalResult,
    isClassicalNahuatlIssuedRelationalNncDecision,
    isClassicalNahuatlRelationalSourceCompositionFrame,
    buildClassicalNahuatlPreparedPlan,
    isClassicalNahuatlPreparedPlan,
    projectClassicalNahuatlPreparedCoordinate,
    projectClassicalNahuatlPreparedCoordinates,
    getClassicalNahuatlRelationalStemInventory,
    issueClassicalNahuatlRelationalSourceAdmissionFrame,
    isClassicalNahuatlRelationalSourceAdmissionFrame,
  };
}

export function installClassicalNahuatlRelationalNncGlobals(targetObject = globalThis) {
  const api = createClassicalNahuatlNncClosureApi(targetObject);
  Object.defineProperties(targetObject, Object.getOwnPropertyDescriptors(api));
  return api;
}
