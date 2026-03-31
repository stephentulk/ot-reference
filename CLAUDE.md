# OT Reference — CLAUDE.md

## Purpose
A local single-page web app serving as a quick-reference tool for OT Solution Consultants. Covers:
- Purdue Model (levels 0–5)
- IEC 62443 Foundational Requirements (FR 1–7)
- OT Terminology Glossary (~20 terms)
- ServiceNow OT Product Mapping

**Audience:** Internal — OT-focused Solution Consultants at a ServiceNow partner or ServiceNow itself.

---

## Tech Stack
- **Next.js** (App Router, TypeScript) — check `package.json` for exact version
- **Tailwind CSS v4** — utility-first styling
- **shadcn/ui** — UI components (Card, Input, Badge, Tabs, Button)
- **lucide-react** — icons

## Running Locally
```bash
npm run dev       # starts at http://localhost:3000
npm run build     # type-check + production build
```

---

## Project Structure

```
app/
  layout.tsx        — root layout + metadata
  page.tsx          — main page (client component), owns search state
  globals.css       — Tailwind directives + shadcn CSS variables

components/
  SearchBar.tsx     — controlled search input, shows total result count
  PurdueModel.tsx   — renders Purdue levels 0–5 as cards
  IEC62443.tsx      — renders IEC 62443 FR 1–7 as cards
  OTGlossary.tsx    — renders glossary terms alphabetically
  SNProductMapping.tsx — renders SN OT product mappings
  ui/               — shadcn/ui generated components (do not edit manually)

lib/
  data.ts           — ALL reference data as typed TypeScript constants
  utils.ts          — shadcn cn() utility
```

---

## Adding or Editing Content

**All reference data lives in `lib/data.ts`.** Each section has its own typed interface and exported array:

| Section | Export | Interface |
|---|---|---|
| Purdue Model | `PURDUE_LEVELS` | `PurdueLevel` |
| IEC 62443 | `IEC_REQUIREMENTS` | `IECRequirement` |
| Glossary | `GLOSSARY_TERMS` | `GlossaryTerm` |
| SN mapping | `SN_MAPPINGS` | `SNMapping` |

To add a term, just push a new object into the relevant array — no component changes needed.

---

## Search Architecture
- `query` state lives in `app/page.tsx` and is passed as a prop to each section component.
- Each component has a local `matches()` function that filters across all relevant string fields.
- Result counts bubble up via `onResultCount` callbacks; the total is shown in `SearchBar`.
- There is no backend — all filtering is client-side.

---

## shadcn/ui Components Installed
- `card` — wraps each reference item
- `input` — search bar
- `badge` — category labels, level numbers, tags
- `tabs` — available but not currently used (can wire up for section jumping)
- `button` — installed as part of shadcn defaults

To add more: `npx shadcn@latest add <component-name>`

# Always use ServiceNow product names accurately — "OT Vulnerability Response" not "vulnerability scanner"

