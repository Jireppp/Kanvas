# Portfolio Boilerplate Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Initialize a production-ready, zero-UI Vite + React + TypeScript + Tailwind CSS + shadcn/ui blank-canvas boilerplate.

**Architecture:** Vite scaffolds the project; Tailwind is wired via `@tailwindcss/vite`; shadcn/ui core deps are installed manually (no components added yet); `components.json` registers the alias/path config; all source files are created to spec; build must pass clean.

**Tech Stack:** Node 18+, Vite 6, React 19, TypeScript 5 (strict), Tailwind CSS 4, shadcn/ui (clsx, tailwind-merge, class-variance-authority, lucide-react)

**Spec:** This file is its own spec (derived from the user request in conversation 416e45d4-b9d6-4290-aa35-702810383d97).

## Global Constraints

- Workspace root: `c:\Users\penap\Documents\Project_Fik\Kanvas`
- No UI components, no demo content, no placeholder text in JSX
- `src/components/ui/` must remain empty (only `.gitkeep`)
- `npm run build` must exit 0 with no TS or bundler errors
- All internal imports use `@/*` aliases

## Review Focus

- Path alias `@/*` must resolve in both Vite runtime and `tsc` — covered by Task 3
- `components.json` must reference existing CSS file path — covered by Task 4
- `src/data/site.ts` must export valid TypeScript interfaces compiling under strict mode — covered by Task 5
- `index.css` Tailwind + CSS vars must not cause PostCSS errors — covered by Task 2
- Build must pass before handoff — covered by Task 7

---

### Task 1: Scaffold Vite project

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `index.html`, `src/main.tsx`, `src/vite-env.d.ts`

**Interfaces:**
- Produces: a compilable Vite + React + TS project (no Tailwind yet)

- [ ] **Step 1:** Run `npm create vite@latest . -- --template react-ts` in the workspace root (accept overwrite prompt if any)
- [ ] **Step 2:** Verify `package.json` exists and has `react`, `react-dom`, `typescript`, `vite` entries
- [ ] **Step 3:** Run `npm install` to install base deps

---

### Task 2: Install & configure Tailwind CSS v4

**Files:**
- Modify: `vite.config.ts` (add `@tailwindcss/vite` plugin)
- Modify: `src/index.css` (replace with Tailwind + shadcn/ui CSS vars)

**Interfaces:**
- Consumes: `vite.config.ts` from Task 1
- Produces: Tailwind processing active; semantic CSS variables for theming defined

- [ ] **Step 1:** Install `@tailwindcss/vite tailwindcss` as devDependencies
- [ ] **Step 2:** Rewrite `vite.config.ts` to import and register `@tailwindcss/vite` plugin
- [ ] **Step 3:** Rewrite `src/index.css` with `@import "tailwindcss"` and full shadcn/ui `:root`/`.dark` CSS variable block

---

### Task 3: Configure `@/*` path aliases

**Files:**
- Modify: `vite.config.ts` (add `resolve.alias`)
- Modify: `tsconfig.json` (add `paths`)
- Modify: `tsconfig.app.json` (add `paths`, ensure `baseUrl`)

**Interfaces:**
- Produces: `@/foo` resolves to `./src/foo` in both Vite and `tsc`

- [ ] **Step 1:** Add `resolve.alias` to `vite.config.ts` mapping `@` → `path.resolve(__dirname, 'src')`; also install `@types/node` as devDependency
- [ ] **Step 2:** Add `"baseUrl": "."` and `"paths": { "@/*": ["./src/*"] }` to `tsconfig.json` `compilerOptions`
- [ ] **Step 3:** Add `"baseUrl": "."` and `"paths": { "@/*": ["./src/*"] }` to `tsconfig.app.json` `compilerOptions`

---

### Task 4: Install shadcn/ui core deps & generate `components.json`

**Files:**
- Create: `components.json`
- Modify: `package.json` (new deps: `clsx`, `tailwind-merge`, `class-variance-authority`, `lucide-react`)

**Interfaces:**
- Produces: shadcn/ui CLI-compatible `components.json`; core runtime deps available

- [ ] **Step 1:** Install `clsx tailwind-merge class-variance-authority lucide-react` as production dependencies
- [ ] **Step 2:** Write `components.json` at root with correct schema, style `new-york`, aliases `@/components`, `@/lib/utils`, `@/components/ui`, and `tailwind.css` pointing to `src/index.css`

---

### Task 5: Create folder structure & source files

**Files:**
- Create: `src/components/.gitkeep`
- Create: `src/components/ui/.gitkeep`
- Create: `src/lib/utils.ts`
- Create: `src/data/site.ts`
- Modify: `src/App.tsx` (replace Vite demo with blank canvas)
- Delete: `src/App.css` (Vite demo artifact)
- Modify: `index.html` (clean title + meta description)
- Create: `public/images/.gitkeep`

**Interfaces:**
- Consumes: `clsx`, `tailwind-merge` from Task 4
- Produces: compilable `cn()` util; typed empty data layer; blank `<main>` app

- [ ] **Step 1:** Create `src/components/.gitkeep` and `src/components/ui/.gitkeep`
- [ ] **Step 2:** Write `src/lib/utils.ts` with `cn(...inputs: ClassValue[])` using `clsx` + `tailwind-merge`
- [ ] **Step 3:** Write `src/data/site.ts` with empty interfaces and blank default objects for `siteConfig`, `socials`, `projects`
- [ ] **Step 4:** Rewrite `src/App.tsx` — import `siteConfig` from `@/data/site`, render `<main></main>` with start comment
- [ ] **Step 5:** Delete `src/App.css`; update `src/main.tsx` to remove App.css import if present
- [ ] **Step 6:** Rewrite `index.html` with clean title and meta description
- [ ] **Step 7:** Create `public/images/.gitkeep`

---

### Task 6: Create AGENTS.md & README.md

**Files:**
- Create: `AGENTS.md`
- Create: `README.md`

**Interfaces:**
- Produces: AI handoff context; human setup guide

- [ ] **Step 1:** Write `AGENTS.md` with shadcn/ui usage rules, data separation rule, component architecture, theming, icons/imports instructions
- [ ] **Step 2:** Write `README.md` with setup commands, shadcn note, and Deploy with Vercel badge

---

### Task 7: Verify clean build

**Files:** none created/modified

- [ ] **Step 1:** Run `npm run build`
- [ ] **Step 2:** Confirm exit code 0 and no TypeScript/Vite errors in output
