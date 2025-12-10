# Research: Docusaurus Website Technology Decisions

**Feature**: 001-docusaurus-site-setup
**Date**: 2025-12-08
**Phase**: Phase 0 - Research & Technology Decisions

## Overview

This document consolidates research findings for building the Physical AI & Humanoid Robotics AI-Native Textbook website. All technology decisions align with constitutional principles: AI-Native First, Educational Open Access, and Sustainability (free-tier infrastructure).

---

## Research Task 1: Docusaurus 3.x Best Practices for Documentation Sites

### Decision
Use **Docusaurus 3.x** as the static site generator with standard documentation site structure.

### Rationale
- **Industry Standard**: Docusaurus is Meta's official documentation framework, used by React, Jest, Babel, and hundreds of open-source projects
- **Built-in Features**: Native support for versioning, i18n, search integration, dark mode, responsive design
- **MDX Support**: Allows embedding React components in Markdown, enabling future interactive elements (simulations, code playgrounds)
- **Performance**: Optimized for static generation with code splitting, lazy loading, and minimal JavaScript
- **Community**: Large ecosystem of plugins and themes; extensive documentation

### Alternatives Considered
- **VuePress**: Similar capabilities but smaller community; less suitable for future React-based AI integrations
- **MkDocs**: Python-based, excellent for simple docs but limited interactivity; doesn't support JSX/React
- **GitBook**: Commercial product with free tier limitations; violates sustainability principle
- **Custom Next.js/Gatsby**: Over-engineering for documentation needs; increases maintenance burden

### Best Practices to Implement
1. **Content Organization**: Use category metadata (`_category_.json`) for module grouping
2. **Sidebar Auto-generation**: Let Docusaurus generate sidebars from file structure (reduces config complexity)
3. **Frontmatter Standards**: Consistent metadata schema across all chapters (title, description, keywords, sidebar_position)
4. **Component Architecture**: Create reusable components for common patterns (module cards, callouts, diagrams)
5. **Build Optimization**: Enable minification, tree-shaking, and image optimization in production builds

### References
- Docusaurus Official Docs: https://docusaurus.io/docs
- React Docs (built with Docusaurus): https://react.dev
- Docusaurus Showcase: https://docusaurus.io/showcase

---

## Research Task 2: Algolia DocSearch Integration for Free-Tier Open Source Projects

### Decision
Use **Algolia DocSearch** (free tier for open source) for site search functionality.

### Rationale
- **Free Tier**: Algolia provides DocSearch for free to open-source documentation projects (aligns with sustainability principle)
- **Performance**: Sub-500ms search response times (meets SC-005 success criteria)
- **Quality**: Industry-leading relevance ranking, typo tolerance, and context highlighting
- **Maintenance**: Algolia manages the crawler and index; zero operational overhead
- **Integration**: Native Docusaurus plugin with one-line configuration

### Alternatives Considered
- **Docusaurus Built-in Search**: Client-side search using Lunr.js; limited scalability for 40-60 chapters
- **Local Search Plugin**: Self-hosted index; requires build-time generation; slower for large sites
- **Custom Elasticsearch**: Violates free-tier constraint; significant operational overhead

### Implementation Requirements
1. **Application Process**: Apply for Algolia DocSearch free tier at https://docsearch.algolia.com/apply
2. **Eligibility Criteria**: Open-source project, publicly accessible documentation, owner of the website
3. **Configuration**: Add Algolia API key and app ID to `docusaurus.config.js`
4. **Fallback Plan**: If Algolia rejects application, use Docusaurus built-in search plugin as fallback

### Search Quality Targets
- Response time: <500ms (SC-005)
- Indexing frequency: Daily automatic crawls
- Supported content: All Markdown content, code blocks, headings
- Context snippets: Show surrounding text for search results

### References
- Algolia DocSearch: https://docsearch.algolia.com
- Docusaurus Search Integration: https://docusaurus.io/docs/search

---

## Research Task 3: GitHub Pages Deployment Workflow with GitHub Actions

### Decision
Deploy to **GitHub Pages** using **GitHub Actions** for automated CI/CD pipeline.

