import { appendClassicalActionIcon } from "../icons/action_icons.mjs";
// Canonical modern ESM module.
import { getClassicalFirstUseNextAction, getClassicalRepeatResearcherNextAction, getSourceClassRequirement } from "../composer/source_admission.mjs?deverbalReload=20261024-8&v=20261014-source-admission-3&ownerDecision=20261031-2";

import { CLASSICAL_RESULT_OUTPUT_SCOPE_CONTROL_CONTRACTS } from "../../core/output/scope.mjs?v=20260726-lessons2-58-one-system-094";
import { PLACE_GENTILIC_NNC_UI_CONTROL_CONTRACTS } from "../../core/nnc/place_gentilic/ui_contract.mjs?v=20260726-lessons2-58-one-system-094&interfaceRelease=1.2.36";
import {
  CLASSICAL_NAHUATL_VNC_LATE_OPERATION_UI_CONTROL_CONTRACTS,
} from "../../core/classical/vnc_late_operation_ui_contract.mjs?futureObject=20261024-3&v=20261001-reader-27-2-copy-i-1&interfaceRelease=1.2.36&lateVariantInventory=20261028-1&ownerDecision=20261029-12";
import {
  installClassicalPlayWitness,
} from "../diagnostics/classical_play_witness.mjs?v=20260828-private-play-study-handoff-364";
import {
  installClassicalSessionRecorder,
} from "../diagnostics/classical_session_recorder.mjs?v=20260920-recorder-teardown-539";
import {
  LESSON1_READER_GUIDANCE_GROUPS,
  isLesson1ReaderGuidanceExact,
  renderLesson1ReaderGuidance,
} from "../curriculum/lesson1_reader_guidance.mjs?v=20260811-lesson1-reader-guidance-005";
import {
  LESSON2_READER_GUIDANCE_GROUPS,
  isLesson2ReaderGuidanceExact,
  renderLesson2ReaderGuidance,
} from "../curriculum/lesson2_reader_guidance.mjs?v=20260812-lesson2-reader-guidance-001";
import {
  LESSON3_READER_GUIDANCE_GROUPS,
  isLesson3ReaderGuidanceExact,
  renderLesson3ReaderGuidance,
} from "../curriculum/lesson3_reader_guidance.mjs?v=20260812-lesson3-reader-guidance-004";
import {
  LESSON4_READER_GUIDANCE_GROUPS,
  isLesson4ReaderGuidanceExact,
  renderLesson4ReaderGuidance,
} from "../curriculum/lesson4_reader_guidance.mjs?v=20260812-lesson4-reader-guidance-002";
import {
  LESSON5_READER_GUIDANCE_GROUPS,
  isLesson5ReaderGuidanceExact,
  renderLesson5ReaderGuidance,
} from "../curriculum/lesson5_reader_guidance.mjs?v=20260812-lesson5-complete-003";
import {
  LESSON6_READER_GUIDANCE_GROUPS,
  isLesson6ReaderGuidanceExact,
  renderLesson6ReaderGuidance,
} from "../curriculum/lesson6_reader_guidance.mjs?v=20260812-lesson6-groups1-3-001";
import {
  LESSON7_READER_GUIDANCE_GROUPS,
  isLesson7ReaderGuidanceExact,
  renderLesson7ReaderGuidance,
} from "../curriculum/lesson7_reader_guidance.mjs?v=20260813-lesson7-complete-005";
import {
  LESSON8_READER_GUIDANCE_GROUPS,
  isLesson8ReaderGuidanceExact,
  renderLesson8ReaderGuidance,
} from "../curriculum/lesson8_reader_guidance.mjs?v=20260813-lesson8-complete-004";
import {
  LESSON9_READER_GUIDANCE_GROUPS,
  isLesson9ReaderGuidanceExact,
  renderLesson9ReaderGuidance,
} from "../curriculum/lesson9_reader_guidance.mjs?v=20260813-lesson9-complete-004";
import {
  LESSON10_READER_GUIDANCE_GROUPS,
  isLesson10ReaderGuidanceExact,
  renderLesson10ReaderGuidance,
} from "../curriculum/lesson10_reader_guidance.mjs?v=20260813-lesson10-complete-005";
import {
  LESSON11_READER_GUIDANCE_GROUPS,
  isLesson11ReaderGuidanceExact,
  renderLesson11ReaderGuidance,
} from "../curriculum/lesson11_reader_guidance.mjs?v=20260813-lesson11-groups10-12-004";
import {
  LESSON12_READER_GUIDANCE_GROUPS,
  isLesson12ReaderGuidanceExact,
  renderLesson12ReaderGuidance,
} from "../curriculum/lesson12_reader_guidance.mjs?v=20260813-lesson12-complete-002";
import {
  LESSON13_READER_GUIDANCE_GROUPS,
  isLesson13ReaderGuidanceExact,
  renderLesson13ReaderGuidance,
} from "../curriculum/lesson13_reader_guidance.mjs?v=20260813-lesson13-complete-002";
import {
  LESSON14_READER_GUIDANCE_GROUPS,
  isLesson14ReaderGuidanceExact,
  renderLesson14ReaderGuidance,
} from "../curriculum/lesson14_reader_guidance.mjs?v=20260813-lesson14-complete-003";
import {
  LESSON15_READER_GUIDANCE_GROUPS,
  isLesson15ReaderGuidanceExact,
  renderLesson15ReaderGuidance,
} from "../curriculum/lesson15_reader_guidance.mjs?v=20260814-lesson15-structure-correction-004";
import {
  LESSON16_READER_GUIDANCE_GROUPS,
  isLesson16ReaderGuidanceExact,
  renderLesson16ReaderGuidance,
} from "../curriculum/lesson16_reader_guidance.mjs?v=20260814-lesson16-groups1-3-001";
import {
  LESSON17_READER_GUIDANCE_GROUPS,
  isLesson17ReaderGuidanceExact,
  renderLesson17ReaderGuidance,
} from "../curriculum/lesson17_reader_guidance.mjs?v=20260815-lesson17-complete-003";
import {
  LESSON18_READER_GUIDANCE_GROUPS,
  isLesson18ReaderGuidanceExact,
  renderLesson18ReaderGuidance,
} from "../curriculum/lesson18_reader_guidance.mjs?v=20260815-lesson18-complete-002";
import {
  LESSON19_READER_GUIDANCE_GROUPS,
  isLesson19ReaderGuidanceExact,
  renderLesson19ReaderGuidance,
} from "../curriculum/lesson19_reader_guidance.mjs?v=20260815-lesson19-complete-003";
import {
  LESSON20_READER_GUIDANCE_GROUPS,
  isLesson20ReaderGuidanceExact,
  renderLesson20ReaderGuidance,
} from "../curriculum/lesson20_reader_guidance.mjs?v=20260815-lesson20-complete-003";
import {
  LESSON21_READER_GUIDANCE_GROUPS,
  isLesson21ReaderGuidanceExact,
  renderLesson21ReaderGuidance,
} from "../curriculum/lesson21_reader_guidance.mjs?v=20260815-lesson21-groups7-8-003";
import {
  LESSON22_READER_GUIDANCE_GROUPS,
  isLesson22ReaderGuidanceExact,
  renderLesson22ReaderGuidance,
} from "../curriculum/lesson22_reader_guidance.mjs?v=20260815-open-stems-004";
import {
  LESSON23_READER_GUIDANCE_GROUPS,
  isLesson23ReaderGuidanceExact,
  renderLesson23ReaderGuidance,
} from "../curriculum/lesson23_reader_guidance.mjs?v=20260815-lesson23-complete-003";
import {
  LESSON24_READER_GUIDANCE_GROUPS,
  isLesson24ReaderGuidanceExact,
  renderLesson24ReaderGuidance,
} from "../curriculum/lesson24_reader_guidance.mjs?v=20260815-lesson24-complete-004";
import {
  LESSON25_READER_GUIDANCE_GROUPS,
  isLesson25ReaderGuidanceExact,
  renderLesson25ReaderGuidance,
} from "../curriculum/lesson25_reader_guidance.mjs?v=20260815-lesson25-groups10-12-004";
import {
  LESSON26_READER_GUIDANCE_GROUPS,
  isLesson26ReaderGuidanceExact,
  renderLesson26ReaderGuidance,
} from "../curriculum/lesson26_reader_guidance.mjs?v=20260816-lesson26-complete-007";
import {
  LESSON27_READER_GUIDANCE_GROUPS,
  isLesson27ReaderGuidanceExact,
  renderLesson27ReaderGuidance,
} from "../curriculum/lesson27_reader_guidance.mjs?v=20260823-passive-formation-continuity-238";
import {
  LESSON28_READER_GUIDANCE_GROUPS,
  isLesson28ReaderGuidanceExact,
  renderLesson28ReaderGuidance,
} from "../curriculum/lesson28_reader_guidance.mjs?v=20260823-passive-formation-continuity-238";
import {
  LESSON29_READER_GUIDANCE_GROUPS,
  isLesson29ReaderGuidanceExact,
  renderLesson29ReaderGuidance,
} from "../curriculum/lesson29_reader_guidance.mjs?v=20260823-passive-formation-continuity-238";
import {
  LESSON30_READER_GUIDANCE_GROUPS,
  isLesson30ReaderGuidanceExact,
  renderLesson30ReaderGuidance,
} from "../curriculum/lesson30_reader_guidance.mjs?v=20260818-lesson30-groups13-15-005";
import {
  LESSON31_READER_GUIDANCE_GROUPS,
  isLesson31ReaderGuidanceExact,
  renderLesson31ReaderGuidance,
} from "../curriculum/lesson31_reader_guidance.mjs?v=20260818-lesson32-complete-010";
import {
  LESSON32_READER_GUIDANCE_GROUPS,
  isLesson32ReaderGuidanceExact,
  renderLesson32ReaderGuidance,
} from "../curriculum/lesson32_reader_guidance.mjs?v=20260818-lesson32-complete-010";
import {
  LESSON33_READER_GUIDANCE_GROUPS,
  isLesson33ReaderGuidanceExact,
  renderLesson33ReaderGuidance,
} from "../curriculum/lesson33_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON34_READER_GUIDANCE_GROUPS,
  isLesson34ReaderGuidanceExact,
  renderLesson34ReaderGuidance,
} from "../curriculum/lesson34_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON35_READER_GUIDANCE_GROUPS,
  isLesson35ReaderGuidanceExact,
  renderLesson35ReaderGuidance,
} from "../curriculum/lesson35_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON36_READER_GUIDANCE_GROUPS,
  isLesson36ReaderGuidanceExact,
  renderLesson36ReaderGuidance,
} from "../curriculum/lesson36_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON37_READER_GUIDANCE_GROUPS,
  isLesson37ReaderGuidanceExact,
  renderLesson37ReaderGuidance,
} from "../curriculum/lesson37_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON38_READER_GUIDANCE_GROUPS,
  isLesson38ReaderGuidanceExact,
  renderLesson38ReaderGuidance,
} from "../curriculum/lesson38_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON39_READER_GUIDANCE_GROUPS,
  isLesson39ReaderGuidanceExact,
  renderLesson39ReaderGuidance,
} from "../curriculum/lesson39_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON40_READER_GUIDANCE_GROUPS,
  isLesson40ReaderGuidanceExact,
  renderLesson40ReaderGuidance,
} from "../curriculum/lesson40_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON41_READER_GUIDANCE_GROUPS,
  isLesson41ReaderGuidanceExact,
  renderLesson41ReaderGuidance,
} from "../curriculum/lesson41_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON42_READER_GUIDANCE_GROUPS,
  isLesson42ReaderGuidanceExact,
  renderLesson42ReaderGuidance,
} from "../curriculum/lesson42_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON43_READER_GUIDANCE_GROUPS,
  isLesson43ReaderGuidanceExact,
  renderLesson43ReaderGuidance,
} from "../curriculum/lesson43_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON44_READER_GUIDANCE_GROUPS,
  isLesson44ReaderGuidanceExact,
  renderLesson44ReaderGuidance,
} from "../curriculum/lesson44_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON45_READER_GUIDANCE_GROUPS,
  isLesson45ReaderGuidanceExact,
  renderLesson45ReaderGuidance,
} from "../curriculum/lesson45_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON46_READER_GUIDANCE_GROUPS,
  isLesson46ReaderGuidanceExact,
  renderLesson46ReaderGuidance,
} from "../curriculum/lesson46_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON47_READER_GUIDANCE_GROUPS,
  isLesson47ReaderGuidanceExact,
  renderLesson47ReaderGuidance,
} from "../curriculum/lesson47_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON48_READER_GUIDANCE_GROUPS,
  isLesson48ReaderGuidanceExact,
  renderLesson48ReaderGuidance,
} from "../curriculum/lesson48_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON49_READER_GUIDANCE_GROUPS,
  isLesson49ReaderGuidanceExact,
  renderLesson49ReaderGuidance,
} from "../curriculum/lesson49_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON50_READER_GUIDANCE_GROUPS,
  isLesson50ReaderGuidanceExact,
  renderLesson50ReaderGuidance,
} from "../curriculum/lesson50_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON51_READER_GUIDANCE_GROUPS,
  isLesson51ReaderGuidanceExact,
  renderLesson51ReaderGuidance,
} from "../curriculum/lesson51_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON52_READER_GUIDANCE_GROUPS,
  isLesson52ReaderGuidanceExact,
  renderLesson52ReaderGuidance,
} from "../curriculum/lesson52_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON53_READER_GUIDANCE_GROUPS,
  isLesson53ReaderGuidanceExact,
  renderLesson53ReaderGuidance,
} from "../curriculum/lesson53_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON54_READER_GUIDANCE_GROUPS,
  isLesson54ReaderGuidanceExact,
  renderLesson54ReaderGuidance,
} from "../curriculum/lesson54_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON55_READER_GUIDANCE_GROUPS,
  isLesson55ReaderGuidanceExact,
  renderLesson55ReaderGuidance,
} from "../curriculum/lesson55_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON56_READER_GUIDANCE_GROUPS,
  isLesson56ReaderGuidanceExact,
  renderLesson56ReaderGuidance,
} from "../curriculum/lesson56_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON57_READER_GUIDANCE_GROUPS,
  isLesson57ReaderGuidanceExact,
  renderLesson57ReaderGuidance,
} from "../curriculum/lesson57_reader_guidance.mjs?v=20260824-lesson58-final-278";
import {
  LESSON58_READER_GUIDANCE_GROUPS,
  isLesson58ReaderGuidanceExact,
  renderLesson58ReaderGuidance,
} from "../curriculum/lesson58_reader_guidance.mjs?v=20260824-lesson58-final-278";

const CLASSICAL_CSS_ACTION_ICON_SELECTOR = [
  "#verb-entry-clear", "#classical-result-action-clear",
  "[data-composition-clear-capture]", "#classical-session-recorder-setup",
  "[data-classical-play-feeling]", "[data-classical-session-recorder-action]",
  "#classical-grammar-workspace-history-fork",
  "#classical-grammar-workspace-history-compare",
  "#classical-grammar-workspace-history-continue",
].join(",");

const CLASSICAL_ACTION_ICONS_BY_CONTROL_ID = Object.freeze({
  "classical-source-object-add": "addObject",
  "classical-source-object-remove": "removeObject",
  "classical-grammar-workspace-history-undo": "undo",
});

