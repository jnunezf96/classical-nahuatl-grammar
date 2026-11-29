import { getClassicalConstructionSubgraph } from "./construction_blueprint.mjs";
import { decodeClassicalConstructionNumber, encodeClassicalConstructionNumber } from "./construction_number_codec.mjs";
import { decodeBuildRequestSuffix, decodePortableBuildRequest, encodeBuildRequestSuffix } from "./portable_build_request.mjs";
import { encodePortableRequestGraph } from "./portable_request_graph.mjs";
import { exportClassicalResultReloadRecipe, replayClassicalResultReloadRecipe } from "./result_reload.mjs";

function choicesFor(node, expected) {
  if (node.choices.length !== expected.length) return null;
  const choices = Object.fromEntries(node.choices.map(({ choiceId, value }) => [choiceId, value]));
  return expected.every(key => Object.hasOwn(choices, key)) ? choices : null;
}

function legacyConstructedNominalRecipe(request) {
  return {
    kind: "classical-grammar-result-reload-recipe", version: 1,
    nodes: [{type: "nominal:constructed", request}],
    roots: {result: 0},
  };
}

function translateLexicalAdverbialLink(runtime, node) {
  if (node.inputRefs.length || node.slots.length) return null;
  const entry = choicesFor(node, ["lexical-entry"])?.["lexical-entry"];
  const stem = entry === "44.3-iz" ? "iz" : entry === "44.5-quen" ? "quēn" : "";
  if (!stem) return null;
  const adverbialPotentialFrame = runtime.buildClassicalNahuatlLexicalAdverbialPotentialFrame({stem});
  const request = entry === "44.3-iz" ? {adverbialPotentialFrame, degree: "first-degree", scope: "external-clause"}
    : {adverbialPotentialFrame, context: {sentencePosition: "initial", clauseType: "question"}};
  const application = runtime.executeClassicalGrammarApplicationRequest({operationId: "nnc:adverbial", args: [request]});
  return application?.authorizationStatus === "authorized" && application.canonicalResult?.lexicalEntryId === entry
    ? exportClassicalResultReloadRecipe(runtime, {result: application.canonicalResult}) : null;
}

function translatePronominalLink(runtime, node) {
  if (node.inputRefs.length || node.slots.length) return null;
  const choices = Object.fromEntries(node.choices.map(({choiceId, value}) => [choiceId, value]));
  const {subject, "referential-humanness": humanness, "matrix-form": matrix,
    "demonstrative-stem": demonstrative, "personal-stem": personal,
    "predicate-pluralization": predicatePluralization, "number-form": numberForm} = choices;
  const selectors = ["matrix-form", "demonstrative-stem", "personal-stem"]
    .filter(id => Object.hasOwn(choices, id));
  if (selectors.length > 1 || typeof humanness !== "string" || !humanness) return null;
  const firstPlural = subject === "1pl";
  const expected = ["subject", "referential-humanness", ...selectors,
    ...(firstPlural ? ["predicate-pluralization", "number-form"] : [])];
  if (!choicesFor(node, expected)) return null;
  if (personal !== undefined ? !["eh", "eh-huā"].includes(personal)
      || !(subject === "1sg" || (personal === "eh-huā" && subject === "3pl"))
    : demonstrative !== undefined ? demonstrative !== "īn" || subject !== "3sg"
      : (matrix !== undefined && matrix !== "chi") || !["3common", "3pl", "1pl"].includes(subject)) return null;
  if (firstPlural && !(predicatePluralization === "internal-n" && ["t-in", "silent-silent"].includes(numberForm)
      || predicatePluralization === "plain-variant" && numberForm === "t-in")) return null;
  const matrixStem = matrix || "ch";
  const source = runtime.issueCanonicalNncSourceFrame(personal === "eh-huā"
    ? {stem: personal, embedStem: "eh", matrixStem: "huā"}
    : personal || demonstrative ? {stem: personal || demonstrative}
      : {stem: `mo-${matrixStem}`, embedStem: "mo", matrixStem});
  if (source?.authorizationStatus !== "authorized") return null;
  const thirdPlural = subject === "3pl";
  const quantitativePlural = thirdPlural && !personal;
  const selectedPluralization = firstPlural ? predicatePluralization
    : quantitativePlural ? "plain-variant" : "not-applicable";
  const selectedNumber = firstPlural ? numberForm
    : quantitativePlural ? "silent-silent" : thirdPlural ? "t-in" : "sounded";
  const operation = runtime.issueCanonicalNncOperationFrame(source, {
    subject, humanness, clausePosition: "initial", sentenceType: "statement", polarity: "positive",
    predicatePluralization: selectedPluralization, numberForm: selectedNumber,
  });
  if (operation?.authorizationStatus !== "authorized") return null;
  const application = runtime.executeClassicalGrammarApplicationRequest({operationId: "nnc:pronominal", args: [source, operation]});
  const result = application?.canonicalResult;
  return application?.authorizationStatus === "authorized" && result.operationFrame?.subject === subject
    && result.operationFrame.referentialHumanness === humanness
    && result.operationFrame.predicatePluralization === selectedPluralization
    && result.operationFrame.numberForm === selectedNumber
    ? exportClassicalResultReloadRecipe(runtime, {result}) : null;
}

function translateAffectiveNominalLink(nodes, root) {
  if (root !== 1 || nodes.length !== 2) return null;
  const [source, nominal] = nodes;
  if (source.constructorId !== "nnc:affective-embed" || source.arguments.length !== 2
    || nominal.inputRefs.join() !== "0" || nominal.slots.length) return null;
  const [embedStem, embedClass] = source.arguments;
  if (![embedStem, embedClass].every(value => typeof value === "string" && value)) return null;
  const common = {constructionKind: "affective-nnc", source: {embedStem, embedClass},
    affectRoute: "compound", state: "absolutive"};
  const noble = choicesFor(nominal, ["construction-kind", "affective-profile"]);
  if (noble?.["construction-kind"] === common.constructionKind
    && noble["affective-profile"] === "pil-noble-plural" && embedStem === "pil" && embedClass === "tli") {
    return legacyConstructedNominalRecipe({...common, affectiveMatrix: "tzin",
      semanticReading: "pil-noble", subject: "3pl", animacy: "animate"});
  }
  const ordinary = choicesFor(nominal, ["construction-kind", "subject", "animacy", "affective-matrix"]);
  if (ordinary?.["construction-kind"] !== common.constructionKind || embedStem !== "tōtō"
    || !["pil", "pōl", "tzin"].includes(ordinary["affective-matrix"])
    || !["3sg", "3common"].includes(ordinary.subject) || !["animate", "nonanimate"].includes(ordinary.animacy)) return null;
  return legacyConstructedNominalRecipe({...common, affectiveMatrix: ordinary["affective-matrix"],
    semanticReading: "ordinary-affective", subject: ordinary.subject, animacy: ordinary.animacy});
}

function legacyCardinalRequest(source, nominal) {
  if (source?.constructorId !== "nnc:cardinal-value" || source.arguments.length !== 1
    || nominal.operationId !== "grammar:nominal-construction"
    || nominal.inputRefs.length !== 1 || nominal.slots.length) return null;
  const [value] = source.arguments;
  const fields = ["construction-kind", "subject", "animacy"];
  const choices = choicesFor(nominal, [...fields,
    ...nominal.choices.map(choice => choice.choiceId).filter(id => ["classifier", "count-kind"].includes(id))]);
  if (!choices || choices["construction-kind"] !== "cardinal-numeral-nnc"
    || !Number.isSafeInteger(value) || value < 1) return null;
  const {subject, animacy} = choices;
  const classifier = choices.classifier ?? "basic";
  const countKind = choices["count-kind"] ?? "ordinary";
  if ((Object.hasOwn(choices, "classifier") && classifier !== "rock")
    || (Object.hasOwn(choices, "count-kind") && countKind !== "gross")
    || !["animate", "nonanimate"].includes(animacy)
    || (countKind === "gross"
      ? classifier !== "basic" || animacy !== "animate" || subject !== "3pl"
      : subject !== (animacy === "animate" ? "3sg" : "3common"))) return null;
  return {constructionKind: "cardinal-numeral-nnc", value, classifier, countKind, subject, animacy,
    state: "absolutive"};
}

function translateCardinalNominalLink(nodes, root) {
  if (root !== 1 || nodes.length !== 2 || nodes[root].inputRefs.join() !== "0") return null;
  const request = legacyCardinalRequest(nodes[0], nodes[root]);
  return request ? legacyConstructedNominalRecipe(request) : null;
}

function translateLegacyImpersonalMeansCompound(runtime, blueprint) {
  const {nodes, root} = blueprint;
  const node = nodes[root];
  const source = nodes[node.inputRefs[0]];
  if (node.inputRefs.length !== 1 || source?.constructorId !== "vnc:embed-matrix"
    || source.arguments.length !== 3 || node.slots.length !== 2
    || node.slots[0].roleId !== "embed" || node.slots[1].roleId !== "matrix") return null;
  const [embed, matrix, relation] = source.arguments;
  const choices = choicesFor(node, ["construction-kind", "structure", "embed-role", "relation", "route",
    "subject", "state", "animacy", "mood", "tense", "voice", "matrix-verb-class", "adverb-role"]);
  if (!choices || choices["construction-kind"] !== "nominal-embed-vnc"
    || !["structure", "embed-role", "state", "animacy"].every(key => choices[key] === "")
    || relation !== "adverb" || choices.relation !== relation || choices.route !== "direct-adverb"
    || choices["adverb-role"] !== "means" || choices.voice !== "impersonal"
    || !matchesLegacyRequestValue(embed, ["", "", ""]) || !Array.isArray(matrix) || matrix.length !== 3) return null;
  const [nounAddress, verbAddress] = node.slots.map(slot =>
    encodeClassicalConstructionNumber(getClassicalConstructionSubgraph(blueprint, slot.nodeRef)));
  const noun = replayClassicalResultReloadRecipe(runtime, translateClassicalConstructionLink(runtime, nounAddress))?.result;
  const verb = replayLegacyDirectVerbalLink(runtime, verbAddress)?.result;
  const normalized = verb?.normalizedRequest;
  if (runtime.isClassicalNahuatlOrdinaryNncResult?.(noun) !== true || !normalized
    || verb.resultFrame?.selectedVoiceOperation !== "tla-impersonal"
    || !matchesLegacyRequestValue(matrix, [normalized.sourceStem, normalized.verbClass, normalized.sourceValence])
    || choices["matrix-verb-class"] !== normalized.verbClass
    || !["subject", "mood", "tense"].every(key => choices[key] === normalized[key])) return null;
  const {stem, sourceClass} = noun.sourceFrame;
  const matrixStem = verb.resultFrame.selectedNonactiveStem || `tla-${normalized.sourceStem}`;
  const result = runtime.classicalPortableMake?.make({operationId: node.operationId, args: [{
    constructionKind: "nominal-embed-vnc", relation, route: choices.route, adverbRole: "means",
    subject: choices.subject, mood: choices.mood, tense: choices.tense, voice: choices.voice,
    source: {
      embedStem: stem, embedClass: sourceClass, embedConstituent: {kind: "ordinary-nnc", stem, resultFrame: noun},
      matrixStem, matrixVerbClass: normalized.verbClass, matrixValence: normalized.sourceValence,
      matrixConstituent: {kind: "vnc-result", stem: matrixStem, resultFrame: verb},
    },
  }]})?.canonicalResult;
  const facts = result?.sourceAuthorizationFrame?.lexicalFacts;
  return facts?.capturedEmbedResult === noun && facts?.capturedMatrixVncResult === verb
    ? exportClassicalResultReloadRecipe(runtime, {result}) : null;
}

function translateLegacyImpersonalName(runtime, blueprint) {
  const {nodes, root} = blueprint;
  const node = nodes[root];
  const parentRef = node.inputRefs[0];
  if (node.inputRefs.length !== 1 || node.slots.length || parentRef !== root - 1) return null;
  const address = encodeClassicalConstructionNumber(getClassicalConstructionSubgraph(blueprint, parentRef));
  const recipe = translateClassicalConstructionLink(runtime, address);
  const parent = recipe ? replayClassicalResultReloadRecipe(runtime, recipe)?.result : null;
  if (!parent) return null;
  let request;
  if (node.operationId === "nnc:deverbal-construction") {
    const options = choicesFor(node, ["nominalization-kind", "number-connector", "subject", "state",
      "animacy", "humanness", "matrix-verb-class"]);
    const matrix = parent.sourceAuthorizationFrame?.lexicalFacts?.capturedMatrixVncResult;
    if (parent.constructionKind !== "nominal-embed-vnc"
      || matrix?.resultFrame?.selectedVoiceOperation !== "tla-impersonal"
      || options?.["nominalization-kind"] !== "preterit-agentive"
      || options["matrix-verb-class"] !== matrix.normalizedRequest?.verbClass
      || !Object.values(options).every(value => typeof value === "string")) return null;
    request = {constructionKind: "predicate-nominalization", nominalizationKind: "preterit-agentive",
      canonicalVncResult: parent, subject: options.subject, state: options.state, animacy: options.animacy,
      humanness: options.humanness, numberConnector: options["number-connector"]};
  } else {
    const options = choicesFor(node, ["source-family", "affective-scope", "affective-matrix", "outer-subject"]);
    if (parent.operationFrame?.nominalizationKind !== "preterit-agentive"
      || !matchesLegacyRequestValue(options, {"source-family": "impersonal-preterit-agentive",
        "affective-scope": "outer-name", "affective-matrix": "tz", "outer-subject": "3sg"})) return null;
    request = {canonicalSourceResult: parent, sourceFamily: "impersonal-preterit-agentive",
      affectiveScope: "outer-name", affectiveMatrix: "tz", outerSubject: "3sg"};
  }
  const result = runtime.classicalPortableMake?.make({operationId: node.operationId, args: [request]})?.canonicalResult;
  return (node.operationId === "nnc:deverbal-construction" ? result?.sourceFrame?.canonicalVncResult
    : result?.canonicalSourceResult) === parent ? exportClassicalResultReloadRecipe(runtime, {result}) : null;
}

