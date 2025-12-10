# Data Model: Docusaurus Website Content Structure

**Feature**: 001-docusaurus-site-setup
**Date**: 2025-12-08
**Phase**: Phase 1 - Design & Contracts

## Overview

This document defines the data entities and their relationships for the Physical AI & Humanoid Robotics AI-Native Textbook website. Since this is a static site, "data" refers to content structure, configuration, and metadata rather than database schemas.

---

## Entity 1: Module

**Description**: A top-level learning module representing a major section of the textbook curriculum. There are exactly 4 modules in the system.

### Attributes

| Field | Type | Required | Description | Validation Rules |
|-------|------|----------|-------------|------------------|
| `id` | string | Yes | Unique identifier (slug format) | Pattern: `module-\d{2}-[a-z-]+` (e.g., `module-01-intro-physical-ai`) |
| `title` | string | Yes | Display name of the module | Max 60 characters |
| `description` | string | Yes | Brief summary of module content | Max 200 characters |
| `learningObjectives` | string[] | Yes | List of learning goals for the module | 3-5 objectives, each max 100 chars |
| `position` | number | Yes | Display order in navigation (1-4) | Integer 1-4, unique across modules |
| `icon` | string | No | Path to module icon image | Relative path in `/static/img/module-icons/` |
| `estimatedHours` | number | No | Expected time to complete module | Positive integer |
| `prerequisites` | string[] | No | Module IDs that should be completed first | Array of valid module IDs |

### Example Instance (Module 1)

```json
{
  "id": "module-01-intro-physical-ai",
  "title": "Introduction to Physical AI & Humanoid Robotics",
  "description": "Foundational concepts of Physical AI, humanoid robotics, and the integration of AI with the physical world.",
  "learningObjectives": [
    "Understand the fundamentals of Physical AI",
    "Identify key components of humanoid robotic systems",
    "Recognize real-world applications of Physical AI",
    "Grasp ethical considerations in robotics development"
  ],
  "position": 1,
  "icon": "/img/module-icons/physical-ai.svg",
  "estimatedHours": 12,
  "prerequisites": []
}
```

### File Representation

Modules are represented by:
1. **Directory**: `docs/module-01-intro-physical-ai/`
2. **Category Metadata**: `docs/module-01-intro-physical-ai/_category_.json`

```json
// docs/module-01-intro-physical-ai/_category_.json
{
  "label": "Module 1: Introduction to Physical AI",
  "position": 1,
  "link": {
    "type": "generated-index",
    "description": "Foundational concepts of Physical AI, humanoid robotics, and the integration of AI with the physical world."
  },
  "customProps": {
    "icon": "/img/module-icons/physical-ai.svg",
    "estimatedHours": 12,
    "learningObjectives": [
      "Understand the fundamentals of Physical AI",
      "Identify key components of humanoid robotic systems",
      "Recognize real-world applications of Physical AI",
      "Grasp ethical considerations in robotics development"
    ]
  }
}
```

### Relationships

- **One-to-Many**: Module → Chapters (1 module contains 10-15 chapters)
- **Sequential**: Modules have a defined order (position 1-4)

---

## Entity 2: Chapter

**Description**: An individual learning unit within a module, represented as a single Markdown file.

### Attributes

| Field | Type | Required | Description | Validation Rules |
|-------|------|----------|-------------|------------------|
| `id` | string | Yes | Unique identifier (filename without .md) | Pattern: `chapter-\d{2}` (e.g., `chapter-01`) |
| `title` | string | Yes | Display title of the chapter | Max 80 characters |
| `description` | string | Yes | Brief chapter summary (for SEO) | Max 160 characters |
| `moduleId` | string | Yes | Parent module identifier | Must reference existing module |
| `position` | number | Yes | Order within the module (1-N) | Positive integer, unique within module |
| `keywords` | string[] | No | SEO keywords | 3-10 keywords relevant to content |
| `lastUpdated` | date | Yes | Last modification date | ISO 8601 format |
| `author` | string | No | Chapter author name | Default: "Mehwish Fatima" |
| `estimatedMinutes` | number | No | Expected reading time | Positive integer (5-60 mins) |
| `difficulty` | enum | No | Complexity level | One of: `beginner`, `intermediate`, `advanced` |
| `prerequisites` | string[] | No | Chapter IDs that should be read first | Array of valid chapter IDs |

### Frontmatter Schema (Markdown Headers)

Every chapter Markdown file includes YAML frontmatter with these fields:

```yaml
---
id: chapter-01
title: What is Physical AI?
description: Introduction to Physical AI concepts and their real-world applications in robotics and autonomous systems.
sidebar_position: 1
keywords:
  - physical ai
  - humanoid robotics
  - embodied intelligence
  - autonomous systems
lastUpdated: 2025-12-08
author: Mehwish Fatima
estimatedMinutes: 15
difficulty: beginner
---
```

### File Representation

Chapters are Markdown files within module directories:

```
docs/module-01-intro-physical-ai/chapter-01.md
```

### Content Structure

