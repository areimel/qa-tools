# QA-Tools Project Context

## Project Overview
**QA-Tools** is a standalone, drop-in toolkit designed to assist with QA and testing for websites. It aims to empower both developers and non-developers (clients, PMs) to review website projects easily. The toolkit is being built as a set of Astro.js components.

## Tech Stack
*   **Framework:** Astro.js
*   **Styling:** Vanilla CSS (No external libraries like Tailwind, to ensure portability).
*   **Package Manager:** pnpm (inferred from `pnpm-lock.yaml`)

## Project Status
*   **Stage:** Early MVP / Prototype.
*   **Current State:** The Astro project is initialized with the standard "Basics" template. The directory structure for the QA tools (`src/components/QATools`) has been created, but the component files (`.astro` and `.css`) are currently empty.

## Planned Features
1.  **UI Components:**
    *   **OpenButton:** A floating button (defaulting to lower-left) to toggle the toolkit.
    *   **ToolsMenu:** A slide-out sidebar containing the tools and settings.
    *   **Modals:** Pop-ups for specific tool details.
2.  **Tools:**
    *   Screen size checker
    *   SEO/meta/social tags checker
    *   Font checker
    *   Color checker
    *   Project Links

## Design Guidelines
*   **Aesthetic:** Minimalist, techie, industrial/prototype.
*   **Typography:** Monospace font.
*   **Color Palette:**
    *   Primary: Black, White
    *   Accent: Orange

## Architecture & Conventions
*   **Component Location:** All toolkit components reside in `src/components/QATools`.
*   **Isolation:** Components should be self-contained to allow for easy copying into other Astro projects.
*   **Styling:** Use scoped CSS within Astro components or dedicated `style.css` files imported by the components.

## Development Commands
| Command | Action |
| :--- | :--- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start local development server (localhost:4321) |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview the production build |