export function createClassicalShellModule(targetObject = globalThis) {
    function installClassicalActionIcons(root) {
      if (!root?.querySelectorAll) return;
      const actionButtons = root.querySelectorAll('button');
      actionButtons.forEach(button => {
        if (button.matches(CLASSICAL_CSS_ACTION_ICON_SELECTOR) || button.querySelector('.classical-action-icon')) return;
        const intent = `${button.getAttribute('aria-label') || ''} ${button.getAttribute('title') || ''} ${button.textContent || ''}`.toLowerCase();
        let iconName = '';
        if (Object.hasOwn(CLASSICAL_ACTION_ICONS_BY_CONTROL_ID, button.id)) {
          iconName = CLASSICAL_ACTION_ICONS_BY_CONTROL_ID[button.id];
        }
        else if (button.dataset.classicalPanelJump === "classical-path-panel") iconName = 'history';
        else if (/previous|back|earlier/.test(intent)) iconName = 'previous';
        else if (/next|forward|later/.test(intent)) iconName = 'next';
        else if (/clear|reset/.test(intent)) iconName = 'clear';
        else if (/apply|use this source|generate/.test(intent)) iconName = 'apply';
        else if (/download|export/.test(intent)) iconName = 'download';
        else if (/history|recovery|return to/.test(intent)) iconName = 'history';
        else if (/analysis|advanced|options|settings/.test(intent)) iconName = 'settings';
        else if (/add|insert|new/.test(intent)) iconName = 'add';
        else if (/remove|delete/.test(intent)) iconName = 'remove';
        else if (/edit|change|modify/.test(intent)) iconName = 'edit';
        else if (/copy|duplicate/.test(intent)) iconName = 'copy';
        else if (/unlocked/.test(intent)) iconName = 'unlock';
        else if (/lock/.test(intent)) iconName = 'lock';
        else if (/info|help|about/.test(intent)) iconName = 'info';
        else if (/vnc verbal|vnc structure/.test(intent)) iconName = 'sourceVnc';
        else if (/nnc nominal|nnc structure/.test(intent)) iconName = 'sourceNnc';
        else if (/embed/.test(intent)) iconName = 'embed';
        else if (/stem/.test(intent)) iconName = 'stem';
        else if (/derivation/.test(intent)) iconName = 'derivation';
        else if (/intransitive|transitive|bitransitive/.test(intent)) iconName = 'transitive';
        else if (/support i\/y/.test(intent)) iconName = 'support';
        else if (/use this result|make result/.test(intent)) iconName = 'result';
        else if (/direct/.test(intent)) iconName = 'direct';
        else if (/causative/.test(intent)) iconName = 'causative';
        else if (/applicative/.test(intent)) iconName = 'applicative';
        else if (/add object/.test(intent)) iconName = 'addObject';
        else if (/remove last object/.test(intent)) iconName = 'removeObject';
        else if (/positive/.test(intent)) iconName = 'positive';
        else if (/negative/.test(intent)) iconName = 'negative';
        else if (/show fact/.test(intent)) iconName = 'fact';
        else if (/all|active|nonactive/.test(intent)) iconName = 'scope';
        else if (/data view/.test(intent)) iconName = 'data';
        else if (/undo/.test(intent)) iconName = 'undo';
        else if (/fork|start a new path/.test(intent)) iconName = 'fork';
        else if (/continue/.test(intent)) iconName = 'continue';
        else if (/add to pathway/.test(intent)) iconName = 'pathway';
        else if (/compare/.test(intent)) iconName = 'compare';
        else if (/start recording|set up private recording/.test(intent)) iconName = 'record';
        else if (/stop/.test(intent)) iconName = 'stop';
        else if (/download locally/.test(intent)) iconName = 'download';
        else if (/discard/.test(intent)) iconName = 'discard';
        else if (/concern|boredom/.test(intent)) iconName = 'concern';
        else if (/joy/.test(intent)) iconName = 'positive';
        else if (/operation|formation/.test(intent)) iconName = 'operation';
        else if (/voice/.test(intent)) iconName = 'voice';
        else if (/mood/.test(intent)) iconName = 'mood';
        else if (/tense|preterit|imperfect|present/.test(intent)) iconName = 'tense';
        else if (/number|singular|plural/.test(intent)) iconName = 'number';
        else if (/person|subject|object|causee|participant/.test(intent)) iconName = 'person';
        else if (/relation|reference/.test(intent)) iconName = 'relation';
        else if (/order|position|direction/.test(intent)) iconName = /direction/.test(intent) ? 'direction' : 'order';
        else if (/writing|spelling|vowel/.test(intent)) iconName = 'writing';
        else if (/preview|analysis|show/.test(intent)) iconName = 'preview';
        else if (/save|saved/.test(intent)) iconName = 'save';
        else if (/restore|reopen|reload/.test(intent)) iconName = 'restore';
        else if (/particle/.test(intent)) iconName = 'particle';
        else if (/modifier|adverb|description/.test(intent)) iconName = 'modifier';
        else if (/compound|matrix/.test(intent)) iconName = 'compound';
        else if (/name|pronoun/.test(intent)) iconName = 'name';
        else if (/place|locative/.test(intent)) iconName = 'place';
        else if (/calendar|date/.test(intent)) iconName = 'calendar';
        else if (/attitude|honorific|pejorative|regard/.test(intent)) iconName = 'attitude';
        else if (/quality|affective/.test(intent)) iconName = 'quality';
        else if (/quantity|numeral|count/.test(intent)) iconName = 'quantity';
        else if (/sentence|clause/.test(intent)) iconName = 'sentence';
        else if (button.hasAttribute('aria-expanded')) iconName = button.getAttribute('aria-expanded') === 'true' ? 'collapse' : 'expand';
        else if (button.hasAttribute('aria-pressed')) iconName = 'toggle';
        else if (/tab|choice|select|mode|scope|unit|slot|source|grammar|result/.test(`${intent} ${button.className}`)) iconName = 'choose';
        else iconName = 'choose';
        if (!button.ownerDocument) return;
        try {
          appendClassicalActionIcon(button, iconName, button.ownerDocument);
        } catch {
          // A missing optional icon never blocks the workbench from rendering.
        }
      });
    }
    function renderClassicalResultOutputScopeOptions(role = "") {
      return (CLASSICAL_RESULT_OUTPUT_SCOPE_CONTROL_CONTRACTS[role]?.options || []).map((option, index) => `                    <option value="${option.value}"${index === 0 ? " selected" : ""}>${option.label}</option>`).join("\n");
    }
    function renderPlaceGentilicNncOptions(controlId = "") {
      return (PLACE_GENTILIC_NNC_UI_CONTROL_CONTRACTS[controlId] || []).map(option => {
        const attributes = [
          `value="${option.value}"`,
          controlId === "classical-construction-operation" ? 'data-classical-source-unit="nnc"' : "",
          controlId === "classical-construction-operation" ? 'data-classical-application-operation="nnc:place-gentilic"' : "",
          controlId === "classical-construction-operation" ? 'data-classical-grammar-operation="place or gentilic formation"' : "",
          controlId === "classical-construction-operation" ? 'data-classical-result-unit="nnc"' : "",
          option.formationKind ? `data-place-gentilic-formation-kind="${option.formationKind}"` : "",
          option.selected ? "selected" : ""
        ].filter(Boolean).join(" ");
        const label = controlId === "classical-construction-operation"
          ? "NNC Source → place or gentilic formation → NNC Result"
          : option.label;
        return `                            <option ${attributes}>${label}</option>`;
      }).join("\n");
    }
    function escapeClassicalShellHtml(value = "") {
      return String(value)
        .replace(/&/gu, "&amp;")
        .replace(/</gu, "&lt;")
        .replace(/>/gu, "&gt;")
        .replace(/"/gu, "&quot;");
    }
    function renderClassicalVncLateOperationOptions(controlId = "") {
      const options =
        CLASSICAL_NAHUATL_VNC_LATE_OPERATION_UI_CONTROL_CONTRACTS[
          String(controlId || "").trim()
        ] || [];
      const rows = [];
      let currentGroup = "";
      options.forEach(option => {
        const optionGroup = String(option.optionGroup || "");
        if (optionGroup !== currentGroup) {
          if (currentGroup) rows.push("                          </optgroup>");
          if (optionGroup) {
            rows.push(`                          <optgroup label="${escapeClassicalShellHtml(optionGroup)}">`);
          }
          currentGroup = optionGroup;
        }
        const attributes = [
          `value="${escapeClassicalShellHtml(option.value)}"`,
          option.selected ? "selected" : "",
          option.disabled ? "disabled" : "",
          controlId === "classical-rule-logic-late-operation"
            && option.value !== "none"
            ? 'data-classical-application-operation-id="vnc:derivational-operation"'
            : "",
        ].filter(Boolean).join(" ");
        rows.push(`                            <option ${attributes}>${escapeClassicalShellHtml(option.label)}</option>`);
      });
      if (currentGroup) rows.push("                          </optgroup>");
      return rows.join("\n");
    }
    function ClassicalPanelTabs() {
      return `          <nav
                class="panel-stack-tabs"
                data-classical-workbench-stage-navigation="true"
                data-classical-navigation-authority="false"
                role="tablist"
                aria-label="Classical Nahuatl Workbench stages"
              >
                <button
                  type="button"
                  class="panel-stack-tab button-with-icon is-active"
                  id="panel-stack-tab-inputs"
                  data-panel-stack-tab="inputs"
                  data-andrews-panel="#1-source"
                  data-andrews-panel-role="source"
                  role="tab"
                  aria-selected="true"
                  aria-controls="panel-stack-pane-inputs"
                >
                  <span class="button-icon" aria-hidden="true">
                    <svg viewBox="0 0 16 16" focusable="false">
                      <rect x="2.5" y="3" width="11" height="10" rx="2"></rect>
                      <path d="M5 8h6"></path>
                      <path d="M8 5l3 3-3 3"></path>
                    </svg>
                  </span>
                  <span class="panel-stack-tab__step" aria-hidden="true">1</span>
                  <span class="button-label">Source</span>
                </button>
                <button
                  type="button"
                  class="panel-stack-tab button-with-icon"
                  id="panel-stack-tab-formula"
                  data-panel-stack-tab="formula"
                  data-andrews-panel="#2-authority"
                  data-andrews-panel-role="authority"
                  role="tab"
                  aria-selected="false"
                  aria-controls="panel-stack-pane-tense"
                >
                  <span class="button-icon" aria-hidden="true">
                    <svg viewBox="0 0 16 16" focusable="false">
                      <path d="M3 4.5h4.5v4.5"></path>
                      <path d="M7.5 4.5 3 9"></path>
                      <path d="M13 11.5H8.5V7"></path>
                      <path d="M8.5 11.5 13 7"></path>
                    </svg>
                  </span>
                  <span class="panel-stack-tab__step" aria-hidden="true">2</span>
                  <span class="button-label">Grammar</span>
                </button>
                <button
                  type="button"
                  class="panel-stack-tab button-with-icon"
                  id="panel-stack-tab-output"
                  data-panel-stack-tab="output"
                  data-andrews-panel="#3-authorized-result"
                  data-andrews-panel-role="authorized-result"
                  role="tab"
                  aria-selected="false"
                  aria-controls="container-tense-grid"
                >
                  <span class="button-icon" aria-hidden="true">
                    <svg viewBox="0 0 16 16" focusable="false">
                      <rect x="2.5" y="3" width="11" height="10" rx="2"></rect>
                      <path d="M2.5 6.5h11"></path>
                      <path d="M6 6.5V13"></path>
                      <path d="M9.75 6.5V13"></path>
                    </svg>
                  </span>
                  <span class="panel-stack-tab__step" aria-hidden="true">3</span>
                  <span class="button-label">Result</span>
                </button>
              </nav>
    `;
    }
    function ClassicalSourcePanel() {
      return `          <form
                class="panel-stack-pane is-active"
                id="panel-stack-pane-inputs"
                data-panel-stack-pane="inputs"
                data-andrews-stage="source"
                data-andrews-stage-label="1 Source"
                data-andrews-panel="#1-source"
                data-andrews-panel-role="source"
                data-andrews-formula-role="predicate-stem-source"
                data-classical-source-contract="source-only"
                data-classical-source-authorizes="none"
                data-classical-user-generated="source-unit"
                data-classical-machine-generated="rank-classification"
                data-classical-workbench-stage="source"
                data-classical-stage-authority="false"
                aria-labelledby="panel-stack-tab-inputs"
                autocomplete="off"
              >
                <div
                  class="form-container panel nuclear-clause-source-panel"
                  id="container-inputs"
                  data-andrews-component="nuclear-clause-source"
                  data-andrews-contains="clause-kind predicate-stem"
                  data-classical-source-contract="source-only"
                  data-classical-source-authorizes="none"
                  data-classical-user-generated="source-unit"
                  data-classical-machine-generated="rank-classification"
                  data-classical-source-layout="unified-source"

                >
                  <div class="panel-block-title">
                    <button
                      type="button"
                      class="panel-pane-nav-btn panel-pane-nav-btn--prev"
                      data-pane-nav-from="inputs"
                      data-pane-nav-direction="prev"
                      aria-label="Go to previous panel"
                      title="Previous panel"
                    >
                      <span aria-hidden="true">◀</span>
                    </button>
                    <span class="panel-block-step">1</span>
                    <h2
                      class="panel-block-text"
                      id="classical-stage-source-heading"
                      data-classical-stage-heading="source"
                    >Source</h2>
                    <div class="verb-block__top-controls">
                      <div
                        class="calc-input-mode"
                        role="group"
                        aria-label="Nuclear-clause entry"
                      >
                      </div>
                    </div>
                    <button
                      type="button"
                      class="panel-pane-nav-btn panel-pane-nav-btn--next"
                      data-pane-nav-from="inputs"
                      data-pane-nav-direction="next"
                      aria-label="Go to next panel"
                      title="Next panel"
                    >
                      <span aria-hidden="true">▶</span>
                    </button>
                  </div>
                  <div
                    class="classical-basal-unit-controls"
                    id="classical-basal-unit-controls"
                    role="group"
                    aria-label="Classical Nahuatl basal unit"
                    data-classical-basal-unit-controls="true"
                    data-panel-columns="basal-buttons"
                    data-classical-basal-unit-order="vnc nnc"
                    data-classical-basal-unit="vnc"
                  >
                    <button
                      type="button"
                      class="classical-basal-unit-button is-active"
                      data-classical-basal-unit="vnc"
                      data-classical-basal-scope="verbal-nuclear-clause"
                      data-classical-output-owner="vnc"
                      data-nuclear-clause-authority="true"
                      aria-pressed="true"
                    >
                      <span class="classical-basal-unit-button__main">VNC</span>
                      <span class="classical-basal-unit-button__sub">verbal nuclear clause</span>
                    </button>
                    <button
                      type="button"
                      class="classical-basal-unit-button"
                      data-classical-basal-unit="nnc"
                      data-classical-basal-scope="nominal-nuclear-clause"
                      data-classical-output-owner="nnc"
                      data-nuclear-clause-authority="true"
                      aria-pressed="false"
                    >
                      <span class="classical-basal-unit-button__main">NNC</span>
                      <span class="classical-basal-unit-button__sub">nominal nuclear clause</span>
                    </button>
                  </div>
                  <p class="classical-toy-stage-prompt" data-classical-toy-stage-prompt="source">
                    Type a stem, then use this Source.
                  </p>
                  <div
                    class="form-group classical-source-unit"
                    data-classical-source-unit="stem-roles-readout"
                  >
                    <section
                      class="verb-block nuclear-clause-entry"
                      id="verb-block"
                      aria-label="Classical source: stem or particle"
                      data-andrews-formula-role="stem-foundation"
                      data-classical-source-contract="stem-or-particle-source"

                    >
                      <div
                        class="verb-block__display"
                        data-classical-source-mirror="runtime-only"
                        data-classical-source-authorizes="none"
                      >
                        <span class="verb-block__mirror-label" id="classical-source-mirror-label">Committed Source</span>
                        <div class="verb-block__screen">
                          <div class="verb-input-wrap">
                            <input
                              type="text"
                              id="verb"
                              name="verb"
                              class="verb-input"
                              inputmode="text"
                              aria-labelledby="classical-source-mirror-label"
                              aria-describedby="classical-source-commit-status"
                              tabindex="-1"
                              data-andrews-input="stem-only"
                              data-andrews-formula-role="stem"
                              data-classical-source-input-role="machine-mirror"
                              data-classical-source-mirror="runtime-only"
                              readonly
                              placeholder="_"
                              autocomplete="off"
                              autocorrect="off"
                              data-lpignore="true"
                              data-1p-ignore="true"
                              autocapitalize="none"
                              spellcheck="false"
                            />
                          </div>
                      </div>
                      <div class="verb-block__hint-row">
                        <div class="verb-composer__hint" id="verb-composer-hint" aria-live="polite"></div>
                      </div>
                    </div>
                    <section
                      class="classical-nnc-source-guide"
                      id="classical-vnc-source-guide"
                      data-classical-vnc-source-guide="canonical-stems"
                      data-classical-source-contract="stem-only"
                      data-classical-source-authorizes="none"
                      aria-label="VNC built-in verbstems"
                    >
                      <label class="classical-nnc-source-guide__field">
                        <span class="classical-nnc-source-guide__label">Try an example</span>
                        <select
                          id="classical-vnc-source-stem"
                          class="classical-nnc-source-guide__select"
                          data-classical-vnc-source-stem-picker="true"
                        >
                          <option value="">Type a verbstem or choose a built-in verbstem</option>
                        </select>
                      </label>
                      <label class="classical-nnc-source-guide__field" data-classical-source-identity-control="class">
                        <span class="classical-nnc-source-guide__label">Verbstem class</span>
                        <select
                          id="classical-rule-logic-class"
                          class="classical-nnc-source-guide__select"
                          data-classical-rule-logic-control="class"
                        >
                          <option value="" selected>Choose a verbstem class</option>
                          <option value="A">A</option>
                          <option value="B">B</option>
                          <option value="C">C</option>
                          <option value="D">D</option>
                        </select>
                      </label>
                      <p id="classical-vnc-source-initial-i" class="classical-vnc-source-guide__fact" hidden aria-live="polite"></p>
                      <label id="classical-vnc-source-initial-i-choice-field" class="classical-nnc-source-guide__field" hidden>
                        <span class="classical-nnc-source-guide__label">Initial i analysis</span>
                        <select
                          id="classical-vnc-source-initial-i-choice"
                          class="classical-nnc-source-guide__select"
                          aria-describedby="classical-vnc-source-initial-i"
                        >
                          <option value="">Choose an analysis</option>
                          <option value="real">Real i</option>
                          <option value="supportive">Supportive i</option>
                          <option value="contextual">Context-sensitive i</option>
                        </select>
                      </label>
                      <p id="classical-vnc-source-lexeme-fact" class="classical-vnc-source-guide__fact" hidden aria-live="polite"></p>
                      <label id="classical-vnc-source-lexeme-choice-field" class="classical-nnc-source-guide__field" hidden>
                        <span class="classical-nnc-source-guide__label">Meaning of this source</span>
                        <select
                          id="classical-vnc-source-lexeme-choice"
                          class="classical-nnc-source-guide__select"
                          data-classical-source-constituent="source-lexeme-id"
                          data-classical-url-state-authority="false"
                          data-classical-restored-state-authority="false"
                          aria-describedby="classical-vnc-source-lexeme-fact"
                        >
                          <option value="" selected>Choose the lexical Source meaning</option>
                          <option value="cn-vnc-pachihui-pressed-down">pressed down, sunken, or settled</option>
                          <option value="cn-vnc-pachihui-satiated">full, satiated, or satisfied</option>
                        </select>
                      </label>
                      <p class="classical-nnc-source-guide__rule"><code>...-(...)</code> is transitive; <code>(...)</code> is intransitive. Choosing one enters only its verbstem; Valence and Class remain explicit Source choices.</p>
                    </section>
                    <section
                      class="classical-nnc-source-guide"
                      id="classical-nnc-source-guide"
                      data-classical-nnc-source-guide="canvas-examples"
                      data-classical-source-contract="stem-only"
                      data-classical-source-authorizes="none"
                      aria-label="Nounstem"
                      aria-hidden="true"
                      hidden
                    >
                      <label class="classical-nnc-source-guide__field">
                        <span class="classical-nnc-source-guide__label">Canonical nounstem</span>
                        <select
                          id="classical-nnc-source-example"
                          class="classical-nnc-source-guide__select"
                          data-classical-nnc-source-example="true"
                          disabled
                        >
                          <option value="">Type a nounstem or choose a canonical stem</option>
                          <optgroup label="Attested canonical Sources">
                            <option value="icn-īuh" data-classical-nnc-source-stem="icn-īuh" data-classical-nnc-source-use="attested-cell">(icn-īuh) · attested nominal cell</option>
                            <option value="Teticpac" data-classical-nnc-source-stem="Teticpac" data-classical-nnc-source-use="attested-place">(Teticpac) · attested place name</option>
                            <option value="achi īc" data-classical-nnc-source-stem="achi īc" data-classical-nnc-source-use="attested-collocation">(achi īc) · attested clause collocation</option>
                          </optgroup>
                          <optgroup label="Ordinary nounstems">
                            <option value="cal" data-classical-nnc-source-stem="cal" data-classical-nnc-source-mode="whole-stem">(cal) · house · tli class</option>
                            <option value="pah" data-classical-nnc-source-stem="pah" data-classical-nnc-source-mode="whole-stem">(pah) · medicine · tli class</option>
                            <option value="mich" data-classical-nnc-source-stem="mich" data-classical-nnc-source-mode="whole-stem">(mich) · fish · in class</option>
                            <option value="chichi" data-classical-nnc-source-stem="chichi" data-classical-nnc-source-mode="whole-stem">(chichi) · dog · 0 class</option>
                            <option value="tēuc" data-classical-nnc-source-stem="tēuc" data-classical-nnc-source-mode="whole-stem">(tēuc) · lord · tli class</option>
                            <option value="pil" data-classical-nnc-source-stem="pil" data-classical-nnc-source-mode="whole-stem">(pil) · child / noble / appendage · tli class</option>
                            <option value="tah" data-classical-nnc-source-stem="tah" data-classical-nnc-source-mode="whole-stem">(tah) · father · tli class</option>
                            <option value="ic-cāuh" data-classical-nnc-source-stem="ic-cāuh" data-classical-nnc-source-mode="whole-stem">(ic-cāuh) · younger brother · tli class</option>
                            <option value="āch-cāuh" data-classical-nnc-source-stem="āch-cāuh" data-classical-nnc-source-mode="whole-stem">(āch-cāuh) · older brother · tli class</option>
                            <option value="chān" data-classical-nnc-source-stem="chān" data-classical-nnc-source-mode="whole-stem">(chān) · home / homeland · naturally possessed</option>
                            <option value="āxcāi" data-classical-nnc-source-stem="āxcāi" data-classical-nnc-source-mode="whole-stem">(āxcāi) · property / possession · naturally possessed</option>
                            <option value="nān" data-classical-nnc-source-stem="nān" data-classical-nnc-source-mode="whole-stem">(nān) · mother · naturally possessed</option>
                            <option value="yāō" data-classical-nnc-source-stem="yāō" data-classical-nnc-source-mode="whole-stem">(yāō) · enemy · naturally possessed</option>
                            <option value="poh" data-classical-nnc-source-stem="poh" data-classical-nnc-source-mode="whole-stem">(poh) · companion / peer · naturally possessed</option>
                            <option value="yaca" data-classical-nnc-source-stem="yaca" data-classical-nnc-source-mode="whole-stem">(yaca) · nose · naturally possessed</option>
                            <option value="māi" data-classical-nnc-source-stem="māi" data-classical-nnc-source-mode="whole-stem">(māi) · hand · tl class, truncated use stem</option>
                            <option value="mix" data-classical-nnc-source-stem="mix" data-classical-nnc-source-mode="whole-stem">(mix) · cloud · never possessive literally</option>
                            <option value="quiy-a-hui" data-classical-nnc-source-stem="quiy-a-hui" data-classical-nnc-source-mode="whole-stem">(quiy-a-hui) · rain · never possessive literally</option>
                            <option value="tōnatiuh" data-classical-nnc-source-stem="tōnatiuh" data-classical-nnc-source-mode="whole-stem">(tōnatiuh) · sun · metaphorical possession available</option>
                            <option value="tle-māi" data-classical-nnc-source-stem="tle-māi" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="tle" data-classical-nnc-source-matrix="māi">(tle-māi) · fire-hand / incense ladle · compound tl class</option>
                          </optgroup>
                          <optgroup label="Adverbial nounstems">
                            <option value="nel" data-classical-nnc-source-stem="nel" data-classical-nnc-source-mode="whole-stem">(nel)</option>
                            <option value="hueli" data-classical-nnc-source-stem="hueli" data-classical-nnc-source-mode="whole-stem">(hueli)</option>
                            <option value="nēn" data-classical-nnc-source-stem="nēn" data-classical-nnc-source-mode="whole-stem">(nēn)</option>
                            <option value="mō" data-classical-nnc-source-stem="mō" data-classical-nnc-source-mode="whole-stem">(mō)</option>
                            <option value="cuēl" data-classical-nnc-source-stem="cuēl" data-classical-nnc-source-mode="whole-stem">(cuēl)</option>
                            <option value="mach" data-classical-nnc-source-stem="mach" data-classical-nnc-source-mode="whole-stem">(mach)</option>
                          </optgroup>
                          <optgroup label="Personal entities">
                            <option value="eh" data-classical-nnc-source-stem="eh" data-classical-nnc-source-mode="whole-stem">(eh) · personal simple · 1st/2nd person</option>
                            <option value="yeh" data-classical-nnc-source-stem="yeh" data-classical-nnc-source-mode="whole-stem">(yeh) · personal simple · 3rd person</option>
                            <option value="eh-huā" data-classical-nnc-source-stem="eh-huā" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="eh" data-classical-nnc-source-matrix="huā">(eh-huā) · personal compound · 1st/2nd person</option>
                            <option value="yeh-huā" data-classical-nnc-source-stem="yeh-huā" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="yeh" data-classical-nnc-source-matrix="huā">(yeh-huā) · personal compound · 3rd person</option>
                            <option value="yeh-yeh-huā" data-classical-nnc-source-stem="yeh-yeh-huā" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="yeh-yeh" data-classical-nnc-source-matrix="huā">(yeh-yeh-huā) · various kinds of entities</option>
                            <option value="eh-eh-huā" data-classical-nnc-source-stem="eh-eh-huā" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="eh-eh" data-classical-nnc-source-matrix="huā">(eh-eh-huā) · various kinds of entities</option>
                          </optgroup>
                          <optgroup label="Identity questions">
                            <option value="tl-eh" data-classical-nnc-source-stem="tl-eh" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="tl" data-classical-nnc-source-matrix="eh">(tl-eh) · what entity?</option>
                            <option value="tl-eh-huā" data-classical-nnc-source-stem="tl-eh-huā" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="tl" data-classical-nnc-source-matrix="eh-huā">(tl-eh-huā) · what entity? · compound</option>
                            <option value="cā" data-classical-nnc-source-stem="cā" data-classical-nnc-source-mode="whole-stem">(cā) · which entity?</option>
                            <option value="cā-tl-eh" data-classical-nnc-source-stem="cā-tl-eh" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="cā" data-classical-nnc-source-matrix="tl-eh">(cā-tl-eh) · which entity? · compound</option>
                            <option value="cā-tl-e-in" data-classical-nnc-source-stem="cā-tl-e-in" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="cā" data-classical-nnc-source-matrix="tl-e-in">(cā-tl-e-in) · which entity? · fused variant</option>
                            <option value="cā-tl-eh-huā" data-classical-nnc-source-stem="cā-tl-eh-huā" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="cā" data-classical-nnc-source-matrix="tl-eh-huā">(cā-tl-eh-huā) · which entity? · personal compound</option>
                            <option value="ā-0" data-classical-nnc-source-stem="ā-0" data-classical-nnc-source-mode="internal-morphemes">(ā-0) · what person?</option>
                          </optgroup>
                          <optgroup label="Demonstratives">
                            <option value="īn" data-classical-nnc-source-stem="īn" data-classical-nnc-source-mode="whole-stem">(īn) · this entity</option>
                            <option value="ōn" data-classical-nnc-source-stem="ōn" data-classical-nnc-source-mode="whole-stem">(ōn) · that entity</option>
                          </optgroup>
                          <optgroup label="Indefinites">
                            <option value="a-c-ah" data-classical-nnc-source-stem="a-c-ah" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="a-c" data-classical-nnc-source-matrix="ah">(a-c-ah) · someone</option>
                            <option value="itl-ah" data-classical-nnc-source-stem="itl-ah" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="itl" data-classical-nnc-source-matrix="ah">(itl-ah) · something</option>
                          </optgroup>
                          <optgroup label="Quantity / measure">
                            <option value="ix-qui-ch" data-classical-nnc-source-stem="ix-qui-ch" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="ix" data-classical-nnc-source-matrix="qui-ch">(ix-qui-ch) · all · qui-ch matrix</option>
                            <option value="cem-ix-qui-ch" data-classical-nnc-source-stem="cem-ix-qui-ch" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="cem-ix" data-classical-nnc-source-matrix="qui-ch">(cem-ix-qui-ch) · completely all</option>
                            <option value="quē-x-qui-ch" data-classical-nnc-source-stem="quē-x-qui-ch" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="quē-x" data-classical-nnc-source-matrix="qui-ch">(quē-x-qui-ch) · how much / many?</option>
                            <option value="quē-x-ix-qui-ch" data-classical-nnc-source-stem="quē-x-ix-qui-ch" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="quē-x-ix" data-classical-nnc-source-matrix="qui-ch">(quē-x-ix-qui-ch) · how many kinds?</option>
                            <option value="miya-qui" data-classical-nnc-source-stem="miya-qui" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="miya" data-classical-nnc-source-matrix="qui">(miya-qui) · much / many</option>
                            <option value="miya-c" data-classical-nnc-source-stem="miya-c" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="miya" data-classical-nnc-source-matrix="c">(miya-c) · much / many · c variant</option>
                            <option value="miye-qui" data-classical-nnc-source-stem="miye-qui" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="miye" data-classical-nnc-source-matrix="qui">(miye-qui) · much / many</option>
                            <option value="miye-c" data-classical-nnc-source-stem="miye-c" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="miye" data-classical-nnc-source-matrix="c">(miye-c) · much/many · qui matrix</option>
                            <option value="ce-qui" data-classical-nnc-source-stem="ce-qui" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="ce" data-classical-nnc-source-matrix="qui">(ce-qui) · one / some / part</option>
                            <option value="iz-qui" data-classical-nnc-source-stem="iz-qui" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="iz" data-classical-nnc-source-matrix="qui">(iz-quī) · singular (iz-qui) · equal amount</option>
                            <option value="quē-z-qui" data-classical-nnc-source-stem="quē-z-qui" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="quē-z" data-classical-nnc-source-matrix="qui">(quē-z-quī) · singular (quē-z-qui) · how many?</option>
                            <option value="quē-c-iz-qui" data-classical-nnc-source-stem="quē-c-iz-qui" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="quē-c-iz" data-classical-nnc-source-matrix="qui">(quē-c-iz-quī) · singular (quē-c-iz-qui) · how many each?</option>
                            <option value="a-qui" data-classical-nnc-source-stem="a-qui" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="a" data-classical-nnc-source-matrix="qui">(a-quī) · singular (a-qui) · a few</option>
                            <option value="a-chi" data-classical-nnc-source-stem="a-chi" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="a" data-classical-nnc-source-matrix="chi">(a-chī) · singular (a-chi) · a little</option>
                            <option value="mo-chi" data-classical-nnc-source-stem="mo-chi" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="mo" data-classical-nnc-source-matrix="chi">(mo-chi) · all · chi matrix</option>
                            <option value="mo-ch" data-classical-nnc-source-stem="mo-ch" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="mo" data-classical-nnc-source-matrix="ch">(mo-ch) · all · shortened variant</option>
                            <option value="mo-ch-eh-huā" data-classical-nnc-source-stem="mo-ch-eh-huā" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="mo-ch" data-classical-nnc-source-matrix="eh-huā">(mo-ch-eh-huā) · all of that entity</option>
                            <option value="ix-a-chi" data-classical-nnc-source-stem="ix-a-chi" data-classical-nnc-source-mode="embed-matrix" data-classical-nnc-source-embed="ix-a" data-classical-nnc-source-matrix="chi">(ix-a-chi) · very large amount</option>
                          </optgroup>
                        </select>
                      </label>
                      <label class="classical-nnc-source-guide__field">
                        <span class="classical-nnc-source-guide__label">Source analysis</span>
                        <select id="classical-rule-logic-nnc-source-use" class="classical-nnc-source-guide__select" data-classical-rule-logic-control="nnc-source-use">
                          <option value="nounstem">Nounstem</option>
                          <option value="two-nucleus-nnc">Two nuclear clauses</option>
                          <option value="general-use">General-use stem</option>
                          <option value="pronominal">Pronominal nounstem</option>
                          <option value="quantitative-predicate">Whole quantity predicate</option>
                          <option value="lexicalized-nnc">Lexicalized whole NNC</option>
                  <option value="attested-cell">Attested nominal cell</option>
                  <option value="attested-place">Attested place name</option>
                  <option value="attested-collocation">Attested clause collocation</option>
                        </select>
                        <small id="classical-general-use-source-note" hidden>Subtype unclaimed. Continue a saved Result.</small>
                        <small id="classical-quantitative-source-note" hidden>Class and internal form unclaimed.</small>
                      </label>
                      <label
                        class="classical-nnc-source-guide__field"
                        data-classical-nnc-authority-control="ordinary"
                        data-classical-nnc-authority-order="open-stem-class"
                        hidden
                      >
                        <span class="classical-nnc-source-guide__label">Nounstem class</span>
                        <select
                          id="classical-rule-logic-nnc-class"
                          class="classical-nnc-source-guide__select"
                          data-classical-rule-logic-control="nnc-class"
                        >
                          <option value="" selected>Choose class</option>
                          <option value="tl" hidden disabled data-classical-ownerhood-source-class="true">tl · subtype unspecified</option>
                          <option value="tli" hidden disabled data-classical-ownerhood-source-class="true">tli · subtype unspecified</option>
                          <option value="zero">0</option>
                          <option value="borrowed-name">Borrowed name · 0</option>
                          <option value="in">in</option>
                          <option value="tli-1">tli 1</option>
                          <option value="tli-2">tli 2</option>
                          <option value="tl-1-a">tl 1-A</option>
                          <option value="tl-1-b">tl 1-B</option>
                          <option value="tl-2-a">tl 2-A</option>
                          <option value="tl-2-b-a">tl 2-B (final a)</option>
                          <option value="tl-2-b-i">tl 2-B (final i)</option>
                          <option value="tl-2-c">tl 2-C</option>
                        </select>
                      </label>
                      <label class="classical-nnc-source-guide__field" data-classical-nnc-authority-control="ordinary" data-classical-nnc-authority-order="initial-i" hidden>
                        <span class="classical-nnc-source-guide__label">Nounstem initial i</span>
                        <select id="classical-rule-logic-nnc-initial-i" class="classical-nnc-source-guide__select" data-classical-rule-logic-control="nnc-initial-i">
                          <option value="real" selected>Real / retained vowel</option>
                          <option value="supportive">Supportive i in this use</option>
                        </select>
                        <small>Keep the citation spelling. Supportive i drops where the possessive boundary licenses it; real i remains.</small>
                      </label>
                      <label
                        class="classical-nnc-source-guide__field"
                        id="classical-nnc-tl2a-realization-field"
                        data-classical-nnc-authority-control="ordinary"
                        data-classical-nnc-authority-order="tl2a-realization"
                        hidden
                      >
                        <span class="classical-nnc-source-guide__label">tl 2-A realization</span>
                        <select
                          id="classical-rule-logic-nnc-tl2a-realization"
                          class="classical-nnc-source-guide__select"
                          data-classical-rule-logic-control="nnc-tl2a-realization"
                        >
                          <option value="retain-2a" selected>remain tl 2-A</option>
                          <option value="reclassify-1a">reclassify as tl 1-A</option>
                        </select>
                      </label>
                      <p class="classical-nnc-source-guide__rule">Source contains the nounstem only. Subject, State, and number remain outside (STEM). For tl 2-C, enter the compound parts with Embed + matrix.</p>
                    </section>
                    <div
                      class="classical-source-identity-controls"
                      id="classical-source-identity-controls"
                      data-classical-source-identity-controls="vnc"
                      role="group"
                      aria-label="Identified source properties"
                    >
                      <label class="classical-rule-control" data-classical-source-identity-control="valence">
                        <span class="classical-rule-control__label">Source VNC Valence</span>
                        <select
                          id="classical-rule-logic-valence"
                          data-classical-rule-logic-control="valence"
                        >
                          <option value="intransitive" selected>intransitive · no source object</option>
                          <option value="shuntline-reflexive">va ne secondary reflexive/reciprocal</option>
                          <option value="projective-human">va te nonspecific human projective</option>
                          <option value="projective-nonhuman">va tla nonspecific nonhuman projective</option>
                          <option value="specific-projective">va1-va2 specific projective</option>
                          <option value="mainline-reflexive">va1-va2 mainline reflexive/reciprocal</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-source-identity-control="voice" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Source voice</span>
                        <select
                          id="classical-rule-logic-causative-source-voice"
                          data-classical-rule-logic-control="causative-source-voice"
                          data-classical-source-constituent="source-voice"
                          aria-description="Voice of the Source VNC consumed by the causative; distinct from the later target-voice operation"
                        >
                          <option value="active" selected>active source</option>
                          <option value="passive">passive source</option>
                          <option value="impersonal">impersonal source</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-source-identity-control="nonactive-formation" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Source nonactive formation</span>
                        <select
                          id="classical-rule-logic-causative-source-nonactive"
                          data-classical-rule-logic-control="causative-source-nonactive"
                          data-classical-source-constituent="source-nonactive-formation"
                        >
                          <option value="" selected>Choose a generated source formation</option>
                        </select>
                      </label>
                    </div>
                    <div
                      class="classical-source-parts"
                      id="classical-source-parts"
                      data-classical-source-parts="user-defined"
                      data-classical-source-contract="source-only"
                      data-classical-source-authorizes="none"
                      data-classical-source-parts-mode="whole-stem"
                    >
                      <div
                        class="classical-source-parts__mode"
                        role="group"
                        aria-label="Source stem structure"
                      >
                        <button
                          type="button"
                          class="classical-source-parts__mode-button is-active"
                          data-classical-source-parts-kind="whole-stem"
                          aria-pressed="true"
                        >Stem</button>
                        <button
                          type="button"
                          class="classical-source-parts__mode-button"
                          data-classical-source-parts-kind="embed-matrix"
                          aria-pressed="false"
                        >Embed + matrix</button>
                      </div>
                      <div class="classical-source-parts__grid" data-classical-source-parts-grid>
                        <label class="classical-source-parts__field classical-source-parts__field--whole">
                          <span class="classical-source-parts__label">Stem</span>
                          <input
                            type="text"
                            id="classical-source-whole"
                            class="classical-source-parts__input"
                            data-classical-source-part-input="whole"
                            aria-describedby="classical-source-commit-status classical-source-reconstruction-note"
                            autocomplete="off"
                            autocorrect="off"
                            autocapitalize="none"
                            spellcheck="false"
                          />
                        </label>
                        <label class="classical-source-parts__field classical-source-parts__field--embed">
                          <span class="classical-source-parts__label">Embed</span>
                          <input
                            type="text"
                            id="classical-source-embed"
                            class="classical-source-parts__input"
                            data-classical-source-part-input="embed"
                            aria-describedby="classical-source-commit-status"
                            autocomplete="off"
                            autocorrect="off"
                            autocapitalize="none"
                            spellcheck="false"
                            disabled
                          />
                        </label>
                        <label class="classical-source-parts__field classical-source-parts__field--matrix">
                          <span class="classical-source-parts__label">Matrix</span>
                          <input
                            type="text"
                            id="classical-source-matrix"
                            class="classical-source-parts__input"
                            data-classical-source-part-input="matrix"
                            aria-describedby="classical-source-commit-status"
                            autocomplete="off"
                            autocorrect="off"
                            autocapitalize="none"
                            spellcheck="false"
                            disabled
                          />
                        </label>
                      </div>
                      <p
                        id="classical-source-reconstruction-note"
                        class="classical-source-reconstruction-note"
                        role="note"
                        aria-label="Source reconstruction"
                        data-classical-source-authorizes="none"
                        hidden
                      ></p>
                      <div
                        id="classical-transcription-keyboard"
                        class="classical-transcription-keyboard classical-source-parts__keyboard"
                        role="group" aria-label="Long vowels"
                        data-classical-source-authorizes="none"
                      >
                        <div id="classical-transcription-keyboard-vowels" class="classical-transcription-keyboard__keys"></div>
                      </div>
                      <div
                        id="classical-transcription-optional-controls"
                        class="classical-transcription-source__optional-controls"
                        aria-label="Writing choices"
                        hidden
                      >
                        <label id="classical-transcription-optional-result-field" class="classical-rule-control" hidden>
                          <span class="classical-rule-control__label">Writing</span>
                          <select id="classical-transcription-optional-result" data-classical-rule-logic-control="lesson2-optional-result">
                            <option value="ordinary" selected>Ordinary writing</option>
                          </select>
                        </label>
                        <label id="classical-transcription-elision-field" class="classical-rule-control classical-rule-control--checkbox" hidden>
                          <span class="classical-rule-control__label">Elide vowel</span>
                          <input id="classical-transcription-elision" type="checkbox" data-classical-checked-value="elide" data-classical-unchecked-value="keep" />
                        </label>
                      </div>
                      <div
                        class="classical-source-commit-status"
                        id="classical-source-commit-status"
                        data-classical-source-commit-status="committed"
                        data-classical-status-authority="false"
                        data-classical-source-authorizes="none"
                        role="status"
                        aria-atomic="true"
                      >
                        <span
                          class="classical-source-commit-status__badge"
                          data-classical-source-commit-badge
                        >Waiting</span>
                        <span
                          class="classical-source-commit-status__text"
                          data-classical-source-commit-message
                        >Enter a stem.</span>
                      </div>
                      <div class="classical-source-parts__commit-row">
                        <button
                          type="button"
                          id="verb-entry-apply"
                          class="verb-entry-apply-button classical-source-parts__commit-button"
                          aria-label="Use this Source"
                          aria-describedby="classical-source-commit-status"
                          aria-keyshortcuts="Enter"
                          title="Apply source (Enter or Return)"
                        >
                          <span class="classical-source-parts__commit-label">Use this Source</span>
                          <kbd class="classical-source-parts__commit-key">Enter</kbd>
                        </button>
                        <button
                          type="button"
                          id="verb-entry-clear"
                          class="classical-source-parts__clear-button"
                          aria-label="Clear source and return Build and Result to waiting"
                          aria-describedby="classical-source-commit-status"
                          title="Clear source"
                        >Clear</button>
                      </div>
                      <div
                        class="classical-source-internal-morphs"
                        id="classical-source-internal-morphs"
                        data-classical-source-internal-morphs="typed-andrews-analysis"
                        aria-label="Typed internal morphemes"
                        hidden
                      ></div>
                    </div>
                    <section
                      class="classical-source-context-controls"
                      id="classical-source-context-controls"
                      data-classical-source-context-controls="discourse-participants"
                      data-classical-source-contract="contextual-constituents"
                      data-classical-source-authorizes="context-only"
                      data-classical-url-state-authority="false"
                      data-classical-restored-state-authority="false"
                      aria-label="Speaker and participant context"
                    >
                      <div class="classical-source-context-controls__heading">
                        Speaker and participant context
                      </div>
                      <div class="classical-source-context-controls__grid">
                        <label
                          class="classical-rule-control"
                          id="classical-source-context-speaker-sex-control"
                          data-classical-source-context-applicability="vocative-interjection-or-supplementation"
                          hidden
                        >
                          <span class="classical-rule-control__label">Speaker sex</span>
                          <select
                            id="classical-source-context-speaker-gender"
                            data-classical-source-context-constituent="speaker-gender"
                          >
                            <option value="unspecified" selected>not specified</option>
                            <option value="male">man</option>
                            <option value="female">woman</option>
                          </select>
                        </label>
                        <label class="classical-rule-control">
                          <span class="classical-rule-control__label">Speaker in referenced group</span>
                          <select
                            id="classical-source-context-group-membership"
                            data-classical-source-context-constituent="speaker-group-membership"
                          >
                            <option value="unspecified" selected>not specified</option>
                            <option value="member">member</option>
                            <option value="nonmember">not a member</option>
                          </select>
                        </label>
                        <label class="classical-rule-control">
                          <span class="classical-rule-control__label">Known member with named third party</span>
                          <select
                            id="classical-source-context-named-partner"
                            data-classical-source-context-constituent="named-partner-known-participant"
                            aria-describedby="classical-source-context-named-partner-help"
                          >
                            <option value="none" selected>none specified</option>
                            <option value="speaker">speaker</option>
                            <option value="addressee">addressee</option>
                            <option value="third-person">known third person</option>
                          </select>
                          <span
                            class="classical-source-context-controls__help"
                            id="classical-source-context-named-partner-help"
                          >The captured supplement supplies the named third party.</span>
                        </label>
                      </div>
                    </section>
                    <section
                      class="classical-nnc-source-analysis classical-construction-source-controls"
                      id="classical-construction-source-controls"
                      data-classical-construction-source-controls="true"
                      data-classical-source-authorizes="typed-user-choices-only"
                      aria-label="Typed Classical construction source"
                    >
                      <div class="classical-nnc-source-analysis__grid">
                        <label class="classical-rule-control" id="classical-construction-operation-field">
                          <span class="classical-rule-control__label">Operation for this Source</span>
                          <select id="classical-construction-operation" data-classical-rule-logic-control="nominal-construction-operation">
                            <option value="none" data-classical-source-unit="any" data-classical-application-operation="direct" data-classical-grammar-operation="standard formation" data-classical-result-unit="same" selected>Standard formation</option>
                            <option
                              value="deverbal-nnc"
                              data-classical-source-unit="any"
                              data-classical-application-operation="nnc:deverbal-construction"
                              data-classical-grammar-operation="deverbal nominalization or characteristic patientive"
                              data-classical-result-unit="nnc"
                            >Source → deverbal nominalization or characteristic patientive → NNC Result</option>
                            <option value="adverbial-nuclear" data-classical-source-unit="any" data-classical-application-operation="nnc:adverbial" data-classical-grammar-operation="adverbial use" data-classical-result-unit="nnc-or-vnc">Source → adverbial use → NNC or VNC Result</option>
                            <optgroup label="Operations from a VNC Source" data-classical-operation-source-group="vnc">
                            <option value="nominal-embed-vnc" data-classical-source-unit="vnc" data-classical-application-operation="grammar:nominal-construction" data-classical-grammar-operation="nominal embedding" data-classical-result-unit="vnc">VNC Source → nominal embedding → VNC Result</option>
                            <option value="attitude-vnc" data-classical-source-unit="vnc" data-classical-application-operation="vnc:derivational-operation" data-classical-grammar-operation="attitude formation" data-classical-result-unit="vnc">VNC Source → honorific, reverential, or pejorative formation → VNC Result</option>
                            </optgroup>
                            <optgroup label="Operations from an NNC Source" data-classical-operation-source-group="nnc">
                            <option value="compound-nnc" data-classical-source-unit="nnc" data-classical-application-operation="grammar:nominal-construction" data-classical-grammar-operation="nominal compounding" data-classical-result-unit="nnc">NNC Source → nominal compounding → NNC Result</option>
                            <option value="affective-nnc" data-classical-source-unit="nnc" data-classical-application-operation="grammar:nominal-construction" data-classical-grammar-operation="affective formation" data-classical-result-unit="nnc">NNC Source → affective formation → NNC Result</option>
                            <option value="adjectival-nnc" data-classical-source-unit="nnc" data-classical-application-operation="grammar:nominal-construction" data-classical-grammar-operation="change quality" data-classical-result-unit="nnc">Change quality</option>
                            <option value="cardinal-numeral-nnc" data-classical-source-unit="nnc" data-classical-application-operation="grammar:nominal-construction" data-classical-grammar-operation="cardinal-number construction" data-classical-result-unit="nnc-or-vnc">NNC Source → cardinal-number construction → NNC or VNC Result</option>
                            <option value="calendar-date-nnc" data-classical-source-unit="nnc" data-classical-application-operation="grammar:nominal-construction" data-classical-grammar-operation="calendar date" data-classical-result-unit="nnc">Calendar date</option>
                            <option value="personal-name-nnc" data-classical-source-unit="nnc" data-classical-application-operation="nnc:personal-name" data-classical-grammar-operation="personal-name formation" data-classical-result-unit="nnc">NNC Source → personal-name formation → NNC Result</option>
${renderPlaceGentilicNncOptions("classical-construction-operation")}
                            <option value="denominal-vnc" data-classical-source-unit="nnc" data-classical-application-operation="vnc:denominal" data-classical-grammar-operation="denominal verbalization" data-classical-result-unit="vnc">NNC Source → denominal verbalization → VNC Result</option>
                            </optgroup>
                          </select>
                        </label>

                        <div
                          class="classical-construction-source-analysis-controls"
                          id="classical-construction-source-analysis-controls"
                          data-classical-construction-source-analysis-controls="true"
                          aria-label="Source analysis choices"
                          hidden
                        ></div>
                        <div
                          class="classical-construction-controls"
                          id="classical-construction-controls"
                          data-classical-construction-grammar-controls="true"
                          data-classical-stage-authority="false"
                        >
                        <label class="classical-rule-control" data-construction-for="calendar-date-nnc" hidden>
                          <span class="classical-rule-control__label">Date spelling</span>
                          <select id="classical-calendar-boundary" data-classical-rule-logic-control="calendar-boundary">
                            <option value="">Choose date spelling</option>
                            <option value="double-nucleus">Two words</option>
                            <option value="single-nucleus">One word</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="place-gentilic-nnc" hidden>
                          <span class="classical-rule-control__label">Place / gentilic result</span>
                          <select id="classical-place-gentilic-result-kind" data-classical-rule-logic-control="place-gentilic-result-kind">
${renderPlaceGentilicNncOptions("classical-place-gentilic-result-kind")}
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="place-gentilic-nnc" hidden>
                          <span class="classical-rule-control__label">Possessive number ending</span>
                          <select id="classical-gentilic-collectivity-ending" data-classical-rule-logic-control="gentilic-collectivity-ending">
${renderPlaceGentilicNncOptions("classical-gentilic-collectivity-ending")}
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="place-gentilic-nnc" hidden>
                          <span class="classical-rule-control__label">Formation</span>
                          <select id="classical-place-gentilic-formation" data-classical-rule-logic-control="place-gentilic-formation">
${renderPlaceGentilicNncOptions("classical-place-gentilic-formation")}
                          </select>
                        </label>
                        <label class="classical-rule-control" hidden>
                          <span class="classical-rule-control__label">Gentilic head</span>
                          <select id="classical-place-gentilic-head" data-classical-rule-logic-control="place-gentilic-head" disabled>
                            <option value="" selected disabled>Choose a gentilic head</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="place-gentilic-nnc" hidden>
                          <span class="classical-rule-control__label">Place matrix</span>
                          <select id="classical-gentilic-source-place-matrix" data-classical-rule-logic-control="gentilic-source-place-matrix">
${renderPlaceGentilicNncOptions("classical-gentilic-source-place-matrix")}
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="place-gentilic-nnc" hidden>
                          <span class="classical-rule-control__label">Structural analysis</span>
                          <select id="classical-place-affective-analysis" data-classical-rule-logic-control="place-affective-analysis">
${renderPlaceGentilicNncOptions("classical-place-affective-analysis")}
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="place-gentilic-nnc" hidden>
                          <span class="classical-rule-control__label">Affective matrix</span>
                          <select id="classical-place-affective-matrix" data-classical-rule-logic-control="place-affective-matrix">
${renderPlaceGentilicNncOptions("classical-place-affective-matrix")}
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="place-gentilic-nnc" hidden>
                          <span class="classical-rule-control__label">Profession / title record</span>
                          <select id="classical-place-gentilic-lexical-record" data-classical-rule-logic-control="place-gentilic-lexical-record">
${renderPlaceGentilicNncOptions("classical-place-gentilic-lexical-record")}
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="denominal-vnc" hidden>
                          <span class="classical-rule-control__label">Denominal operation</span>
                          <select id="classical-denominal-vnc-operation" data-classical-rule-logic-control="denominal-vnc-operation">
                            <option value="">select a licensed operation</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="denominal-vnc" data-denominal-vnc-operation-path="true" hidden>
                          <span class="classical-rule-control__label">Licensed source path and stem class</span>
                          <select id="classical-denominal-vnc-operation-path" data-classical-rule-logic-control="denominal-vnc-operation-path">
                            <option value="">enter a source stem</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="denominal-vnc" data-denominal-vnc-stem-shape="true" hidden>
                          <span class="classical-rule-control__label">Stem shape</span>
                          <select id="classical-denominal-vnc-stem-shape" data-classical-rule-logic-control="denominal-vnc-stem-shape">
                            <option value="">Choose stem shape</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="denominal-vnc" hidden>
                          <span class="classical-rule-control__label">Temporal reading</span>
                          <select id="classical-denominal-vnc-temporal-reading" data-classical-rule-logic-control="denominal-vnc-temporal-reading" disabled></select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="denominal-vnc" data-denominal-vnc-source-subject="true" hidden>
                          <span class="classical-rule-control__label">Source subject</span>
                          <select id="classical-denominal-vnc-source-subject" data-classical-rule-logic-control="denominal-vnc-source-subject">
                            <option value="1sg">1sg</option>
                            <option value="2sg">2sg</option>
                            <option value="3sg" selected>3sg</option>
                            <option value="1pl">1pl</option>
                            <option value="2pl">2pl</option>
                            <option value="3pl">3pl</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="denominal-vnc" data-denominal-vnc-source-possessor="true" hidden>
                          <span class="classical-rule-control__label">Source possessor</span>
                          <select id="classical-denominal-vnc-source-possessor" data-classical-rule-logic-control="denominal-vnc-source-possessor">
                            <option value="1sg">1sg</option>
                            <option value="2sg">2sg</option>
                            <option value="3sg" selected>3sg</option>
                            <option value="1pl">1pl</option>
                            <option value="2pl">2pl</option>
                            <option value="3pl">3pl</option>
                            <option value="te" hidden disabled>tē · nonspecific human</option>
                            <option value="tla" hidden disabled>tla · nonspecific nonhuman</option>
                            <option value="3common" hidden disabled>3 common · nonanimate target</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="denominal-vnc" data-denominal-vnc-result-object="1" hidden>
                          <span class="classical-rule-control__label">Result object</span>
                          <select id="classical-denominal-vnc-result-object-1" data-classical-rule-logic-control="denominal-vnc-result-object-1">
                            <option value="1sg">1sg</option>
                            <option value="2sg">2sg</option>
                            <option value="3sg" selected>3sg</option>
                            <option value="1pl">1pl</option>
                            <option value="2pl">2pl</option>
                            <option value="3pl">3pl</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="denominal-vnc" data-denominal-vnc-result-object="2" hidden>
                          <span class="classical-rule-control__label">Second result object</span>
                          <select id="classical-denominal-vnc-result-object-2" data-classical-rule-logic-control="denominal-vnc-result-object-2">
                            <option value="1sg">1sg</option>
                            <option value="2sg">2sg</option>
                            <option value="3sg" selected>3sg</option>
                            <option value="1pl">1pl</option>
                            <option value="2pl">2pl</option>
                            <option value="3pl">3pl</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="personal-name-nnc" hidden>
                          <span class="classical-rule-control__label">Source structure</span>
                          <select id="classical-personal-name-source-family" data-classical-rule-logic-control="personal-name-source-family">
                            <option value="preterit-agentive" selected>preterit agentive NNC</option>
                            <option value="preterit-as-present-agentive">preterit-as-present agentive NNC</option>
                            <option value="present-agentive">present agentive NNC</option>
                            <option value="customary-present-agentive">customary-present agentive NNC</option>
                            <option value="purposive-past-agentive">purposive past agentive NNC</option>
                            <option value="reflexive-preterit-agentive">reflexive preterit agentive NNC</option>
                            <option value="passive-preterit-patientive">passive preterit patientive NNC</option>
                            <option value="impersonal-preterit-agentive">impersonal preterit agentive NNC</option>
                            <option value="absolutive-state-nnc">absolutive-state NNC</option>
                            <option value="absolutive-state-truncated-inner-number">already shortened absolutive NNC</option>
                            <option value="possessive-state-nnc">possessive-state NNC</option>
                            <option value="subject-supplementation">subject-supplementation unit</option>
                            <option value="possessor-supplementation">possessor-supplementation unit</option>
                            <option value="adjectival-modification">adjectival-modification unit</option>
                            <option value="adverbial-modification">adverbial-modification unit</option>
                            <option value="calendar-double-nucleus">calendar · double nucleus</option>
                            <option value="calendar-single-nucleus">calendar · single nucleus</option>
                            <option value="calendar-day-sign">calendar · day sign</option>
                            <option value="calendar-personalizing-thing">calendar · personalizing a thing</option>
                            <option value="conjunctorless-personal-name-unit">conjunctorless personal-name unit</option>
                            <option value="opaque-quoted-inner">quoted personal name · inner analysis unavailable</option>
                            <option value="opaque-quoted-designation">quoted designation · name itself</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="personal-name-nnc" hidden>
                          <span class="classical-rule-control__label">Affective operation</span>
                          <select id="classical-personal-name-affective-scope" data-classical-rule-logic-control="personal-name-affective-scope">
                            <option value="none" selected>none</option>
                            <option value="inner-source">apply within the inner source</option>
                            <option value="outer-name">apply to the complete outer name</option>
                            <option value="general-use-agentive">general-use agentive honorific</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="personal-name-nnc" data-personal-name-affective-matrix="true" hidden>
                          <span class="classical-rule-control__label">Affective matrix</span>
                          <select id="classical-personal-name-affective-matrix" data-classical-rule-logic-control="personal-name-affective-matrix">
                            <option value="tzin" selected>tzin</option>
                            <option value="tz">tz</option>
                            <option value="ton">ton</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="personal-name-nnc" data-personal-name-customary-final-i hidden>
                          <span class="classical-rule-control__label">Customary ending</span>
                          <select id="classical-personal-name-customary-final-i" data-classical-rule-logic-control="personal-name-customary-final-i">
                            <option value="preserve">Keep -ni</option>
                            <option value="drop">Shorten to -n</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="personal-name-nnc" data-personal-name-reranking="true" hidden>
                          <span class="classical-rule-control__label">Reranking</span>
                          <select
                            id="classical-personal-name-reranking"
                            data-classical-rule-logic-control="personal-name-reranking"
                            aria-describedby="classical-personal-name-sentence-operation-status"
                          >
                            <option value="">Loading licensed reranking routes…</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="personal-name-nnc" data-personal-name-sentence-operation="true" hidden>
                          <span class="classical-rule-control__label">Sentence operation</span>
                          <select
                            id="classical-personal-name-sentence-operation"
                            data-classical-rule-logic-control="personal-name-sentence-operation"
                            aria-describedby="classical-personal-name-sentence-operation-status"
                          >
                            <option value="">No sentence continuation</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="personal-name-nnc" hidden>
                          <span>Locative matrix</span>
                          <input id="classical-personal-name-locative-matrix" data-classical-rule-logic-control="personal-name-locative-matrix" type="text" autocomplete="off" disabled>
                        </label>
                        <p
                          class="classical-rule-control"
                          data-construction-for="personal-name-nnc"
                          id="classical-personal-name-sentence-operation-status"
                          data-classical-source-authorizes="none"
                          aria-live="polite"
                          hidden
                        ></p>
                        <p class="classical-rule-control" data-construction-for="personal-name-nnc" id="classical-personal-name-derived-facts" data-classical-source-authorizes="none" aria-live="polite" hidden></p>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" hidden>
                          <span class="classical-rule-control__label">NNC operation</span>
                          <select id="classical-deverbal-nnc-family" data-classical-rule-logic-control="deverbal-nnc-family">
                            <option value="predicate-nominalization" selected>predicate nominalization</option>
                            <option value="predicate-citation">nominal citation</option>
                            <option value="deverbal-action">action noun</option>
                            <option value="nominal-continuation">action noun → NNC compound</option>
                            <option value="verbal-continuation">action noun → VNC compound</option>
                            <option value="patientive">patientive or characteristic noun</option>
                            <option value="patientive-embed-continuation">patientive Result → compound embed</option>
                            <option value="patientive-matrix-continuation">patientive Result → NNC compound</option>
                            <option value="ownerhood">ownerhood</option>
                            <option value="vocative">vocative boundary</option>
                            <option value="double-nucleus-ownerhood">two-nucleus ownerhood</option>
                          </select>
                        </label>
                        <section id="classical-double-nucleus-source" class="classical-rule-control classical-double-nucleus-source" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="double-nucleus-ownerhood" aria-label="Two-nucleus Source analysis" hidden>
                          <h4 class="classical-rule-control__label">Two-nucleus Source</h4>
                          <div class="classical-double-nucleus-source__nuclei">
                            <fieldset><legend>Supplement · first</legend>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Nounstem</span><input id="classical-double-nucleus-supplement-stem" class="classical-source-parts__input" type="text" data-classical-rule-logic-control="double-nucleus-supplement-stem" autocomplete="off" autocapitalize="none" spellcheck="false" /></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Class</span><select id="classical-double-nucleus-supplement-class" data-classical-rule-logic-control="double-nucleus-supplement-class"><option value="">Choose class</option><option value="zero">0</option><option value="borrowed-name">Borrowed name · 0</option><option value="in">in</option><option value="tli-1">tli 1</option><option value="tli-2">tli 2</option><option value="tl-1-a">tl 1-A</option><option value="tl-1-b">tl 1-B</option><option value="tl-2-a">tl 2-A</option><option value="tl-2-b-a">tl 2-B (final a)</option><option value="tl-2-b-i">tl 2-B (final i)</option><option value="tl-2-c">tl 2-C</option></select></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Subject</span><select id="classical-double-nucleus-supplement-subject" data-classical-rule-logic-control="double-nucleus-supplement-subject"><option value="3sg">third singular</option><option value="3common">third common · nonanimate</option><option value="1sg">first singular</option><option value="2sg">second singular</option><option value="1pl">first plural</option><option value="2pl">second plural</option><option value="3pl">third plural</option></select></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Reference</span><select id="classical-double-nucleus-supplement-humanness" data-classical-rule-logic-control="double-nucleus-supplement-humanness"><option value="human">human</option><option value="nonhuman">nonhuman</option></select></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">State</span><select id="classical-double-nucleus-supplement-state" data-classical-rule-logic-control="double-nucleus-supplement-state"><option value="absolutive">absolutive</option><option value="possessive">possessive</option></select></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Possessor</span><select id="classical-double-nucleus-supplement-possessor" data-classical-rule-logic-control="double-nucleus-supplement-possessor"><option value="3sg">third singular</option><option value="3common">third common</option><option value="1sg">first singular</option><option value="2sg">second singular</option><option value="1pl">first plural</option><option value="2pl">second plural</option><option value="3pl">third plural</option><option value="nonspecific-human">someone</option><option value="nonspecific-nonhuman">something</option><option value="reciprocal">each other</option></select></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Plural connector</span><select id="classical-double-nucleus-supplement-plural" data-classical-rule-logic-control="double-nucleus-supplement-plural"><option value="">Choose ending</option><option value="sounded">sounded ending</option><option value="t-in">-tin</option><option value="silent-silent">silent ending</option><option value="silent">silent inherited ending</option><option value="m-eh">-meh</option><option value="0-h">-h</option><option value="hu-ān">-huān (automatic)</option></select></label>
                            </fieldset>
                            <fieldset><legend>Principal · second</legend>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Nounstem</span><input id="classical-double-nucleus-principal-stem" class="classical-source-parts__input" type="text" data-classical-rule-logic-control="double-nucleus-principal-stem" autocomplete="off" autocapitalize="none" spellcheck="false" /></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Class</span><select id="classical-double-nucleus-principal-class" data-classical-rule-logic-control="double-nucleus-principal-class"><option value="">Choose class</option><option value="zero">0</option><option value="borrowed-name">Borrowed name · 0</option><option value="in">in</option><option value="tli-1">tli 1</option><option value="tli-2">tli 2</option><option value="tl-1-a">tl 1-A</option><option value="tl-1-b">tl 1-B</option><option value="tl-2-a">tl 2-A</option><option value="tl-2-b-a">tl 2-B (final a)</option><option value="tl-2-b-i">tl 2-B (final i)</option><option value="tl-2-c">tl 2-C</option></select></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Subject</span><select id="classical-double-nucleus-principal-subject" data-classical-rule-logic-control="double-nucleus-principal-subject"><option value="3sg">third singular</option><option value="3common">third common · nonanimate</option><option value="1sg">first singular</option><option value="2sg">second singular</option><option value="1pl">first plural</option><option value="2pl">second plural</option><option value="3pl">third plural</option></select></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Reference</span><select id="classical-double-nucleus-principal-humanness" data-classical-rule-logic-control="double-nucleus-principal-humanness"><option value="human">human</option><option value="nonhuman">nonhuman</option></select></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">State</span><select id="classical-double-nucleus-principal-state" data-classical-rule-logic-control="double-nucleus-principal-state"><option value="absolutive">absolutive</option><option value="possessive">possessive</option></select></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Possessor</span><select id="classical-double-nucleus-principal-possessor" data-classical-rule-logic-control="double-nucleus-principal-possessor"><option value="3sg">third singular</option><option value="3common">third common</option><option value="1sg">first singular</option><option value="2sg">second singular</option><option value="1pl">first plural</option><option value="2pl">second plural</option><option value="3pl">third plural</option><option value="nonspecific-human">someone</option><option value="nonspecific-nonhuman">something</option><option value="reciprocal">each other</option></select></label>
                              <label class="classical-rule-control"><span class="classical-rule-control__label">Plural connector</span><select id="classical-double-nucleus-principal-plural" data-classical-rule-logic-control="double-nucleus-principal-plural"><option value="">Choose ending</option><option value="sounded">sounded ending</option><option value="t-in">-tin</option><option value="silent-silent">silent ending</option><option value="silent">silent inherited ending</option><option value="m-eh">-meh</option><option value="0-h">-h</option><option value="hu-ān">-huān (automatic)</option></select></label>
                            </fieldset>
                          </div>
                          <label class="classical-rule-control"><span class="classical-rule-control__label">Source analysis</span><select id="classical-double-nucleus-analysis" data-classical-rule-logic-control="double-nucleus-analysis"><option value="" selected>Choose analysis</option><option value="fixed-order-possessor-supplementation">Fixed order · supplementary possessor</option><option value="fixed-order-subject-supplementation">Fixed order · supplementary subject</option></select></label>
                        </section>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="predicate-nominalization" hidden>
                          <span class="classical-rule-control__label">Nominalization</span>
                          <select id="classical-deverbal-nnc-nominalization-kind" data-classical-rule-logic-control="deverbal-nnc-nominalization-kind">
                            <option value="preterit-agentive" selected>preterit agentive</option>
                            <option value="preterit-patientive">preterit patientive</option>
                            <option value="customary-agentive-reanalysis">customary agentive reanalysis</option>
                            <option value="customary-agentive-full">customary fully nominal agentive</option>
                            <option value="customary-patientive">customary patientive</option>
                            <option value="instrumentive">instrumentive</option>
                            <option value="instrumentive-full">fully nominal instrumentive</option>
                            <option value="present-agentive">present agentive</option>
                            <option value="future-agentive">future agentive</option>
                            <option value="passive-action">passive action</option>
                            <option value="active-action">active action</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-action-reference hidden>
                          <span class="classical-rule-control__label">Reference</span>
                          <select id="classical-deverbal-nnc-action-reference" data-classical-rule-logic-control="deverbal-nnc-action-reference">
                            <option value="action">action or state</option>
                            <option value="human-metaphor">human metaphor</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="predicate-nominalization" hidden>
                          <span class="classical-rule-control__label">Preterit source analysis</span>
                          <select id="classical-deverbal-nnc-preterit-source-analysis" data-classical-rule-logic-control="deverbal-nnc-preterit-source-analysis">
                            <option value="ordinary">ordinary</option>
                            <option value="obsolete-root">obsolete root</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="predicate-nominalization" hidden>
                          <span class="classical-rule-control__label">Spelling</span>
                          <select id="classical-deverbal-nnc-nominal-spelling" data-classical-rule-logic-control="deverbal-nnc-nominal-spelling">
                            <option value="productive">Regular form</option>
                            <option value="retained-lexical">Andrews's retained spelling</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-predicate-activation="true" hidden>
                          <span class="classical-rule-control__label">Supplementary object activation</span>
                          <select id="classical-deverbal-nnc-activated-object-person" data-classical-rule-logic-control="deverbal-nnc-activated-object-person">
                            <option value="" selected>remain within the nominalized predicate</option>
                            <option value="1sg">activate 1st singular</option>
                            <option value="2sg">activate 2nd singular</option>
                            <option value="3sg">activate 3rd singular</option>
                            <option value="1pl">activate 1st plural</option>
                            <option value="2pl">activate 2nd plural</option>
                            <option value="3pl">activate 3rd plural</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-preterit-agentive-number="true" hidden>
                          <span class="classical-rule-control__label">Agentive number realization</span>
                          <select id="classical-deverbal-nnc-number-connector" data-classical-rule-logic-control="deverbal-nnc-number-connector">
                            <option value="qui" selected>qui</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-preterit-agentive-affinity="true" hidden>
                          <span class="classical-rule-control__label">Plural agentive shape</span>
                          <select id="classical-deverbal-nnc-affinity" data-classical-rule-logic-control="deverbal-nnc-affinity">
                            <option value="plain" selected>plain</option>
                            <option value="affinity">affinity</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-preterit-agentive-variant="true" hidden>
                          <span class="classical-rule-control__label">Preterit agentive form</span>
                          <select id="classical-deverbal-nnc-preterit-agentive-variant" data-classical-rule-logic-control="deverbal-nnc-preterit-agentive-variant">
                            <option value="ordinary" selected>ordinary</option>
                            <option value="archaic-que">archaic quē form</option>
                            <option value="yauh-ti-owner">yauh with internal ti possessor</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" hidden>
                          <span class="classical-rule-control__label">Agentive boundary spelling</span>
                          <select id="classical-deverbal-nnc-boundary-spelling" data-classical-rule-logic-control="deverbal-nnc-boundary-spelling">
                            <option value="regular" selected>regular</option>
                            <option value="delabialized">delabialized</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc,compound-nnc,affective-nnc,nominal-embed-vnc" data-deverbal-final-i-boundary="true" hidden>
                          <span class="classical-rule-control__label">Final i at boundary</span>
                          <select id="classical-deverbal-nnc-final-i-boundary" data-classical-rule-logic-control="deverbal-nnc-final-i-boundary">
                            <option value="preserve" selected>preserve i</option>
                            <option value="drop-compound">drop before a compound boundary</option>
                            <option value="drop-vocative">drop before a vocative boundary</option>
                            <option value="drop-possessive-singular" hidden disabled>drop in a singular possessed noun</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="deverbal-action" hidden>
                          <span class="classical-rule-control__label">Action formation</span>
                          <select id="classical-deverbal-nnc-action-kind" data-classical-rule-logic-control="deverbal-nnc-action-kind">
                            <option value="active-action" selected>active action</option>
                            <option value="potential-patient">potential patient</option>
                            <option value="impersonal-general-action">impersonal general action</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="deverbal-action,nominal-continuation,verbal-continuation" hidden>
                          <span class="classical-rule-control__label">Action suffix</span>
                          <select id="classical-deverbal-nnc-action-suffix" data-classical-rule-logic-control="deverbal-nnc-action-suffix">
                            <option value="liz" selected>liz</option>
                            <option value="z">z</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="nominal-continuation,verbal-continuation" hidden>
                          <span class="classical-rule-control__label">Compound matrix stem</span>
                          <input id="classical-deverbal-nnc-continuation-matrix-stem" data-classical-rule-logic-control="deverbal-nnc-continuation-matrix-stem" type="text" autocomplete="off" spellcheck="false" placeholder="type matrix stem">
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="nominal-continuation" hidden>
                          <span class="classical-rule-control__label">Matrix noun class</span>
                          <select id="classical-deverbal-nnc-continuation-matrix-noun-class" data-classical-rule-logic-control="deverbal-nnc-continuation-matrix-noun-class">
                            <option value="" selected>choose class</option>
                            <option value="zero">0</option>
                            <option value="tl">tl</option>
                            <option value="tli">tli</option>
                            <option value="in">in</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="verbal-continuation" hidden>
                          <span class="classical-rule-control__label">Embed–matrix relation</span>
                          <select id="classical-deverbal-nnc-continuation-relation" data-classical-rule-logic-control="deverbal-nnc-continuation-relation">
                            <option value="adverb" selected>adverbial relation</option>
                            <option value="complement">matrix-object complement</option>
                            <option value="object">incorporated object</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="verbal-continuation" hidden>
                          <span class="classical-rule-control__label">Matrix verb class</span>
                          <select id="classical-deverbal-nnc-continuation-matrix-verb-class" data-classical-rule-logic-control="deverbal-nnc-continuation-matrix-verb-class">
                            <option value="A" selected>A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                            <option value="D">D</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="verbal-continuation" hidden>
                          <span class="classical-rule-control__label">Matrix valence</span>
                          <select id="classical-deverbal-nnc-continuation-matrix-valence" data-classical-rule-logic-control="deverbal-nnc-continuation-matrix-valence">
                            <option value="intransitive" selected>intransitive</option>
                            <option value="single-object">single object</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="predicate-nominalization,deverbal-action,nominal-continuation,verbal-continuation,patientive,patientive-embed-continuation,patientive-matrix-continuation" hidden>
                          <span class="classical-rule-control__label">Stem realization</span>
                          <select id="classical-deverbal-nnc-action-stem-variant" data-classical-rule-logic-control="deverbal-nnc-action-stem-variant">
                            <option value="" selected>use the lexically licensed default</option>
                            <option value="none">retain the source stem</option>
                            <option value="ca-to-qui">ca → qui</option>
                            <option value="hua-to-hui">hua → hui</option>
                            <option value="ci-to-xi">ci → xi</option>
                            <option value="ti-to-chi">ti → chi</option>
                            <option value="tzi-to-chi">tzi → chi</option>
                            <option value="root-plus-ya-delete">delete root + ya</option>
                            <option value="denominal-ya-delete">delete denominal ya</option>
                            <option value="supportive-i-drop">drop supportive i after ne</option>
                            <option value="supportive-i-retain">retain supportive i after ne</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="patientive,patientive-embed-continuation,patientive-matrix-continuation" hidden>
                          <span class="classical-rule-control__label">Patientive source</span>
                          <select id="classical-deverbal-nnc-patientive-family" data-classical-rule-logic-control="deverbal-nnc-patientive-family">
                            <option value="passive-core" selected>passive core</option>
                            <option value="impersonal-core">impersonal core</option>
                            <option value="reconstructed-nonactive-core" hidden disabled>reconstructed nonactive base</option>
                            <option value="perfective-active-core">perfective active core</option>
                            <option value="imperfective-active-core">imperfective active core</option>
                            <option value="root-or-stock">root or stock</option>
                            <option value="preterit-agentive-characteristic-property">preterit-agentive characteristic property</option>
                            <option value="characteristic-property">characteristic property</option>
                          </select>
                        </label>
                        <span id="classical-deverbal-nnc-reconstructed-source" class="classical-rule-control__hint" data-construction-for="deverbal-nnc" hidden></span>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-analogy="true" hidden>
                          <span class="classical-rule-control__label">Patientive analogy</span>
                          <select id="classical-deverbal-nnc-patientive-analogy" data-classical-rule-logic-control="deverbal-nnc-patientive-analogy">
                            <option value="impersonal" selected>impersonal</option>
                            <option value="passive">passive</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-noun-class="true" hidden>
                          <span class="classical-rule-control__label">Stem shape</span>
                          <select id="classical-deverbal-nnc-patientive-noun-class" data-classical-rule-logic-control="patientive-noun-source-class">
                            <option value="">Choose a stem shape</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-ownerhood-patientive-reading="true" hidden>
                          <span class="classical-rule-control__label">Acquired relation</span>
                          <select id="classical-deverbal-nnc-ownerhood-patientive-reading" data-classical-rule-logic-control="ownerhood-patientive-reading">
                            <option value="">Choose a relation</option>
                            <option value="acquired-family">family member</option>
                            <option value="acquired-slave">slave</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="patientive,patientive-embed-continuation,patientive-matrix-continuation" hidden>
                          <span class="classical-rule-control__label">Nounstem relation</span>
                          <select id="classical-deverbal-nnc-patientive-stem-relation" data-classical-rule-logic-control="deverbal-nnc-patientive-stem-relation">
                            <option value="plain" selected>plain</option>
                            <option value="affinity">affinity</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-passive-human-realization="true" hidden>
                          <span class="classical-rule-control__label">Surviving tē in double-object patientive</span>
                          <select id="classical-deverbal-nnc-passive-human-realization" data-classical-rule-logic-control="deverbal-nnc-passive-human-realization">
                            <option value="retain" selected>retain</option>
                            <option value="delete">delete</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-contrast="true" hidden>
                          <span class="classical-rule-control__label">Patientive referent</span>
                          <select id="classical-deverbal-nnc-patientive-contrast" data-classical-rule-logic-control="deverbal-nnc-patientive-contrast">
                            <option value="" selected>Choose the intended referent</option>
                            <option value="regular-human-tla">human · regular tla</option>
                            <option value="anomalous-nonhuman-te">nonhuman or abstract · anomalous tē</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-compound-relation="true" hidden>
                          <span class="classical-rule-control__label">Compound Source relation</span>
                          <select id="classical-deverbal-nnc-patientive-compound-relation" data-classical-rule-logic-control="deverbal-nnc-patientive-compound-relation">
                            <option value="" selected>Choose how the embed relates to the matrix</option>
                            <option value="adverbial-embed">adverbial embed</option>
                            <option value="incorporated-object">incorporated object</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-matrix-continuation="true" hidden>
                          <span class="classical-rule-control__label">Compound embed stem</span>
                          <input id="classical-deverbal-nnc-patientive-matrix-embed-stem" data-classical-rule-logic-control="deverbal-nnc-patientive-matrix-embed-stem" type="text" autocomplete="off" spellcheck="false" placeholder="type nounstem embed">
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-matrix-continuation="true" hidden>
                          <span class="classical-rule-control__label">Source class (if known)</span>
                          <select id="classical-deverbal-nnc-patientive-matrix-embed-class" data-classical-rule-logic-control="deverbal-nnc-patientive-matrix-embed-class">
                            <option value="" selected>Not specified</option>
                            <option value="zero">0</option>
                            <option value="in">in</option>
                            <option value="tli-1">tli-1</option>
                            <option value="tli-2">tli-2</option>
                            <option value="tl-1-a">tl-1-a</option>
                            <option value="tl-1-b">tl-1-b</option>
                            <option value="tl-2-a">tl-2-a</option>
                            <option value="tl-2-b-a">tl-2-b · final a</option>
                            <option value="tl-2-b-i">tl-2-b · final i</option>
                            <option value="tl-2-c">tl-2-c</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-matrix-continuation="true" hidden>
                          <span class="classical-rule-control__label">Embed–patientive relation</span>
                          <select id="classical-deverbal-nnc-patientive-matrix-relation" data-classical-rule-logic-control="deverbal-nnc-patientive-matrix-relation">
                            <option value="" selected>Choose the grammatical relation</option>
                            <option value="source">source</option>
                            <option value="material">material</option>
                            <option value="purpose">purpose or use</option>
                            <option value="form">form</option>
                            <option value="appearance">appearance</option>
                            <option value="manner">manner</option>
                            <option value="pertinence">pertinence</option>
                            <option value="possession">possession</option>
                            <option value="association">association</option>
                            <option value="production">production</option>
                            <option value="carrier">carrier</option>
                            <option value="sex">sex</option>
                            <option value="instrument">instrument</option>
                            <option value="means">means</option>
                            <option value="character">character</option>
                            <option value="progeny">progeny</option>
                            <option value="fellowship">fellowship</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-embed-continuation="true" hidden>
                          <span class="classical-rule-control__label">Compound target</span>
                          <select id="classical-deverbal-nnc-patientive-embed-target" data-classical-rule-logic-control="deverbal-nnc-patientive-embed-target">
                            <option value="nnc" selected>nominal compound</option>
                            <option value="vnc">verbal compound</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-embed-characteristic="true" hidden>
                          <span class="classical-rule-control__label">Characteristic yō in the embed</span>
                          <select id="classical-deverbal-nnc-characteristic-embed-realization" data-classical-rule-logic-control="deverbal-nnc-characteristic-embed-realization">
                            <option value="" selected>Choose the licensed realization</option>
                            <option value="full">keep the full yō formation</option>
                            <option value="omitted">omit the yō matrix, keep its meaning</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-embed-continuation="true" hidden>
                          <span class="classical-rule-control__label">Compound matrix stem</span>
                          <input id="classical-deverbal-nnc-patientive-embed-matrix-stem" data-classical-rule-logic-control="deverbal-nnc-patientive-embed-matrix-stem" type="text" autocomplete="off" spellcheck="false" placeholder="type matrix stem">
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-embed-nnc="true" hidden>
                          <span class="classical-rule-control__label">Matrix noun class</span>
                          <select id="classical-deverbal-nnc-patientive-embed-matrix-noun-class" data-classical-rule-logic-control="deverbal-nnc-patientive-embed-matrix-noun-class">
                            <option value="" selected>Choose the matrix class</option>
                            <option value="zero">0</option>
                            <option value="in">in</option>
                            <optgroup label="tli">
                              <option value="tli">tli · subclass unspecified</option>
                              <option value="tli-1">tli 1</option>
                              <option value="tli-2">tli 2</option>
                            </optgroup>
                            <optgroup label="tl">
                              <option value="tl">tl · subclass unspecified</option>
                              <option value="tl-1-a">tl 1-A</option>
                              <option value="tl-1-b">tl 1-B</option>
                              <option value="tl-2-a">tl 2-A</option>
                              <option value="tl-2-b-a">tl 2-B · a</option>
                              <option value="tl-2-b-i">tl 2-B · i</option>
                              <option value="tl-2-c">tl 2-C</option>
                            </optgroup>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-embed-vnc="true" hidden>
                          <span class="classical-rule-control__label">Matrix verb class</span>
                          <select id="classical-deverbal-nnc-patientive-embed-matrix-verb-class" data-classical-rule-logic-control="deverbal-nnc-patientive-embed-matrix-verb-class">
                            <option value="A" selected>A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                            <option value="D">D</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-embed-vnc="true" hidden>
                          <span class="classical-rule-control__label">Matrix valence</span>
                          <select id="classical-deverbal-nnc-patientive-embed-matrix-valence" data-classical-rule-logic-control="deverbal-nnc-patientive-embed-matrix-valence">
                            <option value="intransitive" selected>intransitive</option>
                            <option value="single-object">single object</option>
                            <option value="projective-human">nonspecific human object</option>
                            <option value="projective-nonhuman">nonspecific nonhuman object</option>
                            <option value="mainline-reflexive">reflexive object</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-embed-vnc-object="true" hidden>
                          <span class="classical-rule-control__label">Matrix object layer</span>
                          <select id="classical-deverbal-nnc-patientive-embed-matrix-object-governor" data-classical-rule-logic-control="deverbal-nnc-patientive-embed-matrix-object-governor">
                            <option value="directive" selected>basic object</option>
                            <option value="applicative">applicative object</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-embed-continuation="true" hidden>
                          <span class="classical-rule-control__label">Embed–matrix relation</span>
                          <select id="classical-deverbal-nnc-patientive-embed-relation" data-classical-rule-logic-control="deverbal-nnc-patientive-embed-relation">
                            <option value="" selected>Choose the grammatical relation</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-embed-vnc-complement="true" hidden>
                          <span class="classical-rule-control__label">Complement refers to</span>
                          <select id="classical-deverbal-nnc-patientive-embed-orientation" data-classical-rule-logic-control="deverbal-nnc-patientive-embed-orientation">
                            <option value="object" selected>object</option>
                            <option value="subject">subject</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-patientive-embed-vnc-complement="true" hidden>
                          <span class="classical-rule-control__label">Complement reading</span>
                          <select id="classical-deverbal-nnc-patientive-embed-complement-kind" data-classical-rule-logic-control="deverbal-nnc-patientive-embed-complement-kind">
                            <option value="considering" selected>considering as</option>
                            <option value="pretending">pretending or claiming as</option>
                            <option value="changing">changing into</option>
                            <option value="desiring">wanting to become or be regarded as</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-root-stock-allomorph="true" hidden>
                          <span class="classical-rule-control__label">Licensed root or stock allomorph</span>
                          <select id="classical-deverbal-nnc-root-stock-allomorph" data-classical-rule-logic-control="deverbal-nnc-root-stock-allomorph">
                            <option value="" selected>use the lexically licensed default</option>
                            <option value="c">c</option>
                            <option value="ch">ch</option>
                            <option value="h">h</option>
                            <option value="x">x</option>
                            <option value="z">z</option>
                            <option value="zero">zero</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-root-stock-source-analysis="true" hidden>
                          <span class="classical-rule-control__label">Root or stock Source analysis</span>
                          <select id="classical-deverbal-nnc-root-stock-source-analysis" data-classical-rule-logic-control="deverbal-nnc-root-stock-source-analysis">
                            <option value="" selected>Choose the historical Source relation</option>
                            <option value="deverbal-patientive">verbstem → patientive nounstem</option>
                            <option value="nounstem-root-source">nounstem root → destockal verbstem</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-characteristic-reading="true" hidden>
                          <span class="classical-rule-control__label">Characteristic reading</span>
                          <select id="classical-deverbal-nnc-characteristic-reading" data-classical-rule-logic-control="deverbal-nnc-characteristic-reading">
                            <option value="inherent-quality" selected>inherent quality</option>
                            <option value="pertaining-to">pertaining to</option>
                            <option value="intrinsic-aspect">intrinsic aspect</option>
                            <option value="organic-possession">organic possession</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-nnc-family="ownerhood" hidden>
                          <span class="classical-rule-control__label">Ownerhood matrix</span>
                          <select id="classical-deverbal-nnc-ownerhood-matrix" data-classical-rule-logic-control="deverbal-nnc-ownerhood-matrix">
                            <option value="ē" selected>ē</option>
                            <option value="huā">huā</option>
                            <option value="yō-ā">yo-ā · abundant ownerhood</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="deverbal-nnc" data-deverbal-ownerhood-boundary="true" hidden>
                          <span class="classical-rule-control__label">Embed variant</span>
                          <select id="classical-deverbal-nnc-ownerhood-boundary" data-classical-rule-logic-control="deverbal-nnc-ownerhood-boundary">
                            <option value="ordinary">ordinary</option>
                            <option value="y-embed">with y</option>
                            <option value="unmodified">vowel only</option>
                            <option value="t-for-glottal">t for glottal</option>
                            <option value="single-writing">single consonant writing</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="denominal-vnc" data-denominal-vnc-included-family="true" hidden>
                          <span class="classical-rule-control__label">Source meaning</span>
                          <select id="classical-denominal-vnc-included-family" data-classical-rule-logic-control="denominal-vnc-included-family">
                            <option value="" selected>Choose Source meaning</option>
                            <option value="proxy">proxy or representative</option>
                            <option value="recompense">recompense or merit</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="denominal-vnc" data-denominal-vnc-exclamatory="true" hidden>
                          <span class="classical-rule-control__label">Sentence use</span>
                          <span><input id="classical-denominal-vnc-exclamatory" type="checkbox" data-classical-rule-logic-control="denominal-vnc-exclamatory"> exclamation</span>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" data-cardinal-measure-only="true" hidden>
                          <span class="classical-rule-control__label">Measure meaning</span>
                          <select id="classical-cardinal-measure-meaning" data-classical-rule-logic-control="cardinal-measure-meaning">
                            <option value="amount" selected>amount or quantity</option>
                            <option value="length">length or distance</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" data-cardinal-measure-only="true" hidden>
                          <span class="classical-rule-control__label">Measure nounstem class</span>
                          <select id="classical-cardinal-measure-class" data-classical-rule-logic-control="cardinal-measure-class">
                            <option value="" selected>Choose class</option>
                            <option value="zero">0</option>
                            <option value="in">in</option>
                            <option value="tli">tli</option>
                            <option value="tl">tl</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" data-cardinal-measure-only="true" hidden>
                          <span class="classical-rule-control__label">Measure result</span>
                          <select id="classical-cardinal-measure-composition" data-classical-rule-logic-control="cardinal-measure-composition">
                            <option value="measure-only" selected>measure NNC only</option>
                            <option value="with-measured-nnc">measure with thing measured</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" data-cardinal-measured-only="true" hidden>
                          <span class="classical-rule-control__label">Measured nounstem class</span>
                          <select id="classical-cardinal-measured-class" data-classical-rule-logic-control="cardinal-measured-class">
                            <option value="" selected>Choose class</option>
                            <option value="zero">0</option>
                            <option value="in">in</option>
                            <option value="tli">tli</option>
                            <option value="tl">tl</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" hidden>
                          <span class="classical-rule-control__label">Embed role</span>
                          <select id="classical-nominal-embed-role" data-classical-rule-logic-control="nominal-embed-role">
                            <option value="" selected>Choose embed role</option>
                            <option value="object">incorporated object</option>
                            <option value="adverb">incorporated adverb</option>
                            <option value="complement">incorporated complement</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" data-nominal-embed-adverb-source-choice="true" hidden>
                          <span class="classical-rule-control__label">Source route</span>
                          <select id="classical-nominal-embed-adverbial-route" data-classical-rule-logic-control="nominal-embed-adverbial-route">
                            <option value="direct-adverb" selected>direct adverbial source</option>
                            <option value="supplement-subject">possessive supplementary subject</option>
                            <option value="supplement-object">possessive supplementary object</option>
                            <option value="passive-adverbialized-subject">passive-barrier adverbialized subject</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" data-nominal-incorporated-object-choice="true" hidden>
                          <span class="classical-rule-control__label">Replace object</span>
                          <select id="classical-nominal-incorporated-object" data-classical-rule-logic-control="incorporated-object">
                            <option value="" selected>Choose an object</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" data-nominal-embed-supplement-object-only="true" hidden>
                          <span class="classical-rule-control__label">Possession relation</span>
                          <select id="classical-nominal-embed-possession-kind" data-classical-rule-logic-control="nominal-embed-possession-kind">
                            <option value="intimate" selected>body, clothing, or family possession</option>
                            <option value="less-intimate">less-intimate possession</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" data-nominal-embed-supplement-head-choice="true" hidden>
                          <span class="classical-rule-control__label">Supplement object</span>
                          <select id="classical-nominal-embed-supplement-object" data-classical-rule-logic-control="nominal-embed-supplement-object">
                            <option value="" selected>Choose the object</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc,deverbal-nnc" data-nominal-embed-possessor-reference-choice="true" hidden>
                          <span class="classical-rule-control__label">Possessor link</span>
                          <select id="classical-nominal-embed-possessor-reference" data-classical-rule-logic-control="nominal-embed-possessor-reference">
                            <option value="matrix-subject" selected>matrix subject</option>
                            <option value="source-object-1">first matrix object</option>
                            <option value="source-object-2">second matrix object</option>
                            <option value="source-object-3">third matrix object</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc, deverbal-nnc" data-nominal-embed-adverb-only="true" hidden>
                          <span class="classical-rule-control__label">Adverb relation</span>
                          <select id="classical-nominal-embed-adverbial-role" data-classical-rule-logic-control="nominal-embed-adverbial-role">
                            <option value="means">means</option>
                            <option value="instrument">instrument</option>
                            <option value="place">place</option>
                            <option value="time">time</option>
                            <option value="duration">duration</option>
                            <option value="cause">cause</option>
                            <option value="purpose">purpose</option>
                            <option value="manner">manner</option>
                            <option value="quantity">quantity or repetition</option>
                            <option value="form-style">form or style</option>
                            <option value="compared-manner">compared manner</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" data-nominal-embed-use-shape-choice="true" hidden>
                          <span class="classical-rule-control__label">Embed shape</span>
                          <select id="classical-nominal-embed-use-shape" data-classical-rule-logic-control="nominal-embed-use-shape">
                            <option value="ordinary" selected>ordinary</option>
                            <option value="glottalized">glottalized</option>
                            <option value="documented-short">short variant</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" data-nominal-embed-boundary-spelling-choice="true" hidden>
                          <span class="classical-rule-control__label">Boundary spelling</span>
                          <select id="classical-nominal-embed-boundary-spelling" data-classical-rule-logic-control="nominal-embed-boundary-spelling">
                            <option value="" selected>uh · ordinary</option>
                            <option value="hu">hu · alternate</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" data-nominal-embed-orientation-choice="true" hidden>
                          <span class="classical-rule-control__label">Comparison target</span>
                          <select id="classical-nominal-embed-reference-orientation" data-classical-rule-logic-control="nominal-embed-reference-orientation">
                            <option value="subject">subject</option>
                            <option value="object">object</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc,deverbal-nnc" data-nominal-complement-object-choice="true" hidden>
                          <span class="classical-rule-control__label">Which object?</span>
                          <select id="classical-nominal-complement-object" data-classical-rule-logic-control="nominal-complement-object">
                            <option value="" selected>Choose the object</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" data-nominal-embed-complement-only="true" hidden>
                          <span class="classical-rule-control__label">Complement meaning</span>
                          <select id="classical-nominal-embed-complement-relation" data-classical-rule-logic-control="nominal-embed-complement-relation">
                            <option value="considering" selected>considering as</option>
                            <option value="pretending">pretending to be</option>
                            <option value="changing">changing into</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" hidden>
                          <span class="classical-rule-control__label">Embed stem relation</span>
                          <select id="classical-nominal-embed-reduplication" data-classical-rule-logic-control="nominal-embed-reduplication">
                            <option value="none" selected>none</option>
                            <option value="plain-source" hidden disabled>plain source stem</option>
                            <option value="affinity">affinity</option>
                            <option value="distributive-varietal">distribution or variety</option>
                            <option value="similarity">similarity</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" data-nominal-embed-similarity-shape="true" hidden>
                          <span class="classical-rule-control__label">Copy shape</span>
                          <select id="classical-nominal-embed-similarity-shape" data-classical-rule-logic-control="nominal-embed-similarity-shape">
                            <option value="" selected>Choose shape</option>
                            <option value="short-cv">short vowel</option>
                            <option value="long-cv">long vowel</option>
                            <option value="glottalized-cv">short vowel + h</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" hidden>
                          <span class="classical-rule-control__label">Matrix stock</span>
                          <select id="classical-nominal-matrix-stock-formation" data-classical-rule-logic-control="nominal-matrix-stock-formation">
                            <option value="ordinary" selected>keep source formation</option>
                            <option value="destockal-ca">stock + ca</option>
                            <option value="destockal-tz-a">stock + tz-a</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="nominal-embed-vnc" hidden>
                          <span class="classical-rule-control__label">Matrix stem relation</span>
                          <select id="classical-nominal-matrix-reduplication" data-classical-rule-logic-control="nominal-matrix-reduplication">
                            <option value="none" selected>none</option>
                            <option value="affinity">affinity</option>
                            <option value="distributive-varietal">distribution or variety</option>
                            <option value="frequentative">frequentative</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc,nominal-embed-vnc,deverbal-nnc" hidden>
                          <span class="classical-rule-control__label">Expression reading</span>
                          <select id="classical-fixed-sequence-analysis" data-classical-rule-logic-control="fixed-sequence-analysis">
                            <option value="" selected>Choose a reading</option>
                            <option value="lexicalized-concatenate">Fixed expression</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="adjectival-nnc" hidden>
                          <span class="classical-rule-control__label">Quality</span>
                          <select id="classical-adjectival-nnc-operation" data-classical-rule-logic-control="nominal-construction-quality">
                            <option value="">Choose a change</option>
                            <option value="quality-intensification">Intensify</option>
                            <option value="distribution-variety">Distribute</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-adjectival-source-choice="shape" hidden>
                          <span class="classical-rule-control__label">Embed form</span>
                          <select id="classical-compound-nnc-adjectival-source-use" data-classical-rule-logic-control="nominal-construction-embed-shape">
                            <option value="general-use">General</option>
                            <option value="source-root">Root</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc,affective-nnc" data-adjectival-source-choice="spelling" hidden>
                          <span class="classical-rule-control__label">Source reading</span>
                          <select id="classical-compound-nnc-adjectival-source-spelling" data-classical-rule-logic-control="nominal-construction-source-spelling">
                            <option value="productive">Regular formation</option>
                            <option value="retained-lexical">Attested adjective</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-adjectival-source-choice="embed-intensity" hidden>
                          <span class="classical-rule-control__label">Embed intensity</span>
                          <select id="classical-compound-embed-intensity" data-classical-rule-logic-control="nominal-construction-embed-intensity">
                            <option value="none">Plain</option>
                            <option value="long-vowel-quality">Intensified</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-adjectival-source-choice="matrix-expansion" hidden>
                          <span class="classical-rule-control__label">Matrix intensity</span>
                          <select id="classical-compound-matrix-expansion" data-classical-rule-logic-control="nominal-construction-matrix-expansion">
                            <option value="none">Plain</option>
                            <option value="internal-heavy">Expanded</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-plural-choice="true" hidden>
                          <span class="classical-rule-control__label">Plural ending</span>
                          <select id="classical-compound-nnc-plural-connector" data-classical-rule-logic-control="compound-nnc-plural-connector">
                            <option value="t-in" selected>-tin</option>
                            <option value="m-eh">-meh</option>
                            <option value="0-h">-h</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" hidden>
                          <span class="classical-rule-control__label">Compound structure</span>
                          <select id="classical-compound-nnc-structure" data-classical-rule-logic-control="compound-nnc-structure">
                            <option value="integrated">integrated</option>
                            <option value="linked-connective-t">linked with connective ti</option>
                            <option value="conjunctive">conjunctive</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" hidden>
                          <span class="classical-rule-control__label">Embed nounstem class</span>
                          <select id="classical-compound-nnc-embed-source-class" data-classical-rule-logic-control="compound-nnc-embed-source-class">
                            <option value="" selected>choose class</option>
                            <option value="tl">tl</option>
                            <option value="tli">tli</option>
                            <option value="zero">0</option>
                            <option value="in">in</option>
                            <option value="tli-1">tli 1</option>
                            <option value="tli-2">tli 2</option>
                            <option value="tl-1-a">tl 1-A</option>
                            <option value="tl-1-b">tl 1-B</option>
                            <option value="tl-2-a">tl 2-A</option>
                            <option value="tl-2-b-a">tl 2-B (final a)</option>
                            <option value="tl-2-b-i">tl 2-B (final i)</option>
                            <option value="tl-2-c">tl 2-C</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" hidden>
                          <span class="classical-rule-control__label">Embed lexical status</span>
                          <select id="classical-compound-nnc-embed-analysis" data-classical-rule-logic-control="compound-nnc-embed-analysis">
                            <option value="ordinary" selected>ordinary shape</option>
                            <option value="marked-final-a-loss">marked final-a loss</option>
                            <option value="glottalized-long-vowel">glottalized long vowel</option>
                            <option value="unexpected-variant">attested compound variant</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-variant-only="true" hidden>
                          <span class="classical-rule-control__label">Compound variant stem</span>
                          <input id="classical-compound-nnc-variant-stem" data-classical-rule-logic-control="compound-nnc-variant-stem" type="text" autocomplete="off" spellcheck="false" placeholder="typed lexical variant">
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" hidden>
                          <span class="classical-rule-control__label">Matrix initial i</span>
                          <select id="classical-compound-nnc-matrix-initial-i" data-classical-rule-logic-control="compound-nnc-matrix-initial-i">
                            <option value="real" selected>real vowel</option>
                            <option value="supportive">supportive vowel</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" hidden>
                          <span class="classical-rule-control__label">Matrix supportive-vowel variant</span>
                          <select id="classical-compound-nnc-matrix-initial-i-variant" data-classical-rule-logic-control="compound-nnc-matrix-initial-i-variant">
                            <option value="retain" selected>retain initial i</option>
                            <option value="absent">initial i absent in this compound</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" hidden>
                          <span class="classical-rule-control__label">Compound-only Source</span>
                          <select id="classical-compound-nnc-unique-position" data-classical-rule-logic-control="compound-nnc-unique-position">
                            <option value="none" selected>neither constituent</option>
                            <option value="embed">embed is compound-only</option>
                            <option value="matrix">matrix is compound-only</option>
                            <option value="both">both constituents</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-unique-only="true" hidden>
                          <span class="classical-rule-control__label">Compound-only meaning</span>
                          <select id="classical-compound-nnc-unique-meaning" data-classical-rule-logic-control="compound-nnc-unique-meaning">
                            <option value="uncertain" selected>uncertain</option>
                            <option value="known">known</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-both-unique-only="true" hidden>
                          <span class="classical-rule-control__label">Matrix meaning</span>
                          <select id="classical-compound-nnc-unique-matrix-meaning" data-classical-rule-logic-control="compound-nnc-unique-matrix-meaning">
                            <option value="uncertain" selected>uncertain</option>
                            <option value="known">known</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-yo-only="true" hidden>
                          <span class="classical-rule-control__label">yō embed history</span>
                          <select id="classical-compound-nnc-yo-embed-history" data-classical-rule-logic-control="compound-nnc-yo-embed-history">
                            <option value="absolutive" selected>absolutive embed</option>
                            <option value="possessive">tla-possessive embed</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-bracketing-choice="true" hidden>
                          <span class="classical-rule-control__label">Constituent bracketing</span>
                          <select id="classical-compound-nnc-bracketing" data-classical-rule-logic-control="compound-nnc-bracketing">
                            <option value="unambiguous" selected>two simple constituents</option>
                            <option value="compound-embed">compound embed</option>
                            <option value="compound-matrix">compound matrix</option>
                            <option value="both">compound embed and matrix</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc">
                          <span class="classical-rule-control__label">Affinity pattern</span>
                          <select id="classical-compound-nnc-affinity-requirement" data-classical-rule-logic-control="compound-nnc-affinity-requirement">
                            <option value="unspecified" selected>not specified</option>
                            <option value="optional">optional</option>
                            <option value="obligatory">required in plural</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-affinity-analysis-only="true" hidden>
                          <span class="classical-rule-control__label">Affinity location</span>
                          <select id="classical-compound-nnc-affinity-locations" data-classical-rule-logic-control="compound-nnc-affinity-locations">
                            <option value="embed" selected>embed</option>
                            <option value="matrix">matrix</option>
                            <option value="both">both</option>
                            <option value="any">choice of location</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-affinity-target-choice="true" hidden>
                          <span class="classical-rule-control__label">Stem relation applies to</span>
                          <select id="classical-compound-nnc-reduplication-target" data-classical-rule-logic-control="compound-nnc-reduplication-target">
                            <option value="embed" selected>embed</option>
                            <option value="matrix">matrix</option>
                            <option value="both">both</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-distributive-reading-choice="true" hidden>
                          <span class="classical-rule-control__label">Distribution or variety</span>
                          <select id="classical-compound-nnc-distributive-reading" data-classical-rule-logic-control="compound-nnc-distributive-reading">
                            <option value="ambiguous" selected>context does not decide</option>
                            <option value="distribution">distribution</option>
                            <option value="variety">variety</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-yo-initial-only="true" hidden>
                          <span class="classical-rule-control__label">Embed initial i</span>
                          <select id="classical-compound-nnc-yo-initial-i" data-classical-rule-logic-control="compound-nnc-yo-initial-i">
                            <option value="real" selected>real / retained vowel</option>
                            <option value="supportive">supportive i in this use</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-sex-only="true" hidden>
                          <span class="classical-rule-control__label">Embed meaning</span>
                          <select id="classical-compound-nnc-sex-value" data-classical-rule-logic-control="compound-nnc-sex-value">
                            <option value="" selected>Choose meaning</option>
                            <option value="male">male</option>
                            <option value="female">female</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" hidden>
                          <span class="classical-rule-control__label">Embed meaning</span>
                          <select id="classical-compound-nnc-embed-role" data-classical-rule-logic-control="compound-nnc-embed-role">
                            <option value="association">association</option>
                            <option value="material">material</option>
                            <option value="source">source</option>
                            <option value="purpose">purpose</option>
                            <option value="form">form</option>
                            <option value="manner">manner</option>
                            <option value="character">character</option>
                            <option value="possession">possession</option>
                            <option value="sex">sex</option>
                            <option value="progeny">progeny</option>
                            <option value="fellowship">fellowship</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc" data-compound-nnc-possessor-orientation-choice="true" hidden>
                          <span class="classical-rule-control__label">Possessor points to</span>
                          <select id="classical-compound-nnc-possessor-orientation" data-classical-rule-logic-control="compound-nnc-possessor-orientation">
                            <option value="matrix">matrix</option>
                            <option value="embed">embed</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-vocative-only="true" hidden>
                          <span class="classical-rule-control__label">Address form</span>
                          <select id="classical-affective-address-form" data-classical-rule-logic-control="affective-address-form">
                            <option value="none" selected>not an address</option>
                            <option value="full">full tzin + é</option>
                            <option value="abbreviated">abbreviated tz + é</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-pil-child-only="true" hidden>
                          <span class="classical-rule-control__label">Child formation</span>
                          <select id="classical-affective-pil-child-route" data-classical-rule-logic-control="affective-pil-child-route">
                            <option value="simple" selected>simple source reading</option>
                            <option value="affective">matrix-bearing affective formation</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-pil-distribution-only="true" hidden>
                          <span class="classical-rule-control__label">Possessor distribution</span>
                          <select id="classical-affective-pil-possessor-distribution" data-classical-rule-logic-control="affective-pil-possessor-distribution">
                            <option value="ordinary" selected>ordinary</option>
                            <option value="distributive-varietal">distributive · pih-pil</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-pil-gender-only="true" hidden>
                          <span class="classical-rule-control__label">Child or noble gender</span>
                          <select id="classical-affective-pil-gender" data-classical-rule-logic-control="affective-pil-gender">
                            <option value="unspecified" selected>not specified</option>
                            <option value="male">male · oquich</option>
                            <option value="female">female · cihuā</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-possessive-affinity-only="true" hidden>
                          <span class="classical-rule-control__label">Possessive affinity number</span>
                          <select id="classical-affective-possessive-affinity-plural" data-classical-rule-logic-control="affective-possessive-affinity-plural">
                            <option value="hu-ān" selected>hu-ān</option>
                            <option value="silent">silent number dyad</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-defect-analysis="true" hidden>
                          <span class="classical-rule-control__label">Defect-stem analysis</span>
                          <select id="classical-affective-defect-analysis" data-classical-rule-logic-control="affective-defect-analysis">
                            <option value="defect" selected>defect or source of defect</option>
                            <option value="entity">entity with the defect</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-flawed-source-analysis="true" hidden>
                          <span class="classical-rule-control__label">Flawed-subject Source</span>
                          <select id="classical-affective-flawed-source-status" data-classical-rule-logic-control="affective-flawed-source-status">
                            <option value="ordinary" selected>not flaw-compatible</option>
                            <option value="optional-defect">defective entity · ordinary or flawed</option>
                            <option value="optional-defect-entity">defect or affected entity · meaning is open</option>
                            <option value="obligatory-defect">defective entity · flawed only</option>
                            <option value="optional-repugnant">disagreeable entity · ordinary or flawed</option>
                            <option value="lexicalized-flawed">lexically flawed formation</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-flawed-class-strategy="true" hidden>
                          <span class="classical-rule-control__label">Silent number-one analysis</span>
                          <select id="classical-affective-flawed-class-strategy" data-classical-rule-logic-control="affective-flawed-class-strategy">
                            <option value="irregular-silent-num1" selected>irregular silent number one</option>
                            <option value="zero-alternative">alternative zero-class stem</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-flawed-lexical-reading="true" hidden>
                          <span class="classical-rule-control__label">Lexical reading</span>
                          <select id="classical-affective-flawed-lexical-reading" data-classical-rule-logic-control="affective-flawed-lexical-reading">
                            <option value="chicken" selected>chicken</option>
                            <option value="rooster">rooster</option>
                            <option value="hen">hen</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-route-choice="true" hidden>
                          <span class="classical-rule-control__label">Affective route</span>
                          <select id="classical-affective-route" data-classical-rule-logic-control="affective-route">
                            <option value="compound">affective matrix</option>
                            <option value="ordinary-subject">ordinary subject</option>
                            <option value="flawed-subject">flawed subject</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-matrix-control="true" hidden>
                          <span class="classical-rule-control__label">Affective matrix</span>
                          <select id="classical-affective-matrix" data-classical-rule-logic-control="affective-matrix">
                            <option value="pil">pīl · outer affectionate-smallness matrix</option>
                            <option value="pōl">pōl · large and disparaging</option>
                            <option value="tzin" selected>tzin · special regard</option>
                            <option value="tōn">tōn · small</option>
                            <option value="zol">zol · old or worn-out</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-semantic-choice="true" hidden>
                          <span class="classical-rule-control__label">Construction meaning</span>
                          <select id="classical-affective-semantic-reading" data-classical-rule-logic-control="affective-semantic-reading">
                            <option value="ordinary-affective">ordinary affective</option>
                            <option value="special-regard">special regard</option>
                            <option value="honorific">honor or esteem</option>
                            <option value="compassion">compassion</option>
                            <option value="affection">affection</option>
                            <option value="cherished-smallness">cherished smallness</option>
                            <option value="mass-delimited">delimited mass</option>
                            <option value="pil-appendage">source pil · appendage</option>
                            <option value="pil-child">source pil · child</option>
                            <option value="pil-noble">source pil · noble</option>
                            <option value="pil-honorific-vocative">source pil · honorific vocative</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-lexical-analysis-control="true" hidden>
                          <span class="classical-rule-control__label">Affective Source analysis</span>
                          <select id="classical-affective-lexical-status" data-classical-rule-logic-control="affective-lexical-status">
                            <option value="ordinary" selected>ordinary productive compound</option>
                            <option value="lexicalized-tli">lexicalized special meaning · tli class</option>
                            <option value="exceptional-zero">typed exceptional zero class</option>
                            <option value="irregular-embed-variant">typed irregular embed shape</option>
                            <option value="irregular-silent-num1">typed irregular silent number</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-irregular-embed-only="true" hidden>
                          <span class="classical-rule-control__label">Irregular compound embed</span>
                          <input id="classical-affective-irregular-embed-stem" data-classical-rule-logic-control="affective-irregular-embed-stem" type="text" autocomplete="off" spellcheck="false" placeholder="typed lexical variant">
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-embed-affinity-analysis="true" hidden>
                          <span class="classical-rule-control__label">Embedded-stem affinity evidence</span>
                          <select id="classical-affective-embed-affinity-requirement" data-classical-rule-logic-control="affective-embed-affinity-requirement">
                            <option value="none" selected>matrix affinity only</option>
                            <option value="optional">embedded affinity is optional</option>
                            <option value="obligatory">embedded affinity is obligatory</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-optional-embed-affinity="true" hidden>
                          <span class="classical-rule-control__label">Apply affinity to</span>
                          <select id="classical-affective-embed-affinity-selected" data-classical-rule-logic-control="affective-embed-affinity-selected">
                            <option value="matrix" selected>affective matrix only</option>
                            <option value="both">embed and affective matrix</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-embed-affinity-target="true" hidden>
                          <span class="classical-rule-control__label">Embedded affinity falls on</span>
                          <select id="classical-affective-embed-affinity-target" data-classical-rule-logic-control="affective-embed-affinity-target">
                            <option value="initial" selected>first morphemic part</option>
                            <option value="matrix">embedded matrix part</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="attitude-vnc" hidden>
                          <span class="classical-rule-control__label">Attitude</span>
                          <select id="classical-attitude-operation" data-classical-rule-logic-control="attitude-operation">
                            <option value="" hidden>choose the next attitude</option>
                            <option value="honorific" selected>honorific</option>
                            <option value="reverential">reverential</option>
                            <option value="pejorative">pejorative</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="attitude-vnc" data-attitude-source-analysis="true" hidden>
                          <span class="classical-rule-control__label">Honorific routes licensed by this Source</span>
                          <select id="classical-attitude-source-analysis" data-classical-rule-logic-control="attitude-source-analysis">
                            <option value="" selected>choose what this Source licenses</option>
                            <option value="causative-only">causative only</option>
                            <option value="applicative-only">applicative only</option>
                            <option value="both-causative-preferred">both · causative preferred</option>
                            <option value="both-applicative-preferred">both · applicative preferred</option>
                            <option value="both-no-preference">both · no stated preference</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="attitude-vnc" hidden>
                          <span class="classical-rule-control__label">Honorific route</span>
                          <select id="classical-attitude-formation" data-classical-rule-logic-control="attitude-formation">
                            <option value="causative">causative reflexive</option>
                            <option value="applicative" selected>applicative reflexive</option>
                            <option value="preterit-embed">preterit embed</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="attitude-vnc" data-attitude-lexical-alternative="true" hidden>
                          <span class="classical-rule-control__label">Licensed lexical alternative</span>
                          <select id="classical-attitude-stem-alternative" data-classical-rule-logic-control="attitude-stem-alternative">
                            <option value="default" selected>usual licensed form</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="attitude-vnc" data-attitude-derivation-option="true" hidden>
                          <span class="classical-rule-control__label">Derived stem shape</span>
                          <select id="classical-attitude-derivation-option" data-classical-rule-logic-control="attitude-derivation-option"></select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="attitude-vnc" hidden>
                          <span class="classical-rule-control__label" data-classical-attitude-participant-label>Respected participant</span>
                          <select id="classical-attitude-participant" data-classical-rule-logic-control="attitude-participant">
                            <option value="subject" selected>subject</option>
                            <option value="object">object</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" hidden>
                          <span class="classical-rule-control__label">Number</span>
                          <input id="classical-cardinal-value" type="number" min="1" step="1" value="1" data-classical-rule-logic-control="cardinal-value">
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" hidden>
                          <span class="classical-rule-control__label">Numeral use</span>
                          <select id="classical-cardinal-target-kind" data-classical-rule-logic-control="cardinal-target-kind">
                            <option value="nnc" selected>numeral NNC</option>
                            <option value="vnc-embed">numeral embedded in a VNC</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" data-cardinal-numeral-variant-choice="true" hidden>
                          <span class="classical-rule-control__label">Licensed numeral shape</span>
                          <select id="classical-cardinal-numeral-variant" data-classical-rule-logic-control="cardinal-numeral-variant">
                            <option value="automatic" selected>automatic shape</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" hidden>
                          <span class="classical-rule-control__label">Numeral modifier</span>
                          <select id="classical-cardinal-modifier" data-classical-rule-logic-control="cardinal-modifier">
                            <option value="none" selected>none</option>
                            <option value="oc">oc · more or another</option>
                            <option value="canah">canah · approximately</option>
                            <option value="quēn">quēn · approximately</option>
                            <option value="ahzo-quēn">ahzo quēn · perhaps approximately</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" hidden>
                          <span class="classical-rule-control__label">Count</span>
                          <select id="classical-cardinal-count-kind" data-classical-rule-logic-control="cardinal-count-kind">
                            <option value="ordinary">ordinary count</option>
                            <option value="gross">gross or total count</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" data-cardinal-ordinary-number-variant="true" hidden>
                          <span class="classical-rule-control__label">Plural ending</span>
                          <select id="classical-cardinal-ordinary-number-variant" data-classical-rule-logic-control="cardinal-ordinary-number-variant">
                            <option value="tin" selected>t-in</option>
                            <option value="zero">silent</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" data-cardinal-gross-possessor-kind="true" hidden>
                          <span class="classical-rule-control__label">Gross-count possessor</span>
                          <select id="classical-cardinal-gross-possessor-kind" data-classical-rule-logic-control="cardinal-gross-possessor-kind">
                            <option value="animate" selected>animate plural</option>
                            <option value="nonanimate">nonanimate plural referent</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" data-cardinal-gross-number-variant="true" hidden>
                          <span class="classical-rule-control__label">Nonanimate number spelling</span>
                          <select id="classical-cardinal-gross-number-variant" data-classical-rule-logic-control="cardinal-gross-number-variant">
                            <option value="tin" selected>tin · final n represented</option>
                            <option value="ti">ti · final n not represented</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" hidden>
                          <span class="classical-rule-control__label">Counting set</span>
                          <select id="classical-cardinal-classifier" data-classical-rule-logic-control="cardinal-classifier">
                            <option value="basic">basic</option>
                            <option value="rock">compatible rock-set unit · te</option>
                            <option value="row">compatible row-set unit · pān</option>
                            <option value="thing">compatible set-down or stackable unit · tlaman</option>
                            <option value="cob">compatible maize-cob-shape unit · ōlō</option>
                            <option value="tecpan">groups of twenty · lined-up set</option>
                            <option value="ipil">groups of twenty · pile</option>
                            <option value="quimil">groups of twenty · bundle</option>
                            <option value="measure">measure</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" data-cardinal-conjunction-form="true" hidden>
                          <span class="classical-rule-control__label">Conjunction form</span>
                          <select id="classical-cardinal-conjunction-form" data-classical-rule-logic-control="cardinal-conjunction-form">
                            <option value="separate" selected>separate numeral clauses</option>
                            <option value="compound">conjunctive compound</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="cardinal-numeral-nnc" hidden>
                          <span class="classical-rule-control__label">Conjunction spelling</span>
                          <select id="classical-cardinal-conjunction-spelling-style" data-classical-rule-logic-control="cardinal-conjunction-spelling-style">
                            <option value="fully-assimilated" selected>Assimilated spelling</option>
                            <option value="source-preserving">Retain the nasal</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="compound-nnc,cardinal-numeral-nnc" data-nominal-stem-relation-control="true" hidden>
                          <span class="classical-rule-control__label">Stem relation</span>
                          <select id="classical-construction-reduplication" data-classical-rule-logic-control="nominal-stem-relation">
                            <option value="none">none</option>
                            <option value="affinity">affinity</option>
                            <option value="distributive-varietal">distribution or variety</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-nonanimate-reduplication-reading="true" hidden>
                          <span class="classical-rule-control__label">Nonanimate reduplication meaning</span>
                          <select id="classical-affective-nonanimate-reduplication-reading" data-classical-rule-logic-control="affective-nonanimate-reduplication-reading">
                            <option value="ambiguous" selected>context does not decide</option>
                            <option value="affinity">affinity</option>
                            <option value="distributive-varietal">distribution or variety</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" data-construction-for="affective-nnc" data-affective-nonanimate-reduplication-shape="true" hidden>
                          <span class="classical-rule-control__label">Nonanimate affective shape</span>
                          <select id="classical-affective-nonanimate-reduplication-shape" data-classical-rule-logic-control="affective-nonanimate-reduplication-shape">
                            <option value="none" selected>plain matrix</option>
                            <option value="affinity">reduplicated matrix</option>
                            <option value="distributive-varietal" data-affective-lexicalized-only="true" hidden disabled>distribution or variety</option>
                          </select>
                        </label>
                        </div>
                      </div>
                    </section>
                    <section
                      class="classical-source-continuation"
                      id="classical-source-continuation"
                      data-classical-source-continuation="owner-issued-result-captures"
                      data-classical-source-authorizes="typed-result-captures-only"
                      aria-labelledby="classical-source-continuation-heading"
                      hidden
                    >
                      <h3 id="classical-source-continuation-heading">Results to compose</h3>
                      <p class="classical-source-continuation__intro">
                        Capture the current Result in a clause role, then choose its relation in Grammar.
                      </p>
                      <div id="classical-source-continuation-content"></div>
                    </section>
                    <div
                      class="classical-source-readout"
                      id="classical-source-readout"
                      role="status"
                      aria-live="polite"
                      data-classical-source-readout="true"
                      data-classical-source-presentation="compact-typed-reading"
                      data-classical-source-contract="source-only"
                      data-classical-source-authorizes="none"
                      aria-hidden="true"
                      hidden
                    >
                      <div class="classical-source-readout__item" data-classical-source-readout-item="source">
                        <span class="classical-source-readout__label">(STEM)</span>
                        <span class="classical-source-readout__value" id="classical-source-readout-value">_</span>
                      </div>
                      <div class="classical-source-readout__item" data-classical-source-readout-item="rank">
                        <span class="classical-source-readout__label">Rank</span>
                        <span class="classical-source-readout__value" id="classical-source-readout-rank">VNC stem source</span>
                      </div>
                      <div class="classical-source-readout__item" data-classical-source-readout-item="valence" data-classical-source-context="authority-read-only">
                        <span class="classical-source-readout__label">Valence</span>
                        <span class="classical-source-readout__value" id="classical-source-readout-valence">intransitive · no source object</span>
                      </div>
                      <div class="classical-source-readout__item" data-classical-source-readout-item="class" data-classical-source-context="authority-read-only">
                        <span class="classical-source-readout__label">Stem class</span>
                        <span class="classical-source-readout__value" id="classical-source-readout-class">Class B</span>
                      </div>
                      <div class="classical-source-readout__item" data-classical-source-readout-item="morphs">
                        <span class="classical-source-readout__label">Stem</span>
                        <span class="classical-source-readout__value" id="classical-source-readout-morphs">_</span>
                      </div>
                    </div>
                    <div class="classical-source-constitution" id="classical-source-constitution" data-classical-source-constitution="typed-andrews-analysis" hidden>
                      <span class="classical-source-readout__label">Source structure</span>
                      <span class="classical-source-readout__value" id="classical-source-readout-roles">one whole verbstem</span>
                    </div>
                    <div class="verb-block__separator" aria-hidden="true"></div>
                    <div
                      class="verb-block__controls verb-composer nuclear-clause-composer"
                      id="verb-composer"
                      data-andrews-component="formula-composer"
                      data-andrews-general-formula="subject-predicate"
                      data-classical-internal-scaffold="source-composer-runtime-mirror"
                      data-classical-source-authorizes="none"
                      data-classical-source-board-mirror="true"
                      data-classical-source-board-mirror-role="engine-sync-not-user-source"
                    >
                              <div
                                class="verb-composer__field verb-composer__slot verb-composer__slot-panel"
                                id="composer-slot-stage"
                                role="group"
                                aria-label="Verb composer group"
                                data-andrews-layer="stem-foundation"
                                data-andrews-formula-role="predicate-stem"
                                data-classical-internal-scaffold="source-composer-runtime-mirror"
                                data-classical-source-authorizes="none"
                              ></div>
                              <div class="verb-composer__slot-stash" hidden aria-hidden="true">
                                  <div
                                    class="verb-composer__field verb-composer__slot verb-composer__slot-panel"
                                    id="composer-slot-a"
                                    data-composer-slot-shell="intransitive"
                                    role="group"
                                    aria-label="Intransitive group"
                                  >
                                    <div class="verb-composer__top-row" data-composer-top-row="a">
                                      <div
                                        class="verb-composer__stem-field verb-composer__embed-field"
                                        data-composer-embed-field="a"
                                      >
                                        <span class="verb-composer__sub-label">Embed</span>
                                        <div class="verb-composer__embed-input-row">
                                          <div class="verb-composer__tagged-input-shell verb-composer__tagged-input-shell--prefix">
                                            <span class="verb-composer__tagged-input-tag" aria-hidden="true">embed</span>
                                            <input
                                              type="text"
                                              id="composer-embed"
                                              class="verb-composer__input verb-composer__tagged-input-control"
                                              placeholder=""
                                              aria-label="Embed, slot A"
                                              autocomplete="off"
                                              autocapitalize="none"
                                              spellcheck="false"
                                            />
                                          </div>
                                        </div>
                                      </div>
                                      <div
                                        class="verb-composer__stem-field verb-composer__matrix-field"
                                        data-composer-matrix-field="a"
                                      >
                                        <div class="verb-composer__matrix-head">
                                          <span class="verb-composer__sub-label">Matrix stem</span>
                                          <div class="verb-composer__slot-tabs verb-composer__slot-tabs--transitivity" role="tablist" aria-label="Verbal valence">
                                            <button
                                              type="button"
                                              class="verb-composer__slot-transitivity verb-composer__slot-tab"
                                              data-composer-transitivity="intransitive"
                                              role="tab"
                                              aria-selected="false"
                                              aria-controls="composer-slot-stage"
                                              aria-label="Intransitive"
                                              title="Intransitive"
                                            >
                                              Intransitive
                                            </button>
                                            <button
                                              type="button"
                                              class="verb-composer__slot-transitivity verb-composer__slot-tab"
                                              data-composer-transitivity="transitive"
                                              role="tab"
                                              aria-selected="false"
                                              aria-controls="composer-slot-stage"
                                              aria-label="Transitive"
                                              title="Transitive"
                                            >
                                              Transitive
                                            </button>
                                            <button
                                              type="button"
                                              class="verb-composer__slot-transitivity verb-composer__slot-tab"
                                              data-composer-transitivity="bitransitive"
                                              role="tab"
                                              aria-selected="false"
                                              aria-controls="composer-slot-stage"
                                              aria-label="Bitransitive"
                                              title="Bitransitive"
                                            >
                                              Bitransitive
                                            </button>
                                          </div>
                                        </div>
                                        <div class="verb-composer__matrix-input-row">
                                          <div class="verb-composer__tagged-input-shell verb-composer__tagged-input-shell--verb">
                                            <span class="verb-composer__tagged-input-tag" aria-hidden="true">base</span>
                                            <input
                                              type="text"
                                              id="composer-stem-a"
                                              class="verb-composer__input verb-composer__tagged-input-control"
                                              placeholder=""
                                              aria-label="Matrix stem, slot A"
                                              autocomplete="off"
                                              autocapitalize="none"
                                              spellcheck="false"
                                            />
                                          </div>
                                          <div
                                            class="verb-composer__matrix-affix-picker"
                                            data-composer-matrix-affix-picker="a"
                                          >
                                            <button
                                              type="button"
                                              class="verb-chip verb-composer__matrix-affix-trigger"
                                              id="composer-stem-a-affix-trigger"
                                              aria-haspopup="menu"
                                              aria-expanded="false"
                                              aria-controls="composer-stem-a-affix-popover"
                                              aria-label="Open derivation options, slot A"
                                            >
                                              <span class="verb-composer__matrix-affix-trigger-prefix">Derivation</span>
                                              <span
                                                class="verb-composer__matrix-affix-trigger-value"
                                                id="composer-stem-a-affix-trigger-value"
                                                hidden
                                                aria-hidden="true"
                                              ></span>
                                              <span class="verb-composer__matrix-affix-trigger-caret" aria-hidden="true">▾</span>
                                            </button>
                                            <div
                                              class="verb-composer__matrix-affix-popover"
                                              id="composer-stem-a-affix-popover"
                                              role="menu"
                                              aria-label="Derivation options, slot A"
                                              popover="manual"
                                              aria-hidden="true"
                                            >
                                              <div
                                                class="verb-composer__matrix-affix-popover-groups"
                                                data-composer-matrix-affix-chip-groups="a"
                                              ></div>
                                            </div>
                                          </div>
                                        </div>
                                        <select
                                          id="composer-stem-a-affix"
                                          class="verb-composer__select verb-composer__matrix-affix-select is-hidden-control"
                                          aria-label="Matrix stem options, slot A"
                                          aria-hidden="true"
                                          tabindex="-1"
                                        ></select>
                                        <div
                                          class="verb-composer__chips verb-composer__serial-type-chips"
                                          data-composer-serial-type-chips="a"
                                          role="group"
                                          aria-label="Serial type, slot A"
                                        ></div>
                                      </div>
                                    </div>
                                    <div class="verb-composer__bottom-row">
                                      <div
                                        class="verb-composer__directional-host"
                                        data-composer-directional-host
                                        aria-label="Directional, slot A"
                                      ></div>
                                      <div class="verb-composer__object-pair">
                                        <div class="verb-composer__stem-field verb-composer__bottom-field">
                                          <span class="verb-composer__sub-label">Embed</span>
                                          <div class="verb-composer__tagged-input-shell verb-composer__tagged-input-shell--affix">
                                            <span class="verb-composer__tagged-input-tag" aria-hidden="true">embed</span>
                                            <input
                                              type="text"
                                              id="composer-valence-a-embed-left"
                                              class="verb-composer__input verb-composer__valence-embed-input verb-composer__tagged-input-control"
                                              placeholder=""
                                              aria-label="Embed, slot A"
                                              autocomplete="off"
                                              autocapitalize="none"
                                              spellcheck="false"
                                            />
                                          </div>
                                        </div>
                                        <div class="verb-composer__valence-main verb-composer__bottom-field">
                                          <span class="verb-composer__sub-label">Object 1/reflexive</span>
                                          <div
                                            class="verb-composer__chips"
                                            id="composer-valence-a-chips"
                                            role="group"
                                            aria-label="Object 1/reflexive, slot A"
                                          ></div>
                                          <select
                                            id="composer-valence-a"
                                            class="verb-composer__select is-hidden-control"
                                            aria-label="Object 1/reflexive, slot A"
                                          >
                                            <option value="">No prefix</option>
                                            <option value="tla">tla</option>
                                          </select>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div
                                    class="verb-composer__field verb-composer__slot verb-composer__slot-panel"
                                    id="composer-slot-b"
                                    data-composer-slot-shell="transitive"
                                    role="group"
                                    aria-label="Transitive group"
                                  >
                                    <div class="verb-composer__top-row" data-composer-top-row="b">
                                      <div
                                        class="verb-composer__stem-field verb-composer__embed-field"
                                        data-composer-embed-field="b"
                                      >
                                        <span class="verb-composer__sub-label">Embed</span>
                                        <div class="verb-composer__embed-input-row">
                                          <div class="verb-composer__tagged-input-shell verb-composer__tagged-input-shell--prefix">
                                            <span class="verb-composer__tagged-input-tag" aria-hidden="true">embed</span>
                                            <input
                                              type="text"
                                              id="composer-valence-embed-1"
                                              class="verb-composer__input verb-composer__valence-embed-input verb-composer__tagged-input-control"
                                              placeholder=""
                                              aria-label="Embed, slot B"
                                              autocomplete="off"
                                              autocapitalize="none"
                                              spellcheck="false"
                                            />
                                          </div>
                                        </div>
                                      </div>
                                      <div
                                        class="verb-composer__stem-field verb-composer__matrix-field"
                                        data-composer-matrix-field="b"
                                      >
                                        <div class="verb-composer__matrix-head">
                                          <span class="verb-composer__sub-label">Matrix stem</span>
                                          <div class="verb-composer__slot-tabs verb-composer__slot-tabs--transitivity" role="tablist" aria-label="Verbal valence">
                                            <button
                                              type="button"
                                              class="verb-composer__slot-transitivity verb-composer__slot-tab"
                                              data-composer-transitivity="intransitive"
                                              role="tab"
                                              aria-selected="false"
                                              aria-controls="composer-slot-stage"
                                              aria-label="Intransitive"
                                              title="Intransitive"
                                            >
                                              Intransitive
                                            </button>
                                            <button
                                              type="button"
                                              class="verb-composer__slot-transitivity verb-composer__slot-tab"
                                              data-composer-transitivity="transitive"
                                              role="tab"
                                              aria-selected="false"
                                              aria-controls="composer-slot-stage"
                                              aria-label="Transitive"
                                              title="Transitive"
                                            >
                                              Transitive
                                            </button>
                                            <button
                                              type="button"
                                              class="verb-composer__slot-transitivity verb-composer__slot-tab"
                                              data-composer-transitivity="bitransitive"
                                              role="tab"
                                              aria-selected="false"
                                              aria-controls="composer-slot-stage"
                                              aria-label="Bitransitive"
                                              title="Bitransitive"
                                            >
                                              Bitransitive
                                            </button>
                                          </div>
                                        </div>
                                        <div class="verb-composer__matrix-input-row">
                                          <div class="verb-composer__tagged-input-shell verb-composer__tagged-input-shell--verb">
                                            <span class="verb-composer__tagged-input-tag" aria-hidden="true">base</span>
                                            <input
                                              type="text"
                                              id="composer-stem-b"
                                              class="verb-composer__input verb-composer__tagged-input-control"
                                              placeholder=""
                                              aria-label="Matrix stem, slot B"
                                              autocomplete="off"
                                              autocapitalize="none"
                                              spellcheck="false"
                                            />
                                          </div>
                                          <div
                                            class="verb-composer__matrix-affix-picker"
                                            data-composer-matrix-affix-picker="b"
                                          >
                                            <button
                                              type="button"
                                              class="verb-chip verb-composer__matrix-affix-trigger"
                                              id="composer-stem-b-affix-trigger"
                                              aria-haspopup="menu"
                                              aria-expanded="false"
                                              aria-controls="composer-stem-b-affix-popover"
                                              aria-label="Open derivation options, slot B"
                                            >
                                              <span class="verb-composer__matrix-affix-trigger-prefix">Derivation</span>
                                              <span
                                                class="verb-composer__matrix-affix-trigger-value"
                                                id="composer-stem-b-affix-trigger-value"
                                                hidden
                                                aria-hidden="true"
                                              ></span>
                                              <span class="verb-composer__matrix-affix-trigger-caret" aria-hidden="true">▾</span>
                                            </button>
                                            <div
                                              class="verb-composer__matrix-affix-popover"
                                              id="composer-stem-b-affix-popover"
                                              role="menu"
                                              aria-label="Derivation options, slot B"
                                              popover="manual"
                                              aria-hidden="true"
                                            >
                                              <div
                                                class="verb-composer__matrix-affix-popover-groups"
                                                data-composer-matrix-affix-chip-groups="b"
                                              ></div>
                                            </div>
                                          </div>
                                        </div>
                                        <select
                                          id="composer-stem-b-affix"
                                          class="verb-composer__select verb-composer__matrix-affix-select is-hidden-control"
                                          aria-label="Matrix stem options, slot B"
                                          aria-hidden="true"
                                          tabindex="-1"
                                        ></select>
                                        <div
                                          class="verb-composer__chips verb-composer__serial-type-chips"
                                          data-composer-serial-type-chips="b"
                                          role="group"
                                          aria-label="Serial type, slot B"
                                        ></div>
                                      </div>
                                    </div>
                                    <div class="verb-composer__bottom-row">
                                      <div
                                        class="verb-composer__directional-host"
                                        data-composer-directional-host
                                        aria-label="Directional, slot B"
                                      ></div>
                                      <div class="verb-composer__object-pair">
                                        <div class="verb-composer__stem-field verb-composer__bottom-field">
                                          <span class="verb-composer__sub-label">Embed</span>
                                          <div class="verb-composer__tagged-input-shell verb-composer__tagged-input-shell--affix">
                                            <span class="verb-composer__tagged-input-tag" aria-hidden="true">embed</span>
                                            <input
                                              type="text"
                                              id="composer-valence-left-1"
                                              class="verb-composer__input verb-composer__valence-embed-input verb-composer__tagged-input-control"
                                              placeholder=""
                                              aria-label="Embed, slot B"
                                              autocomplete="off"
                                              autocapitalize="none"
                                              spellcheck="false"
                                            />
                                          </div>
                                        </div>
                                        <div class="verb-composer__valence-main verb-composer__bottom-field">
                                          <span class="verb-composer__sub-label">Object 1/reflexive</span>
                                          <div
                                            class="verb-composer__chips"
                                            id="composer-valence-chips"
                                            role="group"
                                            aria-label="Object 1/reflexive, slot B"
                                          ></div>
                                          <select
                                            id="composer-valence"
                                            class="verb-composer__select is-hidden-control"
                                            aria-label="Object 1/reflexive, slot B"
                                          >
                                            <option value="">No prefix</option>
                                            <option value="tla">tla</option>
                                            <option value="tē">tē</option>
                                            <option value="mo">mo</option>
                                          </select>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div
                                    class="verb-composer__field verb-composer__slot verb-composer__slot-panel"
                                    id="composer-slot-c"
                                    data-composer-slot-shell="bitransitive"
                                    role="group"
                                    aria-label="Bitransitive group"
                                  >
                                    <div class="verb-composer__top-row" data-composer-top-row="c">
                                      <div
                                        class="verb-composer__stem-field verb-composer__embed-field"
                                        data-composer-embed-field="c"
                                      >
                                        <span class="verb-composer__sub-label">Embed</span>
                                        <div class="verb-composer__embed-input-row">
                                          <div class="verb-composer__tagged-input-shell verb-composer__tagged-input-shell--prefix">
                                            <span class="verb-composer__tagged-input-tag" aria-hidden="true">embed</span>
                                            <input
                                              type="text"
                                              id="composer-valence-embed-2"
                                              class="verb-composer__input verb-composer__valence-embed-input verb-composer__tagged-input-control"
                                              placeholder=""
                                              aria-label="Embed, slot C"
                                              autocomplete="off"
                                              autocapitalize="none"
                                              spellcheck="false"
                                            />
                                          </div>
                                        </div>
                                      </div>
                                      <div
                                        class="verb-composer__stem-field verb-composer__matrix-field"
                                        data-composer-matrix-field="c"
                                      >
                                        <div class="verb-composer__matrix-head">
                                          <span class="verb-composer__sub-label">Matrix stem</span>
                                          <div class="verb-composer__slot-tabs verb-composer__slot-tabs--transitivity" role="tablist" aria-label="Verbal valence">
                                            <button
                                              type="button"
                                              class="verb-composer__slot-transitivity verb-composer__slot-tab"
                                              data-composer-transitivity="intransitive"
                                              role="tab"
                                              aria-selected="false"
                                              aria-controls="composer-slot-stage"
                                              aria-label="Intransitive"
                                              title="Intransitive"
                                            >
                                              Intransitive
                                            </button>
                                            <button
                                              type="button"
                                              class="verb-composer__slot-transitivity verb-composer__slot-tab"
                                              data-composer-transitivity="transitive"
                                              role="tab"
                                              aria-selected="false"
                                              aria-controls="composer-slot-stage"
                                              aria-label="Transitive"
                                              title="Transitive"
                                            >
                                              Transitive
                                            </button>
                                            <button
                                              type="button"
                                              class="verb-composer__slot-transitivity verb-composer__slot-tab"
                                              data-composer-transitivity="bitransitive"
                                              role="tab"
                                              aria-selected="false"
                                              aria-controls="composer-slot-stage"
                                              aria-label="Bitransitive"
                                              title="Bitransitive"
                                            >
                                              Bitransitive
                                            </button>
                                          </div>
                                        </div>
                                        <div class="verb-composer__matrix-input-row">
                                          <div class="verb-composer__tagged-input-shell verb-composer__tagged-input-shell--verb">
                                            <span class="verb-composer__tagged-input-tag" aria-hidden="true">base</span>
                                            <input
                                              type="text"
                                              id="composer-stem-c"
                                              class="verb-composer__input verb-composer__tagged-input-control"
                                              placeholder=""
                                              aria-label="Matrix stem, slot C"
                                              autocomplete="off"
                                              autocapitalize="none"
                                              spellcheck="false"
                                            />
                                          </div>
                                          <div
                                            class="verb-composer__matrix-affix-picker"
                                            data-composer-matrix-affix-picker="c"
                                          >
                                            <button
                                              type="button"
                                              class="verb-chip verb-composer__matrix-affix-trigger"
                                              id="composer-stem-c-affix-trigger"
                                              aria-haspopup="menu"
                                              aria-expanded="false"
                                              aria-controls="composer-stem-c-affix-popover"
                                              aria-label="Open derivation options, slot C"
                                            >
                                              <span class="verb-composer__matrix-affix-trigger-prefix">Derivation</span>
                                              <span
                                                class="verb-composer__matrix-affix-trigger-value"
                                                id="composer-stem-c-affix-trigger-value"
                                                hidden
                                                aria-hidden="true"
                                              ></span>
                                              <span class="verb-composer__matrix-affix-trigger-caret" aria-hidden="true">▾</span>
                                            </button>
                                            <div
                                              class="verb-composer__matrix-affix-popover"
                                              id="composer-stem-c-affix-popover"
                                              role="menu"
                                              aria-label="Derivation options, slot C"
                                              popover="manual"
                                              aria-hidden="true"
                                            >
                                              <div
                                                class="verb-composer__matrix-affix-popover-groups"
                                                data-composer-matrix-affix-chip-groups="c"
                                              ></div>
                                            </div>
                                          </div>
                                        </div>
                                        <select
                                          id="composer-stem-c-affix"
                                          class="verb-composer__select verb-composer__matrix-affix-select is-hidden-control"
                                          aria-label="Matrix stem options, slot C"
                                          aria-hidden="true"
                                          tabindex="-1"
                                        ></select>
                                        <div
                                          class="verb-composer__chips verb-composer__serial-type-chips"
                                          data-composer-serial-type-chips="c"
                                          role="group"
                                          aria-label="Serial type, slot C"
                                        ></div>
                                      </div>
                                    </div>
                                    <div class="verb-composer__bottom-row">
                                      <div
                                        class="verb-composer__directional-host"
                                        data-composer-directional-host
                                        aria-label="Directional, slot C"
                                      ></div>
                                      <div class="verb-composer__object-pair">
                                        <div class="verb-composer__stem-field verb-composer__bottom-field">
                                          <span class="verb-composer__sub-label">Embed</span>
                                          <div class="verb-composer__tagged-input-shell verb-composer__tagged-input-shell--affix">
                                            <span class="verb-composer__tagged-input-tag" aria-hidden="true">embed</span>
                                            <input
                                              type="text"
                                              id="composer-valence-left-2"
                                              class="verb-composer__input verb-composer__valence-embed-input verb-composer__tagged-input-control"
                                              placeholder=""
                                              aria-label="Embed, slot C"
                                              autocomplete="off"
                                              autocapitalize="none"
                                              spellcheck="false"
                                            />
                                          </div>
                                        </div>
                                        <div class="verb-composer__valence-main verb-composer__bottom-field">
                                          <span class="verb-composer__sub-label">Object 1/object 2/reflexive</span>
                                          <div
                                            class="verb-composer__chips"
                                            id="composer-valence-2-chips"
                                            role="group"
                                            aria-label="Object 1/object 2/reflexive, slot C"
                                          ></div>
                                          <select
                                            id="composer-valence-2"
                                            class="verb-composer__select is-hidden-control"
                                            aria-label="Object 1/object 2/reflexive, slot C"
                                          >
                                            <option value="">No prefix</option>
                                            <option value="tē-2">-tē</option>
                                            <option value="tla-2">-tla</option>
                                            <option value="mo-2">-mo</option>
                                            <option value="tē+tē">tē-tē</option>
                                            <option value="tla+tla">tla-tla</option>
                                            <option value="tē+tla">tē-tla</option>
                                            <option value="mo+tla">mo-tla</option>
                                            <option value="mo+tē">mo-tē</option>
                                          </select>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                              </div>
                              <select
                                id="composer-transitivity"
                                class="verb-composer__select is-hidden-control"
                                aria-label="Verbal valence"
                              >
                                <option value="">Select transitivity</option>
                                <option value="intransitive">Intransitive</option>
                                <option value="transitive">Transitive</option>
                                <option value="bitransitive">Bitransitive</option>
                              </select>
                              <div
                                class="verb-composer__field verb-composer__bottom-field"
                                id="composer-directional-field"
                                role="group"
                                aria-label="Directional group"
                              >
                                <span class="verb-composer__sub-label">Directional</span>
                                <div
                                  class="verb-composer__chips"
                                  id="composer-directional-chips"
                                  role="group"
                                  aria-label="Directional"
                                ></div>
                                <select
                                  id="composer-directional"
                                  class="verb-composer__select is-hidden-control"
                                  aria-label="Directional"
                                >
                                  <option value="">No directional</option>
                                </select>
                              </div>
                              <label class="verb-composer__checkbox">
                                <input type="checkbox" id="composer-supportive-i" />
                                <span>optional support i/y [i]/[y]</span>
                              </label>
                              <div
                                class="verb-composer__supportive-toggle-row"
                                id="composer-supportive-i-row"
                                role="group"
                                aria-label="support i/y"
                                hidden
                                aria-hidden="true"
                              >
                                <button
                                  type="button"
                                  class="verb-chip verb-composer__supportive-i-button button-with-icon"
                                  id="verb-key-supportive-i"
                                  aria-pressed="false"
                                  aria-label="Apply optional support i/y. Pattern: [i] or [y]. y rule: #+(y)V>yV; C+(y)V>CV; V+(y)e>Ve; i+(y)V>iV; X+(y)Vj(y)V>XVjV."
                                  title="optional support i/y. Pattern: [i] or [y]. y rule: #+(y)V>yV; C+(y)V>CV; V+(y)e>Ve; i+(y)V>iV; X+(y)Vj(y)V>XVjV."
                                >
                                  <span class="button-icon button-icon--supportive" aria-hidden="true">
                                    i
                                  </span>
                                  <span class="button-label">support i/y</span>
                                </button>
                              </div>
                          <div class="verb-composer__placeholder" id="verb-composer-placeholder" aria-hidden="true">
                            <div class="calc-regex-card">
                              <div class="calc-regex-title">Active pattern</div>
                              <div class="calc-regex-body">
                                Type the direct pattern on the screen to search or derive without menus.
                              </div>
                            </div>
                        </div>
                      </div>
                      <div class="verb-block__feedback">
                        <div class="verb-rule is-empty" id="verb-rule" aria-live="polite">
                          <span class="verb-rule__label">Regla</span>
                          <span class="verb-rule__text" id="verb-rule-text"></span>
                        </div>
                        <div
                          class="verb-disambiguation is-empty"
                          id="verb-disambiguation"
                          aria-live="polite"
                        >
                          <span class="verb-disambiguation__label" id="verb-disambiguation-label"
                            >Quisiste decir</span
                          >
                          <div class="verb-disambiguation__options" id="verb-disambiguation-options"></div>
                        </div>
                      </div>
                    </section>
                  </div>
                  <input
                    type="hidden"
                    id="subject-prefix"
                    name="subject-prefix"
                    value=""
                    data-andrews-formula-role="subject"
                    data-andrews-formula-slot="person-prefix"
                    data-classical-internal-scaffold="legacy-subject-runtime-mirror"
                    data-classical-source-authorizes="none"
                  />
                  <input
                    type="hidden"
                    id="subject-suffix"
                    name="subject-suffix"
                    value=""
                    data-andrews-formula-role="subject"
                    data-andrews-formula-slot="number-suffix"
                    data-classical-internal-scaffold="legacy-subject-runtime-mirror"
                    data-classical-source-authorizes="none"
                  />
                </div>
              </form>
    `;
    }
    function ClassicalCapabilityOperationPlan() {
      return `                    <section
                      class="classical-capability-operation-plan"
                      id="classical-capability-operation-plan"
                      data-classical-capability-operation-plan="owner-selected"
                      data-classical-presentation-only="true"
                      data-classical-grammar-authority="false"
                      data-classical-source-authorizes="none"
                      data-classical-result-authorizes="none"
                      aria-labelledby="classical-capability-operation-plan-heading"
                    >
                      <span
                        class="classical-rule-control__label classical-capability-operation-plan__heading"
                        id="classical-capability-operation-plan-heading"
                      >Make the change</span>
                      <p class="classical-capability-operation-plan__status" id="classical-continuation-target" aria-label="Whole Result retained for continuation" hidden></p>
                        <section
                          class="classical-capability-navigator"
                          id="classical-capability-navigator"
                          data-classical-capability-navigator="type-compatible-candidates"
                          data-classical-capability-navigator-status="waiting"
                          data-classical-presentation-only="true"
                          data-classical-grammar-authority="false"
                          data-classical-source-authorizes="none"
                          data-classical-result-authorizes="none"
                          data-classical-lesson-authority="false"
                          data-classical-formula-string-authority="false"
                          data-classical-surface-string-authority="false"
                          aria-labelledby="classical-capability-navigator-heading"
                        >
                          <label
                            class="classical-rule-control classical-capability-navigator__field"
                            id="classical-capability-navigator-field"
                          >
                            <span
                              class="classical-rule-control__label"
                              id="classical-capability-navigator-heading"
                            >Available operations</span>
                            <select
                              id="classical-capability-navigator-operation"
                              data-classical-capability-navigator-select="true"
                              data-classical-capability-availability-authority="owner-issued-required"
                              data-classical-grammar-authority="false"
                              aria-describedby="classical-capability-navigator-status"
                              disabled
                            >
                              <option value="" selected>Apply a Source to see available operations</option>
                            </select>
                          </label>
                          <p
                            class="classical-capability-navigator__status"
                            id="classical-capability-navigator-status"
                            data-classical-capability-navigator-status-message="true"
                            data-classical-presentation-only="true"
                            role="status"
                            aria-live="polite"
                          >Waiting for an owner-issued Source or Result.</p>
                          <details id="classical-capability-navigator-unavailable" hidden>
                            <summary>Why unavailable</summary>
                            <p class="classical-capability-navigator__status" id="classical-capability-navigator-counts"></p>
                          <ul
                            class="classical-capability-navigator__pathways"
                            id="classical-capability-navigator-pathways"
                            data-classical-capability-navigator-pathways="type-compatible"
                            data-classical-presentation-only="true"
                            data-classical-grammar-authority="false"
                            aria-label="Operation prerequisites and restrictions"
                            aria-hidden="true"
                            hidden
                          ></ul>
                          </details>
                        </section>
                      <label
                        class="classical-rule-control classical-capability-operation-plan__binding-field"
                        id="classical-capability-navigator-binding-field"
                        hidden
                      >
                        <span class="classical-rule-control__label">Use this Result as</span>
                        <select
                          id="classical-capability-navigator-binding"
                          data-classical-capability-binding-choice="true"
                          data-classical-grammar-authority="false"
                          disabled
                        >
                          <option value="" selected>Select one role</option>
                        </select>
                      </label>
                      <div
                        class="classical-rule-control classical-capability-operation-plan__binding-field"
                        id="classical-capability-required-result-field"
                        data-classical-capability-required-result="owner-filtered"
                        data-classical-presentation-only="true"
                        data-classical-grammar-authority="false"
                        hidden
                      >
                        <label
                          class="classical-rule-control__label"
                          id="classical-capability-required-result-label"
                          for="classical-capability-required-result"
                        >Add another Result</label>
                        <select
                          id="classical-capability-required-result"
                          data-classical-capability-required-result-choice="true"
                          data-classical-grammar-authority="false"
                          aria-describedby="classical-capability-required-result-status"
                          disabled
                        >
                          <option value="" selected>Choose a saved Result</option>
                        </select>
                        <button
                          type="button"
                          id="classical-capability-required-result-use"
                          disabled
                        >Use this Result</button>
                        <p
                          class="classical-capability-operation-plan__status"
                          id="classical-capability-required-result-status"
                          data-classical-presentation-only="true"
                          data-classical-grammar-authority="false"
                          aria-live="polite"
                        >Compatible owner-issued Results will appear here.</p>
                      </div>
                      <p
                        class="classical-capability-operation-plan__status"
                        id="classical-capability-operation-plan-status"
                        data-classical-capability-operation-plan-status="waiting"
                        data-classical-presentation-only="true"
                        data-classical-grammar-authority="false"
                        aria-live="polite"
                        aria-atomic="true"
                      >Choose an available operation for this Source.</p>
                      <div
                        class="classical-capability-operation-plan__choices"
                        id="classical-capability-operation-choices"
                        data-classical-capability-operation-choices="owner-projected"
                        data-classical-presentation-only="true"
                        data-classical-grammar-authority="false"
                        hidden
                      ></div>
                      <dl class="classical-capability-operation-plan__facts classical-capability-navigator__facts">
                        <div class="classical-capability-operation-plan__fact">
                          <dt>Changes</dt>
                          <dd data-classical-capability-navigator-changes="true">Waiting</dd>
                        </div>
                        <div class="classical-capability-operation-plan__fact">
                          <dt>Preserves</dt>
                          <dd data-classical-capability-navigator-preserves="true">Waiting</dd>
                        </div>
                      </dl>
                      <div class="classical-capability-operation-plan__actions">
                        <button
                          type="button"
                          id="classical-capability-apply-operation"
                          data-classical-capability-apply-operation="owner-execution-required"
                          data-classical-presentation-only="true"
                          data-classical-grammar-authority="false"
                          aria-describedby="classical-capability-navigator-status"
                          disabled
                        >Make Result</button>
                      </div>
                    </section>
      `;
    }
    function ClassicalAuthorityPanel() {
      return `          <section
                class="panel tense-tabs-panel formula-controls-panel panel-stack-pane"
                id="panel-stack-pane-tense"
                data-panel-stack-pane="formula"
                data-andrews-stage="authority-controls"
                data-andrews-stage-label="2 Grammar"
                data-andrews-panel="#2-authority"
                data-andrews-panel-role="authority"
                data-andrews-general-formula="subject-predicate"
                data-andrews-subject-formula="#person+...+number#"
                data-andrews-vnc-predicate="valence+stem+tense"
                data-andrews-nnc-predicate="state+stem"
                data-andrews-vnc-layers="verbstem > verbcore > predicate > CNV"
                data-andrews-nnc-layers="nounstem > nouncore/predicate > CNN"
                data-classical-workbench-stage="grammar"
                data-classical-stage-authority="false"
                role="tabpanel"
                aria-labelledby="panel-stack-tab-formula"
              >
                <div class="panel-block-title">
                  <button
                    type="button"
                    class="panel-pane-nav-btn panel-pane-nav-btn--prev"
                    data-pane-nav-from="formula"
                    data-pane-nav-direction="prev"
                    aria-label="Go to previous panel"
                    title="Previous panel"
                  >
                    <span aria-hidden="true">◀</span>
                  </button>
                  <span class="panel-block-step">2</span>
                  <h2
                    class="panel-block-text"
                    id="classical-stage-grammar-heading"
                    data-classical-stage-heading="grammar"
                  >Grammar</h2>
                  <button
                    type="button"
                    class="panel-pane-nav-btn panel-pane-nav-btn--next"
                    data-pane-nav-from="formula"
                    data-pane-nav-direction="next"
                    aria-label="Go to next panel"
                    title="Next panel"
                  >
                    <span aria-hidden="true">▶</span>
                  </button>
                </div>
                <p class="classical-toy-stage-prompt" data-classical-toy-stage-prompt="grammar">
                  Choose only the change you want to make.
                </p>
                <div
                  class="calc-operators formula-controls-grid"
                  data-andrews-formula-role="formula-mode-derivation-controls"
                  aria-label="Formula controls"
                >
                  <section
                    class="calc-operator calc-operator--mode calc-operator--source-authority-mirror"
                    data-classical-authority-follows-source="true"
                    aria-label="Grammar structure determined by Source"
                  >
                    <div class="calc-operator__label">Source structure</div>
                    <div
                      class="calc-operator-grid calc-operator-grid--mode"
                      role="group"
                      aria-label="Internal Source mirror"
                    >
                      <button
                        type="button"
                        class="calc-operator-chip"
                        data-tense-mode="verbo"
                        data-mode-system="unit"
                        data-classical-authority-mirror="vnc"
                        aria-pressed="true"
                      >
                        <span class="calc-operator-chip__main">VNC</span>
                        <span class="calc-operator-chip__unit">VNC structure</span>
                        <span class="calc-operator-chip__route">VNC Source</span>
                      </button>
                      <button
                        type="button"
                        class="calc-operator-chip"
                        data-tense-mode="sustantivo"
                        data-mode-system="unit"
                        data-classical-authority-mirror="nnc"
                        aria-pressed="false"
                      >
                        <span class="calc-operator-chip__main">NNC</span>
                        <span class="calc-operator-chip__unit">NNC structure</span>
                        <span class="calc-operator-chip__route">NNC Source</span>
                      </button>
                    </div>
                    <div class="calc-unit-route-strip" aria-label="Grammar route">
                      <span class="calc-unit-route-strip__label">Source</span>
                      <span class="calc-unit-route-strip__route">VNC / NNC</span>
                    </div>
                  </section>
                  <section
                    class="calc-operator calc-operator--derivation"
                    aria-label="Verbal derivation"
                  >
                    <div class="calc-operator__label">Derivation</div>
                    <div
                      class="calc-operator-grid calc-operator-grid--derivation"
                      role="group"
                      aria-label="Verbal derivation"
                    >
                      <button
                        type="button"
                        class="calc-operator-chip"
                        data-derivation-type="direct"

                        aria-pressed="true"
                      >
                        Direct
                      </button>
                      <button
                        type="button"
                        class="calc-operator-chip"
                        data-derivation-type="causative"

                        aria-pressed="false"
                      >
                        <span class="calc-operator-chip__main">Causative</span>
                      </button>
                      <button
                        type="button"
                        class="calc-operator-chip"
                        data-derivation-type="applicative"

                        aria-pressed="false"
                      >
                        <span class="calc-operator-chip__main">Applicative</span>
                      </button>
                    </div>
                  </section>
                  <section
                    class="calc-operator calc-operator--classical-rule-logic"
                    id="classical-rule-logic-controls"
                    data-classical-rule-logic-controls="true"
                    aria-label="Classical Nahuatl rule logic"
                  >
                    <div class="calc-operator__label">Logic</div>
${ClassicalCapabilityOperationPlan()}
                    <section
                      class="classical-applied-grammar-account"
                      id="classical-applied-grammar-account"
                      data-classical-applied-grammar-account="true"
                      data-classical-applied-grammar-status="waiting"
                      data-classical-presentation-only="true"
                      data-classical-grammar-authority="false"
                      aria-label="Applied grammar"
                      aria-live="polite"
                    >
                      <div class="classical-applied-grammar-account__path-row">
                        <span class="classical-applied-grammar-account__label">Applied</span>
                        <span
                          class="classical-applied-grammar-account__path"
                          data-classical-applied-grammar-path="true"
                        >Waiting for an owner-issued Result</span>
                      </div>
                      <dl class="classical-applied-grammar-account__facts">
                        <div class="classical-applied-grammar-account__fact">
                          <dt>Changes</dt>
                          <dd data-classical-applied-grammar-changes="true">Waiting</dd>
                        </div>
                        <div class="classical-applied-grammar-account__fact">
                          <dt>Preserves</dt>
                          <dd data-classical-applied-grammar-preserves="true">Waiting</dd>
                        </div>
                      </dl>
                    </section>
                    <div class="classical-rule-controls-grid">
                      <div class="classical-nnc-authority-heading" data-classical-nnc-authority-heading="subject" hidden aria-hidden="true">Subject</div>
                      <div class="classical-nnc-authority-heading" data-classical-nnc-authority-heading="state" hidden aria-hidden="true">State</div>
                      <div class="classical-nnc-authority-heading" data-classical-nnc-authority-heading="nounstem" hidden aria-hidden="true">Nounstem</div>
                      <div class="classical-nnc-authority-heading" data-classical-nnc-authority-heading="sentence" hidden aria-hidden="true">Sentence</div>
                      <label class="classical-rule-control" data-classical-vnc-subject-agreement-mirror="true" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Subject agreement</span>
                        <select
                          id="classical-rule-logic-subject"
                          data-classical-rule-logic-control="subject"
                          tabindex="-1"
                        >
                          <option value="1sg" selected>1sg</option>
                          <option value="2sg">2sg</option>
                          <option value="3sg">3sg</option>
                          <option value="3common">3 common</option>
                          <option value="1pl">1pl</option>
                          <option value="2pl">2pl</option>
                          <option value="3pl">3pl</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-control="subject" data-classical-vnc-authority-order="subject-person" hidden>
                        <span class="classical-rule-control__label">Person</span>
                        <select id="classical-rule-logic-vnc-subject-person" data-classical-rule-logic-control="vnc-subject-person">
                          <option value="1" selected>first</option>
                          <option value="2">second</option>
                          <option value="3">third</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-control="subject" data-classical-vnc-authority-order="subject-animacy" hidden>
                        <span class="classical-rule-control__label">Animacy</span>
                        <select id="classical-rule-logic-vnc-subject-animacy" data-classical-rule-logic-control="vnc-subject-animacy">
                          <option value="animate" selected>animate</option>
                          <option value="nonanimate">nonanimate</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-control="subject" data-classical-vnc-authority-order="subject-humanness" hidden>
                        <span class="classical-rule-control__label">Humanness</span>
                        <select id="classical-rule-logic-vnc-subject-humanness" data-classical-rule-logic-control="vnc-subject-humanness">
                          <option value="human" selected>human</option>
                          <option value="nonhuman">nonhuman</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-control="subject" data-classical-vnc-authority-order="subject-number" hidden>
                        <span class="classical-rule-control__label">Number</span>
                        <select id="classical-rule-logic-vnc-subject-number" data-classical-rule-logic-control="vnc-subject-number">
                          <option value="singular" selected>singular</option>
                          <option value="common">common</option>
                          <option value="plural">plural</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="subject" data-classical-nnc-authority-order="subject-person" hidden>
                        <span class="classical-rule-control__label">Person</span>
                        <select id="classical-rule-logic-nnc-subject-person" data-classical-rule-logic-control="nnc-subject-person">
                          <option value="1">first</option>
                          <option value="2">second</option>
                          <option value="3" selected>third</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="subject" data-classical-nnc-authority-order="subject-animacy" hidden>
                        <span class="classical-rule-control__label">Animacy</span>
                        <select id="classical-rule-logic-nnc-subject-animacy" data-classical-rule-logic-control="nnc-subject-animacy">
                          <option value="animate" selected>animate</option>
                          <option value="nonanimate">nonanimate</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="subject" data-classical-nnc-authority-order="subject-humanness" hidden>
                        <span class="classical-rule-control__label">Humanness</span>
                        <select id="classical-rule-logic-nnc-subject-humanness" data-classical-rule-logic-control="nnc-subject-humanness">
                          <option value="human" selected>human</option>
                          <option value="nonhuman">nonhuman</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="subject" data-classical-nnc-authority-order="subject-number" hidden>
                        <span class="classical-rule-control__label">Number</span>
                        <select id="classical-rule-logic-nnc-subject-number" data-classical-rule-logic-control="nnc-subject-number">
                          <option value="singular" selected>singular</option>
                          <option value="common">common</option>
                          <option value="plural">plural</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="discourse" data-classical-nnc-authority-order="sentence-position" hidden>
                        <span class="classical-rule-control__label">Clause position</span>
                        <select id="classical-rule-logic-nnc-clause-position" data-classical-rule-logic-control="nnc-clause-position">
                          <option value="initial" selected>initial</option>
                          <option value="noninitial">noninitial</option>
                        </select>
                      </label>
                      <label class="classical-rule-control classical-rule-control--checkbox" data-classical-nnc-authority-control="context" data-classical-nnc-authority-order="context-doubled-first-plural" hidden>
                        <span class="classical-rule-control__label">Doubled first plural</span>
                        <input
                          type="checkbox"
                          id="classical-rule-logic-nnc-doubled-first-plural"
                          value="doubled"
                          data-classical-rule-logic-control="nnc-doubled-first-plural"
                          data-classical-checked-value="doubled"
                          data-classical-unchecked-value="ordinary"


                        />
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="context" data-classical-nnc-authority-order="context-dependent-in" hidden>
                        <span class="classical-rule-control__label">Adjunctor in</span>
                        <select
                          id="classical-rule-logic-nnc-dependent-clause-in"
                          data-classical-rule-logic-control="nnc-dependent-clause-in"
                        >
                          <option value="none" selected>none</option>
                          <option value="dependent-clause">dependent clause, separate in</option>
                          <option value="fused-tlein">elliptical tlein</option>
                          <option value="fused-tlei">elliptical tlei</option>
                          <option value="fused-tlen">elliptical tlen</option>
                          <option value="fused-aquin">elliptical āquin</option>
                          <option value="fused-aqui">elliptical aqui</option>
                        </select>
                      </label>
                      <label class="classical-rule-control classical-rule-control--checkbox" data-classical-nnc-authority-control="context" data-classical-nnc-authority-order="context-special-human-use" hidden>
                        <span class="classical-rule-control__label">Special human use of itlah</span>
                        <input
                          type="checkbox"
                          id="classical-rule-logic-nnc-special-human-use"
                          value="selected"
                          data-classical-rule-logic-control="nnc-special-human-use"
                          data-classical-checked-value="selected"
                          data-classical-unchecked-value="not-selected"


                        />
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="ordinary" data-classical-nnc-authority-order="predicate-state" hidden>
                        <span class="classical-rule-control__label">State</span>
                        <select id="classical-rule-logic-nnc-state" data-classical-rule-logic-control="nnc-state">
                          <option value="absolutive" selected>absolutive</option>
                          <option value="possessive">possessive</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="ordinary" data-classical-nnc-authority-order="stem-formation" hidden>
                        <span class="classical-rule-control__label">Stem formation</span>
                        <select id="classical-rule-logic-nnc-predicate-form" data-classical-rule-logic-control="nnc-predicate-form">
                          <option value="source-stem" selected>source stem</option>
                          <option value="yo-matrix">(-yō)-tl- matrix</option>
                          <option value="secondary-general-use">secondary general-use stem (tē-)</option>
                          <option value="analogical-restricted-use">tla possessive predicate → restricted-use stem</option>
                          <option value="tec-title">special general-use stem (tēc)</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="ordinary" data-classical-nnc-authority-order="predicate-stem-relation" hidden>
                        <span class="classical-rule-control__label">Stem relation</span>
                        <select id="classical-rule-logic-nnc-stem-relation" data-classical-rule-logic-control="nnc-stem-relation">
                          <option value="plain" selected>plain</option>
                          <option value="affinity">affinity</option>
                          <option value="distributive-varietal">distributive / varietal</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="quantity" data-classical-nnc-authority-order="quantity-plural-formation" hidden>
                        <span class="classical-rule-control__label">Plural formation</span>
                        <select id="classical-rule-logic-nnc-quantity-plural-formation" data-classical-rule-logic-control="nnc-quantity-plural-formation">
                          <option value="internal-n" selected>normal · internal n</option>
                          <option value="plain-variant">variant · unchanged stem</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="ordinary" data-classical-nnc-authority-order="nonspecific-form" hidden>
                        <span class="classical-rule-control__label">Nonspecific possessor form</span>
                        <select id="classical-rule-logic-nnc-nonspecific-human-form" data-classical-rule-logic-control="nnc-nonspecific-human-form">
                          <option value="tē">tē · regular</option>
                          <option value="ti">ti · reduced</option>
                          <option value="t">t · reduced</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="ordinary" data-classical-nnc-authority-order="singular-ending" hidden>
                        <span class="classical-rule-control__label">Possessive number ending</span>
                        <select id="classical-rule-logic-nnc-singular-connector" data-classical-rule-logic-control="nnc-singular-connector">
                          <option value="hui">-hui</option>
                          <option value="silent">silent</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="ordinary" data-classical-nnc-authority-order="plural-ending" hidden>
                        <span class="classical-rule-control__label">Number ending</span>
                        <select id="classical-rule-logic-nnc-plural-connector" data-classical-rule-logic-control="nnc-plural-connector">
                          <option value="" selected>Choose ending</option>
                          <option value="sounded">sounded ending</option>
                          <option value="t-in">-tin</option>
                          <option value="silent-silent">silent ending</option>
                          <option value="silent">silent inherited ending</option>
                          <option value="m-eh">-meh</option>
                          <option value="0-h">-h</option>
                          <option value="hu-ān">-huān (automatic)</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-nnc-authority-control="possessive" data-classical-nnc-authority-order="predicate-possessor" hidden>
                        <span class="classical-rule-control__label">Possessor</span>
                        <select id="classical-rule-logic-nnc-possessor" data-classical-rule-logic-control="nnc-possessor">
                          <option value="reciprocal">reciprocal ne</option>
                          <option value="nonspecific-human">nonspecific human tē</option>
                          <option value="nonspecific-nonhuman">nonspecific nonhuman tla</option>
                          <option value="1sg">1sg</option>
                          <option value="2sg">2sg</option>
                          <option value="3sg" selected>3sg</option>
                          <option value="1pl">1pl</option>
                          <option value="2pl">2pl</option>
                          <option value="3pl">3pl</option>
                        </select>
                      </label>
                      <label class="classical-rule-control classical-rule-control--checkbox" data-classical-nnc-authority-control="possessive" data-classical-nnc-authority-order="predicate-possessor-reduplication" hidden>
                        <span class="classical-rule-control__label">Reduplicate possessor</span>
                        <input
                          type="checkbox"
                          id="classical-rule-logic-nnc-possessor-reduplication"
                          value="reduplicated"
                          data-classical-rule-logic-control="nnc-possessor-reduplication"
                          data-classical-checked-value="reduplicated"
                          data-classical-unchecked-value="single"


                        />
                      </label>
                      <label class="classical-rule-control classical-rule-control--checkbox" data-classical-nnc-authority-control="ordinary" data-classical-nnc-authority-order="subject-metaphorical-use" hidden>
                        <span class="classical-rule-control__label">Metaphorical use</span>
                        <input
                          type="checkbox"
                          id="classical-rule-logic-nnc-metaphorical-use"
                          value="metaphorical"
                          data-classical-rule-logic-control="nnc-metaphorical-use"
                          data-classical-checked-value="metaphorical"
                          data-classical-unchecked-value="literal"


                        />
                      </label>
                      <section
                        class="classical-whole-canvas-choice-grid classical-relational-nnc-authority"
                        id="classical-relational-nnc-authority"
                        data-classical-relational-nnc-authority="typed-decisions"
                        aria-label="Relational NNC grammar"
                        aria-hidden="true"
                        hidden
                      >
                        <div class="classical-rule-surface__format-title classical-relational-nnc-authority__title">Nounstem grammar</div>
                        <label class="classical-rule-control" id="classical-relational-nnc-operation-field">
                          <span class="classical-rule-control__label">Operation</span>
                          <select id="classical-relational-nnc-operation" data-classical-relational-nnc-control="operation">
                            <option value="relational-nnc" selected>relational NNC</option>
                            <option value="compound-embed">embed relational stem in a compound</option>
                            <option value="associated-entity">associated entity</option>
                            <option value="pertinency">pertinency</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" id="classical-relational-nnc-usage-field">
                          <span class="classical-rule-control__label">Predicate formation</span>
                          <select id="classical-relational-nnc-option" data-classical-relational-nnc-control="option"></select>
                        </label>
                        <label class="classical-rule-control" id="classical-relational-nnc-source-formation-field" hidden>
                          <span class="classical-rule-control__label">Embedded source formation</span>
                          <select id="classical-relational-nnc-source-formation" data-classical-relational-nnc-control="source-formation">
                            <option value="plain-nounstem" selected>nounstem</option>
                            <option value="preterit-agentive">preterit-agentive general-use stem</option>
                            <option value="active-action">active-action general-use stem</option>
                            <option value="can-interrogative">interrogative cā-n</option>
                            <option value="can-modified">modified interrogative X-cā-n</option>
                            <option value="imperfect-active">active imperfect predicate</option>
                            <option value="imperfect-passive">passive imperfect predicate</option>
                            <option value="imperfect-impersonal">impersonal imperfect predicate</option>
                            <option value="present-yohua">present yohua predicate</option>
                            <option value="perfective-active">active perfective core</option>
                            <option value="perfective-impersonal-tla">tla-impersonal perfective core</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" id="classical-relational-nnc-source-kind-field" hidden>
                          <span class="classical-rule-control__label">Embedded Source type</span>
                          <select id="classical-relational-nnc-source-kind" data-classical-relational-nnc-control="source-kind">
                            <option value="" selected>Choose the Source type</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" id="classical-relational-nnc-pertinency-source-field" hidden>
                          <span class="classical-rule-control__label">Pertinency source</span>
                          <select id="classical-relational-nnc-pertinency-source" data-classical-relational-nnc-control="pertinency-source">
                            <option value="direct-relational" selected>relational stem</option>
                            <option value="associated-entity">associated-entity stem</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" id="classical-relational-nnc-state-field">
                          <span class="classical-rule-control__label">State</span>
                          <select id="classical-relational-nnc-state" data-classical-relational-nnc-control="state">
                            <option value="absolutive" selected>absolutive</option>
                            <option value="possessive">possessive</option>
                          </select>
                        </label>
                        <label
                          class="classical-rule-control"
                          id="classical-relational-nnc-derived-state-field"
                          data-classical-relational-nnc-derived-fact="state"
                          data-classical-grammar-authority="false"
                          hidden
                        >
                          <span class="classical-rule-control__label">State</span>
                          <output
                            class="classical-rule-control__derived-value"
                            id="classical-relational-nnc-derived-state"
                            aria-live="polite"
                          ></output>
                        </label>
                        <label class="classical-rule-control" id="classical-relational-nnc-possessor-field">
                          <span class="classical-rule-control__label">Possessor</span>
                          <select id="classical-relational-nnc-possessor" data-classical-relational-nnc-control="possessor">
                            <option value="1sg">1sg</option>
                            <option value="2sg">2sg</option>
                            <option value="3sg" selected>3sg</option>
                            <option value="3common">3 common</option>
                            <option value="1pl">1pl</option>
                            <option value="2pl">2pl</option>
                            <option value="3pl">3pl</option>
                            <option value="nonspecific-human">nonspecific human</option>
                            <option value="nonspecific-nonhuman">nonspecific nonhuman</option>
                            <option value="reciprocal">reciprocal</option>
                          </select>
                        </label>
                        <label class="classical-rule-control">
                          <span class="classical-rule-control__label">Subject realization</span>
                          <select id="classical-relational-nnc-subject-mode" data-classical-relational-nnc-control="subject-mode">
                            <option value="adverbialized" selected>adverbialized</option>
                            <option value="normal">normal subject</option>
                          </select>
                        </label>
                        <label class="classical-rule-control" id="classical-relational-nnc-subject-field" hidden>
                          <span class="classical-rule-control__label">Subject</span>
                          <select id="classical-relational-nnc-subject" data-classical-relational-nnc-control="subject">
                            <option value="1sg">1sg</option>
                            <option value="2sg">2sg</option>
                            <option value="3sg">3sg</option>
                            <option value="3common" selected>3 common</option>
                            <option value="1pl">1pl</option>
                            <option value="2pl">2pl</option>
                            <option value="3pl">3pl</option>
                          </select>
                        </label>
                        <label
                          class="classical-rule-control"
                          id="classical-relational-nnc-derived-subject-field"
                          data-classical-relational-nnc-derived-fact="subject"
                          data-classical-grammar-authority="false"
                          hidden
                        >
                          <span class="classical-rule-control__label">Subject</span>
                          <output
                            class="classical-rule-control__derived-value"
                            id="classical-relational-nnc-derived-subject"
                            aria-live="polite"
                          ></output>
                        </label>
                        <label class="classical-rule-control" id="classical-relational-nnc-affective-field">
                          <span class="classical-rule-control__label">Affective</span>
                          <select id="classical-relational-nnc-affective" data-classical-relational-nnc-control="affective">
                            <option value="none" selected>none</option>
                            <option value="honorific">honorific</option>
                            <option value="pejorative">pejorative</option>
                          </select>
                        </label>
                      </section>
                      <section
                        id="classical-adverbial-nuclear-authority"
                        class="classical-whole-canvas-choice-grid"
                        data-construction-for="adverbial-nuclear"
                        aria-label="Adverbial nuclear grammar"
                        aria-hidden="true"
                        hidden
                      >
                        <div class="classical-rule-surface__format-title">Adverbial grammar</div>
                        <label class="classical-rule-control" data-adverbial-choice-axis="degree" hidden>
                          <span class="classical-rule-control__label">Degree</span>
                          <select id="classical-adverbial-degree" data-classical-rule-logic-control="adverbial-degree"></select>
                        </label>
                        <label class="classical-rule-control" data-adverbial-choice-axis="scope" hidden>
                          <span class="classical-rule-control__label">Scope</span>
                          <select id="classical-adverbial-scope" data-classical-rule-logic-control="adverbial-scope"></select>
                        </label>
                        <label class="classical-rule-control" data-adverbial-choice-axis="preceding-particle" hidden>
                          <span class="classical-rule-control__label">Preceding particle</span>
                          <select id="classical-adverbial-preceding-particle" data-classical-rule-logic-control="adverbial-preceding-particle"></select>
                        </label>
                        <label class="classical-rule-control" data-adverbial-choice-axis="negative-particle" hidden>
                          <span class="classical-rule-control__label">Negative particle</span>
                          <select id="classical-adverbial-negative-particle" data-classical-rule-logic-control="adverbial-negative-particle"></select>
                        </label>
                        <label class="classical-rule-control" data-adverbial-choice-axis="stress-partner" hidden>
                          <span class="classical-rule-control__label">Stress partner</span>
                          <select id="classical-adverbial-stress-partner" data-classical-rule-logic-control="adverbial-stress-partner"></select>
                        </label>
                        <label class="classical-rule-control" data-adverbial-choice-axis="surface-variant" hidden>
                          <span class="classical-rule-control__label">Written variant</span>
                          <select id="classical-adverbial-variant" data-classical-rule-logic-control="adverbial-variant"></select>
                        </label>
                        <label class="classical-rule-control" data-adverbial-choice-axis="sentence-position" hidden>
                          <span class="classical-rule-control__label">Sentence position</span>
                          <select id="classical-adverbial-sentence-position" data-classical-rule-logic-control="adverbial-sentence-position"></select>
                        </label>
                        <label class="classical-rule-control" data-adverbial-choice-axis="clause-type" hidden>
                          <span class="classical-rule-control__label">Clause type</span>
                          <select id="classical-adverbial-clause-type" data-classical-rule-logic-control="adverbial-clause-type"></select>
                        </label>
                        <label class="classical-rule-control" data-adverbial-choice-axis="negation-scope" hidden>
                          <span class="classical-rule-control__label">Negation scope</span>
                          <select id="classical-adverbial-negation-scope" data-classical-rule-logic-control="adverbial-negation-scope"></select>
                        </label>
                        <div
                          id="classical-adverbial-lexical-facts"
                          class="classical-rule-control__hint"
                          data-classical-source-authorizes="none"
                          aria-live="polite"
                        ></div>
                      </section>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-mood">
                        <span class="classical-rule-control__label">Mood</span>
                        <select
                          id="classical-rule-logic-mood"
                          data-classical-rule-logic-control="mood"
                        >
                          <option value="indicative" selected>indicative</option>
                          <option value="optative">optative</option>
                          <option value="admonitive">admonitive</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-tense">
                        <span class="classical-rule-control__label">Tense</span>
                        <select
                          id="classical-rule-logic-tense"
                          data-classical-rule-logic-control="tense"
                        >
                          <option value="present" selected>present</option>
                          <option value="preterit-as-present">preterit-as-present</option>
                          <option value="preterit">preterit</option>
                          <option value="future">future</option>
                          <option value="distant-past">distant past</option>
                          <option value="distant-past-as-past">distant-past-as-past</option>
                          <option value="customary-present">customary present</option>
                          <option value="imperfect">imperfect</option>
                          <option value="nonpast">nonpast</option>
                          <option value="past">past</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-tense" hidden>
                        <span class="classical-rule-control__label">Admonitive plural ending</span>
                        <select id="classical-rule-logic-admonitive-plural-ending" data-classical-rule-logic-control="admonitive-plural-ending">
                          <option value="in" selected>-tin</option>
                          <option value="ih">-tih</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-tense" hidden>
                        <span class="classical-rule-control__label">Singular connector</span>
                        <select id="classical-rule-logic-finite-singular-connector" data-classical-rule-logic-control="finite-singular-connector">
                          <option value="silent" selected>Silent · usual</option>
                          <option value="qui">qui · archaic</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-tense" hidden>
                        <span class="classical-rule-control__label">Negative form</span>
                        <select id="classical-rule-logic-defective-a-negative" data-classical-rule-logic-control="defective-a-negative">
                          <option value="" selected>ay- · ayāc</option>
                          <option value="ah">ah- · ahāc</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-derivation-option" data-classical-derivation-authority-control="formation" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Grammar-supported formation</span>
                        <select
                          id="classical-rule-logic-derivation-option"
                          data-classical-rule-logic-control="derivation-option"
                        >
                          <option value="" selected>Choose a grammar-supported formation</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-operation">
                        <span class="classical-rule-control__label">Next VNC derivation layer</span>
                        <select id="classical-rule-logic-late-operation" data-classical-rule-logic-control="late-operation" data-classical-application-operation-control="vnc:derivational-operation">
${renderClassicalVncLateOperationOptions("classical-rule-logic-late-operation")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-variant">
                        <span class="classical-rule-control__label">Grammar-supported formation</span>
                        <select id="classical-rule-logic-late-variant" data-classical-rule-logic-control="late-variant">
${renderClassicalVncLateOperationOptions("classical-rule-logic-late-variant")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-matrix">
                        <span class="classical-rule-control__label">Matrix stem</span>
                        <input id="classical-rule-logic-compound-matrix" data-classical-rule-logic-control="compound-matrix" type="text" value="" autocomplete="off" spellcheck="false" />
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-recursive-compound-role" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Captured compound’s next role</span>
                        <select id="classical-rule-logic-compound-recursive-role" data-classical-rule-logic-control="compound-recursive-role">
                          <option value="embed" selected>use captured Result as the embed</option>
                          <option value="matrix">use captured Result as the matrix</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-matrix-initial-i" hidden>
                        <span class="classical-rule-control__label">Matrix initial i</span>
                        <select id="classical-rule-logic-compound-matrix-initial-i" data-classical-rule-logic-control="compound-matrix-initial-i">
                          <option value="">Choose an analysis</option>
                          <option value="real">Real i</option>
                          <option value="supportive">Supportive i</option>
                          <option value="context-sensitive">Context-sensitive i</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-matrix-class">
                        <span class="classical-rule-control__label">Matrix class</span>
                        <select id="classical-rule-logic-compound-matrix-class" data-classical-rule-logic-control="compound-matrix-class">
${renderClassicalVncLateOperationOptions("classical-rule-logic-compound-matrix-class")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-itz-sense">
                        <span class="classical-rule-control__label">itz embed meaning</span>
                        <select id="classical-rule-logic-compound-itz-sense" data-classical-rule-logic-control="compound-itz-sense">
${renderClassicalVncLateOperationOptions("classical-rule-logic-compound-itz-sense")}
                        </select>
                      </label>
                      <label class="classical-rule-control classical-rule-control--checkbox" data-classical-vnc-authority-order="verbstem-late-ya-syncopation">
                        <span class="classical-rule-control__label">Use syncopated t-ā</span>
                        <input id="classical-rule-logic-compound-ya-syncopation" data-classical-rule-logic-control="compound-ya-syncopation" type="checkbox" data-classical-checked-value="true" data-classical-unchecked-value="false" />
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-event-order">
                        <span class="classical-rule-control__label">Event order</span>
                        <select id="classical-rule-logic-compound-event-order" data-classical-rule-logic-control="compound-event-order">
${renderClassicalVncLateOperationOptions("classical-rule-logic-compound-event-order")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-nonactive-scope">
                        <span class="classical-rule-control__label">Nonactive scope</span>
                        <select id="classical-rule-logic-compound-nonactive-scope" data-classical-rule-logic-control="compound-nonactive-scope">
${renderClassicalVncLateOperationOptions("classical-rule-logic-compound-nonactive-scope")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-matrix-nonactive" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Matrix formation</span>
                        <select id="classical-rule-logic-compound-matrix-nonactive" data-classical-rule-logic-control="compound-matrix-nonactive">
                          <option value="">Choose a formation</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-subject-animacy">
                        <span class="classical-rule-control__label">Subject animacy</span>
                        <select id="classical-rule-logic-compound-subject-animacy" data-classical-rule-logic-control="compound-subject-animacy">
${renderClassicalVncLateOperationOptions("classical-rule-logic-compound-subject-animacy")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-possession">
                        <span class="classical-rule-control__label">Possessed predicate</span>
                        <input id="classical-rule-logic-compound-possessive-stem" data-classical-rule-logic-control="compound-possessive-stem" type="text" value="" autocomplete="off" spellcheck="false" />
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-possessor">
                        <span class="classical-rule-control__label">Possessor</span>
                        <select id="classical-rule-logic-compound-possessor" data-classical-rule-logic-control="compound-possessor">
${renderClassicalVncLateOperationOptions("classical-rule-logic-compound-possessor")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-repetition">
                        <span class="classical-rule-control__label">Reduplications</span>
                        <select id="classical-rule-logic-frequentative-repetitions" data-classical-rule-logic-control="frequentative-repetitions">
${renderClassicalVncLateOperationOptions("classical-rule-logic-frequentative-repetitions")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-frequentative-target">
                        <span class="classical-rule-control__label">Reduplication target</span>
                        <select id="classical-rule-logic-frequentative-target" data-classical-rule-logic-control="frequentative-target">
${renderClassicalVncLateOperationOptions("classical-rule-logic-frequentative-target")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-frequentative-initial-i">
                        <span class="classical-rule-control__label">Initial i in copying</span>
                        <select id="classical-rule-logic-frequentative-initial-i-treatment" data-classical-rule-logic-control="frequentative-initial-i-treatment">
${renderClassicalVncLateOperationOptions("classical-rule-logic-frequentative-initial-i-treatment")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-late-frequentative-scope">
                        <span class="classical-rule-control__label">Meaning focus</span>
                        <select id="classical-rule-logic-frequentative-scope" data-classical-rule-logic-control="frequentative-scope">
${renderClassicalVncLateOperationOptions("classical-rule-logic-frequentative-scope")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-purposive-series">
                        <span class="classical-rule-control__label">Purposive series</span>
                        <select id="classical-rule-logic-purposive-series" data-classical-rule-logic-control="purposive-series">
${renderClassicalVncLateOperationOptions("classical-rule-logic-purposive-series")}
                        </select>
                      </label>
                      <label class="classical-rule-control classical-rule-control--checkbox" data-classical-vnc-authority-order="verbstem-purposive-n">
                        <span class="classical-rule-control__label">Plural n variant</span>
                        <input id="classical-rule-logic-purposive-irregular-n" data-classical-rule-logic-control="purposive-irregular-n" type="checkbox" data-classical-checked-value="true" data-classical-unchecked-value="false" />
                      </label>
                      <label class="classical-rule-control classical-rule-control--checkbox" data-classical-vnc-authority-order="verbstem-purposive-sounded-future">
                        <span class="classical-rule-control__label">Rare sounded future</span>
                        <input id="classical-rule-logic-purposive-sounded-future" data-classical-rule-logic-control="purposive-sounded-future" type="checkbox" data-classical-checked-value="true" data-classical-unchecked-value="false" />
                      </label>
                      <label class="classical-rule-control classical-rule-control--checkbox" data-classical-vnc-authority-order="verbstem-purposive-early-singular-glottal">
                        <span class="classical-rule-control__label">Early singular glottal variant</span>
                        <input id="classical-rule-logic-purposive-early-singular-glottal" data-classical-rule-logic-control="purposive-early-singular-glottal" type="checkbox" data-classical-checked-value="true" data-classical-unchecked-value="false" />
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-purposive-external">
                        <span class="classical-rule-control__label">External directional</span>
                        <select id="classical-rule-logic-purposive-external" data-classical-rule-logic-control="purposive-external">
${renderClassicalVncLateOperationOptions("classical-rule-logic-purposive-external")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-compound-attitude-analysis" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Compound meaning</span>
                        <select id="classical-rule-logic-compound-attitude-analysis" data-classical-rule-logic-control="compound-attitude-analysis">
                          <option value="compositional">Separate events</option>
                          <option value="lexicalized">One idiomatic meaning</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-honored-participant">
                        <span class="classical-rule-control__label">Honored participant</span>
                        <select id="classical-rule-logic-honored-participant" data-classical-rule-logic-control="honored-participant">
${renderClassicalVncLateOperationOptions("classical-rule-logic-honored-participant")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-honorific-stem-alternative">
                        <span class="classical-rule-control__label">Honorific stem alternative</span>
                        <select id="classical-rule-logic-honorific-stem-alternative" data-classical-rule-logic-control="honorific-stem-alternative">
${renderClassicalVncLateOperationOptions("classical-rule-logic-honorific-stem-alternative")}
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-causative-result-subject" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Imported subject (causer)</span>
                        <select
                          id="classical-rule-logic-causative-result-subject"
                          data-classical-rule-logic-control="causative-result-subject"
                        >
                          <option value="1sg">1sg</option>
                          <option value="2sg">2sg</option>
                          <option value="3sg" selected>3sg</option>
                          <option value="1pl">1pl</option>
                          <option value="2pl">2pl</option>
                          <option value="3pl">3pl</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-causative-participant-choice" data-classical-derivation-authority-control="participant" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Causee Valence</span>
                        <select
                          id="classical-rule-logic-causative-causee-valence"
                          data-classical-rule-logic-control="causative-causee-valence"
                        >
                          <option value="" disabled selected>Choose a causee</option>
                          <option value="specific-projective">specific participant · fixed source subject</option>
                          <option value="reflexive">reflexive · bound to resulting-subject coordinate</option>
                          <option value="nonspecific-human">someone · tē</option>
                          <option value="nonspecific-nonhuman">something · tla</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-causative-participant-choice" data-classical-derivation-authority-control="participant" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Specific shuntline object</span>
                        <select
                          id="classical-rule-logic-causative-specific-shuntline-realization"
                          data-classical-rule-logic-control="causative-specific-shuntline-realization"
                        >
                          <option value="silent" selected>silent · general practice</option>
                          <option value="sounded">sounded · writer variant</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-applicative-object" data-classical-derivation-authority-control="participant" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Applicative object (added)</span>
                        <select
                          id="classical-rule-logic-applicative-object"
                          data-classical-rule-logic-control="applicative-object"
                        >
                          <option value="specific-projective:1sg">specific 1sg</option>
                          <option value="specific-projective:2sg">specific 2sg</option>
                          <option value="specific-projective:3sg" selected>specific 3sg</option>
                          <option value="specific-projective:1pl">specific 1pl</option>
                          <option value="specific-projective:2pl">specific 2pl</option>
                          <option value="specific-projective:3pl">specific 3pl</option>
                          <option value="reflexive:">reflexive / reciprocal</option>
                          <option value="nonspecific-human:">nonspecific human</option>
                          <option value="nonspecific-nonhuman:">nonspecific nonhuman</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-construction" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Construction</span>
                        <select
                          id="classical-rule-logic-construction"
                          data-classical-rule-logic-control="construction"
                        >
                          <option value="none" selected>none</option>
                          <option value="quēn">quēn</option>
                          <option value="quēn-mach">quēn mach</option>
                          <option value="incorporated-quēn">incorporated quēn</option>
                          <option value="pronominal-nnc">pronominal NNC</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-reading" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Reading</span>
                        <select
                          id="classical-rule-logic-lexical-reading"
                          data-classical-rule-logic-control="lexical-reading"
                        >
                          <option value="unspecified" selected>choose reading</option>
                          <option value="alert-observant">alert / observant</option>
                          <option value="motion">come / go</option>
                          <option value="literal-reflexive">literal reflexive</option>
                          <option value="contextual-passive">contextual passive</option>
                          <option value="generalized-active">people in general act on nonspecific objects</option>
                          <option value="distributive">everybody acts on something or someone</option>
                          <option value="maximally-generalized">everybody acts on everybody</option>
                          <option value="patient-human">human patient focus</option>
                          <option value="patient-nonhuman">nonhuman patient focus</option>
                          <option value="patient-human-plural-theme">people receive things</option>
                          <option value="patient-nonhuman-singular">one nonhuman patient</option>
                          <option value="patient-nonhuman-plural">plural nonhuman patients</option>
                          <option value="general-drying">things in general become dry</option>
                          <option value="drought">there is a drought</option>
                          <option value="general-perceptibility">things in general become perceptible</option>
                          <option value="daybreak">day breaks</option>
                          <option value="nonspecific-entity-brightness">an unnameable thing becomes bright</option>
                          <option value="general-brightness">everything in general becomes bright</option>
                          <option value="dawn">it dawns</option>
                          <option value="general-noisy-talk">people in general talk noisily</option>
                          <option value="general-hubbub">people create a general hubbub</option>
                          <option value="enemy-war-cries">the enemy yell their war cries</option>
                          <option value="general-whitening">things in general become white</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-referent" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Referent</span>
                        <select
                          id="classical-rule-logic-predicate-referent"
                          data-classical-rule-logic-control="predicate-referent"
                        >
                          <option value="unspecified" selected>not specified</option>
                          <option value="wide-flat-thing">wide or flat thing</option>
                          <option value="mass-or-crowd">mass or crowd</option>
                          <option value="individual-animate">individual animate being · unusual</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="verbstem-irregular-alternative" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Irregular Result</span>
                        <select
                          id="classical-rule-logic-irregular-alternative"
                          data-classical-rule-logic-control="irregular-alternative"
                        >
                          <option value="" selected>preferred form</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-voice" data-classical-derivation-authority-control="finalizer">
                        <span class="classical-rule-control__label">Voice</span>
                        <select
                          id="classical-rule-logic-vnc-voice"
                          data-classical-rule-logic-control="vnc-voice"
                          aria-description="Voice applied after the causative or applicative is complete"
                        >
                          <option value="active" selected>active</option>
                          <option value="passive">passive</option>
                          <option value="impersonal">impersonal</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-voice-layer-2" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Next voice layer</span>
                        <select
                          id="classical-rule-logic-voice-layer-2"
                          data-classical-rule-logic-control="voice-layer-2"
                        >
                          <option value="" selected>keep inherently impersonal</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-voice-layer-3" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Following voice layer</span>
                        <select
                          id="classical-rule-logic-voice-layer-3"
                          data-classical-compact-choice-display="true"
                          data-classical-rule-logic-control="voice-layer-3"
                        >
                          <option value="" selected>keep tla-impersonal</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-nonactive-family" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Nonactive formation</span>
                        <select
                          id="classical-rule-logic-nonactive-family"
                          data-classical-rule-logic-control="nonactive-family"
                        >
                          <option value="" selected>Choose a grammar-supported formation</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-object">
                        <span class="classical-rule-control__label">Object</span>
                        <select
                          id="classical-rule-logic-object"
                          data-classical-rule-logic-control="object"
                        >
                          <option value="specific-projective:1sg">specific 1sg</option>
                          <option value="specific-projective:2sg">specific 2sg</option>
                          <option value="specific-projective:3sg" selected>specific 3sg</option>
                          <option value="specific-projective:3common">specific nonanimate (one or more)</option>
                          <option value="specific-projective:1pl">specific 1pl</option>
                          <option value="specific-projective:2pl">specific 2pl</option>
                          <option value="specific-projective:3pl">specific 3pl</option>
                        </select>
                      </label>
<details id="classical-source-object-details"><summary>More objects</summary><input type="hidden" id="classical-source-object-count" value="1"><div id="classical-source-object-2" hidden><label class="classical-rule-control"><span>Object 2</span><select id="classical-source-object-2-kind" data-classical-rule-logic-control="source-object"><option value="specific-projective">Specific</option><option value="nonspecific-human">Someone</option><option value="nonspecific-nonhuman">Something</option><option value="reflexive">Reflexive</option></select></label><label class="classical-rule-control"><span>Person and number</span><select id="classical-source-object-2-person" data-classical-rule-logic-control="source-object"><option value="1sg">1sg</option><option value="2sg">2sg</option><option value="3sg" selected>3sg</option><option value="1pl">1pl</option><option value="2pl">2pl</option><option value="3pl">3pl</option>
<option value="3common">specific nonanimate (one or more)</option></select></label></div><div id="classical-source-object-3" hidden><label class="classical-rule-control"><span>Object 3</span><select id="classical-source-object-3-kind" data-classical-rule-logic-control="source-object"><option value="specific-projective">Specific</option><option value="nonspecific-human">Someone</option><option value="nonspecific-nonhuman">Something</option><option value="reflexive">Reflexive</option></select></label><label class="classical-rule-control"><span>Person and number</span><select id="classical-source-object-3-person" data-classical-rule-logic-control="source-object"><option value="1sg">1sg</option><option value="2sg">2sg</option><option value="3sg" selected>3sg</option><option value="1pl">1pl</option><option value="2pl">2pl</option><option value="3pl">3pl</option>
<option value="3common">specific nonanimate (one or more)</option></select></label></div><button type="button" id="classical-source-object-add">Add object</button><button type="button" id="classical-source-object-remove">Remove last object</button></details>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-object-interpretation" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Object meaning</span>
                        <select
                          id="classical-rule-logic-object-interpretation"
                          data-classical-rule-logic-control="object-interpretation"
                        >
                          <option value="reflexive" selected>reflexive</option>
                          <option value="reciprocal">reciprocal · plural subject only</option>
                        </select>
                      </label>
                      <label class="classical-rule-control classical-rule-control--checkbox" data-classical-vnc-authority-order="predicate-tla-fusion">
                        <span class="classical-rule-control__label">tla fusion</span>
                        <input
                          type="checkbox"
                          id="classical-rule-logic-tla-fusion"
                          data-classical-rule-logic-control="tla-fusion"

                        />
                      </label>
                      <label hidden aria-hidden="true">
                        <select
                          id="classical-rule-logic-particle-combination-shortcut"
                          data-classical-rule-logic-control="particle-combination-shortcut"
                          data-classical-result-scope="sentence-particle-combination-shortcut"
                        ></select>
                      </label>
                      <div
                        id="classical-built-in-particles"
                        class="classical-rule-control classical-rule-control--result-surface classical-built-in-particles"
                        data-classical-vnc-authority-order="sentence-particle-built-ins"
                        data-classical-nnc-authority-order="sentence-particle-built-ins"
                      >
                        <span class="classical-rule-control__label">Built-in particles</span>
                        <select
                          id="classical-built-in-particle"
                          data-classical-built-in-particle="true"
                          aria-label="Built-in particles"
                        ></select>
                      </div>
                      <div
                        id="classical-particle-matrix"
                        class="classical-rule-control classical-rule-control--result-surface classical-particle-combination-builder"
                        data-classical-rule-logic-result-surface-control="true"
                        data-classical-vnc-authority-order="sentence-combination-builder"
                        data-classical-nnc-authority-order="sentence-combination-builder"
                      >
                        <span class="classical-rule-control__label">Particles</span>
                        <div
                          id="classical-particle-matrix-slots"
                          class="classical-particle-combination-builder__parts"
                          aria-live="polite"
                        ></div>
                        <span
                          id="classical-particle-matrix-status"
                          class="classical-rule-control__hint"
                        ></span>
                      </div>
                      <label
                        class="classical-rule-control classical-rule-control--result-surface classical-rule-control--internal-canonical-particle"
                        data-classical-rule-logic-result-surface-control="true"
                        data-classical-vnc-authority-order="sentence-particle"
                        data-classical-nnc-authority-order="sentence-particle"
                        hidden
                        aria-hidden="true"
                      >
                        <span class="classical-rule-control__label">Particle</span>
                        <select
                          id="classical-rule-logic-sentence-particle"
                          data-classical-rule-logic-control="sentence-particle"
                          data-classical-result-scope="sentence-particle"
                        ></select>
                        <span id="classical-rule-logic-sentence-particle-analysis" class="classical-rule-control__hint" hidden></span>
                      </label>
                      <label class="classical-rule-control classical-rule-control--checkbox" hidden>
                        <span>Use in for “when” and leave its clause unsaid</span>
                        <input type="checkbox" id="classical-particle-omit-dependent-clause"
                          data-classical-rule-logic-control="particle-omit-dependent-clause" disabled />
                      </label>
                      <label
                        class="classical-rule-control classical-rule-control--checkbox classical-rule-control--result-surface"
                        data-classical-rule-logic-result-surface-control="true"
                        data-classical-vnc-authority-order="sentence-particle-honorific"
                        data-classical-nnc-authority-order="sentence-particle-honorific"
                      >
                        <span class="classical-rule-control__label">Honorific</span>
                        <input
                          type="checkbox"
                          id="classical-rule-logic-sentence-particle-honorific"
                          value="honorificized"
                          data-classical-rule-logic-control="sentence-particle-honorific"
                          data-classical-result-scope="sentence-particle-honorific"

                        />
                      </label>
                      <label
                        class="classical-rule-control classical-rule-control--result-surface"
                        data-classical-rule-logic-result-surface-control="true"
                        data-classical-vnc-authority-order="sentence-adverbial"
                        data-classical-nnc-authority-order="sentence-adverbial"
                      >
                        <span class="classical-rule-control__label">Adverbial modifier</span>
                        <select
                          id="classical-rule-logic-sentence-adverbial"
                          data-classical-rule-logic-control="sentence-adverbial"
                          data-classical-result-scope="sentence-adverbial"
                        ></select>
                        <span id="classical-rule-logic-sentence-adverbial-analysis" class="classical-rule-control__hint" hidden></span>
                      </label>
                      <label
                        class="classical-rule-control"
                        data-classical-vnc-authority-order="predicate-directional"
                      >
                        <span class="classical-rule-control__label">Directional / locative</span>
                        <select
                          id="classical-rule-logic-directional"
                          data-classical-rule-logic-control="directional-locative"
                          data-classical-result-scope="vnc-internal-prefix"
                        >
                          <option value="none" selected>none</option>
                          <option value="on">on distance/thither</option>
                          <option value="huāl">huāl proximity/hither</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="predicate-directional-contraction">
                        <span class="classical-rule-control__label">Optional directional contraction</span>
                        <select id="classical-rule-logic-directional-contraction" data-classical-rule-logic-control="directional-contraction" data-classical-result-scope="vnc-internal-prefix">
                          <option value="ordinary" selected>Ordinary</option>
                          <option value="rare-contracted">Rare contraction</option>
                        </select>
                        <span class="classical-rule-control__hint">Andrews 8.1.1: optionally dismiss on-final n and supportive initial i.</span>
                      </label>
                      <label
                        class="classical-rule-control classical-rule-control--checkbox classical-rule-control--result-surface"
                        data-classical-rule-logic-result-surface-control="true"
                        data-classical-vnc-authority-order="sentence-antecessive"
                      >
                        <span class="classical-rule-control__label">Antecessive ō#</span>
                        <input
                          type="checkbox"
                          id="classical-rule-logic-prefix-stack"
                          value="antecessive"
                          data-classical-rule-logic-control="prefix-stack"
                          data-classical-result-scope="sentence-prefix-stack"
                          data-classical-checked-value="antecessive"
                          data-classical-unchecked-value="none"


                        />
                      </label>
                      <div
                        class="classical-rule-control classical-rule-control--result-surface classical-rule-control--segmented"
                        data-classical-rule-logic-result-surface-control="true"
                        data-classical-nnc-authority-order="sentence-polarity"
                        data-classical-vnc-authority-order="sentence-polarity"
                      >
                        <span class="classical-rule-control__label">Polarity</span>
                        <input
                          type="hidden"
                          id="classical-rule-logic-polarity"
                          value="positive"
                          data-classical-rule-logic-control="polarity"
                          data-classical-result-scope="sentence-polarity"
                        />
                        <div class="classical-segmented-control" role="group" aria-label="Polarity">
                          <button
                            type="button"
                            class="classical-segmented-control__option is-active"
                            data-classical-segment-control="classical-rule-logic-polarity"
                            data-classical-segment-value="positive"

                            aria-pressed="true"
                          >Positive</button>
                          <button
                            type="button"
                            class="classical-segmented-control__option"
                            data-classical-segment-control="classical-rule-logic-polarity"
                            data-classical-segment-value="negative"

                            aria-pressed="false"
                          >Negative</button>
                        </div>
                      </div>
                      <label
                        class="classical-rule-control classical-rule-control--result-surface"
                        data-classical-rule-logic-result-surface-control="true"
                        data-classical-nnc-authority-order="sentence-type"
                        data-classical-vnc-authority-order="sentence-type"
                      >
                        <span class="classical-rule-control__label">Sentence</span>
                        <select
                          id="classical-rule-logic-sentence-surface"
                          data-classical-rule-logic-control="sentence-surface"
                          data-classical-result-scope="sentence-surface"
                        >
                          <option value="statement" selected>statement</option>
                          <option value="question">question</option>
                          <option value="exclamation">exclamation</option>
                          <option value="wish" hidden disabled>wish</option>
                          <option value="command" hidden disabled>command</option>
                          <option value="admonition" hidden disabled>admonition</option>
                        </select>
                      </label>
                      <label class="classical-rule-control classical-rule-control--result-surface"
                        data-classical-rule-logic-result-surface-control="true"
                        data-classical-vnc-authority-order="sentence-type" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Sentence use</span>
                        <select id="classical-rule-logic-optative-use"
                          data-classical-rule-logic-control="optative-use"
                          data-classical-result-scope="sentence-optative-use">
                          <option value="auto" selected>Automatic</option>
                          <option value="wish-sentence">Wish</option>
                          <option value="command-sentence">Command</option>
                          <option value="exhortation-sentence">Exhortation</option>
                        </select>
                      </label>
                      <label class="classical-rule-control" data-classical-vnc-authority-order="sentence-question-mode" hidden aria-hidden="true">
                        <span class="classical-rule-control__label">Question</span>
                        <select id="classical-rule-logic-question-mode" data-classical-rule-logic-control="question-mode">
                          <option value="intonation" selected>Intonation</option>
                          <option value="cuix">Cuix</option>
                        </select>
                      </label>
                      <label
                        class="classical-rule-control classical-rule-control--result-surface"
                        data-classical-rule-logic-result-surface-control="true"
                        data-classical-vnc-authority-order="sentence-introductory"
                      >
                        <span class="classical-rule-control__label">Introductory</span>
                        <select
                          id="classical-rule-logic-introductory-particle"
                          data-classical-rule-logic-control="introductory-particle"
                          data-classical-result-scope="sentence-introductory-particle"
                        >
                          <option value="none" selected>none</option>
                          <option value="mā">mā</option>
                          <option value="tlā">tlā</option>
                          <option value="in-tlā">in tlā</option>
                        </select>
                      </label>
                      <label
                        class="classical-rule-control classical-rule-control--result-surface"
                        data-classical-rule-logic-result-surface-control="true"
                        data-classical-vnc-authority-order="sentence-before-introductory"
                      >
                        <span class="classical-rule-control__label">Before introductory</span>
                        <select
                          id="classical-rule-logic-preface-particle"
                          data-classical-rule-logic-control="preface-particle"
                          data-classical-result-scope="preface-particle"
                        >
                          <option value="none" selected>none</option>
                          <option value="ihyo">ihyo</option>
                          <option value="ye">ye</option>
                        </select>
                      </label>
                      <label
                        class="classical-rule-control classical-rule-control--result-surface"
                        data-classical-rule-logic-result-surface-control="true"
                        data-classical-vnc-authority-order="sentence-after-introductory"
                      >
                        <span class="classical-rule-control__label">After introductory</span>
                        <select
                          id="classical-rule-logic-introductory-modifier"
                          data-classical-rule-logic-control="introductory-modifier"
                          data-classical-result-scope="introductory-modifier"
                        >
                          <option value="none" selected>none</option>
                          <option value="cuēl">cuēl</option>
                          <option value="ye-cuēl">ye cuēl</option>
                          <option value="cuēl-eh">cuēl eh</option>
                          <option value="ye-cuēl-eh">ye cuēl eh</option>
                          <option value="cuēl-yeh">cuēl yeh</option>
                          <option value="ye-cuēl-yeh">ye cuēl yeh</option>
                          <option value="tēl">tēl</option>
                          <option value="quin">quin</option>
                          <option value="nēn">nēn</option>
                        </select>
                      </label>
                    </div>
                  </section>
                </div>
                <div
                  class="classical-grammar-continuation"
                  id="classical-grammar-continuation"
                  data-classical-grammar-continuation="typed-result-source"
                  data-classical-stage-authority="false"
                  hidden
                ></div>
                <details
                  class="classical-rule-surface__disclosure classical-reader-guidance"
                  id="classical-reader-guidance"
                  data-classical-reader-guidance="lessons"
                  data-classical-source-authorizes="none"
                  data-classical-result-authorizes="none"
                  data-classical-stage-authority="false"
                >
                  <summary class="classical-reader-guidance__summary">Reading guide</summary>
                  <div class="classical-reader-guidance__body">
${renderLesson1ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson2ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson3ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson4ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson5ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson6ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson7ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson8ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson9ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson10ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson11ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson12ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson13ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson14ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson15ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson16ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson17ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson18ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson19ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson20ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson21ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson22ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson23ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson24ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson25ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson26ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson27ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson28ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson29ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson30ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson31ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson32ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson33ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson34ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson35ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson36ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson37ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson38ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson39ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson40ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson41ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson42ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson43ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson44ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson45ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson46ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson47ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson48ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson49ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson50ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson51ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson52ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson53ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson54ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson55ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson56ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson57ReaderGuidance(escapeClassicalShellHtml)}
${renderLesson58ReaderGuidance(escapeClassicalShellHtml)}
                  </div>
                </details>
                <section
                  class="classical-canvas-grammar-facts"
                  id="classical-canvas-grammar-facts"
                  data-classical-canvas-grammar-facts="presentation-only"
                  data-classical-source-authorizes="none"
                  data-classical-stage-authority="false"
                >
                  <div class="grammar-inspector__section">
                    <p>
                      Search the grammar record. These explanations describe the
                      grammar; they do not create or restrict a Result.
                    </p>
                    <label class="classical-rule-control">
                      <span class="classical-rule-control__label">Find a fact</span>
                      <input
                        id="classical-canvas-grammar-fact-query"
                        data-classical-canvas-grammar-fact-query="true"
                        type="search"
                        autocomplete="off"
                        placeholder="Atom, lesson, or wording"
                      />
                    </label>
                    <label class="classical-rule-control">
                      <span class="classical-rule-control__label">Matches</span>
                      <select
                        id="classical-canvas-grammar-fact-matches"
                        data-classical-canvas-grammar-fact-matches="true"
                        size="6"
                      ></select>
                    </label>
                    <button
                      id="classical-canvas-grammar-fact-show"
                      data-classical-canvas-grammar-fact-show="true"
                      type="button"
                    >Show fact</button>
                    <article
                      id="classical-canvas-grammar-fact-output"
                      class="grammar-inspector__section"
                      data-classical-canvas-grammar-fact-output="true"
                      data-classical-grammar-authority="false"
                      aria-live="polite"
                      hidden
                    >
                      <h5 data-classical-canvas-grammar-fact-heading>Canvas grammar fact</h5>
                      <p data-classical-canvas-grammar-fact-statement></p>
                      <p data-classical-canvas-grammar-fact-source></p>
                    </article>
                  </div>
                </section>
                <div
                  id="tense-tabs"
                  class="tense-tabs formula-slot-controls"
                  data-andrews-formula-role="predicate-inflection"
                  data-andrews-vnc-slot="tns"
                  data-andrews-nnc-slot="st"
                  data-classical-internal-scaffold="legacy-tense-tabs-runtime-mirror"
                  data-classical-source-authorizes="none"
                ></div>
              </section>
    `;
    }
    function ClassicalResultPanel() {
      return `          <section
                class="panel container-tense-grid nuclear-clause-output-panel panel-stack-pane"
                id="container-tense-grid"
                data-panel-stack-pane="output"
                data-andrews-stage="authorized-result"
                data-andrews-stage-label="3 Authorized Result"
                data-andrews-panel="#3-authorized-result"
                data-andrews-panel-role="authorized-result"
                data-andrews-renders="subject-predicate-formula"
                data-classical-workbench-stage="result"
                data-classical-stage-authority="false"
                role="tabpanel"
                aria-labelledby="panel-stack-tab-output"
              >
              <div class="panel-block-title">
                <button
                  type="button"
                  class="panel-pane-nav-btn panel-pane-nav-btn--prev"
                  data-pane-nav-from="output"
                  data-pane-nav-direction="prev"
                  aria-label="Go to previous panel"
                  title="Previous panel"
                >
                  <span aria-hidden="true">◀</span>
                </button>
                <span class="panel-block-step">3</span>
                <h2
                  class="panel-block-text"
                  id="classical-stage-result-heading"
                  data-classical-stage-heading="result"
                >Result</h2>
                <button
                  type="button"
                  class="panel-pane-nav-btn panel-pane-nav-btn--next"
                  data-pane-nav-from="output"
                  data-pane-nav-direction="next"
                  aria-label="Go to next panel"
                  title="Next panel"
                >
                  <span aria-hidden="true">▶</span>
                </button>
                <div class="panel-block-actions">
                  <div
                    class="verb-source-scope-control is-hidden"
                    id="verb-source-scope-control"
                    role="group"
                    aria-label="Visible voice"
                    aria-hidden="true"
                    hidden
                  >
                    <div class="verb-source-scope-buttons">
                      <button
                        type="button"
                        class="verb-source-scope-button"
                        id="verb-source-scope-both"
                        data-verb-source-scope="both"
                        aria-pressed="true"
                      >All</button>
                      <button
                        type="button"
                        class="verb-source-scope-button"
                        id="verb-source-scope-active"
                        data-verb-source-scope="active"
                        aria-pressed="false"
                      >Active</button>
                      <button
                        type="button"
                        class="verb-source-scope-button"
                        id="verb-source-scope-nonactive"
                        data-verb-source-scope="nonactive"
                        aria-pressed="false"
                      >Nonactive</button>
                    </div>
                  </div>
                  <button type="button" class="view-export-button panel-action-button" id="view-export-csv">
                    <span class="panel-action-button__icon" aria-hidden="true">
                      <svg viewBox="0 0 16 16" focusable="false">
                        <path
                          d="M2.5 1.5h7l4 4v9H2.5zM9.5 1.5v4h4M8 6.5v6m0 0-2-2m2 2 2-2"
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="1.35"
                        />
                      </svg>
                    </span>
                    <span class="panel-action-button__label">Data view</span>
                  </button>
                  <button
                    type="button"
                    class="view-export-button calc-toggle-lock-chip panel-action-button"
                    id="calc-toggle-lock-button"
                    aria-pressed="false"
                  >
                    <span
                      class="panel-action-button__icon panel-action-button__icon--lock-open"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 16 16" focusable="false">
                        <path
                          d="M3 7.5h8a1 1 0 0 1 1 1V13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1Z"
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="1.35"
                        />
                        <path
                          d="M5.5 7.5V5.6a2.7 2.7 0 0 1 4.6-1.9"
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="1.35"
                        />
                        <path
                          d="M10.1 3.7 12 5.6"
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="1.35"
                        />
                      </svg>
                    </span>
                    <span
                      class="panel-action-button__icon panel-action-button__icon--lock-closed"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 16 16" focusable="false">
                        <path
                          d="M5 7V5.5a3 3 0 1 1 6 0V7M3 7h10a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="1.35"
                        />
                      </svg>
                    </span>
                    <span class="panel-action-button__label">Unlocked</span>
                  </button>
                </div>
              </div>
              <p class="classical-toy-stage-prompt" data-classical-toy-stage-prompt="result">
                See the exact Result, then continue from it.
              </p>
              <div class="output-meta-strip">
                <details class="tense-description" id="tense-description">
                  <summary class="tense-description__summary">
                    <span class="tense-description__summary-title">Description</span>
                    <span class="tense-description__summary-value"></span>
                  </summary>
                  <div class="tense-description__body"></div>
                </details>
              </div>
              <div class="output-result-controls" id="output-result-controls">
                <div
                  id="output-universal-tabs"
                  role="tablist"
                  aria-label="Universal"
                ></div>
                <div
                  class="nonactive-tabs is-hidden"
                  id="nonactive-tabs"
                  role="tablist"
                    aria-label="Nonactive derivation"
                ></div>
              </div>
              <div
                class="classical-result-scope-controls"
                data-classical-result-scope-controls="true"
                aria-label="Result scope"
              >
                <label class="classical-rule-control" data-classical-result-scope-control="nnc" hidden>
                  <span class="classical-rule-control__label">Output scope</span>
                  <select id="classical-rule-logic-nnc-output-scope" data-classical-rule-logic-control="nnc-output-scope">
${renderClassicalResultOutputScopeOptions("nnc")}
                  </select>
                </label>
                <label class="classical-rule-control" data-classical-result-scope-control="vnc" hidden>
                  <span class="classical-rule-control__label">Output scope</span>
                  <select id="classical-rule-logic-vnc-output-scope" data-classical-rule-logic-control="vnc-output-scope">
${renderClassicalResultOutputScopeOptions("vnc")}
                  </select>
                </label>
              </div>
              <section
                class="classical-rule-surface"
                id="classical-rule-logic-surface"
                data-classical-rule-logic-surface="true"
                aria-label="Classical Nahuatl visible rule logic"
              ></section>
              <div id="all-tense-conjugations"></div>
              </section>
    `;
    }
    const CLASSICAL_WORKBENCH_STAGE_SEMANTICS = Object.freeze([
      Object.freeze({
        paneId: "panel-stack-pane-inputs",
        tabId: "panel-stack-tab-inputs",
        headingId: "classical-stage-source-heading"
      }),
      Object.freeze({
        paneId: "panel-stack-pane-tense",
        tabId: "panel-stack-tab-formula",
        headingId: "classical-stage-grammar-heading"
      }),
      Object.freeze({
        paneId: "container-tense-grid",
        tabId: "panel-stack-tab-output",
        headingId: "classical-stage-result-heading"
      })
    ]);
    function syncClassicalWorkbenchStageSemantics() {
      const documentObject = targetObject.document;
      if (!documentObject?.getElementById) {
        return "compact";
      }
      const mediaQuery = targetObject.window?.matchMedia?.("(min-width: 1025px)")
        || targetObject.matchMedia?.("(min-width: 1025px)")
        || null;
      const stackedMediaQuery = targetObject.window?.matchMedia?.(
        "(max-width: 720px)"
      ) || targetObject.matchMedia?.("(max-width: 720px)") || null;
      const layout = stackedMediaQuery?.matches ? "stacked" : "expanded";
      const navigation = documentObject.querySelector?.(
        "[data-classical-workbench-stage-navigation]"
      ) || null;
      if (navigation) {
        navigation.hidden = layout !== "compact";
        navigation.setAttribute("aria-hidden", String(layout !== "compact"));
      }
      CLASSICAL_WORKBENCH_STAGE_SEMANTICS.forEach(stage => {
        const pane = documentObject.getElementById(stage.paneId);
        if (!pane) {
          return;
        }
        const isNativeFormPane = String(pane.tagName || "").toLowerCase() === "form";
        if (isNativeFormPane) {
          pane.removeAttribute("role");
        } else {
          pane.setAttribute("role", layout === "compact" ? "tabpanel" : "region");
        }
        pane.setAttribute(
          "aria-labelledby",
          layout === "compact" ? stage.tabId : stage.headingId
        );
      });
      const root = documentObject.getElementById("classical-app-root");
      if (root?.dataset) {
        root.dataset.classicalWorkbenchLayout = layout;
        root.dataset.classicalLayoutAuthority = "false";
      }
      return layout;
    }
    function installClassicalWorkbenchStageSemantics() {
      const documentObject = targetObject.document;
      if (!documentObject?.querySelector) {
        return false;
      }
      const navigation = documentObject.querySelector(
        "[data-classical-workbench-stage-navigation]"
      );
      if (!navigation) {
        return false;
      }
      syncClassicalWorkbenchStageSemantics();
      if (navigation.dataset.classicalWorkbenchSemanticsBound === "true") {
        return true;
      }
      const mediaQuery = targetObject.window?.matchMedia?.("(min-width: 1025px)")
        || targetObject.matchMedia?.("(min-width: 1025px)")
        || null;
      const stackedMediaQuery = targetObject.window?.matchMedia?.(
        "(max-width: 720px)"
      ) || targetObject.matchMedia?.("(max-width: 720px)") || null;
      [mediaQuery, stackedMediaQuery].filter(Boolean).forEach(query => {
        if (typeof query.addEventListener === "function") {
          query.addEventListener(
            "change",
            syncClassicalWorkbenchStageSemantics
          );
        } else if (typeof query.addListener === "function") {
          query.addListener(syncClassicalWorkbenchStageSemantics);
        }
      });
      navigation.dataset.classicalWorkbenchSemanticsBound = "true";
      return true;
    }
    function syncClassicalSourceNestingStructure() {
      const documentObject = targetObject.document;
      const root = documentObject?.getElementById?.("classical-source-parts") || null;
      if (!root) return false;

      const basalUnitControls = documentObject.getElementById?.(
        "classical-basal-unit-controls"
      ) || null;
      const activeBasalUnitButton = basalUnitControls?.querySelector?.(
        'button[data-classical-basal-unit][aria-pressed="true"]'
      ) || null;
      const activeUnit = String(
        activeBasalUnitButton?.dataset?.classicalBasalUnit
        || basalUnitControls?.dataset?.classicalBasalUnit
        || "vnc"
      ) === "nnc" ? "nnc" : "vnc";
      const activeUnitLabel = activeUnit.toUpperCase();

      const getOrCreateSection = (kind, title) => {
        let section = root.querySelector?.(
          `:scope > [data-classical-source-outline-section="${kind}"]`
        ) || null;
        if (!section) {
          section = documentObject.createElement("section");
          section.className = "classical-source-outline__section";
          section.dataset.classicalSourceOutlineSection = kind;
          section.dataset.classicalNestingLevel = "2";
          section.setAttribute("aria-labelledby", `classical-source-outline-${kind}-heading`);
          const heading = documentObject.createElement("h3");
          heading.className = "classical-source-outline__heading";
          heading.id = `classical-source-outline-${kind}-heading`;
          heading.textContent = title;
          section.appendChild(heading);
        }
        if (section.parentElement !== root) {
          root.appendChild(section);
        }
        return section;
      };
      const identity = getOrCreateSection("identity", "Source identity");
      const form = getOrCreateSection("form", `${activeUnitLabel} Source`);
      const analysis = getOrCreateSection("analysis", "Source analysis");
      const formHeading = form.querySelector?.(
        ":scope > .classical-source-outline__heading"
      );
      if (formHeading) formHeading.textContent = `${activeUnitLabel} Source`;

      let operationLane = form.querySelector?.(
        ':scope > [data-classical-source-path-lane="operation"]'
      ) || null;
      if (!operationLane) {
        operationLane = documentObject.createElement("section");
        operationLane.className = "classical-source-path-lane";
        operationLane.dataset.classicalSourcePathLane = "operation";
        operationLane.dataset.classicalNestingLevel = "3";
        operationLane.setAttribute(
          "aria-labelledby",
          "classical-source-path-operation-heading"
        );
        const heading = documentObject.createElement("h4");
        heading.className = "classical-source-path-lane__heading";
        heading.id = "classical-source-path-operation-heading";
        operationLane.appendChild(heading);
      }
      const operationLaneHeading = operationLane.querySelector?.(
        ":scope > .classical-source-path-lane__heading"
      );
      if (operationLaneHeading) {
        operationLaneHeading.textContent = "Operation";
      }
      operationLane.dataset.classicalSourcePathUnit = activeUnit;
      operationLane.dataset.classicalSourcePathStep = "3";

      const operationField = documentObject.getElementById?.(
        "classical-construction-operation-field"
      );
      const operationLabel = operationField?.querySelector?.(
        ":scope > .classical-rule-control__label"
      );
      const operationSelect = documentObject.getElementById?.(
        "classical-construction-operation"
      );
      if (operationLabel) {
        operationLabel.textContent = operationSelect?.closest?.("#classical-stem-construction-menu")
          ? "Construction" : "Operation for this Source";
      }
      operationSelect?.setAttribute?.(
        "aria-label",
        `Operation for this ${activeUnitLabel} Source`
      );
      const mountInStableOrder = (parent, nodes = []) => {
        const orderedNodes = nodes.filter(Boolean);
        const heading = parent.querySelector?.(
          ":scope > .classical-source-outline__heading, "
            + ":scope > .classical-source-path-lane__heading"
        ) || null;
        let insertionPoint = heading ? heading.nextSibling : parent.firstChild;
        orderedNodes.forEach(node => {
          if (node === insertionPoint) {
            insertionPoint = node.nextSibling;
            return;
          }
          parent.insertBefore(node, insertionPoint || null);
          insertionPoint = node.nextSibling;
        });
      };

      const writingSource = documentObject.getElementById("classical-transcription-source");
      const writingActive = writingSource?.hidden === false;
      const writingKeyboard = documentObject.getElementById("classical-transcription-keyboard");
      const writingChoices = documentObject.getElementById("classical-transcription-optional-controls");
      // These same native nodes belong to the current Writing Source/Build
      // hosts. Reclaiming them here makes presentation observers move them back
      // on every refresh. Leaving Writing restores ordinary Source placement.
      const retainWritingKeyboard = writingActive
        && writingKeyboard?.closest?.("#classical-transcription-source");
      const retainWritingChoices = writingActive
        && writingChoices?.closest?.("#classical-capability-operation-choices");
      mountInStableOrder(form, [
        root.querySelector?.(".classical-source-parts__mode"),
        root.querySelector?.(".classical-source-parts__grid"),
        documentObject.getElementById("classical-source-reconstruction-note"),
        retainWritingKeyboard ? null : writingKeyboard,
        documentObject.getElementById("classical-vnc-source-guide"),
        documentObject.getElementById("classical-nnc-source-guide"),
        documentObject.getElementById("classical-source-identity-controls"),
        operationLane,
        retainWritingChoices ? null : writingChoices,
      ]);
      const constructionSourceControls = documentObject.getElementById(
        "classical-construction-source-controls"
      );
      // The active construction owns its input editor in Choices until Source
      // editing begins. Source housekeeping must not detach an open dropdown.
      const retainConstructionInputsInChoices = Boolean(
        constructionSourceControls?.closest?.("#classical-rule-logic-controls")
        && operationSelect?.value
        && operationSelect.value !== "none"
        && root.dataset.classicalSourceCommitState !== "pending"
      );
      mountInStableOrder(operationLane, [
        retainConstructionInputsInChoices ? null : constructionSourceControls,
        root.querySelector?.(".classical-source-parts__commit-row"),
        documentObject.getElementById("classical-source-commit-status"),
      ]);
      mountInStableOrder(analysis, [
        documentObject.getElementById("classical-source-readout"),
        documentObject.getElementById("classical-source-constitution"),
        documentObject.getElementById("classical-source-internal-morphs"),
      ]);

      const legacyOperation = root.querySelector?.(
        ':scope > [data-classical-source-outline-section="operation"]'
      ) || null;
      if (legacyOperation) legacyOperation.remove();

      const sectionHasVisibleContent = section => Array.from(
        section.children || []
      ).some(node => (
        !node.classList?.contains("classical-source-outline__heading")
        && node.hidden !== true
      ));
      [identity, form, analysis].forEach((section, index) => {
        const visible = sectionHasVisibleContent(section);
        section.hidden = !visible;
        section.setAttribute("aria-hidden", String(!visible));
        section.dataset.classicalSourcePathUnit = activeUnit;
        section.dataset.classicalSourcePathStep = String([1, 2, 4][index]);
      });
      root.dataset.classicalSourceNesting = "identity-form-path-analysis";
      root.dataset.classicalSourcePathUnit = activeUnit;
      root.setAttribute("aria-label", `${activeUnitLabel} Source path`);
      root.dataset.classicalNestingLevel = "1";
      const EventConstructor = targetObject.Event
        || documentObject.defaultView?.Event
        || null;
      if (
        typeof EventConstructor === "function"
        && typeof documentObject.dispatchEvent === "function"
      ) {
        documentObject.dispatchEvent(new EventConstructor(
          "classical:source-path-synchronized"
        ));
      }
      return true;
    }
    function installClassicalSourcePathSync() {
      const documentObject = targetObject.document;
      const controls = documentObject?.getElementById?.(
        "classical-basal-unit-controls"
      ) || null;
      if (!controls) return false;
      if (controls.dataset.classicalSourcePathSyncBound === "true") {
        return true;
      }
      const MutationObserverConstructor = targetObject.MutationObserver
        || documentObject.defaultView?.MutationObserver
        || null;
      if (typeof MutationObserverConstructor !== "function") return false;
      const observer = new MutationObserverConstructor(() => {
        syncClassicalSourceNestingStructure();
      });
      observer.observe(controls, {
        attributes: true,
        subtree: true,
        attributeFilter: ["data-classical-basal-unit", "aria-pressed"],
      });
      controls.classicalSourcePathNestingObserver = observer;
      controls.dataset.classicalSourcePathSyncBound = "true";
      return true;
    }
    function syncClassicalResultNestingStructure() {
      const documentObject = targetObject.document;
      const root = documentObject?.getElementById?.("container-tense-grid") || null;
      if (!root) return false;

      const getOrCreateSection = (kind, title) => {
        let section = root.querySelector?.(
          `[data-classical-result-outline-section="${kind}"]`
        ) || null;
        if (!section) {
          section = documentObject.createElement("section");
          section.className = "classical-result-outline__section";
          section.dataset.classicalResultOutlineSection = kind;
          section.dataset.classicalNestingLevel = "1";
          section.setAttribute("aria-labelledby", `classical-result-outline-${kind}-heading`);
          const heading = documentObject.createElement("h3");
          heading.className = "classical-result-outline__heading";
          heading.id = `classical-result-outline-${kind}-heading`;
          heading.textContent = title;
          section.appendChild(heading);
        }
        return section;
      };
      const view = getOrCreateSection("view", "Result view");
      const structureAnalysis = getOrCreateSection(
        "structure-analysis",
        "Structure and analysis"
      );
      const paradigm = getOrCreateSection("paradigm", "Paradigm");
      const continuation = getOrCreateSection(
        "continuation",
        "Continuation"
      );
      const appendExisting = (section, ids = [], selectors = []) => {
        const nodes = [
          ...ids.map(id => documentObject.getElementById(id)),
          ...selectors.map(selector => root.querySelector?.(selector)),
        ].filter(Boolean);
        nodes.forEach(node => {
          // Presentation may group a control inside this same section. Keep
          // its live dropdown ancestry rather than pulling it out and back.
          if (!section.contains(node)) section.appendChild(node);
        });
      };

      appendExisting(view, ["output-result-controls"], [
        ".output-meta-strip",
        ".classical-result-scope-controls",
        ".panel-block-actions",
      ]);
      appendExisting(structureAnalysis, ["classical-rule-logic-surface"]);
      appendExisting(paradigm, ["all-tense-conjugations"]);
      // Composition decisions belong to Grammar. Keep the native host intact:
      // renderer replacements and capture handlers discover it by this ID.
      const compositionHost = documentObject.getElementById("classical-grammar-continuation");
      const grammarHome = documentObject.getElementById("panel-stack-pane-tense");
      if (compositionHost && grammarHome && compositionHost.parentElement !== grammarHome)
        grammarHome.appendChild(compositionHost);

      const sections = [view, structureAnalysis, paradigm, continuation];
      let followingSection = null;
      for (const section of [...sections].reverse()) {
        if (section.parentElement !== root
          || section.nextElementSibling !== followingSection) {
          root.insertBefore(section, followingSection);
        }
        followingSection = section;
      }

      const nodeHasVisibleContent = node => {
        if (!node || node.hidden || node.classList?.contains("is-hidden")) return false;
        if (["classical-rule-logic-surface", "all-tense-conjugations"].includes(node.id)) {
          return Boolean(node.childElementCount || String(node.textContent || "").trim());
        }
        return true;
      };
      const syncVisibility = () => {
        [view, structureAnalysis, paradigm, continuation].forEach(section => {
          const visible = Array.from(section.children || []).some(node => (
            !node.classList?.contains("classical-result-outline__heading")
            && nodeHasVisibleContent(node)
          ));
          if (section.hidden !== !visible) section.hidden = !visible;
          if (section.getAttribute("aria-hidden") !== String(!visible)) {
            section.setAttribute("aria-hidden", String(!visible));
          }
        });
      };
      syncVisibility();
      const MutationObserverConstructor = targetObject.MutationObserver
        || documentObject.defaultView?.MutationObserver
        || null;
      if (
        root.dataset.classicalResultNestingObserved !== "true"
        && typeof MutationObserverConstructor === "function"
      ) {
        const observer = new MutationObserverConstructor(syncVisibility);
        observer.observe(root, {
          attributes: true,
          attributeFilter: ["class", "hidden"],
          childList: true,
          subtree: true,
        });
        root.classicalResultNestingObserver = observer;
        root.dataset.classicalResultNestingObserved = "true";
      }
      root.dataset.classicalResultNesting =
        "view-structure-analysis-paradigm-continuation";
      return true;
    }
    function syncClassicalSourceCommitPresentation() {
      const documentObject = targetObject.document;
      const root = documentObject?.getElementById?.("classical-source-parts") || null;
      const status = documentObject?.getElementById?.("classical-source-commit-status") || null;
      const badge = status?.querySelector?.("[data-classical-source-commit-badge]") || null;
      const message = status?.querySelector?.("[data-classical-source-commit-message]") || null;
      const applyButton = documentObject?.getElementById?.("verb-entry-apply") || null;
      const clearButton = documentObject?.getElementById?.("verb-entry-clear") || null;
      if (!root || !status || !badge || !message) {
        return "unavailable";
      }
      const writing=documentObject.getElementById("classical-transcription-source");
      if(writing?.hidden===false) {
        const binding=targetObject.getActiveClassicalGrammarTypedSourceOperationBinding?.();
        const source=binding?.operationId==="orthography:transcription"?binding.exactSource:null;
        const current=targetObject.isClassicalGrammarTypedSourceOperationBindingFrame?.(binding)===true
          && targetObject.isClassicalNahuatlTranscriptionSourceFrame?.(source)===true;
        const committed=current && writing.dataset.classicalSourceCommitState==="committed";
        const state=committed?"committed":"pending";
        const context=source?.writingContext;
        const caption=context?.kind==="set-stress-group-writing-context"
          ? context.parentSources.map(parent=>parent.constituents.map(part=>part.value).join("")).join(" + ")
          : context?.kind==="compound-writing-context"
            ? context.morphParts.filter(part=>!["0","Ø","⎕", ""].includes(part.sourceValue)).map(part=>part.sourceValue).join(" + ")
            : source?.constituents.map(part=>part.segments.join("")).join(" | ") || "";
        if(root.dataset.classicalSourceCommitState!==state)root.dataset.classicalSourceCommitState=state;
        status.dataset.classicalSourceCommitStatus=state;
        status.classList.toggle("is-pending",!committed);
        badge.textContent=committed?"Applied":"Not applied";
        message.textContent=committed?`Using ${caption}.`:"Use this Writing Source.";
        if(applyButton)applyButton.disabled=true;
        return state;
      }
      const double = targetObject.getClassicalDoubleNucleusSourceDraft?.();
      if (double) {
        const state = root.dataset.classicalSourceCommitState === "pending" ? "pending" : "committed";
        let committed = null;
        try { committed = JSON.parse(targetObject.ClassicalSourcePartsCommittedSignature || "null"); } catch {}
        const caption = committed?.mode === "two-nucleus-nnc" ? committed.caption || "" : "";
        status.dataset.classicalSourceCommitStatus = state;
        status.classList.toggle("is-pending", state === "pending");
        badge.textContent = state === "committed" && caption ? "Applied" : "Not applied";
        message.textContent = state === "committed" && caption ? `Using ${caption}`
          : double.ready ? `Use this two-nucleus Source.${caption ? ` Using ${caption}` : ""}`
          : `Complete both nuclei and choose their Source analysis.${caption ? ` Using ${caption}` : ""}`;
        if (applyButton) {
          applyButton.disabled = !double.ready;
          applyButton.setAttribute("aria-label", double.ready ? "Use this two-nucleus Source" : "Complete the two-nucleus Source first");
        }
        if (clearButton) clearButton.disabled = !double.hasMaterial && !caption;
        for (const id of ["classical-rule-logic-class", "classical-rule-logic-nnc-class"]) {
          const control = documentObject.getElementById(id);
          if (control) {control.required = false; control.removeAttribute?.("aria-required");}
        }
        return state;
      }
      let state = root.dataset.classicalSourceCommitState === "pending"
        ? "pending"
        : "committed";
      const committedSource = String(
        documentObject.getElementById("verb")?.value || ""
      ).trim().replace(/^_$/u, "");
      const continuationTarget = documentObject.getElementById("classical-continuation-target");
      const retainedSource = continuationTarget?.hidden === false
        ? String(continuationTarget.dataset?.classicalContinuationSourceSurface || "").trim()
        : "";
      // A retained Result is already owner-issued. Only editor Source admission
      // needs a declaration; old unresolved editor states must remain editable.
      const exactSourceCapture = targetObject.getActiveClassicalGrammarResultSourceCapture?.();
      const hasExactSource = targetObject.isClassicalGrammarApplicationResultCapture?.(exactSourceCapture) === true;
      const classRequirement = state === "pending" || (!retainedSource && !hasExactSource)
        ? getSourceClassRequirement(targetObject) : null;
      if (classRequirement && state !== "pending") {
        targetObject.setClassicalSourcePartsPendingState?.(true);
        state = "pending";
      }
      for (const id of ["classical-rule-logic-class", "classical-rule-logic-nnc-class"]) {
        const classControl = documentObject.getElementById(id);
        if (!classControl) continue;
        const explicitVncClassDecision = id === "classical-rule-logic-class"
          && targetObject.getClassicalBasalUnitFromRuntime?.() === "vnc"
          && classControl.disabled !== true
          && classControl.dataset.classicalSourceClassDecisionRequired === "true";
        // A selected declaration satisfies admission while remaining a user
        // decision. Do not relabel it as an automatically inferred Source fact.
        classControl.required = classRequirement?.fieldId === id || explicitVncClassDecision;
        if (classControl.required) classControl.setAttribute?.("aria-required", "true");
        else classControl.removeAttribute?.("aria-required");
      }
      const sourceInUse = retainedSource || (committedSource ? `${committedSource}.` : "");
      const mode = root.dataset.classicalSourcePartsMode || "whole-stem";
      const draftHasSource = mode === "embed-matrix"
        ? Boolean(
            String(documentObject.getElementById("classical-source-embed")?.value || "").trim()
            || String(documentObject.getElementById("classical-source-matrix")?.value || "").trim()
          )
        : Boolean(String(documentObject.getElementById("classical-source-whole")?.value || "").trim());
      const invalidField = documentObject.getElementById(root.dataset.classicalSourceSoundErrorField || "");
      const soundError = state === "pending" && invalidField
        && String(invalidField.value || "") === root.dataset.classicalSourceSoundErrorValue
        ? root.dataset.classicalSourceSoundErrorReason : "";
      if (!soundError) {
        invalidField?.removeAttribute?.("aria-invalid");
        delete root.dataset.classicalSourceSoundErrorField;
        delete root.dataset.classicalSourceSoundErrorReason;
        delete root.dataset.classicalSourceSoundErrorValue;
      }
      status.dataset.classicalSourceCommitStatus = state;
      delete status.dataset.workbenchFeedback;
      const waitingForStem = mode === "whole-stem" && !draftHasSource
        && (state === "pending" || !sourceInUse);
      status.classList.toggle("is-pending", state === "pending" && !waitingForStem);
      if (waitingForStem) {
        badge.textContent = "Waiting";
        message.textContent = "Enter a stem.";
      } else if (state === "pending") {
        badge.textContent = "Not applied";
        message.textContent = !draftHasSource && sourceInUse
          ? `Enter a Source. Using ${sourceInUse}`
          : getClassicalFirstUseNextAction({draftHasSource, sourceInUse, state, classRequirement}).message;
      } else if (retainedSource) {
        badge.textContent = "Result source";
        const accepted = targetObject.getClassicalConstructionPosition?.()?.accepted;
        const receipt = accepted?.result === exactSourceCapture?.canonicalResult ? accepted.receipt : null;
        const acceptedRoute = receipt?.operation ? receipt.construction?.route : null;
        const repeatAction = hasExactSource
          ? getClassicalRepeatResearcherNextAction({acceptedSource: exactSourceCapture.canonicalResult, acceptedRoute})
          : null;
        message.textContent = repeatAction?.message
          ? `Using ${retainedSource} ${repeatAction.message}`
          : `Using ${retainedSource}`;
      } else if (committedSource) {
        badge.textContent = "Applied";
        message.textContent = `Using ${committedSource}.`;
      } else {
        badge.textContent = "Waiting";
        message.textContent = "Enter a Source.";
      }
      if (classRequirement && !waitingForStem) {
        message.textContent = `${sourceInUse ? "Edits not applied. " : ""}${classRequirement.message || `Choose a ${classRequirement.stemKind} class, then use this Source.`}${sourceInUse ? ` Using ${sourceInUse}` : ""}`;
      }
      if (soundError) {
        status.dataset.workbenchFeedback = "incompatible";
        const fieldName = invalidField.id === "classical-source-embed" ? "Embed"
          : invalidField.id === "classical-source-matrix" ? "Matrix" : "Source";
        const reason = soundError === "classical-compact-transcription-token-not-licensed"
          ? "Unrecognized sound token."
          : soundError === "classical-compact-transcription-token-unclosed"
          ? "Close each sound token with /."
          : soundError === "classical-compact-transcription-mixes-spelling-and-sound-source"
          ? "Use sound tokens throughout this field, or enter ordinary spelling."
          : "This sound notation could not be applied.";
        message.textContent = `Check ${fieldName} sound notation. ${reason} Correct the entry.${sourceInUse ? ` Using ${sourceInUse}` : ""}`;
      }
      if (applyButton) {
        applyButton.disabled = !draftHasSource || Boolean(classRequirement);
        applyButton.setAttribute(
          "aria-label",
          !draftHasSource
            ? "Enter a Source before applying it"
            : classRequirement
            ? classRequirement.message || `Choose a ${classRequirement.stemKind} class before applying this Source`
            : state === "pending"
            ? "Use pending Source"
            : "Use this Source"
        );
      }
      if (clearButton) {
        clearButton.disabled = !draftHasSource && !committedSource;
        clearButton.setAttribute(
          "aria-label",
          clearButton.disabled
            ? "No Source to clear"
            : "Clear source and return Build and Result to waiting"
        );
      }
      return state;
    }
    function installClassicalSourceCommitPresentation() {
      const documentObject = targetObject.document;
      const root = documentObject?.getElementById?.("classical-source-parts") || null;
      if (!root) {
        return false;
      }
      syncClassicalSourceCommitPresentation();
      if (root.dataset.classicalSourceCommitPresentationBound === "true") {
        return true;
      }
      const scheduleSync = () => {
        if (typeof targetObject.queueMicrotask === "function") {
          targetObject.queueMicrotask(syncClassicalSourceCommitPresentation);
          return;
        }
        targetObject.setTimeout?.(syncClassicalSourceCommitPresentation, 0);
      };
      Array.from(
        documentObject.querySelectorAll?.(".classical-source-parts__input") || []
      ).forEach(input => {
        input.addEventListener("input", scheduleSync);
        input.addEventListener("change", scheduleSync);
        input.addEventListener("keydown", event => {
          if (event.key === "Enter" && !event.isComposing) {
            scheduleSync();
          }
        });
      });
      documentObject.getElementById("verb-entry-apply")?.addEventListener(
        "click",
        scheduleSync
      );
      documentObject.getElementById("verb-entry-clear")?.addEventListener(
        "click",
        scheduleSync
      );
      root.addEventListener(
        "classical-source-commit-state-change",
        scheduleSync
      );
      ["classical-vnc-source-stem", "classical-nnc-source-example"]
        .map(controlId => documentObject.getElementById(controlId))
        .filter(Boolean)
        .forEach(control => control.addEventListener("change", scheduleSync));
      const MutationObserverConstructor = targetObject.MutationObserver
        || targetObject.window?.MutationObserver;
      if (typeof MutationObserverConstructor === "function") {
        const observer = new MutationObserverConstructor(syncClassicalSourceCommitPresentation);
        observer.observe(root, {
          attributes: true,
          attributeFilter: ["data-classical-source-commit-state"]
        });
        root.__classicalSourceCommitPresentationObserver = observer;
      }
      root.dataset.classicalSourceCommitPresentationBound = "true";
      return true;
    }
    function installClassicalTranscriptionSourcePresentation() {
      const documentObject = targetObject.document;
      const keyboard = documentObject?.getElementById?.(
        "classical-transcription-keyboard"
      ) || null;
      const sourceParts = documentObject?.getElementById?.(
        "classical-source-parts"
      ) || null;
      const wholeInput = documentObject?.getElementById?.(
        "classical-source-whole"
      ) || null;
      const embedInput = documentObject?.getElementById?.(
        "classical-source-embed"
      ) || null;
      const matrixInput = documentObject?.getElementById?.(
        "classical-source-matrix"
      ) || null;
      const doubleInputs = ["supplement", "principal"].map(role =>
        documentObject.getElementById(`classical-double-nucleus-${role}-stem`)).filter(Boolean);
      const sourceInputs = [wholeInput, embedInput, matrixInput, ...doubleInputs].filter(Boolean);
      if (!keyboard || !sourceParts || !wholeInput || !embedInput || !matrixInput) return false;
      if (keyboard.dataset.classicalTranscriptionKeyboardBound === "true") {
        return true;
      }
      let activeInput = wholeInput;
      const getActiveInput = () => {
        if (targetObject.getClassicalDoubleNucleusSourceDraft?.() && doubleInputs.length) {
          return doubleInputs.includes(activeInput) ? activeInput : doubleInputs[0];
        }
        if (sourceParts.dataset.classicalSourcePartsMode !== "embed-matrix") {
          return wholeInput;
        }
        return activeInput === matrixInput ? matrixInput : embedInput;
      };
      const keys = [];
      const status = documentObject.createElement("p");
      status.className = "classical-source-context-controls__help";
      status.setAttribute("role", "status");
      status.hidden = true;
      keyboard.append(status);
      const syncKeyboardAvailability = () => {
        const input = getActiveInput();
        const blocked = input.readOnly || input.disabled;
        keys.forEach(key => { key.disabled = Boolean(blocked); });
        status.hidden = !blocked;
        status.textContent = blocked
          ? "This Source field is read-only. Choose an editable field."
          : "";
        keyboard.dataset.classicalTranscriptionTarget = input.id;
        return !blocked;
      };
      const populateSoundKeyboard = () => {
        const vowelRoot = documentObject.getElementById(
          "classical-transcription-keyboard-vowels"
        );
        if (!vowelRoot) return false;
        const ownerVowels = new Set(Object.keys(
          targetObject.CLASSICAL_NAHUATL_TRANSCRIPTION_VOWEL_CARRIERS || {}
        ));
        if (!ownerVowels.size) return false;
        const makeKey = token => {
          const button = documentObject.createElement("button");
          button.type = "button";
          button.className = "classical-transcription-keyboard__key";
          button.dataset.classicalTranscriptionToken = token;
          button.dataset.classicalGrammarAuthority = "false";
          button.setAttribute("aria-label", `Insert ${token}`);
          button.textContent = token;
          keys.push(button);
          return button;
        };
        const vowelOrder = ["ā", "ē", "ī", "ō"];
        vowelRoot.replaceChildren(
          ...vowelOrder.filter(token => ownerVowels.has(token)).map(makeKey)
        );
        keyboard.dataset.classicalTranscriptionKeyboardReady = "true";
        syncKeyboardAvailability();
        return true;
      };
      const insertSoundToken = token => {
        const input = getActiveInput();
        if (!syncKeyboardAvailability()) return;
        const value = String(input.value || "");
        const start = Number.isInteger(input.selectionStart)
          ? input.selectionStart
          : value.length;
        const end = Number.isInteger(input.selectionEnd)
          ? input.selectionEnd
          : start;
        const before = value.slice(0, start);
        const after = value.slice(end);
        const insertion = token;
        input.value = `${before}${insertion}${after}`;
        const caret = before.length + insertion.length;
        input.setSelectionRange?.(caret, caret);
        input.focus?.();
        sourceParts.dataset.classicalSourceCommitState = "pending";
        const InputEventConstructor = targetObject.Event
          || targetObject.window?.Event;
        if (typeof InputEventConstructor === "function") {
          input.dispatchEvent?.(new InputEventConstructor("input", {
            bubbles: true
          }));
        }
      };
      sourceInputs.forEach(input => input.addEventListener("focus", () => {
        activeInput = input;
        keyboard.dataset.classicalTranscriptionTarget = input.id;
        syncKeyboardAvailability();
      }));
      keyboard?.addEventListener("click", event => {
        const button = event.target?.closest?.(
          "[data-classical-transcription-token]"
        );
        if (!button || !keyboard.contains(button)) return;
        const token = String(
          button.dataset.classicalTranscriptionToken || ""
        );
        const ownerVowels = targetObject.CLASSICAL_NAHUATL_TRANSCRIPTION_VOWEL_CARRIERS || {};
        if (!["ā", "ē", "ī", "ō"].includes(token) || !Object.hasOwn(ownerVowels, token)) return;
        event.preventDefault();
        insertSoundToken(token);
      });
      if (!populateSoundKeyboard()) {
        targetObject.setTimeout?.(populateSoundKeyboard, 0);
      }
      Array.from(
        sourceParts?.querySelectorAll?.(
          "[data-classical-source-parts-kind]"
        ) || []
      ).forEach(button => button.addEventListener("click", () => {
        activeInput = button.dataset.classicalSourcePartsKind === "embed-matrix"
          ? embedInput
          : wholeInput;
        keyboard.dataset.classicalTranscriptionTarget = activeInput.id;
        syncKeyboardAvailability();
      }));
      sourceParts.addEventListener("classical-source-commit-state-change", syncKeyboardAvailability);
      const Observer = targetObject.MutationObserver || targetObject.window?.MutationObserver;
      if (typeof Observer === "function") {
        const observer = new Observer(syncKeyboardAvailability);
        sourceInputs.forEach(input => observer.observe(input, {
          attributes: true, attributeFilter: ["readonly", "disabled"],
        }));
      }
      keyboard.dataset.classicalTranscriptionTarget = wholeInput.id;
      syncKeyboardAvailability();
      keyboard.dataset.classicalTranscriptionKeyboardBound = "true";
      return true;
    }
    function installClassicalPanelRhythm() {
      const documentObject = targetObject.document;
      const sourcePanel = documentObject?.getElementById?.("container-inputs") || null;
      const grammarPanel = documentObject?.getElementById?.("panel-stack-pane-tense") || null;
      const resultPanel = documentObject?.getElementById?.("container-tense-grid") || null;
      if (!sourcePanel || !grammarPanel || !resultPanel) return false;

      const workbench = documentObject.getElementById?.(
        "classical-workbench"
      ) || null;
      if (workbench?.dataset) {
        workbench.dataset.classicalCompositionPath =
          "typed-source-grammar-result";
        workbench.dataset.classicalCompositionPathAuthority =
          "presentation-only";
      }
      [
        [sourcePanel, "1", "source", "present-typed-facts"],
        [grammarPanel, "2", "grammar", "genuine-open-choices"],
        [resultPanel, "3", "result", "owner-issued-fullness"],
      ].forEach(([panel, order, step, role]) => {
        panel.dataset.classicalCompositionPathOrder = order;
        panel.dataset.classicalCompositionPathStep = step;
        panel.dataset.classicalCompositionPathRole = role;
        panel.dataset.classicalCompositionPathAuthority =
          "presentation-only";
      });

      const markSection = (element, role) => {
        if (element?.dataset) element.dataset.classicalPanelSection = role;
        return element;
      };

      markSection(sourcePanel.querySelector(":scope > .classical-basal-unit-controls"), "primary-controls");
      markSection(sourcePanel.querySelector(":scope > .classical-source-unit"), "primary-content");
      markSection(sourcePanel.querySelector(":scope > .classical-source-continuation"), "secondary-content");

      markSection(grammarPanel.querySelector(":scope > .formula-controls-grid"), "primary-content");
      markSection(grammarPanel.querySelector(":scope > .classical-grammar-dependency-guidance"), "secondary-content");
      markSection(grammarPanel.querySelector(":scope > #tense-tabs"), "secondary-content");

      const resultTitle = resultPanel.querySelector(":scope > .panel-block-title");
      const resultActions = resultTitle?.querySelector(":scope > .panel-block-actions")
        || resultPanel.querySelector(":scope > .panel-block-actions");
      const resultControls = resultPanel.querySelector(":scope > .output-result-controls");
      const resultScope = resultPanel.querySelector(":scope > .classical-result-scope-controls");
      const resultSurface = resultPanel.querySelector(":scope > .classical-rule-surface");
      const resultContinuation = documentObject.getElementById("classical-grammar-continuation");
      const resultMeta = resultPanel.querySelector(":scope > .output-meta-strip");
      const resultParadigm = resultPanel.querySelector(":scope > #all-tense-conjugations");
      [resultControls, resultScope, resultSurface, resultMeta, resultParadigm, resultActions]
        .filter(Boolean)
        .forEach(element => resultPanel.appendChild(element));
      markSection(resultControls, "primary-controls");
      markSection(resultScope, "primary-controls");
      markSection(resultSurface, "primary-content");
      markSection(resultContinuation, "licensed-continuation");
      if (resultContinuation && resultContinuation.parentElement !== grammarPanel)
        grammarPanel.appendChild(resultContinuation);
      if (resultContinuation?.dataset) {
        resultContinuation.dataset.classicalCompositionPathHandoff =
          "exact-result-to-licensed-consumer";
        resultContinuation.dataset.classicalCompositionPathAuthority =
          "owner-issued-result-required";
      }
      markSection(resultMeta, "secondary-content");
      markSection(resultParadigm, "secondary-content");
      markSection(resultActions, "actions");

      [sourcePanel, grammarPanel, resultPanel].forEach(panel => {
        panel.dataset.classicalPanelRhythm = "title-primary-secondary-actions";
      });
      return true;
    }
    function installClassicalReaderGuidanceHeader() {
      const documentObject = targetObject.document;
      const legacyGuide = documentObject?.getElementById?.("classical-reader-guidance") || null;
      const grammarFacts = documentObject?.getElementById?.("classical-canvas-grammar-facts") || null;
      const dialog = documentObject?.getElementById?.("classical-reader-guidance-dialog") || null;
      const readingPanel = documentObject?.getElementById?.("classical-help-panel-reading") || null;
      const factsPanel = documentObject?.getElementById?.("classical-help-panel-facts") || null;
      const toggle = documentObject?.getElementById?.("classical-reader-guidance-toggle") || null;
      const close = documentObject?.getElementById?.("classical-reader-guidance-close") || null;
      const tabs = Array.from(documentObject?.querySelectorAll?.("[data-classical-help-tab]") || []);
      if (!legacyGuide || !grammarFacts || !dialog || !readingPanel || !factsPanel || !toggle || !close || tabs.length !== 2) return false;

      const guideBody = legacyGuide.querySelector(":scope > .classical-reader-guidance__body");
      if (guideBody && !readingPanel.contains(guideBody)) readingPanel.appendChild(guideBody);
      if (!factsPanel.contains(grammarFacts)) factsPanel.appendChild(grammarFacts);
      legacyGuide.remove();

      if (dialog.dataset.classicalReaderGuidanceBound === "true") return true;
      const selectHelpPanel = panelName => {
        tabs.forEach(tab => {
          const selected = tab.dataset.classicalHelpTab === panelName;
          tab.classList.toggle("is-active", selected);
          tab.setAttribute("aria-selected", selected ? "true" : "false");
          tab.tabIndex = selected ? 0 : -1;
        });
        [readingPanel, factsPanel].forEach(panel => {
          panel.hidden = panel.dataset.classicalHelpPanel !== panelName;
        });
        dialog.dataset.classicalHelpPanel = panelName;
      };
      const setExpanded = expanded => {
        toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
      };
      const openGuide = () => {
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
        setExpanded(true);
      };
      const closeGuide = () => {
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
        setExpanded(false);
      };
      tabs.forEach(tab => tab.addEventListener("click", () => {
        selectHelpPanel(tab.dataset.classicalHelpTab || "reading");
      }));
      toggle.addEventListener("click", openGuide);
      close.addEventListener("click", closeGuide);
      dialog.addEventListener("close", () => setExpanded(false));
      dialog.addEventListener("click", event => {
        if (event.target === dialog) closeGuide();
      });
      selectHelpPanel("reading");
      dialog.dataset.classicalReaderGuidanceBound = "true";
      return true;
    }
    function installClassicalWorkbenchPresentation() {
      installClassicalWorkbenchStageSemantics();
      syncClassicalSourceNestingStructure();
      installClassicalSourcePathSync();
      installClassicalSourceCommitPresentation();
      installClassicalTranscriptionSourcePresentation();
      installClassicalPanelRhythm();
      syncClassicalResultNestingStructure();
      installClassicalReaderGuidanceHeader();
      return true;
    }
    function ClassicalFooter() {
      const version=String(targetObject.document.getElementById("classical-workbench")
        ?.dataset?.classicalGrammarOsVersion || "");
      const release=/^\d+\.\d+\.\d+$/.test(version)?` v${version}`:"";
      return `      <footer>
            <p><span id="copyright-label">Copyright © 2026 Jaime Núñez</span></p>
            <p>Thanks to Sigfredo Olmedo</p>
            <p><a href="privacy.html">Privacy</a> · <a href=".well-known/security.txt">Security</a> · Grammar OS${release}</p>
          </footer>
    `;
    }
    function ClassicalCompositionPathSummary() {
      const steps = [
        ["source", "Source", "VNC"],
        ["grammar", "Grammar", "Waiting"],
        ["result", "Result", "Waiting"],
        ["continue", "Continue", "Waiting"],
      ].map(([step, label, value], index) => {
        return `        <div
          class="classical-composition-path-summary__step"
          data-classical-composition-path-summary-step="${step}"
          data-classical-composition-path-summary-order="${index + 1}"
          data-classical-composition-path-step-state="waiting"
        >
          <span class="classical-composition-path-summary__label">${label}</span>
          <span
            class="classical-composition-path-summary__value"
            data-classical-composition-path-summary-value="${step}"
          >${value}</span>
          <span
            class="classical-composition-path-summary__detail"
            data-classical-composition-path-summary-detail="${step}"
          ></span>
        </div>`;
      }).join("\n");
      return `      <section
        class="classical-composition-path-summary"
        data-classical-composition-path-summary="true"
        data-classical-composition-path-summary-authority="presentation-only"
        data-classical-grammar-authority="false"
        data-classical-formula-string-authority="false"
        data-classical-surface-string-authority="false"
        aria-label="Current grammatical composition path"
      >
${steps}
      </section>\n`;
    }
    function ClassicalGrammarWorkspaceHistory() {
      return `      <details
        class="classical-grammar-workspace-history"
        id="classical-grammar-workspace-history"
        data-classical-grammar-workspace-history="waiting"
        open
        data-classical-workbench-support="history"
        data-classical-presentation-only="true"
        data-classical-grammar-authority="false"
        aria-labelledby="classical-grammar-workspace-history-heading"
      >
        <summary
          class="classical-grammar-workspace-history__summary"
          id="classical-grammar-workspace-history-heading"
        >Your builds</summary>
        <div class="classical-grammar-workspace-history__body">
        <div class="classical-grammar-workspace-history__selectors">
          <label class="classical-rule-control">
            <span class="classical-rule-control__label">Selected build</span>
            <select
              id="classical-grammar-workspace-history-node"
              data-classical-grammar-workspace-history-node="true"
              disabled
            >
              <option value="" selected>No exact Results yet</option>
            </select>
          </label>
          <label class="classical-rule-control">
            <span class="classical-rule-control__label">Compare with</span>
            <select
              id="classical-grammar-workspace-history-compare-node"
              data-classical-grammar-workspace-history-compare-node="true"
              disabled
            >
              <option value="" selected>Choose another Result</option>
            </select>
          </label>
        </div>
        <div
          class="classical-grammar-workspace-history__actions"
          aria-label="Derivation history actions"
        >
          <button type="button" id="classical-grammar-workspace-history-undo" disabled title="Return to the previous accepted build; this does not undo pending choices.">Undo build</button>
          <button type="button" id="classical-grammar-workspace-history-fork" disabled>Fork</button>
          <button type="button" id="classical-grammar-workspace-history-continue" disabled>Continue</button>
          <button type="button" id="classical-grammar-workspace-history-supply" disabled>Add to pathway</button>
          <button type="button" id="classical-grammar-workspace-history-compare" disabled>Compare</button>
        </div>
        <p
          class="classical-grammar-workspace-history__status"
          id="classical-grammar-workspace-history-status"
          role="status"
          aria-live="polite"
        >Each exact Result will appear here.</p>
        </div>
      </details>\n`;
    }
    function ClassicalGrammarAdvanced() {
      return `      <details
        class="classical-grammar-advanced"
        id="classical-grammar-advanced"
        data-classical-workbench-support="advanced-diagnostics"
        data-classical-presentation-only="true"
        data-classical-grammar-authority="false"
        data-classical-proof-authority="false"
        data-classical-source-authorizes="none"
        data-classical-result-authorizes="none"
      >
        <summary class="classical-grammar-advanced__summary">Advanced</summary>
        <div class="classical-grammar-advanced__body">
          <p
            class="classical-capability-closure-status"
            id="classical-capability-closure-status"
            data-classical-capability-closure-status="waiting"
            data-classical-presentation-only="true"
            data-classical-grammar-authority="false"
            data-classical-proof-authority="false"
            role="status"
          >Capability closure will appear as exact pathways are explored.</p>
          <p class="classical-grammar-advanced__note">
            Atlas diagnostics report observed pathway coverage only. They do not authorize Source, Grammar, or Result.
          </p>
          <script
            type="application/json"
            class="rr-block"
            id="classical-play-witness-projection"
            data-classical-play-witness-projection="off"
            data-classical-presentation-only="true"
            data-classical-grammar-authority="false"
          >{"kind":"classical-grammar-toy-play-witness","enabled":false}</script>
          <section
            class="classical-session-recorder"
            id="classical-session-recorder"
            data-classical-session-recorder-controls="true"
            data-classical-presentation-only="true"
            data-classical-grammar-authority="false"
            aria-labelledby="classical-session-recorder-heading"
            hidden
          >
            <h3 id="classical-session-recorder-heading">Private play recording</h3>
            <p>
              Off by default. After consent and Start, it observes clicks, scrolling, action timing, and viewport size. Typed and displayed grammar is masked, and the play report keeps only nontextual states and safe control IDs. Nothing is sent or stored by the site; a stopped recording stays in this tab until you download it locally or discard it. After downloading, give the JSON file to the person who invited you.
            </p>
            <label class="classical-session-recorder__consent">
              <input type="checkbox" id="classical-session-recorder-consent" />
              <span>Everyone being observed agreed.</span>
            </label>
            <div class="classical-session-recorder__actions" aria-label="Private play recording actions">
              <button type="button" id="classical-session-recorder-start" data-classical-session-recorder-action="start" disabled>Start recording</button>
              <button type="button" id="classical-session-recorder-stop" data-classical-session-recorder-action="stop" disabled>Stop</button>
              <button type="button" id="classical-session-recorder-download" data-classical-session-recorder-action="download" disabled>Download locally</button>
              <button type="button" id="classical-session-recorder-discard" data-classical-session-recorder-action="discard" disabled>Discard</button>
            </div>
            <p
              class="classical-session-recorder__status"
              id="classical-session-recorder-status"
              data-classical-session-recorder-status="off"
              role="status"
              aria-live="polite"
            >Off. Nothing is recorded or sent.</p>
          </section>
        </div>
      </details>\n`;
    }
    function ClassicalSessionRecorderEntry() {
      return `      <section
        class="classical-session-recorder-entry"
        id="classical-session-recorder-entry"
        data-classical-presentation-only="true"
        data-classical-grammar-authority="false"
        aria-labelledby="classical-session-recorder-entry-heading"
        hidden
      >
        <div>
          <h2 id="classical-session-recorder-entry-heading">Private play study</h2>
          <p>Set up the optional private recording, then explore on your own. When finished, Stop, Download locally, and give the JSON file to the person who invited you.</p>
        </div>
        <button type="button" id="classical-session-recorder-setup">Set up private recording</button>
      </section>\n`;
    }
    function ClassicalPlayWitnessControls() {
      return `      <section
        class="classical-play-witness-controls"
        data-classical-play-witness-controls="true"
        data-classical-presentation-only="true"
        data-classical-grammar-authority="false"
        aria-label="Manufacturer play observations"
      >
        <span class="classical-play-witness-controls__label">How did play feel?</span>
        <button type="button" data-classical-play-audience="baby" data-classical-play-feeling="joy">Baby joy</button>
        <button type="button" data-classical-play-audience="baby" data-classical-play-feeling="boredom">Baby boredom</button>
        <button type="button" data-classical-play-audience="parent" data-classical-play-feeling="joy">Parent joy</button>
        <button type="button" data-classical-play-audience="parent" data-classical-play-feeling="concern">Parent concern</button>
      </section>\n`;
    }
    function ClassicalPanelShell() {
      return ClassicalSessionRecorderEntry() + ClassicalCompositionPathSummary() + `<nav class="classical-four-panel-navigation" aria-label="Composition panels"><button type="button" data-classical-panel-jump="classical-source-panel" aria-controls="classical-source-panel">1 Source</button><button type="button" data-classical-panel-jump="classical-authority-panel" aria-controls="classical-authority-panel">2 Grammar</button><button type="button" data-classical-panel-jump="classical-result-panel" aria-controls="classical-result-panel">3 Result</button><button type="button" class="classical-path-navigation-trigger" data-classical-panel-jump="classical-path-panel" aria-controls="classical-path-dialog" aria-haspopup="dialog" aria-label="Open build history and recovery" title="Return to or compare an earlier build">History</button></nav>` + `      <div
            class="panel-grid"
            aria-label="Classical Nahuatl nuclear clause board"
            data-andrews-layout="source-authority-authorized-result"
            data-andrews-panel-model="whole-transcription-canvas"
            data-andrews-source-rank-path="morpheme-root-stem-nuclear-clause-particle-group-sentence"
            data-andrews-unit="clausula-nuclear"
            data-andrews-general-formula="subject-predicate"
            data-andrews-boundary="#...#"
            data-andrews-not-word="true"
            data-panel-columns="classical-basal-units"
            data-classical-basal-units="vnc nnc"
            data-classical-basal-unit="vnc"
          >
    ` + '        <div class="panel-stack" data-classical-panel-stack="source-authority-result">\n' + ClassicalPanelTabs() + '          <div class="panel-main-column" data-classical-basal-unit="vnc">\n' + '            <section id="classical-source-panel" tabindex="-1" aria-labelledby="classical-stage-source-heading" class="classical-panel-container classical-panel-container--source" data-classical-panel-container="source" data-andrews-panel="#1-source">\n' + ClassicalSourcePanel() + '            </section>\n' + '            <section id="classical-authority-panel" tabindex="-1" aria-labelledby="classical-stage-grammar-heading" class="classical-panel-container classical-panel-container--authority" data-classical-panel-container="authority" data-andrews-panel="#2-authority">\n' + ClassicalAuthorityPanel() + '            </section>\n' + '          </div>\n' + '        </div>\n' + '        <div class="panel-output-column" data-classical-basal-unit="vnc">\n' + '          <section id="classical-result-panel" tabindex="-1" aria-labelledby="classical-stage-result-heading" class="classical-panel-container classical-panel-container--result" data-classical-panel-container="authorized-result" data-andrews-panel="#3-authorized-result">\n' + ClassicalResultPanel() + '          </section>\n' + '        </div>\n' + '<section id="classical-path-panel" class="classical-panel-container classical-panel-container--path" aria-labelledby="classical-stage-path-heading"><div class="panel-block-title"><span class="panel-block-step">4</span><h2 id="classical-stage-path-heading" class="panel-block-text">Your path</h2></div><p id="classical-path-description" class="composition-stage-cue">Return to an exact build without starting over.</p>' + ClassicalGrammarWorkspaceHistory() + '</section>      </div>\n' + ClassicalGrammarAdvanced() + ClassicalPlayWitnessControls();
    }
    function installClassicalShell() {
      const root = targetObject.document.getElementById("classical-app-root");
      if (root && root.dataset.classicalShellInstalled !== "true") {
        root.innerHTML = ClassicalPanelShell();
        root.dataset.classicalShellInstalled = "true";
        installClassicalActionIcons(root);
        if (targetObject.MutationObserver) {
          const iconObserver = new targetObject.MutationObserver(() => installClassicalActionIcons(root));
          iconObserver.observe(root, {childList: true, subtree: true});
        }
      }
      if (root) {
        root.dataset.classicalToy = "source-grammar-result-continue";
        root.dataset.classicalToyAuthority = "false";
        installClassicalWorkbenchPresentation();
        const playWitness = installClassicalPlayWitness(targetObject, root);
        installClassicalSessionRecorder(targetObject, root, playWitness);
      }
      const footerRoot = targetObject.document.getElementById("classical-footer-root");
      if (footerRoot && footerRoot.dataset.classicalShellInstalled !== "true") {
        footerRoot.innerHTML = ClassicalFooter();
        footerRoot.dataset.classicalShellInstalled = "true";
        installClassicalActionIcons(footerRoot);
      }
    }
    function installClassicalShellWhenReady() {
      if (targetObject.document.getElementById("classical-app-root")) {
        installClassicalShell();
        return;
      }
      targetObject.document.addEventListener("DOMContentLoaded", installClassicalShell, {
        once: true
      });
    }
    installClassicalShellWhenReady();

    const api = {};
    api.LESSON1_READER_GUIDANCE_GROUPS = LESSON1_READER_GUIDANCE_GROUPS;
    api.isLesson1ReaderGuidanceExact = isLesson1ReaderGuidanceExact;
    api.LESSON2_READER_GUIDANCE_GROUPS = LESSON2_READER_GUIDANCE_GROUPS;
    api.isLesson2ReaderGuidanceExact = isLesson2ReaderGuidanceExact;
    api.LESSON3_READER_GUIDANCE_GROUPS = LESSON3_READER_GUIDANCE_GROUPS;
    api.isLesson3ReaderGuidanceExact = isLesson3ReaderGuidanceExact;
    api.LESSON4_READER_GUIDANCE_GROUPS = LESSON4_READER_GUIDANCE_GROUPS;
    api.isLesson4ReaderGuidanceExact = isLesson4ReaderGuidanceExact;
    api.LESSON5_READER_GUIDANCE_GROUPS = LESSON5_READER_GUIDANCE_GROUPS;
    api.isLesson5ReaderGuidanceExact = isLesson5ReaderGuidanceExact;
    api.LESSON6_READER_GUIDANCE_GROUPS = LESSON6_READER_GUIDANCE_GROUPS;
    api.isLesson6ReaderGuidanceExact = isLesson6ReaderGuidanceExact;
    api.LESSON7_READER_GUIDANCE_GROUPS = LESSON7_READER_GUIDANCE_GROUPS;
    api.isLesson7ReaderGuidanceExact = isLesson7ReaderGuidanceExact;
    api.LESSON8_READER_GUIDANCE_GROUPS = LESSON8_READER_GUIDANCE_GROUPS;
    api.isLesson8ReaderGuidanceExact = isLesson8ReaderGuidanceExact;
    api.LESSON9_READER_GUIDANCE_GROUPS = LESSON9_READER_GUIDANCE_GROUPS;
    api.isLesson9ReaderGuidanceExact = isLesson9ReaderGuidanceExact;
    api.LESSON10_READER_GUIDANCE_GROUPS = LESSON10_READER_GUIDANCE_GROUPS;
    api.isLesson10ReaderGuidanceExact = isLesson10ReaderGuidanceExact;
    api.LESSON11_READER_GUIDANCE_GROUPS = LESSON11_READER_GUIDANCE_GROUPS;
    api.isLesson11ReaderGuidanceExact = isLesson11ReaderGuidanceExact;
    api.LESSON12_READER_GUIDANCE_GROUPS = LESSON12_READER_GUIDANCE_GROUPS;
    api.isLesson12ReaderGuidanceExact = isLesson12ReaderGuidanceExact;
    api.LESSON13_READER_GUIDANCE_GROUPS = LESSON13_READER_GUIDANCE_GROUPS;
    api.isLesson13ReaderGuidanceExact = isLesson13ReaderGuidanceExact;
    api.LESSON14_READER_GUIDANCE_GROUPS = LESSON14_READER_GUIDANCE_GROUPS;
    api.isLesson14ReaderGuidanceExact = isLesson14ReaderGuidanceExact;
    api.LESSON15_READER_GUIDANCE_GROUPS = LESSON15_READER_GUIDANCE_GROUPS;
    api.isLesson15ReaderGuidanceExact = isLesson15ReaderGuidanceExact;
    api.LESSON16_READER_GUIDANCE_GROUPS = LESSON16_READER_GUIDANCE_GROUPS;
    api.isLesson16ReaderGuidanceExact = isLesson16ReaderGuidanceExact;
    api.LESSON17_READER_GUIDANCE_GROUPS = LESSON17_READER_GUIDANCE_GROUPS;
    api.isLesson17ReaderGuidanceExact = isLesson17ReaderGuidanceExact;
    api.LESSON18_READER_GUIDANCE_GROUPS = LESSON18_READER_GUIDANCE_GROUPS;
    api.isLesson18ReaderGuidanceExact = isLesson18ReaderGuidanceExact;
    api.LESSON19_READER_GUIDANCE_GROUPS = LESSON19_READER_GUIDANCE_GROUPS;
    api.isLesson19ReaderGuidanceExact = isLesson19ReaderGuidanceExact;
    api.LESSON20_READER_GUIDANCE_GROUPS = LESSON20_READER_GUIDANCE_GROUPS;
    api.isLesson20ReaderGuidanceExact = isLesson20ReaderGuidanceExact;
    api.LESSON21_READER_GUIDANCE_GROUPS = LESSON21_READER_GUIDANCE_GROUPS;
    api.isLesson21ReaderGuidanceExact = isLesson21ReaderGuidanceExact;
    api.LESSON22_READER_GUIDANCE_GROUPS = LESSON22_READER_GUIDANCE_GROUPS;
    api.isLesson22ReaderGuidanceExact = isLesson22ReaderGuidanceExact;
    api.LESSON23_READER_GUIDANCE_GROUPS = LESSON23_READER_GUIDANCE_GROUPS;
    api.isLesson23ReaderGuidanceExact = isLesson23ReaderGuidanceExact;
    api.LESSON24_READER_GUIDANCE_GROUPS = LESSON24_READER_GUIDANCE_GROUPS;
    api.isLesson24ReaderGuidanceExact = isLesson24ReaderGuidanceExact;
    api.LESSON25_READER_GUIDANCE_GROUPS = LESSON25_READER_GUIDANCE_GROUPS;
    api.isLesson25ReaderGuidanceExact = isLesson25ReaderGuidanceExact;
    api.LESSON26_READER_GUIDANCE_GROUPS = LESSON26_READER_GUIDANCE_GROUPS;
    api.isLesson26ReaderGuidanceExact = isLesson26ReaderGuidanceExact;
    api.LESSON27_READER_GUIDANCE_GROUPS = LESSON27_READER_GUIDANCE_GROUPS;
    api.isLesson27ReaderGuidanceExact = isLesson27ReaderGuidanceExact;
    api.LESSON28_READER_GUIDANCE_GROUPS = LESSON28_READER_GUIDANCE_GROUPS;
    api.isLesson28ReaderGuidanceExact = isLesson28ReaderGuidanceExact;
    api.LESSON29_READER_GUIDANCE_GROUPS = LESSON29_READER_GUIDANCE_GROUPS;
    api.isLesson29ReaderGuidanceExact = isLesson29ReaderGuidanceExact;
    api.LESSON30_READER_GUIDANCE_GROUPS = LESSON30_READER_GUIDANCE_GROUPS;
    api.isLesson30ReaderGuidanceExact = isLesson30ReaderGuidanceExact;
    api.LESSON31_READER_GUIDANCE_GROUPS = LESSON31_READER_GUIDANCE_GROUPS;
    api.isLesson31ReaderGuidanceExact = isLesson31ReaderGuidanceExact;
    api.LESSON32_READER_GUIDANCE_GROUPS = LESSON32_READER_GUIDANCE_GROUPS;
    api.isLesson32ReaderGuidanceExact = isLesson32ReaderGuidanceExact;
    api.LESSON33_READER_GUIDANCE_GROUPS = LESSON33_READER_GUIDANCE_GROUPS;
    api.isLesson33ReaderGuidanceExact = isLesson33ReaderGuidanceExact;
    api.LESSON34_READER_GUIDANCE_GROUPS = LESSON34_READER_GUIDANCE_GROUPS;
    api.isLesson34ReaderGuidanceExact = isLesson34ReaderGuidanceExact;
    api.LESSON35_READER_GUIDANCE_GROUPS = LESSON35_READER_GUIDANCE_GROUPS;
    api.isLesson35ReaderGuidanceExact = isLesson35ReaderGuidanceExact;
    api.LESSON36_READER_GUIDANCE_GROUPS = LESSON36_READER_GUIDANCE_GROUPS;
    api.isLesson36ReaderGuidanceExact = isLesson36ReaderGuidanceExact;
    api.LESSON37_READER_GUIDANCE_GROUPS = LESSON37_READER_GUIDANCE_GROUPS;
    api.isLesson37ReaderGuidanceExact = isLesson37ReaderGuidanceExact;
    api.LESSON38_READER_GUIDANCE_GROUPS = LESSON38_READER_GUIDANCE_GROUPS;
    api.isLesson38ReaderGuidanceExact = isLesson38ReaderGuidanceExact;
    api.LESSON39_READER_GUIDANCE_GROUPS = LESSON39_READER_GUIDANCE_GROUPS;
    api.isLesson39ReaderGuidanceExact = isLesson39ReaderGuidanceExact;
    api.LESSON40_READER_GUIDANCE_GROUPS = LESSON40_READER_GUIDANCE_GROUPS;
    api.isLesson40ReaderGuidanceExact = isLesson40ReaderGuidanceExact;
    api.LESSON41_READER_GUIDANCE_GROUPS = LESSON41_READER_GUIDANCE_GROUPS;
    api.isLesson41ReaderGuidanceExact = isLesson41ReaderGuidanceExact;
    api.LESSON42_READER_GUIDANCE_GROUPS = LESSON42_READER_GUIDANCE_GROUPS;
    api.isLesson42ReaderGuidanceExact = isLesson42ReaderGuidanceExact;
    api.LESSON43_READER_GUIDANCE_GROUPS = LESSON43_READER_GUIDANCE_GROUPS;
    api.isLesson43ReaderGuidanceExact = isLesson43ReaderGuidanceExact;
    api.LESSON44_READER_GUIDANCE_GROUPS = LESSON44_READER_GUIDANCE_GROUPS;
    api.isLesson44ReaderGuidanceExact = isLesson44ReaderGuidanceExact;
    api.LESSON45_READER_GUIDANCE_GROUPS = LESSON45_READER_GUIDANCE_GROUPS;
    api.isLesson45ReaderGuidanceExact = isLesson45ReaderGuidanceExact;
    api.LESSON46_READER_GUIDANCE_GROUPS = LESSON46_READER_GUIDANCE_GROUPS;
    api.isLesson46ReaderGuidanceExact = isLesson46ReaderGuidanceExact;
    api.LESSON47_READER_GUIDANCE_GROUPS = LESSON47_READER_GUIDANCE_GROUPS;
    api.isLesson47ReaderGuidanceExact = isLesson47ReaderGuidanceExact;
    api.LESSON48_READER_GUIDANCE_GROUPS = LESSON48_READER_GUIDANCE_GROUPS;
    api.isLesson48ReaderGuidanceExact = isLesson48ReaderGuidanceExact;
    api.LESSON49_READER_GUIDANCE_GROUPS = LESSON49_READER_GUIDANCE_GROUPS;
    api.isLesson49ReaderGuidanceExact = isLesson49ReaderGuidanceExact;
    api.LESSON50_READER_GUIDANCE_GROUPS = LESSON50_READER_GUIDANCE_GROUPS;
    api.isLesson50ReaderGuidanceExact = isLesson50ReaderGuidanceExact;
    api.LESSON51_READER_GUIDANCE_GROUPS = LESSON51_READER_GUIDANCE_GROUPS;
    api.isLesson51ReaderGuidanceExact = isLesson51ReaderGuidanceExact;
    api.LESSON52_READER_GUIDANCE_GROUPS = LESSON52_READER_GUIDANCE_GROUPS;
    api.isLesson52ReaderGuidanceExact = isLesson52ReaderGuidanceExact;
    api.LESSON53_READER_GUIDANCE_GROUPS = LESSON53_READER_GUIDANCE_GROUPS;
    api.isLesson53ReaderGuidanceExact = isLesson53ReaderGuidanceExact;
    api.LESSON54_READER_GUIDANCE_GROUPS = LESSON54_READER_GUIDANCE_GROUPS;
    api.isLesson54ReaderGuidanceExact = isLesson54ReaderGuidanceExact;
    api.LESSON55_READER_GUIDANCE_GROUPS = LESSON55_READER_GUIDANCE_GROUPS;
    api.isLesson55ReaderGuidanceExact = isLesson55ReaderGuidanceExact;
    api.LESSON56_READER_GUIDANCE_GROUPS = LESSON56_READER_GUIDANCE_GROUPS;
    api.isLesson56ReaderGuidanceExact = isLesson56ReaderGuidanceExact;
    api.LESSON57_READER_GUIDANCE_GROUPS = LESSON57_READER_GUIDANCE_GROUPS;
    api.isLesson57ReaderGuidanceExact = isLesson57ReaderGuidanceExact;
    api.LESSON58_READER_GUIDANCE_GROUPS = LESSON58_READER_GUIDANCE_GROUPS;
    api.isLesson58ReaderGuidanceExact = isLesson58ReaderGuidanceExact;
    api.ClassicalPanelTabs = ClassicalPanelTabs;
    api.ClassicalSourcePanel = ClassicalSourcePanel;
    api.ClassicalAuthorityPanel = ClassicalAuthorityPanel;
    api.ClassicalResultPanel = ClassicalResultPanel;
    api.ClassicalCompositionPathSummary = ClassicalCompositionPathSummary;
    api.ClassicalFooter = ClassicalFooter;
    api.ClassicalPanelShell = ClassicalPanelShell;
    api.installClassicalTranscriptionSourcePresentation =
      installClassicalTranscriptionSourcePresentation;
    api.syncClassicalSourceNestingStructure =
      syncClassicalSourceNestingStructure;
    api.syncClassicalResultNestingStructure =
      syncClassicalResultNestingStructure;
    api.installClassicalPanelRhythm = installClassicalPanelRhythm;
    api.installClassicalReaderGuidanceHeader = installClassicalReaderGuidanceHeader;
    api.syncClassicalSourceCommitPresentation = syncClassicalSourceCommitPresentation;
    api.installClassicalShell = installClassicalShell;
    api.installClassicalShellWhenReady = installClassicalShellWhenReady;
    return api;
}

export function installClassicalShellGlobals(targetObject = globalThis) {
    const api = createClassicalShellModule(targetObject);
    Object.defineProperties(targetObject, Object.getOwnPropertyDescriptors(api));
    return api;
}
