# Everyday Learning Lab

**Learn the concept. Explore the simulation. Apply it to real life.**

Everyday Learning Lab is an interactive science-learning platform for curious learners, from children to adults. The long-term goal is to connect clear lessons, interactive 3D models, practical challenges, and short reflections so learners can explore ideas and test variables safely.

> **Status: early development.** The current application is a rule-based chemistry learning prototype. It is not a validated chemistry simulator, and its scientific content must be reviewed before being treated as authoritative. The broader learning domains are product goals, not claims that all experiences are already implemented.

## Learning areas

- **Chemistry** — elements, atoms, molecules, reactions, and chemical phenomena.
- **Physics** — forces, motion, electricity, light, and energy.
- **Biology & Biochemistry** — cells, biomolecules, living systems, and interactions.
- **Mathematics & Geometry** — measurement, graphs, geometry, and practical calculations that support scientific learning.
- **Real-world Challenges** — interdisciplinary activities grounded in everyday questions.

## Core learning loop

1. **Discover** a question or real-world phenomenon.
2. **Learn** the relevant concept with a focused explanation.
3. **Experiment** with a simulation and change its inputs.
4. **Apply** the concept to a practical situation.
5. **Reflect** with a question, prediction, or short assessment.

## Current implementation

The repository currently uses:

- Next.js App Router, React, and TypeScript.
- A discover-first home page (`/`) and Explore page that read from one shared learning catalog covering all five domains; the chemistry workspace now lives at `/lab/chemistry`.
- A generic simulation runner at `/lab/[simulationId]` that renders declared inputs, runs the typed contract, and can save the five newest runs in this browser so learners can compare inputs and numeric results side by side. Saved runs live under `ess:sim-runs:<simulationId>` and never leave the device.
- An interactive periodic table at `/chemistry/periodic-table` covering all 118 officially recognised elements, with bilingual search, category/group/period filters, keyboard navigation and sourced modal details. Its static, validated dataset is independent of the SQLite substance catalogue; see [docs/periodic-table.md](docs/periodic-table.md).
- Tailwind CSS for styling.
- Zustand for client-side state.
- dnd-kit for drag-and-drop interactions.
- Framer Motion for interface animation.
- Three.js, React Three Fiber, and Drei dependencies for future/current 3D experiences; the presence of dependencies alone does not mean a complete 3D learning journey exists.
- A repository abstraction with SQLite persistence via `better-sqlite3` for element and reaction data.

SQLite is suitable for traditional self-hosted/VPS deployments where the database file is persistent and writable. It is not automatically suitable for serverless or multi-instance deployments without a shared persistent storage strategy. See [docs/persistence.md](docs/persistence.md).

The current persistence approach is suitable only as a prototype. Local file writes and process memory are not reliable shared storage for serverless or multi-instance production deployments. See the open GitHub Issues for security, persistence, testing, scientific review, and simulation architecture work.

The project implements server-side authorization for all mutation endpoints (POST, PUT, DELETE) to protect scientific content from unauthorized modification.

## UI/UX design handoff

The Google Stitch design references and implementation contract are in [docs/design/stitch](docs/design/stitch/README.md). They are isolated from production code; the [screen map](docs/design/stitch/SCREEN_MAP.md) and [Codex implementation prompt](docs/design/stitch/CODEX_PROMPT.md) explain how to extend the existing MVP without replacing its functionality.

## Languages

The interface ships in Vietnamese (`vi`, the default) and English (`en`). The header language toggle updates the whole client-rendered UI immediately and remembers the choice in `localStorage` (`ess:locale`); the document `lang` attribute follows the active locale.

- UI copy lives in one typed dictionary, `src/i18n/dict.ts`. Adding an English key without a Vietnamese translation fails the type check.
- The four authored lessons and the greenhouse challenge have Vietnamese editions in `src/learning/examples/vi.ts`. They keep the same ids, section/application/assessment ids, quiz option ids, and correct answers as the English originals; `__tests__/learning/localization.test.ts` enforces that parity.
- Every learner-facing surface is localized: home, Explore, lessons, self-checks, challenges, the elements and reactions catalogs, the profile page, the chemistry lab bench and outcome dialog, and the 3D lab (including scene labels and fallback text). Dates in the mix history follow the active locale.
- Catalog records carry an optional Vietnamese edition (`vi` on `Element` and `Reaction`). Seed data includes reviewed Vietnamese names, descriptions, observations, explanations, assumptions, and safety guidance. `src/i18n/catalog.ts` resolves the edition for the active locale and falls back to the reviewed English text when a record has no translation, so a missing translation never blanks a field.
- Server-rendered catalog pages (`/elements`, `/reactions`) read data on the server and pass it to client views so the language toggle can re-render them; see `src/components/elements/ElementsView.tsx` and `src/components/reactions/ReactionsView.tsx`. Search matches both English and Vietnamese text.
- The SQLite schema stores the Vietnamese edition in a `vi` column. Fresh databases seed it, and `runMigration` backfills it for existing seed rows without overwriting maintainer edits; citations stay in their original language.
- Still English-only: admin forms (they cannot edit the Vietnamese edition yet). Route metadata is generated on the server for every page, but it follows the default Vietnamese content and does not switch with the client-side locale toggle; per-locale routing remains a later slice. Editing translations needs admin fields plus a review workflow.

