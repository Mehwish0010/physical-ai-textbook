# Implementation Plan: Docusaurus Website with 4 Core Modules

**Branch**: `001-docusaurus-site-setup` | **Date**: 2025-12-08 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-docusaurus-site-setup/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Build a foundational Docusaurus-based static website for the Physical AI & Humanoid Robotics AI-Native Textbook featuring 4 core modules: (1) Introduction to Physical AI, (2) ROS 2 Fundamentals, (3) Simulation-First Learning, and (4) Hardware Deployment with NVIDIA Jetson. The site will provide hierarchical navigation, responsive design, search functionality, dark/light themes, and full accessibility (WCAG 2.1 AA). Deployed to GitHub Pages with zero infrastructure costs, the platform serves as the foundation for future AI-native features (chatbot tutor, RAG pipeline, progress tracking).

## Technical Context

**Language/Version**: Node.js 18+ / TypeScript 4.9+ (Docusaurus 3.x requirement)
**Primary Dependencies**:
- Docusaurus 3.x (static site generator)
- React 18+ (Docusaurus runtime)
- MDX (Markdown with JSX support)
- Algolia DocSearch (search integration - free tier for open source)

**Storage**:
- Markdown files for chapter content (file system)
- Static assets (images, diagrams) in `/static` directory
- No database required (static site architecture)

**Testing**:
- Jest + React Testing Library (Docusaurus default testing stack)
- Lighthouse CI for performance/accessibility validation
- Manual testing for navigation and responsive layouts

**Target Platform**:
- Web browsers (Chrome, Firefox, Safari, Edge - latest 2 versions)
- Deployment: GitHub Pages (static hosting)
- Mobile-responsive (320px to 4K displays)

**Project Type**: Web (static documentation site)

**Performance Goals**:
- Page load time <3 seconds on standard broadband
- Lighthouse scores: 90+ accessibility, 85+ performance, 90+ best practices, 100 SEO
- Search results <500ms response time
- Initial bundle size <5MB

**Constraints**:
- Zero infrastructure cost (GitHub Pages free tier)
- No backend services for MVP (static site only)
- Must support future Urdu localization structure
- WCAG 2.1 AA accessibility compliance (non-negotiable)
- Build must work on Windows, macOS, Linux

**Scale/Scope**:
- 4 core modules (top-level navigation)
- ~10-15 chapters per module (estimated 40-60 total chapters)
- 3-level navigation hierarchy (modules → chapters → sections)
- Initial English content, structure for Urdu translation
- Educational audience: students, educators, researchers

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Design Check

✅ **AI-Native First**: Site structure supports vector embedding (semantic HTML, structured content). Localization i18n folder prepared for Urdu. Search indexing enables future RAG integration.

✅ **Simulation-First Learning**: Module 3 dedicated to Gazebo and Isaac Sim. Site architecture allows future embedded simulation viewers.

✅ **Educational Open Access**: GitHub Pages deployment (free). Open source codebase. Clear MIT + CC-BY-NC licensing in footer. No paywalls.

✅ **Ethical AI Robotics**: Content structure focuses on beneficial robotics applications. No features enabling harmful use cases.

✅ **Solo-Founder Governance**: Architectural decisions documented in this plan. AI agent (Claude Code) operates under CLAUDE.md governance.

✅ **Sustainability & Free-Tier Infrastructure**: GitHub Pages ($0/month). Algolia DocSearch free tier for open source. Static architecture minimizes compute costs.

### Potential Violations

None identified. All architectural decisions align with constitutional principles.

## Project Structure

### Documentation (this feature)

```text
specs/001-docusaurus-site-setup/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (technology decisions)
├── data-model.md        # Phase 1 output (content structure model)
├── quickstart.md        # Phase 1 output (setup instructions)
├── contracts/           # Phase 1 output (Docusaurus config schemas)
│   ├── docusaurus.config.schema.yaml
│   ├── sidebar.schema.yaml
│   └── frontmatter.schema.yaml
├── checklists/
│   └── requirements.md  # Spec validation (already created)
└── spec.md              # Feature specification (already created)
```

### Source Code (repository root)

