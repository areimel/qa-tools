# QA-Tools: Project Plan

A phased checklist for building the QA-Tools website toolkit.

---

## Phase 1: Core UI Foundation

Build the essential UI components that all tools will use.

### Shared Styles
- [ ] Create `src/components/QATools/styles/variables.css`
  - [ ] Define color variables (black, white, orange accent)
  - [ ] Define typography (monospace font stack)
  - [ ] Define spacing/sizing tokens
  - [ ] Define z-index layers for overlay elements

### OpenButton Component
- [ ] Implement `src/components/QATools/OpenButton/OpenButton.astro`
  - [ ] Create floating button element
  - [ ] Position fixed to lower-left corner
  - [ ] Add hover/active states
  - [ ] Add click handler to toggle sidebar
- [ ] Style in `src/components/QATools/OpenButton/style.css`
  - [ ] Apply design system (black/white/orange, monospace)
  - [ ] Add transition animations

### ToolsMenu Component (Sidebar)
- [ ] Implement `src/components/QATools/ToolsMenu/ToolsMenu.astro`
  - [ ] Create sidebar container
  - [ ] Add slide-in animation from left
  - [ ] Create close button
  - [ ] Add tool button list structure
  - [ ] Add backdrop/overlay when open
- [ ] Style in `src/components/QATools/ToolsMenu/style.css`
  - [ ] Apply design system
  - [ ] Style tool buttons
  - [ ] Add open/closed state transitions

### Modal Component
- [ ] Create `src/components/QATools/Modal/` directory
- [ ] Implement `Modal.astro`
  - [ ] Create modal container with backdrop
  - [ ] Add header with title and close button
  - [ ] Add content slot for tool output
  - [ ] Add open/close functionality
- [ ] Create `style.css`
  - [ ] Center modal on screen
  - [ ] Apply design system
  - [ ] Add fade-in animation

### Integration
- [ ] Create main `QATools.astro` wrapper component
- [ ] Import and compose OpenButton, ToolsMenu, Modal
- [ ] Add to `index.astro` for testing
- [ ] Verify open/close interactions work

---

## Phase 2: Basic Tools

Start with straightforward tools to validate the architecture.

### Screen Size Checker
- [ ] Create `src/components/QATools/tools/ScreenSizeChecker/` directory
- [ ] Implement `ScreenSizeChecker.astro`
  - [ ] Display current viewport width
  - [ ] Display current viewport height
  - [ ] Add live update on window resize
  - [ ] Format display (e.g., "1920 x 1080")
- [ ] Create `style.css`
  - [ ] Style dimensions display
  - [ ] Apply monospace font for numbers

### Project Links
- [ ] Create `src/components/QATools/tools/ProjectLinks/` directory
- [ ] Implement `ProjectLinks.astro`
  - [ ] Accept configurable links via props
  - [ ] Render list of links with labels
  - [ ] Open links in new tab
  - [ ] Handle empty/undefined links gracefully
- [ ] Create `style.css`
  - [ ] Style link list
  - [ ] Add hover states

### Tool Integration
- [ ] Add ScreenSizeChecker to ToolsMenu
- [ ] Add ProjectLinks to ToolsMenu
- [ ] Wire up tool buttons to display in Modal
- [ ] Test tool switching

---

## Phase 3: Content Analysis Tools

More complex tools that scan and analyze page content.

### SEO/Meta Checker
- [ ] Create `src/components/QATools/tools/SEOChecker/` directory
- [ ] Implement `SEOChecker.astro`
  - [ ] Scan `<title>` tag
  - [ ] Scan meta description
  - [ ] Scan Open Graph tags (og:title, og:description, og:image, og:url)
  - [ ] Scan Twitter Card tags (twitter:card, twitter:title, twitter:description, twitter:image)
  - [ ] Scan canonical URL
  - [ ] Display found/missing status for each tag
  - [ ] Show tag content when present
- [ ] Create `style.css`
  - [ ] Style tag checklist (green check / red X)
  - [ ] Style tag content display

