---
title: Lazy-Load Heavy Components
impact: CRITICAL
impactDescription: directly affects TTI and LCP
tags: bundle, dynamic-import, code-splitting, react-lazy, suspense, vite
---

## Lazy-Load Heavy Components

Use `React.lazy` + `Suspense` to load large components only when they render. Vite emits a separate chunk per dynamic `import()` with no extra config.

**Incorrect (Monaco lands in the entry chunk, ~300KB):**

```tsx
import { MonacoEditor } from './monaco-editor'

function CodePanel({ code }: { code: string }) {
  return <MonacoEditor value={code} />
}
```

**Correct (Monaco becomes its own chunk, fetched on demand):**

```tsx
import { lazy, Suspense } from 'react'

const MonacoEditor = lazy(() =>
  import('./monaco-editor').then(m => ({ default: m.MonacoEditor }))
)

function CodePanel({ code }: { code: string }) {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      <MonacoEditor value={code} />
    </Suspense>
  )
}
```

**Details that bite in Vite:**

- `lazy` requires a module with a **default** export. For named exports, remap as above (`{ default: m.X }`) or add `export default MonacoEditor` to the module.
- The `Suspense` boundary must sit **above** the lazy component, and as close to it as possible so the rest of the page stays interactive while the chunk loads.
- One stray static import anywhere in the graph pulls the module back into the entry chunk. Verify with the bundle visualizer, not by eye.
- Route-level splitting works the same way — `const Page = lazy(() => import('./pages/Dashboard'))`.

**Verify the split actually happened:**

```bash
npx vite build --debug   # or inspect dist/assets/*.js after build
```

If the heavy module's code is in `index-*.js`, a static import is still reaching it.

**When not to use:** small components (< ~20KB), or components rendered on every route — the extra request and loading state cost more than the bytes saved.
