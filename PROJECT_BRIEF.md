# Project Brief: QA-Tools

I'm building out a standalone toolkit that can be dropped into any website project. This toolkit will assist with QA and testing for websites - both to make developers' jobs easier, and to better empower non-developers when reviewing website projects.

I want our toolkit's UI to consist of:
- a floating button in the corner of the user's screen (default to lower left corner)
- a sidebar menu that slides out of the left side of the user's screen, with settings and buttons for the tools in our toolkit
- a pop-up modal/dialog for displaying certain tools and information

Tools that I want to build:
- Screen size checker
- SEO/meta/social tags checker
- Font checker
- Color checker
- Project Links

Design:
- 3 main colors: black, white, orange accent
- Minimalist, techie, industrial/prototype
- Monospace font

Dev Notes:
- This is the early/brand-new MVP stage of this project. Develop this project as a rough and quick prototype.
- We're currently building this project as a set of Astro.js components that can be copied into other Astro.js projects
- Use vanilla CSS without extra libraries like Tailwind, so we can keep our components self-contained
- Component structure, already started: `src\components\QATools`

Extra features:
- Keyboard shortcuts/controls, with floating preview element
- Learn More modals for displaying explanations of certain tools/issues/concepts