# Classical Nahuatl Grammar Web system map

2026-11-28 · Grammar OS v1.2.182 integration checkout.

## System structure

```mermaid
flowchart LR
  Entry["Browser entry and bootstrap"] --> Runtime["Runtime assembly"]
  Runtime --> UI["Source · Grammar · Result"]
  Runtime --> App["Application and workspace state"]
  Runtime --> Owner["Andrews grammar Owners"]
  UI -->|Source and operation choices| App
  App -->|Validate or execute| Owner
  Owner --> Core["Classical rules, lexicon and specialists"]
  Owner -->|Issued Result| App
  App -->|Accepted Result| View["Surface · Linear · Diagram"]
  App -->|Save or recover| History["Workspace History"]
  App -->|Export capture| Address["Portable address"]
  Address -->|Decode and import| App
  Lessons["Lessons and Reader guidance"] --> UI
```

| Area | Code and reference | Responsibility |
| --- | --- | --- |
| Startup | [HTML](../../index.html), [browser entry](../../src/browser/main.mjs), [bootstrap](../../src/bootstrap/bootstrap.mjs), [runtime](../../src/runtime/create_runtime.mjs) | Assemble the workbench, runtime, and presentation. |
| Workbench | [Shell](../../src/ui/shell/classical_shell.mjs), [composition](../../src/ui/composition/sentence_composition.mjs), [UI control inventory](ui-control-intent-inventory.md) | Collect Source and operation choices and present staged and accepted state. |
| Authority and state | [Grammar application](../../src/application/classical/grammar_application.mjs), [construction session](../../src/ui/composition/construction_session.mjs), [construction packet](../../src/ui/composition/construction_packet.mjs), [portable Make](../../src/application/classical/portable_make.mjs) | The application coordinates requests and workspace state. The grammar Owners determine grammatical eligibility and issue Results. |
| Grammar and data | [Classical core](../../src/core/classical/), [data](../../data/), [Andrews topology](andrews-grammar-os-topology-map.md) | Implement linguistic rules and supply lexical data. The topology report ties these to Andrews and records cross-layer evidence. |
| Presentation and curriculum | [Rendering](../../src/ui/rendering/rendering.mjs), [lessons](../../src/lessons/), [reader guidance](../../src/ui/curriculum/) | Show the written Result and its analysis. Lessons and guidance explain grammar and workbench behavior. |
| Recovery | [History](../../src/application/classical/grammar_workspace_history.mjs), [session recipe](../../src/application/classical/result_reload.mjs), [portable URL](../../src/application/classical/portable_result_url.mjs), [older construction links](../../src/application/classical/construction_link_reload.mjs) | History supplies exact accepted builds. A matching saved session can reissue Result, Source, and History. A fresh portable link reissues the accepted Result from the request graph. |
| Checks and release | [Project scripts](../../package.json), [release guide](../../RELEASE.md) | Entrypoints for supported checks, launch verification, and release assembly. |

## Public workflow

```mermaid
flowchart LR
  S["Enter and accept Source"] --> G["Stage Grammar operation"]
  G -->|Make Result| R["Accept and show Result"]
  R --> H["Save exact build in History"]
  H -->|Use as Source| S
  R -->|If address published| P["Open address in fresh session"]
  P --> I["Reconstruct and show Result"]
```

