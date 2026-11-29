import {readFile, rename, writeFile} from 'node:fs/promises';
import {createBenchmarkCheckpoint, recordBenchmarkCell} from '../src/ui/diagnostics/source_to_result_benchmark_runner.mjs';

export async function readCheckpoint(path, plan) {
  try { return JSON.parse(await readFile(path, 'utf8')); }
  catch (error) { if (error.code !== 'ENOENT') throw error; return createBenchmarkCheckpoint(plan); }
}

export async function writeCheckpoint(path, checkpoint) {
  const tmp = `${path}.tmp`;
  await writeFile(tmp, `${JSON.stringify(checkpoint, null, 2)}\n`, 'utf8');
  await rename(tmp, path);
}

export async function runBenchmarkBatch({plan, checkpointPath, batchSize = 10, executeCell}) {
  if (typeof executeCell !== 'function') throw new TypeError('executeCell is required');
  let checkpoint = await readCheckpoint(checkpointPath, plan);
  const end = Math.min(plan.cells.length, checkpoint.nextIndex + batchSize);
  for (let index = checkpoint.nextIndex; index < end; index++) {
    const cell = plan.cells[index];
    const result = await executeCell(cell);
    checkpoint = recordBenchmarkCell(checkpoint, cell, result);
    await writeCheckpoint(checkpointPath, checkpoint);
  }
  return checkpoint;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.error('Use runBenchmarkBatch({plan, checkpointPath, executeCell}) from an execution adapter.');
  process.exitCode = 2;
}
