const PREFIX = "sgr2";
export const MAX_RESULT_LINK_NODES = 36 ** 2;
const MAX_ADDRESS = 16000;
const MAX_GRAMMAR_JSON_BYTES = 256 * 1024;
const MAX_SOURCE_JSON_BYTES = 512 * 1024;

async function compress(value, maxBytes) {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  if (bytes.length > maxBytes) throw new Error("Result recipe too large");
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate"));
  const packed = new Uint8Array(await new Response(stream).arrayBuffer());
  return btoa(Array.from(packed, byte => String.fromCharCode(byte)).join(""))
    .replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

async function expand(segment, maxBytes) {
  if (!/^[A-Za-z0-9_-]+$/.test(segment)) throw new Error("Invalid Result segment");
  const bytes = Uint8Array.from(atob(segment.replaceAll("-", "+").replaceAll("_", "/")), ch => ch.charCodeAt(0));
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate")).getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "", length = 0;
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      length += value.length;
      if (length > maxBytes) throw new Error("Expanded Result segment too large");
      text += decoder.decode(value, {stream:true});
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    await reader.cancel().catch(() => {});
  }
}

export function isCompactResultAddress(address) {
  return typeof address === "string" && /^sgr[12]\//.test(address);
}

export const COMPACT_RESULT_DATA_FRAGMENT = "#r-data=";
const MAX_RESULT_REQUEST_TARGET = 7500;

export function writeCompactResultAddress(url, address) {
  url.hash = "";
  url.searchParams.set("r", address);
  const exposeSeparators = () => {
    url.search = url.search.replace(/(^|[?&])r=[^&]+/, part => part.replaceAll("%2F", "/"));
  };
  exposeSeparators();
  if (url.pathname.length + url.search.length > MAX_RESULT_REQUEST_TARGET) {
    const [prefix, source, grammar, result] = address.split("/");
    url.searchParams.set("r", [prefix, "", "", result].join("/"));
    exposeSeparators();
    url.hash = COMPACT_RESULT_DATA_FRAGMENT + source + "/" + grammar;
  }
}

export function readCompactResultAddress(url) {
  const address = url?.searchParams.get("r");
  if (!isCompactResultAddress(address) || !url.hash.startsWith(COMPACT_RESULT_DATA_FRAGMENT)) return address;
  const parts = address.split("/");
  if (parts.length !== 4 || parts[1] !== "" || parts[2] !== "") return null;
  const data = url.hash.slice(COMPACT_RESULT_DATA_FRAGMENT.length).split("/");
  if (data.length !== 2) return null;
  return [parts[0], ...data, parts[3]].join("/");
}

function requestDelta(previous, next) {
  return {
    set: Object.fromEntries(Object.entries(next).filter(([key, value]) =>
      !Object.hasOwn(previous, key) || JSON.stringify(previous[key]) !== JSON.stringify(value))),
    remove: Object.keys(previous).filter(key => !Object.hasOwn(next, key)),
  };
}

function packSteps(steps) {
  return steps.slice(1).map((step, index) => {
    const previous = steps[index].request;
    if (!previous || !step.request) return [step];
    const {request, ...operation} = step;
    return [operation, requestDelta(previous, request)];
  });
}

function unpackSteps(first, packed) {
  if (!first || typeof first !== "object" || Array.isArray(first)
    || !Array.isArray(packed) || packed.length >= 512) throw new Error("Invalid Grammar chain");
  const steps = [first];
  for (const entry of packed) {
    if (!Array.isArray(entry) || !entry[0] || entry.length < 1 || entry.length > 2) throw new Error("Invalid Grammar step");
    const [operation, delta] = entry;
    if (entry.length === 1) {
      steps.push(operation);
      continue;
    }
    const previous = steps.at(-1)?.request;
    if (!previous || !delta?.set || !Array.isArray(delta.remove)
      || !delta.remove.every(key => typeof key === "string")) throw new Error("Invalid Grammar changes");
    const removed = new Set(delta.remove);
    const request = Object.fromEntries(Object.entries(previous).filter(([key]) => !removed.has(key)));
    steps.push({...operation, request:{...request, ...delta.set}});
  }
  return steps;
}

