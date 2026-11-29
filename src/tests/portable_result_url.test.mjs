import assert from 'node:assert/strict';
import test from 'node:test';
import {decodePortableBuildRequest, encodeBuildRequestSuffix, encodePortableBuildRequest} from '../application/classical/portable_build_request.mjs';
import {createPortableMake} from '../application/classical/portable_make.mjs';
import {
  collectPortableRequestGraph, decodePortableRequestGraph, encodePortableRequestGraph,
} from '../application/classical/portable_request_graph.mjs';
import {readPortableResultUrl, writePortableResultUrl} from '../application/classical/portable_result_url.mjs';

test('long portable requests keep their exact payload out of the server request', () => {
  const engine = () => createPortableMake(request => ({
    authorizationStatus: 'authorized', canonicalResult: {argument: request.args[0]},
  }));
  const sender = engine();
  const argument = 'ā'.repeat(5000);
  const result = sender.make({operationId: 'test:long-portable-request', args: [argument]})?.canonicalResult;
  assert.ok(result);
  const address = sender.addressFor(result);
  const url = new URL('https://example.test/grammar/?mode=analysis');
  assert.equal(writePortableResultUrl(url, address), true);
  assert.equal(url.pathname, '/grammar/');
  assert.equal(url.search, '?mode=analysis&r=84/p2/');
  assert.match(url.hash, /^#r-data=/u);
  assert.equal(readPortableResultUrl(url), address);
  assert.equal(engine().open(readPortableResultUrl(url))?.canonicalResult.argument, argument);
});

test('a forward chain can exceed 128 Results within the link payload limit', () => {
  const leaf = {serialized: '{"operationId":"test:make","args":[]}', inputs: []};
  const step = '{"operationId":"test:make","args":[{"$dependency":0}]}';
  const requests = Array.from({length: 150});
  requests[0] = leaf;
  for (let index = 1; index < requests.length; index++) {
    requests[index] = {serialized: step, inputs: [requests[index - 1]]};
  }
  const root = requests.at(-1);
  const entries = collectPortableRequestGraph(root);
  assert.equal(entries.length, requests.length);
  assert.deepEqual(entries.at(-1), [step, [148]]);
  assert.deepEqual(decodePortableRequestGraph(encodePortableRequestGraph(entries)), entries);
  leaf.inputs.push(root);
  assert.equal(collectPortableRequestGraph(root), null);
});


test('a large choice round-trips within the release payload budget', () => {
  const makeEntries = choice => [[encodePortableBuildRequest({operationId: 'test:make', args: [choice]}), []]];
  const entries = makeEntries('ā'.repeat(30_000) + 'a'.repeat(3_000));
  const address = encodePortableRequestGraph(entries);
  assert.ok(address);
  assert.deepEqual(decodePortableRequestGraph(address), entries);
  assert.equal(encodeBuildRequestSuffix([['ā'.repeat(524_288), []]]), null);
});


test('new links use slash-separated chunks and previously issued unchunked links still decode', () => {
  const entries = [[encodePortableBuildRequest({operationId: 'test:make', args: ['nemi'.repeat(100)]}), []]];
  const address = encodePortableRequestGraph(entries);
  const [version, format, ...chunks] = address.split('/');
  assert.ok(chunks.length > 1);
  assert.ok(chunks.slice(0, -1).every(chunk => chunk.length === 72));
  assert.deepEqual(decodePortableRequestGraph(address), entries);
  assert.deepEqual(decodePortableRequestGraph(`${version}/${format}/${chunks.join('')}`), entries);
  assert.deepEqual(decodePortableRequestGraph(`${version}/${format}/${encodeBuildRequestSuffix(entries)}`), entries);
  assert.equal(decodePortableRequestGraph(address + '/'), null);
});

test('the request codec preserves explicit absent choices and records without a prototype', () => {
  const choices = Object.assign(Object.create(null), {explicit: undefined, absent: null, values: [undefined, 'on']});
  const serialized = encodePortableBuildRequest({operationId: 'example', args: [choices]});
  const decoded = decodePortableBuildRequest(serialized);
  assert.deepEqual(decoded.args[0], choices);
  assert.equal(encodePortableBuildRequest(decoded), serialized);
  assert.equal(encodePortableBuildRequest({operationId: 'example', args: [{$undefined: true}]}), null);
});

test('portable choices count null-prototype records at the same depth on write and read', () => {
  let choices = 'selected';
  for (let index = 0; index < 15; index++) {
    choices = Object.assign(Object.create(null), {choices});
  }
  const request = {operationId: 'grammar:depth-probe', args: [choices]};
  const serialized = encodePortableBuildRequest(request);
  assert.ok(serialized);
  assert.deepEqual(decodePortableBuildRequest(serialized), request);
});

test('direct and typed pronominal Make replay the registered Source', async () => {
  const {createRuntimeInstance} = await import('../runtime/create_runtime.mjs');
  const boot = async () => (await createRuntimeInstance({
    portableMakeEnabled: true,
    documentObject: {getElementById: () => null, addEventListener() {}},
  })).runtimeObject;
  const runtime = await boot();
  const sender = runtime.classicalPortableMake;
  const recipient = (await boot()).classicalPortableMake;
  const source = runtime.buildClassicalNahuatlPronominalNncSourceFrame({
    stem: 'eh-huā', embedStem: 'eh', matrixStem: 'huā',
  });
  const operationId = 'nnc:pronominal';
  const choices = {subject: '3pl'};
  const operation = runtime.issueCanonicalNncOperationFrame(source, choices);
  const navigator = runtime.getClassicalGrammarApplicationCapabilityNavigator(source);
  const typedBinding = runtime.issueClassicalGrammarTypedSourceOperationBindingFrame(navigator, operationId, choices);
  assert.equal(typedBinding.bindingStatus, 'ready', typedBinding.blockReason);
  for (const request of [{operationId, args: [source, operation]}, {typedBinding}]) {
    const result = sender.make(request)?.canonicalResult;
    assert.ok(result);
    const sent = sender.requestFor(result);
    assert.match(sent.serialized, /nnc:pronominal-source/u);
    const url = new URL('https://example.test/grammar/');
    assert.equal(writePortableResultUrl(url, sender.addressFor(result)), true);
    const reopened = recipient.open(readPortableResultUrl(url))?.canonicalResult;
    assert.equal(reopened?.wordSurface, result.wordSurface);
    assert.equal(recipient.requestFor(reopened)?.serialized, sent.serialized);
  }
});
