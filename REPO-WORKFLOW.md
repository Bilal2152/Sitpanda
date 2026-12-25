# SitPanda Repo Workflow

How this repository is actually maintained, and how to recover it if the
local copy is lost or drifts. Written 2026-12-20 after the full audit
(finding R-01: the local clone alone is not a reliable source of truth).

## Source of truth

- **GitHub `main` is the source of truth:**
  <https://github.com/Bilal2152/Sitpanda> (branch `main`).
- **Cloudflare deploys from GitHub `main`.** Pushing/merging to `main`
  publishes the site (build output `dist/`, see `wrangler.jsonc`).
  Nothing deploys from a local machine directly.
- The local clone at `~/workspace/sitpanda/repo` is an **old snapshot plus
  a large uncommitted working tree**. Its `HEAD` is the 2026-12-10 commit
  (`3571883`, "Update cache version to sitpanda-v6"); the current site
  exists locally only as modified + untracked files (about 150
  working-tree entries at audit time), including load-bearing untracked
  files such as `scripts/generated-assets.js` and
  `scripts/test-calculators.js`.
  - Therefore: **never** treat local `HEAD`, a tracked-files-only copy, or
    `git clean` / `git checkout .` / `git reset --hard` as safe here —
    any of those would destroy the current site locally.
  - Local `git status` noise (hundreds of modified/untracked files) is
    expected and is not, by itself, a sign of breakage.

## How changes reach GitHub (snapshot-push)

Changes made in the local working tree are pushed to GitHub `main` via a
snapshot-push mechanism (GitHub API tree/commit creation from the working
tree contents), not via a normal `git push` from this clone, because the
local history no longer matches `main`.

Known limits of snapshot-push — plan around them:

- **UTF-8 text files only.** Binary files cannot be pushed this way.
  (Existing binaries already on GitHub are untouched; new/changed
  binaries need a real git commit or the GitHub web UI.)
- **No deletions.** Removing a file locally does **not** remove it from
  GitHub. Renames leave the old path behind upstream.
- Each push is a snapshot of the listed paths, so the path manifest used
  for a push matters: a file omitted from the manifest is not updated
  upstream even if it changed locally.

### Sync record

- `~/workspace/sitpanda/repo.muse-github-snapshot-sync.json` — the
  snapshot-sync record (what was pushed, when). It lives **outside** the
  repo, next to the clone, and is not part of the site. Do not commit it.
- Per-change path manifests live alongside it as
  `~/workspace/sitpanda/*-paths.bin` (e.g. `wave4-paths.bin`,
  `rngfix-paths.bin`). They record exactly which paths each snapshot-push
  included and are the first place to check when asking "did file X
  actually reach GitHub?"

## The `ublic/` deletion limitation

- A typo'd path, `ublic/assets/js/calculators/age-calculator.js`, is
  tracked upstream (and in the local index). The `ublic/` directory does
  **not** exist in the local working tree (verified 2026-12-20:
  `git status` shows it as deleted, `D ublic/...`).
- Because snapshot-push cannot delete files, this stale file persists on
  GitHub until it is deleted through a path that supports deletions:
  a real git commit, the GitHub API delete endpoint, or the GitHub web
  UI. Do not recreate `ublic/` locally to "match" upstream.
- The same applies to any future dead-file pruning: local deletion alone
  changes nothing upstream.

## Asset version (`?v=`) bump procedure

CSS/JS assets are cache-busted with a hand-maintained query version
(`?v=31` as of 2026-12-20) repeated in about 36 places across 11 files,
plus the service-worker cache name. There is no content hashing yet
(audit R-02), so **any change to a CSS or JS file must bump the version
everywhere**, or visitors may keep stale assets (7-day cache +
service-worker cache-first).

Files containing the version:

- `src/partials/head.html`
- `src/pages/index.html`, `src/pages/404.html`, `src/pages/offline.html`
- `src/templates/blog-post.html`, `src/templates/calculator.html`,
  `src/templates/category-hub.html`, `src/templates/guides-hub.html`,
  `src/templates/legal.html`
