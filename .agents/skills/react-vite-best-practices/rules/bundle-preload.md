---
title: Preload Based on User Intent
impact: MEDIUM
impactDescription: reduces perceived latency
tags: bundle, preload, user-intent, hover, preloadModule
---

## Preload Based on User Intent

Start fetching a heavy chunk before it is needed — on hover, focus, or when a feature flag turns on — so the click feels instant.

**Example (preload on hover/focus):**

```tsx
function EditorButton({ onClick }: { onClick: () => void }) {
  const preload = () => {
    // Same specifier as the lazy() call - the module is cached after this resolves
    void import('./monaco-editor')
  }

  return (
    <button onMouseEnter={preload} onFocus={preload} onClick={onClick}>
      Open Editor
    </button>
  )
}
```

**Example (preload when a flag turns on):**

```tsx
function FlagsProvider({ children, flags }: Props) {
  useEffect(() => {
    if (flags.editorEnabled) void import('./monaco-editor')
  }, [flags.editorEnabled])

  return <FlagsContext.Provider value={flags}>{children}</FlagsContext.Provider>
}
```

**Use `preloadModule` when you know the emitted URL:**

```tsx
import { preloadModule } from 'react-dom'

// React 19 - hint the browser without evaluating the module yet
preloadModule('/assets/monaco-editor-abc123.js', { as: 'script' })
```

**Rules that keep this from backfiring:**

- The specifier in the preload `import()` must be **identical** to the one in `lazy()`. Two different specifiers = two chunks.
- Do not preload everything on mount — that defeats the split and competes with the entry chunk for bandwidth.
- Preloading is a hint. Always keep the `Suspense` fallback for the case where it hasn't finished.
- Ignore rejections: a failed preload must not break the page. Use `void` or `.catch(() => {})`.