```text
# Web application structure (Docusaurus standard layout)

my-specify/  (project root)
├── docs/                      # Markdown content files
│   ├── intro.md              # Homepage content
│   ├── module-01-intro-physical-ai/
│   │   ├── _category_.json   # Module 1 metadata
│   │   ├── chapter-01.md
│   │   ├── chapter-02.md
│   │   └── ...
│   ├── module-02-ros2-fundamentals/
│   │   ├── _category_.json   # Module 2 metadata
│   │   └── ...
│   ├── module-03-simulation-learning/
│   │   ├── _category_.json   # Module 3 metadata
│   │   └── ...
│   └── module-04-jetson-deployment/
│       ├── _category_.json   # Module 4 metadata
│       └── ...
│
├── src/                       # Custom React components
│   ├── components/
│   │   ├── HomepageFeatures/
│   │   ├── ModuleCard/
│   │   └── ChapterProgress/  # Future: progress tracking
│   ├── css/
│   │   └── custom.css        # Theme customization
│   └── pages/
│       └── index.tsx         # Homepage layout
│
├── static/                    # Static assets
│   ├── img/
│   │   ├── logo.svg
│   │   ├── module-icons/
│   │   └── diagrams/
│   └── fonts/                # Custom fonts (if needed)
│
├── i18n/                      # Localization (prepared for Urdu)
│   └── ur/                   # Urdu translations (future)
│       ├── docusaurus-plugin-content-docs/
│       └── docusaurus-theme-classic/
│
├── docusaurus.config.js       # Main Docusaurus configuration
├── sidebars.js                # Navigation sidebar structure
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript configuration
└── .github/
    └── workflows/
        └── deploy.yml         # GitHub Actions CI/CD
```

**Structure Decision**:
Using Docusaurus standard web application structure (Option 2 variant from template). The `docs/` directory organizes content by module, with each module containing chapters as individual Markdown files. Custom React components in `src/` enable future interactive features while maintaining static site generation. The i18n/ structure prepares for Urdu translation per constitutional requirement. This layout supports both MVP delivery and future AI-native enhancements.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations detected. All architectural decisions align with constitutional principles and favor simplicity:
- Static site architecture (simplest viable approach)
- Standard Docusaurus conventions (no custom build system)
- File-based content management (no CMS complexity)
- Free-tier infrastructure (zero operational overhead)

## Phase 0: Research & Technology Decisions

**Status**: To be completed during plan execution

**Research Tasks**:
1. Docusaurus 3.x best practices for documentation sites
2. Algolia DocSearch integration for free-tier open source projects
3. GitHub Pages deployment workflow with GitHub Actions
4. Accessibility patterns for WCAG 2.1 AA compliance in Docusaurus
5. Dark mode implementation in Docusaurus themes
6. i18n/localization setup for future Urdu translation
7. Lighthouse CI integration for automated performance testing

**Output**: `research.md` with technology decisions and rationale

## Phase 1: Design & Contracts

**Status**: To be completed during plan execution

**Design Artifacts**:

1. **data-model.md**: Define content structure entities
   - Module (metadata, learning objectives, chapter sequence)
   - Chapter (frontmatter schema, content structure, navigation links)
   - Navigation menu (sidebar configuration)
   - Theme configuration (colors, fonts, layout)

