# Arctic — AI Data Automation Platform

A premium, production-grade SaaS landing page built for **Frontend Battle**.

> Engineering-first: dynamic pricing, a responsive Bento⇄Accordion feature
> showcase, accessible semantic HTML, and a self-hosted, zero-external-request
> font + icon pipeline.

## Stack

- **React 18 + TypeScript + Vite 6**
- **Tailwind CSS v4** (CSS-first design tokens)
- Self-hosted **Inter** + **JetBrains Mono** (variable fonts)
- Provided SVG assets only — no external icon packs
- Motion via **CSS + WAAPI** (no Framer Motion)

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Project structure

See [`plan.md`](./plan.md) → _Architecture Decisions_ for the full breakdown.
Key entry points:

- `src/data/pricing.ts` — the pricing matrix (single source of truth)
- `src/lib/pricing.ts` — pure pricing engine (`computePrice`, `formatAmount`)
- `src/data/features.ts` — shared dataset for Bento Grid + Accordion
- `src/styles/global.css` — brand palette → design tokens
- `src/components/ui/Icon.tsx` — typed registry of the provided SVGs

## Brand palette

| Token            | Hex       | Usage                       |
|------------------|-----------|-----------------------------|
| `arctic-powder`  | `#F1F6F4` | Page background             |
| `mystic-mint`    | `#D9E8E2` | Surfaces, borders           |
| `deep-saffron`   | `#FF9932` | Primary accent / CTA        |
| `oceanic-noir`   | `#172B36` | Text, pricing band          |
