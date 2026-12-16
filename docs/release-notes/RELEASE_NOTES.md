# Release Notes

| Version | Release Date | Key Changes |
|---------|--------------|-------------|
| 1.0.4 | 2026-12-16 | **editor:** make Button icon size a 44px touch target (A11Y-05) (dafda47), closes #17 |
| 1.0.3 | 2026-12-16 | **editor:** add shipped-CSS fallback for inserter and focus ring (24122d5) |
| 1.0.2 | 2026-12-15 | **editor:** widen inserter hit area and add surface focus ring (bd50f6d) |
| 1.0.1 | 2026-12-15 | record npm dev-flag metadata in lockfile (4da1991) |
| 1.0.0 | 2026-11-15 | See CHANGELOG for details. |
| 0.4.0 | 2026-11-14 | See CHANGELOG for details. |
| 0.3.0 | 2026-11-14 | See CHANGELOG for details. |
| 0.2.19 | 2026-11-14 | fail loudly when NPM_TOKEN is missing (5443e14) |
| 0.2.18 | 2026-01-21 | fix ESLint 9 dependency conflicts and migrate to flat config (1155a25) |
| 0.2.17 | 2025-12-09 | add release notes for image upload feature (1ee591d) |
| 0.2.16 | 2025-12-09 | update release notes for v0.2.15 (d38ccad) |
| 0.2.15 | 2025-12-05 | separate changelog and release notes structure (4e17325) |
| 0.2.14 | 2025-12-05 | configure release notes to generate in docs/release-notes folder (4767b8c) |














## 1.0.4 – 🐛 Bug Fixes

Released on **2026-12-16**.

- **editor:** make Button icon size a 44px touch target (A11Y-05) (dafda47), closes #17

## 1.0.3 – 🐛 Bug Fixes

Released on **2026-12-16**.

- **editor:** add shipped-CSS fallback for inserter and focus ring (24122d5)

## 1.0.2 – 🐛 Bug Fixes

Released on **2026-12-15**.

- **editor:** widen inserter hit area and add surface focus ring (bd50f6d)

## 1.0.1 – 🧹 Chores

Released on **2026-12-15**.

- record npm dev-flag metadata in lockfile (4da1991)
- **editor:** make bubble toolbar targets meet touch minimums (40329cc), closes #17
- **editor:** remove classic toolbar and make modern contextual UI canonical (2c57dfa)
- **m5:** freeze v1.0.0 public API contract, scale guard, and SSR guide (66b759e)
- **cli,deps:** sync CLI --version, move @sentry/react to devDeps, clean M5 docs (30b3d90)
- **codemod,editor:** ship codemod binary, fix AST edge cases and eslint errors (b078017)
- **codemod:** add optional typescript@^5 peerDep, runtime guard, and ESM subprocess test (b8f67e7)
- **website:** sync example site version badges with ZETTLY_EDITOR_VERSION (0d5371e)
- update README.md, example/src/app.tsx, example/vite.config.ts +13 more (7649092)
- **website:** text-only branding, page height reduction, and layout consolidation (2b4a336)
- **m4:** headless document validator, ast codec, and analytics engine (4086baa)
- **m4:** react editor json interop and comprehensive documentation (31fbfc7)
- **m4:** standalone headless cli binary and multi-entry distribution (c50a81e)
- **m4:** structured document schema types and declarative block descriptors (5fdfd53)
- **website:** professional compact interactive developer website revamp (0542623)
- **security,ci:** harden publish trigger, add PR CI, and remediate dev dependencies (c44d83e)
- **ci:** build library before running CLI tests (e96345a)
- **security:** sanitize prototype pollution keys in document attributes (4c2afe6)
- **website:** align quickstart snippet and API props table with ZettlyEditorProps (ee35f27)
- **m2:** implement medium-like clean writing experience and preset architecture (52976fe)

## 1.0.0

Released on **2026-11-15**.

- See CHANGELOG for details.

## 0.4.0

Released on **2026-11-14**.

- See CHANGELOG for details.

## 0.3.0

Released on **2026-11-14**.

- See CHANGELOG for details.

## 0.2.19 – 👷 Continuous Integration

Released on **2026-11-14**.

- fail loudly when NPM_TOKEN is missing (5443e14)
- publish with npm trusted publishing (OIDC), no token (a4d4bb4)
- add example:deploy script (40bb82d)
- cleanup post release (ef0632b)
- **governance:** add commitAll to versionrc to include release notes in release commit (828626f)
- **governance:** integrate M0 release lifecycle hook, fix contributing docs, and add AGENTS.md (734e082)
- **m1:** upgrade TipTap 3.34.0, resolve CVEs, add security regression tests, and fix packaging (376de5d)

## 0.2.18 – 🧹 Chores

Released on **2026-01-21**.

- fix ESLint 9 dependency conflicts and migrate to flat config (1155a25)
- resolve conflicts in package.json and package-lock.json and integrate remote changes (7473017)
- update documentation 0.2.17 (fa2fc68)
- update package-lock.json after npm update (46005a6)
- upgrade dependencies to React 19, Tiptap 3, and Tailwind CSS 4 (828889f)
- update integration tutorial for React 19, Tiptap 3, and Tailwind 4 (340651b)
- improve debug toggle visibility and add debug badge (13d25f4)

## 0.2.17 – 📝 Documentation

Released on **2025-12-09**.

- add release notes for image upload feature (1ee591d)
- add vitest jsdom dom shims (3c3a3f9)

## 0.2.16 – 📝 Documentation

Released on **2025-12-09**.

- update release notes for v0.2.15 (d38ccad)
- **image-upload:** add image upload, paste, and drag-drop support with toolbar integration (e311a6e)

## 0.2.15 – 🧹 Chores

Released on **2025-12-05**.

- separate changelog and release notes structure (4e17325)
- add initial product requirements document (166373d)

## 0.2.14 – 🏗️ Build System

Released on **2025-12-05**.

- configure release notes to generate in docs/release-notes folder (4767b8c)
- update gitignore for netlify (b1c6668)
