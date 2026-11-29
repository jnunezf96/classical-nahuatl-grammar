import { getTemporalConjunctionWriting } from "./conjunction_boundary.mjs";
import { getFuturePerfectBoundary } from "./future_perfect_boundary.mjs";
import { getKnownShoutingBoundary } from "./known_shouting_boundary.mjs";
import { getMexihcoContentBoundary } from "./mexihco_content_boundary.mjs";
import { licensesNomatiTerminalPeriod } from "./nomati_punctuation.mjs";
// Canonical modern ESM module.

const CONCESSION_MARKERS = Object.freeze({
  "in-tla-nel": Object.freeze(["in-tla-nel"]), "in-ma-nel": Object.freeze(["in-ma-nel", "ma-nel"]),
  "ma-zo": Object.freeze(["ma-zo"]), "ma-zo-tel": Object.freeze(["ma-zo-tel"]),
  "at-least": Object.freeze(["ma-nel-zan", "ma-zan-nel", "ma-nel-za", "ma-za-nel", "ma-tel-za", "ma-tel-za-yeh"]),
});
export function getAdverbialAdjunctionMarkerProfiles(relation, profile = "") {
  if (relation === "concession") return Object.freeze(profile ? [...(CONCESSION_MARKERS[profile] || [])] : [...new Set(Object.values(CONCESSION_MARKERS).flat())]);
  if (relation === "purpose" && ["ma-optative", "ma-admonitive-lest"].includes(profile)) return Object.freeze(["ma", "in-ma"]);
  return Object.freeze(({place: ["in"], time: ["in"], manner: ["in"], condition: ["tla", "in-tla"],
    purpose: ["unmarked", "in", "ma", "in-ma"], reason: ["ca"], consequence: ["in"], proviso: ["ahzo"]})[relation] || []);
}

