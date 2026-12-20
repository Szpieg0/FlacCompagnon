# FlacCompagnon — working conventions

Cross-platform desktop app (Rust + Tauri v2) that detects fake "lossless" audio. This is the contract for code in this repository; read it before changing anything.

## Language

- **Code, comments, commit messages, UI strings: English.**
- **Conversation with the maintainer: French** (this fork's owner: Polish).

## Architecture

```
core/            Pure Rust analysis library, no Tauri; unit-testable.
  src/decode/    One module per decode path (generic, FLAC+MD5, DSD, playback).
  src/dsd/       DSD container parsing + spectral heuristics.
spectrogram/     Streaming spectral engine + native PNG renderer; no app/decoder dependency.
services/        Tag editing, conversion, playlists, relocation, tagged PNG composition.
  src/tags/      Tag read/write; cover art in its own file.
cli/             Standalone `flaccompagnon` analysis executable.
src-tauri/       Tauri v2 app wrapping `core` and `services`.
  src/lib.rs     Wiring only: modules, run(), generate_handler!.
  src/commands/  One file per command domain.
  src/lookup/    Online tag lookup, one file per provider.
  src/menu.rs    Native menu bar.
  src/playback.rs Command/event adapter over aede-audio's player.
src/             Frontend: SolidJS + TypeScript, Vite.
index.html       App shell only.
site/            GitHub Pages site (not part of the app build).
```

Analysis and report types belong in `core`; editing and conversion in `services`. Both stay verifiable with `cargo test` alone.

## Factor out shared behaviour

**The second time the same behaviour appears, it becomes one component, hook or function used by both call sites** — anywhere in the repo. The point is correctness: two copies disagree, because a fix reaches only one. (Real case: three drop targets each had their own hit-test arithmetic over a wrong shared conversion; two hid the defect, so debugging chased the third. One `dropZones.ts` fixed all.)

- Same look → a rule in `src/shared.css` (`.link-btn`, `.btn`, `.icon-btn`).
- Same markup and interaction → a component (`IconButton`, `MarqueeText`), differences as props.
- Same pure logic → a function in `src/format.ts` or the right Rust module.
- Same stateful behaviour → a hook (`useLatest`, `useColumnPrefs`).
- If the differing arguments no longer fit one sentence, the cases were different: stop.

Not a rule to unify things that merely look alike: only things that would have to change _together_.

## Frontend rules

- **Reuse the Phémios shared UI wherever it fits the interaction**; follow the [desktop interface guidelines](CONTRIBUTING.md#desktop-interface) for local styling and shared component changes.
- **One file, one job** (describable in one sentence without "and"). **~200 lines target, 300 hard ceiling**; a long static list is the exception.
- A component owns its markup, local state and handlers. `index.html` is only `<head>`, a mount node and the module script.
- Local state stays local (`createSignal`); shared state is lifted to the nearest common owner and passed as reactive props/accessors. Never destructure reactive props or snapshot getters. No global mutable singletons.
- **All `invoke` calls live in `src/api.ts`**; every Rust payload type is mirrored in `src/types.ts`, updated in the same change. Backend data is fetched through `api.ts` by its owning component, never ad hoc from a leaf.
- `src/format.ts` holds pure formatting helpers, free of DOM and SolidJS.
- Let SolidJS render: no `innerHTML`/`outerHTML`/manual `classList` for state props describe. Refs only for measurement, hit-testing, focus. Stateful lists use `<For>` with stable identity (file path for rows).

### Styling

- **`Component.tsx` owns `Component.css`**, imported at its top. Rules used by more than one component go in `src/shared.css` (check it first). `src/theme.css` holds the semantic aliases over the Phémios palette and the reset; both are imported once from `main.tsx`.
- Classes are global: prefix them with the owning component (`tag-cover-*`) and never rely on import order.
- **Radius only from `--radius-*`** by role: `lg` major content areas (interchangeable siblings in one slot use the same), `card` dialogs, `md` clickable/typeable controls, `sm` small in-row controls, `xs` tiny inline. Pills and circles keep their own literal. A nested element flush with its container matches its radius; otherwise inner = outer − gap (min 0).
- **Colour only from `theme.css` variables.** Status colours (`--ok`, `--bad`, `--warn`, `--mid`, `--clean`, `--upscaled`, `--upsampled`, `--transcoded`) each mean one thing app-wide; never reuse one for another meaning or invent a new shade. Shared controls come from the vendored Phémios snapshot in `vendor/phemios-ui`; no theme switch.
- **Control size matches the rendered box of its neighbour** (default icon button 20×20; `.topbar-toolbtn` 32×32 = the search input's box). Children of a bordered pill shrink by the pill's border.
- **An icon on a filled background must centre exactly**: keep box and icon sizes the same parity, or centre with absolute 50%/translate (see `.icon-btn.playback-transport-playpause`).

## Rust rules

- `core` never depends on Tauri and does no I/O beyond reading the given audio files. Tauri commands stay thin: validate, call `core`, map errors to `String`. `src-tauri/src/lib.rs` is wiring only.
- **Same size rule: ~200 target, 300 ceiling, counting production code only** (tests live in each crate's `tests/unit/`). A file that is one algorithm/subsystem may exceed it only if its `//!` header says why it is one unit and what splitting would cost.
- Group by domain, not layer (`commands/tags.rs`). A module with a second file becomes a folder whose `mod.rs` holds shared types and docs, and re-exports so callers' paths don't change.
- **`cargo clippy` clean**, warnings included; a wrong lint gets a scoped `#[allow]` with a comment.
- **No `unwrap`/`expect`/panicking indexing on file contents or user input** — audio files are untrusted. Use `get()`, `try_into()`, checked arithmetic, `AnalysisError`. `expect()` only for an invariant just established, saying so.
- Borrow in hot paths (per-frame loops, MDCT sweeps); elsewhere a clear `clone()` is fine.
- Public items get `///` docs (`core` is published as rustdoc). Measured or published constants cite their source.

### Tests

- Every detection algorithm: a test with independently derived ground truth (reference encoder, bit-exact replica, known-good file), never "whatever it returns now".
- Every parser: a malformed-input test. A fixed bug: a test named after the symptom.
- Unit tests go under the crate's `tests/unit/` via `#[cfg(test)] #[path = "..."] mod tests;`. Cross-module suites stay in `core/tests/`; frontend tests in root `tests/`.

## Verification

Before saying a change is done:

```bash
npx tsc --noEmit   # noUnusedLocals is on
npm run build
npm test
cargo test --workspace
cargo clippy --workspace --all-targets
```

If one cannot run, say which and ask the maintainer. Never claim verification that did not run.

## Comments

Explain **why**, not what: a short paragraph above non-obvious code naming the constraint (a Tauri quirk, a race, a format limit). No comments that restate code.

## Learning from other people's code

Studying other tools is encouraged; **reproducing** them is not. Learn the idea, build our own. (An AI may reproduce code recalled from training or fetched live without meaning to; see [korben.info](https://korben.info/ia-clone-projet-open-source.html) for an app pulled over exactly that.)

- **Allowed:** studying behaviour, features, docs, UI, papers and specs; reading public open-source code to understand an approach (note its licence); implementing the idea ourselves, even with the same visible behaviour or published algorithm.
- **Not allowed:** non-public code (leaked, decompiled, proprietary); copying or line-by-line paraphrase of code, structure, identifiers, comments, strings, icons, branding or distinctive layout; carrying over their bugs; copying their constants or thresholds (derive and cite); taking code in without the maintainer's decision (only as a dependency or vendored copy recorded in `THIRD_PARTY_NOTICES.txt`; never GPL/AGPL — the app is MIT, `core` MPL-2.0).
- **How:** write the approach down in your own words, close the source, implement from notes and specs to fit this architecture, verify against our own ground truth, and name the tool, idea and licence in the commit or PR. If unsure whether it's idea or expression, rewrite it or ask.
- Check a new user-facing name isn't already taken. Before a release, a comparison pass against overlapping tools is as mandatory as clippy, to catch copied text, naming or bugs.

## Behaviour to preserve

Easy to lose in a refactor because it lives outside the normal SolidJS tree:

- **Native OS file drop** (`onDragDropEvent`): audio files, folders, a saved `.json` report, an image onto the cover box, and audio onto the conversion panel's own zone (`useNativeDrop`'s `convertPanelRef`/`overConvert`).
- **Native menu bar** (`src-tauri/src/menu.rs`) emits `menu://action`, routed to the same functions as the toolbar. The macOS app menu keeps Hide/Hide Others/Show All, or Cmd+H stops working.
- **Playback lives in Rust** and survives a webview reload; the frontend stops it at startup.
- **The window starts hidden** and is shown on `load` (no unstyled flash).
- **Display order** (manual drag reorder) is the order CSV/JSON/M3U exports use.
