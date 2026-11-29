---
title: Defer Non-Critical Third-Party Libraries
impact: MEDIUM
impactDescription: keeps analytics and logging out of the entry chunk
tags: bundle, third-party, analytics, defer, vite
---

## Defer Non-Critical Third-Party Libraries

Analytics, logging, and error tracking don't block user interaction. Import them dynamically after the app mounts instead of at module scope.

**Incorrect (ships in the entry chunk, delays first paint):**

```tsx
import { Analytics } from '@vercel/analytics/react'

export default function App() {
  return (
    <main>
      <Router />
      <Analytics />
    </main>
  )
}
```

**Correct (separate chunk, loaded when the browser is idle):**

```tsx
import { lazy, Suspense, useEffect, useState } from 'react'

const Analytics = lazy(() =>
  import('@vercel/analytics/react').then(m => ({ default: m.Analytics }))
)

function DeferredAnalytics() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // requestIdleCallback is Safari-only behind a flag; fall back to a timeout
    const schedule =
      typeof requestIdleCallback === 'function'
        ? requestIdleCallback
        : (cb: () => void) => setTimeout(cb, 1)

    const id = schedule(() => setReady(true))
    return () => {
      if (typeof cancelIdleCallback === 'function') cancelIdleCallback(id as number)
      else clearTimeout(id as number)
    }
  }, [])

  if (!ready) return null
  return (
    <Suspense fallback={null}>
      <Analytics />
    </Suspense>
  )
}
```

**For a fire-and-forget script, skip React entirely:**

```ts
// in main.tsx, after createRoot().render()
void import('./analytics').then(m => m.init())
```

**Why not `defer` in `index.html`:** Vite injects your app as `<script type="module">`, which is deferred already. A plain `<script src>` you add next to it still blocks parsing unless it carries `defer` or `async` (see Use defer or async on Script Tags).

**Check the result:** the third-party package should appear as its own `dist/assets/*.js` file, not inside `index-*.js`.
