# Addressable Grammar Results

> Historical design. See the [Grammar Web system map](../../reports/grammar-web-system-map.md) for released portable address and recovery behavior.

## Intent

Give every canonical Grammar OS Result a stable, self-contained URL address.
Opening that address must reconstruct the exact Result without relying on a
local history registry.

## Goals

- Assign canonical Results deterministic integer addresses.
- Encode the address in a versioned route such as `/r/<integer>`.
- Hydrate the Result before the public Result panel renders.
- Preserve ordinary `/` behavior and reject malformed or incompatible routes.
- Keep the address stable across reloads and machines running the same grammar
  version.

## Non-goals

- Replacing the existing workspace history.
- Making arbitrary transient UI state addressable.
- Using a server-side database or network service.

## Approaches

1. Serialize complete Results in the URL: lossless but too long and coupled to
   internal object shape.
2. Use a deterministic number-theoretic address: rank the canonical operation
   path and recursively encode its bounded fields with mixed-radix pairing;
   compact and self-contained. **Selected.**
3. Use local integer registry IDs: compact but not portable or reproducible.

## Design

The address codec will use a version prefix and a nonnegative integer payload.
Canonical operation/result atoms receive deterministic ordinal values from the
Owner-issued operation inventory. Nested values are encoded with a bijective
Cantor-style pairing function; bounded arrays use mixed-radix packing. Decoding
must verify the complete canonical Result through existing Owner predicates,
not merely reproduce a display string.

The browser adapter will observe accepted Results, derive their address, and
update the URL with `history.replaceState`. On startup it will parse `/r/<n>`,
decode and validate the Result, then install it as the accepted Result. Invalid
addresses fall back to `/` with a diagnostic rather than fabricating state.

## Verification

Add codec round-trip tests, a stable-address test for `Tlā cuēl!`, malformed
route rejection, and a browser-level reload test proving the direct route
renders the same accepted Result.