The [UI control inventory](ui-control-intent-inventory.md#deciding-what-belongs-before-make-result) explains which choices belong before Make. The [Andrews topology report](andrews-grammar-os-topology-map.md#representative-layer-dispositions) tracks grammatical choices across Source, Grammar, Result, Analysis, History, and portable address.


## Three-object History reload

The Andrews §23.2 trace follows **Niccochītia → Niccochītilia → Nictēcochītililia**. The last build has two specific-projective objects and a third nonspecific-human object. The [portable Make tests](../../src/tests/portable_make_live_base.test.mjs) verify the shared requests and object order.

The older portable verbal link contains both a construction number and a request graph. The [compatibility reader](../../src/application/classical/construction_link_reload.mjs) checks the operation, Source coordinates, selected derivation, and exact dependencies against the reissued Result before opening it.

For this imported link, [workspace History](../../src/application/classical/grammar_workspace_history.mjs) displays five grammatical prerequisites and the opened Result. The prerequisites have no temporal branch membership. The opened Result starts a branch. A later Make can extend that branch while each imported row retains its own exact dependencies. The [History tests](../../src/tests/complex_history_reload.test.mjs) cover a later Make, reload, mismatched dependencies, and an invalid branch anchor. Chrome also restored the same six imported rows after an actual refresh.

## Earlier Ninihtoa trace

The November 27 trace on the experimental `feature/owner-construction-blueprints` checkout opened **Ninihtoa** from a real-initial-*i* reflexive verbal Source. The recorded Linear and Diagram identified the same Source and Result after Make, History selection, and fresh address replay. This observation belongs to that checkout. The integration checkout uses the [portable request graph](../../src/application/classical/portable_request_graph.mjs), which has its own published address format.

## Browser evidence from the November 27 checkout

These observations were recorded on Grammar OS v1.2.7, on `feature/owner-construction-blueprints` at base `50a3cbd` with local changes.

### Three-object History across refreshes

All six History rows matched before and after refresh. Each stage had a verb-clause row and a sentence row, in the order **Niccochītia → Niccochītilia → Nictēcochītililia**. Rows 1–5 retained their dependency roles. Row 6 remained the temporal step on Branch 1. From the refreshed History I reopened the earlier **Niccochītia** sentence and then the final **Nictēcochītililia** sentence. Their formulas showed the original causative and the final three-object core respectively. The focused construction regression from that checkout also confirmed exact parent identity at each link and rejected a changed parent without replacing existing History. Ten focused construction and reload checks passed.

**Refresh after an unrelated Make.** In Chrome, I imported the same six steps, cleared only the active Result, entered Class A intransitive `chōca`, and clicked **Make Result**. The app added **Nichōca** as row 7. A real same-tab refresh restored all seven IDs, forms, roles, and dependency links. Rows 6 and 7 remained in chronological order on Branch 1. Row 7 remained current and had no grammatical dependency on row 6. I used the restored History controls to reopen **Niccochītia** (row 2), **Nictēcochītililia** (row 6, still showing `+c-0+⎕-0+tē`), and **Nichōca** (row 7). The mixed-history regression and the focused Owner protocol, History, and reload checks passed.

**Refresh after a second import.** With those seven rows present, I opened the independent **Chōca** sentence address in the same Chrome tab. The import added its finite clause as row 8 and its sentence as row 9 on Branch 2. A real refresh restored all nine rows with the same IDs, forms, roles, branch links, and grammatical dependencies. Row 9 stayed current. Branch 2 was anchored chronologically at **Nichōca** (row 7), while its sentence depended grammatically on row 8 alone. From refreshed History I reopened **Niccochītia**, **Nictēcochītililia** with all three object positions, **Nichōca**, and **Chōca**. The focused construction tests verified that each imported sentence retains the exact parent recorded in its own graph.

### Retained initial i in Ninihtoa

[Andrews §2.6 Note 1](../../ANDREWS_TRANSCRIPTION_CANVAS.md) illustrates the retained initial *i* with **mihtoa** after a reflexive prefix. **Ninihtoa** is the app's first-person application of that analysis. The [Source stem inventory](../../src/core/classical/source_stem_inventory.mjs) supplies the contextual initial-*i* rule. The [earlier topology entry](andrews-grammar-os-topology-map.md) records the real/supportive distinction and prior address evidence.

| Step | Live Chrome observation on loopback port 8194 |
| --- | --- |
| Source | In Analysis, entered `iht-o-ā` as a verbal stem, chose mainline reflexive/reciprocal valence and **Real i**, then clicked **Use this Source**. |
| Grammar | Selected **Make a verb clause** before pressing Make. |
| Make Result | Staging left the URL at the root. Clicking **Make Result** recorded build 1, **Ninihtoa · Make a verb clause · Branch 1**, and published a v15 address carrying a `p1` request. Linear showed `#ni-0+n-⎕(iht-o-a)0+0-0#`. Diagram showed Subject, Core `+n-⎕(iht-o-a)`, and Tense. |
| History | Opened History and used build 1 as Source. The settled Source showed **Ninihtoa**. Both Analysis formats matched the text captured after Make. |
| Fresh replay | Opened the exact URL emitted by this Make in a clean Chrome context. Replay reported `complete`. **Ninihtoa**, Linear, and Diagram matched the Make and History observations. |