### Font Checker
- [ ] Create `src/components/QATools/tools/FontChecker/` directory
- [ ] Implement `FontChecker.astro`
  - [ ] Scan all elements on page
  - [ ] Extract computed font-family values
  - [ ] Deduplicate font list
  - [ ] Display list of fonts found
  - [ ] Show element count per font (optional)
- [ ] Create `style.css`
  - [ ] Style font list
  - [ ] Preview each font in its own typeface (optional)

### Color Checker
- [ ] Create `src/components/QATools/tools/ColorChecker/` directory
- [ ] Implement `ColorChecker.astro`
  - [ ] Scan all elements on page
  - [ ] Extract computed color and background-color values
  - [ ] Deduplicate and normalize colors
  - [ ] Display color swatches
  - [ ] Show hex/rgb values
- [ ] Create `style.css`
  - [ ] Style color swatch grid
  - [ ] Add color value labels

### Tool Integration
- [ ] Add SEOChecker to ToolsMenu
- [ ] Add FontChecker to ToolsMenu
- [ ] Add ColorChecker to ToolsMenu
- [ ] Test all tools display correctly in Modal

---

## Phase 4: Extra Features

Add polish and advanced functionality.

### Keyboard Shortcuts
- [ ] Create `src/components/QATools/KeyboardShortcuts/` directory
- [ ] Implement keyboard shortcut system
  - [ ] Toggle sidebar open/close (e.g., `Ctrl+Shift+Q`)
  - [ ] Quick-access shortcuts for each tool
  - [ ] Close modal with `Escape`
- [ ] Create floating shortcut preview element
  - [ ] Show pressed keys briefly on screen
  - [ ] Fade out after short delay

### Learn More Modals
- [ ] Create `src/components/QATools/LearnMore/` directory
- [ ] Implement `LearnMore.astro` component
  - [ ] Accept title and content props
  - [ ] Display educational information
  - [ ] Add "?" icon button trigger
- [ ] Add Learn More content for:
  - [ ] Screen sizes and breakpoints
  - [ ] SEO meta tags importance
  - [ ] Font loading best practices
  - [ ] Color accessibility basics

---

## Phase 5: Polish & Documentation

Final refinements and documentation.

### Final Styling Pass
- [ ] Review all components for design consistency
- [ ] Ensure minimalist/techie/industrial aesthetic
- [ ] Verify orange accent usage
- [ ] Test responsive behavior of toolkit UI
- [ ] Add any missing hover/focus states

### Documentation
- [ ] Update README.md with:
  - [ ] Project description
  - [ ] Installation instructions
  - [ ] Usage guide (how to add to Astro project)
  - [ ] Configuration options (Project Links)
  - [ ] Keyboard shortcuts reference
- [ ] Add code comments where helpful

### Testing
- [ ] Test toolkit on multiple page layouts
- [ ] Test in different browsers
- [ ] Verify tools work on pages with varied content
- [ ] Test keyboard navigation/accessibility

---

## File Structure (Final)

```
src/components/QATools/
├── QATools.astro              # Main wrapper component
├── styles/
│   └── variables.css          # Shared design tokens
├── OpenButton/
│   ├── OpenButton.astro
│   └── style.css
├── ToolsMenu/
│   ├── ToolsMenu.astro
│   └── style.css
├── Modal/
│   ├── Modal.astro
│   └── style.css
├── KeyboardShortcuts/
│   ├── KeyboardShortcuts.astro
│   └── style.css
├── LearnMore/
│   ├── LearnMore.astro
│   └── style.css
└── tools/
    ├── ScreenSizeChecker/
    │   ├── ScreenSizeChecker.astro
    │   └── style.css
    ├── ProjectLinks/
    │   ├── ProjectLinks.astro
    │   └── style.css
    ├── SEOChecker/
    │   ├── SEOChecker.astro
    │   └── style.css
    ├── FontChecker/
    │   ├── FontChecker.astro
    │   └── style.css
    └── ColorChecker/
        ├── ColorChecker.astro
        └── style.css
```

---

## Design Reference

| Token | Value |
|-------|-------|
| Primary (text) | `#000000` |
| Background | `#FFFFFF` |
| Accent | `#FF6600` |
| Font | `monospace` system stack |
| Style | Minimalist, techie, industrial/prototype |
