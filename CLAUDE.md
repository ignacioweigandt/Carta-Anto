# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Next.js 16 web application using React 19, TypeScript, and Tailwind CSS 4. Bootstrapped with `create-next-app` using the App Router architecture.

**Tech Stack:**
- Next.js 16.1.1 (App Router)
- React 19.2.3
- TypeScript 5
- Tailwind CSS 4 with PostCSS plugin
- ESLint 9 with flat config

## Development Commands

```bash
# Start development server (http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

**Note:** No test framework is currently configured.

## Architecture

### App Router Structure
- `app/layout.tsx` - Root layout with metadata and font configuration (Server Component)
- `app/page.tsx` - Home page component (Server Component)
- `app/globals.css` - Global styles with Tailwind directives

### TypeScript Configuration
- Path alias `@/*` maps to root directory (e.g., `import Component from '@/app/components/Component'`)
- Strict mode enabled
- Target: ES2017
- Module resolution: bundler
- Auto-generated Next.js types in `next-env.d.ts` and `.next/types/`

### Styling System
- Tailwind CSS 4 configured via `@tailwindcss/postcss` plugin in `postcss.config.mjs`
- Geist Sans and Geist Mono fonts loaded via `next/font/google`
- Font CSS variables: `--font-geist-sans`, `--font-geist-mono`
- Dark mode support via `prefers-color-scheme`

### ESLint Configuration
- Uses ESLint 9 flat config format (`eslint.config.mjs`)
- Extends `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`
- Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`

## Key Patterns

**Server/Client Components:**
- All components in `app/` are Server Components by default
- Add `"use client"` directive at top of file for client-side interactivity (state, effects, event handlers)

**Metadata:**
- Export `metadata` object from layouts/pages for SEO
- Type-safe with `Metadata` type from `next`

**Static Assets:**
- Place files in `public/` directory (accessible at `/filename.ext`)
- Use `next/image` for automatic image optimization
