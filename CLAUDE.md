# FlacCompagnon — working conventions

Read and follow [AGENTS.md](AGENTS.md) before changing this repository. It is the shared contract for architecture, language, code quality, testing and behaviour to preserve; keep those conventions there, not here.

## Working in this fork (Szpieg0/FlacCompagnon)

Practical notes so a session does not rediscover them:

- **Remotes:** `origin` = the fork, `upstream` = craft-and-code/FlacCompagnon. Work goes on `Improvements`, one commit per change. Push and open PRs only when the owner asks; upstream PRs are drafts.
- **Fixing an earlier commit:** `git commit --fixup=<sha>`, then `GIT_SEQUENCE_EDITOR=: git rebase -i --autosquash <first commit after the last merge>`. Never rebase across the merge commits from upstream main. Rewriting pushed history needs the owner's OK (`git push --force-with-lease`).
- **Fork-only commits** (never in upstream PRs): the README "Inspirations" credit (keep it last) and this fork's edits to AGENTS.md/CLAUDE.md.
- **Frontend tests** run on Node (`npm test` = `node --test tests/*.test.mjs`); TS modules load through `tests/solid-build.mjs` (`loadSolid`). UI tests are in `tests/solid-ui.test.mjs`.
- **Clicking through the real app:** `npx tauri build --debug --bundles app` gives `target/debug/bundle/macos/FlacCompagnon.app` (bundle id `com.flaccompagnon.app`), which computer use can drive; `npm run tauri dev` gives no bundle. Quit it with `osascript -e 'quit app id "com.flaccompagnon.app"'` before rebuilding. `cargo clean` frees ~18 GB when the disk fills.
- **Docs:** behaviour changes update `docs/user-guide.md` (and README where listed); check markdown with `npx prettier --check`.
