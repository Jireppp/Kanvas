---
name: react-vite-best-practices
description: Use when writing, reviewing, or refactoring React code in a Vite single-page app (no SSR, no React Server Components) — component structure, bundle size and code splitting, data fetching, re-render cost, rendering, and JS hot paths.
license: MIT
metadata:
  author: vercel (pruned for Vite)
  version: "2.0.0-vite"
  upstream: "vercel-labs/agent-skills@5a37a6329fbad3666c3207392a6a7c0110e92efb"
---

# React + Vite Best Practices

Performance rules for React 19 in a Vite client-rendered app. 56 rules across 7 categories, ordered by impact.

Derived from Vercel Engineering's `react-best-practices` (MIT), pruned to what actually runs in a Vite SPA: all Server Component, server-side, and hydration rules were removed, and the bundle rules were rewritten around `React.lazy`, `import()`, and Vite's own tooling instead of `next/dynamic` and `next.config`.

## When to Apply

- Writing or reviewing React components in `src/`
- Code-splitting, bundle size, or slow `vite dev` / `vite build`
- Data fetching, caching, and request deduplication on the client
- Re-render problems, jank, or laggy inputs
- Long lists, SVG-heavy UI, animation smoothness

## Out of Scope

This skill has **no** guidance for server rendering, React Server Components, Server Actions, `after()`, or hydration mismatches. If the project adds SSR (`vite-ssr`, TanStack Start, Next.js), reinstall the upstream skill instead of stretching these rules.

## Rule Categories by Priority

| Priority | Category | Impact | Prefix | Rules |
|----------|----------|--------|--------|-------|
| 1 | Eliminating Waterfalls | CRITICAL | `async-` | 4 |
| 2 | Bundle Size Optimization | CRITICAL | `bundle-` | 6 |
| 3 | Client-Side Data Fetching | MEDIUM-HIGH | `client-` | 4 |
| 4 | Re-render Optimization | MEDIUM | `rerender-` | 15 |
| 5 | Rendering Performance | MEDIUM | `rendering-` | 9 |
| 6 | JavaScript Performance | LOW-MEDIUM | `js-` | 14 |
| 7 | Advanced Patterns | LOW | `advanced-` | 4 |

## Quick Reference

### 1. Eliminating Waterfalls (CRITICAL)

- `async-cheap-condition-before-await` - Check Cheap Conditions Before Async Flags
- `async-defer-await` - Defer Await Until Needed
- `async-dependencies` - Dependency-Based Parallelization
- `async-parallel` - Promise.all() for Independent Operations

### 2. Bundle Size Optimization (CRITICAL)

- `bundle-analyzable-paths` - Prefer Statically Analyzable Paths
- `bundle-barrel-imports` - Avoid Barrel Imports Where They Actually Cost You
- `bundle-conditional` - Conditional Module Loading
- `bundle-defer-third-party` - Defer Non-Critical Third-Party Libraries
- `bundle-dynamic-imports` - Lazy-Load Heavy Components
- `bundle-preload` - Preload Based on User Intent

### 3. Client-Side Data Fetching (MEDIUM-HIGH)

- `client-event-listeners` - Deduplicate Global Event Listeners
- `client-localstorage-schema` - Version and Minimize localStorage Data
- `client-passive-event-listeners` - Use Passive Event Listeners for Scrolling Performance
- `client-swr-dedup` - Use SWR for Automatic Deduplication

### 4. Re-render Optimization (MEDIUM)

- `rerender-defer-reads` - Defer State Reads to Usage Point
- `rerender-dependencies` - Narrow Effect Dependencies
- `rerender-derived-state` - Subscribe to Derived State
- `rerender-derived-state-no-effect` - Calculate Derived State During Rendering
- `rerender-functional-setstate` - Use Functional setState Updates
- `rerender-lazy-state-init` - Use Lazy State Initialization
- `rerender-memo` - Extract to Memoized Components
- `rerender-memo-with-default-value` - Extract Default Non-primitive Parameter Value to a Constant
- `rerender-move-effect-to-event` - Put Interaction Logic in Event Handlers
- `rerender-no-inline-components` - Don't Define Components Inside Components
- `rerender-simple-expression-in-memo` - Don't Wrap Simple Primitive Expressions in useMemo
- `rerender-split-combined-hooks` - Split Combined Hook Computations
- `rerender-transitions` - Use Transitions for Non-Urgent Updates
- `rerender-use-deferred-value` - Use useDeferredValue for Expensive Derived Renders
- `rerender-use-ref-transient-values` - Use useRef for Transient Values

### 5. Rendering Performance (MEDIUM)

- `rendering-activity` - Use Activity Component for Show/Hide
- `rendering-animate-svg-wrapper` - Animate SVG Wrapper Instead of SVG Element
- `rendering-conditional-render` - Use Explicit Conditional Rendering
- `rendering-content-visibility` - CSS content-visibility for Long Lists
- `rendering-hoist-jsx` - Hoist Static JSX Elements
- `rendering-resource-hints` - Use React DOM Resource Hints
- `rendering-script-defer-async` - Use defer or async on Script Tags
- `rendering-svg-precision` - Optimize SVG Precision
- `rendering-usetransition-loading` - Use useTransition Over Manual Loading States

### 6. JavaScript Performance (LOW-MEDIUM)

- `js-batch-dom-css` - Avoid Layout Thrashing
- `js-cache-function-results` - Cache Repeated Function Calls
- `js-cache-property-access` - Cache Property Access in Loops
- `js-cache-storage` - Cache Storage API Calls
- `js-combine-iterations` - Combine Multiple Array Iterations
- `js-early-exit` - Early Return from Functions
- `js-flatmap-filter` - Use flatMap to Map and Filter in One Pass
- `js-hoist-regexp` - Hoist RegExp Creation
- `js-index-maps` - Build Index Maps for Repeated Lookups
- `js-length-check-first` - Early Length Check for Array Comparisons
- `js-min-max-loop` - Use Loop for Min/Max Instead of Sort
- `js-request-idle-callback` - Defer Non-Critical Work with requestIdleCallback
- `js-set-map-lookups` - Use Set/Map for O(1) Lookups
- `js-tosorted-immutable` - Use toSorted() Instead of sort() for Immutability

### 7. Advanced Patterns (LOW)

- `advanced-effect-event-deps` - Do Not Put Effect Events in Dependency Arrays
- `advanced-event-handler-refs` - Store Event Handlers in Refs
- `advanced-init-once` - Initialize App Once, Not Per Mount
- `advanced-use-latest` - useEffectEvent for Stable Callback Refs

## How to Use

1. Identify the category from the symptom (slow first paint → bundle; laggy input → re-render; janky scroll → rendering).
2. Read only the rule files you need — `rules/<prefix>-<name>.md`.
3. Each rule has: why it matters, an incorrect example, a correct example, and Vite-specific caveats.

Do not read all 56 files. Start from the category table and drill into one or two rules.

## Differences From Upstream

| Upstream | Here |
|---|---|
| `next/dynamic` + `{ ssr: false }` | `React.lazy` + `Suspense` |
| `optimizePackageImports` | `optimizeDeps.include` / subpath imports |
| `next/script` strategies | `defer` / `async` on `index.html` tags |
| 10 `server-*` rules (RSC, Server Actions, `after()`) | removed |
| 2 hydration rules | removed |
| `async-api-routes`, `async-suspense-boundaries` (RSC streaming) | removed |

## Full Compiled Document

All 56 rules expanded in one file: `FULL-GUIDE.md`.
