# Project skills — sources

Skills in this directory come from two upstream repos plus this project's own work.
Anything not listed below is project-authored.

## superpowers (obra/superpowers)

- **Repo:** https://github.com/obra/superpowers
- **Commit:** `22f0b463e7a5e579904dd6211a520321035526f7` (v7.0.2, 2026-11-03)
- **Installed:** 15 skills, 80 files, ~425 KB
- **Skills:** `brainstorming`, `diagnosing-superpowers`, `dispatching-parallel-agents`,
  `executing-plans`, `finishing-a-development-branch`, `receiving-code-review`,
  `requesting-code-review`, `subagent-driven-development`, `systematic-debugging`,
  `test-driven-development`, `using-git-worktrees`, `using-superpowers`,
  `verification-before-completion`, `writing-plans`, `writing-skills`

**Local change:** `using-superpowers/SKILL.md` has a `Tool Mapping for OpenCode`
section appended. Upstream expects the harness plugin to inject that mapping at
runtime; this copy is static, so it has to be baked in. A Windows note was added
alongside it (`.sh` scripts need an explicit `bash`).

These skills are also installed globally by the `superpowers` OpenCode plugin
(`~/.config/opencode/node_modules/superpowers`). The copies here are byte-identical
at the same version, so behaviour is unchanged — this copy exists so the repo is
self-contained.

## react-vite-best-practices

- **Repo:** https://github.com/vercel-labs/agent-skills
- **Commit:** `5a37a6329fbad3666c3207392a6a7c0110e92efb`
- **Upstream path:** `skills/react-best-practices` (70 rules)
- **Installed:** 56 rules across 7 categories

Pruned and rewritten for a Vite SPA — server, RSC, and hydration rules removed;
bundle rules rewritten around `React.lazy`/`import()`/Vite tooling. See that
skill's `README.md` and `metadata.json` for the full change list.

## copywriting (coreyhaines31/marketingskills)

- **Repo:** https://github.com/coreyhaines31/marketingskills
- **Commit:** `2bf95edb4ebd37198ab7fd18b99ba95c2145ec64`
- **Upstream path:** `skills/copywriting`
- **Skills:** `copywriting`

## chrome-devtools-plugin (Browser Diagnostics)

- **Source:** Local `chrome-devtools-plugin` skills bundle
- **Skills:** `a11y-debugging`, `cookie-debugging`, `debug-optimize-lcp`, `memory-leak-debugging`

## design-taste-frontend & taste-copywriting (Leonxlnx/taste-skill)

- **Repo:** https://github.com/Leonxlnx/taste-skill
- **Commit:** `bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb` (v2.6.0)
- **Upstream path:** `skills/taste-skill`, `skills/taste-copywriting` (compact bundles via `tools/pack.mjs`)
- **Skills:** `design-taste-frontend`, `taste-copywriting`

## Updating

Re-download the pinned commit, replace the skill directory, then re-apply the local
changes noted above. Do not copy over `using-superpowers/SKILL.md` without
re-adding the tool mapping section.
