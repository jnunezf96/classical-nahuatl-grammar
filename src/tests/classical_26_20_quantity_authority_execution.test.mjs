import assert from "node:assert/strict";
import test from "node:test";

import { createRuntimeInstance } from "../runtime/create_runtime.mjs";

const { runtimeObject: runtime } = await createRuntimeInstance({
  documentObject: { getElementById: () => null, addEventListener() {} },
});

function source(request) {
  const result = runtime.evaluateClassicalNahuatlVncApplication(request);
  assert.equal(result.authorizationStatus, "authorized", result.blockReason);
  return result;
}

test("§26.20 rain applicative is Class C and its future retains long ī", () => {
  const request = {
    sourceStem: "quiy-a-hui", verbClass: "B", sourceValence: "intransitive",
    objectKind: "none", subject: "3sg", mood: "indicative", tense: "future",
    requestedVoice: "active",
  };
  const basal = source(request);
  const inventory = runtime.getClassicalNahuatlVncDerivationOptionInventory(
    basal.resultFrame.selectedMachineryFrame, { derivationType: "applicative" },
  );
  const option = inventory.options.find(candidate => candidate.targetStem === "quiy-a-hu-iā");
  assert.ok(option);
  assert.equal(option.targetClass, "C");
  assert.equal(option.sourceStem, "quiy-a-hui");
  const derived = source({
    ...request, requestedDerivation: "applicative", derivationOptionId: option.optionId,
    applicativeObjectKind: "specific-projective", applicativeObjectPerson: "1pl",
  });
  assert.equal(derived.resultFrame.surfaceRealization, "tēchquiyahuīz");
  assert.equal(derived.resultFrame.derivationOperationFrame.sourceStem, "quiy-a-hui");
  assert.equal(derived.resultFrame.derivationOperationFrame.selectedOptionId, option.optionId);
  assert.equal(runtime.getClassicalNahuatlVncDerivationOptionInventory(structuredClone(basal.resultFrame.selectedMachineryFrame),{derivationType:"applicative"}).authorizationStatus,"blocked");
  assert.equal(inventory.options.some(candidate=>candidate.targetStem==="quiy-a-hu-i"),false);
});

test("§26.20 xel applicative owner records the Class-C source of nonactive ī", () => {
  const request = {
    sourceStem: "xel-o-ā", verbClass: "C", sourceValence: "projective-nonhuman",
    objectKind: "nonspecific-nonhuman", subject: "3sg", mood: "indicative",
    tense: "imperfect", requestedVoice: "active",
  };
  const basal = source(request);
  const inventory = runtime.getClassicalNahuatlVncDerivationOptionInventory(
    basal.resultFrame.selectedMachineryFrame, { derivationType: "applicative" },
  );
  const option = inventory.options.find(candidate => candidate.targetStem === "xel-huiā");
  assert.ok(option);
  assert.equal(option.targetClass, "C");
  assert.equal(option.sourceStem, "xel-o-ā");
  assert.equal(option.ruleId, "cn-l26-2691-root-final-l-o-a-to-huia");
  assert.deepEqual(option.evidenceSections, ["26.9.1", "26.14", "26.23"]);
  const impersonal = source({
    ...request, requestedDerivation: "applicative", derivationOptionId: option.optionId,
    applicativeObjectKind: "nonspecific-human", requestedVoice: "impersonal",
  });
  assert.equal(impersonal.resultFrame.surfaceRealization, "tētlaxelhuīlōya");
  assert.equal(impersonal.resultFrame.selectedNonactiveOptionId, "lō:xel-huī-lō");
  const nonactive = impersonal.controlFrame.nonactiveOptionInventory.options.find(
    candidate => candidate.optionId === "lō:xel-huī-lō",
  );
  assert.equal(nonactive?.nonactiveStem, "xel-huī-lō");
  assert.equal(nonactive?.ruleId, "cn-l20-2-class-c-final-i-lengthening");
  assert.equal(impersonal.resultFrame.derivationOperationFrame.sourceStem, "xel-o-ā");
  assert.equal(impersonal.resultFrame.derivationOperationFrame.selectedOptionId, option.optionId);
  assert.equal(runtime.getClassicalNahuatlVncDerivationOptionInventory(structuredClone(basal.resultFrame.selectedMachineryFrame),{derivationType:"applicative"}).authorizationStatus,"blocked");
  assert.equal(impersonal.controlFrame.nonactiveOptionInventory.options.some(candidate=>candidate.nonactiveStem==="xel-hui-lō"),false);
});