### Rationale
- **Zero Cost**: GitHub Pages is free for public repositories (sustainability principle)
- **Reliability**: 99.9% uptime SLA; global CDN distribution
- **Automation**: GitHub Actions provides free CI/CD minutes for public repos
- **Simplicity**: Single YAML workflow file; no external services required
- **Custom Domains**: Supports custom domains with HTTPS (future enhancement)

### Alternatives Considered
- **Vercel**: Excellent performance but introduces external dependency; GitHub Pages simpler for static sites
- **Netlify**: Similar to Vercel; unnecessary complexity for static deployment
- **AWS S3 + CloudFront**: Violates free-tier constraint (costs money)

### Deployment Workflow
1. **Trigger**: Push to `main` branch or manual workflow dispatch
2. **Build**: Run `npm run build` to generate static files
3. **Test**: Run Lighthouse CI for performance validation (optional in CI)
4. **Deploy**: Push `build/` directory to `gh-pages` branch
5. **Access**: Site available at `https://<username>.github.io/<repo>` or custom domain

### GitHub Actions Configuration
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v2
        with:
          path: build
      - uses: actions/deploy-pages@v2
```

### Performance Optimizations
- **Caching**: Cache `node_modules` to speed up builds
- **Incremental Builds**: Only rebuild changed pages (Docusaurus default)
- **Asset Optimization**: Compress images, minify JS/CSS

### References
- GitHub Pages Docs: https://docs.github.com/en/pages
- Docusaurus Deployment Guide: https://docusaurus.io/docs/deployment#deploying-to-github-pages

---

## Research Task 4: Accessibility Patterns for WCAG 2.1 AA Compliance in Docusaurus

### Decision
Implement **WCAG 2.1 AA** accessibility standards using Docusaurus built-in patterns and manual testing.

### Rationale
- **Constitutional Requirement**: WCAG 2.1 AA compliance is non-negotiable per constitution
- **Legal Compliance**: Required for educational institutions in many jurisdictions
- **Educational Access**: Ensures textbook is usable by students with disabilities
- **Default Support**: Docusaurus themes include semantic HTML, keyboard navigation, ARIA labels

### Key Accessibility Requirements

#### 1. Keyboard Navigation (SC-008 Success Criteria)
- All interactive elements accessible via Tab/Shift+Tab
- Skip to content link for screen reader users
- Focus indicators visible and high-contrast
- No keyboard traps in navigation or modals

#### 2. Screen Reader Support
- Semantic HTML5 elements (`<nav>`, `<main>`, `<article>`, `<aside>`)
- ARIA labels for icon-only buttons
- Alt text for all images and diagrams
- Heading hierarchy (H1 → H2 → H3, no skips)

#### 3. Color and Contrast
- Minimum contrast ratio 4.5:1 for normal text, 3:1 for large text
- Information not conveyed by color alone
- Dark mode must also meet contrast requirements

#### 4. Responsive and Zoom-Friendly
- Text reflow at 200% zoom without horizontal scroll (SC-004)
- Touch targets minimum 44x44 pixels for mobile
- No fixed font sizes; use relative units (rem, em)

### Testing Strategy
1. **Automated Testing**: Use `axe-core` and `pa11y` in CI pipeline
2. **Browser Extensions**: axe DevTools, WAVE for manual checks
3. **Screen Readers**: Test with NVDA (Windows), VoiceOver (Mac), JAWS (if available)
4. **Keyboard Only**: Navigate entire site without mouse
5. **Lighthouse Audit**: Target 90+ accessibility score (SC-003)

### Docusaurus Accessibility Features
- Built-in skip links
- Semantic HTML by default
- Configurable color schemes (high contrast support)
- Keyboard-accessible navigation menu
- ARIA landmarks and labels

### Common Pitfalls to Avoid
- Images without alt text
- Low-contrast color combinations
- Icon buttons without labels
- Autoplaying media without controls
- Forms without proper labels

### References
- WCAG 2.1 Guidelines: https://www.w3.org/WAI/WCAG21/quickref/
- Docusaurus Accessibility: https://docusaurus.io/docs/accessibility
- axe DevTools: https://www.deque.com/axe/devtools/

---

## Research Task 5: Dark Mode Implementation in Docusaurus Themes

### Decision
Use **Docusaurus built-in dark mode** with customized color palettes for the Physical AI brand.

### Rationale
- **User Preference**: Dark mode is standard in developer/technical documentation
- **Constitutional Alignment**: Personalized experience (AI-Native First principle)
- **Built-in Support**: Docusaurus includes automatic theme switching with no custom code
- **Accessibility**: Dark mode can reduce eye strain for some users

### Implementation Approach
1. **Theme Configuration**: Define light and dark color schemes in `custom.css`
2. **Default Theme**: Respect user's OS preference (prefers-color-scheme media query)
3. **Theme Switcher**: Docusaurus provides toggle button in navbar
4. **Persistence**: Theme choice saved to localStorage

### Color Palette Design Principles
- **Brand Consistency**: Align with Physical AI/Robotics theme (blues, teals, grays)
- **Contrast Compliance**: Ensure WCAG 2.1 AA ratios in both themes
- **Syntax Highlighting**: Use Prism themes optimized for code readability in each mode

### Custom CSS Variables
```css
/* Light Mode */
:root {
  --ifm-color-primary: #0066cc; /* Physical AI blue */
  --ifm-color-primary-dark: #005bb5;
  --ifm-background-color: #ffffff;
  --ifm-font-color-base: #1c1e21;
}

