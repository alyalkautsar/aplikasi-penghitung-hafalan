# AGENTS.md

## Source of truth

`prd.md` is the authoritative product spec. Do not deviate from it.

## Project

React + Vite app "Penghitung Hafalan" (Memorization Counter).

## Hard constraints from PRD

- **Pure CSS** — one `.css` file per component. No Tailwind, Bootstrap, or CSS-in-JS.
- **No inline styles** in JSX except: dynamic progress-bar width via `<div style={{ width: ... }}>`.
- **State** — only `useState` and `useEffect`. No Redux, Zustand, etc.
- **Persistence** — `localStorage` key `"hafalan-data"`, synced via `useEffect`.
- **Custom hook** — all logic in `src/hooks/useHafalan.js`.
- **Folder layout** — `src/components/`, `src/styles/`, `src/hooks/`.
- **Required components** — `App`, `StatGrid`, `FilterBar`, `AddForm`, `HafalanCard`.
- **Visual** — accent `#1D9E75` (teal green), white background, system sans-serif font, responsive.

## Setup

```sh
npm create vite@latest . -- --template react
npm install
npm run dev
```

No other dependencies are allowed unless the PRD explicitly adds them.

## Commands

| Action | Command |
|---|---|
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Preview | `npm run preview` |