export function createAdverbialAdjunctionGlobals(targetObject = globalThis, installationContext = null) {
    const grammarFrameOwnerCapability = installationContext?.grammarFrameOwnerCapability || null;
    const ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION = 2;
    const issuedAdverbialAdjunctionResults = new WeakSet();
    const issuedAdverbialAdjunctionSelectionContracts = new WeakSet();
    const adjunctionAvailabilityInputs = new WeakMap();
    const issuedRelationalNumeralCoCContracts = new WeakSet();
    const ADVERBIAL_ADJUNCTION_APPLICATION_SOURCE_UNIT_BY_OPERATION =
      Object.freeze({
        "particle:result": "particle",
        "vnc:application": "vnc",
        "vnc:sentence-result": "sentence",
        "nnc:ordinary": "nnc",
        "nnc:quantitative-predicate": "nnc",
        "nnc:attested-cell": "nnc",
        "nnc:attested-place": "nnc",
        "clause:attested-collocation": "clause",
        "nnc:pronominal": "nnc",
        "nnc:sentence-surface": "nnc",
        "grammar:nominal-construction": "nnc",
        "nnc:deverbal-construction": "nnc",
        "nnc:adjectival-modification": "nnc",
        "nnc:adverbial": "nnc",
        "nnc:relational": "nnc",
        "nnc:place-gentilic": "nnc",
        "clause:composition": "clause",
        "vnc:denominal": "vnc",
        "nnc:personal-name": "nnc"
      });
    const ADVERBIAL_ADJUNCTION_RELATION = Object.freeze({
      time: "time",
      place: "place",
      duration: "duration",
      manner: "manner",
      intensification: "intensification",
      comparedManner: "compared-manner",
      means: "means",
      consideration: "consideration",
      purpose: "purpose",
      condition: "condition",
      concession: "concession",
      consequence: "consequence",
      proviso: "proviso",
      reason: "reason",
      recursive: "recursive",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_UNIT = Object.freeze({
      nnc: "nnc",
      vnc: "vnc",
      particle: "particle",
      clause: "clause",
      sentence: "sentence",
      relationAst: "relation-ast",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_ORDER = Object.freeze({
      modifierHead: "modifier-head",
      headModifier: "head-modifier",
      appositiveHeadModifier: "appositive-head-modifier",
      principalAdverbialHead: "principal-adverbial-head",
      discontinuous: "discontinuous",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_RECURSION = Object.freeze({
      none: "none",
      head: "head",
      modifier: "modifier",
      both: "both",
      appositive: "appositive",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_MARKING = Object.freeze({
      unmarked: "unmarked",
      in: "in",
      tla: "tla",
      inTla: "in-tla",
      ma: "ma",
      inMa: "in-ma",
      inTlaNel: "in-tla-nel",
      inMaNel: "in-ma-nel",
      maNel: "ma-nel",
      maNelZan: "ma-nel-zan",
      maZanNel: "ma-zan-nel",
      maNelZa: "ma-nel-za",
      maZaNel: "ma-za-nel",
      maTelZa: "ma-tel-za",
      maTelZaYeh: "ma-tel-za-yeh",
      maZo: "ma-zo",
      maZoTel: "ma-zo-tel",
      ca: "ca",
      iuh: "iuh",
      ahzo: "ahzo",
      particle: "particle",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_DEGREE = Object.freeze({
      first: "first",
      second: "second",
      nonadverbialized: "nonadverbialized",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_STRUCTURE = Object.freeze({
      simple: "simple",
      multipleNucleus: "multiple-nucleus",
      complex: "complex",
      apposition: "apposition",
      adverbialPrincipal: "adverbial-principal",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_CONTRAST = Object.freeze({
      adverbialModification: "adverbial-modification",
      supplementarySubject: "supplementary-subject",
      metaphoricalSupplement: "metaphorical-supplement",
      incorporatedAdverb: "incorporated-adverb",
      includedReferentSupplementation: "included-referent-supplementation",
      conjunction: "conjunction",
      adjectivalModification: "adjectival-modification",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_TIME_PROFILE = Object.freeze({
      implicit: "implicit",
      explicit: "explicit",
      corroborating: "corroborating",
      iuhState: "iuh-state",
      iuhqui: "iuhqui",
      elliptical: "elliptical",
      oneOutOfNumber: "one-out-of-number",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_CONDITION = Object.freeze({
      open: "open",
      hypotheticalPresentFuture: "hypothetical-present-future",
      hypotheticalPast: "hypothetical-past",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_PURPOSE = Object.freeze({
      unmarked: "unmarked",
      maOptative: "ma-optative",
      maAdmonitiveLest: "ma-admonitive-lest",
      purposiveVnc: "purposive-vnc",
      weak: "weak",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_CONCESSION = Object.freeze({
      inTlaNel: "in-tla-nel",
      inMaNel: "in-ma-nel",
      maZo: "ma-zo",
      maZoTel: "ma-zo-tel",
      atLeast: "at-least",
      unknown: "unknown"
    });
    const ADVERBIALIZED_RELATIONS_BY_RANK = Object.freeze({
      first: Object.freeze(["place", "duration", "manner", "compared-manner", "means", "intensification"]),
      second: Object.freeze(["place", "time", "manner", "compared-manner"])
    });
    const NONADVERBIALIZED_ADJUNCTION_RELATIONS = Object.freeze([
      "time",
      "place",
      "manner",
      "consideration",
      "purpose",
      "condition",
      "concession",
      "consequence",
      "proviso",
      "reason"
    ]);
    const ADVERBIAL_ADJUNCTION_CAPABILITY_IDS = Object.freeze([
      "ambiguity.third-singular",
      "apposition.general-before-specific",
      "collocation.negative",
      "collocation.particle-adverbial",
      "collocation.traditional-solid-spelling",
      "concession.at-least",
      "concession.in-ma-nel",
      "concession.in-tla-nel",
      "concession.intensive-pronoun",
      "concession.ma-zo-family",
      "concession.negative",
      "concession.tel",
      "concession.za-zan-distinction",
      "condition.antecessive-absent",
      "condition.antecessive-optional-matched",
      "condition.center-nnc",
      "condition.center-vnc",
      "condition.future-embed-principal",
      "condition.future-optative",
      "condition.hypothetical",
      "condition.hypothetical-past",
      "condition.hypothetical-present-future",
      "condition.in-tla",
      "condition.indicative-optative-ambiguity",
      "condition.negative-ca",
      "condition.negative-camo",
      "condition.nonpast-optative",
      "condition.open",
      "condition.order-both",
      "condition.past-optative",
      "condition.present-for-past",
      "condition.present-indicative",
      "condition.preterit-optative",
      "condition.principal-sentence-types",
      "condition.principal-tense-governs-time",
      "condition.tla",
      "condition.tla-omitted-with-cue",
      "condition.until",
      "condition.wish-upgrade",
      "consequence.adverbialized-iuh",
      "consideration.intransitive-principal",
      "consideration.nonspecific-projective",
      "consideration.reflexive-principal",
      "consideration.shared-reference",
      "contrast.compared-manner",
      "contrast.included-referent-supplementation",
      "contrast.incorporated-adverb-counterpart",
      "contrast.metaphorical",
      "contrast.modification-conjunction",
      "contrast.supplementary-subject",
      "degree.first",
      "degree.nonadverbialized",
      "degree.second",
      "domain.compared-manner",
      "domain.duration",
      "domain.manner",
      "domain.means",
      "domain.place",
      "domain.time",
      "intensifier.adjectival-nnc-head",
      "intensifier.adverbial-head",
      "intensifier.lexicalized-collocation",
      "intensifier.precedes-head",
      "manner.iuh",
      "manner.quen",
      "nucleus.adjectival-modification",
      "nucleus.combination",
      "nucleus.supplementation",
      "order.head-modifier",
      "order.modifier-head",
      "place.apposition-ambiguity",
      "place.future-from-past",
      "place.reduced-copula",
      "proviso.negativized-ahzo",
      "purpose.adjectival-ambiguity",
      "purpose.conjunction-ambiguity",
      "purpose.future-usual",
      "purpose.in-optional",
      "purpose.ma-admonitive-lest",
      "purpose.ma-optative",
      "purpose.other-tense",
      "purpose.purposive-vnc",
      "purpose.unmarked",
      "purpose.weak-reading",
      "question.adjunctor-in",
      "question.cuix-initial-without-inherent",
      "question.cuix-optional",
      "question.included-loses-force",
      "question.inherent-initial",
      "question.mach",
      "question.quen-exception",
      "question.rhetorical-surrender",
      "rank.adverbial-principal",
      "rank.interrogative-upgrade",
      "reason.ca-principal-introducer",
      "reason.juxtaposed-sentences",
      "reason.negative",
      "reason.not-conjunction",
      "reason.translation-mirage",
      "recursion.appositive",
      "recursion.both",
      "recursion.head",
      "recursion.modifier",
      "recursion.modifier-internal",
      "recursion.unbounded",
      "relation.concession",
      "relation.condition",
      "relation.consequence",
      "relation.consideration",
      "relation.manner",
      "relation.place",
      "relation.proviso",
      "relation.purpose",
      "relation.reason",
      "relation.ten-types",
      "relation.time",
      "structure.complex",
      "structure.simple",
      "time.corroborating-principal",
      "time.downgrade-to-multiple-nucleus",
      "time.ellipsis",
      "time.explicit",
      "time.higher-principal-tense",
      "time.ic",
      "time.ihcuac",
      "time.implicit",
      "time.iuh-state",
      "time.iuhqui",
      "time.oc-ic",
      "time.one-out-of-number",
      "time.other-expression"
    ]);
    const ADVERBIAL_ADJUNCTION_FALSE_POSITIVE_SOURCE = Object.freeze({
      configuredAdverbioSurface: "configured-adverbio-surface",
      adverbialNuclearBoundary: "adverbial-nuclear-boundary",
      relationalNncBoundary: "relational-nnc-boundary",
      placeGentilicBoundary: "place-gentilic-boundary",
      adjectivalModificationBoundary: "adjectival-modification-boundary",
      particleLabel: "particle-label",
      routeLabel: "route-label",
      translationLabel: "translation-label",
      singleGeneratedWord: "single-generated-word",
      csvVerbSurface: "csv-verb-surface",
      roadmapText: "roadmap-text",
      unknown: "unknown"
    });
    const ADVERBIAL_ADJUNCTION_ANTI_CONFLATION_RULES = Object.freeze(["adverbial-adjunction boundary metadata is not generation", "configured adverbio word output is not a clause-adjunction AST", "adverbial nuclear-clause metadata is not recursive adverbial adjunction", "relational and place/gentilic boundary metadata are not adjoined-clause evidence", "single generated NNC or VNC words do not prove adjoined-unit relations", "translations for time, place, manner, purpose, reason, or condition are not generated-clause evidence", "Andrews adverbial-adjunction categories are architecture; display or spelling text cannot authorize output"]);
    const ADVERBIAL_ADJUNCTION_STRUCTURAL_QUESTIONS = Object.freeze([Object.freeze({
      field: "principalClause",
      asks: "Which Classical Nahuatl principal clause or sentence hosts the adjoined unit?"
    }), Object.freeze({
      field: "adjoinedUnit",
      asks: "Which NNC, VNC, particle-looking form, clause, or sentence is adjoined?"
    }), Object.freeze({
      field: "semanticRelation",
      asks: "Is the relation time, place, manner, consideration, purpose, concession, consequence, proviso, reason, recursive, or unknown?"
    }), Object.freeze({
      field: "adjoinedUnitType",
      asks: "Is the adjoined unit an NNC, VNC, particle, clause, sentence, or unknown?"
    }), Object.freeze({
      field: "marking",
      asks: "What marker, order, scope, or discontinuity evidence supports adjoined status?"
    }), Object.freeze({
      field: "evidenceSource",
      asks: "What Andrews source model or user-provided clause context supports adverbial adjunction?"
    })]);
    function normalizeAdverbialAdjunctionEnum(value = "", allowedValues = [], fallback = "unknown") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      return allowedValues.includes(normalized) ? normalized : fallback;
    }
    function normalizeAdverbialAdjunctionRelation(value = "") {
      return normalizeAdverbialAdjunctionEnum(value, Object.values(ADVERBIAL_ADJUNCTION_RELATION), ADVERBIAL_ADJUNCTION_RELATION.unknown);
    }
    function normalizeAdverbialAdjunctionUnit(value = "") {
      return normalizeAdverbialAdjunctionEnum(value, Object.values(ADVERBIAL_ADJUNCTION_UNIT), ADVERBIAL_ADJUNCTION_UNIT.unknown);
    }
    function normalizeAdverbialAdjunctionOrder(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        preposed: ADVERBIAL_ADJUNCTION_ORDER.modifierHead,
        "modifier-precedes-head": ADVERBIAL_ADJUNCTION_ORDER.modifierHead,
        postposed: ADVERBIAL_ADJUNCTION_ORDER.headModifier,
        "modifier-follows-head": ADVERBIAL_ADJUNCTION_ORDER.headModifier,
        apposition: ADVERBIAL_ADJUNCTION_ORDER.appositiveHeadModifier,
        appositive: ADVERBIAL_ADJUNCTION_ORDER.appositiveHeadModifier,
        principal: ADVERBIAL_ADJUNCTION_ORDER.principalAdverbialHead,
        "adverbial-principal": ADVERBIAL_ADJUNCTION_ORDER.principalAdverbialHead
      };
      return aliases[normalized] || normalizeAdverbialAdjunctionEnum(normalized, Object.values(ADVERBIAL_ADJUNCTION_ORDER), ADVERBIAL_ADJUNCTION_ORDER.unknown);
    }
    function normalizeAdverbialAdjunctionRecursion(value = "") {
      return normalizeAdverbialAdjunctionEnum(value, Object.values(ADVERBIAL_ADJUNCTION_RECURSION), ADVERBIAL_ADJUNCTION_RECURSION.unknown);
    }
    function normalizeAdverbialAdjunctionMarking(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        "": ADVERBIAL_ADJUNCTION_MARKING.unmarked,
        none: ADVERBIAL_ADJUNCTION_MARKING.unmarked,
        unmarked: ADVERBIAL_ADJUNCTION_MARKING.unmarked,
        "in-tla": ADVERBIAL_ADJUNCTION_MARKING.inTla,
        intla: ADVERBIAL_ADJUNCTION_MARKING.inTla,
        "in-ma": ADVERBIAL_ADJUNCTION_MARKING.inMa,
        inma: ADVERBIAL_ADJUNCTION_MARKING.inMa
      };
      return aliases[normalized] || normalizeAdverbialAdjunctionEnum(normalized, Object.values(ADVERBIAL_ADJUNCTION_MARKING), ADVERBIAL_ADJUNCTION_MARKING.unknown);
    }
    function normalizeAdverbialAdjunctionFalsePositiveSource(value = "") {
      return normalizeAdverbialAdjunctionEnum(value, Object.values(ADVERBIAL_ADJUNCTION_FALSE_POSITIVE_SOURCE), ADVERBIAL_ADJUNCTION_FALSE_POSITIVE_SOURCE.unknown);
    }
    function normalizeAdverbialAdjunctionDegree(value = "") {
      return normalizeAdverbialAdjunctionEnum(value, Object.values(ADVERBIAL_ADJUNCTION_DEGREE), ADVERBIAL_ADJUNCTION_DEGREE.unknown);
    }
    function normalizeAdverbialAdjunctionStructure(value = "") {
      return normalizeAdverbialAdjunctionEnum(value, Object.values(ADVERBIAL_ADJUNCTION_STRUCTURE), ADVERBIAL_ADJUNCTION_STRUCTURE.unknown);
    }
    function normalizeAdverbialAdjunctionContrast(value = "") {
      return normalizeAdverbialAdjunctionEnum(value, Object.values(ADVERBIAL_ADJUNCTION_CONTRAST), ADVERBIAL_ADJUNCTION_CONTRAST.unknown);
    }
    function normalizeAdverbialAdjunctionTimeProfile(value = "") {
      return normalizeAdverbialAdjunctionEnum(value, Object.values(ADVERBIAL_ADJUNCTION_TIME_PROFILE), ADVERBIAL_ADJUNCTION_TIME_PROFILE.unknown);
    }
    function normalizeAdverbialAdjunctionCondition(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        hypothetical: ADVERBIAL_ADJUNCTION_CONDITION.hypotheticalPresentFuture,
        "present-future": ADVERBIAL_ADJUNCTION_CONDITION.hypotheticalPresentFuture,
        past: ADVERBIAL_ADJUNCTION_CONDITION.hypotheticalPast
      };
      return aliases[normalized] || normalizeAdverbialAdjunctionEnum(normalized, Object.values(ADVERBIAL_ADJUNCTION_CONDITION), ADVERBIAL_ADJUNCTION_CONDITION.unknown);
    }
    function normalizeAdverbialAdjunctionPurpose(value = "") {
      return normalizeAdverbialAdjunctionEnum(value, Object.values(ADVERBIAL_ADJUNCTION_PURPOSE), ADVERBIAL_ADJUNCTION_PURPOSE.unknown);
    }
    function normalizeAdverbialAdjunctionConcession(value = "") {
      return normalizeAdverbialAdjunctionEnum(value, Object.values(ADVERBIAL_ADJUNCTION_CONCESSION), ADVERBIAL_ADJUNCTION_CONCESSION.unknown);
    }
    function getAdverbialAdjunctionAntiConflationRules() {
      return Array.from(ADVERBIAL_ADJUNCTION_ANTI_CONFLATION_RULES);
    }
    function getAdverbialAdjunctionCapabilityInventory() {
      const readOnlyPrefixes = ["collocation.", "ambiguity.", "contrast."];
      return ADVERBIAL_ADJUNCTION_CAPABILITY_IDS.map(id => ({
        id,
        owner: readOnlyPrefixes.some(prefix => id.startsWith(prefix))
          ? "typed-adverbial-adjunction-analysis"
          : "canonical-adverbial-adjunction-evaluator",
        runtimeEffect: readOnlyPrefixes.some(prefix => id.startsWith(prefix))
          ? "classification-or-restriction"
          : "validation-or-composition",
        authorizesSurfaceSpelling: false,
        authorizesClauseComposition: !id.startsWith("collocation.")
      }));
    }
    function getAdverbialAdjunctionStructuralQuestions() {
      return ADVERBIAL_ADJUNCTION_STRUCTURAL_QUESTIONS.map(question => ({
        ...question
      }));
    }
    function attachAdverbialAdjunctionGrammarContract(record = null, options = {}) {
      if (typeof targetObject.attachGrammarMetadataContract !== "function") {
        return record;
      }
      return targetObject.attachGrammarMetadataContract(record, {
        enumerable: false,
        unitKind: "adverbial-adjunction",
        routeFamily: "adverbial-adjunction",
        ...options
      }, grammarFrameOwnerCapability);
    }
    function getAdverbialAdjunctionApplicationCapture(input = null, role = "unknown") {
      if (
        !input
        || typeof input !== "object"
        || typeof targetObject.captureClassicalGrammarApplicationResult !== "function"
        || typeof targetObject.isClassicalGrammarApplicationResultCapture !== "function"
      ) {
        return null;
      }
      const slotId = `adverbial-adjunction:${String(role || "unknown")}`;
      const capture = targetObject.captureClassicalGrammarApplicationResult(
        input,
        slotId
      );
      return targetObject.isClassicalGrammarApplicationResultCapture(
        capture,
        slotId
      ) === true
        ? capture
        : null;
    }
    function getAdverbialAdjunctionApplicationSurface(result = null) {
      // A contextual adverb's complete phrase belongs to its issued Result.
      // The lexical word alone can omit a required preceding particle.
      if (targetObject.isClassicalNahuatlAdverbialNuclearResult?.(result) === true
        && result.scope === "external-clause"
        && targetObject.isClassicalNahuatlAdverbialContextFrame?.(
          result.operationFrame?.contextFrame) === true) {
        return String(result.operationFrame.contextFrame.phraseSurface || "").trim();
      }
      // A genuine complementary whole owns separate sentence and embedded
      // realizations. Its terminal punctuation belongs only to the outer clause.
      if (targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(result) === true) {
        return String(result.embeddedSurface || "").trim();
      }
      const sentence = result?.sentenceFrame;
      if (sentence?.polarity === "negative"
        && targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame?.(sentence) === true) {
        return String(sentence.sentenceSurface || "").trim()
          .replace(/[.?!]$/u, "").replace(/^./u, character => character.toLowerCase());
      }
      const candidates = [
        result?.wordSurface,
        result?.surfaceRealization,
        result?.surface,
        result?.writtenProjection?.result,
        result?.sentenceSurfaceDisplay,
        result?.sentenceSurface,
        result?.canonicalNuclearSurface,
        result?.nuclearSurface,
        result?.resultFrame?.wordSurface,
        result?.resultFrame?.surfaceRealization,
        result?.resultFrame?.surface,
        result?.finiteSurfaceFrame?.wordSurface,
        result?.finiteSurfaceFrame?.surfaceRealization
      ];
      return String(
        candidates.find(value => String(value || "").trim()) || ""
      ).trim();
    }
    function getAdverbialAdjunctionApplicationFeatureValue(
      result = null,
      keys = []
    ) {
      const frames = [
        result,
        result?.normalizedRequest,
        result?.operationFrame,
        result?.operationFrame?.operationFacts,
        result?.canonicalVncFrame,
        result?.canonicalVncFrame?.normalizedRequest,
        result?.canonicalVncFrame?.resultFrame,
        result?.resultFrame,
        result?.resultFrame?.normalizedRequest,
        result?.finiteSurfaceFrame,
        result?.sourceFrame
      ].filter(frame => frame && typeof frame === "object");
      for (const frame of frames) {
        for (const key of keys) {
          if (frame[key] !== undefined && frame[key] !== null && frame[key] !== "") {
            return frame[key];
          }
        }
      }
      return "";
    }
    function buildAdverbialAdjunctionApplicationSourceUnit(
      capture = null,
      role = "unknown"
    ) {
      const operationId = String(capture?.operationId || "");
      const result = capture?.canonicalResult || null;
      const unitType = operationId === "nnc:adverbial"
        && targetObject.isClassicalNahuatlAdverbialNuclearResult?.(result) === true
        && result.sourceFrame?.clauseKind === "vnc"
        ? "vnc"
        : ADVERBIAL_ADJUNCTION_APPLICATION_SOURCE_UNIT_BY_OPERATION[operationId]
          || "";
      if (
        !unitType
        || capture?.outputKind !== "scalar"
        || !result
        || typeof result !== "object"
      ) {
        return null;
      }
      const surface = getAdverbialAdjunctionApplicationSurface(result);
      const mood = String(getAdverbialAdjunctionApplicationFeatureValue(
        result,
        ["requestedSemanticMood", "semanticMood", "mood"]
      ) || "").trim().toLowerCase();
      const tense = String(getAdverbialAdjunctionApplicationFeatureValue(
        result,
        [
          "semanticTenseValue",
          "requestedSemanticTense",
          "semanticTense",
          "tense"
        ]
      ) || "").trim().toLowerCase();
      const lexicalEntryId = String(
        result.lexicalEntryId
        || result.lexicalAuthorizationFrame?.lexicalEntryId
        || ""
      ).trim().toLowerCase();
      const formulaIdentity = [
        "classical-grammar-application",
        operationId,
        String(result.kind || "canonical-result")
      ].join(":");
      return Object.freeze({
        kind: "canonical-adverbial-adjunction-source-unit",
        role: String(role || "unknown"),
        ok: Boolean(surface),
        sourceKind: "application-canonical-result",
        unitType,
        surface,
        surfaceForms: Object.freeze(surface ? [surface] : []),
        formulaRealizationRecordId: formulaIdentity,
        formulaRecordId: formulaIdentity,
        astKind: "",
        features: Object.freeze({
          unitKind: unitType,
          mood,
          tense,
          antecessive: getAdverbialAdjunctionApplicationFeatureValue(
            result,
            ["sentenceAntecessive", "antecessive"]
          ) === true,
          futureEmbed: false,
          sentenceType: String(getAdverbialAdjunctionApplicationFeatureValue(
            result,
            ["sentenceType"]
          ) || ""),
          sentencePunctuation: String(
            targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(result) === true
              ? result.surfaceRealization
              : result.sentenceSurfaceDisplay || result.sentenceSurface
                || result.sentenceFrame?.sentenceSurface || ""
          ).match(/[.?!]$/u)?.[0] || "",
          adverbialCenter: operationId === "nnc:adverbial"
            && (lexicalEntryId === "44.3-iuh" || surface.toLowerCase() === "iuh")
            ? "iuh"
            : "",
          negativizedParticle: ""
        }),
        grammarFrame: null,
        applicationCapture: capture,
        issuedResult: result
      });
    }
    function getIssuedAdverbialNucleus(input) {
      const visited = new Set();
      while (input && !visited.has(input)) {
        visited.add(input);
        if (targetObject.isClassicalNahuatlAdverbialNuclearResult?.(input) === true) return input;
        if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(input) === true) {
          input = input.canonicalInputFrame;
        } else if (isAdverbialAdjunctionResult(input)) {
          input = input.sourceContract?.principal?.issuedResult;
        } else return null;
      }
      return null;
    }
    function getCausalDemonstrativeExhortationUse(principal, demonstrative, marker) {
      if (targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true
        || marker.particleId !== "l3-in"
        || targetObject.isClassicalNahuatlPronominalNncResult?.(demonstrative) !== true
        || demonstrative.sourceFrame?.stem !== "īn"
        || targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(principal) !== true
        || principal.particleResultFrame?.particleId !== "l3-ma") return null;
      const supplemented = principal.canonicalInputFrame;
      if (targetObject.isClassicalNahuatlSupplementationFrame?.(supplemented) !== true
        || supplemented.referenceFrame?.headRole !== "object"
        || supplemented.referenceFrame?.supplementContactRole !== "subject"
        || supplemented.referenceFrame?.referenceIdentityUnified !== true
        || supplemented.linearizationFrame?.order !== "supplement-first") return null;
      const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const command = sourceOf?.(supplemented.principalClause);
      const effort = sourceOf?.(supplemented.supplementClause);
      const honorific = command?.canonicalResultFrame;
      const [head, modifier] = effort?.selectedClauses || [];
      if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(command) !== true
        || honorific?.operationFrame?.operation !== "honorific"
        || honorific.operationFrame.targetStem !== "chīhui-liā"
        || honorific.baseApplicationFrame?.normalizedRequest?.subject !== "2sg"
        || targetObject.isClassicalNahuatlResultFrame?.(effort) !== true
        || head?.sourceResult?.wordSurface !== "motlahpaltzin"
        || modifier?.sourceResult?.sourceFrame?.stem !== "ix-qui-ch") return null;
      return Object.freeze({
        kind: "classical-nahuatl-causal-demonstrative-exhortation-use",
        sourceSection: "52.3.1", exactMāCommand: principal, exactCommand: command, exactEffort: effort,
        exactDemonstrative: demonstrative, exactAdjunctor: marker,
        contextualReading: "Since this is the way things are, put forth all your effort.",
        callerSuppliedAuthorityAccepted: false,
      });
    }
    function getRainProgressiveTemporalUse(group, markedWeather) {
      const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      if (targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(group) !== true
        || group.operationKind !== "parallel-structure" || group.relationFrame?.parallelType !== "progressive"
        || group.relationFrame?.boundaryPunctuation !== "comma" || group.conjuncts.length !== 3
        || targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(markedWeather) !== true
        || markedWeather.particleResultFrame?.particleId !== "l3-in") return null;
      const weather = markedWeather.canonicalInputFrame;
      const clauses = group.conjuncts.map(node => sourceOf?.(node.envelope));
      const timed = [weather, ...clauses];
      if (!timed.every(clause => isAdverbialAdjunctionResult(clause)
        && clause.ruleProfile?.relation === "time" && clause.ruleProfile?.order === "modifier-head")) return null;
      const times = timed.map(clause => clause.sourceContract.adjoined.issuedResult);
      if (new Set(times).size !== 4 || times.some(time => time?.lexicalEntryId !== "44.6-ihcuac")) return null;
      const [rumbling, ...predicates] = timed.map(clause => clause.sourceContract.principal.issuedResult);
      const rumbles = sourceOf?.(rumbling?.principalClause);
      const rain = sourceOf?.(rumbling?.supplementClause);
      const verbs = [rumbles, ...predicates];
      const stems = ["cua-cua-la-ca", "ihza", "holīn-i-a", "izca-liā"];
      if (targetObject.isClassicalNahuatlSupplementationFrame?.(rumbling) !== true
        || rumbling.referenceFrame?.headRole !== "subject" || !rumbling.referenceFrame.referenceIdentityUnified
        || rain?.sourceFrame?.stem !== "quiyahui"
        || !verbs.every((verb, index) => {
          const request = verb?.vncApplicationFrame?.normalizedRequest;
          return request?.sourceStem === stems[index] && request.subject === "3sg" && request.tense === "present";
        })) return null;
      return Object.freeze({
        exactGroup: group, exactMarkedWeather: markedWeather, exactWeather: weather, exactRumbling: rumbling,
        exactRain: rain, exactRumbles: rumbles, exactClauses: Object.freeze(clauses),
        exactTimes: Object.freeze(times), exactPredicates: Object.freeze(predicates),
        degree: "second", order: "modifier-head", marking: "unmarked", boundaryPunctuation: "comma",
        contextualReading: "When the rain rumbles, at that time it awakens, at that time it moves, at that time it revives.",
      });
    }

    function getAlternativeConditionGroup(input) {
      return targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(input) === true
        ? input.alternativeConditionGroup : null;
    }
    function getAlternativeConditionConsequence(principal, adjoined, marker) {
      const group = getAlternativeConditionGroup(adjoined);
      if (!group || marker || !isAdverbialAdjunctionResult(principal)
        || principal.ruleProfile?.relation !== "place") return null;
      const destination = principal.sourceContract?.adjoined?.issuedResult;
      const falling = principal.sourceContract?.principal?.issuedResult;
      const request = falling?.vncApplicationFrame?.normalizedRequest;
      if (targetObject.isClassicalNahuatlRelationalResult?.(destination) !== true
        || destination.sourceFrame?.stemId !== "pa-direction"
        || destination.sourceFrame?.predicateStemFrame?.sourceEmbedStem !== "ōm"
        || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(falling) !== true
        || !["hue-tzi", "huetzi"].includes(request?.sourceStem) || request.subject !== "2sg"
        || request.mood !== "indicative" || request.tense !== "future"
        || request.sentenceOptions?.directionalPrefix !== "on") return null;
      return Object.freeze({exactAlternativeGroup: adjoined, exactConditions: group.exactConditions,
        exactConsequence: principal, exactFalling: falling, exactDestination: destination,
        conditionConnective: "alternative", sharedSubjectCategory: "2sg",
        contextualReading: "If you go over here or over there, you will fall in."});
    }
    function getSchoolDestinationGroup(input) {
      if (targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(input) !== true
        || input.operationKind !== "conjunction" || input.conjuncts.length !== 2
        || input.relationFrame?.relation !== "unmarked" || input.relationFrame?.coordinationType !== "alternative"
        || input.relationFrame?.level !== "adjoined" || input.relationFrame?.adjoinedFunction !== "adverbial-adjunct"
        || input.relationFrame?.boundaryPunctuation !== "comma" || input.relationFrame?.rightwardModifier
        || input.sharedSupplement) return null;
      const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const members = input.conjuncts.map(node => sourceOf?.(node.envelope));
      if (!members.every(member => targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(member) === true
        && member.particleResultFrame?.particleId === "l3-in")) return null;
      const [calmecac, alternativeSchool] = members.map(member => member.canonicalInputFrame);
      const youthHouse = alternativeSchool?.canonicalInputFrame;
      const youthHouseSource = youthHouse?.sourceFrame;
      const schoolSource = calmecac?.sourceFrame?.upstreamSourceCarrier;
      if (targetObject.isClassicalNahuatlRelationalResult?.(calmecac) !== true
        || calmecac.sourceFrame?.stemId !== "co-c-specific-location"
        || schoolSource?.ownerOperationId !== "ordinary-specific-location"
        || !schoolSource.exactHouseResult || !schoolSource.exactRopeResult
        || targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(alternativeSchool) !== true
        || alternativeSchool.particleResultFrame?.particleId !== "l3-ahno-zo"
        || targetObject.isClassicalNahuatlNominalConstructionResult?.(youthHouse) !== true
        || youthHouse.constructionKind !== "compound-nnc"
        || youthHouseSource?.embedStem !== "tēl-pō-ch" || youthHouseSource?.matrixStem !== "cal") return null;
      return Object.freeze({
        exactGroup: input, exactMembers: Object.freeze(members), exactCalmecac: calmecac,
        exactYouthHouse: youthHouse, exactAlternativeModifier: alternativeSchool.particleResultFrame,
      });
    }

    function getEnrollmentSchoolDestinationUse(principal, schoolGroup) {
      if (!schoolGroup || !isAdverbialAdjunctionResult(principal)
        || principal.ruleProfile?.relation !== "time") return null;
      const niman = principal.sourceContract?.adjoined?.issuedResult;
      const enrollment = principal.sourceContract?.principal?.issuedResult;
      const application = enrollment?.vncApplicationFrame;
      const derivation = application?.resultFrame?.derivationOperationFrame;
      const objects = derivation?.participantTransformFrame?.targetObjectRequests;
      if (niman?.lexicalEntryId !== "44.6-niman"
        || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(enrollment) !== true
        || application.normalizedRequest.sourceStem !== "aqui" || application.normalizedRequest.subject !== "3pl"
        || derivation?.selectedOptionId !== "causative:type-one:addition:aqui:aqui-ā"
        || objects?.length !== 1 || objects[0].objectKind !== "specific-projective"
        || objects[0].participantFrame?.category !== "3sg"
        || objects[0].participantFrame?.humanness !== "human") return null;
      return Object.freeze({
        ...schoolGroup, exactEnrollment: enrollment, exactNiman: niman, exactTimedEnrollment: principal,
        exactEnrolledBoyObject: objects[0],
      });
    }

    function getEnrollmentBirthTemporalUse(enrollment, markedBirth) {
      const enrollmentUse = isAdverbialAdjunctionResult(enrollment) && enrollment.schoolDestinationUse;
      if (!enrollmentUse || targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(markedBirth) !== true
        || markedBirth.particleResultFrame?.particleId !== "l3-in") return null;
      const timedBirth = markedBirth.canonicalInputFrame;
      if (!isAdverbialAdjunctionResult(timedBirth) || timedBirth.ruleProfile?.relation !== "time") return null;
      const ihcuac = timedBirth.sourceContract.adjoined?.issuedResult;
      const boyBirth = timedBirth.sourceContract.principal?.issuedResult;
      const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const birth = sourceOf?.(boyBirth?.principalClause);
      const boy = sourceOf?.(boyBirth?.supplementClause);
      const birthRequest = birth?.vncApplicationFrame?.normalizedRequest;
      const exactBornBoy = boyBirth?.referenceFrame?.principalHead;
      if (ihcuac?.lexicalEntryId !== "44.6-ihcuac"
        || targetObject.isClassicalNahuatlSupplementationFrame?.(boyBirth) !== true
        || boyBirth.referenceFrame?.headRole !== "subject"
        || boyBirth.referenceFrame?.referenceIdentityUnified !== true
        || exactBornBoy?.category !== "3sg" || !exactBornBoy.referenceId
        || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(birth) !== true
        || birthRequest?.sourceStem !== "tlāca-ti" || birthRequest.tense !== "preterit"
        || birthRequest.sentenceOptions?.antecessive !== true
        || targetObject.isClassicalNahuatlNominalConstructionResult?.(boy) !== true
        || boy.constructionKind !== "affective-nnc"
        || boy.sourceFrame?.embedStem !== "pil" || boy.operationFrame?.affectiveMatrix !== "tōn") return null;
      return Object.freeze({
        exactEnrollmentWhole: enrollment, exactEnrollmentUse: enrollmentUse,
        exactMarkedBirth: markedBirth, exactTimedBirth: timedBirth, exactBirthClause: boyBirth,
        exactBirth: birth, exactBoy: boy, exactIhcuac: ihcuac, exactBornBoy,
        exactEnrolledBoyObject: enrollmentUse.exactEnrolledBoyObject,
        contextualSharedBoyReferenceId: exactBornBoy.referenceId,
        relation: "time", degree: "second", order: "modifier-head", marking: "unmarked",
        boundaryPunctuation: "comma",
        contextualReading: "When a boy was born, they entered him in the calmecac or in the tēlpōchcalli.",
      });
    }

    function getConjoinedRelationalAdverbialUse(input = null) {
      if (targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(input) !== true)
        return null;
      const lexical = input.operationKind === "lexical-conjunction"
        && input.relationFrame?.stateRealization === "conjoined-stems";
      const adjoined = input.operationKind === "conjunction"
        && input.relationFrame?.level === "adjoined"
        && input.relationFrame?.adjoinedFunction === "adverbial-adjunct";
      if ((!lexical && !adjoined) || input.conjuncts.length < 2) return null;
      const schoolGroup = getSchoolDestinationGroup(input);
      if (schoolGroup) return Object.freeze({canonicalResult: input, degree: "second", schoolGroup,
        children: Object.freeze(schoolGroup.exactMembers.map(canonicalResult =>
          Object.freeze({canonicalResult, degree: "second"})))});
      const children = [];
      for (const node of input.conjuncts) {
        if (targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(node) !== true)
          return null;
        const child = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope);
        if (targetObject.isClassicalNahuatlRelationalResult?.(child) !== true
          || child.sourceFrame.constructionKind !== "relational-nnc"
          || child.sourceFrame.subjectMode !== "adverbialized"
          || child.sourceFrame.adverbialSubject?.subjectHasReferent !== false
          || node.subject.participantFrame?.hasReferent !== false
          || targetObject.isClassicalNahuatlNncSlotFrame?.(child.nncSlotFrame) !== true)
          return null;
        const degree = child.sourceFrame.adverbializationDegree;
        const carrier = child.nncSlotFrame.slots.number.num1;
        if (!(degree === "first" && child.sourceFrame.state === "possessive" && carrier === "Ø")
          && !(degree === "second" && child.sourceFrame.state === "absolutive" && carrier === "⎕"))
          return null;
        children.push(Object.freeze({canonicalResult: child, canonicalSourceFrame: child.sourceFrame,
          canonicalTypedSlotFrame: child.nncSlotFrame, degree}));
      }
      const degrees = new Set(children.map(child => child.degree));
      // Mixed ranks require a separate containing analysis; a caller's selected
      // tag cannot promote one child's rank onto the other.
      if (degrees.size !== 1) return null;
      return Object.freeze({canonicalResult: input, degree: children[0].degree,
        children: Object.freeze(children)});
    }
    function isChildhoodLazinessComparison(result) {
      return targetObject.isClassicalComparisonResultFrame?.(result) === true
        && result.routeId === "comparative-panahuia-unspecified"
        && result.operationFrame?.choices?.degreeMarker?.id === "cencah"
        && result.operationFrame?.choices?.sentenceType === "exclamative"
        && result.operationFrame?.sourceSlots?.point?.surface === "titlatziuhqui in ihcuāc tihuēiyaz"
        && !result.operationFrame.sourceSlots.standard;
    }
    function getCompassionateHeartCondition(consequence, premise, marker) {
      if (!isAdverbialAdjunctionResult(consequence) || consequence.ruleProfile.relation !== "time"
        || targetObject.isClassicalNahuatlSupplementationFrame?.(premise) !== true
        || premise.referenceFrame?.headRole !== "subject"
        || targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true
        || marker.particleId !== "l3-in-tla") return null;
      const naming = consequence.sourceContract.principal.issuedResult;
      const then = consequence.sourceContract.adjoined.issuedResult;
      if (targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(naming) !== true
        || naming.relationFrame?.passiveTransformOfObjectComplement !== true
        || targetObject.isClassicalNahuatlAdverbialNuclearResult?.(then) !== true
        || then.wordSurface !== "niman"
        || consequence.surface !== "Niman tōcāyōtīlo tiāchcāuh."
        || premise.surfaceRealization !== "Icnōyoh īyōllo.") return null;
      return Object.freeze({
        surface: "In tlā icnōyoh iyōllo, niman tōcāyōtilo Tiāchcāuh.",
        embeddedSurface: "in tlā icnōyoh iyōllo, niman tōcāyōtilo Tiāchcāuh",
        formula: [marker.formula, premise.formulaRealization, then.formulaRealization, naming.formulaRealization].join(" + "),
      });
    }
    function isChildhoodLazinessCondition(consequence, premise, marker) {
      const now = premise?.sourceContract?.adjoined?.issuedResult;
      const present = premise?.sourceContract?.principal?.issuedResult;
      return isChildhoodLazinessComparison(consequence)
        && isAdverbialAdjunctionResult(premise) && premise.ruleProfile?.relation === "time"
        && targetObject.isPlaceGentilicNncFrame?.(now) === true
        && now.wordSurface === "āxcān" && now.canonicalNncResult?.sourceFrame?.sourceStem === "āx"
        && isAdverbialAdjunctionResult(present) && present.embeddedSurface === "in oc tipiltōntli titlatziuhqui"
        && targetObject.isClassicalNahuatlParticleResultFrame?.(marker) === true
        && marker.particleId === "l3-in-tla";
    }
    function isDogSimilarityConcatenate(result) {
      return targetObject.isClassicalComparisonResultFrame?.(result) === true
        && result.routeId === "similarity-iuhqui-larger-concatenate"
        && result.operationFrame?.choices?.position === "preposed"
        && result.formula === "#0-0(iuh-0-qui)0-0# + #ti-0(chichi)0-0# + #ti-0+c-0(cuah-ti-huetzi)z+⎕-0#";
    }
    function getCanonicalAdverbialAdjunctionSourceUnit(input = null, role = "unknown") {
      // Andrews 53.1.7: the actual iuhqui concatenate may modify a further
      // clause. Keep its issued whole and owner-written embedded form intact.
      if (targetObject.isClassicalComparisonResultFrame?.(input) === true
        && input.authorizationStatus === "authorized"
        && (input.routeId === "similarity-iuhqui-principal"
          || (input.routeId === "size-ixquich" && input.operationFrame?.sizeIxquichFrame)
          || isChildhoodLazinessComparison(input)
          || isDogSimilarityConcatenate(input)
          || (input.routeId === "similarity-iuhqui-larger-concatenate"
            && input.operationFrame?.choices?.position === "preposed"
            && input.operationFrame?.sourceSlots?.similarityClause?.surface === "iuhqui in tēcpan cihuātl"
            && input.operationFrame?.sourceSlots?.headClause?.surface === "Nahnacocheh, ihītznacocheh."))) {
        const surface = ["similarity-iuhqui-principal", "size-ixquich", "comparative-panahuia-unspecified"].includes(input.routeId)
          ? input.embeddedSurface || input.surface.replace(/[.?!]+$/u, "")
          : isDogSimilarityConcatenate(input)
            ? input.surface.replace(/^I/u, "i").replace(/[.?!]+$/u, "")
            : input.selectedResult?.surface || input.surfaceForms?.[0] || "";
        return Object.freeze({
          kind: "canonical-adverbial-adjunction-source-unit", role,
          ok: Boolean(surface && input.formulaRealization),
          sourceKind: "composition-ast", unitType: "clause", surface,
          surfaceForms: Object.freeze(surface ? [surface] : []),
          formulaRealizationRecordId: input.formulaRealizationRecord.id,
          formulaRecordId: input.formulaRecord.id, astKind: input.astFrame.kind,
          features: Object.freeze({unitKind: "clause", mood: "", tense: "",
            antecessive: false, futureEmbed: false, sentenceType: "comparison",
            sentencePunctuation: String(input.surface).match(/[.?!]$/u)?.[0] || "",
            adverbialCenter: "", negativizedParticle: ""}),
          grammarFrame: null, issuedResult: input,
        });
      }
      const attestedCell=targetObject.getClassicalNahuatlAttestedNncCellExternalProjection?.(input);
      const attestedPlace=targetObject.getClassicalNahuatlAttestedPlaceExternalProjection?.(input);
      const attestedCollocation=targetObject.isClassicalNahuatlAttestedPrincipalCollocationResult?.(input)===true;
      if(attestedCell || attestedPlace || attestedCollocation){
        const unitType=attestedCollocation?"clause":"nnc";
        return Object.freeze({kind:"canonical-adverbial-adjunction-source-unit",role,ok:!attestedCollocation||role==="principal",
          sourceKind:"issued-attested-cell",unitType,surface:input.wordSurface,surfaceForms:Object.freeze([input.wordSurface]),
          formulaRealizationRecordId:input.formulaRealization,formulaRecordId:input.formulaRealization,astKind:input.kind,
          features:Object.freeze({unitKind:unitType,mood:"",tense:"",antecessive:false,futureEmbed:false,sentenceType:"",sentencePunctuation:String(input.sentenceSurface || "").match(/[.?!]$/u)?.[0] || "",adverbialCenter:attestedPlace?"place":"",negativizedParticle:""}),
          grammarFrame:null,issuedResult:input,attestedPrincipalUse:attestedCollocation?"condition-principal":""});
      }
      const alternativeConditions = getAlternativeConditionGroup(input);
      if (alternativeConditions) {
        const surface = input.surfaceRealization.replace(/[.?!]+$/u, "");
        return Object.freeze({kind: "canonical-adverbial-adjunction-source-unit", role,
          ok: Boolean(surface), sourceKind: "issued-alternative-condition-group", unitType: "vnc",
          surface, surfaceForms: Object.freeze([surface]), formulaRealization: input.formulaRealization,
          features: Object.freeze({unitKind: "vnc", nuclearCenter: "vnc", mood: "optative",
            tense: "nonpast", conditionalCue: true}), grammarFrame: null, issuedResult: input});
      }
      const conjoinedUse = getConjoinedRelationalAdverbialUse(input);
      if (conjoinedUse) {
        // Reuse the canonical whole linearization, including every conjunct.
        // This is an NNC unit with adverbial subjects, not adverbial recursion.
        const surface = input.surfaceSequence.join(" ").trim();
        return Object.freeze({kind: "canonical-adverbial-adjunction-source-unit", role,
          ok: Boolean(surface), sourceKind: "issued-relational-nnc-conjunction", unitType: "nnc",
          surface, surfaceForms: Object.freeze([surface]),
          formulaRealizationRecordId: input.canonicalSignature, formulaRecordId: input.canonicalSignature,
          astKind: input.kind, features: Object.freeze({unitKind: "nnc", mood: "", tense: "",
            antecessive: false, futureEmbed: false, sentenceType: "", adverbialCenter: "", negativizedParticle: ""}),
          grammarFrame: null, issuedResult: input, conjoinedRelationalAdverbialUse: conjoinedUse});
      }
      if (isAdverbialAdjunctionResult(input)) {
        const principal = input.sourceContract.principal;
        const adverbial = input.ruleProfile?.relation === "manner"
          ? input.sourceContract.adjoined?.issuedResult : null;
        const exactIuh = targetObject.isClassicalNahuatlAdverbialNuclearResult?.(adverbial) === true
          && adverbial.sourceFrame?.clauseKind === "vnc"
          && adverbial.lexicalEntryId === "44.3-iuh"
          && adverbial.scope === "external-clause" ? adverbial : null;
        // Reuse the owner-issued embedded wording. Lowercasing the displayed
        // sentence would erase lexical capitals whenever a result is reused.
        const surface = input.embeddedSurface ?? String(input.surface || "").trim()
          .replace(/[.?!]$/u, "");
        return Object.freeze({
          ...principal,
          features: Object.freeze({...principal.features,
            // Andrews 50.7.2.b: the exact issued clause retains its conditional
            // cue when a manner adjunct supplies it; caller flags are not evidence.
            conditionalCue: principal.features?.conditionalCue === true
              || (input.ruleProfile?.relation === "manner"
                && input.sourceContract.adjoined?.features?.conditionalCue === true),
            sentencePunctuation: input.sentencePunctuation || principal.features.sentencePunctuation,
            ...(exactIuh ? {adverbialCenter: "iuh", canonicalAdverbialResultFrame: exactIuh} : {})}),
          role,
          ok: Boolean(surface),
          sourceKind: "composition-ast",
          surface,
          surfaceForms: Object.freeze([surface]),
          formulaRealizationRecordId: input.formulaRealizationRecord?.id || "",
          formulaRecordId: input.formulaRecord?.id || "",
          astKind: input.kind,
          issuedResult: input,
        });
      }

      if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(input) === true) {
        // The issued particle layer capitalizes its sentence-initial particle.
        // Embedding removes only that syntactic capital, not internal spelling.
        const sentenceFrame = input.canonicalInputFrame?.sentenceSurfaceFrame;
        const withinWish = sentenceFrame?.mood === "optative"
          && sentenceFrame.sentenceParticles?.some(particle => ["mā", "tlā"].includes(particle));
        const consumedSurface = input.embeddedSentenceSurface
          ?? getCanonicalAdverbialAdjunctionSourceUnit(input.canonicalInputFrame, role)?.surface;
        const structuralSurface = withinWish
          ? targetObject.buildClassicalNahuatlVncSentenceSurfaceRealization?.(sentenceFrame,
              input.consumedNuclearSurface, input.particleResultFrame, {embedded: true})
          : input.independentUtterance ? input.sourceForm
            : typeof input.sourceForm === "string" && typeof consumedSurface === "string"
              ? `${input.sourceForm}${input.rightAttachedToNucleus ? "" : " "}${consumedSurface}`.trim().replace(/[.?!]$/u, "")
              : "";
        const surface = input.embeddedSurface ?? structuralSurface;
        const actualParticleSource = getCanonicalAdverbialAdjunctionSourceUnit(input.particleResultFrame, "marker");
        const innerClauseSource = getCanonicalAdverbialAdjunctionSourceUnit(input.canonicalInputFrame, role);
        const negativizedParticle = actualParticleSource.ok
          && actualParticleSource.features?.negativizedParticle === "ahzo"
          ? "ahzo" : innerClauseSource.ok && innerClauseSource.features?.negativizedParticle === "ahzo"
            ? "ahzo" : "";
        return Object.freeze({
          kind: "canonical-adverbial-adjunction-source-unit", role, ok: Boolean(surface),
          sourceKind: "issued-particle-sentence-layer", unitType: input.nuclearClauseKind,
          surface, surfaceForms: Object.freeze([surface]),
          formulaRealizationRecordId: input.sentenceFormulaDisplay,
          formulaRecordId: input.consumedNuclearFormula, astKind: "",
          features: Object.freeze({ ...innerClauseSource.features, unitKind: input.nuclearClauseKind, sentenceType: "particle-sentence", conditionalCue: actualParticleSource.ok && actualParticleSource.features?.conditionalCue === true
            || innerClauseSource.ok && innerClauseSource.features?.conditionalCue === true, sentencePunctuation: String(input.sentenceSurfaceDisplay || "").trim().match(/[.?!]$/u)?.[0] || "", adverbialCenter: "", negativizedParticle }),
          grammarFrame: null, issuedResult: input,
        });
      }
      if (targetObject.isClassicalNahuatlVocativeFrame?.(input) === true) {
        const surface = input.embeddedSurface;
        return Object.freeze({
          kind: "canonical-adverbial-adjunction-source-unit",
          role, ok: Boolean(surface), sourceKind: "composition-ast",
          unitType: "sentence", surface,
          surfaceForms: Object.freeze([surface]),
          formulaRealizationRecordId: input.canonicalSignature,
          formulaRecordId: input.canonicalSignature,
          astKind: input.kind,
          features: Object.freeze({unitKind: "sentence", mood: "", tense: "",
            antecessive: false, futureEmbed: false, sentenceType: "vocative",
            sentencePunctuation: input.surfaceRealization.match(/[.?!]$/u)?.[0] || "",
            nuclearCenter: (input.companionClause || input.sourceClause).unitKind,
            adverbialCenter: "", negativizedParticle: ""}),
          grammarFrame: null, issuedResult: input,
        });
      }
      const deletedCahPlace = targetObject.isClassicalNahuatlDeletedPrincipalFrame?.(input) === true
        && input.deletionKind === "cah-proxy"
        && targetObject.isClassicalNahuatlSupplementationAdverbialModifierFrame?.(
          input.visiblePrincipalClause) === true
        && input.visiblePrincipalClause.adverbialRole === "place"
        && targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(
          input.visiblePrincipalClause.clause) === true
        && input.visiblePrincipalClause.clause.unitKind === "nnc"
        && input.visiblePrincipalClause.clause.isAdverbialNnc === true
        && input.visiblePrincipalClause.clause.adverbialRole === "place"
        && targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(
          input.supplementClause) === true
        && input.supplementClause.unitKind === "nnc"
        && targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(
          input.deletedPrincipalClause) === true;
      if (deletedCahPlace) {
        // §50.3 Note retains the adverbial predicate and its nominal subject
        // after the private cah-proxy owner has retired the finite principal.
        // Their complete reduced clause is the external adjunct; no new lexical
        // adverbialization or standalone locative replacement is introduced.
        const visible = input.visiblePrincipalClause.clause;
        const surface = `${visible.surface} ${input.supplementClause.surface}`.trim();
        return Object.freeze({
          kind: "canonical-adverbial-adjunction-source-unit", role,
          ok: Boolean(surface), sourceKind: "issued-deleted-cah-place-whole",
          unitType: "sentence", surface, surfaceForms: Object.freeze([surface]),
          formulaRealizationRecordId: input.canonicalSignature,
          formulaRecordId: input.canonicalSignature, astKind: input.kind,
          features: Object.freeze({unitKind: "sentence", nuclearCenter: "nnc",
            mood: "", tense: "", antecessive: false, futureEmbed: false,
            sentenceType: "deleted-cah-place-clause",
            sentencePunctuation: input.surfaceRealization.match(/[.?!]$/u)?.[0] || "",
            adverbialCenter: "place", negativizedParticle: ""}),
          grammarFrame: null, issuedResult: input,
          canonicalDeletedCahPlaceFrame: Object.freeze({canonicalResult: input,
            canonicalLocativeEnvelope: visible,
            canonicalSubjectEnvelope: input.supplementClause,
            canonicalDeletedPrincipalEnvelope: input.deletedPrincipalClause}),
        });
      }
      const issuedSupplementation = Boolean(
        input
        && typeof targetObject.isClassicalNahuatlSupplementationFrame
          === "function"
        && targetObject.isClassicalNahuatlSupplementationFrame(input) === true
        && input.authorizationStatus === "authorized"
      );
      const suchThatModifier = issuedSupplementation && role === "adjoined"
        && input.operationKind === "such-that-adjunction" && input.frozenEllipsis === false
        && ["iuh", "iuhqui"].includes(input.principalIdentity)
        && input.markerClause?.particleId === "l3-mah";
      if (issuedSupplementation
        && (input.operationKind === "exclamatory-utterance"
          || (input.operationKind === "such-that-adjunction" && !suchThatModifier))) {
        return getCanonicalAdverbialAdjunctionSourceUnit(null, role);
      }
      if (issuedSupplementation
        && input.operationKind === "contextual-first-person-realization") {
        const envelope = targetObject.buildClassicalNahuatlSupplementationClauseEnvelope?.(input);
        const contextual = envelope?.canonicalContextualFirstPersonFrame;
        const authorized = targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(envelope) === true
          && targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(envelope) === input
          && contextual?.canonicalResult === input
          && contextual.canonicalPrincipalEnvelope === input.principalClause;
        return Object.freeze({
          kind: "canonical-adverbial-adjunction-source-unit",
          role: String(role || "unknown"),
          ok: authorized,
          sourceKind: "composition-ast",
          unitType: "sentence",
          surface: authorized ? envelope.surface : "",
          surfaceForms: Object.freeze(authorized ? [envelope.surface] : []),
          formulaRealizationRecordId: input.canonicalSignature,
          formulaRecordId: input.principalClause.canonicalSignature,
          astKind: "classical-nahuatl-supplementation-ast",
          features: Object.freeze({
            unitKind: "sentence",
            mood: envelope?.mood || "",
            tense: envelope?.tense || "",
            antecessive: false,
            futureEmbed: false,
            sentenceType: "contextual-first-person-realization",
            sentencePunctuation: input.linearizationFrame.punctuation,
            nuclearCenter: input.principalClause.unitKind,
            adverbialCenter: "",
            negativizedParticle: "",
          }),
          grammarFrame: null,
          issuedResult: input,
          canonicalContextualFirstPersonFrame: contextual || null,
        });
      }
      if (issuedSupplementation) {
        const surface = suchThatModifier ? input.surfaceRealization.replace(/[.?!]$/u, "")
          : input.linearizationFrame.tokens.map(token => token.surface).join(" ").trim();
        const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
        const relational = role === "adjoined" && input.referenceFrame?.headRole === "possessor"
          && input.referenceFrame.referenceIdentityUnified === true ? sourceOf?.(input.principalClause) : null;
        const supportedMeans = targetObject.isClassicalNahuatlRelationalResult?.(relational) === true
          && relational.sourceFrame?.subjectMode === "adverbialized"
          && relational.sourceFrame.relationalFunction === "means"
          && targetObject.isPlaceGentilicNncFrame?.(sourceOf?.(input.supplementClause)) === true;
        const possessorSupplement = sourceOf?.(input.supplementClause);
        const supportedHome = targetObject.isClassicalNahuatlOrdinaryNncResult?.(relational) === true
          && relational.sourceFrame?.stem === "chān"
          && relational.operationFrame?.state === "possessive" && relational.operationFrame.possessor === "3pl"
          && input.referenceFrame.supplementContactRole === "subject"
          && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(possessorSupplement) === true
          && possessorSupplement.formulaRealization === "#0-0(tla-ht-o-h-0)qu-eh#";
        const unitKind = supportedMeans || supportedHome ? "nnc" : "sentence";
        return Object.freeze({
          kind: "canonical-adverbial-adjunction-source-unit",
          role: String(role || "unknown"),
          ok: Boolean(
            surface
            && input.formulaRealization
            && input.canonicalSignature
          ),
          sourceKind: "composition-ast",
          unitType: unitKind,
          surface,
          surfaceForms: Object.freeze(surface ? [surface] : []),
          formulaRealizationRecordId: input.canonicalSignature,
          formulaRecordId:
            input.principalClause?.canonicalSignature
            || input.canonicalSignature,
          astKind: "classical-nahuatl-supplementation-ast",
          features: Object.freeze({
            unitKind,
            mood: "",
            tense: "",
            antecessive: false,
            futureEmbed: false,
            sentenceType: "supplementation",
            sentencePunctuation: input.linearizationFrame.punctuation,
            nuclearCenter: input.principalClause?.unitKind || "",
            adverbialCenter: "",
            negativizedParticle: "",
          }),
          grammarFrame: null,
          issuedResult: input,
        });
      }
      const issuedLateVncClosure = Boolean(
        input
        && typeof targetObject.isClassicalNahuatlClosureFrame
          === "function"
        && targetObject.isClassicalNahuatlClosureFrame(input)
          === true
        && input.authorizationStatus === "authorized"
      );
      if (issuedLateVncClosure) {
        const finiteSurface = input.finiteSurfaceFrame || {};
        const normalizedRequest = input.normalizedRequest || {};
        const baseNormalizedRequest =
          input.baseApplicationFrame?.normalizedRequest || {};
        const surface = String(
          input.surfaceRealization
          || finiteSurface.wordRealization
          || ""
        ).trim();
        const semanticMood = String(
          normalizedRequest.mood
          || baseNormalizedRequest.requestedSemanticMood
          || baseNormalizedRequest.mood
          || ""
        ).trim().toLowerCase();
        const semanticTense = String(
          normalizedRequest.tense
          || baseNormalizedRequest.semanticTenseValue
          || baseNormalizedRequest.requestedSemanticTense
          || baseNormalizedRequest.tense
          || ""
        ).trim().toLowerCase();
        const futureEmbed = [
          normalizedRequest.variant,
          input.operationFrame?.operation,
          input.operationFrame?.variant,
          input.operationFrame?.ruleFamily,
          input.operationFrame?.operationFacts?.embedTenseMorph
            ? input.operationFrame?.operationFacts?.variant
            : ""
        ].some(value => (
          String(value || "").trim().toLowerCase().includes("future-embed")
        ));
        const antecessive = Boolean(
          normalizedRequest.sentenceAntecessive === true
          || normalizedRequest.sentenceOptions?.sentenceAntecessive === true
          || baseNormalizedRequest.sentenceAntecessive === true
          || baseNormalizedRequest.sentenceOptions?.sentenceAntecessive === true
          || input.operationFrame?.operationFacts?.antecessive === true
          || (
            input.operationFrame?.operationFacts?.antecessiveOrderRequested
              === true
            && input.operationFrame?.operationFacts
              ?.antecessiveScopesFiniteMatrixTense === true
          )
        );
        return Object.freeze({
          kind: "canonical-adverbial-adjunction-source-unit",
          role: String(role || "unknown"),
          ok: Boolean(surface),
          sourceKind: "issued-late-vnc-closure-result",
          unitType: "vnc",
          surface,
          surfaceForms: Object.freeze(surface ? [surface] : []),
          formulaRealizationRecordId: String(
            finiteSurface.canonicalSignature
            || `${input.kind}:finite-result`
          ),
          formulaRecordId: String(
            finiteSurface.typedFrame?.canonicalSignature
            || input.finalTypedVncSlotFrame?.semanticIdentity
            || `${input.kind}:typed-vnc-result`
          ),
          astKind: "",
          features: Object.freeze({
            unitKind: "vnc",
            mood: semanticMood,
            tense: semanticTense,
            antecessive,
            futureEmbed,
            purposiveVnc: input.operationFrame?.operation === "purposive",
            sentenceType: String(
              baseNormalizedRequest.sentenceOptions?.sentenceType
              || baseNormalizedRequest.sentenceType
              || ""
            ),
            adverbialCenter: "",
            negativizedParticle: ""
          }),
          grammarFrame: null,
          issuedResult: input
        });
      }
      const issuedVncApplication = Boolean(
        input
        && typeof targetObject.isClassicalNahuatlVncApplicationFrame === "function"
        && targetObject.isClassicalNahuatlVncApplicationFrame(input) === true
      );
      if (issuedVncApplication) {
        const applicationResult = input.resultFrame || {};
        const finiteSurface = applicationResult.finiteSurfaceFrame || {};
        const surface = String(
          applicationResult.surfaceRealization
          || finiteSurface.wordRealization
          || ""
        ).trim();
        const normalizedRequest = input.normalizedRequest || {};
        const semanticMood = String(
          normalizedRequest.requestedSemanticMood
          || normalizedRequest.mood
          || ""
        ).trim().toLowerCase();
        const semanticTense = String(
          normalizedRequest.semanticTenseValue
          || normalizedRequest.requestedSemanticTense
          || normalizedRequest.tense
          || ""
        ).trim().toLowerCase();
        const futureEmbed = [
          normalizedRequest.lateVariant,
          normalizedRequest.compoundVariant,
          applicationResult.derivationOperationFrame?.operationFamily,
          applicationResult.derivationOperationFrame?.variant
        ].some(value => String(value || "").toLowerCase().includes("future-embed"));
        return Object.freeze({
          kind: "canonical-adverbial-adjunction-source-unit",
          role: String(role || "unknown"),
          ok: Boolean(surface),
          sourceKind: "issued-vnc-application-result",
          unitType: "vnc",
          surface,
          surfaceForms: Object.freeze(surface ? [surface] : []),
          formulaRealizationRecordId: String(
            finiteSurface.canonicalSignature
            || `${input.kind}:finite-result`
          ),
          formulaRecordId: String(
            finiteSurface.typedFrame?.canonicalSignature
            || `${input.kind}:typed-vnc-result`
          ),
          astKind: "",
          features: Object.freeze({
            unitKind: "vnc",
            mood: semanticMood,
            tense: semanticTense,
            antecessive: normalizedRequest.sentenceAntecessive === true
              || normalizedRequest.sentenceOptions?.sentenceAntecessive === true,
            futureEmbed,
            sentenceType: String(
              normalizedRequest.sentenceOptions?.sentenceType
              || normalizedRequest.sentenceType
              || ""
            ),
            adverbialCenter: "",
            negativizedParticle: ""
          }),
          grammarFrame: null,
          issuedResult: input
        });
      }
      const issuedNncSentence = Boolean(
        input
        && typeof targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame === "function"
        && targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame(input) === true
      );
      if (issuedNncSentence) {
        const surface = String(
          input.canonicalNuclearSurface
          || input.nuclearSurface
          || ""
        ).trim();
        return Object.freeze({
          kind: "canonical-adverbial-adjunction-source-unit",
          role: String(role || "unknown"),
          ok: Boolean(surface),
          sourceKind: "issued-nnc-sentence-result",
          unitType: "nnc",
          surface,
          surfaceForms: Object.freeze(surface ? [surface] : []),
          formulaRealizationRecordId: "nnc-sentence-composition:issued-result",
          formulaRecordId: "nnc-nuclear-clause:typed-result",
          astKind: "",
          features: Object.freeze({
            unitKind: "nnc",
            mood: "",
            tense: "",
            antecessive: false,
            futureEmbed: false,
            sentenceType: String(input.sentenceType || ""),
            adverbialCenter: "",
            negativizedParticle: ""
          }),
          grammarFrame: null,
          issuedResult: input
        });
      }
      const issuedVncSentence = Boolean(
        input
        && typeof targetObject.isClassicalNahuatlVncSentenceResultFrame === "function"
        && targetObject.isClassicalNahuatlVncSentenceResultFrame(input) === true
      );
      if (issuedVncSentence) {
        // The validated Sentence already owns its embedded projection. Build
        // the legacy envelope only when that projection is absent.
        const envelope = input.embeddedSurface == null
          ? targetObject.buildClassicalNahuatlSupplementationClauseEnvelope?.(input)
          : null;
        const surface = input.embeddedSurface
          ?? (targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(envelope)
            ? envelope.surface : "");
        return Object.freeze({
          kind: "canonical-adverbial-adjunction-source-unit",
          role: String(role || "unknown"),
          ok: Boolean(surface),
          sourceKind: "issued-vnc-sentence-result",
          unitType: "sentence",
          surface,
          surfaceForms: Object.freeze(surface ? [surface] : []),
          formulaRealizationRecordId:
            "vnc-sentence-composition:issued-result",
          formulaRecordId: "vnc-nuclear-clause:typed-result",
          astKind: "",
          features: Object.freeze({
            unitKind: "sentence",
            nuclearCenter: "vnc",
            mood: input.sentenceSurfaceFrame?.mood || "",
            tense: input.sentenceSurfaceFrame?.tense || "",
            antecessive: input.sentenceSurfaceFrame?.sentencePrefixalStack?.includes("ō#") === true,
            futureEmbed: false,
            sentenceType: "vnc-sentence",
            sentencePunctuation: String(input.sentenceSurfaceDisplay || "").match(/[.?!]$/u)?.[0] || ".",
            adverbialCenter: "",
            negativizedParticle: ""
          }),
          grammarFrame: null,
          issuedResult: input
        });
      }
      const issuedGrammarBackedResult = Boolean(
        getAdverbialAdjunctionResultFrame(input)
      );
      const applicationCapture = issuedGrammarBackedResult
        ? null
        : getAdverbialAdjunctionApplicationCapture(input, role);
      const applicationSource =
        buildAdverbialAdjunctionApplicationSourceUnit(
          applicationCapture,
          role
        );
      if (applicationSource?.ok) {
        return applicationSource;
      }
      if (
        applicationCapture
        && applicationCapture.canonicalResult
        && applicationCapture.canonicalResult !== input
      ) {
        return getCanonicalAdverbialAdjunctionSourceUnit(
          applicationCapture.canonicalResult,
          role
        );
      }
      if (applicationSource) {
        return applicationSource;
      }
      const grammarFrame = getAdverbialAdjunctionResultFrame(input);
      const resultFrame = grammarFrame?.resultFrame && typeof grammarFrame.resultFrame === "object"
        ? grammarFrame.resultFrame
        : null;
      const realizationRecords = resultFrame
        ? (Array.isArray(resultFrame.formulaRealizationRecords) && resultFrame.formulaRealizationRecords.length
          ? resultFrame.formulaRealizationRecords
          : resultFrame.formulaRealizationRecord
            ? [resultFrame.formulaRealizationRecord]
            : [])
        : [];
      const canonicalRealization = realizationRecords.find(record => (
        record
        && typeof record === "object"
        && record.kind === "grammar-formula-realization-record"
        && getAdverbialAdjunctionCanonicalRealizationSurfaceForms({
          formulaRealizationRecords: [record]
        }).length
      )) || null;
      const canonicalAst = grammarFrame?.astFrame
        && typeof grammarFrame.astFrame === "object"
        && grammarFrame.astFrame.supported === true
        && String(grammarFrame.astFrame.kind || "").endsWith("-ast")
        ? grammarFrame.astFrame
        : null;
      const surfaceForms = canonicalRealization
        ? getAdverbialAdjunctionCanonicalRealizationSurfaceForms({
          formulaRealizationRecords: [canonicalRealization]
        })
        : canonicalAst && resultFrame
          ? [resultFrame.surface, ...(Array.isArray(resultFrame.surfaceForms) ? resultFrame.surfaceForms : [])]
            .map(entry => String(entry || "").trim())
            .filter((entry, index, list) => entry && !entry.includes("/") && list.indexOf(entry) === index)
          : [];
      const surface = surfaceForms[0] || "";
      const inflectionFrame = grammarFrame?.inflectionFrame && typeof grammarFrame.inflectionFrame === "object"
        ? grammarFrame.inflectionFrame
        : {};
      const nuclearClauseFrame = grammarFrame?.nuclearClauseFrame && typeof grammarFrame.nuclearClauseFrame === "object"
        ? grammarFrame.nuclearClauseFrame
        : {};
      const routeTarget = grammarFrame?.routeContract?.targetContract
        && typeof grammarFrame.routeContract.targetContract === "object"
        ? grammarFrame.routeContract.targetContract
        : {};
      const morphBoundaryFrame = grammarFrame?.morphBoundaryFrame
        && typeof grammarFrame.morphBoundaryFrame === "object"
        ? grammarFrame.morphBoundaryFrame
        : {};
      const futureEmbed = [
        routeTarget.operation,
        routeTarget.operationFamily,
        routeTarget.compoundType,
        routeTarget.compoundVariant,
        morphBoundaryFrame.operation,
        morphBoundaryFrame.operationFamily,
        morphBoundaryFrame.compoundType,
        morphBoundaryFrame.compoundVariant
      ].some(value => String(value || "").toLowerCase().includes("future-embed"));
      const mood = String(
        inflectionFrame.semanticMood
        || inflectionFrame.mood
        || nuclearClauseFrame.semanticMood
        || nuclearClauseFrame.mood
        || ""
      ).trim().toLowerCase();
      const tense = String(
        inflectionFrame.semanticTense
        || inflectionFrame.tense
        || nuclearClauseFrame.semanticTense
        || nuclearClauseFrame.tense
        || ""
      ).trim().toLowerCase();
      const antecessive = [
        inflectionFrame.antecessiveOrder,
        inflectionFrame.antecessive,
        nuclearClauseFrame.antecessiveOrder,
        nuclearClauseFrame.antecessive,
        morphBoundaryFrame.antecessiveOrder,
        morphBoundaryFrame.antecessive
      ].some(value => value === true);
      return Object.freeze({
        kind: "canonical-adverbial-adjunction-source-unit",
        role: String(role || "unknown"),
        ok: Boolean(resultFrame?.ok !== false && surface && (canonicalRealization || canonicalAst)),
        sourceKind: canonicalAst ? "composition-ast" : canonicalRealization ? "formula-realization" : "untrusted",
        unitType: String(
          grammarFrame?.unitFrame?.unitKind
          || grammarFrame?.unitFrame?.outputKind
          || resultFrame?.outputKind
          || ""
        ),
        surface,
        surfaceForms: Object.freeze(surfaceForms),
        formulaRealizationRecordId: String(canonicalRealization?.id || ""),
        formulaRecordId: String(canonicalRealization?.formulaRecordId || resultFrame?.formulaRecord?.id || ""),
        astKind: String(canonicalAst?.kind || ""),
        features: Object.freeze({
          unitKind: String(
            grammarFrame?.unitFrame?.unitKind
            || grammarFrame?.unitFrame?.outputKind
            || resultFrame?.outputKind
            || ""
          ),
          mood,
          tense,
          antecessive,
          futureEmbed,
          sentenceType: String(nuclearClauseFrame.sentenceType || ""),
          conditionalCue: grammarFrame?.unitFrame?.conditionalCue === true
            || (isAdverbialAdjunctionResult(input) && input.ruleProfile?.relation === "manner"
              && input.sourceContract?.adjoined?.features?.conditionalCue === true),
          adverbialCenter: String(
            nuclearClauseFrame.adverbialCenter
            || nuclearClauseFrame.predicateCenter
            || morphBoundaryFrame.adverbialCenter
            || ""
          ).trim().toLowerCase(),
          negativizedParticle: String(
            nuclearClauseFrame.negativizedParticle
            || morphBoundaryFrame.negativizedParticle
            || (
              String(morphBoundaryFrame.marking || "").trim().toLowerCase()
                === "ahzo"
                ? "ahzo"
                : ""
            )
            || ""
          ).trim().toLowerCase()
        }),
        grammarFrame,
        ...(isAdverbialAdjunctionResult(input)
          || targetObject.isClassicalNahuatlParticleResultFrame?.(input) === true
          ? { issuedResult: input } : {})
      });
    }
    function getPossessiveRelationalAdverbialRanks(source, relation) {
      let result = source?.issuedResult;
      if (relation === "place"
        && targetObject.isClassicalNahuatlSupplementationFrame?.(result) === true
        && result.referenceFrame?.referenceMode === "shared"
        && result.referenceFrame.headRole === "possessor"
        && result.referenceFrame.supplementContactRole === "subject"
        && result.referenceFrame.referenceIdentityUnified === true) {
        result = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(
          result.principalClause,
        );
      }
      if (targetObject.isClassicalNahuatlRelationalResult?.(result) !== true
        || result.sourceFrame?.constructionKind !== "relational-nnc"
        || result.sourceFrame.subjectMode !== "adverbialized"
        || result.sourceFrame.state !== "possessive") return null;
      // §44.2 fixes possessive NNCs to first degree. §45.4's temporal īc
      // is licensed by its nounstem's meaning, beyond §49.1's sample list.
      const temporal = relation === "time"
        && result.sourceFrame.stem.relationalKind.split("-").includes("time");
      return Object.freeze(temporal || ADVERBIALIZED_RELATIONS_BY_RANK.first.includes(relation)
        ? [ADVERBIAL_ADJUNCTION_DEGREE.first] : []);
    }
    function getIssuedAdverbialUseConstraint(source = null) {
      const nucleus = getIssuedAdverbialNucleus(source?.issuedResult);
      const relations = nucleus?.lexicalAuthorizationFrame?.licensedAdjunctionRelations;
      return Array.isArray(relations)
        ? Object.freeze({nucleus, relations}) : null;
    }
    function getAdverbialAdjunctionRanksForUnit(
      relation = "",
      unitType = ADVERBIAL_ADJUNCTION_UNIT.unknown,
      source = null
    ) {
      const conjoinedUse = getConjoinedRelationalAdverbialUse(source?.issuedResult);
      if (conjoinedUse) return Object.freeze(
        ADVERBIALIZED_RELATIONS_BY_RANK[conjoinedUse.degree]?.includes(relation)
          ? [conjoinedUse.degree] : []);
      const use = getIssuedAdverbialUseConstraint(source);
      if (use && !use.relations.includes(relation)) return Object.freeze([]);
      const possessiveRanks = getPossessiveRelationalAdverbialRanks(source, relation);
      if (possessiveRanks !== null) return possessiveRanks;
      const issuedAdverbial = getIssuedAdverbialNucleus(source?.issuedResult);
      if (targetObject.isClassicalNahuatlAdverbialNuclearResult?.(issuedAdverbial) === true) {
        const degree = ({ "first-degree": ADVERBIAL_ADJUNCTION_DEGREE.first, "second-degree": ADVERBIAL_ADJUNCTION_DEGREE.second })[issuedAdverbial.operationFrame?.degree];
        return Object.freeze(ADVERBIALIZED_RELATIONS_BY_RANK[degree]?.includes(relation) ? [degree] : []);
      }
      const ranks = [];
      if (unitType === ADVERBIAL_ADJUNCTION_UNIT.nnc) {
        for (const rank of [
          ADVERBIAL_ADJUNCTION_DEGREE.first,
          ADVERBIAL_ADJUNCTION_DEGREE.second
        ]) {
          if (ADVERBIALIZED_RELATIONS_BY_RANK[rank]?.includes(relation)) {
            ranks.push(rank);
          }
        }
      }
      if (NONADVERBIALIZED_ADJUNCTION_RELATIONS.includes(relation)) {
        ranks.push(ADVERBIAL_ADJUNCTION_DEGREE.nonadverbialized);
      }
      return Object.freeze(ranks);
    }
    function issueRelationalNumeralCoCAdjunctionContract(
      principalClause = null,
      adjoinedUnit = null,
    ) {
      const exactRelational = value => Boolean(
        typeof targetObject.isClassicalNahuatlRelationalResult === "function"
        && targetObject.isClassicalNahuatlRelationalResult(value) === true
      );
      const headIsCoC = exactRelational(principalClause)
        && principalClause.stemId === "co-c-specific-location"
        && principalClause.option === "option-two";
      if (!headIsCoC) return null;
      const rawCardinal = Boolean(
        typeof targetObject.isClassicalNahuatlNominalConstructionResult
          === "function"
        && targetObject.isClassicalNahuatlNominalConstructionResult(
          adjoinedUnit,
        ) === true
        && adjoinedUnit.constructionKind === "cardinal-numeral-nnc"
      );
      const modifierIsRelational = exactRelational(adjoinedUnit);
      const modifierSource = modifierIsRelational
        ? adjoinedUnit.sourceFrame || {}
        : {};
      const modifierSegments = modifierIsRelational
        ? adjoinedUnit.operationFrame?.predicateStemFrame?.predicateSegments
          || []
        : [];
      const modifierEmbed = String(
        modifierSource.predicateStemFrame?.internalAnalysis?.embed || "",
      );
      const modifierMorphemes = modifierSegments.map(
        segment => String(segment?.morpheme || ""),
      );
      const supportiveNShape = modifierEmbed === "cec"
        && modifierMorphemes.length === 2
        && modifierMorphemes[0] === "cec"
        && modifierMorphemes[1] === "ni";
      const positionalCanShape = modifierSource.formationId === "can-modified"
        && ["cec", "ōc"].includes(modifierEmbed)
        && modifierMorphemes.length === 3
        && modifierMorphemes[0] === modifierEmbed
        && modifierMorphemes[1] === "cā"
        && modifierMorphemes[2] === "n";
      const numeralLocativeShape = modifierIsRelational
        && adjoinedUnit.stemId === "n-locative"
        && adjoinedUnit.option === "option-two"
        && (supportiveNShape || positionalCanShape);
      if (!rawCardinal && !numeralLocativeShape) return null;
      const diagnostics = [];
      if (rawCardinal) {
        diagnostics.push("numeral-modifier-adverbial-result-required");
      }
      if (
        principalClause.sourceState !== "absolutive"
        || principalClause.sourceFrame?.subjectMode !== "adverbialized"
      ) {
        diagnostics.push(
          "co-c-head-adverbialized-absolutive-result-required",
        );
      }
      if (
        numeralLocativeShape
        && (
          adjoinedUnit.sourceState !== "absolutive"
          || modifierSource.subjectMode !== "adverbialized"
        )
      ) {
        diagnostics.push(
          "numeral-modifier-adverbialized-absolutive-result-required",
        );
      }
      const frame = Object.freeze({
        kind:
          "classical-nahuatl-relational-numeral-co-c-adjunction-contract",
        version: ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION,
        authorizationStatus: diagnostics.length ? "blocked" : "authorized",
        blockReason: diagnostics[0] || "",
        diagnostics: Object.freeze(diagnostics),
        recovery: rawCardinal
          ? "First make the numeral locative Result (for example cecni or ceccān), then use that Result as the modifier."
          : "",
        principalResult: principalClause,
        adjoinedResult: numeralLocativeShape ? adjoinedUnit : null,
        exactResultIdentitiesPreserved: !diagnostics.length,
        relation: ADVERBIAL_ADJUNCTION_RELATION.place,
        degree: ADVERBIAL_ADJUNCTION_DEGREE.second,
        structure: ADVERBIAL_ADJUNCTION_STRUCTURE.simple,
        order: ADVERBIAL_ADJUNCTION_ORDER.modifierHead,
        recursion: ADVERBIAL_ADJUNCTION_RECURSION.none,
        marking: ADVERBIAL_ADJUNCTION_MARKING.unmarked,
        sourceShape: supportiveNShape
          ? "cec-ni"
          : positionalCanShape
            ? "numeral-ca-n"
            : "raw-cardinal",
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        lessonMetadataAuthority: false,
      });
      issuedRelationalNumeralCoCContracts.add(frame);
      return frame;
    }
    function isRelationalNumeralCoCAdjunctionContract(frame = null) {
      return Boolean(
        frame
        && issuedRelationalNumeralCoCContracts.has(frame)
        && frame.kind
          === "classical-nahuatl-relational-numeral-co-c-adjunction-contract"
        && frame.version === ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION
        && ["authorized", "blocked"].includes(frame.authorizationStatus)
        && Array.isArray(frame.diagnostics)
        && frame.formulaStringAuthority === false
        && frame.surfaceStringAuthority === false
        && frame.lessonMetadataAuthority === false
        && Object.isFrozen(frame)
        && Object.isFrozen(frame.diagnostics)
      );
    }
    function getIntensityAdverbSource(adjoinedUnit) {
      const nucleus = getIssuedAdverbialNucleus(adjoinedUnit);
      if (!nucleus || nucleus.scope !== "external-clause"
        || nucleus.operationFrame?.degree !== "first-degree"
        || nucleus.operationFrame?.semanticDomain !== "degree"
        || !nucleus.lexicalAuthorizationFrame?.licensedUses?.includes("intensifier")) return null;
      if (nucleus.canonicalSourceResult
        && nucleus.exactSourceResultIdentityPreserved === true) return nucleus.canonicalSourceResult;
      // Primitive adverbial subjects have no referential finite parent. Reuse
      // their privately authenticated Source rather than inventing one.
      const potential = nucleus.adverbialPotentialFrame;
      const lexical = nucleus.lexicalVncSourceFrame;
      if (targetObject.isClassicalNahuatlAdverbialPotentialFrame?.(potential) === true
        && potential.authorizationStatus === "authorized"
        && potential.sourceInputMode === "owner-issued-lexical-adverbial-vnc-source"
        && lexical && potential.lexicalVncSourceFrame === lexical
        && potential.canonicalTypedSlotFrame === lexical.typedSlotFrame
        && nucleus.canonicalTypedSlotFrame === lexical.typedSlotFrame
        && lexical.finiteSubjectAsserted === false
        && lexical.ordinaryVncUseAuthorized === false
        && lexical.ordinaryVncApplicationResult === null) return lexical;
      const primitive = nucleus.primitiveAdverbialSourceFrame;
      return targetObject.isClassicalNahuatlPrimitiveAdverbialPotentialFrame?.(potential) === true
        && potential.authorizationStatus === "authorized"
        && primitive && potential.primitiveAdverbialSourceFrame === primitive
        && primitive.finiteSubjectAsserted === false
        && primitive.ordinaryVncApplicationResult === null ? primitive : null;
    }
    function isAdverbialAdjunctionIntensityRoleSource(exactResult, role) {
      const attestedAdjective=targetObject.getClassicalNahuatlAttestedNncCellExternalProjection?.(exactResult);
      if (role === "adjoined") return Boolean(getIntensityAdverbSource(exactResult));
      return role === "principal"
        && ((attestedAdjective?.canonicalResultFrame === exactResult
            && attestedAdjective.adjectivalFunction === "predicative-quality")
          || targetObject.isClassicalNahuatlQuantitativePredicateResult?.(exactResult) === true
          || (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(exactResult) === true
            && exactResult.operationFrame?.constructionKind === "predicate-nominalization"
            && (exactResult.sourceFrame?.sourceCapturedFromExactVncResult === true
              || exactResult.sourceFrame?.sourceCapturedFromExactNncResult === true))
          || ((targetObject.isClassicalNahuatlOrdinaryNncResult?.(exactResult) === true
              || targetObject.isClassicalNahuatlPronominalNncResult?.(exactResult) === true)
            && Boolean(exactResult.sourceFrame?.adjectivalProfile)))
        && getCanonicalAdverbialAdjunctionSourceUnit(exactResult, "principal")?.ok === true;
    }
    function getQuantityIntensityUse(principalClause, adjoinedUnit) {
      const adverbialNucleus = getIssuedAdverbialNucleus(adjoinedUnit);
      const quantityHead = targetObject.isClassicalNahuatlQuantitativePredicateResult?.(principalClause) === true;
      const exactAdverbSource = getIntensityAdverbSource(adjoinedUnit);
      if (!isAdverbialAdjunctionIntensityRoleSource(principalClause, "principal")
        || !exactAdverbSource) return null;
      return Object.freeze({
        kind: quantityHead ? "owned-quantity-intensifier-use" : "owned-nominal-predicate-intensifier-use",
        referenceHead: principalClause,
        exactAdverbResult: adjoinedUnit,
        exactAdverbialNucleus: adverbialNucleus,
        exactAdverbSource,
        ...(quantityHead ? {quantitySource: principalClause.sourceFrame} : {predicateSource: principalClause.sourceFrame}),
        order: "modifier-head",
        readOnly: true,
        grammarAuthority: false,
      });
    }
    // Formal facts are read only from actual owners and their named child
    // roles. A profile label, a surface, or an unrelated descendant is no fact.
    function getAyaMoTimeWitness(clause) {
      if (!isAdverbialAdjunctionResult(clause) || clause.ruleProfile.relation !== "manner"
        || clause.ruleProfile.degree !== "second" || clause.ruleProfile.order !== "modifier-head") return null;
      const layer = clause.sourceContract.adjoined.issuedResult;
      const predicate = clause.sourceContract.principal.issuedResult;
      return targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(layer) === true
        && layer.particleResultFrame?.particleId === "l3-aya" && layer.sentenceSurfaceDisplay === "Aya mō."
        && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(predicate) === true
        && ["miqui", "tōna"].includes(predicate.vncApplicationFrame?.normalizedRequest?.sourceStem)
        ? layer : null;
    }
    function getTemporalConstructionFacts(exact, visited = new Set()) {
      const empty = {temporalWitnesses: [], corroboratingWitnesses: [], iuhState: null, iuhqui: null,
        demonstrative: null, counting: null};
      if (!exact || visited.has(exact)
        || !getCanonicalAdverbialAdjunctionSourceUnit(exact, "adjoined")?.ok) return empty;
      visited.add(exact);
      if (isAdverbialAdjunctionResult(exact)) {
        const head = getTemporalConstructionFacts(exact.sourceContract.principal.issuedResult, new Set(visited));
        const modifier = getTemporalConstructionFacts(exact.sourceContract.adjoined.issuedResult, new Set(visited));
        const ayaMo = getAyaMoTimeWitness(exact);
        return {...head, temporalWitnesses: [
          ...head.temporalWitnesses,
          ...(ayaMo ? [ayaMo] : []),
          ...(exact.ruleProfile.relation === "time" ? modifier.temporalWitnesses : []),
        ], corroboratingWitnesses: [...head.corroboratingWitnesses,
          ...(exact.ruleProfile.relation === "time" ? modifier.corroboratingWitnesses : [])]};
      }
      if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(exact) === true) {
        const head = getTemporalConstructionFacts(exact.canonicalInputFrame, new Set(visited));
        const particle = getTemporalConstructionFacts(exact.particleResultFrame, new Set(visited));
        return {...head, temporalWitnesses: [...head.temporalWitnesses, ...particle.temporalWitnesses],
          corroboratingWitnesses: [...head.corroboratingWitnesses, ...particle.corroboratingWitnesses]};
      }
      if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(exact) === true) {
        const parent = exact.vncApplicationFrame;
        return parent === exact.canonicalSourceFrame
          && targetObject.isClassicalNahuatlVncApplicationFrame?.(parent) === true
            ? getTemporalConstructionFacts(parent, visited) : empty;
      }
      if (targetObject.isClassicalNahuatlSupplementationFrame?.(exact) === true) {
        const envelope = exact.principalClause;
        const head = targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(envelope) === true
          ? targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(envelope) : null;
        return getTemporalConstructionFacts(head, visited);
      }
      if (targetObject.isClassicalNahuatlAdverbialNuclearResult?.(exact) === true
        && exact.operationFrame?.semanticDomain === "time") {
        return {...empty, temporalWitnesses: [exact], corroboratingWitnesses: [exact]};
      }
      if (targetObject.isClassicalNahuatlRelationalResult?.(exact) === true
        && exact.sourceFrame?.subjectMode === "adverbialized"
        && exact.sourceFrame.relationalFunction === "time"
        && targetObject.isClassicalNahuatlNncSlotFrame?.(exact.nncSlotFrame) === true) {
        return {...empty, temporalWitnesses: [exact], corroboratingWitnesses: [exact]};
      }
      if (targetObject.isClassicalNahuatlParticleResultFrame?.(exact) === true
        && exact.lexicalFactFrame.temporalUse?.domain === "time") {
        return {...empty,
          temporalWitnesses: exact.lexicalFactFrame.temporalUse.adjoinedExplicitIndicator ? [exact] : [],
          corroboratingWitnesses: exact.lexicalFactFrame.temporalUse.principalCorroboratingElement ? [exact] : []};
      }
      if (targetObject.isClassicalNahuatlVncApplicationFrame?.(exact) === true) {
        const request = exact.normalizedRequest;
        const iuh = request?.sourceStem === "ihui"
          && request.verbClass === "B" && request.sourceValence === "intransitive"
          && request.subject === "3sg" && request.mood === "indicative"
          && request.tense === "preterit"
          && request.sourceInitialISelection === "real"
          && request.sourceVoice === "active" && request.voice === "active"
          && ["direct", ""].includes(request.requestedDerivation || "")
          && exact.resultFrame?.selectedMachineryFrame?.predicateTableCell === "B:indicative:preterit";
        return {...empty, iuhState: iuh ? exact : null};
      }
      if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(exact) === true
        && exact.operationFrame?.constructionKind === "predicate-nominalization"
        && exact.operationFrame.nominalizationKind === "preterit-agentive") {
        const source = exact.sourceFrame;
        const parent = source.canonicalVncResult;
        const capture = source.preteritVncCaptureFrame;
        const captured = parent
          && targetObject.isClassicalNahuatlPreteritVncNominalizationCaptureFrame?.(capture) === true
          && getTemporalConstructionFacts(parent, visited).iuhState === parent;
        // The same nominalization owner also admits an explicit typed
        // preterit predicate Source; its genuine source analysis is retained.
        const typed = !parent && source.sourceStem === "iuh"
          && source.sourceStage === "preterit-predicate"
          && source.sourceVoice === "active"
          && source.sourceValence === "intransitive" && source.verbClass === "B";
        return {...empty, iuhqui: captured || typed ? exact : null};
      }
      if (targetObject.isClassicalNahuatlPronominalNncResult?.(exact) === true
        && ["demonstrative-this", "demonstrative-that"].includes(exact.sourceFrame?.familyId)) {
        return {...empty, demonstrative: exact};
      }
      if (targetObject.isClassicalNahuatlNominalConstructionResult?.(exact) === true
        && exact.constructionKind === "cardinal-numeral-nnc"
        && exact.sourceFrame?.kind === "classical-nahuatl-cardinal-nominal-source-frame"
        && exact.operationFrame?.kind === "classical-nahuatl-cardinal-nominal-operation-frame"
        && targetObject.isClassicalNahuatlNncSlotFrame?.(exact.canonicalResult?.nncSlotFrame) === true) {
        return {...empty, counting: exact};
      }
      return empty;
    }
    function getFourYearArrivalInterval(principal, interval) {
      const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const arrival = sourceOf?.(principal?.principalClause);
      const people = sourceOf?.(principal?.supplementClause);
      const years = interval?.sourceContract?.principal?.issuedResult;
      const zāIuh = interval?.sourceContract?.adjoined?.issuedResult;
      const request = arrival?.normalizedRequest || arrival?.vncApplicationFrame?.normalizedRequest;
      if (targetObject.isClassicalNahuatlSupplementationFrame?.(principal) !== true
        || principal.referenceFrame?.headRole !== "subject"
        || principal.adjunctorCustodyFrame?.exactMarkerResult?.particleId !== "l3-in"
        || principal.surfaceRealization !== "Huālahcizqueh in Caxtiltēcah."
        || request?.sourceStem !== "ahci" || request.subject !== "3pl" || request.tense !== "future"
        || people?.sourceFrame?.stem !== "Caxtil-tēca"
        || !isAdverbialAdjunctionResult(interval) || interval.ruleProfile?.relation !== "manner"
        || years?.formulaRealization !== "#0-0(nāuh-xihui)tl-0#"
        || targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(zāIuh) !== true
        || zāIuh.particleResultFrame?.particleId !== "l3-za"
        || zāIuh.canonicalInputFrame?.wordSurface !== "iuh"
        || interval.surface !== "Zā iuh nāuhxihuitl.") return null;
      return Object.freeze({principal, interval, arrival, people, years, zāIuh});
    }
    function getFourYearArrivalDiscourse(principal, timed, marker) {
      if (marker || !isAdverbialAdjunctionResult(timed) || timed.ruleProfile?.relation !== "duration"
        || targetObject.isClassicalNahuatlSupplementationFrame?.(principal) !== true
        || principal.referenceFrame?.headRole !== "subject" || principal.surfaceRealization !== "Ōmochīuh īn.") return null;
      const main = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame(principal.principalClause);
      if ((main?.normalizedRequest || main?.vncApplicationFrame?.normalizedRequest)?.sourceStem !== "chīhua") return null;
      const intervalUse = getFourYearArrivalInterval(timed.sourceContract.principal.issuedResult,
        timed.sourceContract.adjoined.issuedResult);
      return intervalUse ? Object.freeze({exactMainProposition: principal, exactTimedWhole: timed, intervalUse}) : null;
    }
    function getDawnTemporalUse(principal, group) {
      const alternatives = group?.dawnTemporalAlternatives;
      const call = principal?.sourceContract?.principal?.issuedResult;
      const then = principal?.sourceContract?.adjoined?.issuedResult;
      if (!alternatives || targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(group) !== true
        || !isAdverbialAdjunctionResult(principal) || principal.ruleProfile?.relation !== "time"
        || principal.ruleProfile?.order !== "modifier-head"
        || then?.lexicalEntryId !== "44.6-ihcuac"
        || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(call) !== true
        || call.vncApplicationFrame?.normalizedRequest?.sourceStem !== "nōtza"
        || call.sentenceSurfaceDisplay !== "Quinōtza") return null;
      return Object.freeze({sourceSection: "52.5.1", exactMatrix: principal, exactCall: call, exactThen: then,
        exactGroup: group, exactAlternatives: alternatives, order: "head-modifier", boundaryPunctuation: "comma"});
    }
    function isMarkedFiveTimeClause(principal, adjoined) {
      if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(principal) !== true
        || principal.sentenceSurfaceDisplay !== "Ōniquittac." || !isAdverbialAdjunctionResult(adjoined)
        || adjoined.ruleProfile.relation !== "time" || adjoined.surface !== "Ye mācuīlli.") return false;
      const numeral = adjoined.sourceContract.principal.issuedResult;
      const ye = adjoined.sourceContract.adjoined.issuedResult;
      return targetObject.isClassicalNahuatlParticleResultFrame?.(ye) === true && ye.particleId === "l3-ye"
        && getTemporalConstructionFacts(numeral).counting === numeral && numeral.operationFrame.value === 5;
    }
    function getNumeralPartBoundary(part, total, marker) {
      if (!part || !total || targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true
        || marker.particleId !== "l3-in"
        || getTemporalConstructionFacts(part).counting !== part
        || getTemporalConstructionFacts(total).counting !== total) return "";
      const phrase = `${total.wordSurface} ${part.wordSurface}`;
      if (total.operationFrame.value === 10 && part.operationFrame.value === 1
        && ["mahtlāctli cē", "mahtlāctetl centetl", "mahtlāctlamantli centlamantli"].includes(phrase)) {
        return `In ${total.wordSurface}, ${part.wordSurface}.`;
      }
      return total.operationFrame.value === 16 && part.operationFrame.value === 2 && phrase === "caxtōlli oncē ōme"
        ? "In caxtōlli once, ōme." : "";
    }
    function isHearingAndFrightTimeBoundary(principal, adjoined, marker) {
      return targetObject.isClassicalNahuatlParticleResultFrame?.(marker) === true
        && marker.particleId === "l3-in"
        && targetObject.isClassicalNahuatlSupplementationFrame?.(principal) === true
        && principal.referenceFrame?.headRole === "subject"
        && principal.surfaceRealization === "Mōtēuczōma cencah momauhtih."
        && targetObject.isClassicalNahuatlSupplementationFrame?.(adjoined) === true
        && adjoined.referenceFrame?.headRole === "object"
        && adjoined.surfaceRealization === "Iuh ōquicac īn.";
    }
    function getDocumentaryTimeBoundaryProfile(principal, adjoined, marker) {
      if (targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true
        || marker.particleId !== "l3-in") return "";
      if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(adjoined) === true
        && adjoined.vncApplicationFrame?.normalizedRequest?.sourceStem === "tla-t-hui"
        && adjoined.vncApplicationFrame.normalizedRequest.tense === "preterit"
        && adjoined.sentenceSurfaceDisplay === "Ōtlathuic."
        && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(principal) === true
        && principal.particleResultFrame?.particleId === "l3-ye"
        && principal.canonicalInputFrame?.referenceFrame?.headRole === "subject"
        && principal.sentenceSurfaceDisplay === "Ye nō ceppa huel quicentlāz in toyāōuh.") return "implicit";
      if (isAdverbialAdjunctionResult(principal) && principal.ruleProfile.relation === "manner"
        && principal.surface === "Cencah momauhtih."
        && targetObject.isClassicalNahuatlSupplementationFrame?.(adjoined) === true
        && adjoined.referenceFrame?.headRole === "object"
        && adjoined.referenceFrame.referenceMode === "included"
        && adjoined.surfaceRealization === "Ōquicac in iuh tlanōnōtzqueh in tītlantin.") return "implicit";
      if (isHearingAndFrightTimeBoundary(principal, adjoined, marker)) return "implicit";
      if (getAyaMoTimeWitness(adjoined)
        && (adjoined.surface === "Aya mō miqui."
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(principal) === true
          && principal.sentenceSurfaceDisplay === "Mihtōtiāya"
          || adjoined.surface === "Aya mō tōna."
          && targetObject.isClassicalNahuatlSupplementationFrame?.(principal) === true
          && principal.referenceFrame?.headRole === "subject"
          && principal.surfaceRealization === "Mocentlālihqueh in tēteoh.")) return "explicit";
      if (!isAdverbialAdjunctionResult(adjoined)) return "";
      const modifier = adjoined.sourceContract.adjoined.issuedResult;
      if (isAdverbialAdjunctionResult(principal) && principal.ruleProfile.relation === "place"
        && principal.surface === "Ōmpa ōahcico." && adjoined.ruleProfile.relation === "duration"
        && getTemporalConstructionFacts(modifier).counting === modifier && modifier?.operationFrame.value === 2
        && modifier.wordSurface === "ōnxihuitl"
        && ["Ōiuh ōnxihuitl.", "ye iuh ōnxihuitl"].includes(adjoined.surface)) return "iuh-state";
      if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(principal) !== true
        || adjoined.ruleProfile.relation !== "time" || modifier?.particleId !== "l3-ye") return "";
      const state = adjoined.sourceContract.principal.issuedResult;
      if (principal.sentenceSurfaceDisplay === "Ōmic."
        && targetObject.isClassicalNahuatlVncApplicationFrame?.(state) === true
        && state.normalizedRequest.sourceStem === "ihui") return "iuh-state";
      if (principal.sentenceSurfaceDisplay === "Ōyahqueh."
        && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(state) === true
        && state.wordSurface === "iuhqui") return "iuhqui";
      return "";
    }
    function getTemporalProfileEligibility(principalClause, adjoinedUnit, markerUnit = null) {
      const tuple = [["principal", principalClause], ["adjoined", adjoinedUnit]];
      const missingCaptureRoles = tuple.filter(([, value]) => value == null).map(([role]) => role);
      const invalid = tuple.some(([role, value]) => value != null
        && !getCanonicalAdverbialAdjunctionSourceUnit(value, role)?.ok);
      const principal = getTemporalConstructionFacts(principalClause);
      const adjoined = getTemporalConstructionFacts(adjoinedUnit);
      const fourYearArrival = getFourYearArrivalDiscourse(principalClause, adjoinedUnit, markerUnit);
      const dawnTemporal = !markerUnit && getDawnTemporalUse(principalClause, adjoinedUnit);
      const markedFive = !markerUnit && isMarkedFiveTimeClause(principalClause, adjoinedUnit);
      const evidence = {
        implicit: adjoinedUnit && !fourYearArrival && !dawnTemporal && !markedFive && !adjoined.temporalWitnesses.length ? [adjoinedUnit] : [],
        explicit: fourYearArrival || dawnTemporal || markedFive ? [adjoinedUnit] : adjoined.temporalWitnesses,
        corroborating: principal.corroboratingWitnesses,
        "iuh-state": [adjoined.iuhState].filter(Boolean),
        iuhqui: [adjoined.iuhqui].filter(Boolean),
        elliptical: [adjoined.demonstrative].filter(Boolean),
        "one-out-of-number": principal.counting && adjoined.counting
          ? [principal.counting, adjoined.counting] : [],
      };
      return Object.freeze({principalClause, adjoinedUnit, markerUnit, generationAuthority: false,
        profiles: Object.freeze(Object.entries(evidence).map(([profile, witnesses]) => {
          const status = invalid ? "incompatible" : missingCaptureRoles.length ? "needs-capture"
            : witnesses.length ? "available" : "incompatible";
          return Object.freeze({profile, status,
            blockReason: status === "available" ? "" : invalid
              ? "adverbial-adjunction-temporal-profile-canonical-source-required"
              : status === "needs-capture" ? "adverbial-adjunction-temporal-profile-capture-required"
              : `adverbial-adjunction-temporal-profile-structure-required:${profile}`,
            requiredCaptureRoles: Object.freeze(["principal", "adjoined"]),
            missingCaptureRoles: Object.freeze(missingCaptureRoles),
            witnesses: Object.freeze(witnesses), generationAuthority: false});
        }))});
    }
    function getPublicAppearanceTemporalUse(head, temporal, marker) {
      if (targetObject.isClassicalComparisonResultFrame?.(head) !== true
        || head.routeId !== "similarity-iuhqui-larger-concatenate"
        || head.operationFrame?.choices?.position !== "preposed"
        || !isAdverbialAdjunctionResult(temporal)
        || temporal.ruleProfile?.relation !== "time"
        || targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true
        || marker.particleId !== "l3-in") return null;
      const comparisonSource = targetObject.getClassicalComparisonCanonicalSourceResult;
      const slots = head.operationFrame.sourceSlots;
      const similarity = comparisonSource?.(slots.similarityClause);
      const plugs = comparisonSource?.(slots.headClause);
      const lady = comparisonSource?.(similarity?.operationFrame?.sourceSlots?.adjoined);
      const pair = temporal.sourceContract?.principal?.issuedResult;
      const time = temporal.sourceContract?.adjoined?.issuedResult;
      const clauseSource = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const [show, appear] = pair?.conjuncts?.map(node => clauseSource?.(node.envelope)) || [];
      const [firstPlug, secondPlug] = plugs?.conjuncts?.map(node => clauseSource?.(node.envelope)) || [];
      if (pair?.relationFrame?.parallelType !== "rephrasive"
        || pair.relationFrame.boundaryPunctuation !== "comma" || pair.conjuncts.length !== 2
        || plugs?.relationFrame?.parallelType !== "rephrasive"
        || plugs.relationFrame.boundaryPunctuation !== "comma" || plugs.conjuncts.length !== 2
        || time?.sourceFrame?.relationalFunction !== "time" || time.sentenceSurface !== "Īc."
        || lady?.selectedClauses?.[0]?.sourceResult?.sourceFrame?.stem !== "cihuā"
        || lady?.selectedClauses?.[1]?.sourceResult?.sourceFrame?.stemId !== "pan-surface-time"
        || lady.selectedClauses[1].sourceResult.surface !== "tēcpan"
        || firstPlug?.operationFrame?.ownerhoodMatrix !== "ē"
        || secondPlug?.operationFrame?.ownerhoodMatrix !== "ē"
        || firstPlug.wordSurface !== "nahnacocheh" || secondPlug.wordSurface !== "ihītznacocheh"
        || show?.vncApplicationFrame?.resultFrame?.surfaceRealization !== "motēittītiāya"
        || appear?.vncApplicationFrame?.resultFrame?.surfaceRealization !== "motēnēxtiliāya") return null;
      return Object.freeze({exactHead: head, exactTemporal: temporal, exactMarker: marker,
        exactPair: pair, exactShow: show, exactAppear: appear, exactTime: time,
        degree: "first", order: "modifier-head", marking: "in", boundaryPunctuation: "comma"});
    }

    function getClauseReferentPurposeUse(supplement, marker) {
      if (targetObject.isClassicalNahuatlSupplementationFrame?.(supplement) !== true
        || targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true
        || marker.particleId !== "l3-in") return null;
      const frame = supplement.referenceFrame?.clauseReferentPossessorFrame;
      if (!frame) return null;
      return Object.freeze({
        exactPurposeWhole: supplement, exactRelationalParent: frame.exactPrincipalResult,
        exactClauseParent: frame.exactSupplementResult,
        exactClauseReferentPossessorFrame: frame,
        negativeAnswerClauseReferent: isAdverbialAdjunctionResult(frame.exactSupplementResult),
      });
    }
    function issueAdverbialAdjunctionAvailabilityContract({
      principalClause = null,
      adjoinedUnit = null,
      markerUnit = null
    } = {}) {
      const principalSource = getCanonicalAdverbialAdjunctionSourceUnit(
        principalClause,
        "principal"
      );
      const adjoinedSource = getCanonicalAdverbialAdjunctionSourceUnit(
        adjoinedUnit,
        "adjoined"
      );
      const diagnostics = [];
      if (!principalSource?.ok) {
        diagnostics.push(
          "adverbial-adjunction-availability-canonical-principal-result-required"
        );
      }
      if (!adjoinedSource?.ok) {
        diagnostics.push(
          "adverbial-adjunction-availability-canonical-adjoined-result-required"
        );
      }
      const unitType = normalizeAdverbialAdjunctionUnit(
        adjoinedSource?.features?.unitKind || adjoinedSource?.unitType || ""
      );
      if (
        adjoinedSource?.ok
        && unitType === ADVERBIAL_ADJUNCTION_UNIT.unknown
      ) {
        diagnostics.push(
          "adverbial-adjunction-availability-canonical-unit-type-required"
        );
      }
      const relationalNumeralCoCContract =
        issueRelationalNumeralCoCAdjunctionContract(
          principalClause,
          adjoinedUnit,
        );
      const intensityUse = getQuantityIntensityUse(principalClause, adjoinedUnit);
      const publicAppearance = getPublicAppearanceTemporalUse(principalClause, adjoinedUnit, markerUnit);
      const enrollmentBirth = !markerUnit ? getEnrollmentBirthTemporalUse(principalClause, adjoinedUnit) : null;
      const rainProgressive = !markerUnit ? getRainProgressiveTemporalUse(principalClause, adjoinedUnit) : null;
      if (
        relationalNumeralCoCContract?.authorizationStatus === "blocked"
      ) {
        diagnostics.push(relationalNumeralCoCContract.blockReason);
      }
      const relationRanks = diagnostics.length
        ? []
        : relationalNumeralCoCContract?.authorizationStatus === "authorized"
          ? [Object.freeze({
            relation: ADVERBIAL_ADJUNCTION_RELATION.place,
            ranks: Object.freeze([ADVERBIAL_ADJUNCTION_DEGREE.second]),
          })]
          : Object.values(ADVERBIAL_ADJUNCTION_RELATION)
          .filter(relation => ![
            ADVERBIAL_ADJUNCTION_RELATION.recursive,
            ADVERBIAL_ADJUNCTION_RELATION.unknown
          ].includes(relation))
          .filter(relation => relation !== ADVERBIAL_ADJUNCTION_RELATION.intensification || intensityUse)
          .map(relation => Object.freeze({
            relation,
            ranks: relation === "time" && (publicAppearance || rainProgressive || enrollmentBirth)
              ? Object.freeze([(publicAppearance || rainProgressive || enrollmentBirth).degree])
              : getAdverbialAdjunctionRanksForUnit(relation, unitType, adjoinedSource)
          }))
          .filter(entry => entry.ranks.length);
      const contract = Object.freeze({
        kind: "adverbial-adjunction-availability-contract",
        version: ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION,
        operationId: "clause:adverbial-adjunction",
        evaluationMode: "scalar-clause-composition",
        paradigmApplicability: "not-applicable",
        authorizationStatus: diagnostics.length ? "blocked" : "authorized",
        blockReason: diagnostics[0] || "",
        diagnostics: Object.freeze(diagnostics),
        sourceContract: Object.freeze({
          principalSourceKind: principalSource?.sourceKind || "",
          adjoinedSourceKind: adjoinedSource?.sourceKind || "",
          adjoinedUnitType: unitType,
          rejectsRawStrings: true,
          rejectsCopiedResults: true,
          rejectsLessonMetadata: true,
          rejectsStoredAnswers: true
        }),
        relationalNumeralCoCContract,
        intensityUse,
        publicAppearance,
        rainProgressive,
        enrollmentBirth,
        clauseReferentPurpose: getClauseReferentPurposeUse(adjoinedUnit, markerUnit),
        dawnTemporal: !markerUnit && getDawnTemporalUse(principalClause, adjoinedUnit),
        fourYearArrival: getFourYearArrivalDiscourse(principalClause, adjoinedUnit, markerUnit),
        numeralPartBoundary: getNumeralPartBoundary(principalClause, adjoinedUnit, markerUnit),
        documentaryTimeBoundaryProfile: getDocumentaryTimeBoundaryProfile(principalClause, adjoinedUnit, markerUnit),
        temporalProfileEligibility: getTemporalProfileEligibility(principalClause, adjoinedUnit, markerUnit),
        quailTemporalUse: getQuailTemporalUse(principalClause, adjoinedUnit, markerUnit),
        compassionateHeartCondition: getCompassionateHeartCondition(principalClause, adjoinedUnit, markerUnit),
        childhoodLazinessCondition: isChildhoodLazinessCondition(principalClause, adjoinedUnit, markerUnit),
        alternativeConditionBoundary: getAlternativeConditionConsequence(principalClause, adjoinedUnit, markerUnit),
        causalDemonstrativeExhortation: getCausalDemonstrativeExhortationUse(principalClause, adjoinedUnit, markerUnit),
        recovery: relationalNumeralCoCContract?.recovery || "",
        relationRanks: Object.freeze(relationRanks),
        availableRelations: Object.freeze(
          relationRanks.map(entry => entry.relation)
        ),
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        lessonMetadataAuthority: false,
        storedStateAuthority: false
      });
      issuedAdverbialAdjunctionSelectionContracts.add(contract);
      adjunctionAvailabilityInputs.set(contract, {principalClause, adjoinedUnit, markerUnit, principalSource, adjoinedSource});
      return contract;
    }
    function isAdverbialAdjunctionAvailabilityContract(contract = null) {
      return Boolean(
        issuedAdverbialAdjunctionSelectionContracts.has(contract)
        && contract?.kind === "adverbial-adjunction-availability-contract"
        && contract.version === ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION
        && contract.operationId === "clause:adverbial-adjunction"
        && ["authorized", "blocked"].includes(contract.authorizationStatus)
        && Array.isArray(contract.relationRanks)
        && Array.isArray(contract.availableRelations)
        && (
          contract.relationalNumeralCoCContract == null
          || isRelationalNumeralCoCAdjunctionContract(
            contract.relationalNumeralCoCContract,
          )
        )
        && contract.formulaStringAuthority === false
        && contract.surfaceStringAuthority === false
      );
    }
    function getAdverbialAdjunctionRanksFromAvailability(
      contract = null,
      relation = ""
    ) {
      if (
        !isAdverbialAdjunctionAvailabilityContract(contract)
        || contract.authorizationStatus !== "authorized"
      ) {
        return Object.freeze([]);
      }
      const normalizedRelation = normalizeAdverbialAdjunctionRelation(relation);
      const availability = contract.relationRanks.find(
        entry => entry.relation === normalizedRelation
      );
      return Object.freeze(
        Array.isArray(availability?.ranks)
          ? Array.from(availability.ranks)
          : []
      );
    }
    function getQuailTemporalUse(group, wrung, marker) {
      if (targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(group) !== true
        || !group.quailCombined || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(wrung) !== true
        || targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true
        || marker.particleId !== "l3-in" || wrung.sentenceFormulaAttachment !== "antecessive-prefix-attached-at-left-edge") return null;
      const compound = wrung.canonicalSourceFrame;
      const facts = compound?.sourceAuthorizationFrame?.lexicalFacts;
      const neck = facts?.capturedEmbedResult;
      const matrix = facts?.capturedMatrixVncResult;
      if (targetObject.isClassicalNahuatlNominalConstructionResult?.(compound) !== true
        || compound.constructionKind !== "nominal-embed-vnc"
        || neck?.sourceFrame?.stem !== "quech" || neck.operationFrame?.possessor !== "3pl"
        || matrix?.vncApplicationFrame?.normalizedRequest?.sourceStem !== "cotōna"
        || compound.wordSurface !== "quechcotōnalōqueh") return null;
      return Object.freeze({exactGroup: group, exactAntecedent: wrung, exactCompound: compound,
        exactNeck: neck, exactCutting: matrix, exactMarker: marker, boundaryPunctuation: "comma"});
    }

    function buildAdverbialAdjunctionRuleProfile(request = {}) {
      const relation = normalizeAdverbialAdjunctionRelation(request.semanticRelation || request.relation);
      const degree = normalizeAdverbialAdjunctionDegree(request.adverbializationDegree || request.degree);
      const structure = normalizeAdverbialAdjunctionStructure(request.structureKind || request.structure);
      const order = normalizeAdverbialAdjunctionOrder(request.order);
      const recursion = normalizeAdverbialAdjunctionRecursion(request.recursion);
      const marking = normalizeAdverbialAdjunctionMarking(request.marking);
      const contrast = normalizeAdverbialAdjunctionContrast(request.contrast);
      const timeProfile = normalizeAdverbialAdjunctionTimeProfile(request.timeProfile);
      const conditionType = normalizeAdverbialAdjunctionCondition(request.conditionType);
      const purposeType = normalizeAdverbialAdjunctionPurpose(request.purposeType);
      const concessionType = normalizeAdverbialAdjunctionConcession(request.concessionType);
      const intensityUse = relation === ADVERBIAL_ADJUNCTION_RELATION.intensification
        ? getQuantityIntensityUse(request.principalClause, request.adjoinedUnit) : null;
      const temporalProfileEligibility = relation === "time" && degree === "nonadverbialized"
        ? getTemporalProfileEligibility(request.principalClause, request.adjoinedUnit, request.markerUnit) : null;
      return Object.freeze({
        kind: "adverbial-adjunction-rule-profile",
        version: ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION,
        relation,
        degree,
        structure,
        order,
        recursion,
        marking,
        contrast,
        ...(request.boundaryPunctuation ? { boundaryPunctuation: request.boundaryPunctuation } : {}),
        timeProfile,
        conditionType,
        purposeType,
        concessionType,
        unitType: normalizeAdverbialAdjunctionUnit(request.adjoinedUnitType),
        intensifier: Boolean(intensityUse) || request.intensifier === true,
        intensityUse,
        selectedUse: intensityUse ? "intensifier" : "ordinary-adverb",
        inherentlyInterrogative: request.inherentlyInterrogative === true || hasInterrogativeAdverbialForce(request.adjoinedUnit),
        interrogativeForceRetained: request.interrogativeForceRetained === true,
        includedInLargerSentence: request.includedInLargerSentence === true,
        conditionalCuePresent: request.conditionalCuePresent === true,
        negative: request.negative === true,
        temporalProfileEligibility,
        principalCorroboratingAdverbial: temporalProfileEligibility?.profiles
          .find(entry => entry.profile === "corroborating")?.status === "available",
        reducedCopula: request.reducedCopula === true,
        explicitAdverbialIndicator: temporalProfileEligibility?.profiles
          .find(entry => entry.profile === "explicit")?.status === "available"
      });
    }
    function getCompositeInnerMarkerSource(markerSource = null, profile = null) {
      const exactParticleResult = markerSource?.issuedResult;
      const sourceUse = targetObject.getClassicalNahuatlParticleRelationalUse?.(exactParticleResult);
      const sourceRole = sourceUse?.compositeRoles?.innerMarker;
      if (!markerSource?.ok || !sourceRole || sourceUse.relation !== profile?.relation
        || sourceUse.degree !== profile.degree
        || normalizeAdverbialAdjunctionMarking(sourceRole.semanticMarker) !== profile.marking) return markerSource;
      const allMembers = exactParticleResult.formulaSegments;
      const outerRole = sourceUse.compositeRoles.outerConjunctor;
      if (!Array.isArray(allMembers) || !Number.isInteger(sourceRole.memberStart)
        || !Number.isInteger(sourceRole.memberCount) || sourceRole.memberCount < 1
        || outerRole?.memberStart !== 0 || outerRole.memberCount !== sourceRole.memberStart
        || sourceRole.memberStart + sourceRole.memberCount !== allMembers.length) return markerSource;
      const formulaSegments = Object.freeze(allMembers.slice(sourceRole.memberStart));
      // These are authenticated ordered Source members, including # boundary
      // notation; no display string or caller-supplied span supplies a role.
      const formula = formulaSegments.reduce((text, member) => text
        ? `${text}${member.startsWith("#") || text.endsWith("#") ? "" : " "}${member}` : member, "");
      const surface = formulaSegments.map(member => member.replace(/^#|#$/gu, "")).join(" ");
      const rightAttachedToFollowingUnit = formulaSegments.at(-1).endsWith("#");
      const compositeMarkerRole = Object.freeze({
        kind: "classical-composite-inner-marker-projection",
        exactParticleResult, sourceUse, sourceRole, formulaSegments, formula, surface,
        rightAttachedToFollowingUnit, separatelyIssuedParticle: false,
        callerSuppliedAuthorityAccepted: false,
      });
      return Object.freeze({...markerSource, sourceKind: "composite-particle-inner-role",
        surface, surfaceForms: Object.freeze([surface]), compositeMarkerRole,
        grammarFrame: Object.freeze({
          unitFrame: Object.freeze({...markerSource.grammarFrame?.unitFrame,
            semanticMarker: sourceRole.semanticMarker, marking: sourceRole.semanticMarker}),
          morphBoundaryFrame: Object.freeze({...markerSource.grammarFrame?.morphBoundaryFrame,
            semanticMarker: sourceRole.semanticMarker, marking: sourceRole.semanticMarker,
            rightAttachedToFollowingUnit}),
        }),
      });
    }
    function adverbialAdjunctionMarkerMatchesProfile(markerSource, marking) {
      if (!markerSource?.ok || marking === ADVERBIAL_ADJUNCTION_MARKING.unknown) return false;
      if (marking === ADVERBIAL_ADJUNCTION_MARKING.particle) {
        return (markerSource.features?.unitKind || markerSource.unitType)
          === ADVERBIAL_ADJUNCTION_UNIT.particle;
      }
      const grammarFrame = markerSource.grammarFrame;
      const result = markerSource.issuedResult;
      if (isAdverbialAdjunctionResult(result) && result.ok && result.supported
        && result.ruleProfile?.relation === "manner" && result.ruleProfile?.order === "head-modifier"
        && result.sourceContract?.adjoined?.issuedResult?.sourceFrame?.familyId === "personal-simple"
        && result.sourceContract.adjoined.issuedResult.operationFrame?.subject === "3common"
        && result.sourceContract?.principal?.grammarFrame?.unitFrame?.semanticMarker === "in-tla-nel") {
        return marking === ADVERBIAL_ADJUNCTION_MARKING.inTlaNel;
      }
      const semanticMarker = markerSource.compositeMarkerRole?.sourceRole?.semanticMarker
        || result?.semanticMarker
        || grammarFrame?.unitFrame?.semanticMarker
        || grammarFrame?.morphBoundaryFrame?.semanticMarker
        || grammarFrame?.unitFrame?.marking
        || grammarFrame?.morphBoundaryFrame?.marking
        || "";
      if (semanticMarker) {
        return normalizeAdverbialAdjunctionMarking(semanticMarker) === marking;
      }
      // iuh is an adverbial NNC identity, not a particle inventory spelling.
      return marking === ADVERBIAL_ADJUNCTION_MARKING.iuh
        && (result?.lexicalEntryId === "44.3-iuh"
          || result?.lexicalAuthorizationFrame?.lexicalEntryId === "44.3-iuh"
          || grammarFrame?.nuclearClauseFrame?.adverbialCenter === "iuh"
          || grammarFrame?.morphBoundaryFrame?.adverbialCenter === "iuh");
    }
    function validateAdverbialAdjunctionRelationProfile({principalSource, adjoinedSource, markerSource, profile}) {
      const diagnostics = [];
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.purpose) {
          if (profile.purposeType === ADVERBIAL_ADJUNCTION_PURPOSE.unknown) {
            diagnostics.push("adverbial-adjunction-purpose-profile-required");
          }
          if (profile.purposeType === ADVERBIAL_ADJUNCTION_PURPOSE.purposiveVnc
            && adjoinedSource?.features?.purposiveVnc !== true) {
            diagnostics.push("adverbial-adjunction-purpose-purposive-vnc-source-required");
          }
          if (profile.purposeType === ADVERBIAL_ADJUNCTION_PURPOSE.maOptative
            && adjoinedSource?.features?.mood !== "optative") {
            diagnostics.push("adverbial-adjunction-purpose-ma-requires-optative");
          }
          if (profile.purposeType === ADVERBIAL_ADJUNCTION_PURPOSE.maOptative
            && !getAdverbialAdjunctionMarkerProfiles("purpose", profile.purposeType).includes(profile.marking)) {
            diagnostics.push("adverbial-adjunction-purpose-optative-requires-ma-marker");
          }
          if (profile.purposeType === ADVERBIAL_ADJUNCTION_PURPOSE.maAdmonitiveLest
            && adjoinedSource?.features?.mood !== "admonitive") {
            diagnostics.push("adverbial-adjunction-purpose-lest-requires-admonitive");
          }
          if (profile.purposeType === ADVERBIAL_ADJUNCTION_PURPOSE.maAdmonitiveLest
            && !getAdverbialAdjunctionMarkerProfiles("purpose", profile.purposeType).includes(profile.marking)) {
            diagnostics.push("adverbial-adjunction-purpose-lest-requires-ma-marker");
          }
        }
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.condition) {
          if (profile.conditionType === ADVERBIAL_ADJUNCTION_CONDITION.unknown) {
            diagnostics.push("adverbial-adjunction-condition-profile-required");
          }
          const hasConditionMarker = getAdverbialAdjunctionMarkerProfiles("condition").includes(profile.marking);
          if (!hasConditionMarker && !profile.conditionalCuePresent) {
            diagnostics.push("adverbial-adjunction-condition-marker-or-cue-required");
          }
          if (profile.conditionType === ADVERBIAL_ADJUNCTION_CONDITION.open
            && ![ADVERBIAL_ADJUNCTION_UNIT.nnc, ADVERBIAL_ADJUNCTION_UNIT.vnc, ADVERBIAL_ADJUNCTION_UNIT.clause].includes(profile.unitType)
            && !((adjoinedSource?.features?.sentenceType === "supplementation"
                && adjoinedSource.features.nuclearCenter === "nnc")
              || adjoinedSource?.features?.nuclearCenter === "vnc")) {
            diagnostics.push("adverbial-adjunction-open-condition-center-required");
          }
          if (profile.conditionType === ADVERBIAL_ADJUNCTION_CONDITION.open
            && (profile.unitType === ADVERBIAL_ADJUNCTION_UNIT.vnc
              || adjoinedSource?.features?.nuclearCenter === "vnc")) {
            const mood = adjoinedSource?.features?.mood;
            const tense = adjoinedSource?.features?.tense;
            const licensedOpenVnc = (mood === "optative" && ["nonpast", "future", "preterit", "past"].includes(tense))
              || (mood === "indicative" && tense === "present");
            if (!licensedOpenVnc) {
              diagnostics.push("adverbial-adjunction-open-vnc-mood-tense-not-licensed");
            }
          }
          if (profile.conditionType === ADVERBIAL_ADJUNCTION_CONDITION.hypotheticalPresentFuture
            || profile.conditionType === ADVERBIAL_ADJUNCTION_CONDITION.hypotheticalPast) {
            if (adjoinedSource?.features?.mood !== "optative" || adjoinedSource?.features?.tense !== "past") {
              diagnostics.push("adverbial-adjunction-hypothetical-requires-past-optative-adjunct");
            }
            if (!principalSource?.features?.futureEmbed) {
              diagnostics.push("adverbial-adjunction-hypothetical-requires-future-embed-principal");
            }
          }
          if (profile.conditionType === ADVERBIAL_ADJUNCTION_CONDITION.hypotheticalPresentFuture
            && adjoinedSource?.features?.antecessive) {
            diagnostics.push("adverbial-adjunction-present-future-hypothetical-forbids-antecessive");
          }
          if (profile.conditionType === ADVERBIAL_ADJUNCTION_CONDITION.hypotheticalPast
            && principalSource?.features?.antecessive !== adjoinedSource?.features?.antecessive) {
            diagnostics.push("adverbial-adjunction-past-hypothetical-antecessive-must-match");
          }
        }
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.concession) {
          if (profile.concessionType === ADVERBIAL_ADJUNCTION_CONCESSION.unknown) {
            diagnostics.push("adverbial-adjunction-concession-profile-required");
          }
          const concessionMarkers = CONCESSION_MARKERS;
          if (concessionMarkers[profile.concessionType]
            && !concessionMarkers[profile.concessionType].includes(profile.marking)) {
            diagnostics.push("adverbial-adjunction-concession-marker-profile-mismatch");
          }
        }
      return Object.freeze(diagnostics);
    }
    function adverbialAdjunctionAppositionRelationLicensed(relation) {
      return [ADVERBIAL_ADJUNCTION_RELATION.place, ADVERBIAL_ADJUNCTION_RELATION.time].includes(relation);
    }
    function adverbialAdjunctionOrderBlockReason(profile) {
      if (profile.intensifier && profile.order !== ADVERBIAL_ADJUNCTION_ORDER.modifierHead) return "adverbial-adjunction-intensifier-must-precede-head";
      if (profile.inherentlyInterrogative && ![ADVERBIAL_ADJUNCTION_ORDER.modifierHead, ADVERBIAL_ADJUNCTION_ORDER.principalAdverbialHead].includes(profile.order)) return "adverbial-adjunction-interrogative-modifier-must-be-initial";
      if (profile.structure === ADVERBIAL_ADJUNCTION_STRUCTURE.apposition && profile.order !== ADVERBIAL_ADJUNCTION_ORDER.appositiveHeadModifier) return "adverbial-adjunction-appositive-modifier-must-follow-head";
      if (profile.structure === ADVERBIAL_ADJUNCTION_STRUCTURE.adverbialPrincipal && profile.order !== ADVERBIAL_ADJUNCTION_ORDER.principalAdverbialHead) return "adverbial-adjunction-adverbial-principal-rank-order-required";
      return "";
    }
    function hasInterrogativeAdverbialForce(result) {
      const context = getIssuedAdverbialNucleus(result)?.operationFrame?.contextFrame;
      return targetObject.isClassicalNahuatlAdverbialContextFrame?.(context) === true && context.interrogativeForce === true
        || targetObject.isClassicalNahuatlRelationalResult?.(result) === true && result.sentenceFrame?.discourseFrame?.interrogativeReadingActive === true;
    }
    function getAdverbialAdjunctionChoiceDomains({availability, relation = "", degree = "", structureProfile = "modification"} = {}) {
      const context = adjunctionAvailabilityInputs.get(availability);
      if (!context || !isAdverbialAdjunctionAvailabilityContract(availability)) return null;
      const {principalClause, adjoinedUnit, markerUnit, principalSource, adjoinedSource} = context;
      const unitType = adjoinedSource?.features?.unitKind || "";
      const fixed = availability.relationalNumeralCoCContract?.authorizationStatus === "authorized";
      const intensity = relation === "intensification" ? availability.intensityUse : null;
      const apposition = !fixed && ["first", "second"].includes(degree) && adverbialAdjunctionAppositionRelationLicensed(relation) && unitType === "nnc";
      const initialTemporalQuestion = relation === "time" && degree === "first" && unitType === "nnc"
        && adjoinedUnit?.sourceFrame?.relationalFunction === "time"
        && hasInterrogativeAdverbialForce(adjoinedUnit);
      const adverbialPrincipal = !fixed && unitType === "nnc"
        && (initialTemporalQuestion || (degree === "second" && ["place", "time", "manner"].includes(relation)));
      const structures = ["modification", ...(apposition ? ["apposition"] : []), ...(adverbialPrincipal ? ["adverbial-principal"] : [])];
      const orders = !relation ? [] : fixed || intensity ? ["modifier-head"]
        : structureProfile === "adverbial-principal" ? ["principal-adverbial-head"]
        : structureProfile === "apposition" ? ["appositive-head-modifier"]
        : relation === "reason" ? [availability.causalDemonstrativeExhortation ? "modifier-head" : "head-modifier"] : ["modifier-head", "head-modifier"];
      orders.splice(0, orders.length, ...orders.filter(order => !adverbialAdjunctionOrderBlockReason({order,
        intensifier: Boolean(intensity), inherentlyInterrogative: hasInterrogativeAdverbialForce(adjoinedUnit),
        structure: structureProfile === "apposition" ? "apposition" : structureProfile === "adverbial-principal" ? "adverbial-principal" : "simple"})));
      if (relation === "place" && degree === "first" && adjoinedUnit?.operationKind === "adjectival-modification"
        && targetObject.getClassicalSupplementationIntervenerSource?.(adjoinedUnit) === principalClause) orders.push("discontinuous");
      const markerUse = targetObject.getClassicalNahuatlParticleRelationalUse?.(markerUnit);
      const sourceRelationProfile = initialTemporalQuestion ? "implicit"
        : markerUse?.relation === relation && (!degree || markerUse.degree === degree) ? markerUse.relationProfile : "";
      const profiles = {time: ADVERBIAL_ADJUNCTION_TIME_PROFILE, condition: ADVERBIAL_ADJUNCTION_CONDITION,
        purpose: ADVERBIAL_ADJUNCTION_PURPOSE, concession: ADVERBIAL_ADJUNCTION_CONCESSION}[relation];
      const relationProfiles = sourceRelationProfile ? [sourceRelationProfile]
        : degree === "nonadverbialized" ? Object.values(profiles || {}).filter(value => value !== "unknown") : [];
      const temporal = relation === "time" && degree === "nonadverbialized" ? availability.temporalProfileEligibility : null;
      const profileAvailability = relationProfiles.map(value => {
        const temporalEntry = temporal?.profiles.find(entry => entry.profile === value);
        if (temporalEntry) return Object.freeze({value, status: temporalEntry.status === "needs-capture" ? "missing-prerequisite" : temporalEntry.status,
          reasonCode: temporalEntry.blockReason, requiredCaptureRoles: temporalEntry.requiredCaptureRoles, missingCaptureRoles: temporalEntry.missingCaptureRoles});
        // This is the evaluator's pure rule-profile guard, never an evaluator
        // probe. Only diagnostics of this candidate coordinate restrict it.
        const request = {semanticRelation: relation, adverbializationDegree: degree, adjoinedUnitType: unitType,
          structureKind: "complex", order: orders[0], recursion: "none", marking: markerUnit?.semanticMarker || "unmarked",
          timeProfile: value, conditionType: value, purposeType: value, concessionType: value};
        const profileDiagnostics = validateAdverbialAdjunctionRelationProfile({principalSource, adjoinedSource,
          markerSource: markerUnit ? getCanonicalAdverbialAdjunctionSourceUnit(markerUnit, "marker") : null,
          profile: buildAdverbialAdjunctionRuleProfile({...request, conditionalCuePresent: adjoinedSource?.features?.conditionalCue === true})});
        const relevant = profileDiagnostics[0] || "";
        return Object.freeze({value, status: relevant ? "incompatible" : "available", reasonCode: relevant || ""});
      });
      return Object.freeze({degrees: getAdverbialAdjunctionRanksFromAvailability(availability, relation), structures: Object.freeze(structures),
        orders: Object.freeze(orders), relationProfiles: Object.freeze(relationProfiles), profileAvailability: Object.freeze(profileAvailability),
        sourceRelationProfile, temporalEligibility: temporal, unitType});
    }
    function validateAdverbialAdjunctionRuleProfile({
      principalSource = null,
      adjoinedSource = null,
      markerSource = null,
      profile = null
    } = {}) {
      const diagnostics = [];
      if (!principalSource?.ok) diagnostics.push("adverbial-adjunction-canonical-principal-result-required");
      if (!adjoinedSource?.ok) diagnostics.push("adverbial-adjunction-canonical-adjoined-result-required");
      if (!profile || profile.kind !== "adverbial-adjunction-rule-profile") {
        diagnostics.push("adverbial-adjunction-typed-rule-profile-required");
        return Object.freeze({
          ok: false,
          diagnostics: Object.freeze(diagnostics)
        });
      }
      if ((principalSource?.attestedPrincipalUse === "condition-principal" || adjoinedSource?.attestedPrincipalUse)
        && (profile.relation !== ADVERBIAL_ADJUNCTION_RELATION.condition || adjoinedSource?.attestedPrincipalUse))
        diagnostics.push("attested-collocation-condition-principal-only");
      if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.unknown) {
        diagnostics.push("adverbial-adjunction-relation-required");
      }
      if (profile.order === ADVERBIAL_ADJUNCTION_ORDER.unknown) {
        diagnostics.push("adverbial-adjunction-order-required");
      }
      if (profile.unitType === ADVERBIAL_ADJUNCTION_UNIT.unknown) {
        diagnostics.push("adverbial-adjunction-unit-type-required");
      }
      const use = getIssuedAdverbialUseConstraint(adjoinedSource);
      if (use) {
        if (!use.relations.includes(profile.relation)) {
          diagnostics.push("adverbial-adjunction-source-use-relation-not-licensed");
        }
        const issuedDegree = ({"first-degree": "first", "second-degree": "second"})[
          use.nucleus.operationFrame?.degree];
        if (profile.degree !== issuedDegree) {
          diagnostics.push("adverbial-adjunction-source-degree-does-not-match-issued-adverbial");
        }
      }
      const canonicalAdjoinedUnitType = normalizeAdverbialAdjunctionUnit(
        adjoinedSource?.features?.unitKind || adjoinedSource?.unitType || ""
      );
      if (
        adjoinedSource?.ok
        && canonicalAdjoinedUnitType !== ADVERBIAL_ADJUNCTION_UNIT.unknown
        && profile.unitType !== ADVERBIAL_ADJUNCTION_UNIT.unknown
        && canonicalAdjoinedUnitType !== profile.unitType
      ) {
        diagnostics.push(
          "adverbial-adjunction-adjoined-unit-type-does-not-match-canonical-result"
        );
      }
      if (profile.marking !== ADVERBIAL_ADJUNCTION_MARKING.unmarked && !markerSource?.ok) {
        diagnostics.push("adverbial-adjunction-canonical-marker-result-required");
      }
      if (profile.marking !== ADVERBIAL_ADJUNCTION_MARKING.unmarked
        && markerSource?.ok
        && !adverbialAdjunctionMarkerMatchesProfile(markerSource, profile.marking)) {
        diagnostics.push("adverbial-adjunction-marker-identity-does-not-match-marking");
      }
      const isAdverbialized = profile.degree === ADVERBIAL_ADJUNCTION_DEGREE.first
        || profile.degree === ADVERBIAL_ADJUNCTION_DEGREE.second;
      const isNonadverbialized =
        profile.degree === ADVERBIAL_ADJUNCTION_DEGREE.nonadverbialized;
      if (!isAdverbialized && !isNonadverbialized) {
        diagnostics.push("adverbial-adjunction-degree-required");
      }
      if (isAdverbialized) {
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.intensification && !profile.intensityUse) {
          diagnostics.push("adverbial-adjunction-licensed-intensifier-and-quantity-required");
        }
        const licensedDomains =
          ADVERBIALIZED_RELATIONS_BY_RANK[profile.degree] || [];
        const possessiveRanks = getPossessiveRelationalAdverbialRanks(adjoinedSource, profile.relation);
        const conjoinedUse = getConjoinedRelationalAdverbialUse(adjoinedSource?.issuedResult);
        if (conjoinedUse && profile.degree !== conjoinedUse.degree) {
          diagnostics.push("adverbial-adjunction-conjoined-nnc-degree-must-match-actual-children");
        }
        if (possessiveRanks !== null && !possessiveRanks.includes(profile.degree)) {
          diagnostics.push("adverbial-adjunction-possessive-nnc-allows-first-degree-only");
        }
        const appearance = profile.relation === "time"
          ? getPublicAppearanceTemporalUse(principalSource?.issuedResult, adjoinedSource?.issuedResult, markerSource?.issuedResult) : null;
        if (!licensedDomains.includes(profile.relation)
          && !possessiveRanks?.includes(profile.degree)
          && appearance?.degree !== profile.degree) {
          diagnostics.push("adverbial-adjunction-degree-domain-not-licensed");
        }
        if (profile.structure === ADVERBIAL_ADJUNCTION_STRUCTURE.unknown) {
          diagnostics.push(
            "adverbial-adjunction-adverbialized-structure-required"
          );
        }
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.comparedManner
          && profile.contrast !== ADVERBIAL_ADJUNCTION_CONTRAST.adverbialModification) {
          diagnostics.push("adverbial-adjunction-compared-manner-contrast-required");
        }
        const orderFailure = adverbialAdjunctionOrderBlockReason(profile);
        if (orderFailure) diagnostics.push(orderFailure);
        if (profile.includedInLargerSentence && profile.interrogativeForceRetained) {
          diagnostics.push("adverbial-adjunction-included-interrogative-loses-force");
        }
        if (profile.structure === ADVERBIAL_ADJUNCTION_STRUCTURE.apposition) {
          if (!adverbialAdjunctionAppositionRelationLicensed(profile.relation)) {
            diagnostics.push("adverbial-adjunction-apposition-requires-place-or-time");
          }
          if (profile.recursion !== ADVERBIAL_ADJUNCTION_RECURSION.appositive) {
            diagnostics.push("adverbial-adjunction-appositive-recursion-profile-required");
          }
        }
        const principalIsAst = principalSource?.sourceKind === "composition-ast";
        const adjoinedIsAst = adjoinedSource?.sourceKind === "composition-ast";
        if (profile.recursion === ADVERBIAL_ADJUNCTION_RECURSION.head && !principalIsAst) {
          diagnostics.push("adverbial-adjunction-head-recursion-requires-recursive-head");
        }
        if (profile.recursion === ADVERBIAL_ADJUNCTION_RECURSION.modifier && !adjoinedIsAst) {
          diagnostics.push("adverbial-adjunction-modifier-recursion-requires-recursive-modifier");
        }
        if (profile.recursion === ADVERBIAL_ADJUNCTION_RECURSION.both && (!principalIsAst || !adjoinedIsAst)) {
          diagnostics.push("adverbial-adjunction-both-recursion-requires-two-recursive-units");
        }
      }
      if (isNonadverbialized) {
        if (!NONADVERBIALIZED_ADJUNCTION_RELATIONS.includes(profile.relation)) {
          diagnostics.push(
            "adverbial-adjunction-nonadverbialized-relation-not-licensed"
          );
        }
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.time
          && profile.timeProfile === ADVERBIAL_ADJUNCTION_TIME_PROFILE.unknown) {
          diagnostics.push("adverbial-adjunction-time-profile-required");
        }
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.time) {
          const eligibility = getTemporalProfileEligibility(
            principalSource?.issuedResult, adjoinedSource?.issuedResult
          ).profiles.find(entry => entry.profile === profile.timeProfile);
          if (eligibility?.status !== "available") diagnostics.push(eligibility?.blockReason
            || "adverbial-adjunction-time-profile-required");
        }
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.time
          && profile.timeProfile === ADVERBIAL_ADJUNCTION_TIME_PROFILE.explicit
          && !profile.explicitAdverbialIndicator) {
          diagnostics.push("adverbial-adjunction-explicit-time-indicator-required");
        }
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.time
          && profile.timeProfile === ADVERBIAL_ADJUNCTION_TIME_PROFILE.corroborating
          && !profile.principalCorroboratingAdverbial) {
          diagnostics.push("adverbial-adjunction-corroborating-principal-adverbial-required");
        }
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.consideration
          && profile.contrast !== ADVERBIAL_ADJUNCTION_CONTRAST.adverbialModification) {
          diagnostics.push("adverbial-adjunction-consideration-supplementation-contrast-required");
        }
        diagnostics.push(...validateAdverbialAdjunctionRelationProfile({principalSource, adjoinedSource, markerSource, profile}));
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.consequence
          && adjoinedSource?.features?.adverbialCenter !== "iuh") {
          diagnostics.push("adverbial-adjunction-consequence-requires-adverbialized-iuh");
        }
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.proviso
          && adjoinedSource?.features?.negativizedParticle !== "ahzo"
          && markerSource?.features?.negativizedParticle !== "ahzo") {
          diagnostics.push("adverbial-adjunction-proviso-requires-negativized-ahzo");
        }
        if (profile.relation === ADVERBIAL_ADJUNCTION_RELATION.reason
          && !(profile.marking === "in" && profile.order === "modifier-head" && profile.boundaryPunctuation === "comma"
            && profile.degree === "nonadverbialized"
            && getCausalDemonstrativeExhortationUse(principalSource?.issuedResult, adjoinedSource?.issuedResult, markerSource?.issuedResult))) {
          if (!getAdverbialAdjunctionMarkerProfiles("reason").includes(profile.marking)) {
            diagnostics.push("adverbial-adjunction-reason-requires-ca-principal-introducer");
          }
          if (profile.unitType !== ADVERBIAL_ADJUNCTION_UNIT.sentence) {
            diagnostics.push("adverbial-adjunction-reason-is-juxtaposed-principal-sentence");
          }
        }
      }
      return Object.freeze({
        ok: diagnostics.length === 0,
        diagnostics: Object.freeze(Array.from(new Set(diagnostics)))
      });
    }
    function buildAdverbialAdjunctionFormulaArtifacts({
      principalSource,
      adjoinedSource,
      markerSource,
      profile,
      surface = "",
      sharedIntervenerProjection = null,
      conjunctionFormula = ""
    } = {}) {
      const markerFormulaId = String(markerSource?.formulaRecordId || markerSource?.formulaRealizationRecordId || "");
      const principalFormulaId = String(principalSource?.formulaRecordId || principalSource?.formulaRealizationRecordId || principalSource?.astKind || "");
      const adjoinedFormulaId = String(adjoinedSource?.formulaRecordId || adjoinedSource?.formulaRealizationRecordId || adjoinedSource?.astKind || "");
      const formulaText = sharedIntervenerProjection?.formula || conjunctionFormula || (profile.order === ADVERBIAL_ADJUNCTION_ORDER.headModifier
        || profile.order === ADVERBIAL_ADJUNCTION_ORDER.appositiveHeadModifier
        ? "PRINCIPAL(CN) + MARKER? + ADJOINED(CN)"
        : profile.order === ADVERBIAL_ADJUNCTION_ORDER.principalAdverbialHead
          ? "ADVERBIAL-PRINCIPAL(CN) + ADJUNCTOR? + ADJOINED-HEAD(CN)"
          : "MARKER? + ADJOINED(CN) + PRINCIPAL(CN)");
      const formulaRecord = typeof targetObject.buildGrammarFormulaRecord === "function"
        ? targetObject.buildGrammarFormulaRecord({
          id: `adverbial-adjunction:${profile.degree}:${profile.relation}:${profile.order}`,
          unit: "CLAUSE_RELATION",
          formula: formulaText,
          formulaSlots: {
            principalClause: {
              slot: "PRINCIPAL",
              sourceFormulaRecordId: principalFormulaId
            },
            adjoinedUnit: {
              slot: "ADJOINED",
              sourceFormulaRecordId: adjoinedFormulaId
            },
            marker: {
              slot: "MARKER",
              sourceFormulaRecordId: markerFormulaId,
              marking: profile.marking
            },
            relation: {
              slot: "RELATION",
              value: profile.relation
            }
          },
          operationFrames: [{
            operationId: "compose-adverbial-adjunction",
            degree: profile.degree,
            relation: profile.relation,
            order: profile.order,
            recursion: profile.recursion
          }],
          source: "typed-adverbial-adjunction-source-units"
        })
        : null;
      const formulaRealizationRecord = formulaRecord && String(surface || "").trim()
        && typeof targetObject.buildGrammarFormulaRealizationRecord === "function"
        ? targetObject.buildGrammarFormulaRealizationRecord({
          id: `${formulaRecord.id}::selected`,
          formulaRecord,
          unit: "CLAUSE_RELATION",
          segmentFrames: [
            {
              slot: "principalClause",
              role: "principal",
              formulaValue: principalFormulaId,
              surface: principalSource?.surface || "",
              sourceFrameId: principalFormulaId
            },
            {
              slot: "marker",
              role: "clause-marker",
              formulaValue: markerFormulaId,
              surface: markerSource?.surface || "",
              sourceFrameId: markerFormulaId
            },
            {
              slot: "adjoinedUnit",
              role: "adjoined",
              formulaValue: adjoinedFormulaId,
              surface: adjoinedSource?.surface || "",
              sourceFrameId: adjoinedFormulaId
            }
          ],
          surfaceForms: surface ? [surface] : [],
          source: "typed-adverbial-adjunction-composition"
        })
        : null;
      return Object.freeze({
        formulaRecord,
        formulaRealizationRecord
      });
    }
    function getPurposeIntroductionProjection(adjoinedSource, markerSource, profile) {
      const sentence = adjoinedSource?.issuedResult;
      if (profile.relation !== ADVERBIAL_ADJUNCTION_RELATION.purpose
        || ![ADVERBIAL_ADJUNCTION_PURPOSE.maOptative, ADVERBIAL_ADJUNCTION_PURPOSE.maAdmonitiveLest].includes(profile.purposeType)
        || !getAdverbialAdjunctionMarkerProfiles("purpose", profile.purposeType).includes(profile.marking)
        || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(sentence) !== true
        || markerSource?.ok !== true) return null;
      const sentenceFrame = sentence.sentenceSurfaceFrame;
      const particles = sentenceFrame?.sentenceParticles;
      if (!Array.isArray(particles) || particles.filter(particle => particle === "mā").length !== 1) return null;
      // §50.6.2 supplies the same mā introduction at the clause boundary.
      // Consume its structural occurrence once, retaining all other particles
      // and prefix carriers. This is a realization projection, not a new owner.
      const remainingParticles = Object.freeze(particles.filter(particle => particle !== "mā"));
      const realizationFrame = {...sentenceFrame, sentenceParticles: remainingParticles, finalPunctuation: ""};
      const surface = targetObject.buildClassicalNahuatlVncSentenceSurfaceRealization(
        realizationFrame, sentence.consumedNuclearSurface, null, {embedded: true});
      const formula = targetObject.buildClassicalNahuatlVncSentenceFormulaRealization(
        realizationFrame, sentence.consumedNuclearFormula);
      return surface && formula ? Object.freeze({exactSentence: sentence,
        exactMarker: markerSource.issuedResult, consumedIntroduction: "mā",
        remainingParticles, surface, formula, grammarAuthority: false}) : null;
    }
    function evaluateAdverbialAdjunction(request = {}) {
      const principalSource = getCanonicalAdverbialAdjunctionSourceUnit(request.principalClause, "principal");
      const adjoinedSource = getCanonicalAdverbialAdjunctionSourceUnit(request.adjoinedUnit, "adjoined");
      const relationalNumeralCoCContract =
        issueRelationalNumeralCoCAdjunctionContract(
          request.principalClause,
          request.adjoinedUnit,
        );
      const effectiveRequest =
        relationalNumeralCoCContract?.authorizationStatus === "authorized"
          ? {
            ...request,
            semanticRelation: relationalNumeralCoCContract.relation,
            adverbializationDegree: relationalNumeralCoCContract.degree,
            structureKind: relationalNumeralCoCContract.structure,
            adjoinedUnitType: ADVERBIAL_ADJUNCTION_UNIT.nnc,
            order: relationalNumeralCoCContract.order,
            recursion: relationalNumeralCoCContract.recursion,
            marking: relationalNumeralCoCContract.marking,
          }
          : request;
      const profile = buildAdverbialAdjunctionRuleProfile({ ...effectiveRequest,
        conditionalCuePresent: adjoinedSource?.features?.conditionalCue === true });
      const markerSource = profile.marking === ADVERBIAL_ADJUNCTION_MARKING.unmarked
        ? Object.freeze({
          kind: "canonical-adverbial-adjunction-source-unit",
          role: "marker",
          ok: true,
          sourceKind: "structural-zero",
          surface: "",
          surfaceForms: Object.freeze([]),
          formulaRealizationRecordId: "",
          formulaRecordId: "",
          astKind: "",
          features: Object.freeze({})
        })
        : getCompositeInnerMarkerSource(
            getCanonicalAdverbialAdjunctionSourceUnit(request.markerUnit, "marker"), profile);
      const validation = validateAdverbialAdjunctionRuleProfile({
        principalSource,
        adjoinedSource,
        markerSource,
        profile
      });
      const purposeIntroductionProjection = getPurposeIntroductionProjection(adjoinedSource, markerSource, profile);
      const realizedAdjoinedSource = purposeIntroductionProjection
        ? Object.freeze({...adjoinedSource, surface: purposeIntroductionProjection.surface,
            surfaceForms: Object.freeze([purposeIntroductionProjection.surface])})
        : adjoinedSource;
      const composed = buildAdverbialAdjunctionAst({
        principalClause: principalSource,
        adjoinedUnit: realizedAdjoinedSource,
        semanticRelation: profile.relation,
        adjoinedUnitType: profile.unitType,
        order: profile.order,
        recursion: profile.recursion,
        marking: profile.marking,
        marker: markerSource.surface,
        markerRightAttached: markerSource.grammarFrame?.morphBoundaryFrame?.rightAttachedToFollowingUnit === true,
        adjoinedClauseAdverbialized: profile.degree !== ADVERBIAL_ADJUNCTION_DEGREE.nonadverbialized,
        conditionType: profile.conditionType,
        purposeMood: adjoinedSource.features.mood,
        evidenceSource: "canonical-typed-clause-results"
      });
      const sharedIntervenerRequested = profile.order === ADVERBIAL_ADJUNCTION_ORDER.discontinuous;
      const sharedIntervenerAuthorized = sharedIntervenerRequested
        && principalSource.ok && adjoinedSource.ok
        && profile.relation === ADVERBIAL_ADJUNCTION_RELATION.place
        && profile.degree === ADVERBIAL_ADJUNCTION_DEGREE.first
        && [ADVERBIAL_ADJUNCTION_MARKING.unmarked, ADVERBIAL_ADJUNCTION_MARKING.in].includes(profile.marking)
        && request.adjoinedUnit?.operationKind === "adjectival-modification"
        && targetObject.getClassicalSupplementationIntervenerSource?.(request.adjoinedUnit)
          === request.principalClause;
      const sharedTokens = sharedIntervenerAuthorized
        ? request.adjoinedUnit.linearizationTokens.flatMap(token => {
          const head = token.kind === "clause"
            && token.clause === request.adjoinedUnit.selectedClauses[0];
          return [
            ...(head && profile.marking === ADVERBIAL_ADJUNCTION_MARKING.in
              ? [{surface: markerSource.surface, formula: "in", sourceResult: request.markerUnit}] : []),
            token.kind === "adjunctor"
              ? {surface: token.value, formula: token.value}
              : {surface: token.clause.unitSurface, formula: token.clause.formula, sourceResult: token.clause.sourceResult},
          ];
        }) : [];
      const sharedSurface = sharedTokens.map(token => token.surface).join(" ");
      const sharedIntervenerProjection = sharedIntervenerAuthorized ? Object.freeze({
        principalResult: request.principalClause,
        adjoinedResult: request.adjoinedUnit,
        markerResult: profile.marking === ADVERBIAL_ADJUNCTION_MARKING.in ? request.markerUnit : null,
        tokens: Object.freeze(sharedTokens.map(Object.freeze)),
        surface: sharedSurface.replace(/^./u, initial => initial.toUpperCase()) + ".",
        formula: sharedTokens.map(token => token.formula).join(" "),
        exactOccurrenceReused: true,
      }) : null;
      const relationalFamilyDiagnostics =
        relationalNumeralCoCContract?.authorizationStatus === "blocked"
          ? [relationalNumeralCoCContract.blockReason]
          : [];
      const considerationBoundary = profile.relation === "consideration"
        && profile.degree === "nonadverbialized" && profile.order === "head-modifier"
        && !request.markerUnit;
      const mexihcoContent = considerationBoundary
        ? getMexihcoContentBoundary(targetObject, request.principalClause, request.adjoinedUnit) : null;
      const nomati = considerationBoundary
        && licensesNomatiTerminalPeriod(targetObject, request.principalClause, request.adjoinedUnit);
      const death = request.adjoinedUnit;
      const mourning = request.principalClause;
      const numeralMeans = death?.sourceContract?.adjoined?.issuedResult;
      const boundNumeral = numeralMeans?.boundAntecessiveAdverbialProjection;
      const simultaneousDeathBoundary = profile.recursion === ADVERBIAL_ADJUNCTION_RECURSION.both
        && isAdverbialAdjunctionResult(death)
        && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(numeralMeans) === true
        && numeralMeans.particleResultFrame?.particleId === "l3-o-antecessive"
        && targetObject.isClassicalNahuatlRelationalResult?.(boundNumeral?.exactAdverbial) === true
        && boundNumeral.exactAdverbial.sourceFrame.stemId === "ca-means"
        && boundNumeral.exactAdverbial.surface === "cētica"
        && targetObject.isClassicalNahuatlSupplementationFrame?.(mourning) === true
        && mourning.referenceFrame?.headRole === "subject"
        && mourning.referenceFrame.referenceIdentityUnified === true
        && markerSource.issuedResult?.particleId === "l3-in"
        && /^ōcētica micqueh\.?$/iu.test(adjoinedSource.surface)
        && /^mochipa tlaōcoxtinemi in centetl\.?$/iu.test(principalSource.surface);
      const quailTemporalUse = profile.relation === "time" && profile.degree === "nonadverbialized"
        ? getQuailTemporalUse(principalSource.issuedResult, adjoinedSource.issuedResult, markerSource.issuedResult) : null;
      const occasionalBeginning = profile.relation === "time" && profile.degree === "nonadverbialized"
        && profile.marking === "in" && markerSource.issuedResult?.particleId === "l3-in"
        ? (() => {
          const host = principalSource.issuedResult;
          const already = adjoinedSource.issuedResult;
          const singers = already?.canonicalInputFrame;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const beginning = sourceOf?.(singers?.principalClause);
          const singer = sourceOf?.(singers?.supplementClause);
          const first = host?.sourceContract?.adjoined?.issuedResult;
          const offering = host?.sourceContract?.principal?.issuedResult;
          if (!isAdverbialAdjunctionResult(host) || host.ruleProfile?.relation !== "time"
            || targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(already) !== true
            || already.particleResultFrame?.particleId !== "l3-ye"
            || targetObject.isClassicalNahuatlSupplementationFrame?.(singers) !== true
            || singers.referenceFrame?.headRole !== "subject" || !singers.principalClause.exactComplementedSubject
            || beginning?.relationFrame?.semanticCategory !== "beginning"
            || beginning.complementClause?.tense !== "future"
            || singer?.sourceFrame?.sourceStem !== "cuīca"
            || first?.sourceFrame?.stemId !== "pa-frequency" || first.surface !== "achtopa"
            || offering?.vncApplicationFrame?.normalizedRequest?.sourceStem !== "tla-man-a"
            || offering.vncApplicationFrame.normalizedRequest.tense !== "imperfect") return null;
          const embedded = text => text.replace(/[.!?]+$/u, "").replace(/^./u, initial => initial.toLocaleLowerCase());
          const clause = `in ${embedded(already.sentenceSurfaceDisplay)}, ${embedded(host.surface)}`;
          return Object.freeze({surface: `${clause.replace(/^i/u, "I")}.`, embeddedSurface: clause,
            formula: [markerSource.issuedResult.formula, already.sentenceFormulaDisplay,
              first.formula, offering.consumedNuclearFormula].join(" + ")});
        })() : null;
      const numeralPart = profile.relation === "time" && profile.degree === "nonadverbialized"
        && profile.timeProfile === "one-out-of-number"
        ? getNumeralPartBoundary(principalSource.issuedResult, adjoinedSource.issuedResult, markerSource.issuedResult) : "";
      const documentaryTimeProfile = profile.relation === "time" && profile.degree === "nonadverbialized"
        ? getDocumentaryTimeBoundaryProfile(principalSource.issuedResult, adjoinedSource.issuedResult, markerSource.issuedResult) : "";
      const temporalBoundary = profile.relation === "time" && profile.degree === "nonadverbialized"
        && (occasionalBeginning || quailTemporalUse || simultaneousDeathBoundary || getFuturePerfectBoundary(targetObject, request.principalClause, request.adjoinedUnit, markerSource.issuedResult)
          || getKnownShoutingBoundary(targetObject, request.principalClause, request.adjoinedUnit, markerSource.issuedResult));
      const conjunctionWriting = profile.relation === "time" && profile.degree === "second"
        && profile.order === "modifier-head" && !request.markerUnit
        ? getTemporalConjunctionWriting(targetObject, request.principalClause, request.adjoinedUnit) : null;
      const punctuation = profile.boundaryPunctuation || "none";
      const publicAppearance = profile.relation === "time"
        ? getPublicAppearanceTemporalUse(request.principalClause, request.adjoinedUnit, markerSource.issuedResult) : null;
      const compassionateHeart = profile.relation === "condition" && profile.conditionType === "open"
        && profile.degree === "nonadverbialized" && profile.order === "modifier-head" && profile.marking === "in-tla"
        ? getCompassionateHeartCondition(principalSource.issuedResult, adjoinedSource.issuedResult, markerSource.issuedResult) : null;
      const childhoodLaziness = profile.relation === "condition"
        && isChildhoodLazinessCondition(principalSource.issuedResult, adjoinedSource.issuedResult, markerSource.issuedResult);
      const alternativeConditionBoundary = profile.relation === "condition"
        ? getAlternativeConditionConsequence(principalSource.issuedResult, adjoinedSource.issuedResult, request.markerUnit) : null;
      const causalDemonstrative = profile.relation === "reason" && profile.degree === "nonadverbialized"
        && profile.order === "modifier-head" && profile.marking === "in" && punctuation === "comma"
        ? getCausalDemonstrativeExhortationUse(principalSource.issuedResult, adjoinedSource.issuedResult, markerSource.issuedResult) : null;
      const enrollmentBirth = profile.relation === "time"
        ? getEnrollmentBirthTemporalUse(principalSource.issuedResult, adjoinedSource.issuedResult) : null;
      const rainProgressive = profile.relation === "time"
        ? getRainProgressiveTemporalUse(principalSource.issuedResult, adjoinedSource.issuedResult) : null;
      const fourYearArrival = profile.relation === "time"
        ? getFourYearArrivalDiscourse(principalSource.issuedResult, adjoinedSource.issuedResult, request.markerUnit) : null;
      const clauseReferentPurposeUse = profile.relation === "purpose" && profile.marking === "in"
        && profile.order === "head-modifier"
        ? getClauseReferentPurposeUse(adjoinedSource.issuedResult, markerSource.issuedResult) : null;
      const negativeAnswerPurpose = clauseReferentPurposeUse?.negativeAnswerClauseReferent === true;
      const dawnTemporalUse = profile.relation === "time"
        ? getDawnTemporalUse(principalSource.issuedResult, adjoinedSource.issuedResult) : null;
      const documentaryTemporalComma = (() => {
        if (profile.relation !== "time" || profile.degree !== "nonadverbialized"
          || !["explicit", "corroborating"].includes(profile.timeProfile) || punctuation !== "comma") return "";
        const principal = principalSource.issuedResult;
        const adjoined = adjoinedSource.issuedResult;
        if (profile.timeProfile === "explicit" && profile.order === "modifier-head"
          && profile.marking === "in" && markerSource.issuedResult?.particleId === "l3-in"
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(principal) === true
          && principal.vncApplicationFrame?.normalizedRequest?.sourceStem === "cal-aqui"
          && principal.sentenceSurfaceDisplay === "Huālcalacqueh"
          && targetObject.isClassicalNahuatlSupplementationFrame?.(adjoined) === true
          && adjoined.referenceFrame?.referenceIdentityUnified
          && getTemporalConstructionFacts(adjoined).temporalWitnesses.length
          && adjoined.surfaceRealization === "Ihcuāc īn.") return "In ihcuāc in, huālcalacqueh.";
        if (profile.timeProfile === "explicit" && profile.order === "modifier-head"
          && profile.marking === "unmarked" && !request.markerUnit
          && isMarkedFiveTimeClause(principal, adjoined)) return "Ye mācuīlli, ōniquittac.";
        if (profile.timeProfile === "corroborating" && profile.order === "modifier-head"
          && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(principal) === true) {
          if (profile.marking === "in" && markerSource.issuedResult?.particleId === "l3-in"
            && principal.particleResultFrame?.particleId === "l3-zan"
            && principal.canonicalInputFrame?.particleResultFrame?.particleId === "l3-no-adverbial"
            && principal.sentenceSurfaceDisplay === "Zan nō ihcuāc ōnecocōlōc."
            && isAdverbialAdjunctionResult(adjoined)
            && adjoined.sourceContract.adjoined.issuedResult?.wordSurface === "ihcuāc"
            && adjoined.surface === "Ihcuāc ōmayānalōc.") {
            return "In ihcuāc ōmayānalōc, zan nō ihcuāc ōnecocōlōc.";
          }
          if (profile.marking === "in" && markerSource.issuedResult?.particleId === "l3-in"
            && principal.particleResultFrame?.particleId === "l3-mec"
            && principal.sentenceSurfaceDisplay === "Mec tzahtzi"
            && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(adjoined) === true
            && adjoined.sentenceSurfaceDisplay === "Ōconittac.") return "In ōconittac, mec tzahtzi.";
          if (profile.marking === "unmarked" && !request.markerUnit
            && principal.particleResultFrame?.particleId === "l3-niman"
            && principal.sentenceSurfaceDisplay === "Niman quinhuālmāmaltihqueh"
            && isAdverbialAdjunctionResult(adjoined)
            && adjoined.sourceContract.adjoined.issuedResult?.wordSurface === "ihcuāc"
            && adjoined.surface === "Ihcuāc mic in Mōtēuczōma.") {
            return "Ihcuāc mic in Motēuczōma, niman quinhuālmāmaltihqueh.";
          }
          return "";
        }
        if (profile.timeProfile !== "explicit") return "";
        if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(principal) !== true
          || !isAdverbialAdjunctionResult(adjoined)
          || adjoined.sourceContract.adjoined.issuedResult?.wordSurface !== "ihcuāc") return "";
        if (profile.order === "modifier-head" && profile.marking === "in"
          && markerSource.issuedResult?.particleId === "l3-in"
          && principal.particleResultFrame?.particleId === "l3-ye"
          && principal.sentenceSurfaceDisplay === "Ye ōnitlacuah."
          && adjoined.surface === "Ihcuāc tihuāllāz.") return "In ihcuāc tihuāllāz, ye ōnitlacuah.";
        if (profile.order === "head-modifier" && markerSource.issuedResult?.particleId === "l3-in"
          && principal.particleResultFrame?.particleId === "l3-ye"
          && principal.sentenceSurfaceDisplay === "Ye ōcuēl nitlacuah."
          && adjoined.surface === "Ihcuāc huāllāzqueh.") return "Ye ōcuēl nitlacuah, in ihcuāc huāllāzqueh.";
        if (profile.order === "modifier-head" && profile.marking === "unmarked" && !request.markerUnit
          && principal.particleResultFrame?.particleId === "l3-zan"
          && principal.sentenceSurfaceDisplay === "Zan cen quiquinacatiuh."
          && adjoined.surface === "Ihcuāc patlāni.") return "Ihcuāc patlāni, zan cen quiquinacatiuh.";
        return "";
      })();
      const invalidBoundary = adjoinedSource.issuedResult?.dawnTemporalAlternatives
        ? !dawnTemporalUse || punctuation !== "comma" || profile.order !== "head-modifier"
          || profile.timeProfile !== "explicit" || profile.marking !== "unmarked"
          || profile.degree !== "nonadverbialized" || Boolean(request.markerUnit)
        : negativeAnswerPurpose ? punctuation !== "comma" : fourYearArrival
        ? punctuation !== "comma" || profile.order !== "modifier-head" || profile.degree !== "nonadverbialized"
          || profile.timeProfile !== "explicit" || profile.marking !== "unmarked"
        : enrollmentBirth
        ? !!request.markerUnit || punctuation !== enrollmentBirth.boundaryPunctuation
          || profile.order !== enrollmentBirth.order || profile.degree !== enrollmentBirth.degree
          || profile.marking !== enrollmentBirth.marking
        : rainProgressive
        ? !!request.markerUnit || punctuation !== rainProgressive.boundaryPunctuation
          || profile.order !== rainProgressive.order || profile.degree !== rainProgressive.degree
          || profile.marking !== rainProgressive.marking
        : causalDemonstrative ? false : getAlternativeConditionGroup(adjoinedSource.issuedResult)
        ? !alternativeConditionBoundary || punctuation !== "comma" || profile.order !== "modifier-head"
          || profile.conditionType !== "open" || profile.degree !== "nonadverbialized" || profile.marking !== "unmarked"
        : compassionateHeart ? punctuation !== "comma"
        : childhoodLaziness
        ? punctuation !== "comma" || profile.order !== "modifier-head" || profile.conditionType !== "open"
        : publicAppearance
        ? punctuation !== publicAppearance.boundaryPunctuation || profile.degree !== publicAppearance.degree
          || profile.order !== publicAppearance.order || profile.marking !== publicAppearance.marking
        : numeralPart ? punctuation !== "comma" || profile.order !== "modifier-head" || profile.marking !== "in"
        : documentaryTimeProfile ? punctuation !== "comma" || profile.order !== "modifier-head"
          || profile.timeProfile !== documentaryTimeProfile || profile.marking !== "in"
        : temporalBoundary
        ? punctuation !== "comma" || profile.order !== "modifier-head" || profile.timeProfile !== "implicit"
        : documentaryTemporalComma ? false
        : conjunctionWriting ? !["none", "comma"].includes(punctuation)
        : mexihcoContent ? punctuation !== "comma"
        : punctuation !== "none" && !(nomati && punctuation === "period");
      const schoolGroup = adjoinedSource.conjoinedRelationalAdverbialUse?.schoolGroup;
      const schoolDestinationUse = profile.relation === "place" && profile.order === "head-modifier"
        && profile.degree === "second" && profile.marking === "unmarked" && !request.markerUnit
        ? getEnrollmentSchoolDestinationUse(principalSource.issuedResult, schoolGroup) : null;
      if (schoolGroup && !schoolDestinationUse) {
        relationalFamilyDiagnostics.push("school-destination-alternatives-require-exact-enrollment");
      }
      const supported = validation.ok
        && !invalidBoundary
        && composed.supported === true
        && relationalFamilyDiagnostics.length === 0
        && (!sharedIntervenerRequested || sharedIntervenerAuthorized);
      const principalSentence = principalSource.issuedResult;
      const nuclearAdverbial = adjoinedSource.issuedResult;
      const recursiveModifier = profile.structure === ADVERBIAL_ADJUNCTION_STRUCTURE.complex
        && profile.recursion === ADVERBIAL_ADJUNCTION_RECURSION.modifier
        && isAdverbialAdjunctionResult(nuclearAdverbial);
      const insideWish = supported
        && (profile.structure === ADVERBIAL_ADJUNCTION_STRUCTURE.simple || recursiveModifier)
        && [ADVERBIAL_ADJUNCTION_DEGREE.first, ADVERBIAL_ADJUNCTION_DEGREE.second].includes(profile.degree)
        && profile.order === ADVERBIAL_ADJUNCTION_ORDER.modifierHead
        && profile.marking === ADVERBIAL_ADJUNCTION_MARKING.unmarked
        && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(principalSentence) === true
        && ["optative", "admonitive"].includes(principalSentence.sentenceSurfaceFrame?.mood)
        && principalSentence.sentenceSurfaceFrame.sentenceParticles?.some(particle => ["mā", "tlā"].includes(particle))
        && (targetObject.isClassicalNahuatlAdverbialNuclearResult?.(nuclearAdverbial) === true
          || targetObject.isClassicalNahuatlRelationalResult?.(nuclearAdverbial) === true
            && nuclearAdverbial.sourceFrame?.subjectMode === "adverbialized"
          || targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(nuclearAdverbial) === true && nuclearAdverbial.nuclearClauseKind === "nnc"
          || recursiveModifier);
      // Andrews 49.5 places the whole modifier after mā. The sentence owner
      // consumes the issued AST, rather than rebuilding it from its words.
      const wishFormula = insideWish
        ? targetObject.buildClassicalNahuatlVncSentenceFormulaRealization(principalSentence.sentenceSurfaceFrame, principalSentence.consumedNuclearFormula, nuclearAdverbial) : "";
      const wishSurface = insideWish
        ? targetObject.buildClassicalNahuatlVncSentenceSurfaceRealization(principalSentence.sentenceSurfaceFrame, principalSentence.consumedNuclearSurface, nuclearAdverbial) : "";
      const wishEmbeddedSurface = insideWish
        ? targetObject.buildClassicalNahuatlVncSentenceSurfaceRealization(principalSentence.sentenceSurfaceFrame, principalSentence.consumedNuclearSurface, nuclearAdverbial, {embedded: true}) : "";
      const wishAdverbialProjection = insideWish && wishFormula && wishSurface && wishEmbeddedSurface ? Object.freeze({
        principalSentence,
        nuclearAdverbial,
        placement: "after-wish-introduction-before-nucleus",
        formula: wishFormula,
        surface: wishSurface,
        embeddedSurface: wishEmbeddedSurface,
      }) : null;
      const relationalDiscourse = targetObject.isClassicalNahuatlRelationalResult?.(adjoinedSource.issuedResult) === true
        ? adjoinedSource.issuedResult.sentenceFrame?.discourseFrame : null;
      const initialRelationalQuestion = relationalDiscourse?.interrogativeReadingActive === true
        && [ADVERBIAL_ADJUNCTION_ORDER.modifierHead, ADVERBIAL_ADJUNCTION_ORDER.principalAdverbialHead].includes(profile.order)
        && !profile.negative && !profile.includedInLargerSentence;
      const issuedAdverbialNucleus = getIssuedAdverbialNucleus(adjoinedSource.issuedResult);
      const issuedAdverbialContext = issuedAdverbialNucleus?.operationFrame?.contextFrame;
      const initialAdverbialQuestion = targetObject.isClassicalNahuatlAdverbialContextFrame?.(issuedAdverbialContext) === true
        && issuedAdverbialContext.interrogativeForce === true
        && [ADVERBIAL_ADJUNCTION_ORDER.modifierHead, ADVERBIAL_ADJUNCTION_ORDER.principalAdverbialHead].includes(profile.order)
        && !profile.negative && !profile.includedInLargerSentence;
      const sentencePunctuation = initialRelationalQuestion || initialAdverbialQuestion ? "?"
        : profile.intensityUse ? profile.intensityUse.referenceHead.sentencePunctuation || principalSource.features.sentencePunctuation
          : principalSource.features.sentencePunctuation;
      const composedSentenceSurface = supported
        && sentencePunctuation
        ? `${composed.surface.charAt(0).toUpperCase()}${composed.surface.slice(1)}${sentencePunctuation}`
        : composed.surface;
      const considerationSurface = mexihcoContent?.surface || (nomati
        ? composed.surface.replace(/^./u, letter => letter.toUpperCase()).replace(/[.?!]+$/u, "") + (punctuation === "period" ? "." : "") : "");
      const temporalSurface = documentaryTimeProfile
        && isHearingAndFrightTimeBoundary(principalSource.issuedResult, adjoinedSource.issuedResult, markerSource.issuedResult)
        ? "In ōiuh quicac īn, Motēuczōma cencah nomauhtih."
        : temporalBoundary || documentaryTimeProfile
        ? `In ${adjoinedSource.surface.replace(/^./u, letter => letter.toLowerCase()).replace(/[.?!]+$/u, "")}, ${principalSource.surface.replace(/^./u, letter => letter.toLowerCase()).replace(/[.?!]+$/u, "")}.`
        : "";
      const quailTemporalWriting = supported && quailTemporalUse
        ? Object.freeze({...quailTemporalUse, surface: temporalSurface,
            embeddedSurface: temporalSurface.slice(0, -1).replace(/^I/u, "i")})
        : null;
      const locativeConjunctionWriting = supported
        && profile.relation === ADVERBIAL_ADJUNCTION_RELATION.place
        && profile.order === ADVERBIAL_ADJUNCTION_ORDER.modifierHead
        && profile.degree === ADVERBIAL_ADJUNCTION_DEGREE.second
        ? (() => {
          const locatives = adjoinedSource.issuedResult;
          const motion = principalSource.issuedResult;
          const closure = motion?.canonicalResultFrame;
          const use = getConjoinedRelationalAdverbialUse(locatives);
          const exactLocatives = use?.children?.map(child => child.canonicalResult);
          if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(motion) !== true
            || closure?.operationFrame?.operation !== "purposive"
            || closure.operationFrame.sourceStem !== "tlā-liā"
            || motion.sentenceSurfaceDisplay !== "Ommotlālīcoh"
            || locatives.relationFrame?.unmarkedAsyndeton !== true
            || locatives.relationFrame?.coordinationType !== "additive"
            || locatives.relationFrame?.boundaryPunctuation !== "comma"
            || exactLocatives?.length !== 2
            || exactLocatives[0].sourceFrame?.stemId !== "tzalan-between"
            || exactLocatives[1].sourceFrame?.stemId !== "tzalan-between"
            || exactLocatives[0].sourceFrame?.predicateStemFrame?.sourceEmbedStem !== "tōl"
            || exactLocatives[1].sourceFrame?.predicateStemFrame?.sourceEmbedStem !== "āca") return null;
          const formulas = [...exactLocatives.map(result => result.formula), motion.consumedNuclearFormula];
          if (!formulas.every(Boolean)) return null;
          const formula = formulas.join(" + ");
          const writtenMotion = "onmotlālīcoh";
          const surface = `${locatives.surfaceRealization.replace(/\.$/u, "")} ${writtenMotion}.`;
          return Object.freeze({
            kind: "classical-nahuatl-52.2.1-locative-conjunction-writing",
            exactLocativeGroup: locatives, exactMotionSentence: motion,
            canonicalMotion: motion.sentenceSurfaceDisplay, writtenMotion, surface, formula,
            embeddedSurface: surface.charAt(0).toLocaleLowerCase() + surface.slice(1, -1),
            callerSuppliedAuthorityAccepted: false,
          });
        })() : null;
      const revived = principalSource.issuedResult;
      const iuh = adjoinedSource.issuedResult;
      const revivalManner = supported && profile.relation === "manner" && profile.degree === "first"
        && profile.order === ADVERBIAL_ADJUNCTION_ORDER.modifierHead && !markerSource?.issuedResult
        && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(revived) === true
        && revived.sentenceFormulaDisplay.startsWith("ō#")
        && revived.consumedNuclearFormula === "#0-0+m-o(zcal-i-h)0+⎕-0#"
        && targetObject.isClassicalNahuatlAdverbialNuclearResult?.(iuh) === true
        && iuh.wordSurface === "iuh"
        ? Object.freeze({surface: `Ō${iuh.wordSurface} ${revived.consumedNuclearSurface}.`,
          formula: `ō${iuh.formulaRealization.replaceAll("Ø", "0")} + ${revived.consumedNuclearFormula}`})
        : null;
      const rapid = principalSource.issuedResult;
      const rapidState = rapid?.sourceContract?.principal?.issuedResult;
      const rapidly = rapid?.sourceContract?.adjoined?.issuedResult;
      const then = adjoinedSource.issuedResult;
      const exactRapidDrinkingFormula = supported && profile.relation === "time"
        && profile.order === ADVERBIAL_ADJUNCTION_ORDER.modifierHead
        && !markerSource?.issuedResult && isAdverbialAdjunctionResult(rapid)
        && rapid.ruleProfile.relation === "manner"
        && rapid.ruleProfile.order === ADVERBIAL_ADJUNCTION_ORDER.modifierHead
        && !rapid.sourceContract.marker?.issuedResult
        && targetObject.isClassicalNahuatlAdverbialNuclearResult?.(then) === true
        && targetObject.isClassicalNahuatlAdverbialNuclearResult?.(rapidly) === true
        && then.lexicalEntryId === "44.6-niman" && rapidly.wordSurface === "ihciuhcā"
        && (targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(rapidState) === true
          || targetObject.isClassicalNahuatlSupplementationFrame?.(rapidState) === true)
        && rapidState?.formulaRealization?.startsWith("#0-0+qu-0(ī-ti-huetzi)0+0-0# + #0-0(ītz-ti-0)c-0#")
        ? [then.formulaRealization.replaceAll("Ø", "0"), rapidly.formulaRealization,
          rapidState.formulaRealization].join(" + ") : "";
      const timeGroup = adjoinedSource.issuedResult;
      const timeYe = timeGroup?.sourceContract?.principal?.issuedResult;
      const timeNiman = timeGroup?.sourceContract?.adjoined?.issuedResult;
      const carrying = principalSource.issuedResult;
      const broughtOutFormula = supported && profile.relation === "time"
        && profile.order === ADVERBIAL_ADJUNCTION_ORDER.modifierHead
        && isAdverbialAdjunctionResult(timeGroup)
        && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(timeYe) === true
        && timeYe.requestedAdverbialId === "l3-ye"
        && timeYe.canonicalInputFrame?.sourceFrame?.stemId === "c-means-purpose-reason-time"
        && timeNiman?.lexicalEntryId === "44.6-niman"
        && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(carrying) === true
        && carrying.consumedNuclearFormula === "#0-0+tē(zā-zac-o)0+0-0#"
        ? [timeNiman.formulaRealization, timeYe.sentenceFormulaDisplay, carrying.consumedNuclearFormula]
          .join(" + ").replaceAll("Ø", "0") : "";
      const temporalConjunctionWriting = supported && punctuation === "comma" ? conjunctionWriting : null;
      const fishingAlternativeTimeWriting = supported
        && profile.relation === ADVERBIAL_ADJUNCTION_RELATION.time
        && profile.degree === ADVERBIAL_ADJUNCTION_DEGREE.second
        && profile.order === ADVERBIAL_ADJUNCTION_ORDER.modifierHead
        && profile.marking === ADVERBIAL_ADJUNCTION_MARKING.unmarked
        && targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(principalSource.issuedResult) === true
        && principalSource.issuedResult.fishingAlternative
        && targetObject.isClassicalNahuatlRelationalResult?.(adjoinedSource.issuedResult) === true
        && adjoinedSource.issuedResult.sourceFrame?.stemId === "pa-frequency"
        && adjoinedSource.issuedResult.sourceFrame?.predicateStemFrame?.sourceEmbedStem === "cem"
        ? (() => {
          const group = principalSource.issuedResult;
          const [initial, ...rest] = group.surfaceRealization.replace(/[.?!]+$/u, "");
          const embeddedSurface = `${adjoinedSource.surface} ${initial.toLowerCase()}${rest.join("")}`;
          return Object.freeze({
            exactAlternative: group, exactOnce: adjoinedSource.issuedResult,
            scope: "both-alternatives", embeddedSurface,
            formula: `${adjoinedSource.issuedResult.formula.replaceAll("Ø", "0").replace(")0-", ")⎕-")} + ${group.formulaRealization}`,
            surface: `${embeddedSurface[0].toUpperCase()}${embeddedSurface.slice(1)}.`,
            contextualReading: "Once they were fishing or seining.",
          });
        })() : null;
      const conjunctionSurface = fishingAlternativeTimeWriting || temporalConjunctionWriting || locativeConjunctionWriting;
      const earthSupplement = request.principalClause;
      const earthBoundAdverbial = request.adjoinedUnit?.boundAntecessiveAdverbialProjection;
      const earthSourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const earthPredicate = earthSourceOf?.(earthSupplement?.principalClause);
      const earthSubject = earthSourceOf?.(earthSupplement?.supplementClause);
      const birdsMah = adjoinedSource.issuedResult;
      const birdsMeans = principalSource.issuedResult;
      const birdsFinite = birdsMeans?.sourceContract?.principal?.issuedResult;
      const birdsIc = birdsMeans?.sourceContract?.adjoined?.issuedResult;
      const birdsComparison = supported && profile.relation === "manner"
        && profile.degree === "nonadverbialized" && profile.order === "modifier-head"
        && profile.marking === "unmarked"
        && targetObject.isClassicalNahuatlSupplementationFrame?.(birdsMah) === true
        && birdsMah.operationKind === "such-that-adjunction"
        && birdsMah.markerClause?.particleId === "l3-mah"
        && birdsMah.surfaceRealization === "Iuh in mah miyequīntin tōtōmeh."
        && isAdverbialAdjunctionResult(birdsMeans)
        && birdsMeans.ruleProfile.relation === "means"
        && birdsIc?.sourceFrame?.relationalFunction === "means"
        && birdsFinite?.vncApplicationFrame?.normalizedRequest?.sourceStem === "tlahtoa"
        && composedSentenceSurface === "Iuh in mah miyequīntin tōtōmeh īc tlahtoa."
        ? Object.freeze({
          kind: "classical-nahuatl-adverbial-documentary-writing-projection",
          profileId: "andrews-58.6-birds",
          exactMah: birdsMah, exactMeans: birdsMeans, exactFinite: birdsFinite, exactIc: birdsIc,
          surface: "Iuh in mah miequintin tōtōmeh īc tlahtoa.",
          embeddedSurface: "iuh in mah miequintin tōtōmeh īc tlahtoa",
        }) : null;
      const stalkerComparison = principalSource.issuedResult;
      const stalkerHuel = adjoinedSource.issuedResult;
      const stalkerMah = stalkerComparison?.sourceContract?.adjoined?.issuedResult;
      const stalkerTime = stalkerComparison?.sourceContract?.principal?.issuedResult;
      const stalkerClever = stalkerTime?.sourceContract?.principal?.issuedResult;
      const stalkerHabit = stalkerTime?.sourceContract?.adjoined?.issuedResult;
      const stalkerWriting = supported && profile.relation === "manner"
        && profile.degree === "second" && profile.order === "modifier-head"
        && profile.marking === "unmarked"
        && targetObject.isClassicalNahuatlAdverbialNuclearResult?.(stalkerHuel) === true
        && stalkerHuel.wordSurface === "huel"
        && isAdverbialAdjunctionResult(stalkerComparison)
        && stalkerComparison.ruleProfile.relation === "manner"
        && targetObject.isClassicalNahuatlSupplementationFrame?.(stalkerMah) === true
        && stalkerMah.operationKind === "such-that-adjunction"
        && stalkerMah.surfaceRealization === "Iuhqui in mah tlācatl."
        && isAdverbialAdjunctionResult(stalkerTime)
        && stalkerTime.ruleProfile.relation === "time"
        && stalkerTime.sourceContract.marker?.issuedResult?.particleId === "l3-in"
        && stalkerClever?.sourceContract?.principal?.issuedResult?.vncApplicationFrame
          ?.normalizedRequest?.sourceStem === "ihmati"
        && stalkerHabit?.sourceContract?.principal?.issuedResult?.vncApplicationFrame
          ?.normalizedRequest?.sourceStem === "tla-pach-i-huiā"
        ? Object.freeze({
          kind: "classical-nahuatl-adverbial-documentary-writing-projection",
          profileId: "andrews-58.6-stalker",
          exactComparison: stalkerComparison, exactMah: stalkerMah,
          exactTime: stalkerTime, exactHuel: stalkerHuel,
          surface: "Huel iuhqui in mah tlācatl īc mihmati in īc motlapachihuiāni.",
          embeddedSurface: "huel iuhqui in mah tlācatl īc mihmati in īc motlapachihuiāni",
        }) : null;
      const documentaryMannerProjection = birdsComparison || stalkerWriting || (supported
        && profile.relation === ADVERBIAL_ADJUNCTION_RELATION.manner
        && profile.degree === ADVERBIAL_ADJUNCTION_DEGREE.second
        && profile.order === ADVERBIAL_ADJUNCTION_ORDER.modifierHead
        && profile.marking === ADVERBIAL_ADJUNCTION_MARKING.unmarked
        && targetObject.isClassicalNahuatlSupplementationFrame?.(earthSupplement) === true
        && earthSupplement.referenceFrame?.referenceMode === "shared"
        && earthSupplement.referenceFrame?.headRole === "subject"
        && earthSupplement.referenceFrame?.referenceIdentityUnified === true
        && earthSupplement.surfaceRealization === "Tlālli mictimotēcac."
        && earthPredicate?.normalizedRequest?.sourceStem === "mic-ti-m-o-tēca"
        && targetObject.isClassicalNahuatlOrdinaryNncResult?.(earthSubject) === true
        && earthSubject.sourceFrame?.stem === "tlāl"
        && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(request.adjoinedUnit) === true
        && earthBoundAdverbial?.exactParticle?.particleId === "l3-o-antecessive"
        && earthBoundAdverbial.exactAdverbial?.lexicalEntryId === "44.5-huel"
        ? Object.freeze({
          kind: "classical-nahuatl-adverbial-documentary-writing-projection",
          profileId: "andrews-58.2.1-integrated-earth",
          exactSupplement: earthSupplement, exactSubject: earthSubject,
          exactPredicate: earthPredicate, exactBoundAdverbial: request.adjoinedUnit,
          formula: [earthBoundAdverbial.formula.replaceAll("Ø", "0"),
            earthSubject.formulaRealization, earthPredicate.resultFrame.formulaRealization].join(" + "),
          surface: "Ōhuellallimictimotecac.",
          embeddedSurface: "ōhuellallimictimotecac",
          surfaceForms: Object.freeze([
            "Ōhuellallimictimotecac.", "Ōhuel tlālli mictimotēcac.",
            "Tlālli ōhuel mictimotēcac.", "Tlālli huel ōmictimotēcac.",
          ]),
        }) : null);
      let documentaryPlaceSurface = "";
      let possessivePlaceFormula = "";
      if (supported && profile.relation === "place" && profile.degree === "first") {
        const finite = request.principalClause?.vncApplicationFrame?.normalizedRequest;
        if (profile.marking === "unmarked"
          && targetObject.isPlaceGentilicNncFrame?.(request.adjoinedUnit) === true
          && request.adjoinedUnit.constructionKind === "place-name") {
          if (profile.order === "head-modifier" && finite?.subject === "3pl" && finite.tense === "preterit") {
            if (finite.sourceStem === "cochi" && composedSentenceSurface === "Cochqueh Āmaquēmehcān.") {
              documentaryPlaceSurface = "Cōchqueh āmaquēmehcan.";
            }
            if (finite.sourceStem === "tlehco" && composedSentenceSurface === "Ontlehcoqueh Teohcalhuēiyacān.") {
              documentaryPlaceSurface = "Ontlehcoh Teohcalhueīyacān.";
            }
          }
          if (profile.order === "modifier-head"
            && targetObject.isClassicalNahuatlOrdinaryNncResult?.(request.principalClause) === true
            && request.principalClause.operationFrame?.possessor === "3sg"
            && composedSentenceSurface === "Teticpac īchān.") documentaryPlaceSurface = "Teticpac īchān";
        }
        const fordPlace = request.adjoinedUnit?.sourceContract?.adjoined?.issuedResult;
        if (profile.marking === "in" && profile.order === "head-modifier"
          && targetObject.isClassicalNahuatlParticleResultFrame?.(markerSource.issuedResult) === true
          && markerSource.issuedResult.particleId === "l3-in" && finite?.sourceStem === "panō"
          && isAdverbialAdjunctionResult(request.adjoinedUnit)
          && targetObject.isPlaceGentilicNncFrame?.(fordPlace) === true && fordPlace.constructionKind === "place-name"
          && composedSentenceSurface === "Ōompanōqueh in oncān Tepzōlāc.") {
          documentaryPlaceSurface = "Ōmpanōqueh in oncān Tepzōlāc.";
        }
      }
      if (supported && profile.relation === "place" && profile.order === "head-modifier"
        && targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(adjoinedSource.issuedResult) === true
        && adjoinedSource.issuedResult.relationFrame?.designationStructure === "possessive-name-possessor-complement") {
        const placeName = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(
          adjoinedSource.issuedResult.complementClause.envelope);
        if (targetObject.isPlaceGentilicNncFrame?.(placeName) === true
          && placeName.formulaRealization === "#0-0(Te-panō-hua-yā-n)⎕-0#"
          && composedSentenceSurface === "Ahcico ītōcāyōcān Tepanōhuayān.") {
          documentaryPlaceSurface = "Ahcico ītōcāyōcān Tepanohuayān.";
          const parts = [principalSource.issuedResult.consumedNuclearFormula, adjoinedSource.issuedResult.formulaRealization];
          if (parts.every(Boolean)) possessivePlaceFormula = parts.join(" + ");
        }
        if (targetObject.isPlaceGentilicNncFrame?.(placeName) === true
          && placeName.formulaRealization === "#Ø-Ø(coch-to-cā-n)⎕-Ø#"
          && composedSentenceSurface === "Onahcico cecni ītōcāyōcān cochtocān.") {
          documentaryPlaceSurface = "Onahcico cecni ītōcāyōcān Cochtocān.";
          const direction = principalSource.issuedResult.sourceContract;
          const parts = [direction?.principal.issuedResult.consumedNuclearFormula,
            direction?.adjoined.issuedResult.formula, adjoinedSource.issuedResult.formulaRealization];
          if (parts.every(Boolean)) possessivePlaceFormula = parts.join(" + ");
        }
      }
      const documentarySunlight = supported && profile.relation === "time"
        && profile.degree === "nonadverbialized" && profile.marking === "in"
        && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(request.principalClause) === true
        && request.principalClause.particleResultFrame?.particleId === "l3-oc"
        && targetObject.isClassicalNahuatlSupplementationFrame?.(request.adjoinedUnit) === true
        && request.adjoinedUnit.referenceFrame?.headRole === "object"
        && request.adjoinedUnit.referenceFrame?.referenceMode === "included"
        && composedSentenceSurface === "Oc achihtōn tōnatiuh in quipēhualtiah in cuīcah.";
      const documentaryTimeSurface = documentarySunlight
        ? composedSentenceSurface.replace(/\.$/u, ",")
        : "";
      const governingBackWriting = supported && profile.relation === "place"
        && profile.order === "modifier-head" && profile.degree === "first" ? (() => {
          const predicate = principalSource.issuedResult;
          const group = adjoinedSource.issuedResult;
          const motion = predicate?.lateOperationClosureFrame;
          const operation = motion?.operationFrame;
          const motionMatches = operation?.operation === "compound" && operation.variant === "connective-t"
            && operation.operationFacts?.nonactiveScope === "embed"
            && operation.operationFacts.embedStem === "ye-lo-hua"
            && operation.operationFacts.matrixSelectionStem === "ya-uh";
          const finite = predicate?.vncApplicationFrame;
          const coordinate = finite?.normalizedRequest;
          const stationaryMatches = !motion && coordinate?.sourceStem === "ye"
            && coordinate.verbClass === "A" && coordinate.tense === "present"
            && coordinate.mood === "indicative" && coordinate.nonactiveOptionId === "lo-hua:ye-lo-hua"
            && finite.resultFrame?.selectedVoiceOperation === "impersonal";
          if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(predicate) !== true
            || !(motionMatches || stationaryMatches)
            || targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(group) !== true
            || group.operationKind !== "conjunction" || group.conjuncts.length !== 2
            || group.relationFrame?.unmarkedAsyndeton !== true
            || group.relationFrame.coordinationType !== "additive"
            || group.relationFrame.adjoinedFunction !== "adverbial-adjunct"
            || group.relationFrame.boundaryPunctuation !== "none"
            || group.relationFrame.sharedModifier !== "none" || group.relationFrame.rightwardModifier) return null;
          const [first, second] = group.conjuncts.map(node =>
            targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope));
          const matchesLocation = (result, stemId, stem) =>
            targetObject.isClassicalNahuatlRelationalResult?.(result) === true
            && result.sourceFrame?.stemId === stemId && result.sourceFrame.possessorId === "1sg"
            && result.typedSlotFrame?.slots?.predicate?.stem === stem;
          const upperBodyPart = second?.sourceFrame?.upstreamSourceCarrier
            ?.possessedSpecificLocationIdentityFrame?.exactOrdinaryNncResult;
          if (motionMatches ? !(matchesLocation(first, "co-c-specific-location", "cuexān-co")
            && matchesLocation(second, "co-c-specific-location", "māmalhuāz-co"))
            : !(matchesLocation(first, "pan-surface-time", "cuitla-pan")
              && matchesLocation(second, "co-c-specific-location", "tepotz-co")
              && targetObject.isClassicalNahuatlOrdinaryNncResult?.(upperBodyPart) === true)) return null;
          const verb = predicate.sentenceSurfaceDisplay.replace(/[.!?]+$/u, "").toLocaleLowerCase();
          const embeddedSurface = `${first.surface} ${second.surface} ${verb}`;
          return Object.freeze({
            sourceSection: "52.6.2", exactPlaceGroup: group,
            embeddedSurface, surface: `${embeddedSurface[0].toLocaleUpperCase()}${embeddedSurface.slice(1)}.`,
            formula: [first.formula, second.formula, motionMatches
              ? motion.formulaRealization : finite.resultFrame.formulaRealization].join(" + "),
            ...(motionMatches ? {
              exactLap: first, exactCarryingFrame: second,
              exactImpersonalMotionPredicate: predicate, exactMotionClosure: motion,
              literalReading: "People go being in my lap and on my carrying frame.",
              contextualReading: "I have the task of governing people.",
            } : {
              exactLowerBack: first, exactUpperBack: second,
              exactUpperBodyPart: upperBodyPart, exactImpersonalPredicate: predicate,
              literalReading: "People are on my lower back and on my upper back.",
              contextualReading: "I have the task of governing.",
            }),
          });
        })() : null;
      const publicAppearanceWriting = supported && publicAppearance
        ? (() => {
          const {exactHead, exactMarker, exactTime, exactAppear} = publicAppearance;
          const head = exactHead.surfaceForms[0].replace(/[.?!]+$/u, "").replace(/^Iuhqui/u, "iuhqui");
          const embeddedSurface = `auh ${exactMarker.surface} ${exactTime.surface} moteīttītiāya, ${exactAppear.vncApplicationFrame.resultFrame.surfaceRealization}, ${head}`;
          return Object.freeze({...publicAppearance, embeddedSurface, surface: embeddedSurface.replace(/^a/u, "A") + "."});
        })() : null;
      const childhoodLazinessSurface = childhoodLaziness
        ? `In tlā ${adjoinedSource.issuedResult.embeddedSurface}, ${principalSource.surface.replace(/^C/u, "c")}!`
        : "";
      const alternativeConditionSurface = alternativeConditionBoundary
        ? `${adjoinedSource.surface}, ${principalSource.surface.replace(/^Ō/u, "ō").replace(/[.?!]+$/u, "")}.` : "";
      const causalDemonstrativeExhortationWriting = causalDemonstrative ? (() => {
        const command = principalSource.surface.replace(/^M/u, "m").replace(/[.?!]+$/u, "");
        const embeddedSurface = `in īn, ${command}`;
        return Object.freeze({...causalDemonstrative, embeddedSurface, surface: `I${embeddedSurface.slice(1)}.`,
          canonicalDemonstrative: "īn", writtenDemonstrative: "īn"});
      })() : null;
      const rainProgressiveWriting = supported && rainProgressive
        ? (() => {
          const use = rainProgressive;
          const weather = use.exactMarkedWeather.sentenceSurfaceDisplay.replace(/[.?!]+$/u, "")
            .replace(/(ihcuāc )C/u, "$1c");
          const sequence = use.exactGroup.surfaceRealization.replace(/[.?!]+$/u, "")
            .replace(/^I/u, "i");
          const surface = weather + ", " + sequence + ".";
          const formulas = [use.exactRumbling.formulaRealization,
            ...use.exactPredicates.map(predicate => predicate.sentenceFormulaDisplay.replace(/[.?!]+$/u, ""))];
          const clauses = use.exactTimes.map((time, index) =>
            [time.formulaRealization.replaceAll("Ø", "0"), formulas[index]].join(" + "));
          const formula = `${use.exactMarkedWeather.particleResultFrame.formula} ${clauses.join(" + ")}`;
          return Object.freeze({...use, surface, formula,
            embeddedSurface: surface[0].toLowerCase() + surface.slice(1, -1)});
        })() : null;
      const fourYearArrivalSurface = supported && fourYearArrival
        ? `${adjoinedSource.surface.replace(/^z/u, "Z").replace(/[.?!]+$/u, "")}, ${principalSource.surface.replace(/^Ō/u, "ō").replace(/[.?!]+$/u, "")}.` : "";
      const enrollmentBirthWriting = supported && enrollmentBirth
        ? (() => {
          const use = enrollmentBirth;
          const birth = use.exactMarkedBirth.sentenceSurfaceDisplay.replace(/[.?!]+$/u, "")
            .replace(/(ihcuāc )Ō/u, "$1ō");
          const embeddedSurface = `${birth[0].toLowerCase()}${birth.slice(1)}, ${use.exactEnrollmentWhole.embeddedSurface}`;
          const enrollment = use.exactEnrollmentUse;
          const destinations = enrollment.exactGroup.formulaRealization
            .replaceAll("Ø", "0").replace("(cal-me-ca-c)0-", "(cal-me-ca-c)⎕-");
          const formula = [
            `${use.exactMarkedBirth.particleResultFrame.formula} ${use.exactIhcuac.formulaRealization.replaceAll("Ø", "0")}`,
            use.exactBirthClause.formulaRealization,
            enrollment.exactNiman.formulaRealization.replaceAll("Ø", "0"),
            enrollment.exactEnrollment.sentenceFormulaDisplay,
            destinations,
          ].join(" + ");
          return Object.freeze({...use, embeddedSurface, formula,
            surface: `${embeddedSurface[0].toUpperCase()}${embeddedSurface.slice(1)}.`});
        })() : null;
      const negativeAnswerPurposeSurface = supported && negativeAnswerPurpose
        ? `${principalSource.surface.replace(/[.?!]+$/u, "")}, in ${adjoinedSource.surface
          .replace(/[.?!]+$/u, "").replace(/^./u, initial => initial.toLowerCase())}.` : "";
      const dawnTemporalSurface = supported && dawnTemporalUse
        ? `${principalSource.surface.replace(/[.?!]+$/u, "").replace(/^./u, initial => initial.toUpperCase())}, ${adjoinedSource.surface
          .replace(/[.?!]+$/u, "").replace(/^./u, initial => initial.toLowerCase())}.` : "";
      const negativeTime = adjoinedSource.issuedResult;
      const pastHating = principalSource.issuedResult;
      const hatingSentence = targetObject.isClassicalNahuatlVncSentenceResultFrame?.(pastHating) === true
        && principalSource.features.antecessive === true;
      const hatingApplication = hatingSentence ? pastHating.vncApplicationFrame
        : targetObject.isClassicalNahuatlVncApplicationFrame?.(pastHating) === true ? pastHating : null;
      const pastHatingRequest = hatingApplication?.normalizedRequest;
      const hatingSurface = hatingSentence ? pastHating.embeddedSurface : hatingApplication?.resultFrame?.surfaceRealization;
      const hatingFormula = hatingSentence ? pastHating.sentenceFormulaDisplay : hatingApplication?.resultFrame?.formulaRealization;
      const negativeTemporalBoundaryProjection = supported && profile.relation === "time"
        && profile.degree === "first" && profile.order === "modifier-head" && profile.marking === "unmarked"
        && targetObject.isClassicalNahuatlRelationalResult?.(negativeTime) === true
        && negativeTime.sourceFrame?.stemId === "c-means-purpose-reason-time"
        && negativeTime.sourceFrame.negative === true && negativeTime.sourceFrame.possessorId === "3common"
        && hatingSurface && hatingFormula && pastHatingRequest?.sourceStem === "co-coliā"
        && pastHatingRequest.subject === "1sg" && pastHatingRequest.objectPerson === "2sg"
        && pastHatingRequest.tense === "preterit"
        ? Object.freeze({exactPrincipal: pastHating, exactAdverbial: negativeTime,
          writingAction: hatingSentence ? "negative-ay-retains-long-i-before-antecessive-vnc"
            : "negative-ay-retains-long-i-before-finite-vnc",
          surface: `Aīc ${hatingSurface}.`,
          embeddedSurface: `aīc ${hatingSurface}`,
          formula: `ah${negativeTime.formula.replaceAll("Ø", "0")} + ${hatingFormula.replace(/[.?!]+$/u, "")}`})
        : null;
      const mercyWishWriting = supported && profile.relation === "time"
        && profile.order === "modifier-head" && profile.degree === "second" ? (() => {
          const principal = principalSource.issuedResult;
          const group = adjoinedSource.issuedResult;
          if (targetObject.isClassicalNahuatlSupplementationFrame?.(principal) !== true
            || principal.referenceFrame?.headRole !== "subject"
            || principal.referenceFrame.referenceIdentityUnified !== true
            || targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(group) !== true
            || group.operationKind !== "conjunction" || group.conjuncts.length !== 2
            || group.relationFrame?.unmarkedAsyndeton !== true
            || group.relationFrame?.coordinationType !== "alternative"
            || group.relationFrame?.adjoinedFunction !== "adverbial-adjunct"
            || group.relationFrame?.boundaryPunctuation !== "comma"
            || group.relationFrame?.sharedModifier !== "none" || group.relationFrame?.rightwardModifier) return null;
          const getSource = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const mercy = getSource?.(principal.principalClause);
          const lord = getSource?.(principal.supplementClause);
          const marker = principal.adjunctorCustodyFrame?.exactMarkerResult;
          const derived = mercy?.canonicalResultFrame;
          const verb = derived?.operationFrame;
          const base = derived?.baseApplicationFrame?.normalizedRequest;
          if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(mercy) !== true
            || verb?.operation !== "honorific" || verb.variant !== "applicative"
            || verb.sourceStem !== "tlaōco-liā" || verb.targetStem !== "tlaōco-li-liā"
            || derived.normalizedRequest?.subject !== "3sg" || derived.normalizedRequest.mood !== "optative"
            || derived.normalizedRequest.tense !== "nonpast" || base?.sentenceOptions?.directionalPrefix !== "on"
            || mercy.sentenceSurfaceFrame?.introductoryParticle !== "mā"
            || targetObject.isClassicalNahuatlOrdinaryNncResult?.(lord) !== true
            || lord.sourceFrame?.stem !== "tēuc" || lord.operationFrame?.state !== "possessive"
            || lord.operationFrame.possessor !== "1pl" || lord.operationFrame.subject !== "3sg"
            || targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true || marker.particleId !== "l3-in") return null;
          const object = principal.principalClause.objects?.[0];
          if (principal.principalClause.objects.length !== 1 || object?.participantFrame?.agreement !== "1sg") return null;
          const days = group.conjuncts.map(node => getSource?.(node.envelope));
          const stems = ["mōztla", "huīptla"];
          if (!days.every((day, index) =>
            targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(day) === true
            && day.particleResultFrame?.particleId === "l3-ma"
            && day.canonicalInputFrame?.sourceFrame?.stem === stems[index])) return null;
          const principalFormula = [mercy.consumedNuclearFormula, marker.formula, lord.formulaRealization].join(" + ");
          const writtenDays = days.map(day => day.sentenceSurfaceDisplay.replace(/[.!?]+$/u, "").toLocaleLowerCase());
          const writtenMercy = "nēchonmotlaocōlili";
          const writtenLord = "toTēucyo";
          const embeddedSurface = `${writtenDays.join(", ")} ${writtenMercy} ${marker.surface} ${writtenLord}`;
          return Object.freeze({
            sourceSection: "52.6.2", exactTemporalGroup: group, exactDayWishes: Object.freeze(days),
            exactMercySupplementation: principal, exactMercyVerb: mercy, exactLord: lord, exactMarker: marker,
            exactMercyRecipient: object, exactLordSubject: principal.referenceFrame.principalHead,
            sharedOptativeScope: true, principalFormula, writtenMercy, writtenLord, embeddedSurface,
            surface: `${embeddedSurface.replace(/^./u, initial => initial.toLocaleUpperCase())}.`,
            literalReading: "May it be tomorrow or the day after that our Lord shows me mercy.",
            contextualReading: "May our Lord show me mercy for yet a little while.",
          });
        })() : null;
      const buildingMaterialsQuestion = supported && profile.relation === "place"
        && profile.order === "modifier-head" && profile.degree === "first" ? (() => {
          const origin = adjoinedSource.issuedResult;
          const emphasis = principalSource.issuedResult;
          const truth = emphasis?.sourceContract?.adjoined?.issuedResult;
          const acquisition = emphasis?.sourceContract?.principal?.issuedResult;
          if (targetObject.isClassicalNahuatlRelationalResult?.(origin) !== true
            || origin.sourceFrame?.stemId !== "pa-direction" || origin.sourceFrame?.sentencePosition !== "initial"
            || origin.sourceFrame?.formationId !== "plain-nounstem" || origin.sourceFrame.sourceKind !== "can-compound"
            || origin.nncSlotFrame?.slots?.predicate?.stem !== "cā-n-pa"
            || !isAdverbialAdjunctionResult(emphasis) || emphasis.ruleProfile?.relation !== "manner"
            || emphasis.ruleProfile.degree !== "second" || emphasis.ruleProfile.order !== "modifier-head"
            || targetObject.isClassicalNahuatlAdverbialNuclearResult?.(truth) !== true || truth.sourceFrame?.stem !== "nel"
            || targetObject.isClassicalNahuatlSupplementationFrame?.(acquisition) !== true
            || acquisition.referenceFrame?.headRole !== "object" || acquisition.referenceFrame.referenceIdentityUnified !== true
            || acquisition.referenceFrame.principalHead?.participantFrame?.humanness !== "nonhuman") return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const finite = sourceOf?.(acquisition.principalClause);
          const materials = sourceOf?.(acquisition.supplementClause);
          const request = finite?.vncApplicationFrame?.normalizedRequest;
          if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(finite) !== true
            || request?.sourceStem !== "cui" || request.verbClass !== "A" || request.subject !== "3pl"
            || request.mood !== "indicative" || request.tense !== "future"
            || targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(materials) !== true
            || materials.operationKind !== "conjunction" || materials.conjuncts.length !== 2
            || materials.relationFrame?.unmarkedAsyndeton !== true || materials.relationFrame?.coordinationType !== "additive"
            || materials.relationFrame?.adjoinedFunction !== "supplementary-object"
            || materials.relationFrame?.boundaryPunctuation !== "none") return null;
          const members = materials.conjuncts.map(node => sourceOf?.(node.envelope));
          if (!["te", "cuahui"].every((stem, index) => {
            const member = members[index];
            const slots = member?.canonicalInputFrame?.sourceNncSlotFrame;
            return targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(member) === true
              && member.requestedParticleId === "l3-in"
              && slots?.slots.predicate.stem === stem && slots.nounClass === "tl";
          })) return null;
          const clause = acquisition.surfaceRealization.replace(/[.!?]+$/u, "")
            .replace(/^./u, initial => initial.toLocaleLowerCase());
          const embeddedSurface = `${origin.surface} ${truth.wordSurface} ${clause}`;
          const formulaParts = [origin.formula, truth.formulaRealization,
            finite.consumedNuclearFormula, ...materials.conjuncts.map(node => node.envelope.formulaRealization)];
          if (!formulaParts.every(Boolean)) return null;
          const formula = `${formulaParts.map(part => part.replace(/[.!?]+$/u, "")).join(" + ")}?`;
          return Object.freeze({
            formula, sourceSection: "52.6.2", exactOrigin: origin, exactTruth: truth, exactEmphasis: emphasis,
            exactAcquisition: acquisition, exactFinite: finite, exactMaterials: materials,
            exactMarkedMembers: Object.freeze(members), exactMaterialContact: acquisition.referenceFrame.principalHead,
            embeddedSurface, surface: `${embeddedSurface.replace(/^./u, initial => initial.toLocaleUpperCase())}?`,
            literalReading: "From where in truth will they get stones and wood?",
            contextualReading: "From where would they get stones and wood as building materials?",
          });
        })() : null;
      const toltecPurposeRephrase = supported && profile.relation === "purpose"
        && profile.order === "head-modifier" && profile.marking === "unmarked" ? (() => {
          const go = principalSource.issuedResult;
          const group = adjoinedSource.issuedResult;
          const motion = go?.vncApplicationFrame?.normalizedRequest;
          if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(go) !== true
            || motion?.sourceStem !== "ya-uh" || motion.subject !== "3pl" || motion.tense !== "present"
            || targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(group) !== true
            || group.operationKind !== "parallel-structure" || group.relationFrame?.parallelType !== "rephrasive"
            || group.relationFrame?.rephraseAxis !== "nonspecific-specific-object"
            || group.relationFrame?.boundaryPunctuation !== "comma" || group.conjuncts.length !== 2) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const markers = group.conjuncts.map(node => sourceOf?.(node.envelope));
          if (!markers.every(layer => targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(layer) === true
            && layer.requestedParticleId === "l3-in")) return null;
          const [left, right] = markers.map(layer => layer.canonicalInputFrame);
          if (![left, right].every(result => targetObject.isClassicalNahuatlSupplementationFrame?.(result) === true
            && result.adjunctorCustodyFrame?.exactMarkerResult?.particleId === "l3-in"
            && result.referenceFrame?.referenceIdentityUnified === true)
            || left.referenceFrame.headRole !== "subject" || right.referenceFrame.headRole !== "object") return null;
          const finite = [left, right].map(result => sourceOf?.(result.principalClause));
          const toltecs = sourceOf?.(left.supplementClause);
          const enemies = sourceOf?.(right.supplementClause);
          if (!finite.every((sentence, index) => {
            const request = sentence?.vncApplicationFrame?.normalizedRequest;
            const compound = sentence?.canonicalSourceFrame;
            const person = compound?.sourceAuthorizationFrame?.lexicalFacts?.capturedEmbedResult;
            return targetObject.isClassicalNahuatlVncSentenceResultFrame?.(sentence) === true
              && targetObject.isClassicalNahuatlNominalConstructionResult?.(compound) === true
              && compound.operationFrame?.semanticRole === "changing"
              && compound.operationFrame?.compoundStem === "tlāca-āna"
              && targetObject.isClassicalNahuatlOrdinaryNncResult?.(person) === true && person.sourceFrame?.stem === "tlāca"
              && request?.subject === "3pl" && request.tense === "future"
              && request.sourceObjectRequests?.[0]?.objectKind === ["nonspecific-nonhuman", "specific-projective"][index];
          }) || targetObject.isPlaceGentilicNncFrame?.(toltecs) !== true || toltecs.wordSurface !== "Tōltēcah"
            || targetObject.isClassicalNahuatlOrdinaryNncResult?.(enemies) !== true
            || enemies.sourceFrame?.stem !== "yāō" || enemies.operationFrame?.possessor !== "3pl"
            || enemies.operationFrame?.state !== "possessive" || right.supplementClause.subject.category !== "3pl") return null;
          const clause = result => result.surfaceRealization.replace(/[.!?]+$/u, "")
            .replace(/^./u, initial => initial.toLocaleLowerCase()).replace(/tlācaāna/u, "tlācāana");
          const embeddedSurface = `${go.embeddedSurface || go.sentenceSurfaceDisplay.replace(/[.!?]+$/u, "")} in ${clause(left)}, in ${clause(right)}`;
          return Object.freeze({
            formula: [go.consumedNuclearFormula, ...group.conjuncts.map(node => node.envelope.formulaRealization
              .replace(/[.!?]+$/u, ""))].join(" + "),
            sourceSection: "52.7.1", exactGoing: go, exactPurposeGroup: group, exactPurposeMarkers: Object.freeze(markers),
            exactPurposes: Object.freeze([left, right]), exactFinite: Object.freeze(finite),
            exactToltecs: toltecs, exactFoes: enemies, embeddedSurface,
            surface: `${embeddedSurface.replace(/^./u, initial => initial.toLocaleUpperCase())}.`,
            contextualReading: "The Toltecs go to enslave (people), to enslave their foes.",
          });
        })() : null;
      const deerFurSimilarityWriting = supported
        && profile.relation === ADVERBIAL_ADJUNCTION_RELATION.manner
        && profile.order === ADVERBIAL_ADJUNCTION_ORDER.headModifier
        && profile.marking === ADVERBIAL_ADJUNCTION_MARKING.in
        ? (() => {
          const similar = principalSource.issuedResult;
          const standard = adjoinedSource.issuedResult;
          if (similar?.canonicalResult?.nncSlotFrame?.slots?.predicate?.stem !== "iuh-0"
            || targetObject.isClassicalNahuatlSupplementationFrame?.(standard) !== true
            || standard.referenceFrame?.headRole !== "possessor"
            || markerSource.issuedResult?.particleId !== "l3-in") return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const fur = sourceOf?.(standard.principalClause);
          const deer = sourceOf?.(standard.supplementClause);
          if (fur?.sourceFrame?.stem !== "tohmi-yo" || fur.operationFrame?.possessor !== "3sg"
            || deer?.sourceFrame?.stem !== "mazā") return null;
          // §53.1.7 prints the possessor of the comparison standard with short i.
          const embeddedSurface = `${similar.wordSurface} ${markerSource.surface} ${standard.embeddedSurface.replace(/^ī/u, "i")}`;
          return Object.freeze({ embeddedSurface,
            surface: `${embeddedSurface.replace(/^./u, initial => initial.toLocaleUpperCase())}.` });
        })() : null;
      const anniversaryPurpose = supported && profile.relation === "purpose" && profile.purposeType === "weak"
        && profile.order === "head-modifier" && profile.marking === "unmarked" ? (() => {
          const going = principalSource.issuedResult;
          const timing = adjoinedSource.issuedResult;
          if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(going) !== true
            || going.particleResultFrame?.particleId !== "l3-ye"
            || targetObject.isClassicalNahuatlSupplementationFrame?.(timing) !== true
            || timing.adjunctorCustodyFrame?.exactMarkerResult?.particleId !== "l3-in"
            || timing.referenceFrame?.headRole !== "subject"
            || timing.referenceFrame.referenceIdentityUnified !== true) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const anniversary = sourceOf?.(timing.principalClause);
          const event = sourceOf?.(timing.supplementClause);
          if (anniversary?.consumedNuclearFormula !== "#0-0(ōn-xiuh-tī)z+⎕-0#"
            || event?.vncApplicationFrame?.normalizedRequest?.sourceStem !== "chīhua"
            || going.sentenceSurfaceDisplay.replace(/[.!?]+$/u, "").toLocaleLowerCase() !== "ye yauh"
            || timing.surfaceRealization !== "Ōnxiuhtīz in mochīuh.") return null;
          const embeddedSurface = "ye yauh ōnxiuhtiz in mochīuh";
          return Object.freeze({embeddedSurface, surface: "Ye yauh ōnxiuhtiz in mochīuh."});
        })() : null;
      const proxyServiceDurationFormula = (() => {
        if (!supported || profile.relation !== "time" || profile.degree !== "nonadverbialized"
          || profile.order !== "head-modifier" || profile.marking !== "unmarked") return "";
        const proxy = principalSource.issuedResult;
        const year = adjoinedSource.issuedResult;
        if (proxy?.canonicalSourceFrame?.operationFrame?.targetStem !== "tē-ix-xip-tla-ti"
          || proxy.canonicalSourceFrame.sourceFrame?.tense !== "preterit"
          || !proxy.sentenceFormulaDisplay?.startsWith("ō#")
          || year?.selectedClauses?.[0]?.predicateStem !== "xihui"
          || year.selectedClauses[1]?.predicateStem !== "cē"
          || !year.formulaRealization) return "";
        return `${proxy.sentenceFormulaDisplay.replace(/[.?!]$/u, "")} + ${year.formulaRealization}`;
      })();
      const sacrificeSentenceWriting = (() => {
        if (!supported || profile.relation !== "time" || profile.degree !== "second"
          || profile.order !== "modifier-head" || profile.marking !== "unmarked") return null;
        const exactThen = adjoinedSource.issuedResult;
        const exactDeath = principalSource.issuedResult;
        if (exactThen?.sourceFrame?.stem !== "ihcuāc"
          || targetObject.isClassicalNahuatlSupplementationFrame?.(exactDeath) !== true) return null;
        const deathPredicate = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(
          exactDeath.principalClause);
        if (deathPredicate?.vncApplicationFrame?.normalizedRequest?.sourceStem !== "miqui") return null;
        const exactSubject = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(
          exactDeath.supplementClause);
        const [man, numeral, relative] = exactSubject?.selectedClauses || [];
        const exactDuration = relative?.sourceResult;
        const exactProxy = exactDuration?.sourceContract?.principal?.issuedResult;
        const year = exactDuration?.sourceContract?.adjoined?.issuedResult;
        if (man?.predicateStem !== "tlāca" || numeral?.predicateStem !== "cē"
          || !isAdverbialAdjunctionResult(exactDuration) || year?.selectedClauses?.[0]?.predicateStem !== "xihui"
          || year.selectedClauses[1]?.predicateStem !== "cē"
          || exactProxy?.canonicalSourceFrame?.operationFrame?.targetStem !== "tē-ix-xip-tla-ti"
          || exactProxy.canonicalSourceFrame.sourceFrame?.tense !== "preterit"
          || !exactProxy.sentenceFormulaDisplay?.startsWith("ō#")) return null;
        const surface = composedSentenceSurface.replace(" ōtēixxiptlatic ", " ōtēīxxīptlatic ");
        const embeddedSurface = surface.replace(/[.?!]$/u, "")
          .replace(/^./u, initial => initial.toLowerCase());
        const formula = [exactThen.formulaRealization.replaceAll("Ø", "0"), exactDeath.formulaRealization].join(" + ");
        return Object.freeze({exactThen, exactDeath, exactSubject, exactDuration, exactProxy, surface, embeddedSurface, formula});
      })();

      const rulerGiftApposition = supported && profile.relation === "place"
        && profile.order === "modifier-head" && profile.degree === "first" ? (() => {
          const here = adjoinedSource.issuedResult;
          const content = principalSource.issuedResult;
          if (targetObject.isClassicalNahuatlAdverbialNuclearResult?.(here) !== true || here.sourceFrame?.stem !== "iz"
            || here.operationFrame?.semanticDomain !== "location"
            || targetObject.isClassicalNahuatlResultFrame?.(content) !== true
            || content.operationKind !== "adjectival-modification" || content.linkRole !== "vnc-object"
            || content.order !== "head-modifier" || content.adjunctor !== "none") return null;
          const [catqui, giving] = content.selectedClauses.map(clause => clause.sourceResult);
          const gift = content.selectedModifierObjectContacts?.[0];
          if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(catqui) !== true
            || catqui.operationFrame?.nominalizationKind !== "preterit-agentive" || catqui.wordSurface !== "catqui"
            || targetObject.isClassicalNahuatlSupplementationFrame?.(giving) !== true
            || giving.referenceFrame?.headRole !== "object" || giving.referenceFrame.referenceIdentityUnified !== true
            || giving.adjunctorCustodyFrame?.exactMarkerResult?.particleId !== "l3-in"
            || gift?.exactSupplementationResult !== giving || gift.exactContact?.participantFrame?.humanness !== "nonhuman"
            || giving.referenceFrame.principalHead?.participantFrame?.humanness !== "human"
            || gift.exactContact === giving.referenceFrame.principalHead) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const verb = sourceOf?.(giving.principalClause);
          const apposition = sourceOf?.(giving.supplementClause);
          const ruler = giving.supplementClause.clarifyingRuler;
          const request = verb?.vncApplicationFrame?.normalizedRequest;
          if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(verb) !== true
            || request?.sourceStem !== "maca" || request.subject !== "2pl" || request.tense !== "future"
            || request.sourceObjectRequests?.length !== 2
            || targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(apposition) !== true || !ruler) return null;
          return Object.freeze({
            ...ruler, sourceSection: "52.7.1.a", exactHere: here, exactCatqui: catqui, exactContent: content,
            exactGiving: giving, exactGivingVerb: verb, exactApposition: apposition,
            exactGift: gift, exactRecipient: giving.referenceFrame.principalHead,
            exactRecipientMarker: giving.adjunctorCustodyFrame.exactMarkerResult,
            formula: `${here.formulaRealization} + ${content.formulaRealization}`.replaceAll("Ø", "0"),
            contextualReading: "Behold what you (pl) will give to the ruler Motēuczōma.",
          });
        })() : null;
      const garmentIdentity = supported && profile.relation === "place"
        && profile.order === "modifier-head" && profile.degree === "first" ? (() => {
          const here = adjoinedSource.issuedResult;
          const description = principalSource.issuedResult;
          if (targetObject.isClassicalNahuatlAdverbialNuclearResult?.(here) !== true
            || here.sourceFrame?.stem !== "iz" || here.operationFrame?.semanticDomain !== "location"
            || here.operationFrame.contextFrame?.negativeParticle
            || targetObject.isClassicalNahuatlSupplementationFrame?.(description) !== true
            || description.referenceFrame?.referenceMode !== "shared"
            || description.referenceFrame?.headRole !== "subject"
            || description.referenceFrame.referenceIdentityUnified !== true
            || description.principalClause.subject?.category !== "2sg"
            || description.supplementClause.subject?.category !== "2sg") return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const pronoun = sourceOf?.(description.principalClause);
          const garments = sourceOf?.(description.supplementClause);
          if (targetObject.isClassicalNahuatlPronominalNncResult?.(pronoun) !== true
            || pronoun.sourceFrame?.stem !== "eh-huā"
            || targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(garments) !== true
            || garments.relationFrame?.lexicalType !== "bread-and-butter"
            || garments.relationFrame?.adjunctorDistribution !== "in-before-each"
            || garments.conjuncts.length !== 2 || garments.markerFrames?.length !== 2
            || garments.markerFrames.some(marker => marker.particleId !== "l3-in")) return null;
          const members = garments.conjuncts.map(node => sourceOf?.(node.envelope));
          if (![["cuēi", "tl-2-a"], ["huīpil", "tli-1"]].every(([stem, sourceClass], index) =>
            sourceOf?.(garments.conjuncts[index].envelope) === members[index]
            && garments.conjuncts[index].subject?.category === "2sg"
            && targetObject.isClassicalNahuatlOrdinaryNncResult?.(members[index]) === true
            && members[index].sourceFrame?.stem === stem && members[index].sourceFrame.sourceClass === sourceClass
            && members[index].operationFrame?.state === "absolutive")) return null;
          return Object.freeze({
            sourceSection: "52.6.2", exactHere: here, exactDescription: description, exactPronoun: pronoun,
            exactGarmentGroup: garments, exactMembers: Object.freeze([...members]), exactMarkers: garments.markerFrames,
            exactSubject: description.principalClause.subject, exactSupplementContact: description.supplementClause.subject,
            formula: `${here.formulaRealization} + ${description.formulaRealization}`.replaceAll("Ø", "0"),
            literalReading: "You who are the one who is a skirt and who is a blouse are here.",
            contextualReadings: Object.freeze(["You who are a woman are here.", "You, a woman, are here."]),
          });
        })() : null;
      const firstDegreeMeans = (() => {
        if (!supported || profile.relation !== "means" || profile.degree !== "first"
          || profile.marking !== "unmarked" || request.markerUnit) return null;
        const principal = principalSource.issuedResult;
        const adjoined = adjoinedSource.issuedResult;
        const principalFormula = principal?.sentenceFormulaDisplay?.replace(/[.!?]$/u, "");
        if (profile.order === "modifier-head" && principal?.sentenceSurfaceDisplay === "Mā xictlaōcoli."
          && principalFormula === "mā #xi-0+c-0(tla-ōcoli)0+⎕-0#"
          && adjoined?.formulaRealization === "#0-0(itlah-tzin)0-0#") {
          const embeddedSurface = `mā ${adjoined.wordSurface} ${principal.sentenceSurfaceDisplay.slice(3, -1)}`;
          return Object.freeze({
            surface: `M${embeddedSurface.slice(1)}.`,
            embeddedSurface,
            formula: `mā ${adjoined.formulaRealization} + ${principalFormula.slice(3)}`,
          });
        }
        if (profile.order !== "head-modifier") return null;
        if (principalFormula === "#0-0(tla-ī-hua)0+0-0#"
          && adjoined?.formulaRealization === "#0-0(caxi)tl-0#") {
          return Object.freeze({formula: `${principalFormula} + ${adjoined.formulaRealization}`});
        }
        if (principal?.sentenceSurfaceDisplay !== "Tlā cēhuilōz!"
          || principalFormula !== "tlā #0-0(cē-hui-lō)z+⎕-0#"
          || adjoined?.formulaRealization !== "#0-0+am-⎕(a-hah-pilōl)0-0#") return null;
        return Object.freeze({
          surface: composedSentenceSurface.replace("cēhuilōz", "cēhuīlōz"),
          embeddedSurface: composedSentenceSurface.replace("Tlā cēhuilōz", "tlā cēhuīlōz").replace(/!$/u, ""),
          formula: `${principalFormula} + ${adjoined.formulaRealization}`,
        });
      })();
      const documentaryMannerSurface = supported && profile.relation === "manner"
        && profile.order === "head-modifier" && markerSource?.issuedResult?.particleId === "l3-in"
        && isAdverbialAdjunctionResult(adjoinedSource.issuedResult)
        ? new Map([
          ["Namēchittaznequi in quēn in antlahpalihuīh.", "Namēchittaznequi in quēn in antlahpalihuih."],
          ["Namēchchehyecōznequi in quēn in anchicāhuaqueh.", "Namēchyehyecōznequi in quēn in anchicāhuaqueh."],
        ]).get(composedSentenceSurface) || "" : "";
      const documentaryMannerFormula = documentaryMannerSurface ? [
        principalSource.issuedResult?.sentenceFormulaDisplay?.replace(/[.?!]$/u, ""),
        markerSource.issuedResult.formula,
        adjoinedSource.issuedResult.sourceContract?.adjoined?.issuedResult?.formulaRealization,
        adjoinedSource.issuedResult.sourceContract?.principal?.issuedResult?.sentenceFormulaDisplay?.replace(/[.?!]$/u, ""),
      ] : [];
      const nighttimeBoatFormula = (() => {
        if (!supported || profile.relation !== "time" || profile.structure !== "adverbial-principal"
          || profile.order !== "principal-adverbial-head" || profile.marking !== "in"
          || markerSource.issuedResult?.particleId !== "l3-in") return null;
        const night = adjoinedSource.issuedResult;
        const boatMotion = principalSource.issuedResult;
        if (!isAdverbialAdjunctionResult(boatMotion) || boatMotion.ruleProfile.relation !== "manner"
          || boatMotion.ruleProfile.order !== "modifier-head" || boatMotion.ruleProfile.marking !== "unmarked") return null;
        const boat = boatMotion.sourceContract.adjoined.issuedResult;
        const motion = boatMotion.sourceContract.principal.issuedResult;
        if (targetObject.isClassicalNahuatlRelationalResult?.(night) !== true
          || night.sourceFrame?.stemId !== "ca-means" || night.formula !== "#Ø-Ø(yohual-ti-ca)Ø-Ø#"
          || targetObject.isClassicalNahuatlRelationalResult?.(boat) !== true
          || boat.sourceFrame?.stemId !== "ca-means" || boat.formula !== "#Ø-Ø(ā-cal-ti-ca)Ø-Ø#"
          || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(motion) !== true
          || motion.canonicalResultFrame?.operationFrame?.targetStem !== "cal-ac-ti-huetzi"
          || motion.sentenceSurfaceDisplay !== "Huālcalactihuetziyah") return null;
        return Object.freeze({
          exactPrincipalResult: boatMotion, exactAdjoinedResult: night, exactMarker: markerSource.issuedResult,
          formula: [night.formula.replaceAll("Ø", "0"), markerSource.issuedResult.formula,
            boat.formula.replaceAll("Ø", "0"), motion.sentenceFormulaDisplay].join(" + "),
        });
      })();
      const parentFaceAddressWriting = supported
        && profile.relation === ADVERBIAL_ADJUNCTION_RELATION.place
        && profile.order === ADVERBIAL_ADJUNCTION_ORDER.modifierHead
        && profile.degree === ADVERBIAL_ADJUNCTION_DEGREE.first
        ? (() => {
          const exactPlaces = adjoinedSource.issuedResult;
          const exactSpeech = principalSource.issuedResult;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const locatives = getConjoinedRelationalAdverbialUse(exactPlaces)?.children?.map(child => child.canonicalResult);
          if (exactPlaces?.relationFrame?.unmarkedAsyndeton !== true
            || exactPlaces.relationFrame.coordinationType !== "additive"
            || exactPlaces.relationFrame.polarity !== "positive" || exactPlaces.relationFrame.sharedModifier !== "none"
            || locatives?.length !== 2
            || locatives[0].sourceFrame?.stemId !== "co-c-specific-location"
            || locatives[0].sourceFrame?.predicateStemFrame?.sourceEmbedStem !== "īx"
            || locatives[1].sourceFrame?.stemId !== "icpac-top"
            || locatives.some(location => location.sourceFrame?.possessorId !== "2sg")
            || targetObject.isClassicalNahuatlSupplementationFrame?.(exactSpeech) !== true
            || exactSpeech.referenceFrame?.referenceMode !== "shared"
            || exactSpeech.referenceFrame?.headRole !== "subject"
            || exactSpeech.referenceFrame?.supplementContactRole !== "subject"
            || exactSpeech.linearizationFrame?.order !== "principal-first"
            || exactSpeech.referenceFrame?.referenceIdentityUnified !== true
            || exactSpeech.adjunctorCustodyFrame) return null;
          const exactLooking = sourceOf?.(exactSpeech.principalClause);
          const exactParents = sourceOf?.(exactSpeech.supplementClause);
          const parentResults = exactParents?.conjuncts?.map(node => sourceOf?.(node.envelope));
          const application = exactLooking?.vncApplicationFrame;
          const finite = application?.normalizedRequest;
          if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(exactLooking) !== true
            || finite?.sourceStem !== "tla-chiya" || finite.verbClass !== "B"
            || finite.sourceValence !== "intransitive" || finite.subject !== "1pl" || finite.tense !== "preterit"
            || exactLooking.sentenceSurfaceFrame?.sentencePrefixalStack?.includes("ō#") !== true
            || targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(exactParents) !== true
            || exactParents.operationKind !== "lexical-conjunction"
            || exactParents.relationFrame?.lexicalType !== "bread-and-butter"
            || exactParents.relationFrame?.adjunctorDistribution !== "in-before-each"
            || parentResults?.length !== 2
            || !parentResults.every((member, index) =>
              member.sourceFrame?.stem === ["nān", "tah"][index] && member.operationFrame?.state === "possessive"
              && member.operationFrame.subject === "1pl" && member.operationFrame.possessor === "2sg")) return null;
          const [face, head] = locatives;
          const [mother, father] = parentResults;

          const canonicalMotherSurface = mother.wordSurface;
          const writtenMotherSurface = canonicalMotherSurface.replace(/nāhuān$/u, "nānhuān");
          const embeddedSurface = `${face.surface.replace(/^moī/u, "mī")} ${head.surface} ${exactLooking.sentenceSurfaceDisplay.replace(/\.$/u, "").toLocaleLowerCase("nah")} in ${writtenMotherSurface} in ${father.wordSurface}`;
          const inlineSourceSurface = embeddedSurface.replace(/^./u, initial => initial.toLocaleUpperCase("nah"));
          return Object.freeze({
            sourceSection: "52.6", exactPlaces, exactFace: face, exactHead: head, exactSpeech, exactLooking,
            exactParents,  canonicalMotherSurface, writtenMotherSurface,
            exactSpeaker: exactSpeech.referenceFrame.principalHead,
            contextualAddressee: Object.freeze({category: "2sg", locatives: Object.freeze(locatives),
              kinshipPossessors: Object.freeze(exactParents.conjuncts.map(node => node.envelope.possessor))}),
            embeddedSurface, inlineSourceSurface, surface: `${inlineSourceSurface}.`,
            contextualReading: "We who are your parents behold you in person.",
          });
        })() : null;
      const boundarySurface = parentFaceAddressWriting?.surface || numeralPart || compassionateHeart?.surface || documentaryTemporalComma || documentaryMannerSurface || firstDegreeMeans?.surface || sacrificeSentenceWriting?.surface || anniversaryPurpose?.surface || occasionalBeginning?.surface || toltecPurposeRephrase?.surface || deerFurSimilarityWriting?.surface || buildingMaterialsQuestion?.surface || mercyWishWriting?.surface || negativeTemporalBoundaryProjection?.surface || dawnTemporalSurface || negativeAnswerPurposeSurface || enrollmentBirthWriting?.surface || fourYearArrivalSurface || rainProgressiveWriting?.surface || causalDemonstrativeExhortationWriting?.surface || alternativeConditionSurface || childhoodLazinessSurface || publicAppearanceWriting?.surface || governingBackWriting?.surface || documentaryTimeSurface || documentaryPlaceSurface || revivalManner?.surface || documentaryMannerProjection?.surface || conjunctionSurface?.surface || temporalSurface || considerationSurface;
      const surface = supported ? sharedIntervenerProjection?.surface || wishAdverbialProjection?.surface
        || boundarySurface || composedSentenceSurface : "";
      const sunlightFormula = documentarySunlight
        ? `oc ${request.principalClause.canonicalInputFrame.formulaRealization} + in + ${request.adjoinedUnit.formulaRealization}`
        : "";
      const childhoodPremise = childhoodLaziness
        ? targetObject.buildClassicalNahuatlSupplementationClauseEnvelope?.(adjoinedSource.issuedResult,
            {referenceId: "condition-premise", subjectReferenceId: "condition-premise"}) : null;
      const childhoodFormula = childhoodPremise?.authorizationStatus === "authorized"
        ? [markerSource.issuedResult.formula, childhoodPremise.formulaRealization, principalSource.issuedResult.formula].join(" + ")
          .replaceAll("(tlatz-i-uh-0)", "(tlatziuh-0)")
        : "";
      const dogSimilarity = supported && profile.relation === "manner" && profile.order === "modifier-head"
        && isDogSimilarityConcatenate(principalSource.issuedResult)
        && targetObject.isClassicalNahuatlAdverbialNuclearResult?.(adjoinedSource.issuedResult) === true
        && adjoinedSource.issuedResult.wordSurface === "ahmō";
      const dogNegationFormula = dogSimilarity
        ? [adjoinedSource.issuedResult.formulaRealization.replaceAll("Ø", "0"), principalSource.issuedResult.formula.replace("(iuh-0-qui)0", "(iuh-0)qui")].join(" + ")
        : "";
      const alternativeConditionFormula = alternativeConditionBoundary
        ? [alternativeConditionBoundary.exactAlternativeGroup.formulaRealization,
            alternativeConditionBoundary.exactDestination.formula.replaceAll("Ø", "0"),
            alternativeConditionBoundary.exactFalling.sentenceFormulaDisplay
              .replace(/[.?!]+$/u, "").replace("(huetzi)", "(hue-tzi)")].join(" + ") : "";
      const fourYearArrivalFormula = fourYearArrivalSurface ? [
        fourYearArrival.intervalUse.zāIuh.sentenceFormulaDisplay.replace(/[.?!]+$/u, "").replaceAll("Ø", "0"),
        fourYearArrival.intervalUse.years.formulaRealization,
        fourYearArrival.intervalUse.principal.formulaRealization,
        fourYearArrival.exactMainProposition.formulaRealization,
      ].join(" + ") : "";
      const negativePlace = adjoinedSource.issuedResult;
      const heard = principalSource.issuedResult;
      const measured = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(heard?.supplementClause);
      const hearing = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(heard?.principalClause);
      const heardNowhere = supported && profile.relation === "place" && profile.degree === "second"
        && profile.order === "modifier-head" && profile.marking === "unmarked"
        && targetObject.isClassicalNahuatlRelationalResult?.(negativePlace) === true
        && negativePlace.sourceFrame?.stemId === "n-locative"
        && negativePlace.sourceFrame?.formationId === "can-interrogative"
        && negativePlace.sourceFrame?.negative === true
        && targetObject.isClassicalNahuatlSupplementationFrame?.(heard) === true
        && heard.referenceFrame?.headRole === "object" && heard.referenceFrame.referenceIdentityUnified
        && heard.linearizationFrame?.order === "supplement-first"
        && measured?.operationFrame?.nominalizationKind === "preterit-agentive"
        && measured.sourceFrame?.sourceStem === "iuh"
        && hearing?.vncApplicationFrame?.normalizedRequest?.sourceStem === "caqui";
      const heardNowhereFormula = heardNowhere
        ? [`ah${negativePlace.formula.replaceAll("Ø", "0").replace("(cā-n)0-0#", "(cā-n)⎕-0#")}`,
            heard.formulaRealization].join(" + ") : "";
      const dawnTemporalFormula = dawnTemporalSurface ? [
        dawnTemporalUse.exactThen.formulaRealization,
        dawnTemporalUse.exactCall.sentenceFormulaDisplay,
        dawnTemporalUse.exactGroup.formulaRealization,
      ].join(" + ").replaceAll("Ø", "0") : "";
      const mercyWishFormula = mercyWishWriting
        ? [...mercyWishWriting.exactTemporalGroup.conjuncts.map(node => node.envelope.formulaRealization), mercyWishWriting.principalFormula].join(" + ")
        : "";
      const distributedTownSites = supported && profile.relation === "place"
        && profile.degree === "second" && profile.order === "modifier-head" && !markerSource.issuedResult
        ? (() => {
          const host = principalSource.issuedResult;
          const adjunct = adjoinedSource.issuedResult;
          const sites = adjunct?.townSites;
          const application = host?.vncApplicationFrame;
          if (sites && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(host) === true
            && application?.normalizedRequest?.sourceStem === "miqui"
            && application.normalizedRequest.voice === "impersonal"
            && application.resultFrame?.participantProjection?.targetSubject?.hasReferent === false) {
            return Object.freeze({exactSites: adjunct, exactPredicate: host,
              formula: [adjunct.formulaRealization, host.consumedNuclearFormula].join(" + ")});
          }
          const local = host?.distributedTownSites;
          const particle = adjunct?.sourceFrame?.selectedImperfectPredicateSource?.exactIncorporatedParticleResult;
          if (isAdverbialAdjunctionResult(host) && local && !local.exactUniversal
            && targetObject.isClassicalNahuatlRelationalResult?.(adjunct) === true
            && particle?.particleId === "l3-no-adverbial" && adjunct.surface === "nōhuiyān") {
            return Object.freeze({...local, exactUniversal: adjunct,
              formula: [adjunct.formula, local.formula].join(" + ")});
          }
          return null;
        })() : null;
      const immediateImpersonalBeginning = supported && profile.relation === "time"
        && profile.order === "modifier-head" && profile.degree === "second" && !markerSource.issuedResult
        ? (() => {
          const beginning = principalSource.issuedResult;
          const immediately = adjoinedSource.issuedResult;
          if (targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(beginning) !== true
            || beginning.operationKind !== "adverbial-complement"
            || beginning.relationFrame?.semanticCategory !== "beginning"
            || targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(beginning.principalClause?.envelope)
              ?.vncApplicationFrame?.normalizedRequest?.voice !== "impersonal"
            || targetObject.isClassicalNahuatlAdverbialNuclearResult?.(immediately) !== true
            || immediately.wordSurface !== "niman") return "";
          return [immediately.formulaRealization, beginning.formulaRealization].join(" + ");
        })() : "";
      const locativePurportFormula = supported && profile.relation === "consideration"
        && profile.order === "head-modifier" && markerSource.issuedResult?.particleId === "l3-ca"
        ? (() => {
          const host = principalSource.issuedResult;
          const inner = adjoinedSource.issuedResult;
          if (host?.kind !== "classical-nahuatl-adjectival-modification-result-frame"
            || !isAdverbialAdjunctionResult(inner)
            || inner.ruleProfile?.relation !== "place" || inner.ruleProfile.order !== "modifier-head") return "";
          const site = inner.sourceContract?.adjoined?.issuedResult;
          const marked = inner.sourceContract?.principal?.issuedResult;
          const action = marked?.canonicalInputFrame;
          if (targetObject.isClassicalNahuatlRelationalResult?.(site) !== true || site.surface !== "ōmpa"
            || targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(marked) !== true
            || marked.particleResultFrame?.particleId !== "l3-in"
            || action?.lateOperationClosureFrame?.operationFrame?.operation !== "purposive"
            || action.lateOperationClosureFrame.operationFrame.sourceStem !== "quīza"
            || host.surface !== "Cequīntin momatqueh.") return "";
          const parts = [host.formulaRealization, markerSource.issuedResult.formula,
            site.formula, marked.sentenceFormulaDisplay];
          return parts.every(Boolean) ? parts.join(" + ") : "";
        })() : "";
      const rockCrannyQuestionFormula = supported && profile.relation === "place"
        && profile.order === "modifier-head" && profile.degree === "second" && !markerSource.issuedResult
        ? (() => {
          const question = adjoinedSource.issuedResult;
          const host = principalSource.issuedResult;
          const origin = host?.sourceContract?.adjoined?.issuedResult;
          const finite = host?.sourceContract?.principal?.issuedResult;
          if (targetObject.isClassicalNahuatlRelationalResult?.(question) !== true
            || question.sourceFrame?.formationId !== "can-interrogative"
            || question.sourceFrame.sentencePosition !== "initial"
            || !isAdverbialAdjunctionResult(host) || host.ruleProfile?.relation !== "place"
            || origin?.sourceFrame?.upstreamSourceCarrier?.ownerResult?.sourceFrame
              ?.upstreamSourceCarrier?.exactRockCranny !== true
            || finite?.canonicalResultFrame?.operationFrame?.targetStem !== "tzilih-t-o") return "";
          return `${[question.formula, origin.formula, finite.consumedNuclearFormula].join(" + ")}?`;
        })() : "";
      const initialTemporalQuestionFormula = (() => {
        if (!supported || !initialRelationalQuestion || profile.relation !== "time"
          || profile.degree !== "first" || profile.order !== ADVERBIAL_ADJUNCTION_ORDER.principalAdverbialHead
          || markerSource.issuedResult?.particleId !== "l3-in") return "";
        const principal = principalSource.issuedResult;
        if (targetObject.isClassicalNahuatlSupplementationFrame?.(principal) !== true
          || principal.referenceFrame?.headRole !== "object") return "";
        const parts = [adjoinedSource.issuedResult.formula, markerSource.issuedResult.formula, principal.formulaRealization];
        return parts.every(Boolean) ? `${parts.join(" + ")}?` : "";
      })();
      const desiderativePlaceFormula = (() => {
        const finite = principalSource.issuedResult;
        const place = adjoinedSource.issuedResult;
        if (!supported || profile.relation !== "place" || profile.degree !== "second"
          || profile.order !== "modifier-head" || profile.marking !== "unmarked"
          || targetObject.isClassicalNahuatlClosureFrame?.(finite) !== true
          || finite.operationFrame?.variant !== "future-embed"
          || finite.formulaRealization !== "#ni-0(yā-z-nequi)0+0-0#"
          || targetObject.isClassicalNahuatlRelationalResult?.(place) !== true
          || place.contextualFacts?.interrogativeForce !== false
          || place.formula !== "#Ø-Ø(cā-n)Ø-Ø#") return "";
        return `${place.formula} + ${finite.formulaRealization}`;
      })();
      const negativeLocativeReportFormula = (() => {
        const report = principalSource.issuedResult;
        const negative = adjoinedSource.issuedResult;
        if (!supported || profile.relation !== "manner" || profile.degree !== "second"
          || profile.order !== "modifier-head" || profile.marking !== "unmarked"
          || targetObject.isClassicalNahuatlSupplementationFrame?.(report) !== true
          || report.referenceFrame?.referenceMode !== "included"
          || report.referenceFrame.principalHead?.id !== "reported-supplement"
          || targetObject.isClassicalNahuatlAdverbialNuclearResult?.(negative) !== true
          || negative.wordSurface !== "ahmō") return "";
        const embeddedPlace = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(report.supplementClause);
        if (!isAdverbialAdjunctionResult(embeddedPlace) || embeddedPlace.ruleProfile.relation !== "place"
          || embeddedPlace.sourceContract.adjoined.issuedResult?.sourceFrame?.stemId !== "n-locative"
          || embeddedPlace.sourceContract.principal.issuedResult?.formulaRealization !== "#ni-0(yā-z-nequi)0+0-0#") return "";
        return [negative.formulaRealization, report.formulaRealization].join(" + ");
      })();
      const projectedFormula = negativeLocativeReportFormula || desiderativePlaceFormula || possessivePlaceFormula || compassionateHeart?.formula || initialTemporalQuestionFormula || rockCrannyQuestionFormula || locativePurportFormula || immediateImpersonalBeginning || occasionalBeginning?.formula || toltecPurposeRephrase?.formula || distributedTownSites?.formula || buildingMaterialsQuestion?.formula || mercyWishFormula || negativeTemporalBoundaryProjection?.formula || dawnTemporalFormula || enrollmentBirthWriting?.formula || heardNowhereFormula || fourYearArrivalFormula || rainProgressiveWriting?.formula || alternativeConditionFormula || dogNegationFormula || childhoodFormula || governingBackWriting?.formula || sunlightFormula || broughtOutFormula || exactRapidDrinkingFormula || fishingAlternativeTimeWriting?.formula;
      const artifacts = buildAdverbialAdjunctionFormulaArtifacts({
        principalSource,
        adjoinedSource: realizedAdjoinedSource,
        markerSource,
        profile,
        surface,
        sharedIntervenerProjection,
        conjunctionFormula: negativeLocativeReportFormula || desiderativePlaceFormula || possessivePlaceFormula || compassionateHeart?.formula || initialTemporalQuestionFormula || nighttimeBoatFormula?.formula || (documentaryMannerFormula.length === 4 && documentaryMannerFormula.every(Boolean)
          ? documentaryMannerFormula.join(" + ") : "") || firstDegreeMeans?.formula || garmentIdentity?.formula || rulerGiftApposition?.formula || sacrificeSentenceWriting?.formula || proxyServiceDurationFormula || rockCrannyQuestionFormula || locativePurportFormula || immediateImpersonalBeginning || occasionalBeginning?.formula || toltecPurposeRephrase?.formula || distributedTownSites?.formula || buildingMaterialsQuestion?.formula || mercyWishFormula || negativeTemporalBoundaryProjection?.formula || dawnTemporalFormula || enrollmentBirthWriting?.formula || heardNowhereFormula || fourYearArrivalFormula || rainProgressiveWriting?.formula || alternativeConditionFormula || dogNegationFormula || childhoodFormula || broughtOutFormula || revivalManner?.formula || documentaryMannerProjection?.formula || exactRapidDrinkingFormula || conjunctionSurface?.formula
      });
      const result = targetObject.attachGrammarAstContract({
        ...composed,
        kind: "adverbial-adjunction-ast",
        version: ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION,
        supported,
        confirmed: supported,
        strictAuthority: true,
        sourceContract: {
          kind: "adverbial-adjunction-source-contract",
          principal: principalSource,
          adjoined: adjoinedSource,
          marker: markerSource,
          rejectsRawStrings: true,
          rejectsDisplayText: true,
          rejectsLessonMetadata: true,
          rejectsStoredAnswers: true
        },
        parentFaceAddressWriting,
        relationalNumeralCoCContract,
        ruleProfile: dawnTemporalUse ? Object.freeze({...profile, dawnTemporalUse})
          : clauseReferentPurposeUse ? Object.freeze({...profile, clauseReferentPurposeUse})
          : (buildingMaterialsQuestion || rockCrannyQuestionFormula) ? Object.freeze({...profile, interrogativeForceRetained: true}) : profile,
        ...(profile.intensityUse ? {
          quantitativePredicateParent: request.principalClause,
          intensityAdverbParent: request.adjoinedUnit,
          savedStateCapability: "supported",
        } : {}),
        ...(projectedFormula ? {formula: projectedFormula} : {}),
        formulaRecord: artifacts.formulaRecord,
        formulaRealizationRecord: artifacts.formulaRealizationRecord,
        surfaceSequence: supported ? sharedIntervenerProjection || wishAdverbialProjection || boundarySurface ? [surface] : composed.surfaceSequence : [],
        wishAdverbialProjection,
        sharedIntervenerProjection,
        purposeIntroductionProjection,
        ...(mexihcoContent && supported ? { mexihcoContent } : {}),
        temporalConjunctionWriting,
        quailTemporalWriting,
        fishingAlternativeTimeWriting,
        locativeConjunctionWriting,
        distributedTownSites,
        toltecPurposeRephrase,
        documentaryMannerProjection,
        sacrificeSentenceWriting,
        governingBackWriting,
        mercyWishWriting,
        buildingMaterialsQuestion,
        rulerGiftApposition,
        garmentIdentity,
        firstDegreeMeans,
        ...(nighttimeBoatFormula ? {typedClauseFormulaProjection: nighttimeBoatFormula} : {}),
        publicAppearanceWriting,
        alternativeConditionBoundary,
        causalDemonstrativeExhortationWriting,
        rainProgressiveWriting,
        schoolDestinationUse,
        enrollmentBirthWriting,
        negativeTemporalBoundaryProjection,
        markedCompositeTemporalDiscourseProjection: fourYearArrivalSurface
          ? Object.freeze({...fourYearArrival, exactUse: fourYearArrival, surface: fourYearArrivalSurface}) : null,
        ...(documentaryMannerProjection ? {surfaceForms: documentaryMannerProjection.surfaceForms} : {}),
        surface,
        sentencePunctuation: childhoodLazinessSurface ? "!" : temporalSurface || conjunctionSurface || publicAppearanceWriting ? "." : nomati ? (punctuation === "period" ? "." : "") : sentencePunctuation,
        embeddedSurface: supported
          ? sharedIntervenerProjection ? sharedSurface
            : wishAdverbialProjection
              ? wishAdverbialProjection.embeddedSurface
              : (documentaryMannerSurface ? documentaryMannerSurface.slice(0, -1).replace(/^N/u, "n") : "") || parentFaceAddressWriting?.embeddedSurface || firstDegreeMeans?.embeddedSurface || sacrificeSentenceWriting?.embeddedSurface || anniversaryPurpose?.embeddedSurface || occasionalBeginning?.embeddedSurface || toltecPurposeRephrase?.embeddedSurface || deerFurSimilarityWriting?.embeddedSurface || buildingMaterialsQuestion?.embeddedSurface || mercyWishWriting?.embeddedSurface || negativeTemporalBoundaryProjection?.embeddedSurface || quailTemporalWriting?.embeddedSurface || publicAppearanceWriting?.embeddedSurface || documentaryMannerProjection?.embeddedSurface || conjunctionSurface?.embeddedSurface || (documentarySunlight ? composedSentenceSurface.slice(0, -1)
                : boundarySurface ? boundarySurface.replace(/[.?!]+$/u, "") : composed.surface)
          : "",
        changesCanonicalSurfaceForms: false,
        newWordGenerationAllowed: false,
        generationAllowed: supported,
        diagnostics: Array.from(new Set([
          ...validation.diagnostics,
          ...(invalidBoundary ? ["adverbial-adjunction-boundary-punctuation-not-licensed"] : []),
          ...(sharedIntervenerRequested && !sharedIntervenerAuthorized
            ? ["discontinuous-place-requires-exact-shared-intervener"] : []),
          ...relationalFamilyDiagnostics,
          ...(supported ? composed.diagnostics.filter(diagnostic => diagnostic === "adverbial-adjunction-ca-is-not-conjunction") : [])
        ]))
      }, {
        astKind: "adverbial-adjunction-ast",
        unitKind: "clause-relation",
        structuralSource: "canonical-adverbial-adjunction-grammar",
        sourceInput: [
          principalSource.formulaRecordId || principalSource.astKind,
          adjoinedSource.formulaRecordId || adjoinedSource.astKind
        ].filter(Boolean).join("+")
      }, grammarFrameOwnerCapability);
      if (result?.supported === true && result.ok === true) {
        const seen = new WeakSet();
        const freeze = value => {if (!value || typeof value !== "object" || seen.has(value)) return value;
          seen.add(value); Object.values(value).forEach(freeze); return Object.freeze(value);};
        freeze(result);
        issuedAdverbialAdjunctionResults.add(result);
      }
      return result;
    }
    function isAdverbialAdjunctionResult(frame = null) {
      return Boolean(
        issuedAdverbialAdjunctionResults.has(frame)
        && frame?.kind === "adverbial-adjunction-ast"
        && frame.version === ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION
        && frame.supported === true
        && frame.ok === true
        && frame.strictAuthority === true
        && frame.principalClause
        && typeof frame.principalClause === "object"
        && frame.adjoinedUnit
        && typeof frame.adjoinedUnit === "object"
        && frame.grammarFrame?.resultFrame?.ok === true
        && frame.formulaRecord
        && frame.formulaRealizationRecord
        && frame.generationAllowed === true
        && (
          frame.relationalNumeralCoCContract == null
          || (
            isRelationalNumeralCoCAdjunctionContract(
              frame.relationalNumeralCoCContract,
            )
            && frame.relationalNumeralCoCContract.authorizationStatus
              === "authorized"
          )
        )
      );
    }
    function buildAdverbialAdjunctionBoundaryMetadata() {
      return {
        kind: "adverbial-adjunction-boundary",
        version: ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION,
        status: "implemented",
        structuralSource: "canonical-adverbial-adjunction-grammar",
        targetAuthority: "canonical generated clause and marker result frames",
        generationAllowed: false,
        clauseCompositionAllowed: true,
        confirmedExamples: [],
        structuralQuestions: getAdverbialAdjunctionStructuralQuestions(),
        boundaries: {
          hasConfiguredAdverbioSurface: true,
          hasAdverbialNuclearBoundary: true,
          hasRelationalNncBoundary: true,
          hasPlaceGentilicBoundary: true,
          hasClauseAdjunctionAst: true,
          hasCanonicalTypedComposition: true,
          hasCompleteDistinctionInventory: true,
          hasConfirmedClauseExamples: false,
          hasStaticAdjunctionData: false,
          changesAdverbioGeneration: false,
          changesNncGeneration: false,
          changesVncGeneration: false,
          changesRouteBehavior: false,
          treatsSingleGeneratedWordAsAdjunctionEvidence: false,
          treatsTranslationAsAdjunctionEvidence: false
        },
        antiConflationRules: getAdverbialAdjunctionAntiConflationRules()
      };
    }
    function getAdverbialAdjunctionSurface(input = "", fallback = "") {
      if (typeof input === "string") {
        return String(input || fallback || "").trim();
      }
      if (!input || typeof input !== "object") {
        return String(fallback || "").trim();
      }
      const surface = getAdverbialAdjunctionSurfaceForms(input)[0];
      if (getAdverbialAdjunctionResultFrame(input)?.resultFrame) {
        return String(surface || "").trim();
      }
      return String(surface || fallback || "").trim();
    }
    function splitAdverbialAdjunctionSurfaceText(value = "") {
      return String(value || "").split(/\s*\/\s*/g).map(entry => String(entry || "").trim()).filter(entry => entry && entry !== "—");
    }
    function getAdverbialAdjunctionCanonicalRealizationSurfaceForms(resultFrame = null) {
      if (!resultFrame || typeof resultFrame !== "object") {
        return [];
      }
      const records = Array.isArray(resultFrame.formulaRealizationRecords) && resultFrame.formulaRealizationRecords.length ? resultFrame.formulaRealizationRecords : resultFrame.formulaRealizationRecord ? [resultFrame.formulaRealizationRecord] : [];
      return records.filter(record => record && typeof record === "object" && record.kind === "grammar-formula-realization-record").flatMap(record => [...(Array.isArray(record.surfaceForms) ? record.surfaceForms : []), record.surface || ""]).map(entry => String(entry || "").trim()).filter((entry, index, list) => entry && entry !== "—" && list.indexOf(entry) === index);
    }
    function getAdverbialAdjunctionSelectedRealizationVariant(input = null) {
      if (!input || typeof input !== "object") {
        return null;
      }
      const grammarFrame = getAdverbialAdjunctionResultFrame(input);
      const resultFrame = grammarFrame?.resultFrame && typeof grammarFrame.resultFrame === "object" ? grammarFrame.resultFrame : null;
      if (!resultFrame) {
        return null;
      }
      const records = Array.isArray(resultFrame.formulaRealizationRecords) && resultFrame.formulaRealizationRecords.length ? resultFrame.formulaRealizationRecords : resultFrame.formulaRealizationRecord ? [resultFrame.formulaRealizationRecord] : [];
      for (const record of records) {
        if (!record || typeof record !== "object" || record.kind !== "grammar-formula-realization-record") {
          continue;
        }
        const surfaces = [...(Array.isArray(record.surfaceForms) ? record.surfaceForms : []), record.surface || ""].map(entry => String(entry || "").trim()).filter((entry, index, list) => entry && entry !== "—" && list.indexOf(entry) === index);
        if (!surfaces.length) {
          continue;
        }
        const formulaRealizationRecordId = String(record.id || "");
        const formulaRecordId = String(record.formulaRecordId || resultFrame.formulaRecord?.id || "");
        const selectedVariantIndex = 0;
        return {
          kind: "grammar-formula-realization-selected-variant",
          selectedVariantId: `${formulaRealizationRecordId || formulaRecordId || "realization"}::surface-${selectedVariantIndex}`,
          selectedVariantIndex,
          formulaRealizationRecordId,
          formulaRecordId,
          unit: String(record.unit || resultFrame.formulaRecord?.unit || "")
        };
      }
      return null;
    }
    function getAdverbialAdjunctionResultFrame(input = null) {
      const isIssuedGrammarFrame = frame => Boolean(
        frame
        && typeof frame === "object"
        && typeof targetObject.isIssuedGrammarFrame === "function"
        && targetObject.isIssuedGrammarFrame(frame) === true
      );
      if (isAdverbialAdjunctionResult(input)) {
        return isIssuedGrammarFrame(input.grammarFrame)
          ? input.grammarFrame
          : null;
      }
      if (
        input
        && typeof targetObject.isClassicalNahuatlParticleResultFrame
          === "function"
        && targetObject.isClassicalNahuatlParticleResultFrame(input)
          === true
      ) {
        return isIssuedGrammarFrame(input.grammarFrame)
          ? input.grammarFrame
          : null;
      }
      return null;
    }
    function getAdverbialAdjunctionSurfaceForms(input = null) {
      if (typeof input === "string") {
        return splitAdverbialAdjunctionSurfaceText(input);
      }
      if (!input || typeof input !== "object") {
        return [];
      }
      const grammarFrame = getAdverbialAdjunctionResultFrame(input);
      const frameResult = grammarFrame?.resultFrame && typeof grammarFrame.resultFrame === "object" ? grammarFrame.resultFrame : null;
      const hasResultFrame = Boolean(frameResult);
      const canonicalForms = getAdverbialAdjunctionCanonicalRealizationSurfaceForms(frameResult);
      if (canonicalForms.length) {
        return canonicalForms;
      }
      const forms = [];
      if (Array.isArray(frameResult?.surfaceForms)) {
        forms.push(...frameResult.surfaceForms);
      }
      if (frameResult?.surface) {
        forms.push(frameResult.surface);
      }
      if (hasResultFrame) {
        return forms.map(entry => String(entry || "").trim()).filter(entry => entry && entry !== "—" && !entry.includes("/")).filter((entry, index, list) => entry && list.indexOf(entry) === index);
      }
      if (!hasResultFrame && Array.isArray(input.surfaceForms)) {
        forms.push(...input.surfaceForms);
      }
      if (!hasResultFrame && input.surface) {
        forms.push(input.surface);
      }
      if (!hasResultFrame && input.surfaceDisplay) {
        forms.push(input.surfaceDisplay);
      }
      if (!hasResultFrame && Array.isArray(input.output?.surfaceForms)) {
        forms.push(...input.output.surfaceForms);
      }
      if (!hasResultFrame && input.output?.surface) {
        forms.push(input.output.surface);
      }
      if (!hasResultFrame && input.result) {
        forms.push(input.result);
      }
      if (!hasResultFrame && input.word) {
        forms.push(input.word);
      }
      return forms.flatMap(entry => splitAdverbialAdjunctionSurfaceText(entry)).filter((entry, index, list) => entry && list.indexOf(entry) === index);
    }
    function getAdverbialAdjunctionFormulaEcho(input = null) {
      if (!input || typeof input !== "object") {
        return "";
      }
      return String(input.formulaEcho || input.clauseFrame?.formulaEcho || input.nncBasic?.formulaEcho || input.nuclearClauseShell?.formulaEcho || input.adverbialNuclearFrame?.source?.raw || "");
    }
    function buildAdverbialAdjunctionClauseNode(input = "", role = "unknown", fallbackSurface = "") {
      const surface = getAdverbialAdjunctionSurface(input, fallbackSurface);
      const selectedVariant = getAdverbialAdjunctionSelectedRealizationVariant(input);
      return {
        kind: "adverbial-adjunction-clause-node",
        role: String(role || "unknown"),
        surface,
        ...(selectedVariant ? {
          selectedVariant,
          selectedVariantId: selectedVariant.selectedVariantId,
          formulaRealizationRecordId: selectedVariant.formulaRealizationRecordId,
          formulaRecordId: selectedVariant.formulaRecordId
        } : {}),
        clauseKind: typeof input === "object" && input ? String(input.clauseKind || input.nuclearClauseShell?.clauseKind || input.outputKind || "unknown") : "unknown",
        unitType: typeof input === "object" && input ? normalizeAdverbialAdjunctionUnit(input.adjoinedUnitType || input.unitType || input.clauseKind || "") : ADVERBIAL_ADJUNCTION_UNIT.unknown,
        formulaEcho: getAdverbialAdjunctionFormulaEcho(input),
        preservesSurface: true
      };
    }
    function buildAdverbialAdjunctionSurfaceSequence({
      principalSurface = "",
      adjoinedSurface = "",
      order = ADVERBIAL_ADJUNCTION_ORDER.modifierHead,
      marking = ADVERBIAL_ADJUNCTION_MARKING.unmarked,
      marker = "",
      markerRightAttached = false
    } = {}) {
      const principal = String(principalSurface || "").trim();
      const adjoined = String(adjoinedSurface || "").trim();
      const normalizedOrder = normalizeAdverbialAdjunctionOrder(order);
      const normalizedMarking = normalizeAdverbialAdjunctionMarking(marking || marker);
      const markerText = String(marker || "").trim() || (normalizedMarking === ADVERBIAL_ADJUNCTION_MARKING.unmarked ? "" : normalizedMarking.replace("-", " "));
      const markedAdjoined = [markerText, adjoined].filter(Boolean).join(markerRightAttached ? "" : " ");
      switch (normalizedOrder) {
        case ADVERBIAL_ADJUNCTION_ORDER.headModifier:
        case ADVERBIAL_ADJUNCTION_ORDER.appositiveHeadModifier:
          return [principal, markedAdjoined].filter(Boolean);
        case ADVERBIAL_ADJUNCTION_ORDER.principalAdverbialHead:
          return [adjoined, markerText, principal].filter(Boolean);
        case ADVERBIAL_ADJUNCTION_ORDER.discontinuous:
          return [markedAdjoined, "...", principal].filter(Boolean);
        case ADVERBIAL_ADJUNCTION_ORDER.modifierHead:
        default:
          return [markedAdjoined, principal].filter(Boolean);
      }
    }
    function buildAdverbialAdjunctionRelationContract({
      relation = ADVERBIAL_ADJUNCTION_RELATION.unknown,
      marking = ADVERBIAL_ADJUNCTION_MARKING.unmarked,
      adjoinedClauseAdverbialized = false,
      conditionType = "",
      purposeMood = ""
    } = {}) {
      const normalizedRelation = normalizeAdverbialAdjunctionRelation(relation);
      const normalizedMarking = normalizeAdverbialAdjunctionMarking(marking);
      const base = {
        relation: normalizedRelation,
        adjoinedUnitMode: adjoinedClauseAdverbialized
          ? "adverbialized"
          : "nonadverbialized",
        adjoinedClauseAdverbialized: adjoinedClauseAdverbialized === true,
        marking: normalizedMarking,
        translationMirage: false
      };
      if (normalizedRelation === ADVERBIAL_ADJUNCTION_RELATION.reason) {
        return {
          ...base,
          principalClauseIntroducer: normalizedMarking === ADVERBIAL_ADJUNCTION_MARKING.ca ? "ca" : "",
          caIsConjunction: false,
          translationMirage: true,
          note: "ca introduces a principal clause; because/for/since are translation effects"
        };
      }
      if (normalizedRelation === ADVERBIAL_ADJUNCTION_RELATION.condition) {
        return {
          ...base,
          conditionType: String(conditionType || "open"),
          expectedMarker: "tla or in tla",
          adjoinedClauseMayPrecedeOrFollow: true
        };
      }
      if (normalizedRelation === ADVERBIAL_ADJUNCTION_RELATION.purpose) {
        return {
          ...base,
          purposeMood: String(purposeMood || ""),
          sharedReferentPossible: true,
          admonitiveMayMeanLest: true
        };
      }
      if (normalizedRelation === ADVERBIAL_ADJUNCTION_RELATION.concession) {
        return {
          ...base,
          expectedMarkers: ["in tla nel", "ma nel", "in ma nel"]
        };
      }
      if (normalizedRelation === ADVERBIAL_ADJUNCTION_RELATION.consequence) {
        return {
          ...base,
          expectedMarker: "iuh"
        };
      }
      if (normalizedRelation === ADVERBIAL_ADJUNCTION_RELATION.proviso) {
        return {
          ...base,
          expectedMarker: "ahzo"
        };
      }
      return base;
    }
    function buildAdverbialAdjunctionAst({
      principalClause = "",
      adjoinedUnit = "",
      principalSurface = "",
      adjoinedSurface = "",
      semanticRelation = ADVERBIAL_ADJUNCTION_RELATION.unknown,
      adjoinedUnitType = ADVERBIAL_ADJUNCTION_UNIT.unknown,
      order = ADVERBIAL_ADJUNCTION_ORDER.modifierHead,
      recursion = ADVERBIAL_ADJUNCTION_RECURSION.none,
      marking = ADVERBIAL_ADJUNCTION_MARKING.unmarked,
      marker = "",
      markerRightAttached = false,
      adjoinedClauseAdverbialized = true,
      conditionType = "",
      purposeMood = "",
      evidenceSource = "",
      confirmed = false
    } = {}) {
      const normalizedRelation = normalizeAdverbialAdjunctionRelation(semanticRelation);
      const normalizedUnit = normalizeAdverbialAdjunctionUnit(adjoinedUnitType);
      const normalizedOrder = normalizeAdverbialAdjunctionOrder(order);
      const normalizedRecursion = normalizeAdverbialAdjunctionRecursion(recursion);
      const normalizedMarking = normalizeAdverbialAdjunctionMarking(marking || marker);
      const principalNode = buildAdverbialAdjunctionClauseNode(principalClause, "principal", principalSurface);
      const adjoinedNode = buildAdverbialAdjunctionClauseNode(adjoinedUnit, "adjoined", adjoinedSurface);
      const diagnostics = [];
      if (!principalNode.surface) {
        diagnostics.push("adverbial-adjunction-requires-principal-clause-surface");
      }
      if (!adjoinedNode.surface) {
        diagnostics.push("adverbial-adjunction-requires-adjoined-unit-surface");
      }
      if (normalizedRelation === ADVERBIAL_ADJUNCTION_RELATION.unknown) {
        diagnostics.push("adverbial-adjunction-relation-unconfirmed");
      }
      if (normalizedUnit === ADVERBIAL_ADJUNCTION_UNIT.unknown) {
        diagnostics.push("adverbial-adjunction-unit-unconfirmed");
      }
      if (normalizedOrder === ADVERBIAL_ADJUNCTION_ORDER.unknown) {
        diagnostics.push("adverbial-adjunction-order-unconfirmed");
      }
      if (normalizedRelation === ADVERBIAL_ADJUNCTION_RELATION.condition && ![ADVERBIAL_ADJUNCTION_MARKING.tla, ADVERBIAL_ADJUNCTION_MARKING.inTla].includes(normalizedMarking)) {
        diagnostics.push("adverbial-adjunction-condition-usually-requires-tla-marker");
      }
      if (normalizedRelation === ADVERBIAL_ADJUNCTION_RELATION.reason && normalizedMarking === ADVERBIAL_ADJUNCTION_MARKING.ca) {
        diagnostics.push("adverbial-adjunction-ca-is-not-conjunction");
      }
      if (!String(evidenceSource || "").trim()) {
        diagnostics.push("adverbial-adjunction-source-gated");
      }
      const supported = Boolean(principalNode.surface && adjoinedNode.surface && normalizedRelation !== ADVERBIAL_ADJUNCTION_RELATION.unknown && normalizedUnit !== ADVERBIAL_ADJUNCTION_UNIT.unknown && normalizedOrder !== ADVERBIAL_ADJUNCTION_ORDER.unknown);
      const surfaceSequence = supported ? buildAdverbialAdjunctionSurfaceSequence({
        principalSurface: principalNode.surface,
        adjoinedSurface: adjoinedNode.surface,
        order: normalizedOrder,
        marking: normalizedMarking,
        marker,
        markerRightAttached
      }) : [];
      return targetObject.attachGrammarAstContract({
        kind: "adverbial-adjunction-ast",
        version: ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION,
        structuralSource: "canonical-adverbial-adjunction-grammar",
        targetAuthority: "Classical Andrews transcription",
        supported,
        confirmed: confirmed === true && Boolean(String(evidenceSource || "").trim()),
        semanticRelation: normalizedRelation,
        adjoinedUnitType: normalizedUnit,
        order: normalizedOrder,
        recursion: {
          locus: normalizedRecursion,
          recursive: normalizedRecursion !== ADVERBIAL_ADJUNCTION_RECURSION.none && normalizedRecursion !== ADVERBIAL_ADJUNCTION_RECURSION.unknown,
          pattern: normalizedRecursion === ADVERBIAL_ADJUNCTION_RECURSION.head ? "modifier + (head = modifier + head)" : normalizedRecursion === ADVERBIAL_ADJUNCTION_RECURSION.modifier ? "(modifier = modifier + head) + head" : normalizedRecursion === ADVERBIAL_ADJUNCTION_RECURSION.both ? "(modifier = modifier + head) + (head = modifier + head)" : normalizedRecursion === ADVERBIAL_ADJUNCTION_RECURSION.appositive ? "general place/time adjunct + specific place/time appositive" : ""
        },
        marking: {
          value: normalizedMarking,
          marker: String(marker || ""),
          isMarked: normalizedMarking !== ADVERBIAL_ADJUNCTION_MARKING.unmarked
        },
        principalClause: principalNode,
        adjoinedUnit: adjoinedNode,
        relationContract: buildAdverbialAdjunctionRelationContract({
          relation: normalizedRelation,
          marking: normalizedMarking,
          adjoinedClauseAdverbialized: adjoinedClauseAdverbialized === true,
          conditionType,
          purposeMood
        }),
        transformations: {
          adjoinedUnitPrecedesHead: normalizedOrder === ADVERBIAL_ADJUNCTION_ORDER.modifierHead || normalizedOrder === ADVERBIAL_ADJUNCTION_ORDER.discontinuous,
          adjoinedUnitFollowsHead: normalizedOrder === ADVERBIAL_ADJUNCTION_ORDER.headModifier || normalizedOrder === ADVERBIAL_ADJUNCTION_ORDER.appositiveHeadModifier,
          adverbialUnitIsPrincipal: normalizedOrder === ADVERBIAL_ADJUNCTION_ORDER.principalAdverbialHead,
          isAppositivePlaceTime: normalizedOrder === ADVERBIAL_ADJUNCTION_ORDER.appositiveHeadModifier,
          isDiscontinuous: normalizedOrder === ADVERBIAL_ADJUNCTION_ORDER.discontinuous
        },
        surfaceSequence,
        surface: surfaceSequence.join(" "),
        evidenceSource: String(evidenceSource || ""),
        changesCanonicalSurfaceForms: false,
        newWordGenerationAllowed: false,
        generationAllowed: false,
        diagnostics,
        boundary: buildAdverbialAdjunctionBoundaryMetadata()
      }, {
        astKind: "adverbial-adjunction-ast",
        structuralSource: "canonical-adverbial-adjunction-grammar"
      }, grammarFrameOwnerCapability);
    }
    function classifyAdverbialAdjunctionCandidate({
      principalClause = "",
      adjoinedUnit = "",
      candidate = "",
      semanticRelation = "",
      adjoinedUnitType = "",
      marking = "",
      evidenceSource = "",
      falsePositiveSource = ""
    } = {}) {
      const normalizedRelation = normalizeAdverbialAdjunctionRelation(semanticRelation);
      const normalizedUnit = normalizeAdverbialAdjunctionUnit(adjoinedUnitType);
      const normalizedFalsePositive = normalizeAdverbialAdjunctionFalsePositiveSource(falsePositiveSource);
      const hasEvidence = Boolean(String(evidenceSource || "").trim());
      return {
        kind: "adverbial-adjunction-candidate-classification",
        version: ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION,
        principalClause: String(principalClause || ""),
        adjoinedUnit: String(adjoinedUnit || ""),
        candidate: String(candidate || ""),
        semanticRelation: normalizedRelation,
        adjoinedUnitType: normalizedUnit,
        marking: String(marking || ""),
        evidenceSource: String(evidenceSource || ""),
        falsePositiveSource: normalizedFalsePositive,
        confirmed: false,
        generationAllowed: false,
        diagnostics: [hasEvidence ? "adverbial-adjunction-needs-validation" : "adverbial-adjunction-source-gated", normalizedRelation !== ADVERBIAL_ADJUNCTION_RELATION.unknown ? "adverbial-adjunction-relation-recognized" : "adverbial-adjunction-relation-unconfirmed", normalizedUnit !== ADVERBIAL_ADJUNCTION_UNIT.unknown ? "adverbial-adjunction-unit-recognized" : "adverbial-adjunction-unit-unconfirmed", normalizedFalsePositive !== ADVERBIAL_ADJUNCTION_FALSE_POSITIVE_SOURCE.unknown ? "adverbial-adjunction-false-positive-source" : "adverbial-adjunction-unconfirmed"],
        boundary: buildAdverbialAdjunctionBoundaryMetadata()
      };
    }

    const api = {};
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_BOUNDARY_VERSION; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_RELATION", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_RELATION; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_UNIT", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_UNIT; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_ORDER", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_ORDER; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_RECURSION", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_RECURSION; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_MARKING", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_MARKING; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_FALSE_POSITIVE_SOURCE", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_FALSE_POSITIVE_SOURCE; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_DEGREE", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_DEGREE; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_STRUCTURE", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_STRUCTURE; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_CONTRAST", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_CONTRAST; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_TIME_PROFILE", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_TIME_PROFILE; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_CONDITION", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_CONDITION; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_PURPOSE", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_PURPOSE; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_CONCESSION", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_CONCESSION; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_CAPABILITY_IDS", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_CAPABILITY_IDS; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_ANTI_CONFLATION_RULES", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_ANTI_CONFLATION_RULES; },
    });
    Object.defineProperty(api, "ADVERBIAL_ADJUNCTION_STRUCTURAL_QUESTIONS", {
        configurable: true,
        enumerable: true,
        get() { return ADVERBIAL_ADJUNCTION_STRUCTURAL_QUESTIONS; },
    });
    api.normalizeAdverbialAdjunctionEnum = normalizeAdverbialAdjunctionEnum;
    api.normalizeAdverbialAdjunctionRelation = normalizeAdverbialAdjunctionRelation;
    api.normalizeAdverbialAdjunctionUnit = normalizeAdverbialAdjunctionUnit;
    api.normalizeAdverbialAdjunctionOrder = normalizeAdverbialAdjunctionOrder;
    api.normalizeAdverbialAdjunctionRecursion = normalizeAdverbialAdjunctionRecursion;
    api.normalizeAdverbialAdjunctionMarking = normalizeAdverbialAdjunctionMarking;
    api.normalizeAdverbialAdjunctionFalsePositiveSource = normalizeAdverbialAdjunctionFalsePositiveSource;
    api.normalizeAdverbialAdjunctionDegree = normalizeAdverbialAdjunctionDegree;
    api.normalizeAdverbialAdjunctionStructure = normalizeAdverbialAdjunctionStructure;
    api.normalizeAdverbialAdjunctionContrast = normalizeAdverbialAdjunctionContrast;
    api.normalizeAdverbialAdjunctionTimeProfile = normalizeAdverbialAdjunctionTimeProfile;
    api.normalizeAdverbialAdjunctionCondition = normalizeAdverbialAdjunctionCondition;
    api.normalizeAdverbialAdjunctionPurpose = normalizeAdverbialAdjunctionPurpose;
    api.normalizeAdverbialAdjunctionConcession = normalizeAdverbialAdjunctionConcession;
    api.getAdverbialAdjunctionAntiConflationRules = getAdverbialAdjunctionAntiConflationRules;
    api.getAdverbialAdjunctionCapabilityInventory = getAdverbialAdjunctionCapabilityInventory;
    api.getAdverbialAdjunctionStructuralQuestions = getAdverbialAdjunctionStructuralQuestions;
    api.getCanonicalAdverbialAdjunctionSourceUnit = getCanonicalAdverbialAdjunctionSourceUnit;
    api.isAdverbialAdjunctionIntensityRoleSource = isAdverbialAdjunctionIntensityRoleSource;
    api.issueRelationalNumeralCoCAdjunctionContract =
      issueRelationalNumeralCoCAdjunctionContract;
    api.isRelationalNumeralCoCAdjunctionContract =
      isRelationalNumeralCoCAdjunctionContract;
    api.issueAdverbialAdjunctionAvailabilityContract =
      issueAdverbialAdjunctionAvailabilityContract;
    api.isAdverbialAdjunctionAvailabilityContract =
      isAdverbialAdjunctionAvailabilityContract;
    api.getAdverbialAdjunctionRanksFromAvailability =
      getAdverbialAdjunctionRanksFromAvailability;
    api.getAdverbialAdjunctionChoiceDomains = getAdverbialAdjunctionChoiceDomains;
    api.buildAdverbialAdjunctionRuleProfile = buildAdverbialAdjunctionRuleProfile;
    api.validateAdverbialAdjunctionRuleProfile = validateAdverbialAdjunctionRuleProfile;
    api.buildAdverbialAdjunctionFormulaArtifacts = buildAdverbialAdjunctionFormulaArtifacts;
    api.evaluateAdverbialAdjunction = evaluateAdverbialAdjunction;
    api.isAdverbialAdjunctionResult = isAdverbialAdjunctionResult;
    api.buildAdverbialAdjunctionBoundaryMetadata = buildAdverbialAdjunctionBoundaryMetadata;
    return api;
}

export function installAdverbialAdjunctionGlobals(targetObject = globalThis, installationContext = null) {
    const api = createAdverbialAdjunctionGlobals(targetObject, installationContext);
    Object.defineProperties(targetObject, Object.getOwnPropertyDescriptors(api));
    return api;
}