Each chapter should follow this structure:

```markdown
---
[frontmatter as above]
---

# {Chapter Title}

## Introduction
[Brief overview of chapter content]

## Section 1: Main Concept
[Content with explanations, examples, diagrams]

## Section 2: Practical Applications
[Real-world examples, code snippets, simulations]

## Key Takeaways
- Bullet point summary
- Main concepts reinforced

## Practice Exercises
1. Exercise 1
2. Exercise 2

## Further Reading
- Resource 1
- Resource 2

---

**Next**: [Chapter 2: {Title}](./chapter-02.md)
```

### Relationships

- **Many-to-One**: Chapter → Module (each chapter belongs to exactly one module)
- **Sequential**: Chapters within a module are ordered by `sidebar_position`
- **Navigation**: Previous/Next links connect chapters sequentially

---

## Entity 3: Navigation Menu (Sidebar)

**Description**: Hierarchical navigation structure displayed in the site sidebar, generated from module/chapter organization.

### Attributes

| Field | Type | Required | Description | Validation Rules |
|-------|------|----------|-------------|------------------|
| `type` | enum | Yes | Sidebar generation mode | One of: `autogenerated`, `custom` |
| `dirName` | string | Yes (if autogenerated) | Root directory for sidebar items | Path relative to `docs/` |
| `items` | array | Yes (if custom) | Manual sidebar item definitions | Array of sidebar items |

### Auto-Generated Sidebar (Recommended)

```javascript
// sidebars.js
module.exports = {
  tutorialSidebar: [
    {
      type: 'autogenerated',
      dirName: '.', // Generate from all docs/ content
    },
  ],
};
```

### Custom Sidebar (Alternative)

```javascript
// sidebars.js (if manual control needed)
module.exports = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Module 1: Introduction to Physical AI',
      link: {
        type: 'generated-index',
      },
      items: [
        'module-01-intro-physical-ai/chapter-01',
        'module-01-intro-physical-ai/chapter-02',
        // ...
      ],
    },
    {
      type: 'category',
      label: 'Module 2: ROS 2 Fundamentals',
      items: [
        'module-02-ros2-fundamentals/chapter-01',
        // ...
      ],
    },
    // Modules 3 & 4...
  ],
};
```

### Sidebar Behavior

- **Collapsible Categories**: Modules can expand/collapse to show/hide chapters
- **Active Highlighting**: Current page is highlighted in sidebar
- **Scroll to Active**: Sidebar automatically scrolls to show active chapter
- **Responsive**: Collapses to hamburger menu on mobile

### Relationships

- **Reflects**: Navigation menu mirrors the Module → Chapter hierarchy
- **Synchronized**: Auto-generated sidebar stays in sync with file structure

---

## Entity 4: Page Metadata (SEO & Social Sharing)

**Description**: Metadata for search engine optimization and social media sharing, configured globally and per-page.

### Global Configuration

```javascript
// docusaurus.config.js
module.exports = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'AI-Native Textbook for Simulation-First Learning',
  url: 'https://<username>.github.io',
  baseUrl: '/<repo>/',
  favicon: 'img/favicon.ico',
  organizationName: '<username>',
  projectName: '<repo>',

  metadata: [
    {name: 'keywords', content: 'physical ai, robotics, ros2, gazebo, isaac sim, jetson'},
    {name: 'author', content: 'Mehwish Fatima'},
  ],

  themeConfig: {
    metadata: [
      {property: 'og:type', content: 'website'},
      {property: 'og:image', content: '/img/og-image.png'},
      {name: 'twitter:card', content: 'summary_large_image'},
    ],
  },
};
```

### Per-Page Metadata (Frontmatter)

```yaml
---
title: What is Physical AI?
description: Introduction to Physical AI concepts and their real-world applications
image: /img/chapters/physical-ai-overview.png
keywords: [physical ai, embodied intelligence, autonomous systems]
---
```

### Open Graph Tags (Auto-Generated)

Docusaurus automatically generates:
- `og:title` (from page title)
- `og:description` (from description)
- `og:url` (from page URL)
- `og:image` (from image or global default)

### SEO Best Practices

- **Title Format**: `{Chapter Title} | {Module Title} | {Site Title}`
- **Description Length**: 120-160 characters (meta description sweet spot)
- **Heading Hierarchy**: H1 → H2 → H3 (no skips)
- **Canonical URLs**: Auto-generated by Docusaurus
- **Structured Data**: Consider adding JSON-LD for educational content (future enhancement)

---

## Entity 5: Theme Configuration

**Description**: Visual customization and branding for the website, including colors, fonts, and layout.

### Attributes

| Field | Type | Required | Description | Validation Rules |
|-------|------|----------|-------------|------------------|
| `colorMode` | object | Yes | Light/dark mode settings | Contains `defaultMode`, `disableSwitch`, `respectPrefersColorScheme` |
| `primaryColor` | string | Yes | Brand primary color | Hex color code (e.g., `#0066cc`) |
| `secondaryColor` | string | No | Accent color | Hex color code |
| `fontFamily` | string | No | Body text font | Font stack or Google Fonts import |
| `codeTheme` | object | Yes | Syntax highlighting themes | Light and dark Prism themes |

