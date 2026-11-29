import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = readFileSync(
  new URL("../ui/rendering/rendering.mjs", import.meta.url),
  "utf8",
);

test("navigator refresh re-syncs the visible compact route picker after native options change", () => {
  const start = source.indexOf("function syncClassicalCapabilityNavigator(");
  const end = source.indexOf("\n    function syncClassicalCapabilityClosureStatus", start);
  assert.ok(start >= 0 && end > start);
  const body = source.slice(start, end);
  const nativeValue = body.indexOf("select.value = projection.inputRole");
  const compactRefresh = body.lastIndexOf("compactClassicalChoiceMenu(select)");
  assert.ok(nativeValue >= 0, "native navigator selection remains explicit");
  assert.ok(compactRefresh > nativeValue, "compact mirror refresh follows native option replacement");
});
