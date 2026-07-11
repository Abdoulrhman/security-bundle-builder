# Security System Bundle Builder

A React + TypeScript rebuild of the Figma "Frontend Test" design: a 4-step
accordion product builder with a live, synced review panel.

## Getting Started

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173`.

### Bonus: local API

A tiny Express server serves the product catalog from disk over HTTP,
as a genuine (optional) bonus on top of the required local-JSON approach.
The frontend tries this API first and transparently falls back to the
bundled JSON if it isn't running, so the app works standalone either way.

```bash
npm run dev:all   # runs the API (port 4000) and the Vite app together
# or separately:
npm run server    # API only, http://localhost:4000/api/products
npm run dev        # frontend only
```

### Tests

```bash
npm test
```

11 tests covering pricing math (including the exact totals shown in the
design) and core interaction flows (accordion navigation, variant/quantity
sync, persistence).

### Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  theme.css              Global design tokens (CSS custom properties) + base resets — the ONLY global CSS
  types/                Shared TypeScript interfaces
  data/
    products.json         Product catalog, the single source of truth
    steps.ts              Static metadata for the 4 accordion steps
    seed.ts                Initial quantities matching the design's pre-populated state
    loadProducts.ts        API-first, JSON-fallback data loader (bonus)
  context/
    SystemContext.tsx      All builder state: quantities, active variants, active step, persistence
  hooks/
    usePersistence.ts       localStorage read/write for "Save my system for later"
  utils/
    pricing.ts               Pure pricing/quantity functions, decoupled from React
    pricing.test.ts           Unit tests for the above
  components/
    Price.module.css          Shared price display styles (used by cards and review lines)
    Builder.tsx / .module.css   Composes the 4-step accordion
    Accordion/AccordionStep.tsx / .module.css
    ProductCard/                ProductCard, VariantSelector, ProductCardGrid (each with its own .module.css)
    ReviewPanel/                 ReviewPanel, ReviewLineItem (each with its own .module.css)
    QuantityStepper.tsx / .module.css   Shared stepper used by both cards and review lines
  App.tsx / App.module.css / App.test.tsx
server/
  index.mjs                Bonus Express API
```

### Component-scoped styling (CSS Modules)

Every component owns its own `*.module.css` file, co-located next to the
component itself. Vite compiles class names like `.card` into unique hashed
identifiers (e.g. `_card_a1b2c3`) at build time, so there's no possibility of
one component's styles leaking into or colliding with another's, even with
generic names like `.title` or `.body` reused across files.

Only two things are global, by design:
- `theme.css` — CSS custom properties (colors, radii, shadows, font stack)
  and base element resets, imported once in `main.tsx`. Tokens need to be
  global so every module can reference `var(--color-accent)`, etc.
- `Price.module.css` — shared price-display classes, since the exact same
  "compare-at strikethrough + active price" pattern is reused verbatim by
  both `ProductCard` and `ReviewLineItem`. This is still a *module* (scoped),
  just one imported by two components rather than one.

This is a meaningful upgrade over a single global stylesheet: in a growing
codebase, one CSS file means any two components using the same class name
(e.g. two different `.title`) silently override each other depending on
import order. CSS Modules make that structurally impossible.

## Key Design Decisions

**Per-variant quantity model.** Each product's quantities are stored in a
flat map keyed by `${productId}:${variantId}`. Selecting a color chip only
changes which variant is "active" for that card, it doesn't touch any
quantities. The stepper always reads/writes the currently active variant's
count. This is what makes "add 2 Red, switch to Blue, see 0" work correctly,
and it's covered by a test in `App.test.tsx`.

**Review panel is a projection, not separate state.** It's derived entirely
from the same quantity map via `getLineItems()`, every variant across every
product with quantity greater than zero becomes its own line, grouped by
category. There's no separate cart state to keep in sync; syncing is
automatic because both the card and the review line read/write the same
underlying value.

**Pricing logic is pure and isolated** in `utils/pricing.ts`, independent of
React, so it's directly unit-testable. It also supports optional per-quantity
price overrides, because the design's own numbers show bundle-style pricing
rather than pure unit price times quantity for at least one product (see
"Pricing assumptions" below).

**Save vs. auto-save.** Persistence writes to localStorage only when
"Save my system for later" is explicitly clicked, per the spec's wording
about clicking it and coming back later. On load, the app checks for a
saved config and restores it in full (quantities and active variants);
otherwise it falls back to the design's seeded initial state.

**Data-driven rendering.** Every product card and review line is rendered
from products.json, no per-product JSX. Adding a new product is just a new
JSON entry.

## Pricing Assumptions (worth flagging)

The screenshots I worked from show the review panel's Wyze Cam Pan v3 line
at quantity 2 priced at $47.98 (compare-at $57.98), which is not equal to
unit price ($34.98) times 2 ($69.96). Since I only had the Step 1 view (not
an inspector on the live Figma file), I treated the screenshot's totals as
ground truth and added a small per-quantity price override mechanism so the
numbers match the design exactly. This is verified in pricing.test.ts against
the design's own headline total: $187.89, compare-at $238.81, savings $50.92.
In a real handoff I'd confirm with design/PM whether this is intentional
multi-buy pricing or a design mockup inconsistency.

## What I Didn't Have Direct Access To

I worked from two mobile screenshots of Step 1 (collapsed, and one expanded
step showing the review panel) rather than the live Figma file, since the
fetch tool can't open Figma's authenticated canvas. Specifically extrapolated,
not verified against a screenshot:

- Steps 2 through 4 expanded content. I know their headers, icons, and order
  from the screenshots, but not the exact product cards Figma shows inside
  "Choose your plan," "Choose your sensors," and "Add extra protection"
  beyond what's already pre-seeded in the review panel (Motion Sensor, Sense
  Hub, MicroSD Card, Cam Unlimited plan). I added one representative product
  per step so every step is genuinely interactive, matching the pattern
  established by Step 1.
- Exact spacing and type-scale values (px-level padding, exact font sizes).
  Colors, layout proportions, and component anatomy are matched closely by
  eye from the screenshots; a real Figma inspector pass would let me nail
  exact values.
- Selected-chip styling: the spec explicitly says not to worry about this,
  so the active variant chip only gets a subtle active class with no strong
  visual treatment yet.

## Responsive Behavior

Desktop: two-column grid (builder plus sticky review panel). Below 900px,
the review panel un-stickies and stacks below the builder, matching the
mobile screenshot's stacked layout. The product card grid also reflows via
auto-fill/minmax, so it degrades gracefully at any width down to a phone.

## Known Limitations / Not Done

- Checkout is a placeholder confirmation message, per the spec.
- No automated visual regression testing. I didn't have a headless browser
  available in the environment this was built in, so verification was via
  unit and integration tests (Vitest plus Testing Library) and a clean
  production build rather than pixel-diffing screenshots. Worth a manual
  pass in a real browser before shipping.
- Product images are placeholder SVGs, not real product photography.
