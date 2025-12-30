# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

QA-Tools is a drop-in toolkit for website QA and testing, built as portable Astro.js components. It provides a floating button that opens a sidebar menu with various testing tools for developers and non-developers reviewing website projects.

**Stage:** Mid-MVP - Core UI and all 5 main tools are implemented. Currently in Phase 4 (Extra Features).

## Planning Documents

- `PROJECT_BRIEF.md` - Original project vision and requirements
- `PROJECT_PLAN.md` - Phased implementation checklist (source of truth for progress)
- `FEATURE_RESEARCH.md` - Reference documentation for feature implementation

## Development Commands

```bash
pnpm install    # Install dependencies
pnpm dev        # Start dev server at localhost:4321
pnpm build      # Build for production
pnpm preview    # Preview production build
```

## Architecture

All toolkit components live in `src/components/QATools/`. Each component directory contains an `.astro` file and a `style.css` file.

### Component Structure

```
src/components/QATools/
├── QATools.astro              # Main wrapper component (entry point)
├── styles/
│   └── variables.css          # Shared design tokens (colors, fonts, z-index)
├── OpenButton/
│   ├── OpenButton.astro       # Floating toggle button (lower-left corner)
│   └── style.css
├── ToolsMenu/
│   ├── ToolsMenu.astro        # Slide-out sidebar with tool buttons
│   └── style.css
├── Modal/
│   ├── Modal.astro            # Pop-up for displaying tool output
│   └── style.css
└── tools/
    ├── ScreenSizeChecker/     # Displays viewport dimensions (live update)
    ├── ProjectLinks/          # Configurable external links
    ├── SEOChecker/            # Scans page for meta/OG/Twitter tags
    ├── FontChecker/           # Lists all fonts used on page
    └── ColorChecker/          # Lists all colors used on page
```

### Implementation Status

| Phase | Description | Status |
|-------|-------------|--------|
| Phase 1 | Core UI Foundation (OpenButton, ToolsMenu, Modal, shared styles) | Complete |
| Phase 2 | Basic Tools (ScreenSizeChecker, ProjectLinks) | Complete |
| Phase 3 | Content Analysis Tools (SEOChecker, FontChecker, ColorChecker) | Complete (needs testing) |
| Phase 4 | Extra Features (keyboard shortcuts, Learn More modals) | Not Started |
| Phase 5 | Polish & Documentation | Not Started |

## Design System

| Token | Value |
|-------|-------|
| Primary | `#000000` (black) |
| Background | `#FFFFFF` (white) |
| Accent | `#FF6600` (orange) |
| Font | `monospace` system stack |
| Aesthetic | Minimalist, techie, industrial/prototype |

Design tokens are defined in `src/components/QATools/styles/variables.css`.

## Key Constraints

- **Vanilla CSS only** - No Tailwind or CSS frameworks. Components must be self-contained and portable to other Astro projects.
- **Scoped styling** - Use Astro's scoped CSS or dedicated `style.css` files per component.
- **Prototype-first** - Build rough and quick; this is an MVP stage project.
- **Portability** - Components should be easy to copy into other Astro.js projects.

## Astro Styling Patterns

### Dynamic Content and `is:global`

Astro scopes CSS by default (adds `data-astro-cid-*` attributes to elements and selectors). This means **styles won't apply to dynamically generated HTML** injected via `innerHTML` or similar methods, since that content lacks the scope attributes.

**Solution:** Use `<style is:global>` for styles that need to apply to dynamic content:

```astro
<style is:global>
  @import './style.css';
</style>
```

**When to use `is:global`:**
- Component generates HTML dynamically via JavaScript (e.g., `element.innerHTML = content`)
- Content is injected into the DOM at runtime (e.g., modal content, tool output)
- Styles need to apply to elements not rendered by Astro at build time

**Example pattern (used by ColorChecker):**
- Component has a `<script>` that generates HTML and dispatches it via custom event
- Modal receives the HTML and injects it via `innerHTML`
- Component uses `<style is:global>` so its CSS applies to the injected content

## Tool Details

### ScreenSizeChecker
Displays current viewport width and height with live updates on window resize.

### ProjectLinks
Accepts configurable links via props, renders as a list with new-tab behavior.

### SEOChecker
Scans page for:
- Basic SEO: `<title>`, meta description, canonical URL
- Open Graph: og:title, og:description, og:image, og:url
- Twitter Cards: twitter:card, twitter:title, twitter:description, twitter:image

See `FEATURE_RESEARCH.md` for detailed tag documentation.

### FontChecker
Scans all page elements, extracts computed font-family values, deduplicates and displays.

### ColorChecker
Scans all elements for color and background-color, normalizes values, displays swatches.

## Upcoming Work (Phase 4)

- Keyboard shortcuts system with floating preview
- Learn More modals for educational content
- See `PROJECT_PLAN.md` for full checklist
