# Quickstart Guide: Physical AI Textbook Website

**Feature**: 001-docusaurus-site-setup
**Last Updated**: 2025-12-08
**Target Audience**: Developers setting up the Docusaurus website locally

## Overview

This guide walks you through setting up the Physical AI & Humanoid Robotics AI-Native Textbook website on your local machine for development and content authoring.

---

## Prerequisites

### Required Software

| Tool | Version | Purpose | Installation |
|------|---------|---------|--------------|
| **Node.js** | 18.0 or higher | JavaScript runtime | [nodejs.org](https://nodejs.org/) |
| **npm** | 8.0 or higher | Package manager (bundled with Node.js) | Comes with Node.js |
| **Git** | 2.30 or higher | Version control | [git-scm.com](https://git-scm.com/) |
| **Code Editor** | Any | VS Code recommended | [code.visualstudio.com](https://code.visualstudio.com/) |

### Verify Installation

```bash
# Check Node.js version
node --version
# Should output: v18.x.x or higher

# Check npm version
npm --version
# Should output: 8.x.x or higher

# Check Git version
git --version
# Should output: git version 2.x.x or higher
```

### Optional but Recommended

- **pnpm** (faster alternative to npm): `npm install -g pnpm`
- **VS Code Extensions**:
  - MDX (for Markdown + JSX support)
  - Prettier (code formatting)
  - ESLint (linting)

---

## Initial Setup

### Step 1: Clone the Repository

```bash
# Clone the repository (replace with actual repo URL)
git clone https://github.com/<username>/physical-ai-textbook.git

# Navigate to project directory
cd physical-ai-textbook
```

### Step 2: Install Dependencies

```bash
# Using npm (default)
npm install

# OR using pnpm (faster)
pnpm install
```

**Expected Output**: Dependencies install in `node_modules/` directory (~200MB).

### Step 3: Start Development Server

```bash
# Start local development server
npm start

# OR with pnpm
pnpm start
```

**Expected Output**:
```
[INFO] Starting the development server...
[SUCCESS] Docusaurus website is running at http://localhost:3000/

✔ Client
  Compiled successfully in 5.23s
```

**Access**: Open browser to `http://localhost:3000`

---

## Development Workflow

### Local Development Server

The development server provides:
- **Hot Reload**: Changes to Markdown/code instantly reflected in browser
- **Fast Refresh**: React components update without full page reload
- **Error Overlay**: Build errors displayed directly in browser

```bash
# Start server (runs on port 3000 by default)
npm start

# Stop server: Ctrl+C in terminal
```

### Building for Production

```bash
# Create optimized production build
npm run build

# Output directory: build/
```

**Build Process**:
1. Compiles TypeScript/JSX to JavaScript
2. Bundles assets (JS, CSS, images)
3. Generates static HTML for all pages
4. Optimizes images and minifies code
5. Creates sitemap and SEO metadata

**Build Time**: ~30-60 seconds for initial build (incremental builds faster)

### Serving Production Build Locally

```bash
# Build and serve production bundle
npm run serve

# Access at http://localhost:3000
```

**Use Case**: Test production build before deploying to GitHub Pages.

---

## Project Structure

```
physical-ai-textbook/
├── docs/                      # Markdown content (EDIT HERE)
│   ├── intro.md              # Homepage content
│   ├── module-01-intro-physical-ai/
│   │   ├── _category_.json   # Module 1 metadata
│   │   ├── chapter-01.md     # Chapter Markdown files
│   │   └── ...
│   ├── module-02-ros2-fundamentals/
│   ├── module-03-simulation-learning/
│   └── module-04-jetson-deployment/
│
├── src/                       # Custom React components
│   ├── components/
│   │   └── HomepageFeatures/
│   ├── css/
│   │   └── custom.css        # Theme customization (EDIT HERE)
│   └── pages/
│       └── index.tsx         # Homepage layout
│
├── static/                    # Static assets (images, files)
│   ├── img/
│   │   ├── logo.svg
│   │   ├── favicon.ico
│   │   └── module-icons/
│   └── files/                # Downloadable resources
│
├── i18n/                      # Localization (Urdu translations)
│   └── ur/
│
├── docusaurus.config.js       # Main configuration (EDIT CAREFULLY)
├── sidebars.js                # Navigation structure
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
└── .github/
    └── workflows/
        └── deploy.yml         # CI/CD for GitHub Pages
```

### Key Files to Edit

| File | Purpose | When to Edit |
|------|---------|--------------|
| `docs/**/*.md` | Chapter content | Adding/editing chapters |
| `docs/**/_category_.json` | Module metadata | Changing module titles/descriptions |
| `src/css/custom.css` | Colors, fonts, styling | Customizing theme appearance |
| `static/img/` | Images, icons | Adding visual assets |
| `docusaurus.config.js` | Site-wide settings | Rare (only for config changes) |
| `sidebars.js` | Navigation menu | Only if using manual sidebar |

---

## Creating Content

### Adding a New Chapter

1. **Navigate to module directory**:
   ```bash
   cd docs/module-01-intro-physical-ai/
   ```

2. **Create new Markdown file**:
   ```bash
   # Use sequential numbering (chapter-01, chapter-02, ...)
   touch chapter-03.md
   ```

3. **Add frontmatter**:
   ```markdown
   ---
   id: chapter-03
   title: Your Chapter Title
   description: Brief summary for SEO (50-160 characters)
   sidebar_position: 3
   keywords:
     - keyword1
     - keyword2
   lastUpdated: 2025-12-08
   estimatedMinutes: 20
   difficulty: beginner
   ---

   # Your Chapter Title

   Your content here...
   ```

4. **Write content** using Markdown (see [Markdown Guide](#markdown-syntax-reference))

5. **Preview**: Save file → browser auto-refreshes

### Adding a New Module

1. **Create module directory**:
   ```bash
   mkdir docs/module-05-new-topic
   ```

2. **Add category metadata**:
   ```bash
   # docs/module-05-new-topic/_category_.json
   {
     "label": "Module 5: New Topic",
     "position": 5,
     "link": {
       "type": "generated-index",
       "description": "Module description here"
     }
   }
   ```

3. **Add first chapter**: `docs/module-05-new-topic/chapter-01.md`

4. **Update navigation**: Sidebar auto-updates if using autogenerated mode

### Adding Images

1. **Add image file**:
   ```bash
   # Place in static/img/ directory
   cp /path/to/diagram.png static/img/diagrams/
   ```

2. **Reference in Markdown**:
   ```markdown
   ![Diagram Description](/img/diagrams/diagram.png)
   ```

3. **Image best practices**:
   - Use descriptive alt text for accessibility
   - Optimize images (< 500KB recommended)
   - Use SVG for icons/diagrams when possible
   - Store in logical subdirectories (/img/diagrams/, /img/screenshots/, etc.)

---

## Customizing Theme

### Changing Colors

Edit `src/css/custom.css`:

```css
/* Light Mode */
:root {
  --ifm-color-primary: #0066cc; /* Change this hex code */
  --ifm-color-primary-dark: #005bb5;
  /* ... other shades auto-generated from primary */
}

/* Dark Mode */
[data-theme='dark'] {
  --ifm-color-primary: #4da6ff;
  /* ... */
}
```

**Color Tools**:
- [Coolors.co](https://coolors.co/) - Generate color palettes
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) - Verify accessibility

### Changing Fonts

Edit `src/css/custom.css`:

```css
:root {
  --ifm-font-family-base: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --ifm-font-family-monospace: 'Fira Code', 'Courier New', monospace;
}
```

**Google Fonts**:
1. Import in `docusaurus.config.js`:
   ```javascript
   stylesheets: [
     'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap',
   ],
   ```
2. Reference in `custom.css` as shown above

### Changing Logo

1. **Replace logo files**:
   ```bash
   # Light mode logo
   cp new-logo.svg static/img/logo.svg

   # Dark mode logo
   cp new-logo-dark.svg static/img/logo-dark.svg
   ```

2. **Update config** (if changing dimensions):
   ```javascript
   // docusaurus.config.js
   navbar: {
     logo: {
       alt: 'Physical AI Logo',
       src: 'img/logo.svg',
       srcDark: 'img/logo-dark.svg',
       width: 32,  // Adjust as needed
       height: 32,
     },
   },
   ```

---

## Testing & Quality

### Running Build Checks

```bash
# Test production build
npm run build

# Check for broken links
npm run build -- --fail-on-warning

# Serve production build locally
npm run serve
```

### Accessibility Testing

1. **Install Lighthouse CI** (optional):
   ```bash
   npm install -g @lhci/cli
   ```

2. **Run Lighthouse audit**:
   ```bash
   # Build first
   npm run build

   # Run Lighthouse
   lhci autorun
   ```

3. **Target Scores** (from success criteria):
   - Accessibility: 90+
   - Performance: 85+
   - Best Practices: 90+
   - SEO: 100

### Manual Accessibility Checks

- **Keyboard Navigation**: Navigate site using only Tab/Shift+Tab/Enter
- **Screen Reader**: Test with NVDA (Windows) or VoiceOver (Mac)
- **Color Contrast**: Use browser DevTools or WebAIM checker
- **Zoom Test**: Zoom to 200% and verify no horizontal scroll

---

## Deployment

### GitHub Pages Deployment

**Prerequisites**:
- GitHub repository created
- GitHub Actions enabled

**Configuration** (already set up in `.github/workflows/deploy.yml`):

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

# ... (see deploy.yml for full workflow)
```

**Deploy Process**:

1. **Push to main branch**:
   ```bash
   git add .
   git commit -m "Update content"
   git push origin main
   ```

2. **GitHub Actions runs automatically**:
   - Installs dependencies
   - Runs `npm run build`
   - Deploys to `gh-pages` branch

3. **Access deployed site**:
   - URL: `https://<username>.github.io/<repo>/`
   - Custom domain: Configure in GitHub Settings > Pages

**Deployment Time**: 3-5 minutes (check Actions tab for status)

### Troubleshooting Deployment

| Error | Solution |
|-------|----------|
| Build fails | Check Actions logs for errors; fix locally first |
| 404 on all pages | Verify `baseUrl` in `docusaurus.config.js` |
| Assets not loading | Check `url` and `baseUrl` configuration |
| Site shows old content | Clear browser cache; wait 5 minutes for CDN |

---

## Common Tasks

### Update Multiple Chapters

```bash
# Use find + sed for bulk updates (careful!)
find docs/ -name "*.md" -exec sed -i 's/old-term/new-term/g' {} +
```

### Generate Table of Contents

Docusaurus auto-generates TOC from H2/H3 headings. To disable for specific chapter:

```yaml
---
hide_table_of_contents: true
---
```

### Add Code Syntax Highlighting

Docusaurus supports many languages. Add more in `docusaurus.config.js`:

```javascript
prism: {
  additionalLanguages: ['python', 'bash', 'cpp', 'rust'],
},
```

Use in Markdown:
````markdown
```python
def hello_world():
    print("Hello, Physical AI!")
```
````

### Embed React Components in Markdown

Use MDX to embed custom components:

```markdown
import CustomComponent from '@site/src/components/CustomComponent';

# Chapter Title

<CustomComponent prop="value" />

Regular Markdown continues here...
```

---

## Markdown Syntax Reference

### Headings

```markdown
# H1 - Page Title (use once per page)
## H2 - Major Section
### H3 - Subsection
#### H4 - Minor Section (use sparingly)
```

### Text Formatting

```markdown
**Bold text**
*Italic text*
`inline code`
~~Strikethrough~~
```

### Lists

```markdown
# Unordered list
- Item 1
- Item 2
  - Nested item

# Ordered list
1. First
2. Second
3. Third
```

### Links and Images

```markdown
[Link text](https://example.com)
[Internal link](./chapter-02.md)

![Image alt text](/img/diagram.png)
```

### Code Blocks

````markdown
```python
# Code with syntax highlighting
def function():
    return True
```
````

### Callouts (Admonitions)

```markdown
:::note
This is a note callout
:::

:::tip
Helpful tip for students
:::

:::warning
Important warning
:::

:::danger
Critical information
:::
```

### Tables

```markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Data 1   | Data 2   | Data 3   |
| Data 4   | Data 5   | Data 6   |
```

---

## Troubleshooting

### Common Issues

| Problem | Solution |
|---------|----------|
| **Port 3000 already in use** | Run on different port: `npm start -- --port 3001` |
| **Module not found errors** | Delete `node_modules/` and run `npm install` again |
| **Changes not showing** | Hard refresh browser: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac) |
| **Build hangs** | Increase Node memory: `NODE_OPTIONS=--max-old-space-size=4096 npm run build` |
| **Sidebar not updating** | Check `_category_.json` syntax; restart dev server |

### Getting Help

- **Docusaurus Docs**: https://docusaurus.io/docs
- **Discord Community**: https://discord.gg/docusaurus
- **GitHub Issues**: Open issue in this repository
- **Stack Overflow**: Tag questions with `docusaurus`

---

## Next Steps

After completing this quickstart:

1. ✅ Local development environment working
2. **Read**: [Data Model Documentation](./data-model.md) to understand content structure
3. **Review**: [Configuration Schemas](./contracts/) for validation rules
4. **Start Creating**: Add chapters to Module 1 following frontmatter schema
5. **Customize**: Update theme colors and logo in `src/css/custom.css` and `static/img/`
6. **Test**: Run `npm run build` before pushing to ensure no errors
7. **Deploy**: Push to `main` branch to trigger GitHub Pages deployment

---

**Questions?** Refer to the [research.md](./research.md) for technology decisions and best practices.

**Ready to Implement?** Run `/sp.tasks` to generate actionable implementation tasks.
