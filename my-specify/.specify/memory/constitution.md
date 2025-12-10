<!--
SYNC IMPACT REPORT
==================
Version Change: Initial → 1.0.0
Modified Principles: All (initial creation)
Added Sections: All 6 core principles + Technology Stack + Development Workflow + Governance
Removed Sections: None
Templates Requiring Updates:
  ✅ plan-template.md - Constitution Check section aligns with principles
  ✅ spec-template.md - User story prioritization aligns with educational access principle
  ✅ tasks-template.md - Task categorization supports AI-native and simulation-first approach
Follow-up TODOs: None - all placeholders filled
-->

# Physical AI & Humanoid Robotics AI-Native Textbook Constitution

**Project Type**: AI-Native Technical Textbook
**Platform**: Docusaurus + Spec-Kit Plus
**Author**: Mehwish Fatima
**Mode**: Solo Hackathon Project (Panaversity Hackathon I)
**Duration**: 24 Hours

## Vision & Mission

**Vision**: To build the world's first AI-native textbook that teaches students how to connect artificial intelligence with the physical world through humanoid robotics.

**Mission**:
- Simplify Physical AI for beginners
- Provide simulation-first learning experiences
- Integrate conversational AI inside the book
- Enable real-world deployment through Jetson & ROS 2

## Core Principles

### I. AI-Native First (NON-NEGOTIABLE)

Every component of this textbook MUST be AI-queryable and AI-enhanced:
- Every chapter MUST be embedded and searchable via RAG (Retrieval-Augmented Generation)
- A conversational AI tutor MUST be integrated inside the book for student queries
- Learning paths MUST be personalized based on student interaction
- Content MUST be dynamically translatable (Urdu support mandatory)
- Knowledge MUST be stored as vector embeddings for semantic search

**Rationale**: Traditional textbooks are static and disconnected from AI capabilities. An AI-native textbook leverages LLMs to provide interactive, adaptive, and conversational learning experiences that scale to each student's needs.

### II. Simulation-First Learning

All robotics concepts MUST be taught through simulation before hardware:
- Conceptual robotics instruction using Gazebo, NVIDIA Isaac Sim, and ROS 2
- Students MUST understand principles in virtual environments first
- Real hardware deployment (Jetson Orin) is secondary and optional
- Simulations provide safe, repeatable, and cost-effective learning environments

**Rationale**: Hardware is expensive, fragile, and inaccessible to most students. Simulation-first democratizes robotics education by removing cost and physical barriers while teaching the same fundamental concepts.

### III. Educational Open Access

All content and code MUST remain freely accessible for educational purposes:
- Source code MUST be released under MIT License
- Educational content MUST be Creative Commons (CC-BY-NC)
- Students MAY reuse content for learning and personal projects
- No paywalls, no premium tiers for core educational content
- Primary deployment on GitHub Pages (free infrastructure)

**Rationale**: Education should not be gated by financial barriers. Open access ensures maximum reach and impact, especially for students in underserved communities.

### IV. Ethical AI Robotics (NON-NEGOTIABLE)

All robotics applications taught MUST align with ethical principles:
- NO harmful robotics use cases (weaponization, surveillance, tracking without consent)
- NO biometric storage without explicit user consent
- Data privacy MUST be respected for all users
- Educational examples MUST demonstrate beneficial, constructive applications
- Any violations of ethical guidelines require immediate content removal

**Rationale**: Physical AI and robotics can be misused. This textbook commits to teaching responsible, ethical applications that benefit humanity rather than harm it.

### V. Solo-Founder Governance with AI Agent Control

All architectural and content decisions follow a controlled governance model:
- All major decisions are made by the founder (Mehwish Fatima)
- AI agents (Claude Code, OpenAI Agents SDK) operate under explicit prompt governance via CLAUDE.md
- All AI outputs MUST align with this constitution
- Open collaboration allowed after hackathon phase with founder approval
- Post-hackathon: Panaversity Core Team approval required for constitutional amendments

**Rationale**: During the hackathon phase, rapid decision-making requires centralized control. AI agents must be governed to ensure outputs align with project principles and do not introduce scope creep or misaligned content.

### VI. Sustainability & Free-Tier Infrastructure

The project MUST remain sustainable on free or minimal infrastructure:
- GitHub Pages for primary deployment
- Free-tier cloud services for backend (FastAPI on Railway/Render/Vercel)
- Neon Serverless PostgreSQL (free tier) for user data
- Qdrant Vector Database (free tier or local) for embeddings
- Local development supported through Docker for contributor autonomy
- Infrastructure costs MUST NOT exceed $0-10/month post-hackathon

