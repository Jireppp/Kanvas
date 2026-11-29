---
title: Prefer Statically Analyzable Paths
impact: HIGH
impactDescription: avoids accidental broad chunks and bloated builds
tags: bundle, vite, rollup, esbuild, dynamic-import, path
---

## Prefer Statically Analyzable Paths

Vite, Rollup, and esbuild work best when import and file-system paths are obvious at build time. If you hide the real path inside a variable or compose it too dynamically, the tool either includes every possible file, emits a warning, or silently produces one giant chunk.

**Incorrect (the bundler cannot tell what may be imported):**

```ts
const PAGE_MODULES = {
  home: './pages/home',
  settings: './pages/settings',
} as const

const Page = await import(PAGE_MODULES[pageName])
```

**Correct (explicit map of allowed modules — each becomes its own chunk):**

```ts
const PAGE_MODULES = {
  home: () => import('./pages/home'),
  settings: () => import('./pages/settings'),
} as const

const Page = await PAGE_MODULES[pageName]()
```

**Correct for a whole directory (Vite's built-in glob):**

```ts
// eager: false keeps each file a separate chunk
const PAGES = import.meta.glob('./pages/*.tsx')

const Page = await PAGES[`./pages/${pageName}.tsx`]()
```

`import.meta.glob` is the Vite-native answer when you genuinely need "any file in this folder" — it resolves at build time, so the chunk set stays explicit and typed.

**File-system paths in build scripts and config:**

```ts
// Incorrect - a 2-value enum still hides the final path from static analysis
const baseDir = path.join(process.cwd(), 'content/' + contentKind)

// Correct - each final path is a literal at the callsite
const baseDir =
  kind === ContentKind.Blog
    ? path.join(process.cwd(), 'content/blog')
    : path.join(process.cwd(), 'content/docs')
```

**Watch for the tell:** a Vite build warning like `The above dynamic import cannot be analyzed by Vite` means the chunk was widened or dropped. Treat it as a bug, not noise.

Reference: [Vite dynamic import](https://vite.dev/guide/features.html#dynamic-import), [Vite glob import](https://vite.dev/guide/features.html#glob-import), [Rollup dynamic import vars](https://www.npmjs.com/package/@rollup/plugin-dynamic-import-vars), [esbuild API](https://esbuild.github.io/api/)