function translateLegacyVocative(runtime, blueprint) {
  const node = blueprint.nodes[blueprint.root];
  const hasCompanion = node.slots.length === 2;
  const choices = choicesFor(node, ["relation", "speaker-gender", "vocative-glottal", "vocative-final-i",
    "vocative-silent-plural-in", ...(hasCompanion ? ["written-order"] : [])]);
  if (choices?.relation !== "vocative" || node.inputRefs.length || node.slots[0]?.roleId !== "principal"
    || (hasCompanion ? node.slots[1].roleId !== "adjoined"
      || !["principal-adjoined", "adjoined-principal"].includes(choices["written-order"]) : node.slots.length !== 1)
    || !["male", "female"].includes(choices["speaker-gender"])
    || typeof choices["vocative-glottal"] !== "string" || typeof choices["vocative-final-i"] !== "string"
    || typeof choices["vocative-silent-plural-in"] !== "boolean") return null;
  const operands = node.slots.map(slot => {
    const address = encodeClassicalConstructionNumber(getClassicalConstructionSubgraph(blueprint, slot.nodeRef));
    const recipe = translateClassicalConstructionLink(runtime, address);
    return recipe ? replayClassicalResultReloadRecipe(runtime, recipe)?.result
      : replayLegacyDirectVerbalLink(runtime, address)?.result;
  });
  if (operands.some(operand => !operand)) return null;
  const nnc = runtime.buildClassicalNahuatlSupplementationClauseEnvelope(
    operands.at(-1), {referenceId: "blueprint-vocative-nnc"});
  const companion = hasCompanion ? runtime.buildClassicalNahuatlSupplementationClauseEnvelope(
    operands[0], {referenceId: "blueprint-vocative-companion"}) : null;
  const discourse = runtime.buildClassicalNahuatlDiscourseSourceContextFrame({speakerGender: choices["speaker-gender"]});
  const result = runtime.executeClassicalGrammarApplicationRequest({operationId: "sentence:supplementation", args: [{
    operationKind: "vocative", nncClause: nnc, options: {
      companionClause: companion, discourseSourceContextFrame: discourse,
      companionOrder: choices["written-order"] === "adjoined-principal" ? "vocative-first" : "clause-first",
      glottalVariant: choices["vocative-glottal"], finalIRealization: choices["vocative-final-i"],
      silentPluralIn: choices["vocative-silent-plural-in"],
    },
  }]})?.canonicalResult;
  return runtime.isClassicalNahuatlVocativeFrame?.(result) === true
    ? exportClassicalResultReloadRecipe(runtime, {result}) : null;
}

function translateTypedCompoundLink(runtime, nodes, root) {
  const nominal = nodes[root];
  const source = nodes[nominal.inputRefs[0]];
  if (source?.constructorId !== "nnc:embed-matrix" || source.arguments.length !== 3
    || nominal.inputRefs.length !== 1 || ![0, 2].includes(nominal.slots.length)) return null;
  const [embed, matrix, structure] = source.arguments;
  if (!["integrated", "conjunctive"].includes(structure) || ![embed, matrix].every(pair =>
    Array.isArray(pair) && pair.length === 2 && pair.every(value => typeof value === "string" && value))) return null;
  const unused = ["relation", "route", "mood", "tense", "voice", "matrix-verb-class"];
  const choices = choicesFor(nominal, [
    "construction-kind", "structure", "embed-role", "subject", "state", "animacy", ...unused,
  ]);
  if (!choices || choices["construction-kind"] !== "compound-nnc" || choices.structure !== structure
    || choices.state !== "absolutive" || !unused.every(id => choices[id] === "")
    || !["embed-role", "subject", "animacy"].every(id => typeof choices[id] === "string")) return null;
  const [embedStem, embedSourceClass] = embed;
  const [matrixStem, matrixSourceClass] = matrix;
  const recipeNodes = [];
  const operands = {};
  const classes = {embedClass: embedSourceClass, matrixClass: matrixSourceClass};
  const operandRefs = new Map();
  if (nominal.slots.length) {
    for (const [role, coordinates] of [["embed", embed], ["matrix", matrix]]) {
      const slot = nominal.slots.find(slot => slot.roleId === role);
      if (!slot) return null;
      const ordinary = nodes[slot.nodeRef];
      const operand = ordinaryNominalRecipeNode(nodes[ordinary.inputRefs?.[0]], ordinary);
      if (!operand || operand.source.stem !== coordinates[0] || operand.source.sourceClass !== coordinates[1]) return null;
      const issued = runtime.issueCanonicalNncSourceFrame(operand.source);
      if (issued?.authorizationStatus !== "authorized" || issued.sourceClass !== coordinates[1]
        || !issued.nounClass) return null;
      classes[`${role}Class`] = issued.nounClass;
      if (!operandRefs.has(slot.nodeRef)) {
        operandRefs.set(slot.nodeRef, recipeNodes.length);
        recipeNodes.push(operand);
      }
      operands[role] = operandRefs.get(slot.nodeRef);
    }
  }
  recipeNodes.push({
    type: "nnc:compound",
    source: {embedStem, embedSourceClass, matrixStem, matrixSourceClass, ...classes},
    choices: {structure, state: choices.state, embedRole: choices["embed-role"],
      subject: choices.subject, animacy: choices.animacy},
    ...operands,
  });
  return {kind: "classical-grammar-result-reload-recipe", version: 1,
    nodes: recipeNodes, roots: {result: recipeNodes.length - 1}};
}

function ordinaryNominalRecipeNode(source, ordinary) {
  if (source?.nodeKind !== "source" || ordinary.operationId !== "nnc:ordinary"
    || ordinary.inputRefs.length !== 1 || ordinary.slots.length) return null;
  const embedded = source.constructorId === "nnc:ordinary-embed-matrix";
  if ((!embedded && source.constructorId !== "nnc:whole-stem")
    || source.arguments.length !== (embedded ? 4 : 2)) return null;
  const fields = ["stem", "source-class", "subject", "state"];
  const optional = new Map([["plural-connector", "pluralConnector"], ["possessor", "possessor"]]);
  const choices = choicesFor(ordinary, [...fields,
    ...ordinary.choices.map(choice => choice.choiceId).filter(id => optional.has(id))]);
  const [stem, sourceClass, embedStem, matrixStem] = source.arguments;
  if (embedded && ![stem, sourceClass, embedStem, matrixStem]
    .every(value => typeof value === "string" && value)) return null;
  if (!choices || !Object.values(choices).every(value => typeof value === "string")
    || choices.stem !== stem || choices["source-class"] !== sourceClass) return null;
  return {
    type: "nnc:ordinary", source: {stem, sourceClass, ...(embedded ? {embedStem, matrixStem} : {})},
    choices: {subject: choices.subject, state: choices.state,
      ...Object.fromEntries([...optional].filter(([id]) => Object.hasOwn(choices, id))
        .map(([id, key]) => [key, choices[id]]))},
  };
}

function translateOrdinaryNominalLink(nodes, root) {
  const sentence = nodes[root].operationId === "nnc:sentence-surface";
  if (root !== (sentence ? 2 : 1) || nodes.length !== root + 1) return null;
  const [source, ordinary, sentenceNode] = nodes;
  if (ordinary.inputRefs.join() !== "0") return null;
  const operand = ordinaryNominalRecipeNode(source, ordinary);
  if (!operand) return null;
  const recipeNodes = [operand];
  if (sentence) {
    if (sentenceNode.inputRefs.join() !== "1" || sentenceNode.slots.length) return null;
    const options = choicesFor(sentenceNode, ["sentence-kind", "polarity"]);
    if (!options || !Object.values(options).every(value => typeof value === "string" && value)) return null;
    recipeNodes.push({type: "nnc:sentence", source: 0,
      choices: {sentenceType: options["sentence-kind"], polarity: options.polarity}});
  }
  return {kind: "classical-grammar-result-reload-recipe", version: 1,
    nodes: recipeNodes, roots: {result: recipeNodes.length - 1}};
}

function translateDirectionalLocation(runtime, { root, nodes }) {
  if (root !== 1 || nodes.length !== 2) return null;
  const [location, direction] = nodes;
  if (nodes.some(node => node.operationId !== "nnc:relational" || node.inputRefs.length)
    || location.slots.length || direction.slots.length !== 1
    || direction.slots[0].roleId !== "location-parent" || direction.slots[0].nodeRef !== 0) return null;
  const keys = ["stem-id", "possessor", "subject", "sentence-position"];
  const read = (node, extra) => {
    const profile = node.choices.some(choice => choice.choiceId === "source-profile");
    const values = choicesFor(node, [...keys, ...extra, ...(profile ? ["source-profile"] : [])]);
    return values && (!profile || values["source-profile"] === "typed") ? values : null;
  };
  const inner = read(location, ["location-stems"]);
  const outer = read(direction, []);
  const stems = inner?.["location-stems"];
  if (inner?.["stem-id"] !== "co-c-specific-location" || outer?.["stem-id"] !== "pa-direction"
    || !Array.isArray(stems) || ![2, 3].includes(stems.length)
    || typeof stems[0] !== "string" || !stems[0] || !["c", "co"].includes(stems[1])
    || (stems.length === 3 && stems[2] !== "body-part-stem")) return null;
  const make = (values, source) => {
    const request = {
      state: "possessive", subjectMode: "adverbialized",
      possessorId: values.possessor, subjectId: values.subject,
      sentencePosition: values["sentence-position"],
      nounstem: { kind: "classical-nahuatl-nnc-nounstem-request", operation: "relational-nnc",
        stemId: values["stem-id"], formation: "option-two", sourceMode: "embed-matrix", ...source },
    };
    if (![values.possessor, values.subject].every(value => typeof value === "string" && value)
      || !["initial", "noninitial"].includes(request.sentencePosition)) return null;
    const input = values["source-profile"] === "typed"
      ? runtime.buildClassicalNahuatlRelationalNncTypedSourceFrame(request) : request;
    const receipt = runtime.executeClassicalGrammarApplicationRequest({ operationId: "nnc:relational", args: [input] });
    return receipt?.authorizationStatus === "authorized" ? receipt.canonicalResult : null;
  };
  const sourceKind = stems[2] || "nounstem";
  const parent = make(inner, { sourceKind, sourceFormation: "plain-nounstem",
    sourceEmbedStem: stems[0], sourceMatrixStem: stems[1] });
  if (parent?.sourceFrame?.sourceKind !== sourceKind) return null;
  const result = make(outer, { sourceFormation: "relational-nnc-predicate", upstreamResult: parent });
  if (result?.sourceFrame?.upstreamSourceCarrier?.ownerResult !== parent) return null;
  return exportClassicalResultReloadRecipe(runtime, { result });
}

function makeLegacyImperfective(runtime, source, finite) {
  if (source.constructorId !== "vnc:whole-stem" || source.arguments.length !== 3
    || finite.operationId !== "vnc:application" || finite.inputRefs.join() !== "0"
    || finite.slots.length) return null;
  const optional = ["directional-prefix"].filter(key =>
    finite.choices.some(choice => choice.choiceId === key));
  const values = choicesFor(finite, ["source-stem", "verb-class", "source-valence",
    "object-kind", "subject", "mood", "tense", "introductory-particle",
    "subject-animacy", "subject-humanness", ...optional]);
  if (!values || values["verb-class"] !== "" || values["object-kind"] !== ""
    || values["introductory-particle"] !== "" || values["source-stem"] !== "aqui"
    || values["source-valence"] !== "intransitive"
    || (optional.length && !["on", "huāl"].includes(values["directional-prefix"]))
    || !["source-stem", "verb-class", "source-valence"].every((key, index) =>
      values[key] === source.arguments[index])) return null;
  const stem = runtime.resolveClassicalNahuatlImperfectiveVncSourceFrame({
    enteredStem: values["source-stem"], valence: values["source-valence"],
  });
  if (!stem) return null;
  const navigator = runtime.getClassicalGrammarApplicationCapabilityNavigator(stem);
  const binding = runtime.issueClassicalGrammarTypedSourceOperationBindingFrame(navigator, "vnc:application", {
    subject: values.subject, mood: values.mood, tense: values.tense,
    subjectAnimacy: values["subject-animacy"], subjectHumanness: values["subject-humanness"],
    ...(optional.length ? {directionalPrefix: values["directional-prefix"]} : {}),
  });
  if (binding?.bindingStatus !== "ready") return null;
  const result = runtime.classicalPortableMake?.make({typedBinding: binding})?.canonicalResult;
  if (!result || result.canonicalImperfectiveSourceFrame !== stem
    || result.normalizedRequest.subject !== values.subject
    || result.normalizedRequest.mood !== values.mood || result.normalizedRequest.tense !== values.tense
    || (result.normalizedRequest.sentenceOptions?.directionalPrefix || "") !== (values["directional-prefix"] || "")
    || result.normalizedRequest.sourceSubjectAnimacy !== values["subject-animacy"]
    || result.normalizedRequest.sourceSubjectHumanness !== values["subject-humanness"]) return null;
  return result;
}

function translateInternalPreterit(runtime, { root, nodes }, ordinary) {
  if (root !== 1 || nodes.length !== 2) return null;
  const [source, nominal] = nodes;
  if (source.constructorId !== "vnc:whole-stem" || source.arguments.length !== 3
    || nominal.operationId !== "nnc:deverbal-construction"
    || nominal.inputRefs.join() !== "0" || nominal.slots.length) return null;
  const profileKey = ordinary ? "internal-ordinary-preterit" : "internal-obsolete-root";
  const choices = choicesFor(nominal, ["nominalization-kind", "number-connector", "subject",
    "state", "animacy", "humanness", "matrix-verb-class", profileKey,
    ...(!ordinary ? ["obsolete-root-spelling"] : [])]);
  const profile = choices?.[profileKey];
  const [sourceStem, verbClass, sourceValence] = source.arguments;
  const spelling = choices?.["obsolete-root-spelling"];
  if (choices?.["nominalization-kind"] !== "preterit-agentive"
    || !Array.isArray(profile) || profile.length !== (ordinary ? 3 : 2)
    || !profile.every(value => typeof value === "string") || !profile[0]
    || (ordinary && profile[2] !== verbClass)
    || (sourceValence !== "intransitive" && !(ordinary && sourceValence === "projective-human"))
    || (!ordinary && (!["productive", "retained-lexical"].includes(spelling)
      || choices.state !== "absolutive"))) return null;

  const engine = runtime.classicalPortableMake;
  const finite = engine?.make({ operationId: "vnc:application", args: [{
    sourceStem, verbClass, sourceValence, subject: profile[0], sourceInitialISelection: profile[1],
    ...(sourceValence === "projective-human" ? { objectKind: "nonspecific-human" } : {}),
    tense: "preterit", mood: "indicative", requestedVoice: "active",
  }] })?.canonicalResult;
  if (!finite?.resultFrame) return null;
  const result = engine.make({ operationId: "nnc:deverbal-construction", args: [{
    constructionKind: "predicate-nominalization", nominalizationKind: "preterit-agentive",
    canonicalVncResult: finite.resultFrame, subject: choices.subject, state: choices.state,
    animacy: choices.animacy, humanness: choices.humanness, numberConnector: choices["number-connector"],
    preteritSourceAnalysis: ordinary ? "ordinary" : "obsolete-root",
    ...(!ordinary ? { nominalSpelling: spelling } : {}),
  }] })?.canonicalResult;
  const capture = result?.sourceFrame?.preteritVncCaptureFrame;
  if (!capture || Boolean(capture.obsoleteRootPreteritAnalysis) === ordinary
    || (!ordinary && result.operationFrame.nominalSpelling !== spelling)) return null;
  return exportClassicalResultReloadRecipe(runtime, { result });
}

