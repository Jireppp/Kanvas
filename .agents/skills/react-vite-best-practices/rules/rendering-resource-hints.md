---
title: Use React DOM Resource Hints
impact: HIGH
impactDescription: reduces load time for critical resources
tags: rendering, preload, preconnect, prefetch, resource-hints
---

## Use React DOM Resource Hints

React DOM exposes APIs that tell the browser about resources it will need, so the connection or download starts before the resource is discovered in the render tree.

- **`prefetchDNS(href)`**: resolve DNS for a domain you expect to connect to
- **`preconnect(href)`**: establish connection (DNS + TCP + TLS)
- **`preload(href, options)`**: fetch a resource (stylesheet, font, script, image) used soon
- **`preloadModule(href)`**: fetch an ES module used soon
- **`preinit(href, options)`**: fetch **and** evaluate a stylesheet or script
- **`preinitModule(href)`**: fetch and evaluate an ES module

**Example (preconnect to third-party APIs, at app root):**

```tsx
import { prefetchDNS, preconnect } from 'react-dom'

export default function App() {
  prefetchDNS('https://analytics.example.com')
  preconnect('https://api.example.com')

  return <main>{/* content */}</main>
}
```

**Example (preload a critical font):**

```tsx
import { preload } from 'react-dom'

export default function App() {
  preload('/fonts/inter.woff2', {
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  })

  return <main>{/* content */}</main>
}
```

**Example (preload a route chunk on hover):**

```tsx
import { preloadModule } from 'react-dom'

function Navigation() {
  const preloadDashboard = () => {
    preloadModule('/assets/dashboard-a1b2c3.js', { as: 'script' })
  }

  return (
    <nav>
      <a href="/dashboard" onMouseEnter={preloadDashboard}>Dashboard</a>
    </nav>
  )
}
```

**Caveat for hashed asset URLs:** Vite fingerprints filenames (`dashboard-a1b2c3.js`), so a hardcoded `preloadModule` path breaks on the next build. Use `preloadModule` only for stable public paths (`/fonts/…`, `/styles/…`). For code-split chunks, call the dynamic `import()` instead — see Preload Based on User Intent.

**When to use each:**

| API | Use case |
|-----|----------|
| `prefetchDNS` | Third-party domains you'll connect to later |
| `preconnect` | APIs or CDNs you'll fetch from immediately |
| `preload` | Critical resources needed for the current page |
| `preloadModule` | Stable-path JS modules for likely next navigation |
| `preinit` | Stylesheets/scripts that must execute early |
| `preinitModule` | ES modules that must execute early |

Reference: [React DOM resource preloading APIs](https://react.dev/reference/react-dom#resource-preloading-apis)