/* Dark Mode */
[data-theme='dark'] {
  --ifm-color-primary: #4da6ff; /* Lighter blue for dark bg */
  --ifm-color-primary-dark: #3399ff;
  --ifm-background-color: #1b1b1d;
  --ifm-font-color-base: #e3e3e3;
}
```

### Testing Requirements
- Verify contrast ratios in both modes
- Test theme switcher on all pages
- Ensure no FOUC (flash of unstyled content) on load
- Validate syntax highlighting readability

### References
- Docusaurus Theming: https://docusaurus.io/docs/styling-layout
- Color Contrast Checker: https://webaim.org/resources/contrastchecker/

---

## Research Task 6: i18n/Localization Setup for Future Urdu Translation

### Decision
Configure **Docusaurus i18n** structure for future Urdu translation (RTL language support).

### Rationale
- **Constitutional Requirement**: AI-Native First principle mandates Urdu support
- **Built-in Support**: Docusaurus has first-class i18n and RTL support
- **Incremental Rollout**: Structure prepared now; translations added incrementally
- **Zero Cost**: No external translation services required (human translation process)

### i18n Architecture
1. **Default Locale**: English (`en`)
2. **Additional Locale**: Urdu (`ur`) - RTL language
3. **Directory Structure**:
   ```
   i18n/
   └── ur/
       ├── docusaurus-plugin-content-docs/
       │   └── current/
       │       ├── module-01-intro-physical-ai/
       │       └── ... (mirrors docs/ structure)
       └── docusaurus-theme-classic/
           ├── navbar.json
           ├── footer.json
           └── ...
   ```

### RTL Support for Urdu
- **Layout Direction**: Automatic RTL layout when Urdu locale selected
- **Text Alignment**: Right-aligned text, flipped navigation
- **Icons**: Directional icons flipped (arrows, chevrons)
- **Testing**: Preview Urdu structure with placeholder content early

### Configuration in `docusaurus.config.js`
```javascript
module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ur'],
    localeConfigs: {
      en: {
        label: 'English',
        direction: 'ltr',
      },
      ur: {
        label: 'اردو',
        direction: 'rtl',
        htmlLang: 'ur-PK',
      },
    },
  },
};
```

### Translation Workflow (Future)
1. **Content Freeze**: Finalize English chapters before translation
2. **Translation Files**: Export Markdown to translation service or translators
3. **Review Process**: Subject matter experts review technical terms
4. **Deployment**: Publish Urdu content incrementally (module by module)

### MVP Approach
- **Phase 1** (Current): Set up i18n structure, keep Urdu empty
- **Phase 2** (Future): Translate homepage and Module 1 as proof of concept
- **Phase 3** (Future): Full translation of all 4 modules

### References
- Docusaurus i18n: https://docusaurus.io/docs/i18n/introduction
- RTL Support: https://docusaurus.io/docs/i18n/tutorial#translate-your-site

---

## Research Task 7: Lighthouse CI Integration for Automated Performance Testing

### Decision
Integrate **Lighthouse CI** into GitHub Actions workflow for automated performance, accessibility, and SEO audits.

### Rationale
- **Success Criteria Validation**: SC-003 requires specific Lighthouse scores (90+ A11y, 85+ Perf, 90+ BP, 100 SEO)
- **Continuous Monitoring**: Catch performance regressions before deployment
- **Free Tool**: Lighthouse CI is open source and runs in GitHub Actions at no cost
- **Actionable Reports**: Detailed recommendations for improvements

### Lighthouse CI Configuration
```yaml
# .github/workflows/lighthouse-ci.yml
name: Lighthouse CI

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - name: Run Lighthouse CI
        run: |
          npm install -g @lhci/cli
          lhci autorun