const frequentativeChoiceKeys = {
  variant: "lateVariant",
  target: "frequentativeTarget",
  repetitions: "frequentativeRepetitions",
  scope: "frequentativeScope",
  "initial-i-treatment": "frequentativeInitialITreatment",
};

function makeLegacyDerivation(runtime, { nodes }, family) {
  const pejorative = family === "pejorative";
  const frequentative = family === "frequentative";
  const [source, finite, derivation] = nodes;
  if (source.constructorId !== "vnc:whole-stem" || source.arguments.length !== 3
    || finite.operationId !== "vnc:application" || finite.inputRefs.join() !== "0" || finite.slots.length
    || derivation.operationId !== "vnc:derivational-operation"
    || derivation.inputRefs.join() !== "1" || derivation.slots.length) return null;
  const optional = ["object-person", "source-initial-i"].filter(key =>
    finite.choices.some(choice => choice.choiceId === key));
  const choices = choicesFor(finite, ["source-stem", "verb-class", "source-valence",
    "object-kind", "subject", "mood", "tense", "introductory-particle", ...optional]);
  const hasTense = derivation.choices.some(choice => choice.choiceId === "honorific-tense");
  const frequentativeKeys = Object.keys(frequentativeChoiceKeys)
    .filter(key => derivation.choices.some(choice => choice.choiceId === key));
  const variant = choicesFor(derivation, frequentative ? frequentativeKeys : pejorative ? ["disparaged-participant"]
    : ["honorific-participant", "honorific-formation", ...(hasTense ? ["honorific-tense"] : [])]);
  const target = variant?.["disparaged-participant"];
  if (!choices || !variant || (frequentative ? !variant.variant || !variant.target : pejorative ? !["subject", "object"].includes(target)
    : !variant["honorific-participant"] || !variant["honorific-formation"]
      || (hasTense && !variant["honorific-tense"])) || choices["introductory-particle"] !== ""
    || !["source-stem", "verb-class", "source-valence"].every((key, index) =>
      source.arguments[index] === choices[key])) return null;
  const engine = runtime.classicalPortableMake;
  const parent = engine?.make({ operationId: "vnc:application", args: [{
    sourceStem: choices["source-stem"], verbClass: choices["verb-class"],
    sourceValence: choices["source-valence"], objectKind: choices["object-kind"],
    objectPerson: choices["object-person"] || "", sourceInitialISelection: choices["source-initial-i"] || "",
    subject: choices.subject, mood: choices.mood, tense: choices.tense,
  }] })?.canonicalResult;
  if (!parent) return null;
  const operationId = "vnc:derivational-operation";
  const binding = runtime.issueClassicalNahuatlVncContinuationBindingFrame(operationId, parent, frequentative ? {
    lateOperation: "frequentative",
    ...Object.fromEntries(frequentativeKeys.map(key => [frequentativeChoiceKeys[key], variant[key]])),
  } : pejorative ? {
    lateOperation: "pejorative", lateVariant: "preterit-embed", honoredParticipant: target,
  } : {
    lateOperation: "honorific", lateVariant: "causative",
    honoredParticipant: variant["honorific-participant"],
    honorificDerivationOptionId: variant["honorific-formation"],
    ...(hasTense ? { tense: variant["honorific-tense"] } : {}),
  });
  if (binding?.bindingStatus !== "ready") return null;
  const result = engine.make({ operationId, args: binding.executionArgs })?.canonicalResult;
  if (!result) return null;
  if (frequentative) {
    if (result.baseApplicationFrame !== parent
      || result.operationFrame.operation !== "frequentative"
      || result.operationFrame.variant !== variant.variant
      || result.operationFrame.operationFacts.reduplicationTarget !== variant.target) return null;
    return result;
  }
  if (pejorative) {
    if (result.operationFrame.operationFacts.disparagedParticipant !== target) return null;
    return result;
  }
  if (result.exactHonorificCausativeSource !== parent
    || result.honorificCausativeFormationId !== variant["honorific-formation"]
    || result.operationFrame.operationFacts.honoredParticipant !== variant["honorific-participant"]
    || result.normalizedRequest.tense !== (variant["honorific-tense"] ?? choices.tense)) return null;
  return result;
}

function legacyStandalonePlaceRequest(node) {
  if (node.operationId !== "nnc:place-gentilic" || node.inputRefs.length || node.slots.length) return null;
  const choices = choicesFor(node, ["place-stem", "place-formation"]);
  const stem = choices?.["place-stem"];
  const formation = choices?.["place-formation"];
  return typeof stem === "string" && stem && ["c", "co"].includes(formation)
    ? {constructionKind: "place-name", formation, usage: "adverbial", source: {embedStem: stem}}
    : null;
}

function matchesLegacyRequestValue(actual, expected) {
  if (actual === expected) return true;
  if (!actual || !expected || typeof actual !== "object" || typeof expected !== "object"
    || Array.isArray(actual) !== Array.isArray(expected)) return false;
  const keys = Object.keys(expected);
  return Object.keys(actual).length === keys.length
    && keys.every(key => Object.hasOwn(actual, key) && matchesLegacyRequestValue(actual[key], expected[key]));
}

function matchesLegacyRequestEntry(entry, operationId, args) {
  if (!Array.isArray(entry) || entry.length !== 2 || !Array.isArray(entry[1]) || entry[1].length) return false;
  const request = decodePortableBuildRequest(entry[0], () => null);
  return matchesLegacyRequestValue(request, {operationId, args});
}

function translateLegacyPlaceGentilic(runtime, blueprint, requests) {
  const {nodes, root} = blueprint;
  const node = nodes[root];
  const placeRequest = legacyStandalonePlaceRequest(nodes[0]);
  if (!placeRequest || (requests && (requests.length !== nodes.length
    || !matchesLegacyRequestEntry(requests[0], node.operationId, [placeRequest])))) return null;
  const recipe = {
    kind: "classical-grammar-result-reload-recipe", version: 1,
    nodes: [{type: "formed:place", request: placeRequest}], roots: {result: 0},
  };
  if (nodes.length === 1) return recipe;
  if (nodes.length !== 2 || root !== 1 || node.inputRefs.length || node.slots.length !== 1
    || node.slots[0].roleId !== "place-parent" || node.slots[0].nodeRef !== 0) return null;
  const choices = choicesFor(node, ["place-matrix", "subject"]);
  const placeMatrix = choices?.["place-matrix"];
  const subject = choices?.subject;
  if (placeMatrix !== placeRequest.formation || !["1sg", "1pl", "3sg", "3pl"].includes(subject)) return null;
  const request = {constructionKind: "gentilic", formation: "ca-co-c-silent", placeMatrix, subject};
  if (requests) {
    const entry = requests[root];
    if (!Array.isArray(entry) || entry.length !== 2 || !Array.isArray(entry[1])
      || entry[1].length !== 1 || entry[1][0] !== 0) return null;
    const parent = Object.freeze({});
    const decoded = decodePortableBuildRequest(entry[0], index => index === 0 ? parent : null);
    const argument = decoded?.args[0];
    if (decoded?.operationId !== node.operationId || Object.keys(decoded).length !== 2 || decoded.args.length !== 1
      || argument?.canonicalNncResult !== parent) return null;
    const {canonicalNncResult, ...coordinates} = argument;
    if (!matchesLegacyRequestValue(coordinates, request)) return null;
  }
  recipe.nodes.push({type: "formed:place", request: {...request, canonicalNncResult: {resultRef: 0}}});
  recipe.roots.result = 1;
  const result = replayClassicalResultReloadRecipe(runtime, recipe)?.result;
  return result?.exactNncResultIdentityPreserved && result.agreementFrame?.typedSlotFrame?.nounClass === "tl"
    ? recipe : null;
}

function translateLegacyPlaceAdjunction(runtime, blueprint, requests) {
  const {nodes, root} = blueprint;
  const node = nodes[root];
  const profile = choicesFor(node, ["relation", "degree", "structure", "order", "unit-type", "marking"]);
  if (node.inputRefs.length || profile?.relation !== "place" || profile["unit-type"] !== "nnc") return null;
  const {degree, structure, order, marking} = profile;
  const marked = marking === "in";
  const validProfile = marked
    ? degree === "second" && structure === "simple" && order === "head-modifier"
    : marking === "unmarked" && (order === "head-modifier" && degree === "first" && structure === "multiple-nucleus"
      || order === "modifier-head" && degree === "second" && structure === "simple");
  const roles = marked ? ["principal", "adjoined", "marker"] : ["principal", "adjoined"];
  if (!validProfile || node.slots.length !== roles.length
    || !roles.every((role, index) => node.slots[index].roleId === role)) return null;
  const [principalRef, placeRef, markerRef] = node.slots.map(slot => slot.nodeRef);
  const place = nodes[placeRef];
  const placeRequest = legacyStandalonePlaceRequest(place);
  if (!placeRequest) return null;
  const markerNode = marked ? nodes[markerRef] : null;
  if (marked && (markerNode.operationId !== "particle:result" || markerNode.inputRefs.length
    || markerNode.slots.length || choicesFor(markerNode, ["particle-id"])?.["particle-id"] !== "l3-in")) return null;
  const options = {
    semanticRelation: "place", adverbializationDegree: degree, structureKind: structure,
    adjoinedUnitType: "nnc", order, marking, recursion: "none", boundaryPunctuation: "none",
  };
  const principalBlueprint = getClassicalConstructionSubgraph(blueprint, principalRef);
  const principalAddress = encodeClassicalConstructionNumber(principalBlueprint);
  if (requests) {
    const entry = requests[root];
    const expectedRefs = marked ? [principalRef, placeRef, markerRef] : [principalRef, placeRef];
    if (requests.length !== nodes.length || principalRef !== principalBlueprint.nodes.length - 1
      || placeRef !== principalRef + 1 || (marked && markerRef !== placeRef + 1)
      || root !== expectedRefs.at(-1) + 1 || !Array.isArray(entry) || entry.length !== 2
      || JSON.stringify(entry[1]) !== JSON.stringify(expectedRefs)
      || !matchesLegacyRequestEntry(requests[placeRef], "nnc:place-gentilic", [placeRequest])
      || (marked && !matchesLegacyRequestEntry(requests[markerRef], "particle:result", ["l3-in"]))) return null;
    const operands = expectedRefs.map(() => Object.freeze({}));
    const request = decodePortableBuildRequest(entry[0], index => operands[index]);
    const argument = request?.args[0];
    const expected = {...options, principalClause: operands[0], adjoinedUnit: operands[1],
      ...(marked ? {markerUnit: operands[2]} : {})};
    if (request?.operationId !== node.operationId || request.args.length !== 1 || !argument
      || Object.keys(argument).length !== Object.keys(expected).length
      || !Object.entries(expected).every(([key, value]) => argument[key] === value)) return null;
  }
  const principal = requests
    ? replayLegacyPortableVncLink(runtime, principalAddress + "/p1/"
      + encodeBuildRequestSuffix(requests.slice(0, principalBlueprint.nodes.length)))?.result
    : replayLegacyDirectVerbalLink(runtime, principalAddress)?.result
      ?? replayClassicalResultReloadRecipe(runtime, translateClassicalConstructionLink(runtime, principalAddress))?.result;
  const adjoined = runtime.executeClassicalGrammarApplicationRequest({
    operationId: "nnc:place-gentilic", args: [placeRequest],
  })?.canonicalResult;
  const marker = marked ? runtime.requestClassicalParticleResult("l3-in") : null;
  if (!principal || runtime.isPlaceGentilicNncFrame?.(adjoined) !== true
    || adjoined.constructionKind !== "place-name" || marked && marker?.particleId !== "l3-in") return null;
  const result = runtime.requestClassicalAdverbialAdjunctionResult({
    principalClause: principal, adjoinedUnit: adjoined, ...(marked ? {markerUnit: marker} : {}),
    ...options,
  });
  if (runtime.isAdverbialAdjunctionResult?.(result) !== true || result.ruleProfile?.relation !== "place"
    || result.sourceContract?.principal?.issuedResult !== principal
    || result.sourceContract?.adjoined?.issuedResult !== adjoined
    || (marked && result.sourceContract?.marker?.issuedResult !== marker)) return null;
  return exportClassicalResultReloadRecipe(runtime, {result});
}

// The published runtime can reissue this construction with its existing owners.

function translateLegacyParticleLayer(runtime, blueprint, requests) {
  const {root, nodes} = blueprint;
  const node = nodes[root];
  const [hostSlot, particleSlot] = node.slots;
  if (node.inputRefs.length || node.choices.length || node.slots.length !== 2
    || hostSlot.roleId !== "host" || particleSlot.roleId !== "particle") return null;
  const hostNode = nodes[hostSlot.nodeRef];
  const particleNode = nodes[particleSlot.nodeRef];
  if (particleNode.operationId !== "particle:result" || particleNode.inputRefs.length
    || particleNode.slots.length) return null;
  const particleId = choicesFor(particleNode, ["particle-id"])?.["particle-id"];
  const adverbial = node.operationId === "sentence:adverbial-adjunction";
  const restrictivePlace = !adverbial && particleId === "l3-zan"
    && hostNode.operationId === "clause:adverbial-adjunction";
  if (!restrictivePlace && (adverbial
    ? particleId !== "l3-ye" || hostNode.operationId !== "vnc:sentence-result"
    : particleId !== "l3-cuix" || hostNode.operationId !== "sentence:adverbial-adjunction")) return null;
  const hostBlueprint = getClassicalConstructionSubgraph(blueprint, hostSlot.nodeRef);
  const hostAddress = encodeClassicalConstructionNumber(hostBlueprint);
  let hostRecipe;
  if (requests) {
    if (requests.length !== nodes.length || hostSlot.nodeRef !== root - 2
      || particleSlot.nodeRef !== root - 1) return null;
    const particleEntry = [JSON.stringify({operationId: "particle:result", args: [particleId]}), []];
    const layerEntry = [JSON.stringify({operationId: node.operationId, args: [{
      nuclearResultFrame: {$dependency: 0}, particleResultFrame: {$dependency: 1},
    }]}), [hostSlot.nodeRef, particleSlot.nodeRef]];
    if (JSON.stringify(requests[particleSlot.nodeRef]) !== JSON.stringify(particleEntry)
      || JSON.stringify(requests[root]) !== JSON.stringify(layerEntry)) return null;
    const hostRequests = requests.slice(0, hostBlueprint.nodes.length);
    if (restrictivePlace) {
      hostRecipe = translateLegacyPlaceAdjunction(runtime, hostBlueprint, hostRequests);
    } else if (adverbial) {
      const host = replayLegacyPortableVncLink(runtime, hostAddress + "/p1/" + encodeBuildRequestSuffix(hostRequests))?.result;
      if (!host) return null;
      hostRecipe = exportClassicalResultReloadRecipe(runtime, {result: host});
    } else {
      hostRecipe = translateLegacyParticleLayer(runtime, hostBlueprint, hostRequests);
    }
  } else {
    hostRecipe = translateClassicalConstructionLink(runtime, hostAddress)
      ?? exportClassicalResultReloadRecipe(runtime, {result: replayLegacyDirectVerbalLink(runtime, hostAddress)?.result});
  }
  if (!Number.isInteger(hostRecipe?.roots?.result)) return null;
  const particle = hostRecipe.nodes.length;
  const recipe = {
    kind: "classical-grammar-result-reload-recipe",
    version: 1,
    nodes: [
      ...hostRecipe.nodes,
      {type: "particle:source", particleId},
      {type: "particle:result", source: particle, options: {}},
      {type: "particle:sentence-layer", operation: node.operationId, host: hostRecipe.roots.result,
        particle: particle + 1, options: {}},
    ],
    roots: {result: particle + 2},
  };
  const result = replayClassicalResultReloadRecipe(runtime, recipe)?.result;
  return result?.[adverbial ? "requestedAdverbialId" : "requestedParticleId"] === particleId
    ? recipe : null;
}

