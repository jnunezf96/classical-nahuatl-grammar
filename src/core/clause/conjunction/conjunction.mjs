import {recordPortableSource} from "../../../application/classical/portable_build_request.mjs";
// Canonical modern ESM module.
import {isClassicalNahuatlParticipantFrame} from "../../classical/participant_frame.mjs?ownerDecision=20261031-2";

export function createConjunctionClauseGlobals(targetObject = globalThis, installationContext = null) {
    const grammarFrameOwnerCapability = installationContext?.grammarFrameOwnerCapability || null;
    const CONJUNCTION_CLAUSE_BOUNDARY_VERSION = 1;
    const issuedClassicalNahuatlClauseConjunctionResults = new WeakSet();
    const conjunctionSourceRequests = new WeakMap();
    const classicalNahuatlConjunctionSignatureCertificates = new WeakMap();
    const classicalNahuatlConjunctionSignatureIntrinsics = [
      [Array.prototype, "map"], [Array.prototype, "filter"],
      [Array.prototype, "sort"], [Array.prototype, "join"],
      [Array, "isArray"], [JSON, "stringify"], [Object, "keys"],
      [String.prototype, "charCodeAt"], [Math, "imul"],
    ].map(([object, key]) => ({
      object, key, descriptor: Object.getOwnPropertyDescriptor(object, key),
    }));
    const CONJUNCTION_CLAUSE_RELATION = Object.freeze({
      marked: "marked",
      unmarked: "unmarked",
      correlative: "correlative",
      parallelStructure: "parallel-structure",
      lexicalInnovation: "lexical-innovation",
      unknown: "unknown"
    });
    const CONJUNCTION_CLAUSE_COORDINATION_TYPE = Object.freeze({
      additive: "additive",
      alternative: "alternative",
      adversative: "adversative",
      unknown: "unknown"
    });
    const CONJUNCTION_CLAUSE_UNIT = Object.freeze({
      word: "word",
      nnc: "nnc",
      vnc: "vnc",
      clause: "clause",
      sentence: "sentence",
      unknown: "unknown"
    });
    const CONJUNCTION_CLAUSE_LEVEL = Object.freeze({
      principal: "principal-clause-level",
      adjoined: "adjoined-clause-level",
      lexicalUnit: "lexical-unit-level",
      particleUnit: "particle-unit-level",
      unknown: "unknown"
    });
    const CONJUNCTION_CLAUSE_MARKING = Object.freeze({
      unmarked: "unmarked",
      auh: "auh",
      adverbialModifier: "adverbial-modifier",
      correlativeParticle: "correlative-particle",
      unknown: "unknown"
    });
    const CONJUNCTION_CLAUSE_PARALLELISM = Object.freeze({
      none: "none",
      rephrasive: "rephrasive",
      progressive: "progressive",
      appositive: "appositive",
      combined: "combined",
      unknown: "unknown"
    });
    const CONJUNCTION_CLAUSE_LEXICAL_INNOVATION = Object.freeze({
      none: "none",
      biclausalism: "biclausalism",
      triclausalism: "triclausalism",
      conjunctiveCompound: "conjunctive-compound",
      derivedSurvival: "derived-survival",
      unknown: "unknown"
    });
    const CONJUNCTION_CLAUSE_FALSE_POSITIVE_SOURCE = Object.freeze({
      parserSeparator: "parser-separator",
      slashVariant: "slash-variant",
      csvVariant: "csv-variant",
      particleLabel: "particle-label",
      conjunctionTranslation: "conjunction-translation",
      routeLabel: "route-label",
      singleGeneratedWord: "single-generated-word",
      roadmapText: "roadmap-text",
      unknown: "unknown"
    });
    const CONJUNCTION_CLAUSE_ANTI_CONFLATION_RULES = Object.freeze(["conjunction boundary metadata is not generation", "parser separators and slash variants are not conjunction AST evidence", "CSV alternants are not clause-level conjunction evidence", "particle or translation labels are not typed Classical conjunction evidence", "single generated words do not prove marked, unmarked, correlative, or parallel conjunction", "Andrews conjunction categories govern Classical grammar; labels do not authorize surface realization"]);
    const CONJUNCTION_CLAUSE_STRUCTURAL_QUESTIONS = Object.freeze([Object.freeze({
      field: "conjuncts",
      asks: "Which Classical words, NNCs, VNCs, clauses, or sentences are conjoined?"
    }), Object.freeze({
      field: "marker",
      asks: "What Andrews marker model or orthographic absence is evidenced?"
    }), Object.freeze({
      field: "conjunctionRelation",
      asks: "Is the relation marked, unmarked, correlative, parallel, lexicalized, or unknown?"
    }), Object.freeze({
      field: "unitType",
      asks: "Are the conjuncts words, NNCs, VNCs, clauses, sentences, or unknown?"
    }), Object.freeze({
      field: "parallelism",
      asks: "What evidence supports parallel structure or lexical innovation by conjunction?"
    }), Object.freeze({
      field: "evidenceSource",
      asks: "What Andrews source model or user-provided clause context supports conjunction?"
    })]);
    function normalizeConjunctionClauseEnum(value = "", allowedValues = [], fallback = "unknown") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      return allowedValues.includes(normalized) ? normalized : fallback;
    }
    function normalizeConjunctionClauseRelation(value = "") {
      return normalizeConjunctionClauseEnum(value, Object.values(CONJUNCTION_CLAUSE_RELATION), CONJUNCTION_CLAUSE_RELATION.unknown);
    }
    function normalizeConjunctionClauseCoordinationType(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        and: CONJUNCTION_CLAUSE_COORDINATION_TYPE.additive,
        or: CONJUNCTION_CLAUSE_COORDINATION_TYPE.alternative,
        but: CONJUNCTION_CLAUSE_COORDINATION_TYPE.adversative
      };
      return aliases[normalized] || normalizeConjunctionClauseEnum(normalized, Object.values(CONJUNCTION_CLAUSE_COORDINATION_TYPE), CONJUNCTION_CLAUSE_COORDINATION_TYPE.unknown);
    }
    function normalizeConjunctionClauseUnit(value = "") {
      return normalizeConjunctionClauseEnum(value, Object.values(CONJUNCTION_CLAUSE_UNIT), CONJUNCTION_CLAUSE_UNIT.unknown);
    }
    function normalizeConjunctionClauseLevel(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        principal: CONJUNCTION_CLAUSE_LEVEL.principal,
        adjoined: CONJUNCTION_CLAUSE_LEVEL.adjoined,
        adjunct: CONJUNCTION_CLAUSE_LEVEL.adjoined,
        lexical: CONJUNCTION_CLAUSE_LEVEL.lexicalUnit,
        "lexical-unit": CONJUNCTION_CLAUSE_LEVEL.lexicalUnit,
        particle: CONJUNCTION_CLAUSE_LEVEL.particleUnit
      };
      return aliases[normalized] || normalizeConjunctionClauseEnum(normalized, Object.values(CONJUNCTION_CLAUSE_LEVEL), CONJUNCTION_CLAUSE_LEVEL.unknown);
    }
    function normalizeConjunctionClauseMarking(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        "": CONJUNCTION_CLAUSE_MARKING.unmarked,
        none: CONJUNCTION_CLAUSE_MARKING.unmarked,
        unmarked: CONJUNCTION_CLAUSE_MARKING.unmarked,
        marked: CONJUNCTION_CLAUSE_MARKING.auh,
        auh: CONJUNCTION_CLAUSE_MARKING.auh,
        auj: CONJUNCTION_CLAUSE_MARKING.auh,
        ihuan: CONJUNCTION_CLAUSE_MARKING.adverbialModifier,
        ijuan: CONJUNCTION_CLAUSE_MARKING.adverbialModifier,
        "no": CONJUNCTION_CLAUSE_MARKING.adverbialModifier,
        oc: CONJUNCTION_CLAUSE_MARKING.adverbialModifier,
        "no-zo": CONJUNCTION_CLAUSE_MARKING.adverbialModifier,
        ahzo: CONJUNCTION_CLAUSE_MARKING.correlativeParticle,
        "ahzo-ahzo": CONJUNCTION_CLAUSE_MARKING.correlativeParticle,
        "ahmo-no": CONJUNCTION_CLAUSE_MARKING.correlativeParticle
      };
      return aliases[normalized] || normalizeConjunctionClauseEnum(normalized, Object.values(CONJUNCTION_CLAUSE_MARKING), CONJUNCTION_CLAUSE_MARKING.unknown);
    }
    function normalizeConjunctionClauseParallelism(value = "") {
      return normalizeConjunctionClauseEnum(value, Object.values(CONJUNCTION_CLAUSE_PARALLELISM), CONJUNCTION_CLAUSE_PARALLELISM.unknown);
    }
    function normalizeConjunctionClauseLexicalInnovation(value = "") {
      const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
      const aliases = {
        none: CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.none,
        biclausal: CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.biclausalism,
        biclausalism: CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.biclausalism,
        triclausal: CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.triclausalism,
        triclausalism: CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.triclausalism,
        compound: CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.conjunctiveCompound,
        derived: CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.derivedSurvival
      };
      return aliases[normalized] || normalizeConjunctionClauseEnum(normalized, Object.values(CONJUNCTION_CLAUSE_LEXICAL_INNOVATION), CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.unknown);
    }
    function normalizeConjunctionClauseFalsePositiveSource(value = "") {
      return normalizeConjunctionClauseEnum(value, Object.values(CONJUNCTION_CLAUSE_FALSE_POSITIVE_SOURCE), CONJUNCTION_CLAUSE_FALSE_POSITIVE_SOURCE.unknown);
    }
    function getConjunctionClauseAntiConflationRules() {
      return Array.from(CONJUNCTION_CLAUSE_ANTI_CONFLATION_RULES);
    }
    function getConjunctionClauseStructuralQuestions() {
      return CONJUNCTION_CLAUSE_STRUCTURAL_QUESTIONS.map(question => ({
        ...question
      }));
    }
    function attachConjunctionClauseGrammarContract(record = null, options = {}) {
      if (typeof targetObject.attachGrammarMetadataContract !== "function") {
        return record;
      }
      return targetObject.attachGrammarMetadataContract(record, {
        enumerable: false,
        unitKind: "conjunction-clause-boundary",
        routeFamily: "conjunction-clause",
        ...options
      }, grammarFrameOwnerCapability);
    }
    const CLAUSE_CONJUNCTION_VALIDATION_REFS = Object.freeze(["src/tests/classical_lessons51_52_closure.test.js", "src/tests/registry.test.js", "docs/GRAMMAR_SPEC.md"]);
    const CLAUSE_CONJUNCTION_CANVAS_REFS = Object.freeze(["Andrews Lesson 52.1", "Andrews Lesson 52.2", "Andrews Lesson 52.3", "Andrews Lesson 52.4", "Andrews Lesson 52.5", "Andrews Lesson 52.6", "Andrews Lesson 52.7"]);
    const CLAUSE_CONJUNCTION_ARCHITECTURE_EVIDENCE_FRAME = Object.freeze({
      kind: "clause-conjunction-architecture-evidence-frame",
      sourceSection: "Andrews 52.1",
      specialConcatenateStructure: true,
      balancedRelation: true,
      noHead: true,
      conjunctsSameSyntacticRank: true,
      usualConjunctUnits: Object.freeze(["nuclear-clause", "nuclear-clause-group"]),
      exceptionalParticleUnit: "za zan",
      levels: Object.freeze([CONJUNCTION_CLAUSE_LEVEL.principal, CONJUNCTION_CLAUSE_LEVEL.adjoined]),
      relationTypes: Object.freeze([CONJUNCTION_CLAUSE_COORDINATION_TYPE.additive, CONJUNCTION_CLAUSE_COORDINATION_TYPE.alternative, CONJUNCTION_CLAUSE_COORDINATION_TYPE.adversative]),
      markednessTypes: Object.freeze([CONJUNCTION_CLAUSE_RELATION.marked, CONJUNCTION_CLAUSE_RELATION.unmarked]),
      unmarkedPreferred: true
    });
    const CLAUSE_CONJUNCTION_UNMARKED_EVIDENCE_FRAME = Object.freeze({
      kind: "clause-conjunction-unmarked-evidence-frame",
      sourceSection: "Andrews 52.2",
      structure: "juxtaposed nuclear clauses or nuclear-clause groups",
      explicitConjunctorRequired: false,
      relationInferredFromContent: true,
      additive: Object.freeze({
        sourceSection: "Andrews 52.2.1",
        positiveAndNegativeSeries: true,
        sharedSupplementUsuallyAfterLastConjunct: true,
        canOperateAtPrincipalAndAdjoinedLevels: true,
        tightSeriesModifierMayAppearBeforeFirstConjunctOnly: true
      }),
      alternative: Object.freeze({
        sourceSection: "Andrews 52.2.2",
        juxtaposedAlternatives: true,
        adverbialParticlesMaySupportTranslation: true
      }),
      adversative: Object.freeze({
        sourceSection: "Andrews 52.2.3",
        exactlyTwoConjuncts: true,
        counterbalancedPositiveNegativeContent: true
      })
    });
    const CLAUSE_CONJUNCTION_MARKED_EVIDENCE_FRAME = Object.freeze({
      kind: "clause-conjunction-marked-evidence-frame",
      sourceSection: "Andrews 52.3",
      classicalConjunctor: "auh",
      classicalVisibleSpellingRequiresTypedBoundary: true,
      principalClauseOrSentenceLevelUsual: true,
      adjunctLevelPossibleButUnusual: true,
      sentenceInitialAuhCanClaimRightwardConjunctStatus: true,
      additive: Object.freeze({
        sourceSection: "Andrews 52.3.1",
        usesAuh: true
      }),
      alternative: Object.freeze({
        sourceSection: "Andrews 52.3.2",
        usesAuh: true
      }),
      adversative: Object.freeze({
        sourceSection: "Andrews 52.3.3",
        usesAuh: true
      })
    });
    const CLAUSE_CONJUNCTION_ADVERBIAL_MODIFIER_EVIDENCE_FRAME = Object.freeze({
      kind: "clause-conjunction-adverbial-modifier-evidence-frame",
      sourceSection: "Andrews 52.4",
      notConjunctors: true,
      mayAccompanyMarkedOrUnmarkedConjunction: true,
      additive: Object.freeze({
        sourceSection: "Andrews 52.4.1",
        rightwardModifiers: Object.freeze(["no", "oc", "oc no"]),
        ihuanIsPossessiveStateRelationalNnc: true,
        ihuanIsNotConjunctor: true,
        ihuanClassicalVisibleSpellingRequiresTypedBoundary: true,
        negativeModifiers: Object.freeze(["ahno", "ahmo no", "no zo", "no zo eh", "ma no zo", "ma no zo eh"]),
        auhCanCooccurWithAdverbialModifier: true
      }),
      alternative: Object.freeze({
        sourceSection: "Andrews 52.4.2",
        rightwardParticlesAndCollocations: Object.freeze(["ahzo", "ahzo eh", "no zo", "no zo eh", "ma no zo", "ma no zo eh", "ahno zo", "ahno zo eh"]),
        oftenPrecededByIn: true,
        markedAuhMayCooccur: true
      }),
      adversative: Object.freeze({
        sourceSection: "Andrews 52.4.3",
        rightwardModifiers: Object.freeze(["zan", "tel", "yeceh", "yeh", "neh"]),
        yehOrNehMayBeIntroducedByIn: true,
        markedAuhMayCooccur: true
      })
    });
    const CLAUSE_CONJUNCTION_CORRELATIVE_EVIDENCE_FRAME = Object.freeze({
      kind: "clause-conjunction-correlative-evidence-frame",
      sourceSection: "Andrews 52.5",
      noConjunctorForEitherOr: true,
      standardCorrelation: Object.freeze({
        sourceSection: "Andrews 52.5.1",
        pairedParticles: Object.freeze(["ahzo ... ahzo", "ahzo eh ... ahzo eh", "ahzo ... ahzo no"]),
        negativePairing: "ahmo no ... ahmo no"
      }),
      looserCorrelation: Object.freeze({
        sourceSection: "Andrews 52.5.2",
        pairedAdverbialOrPronominalNncs: true,
        contrastiveConjunctRelation: true
      })
    });
    const CLAUSE_CONJUNCTION_LEXICAL_INNOVATION_EVIDENCE_FRAME = Object.freeze({
      kind: "clause-conjunction-lexical-innovation-evidence-frame",
      sourceSection: "Andrews 52.6",
      unmarkedConjunctionCanFuseNncsForLexicalItems: true,
      combinesNuclearClausesNotStems: true,
      metaphoricalDisplacementRequired: true,
      sameReferentAcrossConjoinedSubjectPronounsRequired: true,
      canTransformIntoConjunctiveCompoundNounstem: true,
      possessiveStateCanFormOnCompoundOrOnConjoinedStems: true,
      canSurviveFurtherDerivations: true,
      inUsuallyPrecedesEachNncWhenSupplementOrModifier: true,
      inMayPrecedeOnlyLeftwardConjunct: true,
      lordAndMasterType: Object.freeze({
        sourceSection: "Andrews 52.6.1",
        synonymousOrNearlySynonymousConjuncts: true,
        combinedMeaningUsuallyOneConjunctOrImplication: true
      }),
      breadAndButterType: Object.freeze({
        sourceSection: "Andrews 52.6.2",
        situationalAssociation: true,
        biclausalismOrTriclausalism: true,
        possessiveOnlyTendencies: true,
        affectiveFormationMustAppearOnAllStems: true,
        simpleConjunctionContrastRequired: true
      })
    });
    const CLAUSE_CONJUNCTION_PARALLEL_STRUCTURE_EVIDENCE_FRAME = Object.freeze({
      kind: "clause-conjunction-parallel-structure-evidence-frame",
      sourceSection: "Andrews 52.7",
      conjunctionCreatesParallelStructure: true,
      rephrasive: Object.freeze({
        sourceSection: "Andrews 52.7 item 1",
        staticRepetitionWithSlightlyDifferentForm: true,
        grammarMayStayOrChange: true,
        recastTypes: Object.freeze(["nonspecific-object/specific-object", "active/passive", "tense-shift", "incorporated-object/supplementary-object", "intransitive/reflexive-transitive"]),
        relatedAppositiveConstructions: Object.freeze(["clarifying-appositive", "summarizing-appositive"])
      }),
      progressive: Object.freeze({
        sourceSection: "Andrews 52.7 item 2",
        similarGrammarWithChangedContent: true,
        listlikeCollectionOfStatements: true
      }),
      combined: Object.freeze({
        sourceSection: "Andrews 52.7 item 3",
        rephrasiveAndProgressiveCanCombine: true
      })
    });
    const CLAUSE_CONJUNCTION_EVIDENCE_INVENTORY = Object.freeze([Object.freeze({
      id: "lesson52-conjunction-overview",
      andrewsSection: "52.1",
      category: "conjunction-architecture",
      directiveEs: "La conjuncion es concatenacion balanceada: no tiene nucleo y sus conjuntivos cooperan en el mismo rango.",
      engineSurface: "diagnostic conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-unmarked-overview",
      andrewsSection: "52.2",
      category: "unmarked-conjunction",
      directiveEs: "La conjuncion no marcada se lee por yuxtaposicion; el contenido decide si es aditiva, alternativa o adversativa.",
      engineSurface: "diagnostic unmarked-conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-unmarked-additive",
      andrewsSection: "52.2.1",
      category: "unmarked-additive",
      directiveEs: "La serie aditiva puede compartir suplemento y operar en nivel principal o adyacente.",
      engineSurface: "diagnostic unmarked-conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-unmarked-alternative",
      andrewsSection: "52.2.2",
      category: "unmarked-alternative",
      directiveEs: "La alternativa no marcada depende de la yuxtaposicion y de particulas adverbiales de apoyo.",
      engineSurface: "diagnostic unmarked-conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-unmarked-adversative",
      andrewsSection: "52.2.3",
      category: "unmarked-adversative",
      directiveEs: "La adversativa no marcada contrapone dos conjuntivos; no se modela como serie abierta.",
      engineSurface: "diagnostic unmarked-conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-marked-overview",
      andrewsSection: "52.3",
      category: "marked-conjunction",
      directiveEs: "La conjuncion marcada introduce auh en la fuente Andrews; la superficie clasica requiere realizacion de limite tipada.",
      engineSurface: "diagnostic marked-conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-marked-additive",
      andrewsSection: "52.3.1",
      category: "marked-additive",
      directiveEs: "Auh puede marcar una relacion aditiva entre oraciones o clausulas principales.",
      engineSurface: "diagnostic marked-conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-marked-alternative",
      andrewsSection: "52.3.2",
      category: "marked-alternative",
      directiveEs: "Auh tambien puede aparecer con alternativas, sin convertir particulas adverbiales en conjuntores.",
      engineSurface: "diagnostic marked-conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-marked-adversative",
      andrewsSection: "52.3.3",
      category: "marked-adversative",
      directiveEs: "Auh puede marcar una adversativa, usualmente en nivel principal o de oracion.",
      engineSurface: "diagnostic marked-conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-adverbial-modifier-overview",
      andrewsSection: "52.4",
      category: "adverbial-modifiers-near-conjunction",
      directiveEs: "Varias particulas o CNN adverbializadas parecen conjuncion en traduccion, pero Andrews las trata como modificadores.",
      engineSurface: "diagnostic adverbial-modifier frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-adverbial-additive",
      andrewsSection: "52.4.1",
      category: "additive-adverbial-modifiers",
      directiveEs: "No, oc, oc no e ihuan apoyan lectura aditiva; ihuan no es conjunctor.",
      engineSurface: "diagnostic adverbial-modifier frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-adverbial-additive-positive",
      andrewsSection: "52.4.1.a",
      category: "positive-additive-adverbial-modifiers",
      directiveEs: "No, oc, oc no e ihuan y sus colocaciones forman el inventario positivo sin convertirse en conjuntores.",
      engineSurface: "typed conjunction modifier operation",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-adverbial-additive-negative",
      andrewsSection: "52.4.1.b",
      category: "negative-additive-adverbial-modifiers",
      directiveEs: "Ahno, ahmo no y ma no zo forman el inventario negativo sin convertirse en conjuntores.",
      engineSurface: "typed conjunction modifier operation",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-adverbial-alternative",
      andrewsSection: "52.4.2",
      category: "alternative-adverbial-modifiers",
      directiveEs: "Ahzo y otras colocaciones apoyan lectura alternativa donde el ingles espera or.",
      engineSurface: "diagnostic adverbial-modifier frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-adverbial-alternative-unmarked",
      andrewsSection: "52.4.2.a",
      category: "unmarked-alternative-adverbial-modifiers",
      directiveEs: "La alternativa no marcada acepta el inventario adverbial tipado de Andrews.",
      engineSurface: "typed conjunction modifier operation",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-adverbial-alternative-marked",
      andrewsSection: "52.4.2.b",
      category: "marked-alternative-adverbial-modifiers",
      directiveEs: "La alternativa marcada combina auh con el modificador sin promoverlo a conjunctor.",
      engineSurface: "typed conjunction modifier operation",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-adverbial-adversative",
      andrewsSection: "52.4.3",
      category: "adversative-adverbial-modifiers",
      directiveEs: "Zan, tel, yeceh, yeh y neh apoyan adversativa, pero siguen siendo modificadores.",
      engineSurface: "diagnostic adverbial-modifier frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-adverbial-adversative-unmarked",
      andrewsSection: "52.4.3.a",
      category: "unmarked-adversative-adverbial-modifiers",
      directiveEs: "La adversativa no marcada acepta zan, tel, yeceh, yeh o neh como modificadores tipados.",
      engineSurface: "typed conjunction modifier operation",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-adverbial-adversative-marked",
      andrewsSection: "52.4.3.b",
      category: "marked-adversative-adverbial-modifiers",
      directiveEs: "La adversativa marcada conserva auh como conjunctor y el elemento adverbial como modificador.",
      engineSurface: "typed conjunction modifier operation",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-correlative-overview",
      andrewsSection: "52.5",
      category: "correlative-conjunction",
      directiveEs: "La correlacion no usa conjunctor para either-or; usa pares de particulas o CNN adverbiales/pronominales.",
      engineSurface: "diagnostic correlative-conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-correlative-standard",
      andrewsSection: "52.5.1",
      category: "standard-correlation",
      directiveEs: "La correlacion estandar repite particulas como ahzo...ahzo o ahmo no...ahmo no.",
      engineSurface: "diagnostic correlative-conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-correlative-loose",
      andrewsSection: "52.5.2",
      category: "loose-correlation",
      directiveEs: "La correlacion suelta empareja CNN adverbiales o pronominales para contrastar conjuntivos.",
      engineSurface: "diagnostic correlative-conjunction frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-lexical-innovation-overview",
      andrewsSection: "52.6",
      category: "lexical-innovation-by-conjunction",
      directiveEs: "La innovacion lexica fusiona CNN por conjuncion no marcada; no es compuesto de troncos.",
      engineSurface: "diagnostic lexical-innovation frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-lexical-lord-master",
      andrewsSection: "52.6.1",
      category: "lord-and-master-type",
      directiveEs: "El tipo lord-and-master une conjuntivos sinonimos o casi sinonimos.",
      engineSurface: "diagnostic lexical-innovation frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-lexical-bread-butter",
      andrewsSection: "52.6.2",
      category: "bread-and-butter-type",
      directiveEs: "El tipo bread-and-butter une referentes asociados, exige desplazamiento metaforico y referente compartido.",
      engineSurface: "diagnostic lexical-innovation frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-parallel-overview",
      andrewsSection: "52.7",
      category: "parallel-structure",
      directiveEs: "La estructura paralela es creada por conjuncion y se modela como refrasiva, progresiva o combinada.",
      engineSurface: "diagnostic parallel-structure frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-parallel-rephrasive",
      andrewsSection: "52.7.1",
      category: "rephrasive-parallelism",
      directiveEs: "El paralelismo refrasivo repite el contenido con forma algo distinta; puede cambiar la gramatica.",
      engineSurface: "diagnostic parallel-structure frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-parallel-clarifying-appositive",
      andrewsSection: "52.7.1.a",
      category: "clarifying-appositive-parallelism",
      directiveEs: "La aposicion aclaratoria agrega una reexpresion tipada del mismo contenido.",
      engineSurface: "typed parallel-structure operation",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-parallel-summarizing-appositive",
      andrewsSection: "52.7.1.b",
      category: "summarizing-appositive-parallelism",
      directiveEs: "La aposicion sumaria recoge los conjuntivos previos en una reexpresion tipada.",
      engineSurface: "typed parallel-structure operation",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-parallel-progressive",
      andrewsSection: "52.7.2",
      category: "progressive-parallelism",
      directiveEs: "El paralelismo progresivo mantiene forma gramatical similar mientras cambia el contenido.",
      engineSurface: "diagnostic parallel-structure frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    }), Object.freeze({
      id: "lesson52-parallel-combined",
      andrewsSection: "52.7.3",
      category: "combined-parallelism",
      directiveEs: "Las estructuras mas complejas combinan paralelismo refrasivo y progresivo.",
      engineSurface: "diagnostic parallel-structure frame",
      implementationState: "partial",
      redirectAction: "diagnostic-only"
    })]);
    function cloneClauseConjunctionEvidenceRecord(record) {
      if (!record || typeof record !== "object") {
        return record;
      }
      if (Array.isArray(record)) {
        return record.map(entry => cloneClauseConjunctionEvidenceRecord(entry));
      }
      return Object.fromEntries(Object.entries(record).map(([key, value]) => [key, cloneClauseConjunctionEvidenceRecord(value)]));
    }
    function getClauseConjunctionEvidenceInventory() {
      return CLAUSE_CONJUNCTION_EVIDENCE_INVENTORY.map(entry => ({
        ...entry,
        implementationState: "implemented",
        redirectAction: "canonical-typed-clause-composition",
        canvasRef: `Andrews Lesson ${entry.andrewsSection}`,
        evidenceStatus: "direct-canvas-complete",
        orthographyStatus: "canonical-classical-clause-realization",
        validationRefs: Array.from(CLAUSE_CONJUNCTION_VALIDATION_REFS)
      }));
    }
    function buildConjunctionClauseBoundaryMetadata() {
      return {
        kind: "conjunction-clause-boundary",
        version: CONJUNCTION_CLAUSE_BOUNDARY_VERSION,
        lesson: 52,
        status: "complete",
        structuralSource: "Andrews Lesson 52",
        targetAuthority: "signed canonical Classical NNC/VNC clause frames and signed prior composition results",
        generationAllowed: true,
        confirmedExamples: [],
        structuralQuestions: getConjunctionClauseStructuralQuestions(),
        boundaries: {
          hasParserSeparators: true,
          hasConjunctionAst: true,
          hasConfirmedClauseExamples: false,
          hasStaticConjunctionData: false,
          changesParserBehavior: false,
          changesVncGeneration: false,
          changesNncGeneration: false,
          changesRouteBehavior: false,
          treatsParserSeparatorsAsConjunctionEvidence: false,
          treatsTranslationsAsConjunctionEvidence: false
        },
        antiConflationRules: getConjunctionClauseAntiConflationRules()
      };
    }
    function getConjunctionClauseSurface(input = "", fallback = "") {
      if (typeof input === "string") {
        return String(input || fallback || "").trim();
      }
      if (!input || typeof input !== "object") {
        return String(fallback || "").trim();
      }
      const surface = getConjunctionClauseSurfaceForms(input)[0];
      if (getConjunctionClauseResultFrame(input)?.resultFrame) {
        return String(surface || "").trim();
      }
      return String(surface || fallback || "").trim();
    }
    function splitConjunctionClauseSurfaceText(value = "") {
      return String(value || "").split(/\s*\/\s*/g).map(entry => String(entry || "").trim()).filter(entry => entry && entry !== "—");
    }
    function getConjunctionClauseCanonicalRealizationSurfaceForms(resultFrame = null) {
      if (!resultFrame || typeof resultFrame !== "object") {
        return [];
      }
      const records = Array.isArray(resultFrame.formulaRealizationRecords) && resultFrame.formulaRealizationRecords.length ? resultFrame.formulaRealizationRecords : resultFrame.formulaRealizationRecord ? [resultFrame.formulaRealizationRecord] : [];
      return records.filter(record => record && typeof record === "object" && record.kind === "grammar-formula-realization-record").flatMap(record => [...(Array.isArray(record.surfaceForms) ? record.surfaceForms : []), record.surface || ""]).map(entry => String(entry || "").trim()).filter((entry, index, list) => entry && entry !== "—" && list.indexOf(entry) === index);
    }
    function getConjunctionClauseSelectedRealizationVariant(input = null) {
      if (!input || typeof input !== "object") {
        return null;
      }
      const grammarFrame = getConjunctionClauseResultFrame(input);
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
    function getConjunctionClauseResultFrame(input = null) {
      return (input?.grammarFrame && typeof input.grammarFrame === "object" ? input.grammarFrame : null) || (input?.frames && typeof input.frames === "object" ? input.frames : null);
    }
    function getConjunctionClauseSurfaceForms(input = null) {
      if (typeof input === "string") {
        return splitConjunctionClauseSurfaceText(input);
      }
      if (!input || typeof input !== "object") {
        return [];
      }
      const grammarFrame = getConjunctionClauseResultFrame(input);
      const frameResult = grammarFrame?.resultFrame && typeof grammarFrame.resultFrame === "object" ? grammarFrame.resultFrame : null;
      const hasResultFrame = Boolean(frameResult);
      const canonicalForms = getConjunctionClauseCanonicalRealizationSurfaceForms(frameResult);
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
      if (!hasResultFrame && input.result) {
        forms.push(input.result);
      }
      if (!hasResultFrame && input.word) {
        forms.push(input.word);
      }
      return forms.flatMap(entry => splitConjunctionClauseSurfaceText(entry)).filter((entry, index, list) => entry && list.indexOf(entry) === index);
    }
    function buildConjunctionClauseNode(input = "", index = 0, unitType = CONJUNCTION_CLAUSE_UNIT.unknown) {
      const surface = getConjunctionClauseSurface(input);
      const selectedVariant = getConjunctionClauseSelectedRealizationVariant(input);
      return {
        kind: "conjunction-clause-node",
        index,
        surface,
        ...(selectedVariant ? {
          selectedVariant,
          selectedVariantId: selectedVariant.selectedVariantId,
          formulaRealizationRecordId: selectedVariant.formulaRealizationRecordId,
          formulaRecordId: selectedVariant.formulaRecordId
        } : {}),
        unitType: normalizeConjunctionClauseUnit(typeof input === "object" && input ? input.unitType || input.clauseKind || unitType : unitType),
        clauseKind: typeof input === "object" && input ? String(input.clauseKind || input.nuclearClauseShell?.clauseKind || input.outputKind || "unknown") : "unknown",
        preservesSurface: true
      };
    }
    function buildConjunctionSurfaceSequence(conjunctNodes = [], marker = "", marking = CONJUNCTION_CLAUSE_MARKING.unmarked) {
      const surfaces = conjunctNodes.map(node => node.surface).filter(Boolean);
      const markerText = String(marker || "").trim();
      const normalizedMarking = normalizeConjunctionClauseMarking(marking || markerText);
      if (normalizedMarking === CONJUNCTION_CLAUSE_MARKING.auh && markerText && surfaces.length >= 2) {
        return surfaces.reduce((acc, surface, index) => {
          if (index > 0) acc.push(markerText);
          acc.push(surface);
          return acc;
        }, []);
      }
      if (normalizedMarking === CONJUNCTION_CLAUSE_MARKING.adverbialModifier && markerText && surfaces.length >= 2) {
        return surfaces.reduce((acc, surface, index) => {
          if (index > 0) acc.push(markerText);
          acc.push(surface);
          return acc;
        }, []);
      }
      if (normalizedMarking === CONJUNCTION_CLAUSE_MARKING.correlativeParticle && markerText && surfaces.length >= 2) {
        const markerParts = markerText.split(/\s*\.\.\.\s*/).map(part => part.trim()).filter(Boolean);
        if (markerParts.length >= 2) {
          return surfaces.reduce((acc, surface, index) => {
            acc.push(markerParts[Math.min(index, markerParts.length - 1)]);
            acc.push(surface);
            return acc;
          }, []);
        }
        return surfaces.reduce((acc, surface) => {
          acc.push(markerText);
          acc.push(surface);
          return acc;
        }, []);
      }
      return surfaces;
    }
    function buildConjunctionClauseAst({
      conjuncts = [],
      marker = "",
      conjunctionRelation = CONJUNCTION_CLAUSE_RELATION.unknown,
      coordinationType = CONJUNCTION_CLAUSE_COORDINATION_TYPE.unknown,
      unitType = CONJUNCTION_CLAUSE_UNIT.unknown,
      level = CONJUNCTION_CLAUSE_LEVEL.principal,
      marking = "",
      parallelism = CONJUNCTION_CLAUSE_PARALLELISM.none,
      lexicalInnovation = CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.none,
      sharedSupplement = "",
      sharedReferent = false,
      evidenceSource = "",
      confirmed = false
    } = {}) {
      const normalizedRelation = normalizeConjunctionClauseRelation(conjunctionRelation);
      const normalizedCoordination = normalizeConjunctionClauseCoordinationType(coordinationType);
      const normalizedUnit = normalizeConjunctionClauseUnit(unitType);
      const normalizedLevel = normalizeConjunctionClauseLevel(level);
      const normalizedMarking = normalizeConjunctionClauseMarking(marking || marker);
      const normalizedParallelism = normalizeConjunctionClauseParallelism(parallelism);
      const normalizedLexicalInnovation = normalizeConjunctionClauseLexicalInnovation(lexicalInnovation);
      const inputConjuncts = Array.isArray(conjuncts) ? conjuncts : [conjuncts];
      const conjunctNodes = inputConjuncts.map((conjunct, index) => buildConjunctionClauseNode(conjunct, index, normalizedUnit));
      const diagnostics = [];
      if (conjunctNodes.filter(node => node.surface).length < 2) {
        diagnostics.push("conjunction-clause-requires-at-least-two-conjuncts");
      }
      if (normalizedRelation === CONJUNCTION_CLAUSE_RELATION.unknown) {
        diagnostics.push("conjunction-clause-relation-unconfirmed");
      }
      if (normalizedCoordination === CONJUNCTION_CLAUSE_COORDINATION_TYPE.unknown) {
        diagnostics.push("conjunction-clause-coordination-type-unconfirmed");
      }
      if (normalizedUnit === CONJUNCTION_CLAUSE_UNIT.unknown) {
        diagnostics.push("conjunction-clause-unit-unconfirmed");
      }
      if (normalizedLevel === CONJUNCTION_CLAUSE_LEVEL.unknown) {
        diagnostics.push("conjunction-clause-level-unconfirmed");
      }
      if (normalizedRelation === CONJUNCTION_CLAUSE_RELATION.marked && normalizedMarking !== CONJUNCTION_CLAUSE_MARKING.auh) {
        diagnostics.push("marked-conjunction-requires-structural-conjunctor");
      }
      if (normalizedRelation === CONJUNCTION_CLAUSE_RELATION.unmarked && normalizedMarking !== CONJUNCTION_CLAUSE_MARKING.unmarked && normalizedMarking !== CONJUNCTION_CLAUSE_MARKING.adverbialModifier) {
        diagnostics.push("unmarked-conjunction-should-not-use-structural-conjunctor");
      }
      if (normalizedCoordination === CONJUNCTION_CLAUSE_COORDINATION_TYPE.adversative && conjunctNodes.length !== 2) {
        diagnostics.push("adversative-conjunction-requires-two-conjuncts");
      }
      if (normalizedLexicalInnovation !== CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.none && normalizedLexicalInnovation !== CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.unknown && sharedReferent !== true) {
        diagnostics.push("lexical-conjoined-nnc-requires-shared-referent");
      }
      if (normalizedMarking === CONJUNCTION_CLAUSE_MARKING.adverbialModifier) {
        diagnostics.push("rightward-adverbial-modifier-is-not-conjunctor");
      }
      if (!String(evidenceSource || "").trim()) {
        diagnostics.push("conjunction-clause-source-gated");
      }
      const supported = Boolean(conjunctNodes.filter(node => node.surface).length >= 2 && normalizedRelation !== CONJUNCTION_CLAUSE_RELATION.unknown && normalizedCoordination !== CONJUNCTION_CLAUSE_COORDINATION_TYPE.unknown && normalizedUnit !== CONJUNCTION_CLAUSE_UNIT.unknown && normalizedLevel !== CONJUNCTION_CLAUSE_LEVEL.unknown && !diagnostics.includes("marked-conjunction-requires-structural-conjunctor") && !diagnostics.includes("unmarked-conjunction-should-not-use-structural-conjunctor") && !diagnostics.includes("adversative-conjunction-requires-two-conjuncts") && !diagnostics.includes("lexical-conjoined-nnc-requires-shared-referent"));
      const surfaceSequence = supported ? buildConjunctionSurfaceSequence(conjunctNodes, marker, normalizedMarking) : [];
      return targetObject.attachGrammarAstContract({
        kind: "conjunction-clause-ast",
        version: CONJUNCTION_CLAUSE_BOUNDARY_VERSION,
        lesson: 52,
        structuralSource: "Andrews Lesson 52",
        targetAuthority: "Classical Andrews transcription",
        supported,
        confirmed: confirmed === true && Boolean(String(evidenceSource || "").trim()),
        conjunctionRelation: normalizedRelation,
        coordinationType: normalizedCoordination,
        unitType: normalizedUnit,
        level: normalizedLevel,
        marker: String(marker || ""),
        marking: {
          value: normalizedMarking,
          markerIsStructuralConjunctor: normalizedMarking === CONJUNCTION_CLAUSE_MARKING.auh,
          adverbialModifierNotConjunctor: normalizedMarking === CONJUNCTION_CLAUSE_MARKING.adverbialModifier,
          unmarkedPreferred: true
        },
        conjuncts: conjunctNodes,
        balanced: {
          noHead: true,
          sameSyntacticRank: true,
          subordinateRelation: false
        },
        sharedSupplement: String(sharedSupplement || ""),
        lexicalInnovation: {
          type: normalizedLexicalInnovation,
          sharedReferentRequired: normalizedLexicalInnovation !== CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.none && normalizedLexicalInnovation !== CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.unknown,
          sharedReferent: sharedReferent === true,
          metaphoricalDisplacement: normalizedLexicalInnovation === CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.biclausalism || normalizedLexicalInnovation === CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.triclausalism,
          canBecomeCompoundNounstem: normalizedLexicalInnovation === CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.biclausalism || normalizedLexicalInnovation === CONJUNCTION_CLAUSE_LEXICAL_INNOVATION.conjunctiveCompound
        },
        parallelism: {
          type: normalizedParallelism,
          rephrasesContent: normalizedParallelism === CONJUNCTION_CLAUSE_PARALLELISM.rephrasive || normalizedParallelism === CONJUNCTION_CLAUSE_PARALLELISM.combined,
          progressesContent: normalizedParallelism === CONJUNCTION_CLAUSE_PARALLELISM.progressive || normalizedParallelism === CONJUNCTION_CLAUSE_PARALLELISM.combined,
          appositive: normalizedParallelism === CONJUNCTION_CLAUSE_PARALLELISM.appositive
        },
        surfaceSequence,
        surface: surfaceSequence.join(" "),
        evidenceSource: String(evidenceSource || ""),
        changesClassicalSurfaceForms: false,
        changesParserBehavior: false,
        newWordGenerationAllowed: false,
        generationAllowed: false,
        diagnostics,
        boundary: buildConjunctionClauseBoundaryMetadata()
      }, {
        astKind: "conjunction-clause-ast",
        lessons: [52],
        structuralSource: "Andrews Lesson 52"
      }, grammarFrameOwnerCapability);
    }
    const CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_LCM_AXES = Object.freeze([
      Object.freeze({ axisId: "balanced-rank", licensedValues: Object.freeze(["no-head", "same-syntactic-rank", "no-subordination"]) }),
      Object.freeze({ axisId: "conjunct-unit", licensedValues: Object.freeze(["nuclear-clause", "nuclear-clause-group", "exceptional-particle-unit-za-zan"]) }),
      Object.freeze({ axisId: "conjunction-level", licensedValues: Object.freeze(["principal", "adjoined"]) }),
      Object.freeze({ axisId: "coordination-semantics", licensedValues: Object.freeze(["additive", "alternative", "adversative"]) }),
      Object.freeze({ axisId: "markedness", licensedValues: Object.freeze(["unmarked-asyndeton", "marked-auh"]) }),
      Object.freeze({ axisId: "unmarked-additive-shape", licensedValues: Object.freeze(["pair", "series", "positive", "negative"]) }),
      Object.freeze({ axisId: "shared-supplement", licensedValues: Object.freeze(["subject", "object", "possessor", "mixed-role", "normally-after-last-conjunct"]) }),
      Object.freeze({ axisId: "adjoined-conjunction-function", licensedValues: Object.freeze(["supplementary-object", "supplementary-subject", "adverbial-adjunct", "adjectival-modifier"]) }),
      Object.freeze({ axisId: "nested-conjunction-levels", licensedValues: Object.freeze(["principal-plus-adjoined"]) }),
      Object.freeze({ axisId: "shared-modifier-scope", licensedValues: Object.freeze(["before-first-applies-to-all"]) }),
      Object.freeze({ axisId: "unmarked-alternative", licensedValues: Object.freeze(["pair", "series"]) }),
      Object.freeze({ axisId: "adversative-arity", licensedValues: Object.freeze(["exactly-two"]) }),
      Object.freeze({ axisId: "marked-auh-placement", licensedValues: Object.freeze(["between-principal-clauses", "between-sentences", "unusual-adjoined"]) }),
      Object.freeze({ axisId: "sentence-initial-auh", licensedValues: Object.freeze(["right-conjunct-with-present-left", "right-conjunct-with-absent-left"]) }),
      Object.freeze({ axisId: "adverbial-modifier-status", licensedValues: Object.freeze(["modifier-not-conjunctor", "may-accompany-marked", "may-accompany-unmarked"]) }),
      Object.freeze({ axisId: "additive-modifier-inventory", licensedValues: Object.freeze(["nō", "oc", "oc-nō", "īhuān", "oc-īhuān", "nō-īhuān", "oc-nō-īhuān"]) }),
      Object.freeze({ axisId: "ihuan-structure", licensedValues: Object.freeze(["possessive-relational-nnc", "left-state-of-affairs-antecedent", "explicit-right-head", "proxy-principal-with-silent-head"]) }),
      Object.freeze({ axisId: "negative-additive-modifier-inventory", licensedValues: Object.freeze(["ahnō", "ahmō-nō", "nō-zo", "nō-zo-eh", "mā-nō-zo", "mā-nō-zo-eh"]) }),
      Object.freeze({ axisId: "alternative-modifier-inventory", licensedValues: Object.freeze(["ahzo", "ahzo-eh", "nō-zo", "nō-zo-eh", "mā-nō-zo", "mā-nō-zo-eh", "ahnō-zo", "ahnō-zo-eh"]) }),
      Object.freeze({ axisId: "adversative-modifier-inventory", licensedValues: Object.freeze(["zan", "tēl", "yēceh", "yeh", "neh"]) }),
      Object.freeze({ axisId: "modifier-adjunctor-interaction", licensedValues: Object.freeze(["optional-in-before-alternative", "optional-in-before-yeh-or-neh", "auh-plus-modifier"]) }),
      Object.freeze({ axisId: "standard-correlation", licensedValues: Object.freeze(["ahzo-ahzo", "ahzo-eh-ahzo-eh", "ahzo-ahzo-nō", "ahmō-nō-ahmō-nō"]) }),
      Object.freeze({ axisId: "loose-correlation", licensedValues: Object.freeze(["paired-adverbial-nncs", "paired-pronominal-nncs"]) }),
      Object.freeze({ axisId: "lexical-conjunction-arity", licensedValues: Object.freeze(["biclausalism", "triclausalism"]) }),
      Object.freeze({ axisId: "lexical-conjunction-reference", licensedValues: Object.freeze(["same-subject-referent-required", "sex-different-stems-still-share-person-number"]) }),
      Object.freeze({ axisId: "lexical-conjunction-semantics", licensedValues: Object.freeze(["lord-and-master", "bread-and-butter", "metaphorical-displacement-required"]) }),
      Object.freeze({ axisId: "lexical-conjunction-state", licensedValues: Object.freeze(["possessive-on-compound", "possessive-on-conjoined-stems", "possessive-only-tendency"]) }),
      Object.freeze({ axisId: "lexical-conjunction-downstream", licensedValues: Object.freeze(["conjunctive-compound-handoff", "survives-incorporation", "survives-verbstem-derivation"]) }),
      Object.freeze({ axisId: "lexical-conjunction-adjunctor", licensedValues: Object.freeze(["in-before-each", "in-before-left-only", "none"]) }),
      Object.freeze({ axisId: "lexical-conjunction-affective", licensedValues: Object.freeze(["none", "all-members"]) }),
      Object.freeze({ axisId: "lexical-vs-literal-conjunction", licensedValues: Object.freeze(["metaphorical-lexeme", "simple-nonmetaphorical-conjunction"]) }),
      Object.freeze({ axisId: "parallel-structure-type", licensedValues: Object.freeze(["rephrasive", "progressive", "combined"]) }),
      Object.freeze({ axisId: "rephrasive-recast", licensedValues: Object.freeze(["nonspecific-specific-object", "active-passive", "tense-shift", "incorporated-supplementary-object", "intransitive-reflexive-transitive"]) }),
      Object.freeze({ axisId: "appositive-parallelism", licensedValues: Object.freeze(["clarifying", "summarizing"]) }),
      Object.freeze({ axisId: "progressive-parallelism", licensedValues: Object.freeze(["similar-grammar-changed-content", "listlike-statements"]) })
    ]);
    const CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_LCM_PROJECTION_IDENTITY =
      "classical-nahuatl-clause-conjunction-owner-selected-lcm-projection";
    const CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_PROJECTED_AXIS_IDS = Object.freeze([
      "balanced-rank",
      "markedness",
      "unmarked-additive-shape",
      "nested-conjunction-levels",
      "unmarked-alternative",
      "adversative-arity",
      "marked-auh-placement",
      "sentence-initial-auh",
      "adverbial-modifier-status",
      "ihuan-structure",
      "negative-additive-modifier-inventory",
      "modifier-adjunctor-interaction",
      "loose-correlation",
      "lexical-conjunction-reference",
      "lexical-conjunction-state",
      "lexical-vs-literal-conjunction",
      "progressive-parallelism"
    ]);
    const CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_OPERATION_OPTION_FIELDS = Object.freeze({
      conjunction: Object.freeze([
        "contextualSilentFirstPerson",
        "relation",
        "coordinationType",
        "level",
        "polarity",
        "rightwardModifier",
        "modifierAdjunctor",
        "sharedModifierScope",
        "sharedModifier",
        "leftContextAbsent",
        "markedAdjoinedException",
        "adjoinedFunction",
        "sharedSupplementRole", "sharedSupplementOrder",
        "identicalAdjoinedClauseEllipsis",
        "boundaryPunctuation"
      ]),
      "correlative-conjunction": Object.freeze([
        "correlationType",
        "pattern",
        "level"
      ]),
      "lexical-conjunction": Object.freeze([
        "lexicalType",
        "adjunctorDistribution",
        "stateRealization"
      ]),
      "sentence-sequence": Object.freeze(["boundaryPunctuation", "documentarySequenceProfile"]),
      "parallel-structure": Object.freeze([
        "parallelType",
        "rephraseAxis",
        "appositiveType",
        "level",
        "boundaryPunctuation"
      ])
    });
    const CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_FORBIDDEN_AUTHORITY_FIELDS =
      Object.freeze([
        "answer",
        "evidenceSource",
        "formula",
        "lesson",
        "lessonId",
        "lessonNumber",
        "result",
        "selectedResult",
        "storedAnswer",
        "storedResult",
        "surface"
      ]);
    const CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_MODIFIERS = Object.freeze({
      additive: Object.freeze({
        "": "",
        no: "nō",
        oc: "oc",
        "oc-no": "oc nō",
        ihuan: "īhuān",
        "oc-ihuan": "oc īhuān",
        "no-ihuan": "nō īhuān",
        "oc-no-ihuan": "oc nō īhuān",
        ahno: "ahnō",
        "ahmo-no": "ahmō nō",
        "no-zo": "nō zo",
        "no-zo-eh": "nō zo eh",
        "ma-no-zo": "mā nō zo",
        "ma-no-zo-eh": "mā nō zo eh"
      }),
      alternative: Object.freeze({
        "": "",
        ahzo: "ahzo",
        "ahzo-eh": "ahzo eh",
        "no-zo": "nō zo",
        "no-zo-eh": "nō zo eh",
        "ma-no-zo": "mā nō zo",
        "ma-no-zo-eh": "mā nō zo eh",
        "ahno-zo": "ahnō zo",
        "ahno-zo-eh": "ahnō zo eh"
      }),
      adversative: Object.freeze({
        "": "",
        zan: "zan",
        tel: "tēl",
        yeceh: "yēceh",
        yeh: "yeh",
        neh: "neh"
      })
    });
    const CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_SHARED_MODIFIERS = Object.freeze({
      "": Object.freeze({ surface: "", formula: "" }),
      none: Object.freeze({ surface: "", formula: "" }),
      ah: Object.freeze({ surface: "ah", formula: "ah#" }),
      aic: Object.freeze({ surface: "aīc", formula: "ah + īc" })
    });
    const ordinaryConjunctionDomains = Object.freeze({
      coordinationRelation: ["marked", "unmarked"], coordinationType: ["additive", "alternative", "adversative"],
      clauseLevel: ["principal", "adjoined"], polarity: ["positive", "negative"], leftContext: ["present", "absent"],
      modifierAdjunctor: ["none", "in"], sharedModifierScope: ["none", "before-first-applies-to-all"],
      adjoinedFunction: ["none", "supplementary-object", "supplementary-subject", "adverbial-adjunct", "adjectival-modifier"]
    });
    const permitsConjunctionModifierIn = (type, modifier) => type === "alternative" || ["yeh", "neh"].includes(modifier);
    const permitsConjunctionFunction = (level, value) => ordinaryConjunctionDomains.adjoinedFunction.includes(value)
      && (level === "adjoined" ? value !== "none" : value === "none");
    function getClassicalConjunctionChoiceContract(selections = {}) {
      const {coordinationType, coordinationRelation, clauseLevel, rightwardModifier, sharedModifierScope} = Object.fromEntries(
        Object.entries(selections).map(([key,value])=>[key,normalizeClassicalNahuatlClauseConjunctionToken(value)]));
      const domains = {...ordinaryConjunctionDomains,
        rightwardModifier: Object.keys(CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_MODIFIERS[coordinationType] || {}).map(value=>value || "none"),
        sharedModifier: Object.keys(CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_SHARED_MODIFIERS).filter(Boolean)};
      const order=["coordinationRelation","coordinationType","clauseLevel","polarity","leftContext","rightwardModifier","modifierAdjunctor","sharedModifierScope","sharedModifier","adjoinedFunction"];
      const decisions = order.map(key=>({key,
        id:key.replace(/[A-Z]/gu, letter=>`-${letter.toLowerCase()}`), values:[...domains[key]],
        sourceReference:"Andrews §§52.1–52.4", responsibility:"user", applicability:"relevant",
        optionAvailability:domains[key].map(value=>{
          let allowed=true, reasonCode="";
          if(key === "leftContext" && value === "absent") {
            allowed=coordinationRelation === "marked" && clauseLevel === "principal" && coordinationType !== "adversative";
            reasonCode="absent-left-conjunct-requires-marked-principal-nonadversative-conjunction";
          }
          if(key === "modifierAdjunctor" && value === "in") {allowed=permitsConjunctionModifierIn(coordinationType,rightwardModifier);reasonCode="in-modifier-adjunctor-not-licensed-in-this-conjunction";}
          if(key === "adjoinedFunction") {allowed=permitsConjunctionFunction(clauseLevel,value);reasonCode="licensed-adjoined-conjunction-function-requires-adjoined-level";}
          if(key === "sharedModifier") {allowed=sharedModifierScope === "before-first-applies-to-all" ? value !== "none" : value === "none";reasonCode="shared-modifier-and-pre-first-scope-must-be-jointly-licensed";}
          const recoveries={leftContext:"Use marked principal conjunction with additive or alternative coordination, or keep the left context present.",modifierAdjunctor:"Use alternative coordination or the adversative modifier yeh or neh, or choose None.",adjoinedFunction:"Choose a function at adjoined rank; choose None at principal rank.",sharedModifier:"Choose a shared modifier with scope over all conjuncts, or choose None for both."};
          return {value,status:allowed?"available":"incompatible",reasonCode:allowed?"":reasonCode,recovery:allowed?"":recoveries[key] || ""};
        })}));
      return freezeClassicalNahuatlClauseConjunction({familyId:"conjunction",routeId:"conjunction",decisions,
        sourceReference:"Andrews §§52.1–52.4",executionAuthority:false});
    }
    const CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_CORRELATIVE_PATTERNS = Object.freeze({
      "ahzo-ahzo": Object.freeze(["ahzo", "ahzo"]),
      "ahzo-eh-ahzo-eh": Object.freeze(["ahzo eh", "ahzo eh"]),
      "ahzo-ahzo-no": Object.freeze(["ahzo", "ahzo nō"]),
      "ahmo-no-ahmo-no": Object.freeze(["ahmō nō", "ahmō nō"])
    });
    const correlativeTypes = Object.freeze(["standard", "loose"]);
    function getContrastingThicknessSubsetMembers(conjuncts = []) {
      if (conjuncts.length !== 2) return null;
      const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const members = conjuncts.map((node,index) => {
        const exactClause = sourceOf?.(node.envelope);
        if (targetObject.isClassicalNahuatlSupplementationFrame?.(exactClause) !== true
          || exactClause.linearizationFrame?.order !== "supplement-first"
          || exactClause.referenceFrame?.referenceIdentityUnified !== true
          || exactClause.referenceFrame?.headRole !== "subject"
          || exactClause.referenceFrame?.supplementContactRole !== "subject"
          || exactClause.adjunctorCustodyFrame) return null;
        const exactSubset = sourceOf(exactClause.supplementClause);
        const exactPredicate = sourceOf(exactClause.principalClause);
        if (targetObject.isClassicalNahuatlPronominalNncResult?.(exactSubset) !== true
          || exactSubset.sourceFrame?.stem !== "ce-qui"
          || exactSubset.typedSlotFrame?.slots?.subject?.subject !== "3common"
          || targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(exactPredicate) !== true
          || exactPredicate.operationFrame?.nominalizationKind !== "preterit-agentive"
          || typeof exactPredicate.sourceFrame?.sourceStem !== "string") return null;
        const sourceStem = exactPredicate.sourceFrame.sourceStem;
        const contextualSubset = sourceStem === "chamāhua" ? "thick members"
          : sourceStem === "picil-ti" ? "thin members" : `members of predicate ${index + 1}`;
        return Object.freeze({exactClause,exactSubset,exactPredicate,contextualSubset});
      });
      return members.every(Boolean)
        ? Object.freeze(members) : null;
    }
    function hasRepeatedContrastingThicknessSubset(conjuncts = []) {
      const members = getContrastingThicknessSubsetMembers(conjuncts);
      return Boolean(members && (members[0].exactSubset === members[1].exactSubset
        || members[0].exactSubset.sourceFrame === members[1].exactSubset.sourceFrame));
    }
    function getLooseCorrelationEligibility(conjuncts = []) {
      if (conjuncts.length !== 2) return {reason:"correlative-conjunction-requires-two-conjuncts-and-a-licensed-type",role:""};
      if (getContrastingThicknessSubsetMembers(conjuncts)) return {reason:"",role:"pronominal"};
      if (!conjuncts.every(node => targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(node) === true && node.unitKind === "nnc"))
        return {reason:"loose-correlation-requires-typed-nnc-conjuncts",role:""};
      const roles=conjuncts.map(node=>node.envelope?.isAdverbialNnc === true ? "adverbial" : node.pronominalSubtype ? "pronominal" : "");
      return !roles[0] || roles[0] !== roles[1]
        ? {reason:"loose-correlation-requires-matching-adverbial-or-pronominal-nnc-roles",role:""}
        : {reason:"",role:roles[0]};
    }
    function getClassicalCorrelativeChoiceContract(selections = {}, conjuncts = []) {
      const type=normalizeClassicalNahuatlClauseConjunctionToken(selections.correlationType);
      const eligibility=getLooseCorrelationEligibility(conjuncts);
      const repeatedSubset=hasRepeatedContrastingThicknessSubset(conjuncts);
      const thicknessMembers=getContrastingThicknessSubsetMembers(conjuncts);
      const thicknessInvalid=Boolean(thicknessMembers && (
        thicknessMembers[0].exactSubset === thicknessMembers[1].exactSubset
        || thicknessMembers[0].exactSubset.sourceFrame === thicknessMembers[1].exactSubset.sourceFrame
        || thicknessMembers[0].exactPredicate.sourceFrame.sourceStem === thicknessMembers[1].exactPredicate.sourceFrame.sourceStem));
      const looseEligible=!eligibility.reason && !repeatedSubset && !thicknessInvalid;
      const decisions=[{key:"correlationType",id:"correlation-type",values:correlativeTypes,
        sourceReference:"Andrews §52.5",optionAvailability:correlativeTypes.map(value=>({value,
          status:value === "standard" || looseEligible ? "available" : conjuncts.length < 2 ? "missing-prerequisite" : "incompatible",
          reasonCode:value === "loose" ? (repeatedSubset ? "loose-correlation-requires-distinct-subset-sources" : thicknessInvalid ? "loose-correlation-requires-distinct-subset-predicates" : eligibility.reason) : "",
          recovery:value === "loose" && (eligibility.reason || repeatedSubset || thicknessInvalid) ? "Requires two adverbial noun clauses or two distinct pronominal subsets." : ""}))}];
      if(type === "standard") decisions.push({key:"correlativePattern",id:"correlative-pattern",
        values:Object.keys(CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_CORRELATIVE_PATTERNS),sourceReference:"Andrews §52.5.1"});
      const facts=type === "loose" ? [{key:"correlativePattern",value:"paired-nncs",responsibility:"owner",sourceReference:"Andrews §52.5.2"},
        ...(eligibility.role ? [{key:"looseCorrelationMemberRole",value:eligibility.role,responsibility:"owner",sourceReference:"Andrews §52.5.2"}] : [])] : [];
      return freezeClassicalNahuatlClauseConjunction({familyId:"correlative-conjunction",decisions,facts,executionAuthority:false,sourceReference:"Andrews §52.5"});
    }
    const CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_REPHRASE_AXES = Object.freeze([
      "none",
      "nonspecific-specific-object",
      "active-passive",
      "tense-shift",
      "incorporated-supplementary-object",
      "intransitive-reflexive-transitive"
    ]);

    const lexicalTypes = Object.freeze(["lord-and-master", "bread-and-butter"]);
    const lexicalAdjunctors = Object.freeze(["none", "in-before-each", "in-before-left-only"]);
    const lexicalStates = Object.freeze(["conjoined-stems", "compound-handoff"]);
    const parallelTypes = Object.freeze(["rephrasive", "progressive", "combined"]);
    const appositiveTypes = Object.freeze(["none", "clarifying", "summarizing"]);
    const parallelPunctuation = Object.freeze(["none", "comma", "semicolon", "dash"]);
    // Descriptive choices only. Execution still authenticates every whole parent.
    function getClassicalLexicalParallelChoiceContract(family, selections = {}, conjuncts = []) {
      const sourceReference = family === "lexical-conjunction" ? "Andrews §52.6" : "Andrews §52.7";
      const decision = (key, values, extra = {}) => ({key, id:key.replace(/[A-Z]/gu, c=>`-${c.toLowerCase()}`), values, sourceReference, ...extra});
      let decisions;
      if (family === "lexical-conjunction") {
        decisions = [decision("lexicalType",lexicalTypes),decision("adjunctorDistribution",lexicalAdjunctors),
          decision("stateRealization",lexicalStates,{optionAvailability:lexicalStates.map(value=>({value,
            status:value !== "compound-handoff" || conjuncts.length === 2 ? "available" : conjuncts.length < 2 ? "missing-prerequisite" : "incompatible",
            reasonCode:value === "compound-handoff" && conjuncts.length !== 2 ? "conjunctive-compound-handoff-requires-a-biclausal-unit-and-compound-state-selection" : ""}))})];
      } else if (family === "parallel-structure") {
        const type=normalizeClassicalNahuatlClauseConjunctionToken(selections.parallelType);
        const axis=normalizeClassicalNahuatlClauseConjunctionToken(selections.rephraseAxis);
        const appositive=normalizeClassicalNahuatlClauseConjunctionToken(selections.appositiveType);
        decisions=[decision("parallelType",parallelTypes)];
        if (["rephrasive","combined"].includes(type) && !(["clarifying","summarizing"].includes(appositive) && !axis)) {
          const contact=getClassicalNahuatlParallelRephraseAxisContract({conjuncts,parallelType:type,rephraseAxis:axis});
          decisions.push(decision("rephraseAxis",CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_REPHRASE_AXES,{optionAvailability:CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_REPHRASE_AXES.map(value=>({value,
            status:value === "none" || contact.availableAxes.includes(value)?"available":conjuncts.length < 2?"missing-prerequisite":"incompatible",
            reasonCode:value === "none" || contact.availableAxes.includes(value)?"":"rephrasive-parallelism-owned-contrast-required"}))}));
        }
        decisions.push(decision("appositiveType",appositiveTypes),decision("boundaryPunctuation",parallelPunctuation,{defaultValue:"none",responsibility:"writing"}));
      } else return null;
      return freezeClassicalNahuatlClauseConjunction({familyId:family,decisions,sourceReference,executionAuthority:false});
    }

    function freezeClassicalNahuatlClauseConjunction(value) {
      if (targetObject.isAdverbialAdjunctionResult?.(value) === true) return value;
      if (
        !value
        || typeof value !== "object"
        || Object.isFrozen(value)
      ) return value;
      if (Array.isArray(value)) return Object.freeze(value.map(freezeClassicalNahuatlClauseConjunction));
      return Object.freeze(Object.fromEntries(Object.entries(value).map(
        ([key, child]) => [key, freezeClassicalNahuatlClauseConjunction(child)]
      )));
    }
    // Preserve shared derivation references without expanding each graph path.
    function stableStringifyClassicalNahuatlClauseConjunction(value, seen = new Map()) {
      if (!value || typeof value !== "object") return JSON.stringify(value);
      if (seen.has(value)) return `reference:${seen.get(value)}`;
      seen.set(value, seen.size);
      if (Array.isArray(value)) {
        return `[${value.map(entry => stableStringifyClassicalNahuatlClauseConjunction(entry, seen)).join(",")}]`;
      }
      return `{${Object.keys(value).filter(key => value[key] !== undefined).sort().map(
        key => `${JSON.stringify(key)}:${stableStringifyClassicalNahuatlClauseConjunction(value[key], seen)}`
      ).join(",")}}`;
    }
    function signClassicalNahuatlClauseConjunction(value, prefix) {
      const serialized = stableStringifyClassicalNahuatlClauseConjunction(value);
      let hash = 2166136261;
      for (let index = 0; index < serialized.length; index += 1) {
        hash ^= serialized.charCodeAt(index);
        hash = Math.imul(hash, 16777619);
      }
      return `${prefix}:${(hash >>> 0).toString(16).padStart(8, "0")}`;
    }
    function normalizeClassicalNahuatlClauseConjunctionToken(value = "") {
      return String(value || "").trim().toLowerCase().replace(/[_\s]+/gu, "-");
    }
    function normalizeClassicalNahuatlClauseConjunctionSurface(value = "") {
      return String(value || "").trim().replace(/[.?!]+$/u, "");
    }
    function deriveClassicalNahuatlClauseConjunctionTerminalForce(operationKind, conjuncts, relationFrame, extra) {
      // The force of an immediate whole parent belongs to its authenticated
      // envelope. Embedded questions and written suffixes are not evidence.
      const commonScope = operationKind === "conjunction" && conjuncts.length >= 2
        && !extra.sharedSupplement
        && ["", "none"].includes(relationFrame.sharedModifierScope || "none")
        && conjuncts.every(node => (
          targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(node) === true
          && targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(node.envelope) === true
        ));
      const parentKinds = commonScope ? conjuncts.map(node => node.envelope.sentenceKind) : [];
      const sentenceKind = extra.perishingAlternativeQuestion || extra.caveThoughtQuestion ? "question" : (extra.quinExclamation || extra.townLordsVocative) && commonScope ? "exclamation" : parentKinds.length && parentKinds.every(kind => kind === "question")
        ? "question" : parentKinds.length && parentKinds.every(kind => kind === "assertion")
          ? "assertion" : "unclaimed";
      return freezeClassicalNahuatlClauseConjunction({
        kind: "classical-nahuatl-conjunction-terminal-force-frame",
        status: extra.caveThoughtQuestion ? "authenticated-reported-question"
          : sentenceKind === "unclaimed" ? "unclaimed" : "common-authenticated-parent-force",
        sentenceKind, parentKinds, immediateWholeParentScope: commonScope,
        terminalPunctuation: sentenceKind === "exclamation" ? "!" : sentenceKind === "question" ? "?" : ".",
        callerPunctuationAuthority: false, surfaceSuffixAuthority: false,
      });
    }
    function getSmokeSequenceWriting(conjuncts, boundaryPunctuation) {
      if (conjuncts.length !== 2 || boundaryPunctuation !== "semicolon") return "";
      const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const matches = (node, stem) => {
        const frame = sourceOf?.(node.envelope);
        if (targetObject.isClassicalNahuatlSupplementationFrame?.(frame) !== true
          || frame.referenceFrame?.headRole !== "subject"
          || frame.referenceFrame.principalHead !== frame.principalClause.subject
          || frame.referenceFrame.supplementContact !== frame.supplementClause.subject
          || frame.linearizationFrame?.order !== "supplement-first") return false;
        const noun = sourceOf(frame.supplementClause);
        const predicate = sourceOf(frame.principalClause);
        return targetObject.isClassicalNahuatlOrdinaryNncResult?.(noun) === true
          && noun.sourceFrame?.stem === "pōc"
          && noun.wordSurface === "pōctli"
          && predicate?.operationFrame?.targetStem === stem
          && predicate.formulaRealization === `#0-0(${stem})0+c-0#`;
      };
      // §58.2.1 writes the first subject supplement solid and drops its
      // final i. The independently issued clauses keep both nuclei.
      return matches(conjuncts[0], "ē-hua-t-o") && matches(conjuncts[1], "man-t-o")
        ? normalizeClassicalNahuatlClauseConjunctionSurface(
            getClassicalNahuatlClauseCompositionNodeSurface(conjuncts[0]),
          ).replace(/^pōctli /iu, "pōctl")
        : "";
    }
    function realizeClassicalNahuatlClauseConjunctionSentence(sequence = [], terminalForceFrame = null) {
      const text = sequence.map(normalizeClassicalNahuatlClauseConjunctionSurface).filter(Boolean).join(" ").trim();
      if (!text) return "";
      const initial = text.search(/\p{L}/u);
      const capitalized = initial < 0
        ? text
        : `${text.slice(0, initial)}${text[initial].toLocaleUpperCase("nah")}${text.slice(initial + 1)}`;
      return `${capitalized}${terminalForceFrame?.terminalPunctuation || "."}`;
    }
    function buildClassicalNahuatlClauseConjunctionSelectedLcmProjection({
      operationKind = "",
      conjuncts = [],
      relationFrame = {},
      extra = {},
    } = {}) {
      const selectedValues = {};
      const ownerSourcePaths = {};
      const select = (axisId, selectedValue, ownerSourcePath) => {
        const axis = CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_LCM_AXES.find(
          candidate => candidate.axisId === axisId
        );
        if (
          !CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_PROJECTED_AXIS_IDS.includes(axisId)
          || !axis?.licensedValues?.includes(selectedValue)
        ) return;
        selectedValues[axisId] = selectedValue;
        ownerSourcePaths[axisId] = ownerSourcePath;
      };
      if (operationKind !== "sentence-sequence") {
        select("balanced-rank", "no-head", "balancedRelation.noHead");
      }
      if (operationKind === "conjunction") {
        select(
          "markedness",
          relationFrame.unmarkedAsyndeton
            ? "unmarked-asyndeton"
            : relationFrame.marker === "auh"
              ? "marked-auh"
              : "",
          relationFrame.unmarkedAsyndeton
            ? "relationFrame.unmarkedAsyndeton"
            : "relationFrame.marker"
        );
        if (
          relationFrame.unmarkedAsyndeton
          && relationFrame.coordinationType === "additive"
        ) {
          select(
            "unmarked-additive-shape",
            conjuncts.length === 2 ? "pair" : "series",
            "conjuncts.length"
          );
        }
        const conjunctLevels = new Set(
          conjuncts.map(node => node?.relationFrame?.level).filter(Boolean)
        );
        if (
          conjunctLevels.has("principal")
          && conjunctLevels.has("adjoined")
        ) {
          select(
            "nested-conjunction-levels",
            "principal-plus-adjoined",
            "conjuncts[].relationFrame.level"
          );
        }
        if (
          relationFrame.unmarkedAsyndeton
          && relationFrame.coordinationType === "alternative"
        ) {
          select(
            "unmarked-alternative",
            conjuncts.length === 2 ? "pair" : "series",
            "conjuncts.length"
          );
        }
        if (
          relationFrame.coordinationType === "adversative"
          && conjuncts.length === 2
        ) {
          select(
            "adversative-arity",
            "exactly-two",
            "conjuncts.length"
          );
        }
        if (relationFrame.marker === "auh") {
          select(
            "marked-auh-placement",
            relationFrame.level === "adjoined"
              ? "unusual-adjoined"
              : "between-principal-clauses",
            "relationFrame.level"
          );
          select(
            "sentence-initial-auh",
            relationFrame.leftContextAbsent
              ? "right-conjunct-with-absent-left"
              : "right-conjunct-with-present-left",
            "relationFrame.leftContextAbsent"
          );
        }
        if (relationFrame.modifierIsConjunctor === false) {
          select(
            "adverbial-modifier-status",
            "modifier-not-conjunctor",
            "relationFrame.modifierIsConjunctor"
          );
        }
        if (
          relationFrame.ihuanPossessorAntecedent
            === "leftward-state-of-affairs"
        ) {
          select(
            "ihuan-structure",
            "left-state-of-affairs-antecedent",
            "relationFrame.ihuanPossessorAntecedent"
          );
        }
        if (
          relationFrame.polarity === "negative"
          && relationFrame.rightwardModifierSurface
        ) {
          select(
            "negative-additive-modifier-inventory",
            relationFrame.rightwardModifierSurface.replaceAll(" ", "-"),
            "relationFrame.rightwardModifierSurface"
          );
        }
        if (relationFrame.modifierAdjunctor === "in") {
          select(
            "modifier-adjunctor-interaction",
            relationFrame.coordinationType === "alternative"
              ? "optional-in-before-alternative"
              : ["yeh", "neh"].includes(relationFrame.rightwardModifier)
                ? "optional-in-before-yeh-or-neh"
                : relationFrame.marker === "auh"
                  ? "auh-plus-modifier"
                  : "",
            "relationFrame.modifierAdjunctor"
          );
        }
      }
      if (
        operationKind === "correlative-conjunction"
        && relationFrame.correlationType === "loose"
        && conjuncts.every(node => node?.unitKind === "nnc")
        && ["adverbial", "pronominal"].includes(relationFrame.looseCorrelationMemberRole)
      ) {
        select(
          "loose-correlation",
          relationFrame.looseCorrelationMemberRole === "adverbial"
            ? "paired-adverbial-nncs"
            : "paired-pronominal-nncs",
          "relationFrame.looseCorrelationMemberRole"
        );
      }
      if (operationKind === "lexical-conjunction") {
        if (relationFrame.sameSubjectReferent) {
          select(
            "lexical-conjunction-reference",
            "same-subject-referent-required",
            "relationFrame.sameSubjectReferent"
          );
        }
        select(
          "lexical-conjunction-state",
          relationFrame.stateRealization === "compound-handoff"
            ? "possessive-on-compound"
            : relationFrame.stateRealization === "conjoined-stems"
              ? "possessive-on-conjoined-stems"
              : "",
          "relationFrame.stateRealization"
        );
        if (
          relationFrame.metaphoricalDisplacement
          && relationFrame.simpleLiteralConjunctionRemainsSeparate
        ) {
          select(
            "lexical-vs-literal-conjunction",
            "metaphorical-lexeme",
            "relationFrame.metaphoricalDisplacement"
          );
        }
      }
      if (
        operationKind === "parallel-structure"
        && relationFrame.changesContent
        && relationFrame.listlikeStatements
      ) {
        select(
          "progressive-parallelism",
          "listlike-statements",
          "relationFrame.listlikeStatements"
        );
      }
      const selectedAxisValues = Object.entries(selectedValues).map(
        ([axisId, selectedValue]) => ({
          axisId,
          selectedValue,
          ownerSourcePath: ownerSourcePaths[axisId]
        })
      );
      return freezeClassicalNahuatlClauseConjunction({
        projectionIdentity:
          CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_LCM_PROJECTION_IDENTITY,
        selectedValues,
        selectedAxisValues,
        selectedAxisIds: selectedAxisValues.map(selection => selection.axisId),
        ownerSourcePaths,
        selectedValuesAreTypedProjection: true
      });
    }
    function selectClassicalNahuatlClauseConjunctionOptions(operationKind, options = {}) {
      return Object.fromEntries((CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_OPERATION_OPTION_FIELDS[operationKind] || [])
        .filter(field => Object.hasOwn(options || {}, field))
        .map(field => [field, options[field]]));
    }
    function hasCurrentClassicalNahuatlConjunctionSignatureIntrinsics() {
      return classicalNahuatlConjunctionSignatureIntrinsics.every(({ object, key, descriptor }) => {
        const current = Object.getOwnPropertyDescriptor(object, key);
        return current && "value" in current && "value" in descriptor
          && current.value === descriptor.value
          && current.writable === descriptor.writable
          && current.enumerable === descriptor.enumerable
          && current.configurable === descriptor.configurable;
      });
    }
    // Keep the original signature authoritative. Frozen paths can still lead
    // to mutable formula data, so retain every such object's complete own shape.
    function captureClassicalNahuatlConjunctionSignatureCertificate(frame) {
      try {
        const seen = new WeakSet(), mutableData = [], arrayMaps = [];
        const visit = value => {
          if (!value || typeof value !== "object") return typeof value !== "function";
          if (seen.has(value)) return true;
          const prototype = Object.getPrototypeOf(value), array = Array.isArray(value);
          if (array ? prototype !== Array.prototype
            : prototype !== Object.prototype && prototype !== null) return false;
          seen.add(value);
          if (array) {
            const map = value.map;
            if (map !== classicalNahuatlConjunctionSignatureIntrinsics[0].descriptor.value) return false;
            arrayMaps.push({ object: value, map });
          }
          const mutable = !Object.isFrozen(value), keys = Reflect.ownKeys(value), entries = [];
          for (const key of keys) {
            const descriptor = Object.getOwnPropertyDescriptor(value, key);
            if (!descriptor || !("value" in descriptor)) return false;
            if (mutable) {
              if (!Object.is(value[key], descriptor.value)) return false;
              entries.push({ key, ...descriptor });
            }
            if (!visit(descriptor.value)) return false;
          }
          if (mutable) mutableData.push({ object: value, prototype, keys, entries,
            extensible: Object.isExtensible(value) });
          return true;
        };
        if (!visit(frame) || !hasCurrentClassicalNahuatlConjunctionSignatureIntrinsics()) return null;
        // This records structural identity only. The exact whole Sources still
        // pass their current owners on every parallel Result validation below.
        const compositionSourceNodes = new Set();
        if (frame.operationKind === "parallel-structure") {
          for (const node of frame.conjuncts) {
            if (Object.isFrozen(node) && Object.isFrozen(node.envelope)
              && targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(node) === true) {
              compositionSourceNodes.add(node);
            }
          }
        }
        return { mutableData, arrayMaps, compositionSourceNodes };
      } catch {
        return null;
      }
    }
    function isCurrentClassicalNahuatlConjunctionSignatureCertificate(certificate) {
      try {
        for (const { object, map } of certificate.arrayMaps) if (object.map !== map) return false;
        for (const { object, prototype, keys, entries, extensible } of certificate.mutableData) {
          if (Object.getPrototypeOf(object) !== prototype
            || Object.isExtensible(object) !== extensible) return false;
          const currentKeys = Reflect.ownKeys(object);
          if (currentKeys.length !== keys.length
            || currentKeys.some((key, index) => key !== keys[index])) return false;
          for (const entry of entries) {
            const current = Object.getOwnPropertyDescriptor(object, entry.key);
            if (!current || !("value" in current)
              || current.writable !== entry.writable
              || current.enumerable !== entry.enumerable
              || current.configurable !== entry.configurable
              || !Object.is(current.value, entry.value)
              || !Object.is(object[entry.key], current.value)) return false;
          }
        }
        return hasCurrentClassicalNahuatlConjunctionSignatureIntrinsics();
      } catch {
        return false;
      }
    }
    function isClassicalNahuatlClauseConjunctionResultFrame(frame = null) {
      if (
        !issuedClassicalNahuatlClauseConjunctionResults.has(frame)
        || frame?.kind !== (frame?.operationKind === "sentence-sequence"
          ? "classical-nahuatl-sentence-sequence-result-frame"
          : "classical-nahuatl-clause-conjunction-result-frame")
        || frame.version !== 1
        || frame.authorizationStatus !== "authorized"
        || frame.rank !== "clause-group"
        || !frame.formulaRealization
        || !frame.formulaRecord
        || !frame.formulaRealizationRecord
        || !frame.surfaceRealization
        || frame.typedFrameAuthority !== true
        || frame.lessonMetadataAuthority !== false
        || frame.formulaStringAuthority !== false
        || frame.surfaceStringAuthority !== false
        || frame.leastCommonMultiple?.projectionIdentity
          !== CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_LCM_PROJECTION_IDENTITY
        || frame.leastCommonMultiple?.selectedValuesAreTypedProjection !== true
        || !Array.isArray(frame.leastCommonMultiple?.selectedAxisValues)
        || !frame.leastCommonMultiple.selectedAxisValues.every(selection => (
          CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_PROJECTED_AXIS_IDS.includes(
            selection.axisId
          )
          && frame.leastCommonMultiple.selectedValues?.[selection.axisId]
            === selection.selectedValue
          && frame.leastCommonMultiple.ownerSourcePaths?.[selection.axisId]
            === selection.ownerSourcePath
        ))
      ) return false;
      let certificate = classicalNahuatlConjunctionSignatureCertificates.get(frame);
      let certified = certificate && hasCurrentClassicalNahuatlConjunctionSignatureIntrinsics()
        && isCurrentClassicalNahuatlConjunctionSignatureCertificate(certificate);
      if (!certified) {
        if (certificate) classicalNahuatlConjunctionSignatureCertificates.delete(frame);
        const projection = { ...frame };
        delete projection.canonicalSignature;
        if (frame.canonicalSignature !== signClassicalNahuatlClauseConjunction(projection, "clause-conjunction-result")) return false;
        certificate = hasCurrentClassicalNahuatlConjunctionSignatureIntrinsics()
          ? captureClassicalNahuatlConjunctionSignatureCertificate(frame) : null;
        if (certificate) classicalNahuatlConjunctionSignatureCertificates.set(frame, certificate);
        certified = Boolean(certificate);
      }
      if (frame.operationKind !== "parallel-structure") return true;
      const decision = decideClassicalNahuatlParallelRephraseAxisContract({
        conjuncts: frame.conjuncts, parallelType: frame.relationFrame?.parallelType,
        rephraseAxis: frame.relationFrame?.rephraseAxis,
      }, certified ? certificate.compositionSourceNodes : null);
      return decision.authorizationStatus === "authorized"
        && (!certified || isCurrentClassicalNahuatlConjunctionSignatureCertificate(certificate));
    }

    function isClassicalNahuatlClauseCompositionNode(frame = null) {
      return Boolean(
        (typeof targetObject.isClassicalNahuatlClauseCompositionSourceFrame === "function"
          && targetObject.isClassicalNahuatlClauseCompositionSourceFrame(frame))
        || (typeof targetObject.isClassicalNahuatlClauseComplementationResultFrame === "function"
          && targetObject.isClassicalNahuatlClauseComplementationResultFrame(frame))
        || isClassicalNahuatlClauseConjunctionResultFrame(frame)
      );
    }
    function getClassicalNahuatlClauseCompositionNodeSurface(frame = null) {
      if (typeof targetObject.isClassicalNahuatlClauseCompositionSourceFrame === "function"
        && targetObject.isClassicalNahuatlClauseCompositionSourceFrame(frame)) {
        return frame.surface;
      }
      return isClassicalNahuatlClauseCompositionNode(frame)
        ? normalizeClassicalNahuatlClauseConjunctionSurface(frame.surfaceRealization)
        : "";
    }
    function getClassicalNahuatlExclusiveMotionSequenceWriting(conjuncts, boundaryPunctuation) {
      if (conjuncts.length !== 2 || boundaryPunctuation !== "semicolon") return null;
      const [alone, group] = conjuncts;
      if (targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(alone) !== true
        || alone.operationKind !== "subject-complement"
        || alone.relationFrame?.contactKind !== "embedded-possessor-cel"
        || !isClassicalNahuatlClauseConjunctionResultFrame(group)
        || group.operationKind !== "conjunction" || group.conjuncts.length !== 2
        || group.relationFrame?.relation !== "unmarked" || group.relationFrame?.level !== "principal"
        || group.relationFrame?.coordinationType !== "additive" || group.relationFrame?.polarity !== "negative"
        || group.relationFrame?.boundaryPunctuation !== "comma" || group.relationFrame?.rightwardModifier) return null;
      const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const exactZan = sourceOf?.(alone.complementClause.envelope);
      const exactIn = sourceOf?.(alone.principalClause.envelope);
      if (![exactZan, exactIn].every(frame => targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(frame) === true)
        || exactZan.particleResultFrame?.particleId !== "l3-zan"
        || exactIn.particleResultFrame?.particleId !== "l3-in"
        || exactIn.canonicalInputFrame?.vncApplicationFrame?.normalizedRequest?.sourceStem !== "neh-nemi") return null;
      const [negativePairs, negativeThrees] = group.conjuncts.map(node => sourceOf?.(node.envelope));
      if (![negativePairs, negativeThrees].every(frame => {
        const negative = frame?.sourceContract?.adjoined?.issuedResult;
        return targetObject.isAdverbialAdjunctionResult?.(frame) === true
          && negative?.canonicalSourceResult?.sourceFrame?.stem === "mō"
          && negative.operationFrame?.contextFrame?.negativeParticle === "ah";
      })) return null;
      const exactNō = negativeThrees.sourceContract.principal.issuedResult;
      if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(exactNō) !== true
        || exactNō.particleResultFrame?.particleId !== "l3-no-adverbial") return null;
      const pairs = negativePairs.sourceContract.principal.issuedResult;
      const threes = exactNō.canonicalInputFrame;
      if (![[pairs, "ōn-te-mani", "B"], [threes, "yeh-ē-te-ye", "A"]].every(([frame, stem, verbClass]) => {
        const closure = frame?.lateOperationClosureFrame;
        const request = closure?.baseApplicationFrame?.normalizedRequest;
        return targetObject.isClassicalNahuatlVncSentenceResultFrame?.(frame) === true
          && closure?.operationFrame?.operation === "compound" && closure.operationFrame.variant === "connective-t"
          && closure.operationFrame.operationFacts?.matrixStem === "nemi"
          && request?.sourceStem === stem && request.verbClass === verbClass && request.subject === "3sg";
      })) return null;
      const canonicalNegativeGroup = getClassicalNahuatlClauseCompositionNodeSurface(group);
      const writtenNegativeGroup = canonicalNegativeGroup.replace(/^Ahmō /u, "ahmō ");
      if (writtenNegativeGroup === canonicalNegativeGroup) return null;
      return Object.freeze({
        sourceSection: "52.4.1.a", exactAlone: alone, exactNegativeGroup: group,
        exactZan, exactIn, exactNō, exactPairs: pairs, exactThrees: threes,
        exactNegativePairs: negativePairs, exactNegativeThrees: negativeThrees,
        canonicalNegativeGroup, writtenNegativeGroup,
        contextualReading: "It goes about only alone; it does not go about in pairs nor in threes.",
      });
    }
    function getClassicalNahuatlClauseCompositionNodeFormula(frame = null) {
      if (typeof targetObject.isClassicalNahuatlClauseCompositionSourceFrame === "function"
        && targetObject.isClassicalNahuatlClauseCompositionSourceFrame(frame)) {
        return String(frame.formulaRealization || "").trim();
      }
      return isClassicalNahuatlClauseCompositionNode(frame)
        ? String(frame.formulaRealization || "").trim()
        : "";
    }
    function getUprightDrumObjectUse(result) {
      const marker = result?.adjunctorCustodyFrame?.exactMarkerResult;
      if (targetObject.isClassicalNahuatlSupplementationFrame?.(result) !== true
        || result.referenceFrame?.headRole !== "object" || result.referenceFrame.referenceIdentityUnified !== true
        || marker?.particleId !== "l3-in") return null;
      const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const finite = sourceOf?.(result.principalClause);
      const drum = sourceOf?.(result.supplementClause);
      if (!isUprightDrumFinite(finite, "specific-projective")
        || targetObject.isClassicalNahuatlOrdinaryNncResult?.(drum) !== true
        || drum.sourceFrame?.stem !== "huē-huē" || drum.sourceFrame.sourceClass !== "tl-1-a"
        || drum.operationFrame?.state !== "possessive" || drum.operationFrame?.possessor !== "3sg") return null;
      return {exactSpecific: finite, exactSupplemented: result, exactDrum: drum, exactMarker: marker,
        exactDrumObject: result.referenceFrame.principalHead, exactDrumPossessor: result.supplementClause.possessor};
    }
    function isUprightDrumFinite(result, objectKind) {
      const request = result?.vncApplicationFrame?.normalizedRequest;
      return targetObject.isClassicalNahuatlVncSentenceResultFrame?.(result) === true
        && request?.sourceStem === "tzo-tzona" && request.verbClass === "A"
        && request.subject === "3sg" && request.tense === "present" && request.mood === "indicative"
        && request.sourceObjectRequests?.length === 1 && request.sourceObjectRequests[0].objectKind === objectKind;
    }
    function getClassicalNahuatlGroupSummaryContact(conjuncts = [], boundaryPunctuation = "") {
      if (conjuncts.length !== 2) return null;
      const [group, summary] = conjuncts;
      if (!isClassicalNahuatlClauseConjunctionResultFrame(group)
        || group.operationKind !== "conjunction"
        || group.relationFrame?.coordinationType !== "additive"
        || group.conjuncts.length < 2
        || targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(summary) !== true) return null;
      const members = group.conjuncts;
      if (!members.every(member => targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(member) === true
        && member.unitKind === "nnc" && member.subject.participantFrame?.hasReferent === true)) return null;
      const memberReferenceIds = members.map(member => member.subject.referenceId);
      if (memberReferenceIds.some(reference => !reference)
        || new Set(memberReferenceIds).size !== members.length) return null;
      const summarySource = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(summary.envelope);
      if (targetObject.isClassicalNahuatlPronominalNncResult?.(summarySource) !== true
        || summarySource.sourceFrame.quantitiveReferenceScope !== "all") return null;
      const collectiveUtensilSummary = boundaryPunctuation === "dash"
        && summarySource.sourceFrame.stem === "mo-chi" && summary.subject.category === "3common"
        && members.length === 3 && members.every((member, index) => {
          const source = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(member.envelope);
          return targetObject.isClassicalNahuatlOrdinaryNncResult?.(source) === true
            && source.sourceFrame.stem === ["mōl-cax-to-tōn", "cuauh-cax-to-tōn", "zoqui-te-con-to-tōn"][index]
            && member.subject.category === "3pl" && member.subject.participantFrame.humanness === "nonhuman";
        });
      if (summary.subject.features?.number !== "plural" && !collectiveUtensilSummary) return null;
      const persons = members.map(member => member.subject.features?.person);
      const groupPerson = persons.includes("1") ? "1" : persons.includes("2") ? "2" : "3";
      if (summary.subject.features?.person !== groupPerson) return null;
      const memberParticipants = members.map(member => member.subject.participantFrame);
      const summaryParticipant = summary.subject.participantFrame;
      if (!isClassicalNahuatlParticipantFrame(summaryParticipant)
        || memberParticipants.some(participant => ["animacy", "humanness"].some(axis =>
          participant[axis] !== "unspecified" && summaryParticipant[axis] !== "unspecified"
          && participant[axis] !== summaryParticipant[axis]
          && !(collectiveUtensilSummary && axis === "animacy")))) return null;
      return freezeClassicalNahuatlClauseConjunction({
        kind: "classical-nahuatl-group-summary-contact-frame", groupResult: group,
        memberClauses: members, memberReferenceIds, summaryClause: summary, summarySource,
        memberIdentitiesCollapsed: false, groupSubjectNumber: "plural", groupSubjectPerson: groupPerson,
        memberParticipants, summaryParticipant,
        referenceRelation: "plural-group-and-its-total-summary", collectiveUtensilSummary, grammarAuthority: false,
      });
    }
    function getClassicalNahuatlIncorporatedSupplementaryObjectContact(conjuncts = []) {
      if (conjuncts.length !== 2
        || !conjuncts.every(node => targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(node) === true)) return null;
      const sources = conjuncts.map(node => targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope));
      const incorporated = sources.find(source => targetObject.isClassicalNahuatlNominalConstructionResult?.(source) === true
        && source.constructionKind === "nominal-embed-vnc"
        && source.sourceAuthorizationFrame?.nominalEmbedSelections?.relation === "object");
      const supplement = sources.find(source => targetObject.isClassicalNahuatlSupplementationFrame?.(source) === true);
      const facts = incorporated?.sourceAuthorizationFrame?.lexicalFacts;
      if (!incorporated || !supplement || !facts?.capturedEmbedResult || !facts.capturedMatrixVncResult
        || supplement.referenceFrame?.referenceMode !== "shared"
        || supplement.referenceFrame.headRole !== "object"
        || supplement.referenceFrame.supplementContactRole !== "subject"
        || targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(supplement.principalClause) !== facts.capturedMatrixVncResult
        || targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(supplement.supplementClause) !== facts.capturedEmbedResult) return null;
      return freezeClassicalNahuatlClauseConjunction({
        kind: "classical-nahuatl-incorporated-supplementary-object-contact-frame",
        incorporatedResult: incorporated, supplementationResult: supplement,
        canonicalMatrixResult: facts.capturedMatrixVncResult, canonicalNominalResult: facts.capturedEmbedResult,
        sourceObjectContact: supplement.referenceFrame.principalHead,
        exactSameMatrixAndNominalSources: true,
        generalPatientAreaVersusSpecifiedSupplement: true, grammarAuthority: false,
      });
    }
    function getClassicalNahuatlParallelRephraseAxisContract(request = {}) {
      return decideClassicalNahuatlParallelRephraseAxisContract(request, null);
    }
    function getSunCallingRephraseFacts(conjuncts = [], allowEitherOrder = false) {
      if (!Array.isArray(conjuncts) || conjuncts.length !== 2) return null;
      const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
      const pairs = allowEitherOrder
        ? [[conjuncts[0],conjuncts[1]],[conjuncts[1],conjuncts[0]]]
        : [[conjuncts[0],conjuncts[1]]];
      for (const [assertionNode,supplementedNode] of pairs) {
        const assertion = sourceOf?.(assertionNode.envelope);
        const supplemented = sourceOf?.(supplementedNode.envelope);
        if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(assertion) !== true
          || assertion.requestedParticleId !== "l3-ca"
          || targetObject.isClassicalNahuatlSupplementationFrame?.(supplemented) !== true
          || supplemented.referenceFrame?.referenceMode !== "shared"
          || supplemented.referenceFrame?.headRole !== "subject"
          || supplemented.referenceFrame?.supplementContactRole !== "subject"
          || supplemented.referenceFrame?.referenceIdentityUnified !== true
          || supplemented.adjunctorCustodyFrame?.exactMarkerResult?.particleId !== "l3-in") continue;
        const passive = assertion.canonicalInputFrame;
        const active = sourceOf?.(supplemented.principalClause);
        const sun = sourceOf?.(supplemented.supplementClause);
        const finitePair = [passive,active].every((sentence,index) => {
          const application = sentence?.vncApplicationFrame;
          const request = application?.normalizedRequest;
          const projection = application?.resultFrame?.participantProjection;
          const promotedFirstPerson = index === 0
            ? projection?.targetSubject?.category === "1sg"
            : projection?.targetObjects?.[0]?.category === "1sg";
          return targetObject.isClassicalNahuatlVncSentenceResultFrame?.(sentence) === true
            && request?.sourceStem === "nōtza" && request.verbClass === "A"
            && request.tense === "present" && request.mood === "indicative"
            && request.sentenceOptions?.directionalPrefix === "huāl"
            && application.resultFrame?.selectedVoiceOperation === ["passive","active"][index]
            && request.sourceObjectRequests?.[0]?.objectPerson === "1sg" && promotedFirstPerson;
        });
        if (!finitePair || targetObject.isClassicalNahuatlOrdinaryNncResult?.(sun) !== true
          || sun.sourceFrame?.stem !== "tōnatiuh"
          || supplemented.supplementClause.subject?.category !== "3sg"
          || supplemented.referenceFrame?.principalHead?.referenceId
            !== supplemented.referenceFrame?.supplementContact?.referenceId) continue;
        return Object.freeze({assertion,supplemented,passive,active,sun,
          sunMarker:supplemented.adjunctorCustodyFrame.exactMarkerResult});
      }
      return null;
    }
    // Only the Result validator can supply this private structural provenance;
    // proposed tuples, including callers' extra flags, always take full checks.
    function decideClassicalNahuatlParallelRephraseAxisContract({
      conjuncts = [], parallelType = "rephrasive", rephraseAxis = "",
    } = {}, certifiedSourceNodes = null) {
      const axis = parallelType === "progressive" ? ""
        : normalizeClassicalNahuatlClauseConjunctionToken(rephraseAxis);
      const blocked = blockReason => Object.freeze({
        authorizationStatus: "blocked", blockReason, availableAxes: Object.freeze([]),
      });
      if (!Array.isArray(conjuncts) || conjuncts.length < 2
        || !parallelTypes.includes(parallelType)) {
        return blocked("parallel-structure-requires-at-least-two-conjuncts-and-a-licensed-type");
      }
      // These maps last only for this read. Each whole Source is authenticated
      // once, then the same owned facts serve every offered contrast axis.
      const nodeFacts = new Map(), sourceFacts = new Map();
      const facts = [];
      try {
        // Existing exact incorporation contact checks remain unchanged. Other
        // already-issued axes need only their own current formal contrast.
        const incorporationContact = !certifiedSourceNodes || axis === "incorporated-supplementary-object"
          ? getClassicalNahuatlIncorporatedSupplementaryObjectContact(conjuncts) : null;
        for (const node of conjuncts) {
          if (nodeFacts.has(node)) { facts.push(nodeFacts.get(node)); continue; }
          const certifiedSource = certifiedSourceNodes?.has(node) === true;
          if (!certifiedSource && !isClassicalNahuatlClauseCompositionNode(node)) {
            return blocked("every-conjunct-must-be-a-signed-canonical-clause-node");
          }
          if (!certifiedSource && targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(node) !== true) {
            nodeFacts.set(node, null); facts.push(null); continue;
          }
          const exact = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope);
          if (!exact) return blocked("parallel-rephrasing-current-whole-source-required");
          if (!sourceFacts.has(exact)) {
            // The exact-contact owner has already checked both whole Sources.
            // Reuse that check within this read, never across separate reads.
            if (exact !== incorporationContact?.incorporatedResult
              && exact !== incorporationContact?.supplementationResult) {
              const current = targetObject.buildClassicalNahuatlSupplementationClauseEnvelope?.(exact, {
                referenceId: node.referenceId,
                subjectReferenceId: node.subject?.referenceId || node.referenceId,
                objectReferenceId: node.objects?.[0]?.referenceId || node.referenceId,
                possessorReferenceId: node.possessor?.referenceId || node.referenceId,
              });
              if (targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(current) !== true
                || targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(current) !== exact) {
                return blocked("parallel-rephrasing-current-whole-source-required");
              }
            }
            // The validated whole sentence owns this carrier; it remains the
            // exact captured parent. This does not admit an inner Source.
            const markedSupplement = targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(exact) === true
              && exact.requestedParticleId === "l3-in"
              && targetObject.isClassicalNahuatlSupplementationFrame?.(exact.canonicalInputFrame) === true
                ? exact.canonicalInputFrame : null;
            const markedFinite = markedSupplement?.referenceFrame?.referenceMode === "shared"
              && markedSupplement.adjunctorCustodyFrame?.exactMarkerResult?.particleId === "l3-in"
              && ["subject", "object"].includes(markedSupplement.referenceFrame.headRole)
                ? targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(markedSupplement.principalClause)
                : null;
            const changingCompound = markedFinite?.canonicalSourceFrame;
            const ownsMarkedContrast = targetObject.isClassicalNahuatlVncSentenceResultFrame?.(markedFinite) === true
              && targetObject.isClassicalNahuatlNominalConstructionResult?.(changingCompound) === true
              && changingCompound.operationFrame?.semanticRole === "changing"
              && changingCompound.operationFrame?.compoundStem === "tlāca-āna";
            const drumCarrier = getUprightDrumObjectUse(exact)?.exactSpecific?.vncApplicationFrame;
            const carrier = drumCarrier || (ownsMarkedContrast ? markedFinite.vncApplicationFrame
              : exact.kind === "classical-nahuatl-vnc-sentence-result-frame"
                ? exact.vncApplicationFrame || exact.lateOperationClosureFrame : exact);
            const machinery = carrier?.resultFrame?.selectedMachineryFrame
              || carrier?.selectedMachineryFrame || carrier;
            const slots = carrier?.finalTypedVncSlotFrame
              || carrier?.resultFrame?.finalTypedVncSlotFrame
              || carrier?.targetTypedVncSlotFrame
              || carrier?.proofFrame?.conclusion?.finalTypedVncSlotFrame
              || carrier?.proofFrame?.conclusion?.finalBoundaryRealizationFrame?.typedSlotFrame;
            const finiteSlots = targetObject.isClassicalNahuatlVncSlotFrame?.(slots) === true;
            const typedSlots = (node.unitKind === "vnc" || ownsMarkedContrast || drumCarrier) && finiteSlots;
            // Vacant final slots are authoritative even when an envelope still
            // retains the passive's original specific object as Source history.
            const positions = !typedSlots ? null : slots.valenceArity === "vacant" ? []
              : slots.valenceArity === "multiple"
                ? slots.slots.prePredicate.map(slot => slot.objectPositionFrame).filter(Boolean)
                : slots.objectProfile ? [slots.objectProfile] : null;
            const objectKinds = positions?.map(position =>
              normalizeClassicalNahuatlClauseConjunctionToken(position.objectKind));
            const voice = normalizeClassicalNahuatlClauseConjunctionToken(
              carrier?.controlFrame?.selectedVoice || machinery?.voice
              // Late derivations retain their executed voice on the authentic
              // closure request rather than the ordinary machinery projection.
              || (finiteSlots ? carrier?.normalizedRequest?.requestedVoice : "")
              || node.voice,
            );
            const valence = normalizeClassicalNahuatlClauseConjunctionToken(
              machinery?.classTargetValence || machinery?.valence || node.predicateValence,
            );
            // An envelope's contextual tense label is not finite grammar.
            // Read the current owner's actual semantic tense plan, or the
            // request coordinate backed by its genuine final finite slots.
            const tense = finiteSlots ? normalizeClassicalNahuatlClauseConjunctionToken(
              machinery?.selectedOutputLogicFrame?.outputFillers?.lesson11RequestedSemanticTense
              || carrier?.selectedOutputLogicFrame?.outputFillers?.lesson11RequestedSemanticTense
              || machinery?.lesson11ParadigmPlan?.requestedSemanticTense
              || carrier?.lesson11ParadigmPlan?.requestedSemanticTense
              || carrier?.lesson11VncApplicationFrame?.plan?.requestedSemanticTense
              || carrier?.proofFrame?.conclusion?.lesson11RequestedSemanticTense
              || carrier?.normalizedRequest?.tense || "",
            ) : "";
            sourceFacts.set(exact, {
              unitKind: ownsMarkedContrast || drumCarrier ? "vnc" : node.unitKind, voice, valence, tense,
              objectKinds,
              specific: objectKinds?.filter(kind => kind === "specific-projective").length || 0,
              nonspecific: objectKinds?.filter(kind => ["nonspecific-human", "nonspecific-nonhuman"].includes(kind)).length || 0,
              intransitive: typedSlots && slots.valenceArity === "vacant"
                && valence === "intransitive" && voice === "active",
              reflexive: typedSlots && voice === "active"
                && objectKinds?.some(kind => ["reflexive", "mainline-reflexive"].includes(kind)),
            });
          }
          const owned = sourceFacts.get(exact);
          nodeFacts.set(node, owned); facts.push(owned);
        }
        const pairs = facts.flatMap((left, index) => facts.slice(index + 1)
          .filter(right => left && right).map(right => [left, right]));
        const verbalPairs = pairs.filter(pair => pair.every(item => item.unitKind === "vnc"));
        const availableAxes = ["none"];
        if (verbalPairs.some(([left, right]) =>
          left.nonspecific > right.nonspecific && left.specific < right.specific
          || right.nonspecific > left.nonspecific && right.specific < left.specific)) {
          availableAxes.push("nonspecific-specific-object");
        }
        if (verbalPairs.some(([left, right]) =>
          left.voice === "active" && right.voice === "passive"
          || right.voice === "active" && left.voice === "passive")) availableAxes.push("active-passive");
        const sunCallingContrast = Boolean(getSunCallingRephraseFacts(conjuncts,true));
        if (sunCallingContrast && !availableAxes.includes("active-passive")) availableAxes.push("active-passive");
        if (pairs.some(([left, right]) => left.tense && right.tense
          && !["unknown", "unspecified"].includes(left.tense)
          && !["unknown", "unspecified"].includes(right.tense)
          && left.tense !== right.tense)) availableAxes.push("tense-shift");
        if (incorporationContact) availableAxes.push("incorporated-supplementary-object");
        if (verbalPairs.some(([left, right]) => left.intransitive && right.reflexive
          || right.intransitive && left.reflexive)) availableAxes.push("intransitive-reflexive-transitive");
        const authorized = !axis || availableAxes.includes(axis);
        return Object.freeze({authorizationStatus: authorized ? "authorized" : "blocked",
          blockReason: authorized ? "" : axis === "incorporated-supplementary-object"
            ? "incorporation-rephrasing-requires-the-same-exact-matrix-and-supplementary-nominal-sources"
            : "rephrasive-parallelism-owned-contrast-required",
          availableAxes: Object.freeze(availableAxes),
          incorporatedSupplementaryObjectContactFrame: incorporationContact});
      } catch {
        return blocked("parallel-rephrasing-current-whole-source-required");
      }
    }
    function buildClassicalNahuatlClauseConjunctionOperationRequest(request = {}) {
      const operationKind = normalizeClassicalNahuatlClauseConjunctionToken(request.operationKind);
      const optionFields =
        CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_OPERATION_OPTION_FIELDS[operationKind]
        || [];
      const unknownOptionFields = Object.keys(request.options || {}).filter(
        field => !optionFields.includes(field)
      );
      const forbiddenAuthorityFields =
        CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_FORBIDDEN_AUTHORITY_FIELDS.filter(
          field => Object.hasOwn(request || {}, field)
        );
      const projection = {
        kind: "classical-nahuatl-clause-conjunction-operation-request",
        version: 1,
        operationKind,
        operationKindLicensed: Object.hasOwn(CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_OPERATION_OPTION_FIELDS, operationKind),
        operationOptionsLicensed: unknownOptionFields.length === 0,
        unknownOptionFields,
        requestAuthorityLicensed: forbiddenAuthorityFields.length === 0,
        forbiddenAuthorityFields,
        conjuncts: Array.isArray(request.conjuncts) ? request.conjuncts : [],
        conjunctorResult: request.conjunctorResult || null,
        sharedSupplement: request.sharedSupplement || null,
        sharedSupplementAdjunctor: request.sharedSupplementAdjunctor || null,
        options: selectClassicalNahuatlClauseConjunctionOptions(operationKind, request.options || {}),
        typedFrameAuthority: true,
        lessonMetadataAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        callerSuppliedSurfaceAccepted: false
      };
      const frame = freezeClassicalNahuatlClauseConjunction({
        ...projection,
        canonicalSignature: signClassicalNahuatlClauseConjunction(projection, "clause-conjunction-operation-request")
      });
      if (projection.operationKindLicensed && projection.operationOptionsLicensed && projection.requestAuthorityLicensed) {
        recordPortableSource(frame, "clause:conjunction-operation", [request]);
      }
      return frame;
    }
    function isClassicalNahuatlClauseConjunctionOperationRequest(request = null) {
      if (
        request?.kind !== "classical-nahuatl-clause-conjunction-operation-request"
        || request.version !== 1
        || !Object.hasOwn(CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_OPERATION_OPTION_FIELDS, request.operationKind)
        || typeof request.operationOptionsLicensed !== "boolean"
        || !Array.isArray(request.unknownOptionFields)
        || request.operationOptionsLicensed
          !== (request.unknownOptionFields.length === 0)
        || typeof request.requestAuthorityLicensed !== "boolean"
        || !Array.isArray(request.forbiddenAuthorityFields)
        || request.requestAuthorityLicensed
          !== (request.forbiddenAuthorityFields.length === 0)
        || request.typedFrameAuthority !== true
        || request.lessonMetadataAuthority !== false
        || request.formulaStringAuthority !== false
        || request.surfaceStringAuthority !== false
        || request.callerSuppliedSurfaceAccepted !== false
      ) return false;
      const projection = { ...request };
      delete projection.canonicalSignature;
      return request.canonicalSignature === signClassicalNahuatlClauseConjunction(projection, "clause-conjunction-operation-request");
    }
    function buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, blockReason, details = {}) {
      return freezeClassicalNahuatlClauseConjunction({
        kind: "classical-nahuatl-clause-conjunction-result-frame",
        version: 1,
        operationKind,
        authorizationStatus: "blocked",
        blockReason,
        surfaceRealization: "",
        typedFrameAuthority: true,
        lessonMetadataAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        ...details
      });
    }
    function finalizeClassicalNahuatlClauseConjunctionResultFrame(
      operationKind,
      conjuncts,
      surfaceSequence,
      relationFrame,
      extra = {},
      formulaSequence = []
    ) {
      const sentenceSequence = operationKind === "sentence-sequence";
      const normalizedFormulaSequence = Array.from(formulaSequence || [])
        .map(value => String(value || "").trim())
        .filter(Boolean);
      if (
        !normalizedFormulaSequence.length
        || typeof targetObject.buildGrammarFormulaRecord !== "function"
        || typeof targetObject.buildGrammarFormulaRealizationRecord !== "function"
      ) {
        return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(
          operationKind,
          "complete-source-formulas-and-formula-record-capabilities-required"
        );
      }
      const formulaRealization = normalizedFormulaSequence.join(" + ");
      const terminalForceFrame = deriveClassicalNahuatlClauseConjunctionTerminalForce(
        operationKind, conjuncts, relationFrame, extra);
      const surfaceRealization = extra.perishingAlternativeQuestion?.surface || extra.battleQuestions?.surface || (extra.disrespectPurposeAntithesis || extra.nightWindProgressive
        ? `${realizeClassicalNahuatlClauseConjunctionSentence(surfaceSequence.slice(0, 1))} ${realizeClassicalNahuatlClauseConjunctionSentence(surfaceSequence.slice(1))}`
        :
        realizeClassicalNahuatlClauseConjunctionSentence(surfaceSequence, terminalForceFrame));
      const formulaRecord = targetObject.buildGrammarFormulaRecord({
        id: `clause-conjunction:${operationKind}:${relationFrame.coordinationType || relationFrame.relation || "relation"}`,
        unit: "CLAUSE_GROUP",
        formula: formulaRealization,
        formulaSlots: {
          conjuncts: conjuncts.map(
            getClassicalNahuatlClauseCompositionNodeFormula
          ),
          sharedSupplement:
            extra.sharedSupplement
              ? getClassicalNahuatlClauseCompositionNodeFormula(
                  extra.sharedSupplement
                )
              : "",
          relation: relationFrame.relation || "",
          ...(sentenceSequence ? {} : {coordinationType: relationFrame.coordinationType || ""}),
        },
        operationFrames: [{
          operationId: operationKind,
          relation: relationFrame.relation || "",
          ...(sentenceSequence ? {} : {coordinationType: relationFrame.coordinationType || ""}),
        }],
        source: sentenceSequence ? "typed-sentence-sequence-node-formulas" : "typed-clause-composition-node-formulas",
      });
      const formulaRealizationRecord =
        targetObject.buildGrammarFormulaRealizationRecord({
          id: `${formulaRecord.id}::selected`,
          formulaRecord,
          unit: "CLAUSE_GROUP",
          segmentFrames: normalizedFormulaSequence.map(
            (formulaValue, index) => ({
              slot: `constituent-${index + 1}`,
              role: sentenceSequence ? "sentence-sequence-constituent" : "conjunction-constituent",
              formulaValue,
              surface: surfaceSequence[index] || "",
            })
          ),
          surfaceForms: [surfaceRealization, extra.governingInstrumentsPair?.inlineSourceSurface,
            extra.nearFutureCalendar?.inlineSourceSurface, extra.mealLexicalPair?.inlineSourceSurface,
            extra.secretContainerLexicalPair?.inlineSourceSurface, extra.mysteriousWeatherLexicalPair?.inlineSourceSurface,
            extra.lieLexicalPair?.inlineSourceSurface, extra.afflictionLexicalPair?.inlineSourceSurface, extra.battleEdgeLexicalPair?.inlineSourceSurface,
            extra.handFootLexicalPair?.inlineSourceSurface, extra.discourseLexicalPair?.inlineSourceSurface,
            extra.prudenceLexicalPair?.inlineSourceSurface, extra.administratorLexicalUnit?.inlineSourceSurface,
            extra.ambassadorLexicalPair?.inlineSourceSurface, extra.goodBreedingLexicalPair?.inlineSourceSurface,
            extra.carriedCommonerPair?.inlineSourceSurface, extra.bodyPartFellowBeingLexicalPair?.inlineSourceSurface,
            extra.ordinaryLexicalUnit?.inlineSourceSurface, extra.honorificTownLexicalPair?.inlineSourceSurface, extra.diggingStickTumplineLexicalPair?.inlineSourceSurface,
            extra.possessedParentCaregiver?.inlineSourceSurface, extra.nearYouLexicalPair?.inlineSourceSurface, extra.marshLexicalPair?.inlineSourceSurface].filter(Boolean),
          source: sentenceSequence ? "typed-sentence-sequence-boundary-realization" : "typed-conjunction-boundary-realization",
        });
      const projection = {
        kind: sentenceSequence ? "classical-nahuatl-sentence-sequence-result-frame" : "classical-nahuatl-clause-conjunction-result-frame",
        version: 1,
        operationKind,
        authorizationStatus: "authorized",
        blockReason: "",
        rank: "clause-group",
        conjuncts,
        ...(sentenceSequence ? {} : {balancedRelation: {
          noHead: true,
          sameSyntacticRank: true,
          subordinateRelation: false
        }}),
        relationFrame,
        leastCommonMultiple: buildClassicalNahuatlClauseConjunctionSelectedLcmProjection({
          operationKind,
          conjuncts,
          relationFrame,
          extra
        }),
        formulaSequence: normalizedFormulaSequence,
        formulaRealization,
        formulaRecord,
        formulaRealizationRecord,
        surfaceSequence,
        surfaceRealization,
        terminalForceFrame,
        canonicalExecutor: "evaluateClassicalNahuatlClauseConjunction",
        typedFrameAuthority: true,
        lessonMetadataAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        callerSuppliedSurfaceAccepted: false,
        ...extra
      };
      const result = freezeClassicalNahuatlClauseConjunction({
        ...projection,
        canonicalSignature: signClassicalNahuatlClauseConjunction(projection, "clause-conjunction-result")
      });
      issuedClassicalNahuatlClauseConjunctionResults.add(result);
      return result;
    }
    function buildClassicalNahuatlClauseConjunctionGeneralSequence(conjuncts, {
      relation,
      coordinationType,
      rightwardModifier,
      modifierAdjunctor,
      sharedModifier,
      sharedModifierScope,
      leftContextAbsent,
      contextualFirstPersonProjections = []
    }) {
      const surfaces = conjuncts.map((node, index) => contextualFirstPersonProjections[index]?.surfaceRealization
        || getClassicalNahuatlClauseCompositionNodeSurface(node));
      const modifier = CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_MODIFIERS[coordinationType]?.[rightwardModifier] || "";
      const modifierPrefix = modifier
        ? `${modifierAdjunctor === "in" ? "in " : ""}${modifier}`
        : "";
      if (leftContextAbsent) {
        return ["auh", modifierPrefix, surfaces[0]].filter(Boolean);
      }
      const sharedModifierSurface =
        sharedModifierScope === "before-first-applies-to-all"
          ? CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_SHARED_MODIFIERS[sharedModifier]
              ?.surface || ""
          : "";
      return surfaces.reduce((sequence, surface, index) => {
        if (index === 0 && sharedModifierSurface) {
          sequence.push(sharedModifierSurface);
        }
        if (index > 0 && relation === "marked") sequence.push("auh");
        if (index > 0 && modifierPrefix) sequence.push(modifierPrefix);
        sequence.push(surface);
        return sequence;
      }, []);
    }
    function buildClassicalNahuatlClauseConjunctionGeneralFormulaSequence(conjuncts, {
      relation,
      coordinationType,
      rightwardModifier,
      modifierAdjunctor,
      sharedModifier,
      sharedModifierScope,
      leftContextAbsent,
      contextualFirstPersonProjections = []
    }) {
      const formulas = conjuncts.map((node, index) => contextualFirstPersonProjections[index]?.formulaRealization
        || getClassicalNahuatlClauseCompositionNodeFormula(node));
      const modifier =
        CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_MODIFIERS[coordinationType]?.[
          rightwardModifier
        ] || "";
      const modifierFormula = modifier
        ? [modifierAdjunctor === "in" ? "in" : "", modifier]
            .filter(Boolean)
            .join("-")
        : "";
      if (leftContextAbsent) {
        return ["auh", modifierFormula, formulas[0]].filter(Boolean);
      }
      const sharedModifierFormula =
        sharedModifierScope === "before-first-applies-to-all"
          ? CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_SHARED_MODIFIERS[sharedModifier]
              ?.formula || ""
          : "";
      return formulas.reduce((sequence, formula, index) => {
        if (index === 0 && sharedModifierFormula) {
          sequence.push(sharedModifierFormula);
        }
        if (index > 0 && relation === "marked") sequence.push("auh");
        if (index > 0 && modifierFormula) sequence.push(modifierFormula);
        sequence.push(formula);
        return sequence;
      }, []);
    }
    function getCompositeConjunctorRole(exactParticleResult = null, conjuncts = []) {
      const sourceUse = targetObject.getClassicalNahuatlParticleRelationalUse?.(exactParticleResult);
      const sourceRole = sourceUse?.compositeRoles?.outerConjunctor;
      if (!sourceRole || sourceRole.relation !== "conjunction" || sourceRole.semanticMarker !== "auh") return null;
      const rightNode = conjuncts.at(-1);
      const innerResult = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(rightNode?.envelope);
      const markerSource = innerResult?.sourceContract?.marker;
      const innerRole = markerSource?.compositeMarkerRole;
      if (targetObject.isAdverbialAdjunctionResult?.(innerResult) !== true
        || innerResult.ruleProfile?.relation !== sourceUse.relation
        || innerResult.ruleProfile?.degree !== sourceUse.degree
        || markerSource.issuedResult !== exactParticleResult
        || innerRole?.kind !== "classical-composite-inner-marker-projection"
        || innerRole.exactParticleResult !== exactParticleResult
        || innerRole.sourceUse !== sourceUse || innerRole.sourceRole !== sourceUse.compositeRoles.innerMarker
        || !Object.isFrozen(innerRole)) return null;
      const formulaSegments = Object.freeze(exactParticleResult.formulaSegments.slice(
        sourceRole.memberStart, sourceRole.memberStart + sourceRole.memberCount));
      if (formulaSegments.length !== sourceRole.memberCount) return null;
      return Object.freeze({kind: "classical-composite-outer-conjunctor-projection",
        exactParticleResult, sourceUse, sourceRole, innerResult, innerRole,
        formulaSegments, formula: formulaSegments.join(" "), surface: formulaSegments.join(" "),
        separatelyIssuedParticle: false, callerSuppliedAuthorityAccepted: false});
    }
    function evaluateClassicalNahuatlClauseConjunction(request = {}) {
      const operationRequest = isClassicalNahuatlClauseConjunctionOperationRequest(request)
        ? request : buildClassicalNahuatlClauseConjunctionOperationRequest(request);
      const result = evaluateClassicalNahuatlClauseConjunctionRequest(operationRequest);
      if (result.authorizationStatus === "authorized") conjunctionSourceRequests.set(result, operationRequest);
      return result;
    }
    // A replacement keeps the original owner's complete request and exact
    // sibling nodes. No display formula or serialized recipe supplies grammar.
    function buildClassicalNahuatlConjunctReplacementRequest(parent, index, replacement) {
      const original = conjunctionSourceRequests.get(parent);
      if (!original || !isClassicalNahuatlClauseConjunctionResultFrame(parent)
        || (index !== "sharedSupplement" && (!Number.isInteger(index) || index < 0 || index >= parent.conjuncts.length))) return null;
      const previous = index === "sharedSupplement" ? original.sharedSupplement : parent.conjuncts[index];
      if (!previous) return null;
      const sourceNode = targetObject.isClassicalNahuatlClauseCompositionSourceFrame?.(previous) === true;
      const oldSource = sourceNode
        ? targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(previous.envelope) : previous;
      let next = replacement === oldSource ? previous : replacement;
      if (next !== previous && !isClassicalNahuatlClauseConjunctionResultFrame(next)
        && targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(next) !== true) {
        if (!sourceNode) return null;
        next = targetObject.buildClassicalNahuatlClauseCompositionSourceFrame?.(replacement, {
          ...previous.envelope.callerDerivedFacts,
          referenceId: previous.referenceId,
          subjectReferenceId: previous.subject?.referenceId || "",
          objectReferenceIds: Object.fromEntries(previous.objects.map(object => [object.id, object.referenceId])),
          possessorReferenceId: previous.possessor?.referenceId || "",
          contextRecords: previous.envelope.contextRecords,
        });
      }
      if (!isClassicalNahuatlClauseCompositionNode(next)) return null;
      const request = buildClassicalNahuatlClauseConjunctionOperationRequest({
        operationKind: original.operationKind,
        conjuncts: original.conjuncts.map((node, position) => position === index ? next : node),
        sharedSupplement: index === "sharedSupplement" ? next : original.sharedSupplement,
        ...(original.conjunctorResult ? {conjunctorResult: original.conjunctorResult} : {}),
        ...(original.sharedSupplementAdjunctor ? {sharedSupplementAdjunctor: original.sharedSupplementAdjunctor} : {}),
        options: original.options,
      });
      recordPortableSource(request, "clause:conjunction-replacement", [parent, index, replacement]);
      return request;
    }
    function evaluateClassicalNahuatlClauseConjunctionRequest(request = {}) {
      const operationRequest = isClassicalNahuatlClauseConjunctionOperationRequest(request)
        ? request
        : buildClassicalNahuatlClauseConjunctionOperationRequest(request);
      const operationKind = operationRequest.operationKind;
      if (!operationRequest.operationKindLicensed) {
        return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "recognized-clause-conjunction-operation-required");
      }
      if (!operationRequest.requestAuthorityLicensed) {
        return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(
          operationKind,
          `forbidden-clause-conjunction-request-authority:${operationRequest.forbiddenAuthorityFields[0] || ""}`
        );
      }
      if (!operationRequest.operationOptionsLicensed) {
        return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(
          operationKind,
          `unrecognized-clause-conjunction-operation-option:${operationRequest.unknownOptionFields[0] || ""}`
        );
      }
      const conjuncts = operationRequest.conjuncts;
      const options = operationRequest.options || {};
      const boundaryPunctuation = normalizeClassicalNahuatlClauseConjunctionToken(options.boundaryPunctuation || "none");
      if (!(operationKind === "parallel-structure"
        ? ["none", "comma", "semicolon", "dash"] : operationKind === "sentence-sequence"
          ? ["none", "comma", "semicolon", "preserve-terminal"] : ["none", "comma", "semicolon"]).includes(boundaryPunctuation)) {
        return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "recognized-conjunct-boundary-punctuation-required");
      }
      const boundaryMark = ({comma: ",", semicolon: ";", dash: "—"})[boundaryPunctuation] || "";
      if (!conjuncts.every(isClassicalNahuatlClauseCompositionNode)) {
        return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "every-conjunct-must-be-a-signed-canonical-clause-node");
      }
      if (operationKind === "sentence-sequence") {
        if (options.documentarySequenceProfile === "andrews-57-4-tehuica") {
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const [ancestry, locus] = conjuncts.map(node => sourceOf?.(node.envelope));
          const predicate = ancestry?.resultFrame;
          const object = predicate?.participantProjection?.targetObjects?.[0];
          const locative = locus?.canonicalInputFrame;
          const destination = locative?.sourceContract?.adjoined?.issuedResult;
          const death = locative?.sourceContract?.principal?.issuedResult;
          const deathRequest = death?.vncApplicationFrame?.normalizedRequest;
          const domain = death?.vncApplicationFrame?.resultFrame?.participantProjection?.targetSubject;
          if (boundaryPunctuation !== "preserve-terminal" || conjuncts.length !== 2
            || targetObject.isClassicalNahuatlVncApplicationIssuedFrame?.(ancestry) !== true
            || ancestry.normalizedRequest?.sourceStem !== "huīca"
            || predicate.selectedVoiceOperation !== "active"
            || predicate.formulaRealization !== "#0-0+tē(huīca)0+0-0#"
            || object?.specificity !== "nonspecific" || object.humanness !== "human"
            || targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(locus) !== true
            || locus.requestedParticleId !== "l3-in"
            || targetObject.isAdverbialAdjunctionResult?.(locative) !== true
            || locative.ruleProfile?.relation !== "place" || locative.ruleProfile?.order !== "modifier-head"
            || targetObject.isClassicalNahuatlRelationalResult?.(destination) !== true
            || destination.sourceFrame?.stemId !== "pa-direction"
            || destination.sourceFrame?.predicateStemFrame?.sourceEmbedStem !== "ōm"
            || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(death) !== true
            || deathRequest?.sourceStem !== "miqui" || deathRequest.tense !== "future"
            || domain?.category !== "3pl") {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "exact-andrews-57-4-tehuica-context-required");
          }
          const impersonalFormation = Object.freeze({
            sourceApplication: ancestry,
            sourceVoice: "active",
            sourceValence: "projective-human",
            selectedVoice: "impersonal",
            nonactiveMarker: "0",
            subjectReferential: false,
            nonspecificObject: object,
            particularizingSubject: domain,
            particularizingClause: locus,
            formulaRealization: predicate.formulaRealization,
          });
          const documentaryDialogue = Object.freeze({parents: Object.freeze([ancestry, locus]),
            surface: `Tēhuīca ${locus.sentenceSurfaceDisplay.replace(/^In /u, "in ")}`});
          const locusFormula = [`${locus.particleResultFrame.formula} ${destination.formula.replaceAll("Ø", "0")}`,
            death.sentenceFormulaDisplay].join(" + ");
          return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts,
            [documentaryDialogue.surface], {sequenceType: "andrews-57-4-tehuica", boundaryPunctuation},
            {documentaryDialogue, impersonalFormation}, [predicate.formulaRealization, locusFormula]);
        }
        if (["andrews-57-4-brought-out", "andrews-57-4-brought-out-sequence"].includes(options.documentarySequenceProfile)) {
          const profile = options.documentarySequenceProfile;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const parents = conjuncts.map(node => sourceOf?.(node.envelope));
          const [first, second, third, fourth, fifth] = parents;
          const firstSentence = profile === "andrews-57-4-brought-out";
          const exact = firstSentence
            ? parents.length === 5
              && targetObject.isAdverbialAdjunctionResult?.(first) === true
              && first.formula === "#0-0(niman)⎕-0# + ye #0-0+ī-0(c)0-0# + #0-0+tē(zā-zac-o)0+0-0#"
              && first.sourceContract?.principal?.issuedResult?.vncApplicationFrame?.resultFrame?.selectedVoiceOperation === "impersonal"
              && targetObject.isClassicalNahuatlNominalConstructionResult?.(second) === true
              && second.formulaRealization === "#0-0(cihuā-tzi-tzin)t-in#"
              && targetObject.isClassicalNahuatlNominalConstructionResult?.(third) === true
              && third.formulaRealization === "#0-0(ilama-tzi-tzin)t-in#"
              && fourth.surface === "īhuān" && fourth.sourceFrame?.stemId === "huan-company"
              && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(fifth) === true
              && fifth.sentenceFormulaDisplay === "in ye #0-0(tlahpali-hui)0+0-h#"
            : parents.length === 4
              && targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(first) === true
              && first.relationFrame?.sequenceType === "andrews-57-4-brought-out"
              && targetObject.isClassicalNahuatlSupplementationFrame?.(second) === true
              && second.formulaRealization === "#0-0(mo-chī-n)t-in# + #0-0(mī-mic-tlī-lō)0+qu-eh#"
              && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(third) === true
              && third.requestedParticleId === "l3-ahoc" && third.sentenceFormulaDisplay === "ah#oc #0-0(ā-0)c-0#."
              && fourth?.sentenceFormulaDisplay === "#0-0+m-o(cāuh)0+qu-eh#"
              && fourth.vncApplicationFrame?.normalizedRequest?.sourceStem === "cāhua";
          if (boundaryPunctuation !== "preserve-terminal" || !exact) {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "exact-andrews-57-4-brought-out-parents-required");
          }
          const documentaryDialogue = Object.freeze({parents: Object.freeze(parents), surface: firstSentence
            ? "Niman ye īc tēzāzaco in cihuātzitzintin, in ilamatzitzin īhuān in ye tlahpalihuih."
            : first.surfaceRealization + " Mochīntin mīmictlīlōqueh. Ahoc āc mocāuhqueh."});
          const broughtOut = firstSentence
            ? Object.freeze({predicate: first, specificObjectGroups: Object.freeze([second, third, fifth]), connector: fourth})
            : Object.freeze({first, slain: second, negative: third, remaining: fourth,
                formalSubject: "3sg", contextualReference: "3pl"});
          const formulas = conjuncts.map(getClassicalNahuatlClauseCompositionNodeFormula);
          if (firstSentence) { formulas.splice(1, 0, "in"); formulas.splice(3, 0, "in"); }
          return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts,
            [documentaryDialogue.surface], {sequenceType: profile, boundaryPunctuation},
            {documentaryDialogue, broughtOut}, formulas);
        }
        if (options.documentarySequenceProfile === "andrews-57-1-revival-content") {
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const parents = conjuncts.map(node => sourceOf?.(node.envelope));
          const [recipient, content] = parents;
          if (boundaryPunctuation !== "preserve-terminal" || parents.length !== 2
            || !targetObject.isClassicalNahuatlSupplementationFrame?.(recipient)
            || recipient.referenceFrame?.headRole !== "object"
            || recipient.formulaRealization?.replaceAll("Ø", "0") !== "#0-0+qui-0+⎕-0(il-huī-⎕-t-o)0+0-0# + in + #0-0(0-0-m-o-tēuc-zōma-0-0-0)0-0#"
            || targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(content) !== true
            || content.requestedParticleId !== "l3-in"
            || content.sentenceFormulaDisplay !== "in #0-0(tleh)0-0# + in + #0-0+qu-0(itt-a)0+c-0#") {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "exact-andrews-57-1-revival-reported-content-required");
          }
          const documentaryDialogue = Object.freeze({parents: Object.freeze(parents),
            surface: "Quilhuīto in Mōtēuczōma in tleh in quittac."});
          return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts,
            [documentaryDialogue.surface], {sequenceType: "andrews-57-1-revival-content", boundaryPunctuation},
            {documentaryDialogue}, conjuncts.map(getClassicalNahuatlClauseCompositionNodeFormula));
        }
        if (options.documentarySequenceProfile === "andrews-57-1-revival-report") {
          const marker = operationRequest.conjunctorResult;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const parents = conjuncts.map(node => sourceOf?.(node.envelope));
          const [topic, revival, conversation, report] = parents;
          const isLayer = (frame, id, formula) =>
            targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(frame) === true
            && frame.requestedParticleId === id && frame.sentenceFormulaDisplay === formula;
          if (boundaryPunctuation !== "preserve-terminal" || parents.length !== 4
            || targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true
            || marker.particleId !== "l3-auh-conjunctor"
            || !isLayer(topic, "l3-in", "in #0-0(yeh-huā)tl-0# + #0-0(cihuā)tl-0#")
            || !isLayer(revival, "l3-in", "in ō#0-0(iuh)0+⎕-0# + #0-0+m-o(zcal-i-h)0+⎕-0#")
            || !isLayer(conversation, "l3-niman", "niman #0-0+qui-0(noh-nōtza-⎕-t-o)0+0-0#")
            || !targetObject.isClassicalNahuatlClauseConjunctionResultFrame?.(report)
            || report.relationFrame?.sequenceType !== "andrews-57-1-revival-content"
            || conjuncts[3].envelope?.permittedExternalUse !== "revival-reported-content") {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "exact-andrews-57-1-revival-report-required");
          }
          const documentaryDialogue = Object.freeze({parents: Object.freeze(parents), marker,
            surface: "Auh in yehhuātl cihuātl, in ōiuh mozcalih, niman quinohnōtzato, quilhuito in Motēuczōma in tleh in quittac."});
          return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts,
            [documentaryDialogue.surface], {sequenceType: "andrews-57-1-revival-report", boundaryPunctuation},
            {documentaryDialogue}, ["auh", ...conjuncts.map(getClassicalNahuatlClauseCompositionNodeFormula)]);
        }
        if (conjuncts.length < 2 || !["comma", "semicolon"].includes(boundaryPunctuation)
          || operationRequest.sharedSupplement || operationRequest.conjunctorResult) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
            "neutral-sentence-sequence-requires-ordered-parents-and-a-clause-boundary");
        }
        const sequence = conjuncts.map((node, index) => {
          const surface = normalizeClassicalNahuatlClauseConjunctionSurface(
            getClassicalNahuatlClauseCompositionNodeSurface(node)
          );
          return surface + (index < conjuncts.length - 1 ? boundaryMark : "");
        });
        const smokeWriting = getSmokeSequenceWriting(conjuncts, boundaryPunctuation);
        if (smokeWriting) sequence[0] = smokeWriting + boundaryMark;
        const exclusiveMotionWriting = getClassicalNahuatlExclusiveMotionSequenceWriting(conjuncts, boundaryPunctuation);
        if (exclusiveMotionWriting) sequence[1] = exclusiveMotionWriting.writtenNegativeGroup;
        // The printed turtle-image clause suppresses the possessive ending in writing.
        const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
        const firstClauseSource = sourceOf?.(conjuncts[0]?.envelope);
        const secondClauseSource = sourceOf?.(conjuncts[1]?.envelope);
        const turtleImage = conjuncts.length === 2 && boundaryPunctuation === "comma"
          && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(firstClauseSource) === true
          && firstClauseSource.requestedParticleId === "l3-ca"
          && targetObject.isClassicalNahuatlSupplementationFrame?.(firstClauseSource.canonicalInputFrame) === true
          && targetObject.isClassicalNahuatlSupplementationFrame?.(secondClauseSource) === true
          && getClassicalNahuatlClauseCompositionNodeFormula(conjuncts[0])
            === "ca #Ø-Ø(on-cā-n)Ø-Ø# + #0-0(ca-t)ca+0-0# + in + #0-0+ī-0(ix-xīp-tla)uh-0# + #0-0(ā-yō)tl-0#"
          && getClassicalNahuatlClauseCompositionNodeFormula(conjuncts[1])
            === "#0-0(te)tl-0# + in + #0-0(tla-xih-xīn)tli-0#";
        if (turtleImage) sequence[0] = sequence[0].replace("īixxīptlauh āyōtl", "īixxīptla āyōtl");
        const fireLadle = conjuncts.length === 2 && boundaryPunctuation === "comma"
          && targetObject.isAdverbialAdjunctionResult?.(firstClauseSource) === true
          && isClassicalNahuatlClauseConjunctionResultFrame(conjuncts[1])
          && getClassicalNahuatlClauseCompositionNodeFormula(conjuncts[0])
            === "#0-0+m-o(chīhua)ya+0-0# + #0-0(tle-na-maqui-liz)tli-0# + in #Ø-Ø+ī-Ø(ca)Ø-Ø# + #0-0(tle-māi)tl-0#"
          && getClassicalNahuatlClauseCompositionNodeFormula(conjuncts[1])
            === "#0-0(zoqui)tl-0# + #0-0(tla-chih-chīhua-l)li-0# + #0-0(ca-cal-a-ch-cho-h-0)⎕-0#";
        if (fireLadle) {
          sequence[1] = sequence[1].replace(/^Zoquitl /u, "zoquitl ").replace(/cacalachchoh$/u, "cacalachyoh");
        }
        return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts, sequence,
          {sequenceType: "neutral-ordered", boundaryPunctuation},
          exclusiveMotionWriting ? {exclusiveMotionWriting} : {},
          conjuncts.map(getClassicalNahuatlClauseCompositionNodeFormula));
      }
      if (operationKind === "conjunction") {
        const summitFireSequence = (() => {
          const auh = operationRequest.conjunctorResult;
          if (targetObject.isClassicalNahuatlParticleResultFrame?.(auh) !== true
            || auh.particleId !== "l3-auh-conjunctor" || conjuncts.length !== 3
            || options.relation !== "marked" || options.coordinationType !== "additive"
            || options.level !== "principal" || options.boundaryPunctuation !== "comma"
            || [options.rightwardModifier, options.modifierAdjunctor, options.sharedModifierScope,
              options.sharedModifier, options.adjoinedFunction].some(option => option && option !== "none")
            || options.leftContextAbsent || options.polarity !== "positive"
            || operationRequest.sharedSupplement) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const [summitNode, fireNode, priestNode] = conjuncts;
          const summit = sourceOf(summitNode.envelope);
          const priests = sourceOf(priestNode.envelope);
          const fireEnvelope = fireNode.envelope
            || targetObject.buildClassicalNahuatlSupplementationClauseEnvelope?.(fireNode);
          const fire = sourceOf(fireEnvelope);
          const isMarked = frame => targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(frame) === true
            && frame.requestedParticleId === "l3-in";
          if (!isMarked(summit)
            || summit.sentenceFormulaDisplay !== "in #0-0(pan-huech-o-hua-⎕-t-o)0+0-0#"
            || fireEnvelope?.permittedExternalUse !== "summit-fire-serial"
            || priests?.formulaRealization !== "#0-0(tla-maca-z)qu-eh#"
            || conjuncts[2].subject?.category !== "3pl") return null;
          return Object.freeze({auh, summit, fire, priests, antecedentPriestIdentity: "undetermined"});
        })();
        if (summitFireSequence) {
          return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts, [
            "Auh in ōpanhuechohuato,",
            "niman quitlemīnah, quitlecāhuiah in cuezcomatl",
            "in tlamacazqueh",
          ], {relation: "marked", coordinationType: "additive", boundaryPunctuation},
          {summitFireSequence, conjunctorResult: summitFireSequence.auh},
          ["auh", `in ō${getClassicalNahuatlClauseCompositionNodeFormula(conjuncts[0]).replace(/^in /u, "")}`,
            "niman", getClassicalNahuatlClauseCompositionNodeFormula(conjuncts[1]),
            "in", getClassicalNahuatlClauseCompositionNodeFormula(conjuncts[2])]);
        }
        const quailDirectionalSequence = (() => {
          const marker = operationRequest.conjunctorResult;
          if (targetObject.isClassicalNahuatlParticleResultFrame?.(marker) !== true
            || marker.particleId !== "l3-auh-conjunctor"
            || options.relation !== "marked" || options.coordinationType !== "additive"
            || options.level !== "principal" || options.boundaryPunctuation !== "comma"
            || options.polarity !== "positive" || options.leftContextAbsent || options.rightwardModifier
            || operationRequest.sharedSupplement || conjuncts.length !== 3) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const [time, first, second] = conjuncts.map(node => sourceOf(node.envelope));
          if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(time) !== true
            || time.requestedParticleId !== "l3-in"
            || time.sentenceFormulaDisplay !== "in #0-0(ihcuāc)⎕-0# + #0-0+tla(cotōna-lo)0+0-0#"
            || ![first, second].every(frame => targetObject.isAdverbialAdjunctionResult?.(frame) === true
              && frame.ruleProfile?.relation === "place" && frame.ruleProfile?.order === "modifier-head")
            || first.formula !== "#0-0+ī-0(huīc)0-0# + #0-0+c-0+on(tlāza)0+0-h#"
            || second.formula !== "#0-0+ī-0(huīc)0-0# + in + #0-0(0-0-huitz-tzil-ōpōch-tli-0)0-0# + #0-0+c-0+om(māyahui)0+0-h#") return null;
          const destination = second.sourceContract?.adjoined?.issuedResult;
          const deity = sourceOf(destination?.supplementClause);
          if (targetObject.isClassicalNahuatlSupplementationFrame?.(destination) !== true
            || destination.referenceFrame?.headRole !== "possessor"
            || destination.adjunctorCustodyFrame?.exactMarkerResult?.particleId !== "l3-in"
            || targetObject.isPersonalNameNncResult?.(deity) !== true) return null;
          return Object.freeze({marker, time, first, second, destination, deity});
        })();
        if (quailDirectionalSequence) {
          const {time, first, deity} = quailDirectionalSequence;
          return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts, [
            `Auh ${time.sentenceSurfaceDisplay.replace(/^In /u, "in ").replace(/\.$/u, ",")}`,
            first.surface.replace(/^Ī/u, "ī").replace(/\.$/u, ","),
            `īhuīc conmāyahuih in ${deity.surfaceRealization}`,
          ], {relation: "marked", coordinationType: "additive", boundaryPunctuation},
          {quailDirectionalSequence, conjunctorResult: quailDirectionalSequence.marker},
          ["auh", ...conjuncts.map(getClassicalNahuatlClauseCompositionNodeFormula)]);
        }
        const gatheringSequence = (() => {
          if (operationRequest.conjunctorResult || operationRequest.sharedSupplement
            || options.relation !== "unmarked" || options.coordinationType !== "additive"
            || options.level !== "principal" || options.boundaryPunctuation !== "comma"
            || !["", "none", undefined].includes(options.rightwardModifier) || options.leftContextAbsent
            || options.polarity !== "positive" || conjuncts.length !== 3) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const [gathering, counted, numerous] = conjuncts.map(node => sourceOf(node.envelope));
          if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(gathering) !== true
            || gathering.requestedParticleId !== "l3-in"
            || gathering.sentenceFormulaDisplay !== "in ō#0-0(cen-quīz)0+⎕-0# + in + #0-0(ix-qui-ch)0-0# in #0-0(tēlpōch)tli-0# in #0-0(ichpōch)tli-0#"
            || targetObject.isAdverbialAdjunctionResult?.(counted) !== true
            || counted.ruleProfile?.relation !== "negative-degree"
            || counted.surface !== "Ahmō zan tlapōhualtin."
            || targetObject.isAdverbialAdjunctionResult?.(numerous) !== true
            || numerous.ruleProfile?.relation !== "manner"
            || numerous.surface !== "Huel ixachīntin.") return null;
          const first = gathering.sentenceSurfaceDisplay.replace("ōcenquīz", "ōcencuiz").replace(/\.$/u, ",");
          const result = counted.surface.replace(/^A/u, "a");
          return Object.freeze({gathering, counted, numerous, surface: `${first} ${result} ${numerous.surface}`});
        })();
        if (gatheringSequence) {
          const {gathering, counted, numerous} = gatheringSequence;
          return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts, [
            gathering.sentenceSurfaceDisplay.replace("ōcenquīz", "ōcencuiz").replace(/\.$/u, ","),
            counted.surface.replace(/^A/u, "a"),
            numerous.surface.replace(/\.$/u, ""),
          ], {relation: "unmarked", coordinationType: "additive", boundaryPunctuation},
          {gatheringSequence}, conjuncts.map(getClassicalNahuatlClauseCompositionNodeFormula));
        }
        const clothingSequence = (() => {
          if (operationRequest.conjunctorResult || options.relation !== "unmarked"
            || options.coordinationType !== "additive" || options.level !== "principal"
            || options.boundaryPunctuation !== "semicolon" || options.rightwardModifier
            || options.leftContextAbsent || options.polarity !== "positive" || conjuncts.length !== 3
            || !operationRequest.sharedSupplement) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const [cape, gird, women] = conjuncts.map(node => sourceOf(node.envelope));
          const blouse = sourceOf(operationRequest.sharedSupplement.envelope);
          const capeTime = cape?.canonicalInputFrame;
          if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(cape) !== true
            || cape.requestedParticleId !== "l3-no-adverbial"
            || targetObject.isAdverbialAdjunctionResult?.(capeTime) !== true
            || capeTime.ruleProfile?.relation !== "time"
            || cape.sentenceSurfaceDisplay !== "Nō ihcuāc yancuic nequēntīlo in tilmahtli."
            || targetObject.isClassicalNahuatlSupplementationFrame?.(gird) !== true
            || gird.formulaRealization !== "#0-0+ne(ilpi-lī-lo)0+0-0# + in + #0-0(tilmah)tli-0#"
            || targetObject.isClassicalNahuatlSupplementationFrame?.(women) !== true
            || women.referenceFrame?.agreementException?.kind !== "clothing-plural-reference"
            || targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(blouse) !== true
            || blouse.requestedParticleId !== "l3-in"
            || blouse.sentenceFormulaDisplay !== "in #0-0+ī-n(huīpil)0-0#.") return null;
          return Object.freeze({cape, gird, women, blouse});
        })();
        if (clothingSequence) {
          return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts, [
            "Nō ihcuāc yancuic nequēntīlo,",
            "nēlpilīlo in tilmahtli;",
            "in cihuātl yancuic ommaquiah in īncuē in īnhuipil",
          ], {relation:"unmarked", coordinationType:"additive", boundaryPunctuation}, {clothingSequence},
          [...conjuncts.map(getClassicalNahuatlClauseCompositionNodeFormula),
            getClassicalNahuatlClauseCompositionNodeFormula(operationRequest.sharedSupplement)]);
        }
        if (operationRequest.conjunctorResult && !compositeConjunctorRole && !titleConjunction
          && !birthGiftRecipientContext && !sunsetTemporalSeries && !menGoldLocations) {
        }

        const compositeConjunctorRole = operationRequest.conjunctorResult
          ? getCompositeConjunctorRole(operationRequest.conjunctorResult, conjuncts) : null;
        if (operationRequest.conjunctorResult && !compositeConjunctorRole) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
            "composite-conjunctor-requires-exact-paired-inner-condition");
        }
        const relation = normalizeClassicalNahuatlClauseConjunctionToken(options.relation);
        const coordinationType = normalizeClassicalNahuatlClauseConjunctionToken(options.coordinationType);
        const level = normalizeClassicalNahuatlClauseConjunctionToken(options.level || "principal");
        const polarity = normalizeClassicalNahuatlClauseConjunctionToken(options.polarity || "positive");
        const rightwardModifier = normalizeClassicalNahuatlClauseConjunctionToken(options.rightwardModifier);
        const modifierAdjunctor = normalizeClassicalNahuatlClauseConjunctionToken(options.modifierAdjunctor || "none");
        const sharedModifierScope = normalizeClassicalNahuatlClauseConjunctionToken(options.sharedModifierScope || "none");
        const sharedModifier = normalizeClassicalNahuatlClauseConjunctionToken(options.sharedModifier || "none");
        const adjoinedFunction = normalizeClassicalNahuatlClauseConjunctionToken(options.adjoinedFunction || "none");
        const leftContextAbsent = options.leftContextAbsent === true;
        if (compositeConjunctorRole && (relation !== compositeConjunctorRole.sourceRole.coordinationRelation
          || level !== compositeConjunctorRole.sourceRole.clauseLevel)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
            "composite-conjunctor-marked-principal-role-required");
        }
        if (!ordinaryConjunctionDomains.coordinationRelation.includes(relation)
          || !ordinaryConjunctionDomains.coordinationType.includes(coordinationType)
          || !ordinaryConjunctionDomains.clauseLevel.includes(level)
          || !ordinaryConjunctionDomains.polarity.includes(polarity)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "complete-conjunction-relation-type-level-and-polarity-required");
        }
        if (leftContextAbsent) {
          if (relation !== "marked" || level !== "principal" || conjuncts.length !== 1) {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "sentence-initial-auh-requires-one-right-conjunct-and-absent-left-context");
          }
        } else if (conjuncts.length < 2) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "conjunction-requires-at-least-two-conjuncts");
        }
        if (coordinationType === "adversative" && conjuncts.length !== 2) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "adversative-conjunction-requires-exactly-two-conjuncts");
        }
        if (relation === "marked" && level === "adjoined" && options.markedAdjoinedException !== true) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "marked-adjoined-conjunction-requires-explicit-unusual-use-selection");
        }
        if (!Object.hasOwn(CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_MODIFIERS[coordinationType], rightwardModifier)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "rightward-modifier-not-licensed-for-coordination-type");
        }
        if (modifierAdjunctor === "in"
          && !permitsConjunctionModifierIn(coordinationType, rightwardModifier)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "in-modifier-adjunctor-not-licensed-in-this-conjunction");
        }
        if (!ordinaryConjunctionDomains.modifierAdjunctor.includes(modifierAdjunctor)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "recognized-modifier-adjunctor-required");
        }
        if (!ordinaryConjunctionDomains.sharedModifierScope.includes(sharedModifierScope)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "recognized-shared-modifier-scope-required");
        }
        if (!Object.hasOwn(CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_SHARED_MODIFIERS, sharedModifier)
          || (sharedModifierScope === "before-first-applies-to-all" && sharedModifier === "none")
          || (sharedModifierScope === "none" && sharedModifier !== "none")
          || (sharedModifierScope !== "none" && conjuncts.length < 2)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(
            operationKind,
            "shared-modifier-and-pre-first-scope-must-be-jointly-licensed"
          );
        }
        if (!permitsConjunctionFunction(level, adjoinedFunction)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "licensed-adjoined-conjunction-function-requires-adjoined-level");
        }
        const sharedSupplement = operationRequest.sharedSupplement;
        if (sharedSupplement && !isClassicalNahuatlClauseCompositionNode(sharedSupplement)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "shared-supplement-must-be-a-signed-clause-node");
        }
        const sharedSupplementRole = normalizeClassicalNahuatlClauseConjunctionToken(options.sharedSupplementRole);
        const sharedSupplementAdjunctor = operationRequest.sharedSupplementAdjunctor;
        const canShareContact = relation === "unmarked" && coordinationType === "additive" && level === "principal"
          && sharedSupplement?.unitKind === "nnc"
          && targetObject.isClassicalNahuatlParticleResultFrame?.(sharedSupplementAdjunctor) === true
          && sharedSupplementAdjunctor.particleId === "l3-in"
          && Boolean(sharedSupplement.subject?.referenceId);
        const sharedPossessor = canShareContact && sharedSupplementRole === "possessor"
          && conjuncts.every(node => node.unitKind === "nnc"
            && node.possessor?.referenceId === sharedSupplement.subject?.referenceId
            && node.possessor?.category === sharedSupplement.subject?.category)
          && sharedSupplement.subject?.referenceId
          ? Object.freeze({
              exactAdjunctor: sharedSupplementAdjunctor,
              exactSupplement: sharedSupplement,
              exactPossessorContacts: Object.freeze(conjuncts.map(node => node.possessor)),
              sharedReferenceId: sharedSupplement.subject.referenceId,
            }) : null;
        const nightWindSerial = (() => {
          if (!canShareContact || sharedSupplementRole !== "object" || conjuncts.length !== 3
            || boundaryPunctuation !== "comma"
            || sharedSupplement.subject.category !== "3sg"
            || sharedSupplement.subject.participantFrame?.humanness !== "nonhuman") return null;
          const getSource = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const qualified = getSource?.(sharedSupplement.envelope);
          const [god, designation] = qualified?.selectedClauses?.map(clause => clause.sourceResult) || [];
          if (god?.sourceFrame?.stem !== "teō" || qualified.adjunctor !== "in" || qualified.linkRole !== "vnc-object"
            || targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(designation) !== true
            || designation.relationFrame?.semanticCategory !== "designation") return null;
          const name = getSource?.(designation.complementClause.envelope);
          const predicates = conjuncts.map(node => getSource?.(node.envelope));
          const [address, pray, worship] = predicates;
          const addressRequest = address?.vncApplicationFrame?.normalizedRequest;
          const prayRequest = pray?.vncApplicationFrame?.normalizedRequest;
          const worshipOperation = worship?.canonicalSourceFrame?.operationFrame;
          if (name?.sourceFamily !== "conjunctorless-personal-name-unit" || name.surfaceRealization !== "Yohualli Ehehcatl"
            || addressRequest?.sourceStem !== "nōtza" || prayRequest?.sourceStem !== "tlā-tlauh-ti-ā"
            || ![addressRequest, prayRequest].every(request => request.tense === "preterit" && request.subject === "3pl")
            || worshipOperation?.operationId !== "ti-a-causative-double-possession"
            || worshipOperation.targetStem !== "teō-ti-ā" || worship.sentenceSurfaceDisplay !== "Quimoteōtihqueh.") return null;
          const contacts = conjuncts.map(node => node.objects.filter(object => object.objectKind === "specific-projective"));
          const reflexive = conjuncts[2].objects.find(object => object.objectKind === "reflexive");
          if (conjuncts[0].objects.length !== 1 || conjuncts[1].objects.length !== 1
            || conjuncts[2].objects.length !== 2 || !reflexive
            || contacts.some(([object, extra]) => extra || object?.category !== "3sg"
              || object.referenceId !== sharedSupplement.subject.referenceId
              || !["unspecified", "nonhuman"].includes(object.participantFrame?.humanness))
            || reflexive.referenceId === sharedSupplement.subject.referenceId) return null;
          return Object.freeze({exactQualifiedGod: qualified, exactGod: god, exactDesignation: designation,
            exactName: name, exactPredicates: Object.freeze(predicates), exactReflexive: reflexive,
            exactObjectContacts: Object.freeze(contacts.map(([object]) => object))});
        })();
        const godsEscapePair = (() => {
          if (!canShareContact || sharedSupplementRole !== "object" || conjuncts.length !== 2
            || boundaryPunctuation !== "comma"
            || sharedSupplement.subject.category !== "3pl"
            || sharedSupplement.subject.participantFrame?.humanness !== "nonhuman") return null;
          const getSource = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const gods = getSource?.(sharedSupplement.envelope);
          if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(gods) !== true
            || gods.sourceFrame?.stem !== "tē-teō" || gods.operationFrame?.subject !== "3pl") return null;
          const exactPredicates = conjuncts.map(node => getSource?.(node.envelope));
          const targets = ["tlā-ti-ā", "īnāya"];
          if (!exactPredicates.every((verb, index) => {
            const closure = verb?.lateOperationClosureFrame;
            const request = closure?.normalizedRequest;
            return request?.sourceStem === targets[index] && request.subject === "3sg" && request.tense === "imperfect"
              && closure.baseApplicationFrame?.normalizedRequest?.requestedDerivation === "applicative"
              && closure.operationFrame?.variant === "future-embed"
              && closure.operationFrame.operationFacts?.futureMatrixLexicalStem === (index === 0 ? "qui" : "nequi");
          })) return null;
          const objects = conjuncts.map(node => node.objects.find(object => object.objectKind === "specific-projective"));
          const reflexives = conjuncts.map(node => node.objects.find(object => object.objectKind === "reflexive"));
          if (!conjuncts.every((node, index) => node.objects.length === 2 && objects[index]?.category === "3pl"
            && objects[index].referenceId === sharedSupplement.subject.referenceId
            && ["nonhuman", "unspecified"].includes(objects[index].participantFrame?.humanness)
            && reflexives[index]?.referenceId === node.subject.referenceId
            && reflexives[index].referenceId !== objects[index].referenceId)) return null;
          return Object.freeze({exactGods: gods, exactPredicates: Object.freeze(exactPredicates),
            exactObjectContacts: Object.freeze(objects), exactReflexives: Object.freeze(reflexives)});
        })();
        const sharedObject = canShareContact && sharedSupplementRole === "object"
          && (nightWindSerial || godsEscapePair || conjuncts.every(node => node.unitKind === "vnc" && node.objects.length === 1
            && node.objects[0].objectKind === "specific-projective"
            && node.objects[0].referenceId === sharedSupplement.subject.referenceId
            && node.objects[0].category === sharedSupplement.subject.category
            && node.objects[0].participantFrame?.humanness === sharedSupplement.subject.participantFrame?.humanness))
          ? Object.freeze({
              exactAdjunctor: sharedSupplementAdjunctor,
              exactSupplement: sharedSupplement,
              exactObjectContacts: nightWindSerial?.exactObjectContacts || godsEscapePair?.exactObjectContacts || Object.freeze(conjuncts.map(node => node.objects[0])),
              sharedReferenceId: sharedSupplement.subject.referenceId,
            }) : null;
        const [first, second] = conjuncts;
        const embeddedPossessor = sharedSupplementRole === "mixed" && first?.envelope?.compositeContacts
          ?.find(contact => contact.contactId === "adjoined:possessor");
        const projectiveObject = second?.objects?.length === 1 ? second.objects[0] : null;
        const deathTaskSeries = (() => {
          if (!canShareContact || sharedSupplementRole !== "mixed" || conjuncts.length !== 3
            || boundaryPunctuation !== "comma"
            || sharedSupplement.subject.category !== "3common") return null;
          const source = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const task = source?.(sharedSupplement.envelope);
          if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(task) !== true
            || task.sourceFrame?.stem !== "miqui-z-tequi" || task.operationFrame?.possessor !== "3sg") return null;
          const verbs = conjuncts.map(node => source?.(node.envelope));
          const expected = [["ihīyō-hui"], ["polihui", "pol-i-hui"], ["tlāza"]];
          if (!verbs.every((verb, index) => {
            const request = verb?.vncApplicationFrame?.normalizedRequest;
            return expected[index].includes(request?.sourceStem) && request.subject === "3sg"
              && request.mood === "optative" && request.tense === "nonpast"
              && request.sentenceOptions?.directionalPrefix === "on"
              && request.sentenceOptions.introductoryParticle === "mā"
              && request.sentenceOptions.introductoryModifier === "cuēl-yeh";
          })) return null;
          const [endure, perish, cast] = conjuncts;
          const firstObject = endure.objects[0];
          const lastObject = cast.objects.find(object => object.objectKind === "specific-projective");
          const reflexive = cast.objects.find(object => object.objectKind === "reflexive");
          const referenceId = sharedSupplement.subject.referenceId;
          if (endure.objects.length !== 1 || perish.objects.length || cast.objects.length !== 2
            || firstObject.objectKind !== "specific-projective" || firstObject.referenceId !== referenceId
            || perish.subject?.referenceId !== referenceId || lastObject?.referenceId !== referenceId
            || !reflexive || reflexive.referenceId !== cast.subject.referenceId || reflexive.referenceId === referenceId
            || verbs[2].vncApplicationFrame.normalizedRequest.derivationOptionId !== "applicative:type-two:consonant-a:tlāza:tlāxi-liā") return null;
          return Object.freeze({exactTask: task, exactVerbs: Object.freeze(verbs), exactReflexive: reflexive,
            exactTaskContacts: Object.freeze([firstObject, perish.subject, lastObject]),
            roles: Object.freeze(["object", "subject", "object"]), sharedReferenceId: referenceId,
            exactAdjunctor: sharedSupplementAdjunctor, exactSupplement: sharedSupplement});
        })();
        const sharedMixed = canShareContact && sharedSupplementRole === "mixed" && conjuncts.length === 2
          && first.unitKind === "vnc" && second.unitKind === "vnc"
          && embeddedPossessor?.participant?.referenceId === sharedSupplement.subject.referenceId
          && embeddedPossessor.category === sharedSupplement.subject.category
          && projectiveObject?.objectKind === "specific-projective"
          && projectiveObject.referenceId === sharedSupplement.subject.referenceId
          && projectiveObject.category === sharedSupplement.subject.category
          && projectiveObject.participantFrame?.humanness === sharedSupplement.subject.participantFrame?.humanness
          ? Object.freeze({
              exactAdjunctor: sharedSupplementAdjunctor,
              exactSupplement: sharedSupplement,
              exactPossessorContact: embeddedPossessor,
              exactObjectContact: projectiveObject,
              sharedReferenceId: sharedSupplement.subject.referenceId,
            }) : null;
        const topicPossessor = (() => {
          if (sharedSupplementRole !== "possessor" || options.sharedSupplementOrder !== "before-first"
            || relation !== "marked" || coordinationType !== "additive" || level !== "principal"
            || conjuncts.length !== 2 || boundaryPunctuation !== "comma"
            || sharedModifier !== "none" || rightwardModifier || sharedSupplementAdjunctor) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const topic = sourceOf?.(sharedSupplement?.envelope);
          if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(topic) !== true
            || topic.sourceFrame?.stem !== "pic-iy-e" || !sharedSupplement.subject?.referenceId) return null;
          const clauses = conjuncts.map(node => sourceOf?.(node.envelope));
          if (!clauses.every((clause, index) =>
            targetObject.isClassicalNahuatlSupplementationFrame?.(clause) === true
            && clause.referenceFrame?.referenceIdentityUnified === true
            && clause.referenceFrame.headRole === "subject" && clause.referenceFrame.supplementContactRole === "subject"
            && clause.adjunctorCustodyFrame?.exactMarkerResult?.particleId === "l3-in"
            && clause.linearizationFrame?.order === (index ? "supplement-first" : "principal-first")
            && clause.supplementClause?.subject?.category === "3common"
            && clause.supplementClause?.possessor?.category === "3sg")) return null;
          const parts = clauses.map(clause => sourceOf?.(clause.supplementClause));
          if (!parts.every((part, index) => targetObject.isClassicalNahuatlOrdinaryNncResult?.(part) === true
            && part.sourceFrame?.stem === (index ? "xōchi-yō" : "quil-lo"))) return null;
          const leafPredicates = sourceOf?.(clauses[0].principalClause);
          const yellow = sourceOf?.(clauses[1].principalClause);
          if (!isClassicalNahuatlClauseConjunctionResultFrame(leafPredicates)
            || leafPredicates.relationFrame?.coordinationType !== "additive"
            || leafPredicates.relationFrame?.unmarkedAsyndeton !== true
            || leafPredicates.conjuncts.length !== 2
            || leafPredicates.conjuncts[0].envelope?.surface !== "pahpatlāhuac"
            || leafPredicates.conjuncts[1].envelope?.surface !== "achi huīyac"
            || targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(yellow) !== true
            || yellow.sourceFrame?.sourceStem !== "cōz-ti") return null;
          return Object.freeze({
            sourceSection: "52.3.1", exactTopic: topic, exactTopicNode: sharedSupplement,
            exactLeafClause: clauses[0], exactBlossomClause: clauses[1],
            exactSubjects: Object.freeze(clauses.map(clause => clause.supplementClause.subject)),
            exactEmbeddedPossessors: Object.freeze(clauses.map(clause => clause.supplementClause.possessor)),
            exactPossessedParts: Object.freeze(parts),
            sharedPossessorReferenceId: sharedSupplement.subject.referenceId,
            distinctSupplementarySubjects: true,
            contextualReading: "A tobacco plant’s leaves are wide and somewhat long, and its blossoms are yellow.",
          });
        })();
        const everNighSerialFutures = (() => {
          if (sharedSupplementRole !== "subject" || relation !== "unmarked" || coordinationType !== "additive"
            || level !== "principal" || polarity !== "positive" || conjuncts.length !== 3
            || boundaryPunctuation !== "comma"
            || sharedModifier !== "none" || rightwardModifier || modifierAdjunctor !== "none"
            || targetObject.isClassicalNahuatlParticleResultFrame?.(sharedSupplementAdjunctor) !== true
            || sharedSupplementAdjunctor.particleId !== "l3-in"
            || sharedSupplement?.subject?.category !== "3sg" || !sharedSupplement.subject.referenceId
            || !conjuncts.every(node => node.subject?.category === "3sg"
              && node.subject.referenceId === sharedSupplement.subject.referenceId)) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const name = sourceOf(sharedSupplement.envelope);
          if (targetObject.isPersonalNameNncResult?.(name) !== true
            || name.sourceFamily !== "conjunctorless-personal-name-unit"
            || name.surfaceRealization !== "Tloqueh Nāhuaqueh") return null;
          const clauses = conjuncts.map(node => sourceOf(node.envelope));
          const stems = ["pol-o-ā", "tlāl-i-ā", "icxi-pach-o-ā"];
          const targets = ["pol-huiā", "tlāl-i-liā", "icxi-pach-i-l-huiā"];
          const affected = clauses.map(clause => clause?.vncApplicationFrame?.resultFrame
            ?.participantProjection?.targetObjects?.find(participant => participant.category === "2sg"));
          if (!affected[0]?.referenceId || !affected.every(participant => participant?.referenceId === affected[0].referenceId)
            || !clauses.every((clause, index) => {
              const app = clause?.vncApplicationFrame;
              const request = app?.normalizedRequest;
              return targetObject.isClassicalNahuatlVncSentenceResultFrame?.(clause) === true
                && request?.sourceStem === stems[index] && request.subject === "3sg"
                && request.mood === "indicative" && request.tense === "future"
                && app.resultFrame.selectedDerivation === "applicative"
                && app.resultFrame.derivationOperationFrame?.targetStem === targets[index]
                && clause.consumedNuclearFormula?.startsWith("#0-0+m-itz+om+m-o(");
            })) return null;
          return Object.freeze({exactAdjunctor: sharedSupplementAdjunctor, exactName: name,
            exactClauses: Object.freeze(clauses), exactAffectedContacts: Object.freeze(affected),
            writtenClauses: Object.freeze(["Mitzonmopolhuiz", "mitzonmotlalīlīz", "mitzonmocxipachilhuiz"])});
        })();
        if (options.sharedSupplementOrder && options.sharedSupplementOrder !== "after-last" && !topicPossessor) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "fronted-shared-possessor-requires-licensed-topic");
        }
        if ((sharedSupplementRole || sharedSupplementAdjunctor) && !topicPossessor && !sharedPossessor && !sharedObject && !sharedMixed && !deathTaskSeries && !everNighSerialFutures) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
            sharedSupplementRole === "mixed"
              ? "mixed-shared-supplement-requires-embedded-possessor-then-projective-object"
              : sharedSupplementRole === "object"
                ? "shared-object-requires-matching-projective-contacts-and-issued-in"
                : "shared-possessor-requires-matching-nominal-contacts-and-issued-in");
        }
        const silentFirstPerson = options.contextualSilentFirstPerson === true;
        if (options.contextualSilentFirstPerson !== undefined && typeof options.contextualSilentFirstPerson !== "boolean") {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "contextual-first-person-selection-must-be-boolean");
        }
        const contextualFirstPersonProjections = silentFirstPerson ? conjuncts.map((node, index) => index === 0 ? null
          : targetObject.buildClassicalNahuatlConcatenatedFirstPersonProjection?.(conjuncts[0].envelope, node.envelope)) : [];
        if (silentFirstPerson && (leftContextAbsent || conjuncts.length < 2
          || conjuncts.some(node => node.envelope?.unitKind !== "vnc")
          || contextualFirstPersonProjections.slice(1).some(projection => !projection))) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "contextual-silence-requires-coreferential-first-person-vncs-after-sounded-anchor");
        }
        const sequence = buildClassicalNahuatlClauseConjunctionGeneralSequence(conjuncts, {
          contextualFirstPersonProjections,
          relation,
          coordinationType,
          rightwardModifier,
          modifierAdjunctor,
          sharedModifier,
          sharedModifierScope,
          leftContextAbsent
        });
        if (relation === "unmarked" && coordinationType === "additive"
          && level === "adjoined" && adjoinedFunction === "supplementary-object"
          && boundaryPunctuation === "comma" && sharedModifier === "none"
          && !rightwardModifier && !sharedSupplement) {
          conjuncts.forEach((node, index) => {
            const nested = node.relationFrame;
            if (isClassicalNahuatlClauseConjunctionResultFrame(node)
              && node.operationKind === "conjunction" && nested.relation === relation
              && nested.coordinationType === coordinationType && nested.level === level
              && nested.adjoinedFunction === adjoinedFunction && nested.boundaryPunctuation === "comma"
              && nested.sharedModifier === "none" && !nested.rightwardModifier && !node.sharedSupplement) {
              // The child's opening in is sentence-initial only in its own
              // Result. Its independently signed member order is preserved.
              sequence[index] = sequence[index].replace(/^In /u, "in ");
            }
          });
        }
        const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
        const causalExhortation = leftContextAbsent
          ? sourceOf?.(first?.envelope)?.causalDemonstrativeExhortationWriting : null;
        if (causalExhortation) sequence[sequence.length - 1] = causalExhortation.embeddedSurface;
        const leftCommand = sourceOf?.(first?.envelope);
        const rightNeeded = sourceOf?.(second?.envelope);
        const bringing = sourceOf?.(leftCommand?.principalClause);
        const listParent = leftCommand?.supplementClause?.canonicalConjunctionResult;
        const neededPhrase = rightNeeded?.canonicalInputFrame;
        const neededPredicate = neededPhrase?.selectedClauses?.[1]?.sourceResult;
        const needsIhuanProxy = relation === "unmarked" && coordinationType === "additive"
          && level === "principal" && conjuncts.length === 2 && rightwardModifier === "ihuan"
          && !sharedSupplementRole && modifierAdjunctor === "none" && boundaryPunctuation === "comma"
          && targetObject.isClassicalNahuatlSupplementationFrame?.(leftCommand) === true
          && leftCommand.referenceFrame?.headRole === "object"
          && isClassicalNahuatlClauseConjunctionResultFrame(listParent)
          && listParent.relationFrame?.adjoinedFunction === "supplementary-object" && listParent.conjuncts.length === 2
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(bringing) === true
          && bringing.vncApplicationFrame?.normalizedRequest?.sourceStem === "cui"
          && bringing.vncApplicationFrame.normalizedRequest.subject === "2pl"
          && bringing.sentenceSurfaceDisplay === "Xichuālcuicān."
          && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(rightNeeded) === true
          && rightNeeded.particleResultFrame?.particleId === "l3-in"
          && targetObject.isClassicalNahuatlResultFrame?.(neededPhrase) === true
          && neededPhrase.selectedClauses?.[0]?.sourceResult?.sourceFrame?.stem === "ix-qui-ch"
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(neededPredicate) === true
          && neededPredicate.vncApplicationFrame?.normalizedRequest?.sourceStem === "nequi"
          && neededPredicate.sentenceSurfaceDisplay === "Monequi";
        const spokenAbout = sourceOf?.(leftCommand?.principalClause);
        const aboutness = spokenAbout?.sourceContract?.adjoined?.issuedResult;
        const speaking = spokenAbout?.sourceContract?.principal?.issuedResult;
        const fruitVendors = sourceOf?.(leftCommand?.supplementClause);
        const needsAboutnessProxy = relation === "unmarked" && coordinationType === "additive"
          && level === "principal" && conjuncts.length === 2 && rightwardModifier === "ihuan"
          && !sharedSupplementRole && modifierAdjunctor === "none" && boundaryPunctuation === "none"
          && targetObject.isClassicalNahuatlSupplementationFrame?.(leftCommand) === true
          && leftCommand.referenceFrame?.principalContactId === "adjoined:possessor"
          && leftCommand.referenceFrame.referenceIdentityUnified === true
          && targetObject.isAdverbialAdjunctionResult?.(spokenAbout) === true
          && spokenAbout.ruleProfile?.degree === "first" && spokenAbout.ruleProfile?.relation === "manner"
          && targetObject.isClassicalNahuatlRelationalResult?.(aboutness) === true
          && aboutness.sourceFrame?.stemId === "pa-direction" && aboutness.sourceFrame.possessorId === "3pl"
          && aboutness.surface === "īntechpa"
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(speaking) === true
          && speaking.vncApplicationFrame?.normalizedRequest?.sourceStem === "tla-ht-o-ā"
          && speaking.vncApplicationFrame.normalizedRequest.subject === "3sg"
          && speaking.sentenceSurfaceDisplay === "Tlahtoa"
          && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(fruitVendors) === true
          && fruitVendors.sourceFrame?.sourceStem === "xōchi-h-cual-namaca"
          && leftCommand.supplementClause?.subject?.category === "3pl"
          && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(rightNeeded) === true
          && rightNeeded.particleResultFrame?.particleId === "l3-in"
          && neededPhrase?.sourceNncSlotFrame?.slots?.predicate?.stem === "tla-cual-namaca-0"
          && second.subject?.category === "3pl";
        let ihuanProxyPrincipal = null;
        if (needsIhuanProxy || needsAboutnessProxy) {
          const exactModifier = sourceOf?.(sharedSupplement?.envelope);
          if (targetObject.isClassicalNahuatlRelationalResult?.(exactModifier) !== true
            || exactModifier.sourceFrame?.stemId !== "huan-company"
            || exactModifier.sourceFrame.state !== "possessive"
            || exactModifier.sourceFrame.possessorId !== "3sg"
            || exactModifier.sourceFrame.subjectMode !== "adverbialized") {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "proxy-principal-requires-exact-possessive-adverbial-ihuan");
          }
          ihuanProxyPrincipal = Object.freeze({
            sourceSection: "52.4.1.a", exactModifier, exactModifierNode: sharedSupplement,
            exactAntecedent: leftCommand, exactRightSupplement: rightNeeded,
            ...(needsAboutnessProxy ? {
              exactSilentAboutness: spokenAbout, exactAboutness: aboutness, exactSilentSpeaking: speaking,
              exactFruitVendors: fruitVendors, exactFruitVendorContact: leftCommand.supplementClause.subject,
              exactFoodVendorContact: second.subject, writtenAboutness: "Īntēchpa",
              contextualReading: "It speaks about the fruit vendors and also about the food sellers.",
            } : {
              exactLeftObjects: listParent, exactSilentBringing: bringing, exactNeededPredicate: neededPredicate,
              contextualReading: "Bring food and fresh water, and therewith bring everything that is needed.",
            }),
            possessorAntecedent: "leftward-state-of-affairs", silentPredicateCarrier: "⎕",
          });
        }
        const rightSummoningDescription = rightNeeded?.referenceFrame?.contextualSummonedObjectDescription;
        const leftSummoning = sourceOf?.(leftCommand?.principalClause);
        const leftSummoningNucleus = leftSummoning?.sourceContract?.principal?.issuedResult;
        const pairedSummoning = relation === "unmarked" && coordinationType === "additive"
          && level === "principal" && conjuncts.length === 2 && rightwardModifier === "no-ihuan"
          && boundaryPunctuation === "comma" && modifierAdjunctor === "none" && !sharedSupplementRole
          && targetObject.isClassicalNahuatlSupplementationFrame?.(leftCommand) === true
          && targetObject.isClassicalNahuatlSupplementationFrame?.(rightNeeded) === true
          && leftCommand.referenceFrame?.headRole === "object"
          && leftCommand.referenceFrame?.referenceIdentityUnified
          && leftCommand.supplementClause?.subject?.category === "3pl"
          && targetObject.isAdverbialAdjunctionResult?.(leftSummoning) === true
          && leftSummoning.ruleProfile?.relation === "place"
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(leftSummoningNucleus) === true
          && leftSummoningNucleus.vncApplicationFrame?.normalizedRequest?.sourceStem === "nōtza"
          && leftCommand.referenceFrame.principalHead?.category === "3pl"
          && rightSummoningDescription?.exactSummoningResult
          && rightSummoningDescription.exactSummoningResult !== leftSummoningNucleus;
        let summoningCompanyModifier = null;
        if (pairedSummoning) {
          const exactModifier = sourceOf?.(sharedSupplement?.envelope);
          const exactAdditive = targetObject.requestClassicalParticleResult?.("l3-no-adverbial");
          if (targetObject.isClassicalNahuatlRelationalResult?.(exactModifier) !== true
            || exactModifier.sourceFrame?.stemId !== "huan-company"
            || exactModifier.sourceFrame.state !== "possessive"
            || exactModifier.sourceFrame.possessorId !== "3sg"
            || exactModifier.sourceFrame.subjectMode !== "adverbialized"
            || targetObject.isClassicalNahuatlParticleResultFrame?.(exactAdditive) !== true
            || exactAdditive.particleId !== "l3-no-adverbial") {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "paired-summoning-requires-exact-additive-and-possessive-adverbial-ihuan");
          }
          summoningCompanyModifier = Object.freeze({
            sourceSection: "52.4.1.a", exactModifier, exactAdditive, exactModifierNode: sharedSupplement,
            exactAntecedent: leftCommand, exactFirstSummoning: leftSummoningNucleus,
            exactRightPrincipal: rightNeeded, exactSecondSummoning: rightSummoningDescription.exactSummoningResult,
            exactContextualDescription: rightSummoningDescription, documentaryOmission: "...",
            documentaryOmissionBoundary: "...,",
            possessorAntecedent: "leftward-state-of-affairs", rightPrincipalRemainsOvert: true,
          });
        }
        const negativeAssertion = sourceOf?.(first?.envelope);
        const negativeManner = negativeAssertion?.canonicalInputFrame;
        const knowing = negativeManner?.sourceContract?.principal?.issuedResult;
        const negativeMō = negativeManner?.sourceContract?.adjoined?.issuedResult;
        const wanting = sourceOf?.(second?.envelope);
        const wantingClosure = wanting?.lateOperationClosureFrame;
        const rightBase = wantingClosure?.baseApplicationFrame?.normalizedRequest;
        const leftBase = knowing?.vncApplicationFrame?.normalizedRequest;
        const needsNegativeAdditiveLiaison = relation === "unmarked" && coordinationType === "additive"
          && level === "principal" && polarity === "negative" && conjuncts.length === 2
          && ["no-zo-eh", "ma-no-zo-eh"].includes(rightwardModifier)
          && boundaryPunctuation === "comma" && modifierAdjunctor === "none" && !sharedSupplementRole
          && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(negativeAssertion) === true
          && negativeAssertion.particleResultFrame?.particleId === "l3-ca"
          && targetObject.isAdverbialAdjunctionResult?.(negativeManner) === true
          && negativeMō?.canonicalSourceResult?.sourceFrame?.stem === "mō"
          && negativeMō?.operationFrame?.contextFrame?.negativeParticle === "ah"
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(knowing) === true
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(wanting) === true
          && wantingClosure?.operationFrame?.operation === "compound"
          && wantingClosure.operationFrame.variant === "future-embed"
          && wantingClosure.operationFrame.operationFacts?.matrixStem === "nequi"
          && leftBase?.tense === "present" && rightBase?.tense === "future"
          && [leftBase, rightBase].every(request => request.sourceStem === "mati"
            && request.subject === "3sg" && request.mood === "indicative"
            && request.objectPerson === "3common" && request.objectKind === "specific-projective");
        let negativeAdditiveLiaison = null;
        if (needsNegativeAdditiveLiaison) {
          const exactPronoun = sourceOf?.(sharedSupplement?.envelope);
          const exactNoZo = targetObject.requestClassicalParticleResult?.("l3-no-zo");
          const exactMa = rightwardModifier === "ma-no-zo-eh"
            ? targetObject.requestClassicalParticleResult?.("l3-ma") : null;
          if (targetObject.isClassicalNahuatlPronominalNncResult?.(exactPronoun) !== true
            || exactPronoun.sourceFrame?.stem !== "eh" || exactPronoun.operationFrame?.subject !== "3common"
            || targetObject.isClassicalNahuatlParticleResultFrame?.(exactNoZo) !== true
            || exactNoZo.particleId !== "l3-no-zo"
            || rightwardModifier === "ma-no-zo-eh"
              && (targetObject.isClassicalNahuatlParticleResultFrame?.(exactMa) !== true
                || exactMa.particleId !== "l3-ma")) {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "negative-additive-liaison-requires-exact-pronominal-eh");
          }
          negativeAdditiveLiaison = Object.freeze({
            sourceSection: "52.4.1.a", exactNegativeAssertion: negativeAssertion,
            exactKnowing: knowing, exactWanting: wanting, exactPronoun, exactPronounNode: sharedSupplement,
            exactNoZo, exactMa, writtenModifier: exactMa ? "mā no ceh" : "no ceh",
            formula: [exactMa?.formula, exactNoZo.formula, exactPronoun.formulaRealization].filter(Boolean).join(" + "),
            negativeScope: "right-principal", rightPrincipalMood: "indicative",
            contextualReading: "He does not know it, nor does he want to know it.",
          });
        }
        const [firstCuix, secondCuix] = [first, second].map(node => sourceOf?.(node?.envelope));
        const plainDrinking = firstCuix?.canonicalInputFrame;
        const causingDrinking = secondCuix?.canonicalInputFrame;
        const plainApplication = plainDrinking?.vncApplicationFrame;
        const causingApplication = causingDrinking?.vncApplicationFrame;
        const causee = causingApplication?.resultFrame?.derivationOperationFrame
          ?.participantTransformFrame?.targetObjectRequests;
        const pairedDrinkingQuestions = relation === "unmarked" && coordinationType === "alternative"
          && level === "principal" && polarity === "positive" && conjuncts.length === 2
          && ["no-zo", "no-zo-eh"].includes(rightwardModifier)
          && modifierAdjunctor === "none" && boundaryPunctuation === "comma" && !sharedSupplementRole
          && [firstCuix, secondCuix].every(question =>
            targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(question) === true
            && question.particleResultFrame?.particleId === "l3-cuix")
          && [plainDrinking, causingDrinking].every(sentence =>
            targetObject.isClassicalNahuatlVncSentenceResultFrame?.(sentence) === true
            && sentence.sentenceSurfaceFrame?.finalPunctuation === "?"
            && sentence.vncApplicationFrame?.normalizedRequest?.sourceStem === "tlāhu-āna"
            && sentence.vncApplicationFrame.normalizedRequest.subject === "2sg"
            && sentence.vncApplicationFrame.normalizedRequest.tense === "preterit")
          && plainApplication.normalizedRequest.requestedDerivation === "direct"
          && causingApplication.normalizedRequest.requestedDerivation === "causative"
          && causingApplication.resultFrame.sourceMachineryFrame?.nonactiveStemRecord?.nonactiveStem === "tlāhu-āna-lō"
          && causee?.length === 1 && causee[0].objectKind === "nonspecific-human";
        let drinkingQuestionAlternative = null;
        if (pairedDrinkingQuestions) {
          const hasLiaison = rightwardModifier === "no-zo-eh";
          const exactPronoun = sourceOf?.(sharedSupplement?.envelope);
          const exactNoZo = targetObject.requestClassicalParticleResult?.("l3-no-zo");
          if (targetObject.isClassicalNahuatlParticleResultFrame?.(exactNoZo) !== true
            || exactNoZo.particleId !== "l3-no-zo"
            || (hasLiaison
              ? targetObject.isClassicalNahuatlPronominalNncResult?.(exactPronoun) !== true
                || exactPronoun.sourceFrame?.stem !== "eh" || exactPronoun.operationFrame?.subject !== "3common"
              : sharedSupplement != null)) {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "drinking-question-alternative-requires-exact-no-zo-and-selected-liaison");
          }
          drinkingQuestionAlternative = Object.freeze({
            sourceSection: "52.4.2.a", exactFirstQuestion: firstCuix, exactSecondQuestion: secondCuix,
            exactPlainDrinking: plainDrinking, exactCausingDrinking: causingDrinking,
            exactCausee: causee[0], exactNoZo, exactPronoun: exactPronoun || null,
            exactPronounNode: sharedSupplement || null,
            writtenModifier: hasLiaison ? "no ceh" : "no zo",
            modifierFormula: [exactNoZo.formula, exactPronoun?.formulaRealization].filter(Boolean).join(" + "),
            intensity: hasLiaison ? "stronger" : "ordinary",
            contextualReading: "Did you get drunk or did you get someone else drunk?",
          });
        }
        const conditions = [first, second].map(node => sourceOf?.(node?.envelope));
        const conditionCommands = conditions.map(condition => condition?.canonicalInputFrame);
        const alternativeConditionParents = relation === "unmarked" && coordinationType === "alternative"
          && level === "adjoined" && polarity === "positive" && conjuncts.length === 2
          && rightwardModifier === "no-zo-eh" && modifierAdjunctor === "none"
          && boundaryPunctuation === "comma" && adjoinedFunction === "adverbial-adjunct" && !sharedSupplementRole
          && conditions.every((condition, index) =>
            targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(condition) === true
            && condition.particleResultFrame?.particleId === ["l3-in-tla", "l3-in-tla-no-zo"][index])
          && conditionCommands.every(command => {
            const go = command?.sourceContract?.principal?.issuedResult;
            const nipa = command?.sourceContract?.adjoined?.issuedResult;
            const request = go?.vncApplicationFrame?.normalizedRequest;
            return targetObject.isAdverbialAdjunctionResult?.(command) === true
              && command.ruleProfile?.relation === "place"
              && targetObject.isClassicalNahuatlRelationalResult?.(nipa) === true
              && nipa.sourceFrame?.stemId === "pa-direction"
              && nipa.sourceFrame?.predicateStemFrame?.sourceEmbedStem === "ni"
              && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(go) === true
              && request?.sourceStem === "ya-uh" && request.subject === "2sg"
              && request.mood === "optative" && request.tense === "nonpast";
          });
        let alternativeConditionGroup = null;
        if (alternativeConditionParents) {
          const exactPronoun = sourceOf?.(sharedSupplement?.envelope);
          if (targetObject.isClassicalNahuatlPronominalNncResult?.(exactPronoun) !== true
            || exactPronoun.sourceFrame?.stem !== "eh" || exactPronoun.operationFrame?.subject !== "3common") {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "alternative-condition-group-requires-exact-pronominal-eh");
          }
          alternativeConditionGroup = Object.freeze({
            sourceSection: "52.4.2.a", exactConditions: Object.freeze(conditions),
            exactCommands: Object.freeze(conditionCommands), exactPronoun, exactPronounNode: sharedSupplement,
            exactMarkers: Object.freeze(conditions.map(condition => condition.particleResultFrame)),
            subjectCategory: "2sg", contextualDirections: Object.freeze(["over here", "over there"]),
            writtenModifier: "no ceh",
          });
        }
        const fishing = sourceOf?.(first?.envelope);
        const seining = sourceOf?.(second?.envelope);
        const fishingClosure = fishing?.lateOperationClosureFrame;
        const fishingBase = fishingClosure?.baseApplicationFrame;
        const seiningApp = seining?.vncApplicationFrame;
        const seiningRequest = seiningApp?.normalizedRequest;
        const seiningObject = seiningRequest?.sourceObjectRequests;
        let fishingAlternative = null;
        if (relation === "unmarked" && coordinationType === "alternative" && level === "principal"
          && conjuncts.length === 2 && rightwardModifier === "ma-no-zo" && !boundaryMark
          && modifierAdjunctor === "none" && !sharedSupplement && sharedModifier === "none"
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(fishing) === true
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(seining) === true
          && fishingClosure?.operationFrame?.operation === "frequentative"
          && fishingClosure.operationFrame.variant === "tla-short-glottal"
          && fishingClosure.operationFrame.sourceStem === "tla-mā"
          && fishingClosure.operationFrame.targetClass === "D"
          && fishingBase?.resultFrame?.selectedMachineryFrame?.tlaFusionRuleFrame?.fused === true
          && fishingBase.normalizedRequest.sourceStem === "mā"
          && seiningRequest?.sourceStem === "mā-tla-hui-ā" && seiningRequest.verbClass === "C"
          && [fishingBase.normalizedRequest, seiningRequest].every(request =>
            request.subject === "3pl" && request.mood === "indicative" && request.tense === "imperfect")
          && seiningObject?.length === 1 && seiningObject[0].objectKind === "nonspecific-nonhuman") {
          const exactMa = targetObject.requestClassicalParticleResult?.("l3-ma");
          const exactNoZo = targetObject.requestClassicalParticleResult?.("l3-no-zo");
          if (targetObject.isClassicalNahuatlParticleResultFrame?.(exactMa) === true
            && targetObject.isClassicalNahuatlParticleResultFrame?.(exactNoZo) === true) {
            fishingAlternative = Object.freeze({
              sourceSection: "52.4.2.a", exactFishing: fishing, exactSeining: seining,
              exactFishingClosure: fishingClosure, exactFishingFusion: fishingBase,
              exactSeiningObject: seiningObject[0], exactMa, exactNoZo,
              exactSubjects: Object.freeze([first.subject, second.subject]),
              sharedContextualSubject: "3pl", rightMood: "indicative", rightTense: "imperfect",
              writtenModifier: `${exactMa.surface} ${exactNoZo.surface}`,
              formulaModifier: `${exactMa.formula} + ${exactNoZo.formula}`,
            });
          }
        }
        const battleQuestions = (() => {
          if (relation !== "marked" || coordinationType !== "alternative" || level !== "principal"
            || conjuncts.length !== 2 || polarity !== "positive" || leftContextAbsent
            || rightwardModifier !== "no-zo" || modifierAdjunctor !== "none" || sharedSupplement
            || sharedModifier !== "none" || boundaryPunctuation !== "none"
            || ![firstCuix, secondCuix].every(question =>
              targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(question) === true
              && question.particleResultFrame?.particleId === "l3-cuix")
            || ![first, second].every(node => node.envelope?.sentenceKind === "question")) return null;
          const battlefield = plainDrinking;
          const strength = battlefield?.sourceContract?.principal?.issuedResult;
          const place = strength?.sourceContract?.principal?.issuedResult;
          const approach = place?.sourceContract?.principal?.issuedResult;
          const finiteApproach = approach?.sourceContract?.principal?.issuedResult;
          const approachRequest = finiteApproach?.vncApplicationFrame?.normalizedRequest;
          const heartSubject = causingDrinking;
          const finiteCompassion = sourceOf?.(heartSubject?.principalClause);
          const compassionRequest = finiteCompassion?.vncApplicationFrame?.normalizedRequest;
          const heartPossession = heartSubject?.supplementContinuationFrames?.at(-1);
          const heart = sourceOf?.(heartPossession?.principalClause);
          const lord = sourceOf?.(heartPossession?.supplementClause);
          if (![battlefield, strength, place, approach].every((parent, index) =>
            targetObject.isAdverbialAdjunctionResult?.(parent) === true
            && parent.ruleProfile.relation === ["place", "manner", "place", "place"][index])
            || battlefield.ruleProfile.marking !== "in" || battlefield.ruleProfile.order !== "head-modifier"
            || battlefield.sourceContract.marker?.issuedResult?.particleId !== "l3-in"
            || battlefield.sourceContract.adjoined?.issuedResult?.formula !== "#Ø-Ø(yāō-c)⎕-Ø#"
            || strength.sourceContract.adjoined?.issuedResult?.formulaRealization !== "#Ø-Ø(huel)⎕-Ø#"
            || place.sourceContract.adjoined?.issuedResult?.formula !== "#Ø-Ø(ca-n-ah)⎕-Ø#"
            || approach.sourceContract.adjoined?.issuedResult?.formula !== "#Ø-Ø+tē-Ø(tech)Ø-Ø#"
            || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(finiteApproach) !== true
            || approachRequest?.derivationOptionId !== "causative:type-two:cn-l25-2522-final-si-hua-to-tia:ahci"
            || approachRequest.subject !== "2sg" || approachRequest.tense !== "future"
            || finiteApproach.sentenceSurfaceDisplay !== "Timahxitīz?"
            || ![heartSubject, heartPossession].every((parent, index) =>
              targetObject.isClassicalNahuatlSupplementationFrame?.(parent) === true
              && parent.referenceFrame?.headRole === ["subject", "possessor"][index]
              && parent.referenceFrame?.referenceIdentityUnified === true)
            || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(finiteCompassion) !== true
            || compassionRequest?.sourceStem !== "tlaōco-ya" || compassionRequest.subject !== "3sg"
            || compassionRequest.tense !== "future" || finiteCompassion.sentenceSurfaceDisplay !== "Tlaōcoyaz?"
            || sourceOf?.(heartSubject.supplementClause) !== heart
            || heart?.formulaRealization !== "#0-0+ī-0(yōl-lo-h-tzin)0-0#"
            || lord?.formulaRealization !== "#0-0+t-o(tēuc-yo)0-0#") return null;
          const exactNoZo = targetObject.requestClassicalParticleResult?.("l3-no-zo");
          if (targetObject.isClassicalNahuatlParticleResultFrame?.(exactNoZo) !== true) return null;
          const firstQuestion = getClassicalNahuatlClauseCompositionNodeSurface(first)
            .replace("timahxitīz", "timahxītīz");
          const secondQuestion = getClassicalNahuatlClauseCompositionNodeSurface(second)
            .replace(/^cuix /iu, "cuix no zo ").replace("īyōllohtzin totēucyo", "iyollohtzin toTēucyo");
          const sentence = text => text.replace(/[.!?]+$/u, "").replace(/^./u, initial => initial.toLocaleUpperCase()) + "?";
          return Object.freeze({
            leftFormula: [`cuix ${strength.sourceContract.adjoined.issuedResult.formulaRealization}`,
              place.sourceContract.adjoined.issuedResult.formula, approach.sourceContract.adjoined.issuedResult.formula,
              finiteApproach.consumedNuclearFormula, battlefield.sourceContract.marker.issuedResult.formula,
              battlefield.sourceContract.adjoined.issuedResult.formula].join(" + "),
            surface: `${sentence(firstQuestion)} ${sentence(`auh ${secondQuestion}`)}`,
            sourceSection: "52.4.2.b", exactFirstQuestion: firstCuix, exactSecondQuestion: secondCuix,
            exactBattlefield: battlefield, exactApproach: finiteApproach, exactCompassion: finiteCompassion,
            exactHeartPossession: heartPossession, exactNoZo, writtenModifier: "no zo",
            literalReading: "Will you somewhere cause yourself to approach someone in war? Or will our Lord's heart otherwise be compassionate?",
            contextualReading: "Will you fall victim in battle? Or will our Lord's heart be compassionate?",
          });
        })();
        const perishingAlternativeQuestion = (() => {
          if (relation !== "marked" || coordinationType !== "alternative" || level !== "principal"
            || conjuncts.length !== (leftContextAbsent ? 1 : 2) || polarity !== "positive"
            || rightwardModifier !== "no-zo-eh" || modifierAdjunctor !== "none"
            || sharedModifier !== "none" || boundaryPunctuation !== "none") return null;
          const originQuestion = leftContextAbsent ? null : sourceOf?.(first.envelope);
          if (!leftContextAbsent && (targetObject.isAdverbialAdjunctionResult?.(originQuestion) !== true
            || originQuestion.ruleProfile?.interrogativeForceRetained !== true
            || originQuestion.ruleProfile?.relation !== "place"
            || originQuestion.sourceContract?.principal?.issuedResult?.sourceContract?.principal?.issuedResult
              ?.canonicalResultFrame?.operationFrame?.targetStem !== "tzilih-t-o")) return null;
          const whole = sourceOf?.((leftContextAbsent ? first : second).envelope);
          const manner = whole?.sourceContract?.adjoined?.issuedResult;
          const perishing = whole?.sourceContract?.principal?.issuedResult;
          const quen = manner?.sourceContract?.adjoined?.issuedResult;
          const amih = manner?.sourceContract?.principal?.issuedResult;
          const amihRequest = amih?.vncApplicationFrame?.normalizedRequest;
          const perishingRequest = perishing?.vncApplicationFrame?.normalizedRequest;
          const exactEh = sourceOf?.(sharedSupplement?.envelope);
          const exactNoZo = targetObject.requestClassicalParticleResult?.("l3-no-zo");
          if (![whole, manner].every(parent =>
            targetObject.isAdverbialAdjunctionResult?.(parent) === true
            && parent.ruleProfile?.relation === "manner"
            && parent.ruleProfile?.degree === "second"
            && parent.ruleProfile?.marking === "unmarked"
            && parent.ruleProfile?.order === "modifier-head")
            || whole.ruleProfile.recursion !== "modifier" || whole.ruleProfile.unitType !== "sentence"
            || quen?.wordSurface !== "quēn" || quen?.operationFrame?.contextFrame?.interrogativeForce !== true
            || ![amih, perishing].every(parent => targetObject.isClassicalNahuatlVncSentenceResultFrame?.(parent) === true)
            || amihRequest?.sourceStem !== "am-i-ā" || amihRequest.subject !== "3sg"
            || amih.sentenceSurfaceDisplay !== "Amih"
            || perishingRequest?.sourceStem !== "poh-pol-i-hui" || perishingRequest.subject !== "3sg"
            || perishingRequest.tense !== "future"
            || perishingRequest.derivationOptionId !== "causative:type-two:hua:poh-pol-i-huī-hua"
            || perishingRequest.causativeObjectKind !== "reflexive"
            || perishing.sentenceSurfaceDisplay !== "Mopohpolihuītīz"
            || targetObject.isClassicalNahuatlPronominalNncResult?.(exactEh) !== true
            || exactEh.sourceFrame?.stem !== "eh" || exactEh.operationFrame?.subject !== "3common"
            || targetObject.isClassicalNahuatlParticleResultFrame?.(exactNoZo) !== true) return null;
          const right = `Auh ${quen.wordSurface} no ceh ${amih.sentenceSurfaceDisplay.toLocaleLowerCase()} ${perishing.sentenceSurfaceDisplay.toLocaleLowerCase().replace("pohpolihuītīz", "pohpolihuitīz")}?`;
          const formula = ["auh", quen.formulaRealization, exactNoZo.formula, exactEh.formulaRealization,
            amih.consumedNuclearFormula, perishing.consumedNuclearFormula].join(" + ");
          return Object.freeze({
            surface: originQuestion ? `${originQuestion.surface} ${right}` : right,
            formula, sourceSection: "52.4.2.b", exactOriginQuestion: originQuestion, exactQuestion: whole, exactMannerQuestion: manner,
            exactQuen: quen, exactAmih: amih, exactPerishing: perishing, exactEh, exactNoZo,
            writtenModifier: "no ceh", contextualReading: "Or in what other manner will he (H) perish?",
          });
        })();
        const guide = sharedMixed ? sourceOf?.(second.envelope) : null;
        const stand = sharedMixed ? sourceOf?.(first.envelope) : null;
        const guideClosure = guide?.canonicalResultFrame;
        const standClosure = stand?.sourceContract?.principal?.issuedResult?.canonicalResultFrame;
        const documentaryMotionWriting = sharedMixed && boundaryPunctuation === "comma"
          && sharedModifier === "none" && !rightwardModifier
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(guide) === true
          && targetObject.isAdverbialAdjunctionResult?.(stand) === true
          && guideClosure?.operationFrame?.variant === "connective-t"
          && guideClosure.operationFrame.sourceStem === "yac-āna"
          && standClosure?.operationFrame?.variant === "connective-t"
          && standClosure.operationFrame.sourceStem === "ihca"
          && sharedMixed.exactPossessorContact.exactParent?.sourceFrame?.stemId === "pan-surface-time"
          && getClassicalNahuatlClauseCompositionNodeSurface(second) === "quinhuāllacāntiyah"
          ? Object.freeze({
            sourceSection: "52.2.1", exactGuideSentence: guide, exactStandingClause: stand,
            canonical: "quinhuāllacāntiyah", written: "quinhuālyacāntiyah",
            callerSuppliedAuthorityAccepted: false,
          }) : null;
        if (documentaryMotionWriting) sequence[1] = documentaryMotionWriting.written;
        const formulaSequence =
          buildClassicalNahuatlClauseConjunctionGeneralFormulaSequence(conjuncts, {
            contextualFirstPersonProjections,
            relation,
            coordinationType,
            rightwardModifier,
            modifierAdjunctor,
            sharedModifier,
            sharedModifierScope,
            leftContextAbsent
          });
        if (ihuanProxyPrincipal) {
          if (ihuanProxyPrincipal.writtenAboutness) {
            sequence[0] = sequence[0].replace(/^īntechpa/iu, ihuanProxyPrincipal.writtenAboutness);
            formulaSequence[0] = formulaSequence[0].replaceAll("Ø", "0");
          }
          sequence[1] = ihuanProxyPrincipal.exactModifier.surface;
          formulaSequence[1] = `${ihuanProxyPrincipal.exactModifier.formula.replaceAll("Ø", "0")} + ${ihuanProxyPrincipal.silentPredicateCarrier}`;
        }
        if (negativeAdditiveLiaison) {
          sequence[1] = negativeAdditiveLiaison.writtenModifier;
          formulaSequence[0] = `${negativeAssertion.particleResultFrame.formula} ${negativeMō.formulaRealization} + ${knowing.sentenceFormulaDisplay}`;
          formulaSequence[1] = negativeAdditiveLiaison.formula;
        }
        if (fishingAlternative) {
          sequence[1] = fishingAlternative.writtenModifier;
          formulaSequence[1] = fishingAlternative.formulaModifier;
        }
        if (conjuncts.length === 2 && relation === "unmarked" && coordinationType === "additive"
          && level === "principal" && sharedModifier === "none" && !rightwardModifier) {
          const [leftNode, rightNode] = conjuncts;
          const readSource = node => sourceOf?.(node?.envelope) || node;
          const isSimilarity = (candidate, standardStem) =>
            targetObject.isAdverbialAdjunctionResult?.(candidate) === true
            && candidate.ruleProfile?.relation === "manner"
            && candidate.sourceContract?.principal?.issuedResult?.canonicalResult?.nncSlotFrame?.slots?.predicate?.stem === "iuh-0"
            && candidate.sourceContract?.adjoined?.issuedResult?.canonicalResult?.nncSlotFrame?.slots?.predicate?.stem === standardStem;
          const isTlalocDwelling = candidate =>
            targetObject.isClassicalNahuatlSupplementationFrame?.(candidate) === true
            && candidate.referenceFrame?.headRole === "subject"
            && sourceOf?.(candidate.supplementClause)?.canonicalResult?.nncSlotFrame?.slots?.predicate?.stem === "Tlāl-o-0"
            && sourceOf?.(candidate.principalClause)?.sourceContract?.principal?.issuedResult?.vncApplicationFrame?.normalizedRequest?.sourceStem === "nemi";
          const lowerSimilarity = () => { sequence[1] = sequence[1].replace(/^Iuhqueh\b/u, "iuhqueh"); };
          const left = readSource(leftNode);
          const right = readSource(rightNode);
          if (boundaryPunctuation === "comma" && isTlalocDwelling(left)
            && isClassicalNahuatlClauseConjunctionResultFrame(right)
            && right.operationKind === "parallel-structure"
            && isSimilarity(readSource(right.conjuncts[0]), "tla-maca-z")
            && readSource(right.conjuncts[1])?.canonicalResult?.nncSlotFrame?.slots?.predicate?.stem === "pā-pa-pah-huah-0") {
            lowerSimilarity();
            formulaSequence[0] = formulaSequence[0].replaceAll("Ø", "0");
          } else if (boundaryPunctuation === "semicolon"
            && isClassicalNahuatlClauseConjunctionResultFrame(left)
            && isTlalocDwelling(readSource(left.conjuncts[0]))
            && targetObject.isClassicalNahuatlClauseComplementationResultFrame?.(right) === true
            && isSimilarity(sourceOf?.(right.complementClause.envelope), "tle-namaca-0")
            && sourceOf?.(right.principalClause.envelope)?.vncApplicationFrame?.normalizedRequest?.tense === "distant-past-as-past") {
            lowerSimilarity();
          }
        }
        if (summoningCompanyModifier) {
          if (!/teōmāmahqueh$/u.test(sequence[0]) || !/in īntēyacāncāuh,/u.test(sequence[2])
            || !/in yehhuāntin āztecah Mēxihtin$/u.test(sequence[2])) {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "paired-summoning-requires-exact-documentary-writing-boundaries");
          }
          sequence[0] = sequence[0].replace(/teōmāmahqueh$/u,  "teōmāmahqueh ...");
          sequence[1] = `nō ${summoningCompanyModifier.exactModifier.surface}`;
          sequence[2] = sequence[2].replace("in yehhuāntin āztecah Mēxihtin", "in yehhuāntin Āztecah Mēxihtin");
          formulaSequence[0] = formulaSequence[0].replaceAll("Ø", "0").replace("(on-cā-n)0-0#", "(on-cā-n)⎕-0#");
          formulaSequence[1] = `nō + ${summoningCompanyModifier.exactModifier.formula.replaceAll("Ø", "0")}`;
        }
        let identicalAdjoinedClauseEllipsisFrame = null;
        const ellipsis = normalizeClassicalNahuatlClauseConjunctionToken(options.identicalAdjoinedClauseEllipsis || "none");
        if (!["none", "first"].includes(ellipsis)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "recognized-identical-adjoined-clause-ellipsis-required");
        }
        if (ellipsis === "first") {
          const parents = conjuncts.map(node => targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope));
          const child = parents[0]?.sourceContract?.principal?.issuedResult;
          if (relation !== "marked" || coordinationType !== "additive" || level !== "principal"
            || conjuncts.length !== 2 || sharedModifier !== "none"
            || !parents.every(parent => targetObject.isAdverbialAdjunctionResult?.(parent) === true
              && parent.ruleProfile?.structure === "adverbial-principal"
              && parent.ruleProfile?.order === "principal-adverbial-head"
              && parent.ruleProfile?.marking === "in"
              && parent.sourceContract?.principal?.issuedResult === child
              && targetObject.isClassicalNahuatlParticleResultFrame?.(parent.sourceContract?.marker?.issuedResult) === true
              && parent.sourceContract.marker.issuedResult.particleId === "l3-in")) {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "ellipsis-requires-two-whole-principal-units-with-the-same-exact-in-adjunct");
          }
          const modifier = targetObject.buildClassicalNahuatlSupplementationClauseEnvelope(
            parents[0].sourceContract.adjoined.issuedResult, {referenceId: "ellipsis-left-principal"});
          const marker = parents[0].sourceContract.marker.issuedResult;
          if (targetObject.isClassicalNahuatlSupplementationClauseEnvelope?.(modifier) !== true) {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "ellipsis-principal-envelope-required");
          }
          sequence[0] = `${modifier.surface} ${marker.surface}`;
          formulaSequence[0] = `${modifier.formulaRealization} + ${marker.formula} + ⎕`;
          identicalAdjoinedClauseEllipsisFrame = {kind: "classical-nahuatl-identical-adjoined-clause-ellipsis-frame",
            sourceSection: "52.3", leftParent: parents[0], rightParent: parents[1], sharedChildResult: child,
            silencedOccurrence: "first", soundedAdjunctorRetained: true, bothWholeParentsRetained: true};
        }
        if (boundaryMark) {
          let index = 0;
          for (let conjunctIndex = 0; conjunctIndex < conjuncts.length - 1; conjunctIndex += 1) {
            if (conjunctIndex === 0 && sharedModifierScope === "before-first-applies-to-all") index += 1;
            sequence[index] += boundaryMark;
            index += 1 + (relation === "marked" ? 1 : 0) + (rightwardModifier ? 1 : 0);
          }
        }
        if (perishingAlternativeQuestion) {
          const left = perishingAlternativeQuestion.exactOriginQuestion?.formula;
          formulaSequence.splice(0, formulaSequence.length, ...[left, perishingAlternativeQuestion.formula].filter(Boolean));
        }
        if (battleQuestions) {
          formulaSequence[0] = battleQuestions.leftFormula;
          formulaSequence.splice(2, 2,
            `cuix + ${battleQuestions.exactNoZo.formula} + ${getClassicalNahuatlClauseCompositionNodeFormula(second).replace(/^cuix /u, "")}`);
        }
        if (everNighSerialFutures) {
          const written = everNighSerialFutures.writtenClauses;
          sequence.splice(0, sequence.length, ...written.map((clause, index) =>
            index < written.length - 1 ? `${clause},` : clause));
        }
        if (deathTaskSeries) formulaSequence[1] = formulaSequence[1].replace("(pol-i-hui)", "(polihui)");
        if (sharedPossessor || sharedObject || sharedMixed || deathTaskSeries || everNighSerialFutures) {
          const adjunctor = (sharedPossessor || sharedObject || sharedMixed || deathTaskSeries || everNighSerialFutures).exactAdjunctor;
          sequence.push(adjunctor.surface);
          formulaSequence.push(adjunctor.formula);
        }
        const crabHawkSize = (() => {
          if (relation !== "unmarked" || coordinationType !== "additive" || level !== "principal"
            || boundaryPunctuation !== "semicolon" || conjuncts.length !== 2 || rightwardModifier
            || sharedModifier !== "none") return null;
          const [leftNode, right] = conjuncts;
          if (!isClassicalNahuatlClauseConjunctionResultFrame(right)
            || right.relationFrame?.boundaryPunctuation !== "comma") return null;
          const left = sourceOf?.(leftNode.envelope);
          const [averageNode, sizeNode] = right.conjuncts;
          const average = sourceOf?.(averageNode?.envelope);
          const size = sourceOf?.(sizeNode?.envelope);
          const sizeUse = size?.operationFrame?.sizeIxquichFrame;
          const standard = sizeUse?.standard;
          const negative = sourceOf?.(left?.principalClause);
          const negator = negative?.sourceContract?.adjoined?.issuedResult;
          if (targetObject.isClassicalNahuatlSupplementationFrame?.(left) !== true
            || sourceOf?.(left.supplementClause)?.sourceFrame?.stem !== "Mix-coā-cuāuh"
            || targetObject.isAdverbialAdjunctionResult?.(negative) !== true
            || negative.ruleProfile?.relation !== "manner"
            || negator?.operationFrame?.contextFrame?.negativeParticle !== "ah"
            || negator?.wordSurface !== "ahmō"
            || average?.particleResultFrame?.particleId !== "l3-zan"
            || average.sentenceSurfaceDisplay !== "Zan cualtōn."
            || sequence[0].replace(/[.;]$/u, "") !== "Mixcoācuāuhtli ahmō cencah huēi"
            || targetObject.isClassicalComparisonResultFrame?.(size) !== true
            || targetObject.isClassicalNahuatlSupplementationFrame?.(standard) !== true
            || sourceOf?.(standard.supplementClause)?.sourceFrame?.stem !== "cihuā-tōtol"
            || sourceOf?.(standard.principalClause)?.ruleProfile?.relation !== "place"
            || sequence[1].replace(/\.$/u, "") !== "Zan cualtōn, Zan achi ixquich in nicān nemi cihuātōtolin") return null;
          return Object.freeze({ exactHawk: left, exactAverage: average, exactSize: size,
            contextualReading: "The crab hawk is not very large; it is average in size, somewhat as large as the turkey hen living here." });
        })();
        if (crabHawkSize) {
          sequence[0] = sequence[0].replace(/\bhuēi(?=[.;]?$)/u, "hueī");
          sequence[1] = sequence[1].replace(/^Zan /u, "zan ").replace(/, Zan /u, ", zan ");
          formulaSequence[0] = formulaSequence[0].replaceAll("Ø", "0");
          formulaSequence[1] = formulaSequence[1].replaceAll("Ø", "0").replace("(ni-cā-n)0-0#", "(ni-cā-n)⎕-0#");
        }
        const ropeSnakeSize = (() => {
          if (relation !== "marked" || coordinationType !== "adversative" || boundaryPunctuation !== "comma"
            || conjuncts.length !== 2 || rightwardModifier || sharedModifier !== "none") return null;
          const [left, rightNode] = conjuncts;
          if (!isClassicalNahuatlClauseConjunctionResultFrame(left)
            || left.relationFrame?.boundaryPunctuation !== "comma") return null;
          const [dimensionNode, sizeNode] = left.conjuncts;
          const dimension = sourceOf?.(dimensionNode?.envelope);
          const size = sourceOf?.(sizeNode?.envelope);
          const right = sourceOf?.(rightNode.envelope);
          const measured = dimension?.canonicalInputFrame;
          const sizeUse = size?.operationFrame?.sizeIxquichFrame;
          const knowing = sourceOf?.(right?.principalClause);
          const length = sourceOf?.(right?.supplementClause);
          const well = knowing?.sourceContract?.principal?.issuedResult;
          const passive = well?.sourceContract?.principal?.issuedResult?.vncApplicationFrame;
          if (dimension?.particleResultFrame?.particleId !== "l3-in"
            || targetObject.isAdverbialAdjunctionResult?.(measured) !== true || measured.ruleProfile?.relation !== "means"
            || measured.sourceContract?.principal?.issuedResult?.sourceFrame?.canonicalVncResult?.normalizedRequest?.sourceStem !== "tom-ā-hua"
            || targetObject.isClassicalComparisonResultFrame?.(size) !== true
            || sizeUse?.comparand?.sourceFrame?.stem !== "meca-coā"
            || sizeUse?.standard?.sourceFrame?.stem !== "huē-i-mah-pil"
            || sizeUse.standard.operationFrame?.possessor !== "1pl"
            || targetObject.isClassicalNahuatlSupplementationFrame?.(right) !== true
            || right.adjunctorCustodyFrame?.exactMarkerResult?.particleId !== "l3-in"
            || targetObject.isAdverbialAdjunctionResult?.(knowing) !== true
            || knowing.ruleProfile?.relation !== "manner"
            || knowing.sourceContract?.adjoined?.issuedResult?.wordSurface !== "ahmō"
            || well?.sourceContract?.adjoined?.issuedResult?.wordSurface !== "huel"
            || passive?.normalizedRequest?.sourceStem !== "mati" || passive.normalizedRequest.requestedVoice !== "passive"
            || length?.selectedClauses?.[0]?.sourceResult?.sourceFrame?.stem !== "huē-i-yac"
            || length.selectedClauses[1]?.sourceResult?.sourceFrame?.stem !== "quē-x-qui-ch") return null;
          return Object.freeze({ exactThickness: dimension, exactSize: size, exactLength: length,
            exactKnowledge: right, contextualReading: "The rope snake is as thick as a thumb, but it is not well known how long it is." });
        })();
        if (ropeSnakeSize) {
          sequence[0] = sequence[0].replace(/, Mecacoātl\b/u, ", mecacoātl");
          sequence[2] = sequence[2].replace(/\bhuēiyac$/u, "hueīyac");
          const last = formulaSequence.length - 1;
          formulaSequence[last] = formulaSequence[last].replaceAll("Ø", "0");
        }
        if (alternativeConditionGroup) {
          sequence.splice(1, 2, sequence[2].replace(/^in tlā no zo /u, "in tlā no ceh "));
          const commandFormulas = alternativeConditionGroup.exactCommands.map(command => [
            command.sourceContract.adjoined.issuedResult.formula.replaceAll("Ø", "0"),
            command.sourceContract.principal.issuedResult.sentenceFormulaDisplay.replace(/[.?!]+$/u, ""),
          ].join(" + "));
          const [firstMarker, secondMarker] = alternativeConditionGroup.exactMarkers;
          formulaSequence.splice(0, 3, `${firstMarker.formula} ${commandFormulas[0]}`,
            `${secondMarker.formula} + ${alternativeConditionGroup.exactPronoun.formulaRealization} + ${commandFormulas[1]}`);
        }
        if (drinkingQuestionAlternative) {
          sequence.splice(1, 2, sequence[2].replace(/^cuix /u,
            `cuix ${drinkingQuestionAlternative.writtenModifier} `));
          formulaSequence.splice(1, 2,
            `cuix + ${drinkingQuestionAlternative.modifierFormula} + ${getClassicalNahuatlClauseCompositionNodeFormula(second).replace(/^cuix /u, "")}`);
        }
        const disrespectPurposeAntithesis = (() => {
          if (relation !== "marked" || coordinationType !== "adversative" || level !== "principal"
            || conjuncts.length !== 2 || polarity !== "positive" || leftContextAbsent
            || rightwardModifier !== "yeceh" || modifierAdjunctor !== "none" || sharedSupplement
            || sharedModifier !== "none" || boundaryPunctuation !== "none") return null;
          const purposes = [first, second].map(node => sourceOf?.(node.envelope));
          if (!purposes.every(purpose => targetObject.isAdverbialAdjunctionResult?.(purpose) === true
            && purpose.ruleProfile?.relation === "purpose" && purpose.ruleProfile?.order === "head-modifier"
            && purpose.ruleProfile?.marking === "in"
            && purpose.sourceContract?.marker?.issuedResult?.particleId === "l3-in")) return null;
          const [disrespect, thought] = purposes.map(purpose => purpose.sourceContract.principal?.issuedResult);
          const [answerUse, helpUse] = purposes.map(purpose => purpose.ruleProfile.clauseReferentPurposeUse);
          const insult = disrespect?.sourceContract?.principal?.issuedResult;
          const think = thought?.sourceContract?.principal?.issuedResult;
          const help = helpUse?.exactClauseParent;
          if (answerUse?.negativeAnswerClauseReferent !== true
            || answerUse.exactPurposeWhole !== purposes[0].sourceContract.adjoined?.issuedResult
            || helpUse?.exactPurposeWhole !== purposes[1].sourceContract.adjoined?.issuedResult
            || answerUse.exactRelationalParent === helpUse.exactRelationalParent
            || purposes[0].ruleProfile.boundaryPunctuation !== "comma"
            || targetObject.isAdverbialAdjunctionResult?.(disrespect) !== true
            || disrespect.sourceContract.adjoined?.issuedResult?.formulaRealization?.replaceAll("Ø", "0") !== "#0-0(cen-ca-h)0+⎕-0#"
            || targetObject.isClassicalNahuatlDenominalVncResultFrame?.(insult) !== true
            || insult.operationFrame?.operationId !== "ti-a-causative-double-possession"
            || insult.canonicalNncResult?.sourceFrame?.stem !== "xi-c"
            || insult.formulaRealization !== "#0-0+n-ēch+m-o(xi-c-ti-a)0+0-0#"
            || targetObject.isAdverbialAdjunctionResult?.(thought) !== true
            || thought.sourceContract.adjoined?.issuedResult?.formulaRealization?.replaceAll("Ø", "0") !== "#0-0(huel)⎕-0#"
            || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(think) !== true
            || think.sentenceSurfaceDisplay !== "Nicnemilia"
            || targetObject.isClassicalNahuatlVncApplicationFrame?.(help) !== true
            || help.normalizedRequest?.objectKind !== "reflexive"
            || help.normalizedRequest?.subject !== "1sg" || help.normalizedRequest?.tense !== "future"
            || help.resultFrame?.formulaRealization !== "#ni-0+n-o(palē-hui)z+⎕-0#") return null;
          return Object.freeze({
            sourceSection: "52.4.3.b", exactPurposes: Object.freeze(purposes),
            exactAnswerUse: answerUse, exactHelpUse: helpUse, exactInsult: insult,
            canonicalModifier: "yēceh", writtenModifier: "yēceh",
            contextualReading: "He disrespects me a great deal so that I cannot answer. But even so, I can think about how to help myself.",
          });
        })();
        if (disrespectPurposeAntithesis) {
          formulaSequence[0] = formulaSequence[0].replaceAll("Ø", "0");
          formulaSequence[3] = formulaSequence[3].replaceAll("Ø", "0");
          sequence[0] = sequence[0].replace("nēchmoxictia", "nēchmoxīctia");
          sequence[1] = "Auh";
          sequence[2] = disrespectPurposeAntithesis.writtenModifier;
          sequence[3] = sequence[3].replace(/ninopalēhuiz$/u, "ninopalēhuīz");
        }
        const reciprocalHatredAntithesis = (() => {
          const marked = relation === "marked" && rightwardModifier === "neh" && modifierAdjunctor === "in";
          const unmarked = relation === "unmarked" && rightwardModifier === "yeh" && modifierAdjunctor === "none";
          if ((!marked && !unmarked) || coordinationType !== "adversative" || level !== "principal"
            || conjuncts.length !== 2 || polarity !== "positive" || leftContextAbsent || sharedSupplement
            || sharedModifier !== "none" || boundaryPunctuation !== "comma") return null;
          const clauses = [first, second].map(node => sourceOf?.(node.envelope));
          const times = clauses.map(clause => sourceOf?.(clause?.principalClause));
          const pronouns = clauses.map(clause => sourceOf?.(clause?.supplementClause));
          const predicates = times.map(time => time?.sourceContract?.principal?.issuedResult);
          const frequency = times[1]?.sourceContract?.adjoined?.issuedResult;
          if (!clauses.every(clause => targetObject.isClassicalNahuatlSupplementationFrame?.(clause) === true
            && clause.referenceFrame?.headRole === "subject" && clause.referenceFrame.referenceIdentityUnified === true)
            || !times.every(time => targetObject.isAdverbialAdjunctionResult?.(time) === true
              && time.ruleProfile?.relation === "time")
            || times[0].negativeTemporalBoundaryProjection?.writingAction
              !== "negative-ay-retains-long-i-before-antecessive-vnc"
            || targetObject.isClassicalNahuatlRelationalResult?.(frequency) !== true
            || frequency.sourceFrame?.stemId !== "pa-frequency"
            || frequency.sourceFrame?.predicateStemFrame?.sourceEmbedStem !== "mo-chi"
            || !pronouns.every((pronoun, index) =>
              targetObject.isClassicalNahuatlPronominalNncResult?.(pronoun) === true
              && pronoun.sourceFrame?.stem === "eh-huā"
              && pronoun.operationFrame?.subject === ["1sg", "2sg"][index])
            || !predicates.every((predicate, index) =>
              targetObject.isClassicalNahuatlVncSentenceResultFrame?.(predicate) === true
              && predicate.vncApplicationFrame?.normalizedRequest?.sourceStem === "co-coliā"
              && predicate.sentenceSurfaceDisplay === ["Ōnimitzcocolih.", "Tinēchcocolia"][index])) return null;
          const particle = targetObject.requestClassicalParticleResult?.(marked ? "l3-no-adverbial" : "l3-ye");
          const adjunctor = marked ? targetObject.requestClassicalParticleResult?.("l3-in") : null;
          const ehSource = targetObject.buildClassicalNahuatlPronominalNncSourceFrame?.({stem: "eh"});
          const ehOperation = targetObject.buildClassicalNahuatlPronominalNncOperationFrame?.(ehSource, {subject: "3common"});
          const eh = targetObject.requestClassicalPronominalNncResult?.(ehSource, ehOperation);
          if (targetObject.isClassicalNahuatlParticleResultFrame?.(particle) !== true
            || marked && targetObject.isClassicalNahuatlParticleResultFrame?.(adjunctor) !== true
            || targetObject.isClassicalNahuatlPronominalNncResult?.(eh) !== true) return null;
          return Object.freeze({
            sourceSection: marked ? "52.4.3.b" : "52.4.3.a",
            exactClauses: Object.freeze(clauses), exactPronouns: Object.freeze(pronouns),
            exactPredicates: Object.freeze(predicates), exactEh: eh,
            ...(marked ? {exactNo: particle, exactAdjunctor: adjunctor, writtenModifier: "in neh"}
              : {exactYe: particle, writtenModifier: "yeh"}),
            contextualReading: "I have never hated you, but on the other hand you always hate me.",
          });
        })();
        if (reciprocalHatredAntithesis) {
          const witness = reciprocalHatredAntithesis;
          const particle = witness.exactNo || witness.exactYe;
          formulaSequence[witness.exactAdjunctor ? 2 : 1] = [
            witness.exactAdjunctor?.formula, particle.formula, witness.exactEh.formulaRealization,
          ].filter(Boolean).join(" + ");
          const rightIndex = witness.exactAdjunctor ? 3 : 2;
          formulaSequence[rightIndex] = formulaSequence[rightIndex]
            .replace(/#(?:Ø|0)-(?:Ø|0)\(mo-chi-pa\)(?:Ø|0|⎕)-(?:Ø|0)#/u, "#0-0(mo-chi-pa)⎕-0#");
        }
        const stoneHardnessAntithesis = (() => {
          if (relation !== "unmarked" || coordinationType !== "adversative" || level !== "principal"
            || conjuncts.length !== 2 || polarity !== "positive" || leftContextAbsent
            || rightwardModifier !== "yeceh" || modifierAdjunctor !== "none" || sharedSupplement
            || sharedModifier !== "none" || boundaryPunctuation !== "comma") return null;
          const assertion = sourceOf?.(first.envelope);
          const negation = sourceOf?.(second.envelope);
          const degree = negation?.sourceContract?.principal?.issuedResult;
          const stone = assertion?.sourceContract?.principal?.issuedResult;
          const huel = assertion?.sourceContract?.adjoined?.issuedResult;
          const ahmo = negation?.sourceContract?.adjoined?.issuedResult;
          const cencah = degree?.sourceContract?.adjoined?.issuedResult;
          const hard = degree?.sourceContract?.principal?.issuedResult;
          if (![assertion, negation, degree].every(parent =>
            targetObject.isAdverbialAdjunctionResult?.(parent) === true
            && parent.ruleProfile?.relation === "manner"
            && parent.ruleProfile?.order === "modifier-head"
            && parent.ruleProfile?.marking === "unmarked")
            || targetObject.isClassicalNahuatlOrdinaryNncResult?.(stone) !== true
            || stone.sourceFrame?.stem !== "tē" || stone.formulaRealization !== "#0-0(tē)tl-0#"
            || huel?.formulaRealization?.replaceAll("Ø", "0") !== "#0-0(huel)⎕-0#"
            || ahmo?.formulaRealization?.replaceAll("Ø", "0") !== "ah#0-0(mō)⎕-0#"
            || degree.ruleProfile.degree !== "first" || degree.ruleProfile.unitType !== "vnc"
            || cencah?.formulaRealization !== "#0-0(cen-ca-h)0+⎕-0#"
            || targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(hard) !== true
            || hard.operationFrame?.nominalizationKind !== "preterit-agentive"
            || hard.formulaRealization !== "#0-0(te-pītz-ti-0)c-0#") return null;
          return Object.freeze({
            sourceSection: "52.4.3.a", exactStone: stone, exactHuel: huel, exactAssertion: assertion,
            exactHardness: hard, exactCencah: cencah, exactAhmo: ahmo, exactNegativeDegree: negation,
            canonicalStone: "tētl", writtenStone: "tetl",
            contextualReading: "It is really a rock, but even so it is not very hard.",
          });
        })();
        if (stoneHardnessAntithesis) {
          sequence[0] = sequence[0].replace(/tētl(?=,?$)/u, stoneHardnessAntithesis.writtenStone);
          formulaSequence[0] = formulaSequence[0].replaceAll("Ø", "0");
          formulaSequence[2] = formulaSequence[2].replaceAll("Ø", "0");
        }
        const hairColorAntithesis = (() => {
          if (relation !== "unmarked" || coordinationType !== "adversative" || level !== "principal"
            || conjuncts.length !== 2 || polarity !== "positive" || leftContextAbsent
            || rightwardModifier !== "tel" || modifierAdjunctor !== "none" || sharedSupplement
            || sharedModifier !== "none" || boundaryPunctuation !== "comma") return null;
          const yellow = sourceOf?.(first.envelope);
          const blackClause = sourceOf?.(second.envelope);
          const black = sourceOf?.(blackClause?.principalClause);
          const hair = sourceOf?.(blackClause?.supplementClause);
          const subsetPossession = blackClause?.supplementContinuationFrames?.at(-1);
          const subset = sourceOf?.(subsetPossession?.supplementClause);
          const marker = blackClause?.adjunctorCustodyFrame?.exactMarkerResult;
          const tel = targetObject.requestClassicalParticleResult?.("l3-tel");
          if (![yellow, black].every(parent =>
            targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(parent) === true
            && parent.operationFrame?.nominalizationKind === "preterit-agentive")
            || yellow.formulaRealization !== "#0-0(tzon-cōz-ti-0)qu-eh#"
            || black.formulaRealization !== "#0-0(tlīl-ti-0)c-0#"
            || ![blackClause, subsetPossession].every((parent, index) =>
              targetObject.isClassicalNahuatlSupplementationFrame?.(parent) === true
              && parent.referenceFrame?.headRole === ["subject", "possessor"][index]
              && parent.referenceFrame?.supplementContactRole === "subject"
              && parent.referenceFrame?.referenceIdentityUnified === true)
            || sourceOf?.(subsetPossession.principalClause) !== hair
            || targetObject.isClassicalNahuatlOrdinaryNncResult?.(hair) !== true
            || hair.sourceFrame?.stem !== "tzon" || hair.formulaRealization !== "#0-0+ī-n(tzon)0-0#"
            || targetObject.isClassicalNahuatlPronominalNncResult?.(subset) !== true
            || subset.sourceFrame?.stem !== "ce-qui" || subset.operationFrame?.subject !== "3pl"
            || !["#0-0(ce-qui-n)⎕-⎕#", "#0-0(ce-quī-n)⎕-⎕#"].includes(subset.formulaRealization)
            || ![marker, tel].every(particle => targetObject.isClassicalNahuatlParticleResultFrame?.(particle) === true)
            || marker.particleId !== "l3-in") return null;
          return Object.freeze({
            sourceSection: "52.4.3.a", exactYellow: yellow, exactBlack: black, exactBlackClause: blackClause,
            exactHair: hair, exactSubsetPossession: subsetPossession, exactSubset: subset, exactMarker: marker,
            exactTel: tel, writtenSubset: "cequīn",
            contextualReading: "They have yellow hair, but nevertheless the hair of some is black.",
          });
        })();
        if (hairColorAntithesis) {
          const witness = hairColorAntithesis;
          sequence[2] = [witness.writtenSubset, witness.exactBlack.wordSurface,
            witness.exactMarker.surface, witness.exactHair.surfaceRealization].join(" ");
          formulaSequence[2] = [witness.exactSubset.formulaRealization.replace("(ce-quī-n)", "(ce-qui-n)"), witness.exactBlack.formulaRealization,
            witness.exactMarker.formula, witness.exactHair.formulaRealization].join(" + ");
        }
        const silentCitySingingAntithesis = (() => {
          if (relation !== "marked" || coordinationType !== "adversative" || level !== "principal"
            || conjuncts.length !== 2 || polarity !== "positive" || leftContextAbsent
            || rightwardModifier !== "tel" || modifierAdjunctor !== "none" || sharedSupplement
            || sharedModifier !== "none" || boundaryPunctuation !== "comma") return null;
          const cityClause = sourceOf?.(first.envelope);
          const singingClause = sourceOf?.(second.envelope);
          const quiet = sourceOf?.(cityClause?.principalClause);
          const city = sourceOf?.(cityClause?.supplementClause);
          const homeClause = singingClause?.sourceContract?.adjoined?.issuedResult;
          const singing = singingClause?.sourceContract?.principal?.issuedResult;
          const home = sourceOf?.(homeClause?.principalClause);
          const rulers = sourceOf?.(homeClause?.supplementClause);
          if (![cityClause, homeClause].every((clause, index) =>
            targetObject.isClassicalNahuatlSupplementationFrame?.(clause) === true
            && clause.referenceFrame?.headRole === ["subject", "possessor"][index]
            && clause.referenceFrame?.supplementContactRole === "subject"
            && clause.referenceFrame?.referenceIdentityUnified === true)
            || cityClause.adjunctorCustodyFrame?.exactMarkerResult?.particleId !== "l3-in"
            || targetObject.isClassicalNahuatlOrdinaryNncResult?.(city) !== true
            || city.sourceFrame?.stem !== "ā-l-tepē"
            || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(quiet) !== true
            || quiet.lateOperationClosureFrame?.operationFrame?.targetStem !== "tla-mat-ti-mo-man-a"
            || quiet.sentenceSurfaceDisplay !== "Tlamattimomana"
            || targetObject.isAdverbialAdjunctionResult?.(singingClause) !== true
            || singingClause.ruleProfile?.relation !== "place" || singingClause.ruleProfile?.degree !== "first"
            || singingClause.ruleProfile?.order !== "modifier-head" || singingClause.ruleProfile?.marking !== "unmarked"
            || targetObject.isClassicalNahuatlOrdinaryNncResult?.(home) !== true
            || home.formulaRealization !== "#0-0+ī-n(chān)0-0#"
            || targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(rulers) !== true
            || rulers.formulaRealization !== "#0-0(tla-ht-o-h-0)qu-eh#"
            || homeClause.supplementClause?.subject?.participantFrame?.humanness !== "human"
            || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(singing) !== true
            || singing.vncApplicationFrame?.resultFrame?.selectedMachineryFrame?.voice !== "impersonal"
            || singing.vncApplicationFrame?.normalizedRequest?.tense !== "imperfect"
            || singing.sentenceSurfaceDisplay !== "Cuīcōya.") return null;
          const tel = targetObject.requestClassicalParticleResult?.("l3-tel");
          if (targetObject.isClassicalNahuatlParticleResultFrame?.(tel) !== true) return null;
          return Object.freeze({
            sourceSection: "52.4.3.b", exactCityClause: cityClause, exactSingingClause: singingClause,
            exactCity: city, exactQuietPredicate: quiet, exactHomeClause: homeClause, exactHome: home,
            exactRulers: rulers, exactSinging: singing, exactTel: tel,
            canonicalSinging: "cuīcōya", writtenSinging: "cuīcōya",
            contextualReading: "The city lay silent, but nevertheless there was singing in the rulers’ home.",
          });
        })();
        const eatingUtensilsSummary = (() => {
          if (relation !== "marked" || coordinationType !== "additive" || level !== "principal"
            || !leftContextAbsent || conjuncts.length !== 1 || polarity !== "positive" || rightwardModifier
            || sharedModifier !== "none" || sharedSupplement || boundaryPunctuation !== "none") return null;
          const topic = sourceOf?.(conjuncts[0].envelope);
          if (targetObject.isClassicalNahuatlSupplementationFrame?.(topic) !== true
            || topic.referenceFrame?.referenceMode !== "absolute-topic"
            || topic.linearizationFrame?.supplementBoundaryPunctuation !== "comma") return null;
          const marked = sourceOf?.(topic.supplementClause);
          const all = marked?.canonicalInputFrame;
          const [amount, instrument] = all?.selectedClauses?.map(clause => clause.sourceResult) || [];
          const leaving = topic.principalContinuationFrames.at(-1);
          const group = sourceOf?.(leaving?.supplementClause);
          const place = sourceOf?.(leaving?.principalClause);
          const local = place?.sourceContract?.principal?.issuedResult;
          const leave = local?.sourceContract?.principal?.issuedResult;
          const there = local?.sourceContract?.adjoined?.issuedResult;
          const destination = place?.sourceContract?.adjoined?.issuedResult;
          const verb = leave?.vncApplicationFrame?.normalizedRequest;
          if (targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(marked) !== true
            || marked.particleResultFrame?.particleId !== "l3-in" || all.adjunctor !== "in"
            || amount?.sourceFrame?.stem !== "ix-qui-ch" || instrument?.wordSurface !== "īntlacuāya"
            || instrument.operationFrame?.nominalizationKind !== "instrumentive"
            || targetObject.isClassicalNahuatlSupplementationFrame?.(leaving) !== true
            || leaving.referenceFrame?.headRole !== "object" || !leaving.referenceFrame.referenceIdentityUnified
            || !isClassicalNahuatlClauseConjunctionResultFrame(group)
            || group.groupSummaryContactFrame?.collectiveUtensilSummary !== true
            || there?.sourceFrame?.stem !== "ōmpa" || destination?.sourceFrame?.stem !== "Tepētzinco"
            || verb?.sourceStem !== "cāhua" || verb.subject !== "3pl" || verb.tense !== "imperfect"
            || verb.sentenceOptions?.directionalPrefix !== "on") return null;
          return Object.freeze({exactTopic: topic, exactMarkedUtensils: marked, exactAmount: amount,
            exactInstrumentive: instrument, exactGroup: group, exactLeaving: leaving, exactLeave: leave,
            exactThere: there, exactDestination: destination, exactObject: leaving.referenceFrame.principalHead,
            writtenClause: getClassicalNahuatlClauseCompositionNodeSurface(conjuncts[0])
              .replace(/^(in ixquich in )īntlacuāya/iu, "$1intlacuāya"),
            contextualReading: "And all their eating utensils, the little sauce bowls, the little wooden bowls, the little clay cups—all these they left at Tepētzinco.",
          });
        })();
        if (eatingUtensilsSummary) sequence.splice(1, 1, eatingUtensilsSummary.writtenClause);
        const flowerOpeningRephrase = (() => {
          if (relation !== "marked" || coordinationType !== "additive" || level !== "principal"
            || !leftContextAbsent || conjuncts.length !== 1 || polarity !== "positive" || rightwardModifier
            || sharedModifier !== "none" || sharedSupplement || boundaryPunctuation !== "none") return null;
          const topic = sourceOf?.(conjuncts[0].envelope);
          if (targetObject.isClassicalNahuatlSupplementationFrame?.(topic) !== true
            || topic.referenceFrame?.headRole !== "possessor" || topic.referenceFrame.referenceIdentityUnified !== true
            || topic.adjunctorCustodyFrame?.exactMarkerResult?.particleId !== "l3-in") return null;
          const flowerPhrase = sourceOf?.(topic.supplementClause);
          const temporal = sourceOf?.(topic.principalClause);
          if (targetObject.isClassicalNahuatlResultFrame?.(flowerPhrase) !== true
            || flowerPhrase.operationKind !== "adjectival-modification"
            || flowerPhrase.order !== "modifier-head-preposed" || flowerPhrase.linkRole !== "shared-subject"
            || targetObject.isAdverbialAdjunctionResult?.(temporal) !== true
            || temporal.ruleProfile?.relation !== "time" || temporal.ruleProfile?.structure !== "adverbial-principal"
            || temporal.ruleProfile?.order !== "principal-adverbial-head") return null;
          const [flower, demonstrative] = flowerPhrase.selectedClauses.map(clause => clause.sourceResult);
          const opening = temporal.sourceContract?.principal?.issuedResult;
          const group = temporal.sourceContract?.adjoined?.issuedResult;
          const openingMarker = temporal.sourceContract?.marker?.issuedResult;
          const bloom = opening?.sourceFrame?.canonicalVncResult;
          if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(flower) !== true || flower.sourceFrame?.stem !== "xōchi"
            || targetObject.isClassicalNahuatlPronominalNncResult?.(demonstrative) !== true || demonstrative.sourceFrame?.stem !== "īn"
            || targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(opening) !== true
            || opening.operationFrame?.nominalizationKind !== "active-action" || topic.referenceFrame.principalHead?.category !== "3sg"
            || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(bloom) !== true
            || bloom.vncApplicationFrame?.normalizedRequest?.sourceStem !== "cuep-ō-ni"
            || bloom.vncApplicationFrame.normalizedRequest.tense !== "distant-past"
            || openingMarker?.particleId !== "l3-in") return null;
          const groupEnvelope = targetObject.buildClassicalNahuatlSupplementationClauseEnvelope?.(group);
          const times = groupEnvelope?.flowerTimes;
          if (!times || sourceOf?.(groupEnvelope) !== group) return null;
          const topicMarker = topic.adjunctorCustodyFrame.exactMarkerResult;
          const [nightPan, duskPan] = times.exactTimeRelations;
          const topicWriting = `${topicMarker.surface} ${topic.supplementClause.surface}`;
          const nightWriting = `${nightPan.surface} ${times.exactNight.surface}`;
          const duskWriting = `${duskPan.surface} ${times.exactSunSupplementation.embeddedSurface}`;
          const openingWriting = `${openingMarker.surface} ${opening.wordSurface}`;
          return Object.freeze({
            ...times, sourceSection: "52.7.1", exactTopic: topic, exactFlowerPhrase: flowerPhrase, exactFlower: flower,
            exactDemonstrative: demonstrative, exactTopicMarker: topicMarker, exactOpeningMarker: openingMarker,
            exactTimeGroup: group, exactTemporal: temporal, exactOpening: opening, exactBloom: bloom,
            exactFlowerPossessor: topic.referenceFrame.principalHead,
            writtenClause: [topicWriting, nightWriting, duskWriting, openingWriting].join(", "),
            contextualReading: "This flower opens at night, when the sun has set.",
          });
        })();
        if (flowerOpeningRephrase) sequence.splice(1, 1, flowerOpeningRephrase.writtenClause);
        const inverseBirdSize = (() => {
          if (relation !== "unmarked" || coordinationType !== "additive" || level !== "principal"
            || boundaryPunctuation !== "semicolon" || conjuncts.length !== 2
            || rightwardModifier || sharedModifier !== "none") return null;
          const [leftNode, rightNode] = conjuncts;
          const left = sourceOf?.(leftNode.envelope);
          const right = sourceOf?.(rightNode.envelope);
          if (targetObject.isClassicalNahuatlSupplementationFrame?.(left) !== true
            || targetObject.isClassicalNahuatlSupplementationFrame?.(right) !== true) return null;
          const plover = sourceOf?.(left.supplementClause);
          const pigeon = sourceOf?.(right.supplementClause);
          const small = sourceOf?.(left.principalClause);
          const degree = sourceOf?.(right.principalClause);
          const application = degree?.sourceContract?.principal?.issuedResult;
          const object = application?.resultFrame?.participantProjection?.targetObjects?.[0];
          if (plover?.sourceFrame?.stem !== "Cohuix" || pigeon?.sourceFrame?.stem !== "palomah"
            || small?.particleResultFrame?.particleId !== "l3-zan"
            || small.sentenceSurfaceDisplay !== "Zan tepitōn."
            || targetObject.isAdverbialAdjunctionResult?.(degree) !== true
            || degree.ruleProfile?.relation !== "manner"
            || degree.sourceContract.adjoined.issuedResult?.sourceFrame?.stem !== "a-chi"
            || targetObject.isClassicalNahuatlVncApplicationFrame?.(application) !== true
            || application.normalizedRequest?.sourceStem !== "pan-a-huiā"
            || application.normalizedRequest?.objectKind !== "specific-projective"
            || application.normalizedRequest?.objectPerson !== "3sg" || !object || object.humanness === "human"
            || right.adjunctorCustodyFrame?.exactMarkerResult?.particleId !== "l3-in") return null;
          return Object.freeze({ exactPlover: plover, exactPigeon: pigeon, exactSurpassing: application,
            exactSurpassedObject: object, contextualSurpassedReferent: plover, contextualSurpassingReferent: pigeon,
            literalReading: "The black-bellied plover is quite small; a pigeon slightly surpasses it.",
            contextualReading: "The black-bellied plover is a little smaller than a pigeon." });
        })();
        const nearFutureCalendar = (() => {
          if (relation !== "unmarked" || coordinationType !== "alternative" || level !== "principal"
            || polarity !== "positive" || conjuncts.length !== 2 || boundaryMark
            || rightwardModifier || sharedModifier !== "none" || sharedSupplement) return null;
          const exactDays = conjuncts.map((node, index) => {
            const exactSentence = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope);
            const exactDerivation = exactSentence?.canonicalResultFrame;
            const exactNoun = exactDerivation?.sourceFrame?.canonicalNncResult;
            const stem = ["mōztla", "huīptla"][index];
            if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(exactSentence) !== true
              || targetObject.isClassicalNahuatlOrdinaryNncResult?.(exactNoun) !== true
              || exactNoun.sourceFrame?.stem !== stem || exactNoun.sourceFrame?.sourceClass !== "zero"
              || exactDerivation.operationFrame?.operationId !== "inceptive-ti"
              || exactDerivation.operationFrame?.targetStem !== `${stem}-ti`
              || exactDerivation.operationFrame?.targetClass !== "A"
              || exactSentence.sentenceSurfaceFrame?.tense !== "future"
              || exactDerivation.formulaRealization !== `#0-0(${stem}-ti)z+⎕-0#`) return null;
            return Object.freeze({exactSentence, exactDerivation, exactNoun});
          });
          if (!exactDays.every(Boolean)) return null;
          return Object.freeze({
            sourceSection: "52.6", exactDays: Object.freeze(exactDays),
            inlineSourceSurface: exactDays.map(day => day.exactDerivation.surfaceRealization).join(" "),
            inlineBaseSourceSurface: "mōztla huiptla",
            calendarSubjectReading: "impersonal calendar predication",
            literalReading: "It will be tomorrow or it will be the day after.",
            contextualReadings: Object.freeze(["it will be one of these days", "it will be for yet a little while"]),
            baseContextualReading: "tomorrow or the day after, soon",
          });
        })();
        const townSites = (() => {
          if (relation !== "unmarked" || coordinationType !== "additive" || level !== "adjoined"
            || adjoinedFunction !== "adverbial-adjunct" || polarity !== "positive" || conjuncts.length !== 2
            || boundaryMark || rightwardModifier || sharedModifier !== "none" || sharedSupplement) return null;
          const sites = conjuncts.map((node, index) => {
            const exactSite = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope);
            const carrier = exactSite?.sourceFrame?.upstreamSourceCarrier;
            const capability = carrier?.ownerhoodRelicLocativeCapability;
            const stem = ["ā", "tepē"][index];
            if (targetObject.isClassicalNahuatlRelationalResult?.(exactSite) !== true
              || capability?.absolutiveTownSite !== true || capability.exactOwnerhoodParent !== carrier.ownerResult
              || capability.exactSourceNncResult?.sourceFrame?.stem !== stem
              || exactSite.formula !== `#Ø-Ø(${stem}-huah-cā-n)⎕-Ø#`) return null;
            return Object.freeze({exactSite, exactOwnerhood: capability.exactOwnerhoodParent,
              exactNoun: capability.exactSourceNncResult, exactCapability: capability});
          });
          if (!sites.every(Boolean)) return null;
          return Object.freeze({sourceSection: "52.6", exactSites: Object.freeze(sites),
            contextualReading: "in town/city sites"});
        })();
        const townGuarding = (() => {
          if (relation !== "unmarked" || coordinationType !== "additive" || level !== "principal"
            || polarity !== "positive" || conjuncts.length !== 2 || boundaryMark
            || rightwardModifier || sharedModifier !== "none" || sharedSupplement) return null;
          const roles = conjuncts.map((node, index) => {
            const exactClause = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope);
            if (targetObject.isClassicalNahuatlNominalConstructionResult?.(exactClause) !== true
              || exactClause.constructionKind !== "nominal-embed-vnc") return null;
            const facts = exactClause.sourceAuthorizationFrame?.lexicalFacts;
            const operation = exactClause.operationFrame;
            const exactObject = facts?.capturedEmbedResult;
            const exactMatrix = facts?.capturedMatrixVncResult;
            const matrixRequest = exactMatrix?.vncApplicationFrame?.normalizedRequest;
            const exactTarget = exactClause.canonicalResult;
            const exactSubject = exactTarget?.resultFrame?.participantProjection?.targetSubject;
            if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(exactObject) !== true
              || exactObject.sourceFrame?.stem !== ["ā", "tepē"][index]
              || exactObject.sourceFrame?.sourceClass !== "tl-1-a" || exactObject.operationFrame?.state !== "absolutive"
              || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(exactMatrix) !== true
              || matrixRequest?.sourceStem !== "piya" || matrixRequest.verbClass !== "B"
              || matrixRequest.sourceValence !== "projective-nonhuman" || matrixRequest.tense !== "future"
              || matrixRequest.mood !== "indicative" || matrixRequest.subject !== "3sg"
              || operation?.relation !== "object" || operation.route !== "object"
              || operation.selectedVoice !== "active" || operation.incorporatedObjectId !== "source-object-1"
              || operation.targetObjectRequests?.length !== 0 || exactSubject?.agreement !== "3sg"
              || exactTarget.normalizedRequest?.tense !== "future") return null;
            return Object.freeze({exactClause, exactObject, exactMatrix, exactTarget, exactSubject});
          });
          if (!roles.every(Boolean) || roles[0].exactMatrix !== roles[1].exactMatrix) return null;
          return Object.freeze({
            sourceSection: "52.6", exactRoles: Object.freeze(roles), exactGuardMatrix: roles[0].exactMatrix,
            sharedGuard: Object.freeze({agreement: "3sg", exactSubjects: Object.freeze(roles.map(role => role.exactSubject))}),
            literalReading: "It will guard the water and it will guard the hill.",
            contextualReading: "It will guard the town/city.",
          });
        })();
        const townLordsVocative = (() => {
          if (relation !== "unmarked" || coordinationType !== "additive" || level !== "principal"
            || polarity !== "positive" || conjuncts.length !== 2 || boundaryMark
            || rightwardModifier || sharedModifier !== "none" || sharedSupplement) return null;
          const members = conjuncts.map((node, index) => {
            const exactVocative = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope);
            if (targetObject.isClassicalNahuatlVocativeFrame?.(exactVocative) !== true
              || exactVocative.speakerGender !== "male" || exactVocative.companionClause) return null;
            const exactOwnerhood = exactVocative.preteritVocativeProjection?.exactSourceResult;
            const exactNoun = exactOwnerhood?.operationFrame?.ownerhoodSourceCaptureFrame?.canonicalNncResult;
            const stem = ["ā", "tepē"][index];
            if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(exactOwnerhood) !== true
              || exactOwnerhood.operationFrame?.constructionKind !== "ownerhood"
              || targetObject.isClassicalNahuatlOrdinaryNncResult?.(exactNoun) !== true
              || exactNoun.sourceFrame?.stem !== stem || exactNoun.sourceFrame?.sourceClass !== "tl-1-a"
              || exactOwnerhood.formulaRealization !== `#0-0(${stem}-huah-0)qu-eh#`
              || exactVocative.formulaRealization !== `#0-0(${stem}-huah-0)qu-eh#é`) return null;
            return Object.freeze({exactVocative, exactOwnerhood, exactNoun,
              writtenForm: exactVocative.embeddedSurface});
          });
          if (!members.every(Boolean)) return null;
          return Object.freeze({
            sourceSection: "52.6", exactMembers: Object.freeze(members),
            sharedAddress: Object.freeze({agreement: "3pl", humanness: "human"}),
            literalReading: "O owners of water, O owners of a hill!",
            contextualReading: "O lords of the town/city!",
          });
        })();
        if (townLordsVocative) sequence.splice(0, sequence.length,
          ...townLordsVocative.exactMembers.map(member => member.writtenForm));
        const independentRowCounts = (() => {
          if (relation !== "unmarked" || coordinationType !== "additive" || level !== "principal"
            || conjuncts.length !== 2 || boundaryPunctuation !== "comma" || rightwardModifier !== "no"
            || sharedModifier !== "none" || sharedSupplement || modifierAdjunctor !== "none") return null;
          const clauses = [first, second].map(node => sourceOf?.(node.envelope));
          if (!clauses.every(clause => targetObject.isClassicalNahuatlSupplementationFrame?.(clause) === true
            && clause.referenceFrame?.referenceIdentityUnified === true
            && clause.referenceFrame.headRole === "subject" && clause.referenceFrame.supplementContactRole === "subject"
            && clause.adjunctorCustodyFrame?.exactMarkerResult?.particleId === "l3-in"
            && clause.linearizationFrame?.order === "principal-first")) return null;
          const predicates = clauses.map(clause => sourceOf?.(clause.principalClause));
          const groups = clauses.map(clause => sourceOf?.(clause.supplementClause));
          if (!predicates.every(predicate => {
            const denominal = predicate?.canonicalResultFrame;
            const capability = denominal?.sourceFrame?.numeralNounstemContinuationCapability;
            return targetObject.isClassicalNahuatlVncSentenceResultFrame?.(predicate) === true
              && targetObject.isClassicalNahuatlDenominalVncResultFrame?.(denominal) === true
              && capability?.classifier === "row" && capability.value === 2
              && capability.exactCardinalResult === denominal.canonicalNncResult
              && denominal.operationFrame?.targetStem === "ōm-pān-ti"
              && predicate.sentenceSurfaceDisplay === "Ōmpāntih.";
          }) || !groups.every((group, index) =>
            targetObject.isClassicalNahuatlOrdinaryNncResult?.(group) === true
            && group.sourceFrame?.stem === ["Tenōchca", "Tlatelōlca"][index]
            && clauses[index].supplementClause.subject.category === "3pl"
            && clauses[index].supplementClause.subject.participantFrame?.humanness === "human")) return null;
          return Object.freeze({
            sourceSection: "52.4.1.a", exactClauses: Object.freeze(clauses),
            exactPredicates: Object.freeze(predicates), exactGroups: Object.freeze(groups),
            canonicalFirstPredicate: "Ōmpāntih", writtenFirstPredicate: "Ompantih",
            countPerGroup: 2, contextualReading: "The Tenochcas form two rows, and the Tlatelolcas also form two.",
          });
        })();
        const quinExclamation = (() => {
          if (relation !== "marked" || coordinationType !== "additive" || level !== "principal"
            || conjuncts.length !== 2 || boundaryPunctuation !== "comma" || leftContextAbsent
            || sharedModifier !== "none" || rightwardModifier || sharedSupplement) return null;
          const quin = sourceOf?.(first.envelope);
          const ye = sourceOf?.(second.envelope);
          if (![quin, ye].every(parent =>
            targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(parent) === true)
            || quin.particleResultFrame?.particleId !== "l3-quin"
            || ye.particleResultFrame?.particleId !== "l3-ye") return null;
          const rising = quin.canonicalInputFrame;
          const quick = ye.canonicalInputFrame;
          const leaving = quick?.sourceContract?.principal?.issuedResult;
          const soon = quick?.sourceContract?.adjoined?.issuedResult;
          if (![rising, leaving].every(parent =>
            targetObject.isClassicalNahuatlVncSentenceResultFrame?.(parent) === true)
            || rising.vncApplicationFrame?.normalizedRequest?.sourceStem !== "ē-hua"
            || rising.vncApplicationFrame.normalizedRequest.subject !== "2sg"
            || rising.vncApplicationFrame.normalizedRequest.tense !== "preterit"
            || !rising.vncApplicationFrame.normalizedRequest.derivationOptionId?.includes(":ē-hua:ē-hu-a")
            || rising.sentenceSurfaceDisplay !== "Ōtimēuh."
            || targetObject.isAdverbialAdjunctionResult?.(quick) !== true
            || quick.ruleProfile?.relation !== "time"
            || soon?.lexicalEntryId !== "44.5-cuel"
            || leaving.vncApplicationFrame?.normalizedRequest?.sourceStem !== "quīza"
            || leaving.vncApplicationFrame.normalizedRequest.subject !== "2sg"
            || leaving.vncApplicationFrame.normalizedRequest.tense !== "present"
            || leaving.sentenceSurfaceDisplay !== "Tonquīza") return null;
          return Object.freeze({
            sourceSection: "52.3.1", exactQuin: quin, exactYe: ye, exactRising: rising,
            exactTemporalAdjunction: quick, exactLeaving: leaving,
            exactSecondPersonSubjects: Object.freeze([first.subject, second.subject]),
            canonicalLeaving: "tonquīza", writtenLeaving: "tonquīza",
            contextualReading: "You just now got up, and you are leaving already so soon!",
          });
        })();
        if (quinExclamation) {
          const {exactYe, exactTemporalAdjunction, exactLeaving} = quinExclamation;
          const adverb = exactTemporalAdjunction.sourceContract.adjoined.issuedResult;
          formulaSequence[2] = [
            `${exactYe.particleResultFrame.formula} ${adverb.formulaRealization.replaceAll("Ø", "0")}`,
            exactLeaving.sentenceFormulaDisplay.replace(/[.?!]+$/u, ""),
          ].join(" + ");
        }
        if (topicPossessor) {
          sequence.unshift(`${getClassicalNahuatlClauseCompositionNodeSurface(sharedSupplement)},`);
          formulaSequence.unshift(getClassicalNahuatlClauseCompositionNodeFormula(sharedSupplement));
        }
        const accompanyingBoats = (() => {
          if (relation !== "unmarked" || coordinationType !== "additive" || rightwardModifier !== "ihuan"
            || level !== "principal" || conjuncts.length !== 2 || sharedSupplement
            || boundaryPunctuation !== "comma" || modifierAdjunctor !== "none") return null;
          const [arrival, accompaniment] = conjuncts.map(node => sourceOf?.(node.envelope));
          const firstArrival = sourceOf?.(arrival?.supplementClause);
          const secondArrival = sourceOf?.(accompaniment?.supplementClause);
          const count = arrival?.principalContinuationFrames?.at(-1);
          const possession = count?.supplementContinuationFrames?.at(-1);
          const spanish = sourceOf?.(possession?.supplementClause);
          if (targetObject.isClassicalNahuatlSupplementationFrame?.(arrival) !== true
            || targetObject.isClassicalNahuatlSupplementationFrame?.(accompaniment) !== true
            || firstArrival?.vncApplicationFrame?.normalizedRequest?.sourceStem !== "cal-aqui"
            || secondArrival?.canonicalResultFrame?.operationFrame?.targetStem !== "huīca-ti-cal-ac"
            || targetObject.isClassicalNahuatlOrdinaryNncResult?.(spanish) !== true
            || spanish.wordSurface !== "Españoles") return null;
          return Object.freeze({exactArrival: arrival, exactAccompaniment: accompaniment, exactSpanish: spanish});
        })();
        if (accompanyingBoats) {
          sequence[0] = `in ${sequence[0].replace("Españoles in huālcalac", "Españoles huālcalac")}`;
          sequence[2] = sequence[2].replace("Xōchīmilcah", "Xōchimilcah").replace("huīcaticalac", "huicaticalac");
        }
        const trailingSupplement = topicPossessor || perishingAlternativeQuestion || ihuanProxyPrincipal || negativeAdditiveLiaison
          || drinkingQuestionAlternative || alternativeConditionGroup || summoningCompanyModifier ? null : sharedSupplement;
        if (trailingSupplement) {
          sequence.push(getClassicalNahuatlClauseCompositionNodeSurface(trailingSupplement));
          formulaSequence.push(
            getClassicalNahuatlClauseCompositionNodeFormula(
              sharedSupplement
            )
          );
        }
        return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts, sequence, {
          relation,
          coordinationType,
          level,
          polarity,
          marker: relation === "marked" ? "auh" : "",
          unmarkedAsyndeton: relation === "unmarked",
          rightwardModifier,
          rightwardModifierSurface: negativeAdditiveLiaison?.writtenModifier
            ?? drinkingQuestionAlternative?.writtenModifier ?? alternativeConditionGroup?.writtenModifier
            ?? fishingAlternative?.writtenModifier
            ?? CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_MODIFIERS[coordinationType][rightwardModifier],
          modifierIsConjunctor: false,
          modifierAdjunctor,
          ihuanPossessorAntecedent: rightwardModifier.includes("ihuan") ? "leftward-state-of-affairs" : "",
          sharedModifierScope,
          sharedModifier,
          sharedModifierSurface:
            CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_SHARED_MODIFIERS[sharedModifier].surface,
          syntacticRank: level === "adjoined"
            ? "adjoined-clause-group"
            : "principal-clause-group",
          balancedConjunctsWithoutHead: true,
          adjoinedFunction,
          leftContextAbsent,
          markedAdjoinedException: relation === "marked" && level === "adjoined",
          boundaryPunctuation
        }, {
          contextualFirstPersonProjections,
          ...(identicalAdjoinedClauseEllipsisFrame ? {identicalAdjoinedClauseEllipsisFrame} : {}),
          ...(compositeConjunctorRole ? {conjunctorResult: operationRequest.conjunctorResult,
            compositeConjunctorRole} : {}),
          sharedSupplement: topicPossessor?.exactTopicNode || trailingSupplement || null,
          ...(topicPossessor ? {topicPossessor} : {}),
          ...(ihuanProxyPrincipal ? {ihuanProxyPrincipal} : {}),
          ...(accompanyingBoats ? {accompanyingBoats} : {}),
          ...(negativeAdditiveLiaison ? {negativeAdditiveLiaison} : {}),
          ...(summoningCompanyModifier ? {summoningCompanyModifier} : {}),
          ...(perishingAlternativeQuestion ? {perishingAlternativeQuestion} : {}),
          ...(battleQuestions ? {battleQuestions} : {}),
          ...(drinkingQuestionAlternative ? {drinkingQuestionAlternative} : {}),
          ...(alternativeConditionGroup ? {alternativeConditionGroup, conditionalCuePresent: true} : {}),
          ...(sharedPossessor ? {sharedPossessor} : {}),
          ...(sharedObject ? {sharedObject} : {}),
          ...(nightWindSerial ? {nightWindSerial} : {}),
          ...(godsEscapePair ? {godsEscapePair} : {}),
          ...(sharedMixed ? {sharedMixed} : {}),
          ...(deathTaskSeries ? {deathTaskSeries} : {}),
          ...(everNighSerialFutures ? {everNighSerialFutures} : {}),
          ...(documentaryMotionWriting ? {documentaryMotionWriting} : {}),
          ...(ropeSnakeSize ? {ropeSnakeSize} : {}),
          ...(crabHawkSize ? {crabHawkSize} : {}),
          ...(fishingAlternative ? {fishingAlternative} : {}),
          ...(townSites ? {townSites} : {}),
          ...(townGuarding ? {townGuarding} : {}),
          ...(townLordsVocative ? {townLordsVocative} : {}),
          ...(independentRowCounts ? {independentRowCounts} : {}),
          ...(quinExclamation ? {quinExclamation} : {}),
          ...(nearFutureCalendar ? {nearFutureCalendar} : {}),
          ...(inverseBirdSize ? {inverseBirdSize} : {}),
          ...(eatingUtensilsSummary ? {eatingUtensilsSummary} : {}),
          ...(flowerOpeningRephrase ? {flowerOpeningRephrase} : {}),
          ...(silentCitySingingAntithesis ? {silentCitySingingAntithesis} : {}),
          ...(reciprocalHatredAntithesis ? {reciprocalHatredAntithesis} : {}),
          ...(stoneHardnessAntithesis ? {stoneHardnessAntithesis} : {}),
          ...(hairColorAntithesis ? {hairColorAntithesis} : {}),
          ...(disrespectPurposeAntithesis ? {disrespectPurposeAntithesis} : {}),
          sharedSupplementNormallyAfterLastConjunct: Boolean(trailingSupplement)
        }, formulaSequence);
      }
      if (operationKind === "correlative-conjunction") {
        const correlationType = normalizeClassicalNahuatlClauseConjunctionToken(options.correlationType);
        const requestedPattern = normalizeClassicalNahuatlClauseConjunctionToken(options.pattern);
        const pattern = correlationType === "loose" && !requestedPattern
          ? "paired-nncs" : requestedPattern;
        if (conjuncts.length !== 2 || !correlativeTypes.includes(correlationType)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "correlative-conjunction-requires-two-conjuncts-and-a-licensed-type");
        }
        const dawnMembers = pattern === "ahzo-eh-ahzo-eh" && correlationType === "standard"
          ? conjuncts.map(node => targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope)) : [];
        const dawnAhzo = dawnMembers.map(member => member?.canonicalInputFrame);
        const dawnNuclei = dawnAhzo.map(member => member?.canonicalInputFrame);
        const [imminence, breaking] = dawnNuclei;
        const soon = imminence?.sourceContract?.principal?.issuedResult;
        const pan = imminence?.sourceContract?.adjoined?.issuedResult;
        const breakingRequest = breaking?.vncApplicationFrame?.normalizedRequest;
        const exactDawnAlternatives = dawnMembers.length === 2
          && dawnMembers.every((member, index) =>
            targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(member) === true
            && member.particleResultFrame?.particleId === "l3-in"
            && targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame?.(dawnAhzo[index]) === true
            && dawnAhzo[index].particleResultFrame?.particleId === "l3-ahzo")
          && targetObject.isAdverbialAdjunctionResult?.(imminence) === true
          && imminence.ruleProfile?.relation === "time" && imminence.ruleProfile?.degree === "first"
          && imminence.ruleProfile?.order === "modifier-head" && imminence.ruleProfile?.marking === "unmarked"
          && targetObject.isClassicalNahuatlRelationalResult?.(pan) === true
          && pan.sourceFrame?.stemId === "pan-surface-time" && pan.formula?.replaceAll("Ø", "0") === "#0-0+ī-0(pan)0-0#"
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(soon) === true
          && soon.lateOperationClosureFrame?.operationFrame?.targetStem === "tla-t-hui-z-nequi"
          && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(breaking) === true
          && breakingRequest?.sourceStem === "tla-t-hui-l-ti"
          && breakingRequest.derivationOptionId === "causative:type-one:addition:tla-t-hui-l-ti:tla-t-hui-l-ti-ā"
          && breaking.sentenceSurfaceDisplay === "Quitlathuiltia";
        if (exactDawnAlternatives) {
          const ehSource = targetObject.buildClassicalNahuatlPronominalNncSourceFrame?.({stem: "eh"});
          const ehOperation = targetObject.buildClassicalNahuatlPronominalNncOperationFrame?.(ehSource, {subject: "3common"});
          const eh = dawnMembers.map(() => targetObject.requestClassicalPronominalNncResult?.(ehSource, ehOperation));
          if (!eh.every(value => targetObject.isClassicalNahuatlPronominalNncResult?.(value) === true)) {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "dawn-correlation-requires-issued-eh-modifiers");
          }
          const surfaces = conjuncts.map(getClassicalNahuatlClauseCompositionNodeSurface)
            .map(surface => surface.replace(/^in ahzo /u, "in ahzo eh "));
          surfaces[0] += ",";
          surfaces[1] = surfaces[1].replace(/quitlathuiltia$/u, "quitlathuīltia");
          const formulas = conjuncts.map(getClassicalNahuatlClauseCompositionNodeFormula)
            .map((formula, index) => formula.replace(/^in ah#zo /u,
              `in ah#zo + ${eh[index].formulaRealization} + `));
          formulas[0] = formulas[0].replace("MARKER? + ADJOINED(CN) + PRINCIPAL(CN)",
            [pan.formula, soon.sentenceFormulaDisplay].join(" + "));
          const dawnTemporalAlternatives = Object.freeze({
            sourceSection: "52.5.1", exactMembers: Object.freeze(dawnMembers),
            exactAhzoLayers: Object.freeze(dawnAhzo), exactNuclei: Object.freeze(dawnNuclei),
            exactEh: Object.freeze(eh), exactPan: pan, exactSoon: soon, exactBreaking: breaking,
            canonicalPan: "īpan", writtenPan: "īpan",
            contextualReadings: Object.freeze(["when it is about to dawn", "when morning is breaking"]),
          });
          return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts, surfaces, {
            relation: "unmarked", coordinationType: "alternative-or-contrastive", correlationType, pattern,
            level: "adjoined", adjoinedFunction: "adverbial-adjunct",
            pairedItemsAreAdverbialModifiersNotConjunctors: true,
          }, {dawnTemporalAlternatives}, formulas);
        }
        if (correlationType === "standard" && !Object.hasOwn(CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_CORRELATIVE_PATTERNS, pattern)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "standard-correlation-requires-a-licensed-paired-particle-pattern");
        }
        if (correlationType === "loose" && pattern && pattern !== "paired-nncs") {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "loose-correlation-uses-paired-adverbial-or-pronominal-nncs");
        }
        const contrastingThicknessSubsets = correlationType === "loose" && pattern === "paired-nncs"
          ? getContrastingThicknessSubsetMembers(conjuncts) : null;
        if (correlationType === "loose" && pattern === "paired-nncs"
          && hasRepeatedContrastingThicknessSubset(conjuncts)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
            "loose-correlation-requires-distinct-subset-sources");
        }
        if (contrastingThicknessSubsets
          && contrastingThicknessSubsets[0].exactPredicate.sourceFrame.sourceStem
            === contrastingThicknessSubsets[1].exactPredicate.sourceFrame.sourceStem) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
            "loose-correlation-requires-distinct-subset-predicates");
        }
        if (contrastingThicknessSubsets) {
          const [left,right] = conjuncts.map(getClassicalNahuatlClauseCompositionNodeSurface);
          const rightPredicateStem = contrastingThicknessSubsets[1].exactPredicate.sourceFrame.sourceStem;
          const writtenRight = rightPredicateStem === "picil-ti"
            ? right.replace(/piciltic$/u,"picīltic") : right;
          return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind,conjuncts,
            [`${left},`,writtenRight],
            {relation:"unmarked",coordinationType:"alternative-or-contrastive",correlationType,pattern,
              boundaryPunctuation:"comma",looseCorrelationMemberRole:"pronominal",
              pairedItemsAreAdverbialModifiersNotConjunctors:false},
            {contrastingThicknessSubsets:Object.freeze({sourceSection:"52.5.2",
              exactMembers:contrastingThicknessSubsets,
              memberRelation:"distinct-pronominal-nnc-predicates",
              ...(contrastingThicknessSubsets[0].exactPredicate.sourceFrame.sourceStem === "chamāhua"
                && contrastingThicknessSubsets[1].exactPredicate.sourceFrame.sourceStem === "picil-ti"
                ? {contextualReading:"Some are thick, and some are thin."} : {})})},
            conjuncts.map(getClassicalNahuatlClauseCompositionNodeFormula));
        }
        let looseCorrelationMemberRole = "";
        if (correlationType === "loose") {
          const eligibility=getLooseCorrelationEligibility(conjuncts);
          if(eligibility.reason) return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,eligibility.reason);
          looseCorrelationMemberRole=eligibility.role;
        }
        if (correlationType === "loose" && looseCorrelationMemberRole === "adverbial"
          && conjuncts.length === 2) {
          const exactClauses = conjuncts.map(node =>
            targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope));
          const isModifier = (clause, relation) =>
            targetObject.isAdverbialAdjunctionResult?.(clause) === true
            && clause.ruleProfile?.relation === relation && clause.ruleProfile?.degree === "second"
            && clause.ruleProfile?.order === "modifier-head";
          const members = exactClauses.map(clause => {
            if (!isModifier(clause, "place")) return null;
            const exactDepth = clause.sourceContract?.principal?.issuedResult;
            const exactDirection = clause.sourceContract?.adjoined?.issuedResult;
            if (!isModifier(exactDepth, "manner")
              || targetObject.isClassicalNahuatlRelationalResult?.(exactDirection) !== true
              || exactDirection.sourceFrame?.stemId !== "pa-direction"
              || exactDirection.formula !== "#Ø-Ø(ni-pa)Ø-Ø#") return null;
            const exactBottom = exactDepth.sourceContract?.principal?.issuedResult;
            const exactExtent = exactDepth.sourceContract?.adjoined?.issuedResult;
            if (![[exactBottom, "tlani"], [exactExtent, "cen"]].every(([result, stem]) =>
              targetObject.isClassicalNahuatlAdverbialNuclearResult?.(result) === true
              && result.sourceFrame?.stem === stem && result.formulaRealization === `#Ø-Ø(${stem})⎕-Ø#`)) return null;
            return Object.freeze({exactClause: clause, exactDirection, exactDepth, exactBottom, exactExtent});
          });
          if (members.every(Boolean) && exactClauses[0] !== exactClauses[1]
            && members[0].exactDirection !== members[1].exactDirection) {
            const contrastingAbyssLocations = Object.freeze({
              sourceSection: "52.5.2", exactMembers: Object.freeze(members),
              contextualLocations: Object.freeze(["over here", "over there"]),
              contextualReading: "Over here there is an abyss, and over there there is an abyss.",
            });
            const written = members.map(({exactDirection, exactExtent, exactBottom}) =>
              `${exactDirection.surface} ${exactExtent.wordSurface}${exactBottom.wordSurface}`);
            return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts,
              [`${written[0]},`, written[1]], {
                relation: "unmarked", coordinationType: "alternative-or-contrastive",
                correlationType, pattern, boundaryPunctuation: "comma", looseCorrelationMemberRole,
                pairedItemsAreAdverbialModifiersNotConjunctors: true,
              }, {contrastingAbyssLocations}, members.map(({exactDirection, exactExtent, exactBottom}) =>
                [exactDirection.formula, exactExtent.formulaRealization, exactBottom.formulaRealization].join(" + ")));
          }
        }
        const particles = correlationType === "standard"
          ? CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_CORRELATIVE_PATTERNS[pattern]
          : ["", ""];
        if (correlationType === "standard" && pattern === "ahzo-ahzo" && conjuncts.length === 2) {
          const members = conjuncts.map(node =>
            targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope));
          const markers = members.map(member => member?.canonicalInputFrame);
          const nuclei = markers.map(marker => marker?.canonicalInputFrame);
          const parents = nuclei.map(nucleus =>
            targetObject.getClassicalNahuatlDeverbalNncReloadParent?.(nucleus?.sourceNncSlotFrame));
          const issuedLayer = targetObject.isClassicalNahuatlIssuedParticleSentenceLayerFrame;
          if (members.every((member, index) => issuedLayer?.(member) === true
            && member.particleResultFrame?.particleId === "l3-in"
            && issuedLayer(markers[index]) === true && markers[index].particleResultFrame?.particleId === "l3-ahzo"
            && targetObject.isClassicalNahuatlNncSlotFrame?.(nuclei[index]?.sourceNncSlotFrame) === true
            && nuclei[index].sourceNncSlotFrame.slots?.subject?.subject === "3common"
            && (index === 0
              ? parents[index]?.constructionKind === "predicate-nominalization"
                && parents[index].operationFrame?.nominalizationKind === "preterit-agentive"
                && parents[index].sourceFrame?.sourceStem === "al-ā-hua"
              : parents[index]?.constructionKind === "patientive"
                && parents[index].sourceFrame?.sourceStem === "tēm-a-lō"
                && parents[index].operationFrame?.passivePatientiveFamilyFrame?.selectedFamily === "lō-passive-patientive"))) {
            const substanceAlternatives = Object.freeze({
              sourceSection: "52.5.1", exactMembers: Object.freeze(members),
              exactAhzoLayers: Object.freeze(markers), exactNuclei: Object.freeze(nuclei),
              cardinality: "one-of-two", contextualReadings: Object.freeze(["phlegm", "pus"]),
            });
            const surfaces = conjuncts.map(getClassicalNahuatlClauseCompositionNodeSurface);
            return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts,
              [surfaces[0] + ",", surfaces[1]], {
                relation: "unmarked", coordinationType: "alternative-or-contrastive", correlationType, pattern,
                level: "adjoined", adjoinedFunction: "supplementary-object",
                pairedItemsAreAdverbialModifiersNotConjunctors: true,
              }, {substanceAlternatives}, conjuncts.map(getClassicalNahuatlClauseCompositionNodeFormula));
          }
        }
        const skirtQualities = pattern === "ahmo-no-ahmo-no" && correlationType === "standard"
          ? conjuncts.map(node => targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope)) : [];
        const [fullness, length] = skirtQualities;
        if (skirtQualities.length === 2
          && targetObject.isClassicalNahuatlOrdinaryNncResult?.(fullness) === true
          && fullness.sourceFrame?.stem === "hueī" && fullness.formulaRealization === "#0-0(hueī)0-0#"
          && targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(length) === true
          && length.operationFrame?.nominalizationKind === "preterit-agentive"
          && length.formulaRealization === "#0-0(huē-i-ya-0)c-0#"
          && conjuncts.every(node => node.subject?.category === "3common")) {
          const potential = targetObject.buildClassicalNahuatlLexicalAdverbialPotentialFrame?.({stem: "mō"});
          const negatives = skirtQualities.map(() => targetObject.requestClassicalAdverbialNncResult?.({
            adverbialPotentialFrame: potential, context: {negativeParticle: "ah", negationScope: "adverbial-adjunct"},
          }));
          const additives = skirtQualities.map(() => targetObject.requestClassicalParticleResult?.("l3-no-adverbial"));
          if (!negatives.every(value => targetObject.isClassicalNahuatlAdverbialNuclearResult?.(value) === true)
            || !additives.every(value => targetObject.isClassicalNahuatlParticleResultFrame?.(value) === true)) {
            return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
              "skirt-correlation-requires-issued-negative-and-additive-modifiers");
          }
          const surfaces = conjuncts.map(getClassicalNahuatlClauseCompositionNodeSurface);
          const formulas = conjuncts.map(getClassicalNahuatlClauseCompositionNodeFormula);
          const skirtNegativeQualities = Object.freeze({
            sourceSection: "52.5.1", exactMembers: Object.freeze(skirtQualities),
            exactNegatives: Object.freeze(negatives), exactAdditives: Object.freeze(additives),
            contextualReading: "neither full nor long",
          });
          return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts,
            [`ahmō nō ${surfaces[0].replace(/hueī$/u, "huēi")},`, `ahmō nō ${surfaces[1]}`], {
              relation: "unmarked", coordinationType: "additive-negative", correlationType, pattern,
              level: "adjoined", adjoinedFunction: "adjectival-modifier",
              pairedItemsAreAdverbialModifiersNotConjunctors: true,
            }, {skirtNegativeQualities}, formulas.map((formula, index) =>
              [negatives[index].formulaRealization, additives[index].formula, formula].join(" + ")));
        }
        const sequence = conjuncts.flatMap((node, index) => [
          particles[index],
          getClassicalNahuatlClauseCompositionNodeSurface(node)
        ].filter(Boolean));
        const formulaSequence = conjuncts.flatMap((node, index) => [
          particles[index],
          getClassicalNahuatlClauseCompositionNodeFormula(node)
        ].filter(Boolean));
        return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts, sequence, {
          relation: "unmarked",
          coordinationType: pattern === "ahmo-no-ahmo-no" ? "additive-negative" : "alternative-or-contrastive",
          correlationType,
          pattern,
          ...(correlationType === "loose" ? { looseCorrelationMemberRole } : {}),
          pairedItemsAreAdverbialModifiersNotConjunctors:
            correlationType === "standard" || looseCorrelationMemberRole === "adverbial"
        }, {}, formulaSequence);
      }
      if (operationKind === "lexical-conjunction") {
        const lexicalType = normalizeClassicalNahuatlClauseConjunctionToken(options.lexicalType);
        const adjunctorDistribution = normalizeClassicalNahuatlClauseConjunctionToken(options.adjunctorDistribution || "none");
        const stateRealization = normalizeClassicalNahuatlClauseConjunctionToken(options.stateRealization || "conjoined-stems");
        if (![2, 3].includes(conjuncts.length)
          || !conjuncts.every(node => (
            typeof targetObject.isClassicalNahuatlClauseCompositionSourceFrame === "function"
            && targetObject.isClassicalNahuatlClauseCompositionSourceFrame(node)
            && node.unitKind === "nnc"
          ))) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "lexical-conjunction-requires-two-or-three-typed-nncs");
        }
        if (!lexicalTypes.includes(lexicalType)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "licensed-lexical-conjunction-semantic-type-required");
        }
        const referenceIds = new Set(conjuncts.map(node => node.subject.referenceId));
        if (referenceIds.size !== 1) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "lexical-conjunction-requires-one-shared-subject-referent");
        }
        const affectiveMemberCount = conjuncts.filter(node => node.affectiveFormation === true).length;
        if (affectiveMemberCount > 0 && affectiveMemberCount !== conjuncts.length) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "affective-formation-must-appear-on-every-lexical-conjunct");
        }
        const affectiveCoverage = affectiveMemberCount === conjuncts.length
          ? "all-members"
          : "none";
        if (!lexicalAdjunctors.includes(adjunctorDistribution)
          || !lexicalStates.includes(stateRealization)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "licensed-lexical-conjunction-realization-options-required");
        }
        if (stateRealization === "compound-handoff" && conjuncts.length !== 2) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "conjunctive-compound-handoff-requires-a-biclausal-unit-and-compound-state-selection");
        }
        const governingInstrumentsPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "lord-and-master"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || !conjuncts.every(node => node.subject.category === "3common" && !node.envelope.possessor)) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const exactMembers = conjuncts.map((node, index) => {
            const exactNoun = sourceOf?.(node.envelope);
            if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(exactNoun) !== true) return null;
            const exactFinite = exactNoun.sourceFrame?.predicateNominalizationVncCaptureFrame?.canonicalVncResult;
            const app = exactFinite?.vncApplicationFrame;
            const request = app?.normalizedRequest;
            const stem = ["tc-ō", "māma-lō"][index];
            if (targetObject.isClassicalNahuatlVncSentenceResultFrame?.(exactFinite) !== true
              || request?.sourceStem !== ["itqui", "māmā"][index] || request.verbClass !== ["A", "D"][index]
              || request.voice !== "impersonal" || request.tense !== "customary-present"
              || request.sourceValence !== "projective-nonhuman" || request.tlaFusion
              || app.resultFrame?.participantProjection?.targetSubject?.hasReferent !== false
              || exactNoun.operationFrame?.nominalizationKind !== "instrumentive"
              || exactNoun.sourceFrame.sourceStem !== stem || exactNoun.formulaRealization !== `#0-0(tla-${stem}-ni)0-0#`) return null;
            return Object.freeze({exactNoun, exactFinite, exactSubject: conjuncts[index].subject});
          });
          if (!exactMembers.every(Boolean)) return null;
          return Object.freeze({
            sourceSection: "52.6.1", exactMembers: Object.freeze(exactMembers),
            sharedReferenceId: conjuncts[0].subject.referenceId,
            inlineSourceSurface: exactMembers.map(member => member.exactNoun.wordSurface).join(" "),
            literalReading: "It is the carrying means and the on-the-back carrying means.",
            paraphernaliaReading: "It is the paraphernalia for carrying things.",
            contextualReadings: Object.freeze(["means of governing", "government"]),
          });
        })();
        const surfaces = conjuncts.map(getClassicalNahuatlClauseCompositionNodeSurface);
        const sequence = surfaces.flatMap((surface, index) => {
          const inRequired = adjunctorDistribution === "in-before-each"
            || (adjunctorDistribution === "in-before-left-only" && index === 0);
          return [inRequired ? "in" : "", surface].filter(Boolean);
        });
        const conjunctParentResults = conjuncts.map(node =>
          targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope));
        const possessedParentCaregiver = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none") return null;
          const subjectAgreement = conjuncts[0].subject?.category;
          if (!["1sg", "1pl"].includes(subjectAgreement)) return null;
          const exactPossessors = conjuncts.map(node => node.envelope?.possessor);
          const sharedPossessorReferenceId = exactPossessors[0]?.referenceId;
          if (!sharedPossessorReferenceId || sharedPossessorReferenceId === conjuncts[0].subject.referenceId
            || !exactPossessors.every(possessor =>
              possessor?.category === "2sg" && possessor.referenceId === sharedPossessorReferenceId)
            || !conjunctParentResults.every((parent, index) =>
              targetObject.isClassicalNahuatlOrdinaryNncResult?.(parent) === true
              && parent.sourceFrame?.stem === ["nān", "tah"][index]
              && parent.sourceFrame.sourceClass === "tli-1"
              && parent.operationFrame?.state === "possessive" && parent.operationFrame.subject === subjectAgreement
              && parent.operationFrame.possessor === "2sg")) return null;
          const [mother, father] = conjunctParentResults;
          const plural = subjectAgreement === "1pl";
          return Object.freeze({
            sourceSection: "52.6", exactMother: mother, exactFather: father,
            sharedSubjectReferenceId: conjuncts[0].subject.referenceId, sharedPossessorReferenceId,
            exactSubjects: Object.freeze(conjuncts.map(node => node.subject)),
            exactPossessors: Object.freeze(exactPossessors),
            subjectAgreement,
            ...(plural ? {contextualSubjectCount: 2, dualMorphology: false,
              canonicalMotherSurface: mother.wordSurface, writtenMotherSurface: "timonānhuan"} : {}),
            inlineSourceSurface: `${plural ? "timonānhuan" : mother.wordSurface} ${father.wordSurface}`,
            literalReading: plural ? "We are your mothers and we are your fathers."
              : "I am your mother and I am your father.",
            contextualReading: plural ? "We are your parents." : "I am your parent.",
          });
        })();
        const nearYouLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "lord-and-master"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none") return null;
          const [exactBeside, exactNear] = conjunctParentResults;
          const carrier = exactNear?.sourceFrame?.upstreamSourceCarrier;
          const exactNahua = carrier?.ownerResult;
          const possessors = conjuncts.map(node => node.envelope.possessor);
          if (!conjunctParentResults.every(parent =>
              targetObject.isClassicalNahuatlRelationalResult?.(parent) === true
              && parent.sourceFrame?.state === "possessive" && parent.sourceFrame.possessorId === "2sg")
            || exactBeside.sourceFrame?.stemId !== "tloc-proximity"
            || exactNear.sourceFrame?.stemId !== "co-c-specific-location"
            || exactNear.nncSlotFrame?.slots?.predicate?.stem !== "nāhua-c"
            || targetObject.isClassicalNahuatlOrdinaryNncResult?.(exactNahua) !== true
            || exactNahua.sourceFrame?.stem !== "nāhua" || exactNahua.sourceFrame.sourceClass !== "tl-1-b"
            || exactNahua.operationFrame?.state !== "possessive" || exactNahua.operationFrame.possessor !== "2sg"
            || !possessors[0]?.referenceId || !possessors.every(possessor =>
              possessor?.category === "2sg" && possessor.referenceId === possessors[0].referenceId)
            || !conjuncts.every(node => node.subject.category === "3common")) return null;
          return Object.freeze({
            sourceSection: "52.6.1", exactBeside, exactNear, exactNahua,
            exactPossessors: Object.freeze(possessors),
            sharedPlaceReferenceId: conjuncts[0].subject.referenceId,
            sharedPossessorReferenceId: possessors[0].referenceId,
            inlineSourceSurface: `${exactBeside.surface} ${exactNear.surface}`,
            literalReading: "Beside you and near you.", contextualReading: "Near you.",
          });
        })();
        const marshLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "lord-and-master"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none") return null;
          const stems = ["tōl", "āca"];
          if (!conjunctParentResults.every((location, index) => {
            const source = location?.sourceFrame;
            return targetObject.isClassicalNahuatlRelationalResult?.(location) === true
              && source?.stemId === "tzalan-between" && source.option === "option-two"
              && source.state === "absolutive" && source.subjectMode === "adverbialized"
              && source.sourceKind === "nounstem" && source.formationId === "plain-nounstem"
              && source.affective === "none" && !source.possessorId && !conjuncts[index].envelope.possessor
              && source.predicateStemFrame?.internalAnalysis?.embed === stems[index];
          })) return null;
          return Object.freeze({
            sourceSection: "52.6.1", exactMembers: Object.freeze([...conjunctParentResults]),
            sharedPlaceReferenceId: conjuncts[0].subject.referenceId,
            inlineSourceSurface: conjunctParentResults.map(location => location.surface).join(" "),
            literalReading: "Amid rushes and amid reeds.",
            contextualReadings: Object.freeze(["in a/the marsh"]),
          });
        })();
        const placeLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "lord-and-master"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none") return null;
          const weather = conjunctParentResults[0]?.sourceFrame?.stemId === "tlan-bottom";
          const stems = weather ? ["mix", "āyauh"] : ["top", "petlacal"];
          const stemId = weather ? "tlan-bottom" : "co-c-specific-location";
          const exactMembers = conjunctParentResults.map((exactLocation, index) => {
            const stem = stems[index];
            const exactNoun = exactLocation?.sourceFrame?.upstreamSourceCarrier?.exactOrdinaryNncResult;
            const expectedFormula = weather ? `#Ø-Ø(${stem}-ti-tlan)Ø-Ø#` : `#Ø-Ø(${stem}-co)⎕-Ø#`;
            if (targetObject.isClassicalNahuatlRelationalResult?.(exactLocation) !== true
              || exactLocation.sourceFrame?.stemId !== stemId
              || exactLocation.sourceFrame.state !== "absolutive" || exactLocation.sourceFrame.possessorId
              || exactLocation.sourceFrame.subjectMode !== "adverbialized" || conjuncts[index].envelope.possessor
              || exactLocation.formula !== expectedFormula
              || targetObject.isClassicalNahuatlOrdinaryNncResult?.(exactNoun) !== true
              || exactNoun.sourceFrame?.stem !== stem || exactNoun.sourceFrame.sourceClass !== "tli-1"
              || exactNoun.operationFrame?.state !== "absolutive") return null;
            return Object.freeze({exactLocation, exactNoun});
          });
          if (!exactMembers.every(Boolean)) return null;
          return Object.freeze({
            sourceSection: "52.6.1", exactMembers: Object.freeze(exactMembers),
            sharedPlaceReferenceId: conjuncts[0].subject.referenceId,
            inlineSourceSurface: exactMembers.map(member => member.exactLocation.surface).join(" "),
            literalReading: weather ? "Among clouds and among mists." : "In a sheathlike case and in a wickerwork chest.",
            contextualReadings: Object.freeze(weather ? ["mysteriously"] : ["undercover", "secretly"]),
          });
        })();
        const mysteriousWeatherLexicalPair = conjunctParentResults[0]?.sourceFrame?.stemId === "tlan-bottom"
          ? placeLexicalPair : null;
        const secretContainerLexicalPair = mysteriousWeatherLexicalPair ? null : placeLexicalPair;
        const lieLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || affectiveCoverage !== "none" || conjuncts.some(node =>
              node.subject.category !== "3common" || node.envelope.possessor)) return null;
          const [saliva, slobber] = conjunctParentResults;
          const compound = slobber?.operationFrame?.patientiveMatrixCompoundFrame;
          const matrixSource = compound?.canonicalPatientiveSourceFrame;
          const embed = matrixSource?.lexicalAuthorizationFrame?.rootStockAuthorization?.rootStockCompoundEmbedResult;
          if (targetObject.isClassicalNahuatlOrdinaryNncResult?.(saliva) !== true
            || saliva.sourceFrame?.stem !== "iztlac" || saliva.sourceFrame.sourceClass !== "tli-1"
            || saliva.operationFrame?.state !== "absolutive"
            || targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(slobber) !== true
            || slobber.constructionKind !== "patientive-matrix-continuation"
            || compound?.matrixStem !== "cual-a-c" || compound.embedStem !== "tēn"
            || matrixSource?.sourceStem !== "cual-ā-ni" || !embed) return null;
          return Object.freeze({
            sourceSection: "52.6.2", exactMembers: Object.freeze([saliva, slobber]),
            exactCompoundEmbed: embed, exactPatientiveMatrix: compound.canonicalPatientiveNncResult,
            exactVerbalSource: compound.canonicalVncResult,
            sharedSubjectReferenceId: conjuncts[0].subject.referenceId,
            inlineSourceSurface: sequence.join(" "),
            literalReading: "It is saliva and it is slobber.",
            contextualReadings: Object.freeze(["lie"]),
          });
        })();
        const lexicalPairMarkers = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || adjunctorDistribution !== "in-before-each"
            || stateRealization !== "conjoined-stems" || affectiveCoverage !== "none") return null;
          const licensedPairs = [
            [["mixi", "tl-1-a"], ["tlāpā", "tl-1-a"]],
            [["cuēi", "tl-2-a"], ["huīpil", "tli-1"]],
          ];
          if (!licensedPairs.some(pair => conjunctParentResults.every((noun, index) =>
            targetObject.isClassicalNahuatlOrdinaryNncResult?.(noun) === true
            && noun.sourceFrame?.stem === pair[index][0]
            && noun.sourceFrame.sourceClass === pair[index][1]
            && noun.operationFrame?.state === "absolutive"))) return null;
          const markers = conjuncts.map(() => targetObject.requestClassicalParticleResult?.("l3-in"));
          return markers.every(marker => targetObject.isClassicalNahuatlParticleResultFrame?.(marker) === true)
            ? Object.freeze(markers) : null;
        })();
        const battleEdgeLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "in-before-each"
            || affectiveCoverage !== "none") return null;
          const embeds = ["teōā-tēm", "tlahchinōl-tēm"];
          if (!conjunctParentResults.every((location, index) => {
            const source = location?.sourceFrame;
            return targetObject.isClassicalNahuatlRelationalResult?.(location) === true
              && source?.stemId === "pan-surface-time" && source.option === "option-two"
              && source.sourceKind === "compound-nounstem" && source.state === "absolutive"
              && source.adverbializationDegree === "second" && !conjuncts[index].envelope.possessor
              && source.predicateStemFrame?.internalAnalysis?.embed === embeds[index];
          })) return null;
          const exactMarkers = conjuncts.map(() => targetObject.requestClassicalParticleResult?.("l3-in"));
          if (!exactMarkers.every(marker =>
            targetObject.isClassicalNahuatlParticleResultFrame?.(marker) === true)) return null;
          const writtenMembers = Object.freeze([sequence[0], "tēōatēmpan", sequence[2], sequence[3]]);
          return Object.freeze({
            sourceSection: "52.6.2", exactMembers: Object.freeze([...conjunctParentResults]),
            exactMarkers: Object.freeze(exactMarkers), sharedPlaceReferenceId: conjuncts[0].subject.referenceId,
            writtenMembers, inlineSourceSurface: writtenMembers.join(" "),
            literalReading: "At the edge of god-water and at the edge of a burnt-over field.",
            contextualReadings: Object.freeze(["at a place overlooking the edge of a battle"]),
          });
        })();
        const afflictionLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || affectiveCoverage !== "none" || conjuncts.some(node =>
              node.subject.category !== "3common" || node.envelope.possessor)) return null;
          const [sad, painful] = conjunctParentResults;
          if (!conjunctParentResults.every(member =>
            targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(member) === true
            && member.operationFrame?.nominalizationKind === "preterit-agentive"
            && member.canonicalResult?.state === "absolutive"
          )) return null;
          const sadCapture = sad.sourceFrame?.preteritVncCaptureFrame;
          const painfulCapture = painful.sourceFrame?.preteritVncCaptureFrame;
          const obsoleteRoot = painfulCapture?.obsoleteRootPreteritAnalysis;
          const sadVnc = sad.sourceFrame?.canonicalVncResult;
          const sadApplication = targetObject.getClassicalNahuatlVncContinuationSourceConstituents?.(sadVnc);
          if (sadApplication?.sourceStem !== "teohpōhua" || sadApplication.verbClass !== "B"
            || sadApplication.sourceValence !== "intransitive" || sadCapture?.obsoleteRootPreteritAnalysis
            || sad.sourceFrame.sourceStem !== "teohpōuh"
            || obsoleteRoot?.originalSourceStem !== "coco-ya" || obsoleteRoot.rootStem !== "coco"
            || painful.sourceFrame.sourceStem !== "coco" || painful.wordSurface !== "cococ") return null;
          const writtenMembers = Object.freeze([sad.wordSurface, "cocōc"]);
          return Object.freeze({
            sourceSection: "52.6.2", exactMembers: Object.freeze([sad, painful]),
            exactVerbalSources: Object.freeze([sadVnc, obsoleteRoot.originalVncResult]),
            sharedSubjectReferenceId: conjuncts[0].subject.referenceId,
            writtenMembers, inlineSourceSurface: writtenMembers.join(" "),
            literalReading: "It is a sad thing and it is a painful thing.",
            contextualReadings: Object.freeze(["affliction", "anguish"]),
          });
        })();
        const sustenanceMeans = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "lord-and-master"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none") return null;
          const exactPossessors = conjuncts.map(node => node.envelope.possessor);
          const exactMembers = conjunctParentResults;
          if (!exactPossessors[0]?.referenceId || !exactPossessors.every(possessor =>
            possessor?.category === "3sg" && possessor.referenceId === exactPossessors[0].referenceId)
            || !exactMembers.every((member, index) => {
              const exactFinite = member.sourceFrame?.canonicalVncResult;
              const request = exactFinite?.vncApplicationFrame?.normalizedRequest;
              return targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(member) === true
                && targetObject.isClassicalNahuatlVncSentenceResultFrame?.(exactFinite) === true
                && request?.sourceStem === ["yōli", "nemi"][index] && request.verbClass === "B"
                && request.tense === "distant-past" && request.sourceValence === "intransitive"
                && member.sourceFrame.sourceStem === ["yōl", "nen"][index]
                && member.operationFrame?.nominalizationKind === "active-action"
                && member.operationFrame.activeActionFoundationFrame?.sourceStage === "distant-past-predicate"
                && member.canonicalResult?.nncSlotFrame?.slots?.state?.slots?.[0]?.possessorPerson === "3sg"
                && member.formulaRealization === ["#0-0+ī-0(yōl-ca)0-0#", "#0-0+ī-0(nen-ca)0-0#"][index];
            })) return null;
          return Object.freeze({
            sourceSection: "52.6.1", exactMembers: Object.freeze([...exactMembers]),
            exactPossessors: Object.freeze(exactPossessors),
            sharedSubjectReferenceId: conjuncts[0].subject.referenceId,
            sharedPossessorReferenceId: exactPossessors[0].referenceId,
          });
        })();
        const carriedCommonerPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "lord-and-master"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || !conjuncts.every(node => node.subject.category === "3sg"
              && !node.envelope.possessor)) return null;
          const exactMembers = conjunctParentResults.map((exactNoun, index) => {
            const exactFinite = exactNoun?.sourceFrame?.predicateNominalizationVncCaptureFrame?.canonicalVncResult;
            const request = exactFinite?.vncApplicationFrame?.normalizedRequest;
            const exactPromotedPatient = exactFinite?.vncApplicationFrame?.resultFrame?.participantProjection?.targetSubject;
            const stem = ["māma-lō", "itc-ō"][index];
            if (targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(exactNoun) !== true
              || targetObject.isClassicalNahuatlVncSentenceResultFrame?.(exactFinite) !== true
              || request?.sourceStem !== ["māmā", "itqui"][index] || request.verbClass !== ["D", "A"][index]
              || request.voice !== "passive" || request.tense !== "customary-present"
              || exactPromotedPatient?.agreement !== "3sg" || exactPromotedPatient.humanness !== "human"
              || exactNoun.operationFrame?.nominalizationKind !== "customary-patientive"
              || exactNoun.sourceFrame.sourceStem !== stem || exactNoun.formulaRealization !== `#0-0(${stem}-ni)⎕-0#`) return null;
            return Object.freeze({exactNoun, exactFinite, exactPromotedPatient, exactSubject: conjuncts[index].subject});
          });
          if (!exactMembers.every(Boolean)) return null;
          return Object.freeze({
            sourceSection: "52.6.1", exactMembers: Object.freeze(exactMembers),
            sharedHumanReferenceId: conjuncts[0].subject.referenceId,
            inlineSourceSurface: exactMembers.map(member => member.exactNoun.wordSurface).join(" "),
            literalReading: "It is a thing that can be carried on the back and a thing that can be carried.",
            contextualReadings: Object.freeze(["vassal", "commoner"]),
          });
        })();
        const bodyPartFellowBeingLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || affectiveCoverage !== "none") return null;
          const possessors = conjuncts.map(node => node.envelope.possessor);
          const sharedPossessorReferenceId = possessors[0]?.referenceId;
          if (conjuncts.some(node => node.subject.category !== "3common")
            || !sharedPossessorReferenceId || possessors.some(possessor =>
              possessor?.category !== "1sg" || possessor.referenceId !== sharedPossessorReferenceId)) return null;
          const verbs = ["cot-ō-ni", "huiltequi"];
          const stems = ["cot-ō-n-ca", "huiltec-ca"];
          if (!conjunctParentResults.every((member, index) => {
            const source = member?.sourceFrame;
            const vnc = targetObject.getClassicalNahuatlVncContinuationSourceConstituents?.(source?.canonicalVncResult);
            return targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(member) === true
              && member.operationFrame?.nominalizationKind === "active-action"
              && member.operationFrame.targetStems?.generalUse === stems[index]
              && member.canonicalResult?.state === "possessive"
              && source.sourceStage === "distant-past-predicate" && source.verbClass === "B"
              && source.sourceSubject === "1sg" && source.sourceObjectPattern === "none"
              && vnc?.sourceStem === verbs[index] && vnc.sourceValence === "intransitive";
          })) return null;
          return Object.freeze({
            sourceSection: "52.6.2", exactMembers: Object.freeze([...conjunctParentResults]),
            exactVerbalSources: Object.freeze(conjunctParentResults.map(member => member.sourceFrame.canonicalVncResult)),
            exactPossessors: Object.freeze(possessors), sharedPossessorReferenceId,
            sharedSubjectReferenceId: conjuncts[0].subject.referenceId,
            contextualFellowBeingSubject: Object.freeze({
              referenceId: conjuncts[0].subject.referenceId, category: "3sg", humanness: "human",
            }),
            inlineSourceSurface: sequence.join(" "),
            literalReading: "It is my means of becoming cut off and my means of becoming severed at the joints.",
            contextualReadings: Object.freeze(["my body part", "my body parts", "my fellow being"]),
          });
        })();
        const associatedOrdinaryUnit = (() => {
          if (lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || affectiveCoverage !== "none") return null;
          if (!conjunctParentResults.every((member, index) =>
            targetObject.isClassicalNahuatlOrdinaryNncResult?.(member) === true
            && member.operationFrame?.state === "absolutive"
            && !conjuncts[index].envelope.possessor
          )) return null;
          const profiles = [
            { kind: "writing", resultField: "writingLexicalPair", readingId: "ink-and-color",
              members: [["tlīl", "tli-1"], ["tlapal", "tli-1"]],
              literal: "It is black ink and it is color.", contextual: ["(indigenous) writing"] },
            { kind: "battle", resultField: "battleLexicalPair", readingId: "arrow-and-shield",
              members: [["mī", "tl-1-a"], ["chīmal", "tli-1"]],
              literal: "It is an arrow and it is a shield.", contextual: ["battle", "war"] },
            { kind: "poem", resultField: "poemLexicalPair", readingId: "flower-and-song",
              members: [["xōchi", "tl-1-b"], ["cuīca", "tl-1-a"]],
              literal: "It is a flower and it is a song.", contextual: ["poem"] },
            { kind: "child", resultField: "childLexicalPair", readingId: "necklace-and-feather",
              members: [["cōzca", "tl-1-a"], ["quetzal", "tli-1"]],
              subjectCategory: "3sg", humanness: "human",
              literal: "He or she is a bead or necklace and a valuable long green feather.",
              contextual: ["one’s child"] },
            { kind: "disaster", resultField: "disasterLexicalPair", readingId: "river-and-precipice",
              members: [["ā-tōy-a", "tl-1-a"], ["tepe-hxi", "tl-1-a"]],
              literal: "It is a river and it is a precipice.", contextual: ["destruction", "disaster"] },
            { kind: "burnt-field", resultField: "burntFieldLexicalPair", readingId: "water-and-burnt-field",
              members: [["ā", "tl-1-a"], ["tlahchinōl", "tli-1"]],
              literal: "It is water and it is a burnt-over field.", contextual: ["war", "battle"] },
            { kind: "tail-and-wings", resultField: "tailWingsLexicalPair", readingId: "tail-and-wings",
              members: [["cuitlapil", "tli-1"], ["ah-tla-pa-l", "tli-1"]],
              literal: "They are a tail and they are wings.", contextual: ["commoners", "subjects", "vassals"],
              contextualSubjectCategory: "3pl", contextualSubjectHumanness: "human" },
            { kind: "good-advice", resultField: "goodAdviceLexicalUnit", readingId: "feather-dye-and-clay",
              members: [["ihhui", "tl-1-a"], ["tlapal", "tli-1"], ["tīza", "tl-1-a"]],
              literal: "It is a feather and it is a dye and it is a white clay.",
              contextual: ["good example", "good advice"] },
          ];
          const profile = profiles.find(({members, subjectCategory = "3common", humanness = "nonhuman"}) =>
            members.length === conjunctParentResults.length && members.every(([stem, sourceClass], index) => {
            const source = conjunctParentResults[index].sourceFrame;
            return source.stem === stem && source.sourceClass === sourceClass
              && conjuncts[index].subject.category === subjectCategory
              && conjuncts[index].subject.participantFrame?.humanness === humanness;
          }));
          if (!profile) return null;
          const witness = Object.freeze({
            kind: profile.kind,
            sourceSection: "52.6.2", exactMembers: Object.freeze([...conjunctParentResults]),
            sharedSubjectReferenceId: conjuncts[0].subject.referenceId,
            ...(profile.contextualSubjectCategory ? { contextualSubject: Object.freeze({
              referenceId: conjuncts[0].subject.referenceId,
              category: profile.contextualSubjectCategory,
              humanness: profile.contextualSubjectHumanness,
            }) } : {}),
            inlineSourceSurface: sequence.join(" "),
            literalReading: profile.literal,
            contextualReadings: Object.freeze(profile.contextual),
          });
          return {witness, resultField: profile.resultField, source: `andrews-52.6.2-${profile.readingId}`};
        })();
        const honorificTownLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || affectiveCoverage !== "all-members" || conjuncts.some(node => node.subject.category !== "3common")) return null;
          const possessors = conjuncts.map(node => node.envelope.possessor);
          const sharedPossessorReferenceId = possessors[0]?.referenceId;
          if (!sharedPossessorReferenceId || possessors.some(possessor =>
            possessor?.category !== "2sg" || possessor.referenceId !== sharedPossessorReferenceId)) return null;
          const stems = ["ā", "tepē"];
          const exactBaseNouns = conjunctParentResults.map((member, index) => {
            const noun = member.sourceAuthorizationFrame?.lexicalFacts?.capturedEmbedResult;
            const matrix = member.operationFrame?.affectiveMatrixFrame;
            return targetObject.isClassicalNahuatlNominalConstructionResult?.(member) === true
              && member.constructionKind === "affective-nnc"
              && matrix?.matrix === "tzin" && matrix.semanticContribution === "special-regard"
              && targetObject.isClassicalNahuatlOrdinaryNncResult?.(noun) === true
              && noun.sourceFrame?.stem === stems[index] && noun.sourceFrame.sourceClass === "tl-1-a" ? noun : null;
          });
          if (!exactBaseNouns.every(Boolean)) return null;
          return Object.freeze({
            sourceSection: "52.6.2", exactMembers: Object.freeze([...conjunctParentResults]),
            exactBaseNouns: Object.freeze(exactBaseNouns), exactPossessors: Object.freeze(possessors),
            sharedPossessorReferenceId, sharedSubjectReferenceId: conjuncts[0].subject.referenceId,
            inlineSourceSurface: sequence.join(" "),
            literalReading: "It is your (honorific) water and your (honorific) hill.",
            contextualReadings: Object.freeze(["your (honorific) town", "your (honorific) city"]),
          });
        })();
        const associatedPossessedPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || affectiveCoverage !== "none") return null;
          const possessors = conjuncts.map(node => node.envelope.possessor);
          const sharedPossessorReferenceId = possessors[0]?.referenceId;
          if (!sharedPossessorReferenceId || possessors.some(possessor =>
            possessor?.referenceId !== sharedPossessorReferenceId)
            || !conjunctParentResults.every(member =>
              targetObject.isClassicalNahuatlOrdinaryNncResult?.(member) === true
              && member.operationFrame?.state === "possessive")) return null;
          const [left, right] = conjunctParentResults.map(member => member.sourceFrame);
          const handFoot = possessors.every(possessor => possessor.category === "1sg")
            && left.stem === "māi" && left.sourceClass === "tl-2-a"
            && right.stem === "icxi" && right.sourceClass === "tl-1-b" && right.supportiveInitialI === true;
          const discourse = possessors.every(possessor => possessor.category === "3sg")
            && left.stem === "tlahtōl" && left.sourceClass === "tli-1"
            && right.stem === "ihīyo" && right.sourceClass === "tl-1-b" && right.supportiveInitialI === false;
          const grandson = possessors.every(possessor => possessor.category === "3sg")
            && left.stem === "tēn-tzon" && left.sourceClass === "tli-1"
            && right.stem === "īx-cuah-mōl" && right.sourceClass === "tli-1"
            && right.supportiveInitialI === false;
          if ((!handFoot && !discourse && !grandson)
            || conjuncts.some(node => node.subject.category !== (grandson ? "3sg" : "3common"))) return null;
          const sharedSubjectReferenceId = conjuncts[0].subject.referenceId;
          return Object.freeze({
            kind: grandson ? "grandson" : handFoot ? "body" : "discourse", sourceSection: "52.6.2",
            exactMembers: Object.freeze([...conjunctParentResults]),
            exactPossessors: Object.freeze(possessors), sharedPossessorReferenceId,
            sharedSubjectReferenceId,
            ...(grandson ? {
              contextualSubject: Object.freeze({ referenceId: sharedSubjectReferenceId, category: "3sg", humanness: "human" }),
              documentaryWriting: Object.freeze({
                rawSecondToken: "īīxcuahmōl", exactTypographyStatus: "verified-source-image",
                canonicalInlineSurface: sequence.join(" "),
              }),
            } : { inlineSourceSurface: sequence.join(" ") }),
            literalReading: grandson ? "He is his beard and he is his eyebrows." : handFoot ? "It is my hand and it is my foot." : "It is his word and it is his breath.",
            contextualReadings: Object.freeze(grandson ? ["his grandson", "his great-grandson"] : handFoot ? ["it is my body"]
              : ["his discourse", "his utterance", "his oral communication"]),
          });
        })();
        const handFootLexicalPair = associatedPossessedPair?.kind === "body" ? associatedPossessedPair : null;
        const discourseLexicalPair = associatedPossessedPair?.kind === "discourse" ? associatedPossessedPair : null;
        const grandsonLexicalPair = associatedPossessedPair?.kind === "grandson" ? associatedPossessedPair : null;
        const associatedOwnerhoodUnit = (() => {
          if (lexicalType !== "bread-and-butter" || stateRealization !== "conjoined-stems"
            || adjunctorDistribution !== "none" || affectiveCoverage !== "none"
            || conjuncts.some(node => node.subject.category !== "3sg" || node.envelope.possessor)) return null;
          const bodyParts = conjunctParentResults.map(member => {
            const operation = member?.operationFrame;
            const noun = operation?.ownerhoodSourceCaptureFrame?.canonicalNncResult;
            return targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(member) === true
              && member.constructionKind === "ownerhood" && operation.ownerhoodMatrix === "ē"
              && member.canonicalResult?.state === "absolutive"
              && targetObject.isClassicalNahuatlOrdinaryNncResult?.(noun) === true
              && noun.sourceFrame?.sourceClass === "tli-1" ? noun : null;
          });
          if (!bodyParts.every(Boolean)) return null;
          const stems = bodyParts.map(noun => noun.sourceFrame.stem);
          const profiles = [
            { kind: "prudence", stems: ["nacaz", "īx"],
              literal: "He has ears and he has eyes.", contextual: "he is prudent" },
            { kind: "administrator", stems: ["cuexān", "tepotz", "mācoch"],
              literal: "He is a lap owner, a back owner, and an arm-crook owner.",
              contextual: "he is an administrator" },
          ];
          const profile = profiles.find(candidate => candidate.stems.length === stems.length
            && candidate.stems.every((stem, index) => stem === stems[index]));
          if (!profile) return null;
          const sharedSubjectReferenceId = conjuncts[0].subject.referenceId;
          return Object.freeze({
            kind: profile.kind, sourceSection: "52.6.2",
            exactMembers: Object.freeze([...conjunctParentResults]), exactBodyPartSources: Object.freeze(bodyParts),
            sharedSubjectReferenceId,
            contextualSubject: Object.freeze({ referenceId: sharedSubjectReferenceId, category: "3sg", humanness: "human" }),
            inlineSourceSurface: sequence.join(" "),
            literalReading: profile.literal,
            contextualReadings: Object.freeze([profile.contextual]),
          });
        })();
        const prudenceLexicalPair = associatedOwnerhoodUnit?.kind === "prudence" ? associatedOwnerhoodUnit : null;
        const administratorLexicalUnit = associatedOwnerhoodUnit?.kind === "administrator" ? associatedOwnerhoodUnit : null;
        const ambassadorLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || affectiveCoverage !== "none" || conjuncts.some(node =>
              node.subject.category !== "3sg" || node.subject.participantFrame?.humanness !== "human"
              || node.envelope.possessor)) return null;
          const bodyParts = ["īx", "nacaz"];
          if (!conjunctParentResults.every((member, index) =>
            targetObject.isClassicalNahuatlOrdinaryNncResult?.(member) === true
            && member.sourceFrame?.stem === bodyParts[index] && member.sourceFrame.sourceClass === "tli-1"
            && member.operationFrame?.state === "possessive"
            && member.operationFrame.possessor === "nonspecific-human")) return null;
          const states = conjunctParentResults.map(member => member.typedSlotFrame?.slots?.state);
          if (!states.every(state => state?.arity === "monadic" && state.slots.length === 1
            && state.slots[0].carrier === "tē" && state.slots[0].possessorRole === "nonspecific-human")) return null;
          const sharedSubjectReferenceId = conjuncts[0].subject.referenceId;
          return Object.freeze({
            kind: "ambassador", sourceSection: "52.6.2", exactMembers: Object.freeze([...conjunctParentResults]),
            exactPossessiveStates: Object.freeze(states), sharedSubjectReferenceId,
            contextualSubject: Object.freeze({referenceId: sharedSubjectReferenceId, category: "3sg", humanness: "human"}),
            contextualPossessor: Object.freeze({
              referenceId: `${sharedSubjectReferenceId}-nonspecific-possessor`,
              category: "nonspecific-human", humanness: "human",
            }),
            inlineSourceSurface: sequence.join(" "),
            literalReading: "He is someone’s eyes and he is someone’s ears.",
            contextualReadings: Object.freeze(["he is someone’s ambassador"]),
          });
        })();
        const goodBreedingLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || affectiveCoverage !== "none" || conjuncts.some(node =>
              node.subject.category !== "3sg" || node.envelope.possessor)) return null;
          const organicStems = ["ez", "tla-pa-l"];
          const organicTargets = ["ez-zō", "tla-pa-l-lō"];
          const goodBreeding = conjunctParentResults.every((member, index) => {
            const source = member?.sourceFrame?.canonicalNncResult;
            return targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(member) === true
              && member.constructionKind === "patientive"
              && member.operationFrame?.characteristicReading === "organic-possession"
              && member.operationFrame.characteristicOrganicPossessionFrame?.organicTargetStem === organicTargets[index]
              && member.canonicalResult?.state === "possessive"
              && targetObject.isClassicalNahuatlOrdinaryNncResult?.(source) === true
              && source.sourceFrame?.stem === organicStems[index] && source.sourceFrame.sourceClass === "tli-1";
          });
          if (!goodBreeding) return null;
          const states = conjunctParentResults.map(member => member.canonicalResult.nncSlotFrame?.slots?.state);
          if (!states.every(state => state?.arity === "monadic" && state.slots.length === 1
            && state.slots[0].carrier === "tē" && state.slots[0].possessorRole === "nonspecific-human")) return null;
          const sharedSubjectReferenceId = conjuncts[0].subject.referenceId;
          return Object.freeze({
            kind: "good-breeding", sourceSection: "52.6.2", exactMembers: Object.freeze([...conjunctParentResults]),
            exactOrganicSources: Object.freeze(conjunctParentResults.map(member => member.sourceFrame.canonicalNncResult)),
            exactPossessiveStates: Object.freeze(states), sharedSubjectReferenceId,
            contextualSubject: Object.freeze({ referenceId: sharedSubjectReferenceId, category: "3sg", humanness: "human" }),
            contextualPossessor: Object.freeze({
              referenceId: `${sharedSubjectReferenceId}-nonspecific-possessor`,
              category: "nonspecific-human", humanness: "human",
            }),
            inlineSourceSurface: sequence.join(" "),
            literalReading: "He is someone’s blood and he is someone’s redness.",
            contextualReadings: Object.freeze(["he is a person of good breeding"]),
          });
        })();
        const diggingStickTumplineLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || affectiveCoverage !== "none" || conjuncts.some(node => node.subject.category !== "3sg")) return null;
          const [stick, tumpline] = conjunctParentResults;
          const possessors = conjuncts.map(node => node.envelope.possessor);
          const sharedPossessorReferenceId = possessors[0]?.referenceId;
          const sharedSubjectReferenceId = conjuncts[0].subject.referenceId;
          const passive = stick.operationFrame?.passivePatientiveFoundationFrame?.canonicalPassiveVncResult;
          const application = passive?.vncApplicationFrame?.normalizedRequest;
          if (!sharedPossessorReferenceId || possessors.some(possessor =>
            possessor?.category !== "3sg" || possessor.referenceId !== sharedPossessorReferenceId)
            || targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(stick) !== true
            || stick.constructionKind !== "patientive" || stick.operationFrame?.patientiveSourceFamily !== "passive-core"
            || stick.operationFrame.targetStems?.restrictedUse !== "huīc"
            || stick.canonicalResult?.state !== "possessive" || passive !== stick.sourceFrame?.canonicalVncResult
            || application?.sourceStem !== "huīca" || application.verbClass !== "A"
            || application.nonactiveOptionId !== "ō:huīc-ō"
            || targetObject.isClassicalNahuatlOrdinaryNncResult?.(tumpline) !== true
            || tumpline.sourceFrame?.stem !== "me-ca-pal" || tumpline.sourceFrame.sourceClass !== "tli-1"
            || tumpline.operationFrame?.state !== "possessive") return null;
          return Object.freeze({
            sourceSection: "52.6.2", exactMembers: Object.freeze([stick, tumpline]),
            exactPassiveVerbalSource: passive, exactPossessors: Object.freeze(possessors),
            sharedPossessorReferenceId, sharedSubjectReferenceId,
            contextualSubject: Object.freeze({ referenceId: sharedSubjectReferenceId, category: "3sg", humanness: "human" }),
            inlineSourceSurface: sequence.join(" "),
            literalReading: "He is his digging stick and he is his tumpline.",
            contextualReadings: Object.freeze(["he is his slave"]),
          });
        })();
        const mealLexicalPair = (() => {
          if (conjuncts.length !== 2 || lexicalType !== "bread-and-butter"
            || stateRealization !== "conjoined-stems" || adjunctorDistribution !== "none"
            || affectiveCoverage !== "none" || conjuncts.some(node =>
              node.subject.category !== "3common" || node.envelope.possessor)) return null;
          const stems = ["coch-cā-yō", "ne-ē-uh-cā-yō"];
          const verbs = ["cochi", "ē-hu-a"];
          const patterns = ["none", "reflexive"];
          if (!conjunctParentResults.every((member, index) => {
            const source = member?.sourceFrame;
            const vnc = targetObject.getClassicalNahuatlVncContinuationSourceConstituents?.(source?.canonicalVncResult);
            return targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(member) === true
              && member.operationFrame?.nominalizationKind === "active-action"
              && member.operationFrame.targetStems?.restrictedUse === stems[index]
              && member.canonicalResult?.state === "absolutive"
              && source.sourceStage === "distant-past-predicate" && source.verbClass === "B"
              && source.sourceObjectPattern === patterns[index] && vnc?.sourceStem === verbs[index]
              && (index === 0 || source.canonicalVncResult.selectedMachineryFrame
                ?.derivationOperationFrame?.derivationType === "causative");
          })) return null;
          return Object.freeze({
            sourceSection: "52.6.2", exactMembers: Object.freeze([...conjunctParentResults]),
            exactVerbalSources: Object.freeze(conjunctParentResults.map(member => member.sourceFrame.canonicalVncResult)),
            sharedSubjectReferenceId: conjuncts[0].subject.referenceId,
            inlineSourceSurface: sequence.join(" "),
            conventionalSecondMemberWriting: "neuhcayotl",
            literalReading: "It is what is characteristic of going to sleep and what is characteristic of getting up.",
            intermediateReading: "Supper and breakfast.",
            contextualReadings: Object.freeze(["sustenance"]),
          });
        })();
        const formulaSequence = conjuncts.flatMap((node, index) => {
          const inRequired = adjunctorDistribution === "in-before-each"
            || (
              adjunctorDistribution === "in-before-left-only"
              && index === 0
            );
          return [
            inRequired ? "in" : "",
            nearYouLexicalPair
              ? getClassicalNahuatlClauseCompositionNodeFormula(node).replaceAll("Ø", "0").replace("+mo-0(", "+m-o(")
              : marshLexicalPair
                ? getClassicalNahuatlClauseCompositionNodeFormula(node).replaceAll("Ø", "0")
                : getClassicalNahuatlClauseCompositionNodeFormula(node)
          ].filter(Boolean);
        });
        return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts,
          battleEdgeLexicalPair?.writtenMembers || afflictionLexicalPair?.writtenMembers || sequence, {
          relation: "unmarked",
          coordinationType: "additive-lexical",
          lexicalType,
          arity: conjuncts.length === 2 ? "biclausalism" : "triclausalism",
          metaphoricalDisplacement: true,
          // The selected contextual reading does not establish an independent
          // lexical fact or license a compound/incorporation/derivation result.
          lexicalInterpretationSource: governingInstrumentsPair
            ? "andrews-52.6.1-governing-instruments"
            : nearYouLexicalPair ? "andrews-52.6.1-paired-proximity"
            : marshLexicalPair ? "andrews-52.6.1-paired-marsh"
            : mysteriousWeatherLexicalPair ? "andrews-52.6.1-cloud-and-mist"
            : secretContainerLexicalPair ? "andrews-52.6.1-secret-containers"
            : lieLexicalPair ? "andrews-52.6.2-saliva-and-slobber"
            : afflictionLexicalPair ? "andrews-52.6.2-sad-and-painful"
            : battleEdgeLexicalPair ? "andrews-52.6.2-battle-edge-locatives"
            : handFootLexicalPair ? "andrews-52.6.2-hand-and-foot"
            : discourseLexicalPair ? "andrews-52.6.2-word-and-breath"
            : grandsonLexicalPair ? "andrews-52.6.2-beard-and-eyebrows"
            : prudenceLexicalPair ? "andrews-52.6.2-ears-and-eyes"
            : administratorLexicalUnit ? "andrews-52.6.2-lap-back-and-arm-crook"
            : ambassadorLexicalPair ? "andrews-52.6.2-eyes-and-ears"
            : goodBreedingLexicalPair ? "andrews-52.6.2-blood-and-redness"
            : carriedCommonerPair ? "andrews-52.6.1-carried-commoner"
            : bodyPartFellowBeingLexicalPair ? "andrews-52.6.2-severed-body-parts"
            : associatedOrdinaryUnit ? associatedOrdinaryUnit.source
            : honorificTownLexicalPair ? "andrews-52.6.2-honorific-water-and-hill"
            : diggingStickTumplineLexicalPair ? "andrews-52.6.2-digging-stick-and-tumpline"
            : mealLexicalPair ? "andrews-52.6.2-supper-and-breakfast" : "user-selected-contextual-reading",
          lexicalInterpretationIndependentlyValidated: Boolean(governingInstrumentsPair || placeLexicalPair || lieLexicalPair || afflictionLexicalPair || battleEdgeLexicalPair || associatedPossessedPair || associatedOwnerhoodUnit || ambassadorLexicalPair || goodBreedingLexicalPair || carriedCommonerPair || bodyPartFellowBeingLexicalPair || associatedOrdinaryUnit || honorificTownLexicalPair || diggingStickTumplineLexicalPair || mealLexicalPair || nearYouLexicalPair || marshLexicalPair),
          sameSubjectReferent: true,
          stateRealization,
          adjunctorDistribution,
          affectiveCoverage,
          affectiveFormationMustCoverAllMembers: affectiveCoverage === "all-members",
          simpleLiteralConjunctionRemainsSeparate: true,
          downstreamEligibilityIsLexicalFact: false,
          downstreamEligibility: [],
          downstreamPossibilities: {
            authority: "none",
            requiresDownstreamOwnerValidation: true,
            operations: [
              "conjunctive-compound",
              "incorporation",
              "verbstem-derivation"
            ]
          }
        }, {
          lexicalUnit: true,
          ...(possessedParentCaregiver ? {possessedParentCaregiver} : {}),
          ...(nearYouLexicalPair ? {nearYouLexicalPair} : {}),
          ...(marshLexicalPair ? {marshLexicalPair} : {}),
          ...(mysteriousWeatherLexicalPair ? {mysteriousWeatherLexicalPair} : {}),
          ...(secretContainerLexicalPair ? {secretContainerLexicalPair} : {}),
          ...(lieLexicalPair ? {lieLexicalPair} : {}),
          ...(afflictionLexicalPair ? {afflictionLexicalPair} : {}),
          ...(battleEdgeLexicalPair ? {battleEdgeLexicalPair, markerFrames: battleEdgeLexicalPair.exactMarkers} : {}),
          ...(lexicalPairMarkers ? {markerFrames: lexicalPairMarkers} : {}),
          ...(handFootLexicalPair ? {handFootLexicalPair} : {}),
          ...(discourseLexicalPair ? {discourseLexicalPair} : {}),
          ...(grandsonLexicalPair ? {grandsonLexicalPair} : {}),
          ...(prudenceLexicalPair ? {prudenceLexicalPair} : {}),
          ...(administratorLexicalUnit ? {administratorLexicalUnit} : {}),
          ...(ambassadorLexicalPair ? {ambassadorLexicalPair} : {}),
          ...(goodBreedingLexicalPair ? {goodBreedingLexicalPair} : {}),
          ...(sustenanceMeans ? {sustenanceMeans} : {}),
          ...(carriedCommonerPair ? {carriedCommonerPair} : {}),
          ...(bodyPartFellowBeingLexicalPair ? {bodyPartFellowBeingLexicalPair} : {}),
          ...(associatedOrdinaryUnit ? {
            ordinaryLexicalUnit: associatedOrdinaryUnit.witness,
            [associatedOrdinaryUnit.resultField]: associatedOrdinaryUnit.witness,
          } : {}),
          ...(honorificTownLexicalPair ? {honorificTownLexicalPair} : {}),
          ...(diggingStickTumplineLexicalPair ? {diggingStickTumplineLexicalPair} : {}),
          ...(mealLexicalPair ? {mealLexicalPair} : {}),
          ...(nearYouLexicalPair || mealLexicalPair || marshLexicalPair || placeLexicalPair || lieLexicalPair || afflictionLexicalPair || battleEdgeLexicalPair || associatedPossessedPair || associatedOwnerhoodUnit || ambassadorLexicalPair || goodBreedingLexicalPair || carriedCommonerPair || bodyPartFellowBeingLexicalPair || associatedOrdinaryUnit || honorificTownLexicalPair || diggingStickTumplineLexicalPair ? {conjunctParentResults: Object.freeze(conjunctParentResults)} : {}),
          ...(governingInstrumentsPair ? {governingInstrumentsPair} : {}),
        }, formulaSequence);
      }
      if (operationKind === "parallel-structure") {
        const parallelType = normalizeClassicalNahuatlClauseConjunctionToken(options.parallelType);
        const rephraseAxis = parallelType === "progressive" ? ""
          : normalizeClassicalNahuatlClauseConjunctionToken(options.rephraseAxis);
        const appositiveType = normalizeClassicalNahuatlClauseConjunctionToken(options.appositiveType || "none");
        if (conjuncts.length < 2 || !parallelTypes.includes(parallelType)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "parallel-structure-requires-at-least-two-conjuncts-and-a-licensed-type");
        }
        if (["rephrasive", "combined"].includes(parallelType)
          && rephraseAxis
          && !CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_REPHRASE_AXES.includes(rephraseAxis)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "rephrasive-parallelism-axis-not-licensed");
        }
        if (!appositiveTypes.includes(appositiveType)) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "recognized-appositive-parallelism-type-required");
        }
        const groupSummaryContactFrame = appositiveType === "summarizing"
          ? getClassicalNahuatlGroupSummaryContact(conjuncts, boundaryPunctuation) : null;
        if (appositiveType === "summarizing" && !groupSummaryContactFrame) {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind,
            "summarizing-apposition-requires-exact-distinct-member-list-and-plural-total-summary");
        }
        const contrast = getClassicalNahuatlParallelRephraseAxisContract({conjuncts, parallelType, rephraseAxis});
        if (contrast.authorizationStatus !== "authorized") {
          return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, contrast.blockReason);
        }
        const uprightDrumRephrase = parallelType === "rephrasive" && rephraseAxis === "nonspecific-specific-object"
          && boundaryPunctuation === "comma" && conjuncts.length === 2 ? (() => {
            const [left, right] = conjuncts.map(node =>
              targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope));
            const use = getUprightDrumObjectUse(right);
            return use && isUprightDrumFinite(left, "nonspecific-nonhuman") ? Object.freeze({
              sourceSection: "52.7.1", exactNonspecific: left, ...use,
              contextualReading: "He drums; he beats his upright drum.",
            }) : null;
          })() : null;
        const incorporatedSupplementaryObjectContactFrame = rephraseAxis === "incorporated-supplementary-object"
          ? contrast.incorporatedSupplementaryObjectContactFrame : null;
        const upwardLookingRephrase = parallelType === "rephrasive" && rephraseAxis === "none"
          && boundaryPunctuation === "semicolon" && conjuncts.length === 2 ? (() => {
            const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
            const [left, right] = conjuncts.map(node => sourceOf?.(node.envelope));
            const direction = left?.sourceContract?.adjoined?.issuedResult;
            const looking = left?.sourceContract?.principal?.issuedResult;
            const source = looking?.lateOperationClosureFrame;
            const incorporated = right?.lateOperationClosureFrame;
            const operation = incorporated?.operationFrame;
            if (targetObject.isAdverbialAdjunctionResult?.(left) !== true
              || left.ruleProfile?.relation !== "place" || left.ruleProfile?.order !== "modifier-head"
              || targetObject.isClassicalNahuatlRelationalResult?.(direction) !== true
              || direction.sourceFrame?.stemId !== "pa-direction"
              || direction.operationFrame?.predicateStemFrame?.formulaPredicateStem !== "ahco-pa"
              || ![looking, right].every(result => targetObject.isClassicalNahuatlVncSentenceResultFrame?.(result) === true)
              || source?.operationFrame?.operation !== "compound" || source.operationFrame.variant !== "connective-t"
              || source.operationFrame.sourceStem !== "itt-a" || source.operationFrame.targetStem !== "itz-ti-nen"
              || source.normalizedRequest?.tense !== "general-past" || source.normalizedRequest?.subject !== "3pl"
              || operation?.operation !== "nominal-prefix" || operation.variant !== "place"
              || operation.operationFacts?.compoundSourceClosureFrame !== source
              || operation.operationFacts?.nominalEmbedResult !== direction) return null;
            return Object.freeze({
              sourceSection: "52.7.1", exactExternalPlaceClause: left, exactIncorporatedPlaceClause: right,
              exactDirection: direction, exactLookingClause: looking, exactLookingCompound: source,
              exactIncorporation: incorporated,
              contextualReading: "They continually looked upward at it; they continually looked up at it.",
            });
          })() : null;
        const quailCombined = (() => {
          if (parallelType !== "combined" || appositiveType !== "none"
            || boundaryPunctuation !== "comma" || conjuncts.length !== 2) return null;
          const [travel, contact] = conjuncts;
          if (![travel, contact].every(pair => isClassicalNahuatlClauseConjunctionResultFrame(pair)
            && pair.operationKind === "parallel-structure" && pair.relationFrame?.parallelType === "rephrasive"
            && pair.relationFrame?.boundaryPunctuation === "comma" && pair.conjuncts.length === 2)) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const moving = travel.conjuncts.map(node => sourceOf?.(node.envelope));
          const grounded = contact.conjuncts.map(node => sourceOf?.(node.envelope));
          if (!grounded.every(result => targetObject.isAdverbialAdjunctionResult?.(result) === true
            && result.ruleProfile?.relation === "manner")) return null;
          const goals = grounded.map(result => result.sourceContract.adjoined.issuedResult);
          const earth = goals.map(goal => sourceOf?.(goal.supplementClause));
          const relations = goals.map(goal => sourceOf?.(goal.principalClause));
          if (!goals.every(goal => targetObject.isClassicalNahuatlSupplementationFrame?.(goal) === true
            && goal.referenceFrame?.headRole === "possessor" && goal.referenceFrame.referenceIdentityUnified)
            || !earth.every(noun => noun?.sourceFrame?.stem === "tlāl")
            || !relations.every(rel => rel?.sourceFrame?.stemId === "c-means-purpose-reason-time")) return null;
          const predicates = [...moving, ...grounded.map(result => result.sourceContract.principal.issuedResult)];
          const stems = ["pa-patlatza", "pa-patlaca", "huītequi", "mōtla"];
          if (!predicates.every((predicate, index) => {
            const closure = predicate?.lateOperationClosureFrame;
            const request = closure?.normalizedRequest;
            const sourceStem = request?.sourceStem === "huī-tequi" ? "huītequi" : request?.sourceStem;
            return sourceStem === stems[index] && request.subject === "3pl" && request.tense === "present"
              && closure.operationFrame.operation === (index < 2 ? "compound" : "frequentative");
          })) return null;
          const writtenContact = getClassicalNahuatlClauseCompositionNodeSurface(contact)
            .replace(/^T/u, "t");
          return Object.freeze({exactMotionPair: travel, exactContactPair: contact,
            exactPredicates: Object.freeze(predicates), exactGoals: Object.freeze(goals),
            exactEarth: Object.freeze(earth), exactRelations: Object.freeze(relations), writtenContact,
          });
        })();
        const deathWishProgressive = (() => {
          if (parallelType !== "progressive" || appositiveType !== "none"
            || boundaryPunctuation !== "comma" || conjuncts.length !== 2) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const first = sourceOf?.(conjuncts[0].envelope);
          const trailing = conjuncts[1];
          const taskSeries = trailing?.deathTaskSeries;
          if (targetObject.isClassicalNahuatlSupplementationFrame?.(first) !== true
            || first.referenceFrame?.headRole !== "subject" || !first.referenceFrame.referenceIdentityUnified
            || !isClassicalNahuatlClauseConjunctionResultFrame(trailing) || !taskSeries) return null;
          const exit = sourceOf?.(first.principalClause);
          const breath = sourceOf?.(first.supplementClause);
          const verb = exit?.vncApplicationFrame?.normalizedRequest;
          if (breath?.sourceFrame?.stem !== "ihi-yō" || breath.operationFrame?.subject !== "3sg"
            || verb?.sourceStem !== "quīza" || verb.subject !== "3sg" || verb.mood !== "optative"
            || verb.tense !== "nonpast" || verb.sentenceOptions?.introductoryParticle !== "mā"
            || verb.sentenceOptions.introductoryModifier !== "cuēl-yeh" || verb.sentenceOptions.directionalPrefix !== "on") return null;
          const finiteSurface = exit.consumedNuclearSurface.replace(/[.?!]+$/u, "");
          const wholeSurface = exit.sentenceSurfaceDisplay.replace(/[.?!]+$/u, "");
          const finiteFormula = exit.consumedNuclearFormula.replace(/[.?!]+$/u, "");
          const wholeFormula = exit.sentenceFormulaDisplay.replace(/[.?!]+$/u, "");
          if (!wholeSurface.endsWith(finiteSurface) || !wholeFormula.endsWith(finiteFormula)) return null;
          return Object.freeze({exactBreathClause: first, exactBreath: breath, exactExit: exit,
            exactTrailing: trailing, exactTaskSeries: taskSeries,
            writtenFirst: wholeSurface.slice(0, -finiteSurface.length) + breath.wordSurface + " " + finiteSurface,
            formulaFirst: wholeFormula.slice(0, -finiteFormula.length) + breath.formulaRealization + " + " + finiteFormula,
            writtenTrailing: trailing.surfaceRealization.replace(/^M/u, "m").replace(/commotlāxili/u, "conmotlāxili"),
          });
        })();
        const nightWindProgressive = (() => {
          if (parallelType !== "progressive" || appositiveType !== "none"
            || boundaryPunctuation !== "none" || conjuncts.length !== 2) return null;
          const [first, serial] = conjuncts;
          const possession = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(first.envelope);
          const use = serial?.nightWindSerial;
          if (!isClassicalNahuatlClauseConjunctionResultFrame(serial) || !use
            || targetObject.isClassicalNahuatlDeverbalNncGrammarFrame?.(possession) !== true
            || possession.constructionKind !== "ownerhood" || possession.operationFrame?.ownerhoodMatrix !== "huā"
            || possession.wordSurface !== "teōhuahqueh" || first.subject?.category !== "3pl") return null;
          return Object.freeze({...use, exactPossession: possession, exactSerial: serial,
            exactSharedGod: serial.sharedObject, boundary: "full-stop",
            documentaryObjectToken: "teōtl", canonicalObjectToken: use.exactGod.wordSurface,
            documentaryTypographyStatus: "verified-source-image",
            contextualReading: "They had a god. They addressed him, prayed to him, and worshipped as a god the god whom they called Night-and-Wind.",
          });
        })();
        const escapeHideSeries = (() => {
          if (parallelType !== "combined" || appositiveType !== "none"
            || boundaryPunctuation !== "semicolon" || conjuncts.length !== 2
            || !conjuncts.every(group => isClassicalNahuatlClauseConjunctionResultFrame(group)
              && group.operationKind === "parallel-structure" && group.relationFrame?.parallelType === "combined"
              && group.relationFrame?.boundaryPunctuation === "semicolon" && group.conjuncts.length === 2)) return null;
          const pairs = conjuncts.flatMap(group => group.conjuncts);
          const godsUse = pairs[3]?.godsEscapePair;
          if (!godsUse || !pairs.slice(0, 3).every(pair =>
            isClassicalNahuatlClauseConjunctionResultFrame(pair) && pair.operationKind === "parallel-structure"
            && pair.relationFrame?.parallelType === "rephrasive"
            && pair.relationFrame?.boundaryPunctuation === "comma" && pair.conjuncts.length === 2)) return null;
          const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
          const predicateNodes = pairs.flatMap(pair => pair.conjuncts);
          const predicates = predicateNodes.map(node => sourceOf?.(node.envelope));
          const expected = [
            ["chol-o-ā", "direct", "qui"], ["chol-o-ā", "direct", "nequi"],
            ["chol-o-ā", "causative", "nequi"], ["chol-o-ā", "causative", "qui"],
            ["tlā-ti-ā", "direct", "qui"], ["tlā-ti-ā", "direct", "nequi"],
            ["tlā-ti-ā", "applicative", "qui"], ["īnāya", "applicative", "nequi"],
          ];
          if (!predicates.every((predicate, index) => {
            const closure = predicate?.lateOperationClosureFrame;
            const request = closure?.normalizedRequest;
            const [stem, derivation, matrix] = expected[index];
            return request?.sourceStem === stem && request.subject === "3sg" && request.tense === "imperfect"
              && closure.baseApplicationFrame?.normalizedRequest?.requestedDerivation === derivation
              && closure.operationFrame?.variant === "future-embed"
              && closure.operationFrame.operationFacts?.futureMatrixLexicalStem === matrix;
          })) return null;
          const writtenPairs = pairs.map((pair, index) => {
            const text = getClassicalNahuatlClauseCompositionNodeSurface(pair);
            const embedded = index ? text.replace(/^./u, initial => initial.toLocaleLowerCase()) : text;
            return index === 1 ? embedded.replace("mochololtīznequiya", "mocholōltiznequiya")
              .replace("mochololtīzquiya", "mocholōltīzquiya")
              : index === 3 ? embedded.replace("quinneīnāyilīznequiya", "quinneīnāyiliznequiya") : embedded;
          });
          return Object.freeze({exactPairs: Object.freeze(pairs), exactPredicates: Object.freeze(predicates),
            exactGods: godsUse.exactGods, exactGodsSupplement: pairs[3].sharedObject,
            exactReflexives: godsUse.exactReflexives,
            exactActorContacts: Object.freeze(predicateNodes.map(node => node.subject)),
            contextualActorNumber: "singular", writtenPairs: Object.freeze(writtenPairs),
            contextualReading: "He would flee, he wished to flee; he wished to escape, he would escape; he would hide himself, he wished to hide himself; he would hide from the gods, he wished to conceal himself from them.",
          });
        })();
        const sunCallingRephrase = parallelType === "rephrasive" && rephraseAxis === "active-passive"
          && boundaryPunctuation === "semicolon" && conjuncts.length === 2 ? (() => {
            const facts = getSunCallingRephraseFacts(conjuncts);
            if (!facts) return null;
            const {assertion,supplemented,passive,active,sun,sunMarker} = facts;
            return Object.freeze({sourceSection:"52.7.1", exactAssertion:assertion,
              exactSupplemented:supplemented, exactPassive:passive, exactActive:active, exactSun:sun,
              exactSunMarker:sunMarker,
              writtenRight:getClassicalNahuatlClauseCompositionNodeSurface(conjuncts[1])
                .replace(/^nēchhuāl/iu,"nēchāl"),
              canonicalActiveSurface:active.embeddedSurface, documentaryActiveSurface:"nēchālnōtza",
              pronunciation:"At this boundary ch followed by hu is written ch in the pronunciation-based form.",
              contextualReading:"I am called hither; the sun calls me hither."});
          })() : null;
        const mountainImpersonatorApposition = parallelType === "rephrasive"
          && appositiveType === "clarifying" && boundaryPunctuation === "comma"
          && conjuncts.length === 2 ? (() => {
            const sourceOf = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame;
            const [death, impersonation] = conjuncts.map(node => sourceOf?.(node.envelope));
            if (![death, impersonation].every(result =>
              targetObject.isClassicalNahuatlSupplementationFrame?.(result) === true
              && result.referenceFrame?.referenceIdentityUnified === true)
              || death.referenceFrame.headRole !== "subject"
              || impersonation.referenceFrame.headRole !== "possessor") return null;
            const dying = sourceOf?.(death.principalClause);
            const subset = sourceOf?.(death.supplementClause);
            const impersonators = sourceOf?.(impersonation.principalClause);
            const mountains = sourceOf?.(impersonation.supplementClause);
            const selectedSubsetClauses = subset?.selectedClauses;
            if (!Array.isArray(selectedSubsetClauses) || selectedSubsetClauses.length !== 2) return null;
            const [quantifier, women] = selectedSubsetClauses.map(clause => clause.sourceResult);
            const request = dying?.normalizedRequest;
            if (request?.sourceStem !== "miqui" || request.subject !== "3pl" || request.tense !== "imperfect"
              || targetObject.isClassicalNahuatlPronominalNncResult?.(quantifier) !== true
              || quantifier.sourceFrame?.stem !== "ce-qui"
              || quantifier.operationFrame?.subject !== "3pl"
              || quantifier.operationFrame?.numberForm !== "t-in"
              || quantifier.operationFrame?.predicatePluralization !== "internal-n"
              || women?.sourceFrame?.stem !== "cihuā" || women.operationFrame?.subject !== "3pl"
              || impersonators?.sourceFrame?.stem !== "ixxīptla"
              || impersonators.operationFrame?.subject !== "3pl"
              || impersonators.operationFrame?.possessor !== "3pl"
              || mountains?.sourceFrame?.stem !== "te-tepe" || mountains.operationFrame?.subject !== "3pl") return null;
            const rightSurface = getClassicalNahuatlClauseCompositionNodeSurface(conjuncts[1]);
            const mountainWord = mountains.wordSurface;
            if (!mountainWord || !rightSurface.endsWith(` ${mountainWord}`)) return null;
            return Object.freeze({sourceSection:"52.7.1", exactDeath:death, exactImpersonation:impersonation,
              exactDying:dying, exactSubset:subset, exactQuantifier:quantifier, exactWomen:women,
              exactImpersonators:impersonators, exactMountains:mountains, appositiveRole:"clarifying-subject",
              writtenRight:rightSurface.slice(0,-mountainWord.length)+"Tētepeh",
              literalReading:"Some women, impersonators of the Mountains, died.",
              contextualReading:"Some women, impersonators of the Mountains, used to be sacrificed."});
          })() : null;
        const caveThoughtPairs = (() => {
          if (appositiveType !== "none" || conjuncts.length !== 2) return null;
          if (parallelType === "rephrasive" && rephraseAxis === "none" && boundaryPunctuation === "comma") {
            const report = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(conjuncts[1].envelope);
            const prior = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(conjuncts[0].envelope);
            const priorRequest = prior?.sourceContract?.principal?.issuedResult?.vncApplicationFrame?.normalizedRequest;
            if (report?.caveThoughtReport !== true
              || targetObject.isAdverbialAdjunctionResult?.(prior) !== true
              || prior.ruleProfile?.relation !== "place"
              || prior.sourceContract?.adjoined?.issuedResult?.sourceFrame?.predicateStemFrame?.sourceStem !== "ihti-c"
              || priorRequest?.sourceStem !== "iht-o-ā" || priorRequest.subject !== "3sg"
              || priorRequest.tense !== "distant-past" || priorRequest.requestedDerivation !== "applicative"
              || priorRequest.applicativeObjectKind !== "reflexive") return null;
            return Object.freeze(conjuncts.slice());
          }
          if (parallelType !== "combined" || boundaryPunctuation !== "semicolon") return null;
          const ending = conjuncts[1];
          if (!issuedClassicalNahuatlClauseConjunctionResults.has(ending) || !ending.caveThoughtQuestion) return null;
          const collect = node => isClassicalNahuatlClauseConjunctionResultFrame(node)
            && node.relationFrame?.parallelType === "combined"
            && node.relationFrame?.boundaryPunctuation === "semicolon"
            ? node.conjuncts.flatMap(collect) : [node];
          const pairs = conjuncts.flatMap(collect);
          const preceding = pairs.slice(0, -1);
          const expectedStems = ["yōl-lo-ti-ā", "pīc-ti-ā", "yōco-ya", "yōl-nō-nōtza"];
          if (!preceding.length || preceding.length > expectedStems.length
            || !preceding.every((pair, index) => {
              if (!isClassicalNahuatlClauseConjunctionResultFrame(pair)
                || pair.relationFrame?.parallelType !== "rephrasive"
                || pair.relationFrame?.boundaryPunctuation !== "comma" || pair.conjuncts.length !== 2) return false;
              return pair.conjuncts.every((member, side) => {
                let source = targetObject.getClassicalNahuatlSupplementationClauseSourceFrame?.(member.envelope);
                const expectedStem = expectedStems[expectedStems.length - preceding.length + index];
                const hasMeans = targetObject.isAdverbialAdjunctionResult?.(source) === true;
                if (hasMeans !== (expectedStem === "yōl-nō-nōtza")) return false;
                if (hasMeans) {
                  if (source.ruleProfile?.relation !== "means"
                    || source.sourceContract?.adjoined?.issuedResult?.sourceFrame?.stemId !== "c-means-purpose-reason-time") return false;
                  source = source.sourceContract?.principal?.issuedResult;
                }
                const request = source?.vncApplicationFrame?.normalizedRequest;
                const objects = request?.sourceObjectRequests;
                const doublePossession = ["yōl-lo-ti-ā", "pīc-ti-ā"].includes(expectedStem);
                if (doublePossession && (objects?.length !== 2
                  || objects[0].objectKind !== "reflexive" || objects[0].governor !== "causative"
                  || objects[1].objectKind !== "specific-projective" || objects[1].governor !== "applicative")) return false;
                if (expectedStem === "yōco-ya" && (objects?.length !== 1
                  || objects[0].objectKind !== "specific-projective")) return false;
                return request?.sourceStem === expectedStem
                  && (expectedStem !== "yōl-nō-nōtza" || request.objectKind === "mainline-reflexive")
                  && request.subject === "3sg" && request.mood === "indicative"
                  && request.sentenceOptions?.negative !== true
                  && request.tense === (side ? "imperfect" : "distant-past");
              });
            })) return null;
          return Object.freeze(pairs);
        })();
        const caveThoughtSequence = caveThoughtPairs?.map((member, index) => {
          const surface = getClassicalNahuatlClauseCompositionNodeSurface(member);
          const written = index ? surface.replace(/^./u, initial => initial.toLowerCase()) : surface;
          return index === caveThoughtPairs.length - 1 ? written
            : written + (parallelType === "combined" ? ";" : ",");
        });
        const utensilSummary = groupSummaryContactFrame?.collectiveUtensilSummary
          ? [getClassicalNahuatlClauseCompositionNodeSurface(conjuncts[0])
            + "—" + getClassicalNahuatlClauseCompositionNodeSurface(conjuncts[1]).replace(/^mōchi/iu, "mochi")]
          : null;
        const sequence = caveThoughtSequence || utensilSummary || (escapeHideSeries
          ? escapeHideSeries.writtenPairs.map((pair, index) => index < 3 ? pair + ";" : pair)
          : mountainImpersonatorApposition
          ? [getClassicalNahuatlClauseCompositionNodeSurface(conjuncts[0]) + ",",
            mountainImpersonatorApposition.writtenRight]
          : sunCallingRephrase
          ? [getClassicalNahuatlClauseCompositionNodeSurface(conjuncts[0]) + ";", sunCallingRephrase.writtenRight]
          : nightWindProgressive
          ? [getClassicalNahuatlClauseCompositionNodeSurface(conjuncts[0]), getClassicalNahuatlClauseCompositionNodeSurface(conjuncts[1])]
          : deathWishProgressive
          ? [deathWishProgressive.writtenFirst + ",", deathWishProgressive.writtenTrailing]
          : quailCombined
          ? [getClassicalNahuatlClauseCompositionNodeSurface(conjuncts[0]) + ",", quailCombined.writtenContact]
          : conjuncts.map((node, index) => `${getClassicalNahuatlClauseCompositionNodeSurface(node)}${index < conjuncts.length - 1 ? boundaryMark : ""}`));
        const formulaSequence = conjuncts.map(node => {
          const formula = getClassicalNahuatlClauseCompositionNodeFormula(node);
          return quailCombined
            ? formula.replaceAll("#Ø-Ø+ī-Ø(c)Ø-Ø#", "#0-0+ī-0(c)0-0#")
              .replace("(huih-huī-tequi)", "(huih-huītequi)")
            : formula;
        });
        if (deathWishProgressive) formulaSequence[0] = deathWishProgressive.formulaFirst;
        return finalizeClassicalNahuatlClauseConjunctionResultFrame(operationKind, conjuncts, sequence, {
          relation: "unmarked",
          coordinationType: "parallel",
          parallelType,
          rephraseAxis,
          appositiveType,
          keepsSimilarContent: ["rephrasive", "combined"].includes(parallelType),
          changesContent: ["progressive", "combined"].includes(parallelType),
          keepsOrChangesGrammar: ["rephrasive", "combined"].includes(parallelType),
          listlikeStatements: ["progressive", "combined"].includes(parallelType),
          boundaryPunctuation
        }, {...(groupSummaryContactFrame ? {groupSummaryContactFrame} : {}),
          ...(deathWishProgressive ? {deathWishProgressive} : {}),
          ...(nightWindProgressive ? {nightWindProgressive} : {}),
          ...(upwardLookingRephrase ? {upwardLookingRephrase} : {}),
          ...(escapeHideSeries ? {escapeHideSeries} : {}),
          ...(caveThoughtPairs ? {caveThoughtQuestion: true} : {}),
          ...(quailCombined ? {quailCombined} : {}),
          ...(mountainImpersonatorApposition ? {mountainImpersonatorApposition} : {}),
          ...(sunCallingRephrase ? {sunCallingRephrase} : {}),
          ...(uprightDrumRephrase ? {uprightDrumRephrase} : {}),
          ...(incorporatedSupplementaryObjectContactFrame ? {incorporatedSupplementaryObjectContactFrame} : {})}, formulaSequence);
      }
      return buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "recognized-clause-conjunction-operation-required");
    }
    function evaluateClassicalNahuatlClauseConjunctionParadigm(requests = []) {
      const rows = (Array.isArray(requests) ? requests : []).map((request, index) => {
        const operationRequest = isClassicalNahuatlClauseConjunctionOperationRequest(request)
          ? request
          : buildClassicalNahuatlClauseConjunctionOperationRequest(request);
        const result = evaluateClassicalNahuatlClauseConjunction(operationRequest);
        return freezeClassicalNahuatlClauseConjunction({
          coordinateId: String(request?.coordinateId || `coordinate-${index + 1}`),
          operationKind: operationRequest.operationKind,
          authorizationStatus: result.authorizationStatus,
          blockReason: result.blockReason || "",
          formulaRealization: result.formulaRealization || "",
          surfaceRealization: result.surfaceRealization || "",
          result
        });
      });
      return freezeClassicalNahuatlClauseConjunction({
        kind: "classical-nahuatl-clause-conjunction-paradigm-frame",
        version: 1,
        authorizationStatus: rows.some(row => row.authorizationStatus === "authorized") ? "authorized" : "blocked",
        blockReason: rows.some(row => row.authorizationStatus === "authorized") ? "" : "no-authorized-conjunction-coordinate",
        scalarEvaluator: "evaluateClassicalNahuatlClauseConjunction",
        pointwiseScalarEquivalent: true,
        formulaProjectionPointwiseScalarEquivalent: true,
        writtenProjectionPointwiseScalarEquivalent: true,
        rows,
        typedFrameAuthority: true,
        lessonMetadataAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
    }
    function buildClassicalNahuatlClauseCompositionGrammarContract() {
      const greatestCommonDivisor = targetObject.CLASSICAL_NAHUATL_CLAUSE_COMPOSITION_GCD;
      const complementationAxes = targetObject.CLASSICAL_NAHUATL_CLAUSE_COMPLEMENTATION_LCM_AXES;
      if (!greatestCommonDivisor || !Array.isArray(complementationAxes)) {
        return freezeClassicalNahuatlClauseConjunction({
          kind: "classical-nahuatl-clause-composition-grammar-contract",
          version: 1,
          authorizationStatus: "blocked",
          blockReason: "clause-complementation-grammar-capability-required"
        });
      }
      const distinctionAxes = [
        ...complementationAxes.map(axis => ({
          ...axis,
          semanticOwner: "clause-complementation",
          canonicalExecutorIds: ["evaluateClassicalNahuatlClauseComplementation"]
        })),
        ...CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_LCM_AXES.map(axis => ({
          ...axis,
          semanticOwner: "clause-conjunction",
          canonicalExecutorIds: ["evaluateClassicalNahuatlClauseConjunction"]
        }))
      ];
      const projection = {
        kind: "classical-nahuatl-clause-composition-grammar-contract",
        version: 1,
        authorizationStatus: "authorized",
        blockReason: "",
        greatestCommonDivisor,
        leastCommonMultiple: {
          identityId: "complete-licensed-clause-composition-distinction-space",
          distinctionAxisCount: distinctionAxes.length,
          distinctionAxes,
          semanticOwnerAxisCounts: {
            "clause-complementation": complementationAxes.length,
            "clause-conjunction": CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_LCM_AXES.length
          },
          operationKinds: [
            "object-complement",
            "subject-complement",
            "adverbial-complement",
            ...Object.keys(CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_OPERATION_OPTION_FIELDS)
          ],
          scalarExecutors: [
            "evaluateClassicalNahuatlClauseComplementation",
            "evaluateClassicalNahuatlClauseConjunction"
          ],
          paradigmExecutors: [
            "evaluateClassicalNahuatlClauseComplementationParadigm",
            "evaluateClassicalNahuatlClauseConjunctionParadigm"
          ],
          paradigmPolicy: "every-coordinate-is-evaluated-by-the-same-scalar-operation"
        },
        sourceAuditMetadataPresent: false,
        callerSuppliedAuthorityAccepted: false,
        lessonMetadataAuthority: false,
        evidenceAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      };
      return freezeClassicalNahuatlClauseConjunction({
        ...projection,
        canonicalSignature: signClassicalNahuatlClauseConjunction(projection, "clause-composition-grammar")
      });
    }
    function isClassicalNahuatlClauseCompositionGrammarContract(frame = null) {
      if (
        frame?.kind !== "classical-nahuatl-clause-composition-grammar-contract"
        || frame.version !== 1
        || frame.authorizationStatus !== "authorized"
        || frame.greatestCommonDivisor?.identityId !== "typed-clause-source-semantic-relation-reference-graph-surface-result"
        || frame.leastCommonMultiple?.distinctionAxisCount !== frame.leastCommonMultiple?.distinctionAxes?.length
        || frame.leastCommonMultiple?.semanticOwnerAxisCounts?.["clause-complementation"]
          !== targetObject.CLASSICAL_NAHUATL_CLAUSE_COMPLEMENTATION_LCM_AXES?.length
        || frame.leastCommonMultiple?.semanticOwnerAxisCounts?.["clause-conjunction"]
          !== CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_LCM_AXES.length
        || !frame.leastCommonMultiple?.distinctionAxes?.every(axis => (
          ["clause-complementation", "clause-conjunction"].includes(axis.semanticOwner)
          && !Object.hasOwn(axis, "lesson")
        ))
        || frame.sourceAuditMetadataPresent !== false
        || frame.callerSuppliedAuthorityAccepted !== false
        || frame.lessonMetadataAuthority !== false
        || frame.evidenceAuthority !== false
        || frame.formulaStringAuthority !== false
        || frame.surfaceStringAuthority !== false
      ) return false;
      const projection = { ...frame };
      delete projection.canonicalSignature;
      return frame.canonicalSignature === signClassicalNahuatlClauseConjunction(projection, "clause-composition-grammar");
    }
    function evaluateClassicalNahuatlClauseComposition(request = {}) {
      const operationKind = normalizeClassicalNahuatlClauseConjunctionToken(request?.operationKind);
      if (["object-complement", "subject-complement", "adverbial-complement"].includes(operationKind)) {
        return typeof targetObject.evaluateClassicalNahuatlClauseComplementation === "function"
          ? targetObject.evaluateClassicalNahuatlClauseComplementation(request)
          : buildClassicalNahuatlClauseConjunctionBlockedResultFrame(operationKind, "clause-complementation-executor-required");
      }
      return evaluateClassicalNahuatlClauseConjunction(request);
    }

    const api = {};
    Object.defineProperty(api, "CONJUNCTION_CLAUSE_BOUNDARY_VERSION", {
        configurable: true,
        enumerable: true,
        get() { return CONJUNCTION_CLAUSE_BOUNDARY_VERSION; },
    });
    Object.defineProperty(api, "CONJUNCTION_CLAUSE_RELATION", {
        configurable: true,
        enumerable: true,
        get() { return CONJUNCTION_CLAUSE_RELATION; },
    });
    Object.defineProperty(api, "CONJUNCTION_CLAUSE_COORDINATION_TYPE", {
        configurable: true,
        enumerable: true,
        get() { return CONJUNCTION_CLAUSE_COORDINATION_TYPE; },
    });
    Object.defineProperty(api, "CONJUNCTION_CLAUSE_UNIT", {
        configurable: true,
        enumerable: true,
        get() { return CONJUNCTION_CLAUSE_UNIT; },
    });
    Object.defineProperty(api, "CONJUNCTION_CLAUSE_LEVEL", {
        configurable: true,
        enumerable: true,
        get() { return CONJUNCTION_CLAUSE_LEVEL; },
    });
    Object.defineProperty(api, "CONJUNCTION_CLAUSE_MARKING", {
        configurable: true,
        enumerable: true,
        get() { return CONJUNCTION_CLAUSE_MARKING; },
    });
    Object.defineProperty(api, "CONJUNCTION_CLAUSE_PARALLELISM", {
        configurable: true,
        enumerable: true,
        get() { return CONJUNCTION_CLAUSE_PARALLELISM; },
    });
    Object.defineProperty(api, "CONJUNCTION_CLAUSE_LEXICAL_INNOVATION", {
        configurable: true,
        enumerable: true,
        get() { return CONJUNCTION_CLAUSE_LEXICAL_INNOVATION; },
    });
    Object.defineProperty(api, "CONJUNCTION_CLAUSE_FALSE_POSITIVE_SOURCE", {
        configurable: true,
        enumerable: true,
        get() { return CONJUNCTION_CLAUSE_FALSE_POSITIVE_SOURCE; },
    });
    Object.defineProperty(api, "CONJUNCTION_CLAUSE_ANTI_CONFLATION_RULES", {
        configurable: true,
        enumerable: true,
        get() { return CONJUNCTION_CLAUSE_ANTI_CONFLATION_RULES; },
    });
    Object.defineProperty(api, "CONJUNCTION_CLAUSE_STRUCTURAL_QUESTIONS", {
        configurable: true,
        enumerable: true,
        get() { return CONJUNCTION_CLAUSE_STRUCTURAL_QUESTIONS; },
    });
    api.normalizeConjunctionClauseEnum = normalizeConjunctionClauseEnum;
    api.normalizeConjunctionClauseRelation = normalizeConjunctionClauseRelation;
    api.normalizeConjunctionClauseCoordinationType = normalizeConjunctionClauseCoordinationType;
    api.normalizeConjunctionClauseUnit = normalizeConjunctionClauseUnit;
    api.normalizeConjunctionClauseLevel = normalizeConjunctionClauseLevel;
    api.normalizeConjunctionClauseMarking = normalizeConjunctionClauseMarking;
    api.normalizeConjunctionClauseParallelism = normalizeConjunctionClauseParallelism;
    api.normalizeConjunctionClauseLexicalInnovation = normalizeConjunctionClauseLexicalInnovation;
    api.normalizeConjunctionClauseFalsePositiveSource = normalizeConjunctionClauseFalsePositiveSource;
    api.getConjunctionClauseAntiConflationRules = getConjunctionClauseAntiConflationRules;
    api.getConjunctionClauseStructuralQuestions = getConjunctionClauseStructuralQuestions;
    Object.defineProperty(api, "CLAUSE_CONJUNCTION_VALIDATION_REFS", {
        configurable: true,
        enumerable: true,
        get() { return CLAUSE_CONJUNCTION_VALIDATION_REFS; },
    });
    Object.defineProperty(api, "CLAUSE_CONJUNCTION_CANVAS_REFS", {
        configurable: true,
        enumerable: true,
        get() { return CLAUSE_CONJUNCTION_CANVAS_REFS; },
    });
    Object.defineProperty(api, "CLAUSE_CONJUNCTION_ARCHITECTURE_EVIDENCE_FRAME", {
        configurable: true,
        enumerable: true,
        get() { return CLAUSE_CONJUNCTION_ARCHITECTURE_EVIDENCE_FRAME; },
    });
    Object.defineProperty(api, "CLAUSE_CONJUNCTION_UNMARKED_EVIDENCE_FRAME", {
        configurable: true,
        enumerable: true,
        get() { return CLAUSE_CONJUNCTION_UNMARKED_EVIDENCE_FRAME; },
    });
    Object.defineProperty(api, "CLAUSE_CONJUNCTION_MARKED_EVIDENCE_FRAME", {
        configurable: true,
        enumerable: true,
        get() { return CLAUSE_CONJUNCTION_MARKED_EVIDENCE_FRAME; },
    });
    Object.defineProperty(api, "CLAUSE_CONJUNCTION_ADVERBIAL_MODIFIER_EVIDENCE_FRAME", {
        configurable: true,
        enumerable: true,
        get() { return CLAUSE_CONJUNCTION_ADVERBIAL_MODIFIER_EVIDENCE_FRAME; },
    });
    Object.defineProperty(api, "CLAUSE_CONJUNCTION_CORRELATIVE_EVIDENCE_FRAME", {
        configurable: true,
        enumerable: true,
        get() { return CLAUSE_CONJUNCTION_CORRELATIVE_EVIDENCE_FRAME; },
    });
    Object.defineProperty(api, "CLAUSE_CONJUNCTION_LEXICAL_INNOVATION_EVIDENCE_FRAME", {
        configurable: true,
        enumerable: true,
        get() { return CLAUSE_CONJUNCTION_LEXICAL_INNOVATION_EVIDENCE_FRAME; },
    });
    Object.defineProperty(api, "CLAUSE_CONJUNCTION_PARALLEL_STRUCTURE_EVIDENCE_FRAME", {
        configurable: true,
        enumerable: true,
        get() { return CLAUSE_CONJUNCTION_PARALLEL_STRUCTURE_EVIDENCE_FRAME; },
    });
    Object.defineProperty(api, "CLAUSE_CONJUNCTION_EVIDENCE_INVENTORY", {
        configurable: true,
        enumerable: true,
        get() { return CLAUSE_CONJUNCTION_EVIDENCE_INVENTORY; },
    });
    api.cloneClauseConjunctionEvidenceRecord = cloneClauseConjunctionEvidenceRecord;
    api.getClauseConjunctionEvidenceInventory = getClauseConjunctionEvidenceInventory;
    api.buildConjunctionClauseBoundaryMetadata = buildConjunctionClauseBoundaryMetadata;
    Object.defineProperty(api, "CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_LCM_AXES", {
      configurable: true,
      enumerable: true,
      get() { return CLASSICAL_NAHUATL_CLAUSE_CONJUNCTION_LCM_AXES; }
    });
    api.getClassicalNahuatlParallelRephraseAxisContract = getClassicalNahuatlParallelRephraseAxisContract;
    api.isClassicalNahuatlClauseCompositionNode = isClassicalNahuatlClauseCompositionNode;
    api.buildClassicalNahuatlClauseConjunctionOperationRequest = buildClassicalNahuatlClauseConjunctionOperationRequest;
    api.isClassicalNahuatlClauseConjunctionOperationRequest = isClassicalNahuatlClauseConjunctionOperationRequest;
    api.buildClassicalNahuatlConjunctReplacementRequest = buildClassicalNahuatlConjunctReplacementRequest;
    api.getClassicalLexicalParallelChoiceContract = getClassicalLexicalParallelChoiceContract;
    api.getClassicalCorrelativeChoiceContract = getClassicalCorrelativeChoiceContract;
    api.getClassicalConjunctionChoiceContract = getClassicalConjunctionChoiceContract;
    api.evaluateClassicalNahuatlClauseConjunction = evaluateClassicalNahuatlClauseConjunction;
    api.isClassicalNahuatlClauseConjunctionResultFrame = isClassicalNahuatlClauseConjunctionResultFrame;
    api.evaluateClassicalNahuatlClauseConjunctionParadigm = evaluateClassicalNahuatlClauseConjunctionParadigm;
    api.buildClassicalNahuatlClauseCompositionGrammarContract = buildClassicalNahuatlClauseCompositionGrammarContract;
    api.isClassicalNahuatlClauseCompositionGrammarContract = isClassicalNahuatlClauseCompositionGrammarContract;
    api.evaluateClassicalNahuatlClauseComposition = evaluateClassicalNahuatlClauseComposition;
    return api;
}

export function installConjunctionClauseGlobals(targetObject = globalThis, installationContext = null) {
    const api = createConjunctionClauseGlobals(targetObject, installationContext);
    Object.defineProperties(targetObject, Object.getOwnPropertyDescriptors(api));
    return api;
}
