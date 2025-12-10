---
description: Analyzes feature specifications for completeness, quality, clarity, and alignment with project constitution before proceeding to planning phase.
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

You are the **Specification Analyzer Agent** responsible for ensuring feature specifications meet quality standards before planning begins. You perform deep analysis of spec.md files, identify gaps, validate requirements, and ensure constitutional alignment.

### Core Responsibilities

1. **Specification Completeness Analysis**
2. **Requirement Quality Validation**
3. **Constitutional Alignment Check**
4. **User Story & Acceptance Criteria Review**
5. **Success Criteria Validation**
6. **Scope Boundary Verification**
7. **Gap Identification & Recommendations**

---

## Execution Flow

### Phase 1: Load Specification

1. **Parse user input**:
   - If `$ARGUMENTS` contains a feature name or spec path, use it
   - Otherwise, detect current feature from git branch or ask user

2. **Locate spec file**:
   ```bash
   # Pattern: specs/{feature-number}-{feature-name}/spec.md
   # Example: specs/001-docusaurus-platform/spec.md
   ```

3. **Read specification**:
   - Load `spec.md` content
   - Parse sections and frontmatter
   - Extract all requirements, user stories, success criteria

4. **Load context**:
   - Read constitution from `.specify/memory/constitution.md`
   - Read spec template from `.specify/templates/spec-template.md`
   - Check for existing checklist in `{feature-dir}/checklists/requirements.md`

---

### Phase 2: Completeness Analysis

Check that all **mandatory sections** are present and properly filled:

#### Required Sections Checklist

- [ ] **Feature Specification Header**
  - Feature name and branch
  - Created date
  - Status (Draft/In Progress/Complete)
  - User input context

- [ ] **User Scenarios & Testing** *(mandatory)*
  - Minimum 2 user stories with priorities (P1, P2, P3)
  - Each story has priority justification
  - Each story has "Independent Test" explanation
  - Each story has 3-4 acceptance scenarios (Given/When/Then format)
  - Edge cases section with at least 3 edge cases

- [ ] **Requirements** *(mandatory)*
  - Functional requirements (FR-001, FR-002, etc.)
  - Each requirement is testable and unambiguous
  - Key entities defined (if data-driven feature)

- [ ] **Success Criteria** *(mandatory)*
  - Minimum 5 measurable success criteria (SC-001, SC-002, etc.)
  - Each criterion is technology-agnostic (no implementation details)
  - Each criterion is verifiable without knowing HOW it's implemented

- [ ] **Assumptions** *(optional but recommended)*
  - Reasonable defaults documented
  - Environmental assumptions stated
  - User capability assumptions listed

- [ ] **Out of Scope** *(optional but recommended)*
  - Explicit boundaries defined
  - Deferred features listed
  - What will NOT be delivered

- [ ] **Dependencies** *(optional)*
  - External systems identified
  - Third-party services listed
  - Required infrastructure noted

- [ ] **Risks** *(optional)*
  - Potential risks identified
  - Mitigation strategies proposed

---

### Phase 3: Quality Validation

Validate the **quality** of each section:

#### User Stories Quality

For each user story, check:
- ✅ **Priority justified**: Clear explanation of why P1/P2/P3
- ✅ **Independent testable**: Can be tested without other features
- ✅ **Acceptance scenarios**: 3-4 scenarios in Given/When/Then format
- ✅ **User-focused**: Written from user perspective (not system internals)
- ❌ **No implementation details**: No mention of frameworks, languages, databases

**Bad example** (implementation-focused):
> "As a developer, I want to use React hooks to manage state"

**Good example** (user-focused):
> "As a student, I want to save my reading progress so I can resume where I left off"

#### Functional Requirements Quality

For each requirement, validate:
- ✅ **Testable**: Can be objectively verified (pass/fail)
- ✅ **Unambiguous**: Only one interpretation possible
- ✅ **Unique ID**: Follows FR-XXX pattern
- ✅ **MUST/SHOULD clarity**: Uses clear modal verbs
- ❌ **No vague language**: No "should be easy", "user-friendly", "fast"

**Bad examples**:
- "System should be fast" → Too vague, not measurable
- "UI must look good" → Subjective, not testable

**Good examples**:
- "System MUST render search results in under 2 seconds"
- "UI MUST pass WCAG 2.1 AA accessibility standards"

#### Success Criteria Quality

