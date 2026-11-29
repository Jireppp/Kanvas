---
title: Conditional Module Loading
impact: HIGH
impactDescription: loads large data only when needed
tags: bundle, conditional-loading, lazy-loading, vite
---

## Conditional Module Loading

Load large data or modules only when a feature is actually activated, not on app start.

**Example (lazy-load animation frames when the player opens):**

```tsx
import { useEffect, useState } from 'react'

function AnimationPlayer({ enabled, setEnabled }: {
  enabled: boolean
  setEnabled: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const [frames, setFrames] = useState<Frame[] | null>(null)

  useEffect(() => {
    if (!enabled || frames) return

    let cancelled = false

    import('./animation-frames.js')
      .then(mod => {
        if (!cancelled) setFrames(mod.frames)
      })
      .catch(() => {
        if (!cancelled) setEnabled(false)
      })

    return () => {
      cancelled = true
    }
  }, [enabled, frames, setEnabled])

  if (!frames) return <Skeleton />
  return <Canvas frames={frames} />
}
```

**Why the `cancelled` flag matters:** the component can unmount while the chunk is in flight. Without it you call `setFrames` on an unmounted tree — a leaked update, not a crash, but it shows up as flaky state in StrictMode.

**Distinguish the two cases:**

| Situation | Tool |
|---|---|
| Module is a React component | `lazy()` + `Suspense` (see Lazy-Load Heavy Components) |
| Module is data, a worker, or an imperative library | `import()` inside an event handler or effect, as above |
| Module is needed on every route | Static import — do not defer |

**Web workers** are the other common case. Vite splits them automatically:

```ts
const worker = new Worker(new URL('./heavy.worker.ts', import.meta.url), {
  type: 'module',
})
```

The `new URL(..., import.meta.url)` form is required — a plain string path will not be analyzed or bundled.