### Configuration

```javascript
// docusaurus.config.js
module.exports = {
  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Physical AI Textbook',
      logo: {
        alt: 'Physical AI Logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Modules',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/<username>/<repo>',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Modules',
          items: [
            {label: 'Module 1: Intro to Physical AI', to: '/docs/module-01-intro-physical-ai'},
            {label: 'Module 2: ROS 2 Fundamentals', to: '/docs/module-02-ros2-fundamentals'},
            {label: 'Module 3: Simulation Learning', to: '/docs/module-03-simulation-learning'},
            {label: 'Module 4: Jetson Deployment', to: '/docs/module-04-jetson-deployment'},
          ],
        },
        {
          title: 'License',
          items: [
            {label: 'Code: MIT License', href: 'https://opensource.org/licenses/MIT'},
            {label: 'Content: CC-BY-NC', href: 'https://creativecommons.org/licenses/by-nc/4.0/'},
          ],
        },
        {
          title: 'Contact',
          items: [
            {label: 'GitHub', href: 'https://github.com/<username>/<repo>'},
            {label: 'Email', href: 'mailto:mehwish@example.com'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Mehwish Fatima. Built with Docusaurus.`,
    },
    prism: {
      theme: require('prism-react-renderer/themes/github'),
      darkTheme: require('prism-react-renderer/themes/dracula'),
      additionalLanguages: ['python', 'bash', 'yaml', 'json'],
    },
  },
};
```

### Custom CSS Variables

```css
/* src/css/custom.css */

/* Light Mode */
:root {
  --ifm-color-primary: #0066cc;
  --ifm-color-primary-dark: #005bb5;
  --ifm-color-primary-darker: #00519e;
  --ifm-color-primary-darkest: #003d75;
  --ifm-color-primary-light: #1a75d6;
  --ifm-color-primary-lighter: #3385db;
  --ifm-color-primary-lightest: #66a3e5;

  --ifm-code-font-size: 95%;
  --ifm-font-family-base: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Dark Mode */
[data-theme='dark'] {
  --ifm-color-primary: #4da6ff;
  --ifm-color-primary-dark: #3399ff;
  --ifm-color-primary-darker: #1a8cff;
  --ifm-color-primary-darkest: #0066cc;
  --ifm-color-primary-light: #66b3ff;
  --ifm-color-primary-lighter: #80c0ff;
  --ifm-color-primary-lightest: #b3d9ff;

  --ifm-background-color: #1b1b1d;
  --ifm-font-color-base: #e3e3e3;
}
```

---

## Data Flow & Relationships

```
Module (4 total)
  └── _category_.json (metadata)
  └── Chapter (10-15 per module)
      └── {chapter-id}.md (Markdown file)
          ├── Frontmatter (metadata)
          └── Content (MDX with React components)

Navigation Menu (Sidebar)
  └── Auto-generated from Module/Chapter structure
  └── Reflects hierarchy in sidebar.js

Theme Configuration
  └── docusaurus.config.js (global settings)
  └── custom.css (color overrides)
  └── Applied to all pages

Page Metadata
  └── Global (docusaurus.config.js)
  └── Per-page (frontmatter)
  └── Merged for final HTML meta tags
```

---

## Validation Rules Summary

| Entity | Key Validations |
|--------|----------------|
| **Module** | Exactly 4 modules; unique positions 1-4; valid slug pattern |
| **Chapter** | Unique position within module; valid frontmatter schema; required title/description |
| **Sidebar** | Valid dirName or items array; no broken links; collapsible categories |
| **Metadata** | Valid URLs; description 120-160 chars; proper Open Graph tags |
| **Theme** | Valid hex colors; accessible contrast ratios; supported Prism languages |

---

## Entity Lifecycle

### Module Lifecycle
1. **Created**: New module directory + `_category_.json` file
2. **Populated**: Chapters added to module directory
3. **Published**: Module appears in navigation when first chapter exists
4. **Updated**: Metadata changes reflected in `_category_.json`

### Chapter Lifecycle
1. **Drafted**: Markdown file created with frontmatter
2. **Written**: Content added following structure guidelines
3. **Reviewed**: Quality check for accuracy, clarity, accessibility
4. **Published**: File committed to repository, triggers rebuild
5. **Updated**: Modify content, update `lastUpdated` date, republish

---

## Future Enhancements (Out of Scope for MVP)

- **User Progress Tracking**: Store chapter completion status (requires backend)
- **Interactive Quizzes**: Embed quiz components in chapters (MDX capability)
- **Chapter Ratings**: Allow students to rate chapter usefulness (requires backend)
- **Discussion Forums**: Per-chapter comment threads (separate feature)
- **Bookmarks**: Save favorite chapters (localStorage or backend)

---

**Data Model Completed By**: Claude Sonnet 4.5
**Status**: Ready for contract schema generation