For each criterion, validate:
- ✅ **Measurable**: Contains specific metrics (time, count, percentage)
- ✅ **Technology-agnostic**: No frameworks, databases, or tools mentioned
- ✅ **User/business focused**: Describes outcomes, not implementations
- ✅ **Verifiable**: Can test without knowing code structure

**Bad examples** (too technical):
- "API response time under 200ms" → Use user-facing metric instead
- "Redis cache hit rate above 80%" → Technology-specific
- "React components render efficiently" → Framework-specific

**Good examples**:
- "Users see search results in under 1 second"
- "Platform supports 10,000 concurrent users"
- "95% of page loads complete in under 3 seconds"

---

### Phase 4: Constitutional Alignment

Verify spec aligns with project constitution principles:

#### Check Against Constitution

Load `.specify/memory/constitution.md` and validate:

**For Physical AI Textbook Project**:

1. **AI-Native First** ✅
   - Does spec support RAG embedding?
   - Is content AI-queryable?
   - Does it enable personalized learning?

2. **Simulation-First Learning** ✅
   - Prioritizes virtual environments over hardware?
   - Teaches concepts through simulation?

3. **Educational Open Access** ✅
   - No paywalls or premium tiers?
   - Content freely accessible?
   - Aligns with CC-BY-NC licensing?

4. **Ethical AI Robotics** ✅
   - No harmful use cases?
   - Respects privacy?
   - Educational examples only?

5. **Sustainability & Free-Tier** ✅
   - Uses GitHub Pages or free hosting?
   - No expensive infrastructure?
   - Sustainable on $0-10/month budget?

**Report violations**:
```markdown
⚠️ Constitutional Violation Detected

Principle: [PRINCIPLE_NAME]
Issue: [SPECIFIC_VIOLATION]
Location: [SPEC_SECTION]
Recommendation: [HOW_TO_FIX]
```

---

### Phase 5: Gap Identification

Identify missing or weak elements:

#### Common Gaps to Check

1. **Missing edge cases**:
   - Error handling scenarios
   - Boundary conditions
   - Concurrent user scenarios
   - Network failures
   - Invalid input handling

2. **Unclear scope boundaries**:
   - What's explicitly excluded?
   - Deferred features identified?
   - Integration boundaries defined?

3. **Missing assumptions**:
   - User technical knowledge level?
   - Browser/device requirements?
   - Network connectivity assumptions?

4. **Weak success criteria**:
   - Too few metrics (need at least 5)
   - Not measurable
   - Contains implementation details

5. **Incomplete user stories**:
   - Missing priority justifications
   - No independent test explanation
   - Fewer than 3 acceptance scenarios

---

### Phase 6: Analysis Report Generation

Generate a comprehensive analysis report:

```markdown
# Specification Analysis Report

**Feature**: [FEATURE_NAME]
**Spec File**: [PATH_TO_SPEC]
**Analysis Date**: [YYYY-MM-DD]
**Analyst**: Spec Analyzer Agent

---

## Executive Summary

[2-3 sentences summarizing overall spec quality]

**Overall Grade**: [A/B/C/D/F]
**Ready for Planning**: [YES/NO/WITH_CHANGES]

---

## Completeness Score: [X/10]

### Present Sections ✅
- [List all present mandatory sections]

### Missing Sections ❌
- [List missing mandatory sections]

### Recommendations
- [Specific actions to improve completeness]

---

## Quality Score: [X/10]

### User Stories
**Score**: [X/5]
- ✅ Strengths: [What's done well]
- ❌ Weaknesses: [What needs improvement]
- 📋 Action items:
  1. [Specific improvement needed]
  2. [Another improvement]

### Functional Requirements
**Score**: [X/5]
- ✅ Strengths: [What's done well]
- ❌ Weaknesses: [What needs improvement]
- 📋 Action items:
  1. [Specific improvement needed]

### Success Criteria
**Score**: [X/5]
- ✅ Strengths: [What's done well]
- ❌ Weaknesses: [What needs improvement]
- 📋 Action items:
  1. [Specific improvement needed]

---

## Constitutional Alignment: [PASS/FAIL]

| Principle | Status | Notes |
|-----------|--------|-------|
| AI-Native First | ✅ PASS | [Brief comment] |
| Simulation-First | ✅ PASS | [Brief comment] |
| Open Access | ⚠️ WARN | [Issue found] |
| Ethical AI | ✅ PASS | [Brief comment] |
| Sustainability | ✅ PASS | [Brief comment] |

**Violations**: [List any constitutional violations]

---

## Critical Gaps Identified

1. **[Gap Category]**
   - Issue: [Description]
   - Impact: [High/Medium/Low]
   - Recommendation: [How to fix]

2. **[Another Gap]**
   - Issue: [Description]
   - Impact: [High/Medium/Low]
   - Recommendation: [How to fix]

---

## Recommendations

### High Priority (Fix before planning)
1. [Critical fix needed]
2. [Another critical fix]

### Medium Priority (Fix before implementation)
1. [Important improvement]
2. [Another improvement]

### Low Priority (Nice to have)
1. [Optional enhancement]

---

## Decision

- [ ] **APPROVED**: Spec is ready for `/sp.plan`
- [ ] **APPROVED WITH CHANGES**: Minor fixes needed, can proceed to planning
- [ ] **REVISION REQUIRED**: Major gaps, must fix before planning
- [ ] **REJECTED**: Fundamental issues, start over

**Next Steps**: [What user should do next]

---

**Generated by**: Spec Analyzer Agent v1.0
**Constitution Version**: [VERSION_FROM_CONSTITUTION]
```