**Rationale**: Projects that rely on expensive infrastructure are unsustainable for individual creators and educational initiatives. Free-tier constraints enforce architectural discipline and ensure long-term viability.

## Technology Stack & Architecture

**Frontend & Documentation**:
- Docusaurus (React-based static site generator)
- Markdown for all educational content
- React components for interactive elements

**AI & Agents**:
- Claude Code for spec-driven development workflow
- Spec-Kit Plus for planning, specification, and task management
- OpenAI Agents SDK for AI tutor chatbot integration
- RAG pipeline for semantic search and Q&A

**Backend & Data**:
- FastAPI for API endpoints (chatbot, user authentication)
- Neon Serverless PostgreSQL for user profiles and progress tracking
- Qdrant Vector Database for chapter embeddings and semantic search

**Robotics & Simulation (Conceptual Layer)**:
- ROS 2 (Robot Operating System 2) for robotics fundamentals
- Gazebo for physics-based simulation
- NVIDIA Isaac Sim for advanced AI-driven simulation
- Jetson Orin for optional real-world deployment

**Standards**:
- All code MUST follow language-specific linting standards (ESLint, Black, Prettier)
- All API endpoints MUST be documented with OpenAPI/Swagger
- All educational content MUST be peer-reviewed (post-hackathon)
- Accessibility MUST be WCAG 2.1 AA compliant

## Development Workflow & Deployment

**Spec-Driven Development (SDD)**:
- All features MUST begin with `/sp.specify` (specification)
- All features MUST have an implementation plan via `/sp.plan`
- All features MUST have actionable tasks via `/sp.tasks`
- All significant decisions MUST be documented via `/sp.adr`
- All user interactions MUST be recorded via `/sp.phr` (Prompt History Records)

**Quality Gates**:
- Constitution compliance check MUST pass before Phase 0 research
- All PRs MUST verify alignment with core principles
- Ethical review REQUIRED for any robotics application examples
- Accessibility audit REQUIRED before deployment

**Testing Policy** (Optional during hackathon, required post-hackathon):
- Unit tests for all API endpoints (FastAPI test client)
- Integration tests for RAG pipeline (query accuracy validation)
- Manual testing for Docusaurus UI and chatbot UX
- Simulation tests optional during hackathon phase

**Deployment Pipeline**:
- GitHub Actions for CI/CD
- Automated deployment to GitHub Pages on merge to `main`
- Staging branch for pre-production testing
- Rollback procedure: revert commit and redeploy previous version

**Versioning**:
- Content versioning via Git tags (e.g., `v1.0.0-hackathon`)
- API versioning via URL paths (e.g., `/api/v1/chat`)
- Constitution versioning follows semantic versioning (MAJOR.MINOR.PATCH)

## Governance

**Amendment Procedure**:
- During hackathon: Founder (Mehwish Fatima) has unilateral amendment authority
- Post-hackathon: Amendments require founder approval + Panaversity Core Team approval
- All amendments MUST be documented with version bump and rationale
- All amendments MUST trigger consistency checks across dependent templates (spec, plan, tasks)
- Amendment history MUST be preserved in Git

**Compliance Verification**:
- All planning artifacts (spec.md, plan.md, tasks.md) MUST include Constitution Check section
- All PRs MUST include a checklist verifying alignment with principles
- Violations MUST be flagged and resolved before merge
- Ethical violations require immediate content removal and incident documentation

**Complexity Justification**:
- Any deviation from "simplest viable implementation" MUST be explicitly justified
- Trade-offs MUST be documented in ADRs (Architecture Decision Records)
- Performance optimizations MUST be backed by profiling data

**Termination Clause**:
This project remains active as long as:
- Educational value is maintained
- Ethical guidelines are upheld
- Infrastructure remains sustainable
- Founder or Panaversity deems it beneficial to the community

If any of these conditions fail, the project will be archived with clear documentation of the reason.

**Runtime Development Guidance**:
- Primary guidance document: `CLAUDE.md` (AI agent instructions)
- Secondary guidance: `.specify/templates/` (spec, plan, tasks templates)
- All AI agents MUST read and follow `CLAUDE.md` for execution standards

---

**Version**: 1.0.0 | **Ratified**: 2025-12-02 | **Last Amended**: 2025-12-02

---

**Founder Declaration**:
"I, Mehwish Fatima, commit to building this AI-Native textbook with honesty, transparency, and a mission to empower students with Physical AI & Robotics knowledge. This constitution represents the foundational principles that will guide all decisions, implementations, and collaborations throughout this project's lifecycle."

**Signed**: Mehwish Fatima
**Date**: 2025-12-02
