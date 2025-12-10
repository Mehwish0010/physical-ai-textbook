# Physical AI & Humanoid Robotics Textbook

**Complete Docusaurus Website Template**

This directory contains the complete Docusaurus website structure for the Physical AI & Humanoid Robotics AI-Native Textbook.

## 📁 Directory Structure

```
website-template/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions CI/CD for automatic deployment
│
├── docs/                            # 📚 All textbook content (Markdown files)
│   ├── intro.md                    # Homepage/landing page content
│   ├── module-01-intro-physical-ai/
│   │   ├── _category_.json         # Module 1 metadata
│   │   └── chapter-01.md           # Sample chapter: What is Physical AI?
│   ├── module-02-ros2-fundamentals/
│   │   ├── _category_.json         # Module 2 metadata
│   │   └── chapter-01.md           # Sample chapter: Introduction to ROS 2
│   ├── module-03-simulation-learning/
│   │   ├── _category_.json         # Module 3 metadata
│   │   └── chapter-01.md           # Sample chapter: Why Simulation-First?
│   └── module-04-jetson-deployment/
│       ├── _category_.json         # Module 4 metadata
│       └── chapter-01.md           # Sample chapter: Introduction to NVIDIA Jetson
│
├── src/                             # ⚛️ React components and custom code
│   ├── components/
│   │   └── HomepageFeatures/       # Homepage feature cards
│   │       ├── index.tsx
│   │       └── styles.module.css
│   ├── css/
│   │   └── custom.css              # 🎨 Custom theme styles (colors, fonts)
│   └── pages/
│       ├── index.tsx               # Homepage layout
│       └── index.module.css
│
├── static/                          # 🖼️ Static assets (images, files, downloads)
│   └── img/
│       ├── logo.svg                # Site logo (light mode) - REPLACE WITH YOUR LOGO
│       ├── logo-dark.svg           # Site logo (dark mode) - REPLACE WITH YOUR LOGO
│       ├── favicon.ico             # Browser tab icon - REPLACE WITH YOUR FAVICON
│       └── module-icons/           # Icons for each module - ADD YOUR MODULE ICONS
│
├── i18n/                            # 🌍 Internationalization (Urdu translations)
│   └── ur/                         # Urdu locale directory (empty - ready for translation)
│
├── .gitignore                       # Git ignore rules
├── docusaurus.config.js             # ⚙️ Main Docusaurus configuration
├── package.json                     # Node.js dependencies
├── sidebars.js                      # 📑 Navigation sidebar configuration
├── tsconfig.json                    # TypeScript configuration
└── README.md                        # This file

```

## 🚀 Setup Instructions

### Option 1: Copy to Your Project Root (Recommended)

1. **Copy all files from this template to your repository root**:
   ```bash
   # From the my-specify directory
   cp -r specs/001-docusaurus-site-setup/website-template/* .
   cp -r specs/001-docusaurus-site-setup/website-template/.github .
   cp specs/001-docusaurus-site-setup/website-template/.gitignore .
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Update configuration**:
   - Edit `docusaurus.config.js`:
     - Replace `your-username` with your GitHub username
     - Replace `physical-ai-textbook` with your repository name
     - Update `url` and `baseUrl` for your GitHub Pages URL

4. **Start development server**:
   ```bash
   npm start
   ```

5. **Access your site**:
   Open `http://localhost:3000` in your browser

### Option 2: Use as Reference

Keep this template in the `specs/` directory and refer to it when building your own Docusaurus site from scratch.

## 📝 Content Guidelines

### Adding New Chapters

1. Navigate to the appropriate module directory:
   ```bash
   cd docs/module-01-intro-physical-ai/
   ```

2. Create a new chapter file:
   ```bash
   touch chapter-02.md
   ```

3. Add frontmatter and content (see existing chapters for examples):
   ```markdown
   ---
   id: chapter-02
   title: Your Chapter Title
   description: Brief description for SEO (50-160 characters)
   sidebar_position: 2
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

### Adding New Modules

1. Create module directory:
   ```bash
   mkdir docs/module-05-new-topic
   ```

2. Add category metadata:
   ```json
   // docs/module-05-new-topic/_category_.json
   {
     "label": "Module 5: New Topic",
     "position": 6,
     "link": {
       "type": "generated-index",
       "description": "Description of this module"
     }
   }
   ```

3. Add chapters to the new module directory

## 🎨 Customization

### Change Theme Colors

Edit `src/css/custom.css`:

```css
:root {
  --ifm-color-primary: #YOUR-COLOR;  /* Change this hex code */
}

[data-theme='dark'] {
  --ifm-color-primary: #YOUR-DARK-COLOR;
}
```

### Update Logo

Replace these files in `static/img/`:
- `logo.svg` (light mode logo)
- `logo-dark.svg` (dark mode logo)
- `favicon.ico` (browser tab icon)

### Modify Navigation

Edit `sidebars.js` to customize the sidebar structure (current: auto-generated from docs/ structure).

## 📦 Building for Production

```bash
# Create optimized production build
npm run build

# Test production build locally
npm run serve
```

Output will be in the `build/` directory.

## 🚀 Deployment to GitHub Pages

### Automatic Deployment (Recommended)

The `.github/workflows/deploy.yml` file is configured for automatic deployment:

1. Push your code to the `main` branch
2. GitHub Actions automatically builds and deploys
3. Site will be available at `https://your-username.github.io/your-repo/`

### Enable GitHub Pages

1. Go to your repository settings on GitHub
2. Navigate to "Pages" section
3. Set source to "GitHub Actions"
4. Wait 3-5 minutes for first deployment

## 🔍 What's Included

- ✅ **4 Module Structure**: Pre-configured with Physical AI, ROS 2, Simulation, and Jetson modules
- ✅ **Sample Content**: One chapter per module demonstrating structure
- ✅ **Custom Theme**: Physical AI blue color scheme with dark mode
- ✅ **Responsive Design**: Mobile-friendly layout
- ✅ **i18n Ready**: Urdu localization structure prepared
- ✅ **SEO Optimized**: Proper meta tags and Open Graph configuration
- ✅ **Accessibility**: WCAG 2.1 AA compliant patterns
- ✅ **CI/CD**: GitHub Actions workflow for automatic deployment

## 📚 Next Steps

1. ✅ **You are here**: Template created
2. **Copy to root**: Move files to your project root directory
3. **Install**: Run `npm install`
4. **Customize**: Update config, logos, and colors
5. **Add Content**: Write chapters for each module
6. **Deploy**: Push to GitHub and enable GitHub Pages

## 🆘 Need Help?

- **Docusaurus Docs**: https://docusaurus.io/docs
- **Quickstart Guide**: See `specs/001-docusaurus-site-setup/quickstart.md`
- **Data Model**: See `specs/001-docusaurus-site-setup/data-model.md`
- **Research Decisions**: See `specs/001-docusaurus-site-setup/research.md`

## 📄 License

- **Code**: MIT License
- **Content**: CC-BY-NC 4.0

---

**Built with ❤️ by Mehwish Fatima**  
**Powered by Docusaurus**
