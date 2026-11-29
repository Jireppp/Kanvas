---
title: Avoid Barrel Imports Where They Actually Cost You
impact: MEDIUM
impactDescription: 200-800ms dev cold start; large bundles only for CJS packages
tags: bundle, imports, tree-shaking, barrel-files, vite, optimizeDeps
---

## Avoid Barrel Imports Where They Actually Cost You

A **barrel file** is an entry point that re-exports many modules (`index.js` with `export * from './x'`). Popular icon and component libraries re-export thousands of modules from one entry.

In Vite the cost is **not** the same as in a bundler that treats the package as external:

| Phase | What happens | Cost |
|---|---|---|
| `vite dev` | esbuild pre-bundles the **whole** dep into `node_modules/.vite/deps` on first import | one-time cold start, cached until deps change |
| `vite build` | Rollup tree-shakes ESM packages with `sideEffects: false` | **no cost** — only used exports ship |
| `vite build`, CJS package | No tree-shaking across the barrel | **real cost** — the whole library ships |

So: measure before you rewrite imports. A barrel import from an ESM library is fine at build time and only slows the first dev boot.

**Verify instead of guessing:**

```bash
npx vite-bundle-visualizer     # or rollup-plugin-visualizer in vite.config.ts
```

**Incorrect (a CJS barrel pulls in the entire library):**

```tsx
// @mui/material ships CJS in some setups - the whole package lands in the chunk
import { Button, TextField } from '@mui/material'
```

**Correct (subpath imports for non-tree-shakable packages):**

```tsx
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
```

**Dev-server cold start is slow (not bundle size)?** Pre-bundle the heavy dep once instead of rewriting imports:

```ts
// vite.config.ts
export default defineConfig({
  optimizeDeps: {
    include: ['lucide-react', '@mui/material'],
  },
})
```

**ESM libraries need nothing.** `lucide-react` is ESM with `sideEffects: false`, so `import { Github, Mail } from 'lucide-react'` is tree-shaken at build and is the **preferred** form here — the project rules mandate it.

> **TypeScript warning:** deep subpath imports (`lucide-react/dist/esm/icons/check`) resolve to implicit `any` — no `.d.ts` ships for those paths. Under `strict` that's an error. Only reach for subpaths when the visualizer proves the package is bloating the bundle *and* the package publishes subpath types.

**Other things that defeat tree-shaking in Vite:**

- `import * as Icons from 'lucide-react'` — forces the whole namespace
- A package without `"sideEffects": false` whose barrel has top-level side effects
- Re-exporting an entire library from your own `index.ts` barrel

Libraries commonly affected: `@mui/material`, `@mui/icons-material`, `lodash`, `ramda`, `rxjs`, `date-fns` (older CJS versions), `react-use`.

Reference: [Vite dep pre-bundling](https://vite.dev/guide/dep-pre-bundling.html)