// Other blueprint families need their own compatibility adapters.
export function translateClassicalConstructionLink(runtime, address) {
  if (typeof address !== "string" || address.length > 16000) return null;
  const [version, payload, format, suffix, ...extra] = address.split("/");
  if (format !== "p1" && address.length > 4096) return null;
  const portableParticle = format === "p1" && extra.length === 0;
  const decoded = decodeClassicalConstructionNumber(portableParticle ? `${version}/${payload}` : address);
  if (decoded.status !== "decoded") return null;
  const { root, nodes } = decoded.blueprint;
  const resultNode = nodes[root];
  if (portableParticle && resultNode.operationId === "particle:result") {
    const particleId = choicesFor(resultNode, ["particle-id"])?.["particle-id"];
    const entries = decodeBuildRequestSuffix(suffix);
    const [entry] = entries || [];
    if (root !== 0 || nodes.length !== 1 || resultNode.operationId !== "particle:result"
      || resultNode.inputRefs.length || resultNode.slots.length
      || typeof particleId !== "string" || !particleId || entries?.length !== 1
      || !Array.isArray(entry) || entry.length !== 2 || !Array.isArray(entry[1]) || entry[1].length
      || entry[0] !== JSON.stringify({operationId: "particle:result", args: [particleId]})) return null;
    const particle = runtime.requestClassicalParticleResult(particleId);
    if (runtime.isClassicalNahuatlParticleResultFrame?.(particle) !== true
      || particle.authorizationStatus !== "authorized" || particle.particleId !== particleId
      || particle.precedingParticleSourceFrame || particle.sourceFrame?.particleId !== particleId) return null;
    return exportClassicalResultReloadRecipe(runtime, {result: particle});
  }
  if (resultNode.operationId === "sentence:adverbial-adjunction"
    || resultNode.operationId === "sentence:particle-adjunction") {
    const requests = portableParticle ? decodeBuildRequestSuffix(suffix) : undefined;
    return requests === null ? null : translateLegacyParticleLayer(runtime, decoded.blueprint, requests);
  }
  if (resultNode.operationId === "nnc:place-gentilic" || resultNode.operationId === "clause:adverbial-adjunction") {
    const requests = portableParticle ? decodeBuildRequestSuffix(suffix) : undefined;
    if (requests === null) return null;
    return resultNode.operationId === "nnc:place-gentilic"
      ? translateLegacyPlaceGentilic(runtime, decoded.blueprint, requests)
      : translateLegacyPlaceAdjunction(runtime, decoded.blueprint, requests);
  }
  if (portableParticle && resultNode.operationId !== "particle:negative-selection") return null;
  if (root === 3 && nodes.length === 4 && resultNode.operationId === "vnc:sentence-result"
    && nodes[2].operationId === "vnc:derivational-operation") {
    const options = legacyVerbalSentenceOptions(resultNode, 2);
    if (!options) return null;
    const parentBlueprint = getClassicalConstructionSubgraph(decoded.blueprint, 2);
    const parentAddress = encodeClassicalConstructionNumber(parentBlueprint);
    const family = parentAddress?.startsWith("16/") ? "frequentative"
      : parentAddress?.startsWith("43/") ? "pejorative"
      : /^4[12]\//u.test(parentAddress || "") ? "honorific" : "";
    if (!family) return null;
    const parent = makeLegacyDerivation(runtime, parentBlueprint, family);
    if (!parent) return null;
    const linked = restoreLegacyVerbalSentence(runtime.classicalPortableMake, parent, options, [parent]);
    return linked ? exportClassicalResultReloadRecipe(runtime, {result: linked.result}) : null;
  }
  if (root === 0 && nodes.length === 1 && resultNode.operationId === "nnc:adverbial") {
    return translateLexicalAdverbialLink(runtime, resultNode);
  }
  if (root === 0 && nodes.length === 1 && resultNode.operationId === "nnc:pronominal") {
    return translatePronominalLink(runtime, resultNode);
  }
  if (root === 1 && nodes.length === 2 && resultNode.operationId === "nnc:sentence-surface"
    && nodes[0].operationId === "nnc:pronominal") {
    const options = choicesFor(resultNode, ["sentence-kind", "polarity"]);
    if (resultNode.inputRefs.join() !== "0" || resultNode.slots.length
      || !options || !Object.values(options).every(value => typeof value === "string" && value)) return null;
    const recipe = translatePronominalLink(runtime, nodes[0]);
    if (!recipe) return null;
    const sentence = {type: "nnc:sentence", source: recipe.roots.result,
      choices: {sentenceType: options["sentence-kind"], polarity: options.polarity}};
    return {...recipe, nodes: [...recipe.nodes, sentence], roots: {result: recipe.nodes.length}};
  }
  if (["nnc:ordinary", "nnc:sentence-surface"].includes(resultNode.operationId)) {
    return translateOrdinaryNominalLink(nodes, root);
  }
  if (resultNode.operationId === "grammar:nominal-construction" && nodes[0].constructorId === "nnc:affective-embed") {
    return translateAffectiveNominalLink(nodes, root);
  }
  if (resultNode.operationId === "grammar:nominal-construction" && nodes[0].constructorId === "nnc:cardinal-value") {
    return translateCardinalNominalLink(nodes, root);
  }
  if (resultNode.operationId === "sentence:supplementation"
    && resultNode.choices.some(choice => choice.choiceId === "relation" && choice.value === "vocative")) {
    return translateLegacyVocative(runtime, decoded.blueprint);
  }
  if (resultNode.operationId === "nnc:personal-name"
    || (resultNode.operationId === "nnc:deverbal-construction"
      && nodes[resultNode.inputRefs[0]]?.operationId === "grammar:nominal-construction")) {
    return translateLegacyImpersonalName(runtime, decoded.blueprint);
  }
  if (resultNode.operationId === "grammar:nominal-construction"
    && nodes[resultNode.inputRefs[0]]?.constructorId === "vnc:embed-matrix") {
    return translateLegacyImpersonalMeansCompound(runtime, decoded.blueprint);
  }
  if (resultNode.operationId === "grammar:nominal-construction"
    && nodes[resultNode.inputRefs[0]]?.constructorId === "nnc:embed-matrix") {
    return translateTypedCompoundLink(runtime, nodes, root);
  }
  if (resultNode.operationId === "particle:result") {
    const particleId = choicesFor(resultNode, ["particle-id"])?.["particle-id"];
    const legacyParticles = ["l3-in", "l3-ye", "l3-cuix", "l3-zan"];
    if (root !== 0 || nodes.length !== 1 || resultNode.inputRefs.length || resultNode.slots.length
      || !legacyParticles.includes(particleId)) return null;
    return {
      kind: "classical-grammar-result-reload-recipe",
      version: 1,
      nodes: [
        {type: "particle:source", particleId},
        {type: "particle:result", source: 0, options: {}},
      ],
      roots: {result: 1},
    };
  }
  if (resultNode.operationId === "particle:negative-selection") {
    const choices = choicesFor(resultNode, ["preceding-particle", "sentence-kind", "particle-id"]);
    if (!choices || !Object.values(choices).every(value => typeof value === "string")
      || resultNode.inputRefs.length || nodes.length > 2) return null;
    const hasPreceding = nodes.length === 2;
    if (hasPreceding) {
      const parent = nodes[0];
      if (parent.operationId !== "particle:result" || parent.inputRefs.length || parent.slots.length
        || choicesFor(parent, ["particle-id"])?.["particle-id"] !== choices["preceding-particle"]
        || resultNode.slots.length !== 1 || resultNode.slots[0].roleId !== "preceding"
        || resultNode.slots[0].nodeRef !== 0) return null;
    } else if (resultNode.slots.length) return null;
    if (portableParticle) {
      const entries = decodeBuildRequestSuffix(suffix);
      if (entries?.length !== nodes.length || !entries.every(entry => Array.isArray(entry) && entry.length === 2
        && Array.isArray(entry[1]))) return null;
      const precedingId = choices["preceding-particle"];
      if (hasPreceding && (entries[0][1].length
        || entries[0][0] !== JSON.stringify({operationId: "particle:result", args: [precedingId]}))) return null;
      const [serialized, dependencies] = entries[root];
      if (dependencies.length !== (hasPreceding ? 1 : 0) || hasPreceding && dependencies[0] !== 0) return null;
      const preceding = Object.freeze({});
      const request = decodePortableBuildRequest(serialized, index => hasPreceding && index === 0 ? preceding : null);
      const argument = request?.args[0];
      const precedingField = hasPreceding ? "precedingParticleResultFrame" : "precedingParticleId";
      const implicitPreceding = !hasPreceding && precedingId === ""
        && argument && !Object.hasOwn(argument, precedingField);
      if (request?.operationId !== resultNode.operationId || request.args.length !== 1
        || Object.keys(request).length !== 2 || !argument
        || Object.keys(argument).length !== (implicitPreceding ? 2 : 3)
        || argument.polarity !== "negative" || argument.sentenceKind !== choices["sentence-kind"]
        || (!implicitPreceding && argument[precedingField] !== (hasPreceding ? preceding : precedingId))) return null;
    }
    return {
      kind: "classical-grammar-result-reload-recipe",
      version: 1,
      nodes: [
        ...(hasPreceding ? [
          {type: "particle:source", particleId: choices["preceding-particle"]},
          {type: "particle:result", source: 0, options: {}},
        ] : []),
        {type: "particle:negative-selection", expectedParticleId: choices["particle-id"],
          polarity: "negative", sentenceKind: choices["sentence-kind"],
          ...(hasPreceding ? {preceding: 1} : {precedingParticleId: choices["preceding-particle"]})},
      ],
      roots: {result: hasPreceding ? 2 : 0},
    };
  }
  if (root === 0 && nodes.length === 1) {
    const [node] = nodes;
    if (node.nodeKind !== "application" || node.inputRefs.length || node.slots.length) return null;
    const hasPossessor = node.operationId === "nnc:attested-cell" && node.choices.length === 2;
    const choices = choicesFor(node, hasPossessor ? ["citation", "possessor"] : ["citation"]);
    if (typeof choices?.citation !== "string") return null;
    const {citation, possessor} = choices;
    if (hasPossessor && typeof possessor !== "string") return null;
    const quantitative = node.operationId === "nnc:quantitative-predicate";
    const attested = ["nnc:attested-cell", "nnc:attested-place", "clause:attested-collocation"]
      .includes(node.operationId);
    if (!quantitative && !attested) return null;
    return {
      kind: "classical-grammar-result-reload-recipe",
      version: 1,
      nodes: [quantitative ? {type: "nnc:quantitative", citation} : {
        type: "attested", operation: node.operationId, stem: citation,
        choices: hasPossessor ? {possessor} : {},
      }],
      roots: {result: 0},
    };
  }
  if (root === 3 && nodes.length === 4 && resultNode.operationId === "vnc:derivational-operation"
    && resultNode.inputRefs.join() === "2" && !resultNode.slots.length) {
    const participant = choicesFor(resultNode, ["reverential-participant"])?.["reverential-participant"];
    if (!["subject", "object"].includes(participant)) return null;
    const parentBlueprint = getClassicalConstructionSubgraph(decoded.blueprint, 2);
    const parent = makeLegacyDerivation(runtime, parentBlueprint, "honorific");
    if (!parent) return null;
    const operationId = "vnc:derivational-operation";
    const binding = runtime.issueClassicalNahuatlVncContinuationBindingFrame(operationId, parent, {
      lateOperation: "reverential",
    });
    if (binding?.bindingStatus !== "ready") return null;
    const engine = runtime.classicalPortableMake;
    const result = engine.make({operationId, args: binding.executionArgs})?.canonicalResult;
    const operation = result?.operationFrame;
    const facts = operation?.operationFacts;
    const dependencies = engine.requestFor(result)?.dependencies;
    if (operation?.operation !== "reverential" || operation.variant !== "preterit-embed"
      || facts?.ownerIssuedHonorificSourceFrame !== parent || facts.honoredParticipant !== participant
      || dependencies?.length !== 1 || dependencies[0] !== parent) return null;
    return exportClassicalResultReloadRecipe(runtime, {result});
  }
  if (root === 2 && nodes.length === 3 && /^(?:16|4[123])\//u.test(address)) {
    const family = address.startsWith("16/") ? "frequentative"
      : address.startsWith("43/") ? "pejorative" : "honorific";
    const result = makeLegacyDerivation(runtime, decoded.blueprint, family);
    return result ? exportClassicalResultReloadRecipe(runtime, {result}) : null;
  }
  if (root === 1 && nodes.length === 2) {
    if (address.startsWith("11/")) {
      const result = makeLegacyImperfective(runtime, ...nodes);
      return result ? exportClassicalResultReloadRecipe(runtime, {result}) : null;
    }
    if (/^4[56]\//u.test(address)) {
      return translateInternalPreterit(runtime, decoded.blueprint, address.startsWith("46/"));
    }
    if (address.startsWith("58/")) return translateDirectionalLocation(runtime, decoded.blueprint);
  }
  if (root !== 4 || nodes.length !== 5) return null;
  const [source, finite, sentence, pronoun, whole] = nodes;
  if (source.constructorId !== "vnc:whole-stem"
    || finite.operationId !== "vnc:application" || finite.inputRefs.join() !== "0" || finite.slots.length
    || sentence.operationId !== "vnc:sentence-result" || sentence.inputRefs.join() !== "1" || sentence.slots.length
    || pronoun.operationId !== "nnc:pronominal" || pronoun.inputRefs.length || pronoun.slots.length
    || whole.operationId !== "sentence:supplementation" || whole.inputRefs.length
    || whole.slots.length !== 2 || whole.slots[0].roleId !== "principal" || whole.slots[0].nodeRef !== 2
    || whole.slots[1].roleId !== "adjoined" || whole.slots[1].nodeRef !== 3) return null;
  const f = choicesFor(finite, ["source-stem", "verb-class", "source-valence", "object-kind",
    "subject", "mood", "tense", "introductory-particle", "object-person", "source-initial-i"]);
  const s = choicesFor(sentence, ["antecessive", "punctuation-mode"]);
  const p = choicesFor(pronoun, ["subject", "referential-humanness", "personal-stem"]);
  const w = choicesFor(whole, ["relation", "written-order", "principal-contact", "adjunct-contact"]);
  if (!f || !s || !p || !w || source.arguments.length !== 3
    || source.arguments[0] !== f["source-stem"] || source.arguments[1] !== f["verb-class"]
    || source.arguments[2] !== f["source-valence"] || f["introductory-particle"] !== ""
    || s.antecessive !== true || s["punctuation-mode"] !== "statement"
    || p["personal-stem"] !== "eh-huā" || p.subject !== "3pl" || p["referential-humanness"] !== "human"
    || w.relation !== "shared" || w["written-order"] !== "principal-adjoined"
    || w["adjunct-contact"] !== "subject" || !["subject", "source-object-1"].includes(w["principal-contact"])) return null;

  const make = (operationId, ...args) => {
    const result = runtime.executeClassicalGrammarApplicationRequest({ operationId, args });
    return result?.authorizationStatus === "authorized" ? result.canonicalResult : null;
  };
  const application = make("vnc:application", {
    sourceStem: f["source-stem"], verbClass: f["verb-class"], sourceValence: f["source-valence"],
    objectKind: f["object-kind"], objectPerson: f["object-person"], subject: f.subject, sourceSubject: f.subject,
    mood: f.mood, tense: f.tense, sourceInitialISelection: f["source-initial-i"],
    sentenceOptions: { antecessive: s.antecessive, punctuationMode: s["punctuation-mode"] },
  });
  const principal = application && make("vnc:sentence-result", application);
  const pronounSource = runtime.issueCanonicalNncSourceFrame({ stem: p["personal-stem"], embedStem: "eh", matrixStem: "huā" });
  const adjunct = pronounSource && make("nnc:pronominal", pronounSource,
    runtime.issueCanonicalNncOperationFrame(pronounSource, { subject: p.subject, humanness: p["referential-humanness"] }));
  if (!principal || !adjunct) return null;
  const endpoint = w["principal-contact"];
  const objectContact = endpoint !== "subject";
  const principalClause = runtime.buildClassicalNahuatlSupplementationClauseEnvelope(principal, {
    referenceId: "principal",
    ...(objectContact ? { objectReferenceIds: { [endpoint]: "shared" } } : { subjectReferenceId: "shared" }),
  });
  const supplementClause = runtime.buildClassicalNahuatlSupplementationClauseEnvelope(adjunct, {
    referenceId: "adjunct", subjectReferenceId: "shared",
  });
  const result = make("sentence:supplementation", {
    operationKind: "relation", principalClause, supplementClause,
    options: { referenceMode: w.relation, order: "principal-first", supplementContactRole: w["adjunct-contact"],
      headRole: objectContact ? "object" : "subject", ...(objectContact ? { principalObjectId: endpoint } : {}) },
  });
  return result ? exportClassicalResultReloadRecipe(runtime, { result }) : null;
}

