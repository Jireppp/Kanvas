/**
 * src/data/site.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Single source of truth for all personal content.
 *
 * Fill in the values here — UI components import from this file instead of
 * hardcoding strings in JSX. This keeps content and presentation cleanly
 * separated and makes future updates trivial.
 */

// ── Types ────────────────────────────────────────────────────────────────────

export interface SiteConfig {
  name: string
  tagline: string
  description: string
  url: string
  email: string
  avatarUrl: string
}

export interface Social {
  platform: string
  label: string
  url: string
  /** lucide-react icon name, e.g. 'Github', 'Linkedin', 'Twitter' */
  icon: string
}

export interface Project {
  slug: string
  title: string
  description: string
  tags: string[]
  url: string
  repoUrl: string
  imageUrl: string
  featured: boolean
}

// ── Default Data ──────────────────────────────────────────────────────────────

export const siteConfig: SiteConfig = {
  name: '',
  tagline: '',
  description: '',
  url: '',
  email: '',
  avatarUrl: '',
}

export const socials: Social[] = []

export const projects: Project[] = []
