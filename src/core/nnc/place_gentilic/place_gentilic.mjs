import {recordPortableSource} from "../../../application/classical/portable_build_request.mjs";
import {getClassicalNahuatlParticipantReferenceChoiceOptions,getClassicalNahuatlParticipantAgreementValues} from "../../classical/participant_frame.mjs?v=20260823-passive-formation-continuity-238&ownerDecision=20261031-2";
import {snapshotGrammarInputs} from "../../input_snapshot.mjs";
// Canonical modern ESM module.

export function createPlaceGentilicNncApi(targetObject = globalThis, installationContext = null) {
    const grammarFrameOwnerCapability = installationContext?.grammarFrameOwnerCapability || null;
    const PLACE_GENTILIC_NNC_BOUNDARY_VERSION = 1;
    const issuedPlaceGentilicNncFrames = new WeakSet();
    const placeGentilicNncSourceProjections = new WeakMap();
    const patientiveNncSourceProjections = new WeakMap();
    const issuedPlaceGentilicNncParadigmPlans = new WeakSet();
    const issuedPlaceGentilicNncParadigmCoordinates = new WeakSet();
    const issuedPlaceGentilicImperfectSourceAnalyses = new WeakSet();
    const issuedPlaceNominalSources = new WeakSet();
    const placeNominalSourceCache = new Map();
    const placeNominalBindings = new WeakMap();
    // Lexical rank, not a completed place-name or an ordinary inflection.
    // Andrews 48.2.5 explicitly contrasts coch-tli (sleep) with a VNC.
    const PLACE_NOMINAL_EMBED_ANALYSES = Object.freeze({
      "xāl": Object.freeze({rank: "ordinary-nounstem", meaning: "sand", citation: "xāl-li"}),
      "ā": Object.freeze({rank: "ordinary-nounstem", meaning: "water", citation: "ā-tl"}),
      "tepē": Object.freeze({rank: "ordinary-nounstem", meaning: "hill or mountain", citation: "tepē-tl"}),
      "huē-huē": Object.freeze({rank: "ordinary-nounstem", meaning: "upright drum", citation: "huē-huē-tl"}),
      coch: Object.freeze({rank: "perfective-patientive-nounstem", meaning: "sleep", citation: "coch-tli"}),
    });
    const PLACE_GENTILIC_NNC_KIND = Object.freeze({
      placeName: "place-name",
      gentilic: "gentilic",
      gentilicCollective: "gentilic-collective",
      professionPlaceAssociation: "profession-place-association",
      calendarName: "calendar-name",
      unknown: "unknown"
    });
    const PLACE_GENTILIC_NNC_FALSE_POSITIVE_SOURCE = Object.freeze({
      ordinaryNncFixture: "ordinary-nnc-fixture",
      ordinaryNncOpenStem: "ordinary-nnc-open-stem",
      relationalNncBoundary: "relational-nnc-boundary",
      locativeTemporalNominal: "locative-temporal-nominal",
      placeTranslation: "place-translation",
      gentilicTranslation: "gentilic-translation",
      professionTranslation: "profession-translation",
      routeLabel: "route-label",
      csvVerbSurface: "csv-verb-surface",
      calendarRoadmapText: "calendar-roadmap-text",
      roadmapText: "roadmap-text",
      unknown: "unknown"
    });
    const PLACE_GENTILIC_NNC_USAGE = Object.freeze({
      ordinary: "ordinary-nnc",
      adverbial: "adverbial-nnc",
      adjectival: "adjectival-nnc",
      unknown: "unknown"
    });
    const PLACE_GENTILIC_NNC_PLACE_GROUP = Object.freeze({
      nGroup: "n-group",
      panGroup: "pan-group",
      coCGroup: "co-c-group",
      tlahGroup: "tlah-group",
      tzalanGroup: "tzalan-group",
      titlanGroup: "ti-tlan-group",
      chanGroup: "chan-group",
      unknown: "unknown"
    });
    const PLACE_GENTILIC_NNC_GENTILIC_FORMATION = Object.freeze({
      nonlocativeAbsolutive: "nonlocative-absolutive",
      twoClauseConcatenate: "two-clause-concatenate",
      preteritAgentivePlace: "preterit-agentive-place",
      caMatrixFullPlace: "ca-matrix-full-place",
      caMatrixPanEca: "ca-matrix-pan-e-ca",
      caMatrixCanMeca: "ca-matrix-ca-n-m-e-ca",
      caMatrixSilentReplacement: "ca-matrix-silent-replacement",
      caMatrixManTlanTeca: "ca-matrix-ma-n-tla-n-te-ca",
      collectivityYo: "collectivity-yo",
      professionExtension: "profession-extension",
      incorporation: "incorporation",
      unknown: "unknown"
    });
    const PLACE_GENTILIC_NNC_SUBJECT_REFERENCE = Object.freeze({
      uniqueSocial: "unique-socially-designated-place",
      contextChosen: "context-chosen-locative-relation",
      unknown: "unknown"
    });
    const PLACE_GENTILIC_NNC_STATE = Object.freeze({
      absolutive: "absolutive",
      possessive: "possessive",
      unknown: "unknown"
    });
    const PLACE_GENTILIC_NNC_GCD = Object.freeze({
      identityId: "typed-place-gentilic-source+licensed-formation+boundary-realization+nnc-agreement+finite-result",
      stageOrder: Object.freeze([
        "source-analysis",
        "licensed-formation",
        "boundary-realization",
        "nnc-agreement",
        "finite-result"
      ]),
      formulaTemplate: "#pers1-pers2+state(STEM)num1-num2#",
      placeNameSubjectReference: "unique-socially-designated-place",
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      lessonMetadataAuthority: false
    });
    const PLACE_GENTILIC_NNC_LCM_AXIS_IDS = Object.freeze([
      "place/unique-reference",
      "place/function-use",
      "place/topographical-boundary",
      "place/translation-uncertainty",
      "place/n-imperfect-active",
      "place/n-imperfect-nonactive",
      "place/n-yan",
      "place/n-man",
      "place/n-tlan-vicinity",
      "place/n-can",
      "place/n-preterit-agentive",
      "place/n-adjectival-modification",
      "place/n-action-noun",
      "place/pan-integrated",
      "place/pan-connective-t",
      "place/pan-watercourse",
      "place/co",
      "place/c",
      "place/co-affective-embed",
      "place/co-place-affective",
      "place/co-affective-ambiguity",
      "place/co-compound-matrix",
      "place/tlah",
      "place/tlah-pan",
      "place/tzalan",
      "place/ti-tlan",
      "place/chan-supplementation",
      "gentilic/nonlocative-absolutive",
      "gentilic/two-clause-concatenate",
      "gentilic/preterit-agentive-owner",
      "gentilic/preterit-agentive-other",
      "gentilic/ca-full-place",
      "gentilic/ca-pan-eca",
      "gentilic/ca-can-meca",
      "gentilic/ca-co-c-silent",
      "gentilic/ca-ownerhood-n-silent",
      "gentilic/ca-man-tlan-teca",
      "gentilic/alternative-route",
      "gentilic/defective-spelling-ambiguity",
      "extension/incorporation",
      "extension/adjectival-use",
      "extension/gentilic-collectivity",
      "extension/collectivity-possessive",
      "extension/profession",
      "extension/title"
    ]);
    const PLACE_GENTILIC_NNC_LCM = Object.freeze({
      kind: "place-gentilic-nnc-semantic-lcm",
      version: 1,
      identityId: "complete-place-gentilic-distinction-space",
      axes: Object.freeze(PLACE_GENTILIC_NNC_LCM_AXIS_IDS.map(axisId => Object.freeze({
        axisId,
        ownerCapability: "evaluatePlaceGentilicNnc",
        typedFrameAuthority: true
      }))),
      axisCount: PLACE_GENTILIC_NNC_LCM_AXIS_IDS.length,
      sourceDocument: "ANDREWS_TRANSCRIPTION_CANVAS.md",
      formulaStringAuthority: false,
      surfaceStringAuthority: false,
      lessonMetadataAuthority: false
    });
    const PLACE_GENTILIC_NNC_HOSTILE_AUTHORITY_KEYS = Object.freeze([
      "answer",
      "canvasAnswer",
      "derivedStem",
      "displayFormula",
      "displayText",
      "formula",
      "formulaArtifact",
      "generationAllowed",
      "lesson",
      "lessonMetadata",
      "result",
      "resultSurface",
      "surface",
      "surfaceForm",
      "targetStem",
      "translation",
      "word"
    ]);
    const PLACE_GENTILIC_NNC_PLACE_FORMATIONS = Object.freeze([
      "n-imperfect-active",
      "n-imperfect-nonactive",
      "n-yan",
      "n-man",
      "n-tlan-vicinity",
      "n-can",
      "n-preterit-agentive",
      "n-adjectival-modification",
      "n-action-noun",
      "pan-integrated",
      "pan-connective-t",
      "co",
      "c",
      "co-affective-embed",
      "co-place-affective",
      "co-compound-nahuac",
      "co-compound-ixco",
      "co-compound-ticpac",
      "tlah",
      "tlah-pan",
      "tzalan",
      "ti-tlan",
      "chan-supplementation",
      "gentilic-incorporated-place",
      "gentilic-affective-co"
    ]);
    const PLACE_GENTILIC_NNC_GENTILIC_FORMATIONS = Object.freeze([
      "nonlocative-absolutive",
      "two-clause-concatenate",
      "preterit-agentive-owner",
      "preterit-agentive-other",
      "ca-full-place",
      "ca-pan-eca",
      "ca-can-meca",
      "ca-co-c-silent",
      "ca-ownerhood-n-silent",
      "ca-man-tlan-teca"
    ]);
    const PLACE_GENTILIC_NNC_PROFESSION_LEXICON = Object.freeze({
      "toltec-craftsman": Object.freeze({ sourcePlace: "Tōllān", stem: "tōl-tē-⎕-ca", reading: "craftsman" }),
      "amantec-feather-worker": Object.freeze({ sourcePlace: "Āmantlān", stem: "ā-man-tē-⎕-ca", reading: "feather-worker" }),
      "pochtec-merchant": Object.freeze({ sourcePlace: "Pōchtlān", stem: "pō-ch-tē-ca", reading: "merchant" }),
      "oztomec-vanguard-merchant": Object.freeze({ sourcePlace: "Ōztōmān", stem: "ōztō-mē-ca", reading: "vanguard-merchant" })
    });
    const PLACE_GENTILIC_NNC_TITLE_LEXICON = Object.freeze({
      tlacochcalcatl: Object.freeze({ stem: "tlacō-ch-cal-⎕-ca", sourcePlace: "tlacōchcalco", reading: "commanding-general" }),
      tlacateccatl: Object.freeze({ stem: "tlāca-tēc-⎕-ca", sourcePlace: "tlācatēcco", reading: "general" }),
      "tlillan-calqui": Object.freeze({
        stem: "",
        evidenceSurface: "Tlīllān-calqui",
        sourcePlace: "Tlīllān",
        reading: "council-official",
        generationStatus: "read-only-canvas-evidence",
        blockReason: "canvas-title-has-no-typed-nnc-formula"
      }),
      tocuiltecatl: Object.freeze({ stem: "tocuil-tē-⎕-ca", sourcePlace: "Tocuillan", reading: "council-member" }),
      atempanecatl: Object.freeze({ stem: "ā-tēm-pan-ē-ca", sourcePlace: "Ātempan", reading: "council-member" }),
      tezcacoacatl: Object.freeze({ stem: "tez-ca-cōā-⎕-ca", sourcePlace: "Tezcacoac", reading: "council-member" })
    });
    const PLACE_GENTILIC_NNC_ANTI_CONFLATION_RULES = Object.freeze(["place-name/gentilic NNC boundary metadata is not generation", "ordinary NNC fixtures are not place-name or gentilic fixture evidence", "open-stem ordinary NNC previews are not place-name or gentilic data", "locative-temporal nominal outputs are not place-name NNC evidence", "relational NNC boundary metadata is not place-name or gentilic evidence", "place, profession, or gentilic translations are not form evidence", "Canvas Lesson 48 categories authorize typed grammar structure, never caller-supplied target strings"]);
    const PLACE_GENTILIC_NNC_STRUCTURAL_QUESTIONS = Object.freeze([Object.freeze({
      field: "placeNameSource",
      asks: "Which Canvas Lesson 48 place-name formation is licensed by the typed source?"
    }), Object.freeze({
      field: "gentilicSource",
      asks: "Which Canvas Lesson 48 gentilic formation is licensed by the typed source?"
    }), Object.freeze({
      field: "placeGentilicKind",
      asks: "Is the candidate a place-name, gentilic, gentilic collective, profession/place association, calendar-name, or unknown?"
    }), Object.freeze({
      field: "associatedPlace",
      asks: "What place is associated with the gentilic, collective, profession, or name?"
    }), Object.freeze({
      field: "collectivity",
      asks: "Is collectivity licensed by Canvas structure or only by a translation/category label?"
    }), Object.freeze({
      field: "evidenceSource",
      asks: "Which Canvas source gate or structured route licenses place/gentilic status?"
    })]);
    function normalizePlaceGentilicNncEnum(value = "", allowedValues = [], fallback = "unknown") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      return allowedValues.includes(normalized) ? normalized : fallback;
    }
    function normalizePlaceGentilicNncKind(value = "") {
      return normalizePlaceGentilicNncEnum(value, Object.values(PLACE_GENTILIC_NNC_KIND), PLACE_GENTILIC_NNC_KIND.unknown);
    }
    function normalizePlaceGentilicNncFalsePositiveSource(value = "") {
      return normalizePlaceGentilicNncEnum(value, Object.values(PLACE_GENTILIC_NNC_FALSE_POSITIVE_SOURCE), PLACE_GENTILIC_NNC_FALSE_POSITIVE_SOURCE.unknown);
    }
    function normalizePlaceGentilicNncCandidateSurface(value = "") {
      const raw = String(value || "").trim();
      if (!raw || /[A-Z_]/.test(raw)) {
        return "";
      }
      const source = raw.replace(/\[[^\]]+\]/g, "").replace(/[Øø]/g, "").replace(/\b0\b/g, "").replace(/[#+(){}\s.-]/g, "").trim();
      if (!source || /[A-Z_]/.test(source)) {
        return "";
      }
      return source;
    }
    function hasPlaceGentilicNncCanvasSourceGate({
      sourceGate = "",
      structuredSource = false
    } = {}) {
      return structuredSource === true || Boolean(String(sourceGate || "").trim());
    }
    function buildPlaceGentilicNncSourceFrame({
      candidate = "",
      placeNameSource = "",
      gentilicSource = "",
      placeGentilicKind = "",
      associatedPlace = "",
      collectivity = "",
      evidenceSource = "",
      sourceGate = "",
      sourceKind = "",
      targetFormulaSlots = null,
      targetSegmentFrames = []
    } = {}) {
      const normalizedKind = normalizePlaceGentilicNncKind(placeGentilicKind);
      if (normalizedKind === PLACE_GENTILIC_NNC_KIND.unknown) {
        return null;
      }
      return Object.freeze({
        kind: "place-gentilic-nnc-source-frame",
        version: PLACE_GENTILIC_NNC_BOUNDARY_VERSION,
        routeFamily: "place-gentilic-nnc",
        placeGentilicKind: normalizedKind,
        candidate: String(candidate || ""),
        placeNameSource: String(placeNameSource || ""),
        gentilicSource: String(gentilicSource || ""),
        associatedPlace: String(associatedPlace || ""),
        collectivity: String(collectivity || ""),
        evidenceSource: String(evidenceSource || ""),
        sourceGate: String(sourceGate || ""),
        sourceKind: String(sourceKind || ""),
        suppliedTargetFormulaSlotsIgnored: targetFormulaSlots !== null,
        suppliedTargetSegmentFramesIgnored: Array.isArray(targetSegmentFrames) && targetSegmentFrames.length > 0,
        targetFormulaSlots: null,
        targetSegmentFrames: Object.freeze([]),
        targetSurface: "",
        authority: "ANDREWS_TRANSCRIPTION_CANVAS.md Lesson 48 diagnostic source frame",
        generationAllowed: false,
        retiredBy: "canonical-place-gentilic-evaluator",
        consumesRenderedInput: false,
        displayStringsAuthorizeGrammar: false
      });
    }
    function buildPlaceGentilicNncOperationFrame(sourceFrame = null) {
      if (!sourceFrame || sourceFrame.kind !== "place-gentilic-nnc-source-frame") {
        return null;
      }
      return Object.freeze({
        kind: "andrews-typed-operation-frame",
        operationId: "retired-place-gentilic-candidate-realization",
        routeFamily: "place-gentilic-nnc",
        routeStage: "diagnostic-only",
        operationApplied: "none",
        sourceFrameKind: sourceFrame.kind,
        sourcePlaceGentilicKind: sourceFrame.placeGentilicKind,
        sourcePlaceName: sourceFrame.placeNameSource,
        sourceGentilic: sourceFrame.gentilicSource,
        sourceAssociatedPlace: sourceFrame.associatedPlace,
        targetFormulaSlots: null,
        targetSegmentFrames: Object.freeze([]),
        targetSurface: "",
        authorizationStatus: "blocked",
        blockReason: "canonical-place-gentilic-evaluator-required",
        generationAllowed: false,
        consumesRenderedInput: false,
        displayStringsAuthorizeGrammar: false
      });
    }
    function getPlaceGentilicNncOperationFrameMismatch({
      sourceFrame = null,
      operationFrame = null
    } = {}) {
      if (!sourceFrame || sourceFrame.kind !== "place-gentilic-nnc-source-frame") {
        return "source-frame-required";
      }
      return "canonical-place-gentilic-evaluator-required";
    }
    function getPlaceGentilicNncBlockedDiagnostic({
      sourceFrame = null,
      operationFrame = null
    } = {}) {
      const mismatch = getPlaceGentilicNncOperationFrameMismatch({
        sourceFrame,
        operationFrame
      });
      return mismatch ? `place-gentilic-nnc-${mismatch}` : "";
    }
    function normalizePlaceGentilicNncUsage(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        ordinary: PLACE_GENTILIC_NNC_USAGE.ordinary,
        adverbial: PLACE_GENTILIC_NNC_USAGE.adverbial,
        adjectival: PLACE_GENTILIC_NNC_USAGE.adjectival
      };
      return aliases[normalized] || normalizePlaceGentilicNncEnum(normalized, Object.values(PLACE_GENTILIC_NNC_USAGE), PLACE_GENTILIC_NNC_USAGE.unknown);
    }
    function normalizePlaceGentilicNncPlaceGroup(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        n: PLACE_GENTILIC_NNC_PLACE_GROUP.nGroup,
        "n": PLACE_GENTILIC_NNC_PLACE_GROUP.nGroup,
        "n-tli": PLACE_GENTILIC_NNC_PLACE_GROUP.nGroup,
        pan: PLACE_GENTILIC_NNC_PLACE_GROUP.panGroup,
        "co": PLACE_GENTILIC_NNC_PLACE_GROUP.coCGroup,
        c: PLACE_GENTILIC_NNC_PLACE_GROUP.coCGroup,
        "co-c": PLACE_GENTILIC_NNC_PLACE_GROUP.coCGroup,
        tlah: PLACE_GENTILIC_NNC_PLACE_GROUP.tlahGroup,
        tzalan: PLACE_GENTILIC_NNC_PLACE_GROUP.tzalanGroup,
        titlan: PLACE_GENTILIC_NNC_PLACE_GROUP.titlanGroup,
        "ti-tlan": PLACE_GENTILIC_NNC_PLACE_GROUP.titlanGroup,
        chan: PLACE_GENTILIC_NNC_PLACE_GROUP.chanGroup
      };
      return aliases[normalized] || normalizePlaceGentilicNncEnum(normalized, Object.values(PLACE_GENTILIC_NNC_PLACE_GROUP), PLACE_GENTILIC_NNC_PLACE_GROUP.unknown);
    }
    function normalizePlaceGentilicNncGentilicFormation(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        "tribal": PLACE_GENTILIC_NNC_GENTILIC_FORMATION.nonlocativeAbsolutive,
        "nonlocative": PLACE_GENTILIC_NNC_GENTILIC_FORMATION.nonlocativeAbsolutive,
        "two-clause": PLACE_GENTILIC_NNC_GENTILIC_FORMATION.twoClauseConcatenate,
        concatenate: PLACE_GENTILIC_NNC_GENTILIC_FORMATION.twoClauseConcatenate,
        "preterit-agentive": PLACE_GENTILIC_NNC_GENTILIC_FORMATION.preteritAgentivePlace,
        "full-place": PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixFullPlace,
        "pan-e-ca": PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixPanEca,
        "ca-n-m-e-ca": PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixCanMeca,
        "silent-replacement": PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixSilentReplacement,
        "te-ca": PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixManTlanTeca,
        collectivity: PLACE_GENTILIC_NNC_GENTILIC_FORMATION.collectivityYo,
        profession: PLACE_GENTILIC_NNC_GENTILIC_FORMATION.professionExtension,
        incorporation: PLACE_GENTILIC_NNC_GENTILIC_FORMATION.incorporation
      };
      return aliases[normalized] || normalizePlaceGentilicNncEnum(normalized, Object.values(PLACE_GENTILIC_NNC_GENTILIC_FORMATION), PLACE_GENTILIC_NNC_GENTILIC_FORMATION.unknown);
    }
    function normalizePlaceGentilicNncSubjectReference(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        unique: PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.uniqueSocial,
        "social": PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.uniqueSocial,
        "socially-designated": PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.uniqueSocial,
        contextual: PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.contextChosen,
        "context-chosen": PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.contextChosen,
        locative: PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.contextChosen
      };
      return aliases[normalized] || normalizePlaceGentilicNncEnum(normalized, Object.values(PLACE_GENTILIC_NNC_SUBJECT_REFERENCE), PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.unknown);
    }
    function normalizePlaceGentilicNncState(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        absolute: PLACE_GENTILIC_NNC_STATE.absolutive,
        absolutive: PLACE_GENTILIC_NNC_STATE.absolutive,
        absolutivo: PLACE_GENTILIC_NNC_STATE.absolutive,
        possessive: PLACE_GENTILIC_NNC_STATE.possessive,
        possessed: PLACE_GENTILIC_NNC_STATE.possessive,
        posesivo: PLACE_GENTILIC_NNC_STATE.possessive
      };
      return aliases[normalized] || normalizePlaceGentilicNncEnum(normalized, Object.values(PLACE_GENTILIC_NNC_STATE), PLACE_GENTILIC_NNC_STATE.unknown);
    }
    function getPlaceGentilicNncPlaceMatrix(placeGroup = "") {
      const normalized = normalizePlaceGentilicNncPlaceGroup(placeGroup);
      const matrixByGroup = {
        [PLACE_GENTILIC_NNC_PLACE_GROUP.nGroup]: "-n",
        [PLACE_GENTILIC_NNC_PLACE_GROUP.panGroup]: "pan",
        [PLACE_GENTILIC_NNC_PLACE_GROUP.coCGroup]: "co/c",
        [PLACE_GENTILIC_NNC_PLACE_GROUP.tlahGroup]: "tlah",
        [PLACE_GENTILIC_NNC_PLACE_GROUP.tzalanGroup]: "tzalan",
        [PLACE_GENTILIC_NNC_PLACE_GROUP.titlanGroup]: "ti-tlan",
        [PLACE_GENTILIC_NNC_PLACE_GROUP.chanGroup]: "chan"
      };
      return matrixByGroup[normalized] || "";
    }
    function getPlaceGentilicNncAntiConflationRules() {
      return Array.from(PLACE_GENTILIC_NNC_ANTI_CONFLATION_RULES);
    }
    function getPlaceGentilicNncStructuralQuestions() {
      return PLACE_GENTILIC_NNC_STRUCTURAL_QUESTIONS.map(question => ({
        ...question
      }));
    }
    function attachPlaceGentilicNncGrammarContract(record = null, options = {}) {
      if (typeof targetObject.attachGrammarMetadataContract !== "function") {
        return record;
      }
      return targetObject.attachGrammarMetadataContract(record, {
        enumerable: false,
        unitKind: "place-gentilic-nnc",
        routeFamily: "place-gentilic-nnc",
        ...options
      }, grammarFrameOwnerCapability);
    }
    const LESSON48_PLACE_GENTILIC_VALIDATION_REFS = Object.freeze(["src/tests/nnc_place_gentilic.test.js", "src/tests/registry.test.js", "docs/GRAMMAR_SPEC.md"]);
    const LESSON48_PLACE_GENTILIC_CANVAS_REFS = Object.freeze(["Canvas Lesson 48.1", "Canvas Lesson 48.2", "Canvas Lesson 48.3", "Canvas Lesson 48.4", "Canvas Lesson 48.5", "Canvas Lesson 48.6", "Canvas Lesson 48.7", "Canvas Lesson 48.8", "Canvas Lesson 48.9", "Canvas Lesson 48.10", "Canvas Lesson 48.11", "Canvas Lesson 48.12", "Canvas Lesson 48.13"]);
    const LESSON48_PLACE_NAME_FRAME = Object.freeze({
      kind: "lesson-48-place-name-frame",
      sourceSection: "Andrews 48.1",
      placeNamesAreAdverbialNncs: true,
      adverbializedSubjectPronounRequired: true,
      uniqueSociallyDesignatedReference: true,
      contextualLocativeContrastRequired: true,
      functions: Object.freeze(["ordinary-nnc", "adverbial-nnc", "adjectival-nnc"]),
      placeReferents: Object.freeze(["settlement", "region", "province", "nation-or-state", "district-or-quarter", "building", "temple", "socially-significant-site"]),
      topographicalFeatureIsNotPlaceNameByDefault: true,
      topographicalFeatureMayEmbedInPlaceName: true,
      translationPrepositionsAreContextual: true,
      manyTranslationsConjecturalOrOpaque: true
    });
    const LESSON48_PLACE_GROUPS_FRAME = Object.freeze({
      kind: "lesson-48-place-groups-frame",
      sourceSection: "Andrews 48.2-48.8",
      groups: Object.freeze([Object.freeze({
        group: "n-group",
        sourceSection: "Andrews 48.2",
        matrixes: Object.freeze(["(-n)-tli", "(-ya-n)-tli", "(-ma-n)-0", "(-tla-n)-0", "(ca-n)-0"]),
        formationTypes: Object.freeze(["nominalized-imperfect-predicate-active-or-nonactive", "ya-n-perfective-core", "ma-n-place-of-area", "tla-n-place-in-vicinity", "ca-n-non-vnc-nounstem", "preterit-agentive-general-use", "action-noun-with-distant-past-ca"]),
        tlaNIsDistinctFromRelationalTlan: true,
        mictlanCanHaveNonadverbializedSubjectInChristianUsage: true
      }), Object.freeze({
        group: "pan-group",
        sourceSection: "Andrews 48.3",
        basedOnRelationalSection: "47.3.3",
        integratedStructure: true,
        connectiveTStructure: true,
        watercourseNamesCommon: true,
        crossingOrFordingMeaningPossible: true,
        bodyPartIxpanPossible: true
      }), Object.freeze({
        group: "co-c-group",
        sourceSection: "Andrews 48.4",
        basedOnRelationalSections: Object.freeze(["46.7", "46.8", "47.2.2"]),
        coAndCVariants: true,
        affectiveEmbedPossible: true,
        placeNamePlusAffectiveCanBeAmbiguousAfterSilentReplacement: true,
        historicalInformationMayDecideAffectiveAnalysis: true,
        soCalledCompoundMatrixSubtypeIncluded: true
      }), Object.freeze({
        group: "tlah-group",
        sourceSection: "Andrews 48.5",
        basedOnRelationalSections: Object.freeze(["46.6", "47.3.3.a"]),
        normalNounstemEmbed: true,
        panRelationalEmbedPossible: true
      }), Object.freeze({
        group: "tzalan-group",
        sourceSection: "Andrews 48.6",
        basedOnRelationalSection: "47.1.1"
      }), Object.freeze({
        group: "ti-tlan-group",
        sourceSection: "Andrews 48.7",
        basedOnRelationalSection: "47.3.2.c"
      }), Object.freeze({
        group: "chan-group",
        sourceSection: "Andrews 48.8",
        possessorSupplementationStructure: true,
        tamoanchanMeaningUncertain: true
      })])
    });
    const LESSON48_GENTILIC_FRAME = Object.freeze({
      kind: "lesson-48-gentilic-frame",
      sourceSection: "Andrews 48.9",
      gentilicSense: "human being intimately associated with a named place",
      principalFormationCount: 4,
      formations: Object.freeze([Object.freeze({
        id: "nonlocative-absolutive",
        sourceSection: "Andrews 48.9.1",
        state: "absolutive",
        limitedToTribalMemberNames: true
      }), Object.freeze({
        id: "two-clause-concatenate",
        sourceSection: "Andrews 48.9.2",
        structure: "place-name adjectival modifier plus absolutive head NNC",
        headNounstems: Object.freeze(["tlaca", "cal-ca", "cal-0-qui", "chan-eh-0"]),
        exceptionsPossible: true
      }), Object.freeze({
        id: "preterit-agentive-place",
        sourceSection: "Andrews 48.9.3",
        placeNameDerivedFromGentilic: true,
        ownerhoodAndNonOwnerhoodSubtypes: true
      }), Object.freeze({
        id: "ca-matrix-from-place-name",
        sourceSection: "Andrews 48.9.4",
        matrixStem: "(-ca)-tl",
        groupOneFullPlaceNameStem: true,
        panAddsEBeforeCa: true,
        canChangesNToMeca: true,
        groupTwoSilentReplacement: true,
        coCMatrixSilentReplacement: true,
        ownerhoodNMatrixSilentReplacementAndCaLoss: true,
        manTlanChangeToTeca: true
      })]),
      notesFrame: Object.freeze({
        alternativeFormationsPossible: true,
        defectiveTraditionalSpellingCanHideTlanVsTlah: true,
        gentilicNounstemCanResolveSomePlaceNameAmbiguity: true
      })
    });
    const LESSON48_EXTENSIONS_FRAME = Object.freeze({
      kind: "lesson-48-extensions-frame",
      sourceSection: "Andrews 48.10-48.13",
      incorporationFrame: Object.freeze({
        sourceSection: "Andrews 48.10",
        gentilicNounstemCanIncorporateIntoCompoundStem: true,
        gentilicNounstemCanEmbedInPlaceNameNounstem: true,
        associatedEntityVersusGentilicAnalysisRequiresCare: true,
        affectiveGentilicPlaceNamesPossible: true
      }),
      adjectivalUseFrame: Object.freeze({
        sourceSection: "Andrews 48.11",
        gentilicNncMayBeUsedAdjectivally: true
      }),
      collectivityFrame: Object.freeze({
        sourceSection: "Andrews 48.12",
        matrixStem: "(-yo)-tl",
        meansCollectiveBodyOrCharacteristicOfPeople: true,
        identicalFormCanBePertinencyWhenBaseIsNotPlaceName: true,
        possessiveNum1Variants: Object.freeze(["zero", "uh"]),
        adjectivalUseAllowed: true
      }),
      professionFrame: Object.freeze({
        sourceSection: "Andrews 48.13",
        famedPlaceGentilicCanExtendToProfession: true,
        states: Object.freeze(["absolutive", "possessive"]),
        pertinencyYoPossible: true,
        highRankAdministrativeOrMilitaryTitlesPossible: true
      })
    });
    const LESSON48_PLACE_GENTILIC_SUBSECTION_INVENTORY = Object.freeze([Object.freeze({
      id: "lesson48-place-name-overview",
      andrewsSection: "48.1",
      category: "place-name-nnc",
      directiveEs: "Los nombres de lugar son CNN adverbializadas con referencia social unica, no simples etiquetas locativas.",
      engineSurface: "diagnostic place-name frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-place-name-functions",
      andrewsSection: "48.1 ordinary-adverbial-adjectival",
      category: "place-name-functions",
      directiveEs: "Un nombre de lugar puede funcionar como CNN ordinaria, adverbial o adjetival sin cambiar a preposicion.",
      engineSurface: "diagnostic place-name frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson48-topographical-warning",
      andrewsSection: "48.1 note",
      category: "topographical-feature-warning",
      directiveEs: "Un nombre topografico no es automaticamente nombre de lugar; puede servir como embed de un nombre de lugar.",
      engineSurface: "diagnostic place-name frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson48-n-group",
      andrewsSection: "48.2",
      category: "n-place-name-group",
      directiveEs: "El grupo n hereda formaciones de 46.3-46.5 y agrega matrices ma-n y tla-n propias de nombres de lugar.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-n-imperfect",
      andrewsSection: "48.2.1",
      category: "n-imperfect-place-name",
      directiveEs: "N puede embeder predicado imperfecto nominalizado de fuente activa o no activa.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-n-yan",
      andrewsSection: "48.2.2",
      category: "yan-place-name",
      directiveEs: "La matriz ya-n de 46.5 puede formar nombres de lugar.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-n-man",
      andrewsSection: "48.2.3",
      category: "man-place-area",
      directiveEs: "Ma-n significa lugar del area de y se usa solo en nombres de lugar.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-n-tlan",
      andrewsSection: "48.2.4",
      category: "tlan-place-vicinity",
      directiveEs: "Tla-n de nombres de lugar significa lugar en la vecindad de y se distingue de tlan relacional.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-n-can",
      andrewsSection: "48.2.5",
      category: "can-place-name",
      directiveEs: "Ca-n puede formar nombres de lugar con embed nominal que no viene de VNC nominalizada.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-n-preterit-agentive",
      andrewsSection: "48.2.6",
      category: "preterit-agentive-place-name",
      directiveEs: "N puede embeder forma de uso general de un agentivo preterito, incluso de posesion.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-n-action-noun",
      andrewsSection: "48.2.7",
      category: "action-noun-place-name",
      directiveEs: "N puede embeder nombre de accion; ca ante n es morfo de pasado remoto.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-pan-group",
      andrewsSection: "48.3",
      category: "pan-place-name-group",
      directiveEs: "Pan forma nombres de lugar integrados o con conectivo t; con cursos de agua puede sugerir cruce o vado.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-co-c-group",
      andrewsSection: "48.4",
      category: "co-c-place-name-group",
      directiveEs: "Co/c forma nombres de lugar; los afectivos y la variante silenciosa pueden crear ambiguedad que requiere historia o evidencia.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-tlah-group",
      andrewsSection: "48.5",
      category: "tlah-place-name-group",
      directiveEs: "Tlah forma nombres de lugar con embed normal o con pan relacional.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-tzalan-group",
      andrewsSection: "48.6",
      category: "tzalan-place-name-group",
      directiveEs: "Tzalan forma nombres de lugar de en medio o entre.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-ti-tlan-group",
      andrewsSection: "48.7",
      category: "ti-tlan-place-name-group",
      directiveEs: "Ti-tlan forma nombres de lugar basados en la estructura relacional con conectivo t.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-chan-group",
      andrewsSection: "48.8",
      category: "chan-place-name-group",
      directiveEs: "Chan forma nombres de lugar mediante suplementacion de poseedor; Tamoanchan queda incierto.",
      engineSurface: "diagnostic place-group frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-gentilic-overview",
      andrewsSection: "48.9",
      category: "gentilic-nnc",
      directiveEs: "Los gentilicios nombran humanos asociados intimamente con un lugar nombrado y tienen cuatro vias principales.",
      engineSurface: "diagnostic gentilic frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-gentilic-nonlocative",
      andrewsSection: "48.9.1",
      category: "nonlocative-absolutive-gentilic",
      directiveEs: "La formacion absolutiva no locativa se limita a nombres tribales.",
      engineSurface: "diagnostic gentilic frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-gentilic-two-clause",
      andrewsSection: "48.9.2",
      category: "two-clause-gentilic",
      directiveEs: "Una unidad gentilicia puede ser biclausal: nombre de lugar como modificador adjetival mas cabeza absolutiva.",
      engineSurface: "diagnostic gentilic frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-gentilic-preterit-agentive",
      andrewsSection: "48.9.3",
      category: "preterit-agentive-gentilic-place",
      directiveEs: "Algunos nombres de lugar derivan de un gentilicio agentivo preterito de posesion o no posesion.",
      engineSurface: "diagnostic gentilic frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-gentilic-ca-matrix",
      andrewsSection: "48.9.4",
      category: "ca-matrix-gentilic",
      directiveEs: "Los demas nombres de lugar pueden embederse en ca-tl con forma completa, e-ca, m-e-ca, variante silenciosa o te-ca.",
      engineSurface: "diagnostic gentilic frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-gentilic-spelling-ambiguity",
      andrewsSection: "48.9 notes",
      category: "gentilic-spelling-ambiguity",
      directiveEs: "La ortografia tradicional defectiva puede ocultar tla-n versus tlah; el gentilicio puede resolver parte de la ambiguedad.",
      engineSurface: "diagnostic gentilic frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson48-gentilic-incorporation",
      andrewsSection: "48.10",
      category: "gentilic-incorporation",
      directiveEs: "Un tronco gentilicio puede incorporarse en compuestos o embederse en nombres de lugar; debe distinguirse de entidad asociada.",
      engineSurface: "diagnostic extensions frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-gentilic-adjectival",
      andrewsSection: "48.11",
      category: "gentilic-adjectival-use",
      directiveEs: "Las CNN gentilicias pueden usarse adjetivalmente.",
      engineSurface: "diagnostic extensions frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-gentilic-collectivity",
      andrewsSection: "48.12",
      category: "gentilic-collectivity-yo",
      directiveEs: "Yo-tl crea colectividad gentilicia o caracteristica del pueblo; las formas posesivas permiten num1 cero o uh.",
      engineSurface: "diagnostic extensions frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    }), Object.freeze({
      id: "lesson48-profession-titles",
      andrewsSection: "48.13",
      category: "profession-title-extension",
      directiveEs: "Algunos gentilicios se lexicalizan como profesion o titulo; admiten absolutivo o posesivo y pueden formar pertinencia con yo-tl.",
      engineSurface: "diagnostic extensions frame",
      implementationState: "partial",
      redirectAction: "source-gated"
    })]);
    function clonePlaceGentilicNncLessonRecord(record) {
      if (!record || typeof record !== "object") {
        return record;
      }
      if (Array.isArray(record)) {
        return record.map(entry => clonePlaceGentilicNncLessonRecord(entry));
      }
      return Object.fromEntries(Object.entries(record).map(([key, value]) => [key, clonePlaceGentilicNncLessonRecord(value)]));
    }
    function getPlaceGentilicSubsectionInventory() {
      return LESSON48_PLACE_GENTILIC_SUBSECTION_INVENTORY.map(entry => ({
        ...entry,
        canvasRef: `ANDREWS_TRANSCRIPTION_CANVAS.md Lesson ${entry.andrewsSection}`,
        evidenceStatus: "direct-canvas-complete",
        orthographyStatus: "classical-canvas-realization",
        validationRefs: Array.from(LESSON48_PLACE_GENTILIC_VALIDATION_REFS)
      }));
    }
    function buildPlaceGentilicNncBoundaryMetadata() {
      const boundary = {
        kind: "place-gentilic-nnc-boundary",
        version: PLACE_GENTILIC_NNC_BOUNDARY_VERSION,
        lesson: 48,
        status: "complete",
        structuralSource: "ANDREWS_TRANSCRIPTION_CANVAS.md Lesson 48",
        targetAuthority: "typed Canvas Lesson 48 source and formation",
        generationAllowed: true,
        confirmedExamples: [],
        structuralQuestions: getPlaceGentilicNncStructuralQuestions(),
        boundaries: {
          hasOrdinaryNncGeneration: true,
          hasRelationalNncBoundary: true,
          hasPlaceGentilicUsageFrame: true,
          hasPlaceNameNncGeneration: true,
          hasGentilicNncGeneration: true,
          hasStaticPlaceData: false,
          hasStaticGentilicData: false,
          hasConfirmedFixtureData: false,
          changesOrdinaryNncGeneration: false,
          changesRelationalNncGeneration: false,
          changesNominalizationGeneration: false,
          changesRouteBehavior: true,
          treatsPlaceTranslationsAsEvidence: false,
          treatsProfessionLabelsAsEvidence: false
        },
        antiConflationRules: getPlaceGentilicNncAntiConflationRules()
      };
      return attachPlaceGentilicNncGrammarContract(boundary, {
        routeStage: "classify-boundary",
        morphBoundaryFrame: boundary
      });
    }
    function classifyPlaceGentilicNncCandidate({
      candidate = "",
      placeNameSource = "",
      gentilicSource = "",
      placeGentilicKind = "",
      associatedPlace = "",
      collectivity = "",
      evidenceSource = "",
      sourceGate = "",
      structuredSource = false,
      falsePositiveSource = "",
      sourceKind = "",
      sourceFrame = null,
      operationFrame = null
    } = {}) {
      const normalizedKind = normalizePlaceGentilicNncKind(placeGentilicKind);
      const normalizedFalsePositive = normalizePlaceGentilicNncFalsePositiveSource(falsePositiveSource);
      const hasEvidence = Boolean(String(evidenceSource || "").trim());
      const resolvedSourceFrame = sourceFrame && typeof sourceFrame === "object" ? sourceFrame : null;
      const requiresTypedOperation = normalizedKind !== PLACE_GENTILIC_NNC_KIND.unknown && normalizedFalsePositive === PLACE_GENTILIC_NNC_FALSE_POSITIVE_SOURCE.unknown;
      const blockedDiagnostic = requiresTypedOperation ? getPlaceGentilicNncBlockedDiagnostic({
        sourceFrame: resolvedSourceFrame,
        operationFrame
      }) : "";
      const sourceSurface = "";
      const canGenerate = false;
      const targetFormulaSlots = null;
      const targetSegmentFrames = [];
      const classification = {
        kind: "place-gentilic-nnc-candidate-classification",
        version: PLACE_GENTILIC_NNC_BOUNDARY_VERSION,
        candidate: String(candidate || ""),
        placeNameSource: String(placeNameSource || ""),
        gentilicSource: String(gentilicSource || ""),
        placeGentilicKind: normalizedKind,
        associatedPlace: String(associatedPlace || ""),
        collectivity: String(collectivity || ""),
        evidenceSource: String(evidenceSource || ""),
        sourceGate: String(sourceGate || ""),
        structuredSource: structuredSource === true,
        falsePositiveSource: normalizedFalsePositive,
        sourceKind: String(sourceKind || ""),
        ...(resolvedSourceFrame ? {
          sourceFrame: resolvedSourceFrame
        } : {}),
        ...(operationFrame ? {
          operationFrame
        } : {}),
        confirmed: canGenerate,
        supported: canGenerate,
        generationAllowed: canGenerate,
        surface: canGenerate ? sourceSurface : "",
        surfaceForms: canGenerate ? [sourceSurface] : [],
        ...(canGenerate ? {
          formulaSlots: targetFormulaSlots,
          targetSegmentFrames
        } : {}),
        diagnostics: [blockedDiagnostic || (hasEvidence ? "place-gentilic-nnc-needs-validation" : "place-gentilic-nnc-source-gate-required"), normalizedKind !== PLACE_GENTILIC_NNC_KIND.unknown ? "place-gentilic-nnc-kind-recognized" : "place-gentilic-nnc-kind-unconfirmed", normalizedFalsePositive !== PLACE_GENTILIC_NNC_FALSE_POSITIVE_SOURCE.unknown ? "place-gentilic-nnc-false-positive-source" : "place-gentilic-nnc-canonical-evaluator-required"],
        boundary: buildPlaceGentilicNncBoundaryMetadata()
      };
      return attachPlaceGentilicNncGrammarContract(classification, {
        routeStage: canGenerate ? "generate-structured-place-gentilic-nnc" : "classify-boundary",
        sourceInput: classification.candidate || classification.placeNameSource || classification.gentilicSource,
        generationAllowed: canGenerate,
        supported: canGenerate,
        evidenceSource: classification.sourceGate || classification.evidenceSource,
        surfaceForms: classification.surfaceForms,
        orthographyFrame: {
          spellingAuthority: "typed Classical Canvas realization",
          noExternalSurfaceImport: true,
          orthographyStatus: "canonical-evaluator-required",
          surface: classification.surface,
          surfaceForms: classification.surfaceForms,
          sourceFrame: resolvedSourceFrame,
          operationFrame
        },
        morphBoundaryFrame: classification.boundary,
        stemFrame: {
          stemKind: "place-gentilic-source-candidate",
          sourceStem: classification.placeNameSource || classification.gentilicSource,
          sourceKind: classification.placeGentilicKind,
          sourceGate: classification.sourceGate,
          targetStem: classification.surface,
          sourceFrame: resolvedSourceFrame,
          operationFrame
        },
        nuclearClauseFrame: canGenerate ? {
          formulaFamily: "place/gentilic NNC",
          placeGentilicKind: normalizedKind,
          associatedPlace: classification.associatedPlace,
          formulaSlots: targetFormulaSlots,
          targetSegmentFrames
        } : null,
        targetContract: {
          metadataKind: "place-gentilic-nnc-candidate-classification",
          generationAllowed: canGenerate,
          consumesRenderedInput: false,
          displayStringsAuthorizeGrammar: false
        }
      });
    }
    function buildPlaceGentilicNncUsageFrame({
      candidate = "",
      placeNameSource = "",
      gentilicSource = "",
      placeGentilicKind = "",
      usage = "",
      placeGroup = "",
      gentilicFormation = "",
      subjectReference = "",
      state = "",
      associatedPlace = "",
      collectivity = "",
      headNounstem = "",
      matrixStem = "",
      embeddedStem = "",
      sourcePlaceName = "",
      evidenceSource = "",
      sourceKind = "",
      translationLabel = ""
    } = {}) {
      const normalizedKind = normalizePlaceGentilicNncKind(placeGentilicKind);
      const normalizedUsage = normalizePlaceGentilicNncUsage(usage);
      const normalizedPlaceGroup = normalizePlaceGentilicNncPlaceGroup(placeGroup);
      const normalizedFormation = normalizePlaceGentilicNncGentilicFormation(gentilicFormation);
      const normalizedState = normalizePlaceGentilicNncState(state);
      const normalizedSubjectReference = normalizePlaceGentilicNncSubjectReference(subjectReference) || PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.unknown;
      const placeMatrix = String(matrixStem || getPlaceGentilicNncPlaceMatrix(normalizedPlaceGroup));
      const diagnostics = ["place-gentilic-nnc-usage-frame-non-generative"];
      let supported = true;
      if (normalizedKind === PLACE_GENTILIC_NNC_KIND.placeName && normalizedSubjectReference === PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.contextChosen) {
        supported = false;
        diagnostics.push("place-name-nnc-requires-unique-social-reference");
      }
      if (normalizedKind === PLACE_GENTILIC_NNC_KIND.gentilic && normalizedFormation === PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixPanEca) {
        diagnostics.push("gentilic-pan-e-ca-distinct-from-associated-entity-pan-ca");
      }
      if (normalizedKind === PLACE_GENTILIC_NNC_KIND.gentilicCollective || normalizedFormation === PLACE_GENTILIC_NNC_GENTILIC_FORMATION.collectivityYo) {
        diagnostics.push("gentilic-collectivity-yo-matrix");
      }
      if (String(translationLabel || "").trim()) {
        diagnostics.push("place-gentilic-nnc-translation-label-is-not-morphology");
      }
      const isProfession = normalizedKind === PLACE_GENTILIC_NNC_KIND.professionPlaceAssociation || normalizedFormation === PLACE_GENTILIC_NNC_GENTILIC_FORMATION.professionExtension;
      const isCollective = normalizedKind === PLACE_GENTILIC_NNC_KIND.gentilicCollective || normalizedFormation === PLACE_GENTILIC_NNC_GENTILIC_FORMATION.collectivityYo;
      const allowedStates = isProfession || isCollective ? [PLACE_GENTILIC_NNC_STATE.absolutive, PLACE_GENTILIC_NNC_STATE.possessive] : [PLACE_GENTILIC_NNC_STATE.absolutive];
      if (normalizedState !== PLACE_GENTILIC_NNC_STATE.unknown && !allowedStates.includes(normalizedState)) {
        supported = false;
        diagnostics.push("place-gentilic-nnc-state-not-allowed-for-kind");
      }
      const placeNameContract = normalizedKind === PLACE_GENTILIC_NNC_KIND.placeName ? {
        adverbializedSubjectPronoun: true,
        uniqueReferenceRequired: true,
        subjectReference: normalizedSubjectReference === PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.unknown ? PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.uniqueSocial : normalizedSubjectReference,
        contextualLocativeContrast: "ordinary adverbialized locative NNC has context-chosen reference",
        topographicalFeatureIsPlaceName: false,
        topographicalFeatureMayEmbedInPlaceName: true,
        functions: [PLACE_GENTILIC_NNC_USAGE.ordinary, PLACE_GENTILIC_NNC_USAGE.adverbial, PLACE_GENTILIC_NNC_USAGE.adjectival]
      } : null;
      const gentilicContract = normalizedKind === PLACE_GENTILIC_NNC_KIND.gentilic || normalizedKind === PLACE_GENTILIC_NNC_KIND.gentilicCollective || normalizedKind === PLACE_GENTILIC_NNC_KIND.professionPlaceAssociation ? {
        semanticRole: isProfession ? "profession-associated-with-place" : isCollective ? "collective-body-or-characteristic-of-people" : "human-associated-with-place",
        formation: normalizedFormation,
        headNounstem: String(headNounstem || ""),
        clauseStructure: normalizedFormation === PLACE_GENTILIC_NNC_GENTILIC_FORMATION.twoClauseConcatenate ? "place-name-adjoined-to-absolutive-head-nnc" : "",
        matrixStem: isCollective ? "yo" : normalizedFormation === PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixFullPlace || normalizedFormation === PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixPanEca || normalizedFormation === PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixCanMeca || normalizedFormation === PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixSilentReplacement || normalizedFormation === PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixManTlanTeca ? "ca" : String(matrixStem || ""),
        relationToAssociatedEntity: normalizedFormation === PLACE_GENTILIC_NNC_GENTILIC_FORMATION.caMatrixPanEca ? "gentilic pan-e-ca, not associated-entity pan-ca" : "",
        possessiveNum1Variants: isCollective ? ["zero", "uh"] : [],
        adjectivalUseAllowed: isCollective
      } : null;
      const frame = {
        kind: "place-gentilic-nnc-usage-frame",
        version: PLACE_GENTILIC_NNC_BOUNDARY_VERSION,
        lesson: 48,
        structuralSource: "ANDREWS_TRANSCRIPTION_CANVAS.md Lesson 48",
        targetAuthority: "typed Canvas Lesson 48 source and canonical realization",
        candidate: String(candidate || ""),
        placeNameSource: String(placeNameSource || ""),
        gentilicSource: String(gentilicSource || ""),
        placeGentilicKind: normalizedKind,
        usage: normalizedUsage,
        placeGroup: normalizedPlaceGroup,
        placeMatrix,
        gentilicFormation: normalizedFormation,
        state: normalizedState,
        allowedStates,
        associatedPlace: String(associatedPlace || ""),
        collectivity: String(collectivity || ""),
        embeddedStem: String(embeddedStem || ""),
        sourcePlaceName: String(sourcePlaceName || ""),
        evidenceSource: String(evidenceSource || ""),
        sourceKind: String(sourceKind || ""),
        placeNameContract,
        gentilicContract,
        supported,
        generationAllowed: false,
        generationContract: {
          frameGeneratesSurface: false,
          changesSurfaceForms: false,
          newWordGenerationAllowed: false
        },
        translationWarning: {
          labelsAreMorphology: false,
          translationLabel: String(translationLabel || ""),
          warning: "place, profession, and gentilic labels are translation-only unless typed Canvas morphology is sourced"
        },
        diagnostics,
        boundary: buildPlaceGentilicNncBoundaryMetadata()
      };
      return attachPlaceGentilicNncGrammarContract(frame, {
        routeStage: "describe-usage-frame",
        sourceInput: frame.candidate || frame.placeNameSource || frame.gentilicSource,
        supported,
        morphBoundaryFrame: frame.boundary,
        stemFrame: {
          stemKind: "place-gentilic-nounstem",
          sourceStem: frame.placeNameSource || frame.gentilicSource,
          matrix: frame.placeMatrix,
          embed: frame.embeddedStem,
          sourceKind: frame.placeGentilicKind
        },
        nuclearClauseFrame: frame
      });
    }

    function normalizePlaceGentilicNncToken(value = "") {
      return String(value ?? "").normalize("NFC").trim();
    }
    function normalizePlaceGentilicNncKey(value = "") {
      return normalizePlaceGentilicNncToken(value).toLowerCase().replace(/[\s_]+/gu, "-");
    }
    function normalizePlaceGentilicNncStem(value = "") {
      const stem = normalizePlaceGentilicNncToken(value)
        .replace(/[()[\]{}#]/gu, "")
        .replace(/\s+/gu, "")
        .replace(/^-+|-+$/gu, "");
      return stem && /^[\p{L}\p{M}Ø⎕0-]+$/u.test(stem) ? stem : "";
    }
    // Andrews 46.7, imported by 48.4.1: co after a consonant, c after
    // a vowel; tle (fire) is the stated lexical exception.
    function getPlaceGentilicNncCoCFormationOptions(embedStem = "") {
      const stem = realizePlaceGentilicNncCarrier(normalizePlaceGentilicNncStem(embedStem)).toLowerCase();
      if (!stem) return Object.freeze([]);
      return Object.freeze([stem === "tle" || !/[aeiouāēīō]$/u.test(stem) ? "co" : "c"]);
    }
    function getPlaceGentilicNncCoCBlockReason(formation = "", embedStem = "") {
      const matrix = formation === "co-affective-embed" ? "co" : formation;
      if (!["co", "c"].includes(matrix) || !embedStem) return "";
      return getPlaceGentilicNncCoCFormationOptions(embedStem).includes(matrix)
        ? "" : "place-co-c-source-final-segment-mismatch";
    }
    function realizePlaceGentilicNncCarrier(value = "") {
      return normalizePlaceGentilicNncToken(value)
        .split("-")
        .filter(part => part && !["0", "Ø", "⎕"].includes(part))
        .join("");
    }
    function findPlaceGentilicNncHostileAuthorityPath(value, path = "request") {
      if (!value || typeof value !== "object") return "";
      for (const [key, item] of Object.entries(value)) {
        const nextPath = `${path}.${key}`;
        if (PLACE_GENTILIC_NNC_HOSTILE_AUTHORITY_KEYS.includes(key)
          && item !== undefined && item !== null && item !== "") {
          return nextPath;
        }
        if (item && typeof item === "object") {
          const nested = findPlaceGentilicNncHostileAuthorityPath(item, nextPath);
          if (nested) return nested;
        }
      }
      return "";
    }
    function buildPlaceGentilicNncBlockedFrame(blockReason = "", request = {}, extra = {}) {
      const frame = Object.freeze({
        kind: "classical-nahuatl-place-gentilic-nnc-frame",
        version: 1,
        constructionKind: normalizePlaceGentilicNncKey(request.constructionKind || request.placeGentilicKind),
        formation: normalizePlaceGentilicNncKey(request.formation || request.placeFormation || request.gentilicFormation),
        authorizationStatus: "blocked",
        blockReason,
        stageOrder: PLACE_GENTILIC_NNC_GCD.stageOrder,
        gcdIdentity: PLACE_GENTILIC_NNC_GCD.identityId,
        lcmIdentity: PLACE_GENTILIC_NNC_LCM.identityId,
        typedFrameAuthority: true,
        callerSuppliedAuthorityAccepted: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        lessonMetadataAuthority: false,
        formulaRealization: "",
        wordSurface: "",
        sentenceSurface: "",
        ...extra
      });
      issuedPlaceGentilicNncFrames.add(frame);
      return frame;
    }
    function normalizePlaceGentilicNncConstructionKind(value = "") {
      const key = normalizePlaceGentilicNncKey(value);
      const aliases = {
        place: "place-name",
        "place-name-nnc": "place-name",
        gentile: "gentilic",
        collective: "gentilic-collective",
        collectivity: "gentilic-collective",
        profession: "profession-place-association",
        title: "profession-place-association"
      };
      const normalized = aliases[key] || key;
      return [
        "place-name",
        "gentilic",
        "gentilic-collective",
        "profession-place-association",
        "profession-pertinency",
        "gentilic-adjectival-use"
      ].includes(normalized) ? normalized : "";
    }
    function normalizePlaceGentilicNncFormation(value = "") {
      const key = normalizePlaceGentilicNncKey(value);
      const aliases = {
        "n-imperfect": "n-imperfect-active",
        "yan": "n-yan",
        "man": "n-man",
        "tlan": "n-tlan-vicinity",
        "can": "n-can",
        "preterit-agentive": "n-preterit-agentive",
        "action-noun": "n-action-noun",
        "pan": "pan-integrated",
        "connective-t-pan": "pan-connective-t",
        "compound-nahuac": "co-compound-nahuac",
        "compound-ixco": "co-compound-ixco",
        "compound-ticpac": "co-compound-ticpac",
        "titlan": "ti-tlan",
        "chan": "chan-supplementation",
        "tribal": "nonlocative-absolutive",
        "two-clause": "two-clause-concatenate",
        "full-place": "ca-full-place",
        "pan-e-ca": "ca-pan-eca",
        "can-meca": "ca-can-meca",
        "silent-replacement": "ca-co-c-silent",
        "ownerhood-silent": "ca-ownerhood-n-silent",
        "man-tlan-teca": "ca-man-tlan-teca"
      };
      return aliases[key] || key;
    }
    function hasPlaceGentilicNncExactResultField(request = {}) {
      return Boolean(
        request
        && typeof request === "object"
        && (Object.prototype.hasOwnProperty.call(request, "canonicalNncResult")
          || Object.prototype.hasOwnProperty.call(request, "canonicalVncResult")
          || Object.hasOwn(request, "canonicalAdjectivalResult"))
      );
    }
    function hasPlaceGentilicNncRawSourceFields(request = {}) {
      if (!request || typeof request !== "object") return false;
      if (Object.prototype.hasOwnProperty.call(request, "source")
        && request.source !== null
        && request.source !== undefined) {
        return true;
      }
      return [
        "embedStem",
        "sourceStem",
        "placeStem",
        "gentilicStem",
        "matrixStem",
        "headStem",
        "sourceVoice"
      ].some(key => normalizePlaceGentilicNncToken(request[key] || ""));
    }
    function resolvePlaceGentilicNncImperfectVncSource(request = {}) {
      const canonicalVncResult = request.canonicalVncResult;
      const blocked = blockReason => Object.freeze({
        kind: "classical-nahuatl-place-gentilic-exact-source-resolution",
        version: 1,
        authorizationStatus: "blocked",
        blockReason,
        source: Object.freeze({}),
        canonicalVncResult: null,
        exactVncResultIdentityPreserved: false,
        availableFormations: Object.freeze([])
      });
      if (Object.prototype.hasOwnProperty.call(request, "canonicalNncResult")) {
        return blocked("canonical-vnc-and-nnc-results-are-mutually-exclusive");
      }
      if (hasPlaceGentilicNncRawSourceFields(request)) {
        return blocked("canonical-vnc-result-and-raw-source-are-mutually-exclusive");
      }
      const application = targetObject.isClassicalNahuatlVncSentenceResultFrame?.(
        canonicalVncResult
      ) === true ? canonicalVncResult.vncApplicationFrame : canonicalVncResult;
      if (targetObject.isClassicalNahuatlVncApplicationFrame?.(application) !== true
        || application.authorizationStatus !== "authorized") {
        return blocked("exact-owner-issued-imperfect-vnc-result-required");
      }
      const nucleus = application.resultFrame;
      const projection = targetObject.getClassicalNahuatlVncContinuationSourceConstituents?.(
        canonicalVncResult
      );
      const typedSlotFrame = nucleus?.finalTypedVncSlotFrame;
      if (!projection
        || projection.projectionRole !== "read-only-source-constituents"
        || projection.grammarAuthority !== false
        || targetObject.isClassicalNahuatlVncSlotFrame?.(typedSlotFrame) !== true
        || normalizePlaceGentilicNncKey(application.normalizedRequest?.tense) !== "imperfect"
        || normalizePlaceGentilicNncToken(typedSlotFrame.slots?.predicate?.tns) !== "ya") {
        return blocked("exact-owner-issued-imperfect-vnc-result-required");
      }
      const voiceOperation = normalizePlaceGentilicNncKey(nucleus.selectedVoiceOperation);
      const active = ["active", "inherent-impersonal"].includes(voiceOperation);
      if (!active && !["passive", "impersonal"].includes(voiceOperation)) {
        return blocked("imperfect-vnc-source-voice-not-supported");
      }
      const availableFormations = Object.freeze([
        active ? "n-imperfect-active" : "n-imperfect-nonactive"
      ]);
      const constructionKind = normalizePlaceGentilicNncConstructionKind(
        request.constructionKind || request.placeGentilicKind
      );
      const formation = normalizePlaceGentilicNncFormation(
        request.formation || request.placeFormation || request.gentilicFormation
      );
      if ((constructionKind && constructionKind !== "place-name")
        || (formation && !availableFormations.includes(formation))) {
        return blocked("imperfect-vnc-source-formation-mismatch");
      }
      // Andrews 46.4 supplies the nominalization, including the source
      // subject's transformation into a possessor. 48.2.1 changes its use
      // into a place-name; a Formation selection cannot manufacture voice.
      const inherent = voiceOperation === "inherent-impersonal";
      const sourceFormation = inherent || voiceOperation === "impersonal"
        ? "imperfect-impersonal"
        : `imperfect-${voiceOperation}`;
      const incorporatedAdverb = normalizePlaceGentilicNncToken(
        application.normalizedRequest?.incorporatedAdverb
      );
      const nominalizedSourceState = inherent || voiceOperation === "impersonal"
        || (active && incorporatedAdverb) ? "absolutive" : "possessive";
      const nominalization = targetObject.requestClassicalRelationalNncResult?.({
        nounstem: {
          kind: "classical-nahuatl-nnc-nounstem-request",
          stemId: "n-locative",
          operation: "relational-nnc",
          formation: "option-two",
          sourceFormation,
          sourceMode: "embed-matrix",
          upstreamResult: application
        },
        state: nominalizedSourceState,
        possessorId: nucleus.selectedMachineryFrame?.subject || projection.sourceSubject,
        subjectMode: "adverbialized",
        subjectId: "3common"
      });
      if (targetObject.isClassicalNahuatlRelationalResult?.(nominalization) !== true
        || nominalization.sourceFrame?.upstreamSourceCarrier?.ownerResult !== application) {
        return blocked("owner-issued-imperfect-predicate-nominalization-required");
      }
      const nominalizedStem = normalizePlaceGentilicNncStem(
        nominalization.nncSlotFrame?.slots?.predicate?.stem
      );
      if (!/-yā-n$/u.test(nominalizedStem)) {
        return blocked("owner-issued-imperfect-predicate-nominalization-required");
      }
      // The relational owner already realizes protected yā before n (46.4).
      // Preserve its authenticated predicate instead of expecting an earlier
      // unlengthened intermediate and realizing the boundary a second time.
      const nominalizedImperfectPredicateStem = nominalizedStem;
      const sourceVoice = active ? "active" : voiceOperation;
      return Object.freeze({
        kind: "classical-nahuatl-place-gentilic-exact-source-resolution",
        version: 1,
        authorizationStatus: "authorized",
        blockReason: "",
        source: Object.freeze({
          embedStem: nominalizedImperfectPredicateStem.replace(/-n$/u, ""),
          sourceVoice,
          nominalizedImperfectPredicateStem,
          nominalizedSourceState,
          nominalizedSourceStateFrame: nominalization.nncSlotFrame.slots.state,
          canonicalImperfectNominalizationResult: nominalization
        }),
        canonicalVncResult,
        canonicalVncNucleusResult: nucleus,
        canonicalVncTypedSlotFrame: typedSlotFrame,
        canonicalVncSourceProjection: projection,
        canonicalImperfectNominalizationResult: nominalization,
        exactVncResultIdentityPreserved: true,
        availableConstructionKinds: Object.freeze(["place-name"]),
        availableFormations,
        sourceVoice,
        sourceVoiceOperation: voiceOperation,
        sourceTense: "imperfect",
        callerSuppliedSourceStringsAccepted: false,
        grammarAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
    }
    function getPlaceGentilicNncExactSourceProjection(result) {
      if (targetObject.isClassicalNahuatlRelationalResult?.(result) === true
        && result.sourceFrame?.formationId === "perfective-active"
        && result.sourceFrame.possessorId === "3sg") {
        const finite = result.sourceFrame.upstreamSourceCarrier?.ownerResult;
        const core = stripPlaceGentilicNncEnding(result.nncSlotFrame?.slots?.predicate?.stem || "", "-yā-n");
        if (core === "xol-o-ch-a-uh" && finite?.resultFrame?.selectedVoiceOperation === "active"
          && finite.normalizedRequest?.tense === "preterit"
          && finite.normalizedRequest.sourceStem === "xol-o-ch-a-hui") {
          const remembered = placeGentilicNncSourceProjections.get(result);
          if (remembered) return remembered;
          const projection = Object.freeze({
            nncType: "perfective-locative-place-source",
            canonicalResultFrame: result, sourceIdentityStem: core,
            projectionRole: "read-only-source-constituents", grammarAuthority: false,
          });
          placeGentilicNncSourceProjections.set(result, projection);
          return projection;
        }
      }
      if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(result) === true) {
        return targetObject.getClassicalNahuatlNncContinuationSourceConstituents?.(result) || null;
      }
      // The derived stem is already owned by the formation. Do not turn a
      // locative or a gentilic into a new ordinary clause to recover its stem.
      if (issuedPlaceGentilicNncFrames.has(result)
        && isPlaceGentilicNncFrame(result)
        && result.authorizationStatus === "authorized") {
        const existing = placeGentilicNncSourceProjections.get(result);
        if (existing) return existing;
        const stem = result.formationFrame.derivedStem || result.sourceAnalysis.gentilicStem;
        if (!stem) return null;
        const projection = Object.freeze({
          kind: "classical-nahuatl-place-gentilic-nnc-source-projection",
          version: 1, nncType: result.constructionKind,
          canonicalResultFrame: result,
          canonicalSourceFrame: result.sourceAnalysis,
          canonicalOperationFrame: result.formationFrame,
          typedSlotFrame: result.finiteFrame?.typedSlotFrame || null,
          sourceIdentityStem: stem, predicateStem: stem,
          sourceNounClass: result.agreementFrame?.typedSlotFrame?.nounClass || "",
          state: result.state, possessor: "",
          projectionRole: "read-only-source-constituents",
          continuationMode: "licensed-operation-only", grammarAuthority: false,
          formulaStringAuthority: false, surfaceStringAuthority: false,
        });
        placeGentilicNncSourceProjections.set(result, projection);
        return projection;
      }
      const citation = targetObject.getClassicalNahuatlPatientiveNncRestrictedUseCitationProjection?.(result);
      if (targetObject.isClassicalNahuatlPatientiveNncRestrictedUseCitationProjection?.(citation) !== true
        || citation.canonicalResultFrame !== result) return null;
      const existing = patientiveNncSourceProjections.get(result);
      if (existing) return existing;
      const projection = Object.freeze({
        kind: "classical-nahuatl-patientive-nnc-place-source-projection",
        version: 1, nncType: "patientive",
        canonicalResultFrame: result,
        canonicalSourceFrame: citation.canonicalSourceFrame,
        canonicalOperationFrame: citation.canonicalOperationFrame,
        canonicalCitationProjection: citation,
        typedSlotFrame: citation.typedSlotFrame,
        sourceIdentityStem: citation.stem, predicateStem: citation.sourcePredicateStem,
        sourceNounClass: citation.nounClass, state: citation.sourceState,
        possessor: result.canonicalResult.possessor || "",
        projectionRole: "read-only-source-constituents",
        continuationMode: "licensed-operation-only", grammarAuthority: false,
        formulaStringAuthority: false, surfaceStringAuthority: false,
      });
      patientiveNncSourceProjections.set(result, projection);
      return projection;
    }
    function buildClassicalNahuatlPlaceNominalSourceFrame(request = {}) {
      const embedStem = normalizePlaceGentilicNncStem(request.embedStem);
      const matrixStem = normalizePlaceGentilicNncStem(request.matrixStem);
      const analysis = PLACE_NOMINAL_EMBED_ANALYSES[embedStem];
      const invalid = Reflect.ownKeys(request).some(key => !["embedStem", "matrixStem"].includes(key));
      const blockReason = invalid ? "place-nominal-source-rank-is-owner-derived"
        : !analysis ? "place-nominal-embed-analysis-required"
          : matrixStem !== "to" ? "place-nominal-site-matrix-required" : "";
      const key = `${embedStem}:${matrixStem}`;
      if (!blockReason && placeNominalSourceCache.has(key)) return placeNominalSourceCache.get(key);
      const frame = Object.freeze({kind: "classical-nahuatl-place-nominal-source-frame", version: 1,
        authorizationStatus: blockReason ? "blocked" : "authorized", blockReason,
        sourceRank: "nominal-compound-stem", embedStem, matrixStem,
        stem: blockReason ? "" : `${embedStem}-${matrixStem}`,
        sourceConstituents: Object.freeze([embedStem, matrixStem]),
        embedRank: analysis?.rank || "", embedMeaning: analysis?.meaning || "",
        embedCitation: analysis?.citation || "", matrixRank: "matrix-only-nominal-stem", matrixMeaning: "site",
        ordinaryNncAuthorized: false, finiteVncAuthorized: false,
        callerSuppliedAuthorityAccepted: false, grammarAuthority: false});
      if (!blockReason) {
        issuedPlaceNominalSources.add(frame);
        placeNominalSourceCache.set(key, frame);
        recordPortableSource(frame, "nnc:place-nominal-source", [{embedStem, matrixStem}]);
      }
      return frame;
    }
    function isClassicalNahuatlPlaceNominalSourceFrame(frame = null) {
      return Boolean(frame && issuedPlaceNominalSources.has(frame) && Object.isFrozen(frame)
        && frame.authorizationStatus === "authorized" && frame.sourceRank === "nominal-compound-stem");
    }
    function issueClassicalNahuatlPlaceNominalBindingFrame(exactSourceFrame = null, selections = {}) {
      const valid = isClassicalNahuatlPlaceNominalSourceFrame(exactSourceFrame);
      const invalid = !selections || typeof selections !== "object" || Array.isArray(selections)
        || Reflect.ownKeys(selections).some(key => !["constructionKind", "formation"].includes(key));
      const option = value => Object.freeze({optionId: value, label: value, availabilityStatus: "available", grammarAuthority: false});
      const choiceOptionProjection = Object.freeze({constructionKind: Object.freeze([option("place-name")]), formation: Object.freeze([option("n-can")])});
      const mismatch = !invalid && Object.entries(selections).some(([key,value]) => !choiceOptionProjection[key]?.some(record => record.optionId === value));
      const requiredChoiceIds = Object.freeze(valid && !invalid && !mismatch ? Object.keys(choiceOptionProjection).filter(key => !selections[key]) : []);
      let blockReason = !valid ? "exact-issued-place-nominal-source-required"
        : invalid ? "place-nominal-selection-not-supported" : mismatch ? "place-nominal-selection-not-licensed" : "";
      const request = valid && !blockReason && !requiredChoiceIds.length ? Object.freeze({
        canonicalNominalSourceFrame: exactSourceFrame, constructionKind: selections.constructionKind,
        formation: selections.formation, usage: "adverbial", state: "absolutive",
        subjectReference: "unique-socially-designated-place"}) : null;
      if (request) {
        const preflight = evaluatePlaceGentilicNnc(request);
        if (preflight.authorizationStatus !== "authorized") blockReason = preflight.blockReason;
      }
      const bindingStatus = blockReason ? "rejected" : requiredChoiceIds.length ? "choices-required" : "ready";
      const frame = Object.freeze({kind: "classical-nahuatl-place-nominal-binding-frame", version: 1,
        authorizationStatus: blockReason ? "blocked" : "authorized", bindingStatus, blockReason,
        exactSourceFrame: valid ? exactSourceFrame : null, callerSelections: Object.freeze(invalid ? {} : {...selections}),
        effectiveSelections: Object.freeze(invalid ? {} : {...selections}), requiredChoiceIds, choiceOptionProjection,
        ownerRequest: bindingStatus === "ready" ? request : null,
        executionArgs: Object.freeze(bindingStatus === "ready" ? [request] : []), grammarAuthority: false});
      placeNominalBindings.set(frame, {source: valid ? exactSourceFrame : null, request});return frame;
    }
    function isClassicalNahuatlPlaceNominalBindingFrame(frame = null) {
      const context = placeNominalBindings.get(frame);
      return Boolean(context && Object.isFrozen(frame) && frame.exactSourceFrame === context.source
        && (!context.source || isClassicalNahuatlPlaceNominalSourceFrame(context.source))
        && ["ready", "choices-required", "rejected"].includes(frame.bindingStatus)
        && (frame.bindingStatus !== "ready" || frame.ownerRequest === context.request
          && frame.executionArgs[0] === context.request && context.request.canonicalNominalSourceFrame === context.source));
    }
    const concatenatedGentilicHeads = Object.freeze(["tlāca", "cal-ca", "cal", "chān-eh"]);
    function resolvePlaceGentilicNncExactSource(request = {}) {
      if (Object.hasOwn(request, "canonicalAdjectivalResult")) {
        const adjectival = request.canonicalAdjectivalResult;
        const [head, modifier] = adjectival?.selectedClauses || [];
        const requested = normalizePlaceGentilicNncFormation(request.formation);
        const eligible = (!request.constructionKind || request.constructionKind === "place-name")
          && !["canonicalNncResult", "canonicalVncResult", "canonicalNominalSourceFrame"]
            .some(key => Object.hasOwn(request, key))
          && !hasPlaceGentilicNncRawSourceFields(request) && !Object.hasOwn(request, "outerNumber")
          && targetObject.isClassicalNahuatlResultFrame?.(adjectival) === true
          && adjectival.authorizationStatus === "authorized"
          && adjectival.operationKind === "adjectival-modification"
          && adjectival.topology === "ordinary"
          && adjectival.adjunctor === "none" && adjectival.selectedClauses.length === 2
          && head?.role === "head" && modifier?.role === "modifier";
        const compound = eligible ? [
          ["c", head.formula === "#0-0(tepē)tl-0#" && modifier.formula === "#0-0(tlīl-i-uh-0)qui-0#",
            "Tepē", "Tlīliuhqui-Tepēc", "0-0-Tlīl-i-uh-0-qui-0+0-0-Tepē-c"],
          ["n-tlan-vicinity", head.predicateStem === "mōl" && modifier.predicateStem === "huē-i",
            "Mōl", "Huēi-Mōllān", "0-0-Huē-i-0-0+0-0-Mōl-lā-n"],
          ["co", head.predicateStem === "te-nāmi" && modifier.predicateStem === "huē-i",
            "Te-nān", "Huēi-Tenānco", "0-0-Huē-i-0-0+0-0-Te-nān-co"],
          ["pan-integrated", head.formula === "#0-0(mīl)li-0#" && modifier.predicateStem === "huē-i",
            "Mīl", "Huēi Mīlpan", "0-0-Huē-i-0-0+0-0-Mīl-pan"],
          ["n-can", head.predicateStem === "ix-tlā-hua" && modifier.formula === "#0-0(huē-i-ya-0)c-0#",
            "Ix-tlā-hua", "Huēiyac-Ixtlāhuacān", "0-0-Huē-i-ya-0-c-0+0-0-Ix-tlā-hua-cā-n"],
          ["n-adjectival-modification", head.formula === "#0-0(cōā)tl-0#" && modifier.formula === "#0-0(xo-xō-uh-0)⎕-0#",
            "cōā", "Cōātl-Xoxōuhcān", "0-0-cōā-tl-0+0-0-xo-xō-uh-0-cā-n"],
          ["n-adjectival-modification", head.formula === "#0-0(tepē)tl-0#" && modifier.formula === "#0-0(huē-i-ya-0)c-0#",
            "tepē", "Tepētl-Huēiyacān", "0-0-tepē-tl-0+0-0-huē-i-ya-0-cā-n"],
        ].find(([formation, licensed]) => licensed && (!requested || requested === formation)
          && adjectival.order === (formation === "n-adjectival-modification" ? "head-modifier" : "modifier-head-preposed")) : null;
        if (compound) {
          const [formation, , embedStem, wordSurface, formulaStem] = compound;
          return Object.freeze({
            authorizationStatus: "authorized", blockReason: "",
            source: Object.freeze({embedStem}), canonicalAdjectivalResult: adjectival,
            availableConstructionKinds: Object.freeze(["place-name"]),
            availableFormations: Object.freeze([formation]),
            nominalAdjectivalCompound: Object.freeze({adjectival, wordSurface, formulaStem}),
          });
        }
        return Object.freeze({authorizationStatus:"blocked",
          blockReason:"exact-adjectival-place-source-not-licensed",source:Object.freeze({})});
      }
      if (Object.hasOwn(request, "canonicalNominalSourceFrame")) {
        const exact = request.canonicalNominalSourceFrame;
        const valid = isClassicalNahuatlPlaceNominalSourceFrame(exact);
        const conflicting = hasPlaceGentilicNncRawSourceFields(request)
          || hasPlaceGentilicNncExactResultField(request);
        const licensed = normalizePlaceGentilicNncConstructionKind(request.constructionKind) === "place-name"
          && normalizePlaceGentilicNncFormation(request.formation) === "n-can";
        const blockReason = !valid ? "exact-issued-place-nominal-source-required"
          : conflicting ? "place-nominal-source-and-raw-or-result-source-are-mutually-exclusive"
            : !licensed ? "place-nominal-source-formation-not-licensed" : "";
        const embedStem = blockReason ? "" : exact.embedRank === "ordinary-nounstem"
          ? exact.stem.replace(/^./u, initial => initial.toUpperCase()) : exact.stem;
        return Object.freeze({authorizationStatus: blockReason ? "blocked" : "authorized", blockReason,
          source: Object.freeze(!blockReason ? {embedStem, structure: "nominal-site-compound"} : {}),
          canonicalNominalSourceFrame: !blockReason ? exact : null,
          canonicalNncResult: null, canonicalNncSourceProjection: null, exactNncResultIdentityPreserved: false});
      }
      if (Object.prototype.hasOwnProperty.call(request, "canonicalVncResult")) {
        return resolvePlaceGentilicNncImperfectVncSource(request);
      }
      const temporalAgentive = request.canonicalNncResult;
      const temporalVerb = temporalAgentive?.sourceFrame?.canonicalVncResult;
      if ((!request.constructionKind || request.constructionKind === "place-name")
        && (!request.formation || request.formation === "n-preterit-agentive")
        && (!request.usage || request.usage === "adverbial")
        && !hasPlaceGentilicNncRawSourceFields(request)
        && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(temporalAgentive) === true
        && temporalAgentive.operationFrame?.nominalizationKind === "preterit-agentive"
        && targetObject.isClassicalNahuatlVncApplicationFrame?.(temporalVerb) === true
        && temporalVerb.normalizedRequest?.sourceStem === "āyi"
        && temporalVerb.normalizedRequest.tense === "preterit"
        && temporalAgentive.formulaRealization === "#0-0(āx-0)⎕-0#") {
        return Object.freeze({
          authorizationStatus: "authorized", blockReason: "",
          source: Object.freeze({embedStem: "āx-0"}),
          canonicalNncResult: temporalAgentive, exactNncResultIdentityPreserved: true,
          availableConstructionKinds: Object.freeze(["place-name"]),
          availableFormations: Object.freeze(["n-preterit-agentive"]),
          integratedPossessorCompound: Object.freeze({
            whole: temporalAgentive, wordSurface: "āxcān", formulaStem: "āx-0-cā-n",
          }),
        });
      }
      const name = request.canonicalNncResult;
      if ((!request.constructionKind || request.constructionKind === "place-name")
        && (!request.usage || request.usage === "adverbial")
        && !hasPlaceGentilicNncRawSourceFields(request)
        && targetObject.isPersonalNameNncResult?.(name) === true
        && name.typedSlotFrame?.outerSubject?.person === "3sg") {
        const resolution = name.exactSourceResolution;
        const source = resolution?.canonicalSourceResult;
        const sourceStem = source?.sourceFrame?.stem;
        const predicate = source?.typedSlotFrame?.slots?.predicate?.stem;
        const ordinary = targetObject.isClassicalNahuatlOrdinaryNncResult?.(source) === true
          && source.operationFrame?.subject === "3sg";
        const compound = source?.sourceAuthorizationFrame?.lexicalFacts;
        const possessor = source?.operationFrame?.possessor;
        const family = resolution?.selectedSourceFamily;
        const nominalizedVerb = source?.sourceFrame?.canonicalVncResult;
        const ancestry = nominalizedVerb?.sourceAuthorizationFrame?.lexicalFacts;
        const records = [
          ["n-tlan-vicinity", family === "absolutive-state-truncated-inner-number"
            && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(source) === true
            && source.constructionKind === "patientive" && source.sourceFrame?.sourceStem === "xip-ē-hua",
          "Xip-e", "Xipetlān", "0-0-Xip-e-⎕-⎕+tlā-n"],
          ["c", family === "calendar-single-nucleus" && predicate === "mā-cu-ī-l-xō-chi",
            "Mā-cu-i-l-xō-chi", "Mācuilxōchic", "0-0-Mā-cu-i-l-xō-chi-⎕-⎕+c"],
          ["co", family === "absolutive-state-nnc" && predicate === "huitz-tzil-ōpōch"
            && compound?.capturedEmbedResult?.sourceFrame?.stem === "huitz-tzil"
            && compound.capturedMatrixNncResult?.sourceFrame?.stem === "ōpōch",
          "Huitz-tzil-ōpōch", "Huitztzilōpōchco", "0-0-Huitz-tzil-ōpōch-⎕-⎕+co"],
          ["co", family === "absolutive-state-nnc" && ordinary && sourceStem === "Yō-pih"
            && source.sourceFrame.sourceClass === "zero",
          "Yō-pih", "Yōpihco", "0-0-Yō-pih-⎕-⎕+co"],
          ["co", family === "possessive-state-nnc" && ordinary && sourceStem === "tēuc"
            && possessor === "1pl" && source.stemOperation?.predicateFormation === "tec-title",
          "T-o-tēc", "Totēcco", "0-0-T-o-tēc-⎕-⎕+co"],
          ["ti-tlan", family === "possessive-state-nnc" && ordinary && sourceStem === "cih"
            && source.sourceFrame.sourceClass === "tli-1" && possessor === "1pl",
          "T-o-cih", "Tocihtitlan", "0-0-T-o-cih-⎕-⎕+ti-tlan"],
          ["n-preterit-agentive", family === "preterit-as-present-agentive"
            && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(source) === true
            && source.operationFrame?.nominalizationKind === "preterit-agentive"
            && ancestry?.capturedEmbedResult?.sourceFrame?.stem === "tlāl"
            && ancestry.capturedMatrixVncResult?.normalizedRequest?.sourceStem === "o",
          "Tlāl-o-0", "Tlālocān", "0-0-Tlāl-o-0-cā-0-0+n"],
        ];
        const selected = records.find(([formation, licensed]) =>
          licensed && (!request.formation || request.formation === formation));
        if (selected) {
          const [formation, , embedStem, wordSurface, formulaStem] = selected;
          const capture = targetObject.captureClassicalGrammarApplicationResult?.(name, "place-name-source");
          if (targetObject.isClassicalGrammarApplicationResultCapture?.(capture, "place-name-source") === true
            && capture.applicationResult?.operationId === "nnc:personal-name"
            && capture.applicationResult.canonicalResult === name) {
            return Object.freeze({
              authorizationStatus: "authorized", blockReason: "", source: Object.freeze({embedStem}),
              canonicalNncResult: name, exactNncResultIdentityPreserved: true,
              availableConstructionKinds: Object.freeze(["place-name"]),
              availableFormations: Object.freeze([formation]),
              integratedPossessorCompound: Object.freeze({whole: name, wordSurface, formulaStem}),
            });
          }
        }
      }
      const perfectiveParent = request.canonicalNncResult;
      if (perfectiveParent && (!request.constructionKind || request.constructionKind === "place-name")
        && (!request.formation || request.formation === "n-yan")
        && !hasPlaceGentilicNncRawSourceFields(request)) {
        const supplemented = targetObject.isClassicalNahuatlSupplementationFrame?.(perfectiveParent) === true;
        const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
        const principal = supplemented ? sourceOf?.(perfectiveParent.principalClause) : perfectiveParent;
        const possessor = supplemented ? sourceOf?.(perfectiveParent.supplementClause) : null;
        const finite = principal?.sourceFrame?.upstreamSourceCarrier?.ownerResult;
        const core = stripPlaceGentilicNncEnding(principal?.nncSlotFrame?.slots?.predicate?.stem || "", "-yā-n");
        const common = targetObject.isClassicalNahuatlRelationalResult?.(principal) === true
          && principal.sourceFrame?.formationId === "perfective-active"
          && principal.sourceFrame.possessorId === "3sg"
          && finite?.normalizedRequest?.tense === "preterit"
          && finite.resultFrame?.selectedVoiceOperation === "active";
        const wrinkle = common && !supplemented && core === "xol-o-ch-a-uh"
          && finite.normalizedRequest.sourceStem === "xol-o-ch-a-hui";
        const water = common && supplemented
          && perfectiveParent.referenceFrame?.headRole === "possessor"
          && perfectiveParent.referenceFrame.referenceIdentityUnified === true
          && perfectiveParent.linearizationFrame?.order === "supplement-first"
          && !perfectiveParent.adjunctorCustodyFrame?.exactMarkerResult
          && targetObject.isClassicalNahuatlOrdinaryNncResult?.(possessor) === true
          && possessor.sourceFrame?.stem === "ā" && possessor.wordSurface === "ātl";
        const sink = water && core === "tlāl-ac" && finite.normalizedRequest.sourceStem === "tlāl-ac-i";
        const rest = water && core === "cē-uh" && finite.normalizedRequest.sourceStem === "cē-hui";
        if (wrinkle || sink || rest) {
          const name = Object.freeze({
            whole: perfectiveParent, parent: perfectiveParent, principal, possessor, finite, core,
            wordSurface: rest ? "Ātl-Īcēuhyān" : sink ? "Ātl-Ītlālacyān" : "Xolochauhyān",
            formulaStem: rest ? "0-0-Ā-tl-0+0-0-Ī-0-cēuh-yā-n"
              : sink ? "0-0-Ā-tl-0+0-0-Ī-0-tlāl-ac-yā-n" : "Xol-o-ch-a-uh-yā-n",
            num1: sink ? "0" : "⎕",
          });
          return Object.freeze({
            authorizationStatus: "authorized", blockReason: "", source: Object.freeze({embedStem: core}),
            canonicalNncResult: perfectiveParent, exactNncResultIdentityPreserved: true,
            availableConstructionKinds: Object.freeze(["place-name"]),
            availableFormations: Object.freeze(["n-yan"]),
            integratedPossessorCompound: name, perfectivePlaceName: name,
          });
        }
      }
      const actionParent = request.canonicalNncResult;
      if (targetObject.isClassicalNahuatlSupplementationFrame?.(actionParent) === true
        && (!request.constructionKind || request.constructionKind === "place-name")
        && (!request.formation || request.formation === "n-action-noun")
        && !hasPlaceGentilicNncRawSourceFields(request)
        && actionParent.referenceFrame?.headRole === "possessor"
        && actionParent.referenceFrame.referenceIdentityUnified === true
        && actionParent.linearizationFrame?.order === "supplement-first"
        && !actionParent.adjunctorCustodyFrame?.exactMarkerResult) {
        const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
        const principal = sourceOf?.(actionParent.principalClause);
        const possessor = sourceOf?.(actionParent.supplementClause);
        const adjective = targetObject.isClassicalNahuatlResultFrame?.(possessor) === true
          && possessor.operationKind === "adjectival-modification" && possessor.topology === "ordinary"
          && possessor.adjunctor === "none" && possessor.selectedClauses?.length === 2;
        const head = adjective ? possessor.selectedClauses.find(part => part.role === "head")?.formula : "";
        const modifier = adjective ? possessor.selectedClauses.find(part => part.role === "modifier")?.formula : "";
        const ordinary = targetObject.isClassicalNahuatlOrdinaryNncResult?.(possessor) === true
          ? possessor.formulaRealization : "";
        const actionPlace = targetObject.isClassicalNahuatlRelationalResult?.(principal) === true
          && principal.sourceFrame?.formationId === "active-action"
          ? [
            ["#Ø-Ø+ī-Ø(man-ca-n)Ø-Ø#", "#0-0(ā)tl-0#", "#0-0(xo-xō-uh-0)qui-0#", "", "head-modifier",
              "man", "Ātl-Xoxōuhqui-Īmancān", "0-0-Ā-tl-0+0-0-Xo-xō-uh-0-qui-0+0-0-Ī-0-man-cā-n"],
            ["#Ø-Ø+ī-Ø(on-o-ca-n)Ø-Ø#", "#0-0(cōā)tl-0#", "#0-0(iztā-0)c-0#", "", "modifier-head-preposed",
              "on-o", "Iztāc-Cōātl-Īonocān", "0-0-Izta-0-c-0+0-0-Coa-tl-0+0-0-i-0-on-o-cā-n"],
            ["#Ø-Ø+ī-Ø(hca-ca-n)Ø-Ø#", "#0-0(huexō)tl-0#", "#0-0(iztā-0)c-0#", "", "modifier-head-preposed",
              "hca", "Iztāc-Huexōtl-Īhcacān", "0-0-Izta-0-c-0+0-0-Hue-xo-tl-0+0-0-I-0-hca-cā-n"],
            ["#Ø-Ø+ī-Ø(on-o-ca-n)Ø-Ø#", "", "", "#0-0(toz-pal-ā)tl-0#", "",
              "on-o", "Tozpalātl-Īonocān", "0-0-Toz-pal-ā-tl-0+0-0-Ī-0-on-o-cā-n"],
          ].find(([principalFormula, headFormula, modifierFormula, ordinaryFormula, order]) =>
            principal.formula === principalFormula && head === headFormula && modifier === modifierFormula
            && ordinary === ordinaryFormula && (!order || possessor.order === order))
          : null;
        if (actionPlace) {
          const [, , , , , embedStem, wordSurface, formulaStem] = actionPlace;
          return Object.freeze({
            authorizationStatus: "authorized", blockReason: "",
            source: Object.freeze({embedStem}),
            canonicalNncResult: actionParent, exactNncResultIdentityPreserved: true,
            availableConstructionKinds: Object.freeze(["place-name"]),
            availableFormations: Object.freeze(["n-action-noun"]),
            integratedPossessorCompound: Object.freeze({
              whole: actionParent, principal, possessor, num1: "⎕",
              wordSurface, formulaStem,
            }),
          });
        }
      }
      const locative = request.canonicalNncResult;
      const selected = locative?.sourceFrame?.selectedImperfectPredicateSource;
      if ((!request.constructionKind || request.constructionKind === "place-name")
        && (!request.formation || request.formation === "n-imperfect-active")
        && !hasPlaceGentilicNncRawSourceFields(request)
        && targetObject.isClassicalNahuatlRelationalResult?.(locative) === true
        && targetObject.isClassicalNahuatlSelectedImperfectPredicateSourceFrame?.(selected) === true
        && selected.documentedSourceAnalysis?.placeName === true
        && locative.sourceFrame.upstreamSourceCarrier?.canonicalSelectedSourceFrame === selected
        && locative.sourceFrame.state === "absolutive"
        && locative.sourceFrame.subjectMode === "adverbialized") {
        const stem = locative.nncSlotFrame.slots.predicate.stem;
        return Object.freeze({
          authorizationStatus: "authorized", blockReason: "",
          source: Object.freeze({embedStem: stem, sourceVoice: "active"}),
          canonicalNncResult: locative, exactNncResultIdentityPreserved: true,
          availableConstructionKinds: Object.freeze(["place-name"]),
          availableFormations: Object.freeze(["n-imperfect-active"]),
          incorporatedImperfectPlace: Object.freeze({locative, selected,
            formulaStem: stem[0].toLocaleUpperCase() + stem.slice(1)}),
        });
      }
      const imperfectParent = request.canonicalNncResult;
      if (targetObject.isClassicalNahuatlSupplementationFrame?.(imperfectParent) === true
        && (!request.constructionKind || request.constructionKind === "place-name")
        && (!request.formation || request.formation === "n-imperfect-active")
        && !hasPlaceGentilicNncRawSourceFields(request)
        && imperfectParent.referenceFrame?.headRole === "possessor"
        && imperfectParent.referenceFrame.referenceIdentityUnified === true
        && imperfectParent.linearizationFrame?.order === "supplement-first"
        && !imperfectParent.adjunctorCustodyFrame?.exactMarkerResult) {
        const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
        const principal = sourceOf?.(imperfectParent.principalClause);
        const possessor = sourceOf?.(imperfectParent.supplementClause);
        const finite = principal?.sourceFrame?.upstreamSourceCarrier?.ownerResult;
        const predicate = finite?.normalizedRequest?.sourceStem;
        const noun = {huetzi: "ā", chōca: "Cuex-tē-ca"}[predicate];
        if (targetObject.isClassicalNahuatlRelationalResult?.(principal) === true
          && principal.sourceFrame?.formationId === "imperfect-active"
          && principal.sourceFrame.possessorId === "3sg"
          && finite.normalizedRequest.tense === "imperfect"
          && finite.resultFrame?.selectedVoiceOperation === "active"
          && targetObject.isClassicalNahuatlOrdinaryNncResult?.(possessor) === true
          && !!noun && possessor.sourceFrame?.stem === noun) {
          const capitalize = word => word[0].toLocaleUpperCase() + word.slice(1);
          const compound = Object.freeze({
            whole: imperfectParent, principal, possessor, finite, predicate, num1: "0",
            wordSurface: capitalize(possessor.wordSurface) + "-Ī" + principal.surface.slice(1),
            formulaStem: `0-0-${capitalize(noun)}-tl-0+0-0-Ī-0-${predicate}-yā-n`,
          });
          return Object.freeze({
            authorizationStatus: "authorized", blockReason: "",
            source: Object.freeze({embedStem: predicate, sourceVoice: "active"}),
            canonicalNncResult: imperfectParent, exactNncResultIdentityPreserved: true,
            availableConstructionKinds: Object.freeze(["place-name"]),
            availableFormations: Object.freeze(["n-imperfect-active"]),
            integratedPossessorCompound: compound, imperfectPossessorCompound: compound,
          });
        }
      }
      const integratedFormation = normalizePlaceGentilicNncFormation(request.formation);
      if (Object.hasOwn(request, "canonicalNncResult")
        && (!request.constructionKind || request.constructionKind === "place-name")
        && (!request.formation || ["pan-integrated", "c", "chan-supplementation"].includes(integratedFormation))) {
        const whole = request.canonicalNncResult;
        const principal = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(whole?.principalClause);
        const possessor = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(whole?.supplementClause);
        const valid = !hasPlaceGentilicNncRawSourceFields(request)
          && targetObject.isClassicalNahuatlSupplementationFrame?.(whole) === true
          && whole.authorizationStatus === "authorized"
          && whole.referenceFrame?.headRole === "possessor"
          && whole.referenceFrame?.referenceIdentityUnified === true
          && whole.linearizationFrame?.order === "supplement-first"
          && !whole.adjunctorCustodyFrame?.exactMarkerResult
          && targetObject.isClassicalNahuatlOrdinaryNncResult?.(principal) === true
          && targetObject.isClassicalNahuatlOrdinaryNncResult?.(possessor) === true;
        const mountainFace = valid && (!request.formation || integratedFormation === "pan-integrated")
          && principal.sourceFrame?.stem === "īx" && principal.wordSurface === "īīx"
          && possessor.formulaRealization === "#0-0(tepē)tl-0#";
        const snakeMouth = valid && (!request.formation || integratedFormation === "c")
          && principal.sourceFrame?.stem === "cama" && principal.formulaRealization === "#0-0+ī-0(cama)uh-0#"
          && possessor.formulaRealization === "#0-0(cōā)tl-0#";
        const snakeHome = valid && (!request.formation || integratedFormation === "chan-supplementation")
          && principal.formulaRealization === "#0-0+ī-0(chān)0-0#"
          && possessor.formulaRealization === "#0-0(cōā)tl-0#";
        const eaglesHome = valid && (!request.formation || integratedFormation === "chan-supplementation")
          && principal.formulaRealization === "#0-0+ī-n(chān)0-0#"
          && possessor.formulaRealization === "#0-0(cuāuh)t-in#";
        if (snakeHome || eaglesHome) return Object.freeze({
          authorizationStatus:"authorized",blockReason:"",
          source:Object.freeze({embedStem:"chān"}),
          canonicalNncResult:whole,canonicalSupplementationResult:whole,exactNncResultIdentityPreserved:true,
          availableConstructionKinds:Object.freeze(["place-name"]),
          availableFormations:Object.freeze(["chan-supplementation"]),
          integratedPossessorCompound:Object.freeze({
            whole,principal,possessor,num1:"0",
            wordSurface:snakeHome ? "Cōātl-Īchān" : "Cuāuht-Īnchān",
            formulaStem:snakeHome ? "0-0-Cōā-tl-0+0-0-Ī-0-chān" : "0-0-Cuāuh-t-⎕+0-0-Ī-n-chān",
          }),
        });
        if (mountainFace || snakeMouth) return Object.freeze({
          authorizationStatus:"authorized",blockReason:"",
          source:Object.freeze({embedStem:mountainFace ? "īx" : "cama"}),
          canonicalNncResult:whole, canonicalSupplementationResult:whole, exactNncResultIdentityPreserved:true,
          availableConstructionKinds:Object.freeze(["place-name"]),
          availableFormations:Object.freeze([mountainFace ? "pan-integrated" : "c"]),
          integratedPossessorCompound:Object.freeze({whole,principal,possessor,wordSurface:mountainFace ? "Tepētl-Īīxpan" : "Cōātl-Īcamac",
            formulaStem:mountainFace ? "0-0-Tepē-tl-0+0-0-Ī-0-īx-pan" : "0-0-Cōā-tl-0+0-0-Ī-0-cama-c",
            num1:mountainFace ? "0" : "⎕"}),
        });
      }
      if (Object.hasOwn(request, "canonicalNncResult")
        && normalizePlaceGentilicNncConstructionKind(request.constructionKind) === "place-name"
        && normalizePlaceGentilicNncFormation(request.formation) === "n-yan"
        && !hasPlaceGentilicNncRawSourceFields(request)) {
        const parent = request.canonicalNncResult;
        const projection = getPlaceGentilicNncExactSourceProjection(parent);
        if (projection?.nncType === "perfective-locative-place-source") {
          return Object.freeze({
            authorizationStatus: "authorized", blockReason: "",
            source: Object.freeze({embedStem: projection.sourceIdentityStem}),
            canonicalNncResult: parent, canonicalNncSourceProjection: projection,
            exactNncResultIdentityPreserved: true,
          });
        }
      }
      if (Object.hasOwn(request, "canonicalNncResult")
        && normalizePlaceGentilicNncConstructionKind(request.constructionKind) === "gentilic"
        && normalizePlaceGentilicNncFormation(request.formation) === "two-clause-concatenate") {
        const {canonicalNncResult, headStem: selectedHead, ...remainingRequest} = request;
        const projection = getPlaceGentilicNncExactSourceProjection(canonicalNncResult);
        const headStem = normalizePlaceGentilicNncStem(selectedHead);
        const valid = !hasPlaceGentilicNncRawSourceFields(remainingRequest)
          && projection?.canonicalResultFrame === canonicalNncResult
          && projection.nncType === "place-name"
          && (!headStem || concatenatedGentilicHeads.includes(headStem));
        return Object.freeze({
          authorizationStatus: valid ? "authorized" : "blocked",
          blockReason: valid ? "" : "exact-concatenated-gentilic-place-and-head-required",
          source: Object.freeze(valid ? {placeStem: canonicalNncResult.wordSurface, headStem} : {}),
          canonicalNncResult: valid ? canonicalNncResult : null,
          canonicalNncSourceProjection: valid ? projection : null,
          exactNncResultIdentityPreserved: valid,
        });
      }
      const exactResultFieldPresent = hasPlaceGentilicNncExactResultField(request);
      if (!exactResultFieldPresent) {
        return Object.freeze({
          kind: "classical-nahuatl-place-gentilic-exact-source-resolution",
          version: 1,
          authorizationStatus: "not-requested",
          blockReason: "",
          source: Object.freeze({}),
          canonicalNncResult: null,
          canonicalNncSourceProjection: null,
          exactNncResultIdentityPreserved: false
        });
      }
      if (hasPlaceGentilicNncRawSourceFields(request)) {
        return Object.freeze({
          kind: "classical-nahuatl-place-gentilic-exact-source-resolution",
          version: 1,
          authorizationStatus: "blocked",
          blockReason: "canonical-nnc-result-and-raw-source-are-mutually-exclusive",
          source: Object.freeze({}),
          canonicalNncResult: null,
          canonicalNncSourceProjection: null,
          exactNncResultIdentityPreserved: false
        });
      }
      const canonicalNncResult = request.canonicalNncResult;
      const projection = getPlaceGentilicNncExactSourceProjection(canonicalNncResult);
      if (!projection || projection.nncType === "perfective-locative-place-source") {
        return Object.freeze({
          kind: "classical-nahuatl-place-gentilic-exact-source-resolution",
          version: 1,
          authorizationStatus: "blocked",
          blockReason: "exact-owner-issued-nnc-nounstem-result-required",
          source: Object.freeze({}),
          canonicalNncResult: null,
          canonicalNncSourceProjection: null,
          exactNncResultIdentityPreserved: false
        });
      }
      const adjectivalPlace = projection.nncType === "place-name"
        && projection.canonicalOperationFrame?.nominalAdjectivalCompound?.wordSurface === "Tlīliuhqui-Tepēc";
      const waterRestPlace = projection.nncType === "place-name"
        && projection.canonicalOperationFrame?.perfectivePlaceName?.wordSurface === "Ātl-Īcēuhyān";
      const eaglesHome = projection.nncType === "place-name"
        && projection.canonicalOperationFrame?.integratedPossessorCompound?.wordSurface === "Cuāuht-Īnchān";
      const requestedFormation = normalizePlaceGentilicNncFormation(request.formation || request.gentilicFormation);
      const sourceStem = eaglesHome ? "Cuāuht-Īnchān" : (!requestedFormation || requestedFormation === "ca-co-c-silent") && (adjectivalPlace || waterRestPlace)
        ? waterRestPlace ? "Ātl-cēuh-c" : "Tepē-c" : normalizePlaceGentilicNncStem(
        projection?.sourceIdentityStem || ""
      );
      if (!projection
        || projection.canonicalResultFrame !== canonicalNncResult
        || projection.projectionRole !== "read-only-source-constituents"
        || projection.grammarAuthority !== false
        || !sourceStem) {
        return Object.freeze({
          kind: "classical-nahuatl-place-gentilic-exact-source-resolution",
          version: 1,
          authorizationStatus: "blocked",
          blockReason: "canonical-nnc-result-source-projection-unavailable",
          source: Object.freeze({}),
          canonicalNncResult: null,
          canonicalNncSourceProjection: null,
          exactNncResultIdentityPreserved: false
        });
      }
      const constructionKind = normalizePlaceGentilicNncConstructionKind(
        request.constructionKind || request.placeGentilicKind
      );
      const formation = normalizePlaceGentilicNncFormation(
        request.formation || request.placeFormation || request.gentilicFormation
      );
      let source = {};
      let blockReason = "";
      if (constructionKind === "place-name") {
        if (["n-imperfect-active", "n-imperfect-nonactive"].includes(formation)) {
          blockReason = "exact-nnc-result-does-not-project-required-source-voice";
        } else if (formation === "gentilic-incorporated-place"
          || formation === "gentilic-affective-co") {
          source = { gentilicStem: sourceStem };
        } else {
          source = { embedStem: sourceStem };
        }
      } else if (constructionKind === "gentilic") {
        if (formation === "two-clause-concatenate") {
          blockReason = "two-clause-gentilic-requires-additional-exact-head-result";
        } else if (formation === "preterit-agentive-owner"
          && projection.nncType === "place-name"
          && projection.canonicalOperationFrame?.formation === "n-preterit-agentive") {
          const ownerStem = stripPlaceGentilicNncEnding(sourceStem, "-cā-n");
          if (ownerStem) source = {gentilicStem: ownerStem};
          else blockReason = "exact-owner-place-cā-n-boundary-required";
        } else if (formation === "preterit-agentive-other" && projection.nncType === "place-name") {
          const sourceFormation = projection.canonicalOperationFrame?.formation;
          const agentiveStem = sourceFormation === "n-preterit-agentive"
            && ["Tla-īlō-tla-0-cā-n", "Tōl-o-h-0-cā-n"].includes(sourceStem)
            ? stripPlaceGentilicNncEnding(sourceStem, "-cā-n")
            : sourceFormation === "pan-integrated" && sourceStem === "To-tōn-a-0-cā-pan"
              ? stripPlaceGentilicNncEnding(sourceStem, "-cā-pan") : "";
          if (agentiveStem) source = {gentilicStem:agentiveStem};
          else blockReason = "exact-nonowner-agentive-place-embed-required";
        } else if ((adjectivalPlace || waterRestPlace) && formation === "ca-co-c-silent") {
          if (request.placeMatrix && normalizePlaceGentilicNncKey(request.placeMatrix) !== "c") {
            blockReason = "gentilic-place-matrix-conflicts-with-exact-source";
          } else {
            source = {placeStem: sourceStem, placeMatrix: "c"};
          }
        } else if (formation.startsWith("ca-")) {
          source = { placeStem: sourceStem };
        } else {
          source = { gentilicStem: sourceStem };
        }
      } else if (constructionKind === "gentilic-collective"
        && projection.nncType === "place-name"
        && projection.canonicalOperationFrame?.integratedPossessorCompound?.wordSurface === "Cuāuht-Īnchān") {
        source = {gentilicStem: "Cuāuht-Īnchān-ca"};
      } else if (["gentilic-collective", "gentilic-adjectival-use"]
        .includes(constructionKind)) {
        source = { gentilicStem: sourceStem };
      } else if (constructionKind === "profession-place-association"
        && request.extensionKind === "title" && request.lexicalId === "tlillan-calqui"
        && projection.nncType === "place-name" && projection.canonicalOperationFrame?.formation === "n-tlan-vicinity"
        && sourceStem === "Tlīl-lā-n" && canonicalNncResult.wordSurface === "Tlīllān") {
        source = {};
      } else if (["profession-place-association", "profession-pertinency"]
        .includes(constructionKind)) {
        blockReason = "exact-nnc-result-not-used-by-closed-lexical-extension";
      } else {
        source = { embedStem: sourceStem };
      }
      if (!blockReason && constructionKind === "place-name") {
        blockReason = getPlaceGentilicNncCoCBlockReason(formation, source.embedStem);
      }
      return Object.freeze({
        kind: "classical-nahuatl-place-gentilic-exact-source-resolution",
        version: 1,
        authorizationStatus: blockReason ? "blocked" : "authorized",
        blockReason,
        source: Object.freeze(source),
        canonicalNncResult,
        canonicalNncSourceProjection: projection,
        sourceIdentityStem: sourceStem,
        predicateStem: normalizePlaceGentilicNncStem(projection.predicateStem || ""),
        sourceNounClass: normalizePlaceGentilicNncKey(
          projection.sourceNounClass || ""
        ),
        sourceState: normalizePlaceGentilicNncState(projection.state || ""),
        sourcePossessor: normalizePlaceGentilicNncKey(projection.possessor || ""),
        exactNncResultIdentityPreserved: true,
        callerSuppliedSourceStringsAccepted: false,
        grammarAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
    }
    function buildPlaceGentilicNncSourceAnalysis(request = {}) {
      const constructionKind = normalizePlaceGentilicNncConstructionKind(
        request.constructionKind || request.placeGentilicKind
      );
      const formation = normalizePlaceGentilicNncFormation(
        request.formation || request.placeFormation || request.gentilicFormation
      );
      const exactSourceResolution = resolvePlaceGentilicNncExactSource(request);
      const exactSourceRequested = exactSourceResolution.authorizationStatus !== "not-requested";
      const imperfectSourceRequired = constructionKind === "place-name"
        && ["n-imperfect-active", "n-imperfect-nonactive"].includes(formation);
      const imperfectSourceBlockReason = imperfectSourceRequired
        && !exactSourceResolution.imperfectPossessorCompound && !exactSourceResolution.incorporatedImperfectPlace
        && !exactSourceResolution.exactVncResultIdentityPreserved
        ? exactSourceResolution.blockReason || "exact-owner-issued-imperfect-vnc-result-required"
        : "";
      const source = exactSourceRequested
        ? exactSourceResolution.source
        : request.source && typeof request.source === "object" ? request.source : {};
      const embedStem = normalizePlaceGentilicNncStem(
        source.embedStem || source.sourceStem || request.embedStem || request.sourceStem
      );
      const placeStem = normalizePlaceGentilicNncStem(source.placeStem || request.placeStem);
      const gentilicStem = normalizePlaceGentilicNncStem(source.gentilicStem || request.gentilicStem);
      const matrixStem = normalizePlaceGentilicNncStem(source.matrixStem || request.matrixStem);
      const headStem = normalizePlaceGentilicNncStem(source.headStem || request.headStem);
      const sourceVoice = normalizePlaceGentilicNncKey(source.sourceVoice || request.sourceVoice);
      const subjectReference = normalizePlaceGentilicNncSubjectReference(
        request.subjectReference || source.subjectReference || (
          constructionKind === "place-name" ? "unique" : ""
        )
      );
      const usage = normalizePlaceGentilicNncUsage(request.usage || "ordinary");
      const analysisKind = normalizePlaceGentilicNncKey(request.analysisKind || source.analysisKind);
      const placeMatrix = normalizePlaceGentilicNncKey(source.placeMatrix || request.placeMatrix);
      const state = normalizePlaceGentilicNncState(request.state || "absolutive");
      const authorized = !exactSourceResolution.blockReason && !imperfectSourceBlockReason && Boolean(
        constructionKind
        && (
          constructionKind === "place-name"
            ? PLACE_GENTILIC_NNC_PLACE_FORMATIONS.includes(formation)
              && subjectReference === PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.uniqueSocial
            : constructionKind === "gentilic"
              ? PLACE_GENTILIC_NNC_GENTILIC_FORMATIONS.includes(formation)
              : constructionKind === "gentilic-collective"
                ? gentilicStem
                : constructionKind === "profession-place-association"
                  ? normalizePlaceGentilicNncKey(request.lexicalId || source.lexicalId)
                  : constructionKind === "profession-pertinency"
                    ? normalizePlaceGentilicNncKey(request.lexicalId || source.lexicalId)
                  : constructionKind === "gentilic-adjectival-use"
                      ? gentilicStem
                      : false
        )
      );
      const frame = Object.freeze({
        kind: "classical-nahuatl-place-gentilic-source-analysis",
        version: 1,
        authorizationStatus: authorized ? "authorized" : "blocked",
        blockReason: authorized
          ? ""
          : exactSourceResolution.blockReason
            ? exactSourceResolution.blockReason
            : imperfectSourceBlockReason
              ? imperfectSourceBlockReason
            : !constructionKind
            ? "place-gentilic-construction-kind-required"
            : constructionKind === "place-name" && subjectReference !== PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.uniqueSocial
              ? "place-name-requires-unique-social-reference"
              : constructionKind === "place-name" || constructionKind === "gentilic"
                ? "recognized-place-gentilic-formation-required"
                : "typed-place-gentilic-source-required",
        constructionKind,
        formation,
        embedStem,
        placeStem,
        gentilicStem,
        matrixStem,
        headStem,
        sourceVoice,
        subjectReference,
        usage,
        analysisKind,
        placeMatrix,
        state,
        sourceInputMode: exactSourceRequested
          ? exactSourceResolution.canonicalAdjectivalResult
            ? "exact-owner-issued-adjectival-result"
            : exactSourceResolution.incorporatedImperfectPlace
              ? "exact-owner-issued-incorporated-imperfect-locative"
              : exactSourceResolution.integratedPossessorCompound
              ? "exact-owner-issued-possessor-supplement"
              : exactSourceResolution.canonicalNominalSourceFrame
            ? "exact-owner-issued-nominal-site-source" : exactSourceResolution.exactVncResultIdentityPreserved
            ? "exact-owner-issued-imperfect-vnc-result"
            : exactSourceResolution.canonicalNncSourceProjection?.nncType === "ordinary"
              ? "exact-owner-issued-ordinary-nnc-result" : "exact-owner-issued-nnc-nounstem-result"
          : "typed-source-fields",
        canonicalAdjectivalResult: exactSourceResolution.canonicalAdjectivalResult || null,
        nominalAdjectivalCompound: exactSourceResolution.nominalAdjectivalCompound || null,
        integratedPossessorCompound: exactSourceResolution.integratedPossessorCompound || null,
        imperfectPossessorCompound: exactSourceResolution.imperfectPossessorCompound || null,
        perfectivePlaceName: exactSourceResolution.perfectivePlaceName || null,
        incorporatedImperfectPlace: exactSourceResolution.incorporatedImperfectPlace || null,
        canonicalNominalSourceFrame: exactSourceResolution.canonicalNominalSourceFrame || null,
        canonicalVncResult: exactSourceResolution.canonicalVncResult || null,
        canonicalVncNucleusResult: exactSourceResolution.canonicalVncNucleusResult || null,
        canonicalVncTypedSlotFrame: exactSourceResolution.canonicalVncTypedSlotFrame || null,
        canonicalVncSourceProjection: exactSourceResolution.canonicalVncSourceProjection || null,
        exactVncResultIdentityPreserved: exactSourceResolution.exactVncResultIdentityPreserved === true,
        canonicalImperfectNominalizationResult: exactSourceResolution.canonicalImperfectNominalizationResult || null,
        nominalizedImperfectPredicateStem: source.nominalizedImperfectPredicateStem || "",
        nominalizedSourceState: source.nominalizedSourceState || "",
        nominalizedSourceStateFrame: source.nominalizedSourceStateFrame || null,
        canonicalNncResult: exactSourceResolution.canonicalNncResult,
        canonicalNncSourceProjection:
          exactSourceResolution.canonicalNncSourceProjection,
        exactNncResultIdentityPreserved:
          exactSourceResolution.exactNncResultIdentityPreserved,
        sourceIdentityStem: exactSourceResolution.sourceIdentityStem || "",
        sourcePredicateStem: exactSourceResolution.predicateStem || "",
        sourceNounClass: exactSourceResolution.sourceNounClass || "",
        sourceNncState: exactSourceResolution.sourceState || "unknown",
        sourceNncPossessor: exactSourceResolution.sourcePossessor || "",
        sourceStructure: normalizePlaceGentilicNncKey(source.structure || request.structure || "integrated"),
        lexicalId: normalizePlaceGentilicNncKey(request.lexicalId || source.lexicalId),
        affectiveMatrix: normalizePlaceGentilicNncKey(request.affectiveMatrix || source.affectiveMatrix),
        typedFrameAuthority: true,
        sourceStringAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
      if (authorized && exactSourceResolution.exactVncResultIdentityPreserved === true) {
        issuedPlaceGentilicImperfectSourceAnalyses.add(frame);
      }
      return frame;
    }
    function getPlaceGentilicFormationBlockReason(sourceFrame,formation=sourceFrame?.formation||"",{imperfectSourceValid=issuedPlaceGentilicImperfectSourceAnalyses.has(sourceFrame)}={}) {
      const embed=sourceFrame?.embedStem||"",source=sourceFrame?.placeStem||embed;
      if(PLACE_GENTILIC_NNC_PLACE_FORMATIONS.includes(formation)){
        if(!embed&&!["gentilic-incorporated-place","gentilic-affective-co"].includes(formation))return "place-name-embed-stem-required";
        const contact=getPlaceGentilicNncCoCBlockReason(formation,embed);if(contact)return contact;
        if(["n-imperfect-active","n-imperfect-nonactive"].includes(formation)){
          if(!sourceFrame.imperfectPossessorCompound && !sourceFrame.incorporatedImperfectPlace && (!imperfectSourceValid||sourceFrame.exactVncResultIdentityPreserved!==true||!sourceFrame.nominalizedImperfectPredicateStem))return "exact-owner-issued-imperfect-vnc-result-required";
          if(formation==="n-imperfect-active"&&sourceFrame.sourceVoice&&sourceFrame.sourceVoice!=="active")return "n-imperfect-active-requires-typed-active-source";
          if(formation==="n-imperfect-nonactive"&&!["nonactive","passive","impersonal"].includes(sourceFrame.sourceVoice))return "n-imperfect-nonactive-requires-typed-nonactive-source";
        }
        if(formation==="co-place-affective"){
          if(!["tzin","tōn","ton"].includes(sourceFrame.affectiveMatrix))return "place-affective-requires-tzin-or-ton";
          if(!["place-name-affective","lexical-affective"].includes(sourceFrame.analysisKind))return "place-affective-structural-analysis-required";
          if(!(stripPlaceGentilicNncEnding(embed,"-co")||stripPlaceGentilicNncEnding(embed,"co")))return "place-affective-requires-co-place-source";
        }
        if(formation==="gentilic-incorporated-place"&&!sourceFrame.gentilicStem)return "gentilic-stem-required";
        if(formation==="gentilic-affective-co"&&(!sourceFrame.gentilicStem||!["tzin","tōn","ton"].includes(sourceFrame.affectiveMatrix)))return "gentilic-affective-place-requires-gentilic-and-affective-matrix";
      }else{
        if(formation==="ca-full-place"){
          if(!source)return "place-stem-required-for-gentilic";
          if(!/(?:tlah|tzālan|tzalan)$/u.test(realizePlaceGentilicNncCarrier(source)))return "full-place-gentilic-requires-tlah-or-tzalan-source";
        }
        if(formation==="ca-pan-eca"&&!(stripPlaceGentilicNncEnding(source,"-pan")||stripPlaceGentilicNncEnding(source,"pan")))return "pan-place-stem-required-for-eca-gentilic";
        if(formation==="ca-can-meca"&&!(stripPlaceGentilicNncEnding(source,"-cā-n")||stripPlaceGentilicNncEnding(source,"cān")))return "can-place-stem-required-for-meca-gentilic";
        if(formation==="ca-co-c-silent"){
          const co=stripPlaceGentilicNncEnding(source,"-co")||stripPlaceGentilicNncEnding(source,"co"),c=stripPlaceGentilicNncEnding(source,"-c")||stripPlaceGentilicNncEnding(source,"c");
          if(!(sourceFrame.placeMatrix==="co"?co:sourceFrame.placeMatrix==="c"?c:""))return "typed-co-or-c-place-matrix-required";
        }
        if(formation==="ca-ownerhood-n-silent"&&!(stripPlaceGentilicNncEnding(source,"-cā-n")||stripPlaceGentilicNncEnding(source,"cān")||stripPlaceGentilicNncEnding(source,"-ca-n")))return "ownerhood-can-place-stem-required";
        if(formation==="ca-man-tlan-teca"&&!["-mā-n","mān","-tlā-n","tlān","-lā-n","lān"].some(ending=>stripPlaceGentilicNncEnding(source,ending)))return "man-or-tlan-place-stem-required-for-teca-gentilic";
        if(formation==="two-clause-concatenate"){
          if(!sourceFrame.placeStem||!sourceFrame.headStem)return "two-clause-gentilic-requires-place-and-head-stems";
          if(!concatenatedGentilicHeads.includes(sourceFrame.headStem))return "two-clause-gentilic-head-not-licensed";
        }
      }
      return "";
    }
    function realizePlaceGentilicNncPlaceStem(sourceFrame = null) {
      const formation = sourceFrame?.formation || "";
      const embed = sourceFrame?.embedStem || "";
      if (!sourceFrame || sourceFrame.authorizationStatus !== "authorized") {
        return { authorizationStatus: "blocked", blockReason: sourceFrame?.blockReason || "typed-place-source-required" };
      }
      const sourceBlock=getPlaceGentilicFormationBlockReason(sourceFrame);
      if(sourceBlock)return {authorizationStatus:"blocked",blockReason:sourceBlock};
      let stem = "";
      let axisId = "";
      let boundaryRule = "";
      let documentaryNonactive = false;
      if (formation === "n-imperfect-active" || formation === "n-imperfect-nonactive") {
        stem = sourceFrame.incorporatedImperfectPlace?.formulaStem || sourceFrame.imperfectPossessorCompound?.formulaStem || sourceFrame.nominalizedImperfectPredicateStem;
        documentaryNonactive = formation === "n-imperfect-nonactive" && sourceFrame.sourceVoice === "impersonal"
          && ["te-panō-hua-yā-n", "ā-tla-cuī-hua-yā-n", "ā-tlī-hua-yā-n"].includes(stem);
        if (documentaryNonactive) {
          stem = stem.replace(/^ā-tlī-/u, "ā-tl-ī-");
          stem = stem[0].toLocaleUpperCase() + stem.slice(1);
        }
        axisId = formation === "n-imperfect-active" ? "place/n-imperfect-active" : "place/n-imperfect-nonactive";
        boundaryRule = "append-imperfect-nominalizer-yā-n";
      } else if (formation === "n-yan") {
        stem = sourceFrame.perfectivePlaceName?.formulaStem || `${embed}-yā-n`;
        axisId = "place/n-yan";
        boundaryRule = "append-place-matrix-yā-n";
      } else if (formation === "n-man") {
        stem = `${embed}-mā-n`;
        axisId = "place/n-man";
        boundaryRule = "append-place-only-mā-n";
      } else if (formation === "n-tlan-vicinity") {
        const matrix = /l$/u.test(embed) ? "lā-n" : "tlā-n";
        stem = `${embed}-${matrix}`;
        axisId = "place/n-tlan-vicinity";
        boundaryRule = /l$/u.test(embed) ? "final-l-selects-lā-n" : "append-vicinity-tlā-n";
      } else if (formation === "n-can") {
        stem = `${embed}-cā-n`;
        axisId = "place/n-can";
        boundaryRule = "append-non-vnc-place-matrix-cā-n";
      } else if (formation === "n-adjectival-modification" && sourceFrame.nominalAdjectivalCompound) {
        axisId = "place/n-adjectival-modification";
        boundaryRule = "embed-exact-adjectival-modification-before-cā-n";
      } else if (formation === "n-preterit-agentive") {
        stem = `${embed}-cā-n`;
        axisId = "place/n-preterit-agentive";
        boundaryRule = "embed-preterit-agentive-before-cā-n";
      } else if (formation === "n-action-noun") {
        stem = sourceFrame.integratedPossessorCompound?.formulaStem || `${embed}-cā-n`;
        axisId = "place/n-action-noun";
        boundaryRule = "embed-action-noun-with-distant-past-cā-before-n";
      } else if (formation === "pan-integrated") {
        stem = sourceFrame.integratedPossessorCompound?.formulaStem || `${embed}-pan`;
        axisId = "place/pan-integrated";
        boundaryRule = "append-integrated-pan";
      } else if (formation === "pan-connective-t") {
        stem = `${embed}-ti-pan`;
        axisId = "place/pan-connective-t";
        boundaryRule = "insert-connective-t-before-pan";
      } else if (formation === "co" || formation === "co-affective-embed") {
        stem = `${embed}-co`;
        axisId = formation === "co" ? "place/co" : "place/co-affective-embed";
        boundaryRule = "append-co";
      } else if (formation === "c") {
        stem = (sourceFrame.integratedPossessorCompound || sourceFrame.nominalAdjectivalCompound)?.formulaStem || `${embed}-c`;
        axisId = "place/c";
        boundaryRule = "append-c";
      } else if (formation === "co-place-affective") {
        const placeBase = stripPlaceGentilicNncEnding(embed, "-co")
          || stripPlaceGentilicNncEnding(embed, "co");
        const matrix = sourceFrame.affectiveMatrix === "ton" ? "tōn" : sourceFrame.affectiveMatrix;
        const retainsSilentPlaceMatrix = sourceFrame.analysisKind === "place-name-affective"
          && ((placeBase === "Ā-tōy-a" && matrix === "tzin")
            || (placeBase === "Āz-ca-pōtz-a-l" && matrix === "tōn"));
        stem = `${placeBase}-${retainsSilentPlaceMatrix ? "⎕-" : ""}${matrix}-co`;
        axisId = sourceFrame.analysisKind === "place-name-affective"
          ? "place/co-place-affective"
          : "place/co-affective-embed";
        boundaryRule = sourceFrame.analysisKind === "place-name-affective"
          ? "replace-inner-co-with-silence-before-affective-co"
          : "embed-affective-nounstem-in-co";
      } else if (formation === "co-compound-nahuac") {
        stem = `${embed}-nāhua-c`;
        axisId = "place/co-compound-matrix";
        boundaryRule = "append-compound-matrix-nāhua-c";
      } else if (formation === "co-compound-ixco") {
        const matrix = ["Xāl", "Ā-tl"].includes(embed) ? "īx-co" : "ix-co";
        stem = `${embed}-${matrix}`;
        axisId = "place/co-compound-matrix";
        boundaryRule = "append-compound-matrix-ix-co";
      } else if (formation === "co-compound-ticpac") {
        stem = `${embed}-t-icpa-c`;
        axisId = "place/co-compound-matrix";
        boundaryRule = "append-compound-matrix-t-icpa-c";
      } else if (formation === "tlah" || formation === "tlah-pan") {
        const matrix = formation === "tlah-pan" ? "ne-pan-tlah" : /l$/u.test(embed) ? "lah" : "tlah";
        stem = `${embed}-${matrix}`;
        axisId = formation === "tlah" ? "place/tlah" : "place/tlah-pan";
        boundaryRule = formation === "tlah" ? "append-abundance-tlah" : "embed-pan-relational-before-tlah";
      } else if (formation === "tzalan") {
        stem = `${embed}-tzālan`;
        axisId = "place/tzalan";
        boundaryRule = "append-tzālan";
      } else if (formation === "ti-tlan") {
        stem = `${embed}-ti-tlan`;
        axisId = "place/ti-tlan";
        boundaryRule = "insert-connective-t-before-tlan";
      } else if (formation === "chan-supplementation") {
        stem = sourceFrame.integratedPossessorCompound?.formulaStem || `${embed}-ī-chān`;
        axisId = "place/chan-supplementation";
        boundaryRule = "compose-possessor-supplement-with-chān";
      } else if (formation === "gentilic-incorporated-place") {
        const matrix = sourceFrame.matrixStem || "pan";
        stem = `${sourceFrame.gentilicStem}-${matrix}`;
        axisId = "extension/incorporation";
        boundaryRule = "embed-gentilic-nounstem-in-place-matrix";
      } else if (formation === "gentilic-affective-co") {
        const matrix = sourceFrame.affectiveMatrix === "ton" ? "tōn" : sourceFrame.affectiveMatrix;
        stem = `${sourceFrame.gentilicStem}-${matrix}-co`;
        axisId = "extension/incorporation";
        boundaryRule = "embed-affective-gentilic-in-co";
      }
      stem = sourceFrame.nominalAdjectivalCompound?.formulaStem || sourceFrame.integratedPossessorCompound?.formulaStem || stem;
      return stem ? {
        kind: "classical-nahuatl-place-name-formation-frame",
        version: 1,
        authorizationStatus: "authorized",
        blockReason: "",
        formation,
        axisId,
        sourceStem: embed || sourceFrame.gentilicStem,
        boundaryRule,
        nominalizedSourceState: sourceFrame.nominalizedSourceState || "",
        nominalizedSourceStateFrame: sourceFrame.nominalizedSourceStateFrame || null,
        derivedStem: stem,
        documentaryNonactive,
        nominalAdjectivalCompound: sourceFrame.nominalAdjectivalCompound || null,
        ...(formation === "n-tlan-vicinity" && sourceFrame.nominalAdjectivalCompound
          ? {vicinityAdjectivalCompound: sourceFrame.nominalAdjectivalCompound} : {}),
        integratedPossessorCompound: sourceFrame.integratedPossessorCompound || null,
        imperfectPossessorCompound: sourceFrame.imperfectPossessorCompound || null,
        perfectivePlaceName: sourceFrame.perfectivePlaceName || null,
        incorporatedImperfectPlace: sourceFrame.incorporatedImperfectPlace || null,
        typedFrameAuthority: true,
        targetStringAuthority: false
      } : { authorizationStatus: "blocked", blockReason: "unimplemented-place-name-formation" };
    }
    function stripPlaceGentilicNncEnding(stem = "", ending = "") {
      return stem.endsWith(ending) ? stem.slice(0, -ending.length).replace(/-$/u, "") : "";
    }
    function realizePlaceGentilicNncGentilicStem(sourceFrame = null) {
      if (!sourceFrame || sourceFrame.authorizationStatus !== "authorized") {
        return { authorizationStatus: "blocked", blockReason: sourceFrame?.blockReason || "typed-gentilic-source-required" };
      }
      const sourceBlock=getPlaceGentilicFormationBlockReason(sourceFrame);
      if(sourceBlock)return {authorizationStatus:"blocked",blockReason:sourceBlock};
      const formation = sourceFrame.formation;
      const source = sourceFrame.placeStem || sourceFrame.embedStem;
      let stem = "";
      let axisId = "";
      let boundaryRule = "";
      if (formation === "nonlocative-absolutive") {
        stem = sourceFrame.gentilicStem || sourceFrame.embedStem;
        axisId = "gentilic/nonlocative-absolutive";
        boundaryRule = "retain-nonlocative-tribal-nounstem";
      } else if (formation === "preterit-agentive-owner" || formation === "preterit-agentive-other") {
        stem = sourceFrame.gentilicStem || sourceFrame.embedStem;
        axisId = formation === "preterit-agentive-owner"
          ? "gentilic/preterit-agentive-owner"
          : "gentilic/preterit-agentive-other";
        boundaryRule = "reuse-preterit-agentive-embed-as-gentilic";
      } else if (formation === "ca-full-place") {
        stem = `${source}-ca`;
        axisId = "gentilic/ca-full-place";
        boundaryRule = "embed-full-place-stem-in-ca";
      } else if (formation === "ca-pan-eca") {
        const base = stripPlaceGentilicNncEnding(source, "-pan") || stripPlaceGentilicNncEnding(source, "pan");
        stem = `${base}-pan-ē-ca`;
        axisId = "gentilic/ca-pan-eca";
        boundaryRule = "retain-pan-add-ē-before-ca";
      } else if (formation === "ca-can-meca") {
        const base = stripPlaceGentilicNncEnding(source, "-cā-n") || stripPlaceGentilicNncEnding(source, "cān");
        stem = `${base}-cā-m-ē-ca`;
        axisId = "gentilic/ca-can-meca";
        boundaryRule = "replace-final-n-with-m-add-ē-ca";
      } else if (formation === "ca-co-c-silent") {
        const coBase = stripPlaceGentilicNncEnding(source, "-co") || stripPlaceGentilicNncEnding(source, "co");
        const cBase = stripPlaceGentilicNncEnding(source, "-c") || stripPlaceGentilicNncEnding(source, "c");
        const base = sourceFrame.placeMatrix === "co" ? coBase : sourceFrame.placeMatrix === "c" ? cBase : "";
        const exactPlace = sourceFrame.canonicalNncSourceProjection?.nncType === "place-name";
        stem = `${base}-${exactPlace ? "⎕-" : ""}ca`;
        axisId = "gentilic/ca-co-c-silent";
        boundaryRule = "replace-place-co-or-c-with-silence-before-ca";
      } else if (formation === "ca-ownerhood-n-silent") {
        const base = stripPlaceGentilicNncEnding(source, "-cā-n")
          || stripPlaceGentilicNncEnding(source, "cān")
          || stripPlaceGentilicNncEnding(source, "-ca-n");
        const projection = sourceFrame.canonicalNncSourceProjection;
        const licensedOwnerhood = projection?.nncType === "place-name"
          && projection.canonicalOperationFrame?.formation === "n-preterit-agentive"
          && ["Āma-quēm-eh-0", "Cōl-huah-0", "Te-nān-yo-h-0"].includes(base);
        stem = `${base}-${licensedOwnerhood ? "⎕-" : ""}ca`;
        axisId = "gentilic/ca-ownerhood-n-silent";
        boundaryRule = "silence-final-n-and-drop-distant-past-ca-before-gentilic-ca";
      } else if (formation === "ca-man-tlan-teca") {
        const manBase = stripPlaceGentilicNncEnding(source, "-mā-n") || stripPlaceGentilicNncEnding(source, "mān");
        const tlanBase = stripPlaceGentilicNncEnding(source, "-tlā-n") || stripPlaceGentilicNncEnding(source, "tlān");
        const lanBase = stripPlaceGentilicNncEnding(source, "-lā-n") || stripPlaceGentilicNncEnding(source, "lān");
        const exactPlace = sourceFrame.canonicalNncSourceProjection?.nncType === "place-name";
        if (manBase) {
          stem = `${manBase}-mē-${exactPlace ? "⎕-" : ""}ca`;
          boundaryRule = "silence-n-and-change-mā-to-mē-before-ca";
        } else if (tlanBase || lanBase) {
          const exactTepozPlace = sourceFrame.canonicalNncResult?.sourceFrame?.stem === "Te-poz-tlā-n";
          stem = `${tlanBase || lanBase}-tē-${exactPlace || exactTepozPlace ? "⎕-" : ""}ca`;
          boundaryRule = "silence-n-change-long-a-to-e-and-lateral-cluster-to-t-before-ca";
        } else {
          return { authorizationStatus: "blocked", blockReason: "man-or-tlan-place-stem-required-for-teca-gentilic" };
        }
        axisId = "gentilic/ca-man-tlan-teca";
      } else if (formation === "two-clause-concatenate") {
        stem = sourceFrame.headStem;
        axisId = "gentilic/two-clause-concatenate";
        boundaryRule = "retain-place-clause-as-adjectival-modifier-of-head-nnc";
      }
      return stem ? {
        kind: "classical-nahuatl-gentilic-formation-frame",
        version: 1,
        authorizationStatus: "authorized",
        blockReason: "",
        formation,
        axisId,
        sourcePlaceStem: sourceFrame.placeStem,
        boundaryRule,
        derivedStem: stem,
        typedFrameAuthority: true,
        targetStringAuthority: false
      } : { authorizationStatus: "blocked", blockReason: "unimplemented-gentilic-formation" };
    }
    function buildPlaceGentilicNncAgreementFrame(stem = "", request = {}, {
      defaultNounClass = "tl",
      forceAbsolutive = false
    } = {}) {
      const normalizedStem = normalizePlaceGentilicNncStem(stem);
      const state = forceAbsolutive
        ? "absolutive"
        : normalizePlaceGentilicNncState(request.state || "absolutive");
      const subject = normalizePlaceGentilicNncKey(request.subject || "3sg").replace(/-/gu, "");
      let lowerFrame = null;
      if (state === "absolutive" && typeof targetObject.buildClassicalNahuatlAbsolutiveNncFrame === "function") {
        lowerFrame = targetObject.buildClassicalNahuatlAbsolutiveNncFrame(normalizedStem, {
          subject,
          nounClass: request.nounClass || defaultNounClass,
          pluralConnector: request.pluralConnector || (
            String(request.nounClass || defaultNounClass) === "zero" ? "m-eh" : "0-h"
          ),
          animacy: request.animacy || "animate",
          stateAvailability: forceAbsolutive ? "absolutive-only" : "both",
          naturalPossessionPolicy: forceAbsolutive ? "never-possessive" : "ordinary"
        });
      } else if (state === "possessive" && typeof targetObject.buildClassicalNahuatlPossessiveNncFrame === "function") {
        lowerFrame = targetObject.buildClassicalNahuatlPossessiveNncFrame(normalizedStem, {
          subject,
          possessor: request.possessor || "",
          singularConnector: request.singularConnector || (
            request.collectivityPossessiveVariant === "uh" ? "uh" : "0"
          ),
          stateAvailability: "both",
          naturalPossessionPolicy: "ordinary",
          animacy: request.animacy || "animate"
        });
      }
      const slotFrame = lowerFrame?.nncSlotFrame || null;
      const fixedStateMismatch=forceAbsolutive&&request.state&&normalizePlaceGentilicNncState(request.state)!=="absolutive";
      const authorized = !fixedStateMismatch && lowerFrame?.authorizationStatus === "authorized"
        && slotFrame?.authorizationStatus === "authorized";
      const slots = slotFrame?.slots || {};
      const surface = authorized ? [
        slots.subject?.pers1,
        slots.subject?.pers2,
        ...(slots.state?.slots || []).map(slot => slot.carrier),
        slots.predicate?.stem,
        slots.number?.num1,
        slots.number?.num2
      ].map(realizePlaceGentilicNncCarrier).join("") : "";
      return Object.freeze({
        kind: "classical-nahuatl-place-gentilic-nnc-agreement-frame",
        version: 1,
        authorizationStatus: authorized ? "authorized" : "blocked",
        blockReason: authorized ? "" : fixedStateMismatch ? "gentilic-requires-absolutive-state" : lowerFrame?.blockReason || "canonical-nnc-agreement-unavailable",
        receivingDecision:Object.freeze({request,result:lowerFrame,forceAbsolutive}),
        state,
        subject,
        lowerFrameKind: lowerFrame?.kind || "",
        typedSlotFrame: authorized ? slotFrame : null,
        formulaRealization: authorized ? lowerFrame.formulaRealization : "",
        wordSurface: surface,
        typedFrameAuthority: true,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
    }
    function buildLexicalAgentiveAgreement(stem, request) {
      const subject = normalizePlaceGentilicNncKey(request.subject).replace(/-/gu, "");
      const person = targetObject.buildClassicalNahuatlNncSubjectPersonFrame?.({subject, followingMaterial:stem});
      if (!person || person.authorizationStatus !== "authorized") return null;
      const plural = subject.endsWith("pl");
      const singularConnector = stem === "cal" ? "qui"
        : ["Tla-īlō-tla-0", "To-tōn-a-0"].includes(stem) ? "c" : "⎕";
      const number = plural ? {num1:"qu",num2:"eh"} : {num1:singularConnector,num2:"0"};
      const predicate = stem.endsWith("-0") ? stem : `${stem}-0`;
      const formulaRealization = `#${person.pers1}-${person.pers2}(${predicate})${number.num1}-${number.num2}#`;
      const typedSlotFrame = targetObject.buildClassicalNahuatlNncSlotFrame?.({
        sourceFrameKind:"classical-nahuatl-gentilic-formation-frame",sourceAuthorizationStatus:"authorized",
        stem:predicate,stateFrame:{authorizationStatus:"authorized",arity:"vacant",slots:[]},
        personFrame:person,numberFrame:{authorizationStatus:"authorized",subject,
          subjectNumber:plural ? "plural" : "singular",...number},
        formulaArtifact:formulaRealization,nncFamily:"preterit-agentive",
      });
      if (targetObject.isClassicalNahuatlNncSlotFrame?.(typedSlotFrame) !== true) return null;
      return Object.freeze({
        kind:"classical-nahuatl-place-gentilic-nnc-agreement-frame",version:1,
        authorizationStatus:"authorized",blockReason:"",state:"absolutive",subject,
        lowerFrameKind:"classical-nahuatl-lexical-preterit-agentive-nnc",
        typedSlotFrame,formulaRealization,
        wordSurface:[person.pers1,person.pers2,predicate,number.num1,number.num2].map(realizePlaceGentilicNncCarrier).join(""),
        typedFrameAuthority:true,formulaStringAuthority:false,surfaceStringAuthority:false,
      });
    }
    function getPlaceGentilicNncFormationNounClass(formationFrame = null) {
      if (formationFrame?.formation === "two-clause-concatenate"
        && formationFrame?.derivedStem === "cal") {
        return "qui";
      }
      const formation = formationFrame?.formation;
      if ((formation === "nonlocative-absolutive" && formationFrame.derivedStem === "Yopih")
        || ["preterit-agentive-owner", "preterit-agentive-other"].includes(formation)) {
        return "zero";
      }
      return "tl";
    }
    function buildPlaceNameNncFiniteFrame(formationFrame = null, request = {}, sourceAnalysis = null) {
      if (!formationFrame || formationFrame.authorizationStatus !== "authorized") {
        return Object.freeze({
          kind: "classical-nahuatl-place-name-finite-frame",
          version: 1,
          authorizationStatus: "blocked",
          blockReason: formationFrame?.blockReason || "authorized-place-formation-required",
          formulaRealization: "",
          wordSurface: ""
        });
      }
      const subjectMode = normalizePlaceGentilicNncKey(request.subjectMode || "adverbialized");
      if (!["adverbialized", "nonadverbialized"].includes(subjectMode)) return Object.freeze({
        kind:"classical-nahuatl-place-name-finite-frame",version:1,authorizationStatus:"blocked",
        blockReason:"place-name-subject-mode-required",formulaRealization:"",wordSurface:"",
      });
      if (subjectMode === "nonadverbialized") {
        const projection = sourceAnalysis?.canonicalNncSourceProjection;
        const citation = projection?.canonicalCitationProjection;
        const capture = citation?.canonicalSourceFrame?.perfectivePatientiveVncCaptureFrame
          || citation?.canonicalSourceFrame?.patientiveCoreSourceFrame;
        // §48.2.4 singles out the Region of the Dead as a lexical exception.
        // Authenticate its patientive derivation, never a supplied place string.
        const licensed = formationFrame.formation === "n-tlan-vicinity"
          && targetObject.isClassicalNahuatlPatientiveNncRestrictedUseCitationProjection?.(citation) === true
          && citation.patientiveSourceFamily === "perfective-active-core"
          && capture?.activeSourceStem === "miqui" && capture.verbClass === "B"
          && citation.stem === "mic";
        if (!licensed || request.subject !== "3common"
          || normalizePlaceGentilicNncState(request.state || "absolutive") !== "absolutive") return Object.freeze({
          kind:"classical-nahuatl-place-name-finite-frame",version:1,authorizationStatus:"blocked",
          blockReason:"nonadverbialized-place-requires-owned-licensed-patientive-and-common-absolutive-subject",
          formulaRealization:"",wordSurface:"",
        });
        const agreement = buildPlaceGentilicNncAgreementFrame(formationFrame.derivedStem,
          {...request,nounClass:"tli",animacy:"nonanimate"},{defaultNounClass:"tli",forceAbsolutive:true});
        return Object.freeze({...agreement,kind:"classical-nahuatl-place-name-finite-frame",
          usage:normalizePlaceGentilicNncUsage(request.usage || "ordinary"),subjectMode,
          subjectReference:PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.uniqueSocial,
          canonicalExceptionalSourceProjection:citation,
          sentenceSurface:agreement.wordSurface ? `${agreement.wordSurface}.` : ""});
      }
      const nominalizedStateFrame = formationFrame.nominalizedSourceStateFrame || null;
      const possessiveImperfect = nominalizedStateFrame?.arity === "dyadic";
      const stateCarriers = possessiveImperfect
        ? nominalizedStateFrame.slots.map(slot => slot.carrier)
        : [];
      const documentaryCompound = formationFrame.integratedPossessorCompound || formationFrame.nominalAdjectivalCompound;
      const num1 = documentaryCompound?.num1 || (possessiveImperfect
        || formationFrame.formation === "chan-supplementation" ? "Ø" : "⎕");
      const formulaStem = formationFrame.derivedStem;
      const wordSurface = documentaryCompound?.wordSurface
        || (formationFrame.formation === "n-preterit-agentive" && formulaStem === "coh-coy-ō-n-0-cā-n"
          ? "Cohcoyōncān" : "")
        || realizePlaceGentilicNncCarrier(stateCarriers.join("-")) + realizePlaceGentilicNncCarrier(formulaStem);
      const usage = normalizePlaceGentilicNncUsage(request.usage || "adverbial");
      const zero = documentaryCompound || formationFrame.incorporatedImperfectPlace || formationFrame.documentaryNonactive ? "0" : "Ø";
      const formulaRealization = `#${zero}-${zero}${possessiveImperfect ? `+${stateCarriers.join("-")}` : ""}(${formulaStem})${num1}-${zero}#`;
      const typedSlotFrame = targetObject.buildClassicalNahuatlNncSlotFrame?.({
        sourceFrameKind: "classical-nahuatl-place-name-formation-frame",
        sourceAuthorizationStatus: "authorized", stem: formulaStem,
        // This state is a slot projection of the already authenticated
        // relational nominalization, not a standalone lower-owner frame.
        stateFrame: nominalizedStateFrame
          ? {...nominalizedStateFrame, authorizationStatus:"authorized"}
          : {authorizationStatus:"authorized",arity:"vacant",slots:[]},
        personFrame: {authorizationStatus:"authorized",subject:"3common",pers1:"Ø",pers2:"Ø"},
        numberFrame: {authorizationStatus:"authorized",subject:"3common",subjectNumber:"common",
          num1,num2:"Ø",numberBelongsTo:"adverbialized-subject-pronoun",
          referentCategory:"unique-social",referentCategoryAuthority:"place-name-nnc-owner"},
        formulaArtifact: formulaRealization, nncFamily:"place-name",
        appliedOperationIds:["nnc-clause-shell","nnc-absolutive-state","nnc-adverbialization"],
        resultOperationId:"nnc-adverbialization",requestedOutputKind:"selected-place-name-nnc-formula",
      });
      if (targetObject.isClassicalNahuatlNncSlotFrame?.(typedSlotFrame) !== true) return Object.freeze({
        kind:"classical-nahuatl-place-name-finite-frame",version:1,authorizationStatus:"blocked",
        blockReason:"canonical-place-name-nnc-slots-required",formulaRealization:"",wordSurface:"",
      });
      const freezeSlots = value => {
        if (value && typeof value === "object" && !Object.isFrozen(value)) {
          Object.values(value).forEach(freezeSlots); Object.freeze(value);
        }
        return value;
      };
      freezeSlots(typedSlotFrame);
      return Object.freeze({
        kind: "classical-nahuatl-place-name-finite-frame",
        version: 1,
        authorizationStatus: "authorized",
        blockReason: "",
        usage,
        subjectMode,
        subjectReference: PLACE_GENTILIC_NNC_SUBJECT_REFERENCE.uniqueSocial,
        typedSlotFrame,
        formulaRealization,
        wordSurface,
        sentenceSurface: wordSurface ? `${wordSurface}.` : "",
        typedFrameAuthority: true,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
    }
    const collectivityPossessiveVariants=Object.freeze(["0","uh"]);
    function getPlaceGentilicLexicalChoiceRecords(kind="profession-place-association") {
      return Object.entries(PLACE_GENTILIC_NNC_PROFESSION_LEXICON).map(([optionId,record])=>({optionId,label:record.reading,extensionKind:"profession",availabilityStatus:"available"}))
        .concat(kind==="profession-place-association"?Object.entries(PLACE_GENTILIC_NNC_TITLE_LEXICON).filter(([,record])=>record.generationStatus!=="read-only-canvas-evidence").map(([optionId,record])=>({optionId,label:record.reading,extensionKind:"title",availabilityStatus:"available"})):[]);
    }
    function resolvePlaceGentilicNncLexicalExtension(sourceFrame = null, request = {}) {
      const lexicon = request.extensionKind === "title"
        ? PLACE_GENTILIC_NNC_TITLE_LEXICON
        : PLACE_GENTILIC_NNC_PROFESSION_LEXICON;
      const record = lexicon[sourceFrame?.lexicalId || ""] || null;
      const signedTitlePlace = sourceFrame?.canonicalNncResult;
      if (request.extensionKind === "title" && sourceFrame?.lexicalId === "tlillan-calqui"
        && isPlaceGentilicNncFrame(signedTitlePlace) && signedTitlePlace.wordSurface === "Tlīllān"
        && signedTitlePlace.formationFrame?.derivedStem === "Tlīl-lā-n") {
        return Object.freeze({
          kind: "classical-nahuatl-place-associated-lexical-extension-frame", version: 1,
          authorizationStatus: "authorized", blockReason: "", extensionKind: "title", axisId: "extension/title",
          lexicalId: sourceFrame.lexicalId, sourcePlace: record.sourcePlace, reading: record.reading,
          stem: "cal", canonicalPlaceResult: signedTitlePlace, typedFrameAuthority: true,
        });
      }
      if (record?.generationStatus === "read-only-canvas-evidence") {
        return Object.freeze({
          kind: "classical-nahuatl-place-associated-lexical-extension-frame",
          version: 1,
          authorizationStatus: "blocked",
          blockReason: record.blockReason,
          extensionKind: "title",
          axisId: "extension/title",
          lexicalId: sourceFrame.lexicalId,
          sourcePlace: record.sourcePlace,
          reading: record.reading,
          evidenceSurface: record.evidenceSurface,
          evidenceStatus: record.generationStatus,
          stem: "",
          typedFrameAuthority: true,
          callerSuppliedLexicalizationAccepted: false
        });
      }
      return record ? Object.freeze({
        kind: "classical-nahuatl-place-associated-lexical-extension-frame",
        version: 1,
        authorizationStatus: "authorized",
        blockReason: "",
        extensionKind: request.extensionKind === "title" ? "title" : "profession",
        axisId: request.extensionKind === "title" ? "extension/title" : "extension/profession",
        lexicalId: sourceFrame.lexicalId,
        sourcePlace: record.sourcePlace,
        reading: record.reading,
        stem: record.stem,
        nounClass: record.nounClass || "tl",
        lexicalInventoryAuthority: "closed-canvas-lesson-48-inventory",
        typedFrameAuthority: true,
        callerSuppliedLexicalizationAccepted: false
      }) : Object.freeze({
        kind: "classical-nahuatl-place-associated-lexical-extension-frame",
        version: 1,
        authorizationStatus: "blocked",
        blockReason: "canvas-licensed-profession-or-title-record-required",
        extensionKind: request.extensionKind === "title" ? "title" : "profession",
        axisId: request.extensionKind === "title" ? "extension/title" : "extension/profession",
        lexicalId: sourceFrame?.lexicalId || "",
        stem: "",
        typedFrameAuthority: true,
        callerSuppliedLexicalizationAccepted: false
      });
    }
    const placeReloadInputs=new WeakMap();
    function evaluatePlaceGentilicNncInternal(request = {}) {
      const hostileAuthorityRequest = hasPlaceGentilicNncExactResultField(request) || Object.hasOwn(request, "canonicalNominalSourceFrame")
        ? Object.fromEntries(Object.entries(request).filter(
          ([key]) => !["canonicalNncResult", "canonicalVncResult", "canonicalNominalSourceFrame", "canonicalAdjectivalResult"].includes(key)
        ))
        : request;
      const hostileAuthorityPath = findPlaceGentilicNncHostileAuthorityPath(
        hostileAuthorityRequest
      );
      if (hostileAuthorityPath) {
        return buildPlaceGentilicNncBlockedFrame(
          "caller-supplied-formula-surface-result-or-lesson-authority-blocked",
          request,
          { hostileAuthorityPath }
        );
      }
      const sourceAnalysis = buildPlaceGentilicNncSourceAnalysis(request);
      if (sourceAnalysis.authorizationStatus !== "authorized") {
        return buildPlaceGentilicNncBlockedFrame(sourceAnalysis.blockReason, request, { sourceAnalysis });
      }
      let formationFrame = null;
      let agreementFrame = null;
      let finiteFrame = null;
      if (sourceAnalysis.constructionKind === "place-name") {
        formationFrame = realizePlaceGentilicNncPlaceStem(sourceAnalysis);
        finiteFrame = buildPlaceNameNncFiniteFrame(formationFrame, request, sourceAnalysis);
      } else if (sourceAnalysis.constructionKind === "gentilic") {
        formationFrame = realizePlaceGentilicNncGentilicStem(sourceAnalysis);
        const formationNounClass = getPlaceGentilicNncFormationNounClass(formationFrame);
        const exactPlace = sourceAnalysis.canonicalNncSourceProjection?.nncType === "place-name";
        const agentiveHead = formationFrame.formation === "two-clause-concatenate"
          && ["cal", "chān-eh"].includes(formationFrame.derivedStem)
          || exactPlace && formationFrame.formation === "preterit-agentive-owner"
            && ["Āma-quēm-eh-0", "Cōl-huah-0", "Te-nān-yo-h-0"].includes(formationFrame.derivedStem)
          || exactPlace && formationFrame.formation === "preterit-agentive-other"
            && ["Tla-īlō-tla-0", "Tōl-o-h-0", "To-tōn-a-0"].includes(formationFrame.derivedStem);
        agreementFrame = formationFrame.authorizationStatus === "authorized"
          ? agentiveHead
            ? buildLexicalAgentiveAgreement(formationFrame.derivedStem, request)
            : buildPlaceGentilicNncAgreementFrame(formationFrame.derivedStem, {
            ...request,
            nounClass: formationNounClass
          }, {
            defaultNounClass: formationNounClass,
            forceAbsolutive: true
          })
          : null;
        const exactPlaceFormation = sourceAnalysis.canonicalNncResult?.formationFrame;
        const blackMountain = exactPlaceFormation?.nominalAdjectivalCompound?.wordSurface === "Tlīliuhqui-Tepēc";
        const waterRest = exactPlaceFormation?.perfectivePlaceName?.wordSurface === "Ātl-Īcēuhyān";
        if (formationFrame.formation === "ca-co-c-silent" && agreementFrame?.authorizationStatus === "authorized"
          && (blackMountain || waterRest)) {
          const typedSlotFrame = agreementFrame.typedSlotFrame;
          const slots = typedSlotFrame.slots;
          const predicate = waterRest ? "0-0-Ā-tl-0+0-0-Ī-0-cēuh-⎕-ca"
            : "0-0-Tlīl-i-uh-0-qui-0+0-0-Tepē-⎕-ca";
          const formulaRealization = agreementFrame.formulaRealization.replace(`(${formationFrame.derivedStem})`, `(${predicate})`);
          const compoundSlots = targetObject.buildClassicalNahuatlNncSlotFrame?.({
            sourceFrameKind:"classical-nahuatl-gentilic-formation-frame",sourceAuthorizationStatus:"authorized",
            stem:predicate,personFrame:{...slots.subject,authorizationStatus:"authorized",subject:agreementFrame.subject},
            numberFrame:{...slots.number,authorizationStatus:"authorized",subject:agreementFrame.subject},
            stateFrame:{authorizationStatus:"authorized",arity:"vacant",slots:[]},
            formulaArtifact:formulaRealization,nncFamily:"gentilic",
          });
          agreementFrame = Object.freeze({
            ...agreementFrame,formulaRealization,typedSlotFrame:compoundSlots,
            wordSurface: waterRest ? agreementFrame.wordSurface.replace("Ātlcēuh", "Ātl-Īcēuh")
              : `${realizePlaceGentilicNncCarrier(slots.subject.pers1)}Tlīliuhqui-${agreementFrame.wordSurface.slice(realizePlaceGentilicNncCarrier(slots.subject.pers1).length)}`,
            canonicalPlaceResult:sourceAnalysis.canonicalNncResult,
            documentaryPlaceGentilic:true,
          });
        }
        if (agreementFrame?.authorizationStatus === "authorized"
          && formationFrame.formation === "two-clause-concatenate") {
          const exactPlace = sourceAnalysis.canonicalNncResult;
          const placeWord = exactPlace?.wordSurface || realizePlaceGentilicNncCarrier(sourceAnalysis.placeStem);
          const placeFormula = exactPlace?.formulaRealization || `#Ø-Ø(${sourceAnalysis.placeStem})⎕-Ø#`;
          agreementFrame = Object.freeze({
            ...agreementFrame,
            formulaRealization: `${placeFormula} + ${agreementFrame.formulaRealization}`,
            canonicalPlaceResult: exactPlace,
            wordSurface: `${placeWord} ${agreementFrame.wordSurface}`,
            ...(waterRest ? {documentaryPlaceGentilic:true} : {}),
            clauseStructure: "place-name-adjoined-to-absolutive-head-nnc"
          });
        }
        finiteFrame = agreementFrame;
      } else if (sourceAnalysis.constructionKind === "gentilic-collective") {
        if(request.state==="possessive"&&!String(request.subject||"3sg").endsWith("pl")&&request.collectivityPossessiveVariant&&!collectivityPossessiveVariants.includes(request.collectivityPossessiveVariant))return buildPlaceGentilicNncBlockedFrame("collectivity-possessive-variant-required",request,{sourceAnalysis});
        const collectivityNumber = request.singularConnector
          || (request.collectivityPossessiveVariant === "uh" ? "uh" : "0");
        // Andrews 2.2 and 48.12: this typed yō matrix has reduced-long
        // final spelling before silent number, but retains ō before uh.
        // Build the canonical predicate with that realization; never patch
        // a completed word or infer a matrix from arbitrary final letters.
        const reducedCollectivityMatrix = normalizePlaceGentilicNncState(request.state) === "possessive"
          && !String(request.subject || "3sg").endsWith("pl")
          && ["0", "Ø", "⎕"].includes(collectivityNumber);
        const collectivityAgreementStem = `${sourceAnalysis.gentilicStem}-${reducedCollectivityMatrix ? "yo" : "yō"}`;
        formationFrame = Object.freeze({
          kind: "classical-nahuatl-gentilic-collectivity-formation-frame",
          version: 1,
          authorizationStatus: "authorized",
          blockReason: "",
          axisId: request.state === "possessive"
            ? "extension/collectivity-possessive"
            : "extension/gentilic-collectivity",
          sourceGentilicStem: sourceAnalysis.gentilicStem,
          boundaryRule: "embed-gentilic-stem-in-yō",
          derivedStem: `${sourceAnalysis.gentilicStem}-yō`,
          agreementStem: collectivityAgreementStem,
          matrixRealization: reducedCollectivityMatrix
            ? "reduced-long-before-silent-number" : "full-long",
          typedFrameAuthority: true,
          targetStringAuthority: false
        });
        agreementFrame = buildPlaceGentilicNncAgreementFrame(formationFrame.agreementStem, {
          ...request,
          nounClass: "tl"
        }, {
          defaultNounClass: "tl"
        });
        const exactPlace = sourceAnalysis.canonicalNncResult;
        if (agreementFrame.authorizationStatus === "authorized"
          && exactPlace?.formationFrame?.integratedPossessorCompound?.wordSurface === "Cuāuht-Īnchān") {
          const slots = agreementFrame.typedSlotFrame.slots;
          const matrix = formationFrame.agreementStem.split("-").at(-1);
          const predicate = `0-0-Cuāuh-t-⎕+0-0-Ī-n-chān-ca-${matrix}`;
          const formulaRealization = agreementFrame.formulaRealization.replace(
            `(${formationFrame.agreementStem})`, `(${predicate})`,
          );
          const typedSlotFrame = targetObject.buildClassicalNahuatlNncSlotFrame?.({
            sourceFrameKind: "classical-nahuatl-gentilic-collectivity-formation-frame",
            sourceAuthorizationStatus: "authorized", stem: predicate,
            personFrame: {...slots.subject, authorizationStatus: "authorized", subject: agreementFrame.subject},
            numberFrame: {...slots.number, authorizationStatus: "authorized", subject: agreementFrame.subject},
            stateFrame: {...slots.state, authorizationStatus: "authorized"},
            formulaArtifact: formulaRealization, nncFamily: "gentilic-collective",
          });
          agreementFrame = Object.freeze({...agreementFrame, formulaRealization, typedSlotFrame,
            wordSurface: agreementFrame.wordSurface.replace("CuāuhtĪnchān", "Cuāuht-Īnchān"),
            canonicalPlaceResult: exactPlace, documentaryPlaceGentilic: true,
          });
        }
        finiteFrame = agreementFrame;
      } else if (sourceAnalysis.constructionKind === "profession-place-association") {
        formationFrame = resolvePlaceGentilicNncLexicalExtension(sourceAnalysis, request);
        agreementFrame = formationFrame.authorizationStatus === "authorized"
          ? buildPlaceGentilicNncAgreementFrame(formationFrame.stem, {
            ...request,
            nounClass: formationFrame.nounClass
          }, {
            defaultNounClass: formationFrame.nounClass
          })
          : null;
        if (formationFrame.canonicalPlaceResult) {
          const place = formationFrame.canonicalPlaceResult;
          const head = buildLexicalAgentiveAgreement(formationFrame.stem, request);
          agreementFrame = head?.authorizationStatus === "authorized" ? Object.freeze({
            ...head, formulaRealization: `${place.formulaRealization} + ${head.formulaRealization}`,
            wordSurface: `${place.wordSurface}-${head.wordSurface}`, canonicalPlaceResult: place,
            documentaryPlaceGentilic: true,
          }) : head;
        }
        finiteFrame = agreementFrame;
      } else if (sourceAnalysis.constructionKind === "profession-pertinency") {
        const professionFrame = resolvePlaceGentilicNncLexicalExtension(sourceAnalysis, {
          ...request,
          extensionKind: "profession"
        });
        formationFrame = professionFrame.authorizationStatus === "authorized"
          ? Object.freeze({
            kind: "classical-nahuatl-profession-pertinency-formation-frame",
            version: 1,
            authorizationStatus: "authorized",
            blockReason: "",
            axisId: "extension/profession",
            lexicalId: professionFrame.lexicalId,
            sourceProfessionStem: professionFrame.stem,
            boundaryRule: "embed-closed-profession-stem-in-yō",
            derivedStem: `${professionFrame.stem}-yō`,
            typedFrameAuthority: true,
            targetStringAuthority: false
          })
          : professionFrame;
        agreementFrame = formationFrame.authorizationStatus === "authorized"
          ? buildPlaceGentilicNncAgreementFrame(formationFrame.derivedStem, {
            ...request,
            nounClass: "tl"
          }, {
            defaultNounClass: "tl",
            forceAbsolutive: true
          })
          : null;
        finiteFrame = agreementFrame;
      } else if (sourceAnalysis.constructionKind === "gentilic-adjectival-use") {
        formationFrame = Object.freeze({
          kind: "classical-nahuatl-gentilic-adjectival-use-frame",
          version: 1,
          authorizationStatus: "authorized",
          blockReason: "",
          axisId: "extension/adjectival-use",
          gentilicStem: sourceAnalysis.gentilicStem,
          operation: "reuse-complete-gentilic-nnc-as-adjectival-modifier",
          changesWordSurface: false,
          typedFrameAuthority: true
        });
        agreementFrame = buildPlaceGentilicNncAgreementFrame(sourceAnalysis.gentilicStem, request, {
          defaultNounClass: request.nounClass || "tl",
          forceAbsolutive: true
        });
        finiteFrame = agreementFrame;
      }
      if (!formationFrame || formationFrame.authorizationStatus !== "authorized") {
        return buildPlaceGentilicNncBlockedFrame(
          formationFrame?.blockReason || "licensed-place-gentilic-formation-required",
          request,
          { sourceAnalysis, formationFrame }
        );
      }
      if (!finiteFrame || finiteFrame.authorizationStatus !== "authorized") {
        return buildPlaceGentilicNncBlockedFrame(
          finiteFrame?.blockReason || "canonical-place-gentilic-finite-result-required",
          request,
          { sourceAnalysis, formationFrame, agreementFrame, finiteFrame }
        );
      }
      const formulaRealization = finiteFrame.formulaRealization || "";
      const wordSurface = finiteFrame.wordSurface || "";
      const frame = {
        kind: "classical-nahuatl-place-gentilic-nnc-frame",
        version: 1,
        constructionKind: sourceAnalysis.constructionKind,
        formation: sourceAnalysis.formation,
        authorizationStatus: "authorized",
        blockReason: "",
        stageOrder: PLACE_GENTILIC_NNC_GCD.stageOrder,
        gcdIdentity: PLACE_GENTILIC_NNC_GCD.identityId,
        lcmIdentity: PLACE_GENTILIC_NNC_LCM.identityId,
        lcmAxisId: formationFrame.axisId,
        sourceAnalysis,
        canonicalVncResult: sourceAnalysis.canonicalVncResult,
        canonicalVncNucleusResult: sourceAnalysis.canonicalVncNucleusResult,
        canonicalVncTypedSlotFrame: sourceAnalysis.canonicalVncTypedSlotFrame,
        exactVncResultIdentityPreserved: sourceAnalysis.exactVncResultIdentityPreserved,
        formationFrame,
        agreementFrame,
        finiteFrame,
        formulaRealization,
        wordSurface,
        sentenceSurface: finiteFrame.sentenceSurface || (wordSurface ? `${wordSurface}.` : ""),
        usage: sourceAnalysis.usage,
        state: agreementFrame?.state || sourceAnalysis.state,
        subject: agreementFrame?.subject || "3sg",
        canonicalAdjectivalResult: sourceAnalysis.canonicalAdjectivalResult,
        canonicalNncResult: sourceAnalysis.canonicalNncResult,
        canonicalNncSourceProjection:
          sourceAnalysis.canonicalNncSourceProjection,
        exactNncResultIdentityPreserved:
          sourceAnalysis.exactNncResultIdentityPreserved,
        typedFrameAuthority: true,
        callerSuppliedAuthorityAccepted: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        lessonMetadataAuthority: false
      };
      const frozenFrame = Object.freeze(frame);
      issuedPlaceGentilicNncFrames.add(frozenFrame);
      if(frozenFrame.authorizationStatus === "authorized")placeReloadInputs.set(frozenFrame,snapshotGrammarInputs(request,new Set([request.canonicalNncResult,request.canonicalVncResult,request.canonicalNominalSourceFrame,request.canonicalAdjectivalResult].filter(Boolean))));
      return frozenFrame;
    }
    function placeChoice(request,choiceId,values,effectiveValue,extra={}) {
      const authoredValue=request[choiceId],selectedValue=authoredValue===undefined||authoredValue===""?effectiveValue:authoredValue;
      return {choiceId,inputKind:"enum",requestPath:[choiceId],authoredValue,selectedValue,effectiveValue,applicable:true,
        editable:values.length>1||!values.includes(selectedValue),options:values.map(optionId=>({optionId,availabilityStatus:"available"})),...extra};
    }
    function getPlaceGentilicNncFormationDecision(request={}) {
      // Resolve the actual Source without allowing the authored target to hide
      // the correction domain. This does not evaluate candidate constructions.
      const sourceRequest=Object.fromEntries(Object.entries(request).filter(([key])=>!["formation","placeFormation","gentilicFormation","constructionKind","placeGentilicKind","headStem"].includes(key)));
      const resolution=resolvePlaceGentilicNncExactSource(Object.hasOwn(request,"canonicalNominalSourceFrame")?{...sourceRequest,constructionKind:"place-name",formation:"n-can"}:sourceRequest);
      if(resolution.authorizationStatus==="blocked")return null;
      const source=resolution.authorizationStatus==="authorized"?resolution.source:request.source||{};
      const typed=Object.hasOwn(request,"canonicalNominalSourceFrame");
      const exactVnc=Object.hasOwn(request,"canonicalVncResult");
      const fixedDocumentary=Object.hasOwn(request,"canonicalAdjectivalResult") || Boolean(resolution.integratedPossessorCompound || resolution.incorporatedImperfectPlace);
      const kinds=typed||exactVnc||fixedDocumentary?["place-name"]:["place-name","gentilic","gentilic-collective","gentilic-adjectival-use","profession-place-association","profession-pertinency"];
      const kind=normalizePlaceGentilicNncConstructionKind(request.constructionKind||request.placeGentilicKind);
      const embed=source.embedStem||source.sourceStem||request.embedStem||request.sourceStem||"";
      let formations=typed?["n-can"]:exactVnc||fixedDocumentary?resolution.availableFormations:kind==="place-name"?PLACE_GENTILIC_NNC_PLACE_FORMATIONS.filter(value=>!["n-imperfect-active","n-imperfect-nonactive"].includes(value)):kind==="gentilic"?PLACE_GENTILIC_NNC_GENTILIC_FORMATIONS:[];
      const facts={incorporatedImperfectPlace:resolution.incorporatedImperfectPlace,imperfectPossessorCompound:resolution.imperfectPossessorCompound,embedStem:normalizePlaceGentilicNncStem(embed),placeStem:normalizePlaceGentilicNncStem(source.placeStem||request.placeStem||""),gentilicStem:normalizePlaceGentilicNncStem(source.gentilicStem||request.gentilicStem||""),headStem:normalizePlaceGentilicNncStem(source.headStem||request.headStem||""),placeMatrix:normalizePlaceGentilicNncKey(source.placeMatrix||request.placeMatrix||((resolution.canonicalNncResult?.formationFrame?.nominalAdjectivalCompound?.wordSurface === "Tlīliuhqui-Tepēc" || resolution.canonicalNncResult?.formationFrame?.perfectivePlaceName?.wordSurface === "Ātl-Īcēuhyān") ? "c" : "")),affectiveMatrix:normalizePlaceGentilicNncKey(request.affectiveMatrix||source.affectiveMatrix),analysisKind:normalizePlaceGentilicNncKey(request.analysisKind||source.analysisKind),sourceVoice:source.sourceVoice||"",exactVncResultIdentityPreserved:resolution.exactVncResultIdentityPreserved===true,nominalizedImperfectPredicateStem:source.nominalizedImperfectPredicateStem||""};
      const exactPlace = resolution.canonicalNncSourceProjection?.nncType === "place-name";
      formations=formations.filter(value=>value === "two-clause-concatenate" && exactPlace
        || !getPlaceGentilicFormationBlockReason(facts,value,{imperfectSourceValid:resolution.exactVncResultIdentityPreserved===true}));
      return {constructionKind:placeChoice(request,"constructionKind",kinds,kind),
        formation:placeChoice(request,"formation",formations,request.formation,{applicable:["place-name","gentilic"].includes(kind)}),
        headStem: placeChoice(request, "headStem", concatenatedGentilicHeads, "", {
          applicable: kind === "gentilic" && exactPlace && request.formation === "two-clause-concatenate",
          required: kind === "gentilic" && exactPlace && request.formation === "two-clause-concatenate",
        }),
      };
    }
    function evaluatePlaceGentilicNnc(request={}) {
      const result=evaluatePlaceGentilicNncInternal(request);
      if(result.blockReason==="caller-supplied-formula-surface-result-or-lesson-authority-blocked")return result;
      const fields=getPlaceGentilicNncFormationDecision(request);if(!fields)return result;
      const kind=normalizePlaceGentilicNncConstructionKind(request.constructionKind||request.placeGentilicKind);
      if(kind==="place-name")fields.usage=placeChoice(request,"usage",["ordinary","adverbial"],request.usage||"ordinary");
      if(["profession-place-association","profession-pertinency"].includes(kind)){
        const records=getPlaceGentilicLexicalChoiceRecords(kind);
        fields.lexicalId=placeChoice(request,"lexicalId",records.map(x=>x.optionId),request.lexicalId);
        fields.lexicalId.options=records.map(record=>({...record,writeRequestValues:[{path:["extensionKind"],value:record.extensionKind}]}));
      }
      if(kind==="gentilic-collective")fields.collectivityPossessiveVariant=placeChoice(request,"collectivityPossessiveVariant",collectivityPossessiveVariants,request.collectivityPossessiveVariant||"0",{applicable:request.state==="possessive"&&!String(request.subject||"3sg").endsWith("pl")});
      if(kind==="place-name"&&["co-place-affective","gentilic-affective-co"].includes(request.formation))fields.affectiveMatrix=placeChoice(request,"affectiveMatrix",["tzin","tōn","ton"],request.affectiveMatrix||request.source?.affectiveMatrix,{requestPath:["source","affectiveMatrix"],authoredValue:request.source?.affectiveMatrix,selectedValue:request.source?.affectiveMatrix});
      const receiving=result.agreementFrame?.receivingDecision;
      if(receiving){
        const lower=receiving.result,subject=request.subject||"3sg",animacy=request.animacy||"animate";
        const reference=getClassicalNahuatlParticipantReferenceChoiceOptions({agreement:subject,animacy},{agreement:getClassicalNahuatlParticipantAgreementValues(),animacy:["animate","nonanimate"]});
        fields.state=placeChoice(request,"state",receiving.forceAbsolutive?["absolutive"]:["absolutive","possessive"],lower?.state||"absolutive");
        fields.subject=placeChoice(request,"subject",reference.agreement.map(x=>x.value),subject);
        fields.subject.options=fields.subject.options.map(option=>({...option,writeRequestValues:[{path:["animacy"],value:reference.agreement.find(x=>x.value===option.optionId).selections.animacy}]}));
        fields.animacy=placeChoice(request,"animacy",reference.animacy.map(x=>x.value),animacy);
        fields.possessor=placeChoice(request,"possessor",lower?.stateFrame?.possessorChoices||[],lower?.possessor,{applicable:lower?.state==="possessive"});
        fields.pluralConnector=placeChoice(request,"pluralConnector",lower?.numberFrame?.pluralConnectorOptions||[],request.pluralConnector||lower?.numberFrame?.pluralConnector,{applicable:lower?.state==="absolutive"&&subject.endsWith("pl")});
        fields.singularConnector=placeChoice(request,"singularConnector",lower?.numberFrame?.singularConnectorOptions||[],request.singularConnector||lower?.numberFrame?.singularConnector,{applicable:lower?.state==="possessive"&&!subject.endsWith("pl")});
      }
      const frame=Object.freeze({...result,choiceOptionProjection:snapshotGrammarInputs(fields)});
      issuedPlaceGentilicNncFrames.add(frame);
      if(result.authorizationStatus==="authorized")placeReloadInputs.set(frame,Object.isFrozen(request)?request:placeReloadInputs.get(result));
      return frame;
    }
    function isPlaceGentilicNncFrame(frame = null) {
      if (!frame
        || !issuedPlaceGentilicNncFrames.has(frame)
        || frame.kind !== "classical-nahuatl-place-gentilic-nnc-frame"
        || frame.version !== 1) {
        return false;
      }
      if (!["authorized", "blocked"].includes(frame.authorizationStatus)
        || frame.formulaStringAuthority !== false
        || frame.surfaceStringAuthority !== false
        || frame.lessonMetadataAuthority !== false) {
        return false;
      }
      if (frame.authorizationStatus === "blocked") {
        return !frame.formulaRealization && !frame.wordSurface;
      }
      const exactSourceIdentityValid = !["exact-owner-issued-ordinary-nnc-result",
        "exact-owner-issued-nnc-nounstem-result"].includes(frame.sourceAnalysis?.sourceInputMode)
        || Boolean(
          frame.exactNncResultIdentityPreserved === true
          && frame.canonicalNncResult === frame.sourceAnalysis.canonicalNncResult
          && frame.canonicalNncSourceProjection
            === frame.sourceAnalysis.canonicalNncSourceProjection
          && frame.canonicalNncSourceProjection?.canonicalResultFrame
            === frame.canonicalNncResult
          && getPlaceGentilicNncExactSourceProjection(frame.canonicalNncResult)
            === frame.canonicalNncSourceProjection
        );
      return Boolean(
        frame.sourceAnalysis?.authorizationStatus === "authorized"
        && frame.formationFrame?.authorizationStatus === "authorized"
        && frame.finiteFrame?.authorizationStatus === "authorized"
        && frame.formulaRealization
        && frame.wordSurface
        && exactSourceIdentityValid
        && PLACE_GENTILIC_NNC_LCM_AXIS_IDS.includes(frame.lcmAxisId)
        && frame.stageOrder.join(">") === PLACE_GENTILIC_NNC_GCD.stageOrder.join(">")
      );
    }
    function buildPlaceGentilicNncParadigmPlan(request = {}) {
      const sourceRequest = {
        ...request,
        subject: request.subject || "3sg",
        state: request.state || "absolutive"
      };
      const sourceFrame = evaluatePlaceGentilicNnc(sourceRequest);
      const placeOnly = sourceFrame.constructionKind === "place-name";
      const states = placeOnly
        ? ["absolutive"]
        : sourceFrame.constructionKind === "gentilic"
          ? ["absolutive"]
          : Array.isArray(request.states) && request.states.length
            ? request.states.map(normalizePlaceGentilicNncState).filter(value => value !== "unknown")
            : ["absolutive", "possessive"];
      const subjects = placeOnly
        ? ["3sg"]
        : Array.isArray(request.subjects) && request.subjects.length
          ? request.subjects.map(value => normalizePlaceGentilicNncKey(value).replace(/-/gu, ""))
          : ["1sg", "2sg", "3sg", "1pl", "2pl", "3pl"];
      const coordinates = Object.freeze(states.flatMap(state => subjects.map(subject => Object.freeze({
        coordinateId: `${state}:${subject}`,
        state,
        subject
      }))));
      const plan = Object.freeze({
        kind: "classical-nahuatl-place-gentilic-paradigm-plan",
        version: 1,
        authorizationStatus: sourceFrame.authorizationStatus,
        blockReason: sourceFrame.blockReason,
        constructionKind: sourceFrame.constructionKind,
        formation: sourceFrame.formation,
        sourceRequest: Object.freeze(sourceRequest),
        coordinates,
        coordinateCount: coordinates.length,
        scalarFrame: sourceFrame,
        typedFrameAuthority: true,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
      issuedPlaceGentilicNncParadigmPlans.add(plan);
      return plan;
    }
    function isPlaceGentilicNncParadigmPlan(plan = null) {
      return Boolean(
        plan
        && issuedPlaceGentilicNncParadigmPlans.has(plan)
        && plan.kind
          === "classical-nahuatl-place-gentilic-paradigm-plan"
        && plan.version === 1
        && ["authorized", "blocked"].includes(plan.authorizationStatus)
        && isPlaceGentilicNncFrame(plan.scalarFrame)
        && plan.coordinateCount === plan.coordinates?.length
        && plan.typedFrameAuthority === true
        && plan.formulaStringAuthority === false
        && plan.surfaceStringAuthority === false
      );
    }
    function projectPlaceGentilicNncParadigmCoordinates(plan = null, coordinates = null) {
      if (!isPlaceGentilicNncParadigmPlan(plan)
        || plan.authorizationStatus !== "authorized") {
        return Object.freeze([]);
      }
      const selected = Array.isArray(coordinates) ? coordinates : plan.coordinates;
      return Object.freeze(selected.map(coordinate => {
        const request = {
          ...plan.sourceRequest,
          state: coordinate.state,
          subject: coordinate.subject
        };
        const frame = evaluatePlaceGentilicNnc(request);
        const coordinateFrame = Object.freeze({
          kind: "classical-nahuatl-place-gentilic-paradigm-coordinate-frame",
          version: 1,
          coordinateId: coordinate.coordinateId || `${coordinate.state}:${coordinate.subject}`,
          state: coordinate.state,
          subject: coordinate.subject,
          authorizationStatus: frame.authorizationStatus,
          blockReason: frame.blockReason,
          formulaRealization: frame.formulaRealization,
          wordSurface: frame.wordSurface,
          scalarFrame: frame,
          scalarParity: frame.authorizationStatus === "authorized",
          typedFrameAuthority: true,
          formulaStringAuthority: false,
          surfaceStringAuthority: false
        });
        issuedPlaceGentilicNncParadigmCoordinates.add(coordinateFrame);
        return coordinateFrame;
      }));
    }
    function isPlaceGentilicNncParadigmCoordinate(frame = null) {
      return Boolean(
        frame
        && issuedPlaceGentilicNncParadigmCoordinates.has(frame)
        && frame.kind
          === "classical-nahuatl-place-gentilic-paradigm-coordinate-frame"
        && frame.version === 1
        && ["authorized", "blocked"].includes(frame.authorizationStatus)
        && isPlaceGentilicNncFrame(frame.scalarFrame)
        && frame.authorizationStatus === frame.scalarFrame.authorizationStatus
        && frame.formulaRealization === frame.scalarFrame.formulaRealization
        && frame.wordSurface === frame.scalarFrame.wordSurface
        && frame.scalarParity
          === (frame.scalarFrame.authorizationStatus === "authorized")
        && frame.typedFrameAuthority === true
        && frame.formulaStringAuthority === false
        && frame.surfaceStringAuthority === false
      );
    }
    function buildPlaceGentilicNncUiProjection(frame = null) {
      if (!isPlaceGentilicNncFrame(frame)) return null;
      return Object.freeze({
        kind: "classical-nahuatl-place-gentilic-ui-projection",
        version: 1,
        authorizationStatus: frame.authorizationStatus,
        constructionKind: frame.constructionKind,
        formation: frame.formation,
        grammar: Object.freeze({
          gcd: frame.gcdIdentity,
          operation: frame.formationFrame?.boundaryRule || "",
          derivedStem: frame.formationFrame?.derivedStem || frame.formationFrame?.stem || "",
          axisId: frame.lcmAxisId
        }),
        result: Object.freeze({
          formulaRealization: frame.formulaRealization,
          wordSurface: frame.wordSurface,
          sentenceSurface: frame.sentenceSurface
        }),
        grammarAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
    }

    const api = {};
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_BOUNDARY_VERSION", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_BOUNDARY_VERSION; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_KIND", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_KIND; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_FALSE_POSITIVE_SOURCE", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_FALSE_POSITIVE_SOURCE; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_USAGE", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_USAGE; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_PLACE_GROUP", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_PLACE_GROUP; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_GENTILIC_FORMATION", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_GENTILIC_FORMATION; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_SUBJECT_REFERENCE", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_SUBJECT_REFERENCE; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_STATE", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_STATE; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_ANTI_CONFLATION_RULES", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_ANTI_CONFLATION_RULES; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_STRUCTURAL_QUESTIONS", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_STRUCTURAL_QUESTIONS; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_GCD", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_GCD; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_LCM", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_LCM; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_PLACE_FORMATIONS", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_PLACE_FORMATIONS; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_GENTILIC_FORMATIONS", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_GENTILIC_FORMATIONS; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_PROFESSION_LEXICON", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_PROFESSION_LEXICON; },
    });
    Object.defineProperty(api, "PLACE_GENTILIC_NNC_TITLE_LEXICON", {
        configurable: true,
        enumerable: true,
        get() { return PLACE_GENTILIC_NNC_TITLE_LEXICON; },
    });
    api.normalizePlaceGentilicNncEnum = normalizePlaceGentilicNncEnum;
    api.normalizePlaceGentilicNncKind = normalizePlaceGentilicNncKind;
    api.normalizePlaceGentilicNncFalsePositiveSource = normalizePlaceGentilicNncFalsePositiveSource;
    api.normalizePlaceGentilicNncCandidateSurface = normalizePlaceGentilicNncCandidateSurface;
    api.hasPlaceGentilicNncCanvasSourceGate = hasPlaceGentilicNncCanvasSourceGate;
    api.buildPlaceGentilicNncSourceFrame = buildPlaceGentilicNncSourceFrame;
    api.buildClassicalNahuatlPlaceNominalSourceFrame = buildClassicalNahuatlPlaceNominalSourceFrame;
    api.isClassicalNahuatlPlaceNominalSourceFrame = isClassicalNahuatlPlaceNominalSourceFrame;
    api.issueClassicalNahuatlPlaceNominalBindingFrame = issueClassicalNahuatlPlaceNominalBindingFrame;
    api.isClassicalNahuatlPlaceNominalBindingFrame = isClassicalNahuatlPlaceNominalBindingFrame;
    api.buildPlaceGentilicNncOperationFrame = buildPlaceGentilicNncOperationFrame;
    api.getPlaceGentilicNncOperationFrameMismatch = getPlaceGentilicNncOperationFrameMismatch;
    api.getPlaceGentilicNncBlockedDiagnostic = getPlaceGentilicNncBlockedDiagnostic;
    api.normalizePlaceGentilicNncUsage = normalizePlaceGentilicNncUsage;
    api.normalizePlaceGentilicNncPlaceGroup = normalizePlaceGentilicNncPlaceGroup;
    api.normalizePlaceGentilicNncGentilicFormation = normalizePlaceGentilicNncGentilicFormation;
    api.normalizePlaceGentilicNncSubjectReference = normalizePlaceGentilicNncSubjectReference;
    api.normalizePlaceGentilicNncState = normalizePlaceGentilicNncState;
    api.getPlaceGentilicNncPlaceMatrix = getPlaceGentilicNncPlaceMatrix;
    api.getPlaceGentilicNncAntiConflationRules = getPlaceGentilicNncAntiConflationRules;
    api.getPlaceGentilicNncStructuralQuestions = getPlaceGentilicNncStructuralQuestions;
    Object.defineProperty(api, "LESSON48_PLACE_GENTILIC_VALIDATION_REFS", {
        configurable: true,
        enumerable: true,
        get() { return LESSON48_PLACE_GENTILIC_VALIDATION_REFS; },
    });
    Object.defineProperty(api, "LESSON48_PLACE_GENTILIC_CANVAS_REFS", {
        configurable: true,
        enumerable: true,
        get() { return LESSON48_PLACE_GENTILIC_CANVAS_REFS; },
    });
    Object.defineProperty(api, "LESSON48_PLACE_NAME_FRAME", {
        configurable: true,
        enumerable: true,
        get() { return LESSON48_PLACE_NAME_FRAME; },
    });
    Object.defineProperty(api, "LESSON48_PLACE_GROUPS_FRAME", {
        configurable: true,
        enumerable: true,
        get() { return LESSON48_PLACE_GROUPS_FRAME; },
    });
    Object.defineProperty(api, "LESSON48_GENTILIC_FRAME", {
        configurable: true,
        enumerable: true,
        get() { return LESSON48_GENTILIC_FRAME; },
    });
    Object.defineProperty(api, "LESSON48_EXTENSIONS_FRAME", {
        configurable: true,
        enumerable: true,
        get() { return LESSON48_EXTENSIONS_FRAME; },
    });
    Object.defineProperty(api, "LESSON48_PLACE_GENTILIC_SUBSECTION_INVENTORY", {
        configurable: true,
        enumerable: true,
        get() { return LESSON48_PLACE_GENTILIC_SUBSECTION_INVENTORY; },
    });
    api.clonePlaceGentilicNncLessonRecord = clonePlaceGentilicNncLessonRecord;
    api.getPlaceGentilicSubsectionInventory = getPlaceGentilicSubsectionInventory;
    api.buildPlaceGentilicNncBoundaryMetadata = buildPlaceGentilicNncBoundaryMetadata;
    api.classifyPlaceGentilicNncCandidate = classifyPlaceGentilicNncCandidate;
    api.buildPlaceGentilicNncUsageFrame = buildPlaceGentilicNncUsageFrame;
    api.normalizePlaceGentilicNncToken = normalizePlaceGentilicNncToken;
    api.normalizePlaceGentilicNncKey = normalizePlaceGentilicNncKey;
    api.normalizePlaceGentilicNncStem = normalizePlaceGentilicNncStem;
    api.findPlaceGentilicNncHostileAuthorityPath = findPlaceGentilicNncHostileAuthorityPath;
    api.resolvePlaceGentilicNncExactSource = resolvePlaceGentilicNncExactSource;
    api.getPlaceGentilicNncCoCFormationOptions = getPlaceGentilicNncCoCFormationOptions;
    api.buildPlaceGentilicNncSourceAnalysis = buildPlaceGentilicNncSourceAnalysis;
    api.realizePlaceGentilicNncPlaceStem = realizePlaceGentilicNncPlaceStem;
    api.realizePlaceGentilicNncGentilicStem = realizePlaceGentilicNncGentilicStem;
    api.buildPlaceGentilicNncAgreementFrame = buildPlaceGentilicNncAgreementFrame;
    api.getClassicalNahuatlPlaceReloadInputs = frame => placeReloadInputs.get(frame) || null;
    api.evaluatePlaceGentilicNnc = evaluatePlaceGentilicNnc;
    api.getPlaceGentilicNncFormationDecision = getPlaceGentilicNncFormationDecision;
    api.getPlaceGentilicLexicalChoiceRecords = getPlaceGentilicLexicalChoiceRecords;
    api.isPlaceGentilicNncFrame = isPlaceGentilicNncFrame;
    api.buildPlaceGentilicNncParadigmPlan = buildPlaceGentilicNncParadigmPlan;
    api.isPlaceGentilicNncParadigmPlan = isPlaceGentilicNncParadigmPlan;
    api.projectPlaceGentilicNncParadigmCoordinates = projectPlaceGentilicNncParadigmCoordinates;
    api.isPlaceGentilicNncParadigmCoordinate = isPlaceGentilicNncParadigmCoordinate;
    api.buildPlaceGentilicNncUiProjection = buildPlaceGentilicNncUiProjection;
    return api;
}

export function installPlaceGentilicNncGlobals(targetObject = globalThis, installationContext = null) {
    const api = createPlaceGentilicNncApi(targetObject, installationContext);
    Object.defineProperties(targetObject, Object.getOwnPropertyDescriptors(api));
    return api;
}
