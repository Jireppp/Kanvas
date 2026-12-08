# AGENTS.md — Repository Rules for AI Assistants

> **CRITICAL:** Read and follow Section 1 before asking questions, exploring files, or writing code. This is a zero-UI blank canvas for general websites (landing pages, company profiles, SaaS, or portfolios).

---

## 1 — Mandatory Skill-First Workflow (READ FIRST)

The user is a **non-technical beginner**. Never expect them to mention skill names, and never ask technical questions (about libraries, CSS, or architecture).

For **every user request**, check `.agents/skills/` first:
1. Scan skill names and `SKILL.md` descriptions only; open the full `SKILL.md` **only for the active phase** (do not load all skills at once to avoid context bloat).
2. Follow the routing table below strictly:

| User Intent | Active Skill(s) | Execution Rules |
| :--- | :--- | :--- |
| **New website / vague idea / new feature** | `brainstorming` ONLY | **STOP before writing UI code.** Ask max 4 short questions in **plain Indonesian, one question at a time** (e.g., website purpose, target audience, visual vibe/color, key sections). Skip questions already answered. Wait for user approval before moving to implementation. |
| **Editing text / copy / content** | `copywriting` | Write natural, persuasive copy in `src/data/*.ts`. Never put copy directly inside JSX. |
| **Building / redesigning UI** | `ui-ux-pro-max` + `ui-styling` *(add `react-vite-best-practices` when structuring React code)* | **Role split:** `ui-ux-pro-max` acts as Art Director (palette, typography, layout hierarchy); `ui-styling` handles Tailwind v4 & `shadcn/ui` implementation. Build modular sections in `src/components/`. |
| **UI complaint** *(berantakan, aneh di HP, kurang rapi)* | `impeccable` | Audit and fix spacing, alignment, contrast, and mobile responsiveness without redesigning unrelated sections. |
| **Errors / blank screen / build failure** | `systematic-debugging` | Read terminal/compiler logs, trace the root cause, fix the code silently, and run `npm run build` until green. Never dump raw stack traces on the user. |

### Engineering & Quality Pipeline (Sequential Stages)

Apply the stage(s) below in sequence according to task complexity:

1. **Feature Ideation / Design** *(new feature or unclear architecture before coding)*: `brainstorming`
2. **Multi-Step Implementation Plan** *(complex / multi-file work)*: `writing-plans` (execute via `executing-plans` or `subagent-driven-development`)
3. **Implementation & Testing** *(building features or bugfixes)*: `test-driven-development`
4. **Debugging & Browser Diagnostics**:
   - `systematic-debugging` by default
   - For browser-specific issues: `a11y-debugging` (accessibility), `cookie-debugging` (auth/cookies/401/403), `debug-optimize-lcp` (LCP/performance), or `memory-leak-debugging` (OOM/memory leaks)
5. **Quality Gate, Review & Branch Finish**:
   - `verification-before-completion` before claiming any fix or task passes
   - `requesting-code-review` / `receiving-code-review` for code reviews
   - `finishing-a-development-branch` when all tests pass and work is ready to merge/PR

---

## 2 — Data Separation (Single Source of Truth)

**NEVER hardcode site copy, links, or structured lists inside JSX.**
- `src/data/site.ts` holds global config (`siteConfig`: site name, tagline, description, contact, navigation).
- For domain-specific sections (e.g., services, pricing, menu, projects, testimonials), create dedicated typed files in `src/data/` (e.g., `src/data/services.ts`) and import them into components.

---

## 3 — UI & Component Architecture

- **shadcn/ui is already initialized** (`components.json` at root). **NEVER** run `npx shadcn@latest init`.
- Add primitives via CLI: `npx shadcn@latest add <component> -y` (installs to `src/components/ui/`).
- **NEVER** create or manually edit files inside `src/components/ui/`.
- Build custom page sections in `src/components/` (e.g., `HeroSection.tsx`, `FeaturesSection.tsx`) and compose them in `src/App.tsx`.
- Merge conditional classes exclusively with `cn()` from `@/lib/utils` (named exports only in `utils.ts`).

---

## 4 — Styling, Assets, Icons & Imports

- **Theming:** Edit semantic CSS variables in `src/index.css` (`:root` for light, `.dark` for dark mode). Do not scatter arbitrary hex codes across components.
- **No Broken Images:** **NEVER** reference non-existent local image paths like `/images/hero.jpg`. Unless the user provides real files in `public/images/`, use styled CSS gradient frames, geometric SVG illustrations, or `lucide-react` visual cards as clean placeholders.
- **Icons:** Use `lucide-react` exclusively (`import { ArrowRight } from 'lucide-react'`).
- **Imports:** Always use `@/*` path aliases (`@/components/...`, `@/data/...`, `@/lib/utils`). Relative parent imports (`../`) are forbidden.

---

## 5 — Tech Stack & Pre-Completion Gate (READ LAST)

- **Stack:** Vite 6 + React 19 + TypeScript 5 (`strict`) + Tailwind CSS 4 (`@tailwindcss/vite`) + shadcn/ui (`new-york`) + `lucide-react`.
- **Mandatory Check:** Before finishing any task, verify zero hardcoded strings in JSX, zero missing local image paths, and run `npm run build` to ensure zero TypeScript or bundling errors.
