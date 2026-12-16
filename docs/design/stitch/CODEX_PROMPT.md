# Codex prompt — implement the Everyday Learning Lab Stitch UI/UX MVP

You are the senior frontend/product engineer for `pnnnhan99/everyday-learning-lab`.

Start from the latest main after the owner has merged the Stitch handoff PR. Verify the head, root AGENTS.md, related instructions, existing Issues/PRs, the actual package manager and installed Next.js docs before touching application code. Read:

- `docs/design/stitch/README.md`
- `docs/design/stitch/SCREEN_MAP.md`
- `docs/design/stitch/DESIGN_TOKENS.md`
- `docs/design/stitch/IMPLEMENTATION_PLAN.md`
- `docs/design/stitch/raw/everyday_learning_lab_design_system.md` and all 23 screen HTML exports referenced in SCREEN_MAP
- `docs/product/MVP_SCOPE.md`, `docs/product/FEATURE_ROADMAP.md`, `docs/periodic-table/README.md`, `docs/periodic-table/mvp-acceptance.md`, `docs/implementation/AI_CODING_GUIDELINES.md` and relevant architecture/auth/persistence/simulation docs.

## Objective

Implement the Stitch visual language and full MVP user journeys through incremental improvements to the existing application. Preserve actual Next.js, React, TypeScript, Tailwind v4, Zustand, Radix, Lucide, dnd-kit, Three.js/R3F, domain contracts, SQLite repositories and tests unless a verified defect demands an explicitly justified change. Reuse existing modules and installed open-source primitives first. Don't replace working code, add a second framework or execute/copy prototype scripts. The HTML files are design references only.

## Execution sequence

1. **Audit UI-0.** Inventory every mapped screen, current implementation, dependencies and baseline test/browser evidence. Classify VERIFIED, PARTIAL, MISSING, BLOCKED_ENV, BLOCKED_REVIEW. Determine the smallest safe changes. Check baseline commands and routes; do not assume the source audit means the running UI is accepted.
2. **UI-A.** Install no needless packages. Consolidate semantic tokens, type and spacing, theme/locale hydration and accessible primitives. Upgrade shared AppShell/Sidebar/Header, responsive bottom navigation and drawer; keep current URLs, skip link and meaningful focus.
3. **UI-B.** Restyle Home and Explore, integrate Chemistry discovery from the existing catalog, lessons, challenges and self-check. Use source-driven data; link the five-stage learning loop. Do not invent progress or make extra hub routes just to reproduce examples.
4. **UI-C.** Prioritize `/chemistry/periodic-table`, actual 118-element data, bilingual search and filters, meaningful 18-column layout/f-block, keyboard navigation, scientific source/qualifier details and responsive modal/sheet. Preserve distinctions from `/elements` (substances). Apply design to lab, result, substances and reactions without changing reviewed scientific behavior. Address touch, keyboard, error, no-match, undo/favorites/history and safety.
5. **UI-D.** Restyle simulation library, runner, local comparison, and 3D lab. Keep typed inputs, units, validation, real output, newest-five runs, reset/error/fallback. If a requested visualization cannot be derived from real model output, omit it or document the gap.
6. **UI-E.** Finish profile/local preferences/history, restricted admin checking/locked/authorized states and forms, global loading/error/empty/404/offline-when-detected/confirmation states. Improve bilingual coverage without changing role model or enabling unsupported workflows. Run responsive, accessibility, performance, and scientific/safety regression checks.

## Required constraints

- Use Vietnamese by default and complete English parity using the current typed dictionaries and localized catalog. Preserve scientific names, formulas, units, real sources and assumptions. Do not introduce unsupported facts from sample content.
- Light and dark themes, mobile-first responsive layout, keyboard/focus and reduced motion; no decorative filler, hard-coded counts, inert controls, broken nav, or browser-level horizontal overflow. Validate 320/360/390/768/1024/1280/1440 widths. Preserve scientific table geometry with an accessible contained scroll region. Follow the design system unless a documented accessibility/scientific/technical reason requires deviation.
- Do not load Tailwind CDN, prototype scripts, hotlinked images, custom icon font or embed prototype pages in production. Review asset origins/rights and optimize genuine assets; use accessible fallbacks.
- No AI tutor, classroom, cloud accounts, paid features, flashcards, periodic trends/temperature explorer or advanced periodic comparison in this MVP solely because they appear in designs. Do not expand backend, rewrite database schema, modify auth, alter domain data or scientific calculations for visual similarity.
- Maintain current server-side authorization, validation, local-only user data, default guest flow and metadata. Keep maintainer tokens out of logs and never expose secrets.
- Use tests for existing modules, add targeted regression checks and run `npm run lint`, `npx tsc --noEmit`, `npm run test:run`, `npm run validate`, `npm run build` after installing locked dependencies. Capture browser evidence at desktop/mobile, vi/en, light/dark and key failure states. Report exact blockers rather than false passes.

## Deliverables

Make actual working code changes, not merely screen copies or placeholders. Update the gap/acceptance matrix with observed evidence for every screen. Document deviations and deferred features, tests, scientific review gaps, screenshots, performance comparison and remaining risks. Keep commits in English and scope each reviewable slice. Create PR(s) from dedicated branches to main; include summary, screenshots, test commands/outcomes and blockers. Do not directly push to main, merge, or auto-merge; owner reviews manually. If a material product decision blocks safe implementation, ask the owner with proposed alternatives.

Begin with the verified audit and implement UI-A through UI-E in dependency order, skipping work already accepted or deferring blockers with evidence. Stop when the MVP acceptance gates are met or explicitly report remaining blockers; never claim a feature implemented solely because a visual matches.