function makeLegacyOrdinary(runtime, {source, choices}) {
  const nounSource = runtime.issueCanonicalNncSourceFrame(source);
  const nounOperation = runtime.issueCanonicalNncOperationFrame(nounSource, choices);
  return runtime.classicalPortableMake.make({
    operationId: "nnc:ordinary", args: [nounSource, nounOperation],
  })?.canonicalResult;
}

function replayLegacyCompoundInceptive(runtime, {nodes, root}) {
  const verb = nodes[root];
  if (verb.operationId !== "vnc:denominal" || verb.inputRefs.length !== 1 || verb.slots.length) return null;
  const values = choicesFor(verb, ["formation", "stem-shape", "subject", "tense"]);
  if (values?.formation !== "inceptive-ti" || values["stem-shape"] !== "plain"
    || values.subject !== "3sg" || values.tense !== "preterit") return null;
  const compoundRef = verb.inputRefs[0];
  if (nodes[compoundRef].operationId !== "grammar:nominal-construction") return null;
  const recipe = translateTypedCompoundLink(runtime, nodes, compoundRef);
  const engine = runtime.classicalPortableMake;
  if (!recipe || !engine) return null;
  const compound = recipe.nodes.at(-1);
  const results = recipe.nodes.slice(0, -1).map(noun => makeLegacyOrdinary(runtime, noun));
  if (results.some(result => !result)) return null;
  const source = {...compound.source};
  for (const role of ["embed", "matrix"]) {
    if (compound[role] === undefined) continue;
    const operand = results[compound[role]];
    source[`${role}Constituent`] = {kind: "ordinary-nnc", stem: source[`${role}Stem`], resultFrame: operand};
  }
  const parent = engine.make({operationId: "grammar:nominal-construction",
    args: [{constructionKind: "compound-nnc", ...compound.choices, source}]})?.canonicalResult;
  if (!parent) return null;
  const inventory = runtime.prepareClassicalDenominalVncOperationPathInventory({canonicalNncResult: parent});
  const path = inventory.pathChoices?.find(choice => choice.operationPath.length === 1
    && choice.operationId === "inceptive-ti" && choice.finalClassChoice === "A");
  if (!path) return null;
  const result = engine.make({operationId: "vnc:denominal",
    args: [{...path.sourceRequest, operationPath: path.operationPath, classChoices: path.classChoices,
      pathChoiceId: path.pathChoiceId, subject: "3sg", tense: "preterit", mood: "indicative"}]})?.canonicalResult;
  return result?.canonicalNncResult === parent && result.operationFrame.targetClass === "A"
    ? {result, results: [...results, parent, result]} : null;
}

function replayLegacyNumeralDayLink(runtime, {nodes, root}) {
  const resultNode = nodes[root];
  const temporal = resultNode.operationId === "vnc:denominal";
  const compound = temporal ? nodes[resultNode.inputRefs[0]] : resultNode;
  if (compound?.operationId !== "grammar:nominal-construction" || compound.inputRefs.length !== 1
    || compound.slots.length !== 1 || compound.slots[0].roleId !== "matrix"
    || choicesFor(compound, ["construction-kind"])?.["construction-kind"] !== "numeral-day-compound-nnc") return null;
  const numeral = nodes[compound.inputRefs[0]];
  const day = nodes[compound.slots[0].nodeRef];
  const cardinal = legacyCardinalRequest(nodes[numeral.inputRefs?.[0]], numeral);
  const ordinary = ordinaryNominalRecipeNode(nodes[day.inputRefs?.[0]], day);
  if (!cardinal || !ordinary) return null;

  let reading;
  if (temporal) {
    const values = choicesFor(resultNode, ["formation", "stem-shape", "subject", "tense", "temporal-reading"]);
    reading = values?.["temporal-reading"];
    if (resultNode.inputRefs.length !== 1 || resultNode.slots.length || values?.formation !== "temporal-tia"
      || values["stem-shape"] !== "" || values.subject !== "3sg" || values.tense !== "present"
      || !["spend one day in a place", "be one day old"].includes(reading)) return null;
  }
  const engine = runtime.classicalPortableMake;
  if (!engine) return null;
  const make = (operationId, ...args) => engine.make({operationId, args})?.canonicalResult;
  const one = make("grammar:nominal-construction", cardinal);
  const dayNoun = makeLegacyOrdinary(runtime, ordinary);
  if (!one || !dayNoun) return null;
  const source = make("grammar:nominal-construction", {
    constructionKind: "numeral-day-compound-nnc",
    source: {
      embedConstituent: {kind: "cardinal-numeral-nnc", resultFrame: one},
      matrixConstituent: {kind: "ordinary-nnc", resultFrame: dayNoun},
    },
  });
  if (!source || source.operationFrame.exactNumeralResult !== one || source.operationFrame.exactDayResult !== dayNoun) return null;
  const results = [one, dayNoun, source];
  if (!temporal) return {result: source, results};
  if (source.operationFrame.compoundFamily !== "one-day") return null;
  const result = make("vnc:denominal", {canonicalNncResult: source, operationId: "temporal-tia",
    subject: "3sg", mood: "indicative", tense: "present", semanticReading: reading});
  return result?.canonicalNncResult === source && result.operationFrame.semanticReading === reading
    ? {result, results: [...results, result]} : null;
}

function orderedSourceObjects(request) {
  if (request?.sourceValence !== "multiple-object" || request.derivationType !== "direct"
      || request.voice !== "active" || ![2, 3].includes(request.sourceObjectRequests?.length)) return null;
  return request.sourceObjectRequests.map(object => {
    const participant = object.participantFrame;
    return [object.objectId, object.objectKind, object.objectPerson, object.governor, object.derivationalLevel,
      participant ? [participant.person, participant.animacy, participant.humanness,
        participant.number, participant.referenceId] : [],
      object.silentSpecificObject === true, object.shuntlineReflexivePosition || "",
      object.shuntlineReflexiveBoundaryVariant || "", object.mainlineLinearPriority === true];
  });
}

function readOrderedSourceObjects(rows) {
  if (!Array.isArray(rows) || ![2, 3].includes(rows.length)) return null;
  const objects = [];
  for (const row of rows) {
    if (!Array.isArray(row) || row.length !== 10) return null;
    const [objectId, objectKind, objectPerson, governor, derivationalLevel, participant,
      silentSpecificObject, shuntlineReflexivePosition, shuntlineReflexiveBoundaryVariant, mainlineLinearPriority] = row;
    if (![objectId, objectKind, objectPerson, governor, shuntlineReflexivePosition,
      shuntlineReflexiveBoundaryVariant].every(value => typeof value === "string")
      || !Number.isSafeInteger(derivationalLevel) || derivationalLevel < 1
      || typeof silentSpecificObject !== "boolean" || typeof mainlineLinearPriority !== "boolean"
      || !Array.isArray(participant) || ![0, 5].includes(participant.length)
      || !participant.every(value => typeof value === "string")) return null;
    const [person, animacy, humanness, number, referenceId] = participant;
    objects.push({objectId, objectKind, objectPerson, governor, derivationalLevel,
      ...(participant.length ? {person, animacy, humanness, number, referenceId} : {}),
      ...(silentSpecificObject ? {silentSpecificObject} : {}),
      ...(shuntlineReflexivePosition ? {shuntlineReflexivePosition} : {}),
      ...(shuntlineReflexiveBoundaryVariant ? {shuntlineReflexiveBoundaryVariant} : {}),
      ...(mainlineLinearPriority ? {mainlineLinearPriority} : {})});
  }
  return objects;
}

function makeLegacyNonactivePatient(runtime, values, patient) {
  if (Object.keys(values).length !== 9 || values["source-valence"] !== "intransitive"
    || values["object-kind"] !== "" || values["introductory-particle"] !== ""
    || !Array.isArray(patient) || patient.length !== 4
    || !patient.every(value => typeof value === "string" && value)) return null;
  const [subject, subjectAnimacy, subjectHumanness, patientReferenceId] = patient;
  const source = runtime.resolveClassicalNahuatlNonactiveCarrierSourceFrame({
    enteredStem: values["source-stem"], valence: "intransitive",
  });
  if (!runtime.isClassicalNahuatlNonactiveCarrierSourceFrame(source)) return null;
  const navigator = runtime.getClassicalGrammarApplicationCapabilityNavigator(source);
  const binding = runtime.issueClassicalGrammarTypedSourceOperationBindingFrame(navigator, "vnc:application", {
    subject, subjectAnimacy, subjectHumanness, patientReferenceId,
    requestedVoice: "passive", requestedDerivation: "direct", mood: values.mood, tense: values.tense,
  });
  if (binding?.bindingStatus !== "ready") return null;
  const result = runtime.classicalPortableMake.make({typedBinding: binding})?.canonicalResult;
  const finite = result?.resultFrame?.selectedMachineryFrame;
  const participant = finite?.subjectParticipantFrame;
  const normalized = result?.normalizedRequest;
  return result?.canonicalNonactiveStemRecord === source && finite?.canonicalNonactiveStemRecord === source
    && runtime.isClassicalNahuatlNonactiveCarrierFiniteFrame(finite)
    && participant?.category === subject && participant.animacy === subjectAnimacy
    && participant.humanness === subjectHumanness && participant.referenceId === patientReferenceId
    && normalized.sourceStem === values["source-stem"] && normalized.verbClass === values["verb-class"]
    && normalized.subject === values.subject && normalized.mood === values.mood && normalized.tense === values.tense
    ? result : null;
}

function legacyVerbalSentenceOptions(sentence, applicationRef) {
  if (sentence.operationId !== "vnc:sentence-result" || sentence.inputRefs.length !== 1
    || sentence.inputRefs[0] !== applicationRef || sentence.slots.length) return null;
  if (!sentence.choices.length) return {};
  const markers = ["antecessive", "negative", "introductory-particle", "explicit-command"];
  const coordinates = choicesFor(sentence, ["punctuation-mode",
    ...sentence.choices.map(choice => choice.choiceId).filter(id => markers.includes(id))]);
  const punctuationMode = coordinates?.["punctuation-mode"];
  const particle = coordinates?.["introductory-particle"];
  const command = coordinates?.["explicit-command"];
  if (!["statement", "question"].includes(punctuationMode)
    || (particle !== undefined && (!["mā", "tlā"].includes(particle)
      || coordinates.negative || coordinates.antecessive || punctuationMode !== "statement"))
    || (command !== undefined && (command !== true || coordinates.negative || punctuationMode !== "statement"))
    || (Object.hasOwn(coordinates, "negative") && (coordinates.negative !== true || punctuationMode === "question"))
    || (Object.hasOwn(coordinates, "antecessive") && coordinates.antecessive !== true)) return null;
  return {punctuationMode,
    ...(coordinates.antecessive ? {antecessive: true} : {}),
    ...(coordinates.negative ? {negative: true, sentenceType: "negative-assertion"} : {}),
    ...(punctuationMode === "question" ? {sentenceType: "question"} : {}),
    ...(particle ? {introductoryParticle: particle} : {}),
    ...(command ? {sentenceType: "command-sentence"} : {})};
}

