import { cloneStaticRuntimePaths } from "./runtime_paths.mjs?v=20260904-cehui-nominal-root-430";
import { createRuntimeConfigSnapshot } from "./runtime_config.mjs?v=20260904-cehui-nominal-root-430";
import { RUNTIME_MODULE_PATHS } from "../runtime/create_runtime.mjs?denominalSession=20261028-2&placeSession=20261028-2&verbalDerivation=20261028-2&derivedFormation=20261028-1&nominalSession=20261028-1&denominalChoices=20261027-1&eventChoices=20261027-2&participantConnections=20261026-2&locationChoices=20261026-1&countingChoices=20261026-1&nominalChoices=20261026-1&compoundChoices=20261026-1&derivationChoices=20261026-2&sentenceChoices=20261026-1&choiceArchitecture=20261026-15&firstSource=20261026-1&dimensionClear=20261026-2&sourceGuidance=20261026-1&icDimension=20261026-1&comparisonSource=20261026-1&reasonPresentation=20261026-1&nucleusEdit=20261024-9&deverbalReload=20261024-8&possessive=20261024-3&stemNominal=20261024-2&stemReload=20261024-2&futureObject=20261024-3&innerSource=20261024-1&innerParticle=20261024-1&innerVnc=20261024-1&innerNnc=20261024-1&mixedInner=20261024-1&remainingReload=20261024-1&conjunctReload=20261023-7&operationFirst=20261023-4&vncEdit=20261023-6&nncReinflection=20261023-5&repeatConjunct=20261023-1&conjunctEdit=20261023-1&conjunction=20261023-2&clickFeedback=20261023-1&formulaSlots=20261023-24&v=20261008-apple-reload-recovery-copy-1&choices=20261013-build-constructions-2&design=lesson42-path-27&reader=42-10-275&cleanup=classical-only-20261009-1&modifier=canonical-20261009-1&continuation=shared-preparation-20261009-1&repair=position-model-20261012-25&audit=20261013-source-facts-1&remaining=20261013-inventory-1&caseMeta=20261013-1&resultEditing=20261014-8&pickerTransport=20261014-1&sourceAdmission=20261014-3&operationClear=20261014-1&subjectTransition=20261021-29&makePreview=20261022-1&fixedChoices=20261022-1&nominalSource=20261022-1&startupDelivery=20261022-1&nominalReload=20261024-4&andrewsRelease=20261024-1&ad102=20261024-1&andrewsCorrections=20261024-1&interfaceRelease=1.2.37&negativeAttachment=20261025-1&coyoteWalking=20261025-1&ompaCopula=20261025-1&includedSupportiveI=20261025-2&proxyPossessor=20261025-2&huicContinuation=20261025-1&complexReload=20261027-1&choiceGuidance=20261027-2&sourceNavigation=20261027-1&nameReload=20261028-13&operationPilot=20261027-1&similarityPilot=20261028-1&comparativePilot=20261028-5&panahuiaPilot=20261028-1&reduplicativePilot=20261028-1&specifiedPilot=20261028-4&equalitySizePilot=20261028-1&degreePilot=20261028-1&sourceSimilarityPilot=20261028-1&verbalSimilarityPilot=20261028-2&ownerProtocol=20261028-1&conjunctionSession=20261028-1&complementSession=20261028-1&acceptanceRecovery=20261028-1&issuedBinding=20261028-1&personalNameSession=20261028-1&supplementationSession=20261028-1&utteranceProjection=20261028-1&adjunctionSession=20261028-2&adjectivalSession=20261028-1&particleSession=20261028-1&nuclearSentenceSession=20261028-1&finalSourceSession=20261028-1&eventOrderAuthority=20261028-1&lateVariantInventory=20261028-1&compoundMatrixClass=20261028-1&frequentativeScope=20261028-1&compoundYaSyncopation=20261028-2&ownerDecision=20261031-2";

export function installRuntimeBridge(globalObject = globalThis, runtime = {}) {
    if (!globalObject || typeof globalObject !== "object") {
        return null;
    }
    const runtimeConfig = runtime.runtimeConfig || globalObject.__CLASSICAL_RUNTIME_CONFIG__ || createRuntimeConfigSnapshot();
    const bridge = {
        mode: runtime.mode || null,
        entrypoint: runtime.entrypoint || null,
        runtimeConfig,
        runtimePaths: runtimeConfig.paths || cloneStaticRuntimePaths(),
        manifests: {
            modules: [...RUNTIME_MODULE_PATHS],
        },
        esmPreloads: runtime.esmPreloads || globalObject.__CLASSICAL_ESM_PRELOADS__ || [],
        moduleRuntimeMode: runtime.moduleRuntimeMode || null,
        scriptExecutionDisabled: runtime.scriptExecutionDisabled === true,
        bootstrapBrowserApp: runtime.bootstrapBrowserApp || globalObject.bootstrapBrowserApp || null,
        initializeUiRuntime: runtime.initializeUiRuntime || globalObject.initializeUiRuntime || null,
        createModuleRuntime: runtime.createModuleRuntime || globalObject.createModuleRuntime || null,
    };
    globalObject.__CLASSICAL_RUNTIME_PATHS__ = bridge.runtimePaths;
    globalObject.__CLASSICAL_RUNTIME_CONFIG__ = bridge.runtimeConfig;
    globalObject.__CLASSICAL_ESM_PRELOADS__ = bridge.esmPreloads;
    globalObject.__CLASSICAL_BOOTSTRAP__ = bridge;
    return bridge;
}