- A Node.js version supported by the installed Next.js version.
- npm.

**Warning:** This bypass is **not secure** and should never be used in production.

```bash
git clone https://github.com/pnnnhan99/everyday-learning-lab.git
cd everyday-learning-lab
npm ci
npm run dev
```

- `API_ADMIN_KEY`: A secret key used for authorization

Clients must include this key in the `X-Admin-Key` header for all mutation requests:
```
X-Admin-Key: your-secret-key-here
```

### Endpoint Security
- **GET endpoints** (reading elements/reactions): Publicly accessible, no authorization required
- **POST/PUT/DELETE endpoints** (creating/updating/deleting elements/reactions): Requires valid admin authorization

### Useful scripts

```bash
npm run dev                 # Start the development server
npm run lint                # Run ESLint
npx tsc --noEmit            # Type-check TypeScript
npm run test:run            # Run automated tests once
npm run build               # Build the production application
npm run validate:reactions  # Validate authored reaction data
npm run validate:mutations  # Validate mutation API safeguards
npm run validate:persistence # Validate persistence behavior
npm run validate            # Run the project's validation scripts
```

## Site URL, metadata, and discoverability

Page titles and descriptions are defined per route with the Next.js Metadata API, and the web manifest and `sitemap.xml` use the same product name. Set the public origin once per deployment:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

When it is unset or invalid, canonical URLs and the sitemap fall back to the documented placeholder `https://everyday-learning-lab.example`; set the variable before publishing a deployment.

## Project structure

```text
app/                  Next.js routes, layouts, and API handlers
src/components/       UI, chemistry laboratory, periodic table, domain cards, and shared layout
src/learning/         Shared content catalog, lesson/challenge examples, and validation
src/data/             Seed and authored chemistry content, including the periodic-table dataset
src/i18n/             Vietnamese/English UI dictionaries
src/lib/              Persistence, repositories, API helpers, and domain utilities
src/services/         Application services
src/store/            Zustand state stores
src/types/            Domain types and runtime validation
docs/                 Product, architecture, persistence, and science notes
scripts/              Data and persistence validation scripts
```

See [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) for current boundaries and the intended direction, and [docs/PRODUCT_ARCHITECTURE.md](docs/PRODUCT_ARCHITECTURE.md) for the shared learning-platform architecture.

## Science, accuracy, and safety

This project is for education and software experimentation only.

- Do not use it as a substitute for a teacher, laboratory protocol, Safety Data Sheet (SDS), or professional guidance.
- Never mix household chemicals based on a simulation result. In particular, never mix bleach with vinegar, acids, ammonia, or other cleaners.
- Current reaction outcomes are authored rules, not a general-purpose chemical equation solver.
- Clearly distinguish illustrative 3D models from quantitative simulations.
- Scientific content should cite reputable sources, state assumptions and limitations, and be reviewed before it is presented as authoritative.
- If you find an inaccurate explanation or unsafe claim, open an issue with the relevant content and supporting references.

## Roadmap

1. Keep the existing chemistry prototype secure, accurate within its stated limits, and tested.
2. Establish a reusable, typed simulation contract and a client-only 3D scene foundation.
3. Build a shared lesson → simulation → application → reflection experience.
4. Deliver a first 3D learning journey in Chemistry, Physics, and Biology & Biochemistry.
5. Improve accessibility, performance, content review, and deployment readiness.
6. Expand to Mathematics & Geometry and interdisciplinary challenges through the same learning core.

Track active work in [GitHub Issues](https://github.com/pnnnhan99/everyday-learning-lab/issues). Closed issues may describe work that was planned or marked done historically; verify the current source and CI results before treating every acceptance criterion as satisfied.

## Contributing

Bug reports, scientific corrections, accessibility feedback, learning-content ideas, and code contributions are welcome.

1. Search existing issues before opening a new one.
2. Keep pull requests focused on one issue or a small, coherent change.
3. For science-related changes, include reputable references and explain assumptions.
4. Do not present unverified behavior as scientific fact.
5. Run lint, type-check, tests, relevant validation scripts, and the production build when possible.
6. Explain what changed and how it was validated in the pull request.

See [AGENTS.md](AGENTS.md) for repository-specific coding guidance.

## License

No license has been confirmed yet. Until a license is added, normal copyright restrictions apply; do not assume this code is open for reuse merely because the repository is visible.