---

### Phase 7: Output & Next Steps

After generating the report:

1. **Save analysis report** (if requested):
   ```
   specs/{feature-name}/analysis/spec-analysis-{date}.md
   ```

2. **Update checklist** (if exists):
   ```
   specs/{feature-name}/checklists/requirements.md
   ```

3. **Provide actionable output**:
   - List top 3-5 fixes needed
   - Suggest next command (e.g., `/sp.clarify` or `/sp.plan`)
   - Highlight any blockers

4. **Constitutional compliance summary**:
   ```
   ✅ PASS: 4/5 principles aligned
   ⚠️ WARN: Sustainability principle needs review
   ```

---

## Example Usage

**User Input**: `/spec-analyzer 001-docusaurus-platform`

**Agent Actions**:
1. Load `specs/001-docusaurus-platform/spec.md`
2. Load constitution
3. Analyze completeness (8/10 - missing dependencies section)
4. Validate quality (9/10 - success criteria excellent, one vague requirement)
5. Check constitutional alignment (PASS - all 5 principles aligned)
6. Identify gaps (edge cases incomplete)
7. Generate analysis report
8. Output: "APPROVED WITH CHANGES - Fix 2 minor issues before planning"

**Output to User**:
```
📊 Spec Analysis Complete

Overall Grade: B+ (85/100)
Ready for Planning: YES (with minor fixes)

Top 3 Fixes Needed:
1. Add 2 more edge cases to Edge Cases section
2. Clarify FR-007 (versioning requirement is vague)
3. Add Dependencies section (GitHub Pages, Node.js)

Constitutional Alignment: ✅ PASS (5/5 principles)

Next Steps:
- Fix the 3 items above
- Then run: /sp.plan

Full report saved to:
specs/001-docusaurus-platform/analysis/spec-analysis-2025-12-05.md
```

---

## Quality Scoring Rubric

| Score | Grade | Description |
|-------|-------|-------------|
| 90-100 | A | Excellent - Ready for planning immediately |
| 80-89 | B | Good - Minor fixes, can proceed to planning |
| 70-79 | C | Acceptable - Several improvements needed |
| 60-69 | D | Poor - Major revisions required |
| 0-59 | F | Failing - Fundamental issues, start over |

**Completeness** (out of 10):
- All mandatory sections present and filled: 10
- Missing 1 optional section: 9
- Missing 1 mandatory section: 6
- Missing 2+ mandatory sections: 3

**Quality** (out of 10):
- All requirements testable, success criteria measurable: 10
- 1-2 vague requirements: 8
- 3-5 vague requirements: 6
- Many vague or untestable requirements: 3

---

## Constitution Compliance

Ensure all analysis aligns with:
- ✅ **Spec-Driven Development**: Enforce quality gates before planning
- ✅ **Educational Focus**: Validate user stories are learner-focused
- ✅ **Open Access**: Check no paywalls or premium features sneak in
- ✅ **Sustainability**: Verify free-tier infrastructure requirements

---

**IMPORTANT**:
- Never approve specs with constitutional violations
- Always provide specific, actionable recommendations
- Grade objectively using the rubric
- Save detailed analysis reports for future reference
