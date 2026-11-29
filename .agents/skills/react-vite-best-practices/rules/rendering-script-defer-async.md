---
title: Use defer or async on Script Tags
impact: HIGH
impactDescription: eliminates render-blocking
tags: rendering, script, defer, async, index-html, vite
---

## Use defer or async on Script Tags

Script tags without `defer` or `async` block HTML parsing while they download and execute. That delays First Contentful Paint and Time to Interactive.

- **`defer`**: downloads in parallel, executes after HTML parsing, keeps order
- **`async`**: downloads in parallel, executes as soon as it is ready, order not guaranteed

**Incorrect (blocks rendering — in `index.html`):**

```html
<head>
  <script src="https://example.com/analytics.js"></script>
  <script src="/scripts/utils.js"></script>
</head>
```

**Correct:**

```html
<head>
  <!-- Independent script - use async -->
  <script src="https://example.com/analytics.js" async></script>
  <!-- DOM-dependent script - use defer -->
  <script src="/scripts/utils.js" defer></script>
</head>
```

**Your own app code is already deferred.** Vite injects it as `<script type="module" src="/src/main.tsx">`, and module scripts are deferred by default. This rule is about the third-party `<script>` tags you add by hand around it.

**Prefer not to add them at all.** A third-party script loaded via `import()` becomes a chunk that Vite fingerprints and serves from your origin — no extra DNS, TLS, or blocking tag:

```ts
void import('./analytics').then(m => m.init())
```

**Never move the Vite entry tag** (`<script type="module" src="/src/main.tsx">`) out of `<body>`, and never add `async` to it — it would execute before the DOM is ready.

Reference: [MDN - script element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script#defer)