function restoreLegacyVerbalSentence(engine, application, sentenceOptions, results) {
  const result = engine.make({operationId: "vnc:sentence-result",
    args: Object.keys(sentenceOptions).length ? [application, sentenceOptions] : [application]})?.canonicalResult;
  if (result?.vncApplicationFrame !== application && result?.canonicalResultFrame !== application) return null;
  if (Object.keys(sentenceOptions).length) {
    const surface = result.sentenceSurfaceFrame;
    const stack = (sentenceOptions.negative ? "ah#" : "") + (sentenceOptions.antecessive ? "ō#" : "");
    if (surface?.punctuationMode !== sentenceOptions.punctuationMode
      || surface.sentencePrefixalStack?.join("") !== stack
      || (surface.sentenceType === "command-sentence") !== (sentenceOptions.sentenceType === "command-sentence")
      || (sentenceOptions.introductoryParticle && surface.introductoryParticle !== sentenceOptions.introductoryParticle)) return null;
  }
  return {result, results: [...results, result]};
}

function replayLegacyVerbalContinuation(runtime, blueprint) {
  const {nodes, root} = blueprint;
  const terminal = nodes[root];
  const sentence = terminal.operationId === "vnc:sentence-result" ? terminal : null;
  const applicationRef = sentence ? sentence.inputRefs[0] : root;
  const sentenceOptions = sentence ? legacyVerbalSentenceOptions(sentence, applicationRef) : null;
  if (sentence && !sentenceOptions) return null;
  const verb = nodes[applicationRef];
  if (verb.operationId !== "vnc:application" || verb.inputRefs.length !== 1 || verb.slots.length !== 1
    || verb.slots[0].roleId !== "parent") return null;
  const derivation = verb.choices.find(choice => ["applicative", "causative", "passive-causative", "causative-passive"].includes(choice.choiceId))?.choiceId;
  if (!derivation) return null;
  const passiveCausative = derivation === "passive-causative";
  const causativePassive = derivation === "causative-passive";
  const fields = ["source-stem", "verb-class", "source-valence", "object-kind",
    "subject", "mood", "tense", "introductory-particle", derivation,
    ...(passiveCausative ? ["retained-passive-parent"] : [])];
  const values = choicesFor(verb, [...fields,
    ...verb.choices.filter(choice => choice.choiceId === "object-person").map(choice => choice.choiceId)]);
  const option = values?.[derivation];
  const causative = derivation === "causative";
  const source = nodes[verb.inputRefs[0]];
  const parentRef = verb.slots[0].nodeRef;
  if (!Array.isArray(option) || option.length !== (passiveCausative ? 4 : 3) || !option.every(value => typeof value === "string")
    || !option[0] || !option[1] || values["introductory-particle"] !== ""
    || (passiveCausative && (!option[2] || !["silent", "sounded"].includes(option[3])
      || values["retained-passive-parent"] !== true))
    || (causativePassive && (!option[2] || values["source-valence"] !== "specific-projective"))
    || (causative && (values["source-valence"] !== "projective-human"
      || values["object-kind"] !== "nonspecific-human" || !["specific-projective", "reflexive"].includes(option[2])))
    || source.constructorId !== "vnc:whole-stem" || source.arguments.length !== 3
    || !source.arguments.every((value, index) => value === values[fields[index]])) return null;
  const parentAddress = encodeClassicalConstructionNumber(getClassicalConstructionSubgraph(blueprint, parentRef));
  const parentLink = replayLegacyDirectVerbalLink(runtime, parentAddress);
  if (!parentLink) return null;
  const parent = parentLink.result;
  if (passiveCausative && (parent.resultFrame?.selectedVoice !== "passive"
    || parent.resultFrame.selectedNonactiveOptionId !== option[1])) return null;
  const derivationType = passiveCausative || causativePassive ? "causative" : derivation;
  const derivationOptionId = passiveCausative ? option[2] : causative || causativePassive ? option[1] : option[0];
  const voice = causativePassive ? "passive" : "active";
  const binding = runtime.issueClassicalNahuatlVncContinuationBindingFrame("vnc:application", parent, {
    requestedDerivation: derivationType, requestedVoice: voice, derivationOptionId,
    ...(passiveCausative ? {causativeSpecificShuntlineRealization: option[3]}
      : causativePassive ? {causativeObjectKind: "specific-projective", nonactiveOptionId: option[2]}
      : causative ? {causativeObjectKind: option[2]} : {
      applicativeObjectKind: option[1], applicativeObjectPerson: option[2],
    }),
    subject: values.subject, mood: values.mood, tense: values.tense,
  });
  if (binding?.bindingStatus !== "ready") return null;
  const engine = runtime.classicalPortableMake;
  const application = engine.make({operationId: "vnc:application", args: binding.executionArgs})?.canonicalResult;
  const normalized = application?.normalizedRequest;
  const parents = application && engine.requestFor(application)?.dependencies;
  const added = application?.resultFrame?.derivationOperationFrame?.targetObjectRequests?.at(-1);
  if (!normalized || normalized.derivationType !== derivationType || normalized.voice !== voice
    || parents?.length !== 1 || parents[0] !== parent
    || application.controlFrame?.selectedDerivationOptionId !== derivationOptionId
    || (passiveCausative ? normalized.sourceVoice !== "passive"
      || normalized.sourceSubject !== option[0] || normalized.sourceNonactiveOptionId !== option[1]
      || normalized.causativeSpecificShuntlineRealization !== option[3]
      : causativePassive ? normalized.sourceVoice !== "active" || normalized.sourceSubject !== option[0]
      || normalized.sourceObjectRequests?.length !== 1 || application.controlFrame?.selectedNonactiveOptionId !== option[2]
      : causative ? normalized.sourceSubject !== option[0] || normalized.sourceVoice !== "active"
      || application.controlFrame?.selectedCausativeObjectKind !== option[2]
      : added?.governor !== "applicative" || added.objectKind !== option[1] || (added.objectPerson || "") !== option[2])
    || ![["sourceStem", "source-stem"], ["verbClass", "verb-class"], ["sourceValence", "source-valence"],
      ["objectKind", "object-kind"], ["subject", "subject"], ["mood", "mood"], ["tense", "tense"]]
      .every(([key, field]) => normalized[key] === values[field])
    || (Object.hasOwn(values, "object-person") && normalized.objectPerson !== values["object-person"])) return null;
  const results = [...parentLink.results, application];
  return sentenceOptions ? restoreLegacyVerbalSentence(engine, application, sentenceOptions, results)
    : {result: application, results};
}

function replayLegacyOrderedVoice(runtime, blueprint, applicationRef, sentenceOptions) {
  const node = blueprint.nodes[applicationRef];
  if (node.inputRefs.length !== 1 || node.slots.length) return null;
  const operations = choicesFor(node, ["voice-operations"])?.["voice-operations"];
  if (!Array.isArray(operations) || !operations.length
    || !operations.every(operation => typeof operation === "string" && operation)) return null;
  const parentAddress = encodeClassicalConstructionNumber(
    getClassicalConstructionSubgraph(blueprint, node.inputRefs[0]),
  );
  const parentLink = replayLegacyDirectVerbalLink(runtime, parentAddress);
  const parent = parentLink?.result;
  if (runtime.isClassicalNahuatlVncApplicationFrame?.(parent) !== true) return null;
  const engine = runtime.classicalPortableMake;
  const application = engine.make({operationId: node.operationId, args: [parent, {operations}]})?.canonicalResult;
  if (runtime.isClassicalNahuatlOrderedVoiceVncApplicationFrame?.(application) !== true
    || application.baseApplicationFrame !== parent || application.operations.length !== operations.length
    || !operations.every((operation, index) => application.operations[index] === operation)) return null;
  const results = [...parentLink.results, application];
  return sentenceOptions ? restoreLegacyVerbalSentence(engine, application, sentenceOptions, results)
    : {result: application, results};
}

export function replayLegacyDirectVerbalLink(runtime, address) {
  if (typeof address !== "string" || address.length > 4096) return null;
  const decoded = decodeClassicalConstructionNumber(address);
  if (decoded.status !== "decoded") return null;
  const {nodes, root} = decoded.blueprint;
  const terminal = nodes[root];
  const sentenceTerminal = terminal.operationId === "vnc:sentence-result" ? terminal : null;
  const applicationRef = sentenceTerminal ? terminal.inputRefs[0] : root;
  if (nodes[applicationRef]?.operationId === "vnc:ordered-voice-application") {
    const sentenceOptions = sentenceTerminal ? legacyVerbalSentenceOptions(sentenceTerminal, applicationRef) : null;
    if (sentenceTerminal && !sentenceOptions) return null;
    return replayLegacyOrderedVoice(runtime, decoded.blueprint, applicationRef, sentenceOptions);
  }
  if (![1, 2].includes(root) || nodes.length !== root + 1 || nodes.some(node => node.slots?.length)) {
    return replayLegacyVerbalContinuation(runtime, decoded.blueprint);
  }
  const [source, finite, sentence] = nodes;
  if (source.constructorId !== "vnc:whole-stem" || source.arguments.length !== 3
    || finite.operationId !== "vnc:application" || finite.inputRefs.join() !== "0" || finite.slots.length) return null;
  const required = ["source-stem", "verb-class", "source-valence", "object-kind",
    "subject", "mood", "tense", "introductory-particle"];
  const optional = new Map([["object-person", "objectPerson"], ["source-initial-i", "sourceInitialISelection"],
    ["object-interpretation", "objectInterpretation"], ["source-lexeme", "sourceLexemeId"]]);
  const finiteMarkers = new Map([["directional-prefix", "directionalPrefix"],
    ["admonitive-plural-ending", "admonitivePluralEnding"]]);
  const values = choicesFor(finite, [...required,
    ...finite.choices.map(choice => choice.choiceId).filter(id => optional.has(id) || finiteMarkers.has(id) || ["finite-impersonal", "finite-passive", "causative", "passive-causative", "causative-passive", "subject-animacy", "subject-humanness", "ordered-source-objects", "nonactive-patient"].includes(id))]);
  if (!values || !Object.entries(values).every(([id, value]) => ["finite-passive", "causative", "passive-causative", "causative-passive", "ordered-source-objects", "nonactive-patient"].includes(id) || typeof value === "string")
    || !["", "mā", "tlā"].includes(values["introductory-particle"])
    || (Object.hasOwn(values, "directional-prefix") && !["on", "huāl"].includes(values["directional-prefix"]))
    || (Object.hasOwn(values, "admonitive-plural-ending") && values["admonitive-plural-ending"] !== "ih")
    || (Object.hasOwn(values, "object-interpretation") && values["object-interpretation"] !== "reciprocal")
    || (Object.hasOwn(values, "source-lexeme") && (values["source-stem"] !== "pach-i-hui"
      || !["cn-vnc-pachihui-satiated", "cn-vnc-pachihui-pressed-down"].includes(values["source-lexeme"])))
    || !source.arguments.every((value, index) => value === values[required[index]])) return null;
  const animacy = values["subject-animacy"];
  const humanness = values["subject-humanness"];
  const classIndependent = values["verb-class"] === "";
  const commonSubject = !classIndependent && animacy === "nonanimate" && humanness === "nonhuman"
    && values.subject === "3common" && values["source-valence"] === "intransitive";
  if (!classIndependent && (animacy !== undefined || humanness !== undefined) && !commonSubject) return null;
  const impersonal = values["finite-impersonal"];
  if (impersonal !== undefined && (impersonal !== "tla-impersonal"
    || values["source-valence"] !== "intransitive")) return null;
  const passive = values["finite-passive"];
  if (passive !== undefined && (impersonal || values["source-valence"] !== "specific-projective"
    || !Array.isArray(passive) || passive.length !== 2
    || !passive.every(value => typeof value === "string" && value))) return null;
  const causative = values.causative;
  if (causative !== undefined && (impersonal || passive
    || !["intransitive", "specific-projective"].includes(values["source-valence"])
    || !Array.isArray(causative) || causative.length !== 3
    || !causative.every(value => typeof value === "string" && value)
    || !["specific-projective", "reflexive"].includes(causative[2]))) return null;
  const passiveCausative = values["passive-causative"];
  if (passiveCausative !== undefined && (impersonal || passive || causative
    || values["source-valence"] !== "specific-projective"
    || !Array.isArray(passiveCausative) || passiveCausative.length !== 4
    || !passiveCausative.every(value => typeof value === "string" && value)
    || !["silent", "sounded"].includes(passiveCausative[3]))) return null;
  const causativePassive = values["causative-passive"];
  if (causativePassive !== undefined && (impersonal || passive || causative || passiveCausative
    || values["source-valence"] !== "specific-projective"
    || !Array.isArray(causativePassive) || causativePassive.length !== 3
    || !causativePassive.every(value => typeof value === "string" && value))) return null;
  const objectRows = values["ordered-source-objects"];
  const sourceObjects = readOrderedSourceObjects(objectRows);
  if (values["source-valence"] === "multiple-object" ? !sourceObjects : objectRows !== undefined) return null;
  const sentenceOptions = sentence ? legacyVerbalSentenceOptions(sentence, 1) : null;
  if (sentence && !sentenceOptions) return null;
  const [sourceStem, verbClass, sourceValence] = source.arguments;
  const {subject, mood, tense} = values;
  const finiteSentenceOptions = Object.fromEntries([...finiteMarkers, ["introductory-particle", "introductoryParticle"]]
    .filter(([id]) => values[id]).map(([id, property]) => [property, values[id]]));
  const engine = runtime.classicalPortableMake;
  if (!engine) return null;
  const patient = values["nonactive-patient"];
  const application = patient !== undefined ? makeLegacyNonactivePatient(runtime, values, patient)
    : classIndependent ? makeLegacyImperfective(runtime, source, finite) : engine.make({operationId: "vnc:application", args: [{
    sourceStem, verbClass, sourceValence, objectKind: values["object-kind"], subject, mood, tense,
    ...(sourceObjects ? {sourceObjectRequests: sourceObjects} : {}),
    ...(commonSubject ? {sourceSubject: "3common", sourceSubjectAnimacy: animacy,
      sourceSubjectHumanness: humanness, sourceSubjectNumber: "common"} : {}),
    ...(impersonal ? {requestedVoice: "impersonal", nonactiveOptionId: impersonal} : {}),
    ...(passive ? {requestedVoice: "passive", sourceSubject: passive[0], nonactiveOptionId: passive[1]} : {}),
    ...(passiveCausative ? {requestedDerivation: "causative", sourceVoice: "passive",
      sourceSubject: passiveCausative[0], sourceNonactiveOptionId: passiveCausative[1],
      derivationOptionId: passiveCausative[2], causativeSpecificShuntlineRealization: passiveCausative[3]} : {}),
    // This legacy coordinate records the passive option for a specific causee.
    ...(causativePassive ? {requestedDerivation: "causative", requestedVoice: "passive",
      sourceSubject: causativePassive[0], derivationOptionId: causativePassive[1],
      causativeObjectKind: "specific-projective", nonactiveOptionId: causativePassive[2]} : {}),
    ...(causative ? {requestedDerivation: "causative", sourceSubject: causative[0],
      derivationOptionId: causative[1], causativeObjectKind: causative[2]} : {}),
    ...(Object.keys(finiteSentenceOptions).length ? {sentenceOptions: finiteSentenceOptions} : {}),
    ...Object.fromEntries([...optional].filter(([id]) => Object.hasOwn(values, id))
      .map(([id, property]) => [property, values[id]])),
  }]})?.canonicalResult;
  const normalized = application?.normalizedRequest;
  if (!normalized) return null;
  // Old direct finite links omit a voice choice for inherently impersonal stems.
  const inherentImpersonal = !impersonal && !passive && !causative && !passiveCausative && !causativePassive
    && application.resultFrame?.selectedVoiceOperation === "inherent-impersonal"
    && application.resultFrame.selectedMachineryFrame?.inherentImpersonalRecord?.authorizationStatus === "authorized";
  if (!classIndependent && patient === undefined && (normalized.derivationType !== (causative || passiveCausative || causativePassive ? "causative" : "direct")
    || normalized.voice !== (impersonal || inherentImpersonal ? "impersonal" : passive || causativePassive ? "passive" : "active")
    || (commonSubject && (normalized.sourceSubjectFrame?.category !== "3common"
      || normalized.sourceSubjectFrame.animacy !== animacy || normalized.sourceSubjectFrame.humanness !== humanness
      || normalized.sourceSubjectFrame.number !== "common"))
    || (impersonal && (normalized.nonactiveOptionId !== impersonal
      || application.resultFrame?.selectedVoiceOperation !== impersonal))
    || (passive && (normalized.sourceVoice !== "active" || normalized.sourceObjectRequests?.length !== 1
      || normalized.sourceSubject !== passive[0] || normalized.nonactiveOptionId !== passive[1]))
    || (causative && (normalized.sourceVoice !== "active" || normalized.sourceSubject !== causative[0]
      || application.controlFrame?.selectedDerivationOptionId !== causative[1]
      || application.controlFrame?.selectedCausativeObjectKind !== causative[2]
      || (normalized.sourceValence === "specific-projective" && (normalized.objectKind !== "specific-projective"
        || normalized.sourceObjectRequests?.length !== 1
        || normalized.sourceObjectRequests[0].objectId !== "source-object-1"
        || normalized.sourceObjectRequests[0].objectPerson !== normalized.objectPerson))))
    || (passiveCausative && (normalized.sourceVoice !== "passive" || normalized.sourceObjectRequests?.length !== 1
      || normalized.sourceSubject !== passiveCausative[0] || normalized.sourceNonactiveOptionId !== passiveCausative[1]
      || application.controlFrame?.selectedDerivationOptionId !== passiveCausative[2]
      || application.resultFrame?.derivationOperationFrame?.participantTransformFrame?.causativeSpecificShuntlineRealization !== passiveCausative[3]))
    || (causativePassive && (normalized.sourceVoice !== "active" || normalized.sourceObjectRequests?.length !== 1
      || normalized.sourceSubject !== causativePassive[0]
      || application.controlFrame?.selectedDerivationOptionId !== causativePassive[1]
      || application.controlFrame?.selectedNonactiveOptionId !== causativePassive[2]))
    || (sourceObjects && JSON.stringify(orderedSourceObjects(normalized)) !== JSON.stringify(objectRows))
    || (normalized.sentenceOptions?.introductoryParticle || "") !== values["introductory-particle"]
    || !Object.entries(finiteSentenceOptions).every(([key, value]) => normalized.sentenceOptions?.[key] === value)
    || ![["sourceStem", sourceStem], ["verbClass", verbClass], ["sourceValence", sourceValence],
    ["objectKind", values["object-kind"]], ["subject", subject], ["mood", mood], ["tense", tense],
    ...[...optional].filter(([id]) => Object.hasOwn(values, id)).map(([id, property]) => [property, values[id]]),
  ].every(([key, value]) => normalized[key] === value))) return null;
  return sentenceOptions ? restoreLegacyVerbalSentence(engine, application, sentenceOptions, [application])
    : {result: application, results: [application]};
}

