import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {runUnresolvedReplayBatch} from '../../scripts/run_unresolved_population_replay.mjs';

async function fixture(t, updateCheckpoint = checkpoint => checkpoint) {
  const dir = await mkdtemp(join(tmpdir(), 'nahuatl-replay-resume-'));
  t.after(() => rm(dir, {recursive: true, force: true}));
  const [manifestPath, catalogPath, checkpointPath] = ['manifest', 'catalog', 'checkpoint']
    .map(name => join(dir, name + '.json'));
  const cell = {runId: 'run-1', routeId: 'route-1', context: 'empty-first-use', taskId: 'simple-whole-stem'};
  const checkpoint = updateCheckpoint({
    version: 1, sourceManifest: manifestPath, nextIndex: 1, rows: [{...cell, manifestIndex: 0}],
  });
  await writeFile(manifestPath, JSON.stringify({unresolvedRunCount: 1, cells: [cell]}));
  await writeFile(catalogPath, '{}');
  await writeFile(checkpointPath, JSON.stringify(checkpoint));
  return {checkpoint, options: {manifestPath, catalogPath, checkpointPath}};
}

test('a completed replay checkpoint returns without opening a browser', async t => {
  const {options, checkpoint} = await fixture(t);
  assert.deepEqual(await runUnresolvedReplayBatch(options), checkpoint);
});

test('replay rejects a checkpoint from a different manifest', async t => {
  const {options} = await fixture(t, checkpoint => ({...checkpoint, sourceManifest: '/other/manifest.json'}));
  await assert.rejects(runUnresolvedReplayBatch(options), /checkpoint.*manifest/i);
});

test('replay rejects a checkpoint row with a different cell identity', async t => {
  const {options} = await fixture(t, checkpoint => ({
    ...checkpoint, rows: [{...checkpoint.rows[0], routeId: 'different-route'}],
  }));
  await assert.rejects(runUnresolvedReplayBatch(options), /checkpoint.*cell/i);
});

test('replay rejects a saved manifest fingerprint after the manifest changes', async t => {
  const {options} = await fixture(t, checkpoint => ({
    ...checkpoint, manifestFingerprint: '0'.repeat(64),
  }));
  await assert.rejects(runUnresolvedReplayBatch(options), /checkpoint.*manifest/i);
});