```

### Lighthouse CI Budget Configuration
```json
// lighthouserc.json
{
  "ci": {
    "collect": {
      "staticDistDir": "./build",
      "url": [
        "http://localhost/index.html",
        "http://localhost/docs/module-01-intro-physical-ai/chapter-01.html"
      ]
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.85}],
        "categories:accessibility": ["error", {"minScore": 0.90}],
        "categories:best-practices": ["error", {"minScore": 0.90}],
        "categories:seo": ["error", {"minScore": 1.0}]
      }
    },
    "upload": {
      "target": "temporary-public-storage"
    }
  }
}
```

### Key Metrics to Monitor
- **Performance**: First Contentful Paint, Largest Contentful Paint, Time to Interactive, Total Blocking Time
- **Accessibility**: Color contrast, ARIA usage, keyboard navigation, alt text
- **Best Practices**: HTTPS usage, console errors, deprecated APIs
- **SEO**: Meta descriptions, crawlability, structured data

### Enforcement Strategy
- **CI Check**: Lighthouse CI runs on every PR; must pass before merge
- **Thresholds**: Set minimum scores based on success criteria
- **Temporary Overrides**: Allow manual override with justification for specific pages

### MVP vs. Full Implementation
- **MVP**: Run Lighthouse manually during development; no CI integration yet
- **Full**: Automate in CI after initial site is functional (avoid blocking early development)

### References
- Lighthouse CI Docs: https://github.com/GoogleChrome/lighthouse-ci
- Lighthouse Scoring: https://web.dev/performance-scoring/

---

## Technology Stack Summary

| Component | Technology | Rationale |
|-----------|-----------|-----------|
| **Static Site Generator** | Docusaurus 3.x | Industry standard, MDX support, built-in i18n/dark mode |
| **Framework** | React 18+ | Required by Docusaurus; enables future interactive features |
| **Content Format** | Markdown + MDX | Simple authoring, supports embedded React components |
| **Search** | Algolia DocSearch (free tier) | Fast, zero-maintenance, free for open source |
| **Deployment** | GitHub Pages | Free, reliable, automated via GitHub Actions |
| **CI/CD** | GitHub Actions | Free for public repos, integrated with GitHub Pages |
| **Accessibility** | WCAG 2.1 AA + axe-core | Constitutional requirement, automated + manual testing |
| **Theming** | Docusaurus built-in (light/dark) | User preference support, brand customization |
| **i18n** | Docusaurus built-in | Urdu RTL support, incremental translation |
| **Performance Monitoring** | Lighthouse CI | Validates success criteria, continuous monitoring |
| **Package Manager** | npm or pnpm | Standard for Node.js projects; pnpm faster for CI |

---

## Unresolved Questions (None)

All technical decisions have been made with clear rationale. No "NEEDS CLARIFICATION" items remain from the Technical Context section. All choices align with constitutional principles and success criteria.

---

## Next Steps

1. ✅ **Research Complete**: All 7 research tasks documented
2. **Proceed to Phase 1**: Create data-model.md, contracts/, and quickstart.md
3. **Validate Decisions**: Ensure research aligns with spec success criteria
4. **Prepare for Implementation**: Use research findings to guide task generation in `/sp.tasks`

---

**Research Completed By**: Claude Sonnet 4.5
**Review Status**: Ready for Phase 1 - Design & Contracts
