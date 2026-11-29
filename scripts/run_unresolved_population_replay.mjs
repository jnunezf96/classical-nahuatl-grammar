import {readFile, writeFile} from 'node:fs/promises';
import {buildCellFixture} from '../src/ui/diagnostics/source_to_result_benchmark.mjs';
import {executePublicCell} from '../src/ui/diagnostics/source_to_result_benchmark_runner.mjs';
import {validateCheckpointTransition, classifyApparatusBoundary} from '../src/ui/diagnostics/replay_state_boundary.mjs';

async function readJson(path) {
  return JSON.parse(await readFile(path, 'utf8'));
}

async function writeCheckpoint(path, checkpoint) {
  await writeFile(path, `${JSON.stringify(checkpoint, null, 2)}\n`, 'utf8');
}

export async function runUnresolvedReplayBatch({manifestPath, catalogPath, checkpointPath, overridePath = null, batchSize = 1, baseUrl = 'http://127.0.0.1:8123/?bench=population-replay', actionTimeout = 60000, totalTimeoutMs = 180000} = {}) {
  if (!manifestPath || !catalogPath || !checkpointPath) throw new TypeError('manifestPath, catalogPath, and checkpointPath are required');
  if (!Number.isInteger(batchSize) || batchSize < 1) throw new TypeError('batchSize must be a positive integer');
  if (!Number.isFinite(actionTimeout) || actionTimeout < 1000) throw new TypeError('actionTimeout must be at least 1000 ms');
  if (!Number.isFinite(totalTimeoutMs) || totalTimeoutMs < actionTimeout) throw new TypeError('totalTimeoutMs must be at least actionTimeout');
  const manifest = await readJson(manifestPath);
  const catalog = await readJson(catalogPath);
  const overrides = overridePath ? await readJson(overridePath) : {};
  let checkpoint;
  try {
    checkpoint = await readJson(checkpointPath);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    checkpoint = {version: 1, sourceManifest: manifestPath, nextIndex: 0, rows: []};
  }
  if (!Array.isArray(manifest.cells) || !Number.isInteger(manifest.unresolvedRunCount)) throw new TypeError('manifest is invalid');
  if (!Number.isInteger(checkpoint.nextIndex) || checkpoint.nextIndex < 0 || checkpoint.nextIndex > manifest.cells.length) throw new RangeError('checkpoint nextIndex is invalid');
  const end = Math.min(manifest.cells.length, checkpoint.nextIndex + batchSize);
  // Keep renderer and browser processes separate.  `--single-process` makes a
  // long owner repaint share the browser transport and can leave the replay
  // cell unobservable even after the public Result has settled.
  const {chromium} = await import(process.env.NAHUATL_PLAYWRIGHT_MODULE || 'playwright');
  const executablePath = process.env.NAHUATL_CHROMIUM_EXECUTABLE;
  const browser = await chromium.launch({headless: true, ...(executablePath ? {executablePath} : {})});
  let page = await browser.newPage();
  const closeBounded = async resource => {
    if (!resource?.close) return;
    await Promise.race([
      resource.close().catch(() => {}),
      new Promise(resolve => setTimeout(resolve, 2000)),
    ]);
  };
  try {
    for (let index = checkpoint.nextIndex; index < end; index++) {
      const cell = manifest.cells[index];
      const fixture = {...buildCellFixture(catalog, cell.routeId, cell.context, cell.taskId), ...(overrides[cell.routeId] || {})};
      let result;
      try {
        result = await executePublicCell(page, {...fixture, ...cell, status: 'planned'}, {baseUrl, readyWaitMs: 1500, actionTimeout, totalTimeoutMs});
      } catch (error) {
        result = {acceptedResult: false, boundary: classifyApparatusBoundary(error, {pointerClicks: null}), error: String(error), elapsedMs: null, pointerClicks: null};
      }
      // A zero-touch whole-cell timeout means Chromium never yielded a usable
      // page, not that the public route failed. Recreate only that page and
      // retry the same cell once before checkpointing it. This preserves the
      // cell identity and prevents a transient browser hang from consuming a
      // population row without any observed user action.
      if (result.boundary === 'apparatus-timeout' && result.pointerClicks === 0) {
        await closeBounded(page);
        page = await browser.newPage();
        try {
          const retry = await executePublicCell(page, {...fixture, ...cell, status: 'planned'}, {baseUrl, readyWaitMs: 1500, actionTimeout, totalTimeoutMs});
          result = {...retry, retryCount: 1, firstAttemptBoundary: 'apparatus-timeout'};
        } catch (error) {
          result = {...result, retryCount: 1, retryError: String(error)};
        }
      }
      checkpoint = {
        version: 1,
        sourceManifest: manifestPath,
        nextIndex: index + 1,
        rows: [...checkpoint.rows, {manifestIndex: index, ...cell, ...result}],
      };
      validateCheckpointTransition(
        {nextIndex: index},
        checkpoint.rows.at(-1),
        manifest.cells.length,
      );
      await writeCheckpoint(checkpointPath, checkpoint);
      console.log(JSON.stringify({index: index + 1, total: manifest.cells.length, runId: cell.runId, priorBoundary: cell.priorBoundary, acceptedResult: result.acceptedResult === true, boundary: result.boundary || null, pointerClicks: result.pointerClicks ?? null, elapsedMs: result.elapsedMs ?? null}));
    }
  } finally {
    await closeBounded(page);
    await closeBounded(browser);
  }
  return checkpoint;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [manifestPath, catalogPath, checkpointPath, rawBatchSize, rawActionTimeout, overridePath, rawTotalTimeout] = process.argv.slice(2);
  const batchSize = rawBatchSize == null ? 1 : Number(rawBatchSize);
  const actionTimeout = rawActionTimeout == null ? 60000 : Number(rawActionTimeout);
  const totalTimeoutMs = rawTotalTimeout == null ? Math.max(180000, actionTimeout * 3) : Number(rawTotalTimeout);
  const checkpoint = await runUnresolvedReplayBatch({manifestPath, catalogPath, checkpointPath, overridePath, batchSize, actionTimeout, totalTimeoutMs, baseUrl: process.env.NAHUATL_BENCHMARK_URL});
  console.log(JSON.stringify({nextIndex: checkpoint.nextIndex, rows: checkpoint.rows.length}));
}