function replayLegacyPassivePatientive(runtime, source, nominal) {
  if (source.arguments?.length !== 3) return null;
  const [sourceStem, verbClass, nonactiveOptionId] = source.arguments;
  const fields = choicesFor(nominal, ["subjectless-passive-core"])?.["subjectless-passive-core"];
  if (![sourceStem, nonactiveOptionId].every(value => typeof value === "string" && value)
    || !["A", "B", "C", "D"].includes(verbClass) || !Array.isArray(fields)
    || ![1, 2].includes(fields.length) || !fields.every(value => typeof value === "string" && value)) return null;
  const [possessor, subject = "3common"] = fields;
  if (!["3common", "3sg"].includes(subject)) return null;
  const core = runtime.buildClassicalNahuatlPatientiveCoreSourceFrame?.({
    sourceStem, verbClass, nonactiveOptionId, sourceStage: "nonactive-core", sourceVoice: "passive",
    sourceValence: "single-object", sourceObjectPattern: "nonspecific-human",
  });
  if (runtime.isClassicalNahuatlPatientiveCoreSourceFrame?.(core) !== true
    || core.canonicalNonactiveStemRecord?.selectedOptionId !== nonactiveOptionId) return null;
  const result = runtime.classicalPortableMake?.make({operationId: "nnc:deverbal-construction", args: [{
    constructionKind: "patientive", patientiveSourceFamily: "passive-core",
    canonicalPatientiveCoreSourceFrame: core, subject, state: "possessive", possessor, animacy: "nonanimate",
  }]})?.canonicalResult;
  if (runtime.isClassicalNahuatlDeverbalNncGrammarFrame?.(result) !== true
    || result.sourceFrame?.patientiveCoreSourceFrame !== core
    || result.operationFrame?.patientiveSourceFamily !== "passive-core"
    || result.canonicalResult?.subject !== subject || result.canonicalResult.state !== "possessive"
    || result.canonicalResult.possessor !== possessor) return null;
  return {result, results: [result]};
}

function replayLegacyActivePatientive(runtime, source, nominal) {
  if (source.arguments?.length !== 5 || !source.arguments.every(value => typeof value === "string" && value)) return null;
  const [sourceStem, verbClass, sourceStage, sourceValence, sourceObjectPattern] = source.arguments;
  const fields = choicesFor(nominal, ["active-core-patientive"])?.["active-core-patientive"];
  if (!["perfective-core", "imperfective-core"].includes(sourceStage)
    || !["A", "B", "C", "D"].includes(verbClass)
    || !Array.isArray(fields) || fields.length !== 6 || !fields.every(value => typeof value === "string")) return null;
  const [patientiveAnalogy, subject, animacy, humanness, patientiveNounSourceClass, numberConnector] = fields;
  if (!patientiveAnalogy || !subject || !animacy || !humanness) return null;
  const core = runtime.buildClassicalNahuatlPatientiveCoreSourceFrame?.({
    sourceStem, verbClass, sourceStage, sourceVoice: "active", sourceValence, sourceObjectPattern,
  });
  if (runtime.isClassicalNahuatlPatientiveCoreSourceFrame?.(core) !== true
    || core.activeSourceStem !== sourceStem || core.verbClass !== verbClass || core.sourceStage !== sourceStage
    || core.activeSourceValence !== sourceValence || core.activeSourceObjectPattern !== sourceObjectPattern
    || core.finiteSubjectAsserted || core.canonicalVncResult || core.sourceIsCompound) return null;
  const result = runtime.classicalPortableMake?.make({operationId: "nnc:deverbal-construction", args: [{
    constructionKind: "patientive", canonicalPatientiveCoreSourceFrame: core,
    patientiveSourceFamily: sourceStage.replace("-core", "-active-core"), patientiveAnalogy,
    subject, state: "absolutive", animacy: animacy === "unspecified" ? "animate" : animacy, humanness,
    ...(patientiveNounSourceClass ? {patientiveNounSourceClass} : {}),
    ...(numberConnector ? {numberConnector} : {}),
  }]})?.canonicalResult;
  if (runtime.isClassicalNahuatlDeverbalNncGrammarFrame?.(result) !== true) return null;
  const operation = result.operationFrame;
  const output = result.canonicalResult;
  const slots = output?.nncSlotFrame?.slots;
  const participant = slots?.subject?.participantFrame;
  const analysis = operation.perfectivePatientiveFrame || operation.imperfectivePatientiveFrame;
  const connector = output?.subject?.endsWith("pl")
    ? [slots?.number?.num1, slots?.number?.num2].join("").replaceAll("-", "") : "";
  if (result.sourceFrame?.patientiveCoreSourceFrame !== core || operation.patientiveStemFormation !== "plain"
    || analysis?.selectedAnalogy !== patientiveAnalogy || output?.subject !== subject || output.state !== "absolutive"
    || participant?.animacy !== animacy || participant.humanness !== humanness || connector !== numberConnector
    || (operation.patientiveNounClassAnalysis?.sourceClass || "") !== patientiveNounSourceClass) return null;
  return {result, results: [result]};
}

function replayLegacyIncorporatedPatientive(runtime, blueprint) {
  const terminal = blueprint.nodes[blueprint.root];
  if (terminal.operationId !== "nnc:deverbal-construction" || terminal.inputRefs.join() !== "1"
    || terminal.slots.length) return null;
  const fields = choicesFor(terminal, ["incorporated-patientive"])?.["incorporated-patientive"];
  if (!Array.isArray(fields) || fields.length !== 3
    || !fields.every(value => typeof value === "string" && value)) return null;
  const [subject, mood, tense] = fields;
  const parentAddress = encodeClassicalConstructionNumber(getClassicalConstructionSubgraph(blueprint, 1));
  const parent = replayLegacyDeverbalCoreLink(runtime, parentAddress)?.result;
  if (!parent) return null;
  const engine = runtime.classicalPortableMake;
  const result = engine.make({operationId: "nnc:deverbal-construction", args: [{
    constructionKind: "patientive-embed-continuation", canonicalPatientiveNncGrammarFrame: parent,
    compoundTargetKind: "vnc", relation: "object", subject, mood, tense, voice: "active",
    source: {matrixStem: "tēm-o-ā", matrixVerbClass: "C", matrixValence: "single-object",
      matrixSemanticFamily: "patientive-incorporated-object-matrix"},
  }]})?.canonicalResult;
  if (runtime.isClassicalNahuatlDeverbalNncGrammarFrame?.(result) !== true) return null;
  const compound = result.operationFrame.patientiveEmbedCompoundFrame;
  const transfer = compound?.patientiveIncorporatedObjectFrame;
  const finite = result.canonicalResult?.canonicalResult?.normalizedRequest;
  const parents = engine.requestFor(result)?.dependencies;
  if (compound?.canonicalPatientiveNncGrammarFrame !== parent || compound.selectedRelation !== "object"
    || transfer?.canonicalPatientiveNncResult !== parent.canonicalResult
    || !transfer.externalPossessorObjectOutsideVerbstem
    || finite?.subject !== subject || finite.mood !== mood || finite.tense !== tense || finite.voice !== "active"
    || parents?.length !== 1 || parents[0] !== parent) return null;
  return {result, results: [parent, result]};
}

export function replayLegacyDeverbalCoreLink(runtime, address) {
  if (typeof address !== "string" || address.length > 4096) return null;
  const decoded = decodeClassicalConstructionNumber(address);
  if (decoded.status !== "decoded") return null;
  const {nodes, root} = decoded.blueprint;
  if (root === 2 && nodes.length === 3 && nodes[0].constructorId === "vnc:subjectless-passive-core") {
    return replayLegacyIncorporatedPatientive(runtime, decoded.blueprint);
  }
  if (root === 2 && nodes.length === 3 && nodes[0].constructorId === "vnc:action-future-core") {
    const terminal = nodes[root];
    if (terminal.operationId !== "nnc:deverbal-construction" || terminal.inputRefs.join() !== "1"
      || terminal.slots.length) return null;
    const fields = choicesFor(terminal, ["action-object-matrix"])?.["action-object-matrix"];
    if (!Array.isArray(fields) || fields.length !== 6
      || !fields.every(value => typeof value === "string" && value)) return null;
    const [matrixStem, matrixVerbClass, matrixValence, subject, mood, tense] = fields;
    const parentAddress = encodeClassicalConstructionNumber(getClassicalConstructionSubgraph(decoded.blueprint, 1));
    const parent = replayLegacyDeverbalCoreLink(runtime, parentAddress)?.result;
    if (!parent) return null;
    const engine = runtime.classicalPortableMake;
    const result = engine.make({operationId: "nnc:deverbal-construction", args: [{
      constructionKind: "verbal-continuation", canonicalNncResult: parent, relation: "object",
      source: {matrixStem, matrixVerbClass, matrixValence}, subject, mood, tense, voice: "active",
    }]})?.canonicalResult;
    if (runtime.isClassicalNahuatlDeverbalNncGrammarFrame?.(result) !== true) return null;
    const operation = result.operationFrame.actionNncContinuationFrame;
    const matrix = result.canonicalResult?.operationFrame;
    const finite = result.canonicalResult?.canonicalResult?.normalizedRequest;
    const parents = engine.requestFor(result)?.dependencies;
    if (operation?.canonicalActionNncResult !== parent || !operation.exactActionNncResultIdentityPreserved
      || operation.selectedSemanticRelation !== "object" || operation.selectedMatrix !== matrixStem
      || operation.sourceState !== "absolutive" || matrix?.sourceMatrixValence !== matrixValence
      || matrix.sourceMatrixSubject !== subject || matrix.selectedVoice !== "active"
      || finite?.verbClass !== matrixVerbClass || finite.mood !== mood || finite.tense !== tense
      || parents?.length !== 1 || parents[0] !== parent) return null;
    return {result, results: [parent, result]};
  }
  if (root !== 1 || nodes.length !== 2) return null;
  const [source, nominal] = nodes;
  if (nominal.operationId !== "nnc:deverbal-construction" || nominal.inputRefs.join() !== "0"
    || nominal.slots.length) return null;
  if (source.constructorId === "vnc:subjectless-passive-core") {
    return replayLegacyPassivePatientive(runtime, source, nominal);
  }
  if (source.constructorId === "vnc:subjectless-active-core") {
    return replayLegacyActivePatientive(runtime, source, nominal);
  }
  if (source.arguments?.length !== 2) return null;
  const [sourceStem, verbClass] = source.arguments;
  if (typeof sourceStem !== "string" || !sourceStem || !["A", "B", "C", "D"].includes(verbClass)) return null;
  const stock = source.constructorId === "vnc:patientive-root-stock";
  if (!stock && source.constructorId !== "vnc:action-future-core") return null;
  const coordinate = stock ? "root-stock-patientive" : "future-core-action";
  const value = choicesFor(nominal, [coordinate])?.[coordinate];
  if (stock ? !["3common", "3sg"].includes(value) : typeof value !== "string" || !value) return null;
  const sourceRequest = {sourceStem, verbClass, sourceVoice: "active",
    sourceValence: "intransitive", sourceObjectPattern: "none"};
  const request = stock ? {
    constructionKind: "patientive", patientiveSourceFamily: "root-or-stock", rootStockAllomorph: "zero",
    source: {...sourceRequest, sourceStage: "root-or-stock", sourceSubject: "3sg"}, subject: value,
  } : {
    constructionKind: "deverbal-action", actionKind: "active-action", actionSuffix: "liz",
    source: {...sourceRequest, sourceStage: "future-core"}, actionStemVariant: value, subject: "3common",
  };
  const result = runtime.classicalPortableMake?.make({
    operationId: "nnc:deverbal-construction", args: [{...request, state: "absolutive", animacy: "nonanimate"}],
  })?.canonicalResult;
  if (runtime.isClassicalNahuatlDeverbalNncGrammarFrame?.(result) !== true
    || result.sourceFrame?.sourceStem !== sourceStem || result.sourceFrame.verbClass !== verbClass
    || result.canonicalResult?.subject !== request.subject || result.canonicalResult.state !== "absolutive") return null;
  const operation = result.operationFrame;
  if (stock ? operation?.rootStockKind !== "ihui-ahui-root" || operation.rootStockAllomorph !== "zero"
    || operation.nounClass !== "tli" : operation?.actionKind !== "active-action" || operation.actionSuffix !== "liz"
    || operation.stemRule !== value || !operation.actionStemVariantOptions?.includes(value)) return null;
  return {result, results: [result]};
}