- `scripts/build.js`
- `public/sw.js` (both the `?v=` asset URLs **and**
  `CACHE_VERSION = 'sitpanda-vNN'` on line 1 — keep the numbers equal)

Procedure:

1. Find the current version: `grep -rho '?v=[0-9]*' scripts src public | sort -u`
   (exactly one value should appear; if two appear, a previous bump was
   incomplete — fix that first).
2. Replace every occurrence of `?v=<old>` with `?v=<new>` in the files
   above, and `sitpanda-v<old>` with `sitpanda-v<new>` in `public/sw.js`.
3. Re-run the grep from step 1 and confirm only the new version remains.
4. Build and validate (below), then snapshot-push including every file
   touched by the bump.

## Build, validate, test

Requires Node ≥ 18. Dependencies (`gray-matter`, `marked`) are declared
in `package.json`; there is no committed lockfile (audit R-04), so
`npm install` resolves fresh — delete `node_modules/` and
`package-lock.json` afterwards if they were only created for a local
check, and never snapshot-push them (`dist/` and `node_modules/` are
gitignored build artifacts).

```sh
npm install        # only if node_modules/ is absent
npm run build      # node scripts/build.js  -> dist/
npm run validate   # node scripts/validate-site.js && node scripts/test-calculators.js
npm test           # node scripts/test-calculators.js (known-answer accuracy suite)
```

All three must pass before pushing. `npm test` is the accuracy gate:
every published calculator has known-answer cases and the suite must
report 0 failures. Clean up `dist/`, `node_modules/`, and
`package-lock.json` after local verification so the working tree stays a
clean snapshot source.

## Recovery: rebuilding a trustworthy local copy

If the local clone is lost, corrupted, or suspected of drifting from
what is live:

1. **Fresh-clone GitHub `main`** (the source of truth) into a new
   directory — do not clone the old local snapshot:
   `git clone https://github.com/Bilal2152/Sitpanda.git`
2. Build and test the fresh clone (`npm install`, `npm run build`,
   `npm run validate`, `npm test`). If it passes and matches the live
   site, it is a valid working copy; prefer adopting it (real git
   history, deletions and binaries work again) over resurrecting the
   snapshot working tree.
3. If comparing against the old working tree instead, diff file-by-file
   and use the manifests in `~/workspace/sitpanda/*-paths.bin` plus the
   sync record `~/workspace/sitpanda/repo.muse-github-snapshot-sync.json`
   to see which paths each snapshot-push actually delivered. Files
   changed locally but absent from every manifest never reached GitHub.
4. Remember the asymmetry when reconciling: extra files upstream
   (e.g. `ublic/...`) may be deletion-limitation residue, not missing
   local work; extra files locally may be unpublished work or junk —
   check the registry (`src/data/calculators.json`, `published` flags)
   before assuming either way.
5. After recovery, verify the live site (homepage + a few calculators +
   a legacy redirect) once Cloudflare has deployed the relevant `main`
   commit.

## Rules of thumb

- GitHub `main` > live site > local working tree > local `HEAD`, in that
  order of trust. (Live site is built from `main`, so the first two
  should always agree after a deploy finishes.)
- Never run destructive git commands (`clean`, `reset --hard`,
  `checkout .`) in the snapshot clone.
- Every CSS/JS change ships with a `?v=` bump; every push ships with
  build + validate + test green.
- Deletions and binaries need a real git/API/UI path — snapshot-push
  silently cannot do them.

## Release checklist: last-reviewed dates

`lastReviewed` (calculators.json / blog.json / legal frontmatter) drives both
the visible "Last reviewed" trust date and the sitemap `lastmod`. It must stay
honest in both directions:

- Bump `lastReviewed` to the ship date for every page whose content or
  features substantively changed in the PR (new sections, corrected figures,
  new tool features on that page).
- Never bulk-bump untouched pages, and never stagger dates artificially —
  Google discounts `lastmod` it cannot trust.
- Template-only changes (trust block, print button) do not by themselves
  require a bump; page-specific feature/content changes do.
- The accuracy suite guards minimum dates for pages changed in PR #65–#80;
  extend that guard when a later batch changes more pages.