export async function encodeCompactResultAddress(recipe) {
  if (!recipe || recipe.kind !== "classical-grammar-result-reload-recipe" || recipe.version !== 1
    || !Array.isArray(recipe.nodes) || !recipe.nodes.length || recipe.nodes.length > MAX_RESULT_LINK_NODES
    || recipe.roots?.result !== recipe.nodes.length - 1) return null;
  const result = recipe.nodes.at(-1);
  // Dependencies precede the operation. A verbal chain can also carry its
  // initial build separately from the operations that continue it.
  const steps = result.type === "vnc" ? result.recipe.steps : null;
  const chained = steps?.length > 1;
  const source = { dependencies: recipe.nodes.slice(0,-1).map(node => {
    const steps = node.type === "vnc" ? node.recipe.steps : null;
    return steps?.length > 1
      ? {...node, firstStep:steps[0], recipe:{...node.recipe, steps:packSteps(steps)}}
      : node;
  }) };
  let grammar = result;
  if (chained) {
    source.priorBuild = steps[0];
    grammar = {...result, recipe:{...result.recipe, steps:packSteps(steps)}};
  } else if (result.source && typeof result.source === "object") {
    const {source: lexicalSource, ...operation} = result;
    source.lexicalSource = lexicalSource;
    grammar = operation;
  }
  const segments = await Promise.all([compress(source, MAX_SOURCE_JSON_BYTES), compress(grammar, MAX_GRAMMAR_JSON_BYTES)]);
  const address = [PREFIX, ...segments, recipe.roots.result.toString(36)].join("/");
  return address.length <= MAX_ADDRESS ? address : null;
}

export async function decodeCompactResultAddress(address) {
  if (!isCompactResultAddress(address) || address.length > MAX_ADDRESS) return null;
  const parts = address.split("/");
  if (parts.length !== 4 || !/^[0-9a-z]{1,2}$/.test(parts[3])) return null;
  try {
    const [source, grammar] = await Promise.all([expand(parts[1], MAX_SOURCE_JSON_BYTES), expand(parts[2], MAX_GRAMMAR_JSON_BYTES)]);
    const root = Number.parseInt(parts[3], 36);
    if (!source || !Array.isArray(source.dependencies)
      || root !== source.dependencies.length || root >= MAX_RESULT_LINK_NODES
      || !grammar || typeof grammar !== "object" || Array.isArray(grammar)) return null;
    if (Object.hasOwn(source, "priorBuild")) {
      if (grammar.type !== "vnc" || !Array.isArray(grammar.recipe?.steps)) return null;
      if (grammar.recipe.steps.length >= 512) return null;
      if (parts[0] === "sgr2") grammar.recipe.steps = unpackSteps(source.priorBuild, grammar.recipe.steps);
      else grammar.recipe.steps.unshift(source.priorBuild);
    }
    if (Object.hasOwn(source, "lexicalSource")) {
      if (Object.hasOwn(grammar, "source")) return null;
      grammar.source = source.lexicalSource;
    }
    const dependencies = source.dependencies.map(node => {
      if (!node || !Object.hasOwn(node,"firstStep")) return node;
      if (parts[0] !== "sgr2" || node.type !== "vnc") throw new Error("Invalid dependency chain");
      const {firstStep, ...operation} = node;
      return {...operation, recipe:{...operation.recipe, steps:unpackSteps(firstStep,operation.recipe?.steps)}};
    });
    return {kind:"classical-grammar-result-reload-recipe", version:1, nodes:[...dependencies, grammar], roots:{result:root}};
  } catch { return null; }
}

const referenceKey = "$result";
const reserved = new Set(["__proto__", "prototype", "constructor", "authorizationStatus", referenceKey]);

function visit(value, reference, depth) {
  if (depth > 24) throw new Error("Operation inputs nested too deeply");
  if (value === null || typeof value === "boolean" || (Number.isFinite(value) && !Object.is(value, -0))) return value;
  if (typeof value === "string" && value.length <= 4096) return value;
  if (!value || typeof value !== "object") throw new Error("Unsupported operation input");
  if (Array.isArray(value)) {
    if (value.length > 128) throw new Error("Too many operation inputs");
    if (Reflect.ownKeys(value).length !== value.length + 1) throw new Error("Unsupported operation array");
    return Array.from({ length: value.length }, (_, index) => {
      const descriptor = Object.getOwnPropertyDescriptor(value, index);
      if (!descriptor?.enumerable || !Object.hasOwn(descriptor, "value")) {
        throw new Error("Unsupported operation array item");
      }
      return visit(descriptor.value, reference, depth + 1);
    });
  }
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== Object.prototype && prototype !== null) throw new Error("Opaque operation input");
  const entries = Object.entries(Object.getOwnPropertyDescriptors(value));
  if (entries.length !== Reflect.ownKeys(value).length) throw new Error("Unsupported operation input field");
  if (entries.length > 128) throw new Error("Too many operation choices");
  if (entries.length === 1 && entries[0][0] === referenceKey) {
    const index = entries[0][1].value;
    const result = Number.isInteger(index) && index >= 0 ? reference(index) : null;
    if (!result) throw new Error("Unresolved operation input");
    return result;
  }
  return Object.fromEntries(entries.map(([key, descriptor]) => {
    if (!descriptor.enumerable || !Object.hasOwn(descriptor, "value") || reserved.has(key)) {
      throw new Error("Unsupported operation input field");
    }
    return [key, visit(descriptor.value, reference, depth + 1)];
  }));
}

export const decodeLegacyOperationInputs = (args, reference) => visit(args, reference, 0);