export function replayLegacyDenominalLink(runtime, address) {
  if (typeof address !== "string" || address.length > 4096) return null;
  const decoded = decodeClassicalConstructionNumber(address);
  if (decoded.status !== "decoded") return null;
  const {nodes, root} = decoded.blueprint;
  const newer = replayLegacyNumeralDayLink(runtime, decoded.blueprint)
    ?? replayLegacyCompoundInceptive(runtime, decoded.blueprint);
  if (newer || !/^2[34]\//u.test(address)) return newer;
  if (![1, 2].includes(root) || nodes.length !== root + 1) return null;
  const [source, parent, child] = nodes;
  if (source.constructorId !== "nnc:whole-stem" || source.arguments.length !== 2
    || nodes.slice(1).some(node => node.operationId !== "vnc:denominal" || node.inputRefs.join() !== "0")
    || parent.slots.length || (child && (child.slots.length !== 1
      || child.slots[0].roleId !== "parent" || child.slots[0].nodeRef !== 1))) return null;
  const fields = ["formation", "stem-shape", "subject", "tense"];
  const base = choicesFor(parent, fields);
  const continuation = child ? choicesFor(child, fields) : null;
  if (!["inceptive-hui", "inceptive-hui-ya"].includes(base?.formation)
    || (child && (base.formation !== "inceptive-hui" || continuation?.formation !== "inceptive-hui-ya"
      || base["stem-shape"] !== continuation["stem-shape"]))
    || (continuation ? [base, continuation] : [base]).some(value =>
      !["plain", "short"].includes(value["stem-shape"]) || !["1sg", "3sg"].includes(value.subject)
      || !["present", "preterit"].includes(value.tense))) return null;
  const [stem, sourceClass] = source.arguments;
  if (typeof stem !== "string" || typeof sourceClass !== "string") return null;
  const noun = runtime.issueCanonicalNncSourceFrame({stem, sourceClass});
  const preparation = runtime.issueClassicalNahuatlDenominalVerbalStemPreparation(noun, {
    operationId: "inceptive-hui", stemShape: base["stem-shape"],
  });
  if (!runtime.isClassicalNahuatlDenominalVerbalStemPreparation(preparation)) return null;
  const make = request => runtime.classicalPortableMake?.make({
    operationId: "vnc:denominal", args: [{mood: "indicative", ...request}],
  })?.canonicalResult;
  const finite = make({canonicalNncSourceFrame: noun, verbalStemPreparationFrame: preparation,
    ...(base.formation === "inceptive-hui" ? {operationId: base.formation} : {
      operationPath: ["inceptive-hui", "inceptive-hui-ya"],
      classChoices: {"inceptive-hui": "B", "inceptive-hui-ya": "B"},
    }), subject: base.subject, tense: base.tense});
  if (finite?.operationFrame?.operationId !== base.formation) return null;
  if (!child) return {result: finite, results: [finite]};
  const result = make({exactFiniteDenominalParent: finite, sourceOperationFrame: finite.operationFrame,
    operationId: continuation.formation, subject: continuation.subject, tense: continuation.tense});
  return result?.exactFiniteDenominalParent === finite ? {result, results: [finite, result]} : null;
}

export function replayLegacyOpenTransitionLink(runtime, address) {
  if (typeof address !== "string" || address.length > 4096) return null;
  const decoded = decodeClassicalConstructionNumber(address);
  if (decoded.status !== "decoded" || decoded.blueprint.nodes.length !== 1) return null;
  const [node] = decoded.blueprint.nodes;
  if (node.operationId !== "phonology:open-transition" || node.inputRefs.length || node.slots.length) return null;
  const coordinates = new Map([
    ["stem-final-phoneme", "stemFinalPhoneme"],
    ["following-vowel", "followingVowel"],
    ["supportive-i", "stemInitialSupportiveI"],
    ["requested-spelling", "requestedSpelling"],
  ]);
  const options = {boundaryType: "compound-stem-boundary"};
  for (const {choiceId, value} of node.choices) {
    if (!coordinates.has(choiceId)
      || (choiceId === "supportive-i" ? value !== true : typeof value !== "string" || !value)) return null;
    options[coordinates.get(choiceId)] = value;
  }
  const result = runtime.classicalPortableMake?.make({
    operationId: "phonology:open-transition", args: [options],
  })?.canonicalResult;
  if (result?.authorizationStatus !== "authorized" || result.boundaryType !== options.boundaryType
    || [...coordinates.values()].some(property => (result[property] || undefined) !== options[property])) return null;
  return {result, results: [result]};
}

// This older portable format carries both a construction number and an exact
// request graph. Accept the link only when the two agree.
function replayLegacyLateRequest(engine, {nodes, root}, requests) {
  if (![1, 2].includes(root) || nodes.length !== root + 1) return null;
  const [source, derivation, sentence] = nodes;
  const prepared = source.constructorId === "vnc:prepared-request";
  const choice = prepared ? "prepared-request" : "direct-request";
  if (source.arguments.length !== 1
    || derivation.operationId !== "vnc:derivational-operation" || derivation.inputRefs.join() !== "0"
    || derivation.slots.length || choicesFor(derivation, [choice])?.[choice] !== true
    || requests[0] !== null) return null;
  const serialized = source.arguments[0];
  if (typeof serialized !== "string" || !Array.isArray(requests[1]) || requests[1].length !== 2
    || !Array.isArray(requests[1][1]) || requests[1][1].length) return null;
  let request;
  try {
    request = JSON.parse(serialized);
  } catch {
    return null;
  }
  const lateOperation = request?.args?.[0]?.lateOperation;
  if (request?.operationId !== derivation.operationId || !Array.isArray(request.args) || request.args.length !== 1
    || Object.hasOwn(request, "inputIssuer")
    || !(prepared ? ["honorific", "reverential"].includes(lateOperation) : lateOperation === "frequentative")) return null;
  const portableRequest = prepared ? JSON.stringify({...request, inputIssuer: "prepared-application"}) : serialized;
  if (requests[1][0] !== serialized && requests[1][0] !== portableRequest) return null;
  const sentenceOptions = sentence ? legacyVerbalSentenceOptions(sentence, 1) : null;
  if (sentence && (!sentenceOptions || sentence.choices.length)) return null;
  const entries = [[portableRequest, []]];
  if (sentence) {
    const entry = requests[2];
    if (!Array.isArray(entry) || entry.length !== 2 || typeof entry[0] !== "string"
      || !Array.isArray(entry[1]) || entry[1].length !== 1 || entry[1][0] !== 1) return null;
    try {
      const request = JSON.parse(entry[0]);
      if (request?.operationId !== sentence.operationId || request.args?.length !== 1) return null;
    } catch {
      return null;
    }
    entries.push([entry[0], [0]]);
  }
  const address = encodePortableRequestGraph(entries);
  const result = address && engine.open(address)?.canonicalResult;
  if (!result) return null;
  const derivationResult = sentence ? engine.requestFor(result)?.dependencies?.[0] : result;
  if (derivationResult?.operationFrame?.operation !== lateOperation
    || (sentence && result.canonicalResultFrame !== derivationResult)
    || engine.requestFor(derivationResult)?.serialized !== portableRequest) return null;
  return {result, results: sentence ? [derivationResult, result] : [result]};
}

export function replayLegacyPortableVncLink(runtime, address) {
  if (typeof address !== "string" || address.length > 16000) return null;
  const [version, payload, format, suffix, ...extra] = address.split("/");
  if (format !== "p1" || extra.length) return null;
  const decoded = decodeClassicalConstructionNumber(version + "/" + payload);
  const requests = decodeBuildRequestSuffix(suffix);
  const engine = runtime.classicalPortableMake;
  if (decoded.status !== "decoded" || !requests || !engine) return null;
  const {nodes, root} = decoded.blueprint;
  if (requests.length !== nodes.length || root !== nodes.length - 1) return null;
  if (["vnc:direct-late-request", "vnc:prepared-request"].includes(nodes[0].constructorId)) {
    return replayLegacyLateRequest(engine, decoded.blueprint, requests);
  }
  if (nodes[root].operationId !== "vnc:sentence-result") return null;

  // Direct finite links can be reconstructed without trusting the supplied request.
  // Accept the old suffix only if every request and dependency agrees with that reconstruction.
  if (root === 2 && nodes[0].constructorId === "vnc:whole-stem"
    && nodes[1].operationId === "vnc:application" && requests[0] === null) {
    const direct = replayLegacyDirectVerbalLink(runtime, `${version}/${payload}`);
    if (direct?.results.length === 2) {
      const [finite, sentence] = direct.results;
      const finiteRequest = engine.requestFor(finite);
      const sentenceRequest = engine.requestFor(sentence);
      if (finiteRequest?.dependencies.length === 0 && sentenceRequest?.dependencies.length === 1
        && sentenceRequest.dependencies[0] === finite
        && JSON.stringify(requests[1]) === JSON.stringify([finiteRequest.serialized, []])
        && JSON.stringify(requests[2]) === JSON.stringify([sentenceRequest.serialized, [1]])) return direct;
    }
  }


  const applicationRefs = new Map();
  const entries = [];
  for (const [ref, node] of nodes.entries()) {
    const request = requests[ref];
    if (node.nodeKind === "source") {
      if (request !== null || node.constructorId !== "vnc:whole-stem"
        || node.arguments.length !== 3) return null;
      continue;
    }
    if (!["vnc:application", "vnc:sentence-result"].includes(node.operationId)
      || !Array.isArray(request) || request.length !== 2 || typeof request[0] !== "string"
      || !Array.isArray(request[1])) return null;
    try {
      if (JSON.parse(request[0])?.operationId !== node.operationId) return null;
    } catch {
      return null;
    }
    const dependencies = [...node.inputRefs, ...node.slots.map(slot => slot.nodeRef)]
      .filter(parent => nodes[parent].nodeKind === "application");
    if (dependencies.length !== request[1].length
      || !dependencies.every((parent, index) => parent === request[1][index])) return null;
    applicationRefs.set(ref, entries.length);
    entries.push([request[0], dependencies.map(parent => applicationRefs.get(parent))]);
  }
  const portableAddress = encodePortableRequestGraph(entries);
  const result = portableAddress && engine.open(portableAddress)?.canonicalResult;
  if (!result) return null;

  const exactResults = new Map([[root, result]]);
  for (let ref = nodes.length - 1; ref >= 0; ref--) {
    const node = nodes[ref];
    if (node.nodeKind === "source") continue;
    const exact = exactResults.get(ref);
    const request = engine.requestFor(exact);
    if (request?.serialized !== requests[ref][0] || !matchesLegacyVerbalNode(nodes, node, exact, request.dependencies)) return null;
    for (const [index, parent] of requests[ref][1].entries()) {
      const dependency = request.dependencies[index];
      if (!dependency || (exactResults.has(parent) && exactResults.get(parent) !== dependency)) return null;
      exactResults.set(parent, dependency);
    }
  }
  return {result, results: [...applicationRefs.keys()].map(ref => exactResults.get(ref))};
}

function matchesLegacyVerbalNode(nodes, node, result, dependencies) {
  if (node.operationId === "vnc:sentence-result") {
    return node.inputRefs.length === 1 && node.slots.length === 0 && node.choices.length === 0
      && result?.vncApplicationFrame === dependencies[0];
  }
  const source = nodes[node.inputRefs[0]];
  const normalized = result?.normalizedRequest;
  const derivation = result?.resultFrame?.derivationOperationFrame;
  if (node.inputRefs.length !== 1 || source?.nodeKind !== "source" || !normalized || !derivation
    || node.slots.length > 1 || node.slots.some(slot => slot.roleId !== "parent")
    || !source.arguments.every((value, index) =>
      value === [normalized.sourceStem, normalized.verbClass, normalized.sourceValence][index])) return false;
  const values = {
    "source-stem": normalized.sourceStem,
    "verb-class": normalized.verbClass,
    "source-valence": normalized.sourceValence,
    "object-kind": normalized.objectKind,
    subject: normalized.subject,
    mood: normalized.mood,
    tense: normalized.tense,
    "introductory-particle": normalized.sentenceOptions.introductoryParticle,
  };
  if (derivation.derivationType === "causative") {
    values.causative = [normalized.sourceSubject, derivation.selectedOptionId, normalized.causativeObjectKind];
  } else if (derivation.derivationType === "applicative") {
    values.applicative = [derivation.selectedOptionId, normalized.applicativeObjectKind, normalized.applicativeObjectPerson];
  } else {
    return false;
  }
  if (normalized.objectPerson) values["object-person"] = normalized.objectPerson;
  const choices = choicesFor(node, Object.keys(values));
  return Boolean(choices && Object.entries(values).every(([key, value]) =>
    JSON.stringify(choices[key]) === JSON.stringify(value)));
}
