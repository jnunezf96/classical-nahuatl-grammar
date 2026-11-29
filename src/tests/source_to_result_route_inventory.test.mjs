import test from 'node:test';
import assert from 'node:assert/strict';
import {getPublicBuildRouteInventory} from '../ui/composition/build_task_menu.mjs';
import {buildCellFixture, validateRouteFixtureCatalog} from '../ui/diagnostics/source_to_result_benchmark.mjs';

test('route fixture catalog validates the authored denominator and returns a cell fixture', () => {
  const routeIds = getPublicBuildRouteInventory().map(route => route.routeId);
  const catalog = Object.fromEntries(routeIds.map(routeId => [routeId, {
    sourceState: 'vnc:nemi', setupKind: 'public-source', requiredChoices: [],
  }]));
  assert.equal(validateRouteFixtureCatalog(catalog, routeIds).routeCount, 39);
  assert.deepEqual(buildCellFixture(catalog, routeIds[0], 'empty-first-use', 'simple-whole-stem'), {
    routeId: routeIds[0], context: 'empty-first-use', taskId: 'simple-whole-stem',
    sourceState: 'vnc:nemi', setupKind: 'public-source', requiredChoices: [],
  });
  assert.throws(() => validateRouteFixtureCatalog({...catalog, extra: catalog[routeIds[0]]}, routeIds), /unknown route/i);
});
