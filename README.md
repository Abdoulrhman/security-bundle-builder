# Security System Bundle Builder

**Live demo:** https://imaginative-bombolone-9a455f.netlify.app/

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








