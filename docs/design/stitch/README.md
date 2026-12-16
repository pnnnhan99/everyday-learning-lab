# Everyday Learning Lab — Stitch UI/UX handoff

This is a **design-reference import**, not a production UI implementation or a scientific review. It records the owner's Google Stitch export and the integration contract for the existing application.

- Source archive: `stitch_everyday_learning_lab_ux_system.zip`
- ZIP SHA-256: `58bdd21121e2425192355e259d22af6e515ff8b6a6ecd9a9a5beeb5019ba5e2a`
- Source audit baseline: main commit `bb8c85ad41c365a8f633fe772585d5edf745ef9e` (Next.js 16.4.6 at that revision).
- Imported: 23 HTML prototypes (19 desktop, 4 mobile), one Markdown design system. Combined prototypes cover some numbered screens in one file.
- No separate screenshots, component sticker sheets, Figma/source design files, or English-only/dark-only full-screen sets were included. The supplied design system defines dark tokens and English direction; these must be verified in implementation.
- The source files are preserved byte-for-byte in [raw/](raw/); [MANIFEST.sha256](MANIFEST.sha256) records the individual hashes.

## Start here

1. Read [SCREEN_MAP.md](SCREEN_MAP.md) for every file, its route/component target, and what is already implemented.
2. Read [DESIGN_TOKENS.md](DESIGN_TOKENS.md) and the [original Stitch design system](raw/everyday_learning_lab_design_system.md).
3. Read [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) for incremental implementation and acceptance gates.
4. Use [CODEX_PROMPT.md](CODEX_PROMPT.md) after the handoff PR has been reviewed and merged.

## Precedence

1. Scientific data, types, reviewed content, security contracts, and verified behavior in current source and tests.
2. [MVP scope](../../product/MVP_SCOPE.md), [feature roadmap](../../product/FEATURE_ROADMAP.md), and [periodic-table specification](../../periodic-table/product-specification.md).
3. This handoff (explicit mappings, UI decisions and gates).
4. Raw Stitch visuals, layout, illustrative sample data, and copy.

When they conflict, preserve functionality and scientific correctness; log a design deviation rather than silently copying the mockup.

## Reference isolation and limitations

The exports are standalone HTML with Tailwind CDN, external font/icon/image references, inline scripts, embedded images and illustrative values. Do not execute them as production code, put them in `public/`, embed them in the app, import their scripts, hotlink assets, or use their mock records as facts. Inspect their source as design reference. Check media origin, license and availability before adapting; replace unverified assets with suitable original or licensed assets. No raw assets are imported by the application. The Tailwind v4 source exclusion in `app/globals.css` prevents prototype markup from generating application CSS.

The original design-system document refers to `components/` sticker sheets, but the archive has none. Build shared components using existing React/Radix primitives and accessible patterns rather than assuming those sheets exist. The export also uses inconsistent per-screen configurations and static examples, so normalize tokens and behaviors centrally. No production render, accessibility audit, or runtime test result is implied by this import.

A subject hub, lesson progress, recently viewed lesson activity, charts or data-export controls appearing in mockups are not proof that those capabilities exist. Map supported flows or defer the extras; never display fabricated progress or scientific measurements. The future concepts file is intentionally outside the release scope.
