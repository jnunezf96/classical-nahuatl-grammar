import {recordPortableSource} from '../../application/classical/portable_build_request.mjs';
// Canonical modern ESM module.

export function createClassicalNahuatlParticlesApi(
  targetObject = globalThis,
  installationContext = null
) {
    const CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION = 1;
    const CLASSICAL_NAHUATL_LESSON3_PROFILE_ID = "classical-nahuatl";
    const CLASSICAL_NAHUATL_LESSON3_SOURCE_DOCUMENT = "ANDREWS_TRANSCRIPTION_CANVAS.md";
    const CLASSICAL_NAHUATL_LESSON3_PARTICLE_AUTHORITY_NOTE = "Lesson 3 authorizes particle frames only; it does not authorize nuclear-clause formulas.";
    const issuedParticleSentenceLayerFrames = new WeakMap();
    const issuedParticleSentenceBindingFrames = new WeakSet();
    const issuedParticleSourceFrames = new WeakMap();
    const issuedParticleResultFrames = new WeakMap();
    const issuedParticleLexicalFactFrames = new WeakMap();
    const issuedParticleStructuralRoleFrames = new WeakMap();
    const issuedNegativeParticleSelectionFrames = new WeakMap();
    const negativeParticleSelectionCapability = Object.freeze({});
    const issuedParticleHonorificSourceFrames = new WeakMap();
    const issuedParticleHonorificResultFrames = new WeakMap();
    const grammarFrameOwnerCapability =
      installationContext?.grammarFrameOwnerCapability || null;
    const CLASSICAL_NAHUATL_LESSON3_CLAUSE_RELATION_MARKERS = Object.freeze({
      "l3-ca": "ca",
      "l3-cuix": "cuix",
      "l3-tla": "tla",
      "l3-ma": "ma",
      "l50-in-ma": "in-ma",
      "l3-e-vocative": "vocative-e",
      "l3-in": "in",
      "l3-mah": "mah",
      "l3-ahzo": "ahzo",
      "l3-in-tla": "in-tla",
      "l3-in-tla-zan": "in-tla",
      "l3-in-tla-za": "in-tla",
      "l3-in-tla-no-zo": "in-tla",
      "l50-in-tla-nel": "in-tla-nel",
      "l50-in-ma-nel": "in-ma-nel",
      "l50-ma-nel": "ma-nel",
      "l50-ma-nel-zan": "ma-nel-zan",
      "l50-ma-zan-nel": "ma-zan-nel",
      "l50-ma-nel-za": "ma-nel-za",
      "l50-ma-za-nel": "ma-za-nel",
      "l50-ma-tel-za": "ma-tel-za",
      "l50-ma-tel-za-yeh": "ma-tel-za-yeh",
      "l3-in-tla-ca": "in-tla",
      "l3-ma-zo": "ma-zo",
      "l3-ma-zo-tel": "ma-zo-tel",
      "l58-mah-ca": "mah-ca",
      "l58-quemah": "frozen-quemah",
      "l58-quemahca": "frozen-quemahca",
      "l58-nicca": "greeting-interjection",
      "l58-niltze": "vocative-greeting",
      "l58-nopohtze": "vocative-greeting",
      "l58-netle": "vocative-greeting",
      "l58-tahui": "greeting-interjection",
      "l58-ayo": "greeting-interjection",
      "l58-yeccue": "vocative-greeting",
      "l58-ane": "vocative-greeting",
      "l58-tocne": "vocative-greeting",
      "l58-nocne": "vocative-greeting",
      "l58-tlacah-ceh": "closed-surprise-exclamation",
      "l58-tlacah-zo": "open-surprise-exclamation",
      "l58-tlacah-zo-eh": "closed-surprise-exclamation",
      "l58-oc-eh": "haste-collocation",
      "l58-tia-oc-eh": "haste-collocation",
      "l58-ma-oc-eh": "haste-collocation",
      "l58-tia-cuel": "haste-collocation",
      "l58-tia-cuel-eh": "haste-collocation",
      "l58-tia-cuel-ehhuatl": "haste-collocation",
      "l58-ma-cuel": "haste-collocation",
      "l58-ma-cuel-eh": "haste-collocation",
      "l58-ma-cuel-ehhuatl": "haste-collocation",
      "l58-ma-ye-cuel": "haste-collocation",
      "l58-ma-ye-cuel-eh": "haste-collocation",
      "l58-tia-ye-cuel": "haste-collocation",
      "l58-tia-ye-cuel-eh": "haste-collocation"
    });
    // Andrews §3.4/§50.7–8 supply these dependent-clause uses. These are lexical
    // Source facts, not a permission inferred from a gloss or written prefix.
    const CLASSICAL_NAHUATL_PARTICLE_RELATIONAL_USES_BY_ID = Object.freeze({
      "l50-in-ma": Object.freeze({
        relation: "purpose", relationProfile: "",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.6.2",
      }),
      "l50-in-tla-nel": Object.freeze({
        relation: "concession", relationProfile: "in-tla-nel",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.8",
      }),
      "l50-in-ma-nel": Object.freeze({
        relation: "concession", relationProfile: "in-ma-nel",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.8",
      }),
      "l50-ma-nel": Object.freeze({
        relation: "concession", relationProfile: "in-ma-nel",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.8",
      }),
      "l50-ma-nel-zan": Object.freeze({
        relation: "concession", relationProfile: "at-least",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.8",
      }),
      "l50-ma-zan-nel": Object.freeze({
        relation: "concession", relationProfile: "at-least",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.8",
      }),
      "l50-ma-nel-za": Object.freeze({
        relation: "concession", relationProfile: "at-least",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.8",
      }),
      "l50-ma-za-nel": Object.freeze({
        relation: "concession", relationProfile: "at-least",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.8",
      }),
      "l50-ma-tel-za": Object.freeze({
        relation: "concession", relationProfile: "at-least",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.8",
      }),
      "l50-ma-tel-za-yeh": Object.freeze({
        relation: "concession", relationProfile: "at-least",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.8",
      }),
      "l3-in-tla-zan": Object.freeze({
        relation: "condition", relationProfile: "",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "3.4;50.7",
      }),
      "l3-in-tla-za": Object.freeze({
        relation: "condition", relationProfile: "",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "3.4;50.7",
      }),
      "l3-in-tla-no-zo": Object.freeze({
        relation: "condition", relationProfile: "",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "3.4;50.7",
      }),
      "l3-auh-in-tla": Object.freeze({
        relation: "condition", relationProfile: "",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "3.4;50.7;52.3",
        compositeRoles: Object.freeze({
          innerMarker: Object.freeze({memberStart: 1, memberCount: 2, semanticMarker: "in-tla"}),
          outerConjunctor: Object.freeze({memberStart: 0, memberCount: 1, semanticMarker: "auh",
            relation: "conjunction", coordinationRelation: "marked", clauseLevel: "principal"}),
        }),
      }),
      "l3-auh-in-tla-ca": Object.freeze({
        relation: "condition", relationProfile: "",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "3.4;50.7;52.3",
        compositeRoles: Object.freeze({
          innerMarker: Object.freeze({memberStart: 1, memberCount: 3, semanticMarker: "in-tla"}),
          outerConjunctor: Object.freeze({memberStart: 0, memberCount: 1, semanticMarker: "auh",
            relation: "conjunction", coordinationRelation: "marked", clauseLevel: "principal"}),
        }),
      }),
      "l3-ma-zo": Object.freeze({
        relation: "concession", relationProfile: "ma-zo",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.8",
      }),
      "l3-ma-zo-tel": Object.freeze({
        relation: "concession", relationProfile: "ma-zo-tel",
        hostRole: "adjoined", markerRole: "marker", degree: "nonadverbialized",
        selectedExternalUse: "dependent-clause-introduction", sourceSection: "50.8",
      }),
    });
    const CLASSICAL_NAHUATL_PARTICLE_SEGMENTS_BY_ID = Object.freeze({
      "l3-ax": Object.freeze(["ax", "ax"]),
      "l3-e-vocative": Object.freeze(["#e"]),
      "l3-ah-negative": Object.freeze(["ah#"]),
      "l3-ca-negative": Object.freeze(["ca#"]),
      "l3-ahzo": Object.freeze(["ah#", "zo"]),
      "l3-ma-cazo": Object.freeze(["mā", "ca#", "zo"]),
      "l3-ahtel": Object.freeze(["ah#", "tēl"]),
      "l3-aya": Object.freeze(["ah#", "ye"]),
      "l3-ma-caye": Object.freeze(["mā", "ca#", "ye"]),
      "l3-ma-caya": Object.freeze(["mā", "ca#", "ye"]),
      "l3-ahoc": Object.freeze(["ah#", "oc"]),
      "l3-ayoc": Object.freeze(["ah#", "yoc"]),
      "l3-aoc": Object.freeze(["ah#", "oc"]),
      "l3-ma-caoc": Object.freeze(["mā", "ca#", "oc"]),
      "l3-ma-cayoc": Object.freeze(["mā", "cay#", "oc"]),
      "l3-ahno": Object.freeze(["ah#", "nō"]),
      "l3-ma-cano": Object.freeze(["mā", "ca#", "nō"]),
      "l3-in-tla-ca": Object.freeze(["in", "tlā", "ca#"]),
      "l3-ma-cano-zo": Object.freeze(["mā", "ca#", "no", "zo"]),
      "l3-ahno-zo": Object.freeze(["ah#", "no", "zo"]),
      "l3-in-aya": Object.freeze(["in", "ah#", "ye"]),
      "l3-ahza-zo": Object.freeze(["ah#", "zā", "zo"]),
      "l3-ahza-zo-oc": Object.freeze(["ah#", "zā", "zo", "oc"]),
      "l3-ahzo-za": Object.freeze(["ah#", "zo", "zā"]),
      "l3-ahzo-zan": Object.freeze(["ah#", "zo", "zan"]),
      "l3-ahzo-ma": Object.freeze(["ah#", "zo", "mā"]),
      "l3-ihyo-ma": Object.freeze(["ihyo", "mā"]),
      "l3-ihyo-iyahua": Object.freeze(["ihyo", "iyahua"]),
      "l3-ahca-zo": Object.freeze(["ah#", "ca", "zo"]),
      "l3-ahzo-ca": Object.freeze(["ah#", "zo", "ca"]),
      "l3-ahzo-ah": Object.freeze(["ah#", "zo", "ah#"]),
      "l3-ahca-zo-ah": Object.freeze(["ah#", "ca", "zo", "ah#"]),
      "l3-ahzo-ca-ah": Object.freeze(["ah#", "zo", "ca", "ah#"]),
      "l3-auh-in-tla-ca": Object.freeze(["auh", "in", "tlā", "ca#"]),
      "l3-otzin": Object.freeze(["ō", "tzin"]),
      "l3-auhtzin": Object.freeze(["auh", "tzin"]),
      "l3-ca-no-zotzin": Object.freeze(["ca", "no", "zo", "tzin"]),
      "l58-mah-ca": Object.freeze(["mah", "ca#"]),
      "l58-quemah": Object.freeze(["quē", "mah"]),
      "l58-quemahca": Object.freeze(["quē", "mah", "ca#"]),
      "l58-oc-eh": Object.freeze(["oc", "eh"]),
      "l58-tia-oc-eh": Object.freeze(["tiā", "oc", "eh"]),
      "l58-ma-oc-eh": Object.freeze(["mā", "oc", "eh"]),
      "l58-tia-cuel": Object.freeze(["tiā", "cuēl"]),
      "l58-tia-cuel-eh": Object.freeze(["tiā", "cuēl", "eh"]),
      "l58-tia-cuel-ehhuatl": Object.freeze(["tiā", "cuēl", "ehhuātl"]),
      "l58-ma-cuel": Object.freeze(["mā", "cuēl"]),
      "l58-ma-cuel-eh": Object.freeze(["mā", "cuēl", "eh"]),
      "l58-ma-cuel-ehhuatl": Object.freeze(["mā", "cuēl", "ehhuātl"]),
      "l58-ma-ye-cuel": Object.freeze(["mā", "ye", "cuēl"]),
      "l58-ma-ye-cuel-eh": Object.freeze(["mā", "ye", "cuēl", "eh"]),
      "l58-tia-ye-cuel": Object.freeze(["tiā", "ye", "cuēl"]),
      "l58-tia-ye-cuel-eh": Object.freeze(["tiā", "ye", "cuēl", "eh"])
    });
    const CLASSICAL_NAHUATL_PARTICLE_CONTEXTUAL_VARIANTS_BY_ID = Object.freeze({
      "l3-ax": Object.freeze(["ax ax ax"]),
      "l58-oc-eh": Object.freeze(["oc yeh"]),
      "l58-tia-oc-eh": Object.freeze(["tiā oc yeh"]),
      "l58-ma-oc-eh": Object.freeze(["mā oc yeh"]),
      "l58-tia-cuel-eh": Object.freeze(["tiā cuēl yeh"]),
      "l58-tia-cuel-ehhuatl": Object.freeze(["tiā cuēl yehhuātl"]),
      "l58-ma-cuel-eh": Object.freeze(["mā cuēl yeh"]),
      "l58-ma-cuel-ehhuatl": Object.freeze(["mā cuēl yehhuātl"]),
      "l58-ma-ye-cuel-eh": Object.freeze(["mā ye cuēl yeh"]),
      "l58-tia-ye-cuel-eh": Object.freeze(["tiā ye cuēl yeh"])
    });
    const CLASSICAL_NAHUATL_PARTICLE_WRITTEN_BY_ID = Object.freeze({
      "l3-e-vocative": "é",
      "l3-ax": "ax ax",
      "l3-cuix": "cuix",
      "l3-ahtel": "ahtēl",
      "l3-ihyo-ma": "ihyo mā",
      "l3-ihyo-iyahua": "ihyo iyahua",
      "l58-mah-ca": "mah ca"
    });
    const CLASSICAL_NAHUATL_PARTICLE_EXTERNAL_AUTHORITY_KEYS =
      Object.freeze(new Set([
        "answer",
        "audit",
        "canvasexample",
        "display",
        "displaytext",
        "example",
        "formula",
        "formularecord",
        "formulastring",
        "lesson",
        "lessonmetadata",
        "lessonnumber",
        "metadata",
        "restored",
        "restoredstate",
        "result",
        "stored",
        "storedanswer",
        "sourcedocument",
        "sourceevidence",
        "surface",
        "surfaceforms",
        "surfacestring",
        "translation",
        "urlstate",
        "witness"
      ]));
    const CLASSICAL_NAHUATL_LESSON3_LEGAL_WITNESS_TAG_IDS = Object.freeze(["cn-l3-particle-inventory", "cn-l3-particle-separation", "cn-l3-functional-classes", "cn-l3-negativizing-particles", "cn-l3-particle-collocations", "cn-l3-honorificized-particles"]);
    const CLASSICAL_NAHUATL_PARTICLE_STRUCTURE_RULES = Object.freeze([Object.freeze({
      id: "classical-particle-minor-monomorphemic-unit",
      unitKind: "particle",
      lexicalRank: "minor",
      morphemeCount: 1,
      rule: "A particle is a minor lexical item and is monomorphemic."
    }), Object.freeze({
      id: "classical-particle-no-internal-morphology",
      internalMorphologicalStructure: "none",
      rule: "A single particle has no internal morphological structure."
    }), Object.freeze({
      id: "classical-particle-syllable-profile",
      normalSyllableCount: 1,
      exceptionalSyllableCount: 2,
      rule: "Particles are normally monosyllabic, with a small disyllabic inventory."
    }), Object.freeze({
      id: "classical-particle-clause-dependent-class",
      dependency: "close-to-nuclear-clause",
      exceptionClass: "clitic-like-particles",
      rule: "Some particles require close dependence on a nuclear clause."
    }), Object.freeze({
      id: "classical-vocative-particle-left-bound",
      particleId: "l3-e-vocative",
      placement: "written-suffixed-to-preceding-nominal-nuclear-clause",
      rule: "The vocative particle e is written attached to the preceding nominal nuclear clause."
    }), Object.freeze({
      id: "classical-dependent-particle-stress",
      dependencyDoesNotSuppressStress: true,
      rule: "Even a clause-dependent particle can bear stress."
    }), Object.freeze({
      id: "classical-vocative-particle-stress",
      particleId: "l3-e-vocative",
      stressed: true,
      rule: "The vocative particle e is stressed."
    }), Object.freeze({
      id: "classical-degenerate-clause-particle-classification",
      defaultClassification: "particle",
      reclassificationRequiresClearProof: true,
      rule: "A possible degenerate nuclear clause remains classified as a particle absent clear contrary proof."
    })]);
    const CLASSICAL_NAHUATL_LESSON3_NONPARTICLE_RANKS = Object.freeze({
      om: Object.freeze({
        candidate: "om",
        unitKind: "numeral-combination-morpheme",
        particleAllowed: false,
        meaning: "plus",
        construction: "numeral-combination"
      }),
      iuh: Object.freeze({
        candidate: "iuh",
        unitKind: "adverbialized-verbal-nuclear-clause",
        particleAllowed: false,
        meaning: "thus",
        sourceVerbstem: "(ihui)"
      }),
      "(ihui)": Object.freeze({
        candidate: "(ihui)",
        unitKind: "verbstem",
        particleAllowed: false,
        meaning: "to be thus"
      })
    });
    const CLASSICAL_NAHUATL_LESSON3_FUNCTIONAL_CLASS_RULES = Object.freeze([Object.freeze({
      id: "classical-particle-independent-utterance-limit",
      normalIndependentUtterance: false,
      exceptionsExist: true,
      rule: "Particles are not normally independent utterances, though specified exceptions exist."
    }), Object.freeze({
      id: "classical-particle-principal-clause-limit",
      normalPrincipalClause: false,
      exceptionsExist: true,
      rule: "Particles are not normally principal clauses, though specified exceptions exist."
    }), Object.freeze({
      id: "classical-particle-compound-embed-limit",
      normalCompoundEmbed: false,
      rule: "Particles rarely serve as compound-stem embeds, and some never do."
    }), Object.freeze({
      id: "classical-negative-ah-compound-embed-exception",
      particleId: "l3-ah-negative",
      compoundEmbedPossible: true,
      rule: "The negative particle ah can exceptionally occur inside a stem before another embed."
    }), Object.freeze({
      id: "classical-particle-matrix-stem-prohibition",
      matrixStemAllowed: false,
      rule: "A particle never serves as a matrix stem."
    }), Object.freeze({
      id: "classical-particle-typical-functions",
      functions: Object.freeze(["adverbial-modifier", "exclamation"]),
      rule: "Particles typically function as adverbial modifiers or exclamations."
    }), Object.freeze({
      id: "classical-particle-specialized-functions",
      specializedFunctionsExist: true,
      rule: "Some particle adverbial functions have specialized into other functions."
    }), Object.freeze({
      id: "classical-interjection-independent-utterance-distribution",
      functionScope: "interjection",
      mostCanOccurAlone: true,
      rule: "Most interjections may occur alone as utterances."
    }), Object.freeze({
      id: "cn-l3-32-particle-use-limits",
      section: "3.2",
      lineStart: 2037,
      lineEnd: 2042,
      exactWitness: "Particles never serve as\na matrix stem.",
      rule: "Particles are not normal independent principal clauses and never serve as a matrix stem.",
      particleAuthorityOnly: true
    }), Object.freeze({
      id: "cn-l3-32-clause-introducers",
      section: "3.2.1",
      lineStart: 2050,
      lineEnd: 2059,
      exactWitness: "1. Clause introducers:",
      functionScope: "clause-introducer",
      forms: Object.freeze(["ca", "cuix?", "tla", "ma", "o"]),
      rule: "These particles introduce clauses; this is particle-boundary authority, not clause generation authority."
    }), Object.freeze({
      id: "cn-l3-32-adjunctors",
      section: "3.2.2",
      lineStart: 2060,
      lineEnd: 2102,
      exactWitness: "2. Adjunctors (adjoined-clause introducers):",
      functionScope: "adjunctor",
      forms: Object.freeze(["in", "anca", "mah"]),
      rule: "Adjunctors mark adjoined material; the particle frame cannot decide the adjoined clause itself."
    }), Object.freeze({
      id: "cn-l3-32-conjunctor",
      section: "3.2.3",
      lineStart: 2103,
      lineEnd: 2104,
      exactWitness: "3. Clause and sentence conjunctor:",
      functionScope: "conjunctor",
      forms: Object.freeze(["auh"]),
      rule: "The conjunctor is a particle relation marker; it does not become a nuclear-clause predicate."
    }), Object.freeze({
      id: "cn-l3-32-adverbial-modifiers",
      section: "3.2.4",
      lineStart: 2105,
      lineEnd: 2125,
      exactWitness: "4. Adverbial modifiers:",
      functionScope: "adverbial-modifier",
      forms: Object.freeze(["mec", "nee", "tel", "oc", "zan", "za", "ye", "o#", "no", "zo", "quin", "ach", "at", "ac"]),
      rule: "Adverbial particles modify from the particle lane and do not occupy predicate-stem slots."
    }), Object.freeze({
      id: "cn-l3-32-interjections",
      section: "3.2.5",
      lineStart: 2126,
      lineEnd: 2152,
      exactWitness: "5. Interjections (most can occur alone as an utterance",
      functionScope: "interjection",
      forms: Object.freeze(["o", "#e", "a", "ax", "hue", "hueya", "ihyo", "no", "auh", "hui", "elele", "ahcua", "ye ye", "ih i", "yeya", "xi", "xiuh", "iye"]),
      rule: "Interjections can be utterance-level particles; that does not make them nuclear clauses."
    })]);
    const CLASSICAL_NAHUATL_LESSON3_NEGATIVIZING_PARTICLE_RULES = Object.freeze([Object.freeze({
      id: "cn-l3-33-negative-particle-set",
      section: "3.3",
      lineStart: 2153,
      lineEnd: 2156,
      exactWitness: "Nahuatl has two negative particles: ah# and ca#",
      forms: Object.freeze(["ah#", "ca#"]),
      rule: "Lesson 3 recognizes ah# and ca# as negativizing particles."
    }), Object.freeze({
      id: "cn-l3-33-prefixal-adverbs",
      section: "3.3",
      lineStart: 2153,
      lineEnd: 2156,
      exactWitness: "They are prefixal adverbs and therefore modify the item that is attached to their right",
      attachment: "bound-to-following",
      rule: "Negativizing particles attach to the item on their right as particle-prefix authority only."
    }), Object.freeze({
      id: "cn-l3-33-negative-prefixes-attach-to-particles",
      section: "3.3",
      attachmentTargets: Object.freeze(["particle", "other-right-hand-item"]),
      rule: "The negative particle prefixes may attach to another particle."
    }), Object.freeze({
      id: "cn-l3-33-ca-complementary-distribution",
      section: "3.3",
      lineStart: 2156,
      lineEnd: 2159,
      exactWitness: "ca# occurs only after the particles ma and tla",
      caLicensedAfter: Object.freeze(["ma", "tla", "mah"]),
      rule: "ca# requires a preceding ma, tla, or mah particle context; ah# is the elsewhere member."
    }), Object.freeze({
      id: "cn-l3-33-ca-written-as-prefix",
      section: "3.3",
      lineStart: 2171,
      lineEnd: 2174,
      exactWitness: "In these lessons ca# is treated as the prefix it is.",
      rule: "Traditional solid spelling is not authority; ca# remains a prefixal particle in the proof frame."
    }), Object.freeze({
      id: "cn-l3-33-solid-segmentation-violates-prefix-relation",
      section: "3.3",
      traditionalSolidSegmentationAuthorized: false,
      rule: "Joining ca to the preceding particle misrepresents its prefixal relation to following material."
    }), Object.freeze({
      id: "cn-l3-33-clause-ca-negative-ca-distinction",
      section: "3.3",
      identities: Object.freeze(["l3-ca", "l3-ca-negative"]),
      rule: "Clause-introducing ca and prefixal negative ca are distinct particle identities."
    })]);
    const CLASSICAL_NAHUATL_LESSON3_PARTICLE_COLLOCATION_RULES = Object.freeze([Object.freeze({
      id: "cn-l3-34-sequence",
      section: "3.4",
      lineStart: 2181,
      lineEnd: 2185,
      exactWitness: "Very frequently two or more particles are combined in sequence.",
      rule: "A collocation is a sequence of two or more particles."
    }), Object.freeze({
      id: "cn-l3-34-lexicalized-unit",
      section: "3.4",
      lexicalizationPossible: true,
      compositionalMeaningRequired: false,
      rule: "A particle collocation may lexicalize with a meaning not compositionally predictable from its members."
    }), Object.freeze({
      id: "cn-l3-34-fixed-order",
      section: "3.4",
      lineStart: 2181,
      lineEnd: 2185,
      exactWitness: "Normally they occur in a fixed order.",
      rule: "Lesson 3 collocation output must preserve the witnessed particle order."
    }), Object.freeze({
      id: "cn-l3-34-stress-group",
      section: "3.4",
      normalProsodicUnit: "stress-group",
      rule: "A particle collocation normally constitutes one stress group."
    }), Object.freeze({
      id: "cn-l3-34-nonfinal-no-shortening",
      section: "3.4",
      particleId: "l3-no-adverbial",
      context: "nonfinal-collocation-member",
      output: "no",
      rule: "Nonfinal nō in a particle collocation may lose vowel length."
    }), Object.freeze({
      id: "cn-l3-34-written-separately",
      section: "3.4",
      lineStart: 2185,
      lineEnd: 2188,
      exactWitness: "In these lessons the members of particle collocations are written separately.",
      rule: "Classical output keeps collocation members separate even when traditional spelling writes them solid."
    }), Object.freeze({
      id: "cn-l3-34-adjunctor-in-optional",
      section: "3.4",
      lineStart: 2189,
      lineEnd: 2191,
      exactWitness: "The adjunctor in is frequently\nthe first member",
      rule: "Initial in is collocation-member authority and does not itself build the subordinate clause."
    }), Object.freeze({
      id: "cn-l3-34-in-subordinates-following-material",
      section: "3.4",
      particleId: "l3-in",
      scope: "following-adjoined-material",
      rule: "Initial in marks the material it introduces as subordinate to another sentence part."
    }), Object.freeze({
      id: "cn-l3-34-in-tla-ca-prefix-segmentation",
      section: "3.4",
      collocationId: "l3-in-tla-ca",
      negativePrefixHost: "following-material",
      rule: "In in tlā ca, negative ca remains a right-attached prefix rather than joining tlā."
    }), Object.freeze({
      id: "cn-l3-34-za-zan-conjunction",
      section: "3.4",
      collocationId: "l3-za-zan",
      structure: "conjunction",
      writtenMembers: Object.freeze(["zā", "zan"]),
      rule: "The zā zan collocation is a conjunction structure whose members remain separate."
    }), Object.freeze({
      id: "cn-l3-34-collocational-ca-scope",
      section: "3.4",
      collocationalCaEquivalentTo: "zā",
      licensedCoMembers: Object.freeze(["ah#", "zo"]),
      rule: "Collocational ca is equivalent to zā only in collocations with ah and zo."
    })]);
    const CLASSICAL_NAHUATL_LESSON3_HONORIFICIZED_PARTICLE_RULES = Object.freeze([Object.freeze({
      id: "cn-l3-35-tzin-attaches-to-particle",
      section: "3.5",
      lineStart: 2239,
      lineEnd: 2243,
      exactWitness: "It can also be attached to a single\nparticle",
      rule: "(tzin)-tli- can attach to a single particle."
    }), Object.freeze({
      id: "cn-l3-35-tzin-final-collocation-member",
      section: "3.5",
      lineStart: 2241,
      lineEnd: 2244,
      exactWitness: "or to the final member of a particle collocation",
      rule: "When tzin attaches to the final member of a collocation, the whole collocation is honorificized."
    }), Object.freeze({
      id: "cn-l3-35-english-translation-limit",
      section: "3.5",
      lineStart: 2242,
      lineEnd: 2244,
      exactWitness: "There is no way to capture the honorific quality",
      rule: "English gloss cannot authorize or exhaust the honorific particle quality."
    }), Object.freeze({
      id: "cn-l3-35-tzin-affective-device",
      section: "3.5",
      sourceNounstem: "(tzin)-tli-",
      operation: "particle-honorificization",
      rule: "The affective matrix nounstem tzin supplies particle honorificization."
    })]);
    const CLASSICAL_NAHUATL_LESSON3_HONORIFICIZED_PARTICLE_EXAMPLES = Object.freeze([Object.freeze({
      sourceForm: "otzin",
      baseParticle: "o",
      finalMember: "o",
      honorificMarker: "tzin",
      hostKind: "single-particle",
      lineStart: 2245,
      lineEnd: 2245
    }), Object.freeze({
      sourceForm: "auhtzin",
      baseParticle: "auh",
      finalMember: "auh",
      honorificMarker: "tzin",
      hostKind: "single-particle",
      lineStart: 2246,
      lineEnd: 2246
    }), Object.freeze({
      sourceForm: "ca no zotzin",
      baseCollocation: "ca no zo",
      finalMember: "zo",
      honorificMarker: "tzin",
      hostKind: "collocation-final-member",
      lineStart: 2247,
      lineEnd: 2247
    })]);
    const CLASSICAL_NAHUATL_LESSON3_PARTICLE_SOURCE_ROWS = Object.freeze(`
l3-ca|ca|clause-introducer|clause-initial|3.2.1
l3-cuix|cuix?|clause-introducer|clause-initial|3.2.1
l3-tla|tlā|clause-introducer|clause-initial|3.2.1
l3-ma|mā|clause-introducer|clause-initial|3.2.1
l3-o-behold|ō|clause-introducer|clause-initial|3.2.1
l3-in|in|adjunctor|clause-initial|3.2.2
l3-anca|anca|adjunctor|clause-initial|3.2.2
l3-mah|mah|adjunctor|clause-initial|3.2.2
l3-auh-conjunctor|auh|conjunctor|clause-initial|3.2.3
l3-mec|mec|adverbial-modifier|floating|3.2.4
l3-nee|nec|adverbial-modifier|floating|3.2.4
l3-tel|tēl|adverbial-modifier|floating|3.2.4
l3-oc|oc|adverbial-modifier|floating|3.2.4
l3-zan|zan|adverbial-modifier|floating|3.2.4
l3-za|zā|adverbial-modifier|floating|3.2.4
l3-ye|ye|adverbial-modifier|floating|3.2.4
l3-o-antecessive|ō#|adverbial-modifier|bound-to-following|3.2.4
l3-no-adverbial|nō|adverbial-modifier|floating|3.2.4
l3-zo|zo|adverbial-modifier|floating|3.2.4
l3-quin|quin|adverbial-modifier|floating|3.2.4
l3-ach|ach|adverbial-modifier|floating|3.2.4
l3-at|at|adverbial-modifier|floating|3.2.4
l3-ac|ac|adverbial-modifier|floating|3.2.4
l3-o-interjection|o|interjection|independent-utterance|3.2.5
l3-e-vocative|#e|interjection|bound-to-previous|3.2.5
l3-a|a|interjection|independent-utterance|3.2.5
l3-ax|ax|interjection|independent-utterance|3.2.5
l3-hue|hue|interjection|independent-utterance|3.2.5
l3-hueya|hueya|interjection|independent-utterance|3.2.5
l3-yahua|yahua|interjection|independent-utterance|3.2.5
l3-ihyo|ihyo|interjection|independent-utterance|3.2.5
l3-no-interjection|nō|interjection|independent-utterance|3.2.5
l3-auh-interjection|āuh|interjection|independent-utterance|3.2.5
l3-hui|hui|interjection|independent-utterance|3.2.5
l3-elele|elele|interjection|independent-utterance|3.2.5
l3-elele-ay|elele ay ay ay|interjection|independent-utterance|3.2.5
l3-ahcua|ahcua|interjection|independent-utterance|3.2.5
l3-ye-ye|ye ye|interjection|independent-utterance|3.2.5
l3-ih-i|ih i|interjection|independent-utterance|3.2.5
l3-yeya|yeya|interjection|independent-utterance|3.2.5
l3-xi|xi|interjection|independent-utterance|3.2.5
l3-xiuh|xiuh|interjection|independent-utterance|3.2.5
l3-iye|iye|interjection|independent-utterance|3.2.5
l3-ah-negative|ah#|negation|bound-to-following|3.3
l3-ca-negative|ca#|negation|bound-to-following|3.3
l3-ahzo|ahzo|negation|independent-utterance|3.3
l3-ma-cazo|mā cazo|negation|collocation-sequence|3.3
l3-ahtel|ahtēl?|negation|floating|3.3
l3-aya|aya|negation|floating|3.3
l3-ma-caye|mā caye|negation|collocation-sequence|3.3
l3-ma-caya|mā caya|negation|collocation-sequence|3.3
l3-ahoc|ahoc|negation|floating|3.3
l3-ayoc|ayoc|negation|floating|3.3
l3-aoc|aoc|negation|floating|3.3
l3-ma-caoc|mā caoc|negation|collocation-sequence|3.3
l3-ma-cayoc|mā cayoc|negation|collocation-sequence|3.3
l3-ahno|ahnō|negation|floating|3.3
l3-ma-cano|mā canō|negation|collocation-sequence|3.3
l3-in-tla|in tlā|collocation|collocation-sequence|3.4
l3-in-tla-ca|in tlā ca#|collocation|collocation-sequence|3.4
l3-in-tla-zan|in tlā zan|collocation|collocation-sequence|3.4
l3-in-tla-za|in tlā zā|collocation|collocation-sequence|3.4
l3-in-aya|in aya|collocation|collocation-sequence|3.4
l3-in-tla-no-zo|in tlā no zo|collocation|collocation-sequence|3.4
l3-no-zo|no zo|collocation|collocation-sequence|3.4
l3-ahno-zo|ahno zo|collocation|collocation-sequence|3.4
l3-ma-cano-zo|mā cano zo|collocation|collocation-sequence|3.4
l3-no-zan|no zan|collocation|collocation-sequence|3.4
l3-za-zo|zā zo|collocation|collocation-sequence|3.4
l3-ahza-zo|ahzā zo|collocation|collocation-sequence|3.4
l3-ahza-zo-oc|ahzā zo oc|collocation|collocation-sequence|3.4
l3-ma-za-zo|mā zā zo|collocation|collocation-sequence|3.4
l3-za-zan|zā zan|collocation|collocation-sequence|3.4
l3-zan-no|zan no|collocation|collocation-sequence|3.4
l3-zan-ye-no|zan ye no|collocation|collocation-sequence|3.4
l3-ahzo-za|ahzo zā|collocation|collocation-sequence|3.4
l3-ahzo-zan|ahzo zan|collocation|collocation-sequence|3.4
l3-ahzo-ah|ahzo ah#|collocation|collocation-sequence|3.4
l3-ahzo-ma|ahzo mā|collocation|collocation-sequence|3.4
l3-oc-no|oc nō|collocation|collocation-sequence|3.4
l3-za-oc-no|zā oc nō|collocation|collocation-sequence|3.4
l3-auh-in-tla|auh in tlā|collocation|collocation-sequence|3.4
l3-auh-in-tla-ca|auh in tlā ca#|collocation|collocation-sequence|3.4
l3-ma-tel|mā tēl|collocation|collocation-sequence|3.4
l3-ma-zo|mā zo|collocation|collocation-sequence|3.4
l3-ma-zo-tel|mā zo tēl|collocation|collocation-sequence|3.4
l3-ihyo-ma|ihyo mā ... !|collocation|collocation-sequence|3.4
l3-ihyo-iyahua|ihyo iyahua!|collocation|collocation-sequence|3.4
l3-ahca-zo|ahca zo|collocation|collocation-sequence|3.4
l3-ahzo-ca|ahzo ca|collocation|collocation-sequence|3.4
l3-ahca-zo-ah|ahca zo ah#|collocation|collocation-sequence|3.4
l3-ahzo-ca-ah|ahzo ca ah#|collocation|collocation-sequence|3.4
l3-ca-no-zo|ca no zo|collocation|collocation-sequence|3.5
l3-otzin|ōtzin|honorificized|floating|3.5
l3-auhtzin|āuhtzin|honorificized|floating|3.5
l3-ca-no-zotzin|ca no zotzin|honorificized|collocation-sequence|3.5
l50-in-ma|in mā|collocation|clause-initial|50.6.2
l50-in-tla-nel|in tlā nel|collocation|clause-initial|50.8
l50-in-ma-nel|in mā nel|collocation|clause-initial|50.8
l50-ma-nel|mā nel|collocation|clause-initial|50.8
l50-ma-nel-zan|mā nel zan|collocation|clause-initial|50.8
l50-ma-zan-nel|mā zan nel|collocation|clause-initial|50.8
l50-ma-nel-za|mā nel zā|collocation|clause-initial|50.8
l50-ma-za-nel|mā zā nel|collocation|clause-initial|50.8
l50-ma-tel-za|mā tēl zā|collocation|clause-initial|50.8
l50-ma-tel-za-yeh|mā tēl zā yeh|collocation|clause-initial|50.8
l58-mah-ca|mah ca#|adjunctor|bound-to-following|58.4
l58-mah-camo|mah camō|adjunctor|bound-to-following|58.4
l3-camo|camō|collocation|collocation-sequence|58.4
l3-niman|niman|adverbial|floating|58.4
l58-quemah|quēmah|collocation|independent-utterance|58.4
l58-quemahca|quemahca|collocation|independent-utterance|58.4
l58-ah|ah|interjection|independent-utterance|58.3
l58-tlacuah|tlacuah|interjection|independent-utterance|58.3
l58-nicca|nicca|interjection|independent-utterance|58.3
l58-niltze|niltze|interjection|independent-utterance|58.3
l58-nopohtze|nopohtze|interjection|independent-utterance|58.3
l58-netle|netle|interjection|independent-utterance|58.3
l58-tahui|tahui|interjection|independent-utterance|58.3
l58-ayo|ayo|interjection|independent-utterance|58.3
l58-yeccue|yeccue|interjection|independent-utterance|58.3
l58-ane|ane|interjection|independent-utterance|58.3
l58-tocne|tocne|interjection|independent-utterance|58.3
l58-nocne|nocne|interjection|independent-utterance|58.3
l58-tlacah-ceh|tlacah ceh|collocation|independent-utterance|58.3
l58-tlacah-zo|tlacah zo|collocation|independent-utterance|58.3
l58-tlacah-zo-eh|tlacah zo eh|collocation|independent-utterance|58.3
l58-oc-eh|oc eh|collocation|independent-utterance|58.3
l58-tia-oc-eh|tiā oc eh|collocation|independent-utterance|58.3
l58-ma-oc-eh|mā oc eh|collocation|independent-utterance|58.3
l58-tia-cuel|tiā cuēl|collocation|independent-utterance|58.3
l58-tia-cuel-eh|tiā cuēl eh|collocation|independent-utterance|58.3
l58-tia-cuel-ehhuatl|tiā cuēl ehhuātl|collocation|independent-utterance|58.3
l58-ma-cuel|mā cuēl|collocation|independent-utterance|58.3
l58-ma-cuel-eh|mā cuēl eh|collocation|independent-utterance|58.3
l58-ma-cuel-ehhuatl|mā cuēl ehhuātl|collocation|independent-utterance|58.3
l58-ma-ye-cuel|mā ye cuēl|collocation|independent-utterance|58.3
l58-ma-ye-cuel-eh|mā ye cuēl eh|collocation|independent-utterance|58.3
l58-ma-ye-cuel-yehhuatl|mā ye cuēl yehhuātl|collocation|independent-utterance|58.3
l58-tia-ye-cuel|tiā ye cuēl|collocation|independent-utterance|58.3
l58-tia-ye-cuel-eh|tiā ye cuēl eh|collocation|independent-utterance|58.3
`.trim().split("\n").map(row => Object.freeze(row.split("|"))));
    const CLASSICAL_NAHUATL_PARTICLE_LEXICAL_FACT_ROWS = Object.freeze(`
l3-ca|indeed; in fact|principal-clause introducer; never a causal conjunction
l3-cuix|perhaps; perchance|interrogative clause introducer
l3-tla|if; in the event that; in case; provided that|conditional clause introducer
l3-ma|if only; would that|wish clause introducer
l3-o-behold|here is; here are; here you have; behold|presentative clause introducer
l3-in|context-selected adjunctor|optional adjoined-unit marker; not a determiner
l3-anca|therefore; consequently; hence; apparently; evidently|adjunctor expressing inference or consequence
l3-mah|as though; such that|adjunctor
l3-auh-conjunctor|and; but|clause and sentence conjunctor
l3-mec|then|adverbial modifier
l3-nee|then|adverbial modifier
l3-tel|nevertheless; despite that; otherwise|adverbial modifier
l3-oc|still; yet; for a little while; else; besides|adverbial modifier
l3-zan|only; just; nothing else but|unqualified restrictive adverbial modifier
l3-za|now only|diminutive-from-prior-state adverbial modifier
l3-ye|already; soon|soon with future tense
l3-o-antecessive|already|right-bound antecessive; licensed before a past-tense form
l3-no-adverbial|also|adverbial modifier
l3-zo|surely|meaning uncertain; follows mā or tlacah in nonnegative use
l3-quin|just now; presently|just now with past tense; presently with future tense
l3-ach|possibly; indeterminably; I do not know|adverbial modifier
l3-at|perhaps; maybe|variant of ac; distinct from interrogative pronoun āc
l3-ac|perhaps; maybe|variant of at; distinct from interrogative pronoun āc
l3-o-interjection|huh; really; is that a fact; oh; ouch; hey|surprise, pain, or vocative initiation
l3-e-vocative|O; Hey|male-address vocative; obligatorily left-bound; always stressed
l3-a|alas|interjection
l3-ax|alas; ouch; ow|normally doubled; may be tripled
l3-hue|alas|interjection
l3-hueya|alas|interjectional variant of hue
l3-yahua|alas|interjectional variant associated with hue
l3-ihyo|woe; alas|depression or dejection
l3-no-interjection|woe; alas|female-speaker interjection
l3-auh-interjection|good; so|approval, surprise, resignation, or indignation
l3-hui|wow; holy smoke; gracious|interjection
l3-elele|ow; ouch; oh|interjection
l3-elele-ay|ow; ouch; oh|expanded elele interjection
l3-ahcua|ouch; oh|interjection
l3-ye-ye|aha|detecting dishonest or improper action
l3-ih-i|aha|detecting dishonest or improper action
l3-yeya|aha|detecting dishonest or improper action
l3-xi|psst; hush|attention or silence interjection
l3-xiuh|shoo|frightening away animals
l3-iye|yes|affirmative interjection
l3-ah-negative|not|prefixal adverb; elsewhere negative outside licensed ca contexts
l3-ca-negative|not|prefixal adverb; requires preceding mā, tlā, or mah
l3-ahzo|perhaps|negativized particle; may stand as an utterance
l3-ma-cazo|if only perhaps; since; inasmuch as|fixed negative collocation
l3-ahtel|is it not clear; it cannot be otherwise|negativized particle
l3-aya|not yet|negativized particle
l3-ma-caye|if only not yet|fixed negative collocation
l3-ma-caya|if only not yet|variant of mā caye
l3-ahoc|no longer; not any more; not another|negativized particle
l3-ayoc|no longer; not any more; not another|variant of ahoc
l3-aoc|no longer; not any more; not another|variant of ahoc
l3-ma-caoc|if only no longer|ca may surface as cay before a vowel in some texts
l3-ma-cayoc|if only no longer|documentary variant of mā caoc with pre-vowel cay#
l3-ahno|not also; neither; not either; nor|negativized particle
l3-ma-cano|if only not also; if only neither|fixed negative collocation
l3-in-tla|if|optional initial adjunctor collocation
l3-in-tla-ca|if not|ca remains right-attached prefix and separate from tlā
l3-in-tla-zan|and if; if only; if just|no particle member means and
l3-in-tla-za|and if; and if still; but if now only|no particle member means and or but
l3-in-aya|before|collocation
l3-in-tla-no-zo|and if perhaps; by chance; maybe; but if|fixed-order collocation
l3-no-zo|either|nonfinal nō is shortened
l3-ahno-zo|neither|collocation
l3-ma-cano-zo|if only neither|collocation
l3-no-zan|still; up until now|nonfinal nō is shortened
l3-za-zo|-ever; no matter; any|fixed-order collocation
l3-ahza-zo|perhaps; maybe|fixed-order collocation
l3-ahza-zo-oc|perhaps still; perhaps another|elision may affect traditional spelling
l3-ma-za-zo|be that as it may; regardless|fixed-order collocation
l3-za-zan|any which way; foolishly; nonsensically|conjunctive collocation
l3-zan-no|likewise; by the same token; similarly|fixed-order collocation
l3-zan-ye-no|likewise; by the same token; similarly|fixed-order collocation
l3-ahzo-za|perhaps; maybe; possibly|fixed-order collocation
l3-ahzo-zan|perhaps; maybe; possibly|fixed-order collocation
l3-ahzo-ah|perhaps not|negative prefix attaches to following material
l3-ahzo-ma|perhaps|interrogative-like collocation
l3-oc-no|and moreover; and also; similarly|no member independently expresses and
l3-za-oc-no|even more so; furthermore|traditional spelling may reflect elision
l3-auh-in-tla|and if|fixed-order collocation
l3-auh-in-tla-ca|and if not|ca remains a prefixal negative
l3-ma-tel|let it nevertheless be; maybe it will be for the best|dilemma-response collocation
l3-ma-zo|even if; even though; although|fixed-order collocation
l3-ma-zo-tel|supposing that; let us assume that|fixed-order collocation
l3-ihyo-ma|oh if only|exclamatory collocation
l3-ihyo-iyahua|oh woe|exclamatory collocation
l3-ahca-zo|perhaps; maybe|collocational ca is equivalent to zā
l3-ahzo-ca|perhaps; maybe|collocational ca is equivalent to zā
l3-ahca-zo-ah|perhaps not; maybe not|collocational ca is equivalent to zā
l3-ahzo-ca-ah|perhaps not; maybe not|collocational ca is equivalent to zā
l3-ca-no-zo|thus it is|base collocation licensed for particle honorificization
l3-otzin|behold|honorificized single particle
l3-auhtzin|good; good|honorificized single particle
l3-ca-no-zotzin|thus it is|honorificizes the entire collocation through its final member
l50-in-tla-nel|if in truth; even if|concessive introductory collocation
l50-in-ma|in order that; lest|adjunctor plus mā; purpose with optative or admonitive VNC
l50-in-ma-nel|although; although in fact|concessive collocation with usual adjunctor in
l50-ma-nel|although; although in fact|concessive collocation without optional adjunctor in
l50-ma-nel-zan|although it may be only; at least|restrictive concession; unconditioned only
l50-ma-zan-nel|although it may be only; at least|restrictive concession; unconditioned only
l50-ma-nel-za|although it may be only; at least|restrictive concession; formerly more, now only
l50-ma-za-nel|although it may be only; at least|restrictive concession; formerly more, now only
l50-ma-tel-za|although it may be only; at least|restrictive concession; formerly more, now only
l50-ma-tel-za-yeh|although it may be only; at least|restrictive concession; formerly more, now only; intensified by yeh
`.trim().split("\n").map(row => Object.freeze(row.split("|"))));
    const CLASSICAL_NAHUATL_PARTICLE_LEXICAL_FACTS_BY_ID =
      Object.freeze(Object.fromEntries(
        CLASSICAL_NAHUATL_PARTICLE_LEXICAL_FACT_ROWS.map(
          ([particleId, meaningText, usageText]) => [
            particleId,
            Object.freeze({
              particleId,
              meanings: Object.freeze(
                meaningText.split(";").map(value => value.trim())
                  .filter(Boolean)
              ),
              usageFacts: Object.freeze(
                usageText.split(";").map(value => value.trim())
                  .filter(Boolean)
              ),
            }),
          ]
        )
      ));
    const CLASSICAL_NAHUATL_LESSON3_PARTICLE_GROUPS = Object.freeze([
      Object.freeze({ id: "lesson3-functional-classes", sectionPrefix: "3.2", sectionLabel: "3.2" }),
      Object.freeze({ id: "lesson3-negation", sectionPrefix: "3.3", sectionLabel: "3.3" }),
      Object.freeze({ id: "lesson3-collocations", sectionPrefix: "3.4", sectionLabel: "3.4" }),
      Object.freeze({ id: "lesson3-honorificized", sectionPrefix: "3.5", sectionLabel: "3.5" }),
      Object.freeze({ id: "lesson16-personal-pronominal-collocations", sectionPrefix: "16.", sectionLabel: "Lesson 16 collocations" }),
      Object.freeze({ id: "shared-later-particle-collocations", sectionPrefix: "58.", sectionLabel: "Shared collocations" })
    ]);
    function getClassicalNahuatlParticleRuntimeTarget() {
      return typeof targetObject !== "undefined" && targetObject || (typeof globalThis !== "undefined" ? globalThis : null);
    }
    function getClassicalNahuatlProfileWallFrame(options = {}) {
      const builder = getClassicalNahuatlParticleRuntimeTarget()?.buildClassicalNahuatlProfileWallFrame;
      if (typeof builder === "function") {
        return builder(CLASSICAL_NAHUATL_LESSON3_PROFILE_ID, {
          sourceDocument: options.sourceDocument || CLASSICAL_NAHUATL_LESSON3_SOURCE_DOCUMENT
        });
      }
      return {
        kind: "classical-nahuatl-profile-wall-frame",
        separationMechanism: "deployment-boundary",
        spellingInspection: "not-performed",
        sourceDocument: options.sourceDocument || CLASSICAL_NAHUATL_LESSON3_SOURCE_DOCUMENT,
      };
    }
    function normalizeClassicalNahuatlParticleLookupValue(value = "") {
      return String(value == null ? "" : value)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/gu, "")
        .trim()
        .toLowerCase()
        .replace(/[¡!?]/gu, "")
        .replace(/\u2026/gu, "...")
        .replace(/\s+/gu, " ");
    }
    function cloneClassicalNahuatlLesson3Rule(rule = {}) {
      const cloned = {
        ...rule
      };
      ["forms", "caLicensedAfter"].forEach(key => {
        if (Array.isArray(rule[key])) {
          cloned[key] = Array.from(rule[key]);
        }
      });
      return cloned;
    }
    function cloneClassicalNahuatlLesson3HonorificizedExample(example = {}) {
      return {
        ...example
      };
    }
    function getClassicalNahuatlFunctionalClassRules() {
      return CLASSICAL_NAHUATL_LESSON3_FUNCTIONAL_CLASS_RULES.map(cloneClassicalNahuatlLesson3Rule);
    }
    function getClassicalNahuatlNegativizingParticleRules() {
      return CLASSICAL_NAHUATL_LESSON3_NEGATIVIZING_PARTICLE_RULES.map(cloneClassicalNahuatlLesson3Rule);
    }
    function getClassicalNahuatlParticleStructureRules() {
      return CLASSICAL_NAHUATL_PARTICLE_STRUCTURE_RULES.map(cloneClassicalNahuatlLesson3Rule);
    }
    function getClassicalNahuatlParticleCollocationRules() {
      return CLASSICAL_NAHUATL_LESSON3_PARTICLE_COLLOCATION_RULES.map(cloneClassicalNahuatlLesson3Rule);
    }
    function getClassicalNahuatlHonorificizedParticleRules() {
      return CLASSICAL_NAHUATL_LESSON3_HONORIFICIZED_PARTICLE_RULES.map(cloneClassicalNahuatlLesson3Rule);
    }
    function getClassicalNahuatlHonorificizedParticleExamples() {
      return CLASSICAL_NAHUATL_LESSON3_HONORIFICIZED_PARTICLE_EXAMPLES.map(cloneClassicalNahuatlLesson3HonorificizedExample);
    }
    function getClassicalNahuatlParticleFunctionClassFrames() {
      return Array.from(new Set(
        CLASSICAL_NAHUATL_LESSON3_PARTICLE_SOURCE_ROWS.map(row => row[2])
      )).map(scope => ({
        kind: "classical-nahuatl-particle-particle-function-class-frame",
        scope,
        sourceAuthority: "Andrews transcription",
        sourceDocument: CLASSICAL_NAHUATL_LESSON3_SOURCE_DOCUMENT
      }));
    }
    function getClassicalNahuatlParticleGroups() {
      return CLASSICAL_NAHUATL_LESSON3_PARTICLE_GROUPS.map(group => ({
        ...group,
        label: group.sectionLabel,
        description: "",
        entryCount: CLASSICAL_NAHUATL_LESSON3_PARTICLE_SOURCE_ROWS
          .filter(row => row[4].startsWith(group.sectionPrefix)).length
      }));
    }
    function getClassicalNahuatlParticleSourceEntries(options = {}) {
      const limit = Number(options.limit || 0);
      const mapped = CLASSICAL_NAHUATL_LESSON3_PARTICLE_SOURCE_ROWS.map(row => {
        const [id, sourceForm, functionScope, placementScope, section] = row;
        const lexicalFacts =
          CLASSICAL_NAHUATL_PARTICLE_LEXICAL_FACTS_BY_ID[id] || null;
        const aliases = [sourceForm];
        const sourceFormulaSegments = CLASSICAL_NAHUATL_PARTICLE_SEGMENTS_BY_ID[id]
          || Object.freeze(
            sourceForm
              .replace(/[!?]+$/gu, "")
              .split(/\s+/gu)
              .filter(Boolean)
          );
        // Andrews §3.4 shortens nō only as a nonfinal collocation member.
        // Preserve the transcription as evidence while deriving final length.
        const formulaSegments = Object.freeze(sourceFormulaSegments.map((segment, index) =>
          functionScope === "collocation" && segment === "no" && index === sourceFormulaSegments.length - 1 ? "nō" : segment));
        return {
          kind: "classical-nahuatl-particle-entry",
          version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
          id,
          sourceForm,
          displayForm: sourceForm,
          aliases,
          formulaSegments,
          contextualVariants:
            CLASSICAL_NAHUATL_PARTICLE_CONTEXTUAL_VARIANTS_BY_ID[id] || [],
          lookupKeys: aliases.map(normalizeClassicalNahuatlParticleLookupValue).filter(Boolean).filter((value, index, list) => list.indexOf(value) === index),
          functionScope,
          functionClass: {
            kind: "classical-nahuatl-particle-function-class-frame",
            scope: functionScope
          },
          placement: {
            kind: "classical-nahuatl-particle-placement-frame",
            scope: placementScope
          },
          gloss: lexicalFacts?.meanings?.join("; ") || "",
          meanings: lexicalFacts?.meanings || Object.freeze([]),
          usageFacts: lexicalFacts?.usageFacts || Object.freeze([]),
          relationalUse: CLASSICAL_NAHUATL_PARTICLE_RELATIONAL_USES_BY_ID[id] || null,
          lexicalFactsDerivedByOwner: true,
          lexicalFactsUserSelectable: false,
          clauseComposable: Boolean(
            ["clause-introducer", "adjunctor", "conjunctor"]
              .includes(functionScope)
            && placementScope === "clause-initial"
          ),
          sentenceAdverbialComposable: Boolean(
            functionScope === "adverbial-modifier"
            && placementScope === "floating"
          ),
          curriculumCoordinate: section,
          curriculumCoordinateAuthority: false,
          outputLanguage: "Classical Nahuatl",
          orthographyPolicy: "transcription-direct",
          grammarGenerationAllowed: false,
          sourceFormAuthority: false,
          displayTextAuthority: false,
          particleOutputAllowed: Boolean(sourceForm)
        };
      });
      return limit > 0 ? mapped.slice(0, limit) : mapped;
    }
    function findClassicalNahuatlLesson3ParticleEntries(candidate = "") {
      const requested = String(candidate == null ? "" : candidate).trim();
      const lookup = normalizeClassicalNahuatlParticleLookupValue(candidate);
      if (!requested && !lookup) {
        return [];
      }
      if (requested.normalize("NFC") === "āc") {
        return [];
      }
      return getClassicalNahuatlParticleSourceEntries().filter(entry => entry.id === requested || entry.lookupKeys.includes(lookup));
    }
    function findClassicalNahuatlLesson3ParticleEntry(candidate = "") {
      return findClassicalNahuatlLesson3ParticleEntries(candidate)[0] || null;
    }
    function getClassicalNahuatlParticleEntries(options = {}) {
      return getClassicalNahuatlParticleSourceEntries(options);
    }
    function findClassicalNahuatlParticleEntries(candidate = "") {
      return findClassicalNahuatlLesson3ParticleEntries(candidate);
    }
    function findClassicalNahuatlParticleEntry(candidate = "") {
      return findClassicalNahuatlLesson3ParticleEntry(candidate);
    }
    function classifyClassicalNahuatlLesson3ParticleCandidate(candidate = "") {
      const requested = String(candidate == null ? "" : candidate).trim();
      const normalized = normalizeClassicalNahuatlParticleLookupValue(requested);
      const entry = findClassicalNahuatlLesson3ParticleEntry(requested);
      if (entry) {
        return freezeClassicalNahuatlLesson3ParticleResult({
          kind: "classical-nahuatl-lesson3-lexical-rank-frame",
          candidate: requested,
          unitKind: "particle",
          particleAllowed: true,
          particleId: entry.id,
          lexicalRank: "minor",
          monomorphemic: entry.formulaSegments.length === 1,
          internalMorphologicalStructure: entry.formulaSegments.length === 1
            ? "none"
            : "ordered-particle-collocation"
        });
      }
      const distinction = CLASSICAL_NAHUATL_LESSON3_NONPARTICLE_RANKS[
        normalized === "ihui" && /^\(/u.test(requested) ? "(ihui)" : normalized
      ] || null;
      return freezeClassicalNahuatlLesson3ParticleResult({
        kind: "classical-nahuatl-lesson3-lexical-rank-frame",
        candidate: requested,
        unitKind: distinction?.unitKind || "unlicensed",
        particleAllowed: false,
        particleId: "",
        lexicalRank: distinction ? "nonparticle" : "unknown",
        meaning: distinction?.meaning || "",
        construction: distinction?.construction || "",
        sourceVerbstem: distinction?.sourceVerbstem || ""
      });
    }
    function buildClassicalNahuatlParticleStructureFrame(entry = null) {
      return freezeClassicalNahuatlLesson3ParticleResult({
        kind: "classical-nahuatl-particle-structure-frame",
        particleId: entry?.id || "",
        unitKind: "particle",
        lexicalRank: "minor",
        monomorphemic: entry?.formulaSegments?.length === 1,
        internalMorphologicalStructure: entry?.formulaSegments?.length === 1
          ? "none"
          : "ordered-particle-collocation",
        normalSyllableCount: 1,
        exceptionalSyllableCount: 2,
        clauseDependence: entry?.placement?.scope === "bound-to-following"
          || entry?.placement?.scope === "bound-to-previous"
          || entry?.placement?.scope === "written-suffixed-to-preceding-nominal-nuclear-clause"
          ? "required"
          : "contextual",
        stressAllowedWhenDependent: true,
        degenerateClauseDefaultClassification: "particle",
        reclassificationRequiresClearProof: true,
        derivedFromTypedParticleIdentity: true,
        userSelectable: false
      });
    }
    function buildClassicalNahuatlParticleStructuralRoleFrame(entry = null, structuralRole = "") {
      const requestedRole = String(structuralRole || "").trim();
      if (!requestedRole) return null;
      const functionScope = entry?.functionScope || "";
      const permitted = requestedRole === "independent-utterance"
        ? functionScope === "interjection" || entry?.placement?.scope === "independent-utterance"
        : requestedRole === "principal-clause"
          ? false
          : requestedRole === "compound-embed"
            ? entry?.id === "l3-ah-negative"
            : requestedRole === "matrix-stem"
              ? false
              : requestedRole === "adverbial-modifier"
                ? functionScope === "adverbial-modifier"
                : requestedRole === "exclamation"
                  ? functionScope === "interjection"
                  : requestedRole === "clause-introducer"
                    ? functionScope === "clause-introducer"
                    : false;
      const frame = freezeClassicalNahuatlLesson3ParticleResult({
        kind: "classical-nahuatl-particle-structural-role-frame",
        particleId: entry?.id || "",
        requestedRole,
        permitted,
        functionScope,
        matrixStemAllowed: false,
        particleRemainsOutsideNuclearClause: true,
        decisionMadeByApplication: true,
        userSelectableRestriction: false
      });
      issuedParticleStructuralRoleFrames.set(frame, Object.freeze({
        particleId: frame.particleId,
        requestedRole,
        permitted,
        functionScope
      }));
      return frame;
    }
    function isClassicalNahuatlParticleStructuralRoleFrame(frame = null) {
      const receipt = frame && typeof frame === "object"
        ? issuedParticleStructuralRoleFrames.get(frame)
        : null;
      return Boolean(receipt
        && frame.kind === "classical-nahuatl-particle-structural-role-frame"
        && frame.particleId === receipt.particleId
        && frame.requestedRole === receipt.requestedRole
        && frame.permitted === receipt.permitted
        && frame.functionScope === receipt.functionScope
        && frame.matrixStemAllowed === false
        && frame.particleRemainsOutsideNuclearClause === true
        && frame.decisionMadeByApplication === true
        && frame.userSelectableRestriction === false
        && Object.isFrozen(frame));
    }
    const negativeSentenceKinds=Object.freeze(["statement", "question", "exclamation", "wish", "command", "admonition"]);
    function particleChoiceField(choiceId,values,authoredValue,selectedValue,options={}) {
      return freezeClassicalNahuatlLesson3ParticleResult({choiceId,inputKind:"enum",requestPath:[choiceId],authoredValue,selectedValue,
        applicable:true,editable:true,options:values.map(value=>typeof value==="object"?value:{optionId:value,availabilityStatus:"available"}),...options});
    }
    function particleChoiceProjection(fields) {
      return Object.freeze(Object.fromEntries([...new Set(["sentenceKind","adverbialId","honorificized","speakerGender",...Object.keys(fields)])].map(key=>
        [key,fields[key] || particleChoiceField(key,[],undefined,undefined,{applicable:false,editable:false})])));
    }
    function selectClassicalNahuatlNegativeParticleFrame(request = {}) {
      const allowedKeys = new Set([
        "polarity",
        "precedingParticleId",
        "precedingParticleResultFrame",
        "sentenceKind"
      ]);
      const unexpectedKey = Reflect.ownKeys(request || {})
        .map(String)
        .find(key => !allowedKeys.has(key));
      const polarity = String(request?.polarity || "negative").trim();
      const requestedPrecedingParticleId = String(
        request?.precedingParticleId || ""
      ).trim();
      const precedingParticleResultFrame =
        request?.precedingParticleResultFrame || null;
      const precedingParticleResultSupplied = Boolean(
        precedingParticleResultFrame
      );
      const precedingParticleResultAuthorized =
        !precedingParticleResultSupplied
        || isClassicalNahuatlParticleResultFrame(
          precedingParticleResultFrame
        );
      const precedingParticleInputsConflict = Boolean(
        precedingParticleResultSupplied
        && requestedPrecedingParticleId
      );
      const precedingParticleId = precedingParticleResultSupplied
        && precedingParticleResultAuthorized
        ? precedingParticleResultFrame.particleId
        : requestedPrecedingParticleId;
      const sentenceKind = String(request?.sentenceKind || "statement").trim();
      const sentenceKindAllowed=negativeSentenceKinds.includes(sentenceKind);
      const caAfterMah = precedingParticleId === "l3-mah";
      const caAfterWishOrCommandParticle = ["l3-ma", "l3-tla"]
        .includes(precedingParticleId)
        && ["wish", "command"].includes(sentenceKind);
      const caContext = caAfterMah || caAfterWishOrCommandParticle;
      const selectedParticleId = caContext
        ? "l3-ca-negative"
        : "l3-ah-negative";
      const precedingSourceFrame = precedingParticleResultSupplied
        && precedingParticleResultAuthorized
        ? precedingParticleResultFrame.sourceFrame
        : caContext
          ? buildClassicalNahuatlParticleSourceFrame(precedingParticleId)
          : null;
      const sourceFrame = buildClassicalNahuatlParticleSourceFrame(
        selectedParticleId
      );
      const particleResultFrame = unexpectedKey
        || !sentenceKindAllowed
        || precedingParticleInputsConflict
        || !precedingParticleResultAuthorized
        || polarity !== "negative"
        ? null
        : buildClassicalNahuatlParticleResultFrame(sourceFrame, caContext
          ? { precedingParticleSourceFrame: precedingSourceFrame }
          : {}, negativeParticleSelectionCapability);
      const authorized = !unexpectedKey
        && sentenceKindAllowed
        && !precedingParticleInputsConflict
        && precedingParticleResultAuthorized
        && polarity === "negative"
        && isClassicalNahuatlParticleResultFrame(particleResultFrame);
      const frame = freezeClassicalNahuatlLesson3ParticleResult({
        kind: "classical-nahuatl-negative-particle-selection-frame",
        version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
        authorizationStatus: authorized ? "authorized" : "blocked",
        blockReason: authorized
          ? ""
          : unexpectedKey
            ? `classical-negative-particle-option-forbidden:${unexpectedKey}`
            : !sentenceKindAllowed
              ? "classical-negative-particle-sentence-kind-not-offered"
            : precedingParticleInputsConflict
              ? "classical-negative-particle-preceding-result-and-id-are-mutually-exclusive"
              : !precedingParticleResultAuthorized
                ? "classical-particle-owner-issued-result-required"
            : polarity !== "negative"
              ? "classical-negative-particle-negative-intent-required"
              : particleResultFrame?.blockReason
                || "classical-negative-particle-result-required",
        polarity,
        precedingParticleId,
        sentenceKind,
        choiceOptionProjection:particleChoiceProjection({sentenceKind:particleChoiceField("sentenceKind",
          !unexpectedKey && !precedingParticleInputsConflict && precedingParticleResultAuthorized ? negativeSentenceKinds : [],request.sentenceKind,sentenceKind)}),
        selectedParticleId: authorized ? selectedParticleId : "",
        selectionRule: caAfterMah
          ? "ca-after-mah"
          : caAfterWishOrCommandParticle
            ? "ca-after-ma-or-tla-in-wish-or-command"
          : sentenceKind === "admonition" && precedingParticleId === "l3-ma"
            ? "ah-after-ma-in-admonition"
            : "ah-elsewhere",
        sourceFrame: authorized ? sourceFrame : null,
        precedingSourceFrame: authorized ? precedingSourceFrame : null,
        precedingParticleResultFrame:
          authorized && precedingParticleResultSupplied
            ? precedingParticleResultFrame
            : null,
        particleResultFrame: authorized ? particleResultFrame : null,
        formula: authorized ? particleResultFrame.formula : "",
        surface: authorized ? particleResultFrame.surface : "",
        selectedByApplication: true,
        userSelectableAllomorph: false,
        callerSuppliedSurfaceAuthority: false,
        callerSuppliedFormulaAuthority: false
      });
      if (authorized) recordPortableSource(frame, "particle:negative-selection-source", [request]);
      issuedNegativeParticleSelectionFrames.set(frame, Object.freeze({
        authorized,
        sourceFrame: frame.sourceFrame,
        precedingSourceFrame: frame.precedingSourceFrame,
        precedingParticleResultFrame:
          frame.precedingParticleResultFrame,
        particleResultFrame: frame.particleResultFrame,
        selectedParticleId: frame.selectedParticleId,
        formula: frame.formula,
        surface: frame.surface
      }));
      return frame;
    }
    function isClassicalNahuatlNegativeParticleSelectionFrame(frame = null) {
      const receipt = frame && typeof frame === "object"
        ? issuedNegativeParticleSelectionFrames.get(frame)
        : null;
      return Boolean(receipt
        && frame.kind === "classical-nahuatl-negative-particle-selection-frame"
        && frame.authorizationStatus === (receipt.authorized ? "authorized" : "blocked")
        && frame.sourceFrame === receipt.sourceFrame
        && frame.precedingSourceFrame === receipt.precedingSourceFrame
        && frame.precedingParticleResultFrame
          === receipt.precedingParticleResultFrame
        && frame.particleResultFrame === receipt.particleResultFrame
        && frame.selectedParticleId === receipt.selectedParticleId
        && frame.formula === receipt.formula
        && frame.surface === receipt.surface
        && frame.selectedByApplication === true
        && frame.userSelectableAllomorph === false
        && frame.callerSuppliedSurfaceAuthority === false
        && frame.callerSuppliedFormulaAuthority === false
        && Object.isFrozen(frame));
    }
    // §3.3: join only an authenticated contextual selection and a genuine
    // following particle whose typed sequence is licensed by the inventory.
    function buildClassicalNahuatlNegativeParticleAttachment(request = {}) {
      const selection = request.negativeSelectionFrame;
      const following = request.followingParticleResultFrame;
      const valid = Reflect.ownKeys(request).every(key =>
        ["negativeSelectionFrame", "followingParticleResultFrame"].includes(key))
        && isClassicalNahuatlNegativeParticleSelectionFrame(selection)
        && selection.authorizationStatus === "authorized"
        && isClassicalNahuatlParticleResultFrame(selection.precedingParticleResultFrame)
        && isClassicalNahuatlParticleResultFrame(following)
        && !following.negativeSelectionFrame;
      const segments = valid ? [
        ...selection.precedingParticleResultFrame.formulaSegments,
        ...selection.particleResultFrame.formulaSegments,
        ...following.formulaSegments
      ] : [];
      const matches = valid ? getClassicalNahuatlParticleSourceEntries().filter(entry =>
        entry.curriculumCoordinate === "3.3"
        && entry.formulaSegments.length === segments.length
        && entry.formulaSegments.every((segment, index) => segment === segments[index])) : [];
      if (matches.length !== 1) return Object.freeze({
        kind: "classical-nahuatl-particle-result-frame", authorizationStatus: "blocked",
        blockReason: "classical-negative-attachment-authentic-context-and-licensed-following-particle-required"
      });
      const lexical = buildClassicalNahuatlParticleResultFrame(
        buildClassicalNahuatlParticleSourceFrame(matches[0].id));
      if (!isClassicalNahuatlParticleResultFrame(lexical)) return lexical;
      const result = Object.freeze({...lexical, negativeSelectionFrame: selection,
        followingParticleResultFrame: following});
      issuedParticleResultFrames.set(result, Object.freeze({
        ...issuedParticleResultFrames.get(lexical), negativeSelectionFrame: selection,
        followingParticleResultFrame: following}));
      return result;
    }
    function freezeClassicalNahuatlLesson3ParticleResult(value, seen = new Set()) {
      if (!value || typeof value !== "object" || Object.isFrozen(value) || seen.has(value)) {
        return value;
      }
      seen.add(value);
      Object.values(value).forEach(child => {
        freezeClassicalNahuatlLesson3ParticleResult(child, seen);
      });
      return Object.freeze(value);
    }
    // Only the freshly constructed standalone particle grammar graph passes
    // here. Its generic frame containers are shallow-frozen, but all mutable
    // descendants were created for this particle; the retained Source is issued.
    function freezeOwnedParticleGrammarGraph(value, seen = new Set()) {
      if (!value || typeof value !== "object" || seen.has(value)) return value;
      seen.add(value);
      Object.values(value).forEach(child => freezeOwnedParticleGrammarGraph(child, seen));
      return Object.freeze(value);
    }
    function freezeOwnedParticleEntrySnapshot(entry) {
      if (!entry) return entry;
      // Contextual variants can reference an inventory array: detach it before
      // freezing the otherwise fresh presentation metadata.
      return freezeClassicalNahuatlLesson3ParticleResult({
        ...entry, contextualVariants: Array.from(entry.contextualVariants || []),
      });
    }
    function findClassicalNahuatlLesson3ExternalAuthorityPath(
      value,
      path = "request",
      seen = new WeakSet()
    ) {
      if (!value || typeof value !== "object" || seen.has(value)) {
        return "";
      }
      seen.add(value);
      for (const key of Reflect.ownKeys(value)) {
        const descriptor = Object.getOwnPropertyDescriptor(value, key);
        const keyText = String(key);
        const normalizedKey = keyText.toLowerCase().replace(/[^a-z]/gu, "");
        const childPath = `${path}.${keyText}`;
        if (!descriptor || descriptor.get || descriptor.set) {
          return `${childPath}:accessor`;
        }
        if (
          CLASSICAL_NAHUATL_PARTICLE_EXTERNAL_AUTHORITY_KEYS
            .has(normalizedKey)
        ) {
          return childPath;
        }
        if (Object.prototype.hasOwnProperty.call(descriptor, "value")) {
          const nested = findClassicalNahuatlLesson3ExternalAuthorityPath(
            descriptor.value,
            childPath,
            seen
          );
          if (nested) return nested;
        }
      }
      return "";
    }
    function buildBlockedClassicalNahuatlParticleSourceFrame(blockReason) {
      return freezeClassicalNahuatlLesson3ParticleResult({
        kind: "classical-nahuatl-particle-source-frame",
        version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
        authorizationStatus: "blocked",
        blockReason,
        particleId: "",
        constituents: Object.freeze([]),
        sourceConstituentsOnly: true,
        lexicalFactsUserSelectable: false,
        callerSuppliedAuthorityAccepted: false,
        externalProjectionAuthorityAccepted: false,
        pedagogicalIndexAccepted: false
      });
    }
    function buildClassicalNahuatlParticleSourceFrame(candidate = "") {
      if (
        candidate
        && typeof candidate === "object"
        && issuedParticleSourceFrames.has(candidate)
      ) {
        return candidate;
      }
      if (candidate && typeof candidate === "object") {
        const authorityPath =
          findClassicalNahuatlLesson3ExternalAuthorityPath(candidate);
        return buildBlockedClassicalNahuatlParticleSourceFrame(
          authorityPath
            ? `classical-particle-external-authority-forbidden:${authorityPath}`
            : "classical-particle-source-selection-must-be-lexical-identity"
        );
      }
      const requested = String(candidate == null ? "" : candidate).trim();
      if (!requested) {
        return buildBlockedClassicalNahuatlParticleSourceFrame(
          "classical-particle-identity-required"
        );
      }
      const entries = findClassicalNahuatlLesson3ParticleEntries(requested);
      if (entries.length !== 1) {
        return buildBlockedClassicalNahuatlParticleSourceFrame(
          entries.length > 1
            ? "classical-particle-identity-ambiguous"
            : "classical-particle-identity-not-licensed"
        );
      }
      const entry = entries[0];
      if (entry.functionScope === "honorificized") {
        return buildBlockedClassicalNahuatlParticleSourceFrame(
          "classical-particle-honorific-formation-required"
        );
      }
      const particleId = entry.id;
      const constituents = Object.freeze(
        Array.from(entry.formulaSegments || []).map((segment, index) =>
          Object.freeze({
            role: entry.formulaSegments.length > 1
              ? `particle-member-${index + 1}`
              : "particle",
            value: segment,
          })
        )
      );
      const sourceFrame =
        freezeClassicalNahuatlLesson3ParticleResult({
          kind: "classical-nahuatl-particle-source-frame",
          version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
          authorizationStatus: "authorized",
          blockReason: "",
          particleId,
          constituents,
          sourceConstituentsOnly: true,
          lexicalFactsDerivedByOwner: true,
          lexicalFactsUserSelectable: false,
          callerSuppliedAuthorityAccepted: false,
          externalProjectionAuthorityAccepted: false,
          pedagogicalIndexAccepted: false
        });
      issuedParticleSourceFrames.set(
        sourceFrame,
        Object.freeze({ particleId, constituents })
      );
      recordPortableSource(sourceFrame, 'particle:source', [requested]);
      return sourceFrame;
    }
    function isClassicalNahuatlParticleSourceFrame(frame = null) {
      const receipt = frame && typeof frame === "object"
        ? issuedParticleSourceFrames.get(frame)
        : null;
      return Boolean(
        receipt
        && frame.kind === "classical-nahuatl-particle-source-frame"
        && frame.version === CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION
        && frame.authorizationStatus === "authorized"
        && frame.blockReason === ""
        && frame.particleId === receipt.particleId
        && frame.constituents === receipt.constituents
        && Array.isArray(frame.constituents)
        && frame.constituents.length > 0
        && frame.sourceConstituentsOnly === true
        && frame.lexicalFactsDerivedByOwner === true
        && frame.lexicalFactsUserSelectable === false
        && frame.callerSuppliedAuthorityAccepted === false
        && frame.externalProjectionAuthorityAccepted === false
        && frame.pedagogicalIndexAccepted === false
        && Object.isFrozen(frame)
      );
    }
    function getClassicalNahuatlParticleWrittenSurface(entry = null) {
      if (!entry) return "";
      if (
        Object.prototype.hasOwnProperty.call(
          CLASSICAL_NAHUATL_PARTICLE_WRITTEN_BY_ID,
          entry.id
        )
      ) {
        return CLASSICAL_NAHUATL_PARTICLE_WRITTEN_BY_ID[entry.id];
      }
      return String(entry.sourceForm || "")
        .split(/\s+/gu)
        .map((segment, index, segments) => {
          const written = segment.replace(/^#|#$/gu, "");
          return entry.functionScope === "collocation" && written === "no" && index === segments.length - 1 ? "nō" : written;
        })
        .join(" ");
    }
    function formatClassicalNahuatlParticleFormulaSegments(segments = []) {
      return Array.from(segments || []).reduce((formula, rawSegment) => {
        const segment = String(rawSegment || "");
        if (!segment) return formula;
        if (!formula) return segment;
        const attachesToLeft = segment.startsWith("#");
        const precedingAttachesRight = formula.endsWith("#");
        return `${formula}${attachesToLeft || precedingAttachesRight ? "" : " "}${segment}`;
      }, "");
    }
    function buildClassicalNahuatlParticleLexicalFactFrame(entry = null) {
      if (!entry || !entry.id) {
        return null;
      }
      const lexicalFacts =
        CLASSICAL_NAHUATL_PARTICLE_LEXICAL_FACTS_BY_ID[entry.id] || null;
      const formulaSegments = Object.freeze(
        Array.from(entry.formulaSegments || [])
      );
      const adjunctorProfile = entry.id === "l3-in"
        ? freezeClassicalNahuatlLesson3ParticleResult({
            category: "adjunctor",
            contextualTranslation: true,
            adjoinedUnitMarking: "almost-always-optional",
            adjoinedUnitScope: Object.freeze(["single-item", "multi-item-sequence"]),
            determinerStatus: "not-a-determiner",
            nounstemDefinitenessContrast: "absent",
            grammarUnit: "nuclear-clause",
            nounstemActualizationRequirement: Object.freeze([
              "nominal-nuclear-clause",
              "embed",
            ]),
            actualizationDeterminerPosition: "none",
            ceSemanticAnalysis: "nominal-nuclear-clause-one-in-number",
          })
        : null;
      const vocativeProfile = entry.id === "l3-e-vocative"
        ? freezeClassicalNahuatlLesson3ParticleResult({
            function: "vocative-direct-address",
            speakerGender: "male",
            attachmentHost: "preceding-nominal-nuclear-clause",
            pronunciationAttachment: "obligatory",
            writingAttachment: "obligatory",
            stressBehavior: "attracts-stress",
            writtenStressAccent: "required-unique-item",
            boundaryNotation: "hash-marks-obligatory-attachment-to-preceding-item",
          })
        : null;
      const antecessiveProfile = entry.id === "l3-o-antecessive"
        ? freezeClassicalNahuatlLesson3ParticleResult({
            pronunciationAttachment: "obligatory-to-following-item",
            writingAttachment: "obligatory-to-following-item",
            boundaryNotation: "hash-marks-obligatory-attachment-to-following-item",
            licensedTenseDomain: Object.freeze(["preterit", "imperfect", "past-optative"]),
            placementRelativeToPastVnc: Object.freeze(["immediate", "nonimmediate"]),
            defaultEnglishTensePreference: "perfect",
            untranslatedWhenPerfectRenderingUnwarranted: true,
          })
        : null;
      const speakerProfile = entry.id === "l3-e-vocative"
        ? freezeClassicalNahuatlLesson3ParticleResult({
            requiredSpeakerGender: "male",
            restrictionEnforcedByApplication: true,
          })
        : entry.id === "l3-no-interjection"
          ? freezeClassicalNahuatlLesson3ParticleResult({
              requiredSpeakerGender: "female",
              restrictionEnforcedByApplication: true,
            })
          : null;
      // These are lexical operator uses, not proof of the temporal reading of
      // an arbitrary clause. The actual owning attachment supplies that use.
      const temporalUse = ["l3-mec", "l3-nee", "l3-niman", "l3-oc", "l3-ye", "l3-aya"].includes(entry.id)
        ? Object.freeze({domain: "time", contextualReadingRequired: true,
            // §50.2.1 retains ye iuh/iuhqui under implicit temporal reading;
            // §50.2.2 explicitly identifies oc/aya inside the adjunct.
            adjoinedExplicitIndicator: ["l3-oc", "l3-aya"].includes(entry.id),
            principalCorroboratingElement: true,
            sourceAuthority: "lexical-operator", generationAuthority: false})
        : null;
      const frame = freezeClassicalNahuatlLesson3ParticleResult({
        kind: "classical-nahuatl-particle-lexical-fact-frame",
        version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
        authorizationStatus: "authorized",
        blockReason: "",
        particleId: entry.id,
        unitStructure: formulaSegments.length > 1
          ? "particle-collocation"
          : "single-particle",
        formulaSegments,
        invariant: true,
        paradigmatic: false,
        internalMorphologicalStructure:
          formulaSegments.length > 1
            ? "ordered-particle-members"
            : "none",
        meanings: lexicalFacts?.meanings || Object.freeze([]),
        usageFacts: lexicalFacts?.usageFacts || Object.freeze([]),
        functionScope: entry.functionScope,
        placementScope: entry.placement?.scope || "",
        relationalUse: CLASSICAL_NAHUATL_PARTICLE_RELATIONAL_USES_BY_ID[entry.id] || null,
        adjunctorProfile,
        vocativeProfile,
        antecessiveProfile,
        speakerProfile,
        temporalUse,
        readOnly: true,
        userSelectable: false,
        generationAuthority: false,
        callerSuppliedAuthorityAccepted: false,
        lessonMetadataAuthority: false,
        translationAuthority: false,
        documentaryEvidenceAuthority: false,
      });
      issuedParticleLexicalFactFrames.set(
        frame,
        Object.freeze({
          particleId: entry.id,
          formulaSegments: frame.formulaSegments,
          meanings: frame.meanings,
          usageFacts: frame.usageFacts,
          relationalUse: frame.relationalUse,
          adjunctorProfile: frame.adjunctorProfile,
          vocativeProfile: frame.vocativeProfile,
          speakerProfile: frame.speakerProfile,
          temporalUse: frame.temporalUse,
        })
      );
      return frame;
    }
    function isClassicalNahuatlParticleLexicalFactFrame(frame = null) {
      const receipt = frame && typeof frame === "object"
        ? issuedParticleLexicalFactFrames.get(frame)
        : null;
      return Boolean(
        receipt
        && frame.kind
          === "classical-nahuatl-particle-lexical-fact-frame"
        && frame.authorizationStatus === "authorized"
        && frame.blockReason === ""
        && frame.particleId === receipt.particleId
        && frame.formulaSegments === receipt.formulaSegments
        && frame.meanings === receipt.meanings
        && frame.usageFacts === receipt.usageFacts
        && frame.relationalUse === receipt.relationalUse
        && frame.adjunctorProfile === receipt.adjunctorProfile
        && frame.vocativeProfile === receipt.vocativeProfile
        && frame.speakerProfile === receipt.speakerProfile
        && frame.temporalUse === receipt.temporalUse
        && frame.invariant === true
        && frame.paradigmatic === false
        && frame.readOnly === true
        && frame.userSelectable === false
        && frame.generationAuthority === false
        && frame.callerSuppliedAuthorityAccepted === false
        && frame.lessonMetadataAuthority === false
        && frame.translationAuthority === false
        && frame.documentaryEvidenceAuthority === false
        && Object.isFrozen(frame)
      );
    }
    // Project only the lexical speaker requirement. This neither evaluates a
    // host nor grants sentence composition, honorific, or wish-carrier grammar.
    function getClassicalNahuatlSentenceParticleSpeakerAvailability(particleId = "", speakerGender = "unspecified") {
      const entry = getClassicalNahuatlParticleSourceEntries()
        .find(candidate => candidate.id === particleId) || null;
      const facts = buildClassicalNahuatlParticleLexicalFactFrame(entry);
      const registered = isClassicalNahuatlParticleLexicalFactFrame(facts);
      const requiredSpeakerGender = registered
        ? facts.speakerProfile?.requiredSpeakerGender || "" : "";
      const ready = registered && (!requiredSpeakerGender
        || String(speakerGender || "unspecified").trim() === requiredSpeakerGender);
      return Object.freeze({
        ready,
        blockReason: ready ? "" : !registered
          ? "sentence-particle-registered-source-required"
          : `sentence-particle-speaker-context-required:${requiredSpeakerGender}`,
        requiredSpeakerGender,
        recoveryKind: !ready && registered ? "speaker-context" : "",
        generationAuthority: false,
      });
    }
    function getClassicalNahuatlParticleRelationalUse(result = null) {
      return isClassicalNahuatlParticleResultFrame(result)
        && isClassicalNahuatlParticleLexicalFactFrame(result.lexicalFactFrame)
        ? result.lexicalFactFrame.relationalUse || null : null;
    }
    function getClassicalNahuatlClauseRelationMarkerOptions() {
      const entryById = new Map(
        getClassicalNahuatlParticleSourceEntries().map(entry => [entry.id, entry])
      );
      return Object.freeze(
        Object.entries(CLASSICAL_NAHUATL_LESSON3_CLAUSE_RELATION_MARKERS)
          .map(([particleId, semanticMarker]) => {
            const entry = entryById.get(particleId);
            if (!entry) return null;
            return Object.freeze({
              kind: "classical-nahuatl-particle-result-option",
              version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
              particleId,
              semanticMarker,
              sourceForm: entry.sourceForm,
              functionScope: entry.functionScope,
              placementScope: entry.placement?.scope || "",
              unitKind: "particle",
              sourceFormAuthority: false,
              displayTextAuthority: false
            });
          })
          .filter(Boolean)
      );
    }
    function getClassicalNahuatlParticleClauseRelationMarkerOptions() {
      return getClassicalNahuatlClauseRelationMarkerOptions();
    }
    function buildClassicalNahuatlParticleResultFrame(
      sourceFrame = null,
      options = {},
      internalCapability = null
    ) {
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      const requiredCapabilityNames = [
        "buildGrammarFormulaRecord",
        "buildGrammarFormulaRealizationRecord",
        "buildGrammarResultFrame",
        "buildGrammarFrame"
      ];
      const missingCapability = !grammarFrameOwnerCapability
        ? "grammarFrameOwnerCapability"
        : requiredCapabilityNames.find(name => (
            typeof runtimeTarget?.[name] !== "function"
          )) || "";
      const authorityPath =
        findClassicalNahuatlLesson3ExternalAuthorityPath(options);
      const allowedOptionKeys = new Set(["precedingParticleSourceFrame", "structuralRole", "speakerGender"]);
      const unexpectedOptionKey = Reflect.ownKeys(options)
        .map(String)
        .find(key => !allowedOptionKeys.has(key));
      const sourceAuthorized =
        isClassicalNahuatlParticleSourceFrame(sourceFrame);
      const entry = sourceAuthorized
        ? getClassicalNahuatlParticleSourceEntries()
          .find(candidate => candidate.id === sourceFrame.particleId)
          || null
        : null;
      const caContextRequired = entry?.id === "l3-ca-negative";
      const precedingParticleSourceFrame =
        options.precedingParticleSourceFrame || null;
      const precedingSourceAuthorized =
        isClassicalNahuatlParticleSourceFrame(
          precedingParticleSourceFrame
        );
      const caContextLicensed = !caContextRequired || (
        precedingSourceAuthorized
        && ["l3-ma", "l3-tla", "l3-mah"].includes(
          precedingParticleSourceFrame.particleId
        )
      );
      const rawNegativeParticle = ["l3-ah-negative", "l3-ca-negative"]
        .includes(entry?.id);
      const rawNegativeLicensed = !rawNegativeParticle
        || internalCapability === negativeParticleSelectionCapability
        || (entry?.id === "l3-ah-negative"
          && options.structuralRole === "compound-embed");
      const semanticMarker = entry
        ? CLASSICAL_NAHUATL_LESSON3_CLAUSE_RELATION_MARKERS[entry.id]
          || "particle"
        : "";
      const lexicalFactFrame = entry
        ? buildClassicalNahuatlParticleLexicalFactFrame(entry)
        : null;
      const structureFrame = entry
        ? buildClassicalNahuatlParticleStructureFrame(entry)
        : null;
      const structuralRoleFrame = entry
        ? buildClassicalNahuatlParticleStructuralRoleFrame(
            entry,
            options.structuralRole
          )
        : null;
      const structuralRoleLicensed = !options.structuralRole
        || Boolean(
          isClassicalNahuatlParticleStructuralRoleFrame(structuralRoleFrame)
          && structuralRoleFrame.permitted
        );
      const requestedSpeakerGender = String(options.speakerGender || "").trim();
      const requiredSpeakerGender = entry?.id === "l3-e-vocative"
        ? "male"
        : entry?.id === "l3-no-interjection"
          ? "female"
          : "";
      const speakerContextLicensed = !requiredSpeakerGender
        || !requestedSpeakerGender
        || requestedSpeakerGender === requiredSpeakerGender;
      const formulaSegments = entry
        ? Array.from(entry.formulaSegments || [])
        : [];
      const contextualVariants = entry
        ? Array.from(entry.contextualVariants || [])
        : [];
      const contextualRealizationFrame =
        freezeClassicalNahuatlLesson3ParticleResult({
          kind: "classical-nahuatl-particle-contextual-realization-frame",
          version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
          particleId: entry?.id || "",
          variants: contextualVariants.map(writtenSurface => ({
            kind: "classical-nahuatl-particle-contextual-realization",
            variantId: entry.id === "l3-ax" ? "tripled" : "y-initial",
            formulaSegments: entry.id === "l3-ax"
              ? [...formulaSegments, "ax"]
              : formulaSegments.map(segment => (
              segment === "eh"
                ? "yeh"
                : segment === "ehhuātl"
                  ? "yehhuātl"
                  : segment
            )),
            writtenSurface,
            formulaDerivedFromWrittenProjection: false,
            writtenDerivedFromFormulaProjection: false
          })),
          lexicalAvailabilityDerivedByOwner: true,
          lexicalAvailabilityUserSelectable: false,
          callerSuppliedAuthorityAccepted: false
        });
      const formula = formatClassicalNahuatlParticleFormulaSegments(
        formulaSegments
      );
      const writtenSurface = entry
        ? getClassicalNahuatlParticleWrittenSurface(entry)
        : "";
      const authorized = Boolean(
        sourceAuthorized
        && entry
        && !authorityPath
        && !unexpectedOptionKey
        && caContextLicensed
        && rawNegativeLicensed
        && structuralRoleLicensed
        && speakerContextLicensed
        && isClassicalNahuatlParticleLexicalFactFrame(lexicalFactFrame)
        && !missingCapability
      );
      if (!authorized) {
        const blocked = freezeClassicalNahuatlLesson3ParticleResult({
          kind: "classical-nahuatl-particle-result-frame",
          version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
          authorizationStatus: "blocked",
          blockReason: authorityPath
            ? `classical-particle-external-authority-forbidden:${authorityPath}`
            : unexpectedOptionKey
              ? `classical-particle-result-option-forbidden:${unexpectedOptionKey}`
              : !sourceAuthorized
                ? sourceFrame?.blockReason
                  || "classical-particle-owner-issued-source-required"
                : rawNegativeParticle && !rawNegativeLicensed
                  ? "classical-negative-particle-selection-required"
                  : caContextRequired && !precedingParticleSourceFrame
                    ? "classical-particle-ca-preceding-context-required"
                  : caContextRequired && !precedingSourceAuthorized
                    ? "classical-particle-ca-owner-issued-context-required"
                    : !caContextLicensed
                      ? "classical-particle-ca-context-mismatch"
                      : !structuralRoleLicensed
                        ? `classical-particle-structural-role-not-licensed:${String(options.structuralRole || "")}`
                        : !speakerContextLicensed
                          ? `classical-particle-speaker-context-required:${requiredSpeakerGender}`
                      : missingCapability
                        ? `classical-lesson3-particle-result-capability-required:${missingCapability}`
                        : "classical-particle-lexical-authorization-required",
          particleId: entry?.id || "",
          semanticMarker,
          surface: "",
          sourceFrame: sourceAuthorized ? sourceFrame : null,
          grammarFrame: null,
          frames: null,
          formula: "",
          formulaProjection: null,
          writtenProjection: null,
          contextualRealizationFrame: null,
          lexicalFactFrame: null,
          structureFrame: null,
          structuralRoleFrame,
          typedFrameAuthority: false,
          lexicalAuthorizationOwnerIssued: false,
          paradigmatic: false,
          callerSuppliedAuthorityAccepted: false,
          formulaStringAuthority: false,
          surfaceStringAuthority: false,
          sourceFormAuthority: false,
          lessonMetadataAuthority: false,
          formulaDerivedFromWrittenProjection: false,
          writtenDerivedFromFormulaProjection: false
        });
        issuedParticleResultFrames.set(
          blocked,
          Object.freeze({
            sourceFrame: blocked.sourceFrame,
            authorizationStatus: "blocked",
            formulaRecord: null,
            formulaRealizationRecord: null,
            formulaProjection: null,
            writtenProjection: null,
            contextualRealizationFrame: null,
            lexicalFactFrame: null,
            structureFrame: null,
            structuralRoleFrame,
            grammarFrame: null,
            formula: "",
            surface: ""
          })
        );
        return blocked;
      }
      const formulaRecord = runtimeTarget.buildGrammarFormulaRecord({
        id: `classical-particle:${entry.id}`,
        unit: "PARTICLE",
        formula,
        formulaSlots: {
          particle: {
            slot: "PARTICLE",
            particleId: entry.id,
            semanticMarker,
            segments: formulaSegments
          }
        },
        sourceFrame,
        source: "owner-issued-particle-source"
      });
      const formulaRealizationRecord =
        runtimeTarget.buildGrammarFormulaRealizationRecord({
          id: `${formulaRecord.id}:realization`,
          formulaRecord,
          unit: "PARTICLE",
          segmentFrames: [{
            slot: "particle-written-realization",
            role: "particle-written-boundary-realization",
            formulaValue: entry.id,
            surface: writtenSurface,
            sourceFrameId: `particle-source:${entry.id}`,
            classicalRealizationAuthority: "Andrews transcription"
          }],
          surfaceForms: [writtenSurface],
          classicalRealizationAuthority: "Andrews transcription",
          source: "owner-issued-particle-written-projection"
        });
      const resultFrame = runtimeTarget.buildGrammarResultFrame({
        ok: true,
        surface: writtenSurface,
        surfaceForms: [writtenSurface],
        outputKind: "particle",
        generationRoute: "particle-result",
        sourceInput: sourceFrame,
        formulaRecord,
        formulaRealizationRecord,
        provenance: {
          sourceDocument: CLASSICAL_NAHUATL_LESSON3_SOURCE_DOCUMENT,
          particleId: entry.id,
          sourceFrame,
          sourceFormAuthority: false
        }
      });
      const grammarFrame = runtimeTarget.buildGrammarFrame({
        authorityFrame: {
          grammarAuthority: "Andrews transcription",
          sourceDocument: CLASSICAL_NAHUATL_LESSON3_SOURCE_DOCUMENT,
          particleIdentity: entry.id,
          sourceFrame,
          lessonMetadataAuthority: false
        },
        orthographyFrame: {
          languageProfileId: CLASSICAL_NAHUATL_LESSON3_PROFILE_ID,
          policy: "transcription-direct",
          sourceFormAuthority: false
        },
        unitFrame: {
          unitKind: "particle",
          outputKind: "particle",
          particleId: entry.id,
          semanticMarker,
          marking: semanticMarker,
          functionScope: entry.functionScope,
          conditionalCue: ["l3-at", "l3-ac", "l3-ahzo"].includes(entry.id),
          placementScope: entry.placement?.scope || "",
          authorizedForNuclearClause: false
        },
        morphBoundaryFrame: {
          particleId: entry.id,
          semanticMarker,
          marking: semanticMarker,
          rightAttachedToFollowingUnit: String(formulaSegments.at(-1) || "").endsWith("#"),
          placementScope: entry.placement?.scope || ""
        },
        nuclearClauseFrame: {
          authorizedForNuclearClause: false,
          particleAuthorityOnly: true
        },
        routeContract: {
          routeFamily: "particle",
          routeStage: "standalone-result",
          sourceContract: {
            sourceKind: "classical-nahuatl-particle-source-frame",
            sourceFrame,
            particleId: entry.id
          },
          targetContract: {
            outputKind: "particle",
            semanticMarker,
            marking: semanticMarker
          },
          generationAllowed: true,
          blockingDiagnostics: []
        },
        resultFrame
      }, grammarFrameOwnerCapability);
      freezeOwnedParticleGrammarGraph(grammarFrame);
      const issued = freezeClassicalNahuatlLesson3ParticleResult({
        kind: "classical-nahuatl-particle-result-frame",
        version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
        authorizationStatus: "authorized",
        blockReason: "",
        sourceFrame,
        precedingParticleSourceFrame:
          caContextRequired ? precedingParticleSourceFrame : null,
        particleId: entry.id,
        semanticMarker,
        surface: writtenSurface,
        formula,
        formulaSegments,
        contextualRealizationFrame,
        lexicalFactFrame,
        structureFrame,
        structuralRoleFrame,
        grammarFrame,
        frames: grammarFrame,
        formulaRecord: grammarFrame.resultFrame.formulaRecord,
        formulaRealizationRecord:
          grammarFrame.resultFrame.formulaRealizationRecord,
        formulaProjection: Object.freeze({
          kind: "classical-nahuatl-particle-formula-projection",
          sourceFrame,
          formula,
          formulaSegments: Object.freeze(formulaSegments.slice()),
          derivedFromWrittenProjection: false
        }),
        writtenProjection: Object.freeze({
          kind: "classical-nahuatl-particle-written-projection",
          sourceFrame,
          surface: writtenSurface,
          derivedFromFormulaProjection: false
        }),
        typedFrameAuthority: true,
        lexicalAuthorizationOwnerIssued: true,
        paradigmatic: false,
        callerSuppliedAuthorityAccepted: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false,
        sourceFormAuthority: false,
        lessonMetadataAuthority: false,
        formulaDerivedFromWrittenProjection: false,
        writtenDerivedFromFormulaProjection: false
      });
      issuedParticleResultFrames.set(
        issued,
        Object.freeze({
          sourceFrame,
          reloadOptions: Object.freeze({...options}),
          authorizationStatus: "authorized",
          formulaRecord: issued.formulaRecord,
          formulaRealizationRecord: issued.formulaRealizationRecord,
          formulaProjection: issued.formulaProjection,
          writtenProjection: issued.writtenProjection,
          contextualRealizationFrame: issued.contextualRealizationFrame,
          lexicalFactFrame: issued.lexicalFactFrame,
          structureFrame: issued.structureFrame,
          structuralRoleFrame: issued.structuralRoleFrame,
          grammarFrame: issued.grammarFrame,
          formula,
          surface: writtenSurface
        })
      );
      if (internalCapability === null) {
        recordPortableSource(issued, "particle:internal-result", [sourceFrame, options]);
      }
      return issued;
    }
    function getClassicalNahuatlParticleReloadInputs(frame = null) {
      return isClassicalNahuatlParticleResultFrame(frame) && !frame.negativeSelectionFrame
        ? Object.freeze({sourceFrame: frame.sourceFrame,
          options: issuedParticleResultFrames.get(frame).reloadOptions}) : null;
    }
    function isClassicalNahuatlParticleResultFrame(frame = null) {
      const receipt = frame && typeof frame === "object"
        ? issuedParticleResultFrames.get(frame)
        : null;
      const authorized = frame?.authorizationStatus === "authorized";
      return Boolean(
        receipt
        && frame
        && frame.kind === "classical-nahuatl-particle-result-frame"
        && frame.version === CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION
        && frame.authorizationStatus === receipt.authorizationStatus
        && frame.sourceFrame === receipt.sourceFrame
        && frame.negativeSelectionFrame === receipt.negativeSelectionFrame
        && frame.followingParticleResultFrame === receipt.followingParticleResultFrame
        && frame.formulaProjection === receipt.formulaProjection
        && frame.writtenProjection === receipt.writtenProjection
        && frame.contextualRealizationFrame
          === receipt.contextualRealizationFrame
        && frame.lexicalFactFrame === receipt.lexicalFactFrame
        && frame.structureFrame === receipt.structureFrame
        && frame.structuralRoleFrame === receipt.structuralRoleFrame
        && frame.formula === receipt.formula
        && frame.surface === receipt.surface
        && (
          authorized
            ? Boolean(
              frame.blockReason === ""
              && isClassicalNahuatlParticleSourceFrame(
                frame.sourceFrame
              )
              && frame.particleId
              && frame.semanticMarker
              && frame.surface
              && frame.formula
              && Array.isArray(frame.formulaSegments)
              && frame.formulaSegments.length
              && frame.grammarFrame
              && frame.grammarFrame === receipt.grammarFrame
              && frame.frames === frame.grammarFrame
              && frame.formulaRecord === receipt.formulaRecord
              && frame.formulaRealizationRecord
                === receipt.formulaRealizationRecord
              && isClassicalNahuatlParticleLexicalFactFrame(
                frame.lexicalFactFrame
              )
              && frame.lexicalFactFrame.particleId === frame.particleId
              && frame.contextualRealizationFrame?.kind
                === "classical-nahuatl-particle-contextual-realization-frame"
              && frame.contextualRealizationFrame?.particleId
                === frame.particleId
              && Array.isArray(
                frame.contextualRealizationFrame?.variants
              )
              && frame.contextualRealizationFrame
                ?.lexicalAvailabilityDerivedByOwner === true
              && frame.contextualRealizationFrame
                ?.lexicalAvailabilityUserSelectable === false
              && frame.contextualRealizationFrame
                ?.callerSuppliedAuthorityAccepted === false
              && frame.formulaProjection.sourceFrame === frame.sourceFrame
              && frame.writtenProjection.sourceFrame === frame.sourceFrame
              && frame.formulaProjection
                .derivedFromWrittenProjection === false
              && frame.writtenProjection
                .derivedFromFormulaProjection === false
              && frame.grammarFrame.unitFrame?.unitKind === "particle"
              && frame.grammarFrame.unitFrame?.particleId === frame.particleId
              && frame.grammarFrame.unitFrame?.semanticMarker
                === frame.semanticMarker
              && frame.grammarFrame.resultFrame?.ok === true
              && frame.grammarFrame.resultFrame?.outputKind === "particle"
              && frame.grammarFrame.resultFrame?.surface === frame.surface
              && frame.typedFrameAuthority === true
              && frame.lexicalAuthorizationOwnerIssued === true
            )
            : Boolean(
              frame.authorizationStatus === "blocked"
              && frame.blockReason
              && frame.formula === ""
              && frame.surface === ""
              && frame.formulaProjection === null
              && frame.writtenProjection === null
              && frame.contextualRealizationFrame === null
              && frame.lexicalFactFrame === null
              && frame.grammarFrame === null
              && frame.frames === null
              && frame.typedFrameAuthority === false
              && frame.lexicalAuthorizationOwnerIssued === false
            )
        )
        && frame.callerSuppliedAuthorityAccepted === false
        && frame.formulaStringAuthority === false
        && frame.surfaceStringAuthority === false
        && frame.sourceFormAuthority === false
        && frame.lessonMetadataAuthority === false
        && frame.paradigmatic === false
        && frame.formulaDerivedFromWrittenProjection === false
        && frame.writtenDerivedFromFormulaProjection === false
        && !Object.prototype.hasOwnProperty.call(frame, "lesson")
        && !Object.prototype.hasOwnProperty.call(frame, "example")
        && Object.isFrozen(frame)
      );
    }
    const CLASSICAL_NAHUATL_PARTICLE_HONORIFIC_TARGETS = Object.freeze({
      "l3-otzin": Object.freeze({
        baseParticleIds: Object.freeze(["l3-o-behold"]),
        hostKind: "single-particle",
      }),
      "l3-auhtzin": Object.freeze({
        baseParticleIds: Object.freeze(["l3-auh-interjection"]),
        hostKind: "single-particle",
      }),
      "l3-ca-no-zotzin": Object.freeze({
        baseParticleIds: Object.freeze([
          "l3-ca", "l3-no-adverbial", "l3-zo",
        ]),
        hostKind: "collocation-final-member",
      }),
    });
    function buildClassicalNahuatlParticleHonorificSourceFrame(request = {}) {
      const targetId = request && typeof request === "object"
        && !Array.isArray(request) ? String(request.targetId || "") : "";
      const target = CLASSICAL_NAHUATL_PARTICLE_HONORIFIC_TARGETS[targetId] || null;
      const selectedSource = request?.particleSourceFrame || null;
      const typedHost = isClassicalNahuatlParticleSourceFrame(selectedSource);
      const hostEntry = typedHost
        ? getClassicalNahuatlParticleSourceEntries().find(entry => entry.id === selectedSource.particleId)
        : null;
      const recognizedKeys = request && typeof request === "object"
        ? Reflect.ownKeys(request).every((key) => key === "targetId" || key === "particleSourceFrame")
          && !(targetId && selectedSource)
        : false;
      const baseParticleSourceFrames = typedHost && recognizedKeys
        ? [selectedSource]
        : target && recognizedKeys
        ? target.baseParticleIds.map((particleId) =>
          buildClassicalNahuatlParticleSourceFrame(particleId))
        : [];
      const authorized = Boolean(
        (target || hostEntry)
        && recognizedKeys
        && baseParticleSourceFrames.length > 0
        && baseParticleSourceFrames.every(isClassicalNahuatlParticleSourceFrame)
      );
      const source = freezeClassicalNahuatlLesson3ParticleResult({
        kind: "classical-nahuatl-particle-honorific-source-frame",
        version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
        authorizationStatus: authorized ? "authorized" : "blocked",
        blockReason: authorized
          ? ""
          : !recognizedKeys
            ? "classical-particle-honorific-typed-request-required"
            : "classical-particle-honorific-target-not-licensed",
        targetId: authorized ? targetId || `${selectedSource.particleId}:honorific` : "",
        hostKind: authorized ? target?.hostKind || (hostEntry.functionScope === "collocation"
          ? "collocation-final-member" : "single-particle") : "",
        baseParticleSourceFrames: Object.freeze(baseParticleSourceFrames),
        operation: authorized ? "attach-tzin-to-final-particle-member" : "",
        callerSuppliedSurfaceAuthority: false,
        callerSuppliedFormulaAuthority: false,
        lessonMetadataAuthority: false,
      });
      issuedParticleHonorificSourceFrames.set(source, Object.freeze({
        authorized,
        targetId: source.targetId,
        baseParticleSourceFrames: source.baseParticleSourceFrames,
      }));
      return source;
    }
    function isClassicalNahuatlParticleHonorificSourceFrame(frame = null) {
      const receipt = frame && typeof frame === "object"
        ? issuedParticleHonorificSourceFrames.get(frame) : null;
      return Boolean(
        receipt?.authorized === true
        && frame.kind === "classical-nahuatl-particle-honorific-source-frame"
        && frame.authorizationStatus === "authorized"
        && frame.blockReason === ""
        && frame.targetId === receipt.targetId
        && frame.baseParticleSourceFrames === receipt.baseParticleSourceFrames
        && frame.baseParticleSourceFrames.every(
          isClassicalNahuatlParticleSourceFrame
        )
        && frame.operation === "attach-tzin-to-final-particle-member"
        && frame.callerSuppliedSurfaceAuthority === false
        && frame.callerSuppliedFormulaAuthority === false
        && frame.lessonMetadataAuthority === false
        && Object.isFrozen(frame)
      );
    }
    function evaluateClassicalNahuatlParticleHonorificFormation(source = null) {
      const sourceAuthorized =
        isClassicalNahuatlParticleHonorificSourceFrame(source);
      const baseResults = sourceAuthorized
        ? source.baseParticleSourceFrames.map((particleSource) =>
          buildClassicalNahuatlParticleResultFrame(particleSource))
        : [];
      const basesAuthorized = sourceAuthorized
        && baseResults.length > 0
        && baseResults.every(isClassicalNahuatlParticleResultFrame);
      const baseSurfaces = baseResults.map((result) => result.surface);
      if (source?.hostKind === "collocation-final-member"
        && source.targetId === "l3-ca-no-zotzin" && baseSurfaces.length === 3) {
        baseSurfaces[1] = "no";
      }
      if (baseSurfaces.length) {
        baseSurfaces[baseSurfaces.length - 1] =
          `${baseSurfaces[baseSurfaces.length - 1]}tzin`;
      }
      const formulaSegments = baseResults.flatMap((result) =>
        Array.from(result.formulaSegments || []));
      if (formulaSegments.length) formulaSegments.push("tzin");
      const surface = basesAuthorized ? baseSurfaces.join(" ") : "";
      const formula = basesAuthorized
        ? formatClassicalNahuatlParticleFormulaSegments(formulaSegments)
        : "";
      const result = freezeClassicalNahuatlLesson3ParticleResult({
        kind: "classical-nahuatl-particle-honorific-result-frame",
        version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
        authorizationStatus: basesAuthorized ? "authorized" : "blocked",
        blockReason: basesAuthorized
          ? ""
          : sourceAuthorized
            ? "classical-particle-honorific-base-results-required"
            : "owner-issued-classical-particle-honorific-source-required",
        operationId: "classical.particle.honorific.form",
        sourceFrame: sourceAuthorized ? source : null,
        targetId: basesAuthorized ? source.targetId : "",
        hostKind: basesAuthorized ? source.hostKind : "",
        baseParticleResultFrames: Object.freeze(baseResults),
        honorificMarker: basesAuthorized ? "tzin" : "",
        attachmentTarget: basesAuthorized ? "final-particle-member" : "",
        collocationScope: basesAuthorized
          && source.hostKind === "collocation-final-member"
          ? "entire-collocation" : "single-particle",
        formulaSegments: Object.freeze(formulaSegments),
        formula,
        surface,
        outputKind: "honorificized-particle",
        typedSourceAuthority: basesAuthorized,
        storedTargetSurfaceAuthority: false,
        storedExampleAuthority: false,
        translationAuthority: false,
        lessonMetadataAuthority: false,
      });
      issuedParticleHonorificResultFrames.set(result, Object.freeze({
        authorized: basesAuthorized,
        sourceFrame: result.sourceFrame,
        baseParticleResultFrames: result.baseParticleResultFrames,
        formula: result.formula,
        surface: result.surface,
      }));
      return result;
    }
    function isClassicalNahuatlParticleHonorificResultFrame(frame = null) {
      const receipt = frame && typeof frame === "object"
        ? issuedParticleHonorificResultFrames.get(frame) : null;
      return Boolean(
        receipt
        && frame.kind === "classical-nahuatl-particle-honorific-result-frame"
        && frame.authorizationStatus === (receipt.authorized ? "authorized" : "blocked")
        && frame.sourceFrame === receipt.sourceFrame
        && frame.baseParticleResultFrames === receipt.baseParticleResultFrames
        && frame.formula === receipt.formula
        && frame.surface === receipt.surface
        && (receipt.authorized
          ? isClassicalNahuatlParticleHonorificSourceFrame(frame.sourceFrame)
            && frame.baseParticleResultFrames.every(
              isClassicalNahuatlParticleResultFrame
            )
            && frame.honorificMarker === "tzin"
            && frame.attachmentTarget === "final-particle-member"
            && frame.formula.endsWith("tzin")
            && frame.surface.endsWith("tzin")
            && frame.typedSourceAuthority === true
          : frame.formula === "" && frame.surface === "")
        && frame.storedTargetSurfaceAuthority === false
        && frame.storedExampleAuthority === false
        && frame.translationAuthority === false
        && frame.lessonMetadataAuthority === false
        && Object.isFrozen(frame)
      );
    }
    const CLASSICAL_NAHUATL_SPECIALIZED_SENTENCE_PARTICLE_IDS = Object.freeze([]);
    const CLASSICAL_NAHUATL_SPECIALIZED_ADVERBIAL_PARTICLE_IDS = Object.freeze([
      "l3-o-antecessive",
      "l3-zo"
    ]);
    const CLASSICAL_NAHUATL_SENTENCE_PARTICLE_HONORIFIC_IDS = Object.freeze({
      "l3-o-behold": "l3-otzin",
      "l3-auh-interjection": "l3-auhtzin",
      "l3-ca-no-zo": "l3-ca-no-zotzin"
    });
    function getClassicalNahuatlSentenceParticleEntries() {
      const seen = new Set();
      return getClassicalNahuatlParticleSourceEntries().filter(entry => {
        const directlySelectableInterjection = entry.functionScope === "interjection"
          && entry.id !== "l3-e-vocative";
        const directlySelectableNegative = entry.functionScope === "negation"
          && !["l3-ah-negative", "l3-ca-negative"].includes(entry.id);
        const directlySelectableCollocation = entry.functionScope === "collocation"
          && (entry.curriculumCoordinate === "3.4" || entry.id === "l3-ca-no-zo");
        const composable = (
          entry.clauseComposable === true
          || directlySelectableInterjection
          || directlySelectableNegative
          || directlySelectableCollocation
        ) && !CLASSICAL_NAHUATL_SPECIALIZED_SENTENCE_PARTICLE_IDS.includes(entry.id);
        if (!composable || !entry.id || seen.has(entry.id)) {
          return false;
        }
        seen.add(entry.id);
        return true;
      });
    }
    function findClassicalNahuatlSentenceParticleEntry(candidate = "") {
      const requested = String(candidate == null ? "" : candidate).trim();
      const lookup = normalizeClassicalNahuatlParticleLookupValue(requested);
      return getClassicalNahuatlSentenceParticleEntries().find(entry => (
        entry.id === requested || entry.lookupKeys.includes(lookup)
      )) || null;
    }
    const CLASSICAL_NAHUATL_PARTICLE_SHORTCUT_ADVERBIAL_IDS = Object.freeze({
      mec: "l3-mec",
      nec: "l3-nee",
      nee: "l3-nee", // Historical OCR shortcut; permanent identity is retained.
      "tēl": "l3-tel",
      oc: "l3-oc",
      zan: "l3-zan",
      "zā": "l3-za",
      ye: "l3-ye",
      no: "l3-no-adverbial",
      "nō": "l3-no-adverbial",
      quin: "l3-quin",
      ach: "l3-ach",
      at: "l3-at",
      ac: "l3-ac"
    });
    function getClassicalNahuatlParticleCombinationShortcutEntries() {
      return getClassicalNahuatlSentenceParticleEntries()
        .filter(entry => ["clause-introducer", "negation", "collocation"].includes(entry.functionScope))
        .map(entry => {
          const formulaSegments = Array.from(entry.formulaSegments || []);
          const polarity = formulaSegments.some(segment => ["ah#", "ca#"].includes(segment))
            ? "negative"
            : "positive";
          const adverbialSegment = formulaSegments.find(segment => (
            Object.prototype.hasOwnProperty.call(
              CLASSICAL_NAHUATL_PARTICLE_SHORTCUT_ADVERBIAL_IDS,
              segment
            )
          )) || "";
          const adverbialId = adverbialSegment
            ? CLASSICAL_NAHUATL_PARTICLE_SHORTCUT_ADVERBIAL_IDS[adverbialSegment]
            : "none";
          let adverbialConsumed = false;
          const particleChoiceSegments = formulaSegments.filter(segment => {
            if (["ah#", "ca#"].includes(segment)) return false;
            if (!adverbialConsumed && segment === adverbialSegment) {
              adverbialConsumed = true;
              return false;
            }
            return true;
          });
          const particleChoice = particleChoiceSegments.join(" ");
          return Object.freeze({
            kind: "classical-nahuatl-particle-combination-shortcut-entry",
            shortcutId: entry.id,
            particleId: entry.id,
            sourceForm: entry.sourceForm,
            gloss: entry.gloss,
            polarity,
            adverbialId,
            particleChoice,
            particleChoiceSegments: Object.freeze(particleChoiceSegments),
            choiceSummary: [particleChoice, adverbialSegment, polarity]
              .filter(Boolean)
              .join(" + "),
            formulaSegments: Object.freeze(formulaSegments),
            consumesSelectedPolarity: polarity === "negative",
            consumesSelectedAdverbial: adverbialId !== "none",
            shortcutIsGrammarAuthority: false,
            canonicalParticleResultRemainsAuthority: true
          });
        });
    }
    function findClassicalNahuatlParticleCombinationShortcutEntry(candidate = "") {
      const requested = String(candidate == null ? "" : candidate).trim();
      return getClassicalNahuatlParticleCombinationShortcutEntries().find(entry => (
        entry.shortcutId === requested
      )) || null;
    }
    function getClassicalNahuatlSentenceAdverbialEntries() {
      const seen = new Set();
      return getClassicalNahuatlParticleSourceEntries().filter(entry => {
        const composable = entry.sentenceAdverbialComposable === true
          && !CLASSICAL_NAHUATL_SPECIALIZED_ADVERBIAL_PARTICLE_IDS.includes(entry.id);
        if (!composable || !entry.id || seen.has(entry.id)) {
          return false;
        }
        seen.add(entry.id);
        return true;
      });
    }
    function findClassicalNahuatlSentenceAdverbialEntry(candidate = "") {
      const requested = String(candidate == null ? "" : candidate).trim();
      const lookup = normalizeClassicalNahuatlParticleLookupValue(requested);
      return getClassicalNahuatlSentenceAdverbialEntries().find(entry => (
        entry.id === requested || entry.lookupKeys.includes(lookup)
      )) || null;
    }
    function isClassicalNahuatlSentenceParticleOutputFrame(frame = null) {
      return isClassicalNahuatlParticleResultFrame(frame)
        || isClassicalNahuatlParticleHonorificResultFrame(frame);
    }
    function isClassicalNahuatlIssuedParticleSentenceLayerFrame(frame = null) {
      const receipt = frame && typeof frame === "object"
        ? issuedParticleSentenceLayerFrames.get(frame)
        : null;
      const authorized = frame?.authorizationStatus === "authorized";
      return Boolean(
        receipt
        && (
          frame.kind === "classical-nahuatl-sentence-particle-layer-frame"
          || frame.kind === "classical-nahuatl-sentence-adverbial-layer-frame"
        )
        && frame.version === CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION
        && frame.authorizationStatus === receipt.authorizationStatus
        && frame.blockReason === receipt.blockReason
        && frame.formulaStringAuthority === false
        && frame.displayStringsAreAuthority === false
        && frame.canonicalInputFrame === receipt.canonicalInputFrame
        && frame.particleSourceFrame === receipt.particleSourceFrame
        && frame.inputParticleResultFrame
          === receipt.inputParticleResultFrame
        && frame.particleResultFrame === receipt.particleResultFrame
        && frame.formulaProjection === receipt.formulaProjection
        && frame.writtenProjection === receipt.writtenProjection
        && frame.contextualMeaningFrame === receipt.contextualMeaningFrame
        && frame.tense === receipt.tense
        && frame.nuclearClauseKind === receipt.nuclearClauseKind
        && frame.consumedNuclearFormula === receipt.consumedNuclearFormula
        && frame.consumedNuclearSurface === receipt.consumedNuclearSurface
        && frame.sentenceFormulaDisplay === receipt.sentenceFormulaDisplay
        && frame.sentenceSurfaceDisplay === receipt.sentenceSurfaceDisplay
        && (
          authorized
            ? Boolean(
              frame.blockReason === ""
              && isClassicalNahuatlParticleSourceFrame(
                frame.particleSourceFrame
              )
              && (
                !frame.inputParticleResultFrame
                || (
                  isClassicalNahuatlParticleResultFrame(
                    frame.inputParticleResultFrame
                  )
                  && frame.inputParticleResultFrame.sourceFrame
                    === frame.particleSourceFrame
                )
              )
              && isClassicalNahuatlSentenceParticleOutputFrame(
                frame.particleResultFrame
              )
              && frame.canonicalInputFrame
              && frame.formulaProjection?.particleSourceFrame
                === frame.particleSourceFrame
              && frame.formulaProjection?.particleResultFrame
                === frame.particleResultFrame
              && frame.formulaProjection?.canonicalInputFrame
                === frame.canonicalInputFrame
              && frame.formulaProjection?.formula
                === frame.sentenceFormulaDisplay
              && frame.formulaProjection
                ?.derivedFromWrittenProjection === false
              && frame.writtenProjection?.particleSourceFrame
                === frame.particleSourceFrame
              && frame.writtenProjection?.particleResultFrame
                === frame.particleResultFrame
              && frame.writtenProjection?.canonicalInputFrame
                === frame.canonicalInputFrame
              && frame.writtenProjection?.surface
                === frame.sentenceSurfaceDisplay
              && frame.writtenProjection
                ?.derivedFromFormulaProjection === false
              && frame.formulaDerivedFromWrittenProjection === false
              && frame.writtenDerivedFromFormulaProjection === false
              && frame.sentenceFormulaDisplay
              && frame.sentenceSurfaceDisplay
            )
            : Boolean(
              (
                frame.authorizationStatus === "blocked"
                || frame.authorizationStatus === "inactive"
              )
              && frame.formulaProjection === null
              && frame.writtenProjection === null
              && frame.sentenceFormulaDisplay === ""
              && frame.sentenceSurfaceDisplay === ""
            )
        )
        && frame.callerSuppliedAuthorityAccepted === false
        && frame.lessonMetadataAuthority === false
        && !Object.prototype.hasOwnProperty.call(frame, "lesson")
        && !Object.prototype.hasOwnProperty.call(frame, "section")
        && !Object.prototype.hasOwnProperty.call(frame, "sourceDocument")
        && !Object.prototype.hasOwnProperty.call(frame, "example")
        && Object.isFrozen(frame)
      );
    }
    function issueClassicalNahuatlParticleSentenceLayerFrame(frame = {}) {
      const issued = Object.freeze(frame);
      issuedParticleSentenceLayerFrames.set(issued, Object.freeze({
        authorizationStatus: issued.authorizationStatus,
        blockReason: issued.blockReason,
        canonicalInputFrame: issued.canonicalInputFrame,
        particleSourceFrame: issued.particleSourceFrame,
        inputParticleResultFrame: issued.inputParticleResultFrame,
        particleResultFrame: issued.particleResultFrame,
        formulaProjection: issued.formulaProjection,
        writtenProjection: issued.writtenProjection,
        contextualMeaningFrame: issued.contextualMeaningFrame,
        tense: issued.tense,
        nuclearClauseKind: issued.nuclearClauseKind,
        consumedNuclearFormula: issued.consumedNuclearFormula,
        consumedNuclearSurface: issued.consumedNuclearSurface,
        sentenceFormulaDisplay: issued.sentenceFormulaDisplay,
        sentenceSurfaceDisplay: issued.sentenceSurfaceDisplay
      }));
      return issued;
    }
    function isClassicalParticleExternalAdverbialHost(frame = null) {
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      return runtimeTarget.isClassicalNahuatlAdverbialNuclearResult?.(frame) === true
        && frame.authorizationStatus === "authorized"
        && frame.scope === "external-clause";
    }
    function isClassicalParticleNominalConstructionHost(frame = null) {
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      return runtimeTarget.isClassicalNahuatlNominalConstructionResult?.(frame) === true
        && frame.authorizationStatus === "authorized"
        && runtimeTarget.isClassicalNahuatlNncSlotFrame?.(
          frame.canonicalResult?.nncSlotFrame
        ) === true
        && !frame.operationFrame?.vocativeFrame;
    }
    function isClassicalParticleAdverbialCompositionHost(frame = null) {
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      return runtimeTarget.isAdverbialAdjunctionResult?.(frame) === true
        && resolveClassicalNahuatlParticleCanonicalSentenceInput({
          nuclearResultFrame: frame.sourceContract.principal.issuedResult
        }).authorizationStatus === "authorized";
    }
    function getClassicalParticleAttestedAdjectivalNncHostProjection(frame = null) {
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      const projection = runtimeTarget
        .getClassicalNahuatlAttestedNncCellExternalProjection?.(frame);
      return projection?.canonicalResultFrame === frame
        && projection.canonicalSourceFrame === frame?.sourceFrame
        && projection.adjectivalFunction === "predicative-quality"
        && projection.subjectParticipantFrame === frame.subjectParticipantFrame
        && projection.subjectParticipantFrame?.hasReferent === true
        ? projection : null;
    }
    function getIyohpaParticleObligation(frame) {
      const obligation = frame?.precedingParticleObligation;
      return obligation?.kind === "classical-nahuatl-iyohpa-preceding-particle-obligation"
        && getClassicalNahuatlParticleRuntimeTarget().isClassicalNahuatlRelationalResult?.(frame) === true
        ? obligation : null;
    }
    function isClassicalParticleRelationalHost(frame = null) {
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      return runtimeTarget.isClassicalNahuatlRelationalResult?.(frame) === true
        && frame.sourceFrame?.subjectMode === "adverbialized";
    }
    function isClassicalParticleGentilicNncHost(frame = null, marker = null) {
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      if (runtimeTarget.isPlaceGentilicNncFrame?.(frame) !== true) return false;
      if (runtimeTarget.isClassicalNahuatlNncSlotFrame?.(frame.agreementFrame?.typedSlotFrame) === true) {
        return true;
      }
      return isClassicalNahuatlParticleResultFrame(marker) && marker.particleId === "l3-in"
        && frame.constructionKind === "place-name" && frame.formationFrame?.formation === "co"
        && frame.finiteFrame?.subjectReference === "unique-socially-designated-place"
        && runtimeTarget.isClassicalNahuatlNncSlotFrame?.(frame.finiteFrame.typedSlotFrame) === true;
    }
    function isClassicalParticleSupplementedHost(frame = null) {
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      return (runtimeTarget?.isClassicalNahuatlSupplementationFrame?.(frame) === true
        || runtimeTarget?.isClassicalNahuatlRumoredReportFrame?.(frame) === true)
        && frame.authorizationStatus === "authorized"
        && ["nnc", "vnc"].includes(frame.principalClause?.unitKind);
    }
    function getClassicalParticleAdjectivalNncHostProjection(frame = null) {
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      const head = frame?.selectedClauses?.[0];
      if (runtimeTarget.isClassicalNahuatlResultFrame?.(frame) !== true
        || frame.operationKind !== "adjectival-modification"
        || frame.authorizationStatus !== "authorized"
        || head?.unitKind !== "nnc"
        || runtimeTarget.isClassicalNahuatlNncSlotFrame?.(head.typedSlotFrame) !== true) return null;
      const projection = runtimeTarget.buildClassicalNahuatlSupplementationClauseEnvelope?.(
        frame, {referenceId: "particle-adjectival-nnc-host"}
      );
      return runtimeTarget.isClassicalNahuatlSupplementationClauseEnvelope?.(projection) === true
        && projection.unitKind === "nnc"
        && runtimeTarget.getClassicalNahuatlSupplementationClauseSourceFrame?.(projection) === frame
        ? projection : null;
    }
    function isClassicalParticleCharacteristicIdentityTopic(frame) {
      const runtime = getClassicalNahuatlParticleRuntimeTarget();
      const base = frame?.sourceFrame?.characteristicPatientiveNncCaptureFrame?.canonicalNncResult;
      return runtime.isClassicalNahuatlDeverbalNncGrammarFrame?.(frame) === true
        && runtime.isClassicalNahuatlOrdinaryNncResult?.(base) === true
        && ["omi", "naca"].includes(base.sourceFrame?.stem)
        && frame.formulaRealization === `#0-0+ī-0(${base.sourceFrame.stem}-yo)0-0#`;
    }
    function resolveNamedWorldOwnerReportHost(frame, particle) {
      const runtime = getClassicalNahuatlParticleRuntimeTarget();
      if (!isClassicalNahuatlParticleResultFrame(particle)) return null;
      const sourceOf = runtime.getClassicalNahuatlSupplementationClauseSourceFrame;
      if (particle.particleId === "l3-in"
        && runtime.isClassicalNahuatlClauseComplementationResultFrame?.(frame) === true
        && frame.relationFrame?.semanticCategory === "designation") {
        const named = sourceOf?.(frame.principalClause?.envelope);
        const name = sourceOf?.(frame.complementClause?.envelope);
        return named?.vncApplicationFrame?.normalizedRequest?.sourceStem === "tēn-ē-hu-a"
          && named.vncApplicationFrame.normalizedRequest.subject === "3sg"
          && runtime.isPersonalNameNncResult?.(name) === true && name.surfaceRealization === "Titlācahuān"
          && name.sourceFamily === "possessive-state-nnc" ? "vnc" : null;
      }
      if (particle.particleId === "l3-ca"
        && runtime.isClassicalNahuatlClauseConjunctionResultFrame?.(frame) === true
        && frame.operationKind === "conjunction" && frame.relationFrame?.relation === "unmarked"
        && frame.relationFrame?.coordinationType === "additive" && frame.conjuncts.length === 2) {
        const [first, earth] = frame.conjuncts.map(node => sourceOf?.(node.envelope));
        const heaven = sourceOf?.(first?.supplementClause);
        const pronoun = sourceOf?.(first?.principalClause);
        return runtime.isClassicalNahuatlSupplementationFrame?.(first) === true
          && first.referenceFrame?.headRole === "subject" && first.referenceFrame.referenceIdentityUnified
          && pronoun?.sourceFrame?.stem === "eh-huā" && pronoun.operationFrame?.subject === "3sg"
          && heaven?.wordSurface === "ilhuicahuah" && earth?.wordSurface === "tlālticpaqueh"
          ? "nnc" : null;
      }
      return null;
    }
    function getThicknessMeansHost(runtime, frame) {
      if (runtime.isAdverbialAdjunctionResult?.(frame) !== true
        || frame.ruleProfile?.relation !== "means" || frame.ruleProfile?.degree !== "first"
        || frame.ruleProfile?.order !== "modifier-head" || frame.sourceContract.marker?.issuedResult) return null;
      const thickness = frame.sourceContract.principal.issuedResult;
      const means = frame.sourceContract.adjoined.issuedResult;
      if (runtime.isClassicalNahuatlDeverbalNncGrammarFrame?.(thickness) !== true
        || thickness.operationFrame?.nominalizationKind !== "preterit-agentive"
        || thickness.sourceFrame?.canonicalVncResult?.normalizedRequest?.sourceStem !== "tom-ā-hua"
        || thickness.formulaRealization !== "#0-0(tom-ā-hua-0)c-0#"
        || runtime.isClassicalNahuatlRelationalResult?.(means) !== true
        || means.sourceFrame?.stemId !== "c-means-purpose-reason-time" || means.surface !== "īc") return null;
      return {thickness, means};
    }
    function getDemonstrativeSimilarityMeasure(runtime, frame) {
      if (runtime.isAdverbialAdjunctionResult?.(frame) !== true
        || frame.ruleProfile?.relation !== "manner" || frame.ruleProfile?.order !== "head-modifier"
        || frame.ruleProfile?.degree !== "second" || frame.ruleProfile?.marking !== "unmarked") return null;
      const principal = frame.sourceContract.principal.issuedResult;
      const demonstrative = frame.sourceContract.adjoined.issuedResult;
      const slots = principal?.canonicalResult?.nncSlotFrame?.slots;
      return runtime.isClassicalNahuatlDeverbalNncGrammarFrame?.(principal) === true
        && slots?.predicate?.stem === "iuh-0" && slots.subject?.subject === "2sg"
        && runtime.isClassicalNahuatlPronominalNncResult?.(demonstrative) === true
        && demonstrative.sourceFrame?.familyId === "demonstrative-this" && demonstrative.wordSurface === "īn"
        ? {principal, demonstrative} : null;
    }

    function getBodyMeasureAbilityHost(runtime, host) {
      if (runtime.isAdverbialAdjunctionResult?.(host) !== true || host.ruleProfile?.relation !== "manner"
        || host.ruleProfile.degree !== "second" || host.ruleProfile.order !== "modifier-head") return null;
      const group = host.sourceContract.principal.issuedResult;
      const ability = host.sourceContract.adjoined.issuedResult;
      if (runtime.isClassicalNahuatlAdverbialNuclearResult?.(ability) !== true
        || ability.sourceFrame?.stem !== "huel" || ability.operationFrame?.contextFrame?.negativeParticle
        || runtime.isClassicalNahuatlClauseConjunctionResultFrame?.(group) !== true
        || group.relationFrame?.lexicalType !== "bread-and-butter"
        || group.relationFrame?.adjunctorDistribution !== "none" || group.conjuncts.length !== 2) return null;
      const measures = group.conjuncts.map(node =>
        runtime.getClassicalNahuatlSupplementationClauseSourceFrame?.(node.envelope));
      if (!measures.every(member => runtime.isClassicalNahuatlNominalConstructionResult?.(member) === true
        && member.constructionKind === "cardinal-numeral-nnc"
        && member.operationFrame?.measureFrame?.selectedMeaning === "amount")) return null;
      if (!["tēn", "cama"].every(stem => measures.some(member =>
        member.operationFrame.measureFrame.measureMatrixStem === stem))) return null;
      return {group, ability, measures};
    }

    function resolveClassicalNahuatlParticleCanonicalSentenceInput(options = {}) {
      const suppliedLayer = options.nuclearResultFrame;
      const childhood = suppliedLayer?.canonicalInputFrame;
      const markedChildhood = suppliedLayer?.requestedAdverbialId === "l3-oc"
        && isClassicalParticleNominalConstructionHost(childhood)
        && childhood.constructionKind === "affective-nnc"
        && childhood.wordSurface.toLowerCase() === "tipiltōntli";
      const alternativeSchool = suppliedLayer?.canonicalInputFrame;
      const alternativeSchoolSource = alternativeSchool?.sourceFrame;
      const markedSchoolAlternative = suppliedLayer?.requestedParticleId === "l3-ahno-zo"
        && isClassicalParticleNominalConstructionHost(alternativeSchool)
        && alternativeSchool.constructionKind === "compound-nnc"
        && alternativeSchoolSource?.structure === "integrated"
        && alternativeSchool.operationFrame?.embedRole === "association"
        && alternativeSchoolSource.embedStem === "tēl-pō-ch"
        && alternativeSchoolSource.matrixStem === "cal";
      const runtime = getClassicalNahuatlParticleRuntimeTarget();
      const dawn = suppliedLayer?.canonicalInputFrame;
      const dawnImminence = runtime.isAdverbialAdjunctionResult?.(dawn) === true
        && dawn.ruleProfile?.relation === "time" && dawn.ruleProfile.degree === "first"
        && dawn.sourceContract.adjoined.issuedResult?.sourceFrame?.stemId === "pan-surface-time"
        && dawn.sourceContract.principal.issuedResult?.lateOperationClosureFrame?.operationFrame?.targetStem
          === "tla-t-hui-z-nequi";
      const dawnBreaking = runtime.isClassicalNahuatlVncSentenceResultFrame?.(dawn) === true
        && dawn.vncApplicationFrame?.normalizedRequest?.derivationOptionId
          === "causative:type-one:addition:tla-t-hui-l-ti:tla-t-hui-l-ti-ā";
      const markedDawnAlternative = suppliedLayer?.requestedParticleId === "l3-ahzo"
        && (dawnImminence || dawnBreaking);
      const nominalAlternative = suppliedLayer?.canonicalInputFrame;
      const substanceParent = runtime.getClassicalNahuatlDeverbalNncReloadParent?.(nominalAlternative?.sourceNncSlotFrame);
      const markedSubstanceAlternative = suppliedLayer?.requestedParticleId === "l3-ahzo"
        && runtime.isClassicalNahuatlNncSlotFrame?.(nominalAlternative?.sourceNncSlotFrame) === true
        && nominalAlternative.sourceNncSlotFrame.slots?.subject?.subject === "3common"
        && ((substanceParent?.constructionKind === "predicate-nominalization"
          && substanceParent.operationFrame?.nominalizationKind === "preterit-agentive"
          && substanceParent.sourceFrame?.sourceStem === "al-ā-hua")
          || (substanceParent?.constructionKind === "patientive"
            && substanceParent.sourceFrame?.sourceStem === "tēm-a-lō"
            && substanceParent.operationFrame?.passivePatientiveFamilyFrame?.selectedFamily === "lō-passive-patientive"));
      const priorSentenceFrame =
        options.consumedSentenceFrame
        || options.sentenceResultFrame
        || (options.particleResultFrame?.particleId === "l3-in"
          && isClassicalNahuatlIssuedParticleSentenceLayerFrame(suppliedLayer)
          && (suppliedLayer.requestedParticleId === "l3-ye" || markedChildhood || markedSchoolAlternative
            || markedDawnAlternative || markedSubstanceAlternative) ? suppliedLayer : null);
      if (isClassicalNahuatlIssuedParticleSentenceLayerFrame(priorSentenceFrame)) {
        return {
          authorizationStatus: "authorized",
          blockReason: "",
          nuclearClauseKind: priorSentenceFrame.nuclearClauseKind,
          nuclearFormula: priorSentenceFrame.consumedNuclearFormula,
          nuclearSurface: priorSentenceFrame.consumedNuclearSurface,
          sentenceFormula: priorSentenceFrame.sentenceFormulaDisplay,
          sentenceSurface: priorSentenceFrame.sentenceSurfaceDisplay,
          sentenceFormulaInitialCapitalization: "syntactic-sentence-initial",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-classical-nahuatl-particle-sentence-layer-frame",
          canonicalInputFrame: priorSentenceFrame,
          tense: priorSentenceFrame.tense || ""
        };
      }
      const suppliedNuclearResult =
        options.nuclearResultFrame
        || options.nuclearResult
        || null;
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      if (options.particleResultFrame?.particleId === "l3-in"
        && isClassicalParticleCharacteristicIdentityTopic(suppliedNuclearResult)) {
        return {
          authorizationStatus: "authorized", blockReason: "", nuclearClauseKind: "nnc",
          nuclearFormula: suppliedNuclearResult.formulaRealization,
          nuclearSurface: suppliedNuclearResult.wordSurface,
          sentenceFormula: suppliedNuclearResult.formulaRealization,
          sentenceSurface: suppliedNuclearResult.wordSurface,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-characteristic-identity-topic",
          canonicalInputFrame: suppliedNuclearResult, tense: "",
        };
      }
      if (options.particleResultFrame?.particleId === "l3-no-adverbial"
        && runtimeTarget.isClassicalNahuatlResultFrame?.(suppliedNuclearResult) === true
        && suppliedNuclearResult.operationKind === "adjectival-modification"
        && suppliedNuclearResult.authorizationStatus === "authorized"
        && suppliedNuclearResult.formulaRealization
          === "#0-0(yeh)0-0# in #0-0+m-itz(omi-yō-ti-h)0+⎕-0# in #0-0+m-itz(naca-yō-ti-h)0+⎕-0# + #0-0+t-o(tēuc-yo)0-0#") {
        return {
          authorizationStatus: "authorized", blockReason: "", nuclearClauseKind: "nnc",
          nuclearFormula: suppliedNuclearResult.formulaRealization,
          nuclearSurface: suppliedNuclearResult.surfaceRealization,
          sentenceFormula: suppliedNuclearResult.formulaRealization,
          sentenceSurface: suppliedNuclearResult.surfaceRealization,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-adjectival-nnc-composition-result",
          canonicalInputFrame: suppliedNuclearResult, tense: "",
        };
      }
      const reportHostKind = resolveNamedWorldOwnerReportHost(suppliedNuclearResult, options.particleResultFrame);
      if (reportHostKind) {
        return {
          authorizationStatus: "authorized", blockReason: "", nuclearClauseKind: reportHostKind,
          nuclearFormula: suppliedNuclearResult.formulaRealization,
          nuclearSurface: suppliedNuclearResult.surfaceRealization,
          sentenceFormula: suppliedNuclearResult.formulaRealization,
          sentenceSurface: suppliedNuclearResult.surfaceRealization,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-named-world-owner-report-host",
          canonicalInputFrame: suppliedNuclearResult, tense: "",
        };
      }
      const attestedAdjectivalHost = getClassicalParticleAttestedAdjectivalNncHostProjection(suppliedNuclearResult);
      if (attestedAdjectivalHost) {
        return {
          authorizationStatus: "authorized", blockReason: "",
          nuclearClauseKind: "nnc",
          nuclearFormula: attestedAdjectivalHost.formulaRealization,
          nuclearSurface: attestedAdjectivalHost.wordSurface,
          sentenceFormula: attestedAdjectivalHost.formulaRealization,
          sentenceSurface: suppliedNuclearResult.sentenceSurface,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-attested-adjectival-nnc-cell-result",
          canonicalInputFrame: suppliedNuclearResult,
          tense: ""
        };
      }
      const adjectivalNncHost = getClassicalParticleAdjectivalNncHostProjection(suppliedNuclearResult);
      if (adjectivalNncHost) {
        return {
          authorizationStatus: "authorized", blockReason: "",
          nuclearClauseKind: "nnc",
          nuclearFormula: adjectivalNncHost.nuclearFormulaRealization,
          nuclearSurface: adjectivalNncHost.nuclearSurface,
          sentenceFormula: adjectivalNncHost.formulaRealization,
          sentenceSurface: suppliedNuclearResult.surfaceRealization,
          sentenceFormulaInitialCapitalization: "syntactic-sentence-initial",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-adjectival-nnc-composition-result",
          canonicalInputFrame: suppliedNuclearResult,
          tense: ""
        };
      }
      if (isClassicalParticleGentilicNncHost(suppliedNuclearResult, options.particleResultFrame)) {
        return {
          authorizationStatus: "authorized", blockReason: "",
          nuclearClauseKind: "nnc",
          nuclearFormula: suppliedNuclearResult.formulaRealization,
          nuclearSurface: suppliedNuclearResult.wordSurface,
          sentenceFormula: suppliedNuclearResult.formulaRealization,
          sentenceSurface: suppliedNuclearResult.sentenceSurface,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "preserve",
          canonicalInputKind: "issued-place-gentilic-nnc-result",
          canonicalInputFrame: suppliedNuclearResult,
          tense: ""
        };
      }
      if (options.particleResultFrame?.particleId === "l3-ca"
        && isClassicalNahuatlParticleResultFrame(options.particleResultFrame)
        && runtimeTarget.isClassicalNahuatlClauseConjunctionResultFrame?.(suppliedNuclearResult) === true
        && suppliedNuclearResult.sharedPossessor) {
        const surface = suppliedNuclearResult.surfaceRealization;
        const formula = suppliedNuclearResult.formulaRealization;
        return {
          authorizationStatus: "authorized", blockReason: "",
          nuclearClauseKind: "nnc", nuclearFormula: formula, nuclearSurface: surface,
          sentenceFormula: formula, sentenceSurface: surface,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          sentenceBoundaryPunctuation: ".",
          canonicalInputKind: "issued-shared-possessor-conjunction-result",
          canonicalInputFrame: suppliedNuclearResult,
          tense: "",
        };
      }
      const abilityHost = getBodyMeasureAbilityHost(runtimeTarget, suppliedNuclearResult);
      if (abilityHost) {
        const values = [abilityHost.ability, ...abilityHost.measures];
        const formula = values.map(value => value.formulaRealization.replaceAll("Ø", "0")).join(" + ");
        const surface = values.map(value => value.wordSurface).join(" ");
        return {
          authorizationStatus: "authorized", blockReason: "", nuclearClauseKind: "nnc",
          nuclearFormula: formula, nuclearSurface: surface, sentenceFormula: formula, sentenceSurface: surface,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-adverbial-adjunction-result", canonicalInputFrame: suppliedNuclearResult, tense: "",
        };
      }
      const thicknessHost = getThicknessMeansHost(runtimeTarget, suppliedNuclearResult);
      if (thicknessHost) {
        const {thickness, means} = thicknessHost;
        const formula = [means.formula.replaceAll("Ø", "0"), thickness.formulaRealization].join(" + ");
        return {
          authorizationStatus: "authorized", blockReason: "", nuclearClauseKind: "nnc",
          nuclearFormula: formula, nuclearSurface: suppliedNuclearResult.embeddedSurface,
          sentenceFormula: formula, sentenceSurface: suppliedNuclearResult.surface,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-adverbial-adjunction-result",
          canonicalInputFrame: suppliedNuclearResult, tense: "",
        };
      }
      const measure = getDemonstrativeSimilarityMeasure(runtimeTarget, suppliedNuclearResult);
      if (measure) {
        const formula = `${measure.principal.formulaRealization} + ${measure.demonstrative.formulaRealization}`;
        return {
          authorizationStatus: "authorized", blockReason: "", nuclearClauseKind: "nnc",
          nuclearFormula: formula, nuclearSurface: suppliedNuclearResult.embeddedSurface,
          sentenceFormula: `${formula}.`, sentenceSurface: suppliedNuclearResult.surface,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-adverbial-adjunction-result",
          canonicalInputFrame: suppliedNuclearResult, tense: "",
        };
      }
      if (isClassicalParticleAdverbialCompositionHost(suppliedNuclearResult)) {
        const nucleus = resolveClassicalNahuatlParticleCanonicalSentenceInput({
          nuclearResultFrame: suppliedNuclearResult.sourceContract.principal.issuedResult
        });
        const temporal = suppliedNuclearResult.ruleProfile?.relation === "time"
          && suppliedNuclearResult.ruleProfile?.order === "modifier-head"
          && suppliedNuclearResult.sourceContract.adjoined.issuedResult?.lexicalEntryId === "44.6-ihcuac"
          && suppliedNuclearResult.sourceContract.principal.issuedResult?.vncApplicationFrame?.normalizedRequest?.sourceStem === "huē-i-ya";
        const composed = temporal ? runtimeTarget.buildClassicalNahuatlSupplementationClauseEnvelope?.(
          suppliedNuclearResult, {referenceId: "temporal-clause", subjectReferenceId: "temporal-clause"}
        ) : null;
        return {
          ...nucleus,
          sentenceFormula: composed?.formulaRealization?.replaceAll("Ø", "0") || suppliedNuclearResult.formulaRecord.formula,
          sentenceSurface: suppliedNuclearResult.surface,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-adverbial-adjunction-result",
          canonicalInputFrame: suppliedNuclearResult
        };
      }
      if (isClassicalParticleRelationalHost(suppliedNuclearResult)) {
        return {
          authorizationStatus: "authorized", blockReason: "",
          nuclearClauseKind: "nnc",
          nuclearFormula: suppliedNuclearResult.formula,
          nuclearSurface: suppliedNuclearResult.surface,
          sentenceFormula: suppliedNuclearResult.formula,
          sentenceSurface: suppliedNuclearResult.surface,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-adverbialized-relational-result",
          canonicalInputFrame: suppliedNuclearResult,
          tense: ""
        };
      }
      if (isClassicalParticleSupplementedHost(suppliedNuclearResult)) {
        return {
          authorizationStatus: "authorized", blockReason: "",
          nuclearClauseKind: suppliedNuclearResult.principalClause.unitKind,
          nuclearFormula: suppliedNuclearResult.principalClause.formulaRealization,
          nuclearSurface: suppliedNuclearResult.principalClause.surface,
          sentenceFormula: suppliedNuclearResult.formulaRealization,
          sentenceSurface: suppliedNuclearResult.surfaceRealization,
          sentenceFormulaInitialCapitalization: "syntactic-sentence-initial",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: suppliedNuclearResult.kind === "classical-nahuatl-rumored-report-frame"
            ? "issued-rumored-report-result"
            : "issued-supplementation-result",
          canonicalInputFrame: suppliedNuclearResult,
          tense: suppliedNuclearResult.principalClause.tense || ""
        };
      }
      if (isClassicalParticleNominalConstructionHost(suppliedNuclearResult)) {
        return {
          authorizationStatus: "authorized", blockReason: "",
          nuclearClauseKind: "nnc",
          nuclearFormula: suppliedNuclearResult.formulaRealization,
          nuclearSurface: suppliedNuclearResult.wordSurface,
          sentenceFormula: suppliedNuclearResult.formulaRealization,
          sentenceSurface: suppliedNuclearResult.sentenceSurface,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-nominal-construction-result",
          canonicalInputFrame: suppliedNuclearResult,
          tense: ""
        };
      }
      if (isClassicalParticleExternalAdverbialHost(suppliedNuclearResult)) {
        return {
          authorizationStatus: "authorized", blockReason: "",
          nuclearClauseKind: suppliedNuclearResult.sourceFrame.clauseKind === "vnc" ? "vnc" : "nnc",
          nuclearFormula: suppliedNuclearResult.formulaRealization,
          nuclearSurface: suppliedNuclearResult.wordSurface,
          sentenceFormula: suppliedNuclearResult.formulaRealization,
          sentenceSurface: suppliedNuclearResult.sentenceSurface,
          sentenceFormulaInitialCapitalization: "preserve",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-external-adverbial-nuclear-result",
          canonicalInputFrame: suppliedNuclearResult,
          tense: ""
        };
      }
      if (
        typeof runtimeTarget?.isClassicalNahuatlVncSentenceResultFrame === "function"
        && runtimeTarget.isClassicalNahuatlVncSentenceResultFrame(suppliedNuclearResult)
      ) {
        return {
          authorizationStatus: "authorized",
          blockReason: "",
          nuclearClauseKind: "vnc",
          nuclearFormula: suppliedNuclearResult.consumedNuclearFormula,
          nuclearSurface: suppliedNuclearResult.consumedNuclearSurface,
          sentenceFormula: suppliedNuclearResult.sentenceFormulaDisplay,
          sentenceSurface: suppliedNuclearResult.sentenceSurfaceDisplay,
          embeddedSentenceSurface: suppliedNuclearResult.embeddedSurface,
          sentenceFormulaInitialCapitalization:
            suppliedNuclearResult.sentenceFormulaInitialCapitalization,
          sentenceSurfaceInitialCapitalization:
            suppliedNuclearResult.sentenceSurfaceInitialCapitalization,
          canonicalInputKind: "classical-nahuatl-vnc-sentence-result-frame",
          canonicalInputFrame: suppliedNuclearResult,
          tense: String(
            suppliedNuclearResult.canonicalSourceFrame?.normalizedRequest?.tense
            || ""
          )
        };
      }
      if (
        typeof runtimeTarget?.isClassicalNahuatlIssuedNncSentenceSurfaceFrame === "function"
        && runtimeTarget.isClassicalNahuatlIssuedNncSentenceSurfaceFrame(
          suppliedNuclearResult
        )
      ) {
        return {
          authorizationStatus: "authorized",
          blockReason: "",
          nuclearClauseKind: "nnc",
          nuclearFormula: String(suppliedNuclearResult.baseNncFormula || "").trim(),
          nuclearSurface: String(
            suppliedNuclearResult.canonicalNuclearSurface
            || suppliedNuclearResult.nuclearSurface
            || ""
          ).trim(),
          sentenceFormula: String(
            suppliedNuclearResult.sentenceFormulaDisplay || ""
          ).trim(),
          sentenceSurface: String(
            suppliedNuclearResult.sentenceSurface || ""
          ).trim(),
          sentenceFormulaInitialCapitalization: "syntactic-sentence-initial",
          sentenceSurfaceInitialCapitalization: "syntactic-sentence-initial",
          canonicalInputKind: "issued-classical-nahuatl-nnc-sentence-surface-frame",
          canonicalInputFrame: suppliedNuclearResult,
          tense: ""
        };
      }
      return {
        authorizationStatus: "blocked",
        blockReason: "canonical-issued-nuclear-result-required",
        nuclearClauseKind: "",
        nuclearFormula: "",
        nuclearSurface: "",
        sentenceFormula: "",
        sentenceSurface: "",
        sentenceFormulaInitialCapitalization: "preserve",
        sentenceSurfaceInitialCapitalization: "preserve",
        canonicalInputKind: "",
        canonicalInputFrame: null,
        tense: ""
      };
    }
    function issueClassicalNahuatlParticleSentenceBindingFrame(
      operationId = "",
      currentResult = null
    ) {
      const normalizedOperationId = String(operationId || "").trim();
      const recognized = [
        "sentence:adverbial-adjunction",
        "sentence:particle-adjunction",
        "particle:negative-selection",
        "particle:negative-attachment"
      ].includes(normalizedOperationId);
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      const exactParticleResult = isClassicalNahuatlParticleResultFrame(
        currentResult
      ) ? currentResult : null;
      const exactSentenceLayer = isClassicalNahuatlIssuedParticleSentenceLayerFrame(
        currentResult
      ) ? currentResult : null;
      const exactVncSentence = Boolean(
        typeof runtimeTarget?.isClassicalNahuatlVncSentenceResultFrame
          === "function"
        && runtimeTarget.isClassicalNahuatlVncSentenceResultFrame(
          currentResult
        )
      ) ? currentResult : null;
      const exactNncSentence = Boolean(
        typeof runtimeTarget?.isClassicalNahuatlIssuedNncSentenceSurfaceFrame
          === "function"
        && runtimeTarget.isClassicalNahuatlIssuedNncSentenceSurfaceFrame(
          currentResult
        )
      ) ? currentResult : null;
      const exactHostClause = (normalizedOperationId === "particle:negative-attachment"
        && isClassicalNahuatlNegativeParticleSelectionFrame(currentResult)
        && currentResult.authorizationStatus === "authorized" ? currentResult : null)
        || (isClassicalParticleAdverbialCompositionHost(currentResult)
          || getThicknessMeansHost(runtimeTarget, currentResult)
          || getDemonstrativeSimilarityMeasure(runtimeTarget, currentResult)
          || getBodyMeasureAbilityHost(runtimeTarget, currentResult) ? currentResult : null)
        || (getClassicalParticleAttestedAdjectivalNncHostProjection(currentResult) ? currentResult : null)
        || (getClassicalParticleAdjectivalNncHostProjection(currentResult) ? currentResult : null)
        || (normalizedOperationId === "sentence:particle-adjunction"
          && isClassicalParticleCharacteristicIdentityTopic(currentResult) ? currentResult : null)
        || exactSentenceLayer
        || exactVncSentence
        || exactNncSentence
        || (isClassicalParticleRelationalHost(currentResult) ? currentResult : null)
        || (isClassicalParticleGentilicNncHost(currentResult) ? currentResult : null)
        || (isClassicalParticleNominalConstructionHost(currentResult) ? currentResult : null)
        || (isClassicalParticleExternalAdverbialHost(currentResult) ? currentResult : null)
        || (isClassicalParticleSupplementedHost(currentResult) ? currentResult : null);
      const particleEntry = exactParticleResult
        ? getClassicalNahuatlParticleSourceEntries().find(
          entry => entry.id === exactParticleResult.particleId
        ) || null
        : null;
      const adverbialEntry = exactParticleResult
        ? findClassicalNahuatlSentenceAdverbialEntry(
          exactParticleResult.particleId
        )
        : null;
      let inputRole = "";
      let requiredChoiceIds = [];
      let requiredResultRoles = [];
      let accepted = false;
      if (normalizedOperationId === "particle:negative-attachment") {
        if (isClassicalNahuatlNegativeParticleSelectionFrame(exactHostClause)) {
          inputRole = "host-clause"; requiredResultRoles = ["particle-adjunct"]; accepted = true;
        } else if (exactParticleResult && particleEntry?.formulaSegments?.length === 1
          && particleEntry.placement?.scope !== "bound-to-following") {
          inputRole = "particle-adjunct"; requiredResultRoles = ["host-clause"]; accepted = true;
        }
      } else if (normalizedOperationId === "sentence:adverbial-adjunction") {
        if (exactHostClause) {
          inputRole = exactSentenceLayer
            ? "consumed-sentence"
            : "host-clause";
          requiredChoiceIds = ["sentence-adverbial-id"];
          accepted = true;
        } else if (exactParticleResult && adverbialEntry) {
          inputRole = "adverbial-source";
          requiredResultRoles = ["host-clause"];
          accepted = true;
        }
      } else if (normalizedOperationId === "sentence:particle-adjunction") {
        if (exactHostClause) {
          inputRole = exactSentenceLayer
            ? "consumed-sentence"
            : "host-clause";
          requiredResultRoles = ["particle-adjunct"];
          accepted = true;
        } else if (exactParticleResult && particleEntry) {
          inputRole = "particle-adjunct";
          requiredResultRoles = ["host-clause"];
          if (particleEntry.id === "l3-no-interjection") {
            requiredChoiceIds = ["speaker-gender"];
          }
          accepted = true;
        }
      } else if (
        normalizedOperationId === "particle:negative-selection"
        && exactParticleResult
      ) {
        inputRole = "preceding-particle-context";
        requiredChoiceIds = ["sentence-kind"];
        accepted = true;
      }
      const frame = Object.freeze({
        kind: "classical-nahuatl-particle-sentence-binding-frame",
        version: 1,
        authorizationStatus: accepted ? "authorized" : "blocked",
        blockReason: accepted
          ? ""
          : !recognized
            ? "classical-particle-sentence-binding-operation-not-recognized"
            : "classical-particle-sentence-binding-exact-result-incompatible",
        operationId: recognized ? normalizedOperationId : "",
        exactResult: accepted ? currentResult : null,
        exactHostClause: accepted ? exactHostClause : null,
        exactParticleResult: accepted ? exactParticleResult : null,
        inputRole,
        bindingIds: Object.freeze(accepted ? [inputRole] : []),
        requiredChoiceIds: Object.freeze(requiredChoiceIds),
        // §3.3: ca# follows mā/tlā only in wishes or commands; admonition
        // retains ah#. These are context choices, not punctuation variants.
        sentenceKindOptions: Object.freeze(accepted
          && normalizedOperationId === "particle:negative-selection"
          ? negativeSentenceKinds
          : []),
        requiredResultRoles: Object.freeze(requiredResultRoles),
        ownerChoicesRequired: Boolean(
          requiredChoiceIds.length || requiredResultRoles.length
        ),
        ownerInputAcceptanceProven: accepted,
        // A nonmatching whole Result may still be seedable through its own
        // sentence owner. This binder proves accepted roles only; it does not
        // issue a cross-owner grammatical rejection.
        ownerRejectionProven: false,
        exactResultIdentityPreserved: accepted,
        ownerAuthorizationStillRequired: true,
        grammarAuthority: false,
        formulaStringAuthority: false,
        surfaceStringAuthority: false
      });
      issuedParticleSentenceBindingFrames.add(frame);
      return frame;
    }
    function isClassicalNahuatlParticleSentenceBindingFrame(frame = null) {
      if (
        !frame
        || !issuedParticleSentenceBindingFrames.has(frame)
        || frame.kind
          !== "classical-nahuatl-particle-sentence-binding-frame"
        || frame.version !== 1
        || !["authorized", "blocked"].includes(frame.authorizationStatus)
        || !Array.isArray(frame.bindingIds)
        || !Array.isArray(frame.requiredChoiceIds)
        || !Array.isArray(frame.requiredResultRoles)
        || frame.ownerAuthorizationStillRequired !== true
        || frame.grammarAuthority !== false
        || frame.formulaStringAuthority !== false
        || frame.surfaceStringAuthority !== false
        || !Object.isFrozen(frame)
        || !Object.isFrozen(frame.bindingIds)
        || !Object.isFrozen(frame.requiredChoiceIds)
        || !Object.isFrozen(frame.requiredResultRoles)
      ) return false;
      if (frame.authorizationStatus === "blocked") {
        return Boolean(
          frame.blockReason
          && frame.ownerInputAcceptanceProven === false
          && frame.bindingIds.length === 0
        );
      }
      const exactIdentityValid = frame.inputRole === "host-clause"
        ? frame.exactResult === frame.exactHostClause
          && Boolean(frame.exactHostClause)
        : frame.inputRole === "consumed-sentence"
          ? frame.exactResult === frame.exactHostClause
            && isClassicalNahuatlIssuedParticleSentenceLayerFrame(
              frame.exactHostClause
            )
          : [
            "adverbial-source",
            "particle-adjunct",
            "preceding-particle-context"
          ].includes(frame.inputRole)
            ? frame.exactResult === frame.exactParticleResult
              && isClassicalNahuatlParticleResultFrame(
                frame.exactParticleResult
              )
            : false;
      return Boolean(
        frame.blockReason === ""
        && frame.ownerInputAcceptanceProven === true
        && frame.ownerRejectionProven === false
        && frame.exactResultIdentityPreserved === true
        && frame.bindingIds.length === 1
        && frame.bindingIds[0] === frame.inputRole
        && exactIdentityValid
      );
    }
    function buildClassicalNahuatlAdverbialContextualMeaningFrame(
      entry = null,
      tense = ""
    ) {
      const normalizedTense = String(tense || "").trim().toLowerCase();
      const past = ["past", "preterit", "imperfect", "past-optative"]
        .includes(normalizedTense);
      const future = normalizedTense === "future";
      const tenseRequired = entry?.id === "l3-quin";
      const licensed = !tenseRequired || past || future;
      const contextualMeaning = entry?.id === "l3-ye"
        ? future ? "soon" : "already"
        : entry?.id === "l3-quin"
          ? past ? "just now" : future ? "presently" : ""
          : entry?.meanings?.[0] || "";
      return freezeClassicalNahuatlLesson3ParticleResult({
        kind: "classical-nahuatl-adverbial-contextual-meaning-frame",
        particleId: entry?.id || "",
        tense: normalizedTense,
        tenseRequired,
        licensed,
        contextualMeaning,
        meaningDerivedByApplication: true,
        userSelectableMeaningVariant: false,
        translationAuthority: false
      });
    }
    function getClassicalNahuatlSentenceAdverbialAvailability(particleId = "", tense = "") {
      const entry = findClassicalNahuatlSentenceAdverbialEntry(particleId);
      const context = entry
        ? buildClassicalNahuatlAdverbialContextualMeaningFrame(entry, tense)
        : null;
      return Object.freeze({
        ready: Boolean(context?.licensed),
        blockReason: !entry ? "classical-sentence-adverbial-entry-required"
          : context.licensed ? "" : "classical-adverbial-tense-context-not-licensed",
        contextualMeaningFrame: context,
        grammarAuthority: false,
      });
    }
    function buildClassicalNahuatlSentenceAdverbialLayerFrame(options = {}) {
      if (!options || typeof options !== "object") {
        options = {};
      }
      const allowedOptionKeys = new Set([
        "particleSourceFrame",
        "particleResultFrame",
        "nuclearResultFrame",
        "consumedSentenceFrame"
      ]);
      const unexpectedOptionKey = Reflect.ownKeys(options)
        .map(String)
        .find(key => !allowedOptionKeys.has(key));
      const unexpectedOptionValue = unexpectedOptionKey
        ? Object.getOwnPropertyDescriptor(options, unexpectedOptionKey)
            ?.value
        : null;
      const authorityPath = unexpectedOptionKey
        ? findClassicalNahuatlLesson3ExternalAuthorityPath({
            [unexpectedOptionKey]: unexpectedOptionValue
          })
        : "";
      const inputParticleResultFrame = options.particleResultFrame || null;
      const inputParticleResultSupplied = Boolean(
        inputParticleResultFrame
      );
      const inputParticleResultAuthorized =
        !inputParticleResultSupplied
        || isClassicalNahuatlParticleResultFrame(
          inputParticleResultFrame
        );
      const particleInputsConflict = Boolean(
        inputParticleResultSupplied
        && options.particleSourceFrame
      );
      const particleSourceFrame = inputParticleResultSupplied
        && inputParticleResultAuthorized
        ? inputParticleResultFrame.sourceFrame
        : options.particleSourceFrame || null;
      const adverbialOmitted =
        !particleSourceFrame
        && !inputParticleResultSupplied
        && !unexpectedOptionKey;
      const particleSourceAuthorized =
        isClassicalNahuatlParticleSourceFrame(particleSourceFrame);
      const requestedAdverbialId = particleSourceAuthorized
        ? particleSourceFrame.particleId
        : "";
      const canonicalInput =
        resolveClassicalNahuatlParticleCanonicalSentenceInput(options);
      const nuclearClauseKind = canonicalInput.nuclearClauseKind;
      const nuclearFormula = canonicalInput.nuclearFormula;
      const nuclearSurface = canonicalInput.nuclearSurface;
      const consumedSentenceFormula = canonicalInput.sentenceFormula;
      const consumedSentenceSurface = canonicalInput.sentenceSurface;
      const sentenceFormulaInitialCapitalization =
        canonicalInput.sentenceFormulaInitialCapitalization;
      const sentenceSurfaceInitialCapitalization =
        canonicalInput.sentenceSurfaceInitialCapitalization;
      const removeSyntacticInitialCapitalization = (value, provenance) => provenance === "syntactic-sentence-initial" && value
        ? `${value.charAt(0).toLowerCase()}${value.slice(1)}`
        : value;
      const clauseKindAllowed = canonicalInput.authorizationStatus === "authorized"
        && (nuclearClauseKind === "vnc" || nuclearClauseKind === "nnc");
      const tense = canonicalInput.tense || "";
      const inventoryEntry = adverbialOmitted
        ? null
        : getClassicalNahuatlParticleSourceEntries()
          .find(entry => entry.id === requestedAdverbialId) || null;
      const selectedEntry = adverbialOmitted
        ? null
        : findClassicalNahuatlSentenceAdverbialEntry(
            requestedAdverbialId
          );
      const particleResultFrame = inputParticleResultSupplied
        && inputParticleResultAuthorized
        ? inputParticleResultFrame
        : particleSourceAuthorized
          ? buildClassicalNahuatlParticleResultFrame(particleSourceFrame)
          : null;
      const contextualMeaningFrame = selectedEntry
        ? buildClassicalNahuatlAdverbialContextualMeaningFrame(
            selectedEntry,
            tense
          )
        : null;
      const iyohpaObligation = getIyohpaParticleObligation(canonicalInput.canonicalInputFrame);
      const contextualMeaningLicensed = (!iyohpaObligation
        || iyohpaObligation.licensedParticleIds.includes(selectedEntry?.id))
        && (!contextualMeaningFrame || contextualMeaningFrame.licensed === true
          || (iyohpaObligation && selectedEntry?.id === "l3-quin"));
      const authorized = !adverbialOmitted
        && !unexpectedOptionKey
        && !authorityPath
        && !particleInputsConflict
        && inputParticleResultAuthorized
        && particleSourceAuthorized
        && clauseKindAllowed
        && Boolean(nuclearFormula)
        && Boolean(selectedEntry)
        && contextualMeaningLicensed
        && isClassicalNahuatlParticleResultFrame(particleResultFrame);
      const blocked = !adverbialOmitted && !authorized;
      const sourceForm = authorized ? particleResultFrame.surface : "";
      const formulaParticle = authorized
        ? particleResultFrame.formula
        : "";
      const embeddedSentenceFormula = removeSyntacticInitialCapitalization(consumedSentenceFormula, sentenceFormulaInitialCapitalization);
      const embeddedSentenceSurface = canonicalInput.embeddedSentenceSurface !== undefined
        ? `${canonicalInput.embeddedSentenceSurface}${String(consumedSentenceSurface).match(/[.?!]$/u)?.[0] || ""}`
        : removeSyntacticInitialCapitalization(consumedSentenceSurface, sentenceSurfaceInitialCapitalization);
      // An adverb of the optative nucleus follows its wish introducer (§9.5).
      // Consume the issued sentence's typed constituents, not its printed text.
      const sentenceFrame = canonicalInput.canonicalInputKind === "classical-nahuatl-vnc-sentence-result-frame"
        ? canonicalInput.canonicalInputFrame.sentenceSurfaceFrame : null;
      const withinWish = authorized && sentenceFrame?.mood === "optative"
        && sentenceFrame.sentenceParticles?.some(particle => ["mā", "tlā"].includes(particle));
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      const sentenceFormulaDisplay = authorized
        ? withinWish
          ? runtimeTarget.buildClassicalNahuatlVncSentenceFormulaRealization(sentenceFrame, nuclearFormula, particleResultFrame)
          : `${formulaParticle} ${embeddedSentenceFormula}`
        : "";
      const sentenceSurfaceDisplay = authorized
        ? withinWish
          ? runtimeTarget.buildClassicalNahuatlVncSentenceSurfaceRealization(sentenceFrame, nuclearSurface, particleResultFrame)
          : `${sourceForm.charAt(0).toUpperCase()}${sourceForm.slice(1)} ${embeddedSentenceSurface}`
        : "";
      const formulaProjection = authorized ? Object.freeze({
        kind: "classical-nahuatl-sentence-adverbial-formula-projection",
        particleSourceFrame,
        particleResultFrame,
        canonicalInputFrame: canonicalInput.canonicalInputFrame,
        formula: sentenceFormulaDisplay,
        derivedFromWrittenProjection: false
      }) : null;
      const writtenProjection = authorized ? Object.freeze({
        kind: "classical-nahuatl-sentence-adverbial-written-projection",
        particleSourceFrame,
        particleResultFrame,
        canonicalInputFrame: canonicalInput.canonicalInputFrame,
        surface: sentenceSurfaceDisplay,
        derivedFromFormulaProjection: false
      }) : null;
      return issueClassicalNahuatlParticleSentenceLayerFrame({
        kind: "classical-nahuatl-sentence-adverbial-layer-frame",
        version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
        requestedAdverbialId,
        choiceOptionProjection:particleChoiceProjection({adverbialId:particleChoiceField("adverbialId",
          clauseKindAllowed && !particleInputsConflict && inputParticleResultAuthorized && !unexpectedOptionKey
            ? inputParticleResultSupplied ? selectedEntry ? [requestedAdverbialId] : []
              : [{optionId:"",label:"none",availabilityStatus:"available"},...getClassicalNahuatlSentenceAdverbialEntries().map(entry=>{
                  const availability=getClassicalNahuatlSentenceAdverbialAvailability(entry.id,tense);
                  return {optionId:entry.id,label:entry.displayForm || entry.sourceForm || entry.id,
                    availabilityStatus:availability.ready?"available":"incompatible",blockReason:availability.blockReason};
                })] : [],particleSourceFrame?.particleId,requestedAdverbialId,{editable:!inputParticleResultSupplied,required:false})}),
        adverbialOmitted,
        active: !adverbialOmitted,
        authorizationStatus: authorized ? "authorized" : blocked ? "blocked" : "inactive",
        blockReason: blocked
          ? authorityPath
            ? `classical-sentence-adverbial-external-authority-forbidden:${authorityPath}`
            : unexpectedOptionKey
              ? (
                unexpectedOptionKey === "adverbialId"
                || unexpectedOptionKey === "candidate"
              )
                ? "classical-particle-owner-issued-source-required"
                : `classical-sentence-adverbial-option-forbidden:${unexpectedOptionKey}`
              : particleInputsConflict
                ? "classical-sentence-adverbial-source-and-result-are-mutually-exclusive"
                : !inputParticleResultAuthorized
                  ? "classical-particle-owner-issued-result-required"
              : !particleSourceAuthorized
                ? particleSourceFrame?.blockReason
                  || "classical-particle-owner-issued-source-required"
                : canonicalInput.authorizationStatus !== "authorized"
            ? canonicalInput.blockReason
            : !clauseKindAllowed
            ? "sentence-adverbial-requires-vnc-or-nnc"
            : !nuclearFormula
              ? "sentence-adverbial-requires-authorized-nuclear-formula"
              : !inventoryEntry || !selectedEntry
                ? "sentence-adverbial-not-in-composable-particle-inventory"
                : !contextualMeaningLicensed
                  ? "classical-adverbial-tense-context-not-licensed"
                : "sentence-adverbial-not-authorized"
          : "",
        particleSourceFrame:
          particleSourceAuthorized ? particleSourceFrame : null,
        inputParticleResultFrame:
          inputParticleResultAuthorized && inputParticleResultSupplied
            ? inputParticleResultFrame
            : null,
        particleResultFrame:
          authorized ? particleResultFrame : null,
        selectedEntry: freezeOwnedParticleEntrySnapshot(selectedEntry),
        sourceForm,
        functionScope: selectedEntry?.functionScope || "",
        placement: freezeClassicalNahuatlLesson3ParticleResult(selectedEntry?.placement) || null,
        sequenceRole: "adverbial-modifier",
        sequenceOrder: withinWish ? "after-wish-introduction-before-nucleus" : "before-consumed-sentence",
        sequenceOrderAuthority: "typed-placement-fact",
        tense,
        contextualMeaningFrame,
        nuclearClauseKind,
        canonicalInputKind: canonicalInput.canonicalInputKind,
        canonicalInputFrame: authorized ? canonicalInput.canonicalInputFrame : null,
        consumedNuclearFormula: nuclearFormula,
        consumedNuclearSurface: nuclearSurface,
        consumedSentenceFormula,
        consumedSentenceSurface,
        sentenceFormulaInitialCapitalization,
        sentenceSurfaceInitialCapitalization,
        sentenceFormulaDisplay,
        sentenceSurfaceDisplay,
        formulaProjection,
        writtenProjection,
        formulaDerivedFromWrittenProjection: false,
        writtenDerivedFromFormulaProjection: false,
        nuclearFormulaAuthority: "consumed-not-created",
        authorizedForNuclearClause: false,
        particleAuthorityOnly: true,
        paradigmatic: false,
        callerSuppliedAuthorityAccepted: false,
        formulaStringAuthority: false,
        displayStringsAreAuthority: false,
        lessonMetadataAuthority: false
      });
    }
    function getClassicalNahuatlParticleWishCarrierProfile(entry = null) {
      const segments = entry?.formulaSegments || [];
      // These are roles of genuine attested Source constituents, not an
      // example/option-identity permit or a caller-supplied analysis.
      if (entry?.functionScope === "negation" && segments.length === 3
        && segments[0] === "mā" && segments[1] === "ca#"
        && ["ye", "oc"].includes(segments[2])) {
        return Object.freeze({ kind: "negative-temporal-wish-carrier",
          introductoryParticle: "mā", negativePrefix: "ca#",
          negativeScope: "temporal-adverbial", temporalParticle: segments[2] });
      }
      if (entry?.functionScope === "negation" && segments.length === 3
        && segments[0] === "mā" && segments[1] === "ca#"
        && ["zo", "nō"].includes(segments[2])) {
        return Object.freeze({
          kind: segments[2] === "zo" ? "negative-modal-wish-carrier" : "negative-additive-wish-carrier",
          introductoryParticle: "mā", negativePrefix: "ca#",
          negativeScope: segments[2] === "zo" ? "modal-adverbial" : "additive-adverbial",
          negatedParticle: segments[2]
        });
      }
      if (entry?.functionScope === "collocation" && segments.length === 4
        && segments[0] === "mā" && segments[1] === "ca#"
        && segments[2] === "no" && segments[3] === "zo") {
        return Object.freeze({ kind: "negative-additive-wish-carrier",
          introductoryParticle: "mā", negativePrefix: "ca#",
          negativeScope: "additive-adverbial", negatedParticle: "no", followingParticle: "zo" });
      }
      if (entry?.functionScope === "collocation" && segments.length === 2
        && segments[0] === "mā" && segments[1] === "tēl") {
        return Object.freeze({ kind: "encouraged-wish-carrier",
          introductoryParticle: "mā", encouragementParticle: "tēl" });
      }
      if (entry?.functionScope === "collocation" && segments.length === 2
        && segments[1] === "mā"
        && findClassicalNahuatlLesson3ParticleEntry(segments[0])
          ?.functionScope === "interjection") {
        return Object.freeze({ kind: "fervent-wish-carrier",
          introductoryParticle: "mā", intensifier: segments[0] });
      }
      return null;
    }
    function getSentenceParticleEntryGuard(entry,canonicalInput,honorificized=false) {
      const specializedSentenceControlOwnsEntry=CLASSICAL_NAHUATL_SPECIALIZED_SENTENCE_PARTICLE_IDS.includes(entry?.id);
      const adverbial = canonicalInput.canonicalInputFrame;
      const relationalNumeralMeans = isClassicalParticleRelationalHost(adverbial)
        && adverbial.sourceFrame.stemId === "ca-means"
        && adverbial.surface === "cētica";
      const boundAntecessive = entry?.id === "l3-o-antecessive" && !honorificized
        && (relationalNumeralMeans || (isClassicalParticleExternalAdverbialHost(adverbial)
          && adverbial.operationFrame?.degree === "second-degree"
          && ["44.5-huel", "44.5-cuel", "44.6-cen"].includes(adverbial.lexicalEntryId)));
      const placementAuthorized = boundAntecessive
        || ["clause-initial","independent-utterance","collocation-sequence","floating"].includes(entry?.placement?.scope);
      const baseEntry=!specializedSentenceControlOwnsEntry&&placementAuthorized?findClassicalNahuatlSentenceParticleEntry(entry?.id):null;
      const conjunctionRouteRequired=entry?.functionScope==="conjunctor";
      const wishCarrierProfile=getClassicalNahuatlParticleWishCarrierProfile(entry);
      const sentenceFrame=canonicalInput.canonicalInputKind==="classical-nahuatl-vnc-sentence-result-frame"?canonicalInput.canonicalInputFrame.sentenceSurfaceFrame:null;
      const particles=sentenceFrame?.sentenceParticles||[];
      const wishCarrierLicensed=!wishCarrierProfile||Boolean(canonicalInput.authorizationStatus==="authorized"
        && sentenceFrame?.mood==="optative" && sentenceFrame.lesson9SentenceType==="wish-sentence"
        && sentenceFrame.introductoryParticle==="mā" && particles.filter(x=>x==="mā").length===1
        && particles.every(x=>["mā","ō#"].includes(x)) && sentenceFrame.lesson9NegativeRequested===false
        && sentenceFrame.negativePrefixOutsideVnc===false && !honorificized);
      return {baseEntry,specializedSentenceControlOwnsEntry,placementAuthorized,boundAntecessive,conjunctionRouteRequired,wishCarrierProfile,wishCarrierLicensed};
    }
    function canOmitTemporalParticleDependentClause(host) {
      const source = host?.sourceFrame;
      return isClassicalParticleRelationalHost(host)
        && source.stemId === "c-means-purpose-reason-time"
        && (!source.relationalFunction || source.relationalFunction === "time")
        && source.sentencePosition === "initial"
        && !source.negative
        && !source.adjunctorIn
        && !source.dependentClausePresent;
    }

    function projectOmittedTemporalParticleClause(host, particle) {
      if (!canOmitTemporalParticleDependentClause(host)
        || !isClassicalNahuatlParticleResultFrame(particle) || particle.particleId !== "l3-ach") return null;
      const source = host.sourceFrame;
      const runtime = getClassicalNahuatlParticleRuntimeTarget();
      const relational = runtime.requestClassicalRelationalNncResult?.({
        nounstem: {
          kind: "classical-nahuatl-nnc-nounstem-request",
          stemId: source.stemId,
          formation: "option-one",
          operation: "relational-nnc",
          sourceKind: "possessor",
          sourceFormation: "plain-nounstem",
          sourceMode: "whole-stem",
          sourceStem: "c",
          sourceMatrixStem: "c",
          relationalFunction: "time",
        },
        state: source.state,
        possessorId: source.possessorId,
        subjectMode: source.subjectMode,
        subjectId: source.subjectId,
        sentencePosition: source.sentencePosition,
        adjunctorIn: true,
        dependentClausePresent: false,
      });
      if (runtime.isClassicalNahuatlRelationalResult?.(relational) !== true
        || relational.contextualFacts?.fusedAdjunctorSurfaceAllowed !== true) return null;
      const adjunctor = buildClassicalNahuatlParticleResultFrame(buildClassicalNahuatlParticleSourceFrame("l3-in"));
      if (!isClassicalNahuatlParticleResultFrame(adjunctor)) return null;
      return Object.freeze({
        kind: "classical-nahuatl-absent-adjunct-particle-projection",
        exactAchResult: particle,
        exactOriginalHost: host,
        exactRelationalResult: relational,
        exactAdjunctorResult: adjunctor,
        adjunctPresent: false,
        participantContact: "none",
        callerSuppliedAuthorityAccepted: false,
      });
    }

    function buildClassicalNahuatlSentenceParticleLayerFrame(options = {}) {
      if (!options || typeof options !== "object") {
        options = {};
      }
      const allowedOptionKeys = new Set([
        "particleSourceFrame",
        "particleResultFrame",
        "nuclearResultFrame",
        "consumedSentenceFrame",
        "honorificized",
        "speakerGender"
      ]);
      const omissionAvailable = !options.particleSourceFrame && !options.consumedSentenceFrame
        && options.honorificized !== true && canOmitTemporalParticleDependentClause(options.nuclearResultFrame)
        && isClassicalNahuatlParticleResultFrame(options.particleResultFrame)
        && options.particleResultFrame.particleId === "l3-ach";
      const omittedClause = options.omitDependentClause === true && omissionAvailable
        ? projectOmittedTemporalParticleClause(options.nuclearResultFrame, options.particleResultFrame) : null;
      if (omittedClause) allowedOptionKeys.add("omitDependentClause");
      const unexpectedOptionKey = Reflect.ownKeys(options)
        .map(String)
        .find(key => !allowedOptionKeys.has(key));
      const unexpectedOptionValue = unexpectedOptionKey
        ? Object.getOwnPropertyDescriptor(options, unexpectedOptionKey)
            ?.value
        : null;
      const authorityPath = unexpectedOptionKey
        ? findClassicalNahuatlLesson3ExternalAuthorityPath({
            [unexpectedOptionKey]: unexpectedOptionValue
          })
        : "";
      const inputParticleResultFrame =
        options.particleResultFrame || null;
      const inputParticleResultSupplied = Boolean(
        inputParticleResultFrame
      );
      const inputParticleResultAuthorized =
        !inputParticleResultSupplied
        || isClassicalNahuatlParticleResultFrame(
          inputParticleResultFrame
        );
      const particleInputsConflict = Boolean(
        inputParticleResultSupplied
        && options.particleSourceFrame
      );
      const particleSourceFrame = inputParticleResultSupplied
        && inputParticleResultAuthorized
        ? inputParticleResultFrame.sourceFrame
        : options.particleSourceFrame || null;
      const particleOmitted =
        !particleSourceFrame
        && !inputParticleResultSupplied
        && !unexpectedOptionKey;
      const particleSourceAuthorized =
        isClassicalNahuatlParticleSourceFrame(particleSourceFrame);
      const requestedParticleId = particleSourceAuthorized
        ? particleSourceFrame.particleId
        : "";
      const honorificizedRequested = options.honorificized === true;
      const speakerGender = String(options.speakerGender || "unspecified").trim();
      const canonicalInput =
        resolveClassicalNahuatlParticleCanonicalSentenceInput(options);
      const nuclearClauseKind = canonicalInput.nuclearClauseKind;
      const nuclearFormula = canonicalInput.nuclearFormula;
      const nuclearSurface = canonicalInput.nuclearSurface;
      const consumedSentenceFormula = canonicalInput.sentenceFormula;
      const consumedSentenceSurface = canonicalInput.sentenceSurface;
      const sentenceFormulaInitialCapitalization =
        canonicalInput.sentenceFormulaInitialCapitalization;
      const sentenceSurfaceInitialCapitalization =
        canonicalInput.sentenceSurfaceInitialCapitalization;
      const removeInnerSentenceInitialCapitalization = (value, provenance) => provenance === "syntactic-sentence-initial" && value
        ? `${value.charAt(0).toLowerCase()}${value.slice(1)}`
        : value;
      let embeddedSentenceFormula = removeInnerSentenceInitialCapitalization(consumedSentenceFormula, sentenceFormulaInitialCapitalization);
      // An issued VNC owns its embedded spelling; sentence-case provenance
      // alone cannot distinguish a lexical capital from a syntactic one.
      let embeddedSentenceSurface = canonicalInput.canonicalInputKind === "classical-nahuatl-vnc-sentence-result-frame"
        && canonicalInput.embeddedSentenceSurface !== undefined
        ? `${canonicalInput.embeddedSentenceSurface}${String(consumedSentenceSurface).match(/[.?!]$/u)?.[0] || ""}`
        : removeInnerSentenceInitialCapitalization(consumedSentenceSurface, sentenceSurfaceInitialCapitalization);
      const clauseKindAllowed = canonicalInput.authorizationStatus === "authorized"
        && (nuclearClauseKind === "vnc" || nuclearClauseKind === "nnc");
      const inventoryEntry = particleOmitted
        ? null
        : getClassicalNahuatlParticleSourceEntries()
          .find(entry => entry.id === requestedParticleId) || null;
      const lexicalGuard=getSentenceParticleEntryGuard(inventoryEntry,canonicalInput,honorificizedRequested);
      const {specializedSentenceControlOwnsEntry,placementAuthorized}=lexicalGuard;
      const baseSelectedEntry=lexicalGuard.baseEntry;
      const honorificizedEntryId = honorificizedRequested ? CLASSICAL_NAHUATL_SENTENCE_PARTICLE_HONORIFIC_IDS[baseSelectedEntry?.id] || "" : "";
      const honorificCandidateId=CLASSICAL_NAHUATL_SENTENCE_PARTICLE_HONORIFIC_IDS[baseSelectedEntry?.id] || "";
      const honorificCandidateSourceFrame = baseSelectedEntry
        ? buildClassicalNahuatlParticleHonorificSourceFrame({
            ...(honorificCandidateId ? { targetId: honorificCandidateId }
              : { particleSourceFrame })
          })
        : null;
      const honorificSourceFrame=honorificizedRequested?honorificCandidateSourceFrame:null;
      const particleResultFrame = honorificSourceFrame
        ? evaluateClassicalNahuatlParticleHonorificFormation(
            honorificSourceFrame
          )
        : inputParticleResultSupplied
          && inputParticleResultAuthorized
          ? inputParticleResultFrame
          : particleSourceAuthorized
            ? buildClassicalNahuatlParticleResultFrame(particleSourceFrame)
            : null;
      const honorificizedAuthorized = !honorificizedRequested
        || Boolean(
          honorificSourceFrame
          && particleResultFrame?.authorizationStatus === "authorized"
          && isClassicalNahuatlParticleHonorificResultFrame(
            particleResultFrame
          )
        );
      const selectedEntry = honorificSourceFrame && !honorificizedEntryId
        && honorificizedAuthorized ? baseSelectedEntry :
        isClassicalNahuatlSentenceParticleOutputFrame(particleResultFrame)
          ? getClassicalNahuatlParticleSourceEntries()
            .find(entry => entry.id === (
              honorificizedEntryId || particleResultFrame.particleId
            ))
            || null
          : null;
      const syntacticEntry = honorificSourceFrame
        ? baseSelectedEntry
        : selectedEntry;
      const requiredSpeakerGender = getClassicalNahuatlSentenceParticleSpeakerAvailability(
        syntacticEntry?.id || "", speakerGender
      ).requiredSpeakerGender;
      const speakerContextLicensed = !requiredSpeakerGender
        || speakerGender === requiredSpeakerGender;
      const standaloneCapable = syntacticEntry?.placement?.scope
        === "independent-utterance";
      // A conjunctor needs the clause owner's signed relation and conjuncts.
      // Its lexical particle Result alone cannot authorize a prefix layer.
      const {conjunctionRouteRequired,wishCarrierProfile,wishCarrierLicensed}=getSentenceParticleEntryGuard(syntacticEntry,canonicalInput,honorificizedRequested);
      const independentUtterance = false;
      const sentenceFrame = canonicalInput.canonicalInputKind
          === "classical-nahuatl-vnc-sentence-result-frame"
        ? canonicalInput.canonicalInputFrame.sentenceSurfaceFrame : null;
      const wishParticles = sentenceFrame?.sentenceParticles || [];
      const iyohpaObligation = getIyohpaParticleObligation(canonicalInput.canonicalInputFrame);
      const authorized = !particleOmitted
        && !unexpectedOptionKey
        && !authorityPath
        && !particleInputsConflict
        && inputParticleResultAuthorized
        && particleSourceAuthorized
        && clauseKindAllowed
        && Boolean(nuclearFormula)
        && Boolean(selectedEntry)
        && Boolean(particleResultFrame)
        && placementAuthorized
        && speakerContextLicensed
        && !conjunctionRouteRequired
        && honorificizedAuthorized
        && wishCarrierLicensed
        && (!iyohpaObligation || iyohpaObligation.licensedParticleIds.includes(selectedEntry?.id));
      const blocked = !particleOmitted && !authorized;
      const sourceForm = authorized ? particleResultFrame.surface : "";
      const formulaParticle = authorized ? particleResultFrame.formula : "";
      const rightAttachedToNucleus = authorized
        && formulaParticle.trimEnd().endsWith("#");
      const rightAttachedEmbeddedFormula = rightAttachedToNucleus
        && embeddedSentenceFormula.startsWith("#")
        ? embeddedSentenceFormula.slice(1)
        : embeddedSentenceFormula;
      const withinWish = authorized && sentenceFrame?.mood === "optative"
        && sentenceFrame.sentenceParticles?.some(particle => ["mā", "tlā"].includes(particle))
        && syntacticEntry?.functionScope === "collocation"
        && syntacticEntry.formulaSegments?.length
        && syntacticEntry.formulaSegments.every(segment => findClassicalNahuatlSentenceAdverbialEntry(segment));
      const runtimeTarget = getClassicalNahuatlParticleRuntimeTarget();
      // Consume the typed introduction, never trim a rendered Sentence. The
      // original issued Sentence/finite parent remains the only host authority.
      const residualSentenceSurfaceFrame = authorized && wishCarrierProfile
        ? Object.freeze({ ...sentenceFrame,
            sentenceParticles: Object.freeze(wishParticles.filter(particle => particle !== "mā")),
          }) : null;
      const wishCarrierCompositionFrame = residualSentenceSurfaceFrame
        ? Object.freeze({
            kind: "classical-nahuatl-wish-introduction-consumption-frame",
            canonicalSentenceInput: canonicalInput.canonicalInputFrame,
            canonicalParticleResult: particleResultFrame,
            profile: wishCarrierProfile,
            consumedIntroductoryParticle: "mā",
            residualSentenceSurfaceFrame,
            residualSentenceIsIndependentlyIssued: false,
            callerSuppliedAuthorityAccepted: false,
          }) : null;
      // §15.3: the NNC sentence owner selects ca# for a negative wish.
      // §16.4: negation carried by an adverbial still scopes the following
      // interrogative NNC. Its prefix is already realized by this particle.
      const sourceNncSentence = canonicalInput.canonicalInputKind
        === "issued-classical-nahuatl-nnc-sentence-surface-frame"
        ? canonicalInput.canonicalInputFrame : null;
      const negativeAdverbialScope = authorized
        && ["ah#", "ca#"].includes(syntacticEntry?.formulaSegments?.[0])
        && syntacticEntry.formulaSegments.length > 1
        && syntacticEntry.formulaSegments.slice(1).every(segment =>
          Boolean(findClassicalNahuatlSentenceAdverbialEntry(segment)));
      const contextualNncSentenceFrame = negativeAdverbialScope
        && sourceNncSentence?.discourseFrame?.inherentInterrogative
        ? runtimeTarget.buildClassicalNahuatlNncSentenceSurfaceFrame(
            sourceNncSentence.sourceNncSlotFrame,
            {
              sentenceType: sourceNncSentence.requestedSentenceType,
              polarity: sourceNncSentence.polarity,
              predicateKind: sourceNncSentence.predicateKind,
              discourseFrame: Object.freeze({
                ...sourceNncSentence.discourseFrame,
                polarity: "negative",
                interrogativeReadingActive: false,
                noninterrogativeReason: "negative-pronominal-nnc-loses-interrogative-quality",
              }),
            }) : null;
      if (contextualNncSentenceFrame?.authorizationStatus === "authorized") {
        embeddedSentenceFormula = removeInnerSentenceInitialCapitalization(
          contextualNncSentenceFrame.sentenceFormulaDisplay, sentenceFormulaInitialCapitalization);
        embeddedSentenceSurface = removeInnerSentenceInitialCapitalization(
          contextualNncSentenceFrame.sentenceSurface, sentenceSurfaceInitialCapitalization);
      }
      const nncWishFrame = authorized && syntacticEntry?.id === "l3-ma"
        && canonicalInput.canonicalInputKind === "issued-classical-nahuatl-nnc-sentence-surface-frame"
        ? runtimeTarget.buildClassicalNahuatlNncSentenceSurfaceFrame(
            canonicalInput.canonicalInputFrame.sourceNncSlotFrame,
            {
              sentenceType: "wish",
              polarity: canonicalInput.canonicalInputFrame.polarity,
              predicateKind: canonicalInput.canonicalInputFrame.predicateKind,
              discourseFrame: canonicalInput.canonicalInputFrame.discourseFrame,
            })
        : null;
      const abilityQuestion = authorized && requestedParticleId === "l3-cuix"
        ? getBodyMeasureAbilityHost(runtimeTarget, canonicalInput.canonicalInputFrame) : null;
      const succinctSpeechQuestion = abilityQuestion && [["tēn", "tli"], ["cama", "tl"]].every(([stem, nounClass], index) => {
        const member = abilityQuestion.measures[index];
        const measure = member.operationFrame.measureFrame;
        return member.sourceFrame.value === 1 && member.sourceFrame.state === "absolutive"
          && measure.measureMatrixStem === stem && measure.measureMatrixClass === nounClass;
      }) ? Object.freeze({
        kind: "classical-nahuatl-cuix-interrogative-force-projection",
        sourceSection: "52.6.2", exactParticleResult: particleResultFrame, exactParticleSource: particleSourceFrame,
        exactHost: canonicalInput.canonicalInputFrame, exactAbility: abilityQuestion.ability,
        exactMeasureGroup: abilityQuestion.group, exactMeasures: Object.freeze(abilityQuestion.measures),
        sourceForce: "affirmative-assertion", resultForce: "interrogative", finalPunctuation: "?",
        literalReading: "Is he perhaps able with one lip and with one mouth?",
        contextualReadings: Object.freeze(["Is he skillful with few words?", "Can he speak succinctly?"]),
        callerSuppliedAuthorityAccepted: false,
      }) : null;
      const sentenceFormulaDisplay = authorized
        ? abilityQuestion ? `${formulaParticle} ${embeddedSentenceFormula.replace(/[.?!]+$/u, "")}?`
          : omittedClause
          ? `${formulaParticle} ${embeddedSentenceFormula.replace(/[.?!]$/u, "")} + ${omittedClause.exactAdjunctorResult.formula}.`
          : wishCarrierCompositionFrame
          ? `${formulaParticle} ${runtimeTarget.buildClassicalNahuatlVncSentenceFormulaRealization(residualSentenceSurfaceFrame, nuclearFormula)}`
        : nncWishFrame?.authorizationStatus === "authorized"
          ? nncWishFrame.sentenceFormulaDisplay
        : withinWish
          ? runtimeTarget.buildClassicalNahuatlVncSentenceFormulaRealization(sentenceFrame, nuclearFormula, particleResultFrame)
        : independentUtterance
          ? formulaParticle
          : rightAttachedToNucleus
            ? `${formulaParticle}${rightAttachedEmbeddedFormula}`
            : `${formulaParticle} ${embeddedSentenceFormula}`
        : "";
      const adjoinedHost = canonicalInput.canonicalInputFrame;
      const adjoinedTime = adjoinedHost?.sourceContract?.adjoined?.issuedResult;
      const adjoinedPrincipal = adjoinedHost?.sourceContract?.principal?.issuedResult;
      const sourceOf = runtimeTarget.getClassicalNahuatlSupplementationClauseSourceFrame;
      const mexicoFinite = sourceOf?.(adjoinedPrincipal?.principalClause);
      const mexicoName = sourceOf?.(adjoinedPrincipal?.supplementClause);
      const documentaryMexicoFuture = authorized && requestedParticleId === "l3-aoc"
        && runtimeTarget.isAdverbialAdjunctionResult?.(adjoinedHost) === true
        && adjoinedHost.ruleProfile?.relation === "time" && adjoinedHost.ruleProfile.order === "modifier-head"
        && runtimeTarget.isClassicalNahuatlRelationalResult?.(adjoinedTime) === true
        && adjoinedTime.sourceFrame?.relationalFunction === "time"
        && runtimeTarget.isClassicalNahuatlSupplementationFrame?.(adjoinedPrincipal) === true
        && adjoinedPrincipal.referenceFrame?.headRole === "subject"
        && adjoinedPrincipal.adjunctorCustodyFrame?.exactMarkerResult?.particleId === "l3-in"
        && mexicoFinite?.vncApplicationFrame?.normalizedRequest?.sourceStem === "ye"
        && mexicoFinite.vncApplicationFrame.normalizedRequest.tense === "future"
        && runtimeTarget.isPlaceGentilicNncFrame?.(mexicoName) === true && mexicoName.wordSurface === "Mēxihco"
        && adjoinedPrincipal.surfaceRealization === "Yez in Mēxihco.";
      const dryLandTime = adjoinedTime;
      const dryLandClause = adjoinedPrincipal;
      const dryPredicate = sourceOf?.(dryLandClause?.principalClause)?.lateOperationClosureFrame;
      const dryLand = sourceOf?.(dryLandClause?.supplementClause);
      const dryLandTokens = dryLandClause?.linearizationFrame?.tokens;
      const documentaryDryLandContinuation = authorized && requestedParticleId === "l3-ca"
        && runtimeTarget.isAdverbialAdjunctionResult?.(adjoinedHost) === true
        && adjoinedHost.ruleProfile?.relation === "time" && adjoinedHost.ruleProfile?.order === "modifier-head"
        && dryLandTime?.sourceFrame?.relationalFunction === "time" && dryLandTime.sentenceSurface === "Īc."
        && dryPredicate?.normalizedRequest?.subject === "3sg"
        && dryPredicate.operationFrame?.sourceStem === "huāqui"
        && dryPredicate.surfaceRealization === "huāctimomana"
        && dryLand?.sourceFrame?.stem === "tlāl" && dryLand?.operationFrame?.state === "absolutive"
        && runtimeTarget.isClassicalNahuatlSupplementationFrame?.(dryLandClause) === true
        && dryLandTokens?.length === 3 && dryLandTokens[1].role === "adjunctor"
        && dryLandClause.adjunctorCustodyFrame?.exactMarkerResult?.particleId === "l3-in";
      const documentarySimilarityMeasure = authorized && requestedParticleId === "l3-ca"
        && adjoinedHost?.requestedAdverbialId === "l3-ye"
        && isClassicalNahuatlIssuedParticleSentenceLayerFrame(adjoinedHost)
        && getDemonstrativeSimilarityMeasure(runtimeTarget, adjoinedHost.canonicalInputFrame);
      const sentenceSurfaceDisplay = authorized
        ? abilityQuestion ? `Cuix ${embeddedSentenceSurface.replace(/[.?!]+$/u, "")}?`
          : omittedClause
          ? `${sourceForm.charAt(0).toUpperCase()}${sourceForm.slice(1)} īquin.`
          : documentaryMexicoFuture ? "Aoc īc yez in Mēxihco"
          : documentaryDryLandContinuation
          ? `Ca īc ${dryPredicate.surfaceRealization} ${dryLandTokens[1].surface} ${dryLand.wordSurface} . ...`
          : documentarySimilarityMeasure
          ? `Ca ${embeddedSentenceSurface.replace(/ īn[.?!]*$/u, " in")}.`
          : wishCarrierCompositionFrame
          ? `${sourceForm.charAt(0).toUpperCase()}${sourceForm.slice(1)} ${runtimeTarget.buildClassicalNahuatlVncSentenceSurfaceRealization(residualSentenceSurfaceFrame, nuclearSurface, null, {embedded: true})}${sentenceFrame.finalPunctuation || ""}`
        : nncWishFrame?.authorizationStatus === "authorized"
          ? nncWishFrame.sentenceSurface
        : withinWish
          ? runtimeTarget.buildClassicalNahuatlVncSentenceSurfaceRealization(sentenceFrame, nuclearSurface, particleResultFrame)
        : independentUtterance
          ? `${sourceForm.charAt(0).toUpperCase()}${sourceForm.slice(1)}`
          : lexicalGuard.boundAntecessive
          ? `${sourceForm.charAt(0).toUpperCase()}${sourceForm.slice(1)}${nuclearSurface}`
          : rightAttachedToNucleus
            ? `${sourceForm.charAt(0).toUpperCase()}${sourceForm.slice(1)}${embeddedSentenceSurface}`
            : `${sourceForm.charAt(0).toUpperCase()}${sourceForm.slice(1)} ${embeddedSentenceSurface}`
        : "";
      const formulaProjection = authorized ? Object.freeze({
        kind: "classical-nahuatl-sentence-particle-formula-projection",
        particleSourceFrame,
        particleResultFrame,
        canonicalInputFrame: canonicalInput.canonicalInputFrame,
        formula: sentenceFormulaDisplay,
        derivedFromWrittenProjection: false
      }) : null;
      const writtenProjection = authorized ? Object.freeze({
        kind: "classical-nahuatl-sentence-particle-written-projection",
        particleSourceFrame,
        particleResultFrame,
        canonicalInputFrame: canonicalInput.canonicalInputFrame,
        surface: sentenceSurfaceDisplay,
        derivedFromFormulaProjection: false
      }) : null;
      return issueClassicalNahuatlParticleSentenceLayerFrame({
        kind: "classical-nahuatl-sentence-particle-layer-frame",
        version: CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION,
        ...(abilityQuestion ? {sentenceForce: "interrogative", sentencePunctuation: "?"} : {}),
        ...(succinctSpeechQuestion ? {succinctSpeechQuestion, interrogativeForceProjection: succinctSpeechQuestion} : {}),
        requestedParticleId,
        choiceOptionProjection:particleChoiceProjection({
          particleId:particleChoiceField("particleId",clauseKindAllowed&&!unexpectedOptionKey
            ? inputParticleResultSupplied ? inputParticleResultAuthorized?[requestedParticleId]:[]
              : ["",...getClassicalNahuatlSentenceParticleEntries().filter(entry=>{const guard=getSentenceParticleEntryGuard(entry,canonicalInput,honorificizedRequested);return guard.baseEntry&&!guard.conjunctionRouteRequired&&guard.wishCarrierLicensed;}).map(entry=>({optionId:entry.id,label:entry.sourceForm,availabilityStatus:"available"}))]
            : [],requestedParticleId,requestedParticleId,{editable:!inputParticleResultSupplied}),
          honorificized:particleChoiceField("honorificized",
            particleSourceAuthorized && inputParticleResultAuthorized && !particleInputsConflict && !unexpectedOptionKey
              ? honorificCandidateSourceFrame?.authorizationStatus==="authorized" ? [false,true] : [false] : [],
            options.honorificized,honorificizedRequested,{applicable:honorificCandidateSourceFrame?.authorizationStatus==="authorized" || honorificizedRequested}),
          omitDependentClause:particleChoiceField("omitDependentClause",omissionAvailable?[false,true]:[],
            options.omitDependentClause,Boolean(omittedClause),{applicable:omissionAvailable}),
          speakerGender:particleChoiceField("speakerGender",requiredSpeakerGender?[requiredSpeakerGender]:[],
            options.speakerGender,speakerGender,{applicable:Boolean(requiredSpeakerGender),editable:Boolean(requiredSpeakerGender)})}),
        ...(authorized && omittedClause ? {absentAdjunctProjection: omittedClause} : {}),
        contextualNncSentenceFrame,
        wishCarrierCompositionFrame,
        particleOmitted,
        active: !particleOmitted,
        authorizationStatus: authorized ? "authorized" : blocked ? "blocked" : "inactive",
        blockReason: blocked
          ? authorityPath
            ? `classical-sentence-particle-external-authority-forbidden:${authorityPath}`
            : unexpectedOptionKey
              ? (
                unexpectedOptionKey === "particleId"
                || unexpectedOptionKey === "candidate"
              )
                ? "classical-particle-owner-issued-source-required"
                : `classical-sentence-particle-option-forbidden:${unexpectedOptionKey}`
              : particleInputsConflict
                ? "classical-sentence-particle-source-and-result-are-mutually-exclusive"
                : !inputParticleResultAuthorized
                  ? "classical-particle-owner-issued-result-required"
                  : !particleSourceAuthorized
                    ? particleSourceFrame?.blockReason
                      || "classical-particle-owner-issued-source-required"
                    : canonicalInput.authorizationStatus !== "authorized"
            ? canonicalInput.blockReason
            : !clauseKindAllowed
            ? "sentence-particle-requires-vnc-or-nnc"
            : !nuclearFormula
              ? "sentence-particle-requires-authorized-nuclear-formula"
              : inventoryEntry && !placementAuthorized
                ? "sentence-particle-placement-not-realizable-by-sentence-initial-control"
                : !wishCarrierLicensed
                  ? "sentence-wish-carrier-compatible-positive-optative-ma-source-required"
                : !speakerContextLicensed
                  ? `sentence-particle-speaker-context-required:${requiredSpeakerGender}`
                : conjunctionRouteRequired
                  ? "sentence-conjunctor-requires-clause-composition"
                : specializedSentenceControlOwnsEntry
                  ? "sentence-particle-has-specialized-sentence-control"
                  : honorificizedRequested && !honorificizedAuthorized
                    ? "sentence-particle-honorificization-not-witnessed"
                    : !isClassicalNahuatlSentenceParticleOutputFrame(
                        particleResultFrame
                      )
                      ? particleResultFrame?.blockReason
                        || "classical-particle-result-required"
                      : "sentence-particle-not-in-composable-particle-inventory"
          : "",
        particleSourceFrame:
          particleSourceAuthorized ? particleSourceFrame : null,
        inputParticleResultFrame:
          inputParticleResultAuthorized && inputParticleResultSupplied
            ? inputParticleResultFrame
            : null,
        particleResultFrame:
          authorized ? particleResultFrame : null,
        honorificSourceFrame:
          honorificizedAuthorized ? honorificSourceFrame : null,
        selectedEntry: freezeOwnedParticleEntrySnapshot(selectedEntry),
        baseSelectedEntry: freezeOwnedParticleEntrySnapshot(baseSelectedEntry),
        specializedSentenceControlOwnsEntry,
        honorificizedRequested,
        honorificizedAuthorized,
        honorificizedEntryId,
        sourceForm,
        functionScope: syntacticEntry?.functionScope || "",
        functionClass: freezeClassicalNahuatlLesson3ParticleResult(syntacticEntry?.functionClass) || null,
        placement: freezeClassicalNahuatlLesson3ParticleResult(syntacticEntry?.placement) || null,
        placementAuthorized,
        speakerGender,
        requiredSpeakerGender,
        speakerContextLicensed,
        standaloneCapable,
        independentUtterance,
        rightAttachedToNucleus,
        sentenceBoundaryRelation: rightAttachedToNucleus
          ? "particle-attached-to-nucleus-on-right"
          : "separate-before-nucleus",
        gloss: selectedEntry?.gloss || "",
        tense: canonicalInput.tense || "",
        nuclearClauseKind,
        canonicalInputKind: canonicalInput.canonicalInputKind,
        canonicalInputFrame: authorized ? canonicalInput.canonicalInputFrame : null,
        boundAntecessiveAdverbialProjection: authorized && lexicalGuard.boundAntecessive
          ? Object.freeze({
            kind: "classical-nahuatl-bound-antecessive-adverbial-projection",
            exactParticle: particleResultFrame,
            exactParticleSource: particleSourceFrame,
            exactAdverbial: canonicalInput.canonicalInputFrame,
            exactPotential: canonicalInput.canonicalInputFrame.adverbialPotentialFrame,
            boundary: "right-bound",
            scope: "adverbial-constituent",
            formula: sentenceFormulaDisplay,
            surface: sentenceSurfaceDisplay,
            callerSuppliedAuthorityAccepted: false,
          }) : null,
        consumedNuclearFormula: nuclearFormula,
        consumedNuclearSurface: nuclearSurface,
        consumedSentenceFormula,
        consumedSentenceSurface,
        sentenceFormulaInitialCapitalization,
        sentenceSurfaceInitialCapitalization,
        embeddedSentenceFormula,
        embeddedSentenceSurface,
        nuclearFormulaAuthority: "consumed-not-created",
        authorizedForNuclearClause: false,
        particleAuthorityOnly: true,
        paradigmatic: false,
        lowerNuclearOutputIsProvisional: false,
        sentenceCompositionLayer: "typed-particle-sentence-adjunction",
        sentenceFormulaDisplay,
        sentenceSurfaceDisplay,
        formulaProjection,
        writtenProjection,
        formulaDerivedFromWrittenProjection: false,
        writtenDerivedFromFormulaProjection: false,
        callerSuppliedAuthorityAccepted: false,
        formulaStringAuthority: false,
        displayStringsAreAuthority: false,
        lessonMetadataAuthority: false,
        storedWitnessAuthority: false
      });
    }
    function installClassicalNahuatlParticlesClassicGlobals() {
      const globalTarget = typeof targetObject !== "undefined" && targetObject || (typeof globalThis !== "undefined" ? globalThis : null);
      if (!globalTarget || typeof globalTarget !== "object") {
        return null;
      }
      Object.assign(globalTarget, {
        getClassicalNahuatlParticleSourceEntries,
        findClassicalNahuatlLesson3ParticleEntries,
        findClassicalNahuatlLesson3ParticleEntry,
        getClassicalNahuatlParticleEntries,
        findClassicalNahuatlParticleEntries,
        findClassicalNahuatlParticleEntry,
        classifyClassicalNahuatlLesson3ParticleCandidate,
        buildClassicalNahuatlParticleSourceFrame,
        isClassicalNahuatlParticleSourceFrame,
        getClassicalNahuatlClauseRelationMarkerOptions,
        getClassicalNahuatlParticleClauseRelationMarkerOptions,
        buildClassicalNahuatlParticleResultFrame,
        getClassicalNahuatlParticleReloadInputs,
        isClassicalNahuatlParticleResultFrame,
        isClassicalNahuatlParticleStructuralRoleFrame,
        selectClassicalNahuatlNegativeParticleFrame,
        buildClassicalNahuatlNegativeParticleAttachment,
        isClassicalNahuatlNegativeParticleSelectionFrame,
        buildClassicalNahuatlParticleHonorificSourceFrame,
        isClassicalNahuatlParticleHonorificSourceFrame,
        evaluateClassicalNahuatlParticleHonorificFormation,
        isClassicalNahuatlParticleHonorificResultFrame,
        getClassicalNahuatlSentenceParticleEntries,
        getClassicalNahuatlSentenceParticleSpeakerAvailability,
        findClassicalNahuatlSentenceParticleEntry,
        getClassicalNahuatlParticleCombinationShortcutEntries,
        findClassicalNahuatlParticleCombinationShortcutEntry,
        buildClassicalNahuatlSentenceParticleLayerFrame,
        isClassicalNahuatlIssuedParticleSentenceLayerFrame,
        issueClassicalNahuatlParticleSentenceBindingFrame,
        isClassicalNahuatlParticleSentenceBindingFrame,
        getClassicalNahuatlParticleGroups,
        getClassicalNahuatlParticleStructureRules,
        getClassicalNahuatlFunctionalClassRules,
        getClassicalNahuatlNegativizingParticleRules,
        getClassicalNahuatlParticleCollocationRules,
        getClassicalNahuatlHonorificizedParticleRules,
        getClassicalNahuatlHonorificizedParticleExamples
      });
      return globalTarget;
    }
    installClassicalNahuatlParticlesClassicGlobals();

    const api = {};
    Object.defineProperty(api, "CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION", {
        configurable: true,
        enumerable: true,
        get() { return CLASSICAL_NAHUATL_LESSON3_PARTICLES_VERSION; },
    });
    Object.defineProperty(api, "CLASSICAL_NAHUATL_LESSON3_PROFILE_ID", {
        configurable: true,
        enumerable: true,
        get() { return CLASSICAL_NAHUATL_LESSON3_PROFILE_ID; },
    });
    Object.defineProperty(api, "CLASSICAL_NAHUATL_LESSON3_SOURCE_DOCUMENT", {
        configurable: true,
        enumerable: true,
        get() { return CLASSICAL_NAHUATL_LESSON3_SOURCE_DOCUMENT; },
    });
    Object.defineProperty(api, "CLASSICAL_NAHUATL_LESSON3_PARTICLE_AUTHORITY_NOTE", {
        configurable: true,
        enumerable: true,
        get() { return CLASSICAL_NAHUATL_LESSON3_PARTICLE_AUTHORITY_NOTE; },
    });
    Object.defineProperty(api, "CLASSICAL_NAHUATL_LESSON3_LEGAL_WITNESS_TAG_IDS", {
        configurable: true,
        enumerable: true,
        get() { return CLASSICAL_NAHUATL_LESSON3_LEGAL_WITNESS_TAG_IDS; },
    });
    Object.defineProperty(api, "CLASSICAL_NAHUATL_LESSON3_FUNCTIONAL_CLASS_RULES", {
        configurable: true,
        enumerable: true,
        get() { return CLASSICAL_NAHUATL_LESSON3_FUNCTIONAL_CLASS_RULES; },
    });
    Object.defineProperty(api, "CLASSICAL_NAHUATL_LESSON3_NEGATIVIZING_PARTICLE_RULES", {
        configurable: true,
        enumerable: true,
        get() { return CLASSICAL_NAHUATL_LESSON3_NEGATIVIZING_PARTICLE_RULES; },
    });
    Object.defineProperty(api, "CLASSICAL_NAHUATL_LESSON3_PARTICLE_COLLOCATION_RULES", {
        configurable: true,
        enumerable: true,
        get() { return CLASSICAL_NAHUATL_LESSON3_PARTICLE_COLLOCATION_RULES; },
    });
    Object.defineProperty(api, "CLASSICAL_NAHUATL_LESSON3_HONORIFICIZED_PARTICLE_RULES", {
        configurable: true,
        enumerable: true,
        get() { return CLASSICAL_NAHUATL_LESSON3_HONORIFICIZED_PARTICLE_RULES; },
    });
    Object.defineProperty(api, "CLASSICAL_NAHUATL_LESSON3_HONORIFICIZED_PARTICLE_EXAMPLES", {
        configurable: true,
        enumerable: true,
        get() { return CLASSICAL_NAHUATL_LESSON3_HONORIFICIZED_PARTICLE_EXAMPLES; },
    });
    api.getClassicalNahuatlParticleRuntimeTarget = getClassicalNahuatlParticleRuntimeTarget;
    api.getClassicalNahuatlProfileWallFrame = getClassicalNahuatlProfileWallFrame;
    api.normalizeClassicalNahuatlParticleLookupValue = normalizeClassicalNahuatlParticleLookupValue;
    api.cloneClassicalNahuatlLesson3Rule = cloneClassicalNahuatlLesson3Rule;
    api.cloneClassicalNahuatlLesson3HonorificizedExample = cloneClassicalNahuatlLesson3HonorificizedExample;
    api.getClassicalNahuatlFunctionalClassRules = getClassicalNahuatlFunctionalClassRules;
    api.getClassicalNahuatlParticleStructureRules = getClassicalNahuatlParticleStructureRules;
    api.getClassicalNahuatlNegativizingParticleRules = getClassicalNahuatlNegativizingParticleRules;
    api.getClassicalNahuatlParticleCollocationRules = getClassicalNahuatlParticleCollocationRules;
    api.getClassicalNahuatlHonorificizedParticleRules = getClassicalNahuatlHonorificizedParticleRules;
    api.getClassicalNahuatlHonorificizedParticleExamples = getClassicalNahuatlHonorificizedParticleExamples;
    api.getClassicalNahuatlParticleFunctionClassFrames = getClassicalNahuatlParticleFunctionClassFrames;
    api.getClassicalNahuatlParticleGroups = getClassicalNahuatlParticleGroups;
    api.getClassicalNahuatlParticleSourceEntries = getClassicalNahuatlParticleSourceEntries;
    api.findClassicalNahuatlLesson3ParticleEntries = findClassicalNahuatlLesson3ParticleEntries;
    api.findClassicalNahuatlLesson3ParticleEntry = findClassicalNahuatlLesson3ParticleEntry;
    api.getClassicalNahuatlParticleEntries = getClassicalNahuatlParticleEntries;
    api.findClassicalNahuatlParticleEntries = findClassicalNahuatlParticleEntries;
    api.findClassicalNahuatlParticleEntry = findClassicalNahuatlParticleEntry;
    api.classifyClassicalNahuatlLesson3ParticleCandidate = classifyClassicalNahuatlLesson3ParticleCandidate;
    api.buildClassicalNahuatlParticleSourceFrame = buildClassicalNahuatlParticleSourceFrame;
    api.isClassicalNahuatlParticleSourceFrame = isClassicalNahuatlParticleSourceFrame;
    api.getClassicalNahuatlParticleRelationalUse = getClassicalNahuatlParticleRelationalUse;
    api.getClassicalNahuatlClauseRelationMarkerOptions = getClassicalNahuatlClauseRelationMarkerOptions;
    api.getClassicalNahuatlParticleClauseRelationMarkerOptions = getClassicalNahuatlParticleClauseRelationMarkerOptions;
    api.buildClassicalNahuatlParticleResultFrame = buildClassicalNahuatlParticleResultFrame;
    api.getClassicalNahuatlParticleReloadInputs = getClassicalNahuatlParticleReloadInputs;
    api.isClassicalNahuatlParticleResultFrame = isClassicalNahuatlParticleResultFrame;
    api.isClassicalNahuatlParticleStructuralRoleFrame = isClassicalNahuatlParticleStructuralRoleFrame;
    api.selectClassicalNahuatlNegativeParticleFrame = selectClassicalNahuatlNegativeParticleFrame;
    api.buildClassicalNahuatlNegativeParticleAttachment = buildClassicalNahuatlNegativeParticleAttachment;
    api.isClassicalNahuatlNegativeParticleSelectionFrame = isClassicalNahuatlNegativeParticleSelectionFrame;
    api.buildClassicalNahuatlParticleHonorificSourceFrame = buildClassicalNahuatlParticleHonorificSourceFrame;
    api.isClassicalNahuatlParticleHonorificSourceFrame = isClassicalNahuatlParticleHonorificSourceFrame;
    api.evaluateClassicalNahuatlParticleHonorificFormation = evaluateClassicalNahuatlParticleHonorificFormation;
    api.isClassicalNahuatlParticleHonorificResultFrame = isClassicalNahuatlParticleHonorificResultFrame;
    api.getClassicalNahuatlSentenceParticleEntries = getClassicalNahuatlSentenceParticleEntries;
    api.getClassicalNahuatlSentenceParticleSpeakerAvailability = getClassicalNahuatlSentenceParticleSpeakerAvailability;
    api.findClassicalNahuatlSentenceParticleEntry = findClassicalNahuatlSentenceParticleEntry;
    api.getClassicalNahuatlParticleCombinationShortcutEntries = getClassicalNahuatlParticleCombinationShortcutEntries;
    api.findClassicalNahuatlParticleCombinationShortcutEntry = findClassicalNahuatlParticleCombinationShortcutEntry;
    api.buildClassicalNahuatlSentenceParticleLayerFrame = buildClassicalNahuatlSentenceParticleLayerFrame;
    api.isClassicalNahuatlIssuedParticleSentenceLayerFrame = isClassicalNahuatlIssuedParticleSentenceLayerFrame;
    api.issueClassicalNahuatlParticleSentenceBindingFrame = issueClassicalNahuatlParticleSentenceBindingFrame;
    api.isClassicalNahuatlParticleSentenceBindingFrame = isClassicalNahuatlParticleSentenceBindingFrame;
    api.getClassicalNahuatlSentenceAdverbialAvailability = getClassicalNahuatlSentenceAdverbialAvailability;
    api.getClassicalNahuatlSentenceAdverbialEntries = getClassicalNahuatlSentenceAdverbialEntries;
    api.findClassicalNahuatlSentenceAdverbialEntry = findClassicalNahuatlSentenceAdverbialEntry;
    api.buildClassicalNahuatlSentenceAdverbialLayerFrame = buildClassicalNahuatlSentenceAdverbialLayerFrame;
    api.installClassicalNahuatlParticlesClassicGlobals = installClassicalNahuatlParticlesClassicGlobals;
    return api;
}

export function installClassicalNahuatlParticlesGlobals(
  targetObject = globalThis,
  installationContext = null
) {
    const api = createClassicalNahuatlParticlesApi(
      targetObject,
      installationContext
    );
    Object.defineProperties(targetObject, Object.getOwnPropertyDescriptors(api));
    return api;
}
