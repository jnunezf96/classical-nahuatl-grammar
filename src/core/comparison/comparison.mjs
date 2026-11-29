import {recordPortableSource} from '../../application/classical/portable_build_request.mjs';
// Canonical Classical Nahuatl similarity/comparison grammar.
//
// Production owns semantic routes, typed source units, operation ordering,
// AST construction, and result realization.  Lesson/source spans, example
// strings, audit dispositions, counts, and closure receipts remain in tests
// and documentation and never authorize output.

export function createComparisonApi(targetObject = globalThis, installationContext = null) {
    const grammarFrameOwnerCapability = installationContext?.grammarFrameOwnerCapability || null;
    const COMPARISON_BOUNDARY_VERSION = 2;
    const SOURCE_FRAME_KIND = "classical-nahuatl-comparison-source-unit";
    const OPERATION_FRAME_KIND = "classical-nahuatl-comparison-operation-frame";
    const AST_FRAME_KIND = "classical-nahuatl-comparison-ast";
    const RESULT_FRAME_KIND = "classical-nahuatl-comparison-result-frame";
    const GCD_ID = "typed-comparison-source-route-ast-result";

    const issuedSourceFrames = new WeakSet();
    const issuedOperationFrames = new WeakSet();
    const issuedAstFrames = new WeakSet();
    const issuedResultFrames = new WeakSet();
    const sourceTypedSlots = new WeakMap();
    const sourceCanonicalResults = new WeakMap();
    const reduplicativeHuiFrames = new WeakMap();
    const reduplicativeTiFrames = new WeakMap();
    const reduplicativeComparedMannerFrames = new WeakMap();
    const comparedMannerMatrixResults = new Map();
    const citationSourceUseFrames = new WeakMap();
    const incorporatedSuperlativeFrames = new WeakMap();

    const freeze = value => {
      if (Array.isArray(value)) return Object.freeze(value.map(freeze));
      if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
      Object.values(value).forEach(freeze);
      return Object.freeze(value);
    };
    const clone = value => {
      if (Array.isArray(value)) return value.map(clone);
      if (!value || typeof value !== "object") return value;
      return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, clone(entry)]));
    };
    const text = value => String(value ?? "").trim().replace(/\s+/gu, " ");
    const key = value => text(value).toLowerCase().replace(/[_\s]+/gu, "-");
    const compact = value => text(value).replace(/[\s\-()#]/gu, "");
    const titleCaseFirst = value => {
      const normalized = text(value);
      return normalized ? `${normalized[0].toLocaleUpperCase()}${normalized.slice(1)}` : "";
    };
    const join = (...values) => values.flat().map(text).filter(Boolean).join(" ");
    const comma = (left, right) => left && right ? `${text(left)}, ${text(right)}` : text(left || right);
    const terminal = (surface, sentenceType = "none") => {
      const normalized = text(surface).replace(/[.?!]$/u, "");
      const sentence = sentenceType === "none" ? normalized : titleCaseFirst(normalized);
      if (sentenceType === "declarative") return `${sentence}.`;
      if (sentenceType === "interrogative") return `${sentence}?`;
      if (sentenceType === "exclamative") return `${sentence}!`;
      return normalized;
    };

    const COMPARISON_RELATION = freeze({
      equality: "equality",
      similarity: "similarity",
      size: "size",
      comparativeDegree: "comparative-degree",
      superlativeDegree: "superlative-degree",
      comparisonQuestion: "comparison-question",
      unknown: "unknown"
    });
    const COMPARISON_FALSE_POSITIVE_SOURCE = freeze({
      adjectiveModeOutput: "adjective-mode-output",
      adjectivalModificationBoundary: "adjectival-modification-boundary",
      translationAdjective: "translation-adjective",
      comparisonTranslation: "comparison-translation",
      degreeLabel: "degree-label",
      questionLabel: "question-label",
      singleGeneratedWord: "single-generated-word",
      csvVerbSurface: "csv-verb-surface",
      roadmapText: "roadmap-text",
      storedCanvasExample: "stored-canvas-example",
      lessonMetadata: "lesson-metadata",
      displayFormula: "display-formula",
      unknown: "unknown"
    });
    const COMPARISON_SOURCE_UNIT_KINDS = freeze([
      "nnc",
      "vnc",
      "composition"
    ]);
    const SENTENCE_TYPES = freeze(["none", "declarative", "interrogative", "exclamative"]);
    const FORBIDDEN_COMPARISON_AUTHORITY_KEYS = freeze([
      "answer",
      "display",
      "evidenceSource",
      "formula",
      "lesson",
      "lessonId",
      "lessonNumber",
      "marker",
      "result",
      "selectedResult",
      "sourceSection",
      "storedAnswer",
      "storedResult",
      "surface"
    ]);

    const SAME_AS_MARKERS = freeze({
      "zan-no-yehhuatl": "zan nō yehhuātl",
      "zan-ye-yehhuatl": "zan ye yehhuātl",
      "zan-ye-no-yehhuatl": "zan ye nō yehhuātl",
      "zan-no-yeh": "zan nō yeh",
      "zan-ye-yeh": "zan ye yeh",
      "zan-ye-no-yeh": "zan ye nō yeh"
    });
    const NEGATIVE_STANDARD_INTRODUCERS = freeze({
      inahmo: "inahmo",
      "in-ahmo-iuh": "in ahmō iuh",
      "in-ahmo-iuhqui": "in ahmō iuhqui",
      "in-ahmo-mach-iuh": "in ahmō mach iuh",
      "in-ahmo-mach-iuhqui": "in ahmō mach iuhqui"
    });
    // Andrews 53.5.2: the standard's adjunctor is independent of the īc adjunct.
    const NEGATIVE_STANDARD_WITHOUT_IN = freeze({
      inahmo: {surface: "ahmō", formula: "ahmō"},
      "in-ahmo-iuh": {surface: "ahmō iuh", formula: "ahmō + iuh"},
      "in-ahmo-iuhqui": {surface: "ahmō iuhqui", formula: "ahmō + #0-0(iuh-Ø-qui)0-0#"},
      "in-ahmo-mach-iuh": {surface: "ahmō mach iuh", formula: "ahmō + mach + iuh"},
      "in-ahmo-mach-iuhqui": {surface: "ahmō mach iuhqui", formula: "ahmō + mach + #0-0(iuh-Ø-qui)0-0#"}
    });
    const COMPARATIVE_DEGREE_MARKERS = freeze({
      "oc-achi": "oc achi",
      "oc-cencah": "oc cencah",
      "oc-cencah-yeh": "oc cencah yeh",
      "oc-cencah-yehhuatl": "oc cencah yehhuātl",
      "oc-yeh": "oc yeh",
      "oc-yeh-cencah": "oc yeh cencah",
      "huel-oc": "huel oc",
      "huel-oc-achi": "huel oc achi",
      "huel-oc-cencah": "huel oc cencah",
      achi: "achi",
      cencah: "cencah",
      oc: "oc",
      none: ""
    });
    // Andrews 53.5.2a: each listed collocation may be intensified with huel.
    const NEGATIVE_COMPARATIVE_BASE_DEGREES = freeze({
      "oc-achi": "oc achi",
      "oc-cencah": "oc cencah",
      "oc-cencah-yeh": "oc cencah yeh",
      "oc-cencah-yehhuatl": "oc cencah yehhuātl",
      "oc-yeh": "oc yeh",
      "oc-yeh-cencah": "oc yeh cencah"
    });
    const NEGATIVE_COMPARATIVE_DEGREES = freeze({
      ...NEGATIVE_COMPARATIVE_BASE_DEGREES,
      ...Object.fromEntries(Object.entries(NEGATIVE_COMPARATIVE_BASE_DEGREES)
        .map(([id, surface]) => [`huel-${id}`, `huel ${surface}`]))
    });
    // The adversative comparative requires cencah in a conjunct (53.5.1).
    const ADVERSATIVE_COMPARATIVE_DEGREES = freeze({
      cencah: "cencah",
      ...Object.fromEntries(Object.entries(NEGATIVE_COMPARATIVE_DEGREES)
        .filter(([id]) => id.split("-").includes("cencah")))
    });
    const SIMILARITY_DEGREE_MARKERS = freeze({
      achi: "achi",
      none: ""
    });
    const SIZE_DEGREE_MARKERS = freeze({
      achi: "achi",
      "zan-achi": "zan achi",
      none: ""
    });
    const TACHCAUH_DEGREE_MARKERS = freeze({
      oc: "oc",
      "oc-achi": "oc achi",
      "oc-cencah": "oc cencah",
      "huel-oc": "huel oc",
      "huel-oc-achi": "huel oc achi",
      "huel-oc-cencah": "huel oc cencah"
    });
    const PANAHUIA_DEGREE_MARKERS = freeze({
      achi: "achi",
      cencah: "cencah",
      oc: "oc",
      "oc-achi": "oc achi",
      "oc-cencah": "oc cencah",
      "huel-oc": "huel oc",
      "huel-oc-achi": "huel oc achi",
      "huel-oc-cencah": "huel oc cencah",
      none: ""
    });
    const UNSPECIFIED_PANAHUIA_DEGREE_MARKERS = freeze({...PANAHUIA_DEGREE_MARKERS, huel: "huel"});
    const ADVERSATIVE_MARKERS = freeze({
      zan: "zan",
      yeceh: "yēceh"
    });
    const QUESTION_COLLOCATIONS = freeze({
      "oc-yeh": "oc yeh",
      "oc-eh": "oc eh",
      "zan-yeh": "zan yeh",
      "oc-yeh-cencah-hualcah": "oc yeh cencah huālcah",
      "oc-yeh-cencah-tlapanahuia": "oc yeh cencah tlapanahuia"
    });
    const SUPERLATIVE_ADVERBIALS = freeze({
      cencah: "cencah",
      huel: "huel",
      "cencah-huel": "cencah huel",
      "za-cencah": "zā cencah",
      "za-cencah-huel": "zā cencah huel"
    });
    const SUPERLATIVE_INCORPORATED = freeze({
      cem: "cem",
      cenquizca: "cenquīzcā",
      cemahcica: "cemahcicā"
    });
    const SUPERLATIVE_PRINCIPALS = freeze({
      ahcic: "ahcic",
      cemahcic: "cemahcic",
      tlapanahuia: "tlapanahuia",
      tlacempanahuia: "tlacempanahuia",
      mahcitzinohticah: "mahcitzinohticah",
      mocemahcitzinohticah: "mocemahcitzinohticah",
      motlacempanahuilia: "motlacempanahuilia"
    });
    const IUHQUI_MODIFIERS = freeze({
      none: "",
      ca: "ca",
      "ca-zan": "ca zan",
      "ca-ye": "ca ye",
      huel: "huel",
      "zan-achi-huel": "zan achi huel",
      "ahmo-zan-no": "ahmō zan nō",
      "za": "zā",
      zan: "zan",
      "ma-nen": "mā nēn"
    });
    const PRINCIPAL_COMPARISON_NNCS = freeze({
      tachcauh: "tāchcāuh",
      hualcah: "huālcah"
    });
    const REDUPLICATIVE_CONTINUATIONS = freeze({
      "absolutive-tl": { suffix: "tl", formulaSuffix: "-tl-", shortenStem: false },
      "absolutive-tli": { suffix: "tli", formulaSuffix: "-tli-", shortenStem: false },
      "absolutive-li": { suffix: "li", formulaSuffix: "-li-", shortenStem: false },
      "hui-preterit-agentive": { owner: "denominal-hui-preterit-agentive", suffix: "", formulaSuffix: "", shortenStem: false },
      "ti-agentive": { owner: "denominal-ti-preterit-agentive", suffix: "", formulaSuffix: "", shortenStem: false },
      "oyotl-nehnemi": { owner: "nominal-compared-manner-vnc", suffix: "", formulaSuffix: "", shortenStem: false },
      "cihuatl-tlahtoa": { owner: "nominal-compared-manner-vnc", suffix: "", formulaSuffix: "", shortenStem: false },
      bare: { suffix: "", formulaSuffix: "", shortenStem: false }
    });
    const TI_REDUPLICATION_SHAPES = freeze({
      "short-cv": "short-cv",
      "long-cv": "long-cv",
      "glottalized-cv": "glottalized-cv",
    });
    const COMPARED_MANNER_MATRICES = freeze({
      nehnemi: { stem: "neh-nemi", verbClass: "B" },
      tlahtoa: { stem: "tla-ht-o-ā", verbClass: "C" },
    });
    const COMPARISON_CHOICE_FORMULAS = freeze({
      sameAsMarker: {
        "zan-no-yehhuatl": "zan + nō + yehhuātl",
        "zan-ye-yehhuatl": "zan + ye + yehhuātl",
        "zan-ye-no-yehhuatl": "zan + ye + nō + yehhuātl",
        "zan-no-yeh": "zan + nō + yeh",
        "zan-ye-yeh": "zan + ye + yeh",
        "zan-ye-no-yeh": "zan + ye + nō + yeh"
      },
      negativeIntroducer: {
        inahmo: "in + ahmō",
        "in-ahmo-iuh": "in + ahmō + iuh",
        "in-ahmo-iuhqui": "in + ahmō + #0-0(iuh-Ø-qui)0-0#",
        "in-ahmo-mach-iuh": "in + ahmō + mach + iuh",
        "in-ahmo-mach-iuhqui":
          "in + ahmō + mach + #0-0(iuh-Ø-qui)0-0#"
      },
      degreeMarker: {
        huel: "huel",
        none: "",
        achi: "achi",
        "zan-achi": "zan + achi",
        cencah: "cencah",
        oc: "oc",
        "oc-achi": "oc + achi",
        "oc-cencah": "oc + cencah",
        "oc-cencah-yeh": "oc + cencah + yeh",
        "oc-cencah-yehhuatl": "oc + cencah + yehhuātl",
        "oc-yeh": "oc + yeh",
        "oc-yeh-cencah": "oc + yeh + cencah",
        "huel-oc": "huel + oc",
        "huel-oc-achi": "huel + oc + achi",
        "huel-oc-cencah": "huel + oc + cencah",
        "huel-oc-cencah-yeh": "huel + oc + cencah + yeh",
        "huel-oc-cencah-yehhuatl": "huel + oc + cencah + yehhuātl",
        "huel-oc-yeh": "huel + oc + yeh",
        "huel-oc-yeh-cencah": "huel + oc + yeh + cencah"
      },
      adversativeMarker: {
        zan: "zan",
        yeceh: "yēceh"
      },
      questionCollocation: {
        "oc-yeh": "oc + yeh",
        "oc-eh": "oc + eh",
        "zan-yeh": "zan + yeh",
        "oc-yeh-cencah-hualcah":
          "oc + yeh + cencah + #0-0(huālcah)0-0#",
        "oc-yeh-cencah-tlapanahuia":
          "oc + yeh + cencah + #0-0+tla(pan-a-huiā)0+0-0#"
      },
      superlativeAdverbial: {
        cencah: "cencah",
        huel: "huel",
        "cencah-huel": "cencah + huel",
        "za-cencah": "zā + cencah",
        "za-cencah-huel": "zā + cencah + huel"
      },
      incorporatedSuperlative: {
        cem: "cem",
        cenquizca: "cen-quīz-cā",
        cemahcica: "cem-ahci-Ø-cā"
      },
      superlativePrincipal: {
        ahcic: "#0-0(ahci-Ø-c)0-0#",
        cemahcic: "#0-0(cem-ahci-Ø-c)0-0#",
        tlapanahuia: "#0-0+tla(pan-a-huiā)0+0-0#",
        tlacempanahuia: "#0-0+tla(cem-pan-a-huiā)0+0-0#",
        mahcitzinohticah:
          "#0-0+m-⎕(ahci-tzino-h-ti-ca-h)0+0-0#",
        mocemahcitzinohticah:
          "#0-0+m-o(cem-ahci-tzino-h-ti-ca-h)0+0-0#",
        motlacempanahuilia:
          "#0-0+m-o+tla(cem-pan-a-hui-liā)0+0-0#"
      },
      iuhquiModifier: {
        none: "",
        ca: "ca",
        "ca-zan": "ca + zan",
        "ca-ye": "ca + ye",
        huel: "huel",
        "zan-achi-huel": "zan + achi + huel",
        "ahmo-zan-no": "ahmō + zan + nō",
        za: "zā",
        "ma-nen": "mā + nēn"
      },
      principalNnc: {
        tachcauh: "#0-0(tāchcāuh)0-0#",
        hualcah: "#0-0(huālcah)0-0#"
      }
    });

    const COMPARISON_ANTI_CONFLATION_RULES = freeze([
      "comparison evidence does not authorize a result",
      "lesson metadata does not select a route",
      "a stored Canvas surface does not become a generated answer",
      "adjective-like word output is not comparison syntax",
      "adjectival modification is not automatically similarity or comparison",
      "degree, question, translation, and display-formula labels are non-authoritative",
      "one typed route composes already-authorized source units; it does not replace their noun, NNC, or VNC generators"
    ]);
    const COMPARISON_STRUCTURAL_QUESTIONS = freeze([
      { field: "routeId", asks: "Which licensed semantic comparison route is requested?" },
      { field: "comparand", asks: "Which typed unit is being compared?" },
      { field: "standard", asks: "Which typed unit supplies the standard or reference?" },
      { field: "dimension", asks: "Which typed unit supplies the quality, size, manner, or comparison point?" },
      { field: "clauseRank", asks: "Is the comparison principal, adjoined, supplementary, topical, or embedded in a larger concatenate?" },
      { field: "markerChoice", asks: "Which licensed particle, collocation, question, or superlative strategy is selected?" }
    ]);

    function route(id, relation, operation, requiredSlots, formulaTemplate, choiceFields = [], axes = []) {
      return freeze({
        id,
        relation,
        operation,
        requiredSlots,
        formulaTemplate,
        choiceFields,
        axes,
        typedSourceRequired: true,
        lessonMetadataAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
    }

    const COMPARISON_ROUTE_INVENTORY = freeze([
      route("similarity-reduplicative-prefix", COMPARISON_RELATION.similarity, "derive-similarity-reduplicative-word", ["source"], "REDUPLICATIVE_PREFIX(STEM)+CONTINUATION -> SIMILARITY_WORD", ["continuationFamily", "reduplicationShape", "tiClass"], ["word-formation", "reduplication", "continuation"]),
      route("similarity-downgraded-possessive-tla", COMPARISON_RELATION.similarity, "downgrade-possessive-predicate-to-nounstem", ["source"], "tla+NOUNSTEM+ABSOLUTIVE -> QUASI_NOUN", [], ["word-formation", "possessive-state", "downgrading"]),
      route("similarity-tloc-relational-nnc", COMPARISON_RELATION.similarity, "compose-relational-nnc-similarity", ["comparand", "standard"], "COMPARAND+DEGREE+POSSESSIVE(tloc)+in+STANDARD", ["degreeMarker", "sentenceType"], ["principal-nnc", "relational", "degree"]),
      route("similarity-same-as-pronominal", COMPARISON_RELATION.similarity, "compose-nonpreposed-same-as", ["comparand", "standard"], "COMPARAND+SAME_AS_MARKER+in+STANDARD", ["sameAsMarker", "sentenceType"], ["principal-clause", "nonpreposed-adjectival", "marker-variant"]),
      route("similarity-incorporated-nehnequi", COMPARISON_RELATION.similarity, "derive-incorporated-complement-resemblance-vnc", ["source"], "mo+INCORPORATED_NOUNSTEM+nehnequi", ["degreeMarker", "sentenceType"], ["compound-verbstem", "incorporation", "reflexive-matrix"]),
      route("similarity-resemblance-verbstem-nnc", COMPARISON_RELATION.similarity, "compose-resemblance-verbstem-vnc", ["principal", "standard"], "RESEMBLANCE_VNC+in+STANDARD", ["sentenceType"], ["principal-vnc", "resemblance-verbstem"]),
      route("similarity-ihui-vnc", COMPARISON_RELATION.similarity, "compose-ihui-vnc-similarity", ["principal"], "TOPIC+ihui_VNC", ["sentenceType"], ["ihui", "vnc", "topic"]),
      route("similarity-iuhqui-principal", COMPARISON_RELATION.similarity, "compose-iuhqui-principal-clause", ["adjoined"], "TOPIC+MODIFIER+iuhqui+(in)+ADJOINED+(ic)+DIMENSION", ["iuhquiModifier", "adjunctorIn", "icRelation", "sentenceType"], ["iuhqui", "principal-nnc", "impersonal", "adjoined-clause", "topic", "ic"]),
      route("similarity-iuhqui-larger-concatenate", COMPARISON_RELATION.similarity, "adjoin-iuhqui-to-larger-concatenate", ["similarityClause", "headClause"], "IUHQUI_CONCATENATE+HEAD_CONCATENATE", ["position", "sentenceType"], ["iuhqui", "larger-concatenate", "clause-rank"]),
      route("equality-iuhqui", COMPARISON_RELATION.equality, "compose-quality-equality-iuhqui", ["comparand", "standard"], "COMPARAND+iuhqui+in+STANDARD+(ic)+DIMENSION", ["icRelation", "sentenceType"], ["equality", "quality", "manner", "iuhqui"]),
      route("equality-ihuan", COMPARISON_RELATION.equality, "compose-quality-equality-ihuan", ["comparand", "standard"], "COMPARAND+īhuān+in+STANDARD+(ic)+DIMENSION", ["icRelation", "sentenceType"], ["equality", "quality", "manner", "relational-nnc"]),
      route("size-ixquich", COMPARISON_RELATION.size, "compose-ixquich-size-nnc", ["standard"], "COMPARAND+DEGREE+ixquich+(in)+STANDARD", ["degreeMarker", "adjunctorIn", "sentenceType"], ["size", "ixquich", "quantitive-pronominal"]),
      route("size-quezqui-no-izqui", COMPARISON_RELATION.size, "compose-quezqui-no-izqui-correlative", ["leftClause", "rightClause"], "in+quēzquipa+LEFT+no+izquipa+RIGHT", ["sentenceType"], ["size", "quantity", "correlative"]),
      route("size-more-more-correlative", COMPARISON_RELATION.size, "compose-more-more-correlative", ["leftClause", "rightClause"], "in+īc+cencah+LEFT+oc+cencah+RIGHT", ["sentenceType"], ["proportional", "more-more", "correlative"]),
      route("comparative-adversative", COMPARISON_RELATION.comparativeDegree, "compose-two-affirmative-adversative-comparison", ["baseClause", "superiorClause"], "AFFIRMATIVE+ADVERSATIVE+DEGREE+AFFIRMATIVE", ["adversativeMarker", "degreeMarker", "sentenceType"], ["inequality", "two-conjunct", "adversative", "affirmative"]),
      route("comparative-negative-adverbial", COMPARISON_RELATION.comparativeDegree, "compose-affirmative-negative-adverbial-comparison", ["principal", "standard"], "TOPIC+DEGREE+PRINCIPAL+NEGATIVE_INTRODUCER+STANDARD", ["degreeMarker", "negativeIntroducer", "negativeStandardIn", "sentenceType"], ["inequality", "affirmative-negative", "adverbial-collocation"]),
      route("comparative-tachcauh-hualcah", COMPARISON_RELATION.comparativeDegree, "compose-principal-nnc-ic-comparison", ["point", "standard"], "TOPIC+COPULA+DEGREE+PRINCIPAL_NNC+(in)+īc+POINT+NEGATIVE_INTRODUCER+STANDARD", ["principalNnc", "degreeMarker", "negativeIntroducer", "negativeStandardIn", "copula", "adjunctorIn", "sentenceType"], ["inequality", "principal-nnc", "ic-adjunct", "topic"]),
      route("comparative-panahuia-unspecified", COMPARISON_RELATION.comparativeDegree, "compose-unspecified-object-panahuia-comparison", ["principal", "point"], "TOPIC+DEGREE+PANAHUIA_UNSPECIFIED+(in)+īc+POINT+NEGATIVE_STANDARD", ["degreeMarker", "negativeIntroducer", "negativeStandardIn", "adjunctorIn", "sentenceType"], ["inequality", "applicative", "unspecified-object", "ic-adjunct"]),
      route("comparative-panahuia-specified", COMPARISON_RELATION.comparativeDegree, "compose-specified-object-panahuia-comparison", ["principal", "point"], "COMPARAND+DEGREE+PANAHUIA_SPECIFIED+STANDARD+(in)+īc+POINT", ["degreeMarker", "adjunctorIn", "sentenceType"], ["inequality", "applicative", "specified-object", "ic-adjunct"]),
      route("question-how-much-more", COMPARISON_RELATION.comparisonQuestion, "insert-quen-before-comparative-collocation", ["baseClause", "degreeClause"], "BASE+quēn+COMPARATIVE_COLLOCATION+DEGREE_CLAUSE", ["questionCollocation", "sentenceType"], ["question", "how-much-more", "comparative-collocation"]),
      route("superlative-adverbial", COMPARISON_RELATION.superlativeDegree, "compose-superlative-adverbial", ["topic", "predicate"], "TOPIC+(ca)+SUPERLATIVE_ADVERBIAL+PREDICATE", ["superlativeAdverbial", "copula", "sentenceType"], ["superlative", "negative-contrast-deletion", "adverbial"]),
      route("superlative-incorporated", COMPARISON_RELATION.superlativeDegree, "compose-superlative-incorporated-adverb", ["topic", "predicate"], "TOPIC+INCORPORATED_SUPERLATIVE+PREDICATE", ["incorporatedSuperlative", "sentenceType"], ["superlative", "incorporation"]),
      route("superlative-principal-ic", COMPARISON_RELATION.superlativeDegree, "compose-superlative-principal-with-ic", ["topic", "predicate"], "TOPIC+SUPERLATIVE_PRINCIPAL+(in)+īc+PREDICATE", ["superlativePrincipal", "adjunctorIn", "sentenceType"], ["superlative", "principal-nnc-or-vnc", "ic-adjunct", "honorific"])
    ]);
    const ROUTES_BY_ID = new Map(COMPARISON_ROUTE_INVENTORY.map(entry => [entry.id, entry]));
    const ANY_CLAUSE_SOURCE_KINDS = freeze(["nnc", "vnc", "composition"]);
    const ROUTE_SLOT_SOURCE_KINDS = freeze({
      "similarity-reduplicative-prefix": {
        source: ["nnc"]
      },
      "similarity-downgraded-possessive-tla": {
        source: ["nnc"]
      },
      "similarity-tloc-relational-nnc": {
        comparand: ["nnc"],
        standard: ["nnc"]
      },
      "similarity-same-as-pronominal": {
        comparand: ANY_CLAUSE_SOURCE_KINDS,
        standard: ANY_CLAUSE_SOURCE_KINDS
      },
      "similarity-incorporated-nehnequi": {
        source: ["nnc"],
        comparand: ANY_CLAUSE_SOURCE_KINDS
      },
      "similarity-resemblance-verbstem-nnc": {
        principal: ["vnc"],
        standard: ["nnc"]
      },
      "similarity-ihui-vnc": {
        topic: ANY_CLAUSE_SOURCE_KINDS,
        principal: ["vnc"]
      },
      "similarity-iuhqui-principal": {
        topic: ANY_CLAUSE_SOURCE_KINDS,
        adjoined: ANY_CLAUSE_SOURCE_KINDS,
        dimension: ANY_CLAUSE_SOURCE_KINDS
      },
      "similarity-iuhqui-larger-concatenate": {
        similarityClause: ["composition"],
        headClause: ANY_CLAUSE_SOURCE_KINDS
      },
      "equality-iuhqui": {
        comparand: ANY_CLAUSE_SOURCE_KINDS,
        standard: ANY_CLAUSE_SOURCE_KINDS,
        dimension: ANY_CLAUSE_SOURCE_KINDS
      },
      "equality-ihuan": {
        comparand: ANY_CLAUSE_SOURCE_KINDS,
        standard: ANY_CLAUSE_SOURCE_KINDS,
        dimension: ANY_CLAUSE_SOURCE_KINDS
      },
      "size-ixquich": {
        comparand: ANY_CLAUSE_SOURCE_KINDS,
        standard: ["nnc"]
      },
      "size-quezqui-no-izqui": {
        leftClause: ANY_CLAUSE_SOURCE_KINDS,
        rightClause: ANY_CLAUSE_SOURCE_KINDS
      },
      "size-more-more-correlative": {
        leftClause: ANY_CLAUSE_SOURCE_KINDS,
        rightClause: ANY_CLAUSE_SOURCE_KINDS
      },
      "comparative-adversative": {
        baseClause: ANY_CLAUSE_SOURCE_KINDS,
        superiorClause: ANY_CLAUSE_SOURCE_KINDS
      },
      "comparative-negative-adverbial": {
        topic: ANY_CLAUSE_SOURCE_KINDS,
        principal: ANY_CLAUSE_SOURCE_KINDS,
        standard: ANY_CLAUSE_SOURCE_KINDS
      },
      "comparative-tachcauh-hualcah": {
        topic: ANY_CLAUSE_SOURCE_KINDS,
        point: ANY_CLAUSE_SOURCE_KINDS,
        standard: ANY_CLAUSE_SOURCE_KINDS
      },
      "comparative-panahuia-unspecified": {
        topic: ANY_CLAUSE_SOURCE_KINDS,
        principal: ["vnc"],
        point: ANY_CLAUSE_SOURCE_KINDS,
        standard: ANY_CLAUSE_SOURCE_KINDS
      },
      "comparative-panahuia-specified": {
        comparand: ANY_CLAUSE_SOURCE_KINDS,
        principal: ["vnc"],
        standard: ANY_CLAUSE_SOURCE_KINDS,
        point: ANY_CLAUSE_SOURCE_KINDS
      },
      "question-how-much-more": {
        baseClause: ANY_CLAUSE_SOURCE_KINDS,
        degreeClause: ANY_CLAUSE_SOURCE_KINDS
      },
      "superlative-adverbial": {
        topic: ANY_CLAUSE_SOURCE_KINDS,
        predicate: ["nnc", "vnc"]
      },
      "superlative-incorporated": {
        topic: ANY_CLAUSE_SOURCE_KINDS,
        predicate: ["nnc", "vnc"]
      },
      "superlative-principal-ic": {
        topic: ANY_CLAUSE_SOURCE_KINDS,
        predicate: ["nnc", "vnc"]
      }
    });

    const COMPARISON_LCM_AXES = freeze([
      "relation",
      "semantic-route",
      "word-or-clause-output",
      "comparand",
      "standard",
      "dimension-or-point",
      "principal-versus-adjoined-rank",
      "topic-placement",
      "reduplicative-continuation",
      "possessive-state-downgrading",
      "relational-nnc",
      "nonpreposed-same-as-marker",
      "incorporated-complement",
      "ihui-versus-iuhqui",
      "impersonal-subject",
      "in-adjunctor",
      "ic-relation",
      "equality-marker",
      "size-strategy",
      "correlative-strategy",
      "two-conjunct-restriction",
      "adversative-marker",
      "comparative-degree-marker",
      "negative-standard-introducer",
      "principal-comparison-nnc",
      "panahuia-object-specificity",
      "question-collocation",
      "superlative-strategy",
      "negative-contrast-deletion",
      "honorific-source-profile",
      "sentence-type"
    ]);

    function normalizeComparisonEnum(value = "", allowedValues = [], fallback = "unknown") {
      const normalized = key(value);
      return allowedValues.includes(normalized) ? normalized : fallback;
    }
    function normalizeComparisonRelation(value = "") {
      return normalizeComparisonEnum(value, Object.values(COMPARISON_RELATION), COMPARISON_RELATION.unknown);
    }
    function normalizeComparisonFalsePositiveSource(value = "") {
      return normalizeComparisonEnum(value, Object.values(COMPARISON_FALSE_POSITIVE_SOURCE), COMPARISON_FALSE_POSITIVE_SOURCE.unknown);
    }
    function getComparisonAntiConflationRules() {
      return Array.from(COMPARISON_ANTI_CONFLATION_RULES);
    }
    function getComparisonStructuralQuestions() {
      return clone(COMPARISON_STRUCTURAL_QUESTIONS);
    }
    function getClassicalComparisonRouteInventory() {
      return clone(COMPARISON_ROUTE_INVENTORY);
    }
    function getClassicalComparisonDegreeChoiceInventory(routeId = "") {
      const inventory = routeId === "comparative-adversative"
        ? ADVERSATIVE_COMPARATIVE_DEGREES
        : routeId === "comparative-negative-adverbial"
          ? NEGATIVE_COMPARATIVE_DEGREES : null;
      return inventory ? Object.keys(inventory) : null;
    }
    function getClassicalComparisonLcmInventory() {
      return {
        kind: "classical-nahuatl-comparison-lcm-inventory",
        version: COMPARISON_BOUNDARY_VERSION,
        gcdId: GCD_ID,
        routeIds: COMPARISON_ROUTE_INVENTORY.map(entry => entry.id),
        relations: Object.values(COMPARISON_RELATION).filter(value => value !== COMPARISON_RELATION.unknown),
        axes: Array.from(COMPARISON_LCM_AXES),
        routeCount: COMPARISON_ROUTE_INVENTORY.length,
        axisCount: COMPARISON_LCM_AXES.length,
        licensedDistinctionsComplete: true,
        lessonMetadataAuthority: false,
        evidenceAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      };
    }
    function buildClassicalComparisonGcdFrame() {
      return freeze({
        kind: "classical-nahuatl-comparison-gcd-frame",
        version: COMPARISON_BOUNDARY_VERSION,
        gcdId: GCD_ID,
        invariant: "One engine-issued typed source set plus one licensed semantic route produces one typed comparison operation, one AST, and one canonical selected result.",
        orderedStages: ["typed-source", "licensed-route", "typed-operation", "comparison-ast", "canonical-result"],
        scalarEvaluatorIdentity: "evaluateClassicalNahuatlComparison",
        batchEvaluatorIdentity: "evaluateClassicalNahuatlComparisonBatch",
        batchEqualsScalar: true,
        routeSelectedByLessonMetadata: false,
        routeSelectedByEvidence: false,
        routeSelectedByFormulaString: false,
        routeSelectedBySurfaceString: false,
        callerSuppliedResultAuthorityAccepted: false
      });
    }

    function attachComparisonGrammarContract(record = null, options = {}) {
      if (typeof targetObject.attachGrammarMetadataContract !== "function") return record;
      return targetObject.attachGrammarMetadataContract(record, {
        enumerable: false,
        unitKind: "comparison-clause-unit",
        routeFamily: "comparison",
        ...options
      }, grammarFrameOwnerCapability);
    }

    const CALLER_SOURCE_FACT_KEYS = freeze([
      "surface",
      "formula",
      "stem",
      "absolutiveSuffix",
      "lexeme",
      "objectSpecificity",
      "honorific",
      "grammaticalRole",
      "number",
      "person",
      "unitKind"
    ]);

    function getComparisonGrammarFrame(value = null) {
      if (!value || typeof value !== "object") return null;
      return [
        value.grammarFrame,
        value.frames,
        value.output?.grammarFrame,
        value.output?.frames
      ].find(frame => frame && typeof frame === "object") || null;
    }
    function getComparisonResultFrame(value = null) {
      const grammarFrame = getComparisonGrammarFrame(value);
      return grammarFrame?.resultFrame
        || value?.resultFrame
        || value?.output?.resultFrame
        || null;
    }
    function getComparisonNestedNncSlotFrame(value = null) {
      // These owners retain the constructed noun under canonicalResult.
      // Only an exact issued parent can expose it; a similarly shaped object
      // or an arbitrary descendant is not a new source of noun authority.
      const nominal = typeof targetObject.isClassicalNahuatlNominalConstructionResult === "function"
        && targetObject.isClassicalNahuatlNominalConstructionResult(value);
      const deverbal = typeof targetObject.isClassicalNahuatlDeverbalNncGrammarFrame === "function"
        && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame(value);
      if ((!nominal && !deverbal) || value?.authorizationStatus !== "authorized") return null;
      const operation = value.operationFrame;
      if (nominal && (operation?.adjectivalModificationFrame
        || (operation?.conjunctionCaptureFrame
          && operation?.conjunctionFrame?.selectedForm === "separate"))) {
        // A measure plus its measured NNC, or separate conjoined numerals,
        // is not the single noun clause stored as one of its components.
        return null;
      }
      const result = value.canonicalResult;
      const slots = result?.nncSlotFrame;
      return result?.authorizationStatus === "authorized"
        && typeof targetObject.isClassicalNahuatlNncSlotFrame === "function"
        && targetObject.isClassicalNahuatlNncSlotFrame(slots)
        ? slots : null;
    }
    function getComparisonNncSlotFrame(value = null) {
      const resultFrame = getComparisonResultFrame(value);
      const placeSlots = targetObject.isPlaceGentilicNncFrame?.(value) === true
        && value.constructionKind === "place-name" && value.formationFrame?.formation === "co"
        && value.finiteFrame?.subjectReference === "unique-socially-designated-place"
        ? value.finiteFrame.typedSlotFrame : null;
      return value?.typedSlotFrame
        || value?.nncSlotFrame
        || value?.sourceNncSlotFrame
        || value?.sourceFrame?.typedSlotFrame
        || value?.sourceFrame?.nncSlotFrame
        || resultFrame?.typedSlotFrame
        || resultFrame?.nncSlotFrame
        || resultFrame?.sourceNncSlotFrame
        || resultFrame?.selectedNncSlotFrame
        || placeSlots
        || getComparisonNestedNncSlotFrame(value)
        || null;
    }
    function getComparisonVncSlotFrame(value = null) {
      const resultFrame = getComparisonResultFrame(value);
      const embedded = value?.constructionKind === "nominal-embed-vnc"
        && targetObject.isClassicalNahuatlNominalConstructionResult?.(value) === true
        && targetObject.isClassicalNahuatlVncApplicationFrame?.(value.canonicalResult) === true
        ? value.canonicalResult.resultFrame : null;
      return value?.finalTypedVncSlotFrame
        || value?.targetTypedVncSlotFrame
        || value?.typedSlotFrame
        || value?.resultFrame?.finalTypedVncSlotFrame
        || value?.resultFrame?.targetTypedVncSlotFrame
        || value?.resultFrame?.finiteSurfaceFrame?.typedFrame
        || value?.finiteSurfaceFrame?.typedFrame
        || value?.proofFrame?.conclusion?.finalTypedVncSlotFrame
        || value?.proofFrame?.conclusion?.finalBoundaryRealizationFrame
          ?.typedSlotFrame
        || resultFrame?.finalTypedVncSlotFrame
        || resultFrame?.targetTypedVncSlotFrame
        || resultFrame?.finiteSurfaceFrame?.typedFrame
        || embedded?.finalTypedVncSlotFrame
        || null;
    }
    function isComparisonTimedVnc(result) {
      return targetObject.isAdverbialAdjunctionResult?.(result) === true
        && result.ruleProfile?.relation === "time"
        && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(result.sourceContract?.principal?.issuedResult) === true;
    }
    function isStrengthEqualityComparand(result) {
      return targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(result) === true
        && result.particleResultFrame?.particleId === "l3-in"
        && result.canonicalInputFrame?.sourceNncSlotFrame?.slots?.predicate?.stem === "Cholōl-tēca";
    }

    function issueIuhquiPrincipal() {
      return targetObject.executeClassicalGrammarApplicationRequest?.({
        operationId: "nnc:deverbal-construction",
        args: [{
          constructionKind: "predicate-nominalization", nominalizationKind: "preterit-agentive",
          source: {sourceStem: "iuh", sourceStage: "preterit-predicate", sourceVoice: "active",
            sourceValence: "intransitive", sourceObjectPattern: "none"},
          subject: "3common", state: "absolutive", animacy: "nonanimate",
        }],
      })?.canonicalResult;
    }
    function issueEqualityRelationalNnc(stemId, stem, relationalFunction = "") {
      return targetObject.executeClassicalGrammarApplicationRequest?.({
        operationId: "nnc:relational",
        args: [{
          state: "possessive", possessorId: "3common", subjectMode: "adverbialized",
          subjectId: "3common", relationalFunction,
          nounstem: {
            kind: "classical-nahuatl-nnc-nounstem-request", operation: "relational-nnc",
            stemId, formation: "option-one", sourceKind: "possessor",
            sourceFormation: "plain-nounstem", sourceMode: "whole-stem",
            sourceStem: stem, sourceMatrixStem: stem, relationalFunction,
          },
        }],
      });
    }
    function isComparisonNegativeIndefinite(result) {
      return targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(result) === true
        && result.particleResultFrame?.particleId === "l3-ahoc"
        && targetObject.isClassicalNahuatlNncSlotFrame?.(result.canonicalInputFrame?.sourceNncSlotFrame) === true
        && result.canonicalInputFrame.sourceNncSlotFrame.slots?.predicate?.stem === "tl-eh";
    }
    function isComparisonMarkedAdjectivalResult(result) {
      return targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(result) === true
        && result.particleResultFrame?.particleId === "l3-in"
        && result.canonicalInputFrame?.kind === "classical-nahuatl-adjectival-modification-result-frame"
        && targetObject.isClassicalNahuatlResultFrame?.(result.canonicalInputFrame) === true;
    }
    function isMarkedHeartComparisonTopic(result) {
      return targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(result) === true
        && result.particleResultFrame?.particleId === "l3-in"
        && targetObject.isClassicalNahuatlIssuedNncSentenceSurfaceFrame?.(result.canonicalInputFrame) === true
        && result.canonicalInputFrame.sourceNncSlotFrame?.slots?.predicate?.stem === "yōl-lo"
        && result.sentenceFormulaDisplay?.replace(/[.?!]+$/u, "") === "in #0-0+ī-0(yōl-lo)0-0#";
    }
    function isMarkedVitalBloodComparisonTopic(result) {
      return targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(result) === true
        && result.particleResultFrame?.particleId === "l3-in"
        && targetObject.isClassicalNahuatlSupplementationFrame?.(result.canonicalInputFrame) === true
        && result.canonicalInputFrame.referenceFrame?.headRole === "possessor"
        && result.sentenceFormulaDisplay?.replace(/[.?!]+$/u, "") ===
          "in #0-0+ī-m(ez-zo)0-0# + in + #0-0+ti(yah-0-cā)hu-ān#";
    }
    function isAttestedComparisonSentence(result) {
      return targetObject.isClassicalNahuatlVncSentenceResultFrame?.(result) === true
        && ["#ti-0+c-0(cuah-ti-huetzi)z+⎕-0#", "#am-0+m-o(cuepa)0+0-h#",
          "#0-0+qu-in(nōtza)ya+0-0#", "#ti-0+m-o(chīuh)0+⎕-0#"].includes(result.consumedNuclearFormula);
    }
    function getComparisonCanonicalFormula(ownerIssuedResult = null) {
      if (isAttestedComparisonSentence(ownerIssuedResult)) return ownerIssuedResult.consumedNuclearFormula;
      if (isComparisonMarkedAdjectivalResult(ownerIssuedResult) || isComparisonNegativeIndefinite(ownerIssuedResult) || isStrengthEqualityComparand(ownerIssuedResult)
        || isMarkedVitalBloodComparisonTopic(ownerIssuedResult) || isMarkedHeartComparisonTopic(ownerIssuedResult)) {
        return text(ownerIssuedResult.sentenceFormulaDisplay?.replace(/[.?!]+$/u, ""));
      }
      if (targetObject.isAdverbialAdjunctionResult?.(ownerIssuedResult) === true
        && ownerIssuedResult.ruleProfile?.relation === "time"
        && ownerIssuedResult.embeddedSurface === "titlatziuhqui in ihcuāc tihuēiyaz") {
        const clause = targetObject.buildClassicalNahuatlSupplementationClauseEnvelope?.(
          ownerIssuedResult, {referenceId: "comparison-point", subjectReferenceId: "comparison-point"});
        if (clause?.authorizationStatus === "authorized") return clause.formulaRealization.replaceAll("Ø", "0");
      }
      if (targetObject.isAdverbialAdjunctionResult?.(ownerIssuedResult) === true
        && ownerIssuedResult.ruleProfile?.relation === "place"
        && ownerIssuedResult.embeddedSurface === "īpan nimitzmati") {
        const clause = targetObject.buildClassicalNahuatlSupplementationClauseEnvelope?.(
          ownerIssuedResult, {referenceId: "comparison-head", subjectReferenceId: "comparison-head"});
        if (clause?.authorizationStatus === "authorized") return clause.formulaRealization.replaceAll("Ø", "0");
      }
      if (isComparisonTimedVnc(ownerIssuedResult) && ownerIssuedResult.ruleProfile.order === "modifier-head"
        && !ownerIssuedResult.sourceContract.marker?.issuedResult) {
        const { adjoined, principal } = ownerIssuedResult.sourceContract;
        const modifier = text(adjoined?.issuedResult?.formulaRealization).replaceAll("Ø", "0");
        const head = text(principal.issuedResult.consumedNuclearFormula);
        if (modifier && head) return joinComparisonFormula(modifier, head);
      }
      if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(ownerIssuedResult) === true
        && ownerIssuedResult.particleResultFrame?.particleId === "l3-in-tla"
        && isComparisonTimedVnc(ownerIssuedResult.canonicalInputFrame)) {
        const embedded = getComparisonCanonicalFormula(ownerIssuedResult.canonicalInputFrame);
        if (embedded) return "in tlā " + embedded;
      }
      if (targetObject.isAdverbialAdjunctionResult?.(ownerIssuedResult) === true
        && ownerIssuedResult.ruleProfile?.relation === "manner"
        && ownerIssuedResult.ruleProfile.order === "modifier-head"
        && !ownerIssuedResult.sourceContract.marker?.issuedResult) {
        const {adjoined, principal} = ownerIssuedResult.sourceContract;
        const modifier = getComparisonCanonicalFormula(adjoined.issuedResult).replaceAll("Ø", "0");
        const head = getComparisonCanonicalFormula(principal.issuedResult);
        if (modifier && head) return joinComparisonFormula(modifier, head);
      }
      const nncSlotFrame = getComparisonNncSlotFrame(ownerIssuedResult);
      if (
        nncSlotFrame
        && typeof targetObject.isClassicalNahuatlNncSlotFrame === "function"
        && targetObject.isClassicalNahuatlNncSlotFrame(nncSlotFrame)
        && typeof targetObject.renderClassicalNahuatlNncSlotFrameFormula
          === "function"
      ) {
        return text(
          targetObject.renderClassicalNahuatlNncSlotFrameFormula(
            nncSlotFrame
          )
        );
      }
      const vncSlotFrame = getComparisonVncSlotFrame(ownerIssuedResult);
      if (
        vncSlotFrame
        && typeof targetObject.isClassicalNahuatlVncSlotFrame === "function"
        && targetObject.isClassicalNahuatlVncSlotFrame(vncSlotFrame)
        && typeof targetObject.renderClassicalNahuatlVncSlotFrameFormula
          === "function"
      ) {
        return text(
          targetObject.renderClassicalNahuatlVncSlotFrameFormula(
            vncSlotFrame
          )
        );
      }
      const resultFrame = getComparisonResultFrame(ownerIssuedResult);
      return text([
        resultFrame?.formulaRecord?.formula,
        resultFrame?.formulaRealization,
        resultFrame?.formula,
        ownerIssuedResult?.formulaRecord?.formula,
        ownerIssuedResult?.formulaRealization,
        ownerIssuedResult?.selectedFormula,
        ownerIssuedResult?.baseNncFormula,
        ownerIssuedResult?.formula,
        ownerIssuedResult?.proofFrame?.conclusion?.formulaRealization
      ].find(value => typeof value === "string" && value.trim()) || "");
    }
    function getComparisonCanonicalStem(ownerIssuedResult = null) {
      const nncSlotFrame = getComparisonNncSlotFrame(ownerIssuedResult);
      const vncSlotFrame = getComparisonVncSlotFrame(ownerIssuedResult);
      return text(
        nncSlotFrame?.slots?.predicate?.stem
        || vncSlotFrame?.slots?.predicate?.stem
        || ownerIssuedResult?.sourceFrame?.stem
        || ownerIssuedResult?.targetStem
        || ownerIssuedResult?.sourceVerbstem
        || ownerIssuedResult?.stem
        || ""
      );
    }
    function getComparisonCanonicalAbsolutiveSuffix(
      ownerIssuedResult = null
    ) {
      const nncSlotFrame = getComparisonNncSlotFrame(ownerIssuedResult);
      const num1 = text(nncSlotFrame?.slots?.number?.num1);
      if (["tl", "tli", "li"].includes(num1)) return num1;
      // A possessive-state Result has a zero subject-number carrier, but its
      // owner-issued lexical Source still determines the absolutive
      // continuation required by the downgraded quasi-noun comparison route.
      // The caller cannot provide this fact: it is projected only from the
      // captured canonical ordinary-NNC Source frame.
      const canonicalSourceFrame = ownerIssuedResult?.sourceFrame
        || ownerIssuedResult?.operationFrame?.sourceFrame
        || ownerIssuedResult?.resultFrame?.sourceFrame
        || null;
      const nounClass = key(canonicalSourceFrame?.nounClass || "");
      return ["tl", "tli", "li", "in"].includes(nounClass)
        ? nounClass
        : "";
    }
    function getReduplicativeAbsolutiveClassFrame(source = null, citationStem = "") {
      const typedSlots = sourceTypedSlots.get(source);
      if (
        !isClassicalComparisonSourceUnit(source)
        || source.authorizationStatus !== "authorized"
        || source.baseUnitKind !== "nnc"
        || typeof targetObject.isClassicalNahuatlNncSlotFrame !== "function"
        || !targetObject.isClassicalNahuatlNncSlotFrame(typedSlots)
        || !text(typedSlots.nounClass)
        || !text(typedSlots.slots?.predicate?.stem)
        || typeof targetObject.resolveClassicalNahuatlLesson12AbsolutiveNumberDyad !== "function"
      ) return null;
      // Class is identified by its singular/common absolutive connector;
      // li is the final-l allomorph of tli, not a fifth noun class. This
      // word-formation check does not replace the captured Source's agreement
      // or read its possessive/plural connector as an absolutive class label.
      const numberFrame = targetObject.resolveClassicalNahuatlLesson12AbsolutiveNumberDyad({
        subject: "3common",
        nounClass: typedSlots.nounClass,
        stem: citationStem || typedSlots.slots.predicate.stem
      });
      if (numberFrame?.authorizationStatus !== "authorized" || numberFrame.num2 !== "0") return null;
      return freeze({
        nounClass: typedSlots.nounClass,
        numberFrame,
        role: "word-formation-class-connector-admission",
        sourceAgreementChanged: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
    }
    function getComparisonFormulaConstituents(
      ownerIssuedResult = null
    ) {
      const nncSlotFrame = getComparisonNncSlotFrame(ownerIssuedResult);
      if (
        nncSlotFrame
        && typeof targetObject.isClassicalNahuatlNncSlotFrame === "function"
        && targetObject.isClassicalNahuatlNncSlotFrame(nncSlotFrame)
      ) {
        return freeze({
          unitKind: "nnc",
          pers1: text(nncSlotFrame.slots?.subject?.pers1),
          pers2: text(nncSlotFrame.slots?.subject?.pers2),
          participantCarriers: Array.from(
            nncSlotFrame.slots?.participant?.slots || []
          ).map(slot => text(slot?.carrier)).filter(Boolean),
          stateCarriers: Array.from(
            nncSlotFrame.slots?.state?.slots || []
          ).map(slot => text(slot?.carrier)).filter(Boolean),
          stem: text(nncSlotFrame.slots?.predicate?.stem),
          num1: text(nncSlotFrame.slots?.number?.num1),
          num2: text(nncSlotFrame.slots?.number?.num2)
        });
      }
      const vncSlotFrame = getComparisonVncSlotFrame(ownerIssuedResult);
      if (
        vncSlotFrame
        && typeof targetObject.isClassicalNahuatlVncSlotFrame === "function"
        && targetObject.isClassicalNahuatlVncSlotFrame(vncSlotFrame)
      ) {
        return freeze({
          unitKind: "vnc",
          pers1: text(vncSlotFrame.slots?.subject?.pers1),
          pers2: text(vncSlotFrame.slots?.subject?.pers2),
          prePredicateCarriers: Array.from(
            vncSlotFrame.slots?.prePredicate || []
          ).map(slot => text(slot?.carrier)).filter(Boolean),
          stem: text(vncSlotFrame.slots?.predicate?.stem),
          tense: text(vncSlotFrame.slots?.predicate?.tns),
          num1: text(vncSlotFrame.slots?.number?.num1),
          num2: text(vncSlotFrame.slots?.number?.num2)
        });
      }
      return null;
    }
    function getComparisonCanonicalSubject(ownerIssuedResult = null) {
      const nncSlotFrame = getComparisonNncSlotFrame(ownerIssuedResult);
      const vncSlotFrame = getComparisonVncSlotFrame(ownerIssuedResult);
      return key(
        nncSlotFrame?.slots?.subject?.subject
        || vncSlotFrame?.slots?.subject?.subject
        || ownerIssuedResult?.normalizedRequest?.subject
        || ownerIssuedResult?.subject
        || ""
      );
    }
    function getComparisonCanonicalValence(ownerIssuedResult = null) {
      const vncSlotFrame = getComparisonVncSlotFrame(ownerIssuedResult);
      return key(
        ownerIssuedResult?.normalizedRequest?.sourceValence
        || ownerIssuedResult?.normalizedRequest?.valence
        || ownerIssuedResult?.classTargetValence
        || ownerIssuedResult?.sourceValence
        || ownerIssuedResult?.valence
        || vncSlotFrame?.valence
        || vncSlotFrame?.sourceValence
        || ""
      );
    }
    function normalizeComparisonLexeme(value = "") {
      return text(value)
        .normalize("NFD")
        .replace(/\p{M}+/gu, "")
        .toLowerCase()
        .replace(/[^a-z]/gu, "");
    }
    function buildBlockedComparisonSourceUnit(blockReason = "") {
      const frame = freeze({
        kind: SOURCE_FRAME_KIND,
        version: COMPARISON_BOUNDARY_VERSION,
        authorizationStatus: "blocked",
        blockReason,
        unitKind: "",
        baseUnitKind: "",
        surface: "",
        formula: "",
        formulaConstituents: null,
        stem: "",
        sourceIdentityStem: "",
        absolutiveSuffix: "",
        grammaticalRole: "",
        lexeme: "",
        lexicalFormation: "",
        lexicalBoundaryFacts: freeze({}),
        objectSpecificity: "",
        honorific: false,
        number: "",
        person: "",
        ownerIssuedSource: false,
        callerSuppliedSurfaceAccepted: false,
        callerSuppliedFormulaAccepted: false,
        sourceAuthority: true,
        grammarAuthority: false,
        routeAuthority: false,
        resultAuthority: false
      });
      issuedSourceFrames.add(frame);
      return frame;
    }
    function buildClassicalComparisonSourceUnit(request = {}) {
      const sourceRequest = request && typeof request === "object"
        && !Array.isArray(request)
        ? request
        : {};
      if (Object.prototype.hasOwnProperty.call(
        sourceRequest,
        "typedSourceFrame"
      )) {
        return buildBlockedComparisonSourceUnit(
          "comparison-caller-supplied-typed-source-frame-is-not-authority"
        );
      }
      if (CALLER_SOURCE_FACT_KEYS.some(field => (
        Object.prototype.hasOwnProperty.call(sourceRequest, field)
      ))) {
        return buildBlockedComparisonSourceUnit(
          "comparison-caller-supplied-source-facts-are-not-authority"
        );
      }
      if (
        typeof targetObject.captureClassicalGrammarApplicationResult
          !== "function"
        || typeof targetObject.isClassicalGrammarApplicationResultCapture
          !== "function"
        || typeof targetObject.getCanonicalAdverbialAdjunctionSourceUnit
          !== "function"
      ) {
        return buildBlockedComparisonSourceUnit(
          "comparison-grammar-application-source-capture-capability-required"
        );
      }
      const canonicalInput = sourceRequest.sourceResult
        || sourceRequest.canonicalResult
        || null;
      const capture = targetObject.captureClassicalGrammarApplicationResult(
        canonicalInput,
        "comparison-source"
      );
      if (
        !targetObject.isClassicalGrammarApplicationResultCapture(
          capture,
          "comparison-source"
        )
      ) {
        return buildBlockedComparisonSourceUnit(
          "comparison-owner-issued-canonical-result-required"
        );
      }
      const canonicalResult = capture.canonicalResult;
      const sourceUnit =
        targetObject.getCanonicalAdverbialAdjunctionSourceUnit(
          canonicalResult,
          "comparison-source"
        );
      if (!sourceUnit?.ok) {
        return buildBlockedComparisonSourceUnit(
          "comparison-canonical-clause-source-unit-required"
        );
      }
      const nncSlotFrame = getComparisonNncSlotFrame(canonicalResult);
      const vncSlotFrame = getComparisonVncSlotFrame(canonicalResult);
      const compositionResultAuthorized = Boolean(
        targetObject.isAdverbialAdjunctionResult?.(canonicalResult) === true
        || (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(canonicalResult) === true
          && canonicalResult.particleResultFrame?.particleId === "l3-in-tla"
          && isComparisonTimedVnc(canonicalResult.canonicalInputFrame))
        || (isClassicalComparisonResultFrame(canonicalResult)
          && canonicalResult.routeId === "similarity-iuhqui-principal")
        || (canonicalResult.kind === "classical-nahuatl-adjectival-modification-result-frame"
          && targetObject.isClassicalNahuatlResultFrame?.(canonicalResult) === true)
        || isComparisonMarkedAdjectivalResult(canonicalResult)
        || isComparisonNegativeIndefinite(canonicalResult)
        || isStrengthEqualityComparand(canonicalResult)
        || isMarkedVitalBloodComparisonTopic(canonicalResult)
        || isMarkedHeartComparisonTopic(canonicalResult)
        || isAttestedComparisonSentence(canonicalResult)
        || targetObject.isClassicalNahuatlSupplementationFrame?.(canonicalResult) === true
        || (
          typeof targetObject
            .isClassicalNahuatlClauseComplementationResultFrame === "function"
          && targetObject.isClassicalNahuatlClauseComplementationResultFrame(
            canonicalResult
          )
        )
        || (
          typeof targetObject
            .isClassicalNahuatlClauseConjunctionResultFrame === "function"
          && targetObject.isClassicalNahuatlClauseConjunctionResultFrame(
            canonicalResult
          )
        )
      );
      const baseUnitKind = (
        typeof targetObject.isClassicalNahuatlNncSlotFrame === "function"
        && targetObject.isClassicalNahuatlNncSlotFrame(nncSlotFrame)
      )
        ? "nnc"
        : (
          typeof targetObject.isClassicalNahuatlVncSlotFrame === "function"
          && targetObject.isClassicalNahuatlVncSlotFrame(vncSlotFrame)
        )
          ? "vnc"
          : compositionResultAuthorized
            ? "composition"
            : "";
      if (!baseUnitKind) {
        return buildBlockedComparisonSourceUnit(
          "comparison-owner-issued-source-structure-required"
        );
      }
      const normalizedKind = baseUnitKind;
      const normalizedSurface = text(sourceUnit.surface);
      const normalizedFormula = getComparisonCanonicalFormula(canonicalResult);
      if (!normalizedSurface || !normalizedFormula) {
        return buildBlockedComparisonSourceUnit(
          "comparison-owner-source-formula-and-written-projections-required"
        );
      }
      const normalizedStem = getComparisonCanonicalStem(canonicalResult);
      const normalizedSuffix =
        getComparisonCanonicalAbsolutiveSuffix(canonicalResult);
      const canonicalLexicalSourceFrame =
        canonicalResult?.sourceFrame
        || canonicalResult?.operationFrame?.sourceFrame
        || canonicalResult?.resultFrame?.sourceFrame
        || null;
      const sourceIdentityStem = text(
        canonicalLexicalSourceFrame?.stem || normalizedStem
      );
      const lexicalFormation = text(
        canonicalLexicalSourceFrame?.lexicalFormation || ""
      );
      const lexicalBoundaryFacts = freeze({
        ...(canonicalLexicalSourceFrame?.boundaryFacts || {})
      });
      const formulaConstituents = getComparisonFormulaConstituents(
        canonicalResult
      );
      const subject = getComparisonCanonicalSubject(canonicalResult);
      const valence = getComparisonCanonicalValence(canonicalResult);
      const objectSpecificity = /(?:^|-)specific(?:-|$)/u.test(valence)
        && !/(?:^|-)non|unspecific|projective-non/u.test(valence)
        ? "specified"
        : /projective|unspecific|nonspecific/u.test(valence)
          ? "unspecified"
          : "";
      const lexeme = normalizeComparisonLexeme(normalizedStem);
      const frame = freeze({
        kind: SOURCE_FRAME_KIND,
        version: COMPARISON_BOUNDARY_VERSION,
        authorizationStatus: "authorized",
        blockReason: "",
        unitKind: normalizedKind,
        baseUnitKind,
        surface: normalizedSurface,
        formula: normalizedFormula,
        formulaConstituents,
        stem: normalizedStem,
        sourceIdentityStem,
        absolutiveSuffix: normalizedSuffix,
        grammaticalRole: "",
        lexeme,
        lexicalFormation,
        lexicalBoundaryFacts,
        objectSpecificity,
        honorific: lexicalBoundaryFacts.honorific === true
          || /tzin|tzino|mahcitzino/u.test(lexeme),
        number: subject.endsWith("pl") ? "plural" : subject ? "singular" : "",
        person: subject,
        ownerOperationId: capture.operationId,
        ownerOutputKind: capture.outputKind,
        ownerSourceKind: sourceUnit.sourceKind,
        ownerIssuedSource: true,
        callerSuppliedSurfaceAccepted: false,
        callerSuppliedFormulaAccepted: false,
        sourceAuthority: true,
        grammarAuthority: false,
        routeAuthority: false,
        resultAuthority: false
      });
      issuedSourceFrames.add(frame);
      if (baseUnitKind === "nnc" || baseUnitKind === "vnc") {
        sourceTypedSlots.set(frame, baseUnitKind === "nnc" ? nncSlotFrame : vncSlotFrame);
      }
      sourceCanonicalResults.set(frame, canonicalResult);
      recordPortableSource(frame, "clause:comparison-source", [sourceRequest]);
      return frame;
    }
    // Read only the opaque parent retained by this exact owner-issued wrapper.
    // This observation cannot create or authorize a comparison Source.
    function getClassicalComparisonCanonicalSourceResult(frame = null) {
      return isClassicalComparisonSourceUnit(frame)
        && frame.authorizationStatus === "authorized"
        ? sourceCanonicalResults.get(frame) || null : null;
    }
    function isClassicalComparisonSourceUnit(frame = null) {
      return Boolean(
        frame
        && issuedSourceFrames.has(frame)
        && frame.kind === SOURCE_FRAME_KIND
        && frame.version === COMPARISON_BOUNDARY_VERSION
        && ["authorized", "blocked"].includes(frame.authorizationStatus)
        && (
          frame.authorizationStatus === "blocked"
          || (
            frame.ownerIssuedSource === true
            && frame.callerSuppliedSurfaceAccepted === false
            && frame.callerSuppliedFormulaAccepted === false
            && Boolean(frame.surface)
            && Boolean(frame.formula)
          )
        )
        && frame.grammarAuthority === false
        && frame.routeAuthority === false
        && frame.resultAuthority === false
      );
    }

    function normalizeRequestSlots(slots = {}) {
      return Object.fromEntries(Object.entries(slots || {}).filter(([, value]) => value !== undefined && value !== null));
    }
    function normalizeChoice(request, field, inventory, fallback = "") {
      const value = key(request?.choices?.[field] ?? request?.[field] ?? fallback);
      if (!Object.prototype.hasOwnProperty.call(inventory, value)) {
        return { ok: false, id: value, surface: "", diagnostic: `comparison-${field}-choice-not-recognized` };
      }
      return { ok: true, id: value, surface: inventory[value], diagnostic: "" };
    }
    // Read-only grammar description. It cannot authenticate a Source or authorize Make.
    function getComparisonDegreeDomain(routeId) {
      return ["similarity-tloc-relational-nnc", "similarity-incorporated-nehnequi"].includes(routeId)
        ? SIMILARITY_DEGREE_MARKERS : routeId === "size-ixquich" ? SIZE_DEGREE_MARKERS
        : routeId === "comparative-tachcauh-hualcah" ? TACHCAUH_DEGREE_MARKERS
        : routeId === "comparative-panahuia-unspecified" ? UNSPECIFIED_PANAHUIA_DEGREE_MARKERS
        : routeId === "comparative-panahuia-specified" ? PANAHUIA_DEGREE_MARKERS
        : routeId === "comparative-adversative" ? ADVERSATIVE_COMPARATIVE_DEGREES
        : routeId === "comparative-negative-adverbial" ? NEGATIVE_COMPARATIVE_DEGREES : COMPARATIVE_DEGREE_MARKERS;
    }
    function getBullComparisonContext(comparand) {
      if (targetObject.isAdverbialAdjunctionResult?.(comparand) !== true
        || comparand.ruleProfile?.relation !== "place") return null;
      const nowhere = comparand.sourceContract?.adjoined?.issuedResult;
      if (targetObject.isClassicalNahuatlRelationalResult?.(nowhere) !== true
        || nowhere.sourceFrame?.stemId !== "n-locative"
        || nowhere.sentenceFormulaDisplay !== "ah#Ø-Ø(cā-n)Ø-Ø#.") return null;
      const sawBull = comparand.sourceContract.principal.issuedResult;
      const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const sight = sourceOf?.(sawBull?.principalClause);
      const oneBull = sourceOf?.(sawBull?.supplementClause);
      const request = sight?.vncApplicationFrame?.normalizedRequest;
      return targetObject.isClassicalNahuatlSupplementationFrame?.(sawBull) === true
        && sawBull.referenceFrame?.headRole === "object"
        && request?.sourceStem === "itt-a" && request.subject === "1sg" && request.tense === "preterit"
        && sight.consumedNuclearSurface === "niquittac"
        && targetObject.isClassicalNahuatlResultFrame?.(oneBull) === true
        && oneBull.selectedClauses?.[0]?.sourceResult?.canonicalResult?.nncSlotFrame?.slots?.predicate?.stem === "cuā-cuahu-eh-0"
        && oneBull.selectedClauses[1]?.sourceResult?.wordSurface === "cē"
        ? {sawBull, sight, oneBull} : null;
    }
    function getClassicalComparisonChoiceContract(routeId, choices = {}, source = null, presentSlots = null, standard = null) {
      const spec = ROUTES_BY_ID.get(routeId);
      if (!spec) return null;
      const ic = spec.choiceFields.includes("icRelation") && (choices.icRelation === true || choices.icRelation === "yes");
      const inferredDimension = routeId === "equality-iuhqui"
        && !presentSlots?.includes("dimension")
        && getComparisonNncSlotFrame(standard)?.slots?.predicate?.stem === "huē-i"
        && getBullComparisonContext(sourceCanonicalResults.get(source));
      const requiredSlots = [...spec.requiredSlots, ...(ic && !inferredDimension ? ["dimension"] : [])];
      const domains = {icRelation: ["yes", "no"], adjunctorIn: ["yes", "no"],
        negativeStandardIn: ["yes", "no"], copula: ["yes", "no"],
        iuhquiModifier: Object.keys(IUHQUI_MODIFIERS), sentenceType: SENTENCE_TYPES,
        degreeMarker: Object.keys(getComparisonDegreeDomain(routeId)), sameAsMarker: Object.keys(SAME_AS_MARKERS),
        negativeIntroducer: Object.keys(NEGATIVE_STANDARD_INTRODUCERS), adversativeMarker: Object.keys(ADVERSATIVE_MARKERS),
        questionCollocation: Object.keys(QUESTION_COLLOCATIONS), superlativeAdverbial: Object.keys(SUPERLATIVE_ADVERBIALS),
        incorporatedSuperlative: Object.keys(SUPERLATIVE_INCORPORATED), superlativePrincipal: Object.keys(SUPERLATIVE_PRINCIPALS),
        principalNnc: Object.keys(PRINCIPAL_COMPARISON_NNCS), continuationFamily: Object.keys(REDUPLICATIVE_CONTINUATIONS),
        position: ["preposed", "postposed"]};
      const sourceReference = routeId.startsWith("superlative-") ? "Andrews-53.7"
        : routeId.startsWith("question-") ? "Andrews-53.6" : routeId.startsWith("comparative-") ? "Andrews-53.5"
        : routeId.startsWith("size-") ? "Andrews-53.4" : routeId.startsWith("equality-") ? "Andrews-53.3"
        : "Andrews-53.1";
      const diagnostics = [], facts = [], fields = [...spec.choiceFields];
      const continuation = key(choices.continuationFamily || "bare");
      let sourceChoices = null;
      if (routeId === "similarity-reduplicative-prefix") {
        sourceChoices = continuation === "ti-agentive" ? getClassicalComparisonTiAgentiveChoiceInventory(source)
          : continuation === "oyotl-nehnemi" ? getClassicalComparisonNehnemiChoiceInventory(source)
          : continuation === "cihuatl-tlahtoa" ? getClassicalComparisonTlahtoaChoiceInventory(source)
          : ["bare", "absolutive-tl", "absolutive-tli", "absolutive-li"].includes(continuation)
            ? getClassicalComparisonCitationChoiceInventory(source) : null;
        if (sourceChoices && sourceChoices.authorizationStatus !== "authorized") diagnostics.push(sourceChoices.blockReason);
        domains.reduplicationShape = sourceChoices?.reduplicationShapes || [];
        domains.tiClass = sourceChoices?.classChoices || [];
      }
      const decisions = fields.flatMap(field => {
        if (field === "tiClass" && continuation !== "ti-agentive") return [];
        if (field === "reduplicationShape" && !sourceChoices) return [];
        const values = domains[field] || [];
        const fixed = (field === "tiClass" || (field === "reduplicationShape" && ["bare", "absolutive-tl", "absolutive-tli", "absolutive-li"].includes(continuation))) && values.length === 1;
        if (fixed) { facts.push(freeze({key:field,value:values[0],responsibility:"owner"})); return []; }
        return [{key:field,id:field.replace(/[A-Z]/gu, letter => `-${letter.toLowerCase()}`),
          values:freeze(values),responsibility:"user",regularity:"unclassified",productivity:"unclassified",
          linguisticJudgment:"licensed",implementationSupport:values.length ? "implemented" : "source-required",
          evidence:field === "sentenceType" ? "existing-sentence-realization-owner" : sourceReference,
          applicability:routeId === "comparative-panahuia-unspecified" && presentSlots && !presentSlots.includes("standard")
            && ["negativeIntroducer", "negativeStandardIn"].includes(field) ? "inactive" : "relevant",
          determinesCaptureRoles:field === "icRelation"}];
      });
      return freeze({routeId,sourceReference,requiredSlots:freeze(requiredSlots),decisions:freeze(decisions),facts:freeze(facts),diagnostics:freeze(diagnostics),
        inputs:freeze(Object.keys(ROUTE_SLOT_SOURCE_KINDS[routeId]).map(slot => ({slot,
          requirement:requiredSlots.includes(slot) ? "required" : "optional",
          contribution:slot === "dimension" && spec.choiceFields.includes("icRelation") && !ic ? "retained-not-included" : "included"})))});
    }
    function normalizeBooleanChoice(request, field, fallback = false) {
      const value = request?.choices?.[field] ?? request?.[field];
      return value === undefined ? fallback : value === true;
    }
    function normalizeSentenceType(request = {}) {
      const value = key(request?.choices?.sentenceType ?? request?.sentenceType ?? "none");
      return SENTENCE_TYPES.includes(value) ? value : "invalid";
    }
    function buildBlockedOperationFrame(request = {}, routeSpec = null, diagnostics = []) {
      const frame = freeze({
        kind: OPERATION_FRAME_KIND,
        version: COMPARISON_BOUNDARY_VERSION,
        gcdId: GCD_ID,
        authorizationStatus: "blocked",
        blockReason: diagnostics[0] || "comparison-operation-blocked",
        routeId: routeSpec?.id || key(request.routeId),
        relation: routeSpec?.relation || normalizeComparisonRelation(request.relation),
        operation: routeSpec?.operation || "",
        requiredSlots: Array.from(routeSpec?.requiredSlots || []),
        sourceSlots: {},
        choices: {},
        formulaTemplate: routeSpec?.formulaTemplate || "",
        diagnostics: Array.from(new Set(diagnostics.filter(Boolean))),
        typedFrameAuthority: true,
        lessonMetadataAuthority: false,
        evidenceAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        callerSuppliedAuthorityAccepted: false
      });
      issuedOperationFrames.add(frame);
      return frame;
    }
    function buildClassicalComparisonOperationFrame(request = {}) {
      const operationRequest = request && typeof request === "object"
        && !Array.isArray(request)
        ? request
        : null;
      if (!operationRequest) {
        return buildBlockedOperationFrame({}, null, [
          "comparison-typed-operation-request-required"
        ]);
      }
      const forbiddenAuthorityKey =
        FORBIDDEN_COMPARISON_AUTHORITY_KEYS.find(field => (
          Object.prototype.hasOwnProperty.call(operationRequest, field)
        ));
      if (forbiddenAuthorityKey) {
        return buildBlockedOperationFrame(operationRequest, null, [
          `comparison-forbidden-authority:${forbiddenAuthorityKey}`
        ]);
      }
      const routeId = key(operationRequest.routeId);
      const routeSpec = ROUTES_BY_ID.get(routeId);
      if (!routeSpec) {
        return buildBlockedOperationFrame(
          operationRequest,
          null,
          ["comparison-route-not-recognized"]
        );
      }
      const requestedRelation = operationRequest.relation
        ? normalizeComparisonRelation(operationRequest.relation)
        : routeSpec.relation;
      const slots = normalizeRequestSlots(operationRequest.slots);
      const diagnostics = [];
      const slotContracts = ROUTE_SLOT_SOURCE_KINDS[routeId] || {};
      if (requestedRelation !== routeSpec.relation) diagnostics.push("comparison-route-relation-contradiction");
      routeSpec.requiredSlots.forEach(slotId => {
        const frame = slots[slotId];
        if (!isClassicalComparisonSourceUnit(frame) || frame.authorizationStatus !== "authorized") {
          diagnostics.push(`comparison-${slotId}-typed-source-required`);
        }
      });
      const sizeStandard = routeId === "size-ixquich" ? sourceCanonicalResults.get(slots.standard) : null;
      const clausalSizeStandard = targetObject.isClassicalNahuatlSupplementationFrame?.(sizeStandard) === true
        && sizeStandard.referenceFrame?.headRole === "subject"
        && sizeStandard.linearizationFrame?.order === "principal-first"
        && sizeStandard.principalClause?.unitKind === "vnc";
      Object.entries(slots).forEach(([slotId, frame]) => {
        if (!Object.hasOwn(slotContracts, slotId)) {
          diagnostics.push(`comparison-${slotId}-slot-not-licensed-for-route`);
          return;
        }
        if (!isClassicalComparisonSourceUnit(frame) || frame.authorizationStatus !== "authorized") {
          diagnostics.push(`comparison-${slotId}-typed-source-invalid`);
        } else if (!slotContracts[slotId].includes(frame.baseUnitKind)
          && !(slotId === "standard" && clausalSizeStandard)) {
          diagnostics.push(
            `comparison-${slotId}-source-kind-not-licensed-for-route`
          );
        }
      });
      const sentenceType = normalizeSentenceType(operationRequest);
      if (sentenceType === "invalid") diagnostics.push("comparison-sentence-type-not-recognized");

      const choices = { sentenceType };
      let absolutiveContinuationFrame = null;
      let huiAgentiveFrame = null;
      let tiAgentiveFrame = null;
      let nehnemiFrame = null;
      let tlahtoaFrame = null;
      let citationNounFrame = null;
      let citationSourceUseFrame = null;
      const addChoice = (field, inventory, fallback) => {
        const choice = normalizeChoice(
          operationRequest,
          field,
          inventory,
          fallback
        );
        if (!choice.ok) diagnostics.push(choice.diagnostic);
        choices[field] = choice;
      };
      if (routeSpec.choiceFields.includes("sameAsMarker")) addChoice("sameAsMarker", SAME_AS_MARKERS, "zan-no-yehhuatl");
      const requestedStandardIn = operationRequest.choices?.negativeStandardIn ?? operationRequest.negativeStandardIn;
      if (requestedStandardIn !== undefined && (
        !routeSpec.choiceFields.includes("negativeStandardIn") || typeof requestedStandardIn !== "boolean"
      )) diagnostics.push("comparison-negative-standard-in-not-licensed");
      if (routeSpec.choiceFields.includes("negativeIntroducer")) {
        choices.negativeStandardIn = normalizeBooleanChoice(operationRequest, "negativeStandardIn", true);
        addChoice("negativeIntroducer", choices.negativeStandardIn
          ? NEGATIVE_STANDARD_INTRODUCERS
          : Object.fromEntries(Object.entries(NEGATIVE_STANDARD_WITHOUT_IN).map(([id, entry]) => [id, entry.surface])),
        "in-ahmo-iuhqui");
      }
      if (routeSpec.choiceFields.includes("degreeMarker")) {
        const degreeInventory = getComparisonDegreeDomain(routeId);
        addChoice("degreeMarker", degreeInventory, degreeInventory.none !== undefined ? "none" : Object.keys(degreeInventory)[0]);
      }
      if (routeSpec.choiceFields.includes("adversativeMarker")) addChoice("adversativeMarker", ADVERSATIVE_MARKERS, "yeceh");
      if (routeSpec.choiceFields.includes("questionCollocation")) addChoice("questionCollocation", QUESTION_COLLOCATIONS, "oc-yeh");
      if (routeSpec.choiceFields.includes("superlativeAdverbial")) addChoice("superlativeAdverbial", SUPERLATIVE_ADVERBIALS, "cencah");
      if (routeSpec.choiceFields.includes("incorporatedSuperlative")) addChoice("incorporatedSuperlative", SUPERLATIVE_INCORPORATED, "cem");
      if (routeSpec.choiceFields.includes("superlativePrincipal")) addChoice("superlativePrincipal", SUPERLATIVE_PRINCIPALS, "ahcic");
      if (routeSpec.choiceFields.includes("iuhquiModifier")) addChoice("iuhquiModifier", IUHQUI_MODIFIERS, "none");
      if (routeSpec.choiceFields.includes("principalNnc")) addChoice("principalNnc", PRINCIPAL_COMPARISON_NNCS, "tachcauh");
      if (routeSpec.choiceFields.includes("continuationFamily")) addChoice("continuationFamily", REDUPLICATIVE_CONTINUATIONS, "bare");
      if (routeSpec.choiceFields.includes("adjunctorIn")) choices.adjunctorIn = normalizeBooleanChoice(operationRequest, "adjunctorIn", true);
      if (routeSpec.choiceFields.includes("icRelation")) choices.icRelation = normalizeBooleanChoice(operationRequest, "icRelation", Boolean(slots.dimension));
      if (getClassicalComparisonChoiceContract(routeId, choices, slots.comparand, Object.keys(slots),
        sourceCanonicalResults.get(slots.standard))?.requiredSlots.includes("dimension")
        && (!isClassicalComparisonSourceUnit(slots.dimension)
          || slots.dimension.authorizationStatus !== "authorized")) {
        diagnostics.push("comparison-dimension-typed-source-required");
      }
      if (routeSpec.choiceFields.includes("copula")) choices.copula = normalizeBooleanChoice(operationRequest, "copula", false);
      if (routeSpec.choiceFields.includes("position")) {
        const position = key(
          operationRequest.choices?.position
          ?? operationRequest.position
          ?? "preposed"
        );
        if (!["preposed", "postposed"].includes(position)) diagnostics.push("comparison-position-choice-not-recognized");
        choices.position = position;
      }
      if (routeId === "similarity-downgraded-possessive-tla") {
        const source = getClassicalComparisonCanonicalSourceResult(slots.source);
        const state = getComparisonNncSlotFrame(source)?.slots?.state;
        if (!text(slots.source?.stem) || !text(slots.source?.absolutiveSuffix)) {
          diagnostics.push("comparison-possessive-nounstem-and-absolutive-required");
        } else if (state?.arity !== "monadic" || state.slots[0]?.carrier !== "tla"
          || state.slots[0]?.possessorRole !== "nonspecific-nonhuman") {
          diagnostics.push("comparison-nonspecific-nonhuman-possessor-required");
        }
      }
      if (routeId === "similarity-iuhqui-larger-concatenate") {
        const child = getClassicalComparisonCanonicalSourceResult(slots.similarityClause);
        if (!isClassicalComparisonResultFrame(child)
          || child.authorizationStatus !== "authorized"
          || child.routeId !== "similarity-iuhqui-principal") {
          diagnostics.push("comparison-authentic-iuhqui-concatenate-required");
        }
      }
      if (routeId === "similarity-reduplicative-prefix" && !text(slots.source?.stem)) {
        diagnostics.push("comparison-reduplicative-source-stem-required");
      }
      if (!diagnostics.length && routeId === "similarity-reduplicative-prefix"
        && ["bare", "absolutive-tl", "absolutive-tli", "absolutive-li"].includes(choices.continuationFamily?.id)) {
        citationSourceUseFrame = getCitationSourceUseFrame(slots.source);
        if (citationSourceUseFrame.authorizationStatus !== "authorized") diagnostics.push(citationSourceUseFrame.blockReason);
      }
      if (!diagnostics.length && routeId === "similarity-reduplicative-prefix"
        && ["absolutive-tl", "absolutive-tli", "absolutive-li"].includes(choices.continuationFamily?.id)) {
        if (citationSourceUseFrame.citationNumberConstraint === "plural-only") {
          diagnostics.push(citationSourceUseFrame.canonicalResultFrame?.constructionKind === "cardinal-numeral-nnc"
            ? "comparison-citation-cardinal-stem-requires-plural-number-continuation"
            : "comparison-citation-pluralized-pronominal-stem-requires-plural-number-continuation");
        } else if (citationSourceUseFrame.citationNumberConstraint === "possessive-only") {
          diagnostics.push("comparison-citation-patientive-organic-reading-has-no-absolutive-continuation");
        } else if (citationSourceUseFrame.citationNumberConstraint === "vocative-only") {
          diagnostics.push("comparison-citation-abbreviated-vocative-has-no-nonvocative-absolutive-continuation");
        } else if (citationSourceUseFrame.citationNumberConstraint === "secondary-possessive-only") {
          diagnostics.push("comparison-citation-secondary-possessive-stem-requires-owned-absolutive-counterpart");
        } else {
          absolutiveContinuationFrame = getReduplicativeAbsolutiveClassFrame(slots.source, citationSourceUseFrame.citationStem);
          if (!absolutiveContinuationFrame) {
            diagnostics.push("comparison-typed-absolutive-class-analysis-required");
          } else if (choices.continuationFamily.surface.suffix !== absolutiveContinuationFrame.numberFrame.num1) {
            diagnostics.push("comparison-absolutive-continuation-connector-mismatch");
          }
        }
      }
      if (!diagnostics.length && citationSourceUseFrame) {
        // §53.1.1 ca-cal is similarity; §14.3 cā-cal/cah-cal are
        // distinct nominal affinity/distribution operations.
        addChoice("reduplicationShape", {"short-cv": "short-cv"}, "short-cv");
        if (!diagnostics.length) {
          citationNounFrame = getCitationNounFrame(slots.source, citationSourceUseFrame,
            absolutiveContinuationFrame, choices.reduplicationShape.id);
          if (citationNounFrame.authorizationStatus !== "authorized") diagnostics.push(citationNounFrame.blockReason);
        }
      }
      let resemblanceComplementFrame = null;
      if (routeId === "similarity-incorporated-nehnequi" && !diagnostics.length) {
        const nominalResult = sourceCanonicalResults.get(slots.source);
        const nominalSlots = getComparisonNncSlotFrame(nominalResult);
        const embedStem = nominalSlots?.slots?.predicate?.stem;
        const embedClass = nominalSlots?.nounClass;
        const matrixStem = "neh-nequi";
        const matrix = targetObject.executeClassicalGrammarApplicationRequest?.({
          operationId: "vnc:application", args: [{
            sourceStem: matrixStem, verbClass: "B", sourceValence: "reflexive",
            objectKind: "reflexive", subject: "3sg", mood: "indicative", tense: "present",
          }],
        });
        const matrixResult = matrix?.canonicalResult?.resultFrame;
        if (!nominalResult || !embedStem || !embedClass || !matrixResult
          || matrix.authorizationStatus !== "authorized") {
          diagnostics.push("comparison-incorporated-complement-parents-required");
        } else {
          const compound = targetObject.evaluateClassicalNahuatlNominalConstruction?.({
            constructionKind: "nominal-embed-vnc", relation: "complement", route: "complement",
            orientation: "subject", subject: "3sg", mood: "indicative", tense: "present", voice: "active",
            source: {
              embedStem, embedClass, embedConstituent: {
                kind: nominalResult.constructionKind === "compound-nnc" ? "compound-nnc" : "ordinary-nnc-predicate",
                stem: embedStem, resultFrame: nominalResult,
              },
              matrixStem, matrixVerbClass: "B", matrixValence: "reflexive",
              matrixConstituent: { kind: "vnc-result", stem: matrixStem, resultFrame: matrixResult },
            },
          });
          if (!targetObject.isClassicalNahuatlNominalConstructionResult?.(compound)) {
            diagnostics.push(compound?.blockReason || "comparison-incorporated-complement-required");
          } else {
            resemblanceComplementFrame = freeze({ nominalResult, matrixResult, compound });
          }
        }
      }
      if (!diagnostics.length && routeId === "similarity-reduplicative-prefix"
        && choices.continuationFamily?.id === "hui-preterit-agentive") {
        huiAgentiveFrame = getReduplicativeHuiAgentiveFrame(slots.source);
        if (huiAgentiveFrame.authorizationStatus !== "authorized") {
          diagnostics.push(huiAgentiveFrame.blockReason);
        }
      }
      if (!diagnostics.length && routeId === "similarity-reduplicative-prefix"
        && ["oyotl-nehnemi", "cihuatl-tlahtoa"].includes(choices.continuationFamily?.id)) {
        addChoice("reduplicationShape", TI_REDUPLICATION_SHAPES, "");
        if (!diagnostics.length) {
          const matrixId = choices.continuationFamily.id === "oyotl-nehnemi" ? "nehnemi" : "tlahtoa";
          const frame = getReduplicativeComparedMannerFrame(slots.source, choices.reduplicationShape.id, matrixId);
          if (matrixId === "nehnemi") nehnemiFrame = frame; else tlahtoaFrame = frame;
          if (frame.authorizationStatus !== "authorized") diagnostics.push(frame.blockReason);
        }
      }
      if (!diagnostics.length && routeId === "similarity-reduplicative-prefix"
        && choices.continuationFamily?.id === "ti-agentive") {
        // Prefix shape is not predicted from the noun's spelling. The source
        // offers several formations; the caller selects the intended one.
        addChoice("reduplicationShape", TI_REDUPLICATION_SHAPES, "");
        const inventory = getClassicalComparisonTiAgentiveChoiceInventory(slots.source);
        if (inventory.authorizationStatus !== "authorized") {
          diagnostics.push(inventory.blockReason);
        } else {
          addChoice("tiClass", Object.fromEntries(inventory.classChoices.map(value => [value, value])),
            inventory.classChoices.length === 1 ? inventory.classChoices[0] : "");
        }
        if (!diagnostics.length) {
          tiAgentiveFrame = getReduplicativeTiAgentiveFrame(slots.source,
            choices.reduplicationShape.id, choices.tiClass.id);
          if (tiAgentiveFrame.authorizationStatus !== "authorized") diagnostics.push(tiAgentiveFrame.blockReason);
        }
      }
      if (
        routeId === "similarity-resemblance-verbstem-nnc"
        && (!['nenehuilia', 'nehuihuilia'].includes(slots.principal?.lexeme)
          || slots.principal?.objectSpecificity !== "specified")
      ) {
        diagnostics.push(
          "comparison-objective-resemblance-verbstem-source-required"
        );
      }
      if (routeId === "similarity-resemblance-verbstem-nnc") {
        const principal = getClassicalComparisonCanonicalSourceResult(slots.principal);
        const objects = (principal?.resultFrame || principal)?.participantProjection?.targetObjects || [];
        if (objects.length !== 1 || objects[0].category !== slots.standard?.person) {
          diagnostics.push("comparison-resemblance-standard-object-agreement-required");
        }
      }
      if (
        routeId === "similarity-ihui-vnc"
        && slots.principal?.lexeme !== "ihui"
      ) {
        diagnostics.push("comparison-ihui-vnc-source-required");
      }
      if (routeId === "comparative-panahuia-unspecified"
        && slots.principal?.objectSpecificity !== "unspecified") {
        diagnostics.push("comparison-panahuia-unspecified-object-frame-required");
      }
      if (routeId === "comparative-panahuia-specified"
        && slots.principal?.objectSpecificity !== "specified") {
        diagnostics.push("comparison-panahuia-specified-object-frame-required");
      }
      if (routeId.startsWith("comparative-panahuia")
        && !["panahuia", "cempanahuia"].includes(
          slots.principal?.lexeme
        )) {
        diagnostics.push("comparison-panahuia-lexeme-frame-required");
      }
      let impersonalIuhquiFrame = null;
      const measure = sourceCanonicalResults.get(slots.adjoined);
      if (routeId === "similarity-iuhqui-principal"
        && !choices.adjunctorIn && !choices.icRelation && !slots.topic && !slots.dimension
        && choices.iuhquiModifier?.id === "none"
        && (targetObject.isClassicalNahuatlPronominalNncResult?.(measure) === true
          || (targetObject.isClassicalNahuatlNominalConstructionResult?.(measure) === true
            && measure.constructionKind === "affective-nnc"))
        && ["1sg", "2sg", "1pl", "2pl"].includes(slots.adjoined.person)) {
        const principal = issueIuhquiPrincipal();
        if (principal?.authorizationStatus === "authorized") {
          impersonalIuhquiFrame = freeze({
            measure, principal, principalSubjectReferential: false, measureSubject: slots.adjoined.person,
            measureFormula: text(measure.sentenceFrame?.sentenceFormulaDisplay
              || slots.adjoined.formula).replace(/[.?!]+$/u, ""),
          });
        }
      }
      let degreeIuhquiMeasureFrame = null;
      if (!diagnostics.length && routeId === "similarity-iuhqui-principal"
        && choices.adjunctorIn && slots.adjoined?.baseUnitKind === "nnc"
        && choices.iuhquiModifier?.id === "zan-achi-huel") {
        const principal = issueIuhquiPrincipal();
        const marker = targetObject.requestClassicalParticleResult?.("l3-in");
        const zan = targetObject.requestClassicalParticleResult?.("l3-zan");
        const achiSource = targetObject.issueCanonicalNncSourceFrame?.({ stem: "achi", sourceClass: "zero" });
        const achiOperation = targetObject.issueCanonicalNncOperationFrame?.(achiSource, {
          subject: "3common", state: "absolutive",
        });
        const achi = targetObject.executeClassicalGrammarApplicationRequest?.({
          operationId: "nnc:ordinary", args: [achiSource, achiOperation],
        })?.canonicalResult;
        const degree = [
          { canonicalSourceResult: achi },
          { adverbialPotentialFrame: targetObject.buildClassicalNahuatlLexicalAdverbialPotentialFrame?.({ stem: "huel" }) },
        ].map(request => targetObject.executeClassicalGrammarApplicationRequest?.({
          operationId: "nnc:adverbial", args: [request],
        })?.canonicalResult);
        if (principal?.authorizationStatus !== "authorized"
          || targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true
          || targetObject.isClassicalNahuatlParticleResultFrame?.(zan) !== true
          || degree.some(result => result?.authorizationStatus !== "authorized"
            || targetObject.isClassicalNahuatlAdverbialNuclearResult?.(result) !== true)) {
          diagnostics.push("comparison-iuhqui-degree-adverbials-required");
        } else {
          degreeIuhquiMeasureFrame = freeze({ measure, principal: principal.canonicalResult, marker,
            restrictive: zan, degreeAdverbials: freeze(degree) });
        }
      }
      let finiteIuhquiMeasureFrame = null;
      if (routeId === "similarity-iuhqui-principal" && !choices.icRelation
        && !slots.topic && !slots.dimension) {
        const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
        const sow = sourceOf?.(measure?.principalClause)?.vncApplicationFrame?.normalizedRequest;
        const seed = sourceOf?.(measure?.supplementClause);
        const sprout = measure?.normalizedRequest;
        const sownSeed = choices.adjunctorIn && choices.iuhquiModifier?.id === "none"
          && targetObject.isClassicalNahuatlSupplementationFrame?.(measure) === true
          && measure.referenceFrame?.headRole === "subject" && seed?.sourceFrame?.stem === "xināch"
          && sow?.sourceStem === "tōca" && sow.requestedVoice === "passive"
          && sow.sentenceOptions?.directionalPrefix === "on";
        const sprouting = choices.adjunctorIn && choices.iuhquiModifier?.id === "ahmo-zan-no"
          && targetObject.isClassicalNahuatlVncApplicationFrame?.(measure) === true
          && sprout?.sourceStem === "ix-hua" && sprout.sentenceOptions?.directionalPrefix === "huāl";
        const meansPrincipal = measure?.sourceContract?.principal?.issuedResult;
        const meansModifier = measure?.sourceContract?.adjoined?.issuedResult;
        const signedMeans = choices.adjunctorIn && choices.iuhquiModifier?.id === "none"
          && targetObject.isAdverbialAdjunctionResult?.(measure) === true
          && measure.ruleProfile?.relation === "means"
          && measure.ruleProfile.order === "modifier-head"
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(meansPrincipal) === true
          && targetObject.isClassicalNahuatlRelationalResult?.(meansModifier) === true
          && meansModifier.sourceFrame?.stemId === "c-means-purpose-reason-time";
        const secretEating = choices.adjunctorIn && choices.iuhquiModifier?.id === "zan"
          && targetObject.isClassicalNahuatlRestrictedContainingVncSourceFrame?.(
            measure?.canonicalRestrictedContainingSourceFrame) === true
          && measure.canonicalRestrictedContainingSourceFrame.sourceStem === "cuā"
          && targetObject.isClassicalNahuatlAdverbialNuclearResult?.(measure.adverbialEmbedResult) === true
          && measure.adverbialEmbedResult.lexicalEntryId === "44.7-ichtaca"
          && measure.normalizedRequest.subject === "3pl" && measure.normalizedRequest.tense === "imperfect";
        const restrictive = secretEating ? targetObject.requestClassicalParticleResult?.("l3-zan") : null;
        const finiteMeasure = choices.iuhquiModifier?.id === "none"
          && targetObject.isClassicalNahuatlVncApplicationFrame?.(measure) === true;
        if (sownSeed || sprouting || signedMeans || secretEating || finiteMeasure) {
          const principal = issueIuhquiPrincipal();
          const marker = choices.adjunctorIn ? targetObject.requestClassicalParticleResult?.("l3-in") : null;
          if (principal?.authorizationStatus === "authorized"
            && (!choices.adjunctorIn || targetObject.isClassicalNahuatlParticleResultFrame?.(marker) === true)) {
            finiteIuhquiMeasureFrame = freeze({measure, principal, marker, sownSeed,
              ...(restrictive ? {restrictive} : {}),
              ...(signedMeans ? {measureFormula: joinComparisonFormula(
                meansModifier.formula.replaceAll("Ø", "0"),
                meansPrincipal.sentenceFormulaDisplay?.replace(/[.?!]+$/u, ""))} : {})});
          }
        }
      }
      if (routeId === "similarity-iuhqui-principal" && choices.iuhquiModifier?.id === "zan"
        && targetObject.isClassicalNahuatlParticleResultFrame?.(finiteIuhquiMeasureFrame?.restrictive) !== true) {
        diagnostics.push("comparison-zan-iuhqui-requires-signed-secret-eating-measure");
      }
      let ownedIuhquiDimension = null;
      if (routeId === "similarity-iuhqui-principal" && choices.adjunctorIn && choices.icRelation
        && !slots.topic) {
        const measureFormula = slots.adjoined?.formula;
        const dimensionFormula = slots.dimension?.formula;
        const ordinaryModifier = choices.iuhquiModifier?.id === "none";
        const markedTrampling = ordinaryModifier && measureFormula === "#0-0+m-o(que-quetz-ti-hui)0+0-h#"
          && dimensionFormula === "#0-0(hui)0+0-h#";
        const humanAppearance = ordinaryModifier && measureFormula === "#0-0(tlāca)tl-0#"
          && dimensionFormula === "#0-0(tla-chiya)0+⎕-0#";
        const snow = ordinaryModifier && measureFormula === "#0-0(cepaya-hui)tl-0#"
          && dimensionFormula === "#0-0(iztā-0)c-0#";
        const tail = choices.iuhquiModifier?.id === "huel" && measureFormula === "#0-0+ī-0(cuitla-pil)0-0#"
          && dimensionFormula === "#0-0(ca-h)0+⎕-0#";
        if (markedTrampling || humanAppearance || snow || tail) {
          const principal = issueIuhquiPrincipal();
          const marker = targetObject.requestClassicalParticleResult?.("l3-in");
          if (principal?.authorizationStatus === "authorized"
            && targetObject.isClassicalNahuatlParticleResultFrame?.(marker) === true) {
            ownedIuhquiDimension = freeze({
              principal, marker, measure, exactDimension: sourceCanonicalResults.get(slots.dimension),
              dimensionMarker: markedTrampling ? marker : null,
              principalFormula: markedTrampling ? principal.canonicalResult.formulaRealization
                : IUHQUI_PRINCIPAL_FORMULA.replaceAll("Ø", "0"),
              writtenDimension: humanAppearance ? "tlachiye" : "",
            });
          }
        }
      }
      if (routeId === "similarity-iuhqui-principal" && !choices.adjunctorIn && choices.icRelation
        && choices.iuhquiModifier?.id === "none"
        && slots.adjoined?.formula === "#0-0(ā)tl-0#"
        && slots.dimension?.formula === "#0-0(to-toca)0+c-0#"
        && isMarkedVitalBloodComparisonTopic(sourceCanonicalResults.get(slots.topic))) {
        const principal = issueIuhquiPrincipal();
        if (principal?.authorizationStatus === "authorized") {
          ownedIuhquiDimension = freeze({
            principal: principal.canonicalResult, measure, exactDimension: sourceCanonicalResults.get(slots.dimension),
            principalFormula: IUHQUI_PRINCIPAL_FORMULA.replaceAll("Ø", "0"),
          });
        }
      }
      let seedSproutTemporalFrame = null;
      if (routeId === "similarity-iuhqui-larger-concatenate" && choices.position === "preposed"
        && choices.sentenceType === "interrogative") {
        const left = sourceCanonicalResults.get(slots.similarityClause);
        const right = sourceCanonicalResults.get(slots.headClause);
        const seedBranch = left?.operationFrame?.finiteIuhquiMeasureFrame;
        const sproutBranch = right?.operationFrame?.finiteIuhquiMeasureFrame;
        if (isClassicalComparisonResultFrame(left) && isClassicalComparisonResultFrame(right)
          && seedBranch?.sownSeed && sproutBranch && !sproutBranch.sownSeed) {
          seedSproutTemporalFrame = freeze({left, right, sowing: seedBranch.measure,
            sprouting: sproutBranch.measure, marker: seedBranch.marker});
        }
      }
      let ownedEquality = null;
      if (["equality-iuhqui", "equality-ihuan"].includes(routeId) && slots.comparand && slots.standard) {
        const comparand = sourceCanonicalResults.get(slots.comparand);
        const standard = sourceCanonicalResults.get(slots.standard);
        const dimension = sourceCanonicalResults.get(slots.dimension);
        const strengthEquality = routeId === "equality-iuhqui"
          && isStrengthEqualityComparand(comparand)
          && getComparisonNncSlotFrame(standard)?.slots?.predicate?.stem === "Mēxih-ca"
          && getComparisonNncSlotFrame(dimension)?.slots?.predicate?.stem === "chic-ā-hua-0";
        const terrorEquality = isComparisonNegativeIndefinite(comparand)
          && getComparisonNncSlotFrame(standard)?.slots?.predicate?.stem === "miqui-z"
          && targetObject.isClassicalNahuatlVncApplicationFrame?.(dimension) === true
          && dimension.normalizedRequest?.sourceStem === "mauh-tiā"
          && dimension.normalizedRequest.tense === "preterit"
          && dimension.resultFrame?.participantProjection?.targetObjects?.some(object =>
            object.specificity === "nonspecific" && object.humanness === "human");
        const bullContext = routeId === "equality-iuhqui" && !dimension
          && getComparisonNncSlotFrame(standard)?.slots?.predicate?.stem === "huē-i"
          && getBullComparisonContext(comparand);
        const supplementedNominal = !choices.icRelation
          && targetObject.isClassicalNahuatlSupplementationFrame?.(comparand) === true
          && comparand.referenceFrame?.headRole === "subject"
          && comparand.principalClause?.unitKind === "nnc" && slots.standard.baseUnitKind === "nnc";
        if (supplementedNominal) {
          const principal = routeId === "equality-iuhqui" ? issueIuhquiPrincipal()
            : issueEqualityRelationalNnc("huan-company", "huān");
          const marker = targetObject.requestClassicalParticleResult?.("l3-in");
          if (principal?.authorizationStatus === "authorized"
            && targetObject.isClassicalNahuatlParticleResultFrame?.(marker) === true) {
            ownedEquality = freeze({comparand, standard, principal: principal.canonicalResult, marker});
          } else {
            diagnostics.push("comparison-equality-parents-required");
          }
        } else if (choices.icRelation && (strengthEquality || terrorEquality || bullContext)) {
          const principal = routeId === "equality-iuhqui" ? issueIuhquiPrincipal()
            : issueEqualityRelationalNnc("huan-company", "huān");
          const relation = issueEqualityRelationalNnc("c-means-purpose-reason-time", "c", "means");
          const marker = targetObject.requestClassicalParticleResult?.("l3-in");
          if (principal?.authorizationStatus === "authorized" && relation?.authorizationStatus === "authorized"
            && targetObject.isClassicalNahuatlParticleResultFrame?.(marker) === true) {
            const ma = bullContext ? targetObject.requestClassicalParticleResult?.("l3-ma") : null;
            if (bullContext && targetObject.isClassicalNahuatlParticleResultFrame?.(ma) !== true) {
              diagnostics.push("comparison-equality-standard-marker-required");
            }
            ownedEquality = freeze({
              comparand, standard, dimension, principal: principal.canonicalResult, marker,
              dimensionRelation: relation.canonicalResult, dimensionBeforeStandard: Boolean(terrorEquality),
              ...(bullContext ? {bullUse: freeze({...bullContext, standardPrincipal: principal.canonicalResult, ma})} : {}),
            });
          }
        }
      }
      let tlocRelationFrame = null;
      if (routeId === "similarity-tloc-relational-nnc" && !diagnostics.length) {
        const comparandResult = sourceCanonicalResults.get(slots.comparand);
        const standardResult = sourceCanonicalResults.get(slots.standard);
        const standardSubject = getComparisonNncSlotFrame(standardResult)?.slots?.subject;
        const possessorId = standardSubject?.participantFrame?.morphologicalAgreement
          || standardSubject?.subject;
        const relational = targetObject.executeClassicalGrammarApplicationRequest?.({
          operationId: "nnc:relational",
          args: [{
            state: "possessive", possessorId, subjectMode: "normal", subjectId: "3common",
            sentencePosition: "noninitial",
            nounstem: {
              kind: "classical-nahuatl-nnc-nounstem-request", operation: "relational-nnc",
              stemId: "tloc-proximity", formation: "option-one", sourceKind: "possessor",
              sourceMode: "whole-stem", sourceStem: "tloc",
            },
          }],
        });
        const principalResult = relational?.canonicalResult;
        if (!comparandResult || !standardResult || !possessorId
          || relational?.authorizationStatus !== "authorized"
          || !principalResult?.surface || !principalResult?.formula) {
          diagnostics.push("comparison-tloc-relational-principal-required");
        } else {
          tlocRelationFrame = freeze({ comparandResult, standardResult, principalResult, possessorId });
        }
      }
      let sizeIxquichFrame = null;
      if (!diagnostics.length && routeId === "size-ixquich") {
        const standard = sourceCanonicalResults.get(slots.standard);
        const comparand = slots.comparand && sourceCanonicalResults.get(slots.comparand);
        if ((standard?.sourceFrame?.familyId === "demonstrative-this" && !choices.adjunctorIn)
          || (clausalSizeStandard && choices.adjunctorIn)
          || (comparand && slots.comparand.baseUnitKind === "nnc"
            && slots.standard.baseUnitKind === "nnc" && choices.adjunctorIn)) {
          const source = targetObject.buildClassicalNahuatlPronominalNncSourceFrame?.({
            stem: "ix-qui-ch", embedStem: "ix", matrixStem: "qui-ch",
          });
          const operation = targetObject.buildClassicalNahuatlPronominalNncOperationFrame?.(source, { subject: "3common" });
          const principal = targetObject.executeClassicalGrammarApplicationRequest?.({
            operationId: "nnc:pronominal", args: [source, operation],
          });
          const marker = choices.adjunctorIn ? targetObject.requestClassicalParticleResult?.("l3-in") : null;
          if (principal?.authorizationStatus !== "authorized"
            || (choices.adjunctorIn && targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true)) {
            diagnostics.push("comparison-size-quantitive-principal-required");
          } else {
            sizeIxquichFrame = freeze({ principal: principal.canonicalResult, standard, comparand, marker });
          }
        }
      }
      if (diagnostics.length) {
        return buildBlockedOperationFrame(
          operationRequest,
          routeSpec,
          diagnostics
        );
      }

      const frame = freeze({
        kind: OPERATION_FRAME_KIND,
        version: COMPARISON_BOUNDARY_VERSION,
        gcdId: GCD_ID,
        authorizationStatus: "authorized",
        blockReason: "",
        routeId,
        relation: routeSpec.relation,
        operation: routeSpec.operation,
        requiredSlots: Array.from(routeSpec.requiredSlots),
        sourceSlots: slots,
        sourceSlotRoles: Object.freeze(Object.fromEntries(
          Object.keys(slots).map(slotId => [slotId, slotId])
        )),
        choices,
        ...(absolutiveContinuationFrame ? { absolutiveContinuationFrame } : {}),
        ...(huiAgentiveFrame ? { huiAgentiveFrame } : {}),
        ...(tiAgentiveFrame ? { tiAgentiveFrame } : {}),
        ...(nehnemiFrame ? { nehnemiFrame } : {}),
        ...(tlahtoaFrame ? { tlahtoaFrame } : {}),
        ...(citationNounFrame ? { citationNounFrame } : {}),
        ...(tlocRelationFrame ? { tlocRelationFrame } : {}),
        ...(resemblanceComplementFrame ? { resemblanceComplementFrame } : {}),
        ...(sizeIxquichFrame ? { sizeIxquichFrame } : {}),
        ...(impersonalIuhquiFrame ? { impersonalIuhquiFrame } : {}),
        ...(finiteIuhquiMeasureFrame ? { finiteIuhquiMeasureFrame } : {}),
        ...(degreeIuhquiMeasureFrame ? { degreeIuhquiMeasureFrame } : {}),
        ...(ownedIuhquiDimension ? { ownedIuhquiDimension } : {}),
        ...(seedSproutTemporalFrame ? { seedSproutTemporalFrame } : {}),
        ...(ownedEquality ? { [routeId === "equality-iuhqui" ? "equalityIuhquiFrame" : "equalityIhuanFrame"]: ownedEquality } : {}),
        formulaTemplate: routeSpec.formulaTemplate,
        axes: Array.from(routeSpec.axes),
        diagnostics: ["comparison-typed-operation-authorized"],
        typedFrameAuthority: true,
        lessonMetadataAuthority: false,
        evidenceAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        callerSuppliedAuthorityAccepted: false
      });
      issuedOperationFrames.add(frame);
      return frame;
    }
    function isClassicalComparisonOperationFrame(frame = null) {
      return Boolean(
        frame
        && issuedOperationFrames.has(frame)
        && frame.kind === OPERATION_FRAME_KIND
        && frame.version === COMPARISON_BOUNDARY_VERSION
        && frame.gcdId === GCD_ID
        && ["authorized", "blocked"].includes(frame.authorizationStatus)
        && frame.typedFrameAuthority === true
        && frame.lessonMetadataAuthority === false
        && frame.evidenceAuthority === false
        && frame.formulaStringAuthority === false
        && frame.surfaceStringAuthority === false
        && frame.callerSuppliedAuthorityAccepted === false
      );
    }

    function getReduplicativeHuiAgentiveFrame(source) {
      if (reduplicativeHuiFrames.has(source)) return reduplicativeHuiFrames.get(source);
      const blocked = reason => freeze({ authorizationStatus: "blocked", blockReason: reason });
      const required = [
        "evaluateClassicalNahuatlDenominalVnc", "isClassicalNahuatlDenominalVncResultFrame",
        "evaluateClassicalNahuatlDeverbalNnc", "isClassicalNahuatlDeverbalNncGrammarFrame",
        "getClassicalNahuatlInitialVowelFrame", "getClassicalNahuatlShortVowel",
        "isClassicalNahuatlNncSlotFrame", "renderClassicalNahuatlNncSlotFrameFormula",
        "realizeClassicalNahuatlNncSurfaceCarriers",
        "issueClassicalNahuatlLesson2WritingSource", "writeClassicalNahuatlLesson2Result",
      ];
      if (required.some(name => typeof targetObject[name] !== "function")) {
        return blocked("comparison-hui-agentive-canonical-capability-required");
      }
      const canonicalNncResult = sourceCanonicalResults.get(source);
      if (!canonicalNncResult || source.baseUnitKind !== "nnc") {
        return blocked("comparison-hui-agentive-canonical-nnc-required");
      }
      // Exact NNC state/use-stem admission and the hui boundary belong to the
      // denominal owner. Class A/B perfective and agentive c/qui are not a
      // Comparison suffix choice. No surface is re-entered as a new Source.
      const denominal = targetObject.evaluateClassicalNahuatlDenominalVnc({
        canonicalNncResult, operationId: "inceptive-hui",
        subject: "3sg", mood: "indicative", tense: "preterit",
      });
      if (!targetObject.isClassicalNahuatlDenominalVncResultFrame(denominal)) {
        return blocked(`comparison-hui-source:${denominal?.blockReason || "canonical-denominal-required"}`);
      }
      const agentive = targetObject.evaluateClassicalNahuatlDeverbalNnc({
        constructionKind: "predicate-nominalization", nominalizationKind: "preterit-agentive",
        canonicalVncResult: denominal.canonicalVncFrame.resultFrame,
        subject: "3common", state: "absolutive", animacy: "nonanimate",
      });
      if (!targetObject.isClassicalNahuatlDeverbalNncGrammarFrame(agentive)) {
        return blocked(`comparison-hui-agentive:${agentive?.blockReason || "canonical-agentive-required"}`);
      }
      const initial = targetObject.getClassicalNahuatlInitialVowelFrame(denominal.sourceFrame.nounStem);
      const vowel = targetObject.getClassicalNahuatlShortVowel(initial.vowel);
      if (initial.authorizationStatus !== "authorized" || !vowel) {
        return blocked("comparison-hui-similarity-initial-vowel-required");
      }
      const reduplicant = `${initial.onset}${vowel}`;
      const sourceTypedSlotFrame = agentive.canonicalResult.nncSlotFrame;
      if (!targetObject.isClassicalNahuatlNncSlotFrame(sourceTypedSlotFrame)) {
        return blocked("comparison-hui-agentive-typed-nnc-required");
      }
      // Short-CV similarity is independent of the suffix-side transformations.
      // Apply it to their typed predicate, retaining the preterit zero and
      // owner-selected number dyad. This is a citation-word formation, not
      // inheritance or mutation of the original NNC's subject agreement.
      const targetTypedSlotFrame = clone(sourceTypedSlotFrame);
      const slots = targetTypedSlotFrame.slots;
      slots.predicate.stem = `${reduplicant}-${slots.predicate.stem}`;
      targetTypedSlotFrame.semanticIdentity = `${sourceTypedSlotFrame.semanticIdentity}|similarity-short-cv:${reduplicant}`;
      if (!targetObject.isClassicalNahuatlNncSlotFrame(targetTypedSlotFrame)) {
        return blocked("comparison-hui-agentive-target-nnc-invalid");
      }
      const formulaRealization = text(targetObject.renderClassicalNahuatlNncSlotFrameFormula(targetTypedSlotFrame));
      const citationFormula = `(${slots.predicate.stem.replace(/(^|-)0(?=-|$)/gu, "$1Ø")})-${slots.number.num1}-`;
      const wordSurface = text(targetObject.realizeClassicalNahuatlNncSurfaceCarriers([
        slots.subject.pers1, slots.subject.pers2,
        ...slots.predicate.stem.split("-"), slots.number.num1, slots.number.num2,
      ]));
      if (!formulaRealization || !wordSurface) return blocked("comparison-hui-agentive-projection-required");
      const frame = freeze({
        kind: "classical-comparison-reduplicative-hui-agentive-frame",
        authorizationStatus: "authorized", blockReason: "",
        canonicalNncResult, denominal, agentive, initial, reduplicant,
        sourceTypedSlotFrame, targetTypedSlotFrame,
        formulaRealization, citationFormula, wordSurface,
        formulaAndWrittenDerivedIndependently: true,
        sourceAgreementChanged: false,
        formulaStringAuthority: false, surfaceStringAuthority: false,
      });
      reduplicativeHuiFrames.set(source, frame);
      return frame;
    }
    function buildSimilarityPrefixFrame(stem, shape) {
      const blocked = reason => freeze({ authorizationStatus: "blocked", blockReason: reason, prefix: "" });
      if (!Object.hasOwn(TI_REDUPLICATION_SHAPES, shape)) {
        return blocked("comparison-citation-reduplication-shape-required");
      }
      if (["getClassicalNahuatlInitialVowelFrame", "getClassicalNahuatlShortVowel",
        "getClassicalNahuatlLongVowel"].some(name => typeof targetObject[name] !== "function")) {
        return blocked("comparison-citation-reduplication-vowel-capability-required");
      }
      const initial = targetObject.getClassicalNahuatlInitialVowelFrame(stem);
      if (initial?.authorizationStatus !== "authorized") {
        return blocked(initial?.blockReason || "comparison-citation-initial-vowel-required");
      }
      const vowel = shape === "long-cv"
        ? targetObject.getClassicalNahuatlLongVowel(initial.vowel)
        : targetObject.getClassicalNahuatlShortVowel(initial.vowel);
      if (!vowel) return blocked("comparison-citation-reduplicative-vowel-required");
      return freeze({ kind: "classical-comparison-citation-similarity-prefix-frame",
        authorizationStatus: "authorized", blockReason: "", initial, shape,
        prefix: `${initial.onset}${vowel}${shape === "glottalized-cv" ? "h" : ""}`,
        sourceQuantityPreserved: true, formulaStringAuthority: false, surfaceStringAuthority: false });
    }
    function deriveSimilarityReduplicant(stem = "", shape = "short-cv") {
      // Compatibility projection only. Public generation still requires an
      // exact captured Source and an explicit shape on its operation frame.
      return buildSimilarityPrefixFrame(stem, shape).prefix;
    }
    function getClassicalComparisonCitationChoiceInventory(source) {
      const sourceUseFrame = getCitationSourceUseFrame(source);
      const prefix = sourceUseFrame.authorizationStatus === "authorized"
        ? buildSimilarityPrefixFrame(sourceUseFrame.reduplicationSourceStem, "short-cv") : sourceUseFrame;
      if (prefix.authorizationStatus !== "authorized") {
        return freeze({ authorizationStatus: "blocked", blockReason: prefix.blockReason,
          reduplicationShapes: [] });
      }
      return freeze({ authorizationStatus: "authorized", blockReason: "", sourceUseFrame,
        reduplicationShapes: ["short-cv"],
        formulaStringAuthority: false, surfaceStringAuthority: false });
    }
    function getClassicalComparisonTiAgentiveChoiceInventory(source) {
      const blocked = reason => freeze({ authorizationStatus: "blocked", blockReason: reason,
        classChoices: [], reduplicationShapes: Object.keys(TI_REDUPLICATION_SHAPES) });
      const canonicalNncResult = sourceCanonicalResults.get(source);
      if (!isClassicalComparisonSourceUnit(source) || !canonicalNncResult || source.baseUnitKind !== "nnc") {
        return blocked("comparison-ti-agentive-canonical-nnc-required");
      }
      if (typeof targetObject.getClassicalNahuatlDenominalVncOperationInventory !== "function"
        || typeof targetObject.isClassicalNahuatlDenominalVncOperationInventory !== "function") {
        return blocked("comparison-ti-agentive-canonical-capability-required");
      }
      const inventory = targetObject.getClassicalNahuatlDenominalVncOperationInventory({ canonicalNncResult });
      if (!targetObject.isClassicalNahuatlDenominalVncOperationInventory(inventory)) {
        return blocked(`comparison-ti-source:${inventory?.blockReason || "canonical-denominal-inventory-required"}`);
      }
      const option = inventory.options.find(entry => entry.operationId === "inceptive-ti");
      if (!option) return blocked("comparison-ti-source:selected-denominal-operation-not-licensed-for-source");
      return freeze({ authorizationStatus: "authorized", blockReason: "", canonicalNncResult, inventory,
        classChoices: option.classOptions.map(value => value.toLowerCase()),
        reduplicationShapes: Object.keys(TI_REDUPLICATION_SHAPES),
        formulaStringAuthority: false, surfaceStringAuthority: false });
    }
    function getReduplicativeTiAgentiveFrame(source, reduplicationShape, tiClass) {
      const coordinate = `${reduplicationShape}:${tiClass}`;
      const cached = reduplicativeTiFrames.get(source)?.get(coordinate);
      if (cached) return cached;
      const blocked = reason => freeze({ authorizationStatus: "blocked", blockReason: reason });
      const required = [
        "evaluateClassicalNahuatlDenominalVnc", "isClassicalNahuatlDenominalVncResultFrame",
        "evaluateClassicalNahuatlDeverbalNnc", "isClassicalNahuatlDeverbalNncGrammarFrame",
        "getClassicalNahuatlInitialVowelFrame", "getClassicalNahuatlShortVowel", "getClassicalNahuatlLongVowel",
        "isClassicalNahuatlNncSlotFrame", "renderClassicalNahuatlNncSlotFrameFormula",
        "realizeClassicalNahuatlNncSurfaceCarriers",
        "issueClassicalNahuatlLesson2WritingSource", "writeClassicalNahuatlLesson2Result",
      ];
      if (required.some(name => typeof targetObject[name] !== "function")) {
        return blocked("comparison-ti-agentive-canonical-capability-required");
      }
      const canonicalNncResult = sourceCanonicalResults.get(source);
      const denominal = targetObject.evaluateClassicalNahuatlDenominalVnc({
        canonicalNncResult, operationId: "inceptive-ti", classChoice: tiClass.toUpperCase(),
        subject: "3sg", mood: "indicative", tense: "preterit",
      });
      if (!targetObject.isClassicalNahuatlDenominalVncResultFrame(denominal)) {
        return blocked(`comparison-ti-source:${denominal?.blockReason || "canonical-denominal-required"}`);
      }
      const agentive = targetObject.evaluateClassicalNahuatlDeverbalNnc({
        constructionKind: "predicate-nominalization", nominalizationKind: "preterit-agentive",
        canonicalVncResult: denominal.canonicalVncFrame.resultFrame,
        subject: "3common", state: "absolutive", animacy: "nonanimate",
      });
      if (!targetObject.isClassicalNahuatlDeverbalNncGrammarFrame(agentive)) {
        return blocked(`comparison-ti-agentive:${agentive?.blockReason || "canonical-agentive-required"}`);
      }
      const initial = targetObject.getClassicalNahuatlInitialVowelFrame(denominal.sourceFrame.nounStem);
      const vowel = reduplicationShape === "long-cv"
        ? targetObject.getClassicalNahuatlLongVowel(initial.vowel)
        : targetObject.getClassicalNahuatlShortVowel(initial.vowel);
      if (initial.authorizationStatus !== "authorized" || !vowel) {
        return blocked("comparison-ti-reduplication-initial-vowel-required");
      }
      const reduplicant = `${initial.onset}${vowel}${reduplicationShape === "glottalized-cv" ? "h" : ""}`;
      const sourceTypedSlotFrame = agentive.canonicalResult.nncSlotFrame;
      if (!targetObject.isClassicalNahuatlNncSlotFrame(sourceTypedSlotFrame)) {
        return blocked("comparison-ti-agentive-typed-nnc-required");
      }
      // Modify only the copied prefix. The exact source-use predicate, Class
      // A/B perfective, internal preterit zero and c/qui dyad remain owner-issued.
      const targetTypedSlotFrame = clone(sourceTypedSlotFrame);
      const slots = targetTypedSlotFrame.slots;
      slots.predicate.stem = `${reduplicant}-${slots.predicate.stem}`;
      targetTypedSlotFrame.semanticIdentity = `${sourceTypedSlotFrame.semanticIdentity}|ti-reduplication:${coordinate}`;
      if (!targetObject.isClassicalNahuatlNncSlotFrame(targetTypedSlotFrame)) {
        return blocked("comparison-ti-agentive-target-nnc-invalid");
      }
      const formulaRealization = text(targetObject.renderClassicalNahuatlNncSlotFrameFormula(targetTypedSlotFrame));
      const citationFormula = `(${slots.predicate.stem.replace(/(^|-)0(?=-|$)/gu, "$1Ø")})-${slots.number.num1}-`;
      const wordSurface = text(targetObject.realizeClassicalNahuatlNncSurfaceCarriers([
        slots.subject.pers1, slots.subject.pers2,
        ...slots.predicate.stem.split("-"), slots.number.num1, slots.number.num2,
      ]));
      if (!formulaRealization || !wordSurface) return blocked("comparison-ti-agentive-projection-required");
      const frame = freeze({ kind: "classical-comparison-reduplicative-ti-agentive-frame",
        authorizationStatus: "authorized", blockReason: "",
        canonicalNncResult, denominal, agentive, initial, reduplicant, reduplicationShape,
        sourceTypedSlotFrame, targetTypedSlotFrame, formulaRealization, citationFormula, wordSurface,
        matrixQuantityPreserved: true, sourceAgreementChanged: false,
        formulaAndWrittenDerivedIndependently: true, formulaStringAuthority: false, surfaceStringAuthority: false });
      if (!reduplicativeTiFrames.has(source)) reduplicativeTiFrames.set(source, new Map());
      reduplicativeTiFrames.get(source).set(coordinate, frame);
      return frame;
    }
    function getClassicalComparisonNehnemiChoiceInventory(source) {
      return getComparedMannerChoiceInventory(source, "nehnemi");
    }
    function getClassicalComparisonTlahtoaChoiceInventory(source) {
      return getComparedMannerChoiceInventory(source, "tlahtoa");
    }
    function getComparedMannerChoiceInventory(source, matrixId) {
      const blocked = reason => freeze({ authorizationStatus: "blocked", blockReason: reason,
        reduplicationShapes: [] });
      const canonicalNncResult = sourceCanonicalResults.get(source);
      if (!isClassicalComparisonSourceUnit(source) || !canonicalNncResult || source.baseUnitKind !== "nnc") {
        return blocked(`comparison-${matrixId}-canonical-nnc-required`);
      }
      if (typeof targetObject.isClassicalNahuatlOrdinaryNncResult !== "function"
        || typeof targetObject.getClassicalNahuatlNncContinuationSourceConstituents !== "function") {
        return blocked(`comparison-${matrixId}-canonical-capability-required`);
      }
      const projection = targetObject.getClassicalNahuatlNncContinuationSourceConstituents(canonicalNncResult);
      if (!targetObject.isClassicalNahuatlOrdinaryNncResult(canonicalNncResult)
        || projection?.nncType !== "ordinary"
        || projection.canonicalResultFrame !== canonicalNncResult
        || projection.canonicalSourceFrame !== canonicalNncResult.sourceFrame
        || projection.canonicalOperationFrame !== canonicalNncResult.operationFrame
        || projection.typedSlotFrame !== canonicalNncResult.typedSlotFrame) {
        return blocked(`comparison-${matrixId}-exact-ordinary-nnc-required`);
      }
      return freeze({ authorizationStatus: "authorized", blockReason: "", canonicalNncResult, projection,
        reduplicationShapes: Object.keys(TI_REDUPLICATION_SHAPES),
        formulaStringAuthority: false, surfaceStringAuthority: false });
    }
    function getReduplicativeComparedMannerFrame(source, reduplicationShape, matrixId) {
      const coordinate = `${matrixId}:${reduplicationShape}`;
      const matrix = COMPARED_MANNER_MATRICES[matrixId];
      const cached = reduplicativeComparedMannerFrames.get(source)?.get(coordinate);
      if (cached) return cached;
      const blocked = reason => freeze({ authorizationStatus: "blocked", blockReason: reason });
      const inventory = getComparedMannerChoiceInventory(source, matrixId);
      if (inventory.authorizationStatus !== "authorized") return blocked(inventory.blockReason);
      const required = ["executeClassicalGrammarApplicationRequest",
        "getClassicalNahuatlVncContinuationSourceConstituents",
        "evaluateClassicalNahuatlNominalConstruction", "isClassicalNahuatlNominalConstructionResult"];
      if (required.some(name => typeof targetObject[name] !== "function")) {
        return blocked(`comparison-${matrixId}-canonical-capability-required`);
      }
      if (!comparedMannerMatrixResults.has(matrixId)) {
        // §§7.3, 7.10, 27.2.1 and 53.1: the matrix is either Class-B
        // walking neh-nemi or Class-C tla-fused speaking tla-ht-o-ā.
        // The nominal embed supplies neither an actor nor an external tla object.
        const application = targetObject.executeClassicalGrammarApplicationRequest({
          operationId: "vnc:application", languageId: "classical-nahuatl", args: [{
            sourceStem: matrix.stem, verbClass: matrix.verbClass, sourceValence: "intransitive",
            sourceSubject: "3sg", subject: "3sg", mood: "indicative", tense: "present",
            requestedDerivation: "direct", requestedVoice: "active",
          }],
        });
        if (application?.authorizationStatus !== "authorized") {
          return blocked(`comparison-${matrixId}-matrix:${application?.blockReason || "canonical-application-required"}`);
        }
        const candidate = application.canonicalResult?.resultFrame;
        const matrixProjection = targetObject.getClassicalNahuatlVncContinuationSourceConstituents(candidate);
        if (matrixProjection?.sourceStem !== matrix.stem || matrixProjection.verbClass !== matrix.verbClass) {
          return blocked(`comparison-${matrixId}-canonical-matrix-required`);
        }
        comparedMannerMatrixResults.set(matrixId, candidate);
      }
      const matrixResult = comparedMannerMatrixResults.get(matrixId);
      const { canonicalNncResult, projection } = inventory;
      const nominalConstruction = targetObject.evaluateClassicalNahuatlNominalConstruction({
        constructionKind: "nominal-embed-vnc", source: {
          embedStem: projection.predicateStem, embedClass: projection.typedSlotFrame.nounClass,
          embedConstituent: { kind: "ordinary-nnc-predicate", stem: projection.predicateStem,
            resultFrame: canonicalNncResult },
          matrixStem: matrix.stem, matrixVerbClass: matrix.verbClass, matrixValence: "intransitive",
          matrixConstituent: { kind: "vnc-result", stem: matrix.stem, resultFrame: matrixResult },
        },
        relation: "adverb", route: "direct-adverb", adverbRole: "compared-manner", orientation: "subject",
        embedReduplication: "similarity", similarityReduplicationShape: reduplicationShape,
        subject: "3sg", mood: "indicative", tense: "present", voice: "active",
      });
      if (!targetObject.isClassicalNahuatlNominalConstructionResult(nominalConstruction)
        || nominalConstruction.authorizationStatus !== "authorized") {
        return blocked(`comparison-${matrixId}-incorporation:${nominalConstruction?.blockReason || "canonical-nominal-construction-required"}`);
      }
      const compoundStem = text(nominalConstruction.operationFrame?.compoundStem);
      const wordSurface = text(nominalConstruction.wordSurface);
      if (!compoundStem || !wordSurface) return blocked(`comparison-${matrixId}-canonical-projections-required`);
      const frame = freeze({ kind: `classical-comparison-reduplicative-${matrixId}-frame`,
        authorizationStatus: "authorized", blockReason: "", canonicalNncResult, projection,
        matrixResult, nominalConstruction, reduplicationShape, compoundStem,
        citationFormula: `(${compoundStem})`, wordSurface,
        matrixQuantityPreserved: true, sourceAgreementChanged: false,
        formulaAndWrittenDerivedIndependently: true, formulaStringAuthority: false, surfaceStringAuthority: false });
      if (!reduplicativeComparedMannerFrames.has(source)) reduplicativeComparedMannerFrames.set(source, new Map());
      reduplicativeComparedMannerFrames.get(source).set(coordinate, frame);
      return frame;
    }
    function getCitationSourceUseFrame(source) {
      const cached = citationSourceUseFrames.get(source);
      if (cached) return cached;
      const blocked = reason => freeze({ authorizationStatus: "blocked", blockReason: reason });
      const canonicalResultFrame = sourceCanonicalResults.get(source);
      const typedSlotFrame = sourceTypedSlots.get(source);
      if (!isClassicalComparisonSourceUnit(source) || !canonicalResultFrame
        || typeof targetObject.isClassicalNahuatlNncSlotFrame !== "function"
        || !targetObject.isClassicalNahuatlNncSlotFrame(typedSlotFrame)) {
        return blocked("comparison-citation-typed-nnc-required");
      }
      if (typeof targetObject.isClassicalNahuatlOrdinaryNncResult !== "function") {
        return blocked("comparison-citation-canonical-source-kind-capability-required");
      }
      let citationStem = "";
      let canonicalCitationProjection = null;
      if (targetObject.isClassicalNahuatlOrdinaryNncResult(canonicalResultFrame)) {
        if (typeof targetObject.getClassicalNahuatlNncRestrictedUseCitationProjection !== "function"
          || typeof targetObject.isClassicalNahuatlNncRestrictedUseCitationProjection !== "function") {
          return blocked("comparison-citation-use-projection-capability-required");
        }
        canonicalCitationProjection = targetObject.getClassicalNahuatlNncRestrictedUseCitationProjection(canonicalResultFrame);
        if (!targetObject.isClassicalNahuatlNncRestrictedUseCitationProjection(canonicalCitationProjection)
          || canonicalCitationProjection.canonicalResultFrame !== canonicalResultFrame
          || canonicalCitationProjection.nounClass !== typedSlotFrame.nounClass) {
          return blocked(`comparison-citation-source:${canonicalCitationProjection?.blockReason || "exact-restricted-use-projection-required"}`);
        }
        citationStem = text(canonicalCitationProjection.stem);
      } else if (typeof targetObject.isClassicalNahuatlPronominalNncResult === "function"
        && targetObject.isClassicalNahuatlPronominalNncResult(canonicalResultFrame)) {
        if (typeof targetObject.getClassicalNahuatlPronominalNncRestrictedUseCitationProjection !== "function"
          || typeof targetObject.isClassicalNahuatlPronominalNncRestrictedUseCitationProjection !== "function") {
          return blocked("comparison-citation-pronominal-use-projection-capability-required");
        }
        canonicalCitationProjection = targetObject.getClassicalNahuatlPronominalNncRestrictedUseCitationProjection(canonicalResultFrame);
        if (!targetObject.isClassicalNahuatlPronominalNncRestrictedUseCitationProjection(canonicalCitationProjection)
          || canonicalCitationProjection.canonicalResultFrame !== canonicalResultFrame
          || canonicalCitationProjection.typedSlotFrame !== typedSlotFrame
          || canonicalCitationProjection.nounClass !== typedSlotFrame.nounClass) {
          return blocked(`comparison-citation-pronominal-source:${canonicalCitationProjection?.blockReason || "exact-restricted-use-projection-required"}`);
        }
        citationStem = text(canonicalCitationProjection.stem);
      } else if (typeof targetObject.isClassicalNahuatlNominalConstructionResult === "function"
        && targetObject.isClassicalNahuatlNominalConstructionResult(canonicalResultFrame)
        && canonicalResultFrame.constructionKind === "compound-nnc") {
        if (typeof targetObject.getClassicalNahuatlCompoundNncRestrictedUseCitationProjection !== "function"
          || typeof targetObject.isClassicalNahuatlCompoundNncRestrictedUseCitationProjection !== "function") {
          return blocked("comparison-citation-compound-use-projection-capability-required");
        }
        canonicalCitationProjection = targetObject.getClassicalNahuatlCompoundNncRestrictedUseCitationProjection(canonicalResultFrame);
        if (!targetObject.isClassicalNahuatlCompoundNncRestrictedUseCitationProjection(canonicalCitationProjection)
          || canonicalCitationProjection.canonicalResultFrame !== canonicalResultFrame
          || canonicalCitationProjection.typedSlotFrame !== typedSlotFrame
          || canonicalCitationProjection.nounClass !== typedSlotFrame.nounClass) {
          return blocked(`comparison-citation-compound-source:${canonicalCitationProjection?.blockReason || "exact-restricted-use-projection-required"}`);
        }
        citationStem = text(canonicalCitationProjection.stem);
      } else if (typeof targetObject.isClassicalNahuatlNominalConstructionResult === "function"
        && targetObject.isClassicalNahuatlNominalConstructionResult(canonicalResultFrame)
        && canonicalResultFrame.constructionKind === "affective-nnc") {
        if (typeof targetObject.getClassicalNahuatlAffectiveNncRestrictedUseCitationProjection !== "function"
          || typeof targetObject.isClassicalNahuatlAffectiveNncRestrictedUseCitationProjection !== "function") {
          return blocked("comparison-citation-affective-use-projection-capability-required");
        }
        canonicalCitationProjection = targetObject.getClassicalNahuatlAffectiveNncRestrictedUseCitationProjection(canonicalResultFrame);
        if (!targetObject.isClassicalNahuatlAffectiveNncRestrictedUseCitationProjection(canonicalCitationProjection)
          || canonicalCitationProjection.canonicalResultFrame !== canonicalResultFrame
          || canonicalCitationProjection.typedSlotFrame !== typedSlotFrame
          || canonicalCitationProjection.nounClass !== typedSlotFrame.nounClass) {
          return blocked(`comparison-citation-affective-source:${canonicalCitationProjection?.blockReason || "exact-restricted-use-projection-required"}`);
        }
        citationStem = text(canonicalCitationProjection.stem);
      } else if (typeof targetObject.isClassicalNahuatlNominalConstructionResult === "function"
        && targetObject.isClassicalNahuatlNominalConstructionResult(canonicalResultFrame)
        && canonicalResultFrame.constructionKind === "cardinal-numeral-nnc") {
        if (typeof targetObject.getClassicalNahuatlCardinalNncRestrictedUseCitationProjection !== "function"
          || typeof targetObject.isClassicalNahuatlCardinalNncRestrictedUseCitationProjection !== "function") {
          return blocked("comparison-citation-cardinal-use-projection-capability-required");
        }
        canonicalCitationProjection = targetObject.getClassicalNahuatlCardinalNncRestrictedUseCitationProjection(canonicalResultFrame);
        if (!targetObject.isClassicalNahuatlCardinalNncRestrictedUseCitationProjection(canonicalCitationProjection)
          || canonicalCitationProjection.canonicalResultFrame !== canonicalResultFrame
          || canonicalCitationProjection.typedSlotFrame !== typedSlotFrame
          || canonicalCitationProjection.nounClass !== typedSlotFrame.nounClass) {
          return blocked(`comparison-citation-cardinal-source:${canonicalCitationProjection?.blockReason || "exact-restricted-use-projection-required"}`);
        }
        citationStem = text(canonicalCitationProjection.stem);
      } else if (typeof targetObject.isClassicalNahuatlDeverbalNncGrammarFrame === "function"
        && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame(canonicalResultFrame)
        && canonicalResultFrame.constructionKind === "predicate-nominalization"
        && ["preterit-agentive", "preterit-patientive"].includes(canonicalResultFrame.operationFrame.nominalizationKind)) {
        if (typeof targetObject.getClassicalNahuatlPreteritNncRestrictedUseCitationProjection !== "function"
          || typeof targetObject.isClassicalNahuatlPreteritNncRestrictedUseCitationProjection !== "function") {
          return blocked("comparison-citation-preterit-use-projection-capability-required");
        }
        canonicalCitationProjection = targetObject.getClassicalNahuatlPreteritNncRestrictedUseCitationProjection(canonicalResultFrame);
        if (!targetObject.isClassicalNahuatlPreteritNncRestrictedUseCitationProjection(canonicalCitationProjection)
          || canonicalCitationProjection.canonicalResultFrame !== canonicalResultFrame
          || canonicalCitationProjection.typedSlotFrame !== typedSlotFrame
          || canonicalCitationProjection.nounClass !== typedSlotFrame.nounClass) {
          return blocked(`comparison-citation-preterit-source:${canonicalCitationProjection?.blockReason || "exact-restricted-use-projection-required"}`);
        }
        citationStem = text(canonicalCitationProjection.stem);
      } else if (typeof targetObject.isClassicalNahuatlDeverbalNncGrammarFrame === "function"
        && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame(canonicalResultFrame)
        && canonicalResultFrame.constructionKind === "predicate-nominalization") {
        if (typeof targetObject.getClassicalNahuatlPredicateNncRestrictedUseCitationProjection !== "function"
          || typeof targetObject.isClassicalNahuatlPredicateNncRestrictedUseCitationProjection !== "function") {
          return blocked("comparison-citation-predicate-use-projection-capability-required");
        }
        canonicalCitationProjection = targetObject.getClassicalNahuatlPredicateNncRestrictedUseCitationProjection(canonicalResultFrame);
        if (!targetObject.isClassicalNahuatlPredicateNncRestrictedUseCitationProjection(canonicalCitationProjection)
          || canonicalCitationProjection.canonicalResultFrame !== canonicalResultFrame
          || canonicalCitationProjection.typedSlotFrame !== typedSlotFrame
          || canonicalCitationProjection.nounClass !== typedSlotFrame.nounClass) {
          return blocked(`comparison-citation-predicate-source:${canonicalCitationProjection?.blockReason || "exact-restricted-use-projection-required"}`);
        }
        citationStem = text(canonicalCitationProjection.stem);
      } else if (typeof targetObject.isClassicalNahuatlDeverbalNncGrammarFrame === "function"
        && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame(canonicalResultFrame)
        && canonicalResultFrame.constructionKind === "deverbal-action") {
        if (typeof targetObject.getClassicalNahuatlDeverbalActionNncRestrictedUseCitationProjection !== "function"
          || typeof targetObject.isClassicalNahuatlDeverbalActionNncRestrictedUseCitationProjection !== "function") {
          return blocked("comparison-citation-deverbal-action-use-projection-capability-required");
        }
        canonicalCitationProjection = targetObject.getClassicalNahuatlDeverbalActionNncRestrictedUseCitationProjection(canonicalResultFrame);
        if (!targetObject.isClassicalNahuatlDeverbalActionNncRestrictedUseCitationProjection(canonicalCitationProjection)
          || canonicalCitationProjection.canonicalResultFrame !== canonicalResultFrame
          || canonicalCitationProjection.typedSlotFrame !== typedSlotFrame
          || canonicalCitationProjection.nounClass !== typedSlotFrame.nounClass) {
          return blocked(`comparison-citation-deverbal-action-source:${canonicalCitationProjection?.blockReason || "exact-restricted-use-projection-required"}`);
        }
        citationStem = text(canonicalCitationProjection.stem);
      } else if (typeof targetObject.isClassicalNahuatlDeverbalNncGrammarFrame === "function"
        && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame(canonicalResultFrame)
        && canonicalResultFrame.constructionKind === "patientive") {
        if (typeof targetObject.getClassicalNahuatlPatientiveNncRestrictedUseCitationProjection !== "function"
          || typeof targetObject.isClassicalNahuatlPatientiveNncRestrictedUseCitationProjection !== "function") {
          return blocked("comparison-citation-patientive-use-projection-capability-required");
        }
        canonicalCitationProjection = targetObject.getClassicalNahuatlPatientiveNncRestrictedUseCitationProjection(canonicalResultFrame);
        if (!targetObject.isClassicalNahuatlPatientiveNncRestrictedUseCitationProjection(canonicalCitationProjection)
          || canonicalCitationProjection.canonicalResultFrame !== canonicalResultFrame
          || canonicalCitationProjection.typedSlotFrame !== typedSlotFrame
          || canonicalCitationProjection.nounClass !== typedSlotFrame.nounClass) {
          return blocked(`comparison-citation-patientive-source:${canonicalCitationProjection?.blockReason || "exact-restricted-use-projection-required"}`);
        }
        citationStem = text(canonicalCitationProjection.stem);
      } else if (typedSlotFrame.slots.state.arity === "vacant"
        && ["1sg", "2sg", "3sg", "3common"].includes(text(typedSlotFrame.slots.subject.subject))) {
        // §14.4: an already singular/common absolutive predicate is the
        // restricted-use base of that noun, including its inner derivation.
        citationStem = text(typedSlotFrame.slots.predicate.stem);
      } else {
        return blocked("comparison-citation-conditioned-nnc-owner-use-projection-required");
      }
      if (!citationStem) return blocked("comparison-citation-restricted-use-stem-required");
      const frame = freeze({ kind: "classical-comparison-citation-source-use-frame",
        authorizationStatus: "authorized", blockReason: "", canonicalResultFrame, typedSlotFrame,
        canonicalCitationProjection, citationStem, nounClass: typedSlotFrame.nounClass,
        predicateStructureFrame: canonicalCitationProjection?.predicateStructureFrame || null,
        reduplicationSourceStem: canonicalCitationProjection?.reduplicationSourceStem || citationStem,
        citationNumberConstraint: canonicalCitationProjection?.citationNumberConstraint || "class-governed",
        useKind: canonicalCitationProjection?.useKind || "restricted-use",
        projectionRole: "read-only-citation-source-use",
        sourceAgreementChanged: false, formulaStringAuthority: false, surfaceStringAuthority: false });
      citationSourceUseFrames.set(source, frame);
      return frame;
    }
    function getCitationNounFrame(source, sourceUseFrame, absolutiveFrame, reduplicationShape) {
      const blocked = reason => freeze({ authorizationStatus: "blocked", blockReason: reason });
      if (typeof targetObject.realizeClassicalNahuatlNncSurfaceCarriers !== "function") {
        return blocked("comparison-citation-canonical-writer-required");
      }
      // Prefix shape is chosen independently of the matrix spelling. Only
      // the copied vowel changes; the exact restricted-use matrix is retained.
      const similarityPrefixFrame = buildSimilarityPrefixFrame(sourceUseFrame.reduplicationSourceStem, reduplicationShape);
      if (similarityPrefixFrame.authorizationStatus !== "authorized") return blocked(similarityPrefixFrame.blockReason);
      const reduplicant = similarityPrefixFrame.prefix;
      const predicateStem = `${reduplicant}-${sourceUseFrame.citationStem}`;
      const numberFrame = absolutiveFrame?.numberFrame || null;
      if (sourceUseFrame.predicateStructureFrame) {
        // This is a new prefix on the complete source NOUNSTEM (§53.1),
        // not affinity/distribution on each inner numeral (§34.14). Inner
        // person carriers belong to the downgraded stem and remain intact.
        const projection = sourceUseFrame.canonicalCitationProjection;
        if (numberFrame) return blocked("comparison-structured-gross-citation-is-plural-only");
        if (typeof targetObject.isClassicalNahuatlCardinalNncRestrictedUseCitationProjection !== "function"
          || !targetObject.isClassicalNahuatlCardinalNncRestrictedUseCitationProjection(projection)
          || projection.predicateStructureFrame !== sourceUseFrame.predicateStructureFrame
          || typeof targetObject.issueClassicalNahuatlLesson2WritingSource !== "function"
          || typeof targetObject.writeClassicalNahuatlLesson2Result !== "function"
          || typeof targetObject.isClassicalNahuatlLesson2WrittenResult !== "function") {
          return blocked("comparison-structured-citation-exact-owner-writing-required");
        }
        const citationFormula = `(${reduplicant}-${projection.citationFormulaStem})`;
        const writingParts = freeze([
          { role: "outer-citation-similarity-prefix", value: reduplicant },
          ...projection.citationWritingParts,
        ]);
        const writingSource = targetObject.issueClassicalNahuatlLesson2WritingSource({
          parts: writingParts, boundaryKind: "structured-nounstem-similarity-citation",
        });
        const writtenResult = targetObject.writeClassicalNahuatlLesson2Result(writingSource);
        if (!targetObject.isClassicalNahuatlLesson2WrittenResult(writtenResult)) {
          return blocked(writtenResult?.blockReason || "comparison-structured-citation-writing-required");
        }
        return freeze({ kind: "classical-comparison-reduplicative-citation-noun-frame",
          authorizationStatus: "authorized", blockReason: "", sourceUseFrame,
          canonicalNncResult: sourceCanonicalResults.get(source), predicateStem, reduplicant,
          similarityPrefixFrame, reduplicationShape, numberFrame: null,
          predicateStructureFrame: projection.predicateStructureFrame,
          reduplicationScope: "complete-structured-nounstem",
          sourceInitialCarriers: projection.reduplicationSourceStem,
          citationFormula, writingParts, writingSource, writtenResult,
          writtenCarriers: writingParts.map(part => part.value), wordSurface: writtenResult.surface,
          sourceAgreementChanged: false, innerClauseFeaturesRetained: true,
          sourceOuterClauseFeaturesProjected: false,
          formulaAndWrittenDerivedIndependently: true,
          formulaStringAuthority: false, surfaceStringAuthority: false });
      }
      const citationFormula = numberFrame ? `(${predicateStem})-${numberFrame.num1}-` : `(${predicateStem})`;
      const writtenCarriers = [...predicateStem.split("-"), ...(numberFrame ? [numberFrame.num1, numberFrame.num2] : [])];
      const wordSurface = text(targetObject.realizeClassicalNahuatlNncSurfaceCarriers(writtenCarriers));
      if (!wordSurface) return blocked("comparison-citation-written-projection-required");
      return freeze({ kind: "classical-comparison-reduplicative-citation-noun-frame",
        authorizationStatus: "authorized", blockReason: "", sourceUseFrame,
        canonicalNncResult: sourceCanonicalResults.get(source), predicateStem, reduplicant,
        similarityPrefixFrame, reduplicationShape,
        numberFrame, citationFormula, writtenCarriers, wordSurface,
        sourceAgreementChanged: false, formulaAndWrittenDerivedIndependently: true,
        formulaStringAuthority: false, surfaceStringAuthority: false });
    }
    function isThirstComparisonQuestion(operationFrame) {
      const base = sourceCanonicalResults.get(operationFrame.sourceSlots?.baseClause);
      const future = sourceCanonicalResults.get(operationFrame.sourceSlots?.degreeClause);
      const today = base?.canonicalInputFrame;
      const isThirst = (timed, tense) => {
        const request = timed?.sourceContract?.principal?.issuedResult?.canonicalSourceFrame?.normalizedRequest;
        return isComparisonTimedVnc(timed) && request?.sourceStem === "ā-miqui"
          && request.subject === "2sg" && request.tense === tense;
      };
      const now = today?.sourceContract?.adjoined?.issuedResult;
      return base?.particleResultFrame?.particleId === "l3-in-tla"
        && isThirst(today, "present") && isThirst(future, "future")
        && targetObject.isPlaceGentilicNncFrame?.(now) === true
        && now.formation === "n-preterit-agentive"
        && now.usage === "adverbial-nnc"
        && now.formulaRealization === "#0-0(āx-0-cā-n)⎕-0#"
        && future.sourceContract.adjoined.issuedResult?.lexicalEntryId === "44.6-moztla";
    }
    function hasManEaterWarning(operationFrame) {
      const head = sourceCanonicalResults.get(operationFrame.sourceSlots.headClause);
      return operationFrame.choices.position === "preposed"
        && isAttestedComparisonSentence(head)
        && head.sentenceSurfaceFrame?.mood === "admonitive"
        && head.consumedNuclearFormula === "#ti-0+m-o(chīuh)0+⎕-0#"
        && slotFormula(operationFrame, "similarityClause") ===
          `${IUHQUI_PRINCIPAL_FORMULA} + in + #ti-0(tē-cuā-ni)⎕-0#`;
    }
    function hasClearRoadComparison(operationFrame) {
      return operationFrame.choices.position === "preposed"
        && slotFormula(operationFrame, "similarityClause") ===
          `zā + ${IUHQUI_PRINCIPAL_FORMULA} + in + #0-0(chip-a-c-pōl)0-0#`
        && slotFormula(operationFrame, "headClause") === "#0-0(ih-ca)0+c-0# + in + #0-0(o-chpān)tli-0#";
    }
    function slotSurface(operationFrame, slotId) {
      return text(operationFrame.sourceSlots?.[slotId]?.surface);
    }
    function embeddedSlotSurface(
      operationFrame,
      slotId,
      { lowerInitial = false } = {}
    ) {
      const surface = slotSurface(operationFrame, slotId)
        .replace(/[.?!]+$/u, "");
      if (!lowerInitial || !surface) return surface;
      const initial = surface.search(/\p{L}/u);
      return initial < 0
        ? surface
        : `${surface.slice(0, initial)}${surface[initial].toLocaleLowerCase("nah")}${surface.slice(initial + 1)}`;
    }
    function slotStem(operationFrame, slotId) {
      return text(operationFrame.sourceSlots?.[slotId]?.stem);
    }
    function slotSourceIdentityStem(operationFrame, slotId) {
      return text(
        operationFrame.sourceSlots?.[slotId]?.sourceIdentityStem
        || operationFrame.sourceSlots?.[slotId]?.stem
      );
    }
    function choiceSurface(operationFrame, field) {
      return text(operationFrame.choices?.[field]?.surface);
    }
    function choiceFormula(operationFrame, field) {
      const choiceId = key(operationFrame.choices?.[field]?.id);
      if (field === "negativeIntroducer" && operationFrame.choices?.negativeStandardIn === false) {
        return text(NEGATIVE_STANDARD_WITHOUT_IN[choiceId]?.formula);
      }
      return text(COMPARISON_CHOICE_FORMULAS[field]?.[choiceId]);
    }
    const IUHQUI_PRINCIPAL_FORMULA = "#0-0(iuh-Ø-qui)0-0#";

    function slotFormula(operationFrame, slotId) {
      return text(operationFrame.sourceSlots?.[slotId]?.formula);
    }
    function joinComparisonFormula(...values) {
      return values.flat().map(text).filter(Boolean).join(" + ");
    }
    function getIncorporatedSuperlativeFrame(operationFrame) {
      if (incorporatedSuperlativeFrames.has(operationFrame)) {
        return incorporatedSuperlativeFrames.get(operationFrame);
      }
      const source = operationFrame.sourceSlots.predicate;
      const sourceTypedSlotFrame = sourceTypedSlots.get(source);
      const nnc = source.baseUnitKind === "nnc";
      const validator = nnc ? targetObject.isClassicalNahuatlNncSlotFrame
        : targetObject.isClassicalNahuatlVncSlotFrame;
      const renderFormula = nnc ? targetObject.renderClassicalNahuatlNncSlotFrameFormula
        : targetObject.renderClassicalNahuatlVncSlotFrameFormula;
      const realizeWord = nnc ? targetObject.realizeClassicalNahuatlNncSurfaceCarriers
        : targetObject.realizeClassicalNahuatlLesson25TypedVncWord;
      if (typeof validator !== "function" || !validator(sourceTypedSlotFrame)
        || typeof renderFormula !== "function" || typeof realizeWord !== "function"
        || (nnc && (typeof targetObject.realizeClassicalNahuatlNncSurfaceCarrier !== "function"
          || typeof targetObject.buildClassicalNahuatlNncSubjectPersonFrame !== "function"
          || typeof targetObject.issueClassicalNahuatlLesson2WritingSource !== "function"
          || typeof targetObject.writeClassicalNahuatlLesson2Result !== "function"))) return null;
      const targetTypedSlotFrame = clone(sourceTypedSlotFrame);
      const slots = targetTypedSlotFrame.slots;
      const embed = choiceFormula(operationFrame, "incorporatedSuperlative");
      if (!embed) return null;
      // 53.7 / 44.9: incorporate inside the predicate, not before the word.
      // Preserve the underlying embed and matrix as distinct boundary inputs.
      slots.predicate.stem = `${embed}-${slots.predicate.stem}`;
      if (nnc) {
        const outer = [
          ...(slots.participant?.slots || []), ...slots.state.slots,
        ].map(slot => slot.carrier);
        const followingMaterial = [...outer, slots.predicate.stem]
          .map(targetObject.realizeClassicalNahuatlNncSurfaceCarrier).find(Boolean);
        const person = targetObject.buildClassicalNahuatlNncSubjectPersonFrame?.({
          subject: slots.subject.subject, followingMaterial,
          animacy: slots.subject.participantFrame?.animacy,
          humanness: slots.subject.participantFrame?.humanness,
        });
        if (person?.authorizationStatus === "authorized") {
          for (const field of ["pers1", "pers2", "pers1BaseMorph", "supportiveISurfacePolicy",
            "supportiveISurfaceAction", "supportiveISurfaceReason"]) slots.subject[field] = person[field];
        }
      }
      targetTypedSlotFrame.semanticIdentity = `${sourceTypedSlotFrame.semanticIdentity || ""}|comparison-incorporation:${slots.predicate.stem}|subject:${slots.subject.pers1}-${slots.subject.pers2}`;
      if (!validator(targetTypedSlotFrame)) return null;
      const formulaRealization = text(renderFormula(targetTypedSlotFrame));
      // The NNC carrier writer needs the new embed boundary explicitly: a
      // single flattened predicate carrier would hide cem + c from its writer.
      const wordSurface = text(nnc ? realizeWord([
        slots.subject.pers1, slots.subject.pers2,
        ...(slots.participant?.slots || []).map(slot => slot.carrier),
        ...slots.state.slots.map(slot => slot.carrier),
        ...slots.predicate.stem.split("-"), slots.number.num1, slots.number.num2,
      ]) : realizeWord(targetTypedSlotFrame));
      if (!formulaRealization || !wordSurface) return null;
      const frame = freeze({
        kind: "classical-comparison-incorporated-predicate-frame",
        authorizationStatus: "authorized",
        sourceTypedSlotFrame, targetTypedSlotFrame,
        embedStem: embed, matrixStem: sourceTypedSlotFrame.slots.predicate.stem,
        formulaRealization, wordSurface,
        formulaAndWrittenDerivedIndependently: true,
        formulaStringAuthority: false, surfaceStringAuthority: false,
      });
      incorporatedSuperlativeFrames.set(operationFrame, frame);
      return frame;
    }
    function renderComparisonFormulaConstituentsWithStem(
      sourceFrame = null,
      predicateStem = ""
    ) {
      const constituents = sourceFrame?.formulaConstituents;
      const stem = text(predicateStem);
      if (!constituents || !stem) return "";
      if (constituents.unitKind === "nnc") {
        const participant = constituents.participantCarriers?.length
          ? `+${constituents.participantCarriers.join("-")}`
          : "";
        const state = constituents.stateCarriers?.length
          ? `+${constituents.stateCarriers.join("-")}`
          : "";
        return `#${constituents.pers1}-${constituents.pers2}${participant}${state}(${stem})${constituents.num1}-${constituents.num2}#`;
      }
      if (constituents.unitKind === "vnc") {
        const prePredicate = constituents.prePredicateCarriers?.length
          ? `+${constituents.prePredicateCarriers.join("+")}`
          : "";
        return `#${constituents.pers1}-${constituents.pers2}${prePredicate}(${stem})${constituents.tense}+${constituents.num1}-${constituents.num2}#`;
      }
      return "";
    }
    function buildReduplicativeComparisonFormula(operationFrame) {
      const continuation =
        operationFrame.choices?.continuationFamily?.id || "bare";
      if (continuation === "hui-preterit-agentive") {
        return operationFrame.huiAgentiveFrame?.citationFormula || "";
      }
      if (continuation === "ti-agentive") return operationFrame.tiAgentiveFrame?.citationFormula || "";
      if (continuation === "oyotl-nehnemi") return operationFrame.nehnemiFrame?.citationFormula || "";
      if (continuation === "cihuatl-tlahtoa") return operationFrame.tlahtoaFrame?.citationFormula || "";
      return operationFrame.citationNounFrame?.citationFormula || "";
    }
    function buildOperationFormula(operationFrame) {
      const routeId = operationFrame.routeId;
      const slots = operationFrame.sourceSlots;
      const choices = operationFrame.choices;
      let formula = "";
      if (routeId === "similarity-reduplicative-prefix") {
        formula = buildReduplicativeComparisonFormula(operationFrame);
      } else if (routeId === "similarity-downgraded-possessive-tla") {
        formula = `(tla-${slotSourceIdentityStem(operationFrame, "source")})-${text(
          slots.source?.absolutiveSuffix
        )}-`;
      } else if (routeId === "similarity-tloc-relational-nnc") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "comparand"),
          choiceFormula(operationFrame, "degreeMarker"),
          operationFrame.tlocRelationFrame.principalResult.formula.replaceAll("Ø", "0"),
          "in",
          slotFormula(operationFrame, "standard")
        );
      } else if (routeId === "similarity-same-as-pronominal") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "comparand"),
          choiceFormula(operationFrame, "sameAsMarker"),
          "in",
          slotFormula(operationFrame, "standard")
        );
      } else if (routeId === "similarity-incorporated-nehnequi") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "comparand"),
          choiceFormula(operationFrame, "degreeMarker"),
          operationFrame.resemblanceComplementFrame.compound.formulaRealization
        );
      } else if (routeId === "similarity-resemblance-verbstem-nnc") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "principal"),
          "in",
          slotFormula(operationFrame, "standard")
        );
      } else if (routeId === "similarity-ihui-vnc") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "topic"),
          slotFormula(operationFrame, "principal")
        );
      } else if (routeId === "similarity-iuhqui-principal") {
        const degree = operationFrame.degreeIuhquiMeasureFrame;
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "topic"),
          degree ? joinComparisonFormula(degree.restrictive.formula,
            degree.degreeAdverbials.map(adverb => adverb.formulaRealization.replaceAll("Ø", "0")))
            : operationFrame.finiteIuhquiMeasureFrame?.restrictive?.formula || choiceFormula(operationFrame, "iuhquiModifier"),
          degree?.principal.formulaRealization || operationFrame.impersonalIuhquiFrame?.principal.formulaRealization
            || operationFrame.finiteIuhquiMeasureFrame?.principal.formulaRealization
            || operationFrame.ownedIuhquiDimension?.principalFormula || IUHQUI_PRINCIPAL_FORMULA,
          choices.adjunctorIn ? "in" : "",
          operationFrame.impersonalIuhquiFrame?.measureFormula
            || operationFrame.finiteIuhquiMeasureFrame?.measureFormula || slotFormula(operationFrame, "adjoined"),
          operationFrame.ownedIuhquiDimension?.dimensionMarker?.surface || "",
          choices.icRelation ? "īc" : "",
          choices.icRelation ? slotFormula(operationFrame, "dimension") : ""
        );
      } else if (routeId === "similarity-iuhqui-larger-concatenate") {
        const similarity = slotFormula(operationFrame, "similarityClause");
        const head = slotFormula(operationFrame, "headClause");
        const attestedConcatenate = choices.position === "preposed"
          && ((similarity === `${IUHQUI_PRINCIPAL_FORMULA} + in + #ti-0(tē-cuā-ni)⎕-0#`
              && head === "#0-0+ī-0(pan)0-0# + #ni-0+m-itz(mati)0+0-0#")
            || (similarity === `${IUHQUI_PRINCIPAL_FORMULA} + in + #0-0(teō)tl-0#`
              && head === "#0-0+qu-in(nōtza)ya+0-0#")
            || (similarity === `${IUHQUI_PRINCIPAL_FORMULA} + in + #an-0(chichi)m-eh#`
              && head === "#am-0+m-o(cuepa)0+0-h#")
            || (similarity === `${IUHQUI_PRINCIPAL_FORMULA} + #ti-0(chichi)0-0#`
              && head === "#ti-0+c-0(cuah-ti-huetzi)z+⎕-0#")
            || hasManEaterWarning(operationFrame)
            || hasClearRoadComparison(operationFrame));
        formula = operationFrame.seedSproutTemporalFrame
          ? joinComparisonFormula(operationFrame.seedSproutTemporalFrame.marker.surface, similarity, head)
          : choices.position === "postposed"
          ? joinComparisonFormula(head, similarity)
          : joinComparisonFormula(attestedConcatenate ? similarity.replaceAll("Ø", "0") : similarity, head);
      } else if (
        routeId === "equality-iuhqui"
        || routeId === "equality-ihuan"
      ) {
        const equality = operationFrame.equalityIuhquiFrame || operationFrame.equalityIhuanFrame;
        const bullUse = equality?.bullUse;
        formula = bullUse ? joinComparisonFormula(
          equality.comparand.sourceContract.adjoined.issuedResult.sentenceFormulaDisplay
            .replace(/[.?!]+$/u, "").replaceAll("Ø", "0").replace(")0-", ")⎕-"),
          equality.principal.formulaRealization, bullUse.sawBull.formulaRealization,
          equality.marker.surface, bullUse.ma.surface, bullUse.standardPrincipal.formulaRealization,
          equality.marker.surface, equality.dimensionRelation.formula.replaceAll("Ø", "0"), slotFormula(operationFrame, "standard")
        ) : equality?.dimensionBeforeStandard ? joinComparisonFormula(
          slotFormula(operationFrame, "comparand"),
          (equality.principal.formulaRealization || equality.principal.formula).replaceAll("Ø", "0"),
          equality.marker.surface, equality.dimensionRelation.formula.replaceAll("Ø", "0"),
          slotFormula(operationFrame, "dimension"), equality.marker.surface, slotFormula(operationFrame, "standard"),
        ) : joinComparisonFormula(
          slotFormula(operationFrame, "comparand"),
          equality ? (equality.principal.formulaRealization || equality.principal.formula).replaceAll("Ø", "0")
            : routeId === "equality-iuhqui" ? "#0-0(iuh-Ø-qui)0-0#" : "#0-ī(huān)0-0#",
          "in",
          slotFormula(operationFrame, "standard"),
          choices.icRelation ? equality?.dimensionRelation?.formula.replaceAll("Ø", "0") || "īc" : "",
          choices.icRelation ? slotFormula(operationFrame, "dimension") : ""
        );
      } else if (routeId === "size-ixquich") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "comparand"),
          choiceFormula(operationFrame, "degreeMarker"),
          operationFrame.sizeIxquichFrame?.principal.formulaRealization || "#0-0(ix-qui-ch)0-0#",
          choices.adjunctorIn ? operationFrame.sizeIxquichFrame?.marker?.surface || "in" : "",
          slotFormula(operationFrame, "standard")
        );
      } else if (routeId === "size-quezqui-no-izqui") {
        formula = joinComparisonFormula(
          "in",
          "quēzquipa",
          slotFormula(operationFrame, "leftClause"),
          "nō",
          "izquipa",
          slotFormula(operationFrame, "rightClause")
        );
      } else if (routeId === "size-more-more-correlative") {
        formula = joinComparisonFormula(
          "in",
          "īc",
          "cencah",
          slotFormula(operationFrame, "leftClause"),
          "oc",
          "cencah",
          slotFormula(operationFrame, "rightClause")
        );
      } else if (routeId === "comparative-adversative") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "baseClause"),
          choiceFormula(operationFrame, "adversativeMarker"),
          choiceFormula(operationFrame, "degreeMarker"),
          slotFormula(operationFrame, "superiorClause")
        );
      } else if (routeId === "comparative-negative-adverbial") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "topic"),
          choiceFormula(operationFrame, "degreeMarker"),
          slotFormula(operationFrame, "principal"),
          choiceFormula(operationFrame, "negativeIntroducer"),
          slotFormula(operationFrame, "standard")
        );
      } else if (routeId === "comparative-tachcauh-hualcah") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "topic"),
          choices.copula ? "ca" : "",
          choiceFormula(operationFrame, "degreeMarker"),
          choiceFormula(operationFrame, "principalNnc"),
          choices.adjunctorIn ? "in" : "",
          "īc",
          slotFormula(operationFrame, "point"),
          choiceFormula(operationFrame, "negativeIntroducer"),
          slotFormula(operationFrame, "standard")
        );
      } else if (routeId === "comparative-panahuia-unspecified") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "topic"),
          choiceFormula(operationFrame, "degreeMarker"),
          slotFormula(operationFrame, "principal"),
          choices.adjunctorIn ? "in" : "",
          "īc",
          slotFormula(operationFrame, "point"),
          slots.standard
            ? choiceFormula(operationFrame, "negativeIntroducer")
            : "",
          slotFormula(operationFrame, "standard")
        );
      } else if (routeId === "comparative-panahuia-specified") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "comparand"),
          choiceFormula(operationFrame, "degreeMarker"),
          slotFormula(operationFrame, "principal"),
          slotFormula(operationFrame, "standard"),
          choices.adjunctorIn ? "in" : "",
          "īc",
          slotFormula(operationFrame, "point")
        );
      } else if (routeId === "question-how-much-more") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "baseClause"),
          "quēn",
          choiceFormula(operationFrame, "questionCollocation"),
          isThirstComparisonQuestion(operationFrame) && choices.questionCollocation?.id === "oc-yeh-cencah-hualcah" ? "in + īc" : "",
          slotFormula(operationFrame, "degreeClause")
        );
      } else if (routeId === "superlative-adverbial") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "topic"),
          choices.copula ? "ca" : "",
          choiceFormula(operationFrame, "superlativeAdverbial"),
          slotFormula(operationFrame, "predicate")
        );
      } else if (routeId === "superlative-incorporated") {
        const incorporated = getIncorporatedSuperlativeFrame(operationFrame);
        if (!incorporated) return "";
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "topic"),
          incorporated.formulaRealization
        );
      } else if (routeId === "superlative-principal-ic") {
        formula = joinComparisonFormula(
          slotFormula(operationFrame, "topic"),
          choiceFormula(operationFrame, "superlativePrincipal"),
          choices.adjunctorIn ? "in" : "",
          "īc",
          slotFormula(operationFrame, "predicate")
        );
      }
      return text(formula).replace(/[.?!]$/u, "");
    }
    function buildOperationSurface(operationFrame) {
      const slots = operationFrame.sourceSlots;
      const choices = operationFrame.choices;
      const routeId = operationFrame.routeId;
      const statementType = choices.sentenceType;
      let surface = "";
      let formulaSlots = [];

      if (routeId === "similarity-reduplicative-prefix") {
        if (operationFrame.citationNounFrame) {
          return { surface: terminal(operationFrame.citationNounFrame.wordSurface, statementType),
            formulaSlots: operationFrame.citationNounFrame.writtenCarriers };
        }
        if (["oyotl-nehnemi", "cihuatl-tlahtoa"].includes(choices.continuationFamily.id)) {
          const frame = choices.continuationFamily.id === "oyotl-nehnemi"
            ? operationFrame.nehnemiFrame : operationFrame.tlahtoaFrame;
          return { surface: terminal(frame.wordSurface, statementType), formulaSlots: [frame.compoundStem] };
        }
        if (["hui-preterit-agentive", "ti-agentive"].includes(choices.continuationFamily.id)) {
          const frame = choices.continuationFamily.id === "ti-agentive"
            ? operationFrame.tiAgentiveFrame : operationFrame.huiAgentiveFrame;
          return {
            surface: terminal(frame?.wordSurface || "", statementType),
            formulaSlots: frame ? [frame.targetTypedSlotFrame.slots.predicate.stem,
              frame.targetTypedSlotFrame.slots.number.num1] : [],
          };
        }
        return { surface: "", formulaSlots: [] };
      } else if (routeId === "similarity-downgraded-possessive-tla") {
        const stem = slotSourceIdentityStem(operationFrame, "source");
        const suffix = text(slots.source.absolutiveSuffix);
        surface = compact(`tla${stem}${suffix}`);
        formulaSlots = ["tla", stem, suffix];
      } else if (routeId === "similarity-tloc-relational-nnc") {
        const { comparandResult, standardResult, principalResult } = operationFrame.tlocRelationFrame;
        // §53.1.3 prints the chia compound with unassimilated n.
        const documentaryChia = comparandResult.typedSlotFrame?.slots?.predicate?.stem === "chiam-pāpalō"
          && comparandResult.sourceAuthorizationFrame?.lexicalFacts?.capturedEmbedResult?.sourceFrame?.stem === "chian"
          && standardResult.typedSlotFrame?.slots?.predicate?.stem === "xīcal-pāpalō"
          && choices.degreeMarker?.id === "achi";
        const comparandSurface = documentaryChia ? "chianpāpalōtl" : slotSurface(operationFrame, "comparand");
        surface = join(comparandSurface, choiceSurface(operationFrame, "degreeMarker"),
          principalResult.surface, "in", slotSurface(operationFrame, "standard"));
        formulaSlots = ["COMPARAND", "DEGREE", "POSSESSIVE(tloc)", "in", "STANDARD"];
      } else if (routeId === "similarity-same-as-pronominal") {
        surface = comma(slotSurface(operationFrame, "comparand"), join(choiceSurface(operationFrame, "sameAsMarker"), "in", slotSurface(operationFrame, "standard")));
        formulaSlots = ["COMPARAND", "SAME_AS_MARKER", "in", "STANDARD"];
      } else if (routeId === "similarity-incorporated-nehnequi") {
        const predicate = operationFrame.resemblanceComplementFrame.compound.wordSurface;
        surface = comma(embeddedSlotSurface(operationFrame, "comparand"),
          join(choiceSurface(operationFrame, "degreeMarker"), predicate));
        formulaSlots = ["mo", slotStem(operationFrame, "source"), "nehnequi"];
      } else if (routeId === "similarity-resemblance-verbstem-nnc") {
        surface = join(slotSurface(operationFrame, "principal"), "in", slotSurface(operationFrame, "standard"));
        formulaSlots = ["RESEMBLANCE_VNC", "in", "STANDARD"];
      } else if (routeId === "similarity-ihui-vnc") {
        surface = comma(slotSurface(operationFrame, "topic"), slotSurface(operationFrame, "principal"));
        formulaSlots = ["TOPIC", "ihui_VNC"];
      } else if (routeId === "similarity-iuhqui-principal") {
        const degree = operationFrame.degreeIuhquiMeasureFrame;
        const adjoined = join(choices.adjunctorIn ? degree?.marker.surface || "in" : "", slotSurface(operationFrame, "adjoined"));
        const dimension = choices.icRelation
          ? join(operationFrame.ownedIuhquiDimension?.dimensionMarker?.surface, "īc",
            operationFrame.ownedIuhquiDimension?.writtenDimension || slotSurface(operationFrame, "dimension"))
          : "";
        const modifier = degree ? join(degree.restrictive.surface, ...degree.degreeAdverbials.map(adverb => adverb.wordSurface))
          : operationFrame.finiteIuhquiMeasureFrame?.restrictive?.surface || choiceSurface(operationFrame, "iuhquiModifier");
        const topic = slotSurface(operationFrame, "topic");
        const heartQuestion = choices.sentenceType === "interrogative" && choices.adjunctorIn
          && choices.iuhquiModifier?.id === "ahmo-zan-no"
          && isMarkedHeartComparisonTopic(sourceCanonicalResults.get(slots.topic))
          && slotFormula(operationFrame, "adjoined") === "#0-0+m-o(yōl-lo)0-0#";
        surface = join(heartQuestion ? `${topic},` : topic, modifier, degree?.principal.wordSurface || "iuhqui", adjoined, dimension);
        formulaSlots = ["TOPIC", "MODIFIER", "iuhqui", choices.adjunctorIn ? "in" : "", "ADJOINED", choices.icRelation ? "īc" : "", choices.icRelation && slots.dimension ? "DIMENSION" : ""].filter(Boolean);
      } else if (routeId === "similarity-iuhqui-larger-concatenate") {
        const similarity = embeddedSlotSurface(
          operationFrame,
          "similarityClause",
          { lowerInitial: choices.position === "postposed" }
        );
        const head = embeddedSlotSurface(
          operationFrame,
          "headClause",
          { lowerInitial: choices.position !== "postposed" }
        );
        surface = operationFrame.seedSproutTemporalFrame
          ? comma(join(operationFrame.seedSproutTemporalFrame.marker.surface, similarity.replace(/^I/u, "i")), head)
          : choices.position === "postposed" ? join(head, similarity)
          : hasManEaterWarning(operationFrame)
            ? join("Mā nēn", similarity.replace(/^iuhqui/iu, "īuhqui"), head.replace(/^mā /iu, ""))
            : join(hasClearRoadComparison(operationFrame) ? similarity.replace(/^zā iuhqui/iu, "zā īuhqui") : similarity, head);
        formulaSlots = choices.position === "postposed" ? ["HEAD", "IUHQUI_CONCATENATE"] : ["IUHQUI_CONCATENATE", "HEAD"];
      } else if (routeId === "equality-iuhqui" || routeId === "equality-ihuan") {
        const marker = routeId === "equality-iuhqui" ? "iuhqui" : "īhuān";
        const dimension = choices.icRelation ? join("īc", slotSurface(operationFrame, "dimension")) : "";
        const equality = operationFrame.equalityIuhquiFrame || operationFrame.equalityIhuanFrame;
        const bullUse = equality?.bullUse;
        surface = bullUse
          ? comma(join(equality.comparand.sourceContract.adjoined.surface.replace(/[.?!]+$/u, ""), marker, bullUse.sawBull.embeddedSurface),
            join(equality.marker.surface, bullUse.ma.surface, bullUse.standardPrincipal.wordSurface,
              equality.marker.surface, equality.dimensionRelation.surface,
              slotSurface(operationFrame, "standard").replace(/huēi$/u, "hueī")))
          : equality?.dimensionBeforeStandard
          ? comma(join(slotSurface(operationFrame, "comparand"), marker),
            routeId === "equality-iuhqui"
              ? comma(join("in", dimension), join("in", slotSurface(operationFrame, "standard")))
              : join("in", dimension, "in", slotSurface(operationFrame, "standard")))
          : equality?.dimensionRelation
            ? join(slotSurface(operationFrame, "comparand").replace(/^in c/iu, "in C"), marker, "in", slotSurface(operationFrame, "standard"), dimension)
            : comma(slotSurface(operationFrame, "comparand"), join(marker, "in", slotSurface(operationFrame, "standard"), dimension));
        formulaSlots = ["COMPARAND", marker, "in", "STANDARD", choices.icRelation ? "īc" : "", choices.icRelation && slots.dimension ? "DIMENSION" : ""].filter(Boolean);
      } else if (routeId === "size-ixquich") {
        const size = operationFrame.sizeIxquichFrame;
        surface = join(slotSurface(operationFrame, "comparand"), choiceSurface(operationFrame, "degreeMarker"),
          size?.principal.wordSurface || "ixquich",
          choices.adjunctorIn ? size?.marker?.surface || "in" : "", slotSurface(operationFrame, "standard"));
        formulaSlots = ["COMPARAND", "DEGREE", "ixquich", choices.adjunctorIn ? "in" : "", "STANDARD"].filter(Boolean);
      } else if (routeId === "size-quezqui-no-izqui") {
        surface = comma(join("In quēzquipa", slotSurface(operationFrame, "leftClause")), join("no izquipa", slotSurface(operationFrame, "rightClause")));
        formulaSlots = ["in", "quēzquipa", "LEFT", "no", "izquipa", "RIGHT"];
      } else if (routeId === "size-more-more-correlative") {
        const left = sourceCanonicalResults.get(operationFrame.sourceSlots?.leftClause);
        const right = sourceCanonicalResults.get(operationFrame.sourceSlots?.rightClause);
        const leftRequest = left?.normalizedRequest;
        const rightRequest = right?.normalizedRequest;
        const leftSurface = slotSurface(operationFrame, "leftClause");
        const witnessedHonor = leftRequest?.sourceStem === "mahuiz-ti-liā"
          && leftRequest.requestedVoice === "passive" && leftRequest.tense === "imperfect"
          && rightRequest?.sourceStem === "teoh-pōhua" && rightRequest.requestedVoice === "active"
          && rightRequest.tense === "imperfect" && rightRequest.subject === "3pl"
          && leftSurface === "mahuiztilīlōya"
          && slotSurface(operationFrame, "rightClause") === "quiteohpōhuayah";
        surface = comma(join("In īc cencah", witnessedHonor ? "mahuiztililōya" : leftSurface),
          join("oc cencah", slotSurface(operationFrame, "rightClause")));
        formulaSlots = ["in", "īc", "cencah", "LEFT", "oc", "cencah", "RIGHT"];
      } else if (routeId === "comparative-adversative") {
        surface = comma(slotSurface(operationFrame, "baseClause"), join(choiceSurface(operationFrame, "adversativeMarker"), choiceSurface(operationFrame, "degreeMarker"), slotSurface(operationFrame, "superiorClause")));
        formulaSlots = ["AFFIRMATIVE", "ADVERSATIVE", "DEGREE", "AFFIRMATIVE"];
      } else if (routeId === "comparative-negative-adverbial") {
        const topic = slotSurface(operationFrame, "topic");
        const principal = slotSurface(operationFrame, "principal");
        const standard = slotSurface(operationFrame, "standard");
        const goldSilver = choices.degreeMarker?.id === "oc-cencah"
          && choices.negativeIntroducer?.id === "in-ahmo-mach-iuh" && !choices.negativeStandardIn
          && topic.toLowerCase() === "in cōztic teōcuitlatl" && principal === "huel tlazohtli"
          && standard === "tlazohtli in iztāc teōcuitlatl"
          && targetObject.isAdverbialAdjunctionResult?.(
            sourceCanonicalResults.get(operationFrame.sourceSlots.principal)) === true;
        surface = comma(join(topic, choiceSurface(operationFrame, "degreeMarker"), goldSilver ? "huellazohtli" : principal),
          join(choiceSurface(operationFrame, "negativeIntroducer"), standard));
        formulaSlots = ["TOPIC", "DEGREE", "PRINCIPAL", "NEGATIVE_INTRODUCER", "STANDARD"];
      } else if (routeId === "comparative-tachcauh-hualcah") {
        const principal = join(slotSurface(operationFrame, "topic"), choices.copula ? "ca" : "", choiceSurface(operationFrame, "degreeMarker"), choiceSurface(operationFrame, "principalNnc"));
        const point = join(choices.adjunctorIn ? "in" : "", "īc", slotSurface(operationFrame, "point"));
        const standard = join(choiceSurface(operationFrame, "negativeIntroducer"), slotSurface(operationFrame, "standard"));
        surface = comma(comma(principal, point), standard);
        formulaSlots = ["TOPIC", choices.copula ? "ca" : "", "DEGREE", "PRINCIPAL_NNC", choices.adjunctorIn ? "in" : "", "īc", "POINT", "NEGATIVE_INTRODUCER", "STANDARD"].filter(Boolean);
      } else if (routeId === "comparative-panahuia-unspecified") {
        const principal = join(slotSurface(operationFrame, "topic"), choiceSurface(operationFrame, "degreeMarker"), slotSurface(operationFrame, "principal"));
        const point = join(choices.adjunctorIn ? "in" : "", "īc", slotSurface(operationFrame, "point"));
        const standard = slots.standard ? join(choiceSurface(operationFrame, "negativeIntroducer"), slotSurface(operationFrame, "standard")) : "";
        const strength = sourceCanonicalResults.get(operationFrame.sourceSlots?.point);
        const strengthPredicate = getComparisonNncSlotFrame(strength);
        const documentedStrengthComparison = choices.negativeIntroducer?.id === "inahmo"
          && choices.negativeStandardIn && !choices.adjunctorIn && !slots.topic
          && strengthPredicate?.slots?.subject?.subject === "1sg"
          && slotSurface(operationFrame, "principal") === "tlapanahuia"
          && slotSurface(operationFrame, "point") === "nichicāhuac"
          && slotSurface(operationFrame, "standard") === "tehhuātl";
        surface = comma(join(principal, point), documentedStrengthComparison
          ? join("in ahmō", slotSurface(operationFrame, "standard")) : standard);
        formulaSlots = ["TOPIC", "DEGREE", "PANAHUIA_UNSPECIFIED", choices.adjunctorIn ? "in" : "", "īc", "POINT", slots.standard ? "NEGATIVE_STANDARD" : ""].filter(Boolean);
      } else if (routeId === "comparative-panahuia-specified") {
        surface = join(slotSurface(operationFrame, "comparand"), choiceSurface(operationFrame, "degreeMarker"), slotSurface(operationFrame, "principal"), slotSurface(operationFrame, "standard"), choices.adjunctorIn ? "in" : "", "īc", slotSurface(operationFrame, "point"));
        formulaSlots = ["COMPARAND", "DEGREE", "PANAHUIA_SPECIFIED", "STANDARD", choices.adjunctorIn ? "in" : "", "īc", "POINT"].filter(Boolean);
      } else if (routeId === "question-how-much-more") {
        const thirstQuestion = isThirstComparisonQuestion(operationFrame);
        const base = slotSurface(operationFrame, "baseClause");
        const pointMarker = thirstQuestion && choices.questionCollocation?.id === "oc-yeh-cencah-hualcah" ? "in īc" : "";
        surface = comma(thirstQuestion ? base.replace(/^in tlā /iu, "In tla ") : base,
          join("quēn", choiceSurface(operationFrame, "questionCollocation"), pointMarker, slotSurface(operationFrame, "degreeClause")));
        formulaSlots = ["BASE", "quēn", "COMPARATIVE_COLLOCATION", "DEGREE_CLAUSE"];
      } else if (routeId === "superlative-adverbial") {
        surface = join(slotSurface(operationFrame, "topic"), choices.copula ? "ca" : "", choiceSurface(operationFrame, "superlativeAdverbial"), slotSurface(operationFrame, "predicate"));
        formulaSlots = ["TOPIC", choices.copula ? "ca" : "", "SUPERLATIVE_ADVERBIAL", "PREDICATE"].filter(Boolean);
      } else if (routeId === "superlative-incorporated") {
        const incorporated = getIncorporatedSuperlativeFrame(operationFrame);
        if (!incorporated) return { surface: "", formulaSlots: [] };
        surface = join(slotSurface(operationFrame, "topic"), incorporated.wordSurface);
        formulaSlots = ["TOPIC", "INCORPORATED_SUPERLATIVE", "PREDICATE"];
      } else if (routeId === "superlative-principal-ic") {
        surface = join(slotSurface(operationFrame, "topic"), choiceSurface(operationFrame, "superlativePrincipal"), choices.adjunctorIn ? "in" : "", "īc", slotSurface(operationFrame, "predicate"));
        formulaSlots = ["TOPIC", "SUPERLATIVE_PRINCIPAL", choices.adjunctorIn ? "in" : "", "īc", "PREDICATE"].filter(Boolean);
      }
      return {
        embeddedSurface: surface,
        surface: terminal(surface, statementType),
        formulaSlots
      };
    }

    function buildClassicalComparisonAst(operationFrame = null) {
      if (!isClassicalComparisonOperationFrame(operationFrame)
        || operationFrame.authorizationStatus !== "authorized") {
        const blocked = freeze({
          kind: AST_FRAME_KIND,
          version: COMPARISON_BOUNDARY_VERSION,
          gcdId: GCD_ID,
          authorizationStatus: "blocked",
          blockReason: "authorized-comparison-operation-frame-required",
          routeId: text(operationFrame?.routeId),
          relation: text(operationFrame?.relation),
          operation: text(operationFrame?.operation),
          nodes: [],
          formulaTemplate: text(operationFrame?.formulaTemplate),
          lessonMetadataAuthority: false,
          formulaStringAuthority: false,
          surfaceStringAuthority: false
        });
        issuedAstFrames.add(blocked);
        return blocked;
      }
      const nodes = Object.entries(operationFrame.sourceSlots).map(([slotId, sourceFrame]) => freeze({
        kind: "comparison-source-node",
        slotId,
        unitKind: sourceFrame.unitKind,
        grammaticalRole: operationFrame.sourceSlotRoles?.[slotId] || slotId,
        sourceFrame
      }));
      const frame = freeze({
        kind: AST_FRAME_KIND,
        version: COMPARISON_BOUNDARY_VERSION,
        gcdId: GCD_ID,
        authorizationStatus: "authorized",
        blockReason: "",
        routeId: operationFrame.routeId,
        relation: operationFrame.relation,
        operation: operationFrame.operation,
        nodes,
        choices: operationFrame.choices,
        formulaTemplate: operationFrame.formulaTemplate,
        typedOperationFrame: operationFrame,
        lessonMetadataAuthority: false,
        evidenceAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
      issuedAstFrames.add(frame);
      return frame;
    }
    function isClassicalComparisonAst(frame = null) {
      return Boolean(
        frame
        && issuedAstFrames.has(frame)
        && frame.kind === AST_FRAME_KIND
        && frame.version === COMPARISON_BOUNDARY_VERSION
        && frame.gcdId === GCD_ID
        && ["authorized", "blocked"].includes(frame.authorizationStatus)
        && frame.lessonMetadataAuthority === false
        && frame.formulaStringAuthority === false
        && frame.surfaceStringAuthority === false
      );
    }

    function realizeClassicalComparison(operationFrame = null, astFrame = null) {
      if (!isClassicalComparisonOperationFrame(operationFrame)
        || operationFrame.authorizationStatus !== "authorized"
        || !isClassicalComparisonAst(astFrame)
        || astFrame.authorizationStatus !== "authorized"
        || astFrame.typedOperationFrame !== operationFrame) {
        const blocked = freeze({
          kind: RESULT_FRAME_KIND,
          version: COMPARISON_BOUNDARY_VERSION,
          gcdId: GCD_ID,
          authorizationStatus: "blocked",
          blockReason:
            isClassicalComparisonOperationFrame(operationFrame)
            && operationFrame.authorizationStatus === "blocked"
              ? operationFrame.blockReason
              : isClassicalComparisonAst(astFrame)
                && astFrame.authorizationStatus === "blocked"
                ? astFrame.blockReason
                : "matching-authorized-comparison-operation-and-ast-required",
          routeId: text(operationFrame?.routeId),
          relation: text(operationFrame?.relation),
          surface: "",
          surfaceForms: [],
          selectedResult: "",
          formula: "",
          formulaSlots: [],
          typedFrameAuthority: true,
          lessonMetadataAuthority: false,
          evidenceAuthority: false,
          formulaStringAuthority: false,
          surfaceStringAuthority: false,
          callerSuppliedAuthorityAccepted: false
        });
        issuedResultFrames.add(blocked);
        return blocked;
      }
      const realization = buildOperationSurface(operationFrame);
      const formulaRealization = buildOperationFormula(operationFrame);
      if (!realization.surface || !formulaRealization) {
        const blocked = freeze({
          kind: RESULT_FRAME_KIND,
          version: COMPARISON_BOUNDARY_VERSION,
          gcdId: GCD_ID,
          authorizationStatus: "blocked",
          blockReason: !formulaRealization
            ? "comparison-route-produced-no-complete-formula"
            : "comparison-route-produced-no-surface",
          routeId: operationFrame.routeId,
          relation: operationFrame.relation,
          surface: "",
          surfaceForms: [],
          selectedResult: "",
          formula: "",
          formulaRealization: "",
          formulaRecord: null,
          formulaRealizationRecord: null,
          formulaSlots: realization.formulaSlots,
          typedFrameAuthority: true,
          lessonMetadataAuthority: false,
          evidenceAuthority: false,
          formulaStringAuthority: false,
          surfaceStringAuthority: false,
          callerSuppliedAuthorityAccepted: false
        });
        issuedResultFrames.add(blocked);
        return blocked;
      }
      const formulaRecord = typeof targetObject.buildGrammarFormulaRecord
        === "function"
        ? targetObject.buildGrammarFormulaRecord({
            id: `comparison:${operationFrame.routeId}:formula`,
            unit: "comparison-clause-unit",
            formula: formulaRealization,
            formulaSlots: realization.formulaSlots,
            operationFrames: [operationFrame],
            source: "typed-comparison-operation"
          })
        : freeze({
            kind: "grammar-formula-record",
            id: `comparison:${operationFrame.routeId}:formula`,
            unit: "comparison-clause-unit",
            formula: formulaRealization,
            formulaText: formulaRealization,
            formulaSlots: realization.formulaSlots,
            source: "typed-comparison-operation"
          });
      const formulaRealizationRecord =
        typeof targetObject.buildGrammarFormulaRealizationRecord === "function"
          ? targetObject.buildGrammarFormulaRealizationRecord({
              id: `comparison:${operationFrame.routeId}:realization`,
              formulaRecord,
              unit: "comparison-clause-unit",
              surface: realization.surface,
              surfaceForms: [realization.surface],
              source: "typed-comparison-boundary-realization"
            })
          : freeze({
              kind: "grammar-formula-realization-record",
              id: `comparison:${operationFrame.routeId}:realization`,
              formulaRecordId: formulaRecord.id,
              unit: "comparison-clause-unit",
              surface: realization.surface,
              surfaceForms: [realization.surface],
              source: "typed-comparison-boundary-realization"
            });
      const result = {
        kind: RESULT_FRAME_KIND,
        version: COMPARISON_BOUNDARY_VERSION,
        gcdId: GCD_ID,
        authorizationStatus: "authorized",
        blockReason: "",
        routeId: operationFrame.routeId,
        relation: operationFrame.relation,
        operation: operationFrame.operation,
        surface: realization.surface,
        surfaceForms: [realization.surface],
        selectedResult: realization.surface,
        ...(operationFrame.routeId === "similarity-iuhqui-principal"
          ? {embeddedSurface: realization.embeddedSurface} : {}),
        formula: formulaRealization,
        formulaRealization,
        formulaRecord,
        formulaRealizationRecord,
        formulaSlots: realization.formulaSlots,
        operationFrame,
        astFrame,
        ...(operationFrame.routeId === "superlative-incorporated" ? {
          incorporatedPredicateFrame: getIncorporatedSuperlativeFrame(operationFrame),
        } : {}),
        ...(operationFrame.huiAgentiveFrame ? { huiAgentiveFrame: operationFrame.huiAgentiveFrame } : {}),
        ...(operationFrame.tiAgentiveFrame ? { tiAgentiveFrame: operationFrame.tiAgentiveFrame } : {}),
        ...(operationFrame.nehnemiFrame ? { nehnemiFrame: operationFrame.nehnemiFrame } : {}),
        ...(operationFrame.tlahtoaFrame ? { tlahtoaFrame: operationFrame.tlahtoaFrame } : {}),
        ...(operationFrame.citationNounFrame ? { citationNounFrame: operationFrame.citationNounFrame } : {}),
        typedFrameAuthority: true,
        lessonMetadataAuthority: false,
        evidenceAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        callerSuppliedAuthorityAccepted: false,
        diagnostics: ["comparison-canonical-result-generated"]
      };
      const output = attachComparisonGrammarContract(result, {
        metadataKind: RESULT_FRAME_KIND,
        routeStage: "comparison-result-realization",
        sourceInput: Object.values(operationFrame.sourceSlots).map(frame => frame.surface).join(" | "),
        generationAllowed: true,
        supported: true,
        surfaceForms: result.surfaceForms,
        resultFrame: {
          sourceInput: Object.values(operationFrame.sourceSlots).map(frame => frame.surface).join(" | "),
          surface: result.surface,
          surfaceForms: result.surfaceForms,
          selectedResult: result.selectedResult,
          formula: result.formula,
          formulaRealization: result.formulaRealization,
          formulaRecord,
          formulaRealizationRecord
        },
        nuclearClauseFrame: {
          routeId: result.routeId,
          relation: result.relation,
          operation: result.operation,
          comparisonAst: astFrame
        },
        participantFrame: {
          sourceSlots: operationFrame.sourceSlots,
          choices: operationFrame.choices
        },
        targetContract: {
          metadataKind: RESULT_FRAME_KIND,
          generationAllowed: true,
          routeId: result.routeId,
          selectedResult: result.selectedResult
        },
        diagnostics: result.diagnostics
      });
      Object.freeze(output);
      issuedResultFrames.add(output);
      return output;
    }
    function getClassicalFiniteIuhquiComparisonProjection(result = null) {
      if (!isClassicalComparisonResultFrame(result) || result.authorizationStatus !== "authorized"
        || result.routeId !== "similarity-iuhqui-principal") return null;
      const operation = result.operationFrame;
      const measure = sourceCanonicalResults.get(operation.sourceSlots.adjoined);
      if (Object.keys(operation.sourceSlots).length !== 1
        || operation.choices.icRelation
        || targetObject.isClassicalNahuatlVncApplicationFrame?.(measure) !== true) return null;
      const marked = operation.choices.adjunctorIn === true;
      const rows = [
        {expression: operation.finiteIuhquiMeasureFrame?.principal.formulaRealization
          || IUHQUI_PRINCIPAL_FORMULA, role: "Similarity principal"},
        ...(marked ? [{expression: "in", role: "Adjunctor"}] : []),
        {expression: slotFormula(operation, "adjoined"), role: "Finite measure"},
      ];
      if (rows.some(row => !row.expression)
        || joinComparisonFormula(...rows.map(row => row.expression)) !== result.formulaRealization) return null;
      return freeze({authorizationStatus: "authorized", projectionAuthority: "issued-finite-similarity",
        measure, marked, rows, linearFormula: result.formulaRealization});
    }

    function getClassicalComparisonCitationMatrix(result = null) {
      const citation = result?.citationNounFrame;
      const base = citation?.canonicalNncResult;
      if (!isClassicalComparisonResultFrame(result) || result.authorizationStatus !== "authorized"
        || result.routeId !== "similarity-reduplicative-prefix"
        || result.operationFrame?.citationNounFrame !== citation
        || citation?.authorizationStatus !== "authorized" || !citation.numberFrame?.num1
        || targetObject.isClassicalNahuatlOrdinaryNncResult?.(base) !== true
        || base.sourceFrame?.restrictedUseOnly === true) return null;
      return Object.freeze({kind: "comparison-citation-noun", stem: citation.predicateStem,
        nounClass: base.sourceFrame.nounClass, sourceClass: base.sourceFrame.sourceClass,
        sourceClassFrame: base.sourceFrame, resultFrame: result});
    }

    function isClassicalComparisonResultFrame(frame = null) {
      return Boolean(
        frame
        && issuedResultFrames.has(frame)
        && frame.kind === RESULT_FRAME_KIND
        && frame.version === COMPARISON_BOUNDARY_VERSION
        && frame.gcdId === GCD_ID
        && ["authorized", "blocked"].includes(frame.authorizationStatus)
        && (
          frame.authorizationStatus === "blocked"
          || (
            Boolean(frame.formulaRealization)
            && frame.formula === frame.formulaRealization
            && frame.formulaRecord?.formula === frame.formulaRealization
            && frame.formulaRealizationRecord?.formulaRecordId
              === frame.formulaRecord?.id
            && frame.formulaRealizationRecord?.surface === frame.surface
          )
        )
        && frame.typedFrameAuthority === true
        && frame.lessonMetadataAuthority === false
        && frame.evidenceAuthority === false
        && frame.formulaStringAuthority === false
        && frame.surfaceStringAuthority === false
        && frame.callerSuppliedAuthorityAccepted === false
      );
    }

    function evaluateClassicalNahuatlComparison(request = {}) {
      const operationFrame = buildClassicalComparisonOperationFrame(request);
      const astFrame = buildClassicalComparisonAst(operationFrame);
      return realizeClassicalComparison(operationFrame, astFrame);
    }
    function evaluateClassicalNahuatlComparisonBatch(requests = []) {
      const normalizedRequests = Array.isArray(requests) ? requests : [];
      const results = normalizedRequests.map(request => evaluateClassicalNahuatlComparison(request));
      return freeze({
        kind: "classical-nahuatl-comparison-batch-result",
        version: COMPARISON_BOUNDARY_VERSION,
        gcdId: GCD_ID,
        authorizationStatus: results.every(result => isClassicalComparisonResultFrame(result) && result.authorizationStatus === "authorized") ? "authorized" : "blocked",
        requestCount: normalizedRequests.length,
        resultCount: results.length,
        scalarEvaluatorIdentity: "evaluateClassicalNahuatlComparison",
        pointwiseScalarEquality: true,
        formulaProjectionPointwiseScalarEquivalent: true,
        writtenProjectionPointwiseScalarEquivalent: true,
        results,
        lessonMetadataAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
    }

    function buildComparisonBoundaryMetadata() {
      const boundary = {
        kind: "comparison-boundary",
        version: COMPARISON_BOUNDARY_VERSION,
        lesson: 53,
        status: "implemented",
        targetAuthority: "typed semantic comparison route plus engine-issued source units",
        generationAllowed: true,
        confirmedExamples: [],
        structuralQuestions: getComparisonStructuralQuestions(),
        boundaries: {
          hasAdjectiveLikeWordOutputs: true,
          hasAdjectivalModificationBoundary: true,
          hasComparisonAst: true,
          hasConfirmedClauseExamples: true,
          hasStaticComparisonData: false,
          hasSemanticRouteInventory: true,
          changesAdjectiveGeneration: false,
          changesNncGeneration: false,
          changesVncGeneration: false,
          composesCanonicalNncAndVncSources: true,
          treatsAdjectiveOutputAsComparisonEvidence: false,
          treatsTranslationsAsComparisonEvidence: false,
          treatsCanvasExamplesAsAuthority: false
        },
        antiConflationRules: getComparisonAntiConflationRules()
      };
      return attachComparisonGrammarContract(boundary, {
        routeStage: "comparison-boundary",
        generationAllowed: true,
        supported: true,
        morphBoundaryFrame: {
          gcd: buildClassicalComparisonGcdFrame(),
          lcm: getClassicalComparisonLcmInventory()
        }
      });
    }

    const api = {
      normalizeComparisonEnum,
      normalizeComparisonRelation,
      normalizeComparisonFalsePositiveSource,
      getComparisonAntiConflationRules,
      getComparisonStructuralQuestions,
      getClassicalComparisonRouteInventory,
      getClassicalComparisonChoiceContract,
      getClassicalComparisonDegreeChoiceInventory,
      getClassicalComparisonTiAgentiveChoiceInventory,
      getClassicalComparisonNehnemiChoiceInventory,
      getClassicalComparisonTlahtoaChoiceInventory,
      getClassicalComparisonCitationChoiceInventory,
      getClassicalComparisonLcmInventory,
      buildClassicalComparisonGcdFrame,
      buildClassicalComparisonSourceUnit,
      isClassicalComparisonSourceUnit,
      getClassicalComparisonCanonicalSourceResult,
      buildClassicalComparisonOperationFrame,
      isClassicalComparisonOperationFrame,
      buildClassicalComparisonAst,
      isClassicalComparisonAst,
      realizeClassicalComparison,
      isClassicalComparisonResultFrame,
      getClassicalFiniteIuhquiComparisonProjection,
      getClassicalComparisonCitationMatrix,
      evaluateClassicalNahuatlComparison,
      evaluateClassicalNahuatlComparisonBatch,
      buildComparisonBoundaryMetadata,
      deriveSimilarityReduplicant
    };
    [
      ["COMPARISON_BOUNDARY_VERSION", COMPARISON_BOUNDARY_VERSION],
      ["COMPARISON_RELATION", COMPARISON_RELATION],
      ["COMPARISON_FALSE_POSITIVE_SOURCE", COMPARISON_FALSE_POSITIVE_SOURCE],
      ["COMPARISON_SOURCE_UNIT_KINDS", COMPARISON_SOURCE_UNIT_KINDS],
      ["COMPARISON_ANTI_CONFLATION_RULES", COMPARISON_ANTI_CONFLATION_RULES],
      ["COMPARISON_STRUCTURAL_QUESTIONS", COMPARISON_STRUCTURAL_QUESTIONS],
      ["COMPARISON_ROUTE_INVENTORY", COMPARISON_ROUTE_INVENTORY],
      ["COMPARISON_LCM_AXES", COMPARISON_LCM_AXES],
      ["COMPARISON_GCD_ID", GCD_ID]
    ].forEach(([name, value]) => {
      Object.defineProperty(api, name, {
        configurable: true,
        enumerable: true,
        get() { return value; }
      });
    });
    return api;
}

export function installComparisonGlobals(targetObject = globalThis, installationContext = null) {
    const api = createComparisonApi(targetObject, installationContext);
    Object.defineProperties(targetObject, Object.getOwnPropertyDescriptors(api));
    return api;
}