2. **contracts/**: Configuration schemas
   - `docusaurus.config.schema.yaml`: Main config validation
   - `sidebar.schema.yaml`: Navigation structure validation
   - `frontmatter.schema.yaml`: Chapter metadata validation

3. **quickstart.md**: Developer setup instructions
   - Prerequisites (Node.js, pnpm/npm)
   - Installation steps
   - Local development server
   - Build and deployment process
   - Content authoring guidelines

**Output**: data-model.md, contracts/*, quickstart.md

## Phase 2: Implementation Tasks

**Status**: NOT created by /sp.plan - use `/sp.tasks` command

This phase is handled by the `/sp.tasks` command, which will generate actionable tasks based on this plan and the feature specification.

## Architectural Decisions

### ADR Candidates

Based on the planning process, the following decisions may warrant Architecture Decision Records (ADRs):

1. **Static Site Generation vs. Server-Side Rendering**
   - Decision: Static site generation (Docusaurus)
   - Rationale: Aligns with free-tier infrastructure requirement, simplifies deployment, maximizes performance
   - Trade-off: No dynamic personalization in MVP (acceptable; AI features added later)

2. **Algolia DocSearch vs. Custom Search**
   - Decision: Algolia DocSearch (pending research validation)
   - Rationale: Free tier for open source, proven performance, minimal maintenance
   - Trade-off: External dependency; if rejected, fallback to Docusaurus built-in search

3. **Monorepo vs. Separate Repos for Frontend/Backend**
   - Decision: Monorepo (static site only for MVP)
   - Rationale: No backend in MVP; future AI features can be added incrementally
   - Trade-off: Future refactoring if backend services grow significantly

📋 **Architectural decision detected**: Static site architecture with Algolia search and GitHub Pages deployment
   Document reasoning and tradeoffs? Run `/sp.adr static-site-architecture` after reviewing research findings.

## Risk Analysis

| Risk | Impact | Mitigation |
|------|--------|------------|
| Algolia DocSearch free tier rejection | Medium | Fallback to Docusaurus built-in search or local search plugin |
| GitHub Pages build limits exceeded | Low | Optimize build process; fallback to Vercel/Netlify free tiers |
| Accessibility compliance gaps | High | Use axe-core automated testing + manual review with screen readers |
| Urdu RTL layout issues | Medium | Test i18n early with placeholder Urdu content; Docusaurus supports RTL |
| Content structure doesn't scale to 60+ chapters | Low | Docusaurus handles large doc sites; optimize navigation with category grouping |

## Success Metrics (from Spec)

- [ ] SC-001: Navigate from homepage to any chapter in ≤3 clicks
- [ ] SC-002: Functional on Chrome, Firefox, Safari, Edge (latest 2 versions)
- [ ] SC-003: Lighthouse scores (90+ A11y, 85+ Perf, 90+ BP, 100 SEO)
- [ ] SC-004: Readable on 320px screens without horizontal scroll
- [ ] SC-005: Search results <500ms
- [ ] SC-006: Deployed to GitHub Pages with public URL
- [ ] SC-007: All 4 module pages load in <2 seconds
- [ ] SC-008: Keyboard-accessible navigation (WCAG 2.1 AA)
- [ ] SC-009: Build completes with bundle <5MB
- [ ] SC-010: 95% can identify current module from visual indicators

## Next Steps

1. ✅ **Plan created**: This file documents architectural approach
2. **Execute Phase 0**: Run research tasks and generate `research.md`
3. **Execute Phase 1**: Create design artifacts (data-model.md, contracts/, quickstart.md)
4. **Re-evaluate Constitution Check**: Ensure design aligns with principles
5. **Generate tasks**: Run `/sp.tasks` to create actionable implementation tasks
6. **Suggest ADR**: Prompt user to document static site architecture decision

---

## Post-Design Constitution Check

**Status**: ✅ Completed after Phase 1

### Design Validation Against Principles

✅ **AI-Native First**:
- **Research**: Algolia DocSearch provides searchable index (future RAG integration compatible)
- **Data Model**: Chapter frontmatter includes structured metadata for vector embedding
- **i18n**: Urdu localization structure implemented per constitutional requirement
- **Verdict**: Design fully supports AI-native capabilities

✅ **Simulation-First Learning**:
- **Content Structure**: Module 3 dedicated to Gazebo and Isaac Sim
- **MDX Support**: Allows future embedded simulation viewers in chapters
- **Contracts**: Frontmatter schema supports tagging simulation-related content
- **Verdict**: Architecture accommodates simulation-first pedagogy

✅ **Educational Open Access**:
- **Deployment**: GitHub Pages (free tier, zero infrastructure cost)
- **Licensing**: Footer includes MIT (code) and CC-BY-NC (content) per research.md
- **Accessibility**: WCAG 2.1 AA patterns documented in research.md and quickstart.md
- **Verdict**: All design decisions align with open access mandate

✅ **Ethical AI Robotics**:
- **Content Framework**: Data model supports chapters on ethical considerations (difficulty/tags)
- **No Harmful Features**: Static site with educational focus; no tracking or surveillance capabilities
- **Verdict**: Design supports ethical teaching, introduces no ethical risks

✅ **Solo-Founder Governance**:
- **Documentation**: All architectural decisions documented in plan.md and research.md
- **Change Control**: Git-based workflow allows founder to review all changes
- **AI Agent Alignment**: This plan created under CLAUDE.md governance
- **Verdict**: Governance model preserved in design

✅ **Sustainability & Free-Tier Infrastructure**:
- **Cost Analysis**:
  - GitHub Pages: $0/month
  - Algolia DocSearch: $0/month (free tier for open source)
  - GitHub Actions: $0/month (free for public repos)
  - **Total**: $0/month ✅
- **Resource Efficiency**: Static site minimizes compute; incremental builds reduce CI time
- **Verdict**: Design meets sustainability requirement (no costs exceed $0-10/month threshold)

### Complexity Audit

**Simplicity Score**: ✅ **Pass**

- **No Custom Build System**: Using Docusaurus standard conventions
- **No Database**: File-based content (Markdown)
- **No Backend Services**: Static site only (MVP)
- **No External Dependencies** (except free-tier Algolia): Minimized operational overhead
- **Standard Patterns**: Following Docusaurus best practices documented by Meta

**Unjustified Complexity**: None detected

**Justified Complexity** (minimal):
- **MDX over Plain Markdown**: Enables future interactive components (simulations, quizzes) without rewriting content
- **TypeScript over JavaScript**: Docusaurus 3.x default; provides type safety for React components
- **Algolia over Built-in Search**: Better UX for students; free tier; fallback documented if rejected

### Final Verdict

**✅ Constitution Compliance**: All 6 core principles satisfied by design

**✅ Sustainability Verified**: Zero infrastructure costs

**✅ Simplicity Maintained**: No over-engineering; standard Docusaurus patterns

**🚀 Ready for Implementation**: Design complete; proceed to `/sp.tasks` for task generation

---

**Design Reviewed By**: Claude Sonnet 4.5
**Date**: 2025-12-08
**Status**: Approved for Implementation
