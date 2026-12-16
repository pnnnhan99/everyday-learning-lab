# Implementation plan — UI/UX MVP

This plan changes the presentation of the existing app without replacing its learning, simulation or scientific architecture. Treat source presence and runtime acceptance separately. Current product docs are the scope authority.

| Phase | Work | Exit condition |
|---|---|---|
| UI-0 Audit | Read latest main/AGENTS/docs and installed Next.js docs; inspect tests, issue/PR history, all 23 raw files, routes, current screenshot references, packages and baseline behavior. Record VERIFIED / PARTIAL / MISSING / BLOCKED_ENV by screen. | Evidence-based gap matrix; no duplicated implementation. |
| UI-A Foundation | Semantic tokens, typography, shell, responsive navigation, theme/locale, shared patterns and system states. | All existing routes navigate, active states and skip link work, content fits mobile, common states accessible, no duplicated layout. |
| UI-B Discover & learn | Home, Explore, chemistry entry links, lesson and challenge templates, self-check. | Four initial domain journeys remain reachable; real catalog content, valid navigation and feedback in vi/en. |
| UI-C Chemistry | Periodic table, element dialog, lab bench/result, substance and reaction catalogs. | [Periodic-table acceptance](../../periodic-table/mvp-acceptance.md) passes; no scientific/data/storage regression; touch and keyboard work. |
| UI-D Simulations | Library, runner, comparison, 3D lab. | Real typed parameters/results, validation/reset, newest-five local comparisons, correct units, graceful fallback. |
| UI-E Platform polish | Profile/preferences, admin access and forms, global states, responsive/a11y/translation QA, performance and regression testing. | All critical existing behaviors preserved, no false functionality, security and quality gates met. |

Prefer small reviewable commits in dependency order; if work cannot fit one PR, separate safe pull requests with dependencies documented. Start with UI-0/A and continue B–E only with evidence and a focused diff. No direct commit to main, no automatic merge.

## Acceptance matrix (to be completed by implementer)

- **Navigation:** keyboard/mobile drawer, primary routes, history/back and active state; no dead links or duplicate H1.
- **Learning:** Discover → Learn → Experiment → Apply → Reflect, all four initial domains; existing self-check option IDs and actual explanations intact.
- **Periodic table:** exactly 118 unique elements, accurate placement incl. separate f-block, bilingual search, combined filters, clear/reset, modal focus/return, references and qualifiers, narrow-screen contextual scroll. Reuse dataset tests rather than duplicating dataset.
- **Chemistry lab:** selection via touch/keyboard and drag/drop, supported/unsupported mixtures, reviewed results, safe explanatory labels, history/favorites/undo and reset remain functional. No real-world hazardous instructions or misleading outcomes.
- **Simulation:** validate, run, reset, current outputs and explanation; save and compare at most five local runs; no fabricated charts or unsupported controls. Preserve model limitations and units.
- **3D:** existing registry/models/camera, responsive canvas, failure fallback, reduced motion, meaningful textual context.
- **Profile and admin:** local data retained and correctly described; confirmation on destructive operations; invalid/expired token doesn't grant access; mutation authorizations tested server-side; no secrets in source or logs.
- **Cross-cutting:** vi/en parity, dark/light persisted, visible focus, accessible name/contrast, no clipping/overflow at specified sizes, loading/empty/error/retry/not-found. Review media license/provenance and avoid remote runtime assets. No console/hydration errors.
- **Performance:** compare before/after bundle and critical route performance in a comparable environment. Do not load 3D or heavy images in simple lookup pages. Report evidence, avoid fabricated Lighthouse results.

## Verification

Use the versions and scripts in the actual checkout (baseline uses npm, Next.js 16.4.6, Tailwind v4). Run:
```bash
npm ci
npm run lint
npx tsc --noEmit
npm run test:run
npm run validate
npm run build
```

The TypeScript, tests and validation commands must run against the actual existing contracts. Before/after browser screenshots and manual keyboard/touch walkthroughs should cover all mapped existing routes, key failure states, vi/en and theme variants; use an existing browser test stack if available. If infrastructure, dependencies, browser or content review is blocked, explicitly record BLOCKED_ENV or BLOCKED_REVIEW with commands/errors; do not claim checks passed or invent screenshots. If new UI tests are added, test both real interactions and absence of placeholder scientific values. Update appropriate docs if behavior changes.

Keep existing `docs/product/MVP_SCOPE.md` and `docs/periodic-table/` authoritative. Future concepts are recorded in existing roadmaps, not a new release commitment.
