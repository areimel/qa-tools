# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

QA-Tools is a drop-in toolkit for website QA and testing, built as portable Astro.js components. It provides a floating button that opens a sidebar menu with various testing tools (screen size checker, SEO/meta checker, font checker, color checker, project links).

**Stage:** Early MVP / Prototype - components are scaffolded but mostly empty.

## Development Commands

```bash
pnpm install    # Install dependencies
pnpm dev        # Start dev server at localhost:4321
pnpm build      # Build for production
pnpm preview    # Preview production build
```

## Architecture

All toolkit components live in `src/components/QATools/`. The structure follows a pattern of component directories containing `.astro` and `style.css` files:

- `OpenButton/` - Floating button (lower-left corner) to toggle sidebar
- `ToolsMenu/` - Slide-out sidebar containing tool buttons
- `Modal/` - Pop-up for displaying tool output (not yet created)
- `tools/` - Individual tool components (to be created)

Each tool will be its own directory under `tools/` with an `.astro` component and `style.css`.

## Design System

| Token | Value |
|-------|-------|
| Primary | `#000000` (black) |
| Background | `#FFFFFF` (white) |
| Accent | `#FF6600` (orange) |
| Font | `monospace` system stack |
| Aesthetic | Minimalist, techie, industrial/prototype |

## Key Constraints

- **Vanilla CSS only** - No Tailwind or CSS frameworks. Components must be self-contained and portable to other Astro projects.
- **Scoped styling** - Use Astro's scoped CSS or dedicated `style.css` files per component.
- **Prototype-first** - Build rough and quick; this is an MVP stage project.
