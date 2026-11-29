# Consistent SVG Action Icons Implementation Plan

> Historical proposal. The inline registry and checklist below describe the original proposal. The released workbench styles recurring actions in the [workbench stylesheet](../../../src/ui/composition/composition_workbench.css).

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Give visible action buttons a consistent local SVG icon set while making each icon communicate the button's action through its accessible name and visible label.

**Architecture:** Add a dependency-free icon registry and DOM helper in the UI layer, then use it from the existing shell/rendering button construction paths. Icons are presentation-only: existing button behavior, text labels, ARIA names, and owner/grammar authority remain unchanged.

**Tech Stack:** Vanilla JavaScript modules, inline SVG, existing CSS, Node's built-in test runner.

**Spec:** The approved request is to use a consistent SVG icon set; each button must show the intention of its action.

## Global Constraints

- Do not add a third-party icon dependency.
- Preserve every existing button action, visible text, `aria-label`, title, keyboard behavior, and authority boundary.
- Use `currentColor`, `aria-hidden="true"`, and a shared `viewBox`/stroke treatment for decorative icons.
- Do not replace meaningful visible action text with icon-only controls.

## Review Focus

- Apply/clear/navigation icons must not be confused with one another; test their action-specific names and icon identifiers.
- Icons created dynamically must survive rerendering; test the shared helper against fresh button nodes.
- Decorative SVGs must not become duplicate screen-reader content; test `aria-hidden` and button naming.
- Existing non-action arrows and grammar notation must remain text, not be converted to controls.
- Disabled and pressed states must retain existing semantics and visual state.

### Task 1: Icon registry and helper

**Files:**
- Create: `src/ui/icons/action_icons.mjs`
- Test: `src/tests/action_icons.test.mjs`

**Interfaces:**
- Produces `createClassicalActionIcon(iconName, options)` returning an inline SVG element.
- Produces `appendClassicalActionIcon(button, iconName, options)` returning the appended SVG element.

- [ ] Write failing tests for known action names (`apply`, `clear`, `previous`, `next`, `expand`, `collapse`, `settings`) and unknown-name rejection.
- [ ] Run `node --test src/tests/action_icons.test.mjs` and confirm the expected failure.
- [ ] Implement the registry with one consistent 24×24 stroke style, `currentColor`, `focusable="false"`, and `aria-hidden="true"`.
- [ ] Run the focused test and confirm it passes.

### Task 2: Integrate action icons into the shell

**Files:**
- Modify: `src/ui/shell/classical_shell.mjs`
- Modify: `src/ui/rendering/*.mjs` only where action buttons are constructed
- Modify: `style.css` or the owning UI CSS fragment for shared icon sizing/alignment

**Interfaces:**
- Consumes the icon helper from Task 1.

- [ ] Add icons to existing visible action buttons based on their actual intent, preserving their text and handlers.
- [ ] Use distinct icons for previous/next, apply/clear, open/close, and analysis/settings actions.
- [ ] Add shared `.classical-action-icon` styling with inline-flex sizing and state inheritance.
- [ ] Confirm no grammar arrows, Result notation, or explanatory prose are changed.

### Task 3: Focused integration verification

**Files:**
- Test: `src/tests/action_icons.test.mjs` (extend only for integration contracts if needed)

- [ ] Run the icon tests and the relevant interface/build checks.
- [ ] Run `npm run build:css` only if CSS fragments require regeneration, then verify the generated output.
- [ ] Run `npm run verify:launch` and report any unrelated apparatus failures separately.
- [ ] Inspect the final diff for accidental changes to button behavior or grammar authority.
