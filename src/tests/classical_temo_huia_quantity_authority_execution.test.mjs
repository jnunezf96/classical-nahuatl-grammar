import assert from "node:assert/strict";
import test from "node:test";

import { createRuntimeInstance } from "../runtime/create_runtime.mjs";

const { runtimeObject: runtime } = await createRuntimeInstance({
  documentObject: { getElementById: () => null, addEventListener() {} },
});

function source() {
  const result = runtime.evaluateClassicalNahuatlVncApplication({
    sourceStem: "temō", verbClass: "A", sourceValence: "intransitive",
    subject: "3sg", mood: "indicative", tense: "present",
  });
  assert.equal(result.authorizationStatus, "authorized", result.blockReason);
  return result.resultFrame.selectedMachineryFrame;
}

for (const derivationType of ["causative", "applicative"]) {
  test(`§§25.6/26.10 ${derivationType} retains Source ō in the executing owner`, () => {
    const inventory = runtime.getClassicalNahuatlVncDerivationOptionInventory(
      source(), { derivationType },
    );
    const option = inventory.options.find(candidate => candidate.targetStem === "temō-huiā");
    assert.ok(option, JSON.stringify(inventory.options.map(candidate => candidate.targetStem)));
    assert.equal(inventory.options.some(candidate => candidate.targetStem === "temo-huiā"), false);
    assert.equal(option.targetConstruction.operation, "append-huia-to-final-o");
    assert.equal(option.targetConstruction.preserveSourceFinalQuantity, true);
    assert.equal(option.targetConstruction.remove, "");
    assert.equal("replaceWith" in option.targetConstruction, false);
    assert.equal("sourceQuantityPreserved" in option.targetConstruction, false);
    const issued = runtime.requestClassicalVncApplicationResult({
      sourceStem: "temō", verbClass: "A", sourceValence: "intransitive",
      subject: "3sg", mood: "indicative", tense: "present",
    });
    const binding = runtime.issueClassicalNahuatlVncContinuationBindingFrame(
      "vnc:application", issued, {subject:derivationType==="applicative"?"3sg":"1sg", requestedDerivation:derivationType,
        derivationOptionId:option.optionId, mood:"indicative", tense:"present", requestedVoice:"active",
        ...(derivationType==="applicative"?{applicativeObjectKind:"specific-projective",applicativeObjectPerson:"3sg"}:{})},
    );
    assert.equal(binding.bindingStatus,"ready",binding.blockReason);
    assert.equal(binding.exactInputResult,issued);
    const made=runtime.executeClassicalGrammarApplicationRequest({operationId:"vnc:application",args:[...binding.executionArgs]});
    assert.equal(made.authorizationStatus,"authorized",made.blockReason);
    assert.equal(made.canonicalResult.resultFrame.formulaRealization.includes("temō-huia"),true);
    assert.equal(runtime.getClassicalNahuatlVncDerivationOptionInventory(structuredClone(issued.resultFrame.selectedMachineryFrame),{derivationType}).authorizationStatus,"blocked");
  });
}
