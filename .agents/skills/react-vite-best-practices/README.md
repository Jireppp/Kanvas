# React + Vite Best Practices

Performance rules for React 19 in a Vite single-page app, packaged as an agent skill.

Derived from [Vercel Engineering's react-best-practices](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/react-best-practices) (MIT), pruned to what runs in a Vite SPA.

## What changed from upstream

| Upstream | Here |
|---|---|
| `next/dynamic` + `{ ssr: false }` | `React.lazy` + `Suspense` |
| `optimizePackageImports` | `optimizeDeps.include`, subpath imports, bundle visualizer |
| `next/script` strategies | `defer` / `async` on `index.html` tags |
| `next/og`, route handlers, `after()` | removed |
| 10 `server-*` rules | removed (no RSC, no Server Actions) |
| 2 hydration rules | removed (no SSR) |
| `async-api-routes`, `async-suspense-boundaries` | removed (RSC streaming) |

**70 rules → 56 rules, 8 categories → 7.**

Rewritten for Vite: `bundle-dynamic-imports`, `bundle-defer-third-party`, `bundle-barrel-imports`, `bundle-analyzable-paths`, `bundle-conditional`, `bundle-preload`, `rendering-script-defer-async`, `rendering-resource-hints`.

## Layout

```
SKILL.md            # entry point: categories, priority, quick reference
FULL-GUIDE.md       # all 56 rules expanded in one file
rules/              # one file per rule
metadata.json       # provenance
```

## Usage

The agent loads `SKILL.md` when the task involves React work in this repo, then reads only the rule files it needs from `rules/`.

## Updating from upstream

Re-download the upstream skill at a pinned commit and re-apply the table above. The removed files are listed in `metadata.json` under `removed`.

## License

MIT. Original rules © Vercel Engineering.
