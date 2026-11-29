# Addressable Grammar Results Implementation Plan

> Historical proposal. The integer route and checklist below describe the original design. The released implementation uses a versioned portable request graph. See the [Grammar Web system map](../../reports/grammar-web-system-map.md).

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Make every canonical Grammar OS Result addressable by a deterministic integer URL such as `/r/…`, and reloadable without a local registry.

**Architecture:** Add a pure canonical-result address codec using deterministic ordinal tables, mixed-radix packing, and Cantor pairing. Add a browser route adapter that maps accepted Results to `/r/<integer>` and hydrates validated Results on startup. Keep route hydration separate from workspace history and public Owner authorization.

**Tech Stack:** ES modules, Node test runner, existing Grammar OS runtime and browser rendering layers.

**Spec:** `docs/superpowers/specs/2026-11-21-addressable-results-design.md`

## Global Constraints

- Addresses must be deterministic, versioned, self-contained, and portable across machines running the same grammar version.
- Owner predicates must validate decoded Results; display strings alone are insufficient.
- Invalid addresses must fall back safely to `/` with a diagnostic.
- Existing root workflow and workspace history remain unchanged.

## Review Focus

- Same canonical Result produced by two paths: receives the same address.
- Nested and multi-constituent Results: round-trip without loss.
- Unknown operation or out-of-range integer: rejected without fabricated state.
- URL reload: accepted Result is visible before normal interaction resumes.
- Transient staged state: does not overwrite the accepted Result address.

### Task 1: Pure Result Address Codec

**Files:**
- Create: `src/application/classical/result_address_codec.mjs`
- Test: `src/tests/result_address_codec.test.mjs`

**Interfaces:**
- Produces `encodeClassicalResultAddress(result, dependencies) -> string|null`.
- Produces `decodeClassicalResultAddress(address, dependencies) -> canonicalResult|null`.
- Uses injected deterministic Owner operation/Result ordinal tables and validation predicates; it must not read browser globals.

- [ ] Write failing tests for primitive canonical Results, `Tlā cuēl!`, nested constituents, stable repeated encoding, and malformed addresses.
- [ ] Run the codec test and verify the new behavior fails before implementation.
- [ ] Implement versioned integer encoding with mixed-radix fields and a bijective Cantor pairing step; reject noncanonical or unvalidated decoded values.
- [ ] Run the codec test and verify all codec cases pass.

### Task 2: Accepted-Result URL Binding

**Files:**
- Create: `src/application/classical/result_address_router.mjs`
- Modify: `src/runtime/create_runtime.mjs`
- Test: `src/tests/result_address_router.test.mjs`

**Interfaces:**
- `installClassicalResultAddressRouter({windowObject, runtimeObject, documentObject})` observes accepted Result changes and exposes `hydrateClassicalResultAddress()`.
- Router uses Task 1 codec and existing accepted-Result installation/validation APIs.

- [ ] Write failing tests for URL replacement after accepting `Tlā cuēl!`, startup hydration, invalid-address fallback, and staged-result noninterference.
- [ ] Run the router test and verify it fails for the missing route behavior.
- [ ] Implement browser-independent route parsing plus browser history replacement, wiring only accepted Results to the address.
- [ ] Run router tests and verify all cases pass.

### Task 3: Public Result Presentation and Direct Link

**Files:**
- Modify: `src/ui/rendering/result_presentation.mjs`
- Modify: the application bootstrap/render entrypoint that initializes the workspace.
- Test: `src/tests/result_address_public_route.test.mjs`

**Interfaces:**
- Startup hydration occurs before the Result panel’s first accepted-state render.
- Result presentation exposes the current direct address as a copyable link without changing the canonical Result.

- [ ] Write failing public-route tests for `/r/<integer>` loading and for the displayed `Tlā cuēl!` Result/address.
- [ ] Run the test and verify the public route is not yet rendered.
- [ ] Wire hydration before initial render and add a small “Direct link” affordance using the current URL.
- [ ] Run focused public-route tests.

### Task 4: Verification and Browser Proof

**Files:**
- Modify: only affected tests or route wiring discovered during verification.

- [ ] Run the focused codec, router, public-route, and `Tlā cuēl!` regression tests together.
- [ ] Run the project test command and record unrelated failures separately.
- [ ] Start the local server, open the generated `/r/<integer>` URL in the browser, reload it, and verify the visible Result remains `Tlā cuēl!`.
- [ ] Report the exact direct link and any non-blocking factory backlog.
