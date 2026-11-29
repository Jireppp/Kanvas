---
title: Use SWR for Automatic Deduplication
impact: MEDIUM-HIGH
impactDescription: automatic deduplication
tags: client, swr, deduplication, data-fetching
---

## Use SWR for Automatic Deduplication

SWR enables request deduplication, caching, and revalidation across component instances.

**Incorrect (no deduplication, each instance fetches):**

```tsx
function UserList() {
  const [users, setUsers] = useState([])
  useEffect(() => {
    fetch('/api/users')
      .then(r => r.json())
      .then(setUsers)
  }, [])
}
```

**Correct (multiple instances share one request):**

```tsx
import useSWR from 'swr'

function UserList() {
  const { data: users } = useSWR('/api/users', fetcher)
}
```

**For immutable data:**

```tsx
import { useImmutableSWR } from '@/lib/swr'

function StaticContent() {
  const { data } = useImmutableSWR('/api/config', fetcher)
}
```

**For mutations:**

```tsx
import { useSWRMutation } from 'swr/mutation'

function UpdateButton() {
  const { trigger } = useSWRMutation('/api/user', updateUser)
  return <button onClick={() => trigger()}>Update</button>
}
```

**No data library in the project yet?** TanStack Query is the common Vite choice; the dedup principle is identical. If you want zero dependencies, a module-level promise cache gets you the same deduplication:

```ts
// src/lib/fetcher.ts
const inFlight = new Map<string, Promise<unknown>>()

export function getJSON<T>(url: string): Promise<T> {
  const existing = inFlight.get(url)
  if (existing) return existing as Promise<T>

  const promise = fetch(url)
    .then(r => {
      if (!r.ok) throw new Error(`${r.status} ${url}`)
      return r.json() as Promise<T>
    })
    .finally(() => inFlight.delete(url))

  inFlight.set(url, promise)
  return promise
}
```

This deduplicates concurrent calls only. It does not cache across mounts — add TTL or reach for SWR/TanStack Query when you need revalidation.

Reference: [https://swr.vercel.app](https://swr.vercel.app), [TanStack Query](https://tanstack.com/query/latest)
