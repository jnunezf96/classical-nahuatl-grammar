import assert from 'node:assert/strict';
import test from 'node:test';
import {buildClassicalConstructionBlueprint as build} from '../application/classical/construction_blueprint.mjs';
import {
  decodeClassicalConstructionNumber as decode,
  encodeClassicalConstructionNumber as encode,
} from '../application/classical/construction_number_codec.mjs';

const source = (stem, verbClass = 'D') => ({
  nodeKind: 'source', constructorId: 'vnc:whole-stem',
  arguments: [stem, verbClass, 'intransitive'],
});

test('construction number preserves normalized text, natural numbers and sequences', () => {
  for (const stem of ['huāl-la-uh', 'a\u0304', '\uFEFF\0ā😀', '', [0, [0], false, true, null, [], Number.MAX_SAFE_INTEGER]]) {
    const blueprint = build(source(stem));
    const address = encode(blueprint);
    assert.match(address, /^2\/[0-9a-v]+$/);
    assert.deepEqual(decode(address), {status: 'decoded', blueprint});
    assert.equal(encode(decode(address).blueprint), address);
  }
  assert.notEqual(encode(build(source('same', 'B'))), encode(build(source('same', 'D'))));
});

test('ordered roles and shared semantics survive numbering', () => {
  const principal = source('huāl-la-uh');
  const adjoined = source('capān-a');
  function composition(first, second) {
    return build({
      nodeKind: 'application', operationId: 'sentence:supplementation', inputs: [],
      slots: [{roleId: 'principal', node: first}, {roleId: 'adjoined', node: second}],
      choices: [{choiceId: 'relation', value: 'direct-address'},
        {choiceId: 'written-order', value: 'principal-adjoined'}],
    });
  }
  const shared = composition(principal, {...principal});
  assert.equal(shared.nodes.length, 2);
  assert.deepEqual(decode(encode(shared)), {status: 'decoded', blueprint: shared});
  assert.notEqual(encode(composition(principal, adjoined)), encode(composition(adjoined, principal)));
});

test('invalid and out-of-slice values fail closed', () => {
  const address = encode(build(source('ā')));
  for (const input of [null, '2/', '2/0', '2/0' + address.slice(2), address + '\n', address + '0',
    '2/' + '1'.repeat(131_073)]) {
    assert.equal(decode(input).status, 'invalid');
  }
  assert.equal(decode('1/565').status, 'unsupported');
  assert.equal(decode('999/1').status, 'unsupported');
  assert.equal(encode(build({...source('ā'), constructorId: 'unregistered'})), null);
  assert.equal(encode(build(source('ā'.repeat(2049)))), null);
  assert.ok(encode(build(source('ā'.repeat(2048)))));
});

test('v2 wire vectors pin schema ordinals, gamma, text and sequence framing', () => {
  const vectors = [
    ['', '2/sn8aipl3j5v3s009c'],
    ['ā', '2/75q2kmd8spfov0027h41c'],
    [[], '2/sn8aipl3j5v3s00bc'],
    [[0], '2/1pegl5ja76bu7o00l7c'],
    [[0, 0], '2/sn8aipl3j5v3s00arnc'],
    [0, '2/sn8aipl3j5v3s007c'],
    [1, '2/3it1ab6kecnsfg00qc'],
    [2, '2/3it1ab6kecnsfg00rc'],
  ];
  for (const [value, address] of vectors) {
    const blueprint = build(source(value));
    assert.equal(encode(blueprint), address);
    assert.deepEqual(decode(address), {status: 'decoded', blueprint});
  }
  assert.deepEqual(decode('2/sm8aipl3j5v3s009c'), {status: 'unsupported'});
  // Matching fingerprint, two nodes, first node is an application needing input.
  assert.deepEqual(decode('2/ebk59cqhpivhu0500'), {status: 'invalid'});
});

test('invalid portable references and choice coordinates cannot be numbered', () => {
  const blueprint = build({
    nodeKind: 'application', operationId: 'vnc:application', inputs: [source('ā')],
    slots: [], choices: [{choiceId: 'verb-class', value: 'D'}],
  });
  const malformed = structuredClone(blueprint);
  malformed.nodes[malformed.root].inputRefs[0] = malformed.root;
  assert.equal(encode(malformed), null);
  const unknownChoice = structuredClone(blueprint);
  unknownChoice.nodes[unknownChoice.root].choices[0].choiceId = 'surface';
  assert.equal(encode(unknownChoice), null);
});
