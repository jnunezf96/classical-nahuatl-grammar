import {readFile, writeFile} from 'node:fs/promises';
import {buildUnresolvedReplayManifest} from '../src/ui/diagnostics/source_to_result_benchmark_runner.mjs';

export async function buildManifest({checkpointPath, outputPath}) {
  if (typeof checkpointPath !== 'string' || !checkpointPath.trim()) throw new TypeError('checkpointPath is required');
  if (typeof outputPath !== 'string' || !outputPath.trim()) throw new TypeError('outputPath is required');
  const checkpoint = JSON.parse(await readFile(checkpointPath, 'utf8'));
  const manifest = buildUnresolvedReplayManifest(checkpoint);
  await writeFile(outputPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  return manifest;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [checkpointPath, outputPath] = process.argv.slice(2);
  if (!checkpointPath || !outputPath) {
    console.error('Usage: node scripts/build_unresolved_population_replay_manifest.mjs <checkpoint.json> <manifest.json>');
    process.exitCode = 2;
  } else {
    const manifest = await buildManifest({checkpointPath, outputPath});
    console.log(JSON.stringify({outputPath, sourcePlannedRunCount: manifest.sourcePlannedRunCount, unresolvedRunCount: manifest.unresolvedRunCount, outcomeCounts: manifest.outcomeCounts}));
  }
}
