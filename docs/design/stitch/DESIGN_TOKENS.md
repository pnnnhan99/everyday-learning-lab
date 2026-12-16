# Design-system implementation contract

Read the original [Stitch design system](raw/everyday_learning_lab_design_system.md) for the complete supplied palette and type scales. This file resolves implementation choices; values below are proposed CSS semantic tokens, not a new runtime theme file.

## Brand and semantics

| Token intent | Light | Dark |
|---|---|---|
| Brand navy / primary | `#142B49` | `#B2C8ED` |
| On primary | `#FFFFFF` | `#0B1C30` |
| Interactive accent | `#2563EB` | `#60A5FA` |
| On accent | `#FFFFFF` | `#0F172A` |
| Background | `#F8FAFC` | `#0B1220` |
| Surface | `#FFFFFF` | `#111A2E` |
| Raised surface | `#F1F5F9` | `#182338` |
| Strong surface | `#E2E8F0` | `#22304A` |
| Text | `#0F172A` | `#F1F5F9` |
| Muted text | `#64748B` | `#94A3B8` |
| Decorative border | `#E2E8F0` | `#26354F` |
| Error | `#B91C1C` | `#FCA5A5` |

Subject accents from Stitch: Chemistry teal `#0D9488`, Physics violet `#7C3AED`, Biology green `#16A34A`, Mathematics amber `#D97706`. Use semantic background/foreground pairs from the original system; choose accessible variants for each theme and never rely on color alone. Subject accent is distinct from chemical classification and feedback colors. Reuse the distinct periodic-category mapping in `categoryStyles.ts` and validate all cells, labels and legend in both themes. Do not create conflicting colors for the same category.

Do not assume that the raw palette meets WCAG merely because the export claims it. Test actual pairs at AA (text 4.5:1 for normal text, 3:1 large text and essential components/indicators); darken/lighten text and boundaries where needed. Decorative border values are not suitable as the sole indication of interactive control boundaries. Verify all disabled/selected/focus/error states; make focus visually distinct.

## Typography and layout

- Source Sans 3 heading, Inter body, JetBrains Mono scientific metrics (Stitch preference). Verify Vietnamese glyph coverage. Use existing local or build-managed fonts and fallbacks if the new fonts cannot be bundled reliably; no runtime Google Fonts/CDN dependency. Do not assume licensing of embedded image assets.
- Represent font sizes, spacing and layout dimensions in rem equivalents (16px default root, respect browser zoom). Desktop display 2.5rem/3rem; mobile 1.75rem/2.25rem; H1 2rem/2.5rem desktop, 1.5rem/2rem mobile; H2 1.5rem/2rem; H3 1.25rem/1.75rem; body 1rem/1.5rem or 0.875rem/1.375rem; caption 0.75rem/1.125rem. Reserve 0.75rem for nonessential short captions, never primary reading.
- Spacing rhythm: 0.25, 0.5, 1, 1.5, 2, 3rem. Corners: 0.25rem small, 0.5rem controls, 0.75rem cards, 1rem panels/dialogs, full pills.
- Desktop sidebar expanded 16rem, collapsed 4.5rem; sticky header 4rem. Tablet rail/drawer based on content constraints. Mobile header 3.5rem; bottom navigation 4rem + safe-area inset, 1rem horizontal padding. Use fluid width; periodic table and 3D canvases may use a wider workspace. Bottom bar must not cover controls or focused content. Aim for 44x44 CSS px primary touch targets, including icon-only controls; dense scientific grids retain meaningful geometry with scroll/zoom/list affordances as appropriate.
- Clean layered surfaces, minimal shadow, no decorative glass effects. Avoid repeated titles, fake badges and redundant explanatory copy.
- Motion: state transition ~120ms; surfaces 240ms enter/160ms exit; avoid unnecessary animation, respect reduced motion.
- Use Lucide icons already present instead of importing the prototype icon font. Icon-only controls need localized accessible names and clear focus.

## Component migration

Centralize semantic CSS custom properties in `app/globals.css` and Tailwind v4 theme mapping. Check current Tailwind dark selector, root class and `uiStore`/ThemeToggle first; keep one effective theme state, no duplicate system-preference behavior or hydration flash. Prefer existing component primitives and installed Radix packages; build shared button, field, tag, card, tabs, dialog/confirmation, status, search/filter patterns only where reuse is demonstrated. Keep labels, keyboard bindings, field errors and ARIA in the React components. Avoid a second UI framework, inline config per page or copying the markup's CDN scripts.

Validate 320, 360, 390, 768, 1024, 1280 and 1440 CSS px, 200% text zoom, both themes and vi/en. No body-level horizontal scrolling; deliberately scroll wide tables/charts within named regions, preserve headers and keep a clear affordance. Vietnamese and longer English labels must wrap or adapt without truncating essential information.
