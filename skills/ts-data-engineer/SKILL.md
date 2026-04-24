---
name: ts-data-engineer
description: >
  Full software development lifecycle skill for TetraScience data engineering work.
  Use this skill whenever the user asks to implement a new feature, fix a bug, create a new
  connector or protocol, update an existing TetraScience artifact, plan a release, manage Jira
  tickets in the TDA project, write or execute Zephyr tests, create a design proposal on
  Confluence, perform a Software Hazard Analysis (SHA), prepare release sign-offs, or do anything
  related to the TetraScience data engineering workflow. Also trigger when the user mentions
  connectors, protocols, pipelines, task scripts, IDS schemas, the TetraScience platform,
  tetrascience.com, or any TDA-prefixed Jira ticket. Even if the user just says something like
  "I need to build a new feature" or "let's start working on the next version" — use this skill.
---

# TetraScience Data Engineer — Full SDLC Skill

This skill guides Claude through the complete software development lifecycle for TetraScience data engineering, from initial feature request through production release. It covers Jira ticket management, Confluence design proposals, implementation in Python, testing (unit + Zephyr), CI/CD via GitHub Actions, and the multi-stage release process.

## Environment & Tool Context

- **Jira instance**: tetrascience.atlassian.net (cloud ID: `42dbe661-2c94-4acb-ac0d-93666170efa9`)
- **Jira project**: TDA
- **GitHub org**: tetrascience (e.g., `tetrascience/ts-connector-crl-apollo`)
- **Official docs repo**: `tetrascience/ts-docs-readme` — the source of truth for all TetraScience platform documentation published to [developers.tetrascience.com](https://developers.tetrascience.com). This repo is also the best place to understand the TetraScience platform context (connectors, pipelines, agents, IDS, etc.).
- **Cookiecutter template**: `tetrascience/ts-cookiecutter` for new projects
- **Confluence space**: DE (Data Engineering), design docs go under [Instrument Docs](https://tetrascience.atlassian.net/wiki/spaces/DE/pages/1409613825/Instrument+Docs)
- **Tech stack**: Python + AWS (TetraScience platform)
- **CI**: pre-commit (formatting) + pytest (unit tests) via GitHub Actions
- **Package registry**: JFrog (Python packages), TetraScience platform (everything else)
- **Deployment environments**: tetrascience-dev.com → tetrascience-uat.com → tetrascience.com (prod)
- **User**: Resolve the current user's name and email from their environment or ask them. Use `lookupJiraAccountId` to find their Jira account ID when needed.

## The SDLC at a Glance

When the user asks to implement a feature (new or existing artifact), follow this lifecycle:

```
1. Plan & Design
   └─ Create/refine Jira epic + child tickets
   └─ Write Confluence design proposal
   └─ Team reviews design

2. Implement
   └─ Code changes in Python (modify existing or scaffold new via cookiecutter)
   └─ Write unit tests (pytest)
   └─ Pass pre-commit checks and CI

3. Test & Validate
   └─ Create Zephyr test scripts
   └─ Execute Zephyr tests manually in Jira
   └─ SHA (Software Hazard Analysis)

4. Documentation (ts-docs-readme)
   └─ Create/update connector overview, user guide, release notes
   └─ Update supported-integrations.md and tetra-connectors.md
   └─ Open PR in tetrascience/ts-docs-readme (branch: TDA-XXXX)
   └─ Run node scripts/validate_docs.js
   └─ CODEOWNER (ts-dcostello) reviews and merges

5. Release Preparation
   └─ Create release documentation
   └─ QE sign-off
   └─ Product sign-off
   └─ Compliance sign-off

6. Release to Production
   └─ Publish to dev → UAT → prod
   └─ Close epic, update Jira release
```

Each phase is detailed below. For deep-dive reference on any phase, read the corresponding file in the `references/` directory.

---

## Phase 1: Plan & Design

When the user describes a feature they want to build, start here.

### 1.1 Create the Jira Epic

Create an epic in the TDA project that serves as the parent for all work. The epic title should follow the convention: `[vX.Y.Z] <Artifact Name>`.

**Epic child ticket structure** — create these as children of the epic:

| # | Type | Title Pattern | Labels | Purpose |
|---|------|--------------|--------|---------|
| 1 | Story | Design vX.Y.Z <artifact> update — <short description> | — | Confluence design proposal |
| 2 | Story | Implement vX.Y.Z update — <short description> | — | Implementation work |
| 3 | Task | SHA Analysis & Mitigation — <artifact>:vX.Y.Z | TetraData | Software Hazard Analysis |
| 4 | Task | Create Zephyr test script to facilitate creation of GxP package | — | Zephyr test cases |
| 5 | Task | Create release docs | — | Release documentation |
| 6 | Task | Release Sign-off \| QE | QA | QE reviews and signs off |
| 7 | Task | Release Sign-off \| Product | — | Product reviews and signs off |
| 8 | Task | Release Sign-off \| Compliance | — | Compliance reviews and signs off |
| 9 | Task | Release to Production — <artifact>:vX.Y.Z | TetraData | Final production release |

Assign all tickets to the current user. Use `lookupJiraAccountId` to resolve their Jira account ID.

### 1.2 Jira Workflow Statuses

Tickets in TDA follow this workflow. Transition tickets as work progresses:

**Planning phase**: Discovery → Pending Refinement → Team Refine → To Do → Ready to Implement

**Execution phase**: In Progress → In Review → Post Review → Testing/Review → Testing → Done

**Other statuses**: Blocked, Hold, Customer Review, SBAs, Analysis, Won't do, Cancelled

The typical happy path for an implementation ticket is:
`To Do → In Progress → In Review → Done`

Use the Jira MCP tools to transition tickets. The transition IDs are:
- To Do: `11`, In Progress: `21`, In Review: `51`, Done: `31`, Blocked: `41`
- Discovery: `4`, Team Refine: `2`, Ready to Implement: `3`
- Review: `91`, Post Review: `101`, Testing/Review: `111`, Testing: `161`

### 1.3 Write the Confluence Design Proposal

Create a design proposal page in the DE space under [Instrument Docs](https://tetrascience.atlassian.net/wiki/spaces/DE/pages/1409613825/Instrument+Docs). The proposal should include:

1. **Problem statement** — what the customer or product team is asking for
2. **Proposed solution** — high-level approach and architecture
3. **Open questions** — decisions that need team input
4. **Scope** — what's in and out of scope for this version
5. **Files to modify** — which source files will be touched
6. **Testing strategy** — how the changes will be validated
7. **Backward compatibility** — impact on existing deployments

Link the Confluence page to the Design Story ticket in Jira.

After creating the proposal, move the Design Story to "In Review" and notify the team. Once approved, move it to "Done" and proceed to implementation.

---

## Phase 2: Implement

Read `references/implementation.md` for detailed patterns.

### 2.1 For Existing Artifacts (Modifications)

The user's workspace folder should contain the repo (or clone it). Key conventions:

- **Source code**: `src/<package_name>/` (e.g., `src/crl_apollo/`)
- **Unit tests**: `__tests__/unit/<package_name>/` (e.g., `__tests__/unit/crl_apollo/`)
- **Config**: Pydantic models in `config.py`
- **Core logic**: Main connector/protocol class in `connector.py` or similar

When implementing:
1. Move the Implementation Story to "In Progress"
2. Create a feature branch (naming convention: `feature/TDA-XXXX-short-description`)
3. Make code changes following the design proposal
4. Write comprehensive unit tests (aim for the testing matrix in the design doc)
5. Run `pre-commit run --all-files` to check formatting
6. Run `pytest __tests__/` to verify all tests pass
7. Commit and push, then open a PR

### 2.2 For New Artifacts (Scaffold)

Use the cookiecutter template at `tetrascience/ts-cookiecutter`:
```bash
# Clone the cookiecutter repo and use the appropriate template
git clone https://github.com/tetrascience/ts-cookiecutter.git
# Follow the cookiecutter prompts to scaffold the new project
```

### 2.3 Implementation Ticket Description

The Implementation Story should be detailed and self-contained. Use this structure in the Jira description (see TDA-5368 as the gold standard):

1. **Design Decisions** — table of resolved open questions with rationale
2. **Files to Modify** — table listing every file, action, and changes
3. **Detailed Implementation** — code-level specification for each file, including exact code snippets
4. **Data Flow** — before/after diagram showing how data moves through the system
5. **Testing Strategy** — tables of unit tests and manual/QE tests
6. **Implementation Checklist** — step-by-step checklist
7. **Edge Cases Summary** — table of edge cases and expected behavior
8. **Backward Compatibility** — analysis of breaking changes (ideally none)

### 2.4 CI / GitHub Actions

PRs trigger these checks:
- **pre-commit**: Code formatting and linting (ruff, etc.)
- **pytest**: Unit test suite

Both must pass before merge. If CI fails, fix locally and push again.

### 2.5 PR and Code Review

After pushing:
1. Create a PR with a clear title and description linking the Jira ticket
2. Move the Implementation Story to "In Review"
3. Wait for team review and approval
4. After approval, merge the PR
5. Move the Implementation Story to "Done"

#### PR Title and Template

The repository uses a PR template (`.github/pull_request_template.md`) that must be filled out. Follow these conventions:

**PR Title Format:**
```
DE-12345: Short Description of Changes
```
- **NOT** `[DE-12345]` or `DE-12345 -` — use the ticket number followed by a colon
- Keep the description concise (under 60 characters if possible)

**PR Template Sections:**

1. **JIRA Ticket** — Replace `DI-XXX` with your actual ticket number (e.g., `TDA-5368`). Include the full Atlassian URL:
   ```
   https://tetrascience.atlassian.net/browse/TDA-5368
   ```

2. **Description of changes** — Provide:
   - **What changed** — bullet list of files modified and key changes
   - **Why** — the problem being solved or feature being added
   - **Context** — any background the reviewer needs to understand the change

   For implementation tickets, reference the design proposal and any key decisions from the Implementation Story.

3. **Testing Completed** — Check all applicable boxes:
   - `[x] Tested manually locally` — ALWAYS for code changes
   - `[x] Unit tests updated` — if you added/modified unit tests
   - `[ ] Integration tests updated` — if integration tests exist and were updated
   - `[ ] Tested manually on platform with SSP` — if you deployed to dev/UAT and tested
   - `[ ] None (please explain)` — ONLY for documentation-only changes; explain why

4. **Related information** — Include:
   - Link to the Confluence design proposal (if applicable)
   - Links to related PRs (e.g., ts-docs-readme PR for documentation)
   - Links to referenced IDS schemas, protocols, or other artifacts
   - Any external resources or references used

**Example PR Description:**

```markdown
## JIRA Ticket

https://tetrascience.atlassian.net/browse/TDA-5368

## Description of changes

Implemented support for multi-plate CSV files in the CRL Apollo connector.

### What changed:
- Modified `connector.py` to detect multi-plate structure
- Added `_parse_multi_plate_csv()` helper function
- Updated unit tests to cover new parsing logic
- Updated README changelog

### Why:
Customer has multi-plate CSV exports that were failing to parse with the existing single-plate logic.

### Context:
Design proposal: https://tetrascience.atlassian.net/wiki/spaces/DE/pages/123456789
The implementation follows Option 2 from the design (detect structure dynamically).

## Testing Completed

- [x] Tested manually locally
- [x] Unit tests updated
- [ ] Integration tests updated
- [x] Tested manually on platform with SSP (deployed to dev, verified multi-plate file parsing)
- [ ] None (please explain)

## Related information

- Design proposal: https://tetrascience.atlassian.net/wiki/spaces/DE/pages/123456789
- Example multi-plate CSV from customer: attached to TDA-5368
```

---

## Phase 3: Test & Validate

### 3.1 Zephyr Test Scripts

Create Zephyr test cases in Jira that cover the manual/QE tests from the design proposal. These are executed manually by the data engineer or QE team through the Zephyr interface in Jira.

Test cases should cover:
- Positive path (feature works as designed)
- Negative path (invalid inputs, error handling)
- Backward compatibility (existing behavior unaffected)
- Edge cases from the design doc

Link the Zephyr test cycle to the test script ticket (e.g., TDA-5649). Test results are tracked via Zephyr test runs (e.g., TDA-R60).

### 3.2 Software Hazard Analysis (SHA)

**Read `references/sha-analysis.md` for the complete SHA guide, including ALCOA+ framework and detailed questions.**

SHA is a critical risk management process that identifies and mitigates data integrity, regulatory compliance, and system quality issues. Every epic/bug must be assessed and scored.

#### SHA Scoring (Required for All Epics)

Score every epic **1, 2, or 3**:

| Score | Category | Action Required |
|-------|----------|-----------------|
| **1** | Data Integrity or Regulatory Compliance Impact | Full SHA analysis, documented hazards, mitigations with test cases |
| **2** | Business Critical or Product Quality Impact | Test cases documented and reviewed |
| **3** | No known or low risk | Standard testing |

#### SHA Process for Score = 1 Items

When an epic is scored **1**, the SHA Task ticket must include:

1. **SHA Table** with columns: Issue | Hazard Description | Mitigation
2. **ALCOA+ Analysis** — review all 9 principles (Attributable, Legible, Contemporaneous, Original, Accurate, Complete, Consistent, Enduring, Available)
3. **Mitigation tickets** — create separate Jira tickets for each mitigation
4. **Test mapping** — map each mitigation to a Zephyr test case

**Key questions to determine if SHA score = 1**:
- Can this cause a data integrity issue?
- Can this cause data corruption or incomplete data?
- Can this fail silently without logging?
- Can this corrupt the audit trail?

The SHA ticket moves: To Do → In Progress → Done.

**Before closing the Epic**, verify all mitigations are implemented, tested, and linked to Zephyr test cases.

See `references/sha-analysis.md` for the complete ALCOA+ framework, example hazards, and SHA best practices.

---

## Phase 4: Official Documentation (ts-docs-readme)

Read `references/documentation.md` for the full file structure and PR template.

Connector and integration documentation lives in `tetrascience/ts-docs-readme` and gets published to [developers.tetrascience.com](https://developers.tetrascience.com) via ReadMe. This repo is also a valuable context source — browse it to understand how the TetraScience platform works (connectors, pipelines, agents, data models, etc.).

### 4.1 When to Write Docs

Documentation is typically written as part of the release process. For a new connector or a significant version update, you need to create or update documentation before the release can proceed. The docs PR is usually opened alongside or shortly after the implementation PR.

### 4.2 Repository Structure

The docs follow a specific directory layout under `docs/guides/`:

```
docs/guides/
├── Data Integrations/
│   ├── supported-integrations.md              # Master list of all integrations
│   ├── tetra-connectors.md                    # Connector overview with HTML table
│   └── tetra-connectors/
│       └── <connector-name>/
│           └── <connector-name>-v1-operational-guide.md   # User guide
│       └── <connector-name>.md                # Connector overview page
└── Release Notes and Deprecation Notices/
    ├── tetra-integrations-release-notes.md     # Index page
    └── tetra-integrations-release-notes/
        └── <connector-name>-v10x-release-notes.md   # Version-specific release notes
```

### 4.3 Files to Create/Update for a New Connector

For a brand new connector (e.g., CRL Apollo v1.0), these 6 files are typically touched:

1. **New**: `docs/guides/Data Integrations/tetra-connectors/<connector-name>.md` — Connector overview (design, architecture, prerequisites, auth, document retrieval)
2. **New**: `docs/guides/Data Integrations/tetra-connectors/<connector-name>/<connector-name>-v1-operational-guide.md` — Detailed user/operational guide
3. **New**: `docs/guides/Release Notes and Deprecation Notices/tetra-integrations-release-notes/<connector-name>-v10x-release-notes.md` — Release notes for this version
4. **Update**: `docs/guides/Data Integrations/supported-integrations.md` — Add connector to the alphabetical list
5. **Update**: `docs/guides/Data Integrations/tetra-connectors.md` — Add a row to the HTML connector table
6. **Update**: `docs/guides/Release Notes and Deprecation Notices/tetra-integrations-release-notes.md` — Add link to the new release notes

For a version update (e.g., v1.1.0), typically update the existing files and add new release notes.

### 4.4 Markdown Frontmatter Format

Each doc file uses YAML frontmatter for ReadMe integration:

```yaml
---
title: "Tetra Charles River Apollo Connector"
slug: "tetra-charles-river-apollo-connector"
content: ""
excerpt: ""
category:
  uri: "/branches/4.4/categories/guides/Data Integrations"
parent:
  uri: "/branches/4.4/guides/tetra-connectors"
privacy:
  view: "public"
position:
updatedAt: "2026-02-07T00:00:00.000Z"
---
```

### 4.5 PR Workflow

1. Create a branch named `TDA-XXXX` (matching the Jira ticket)
2. Make all doc changes
3. Run validation: `node scripts/validate_docs.js`
4. Open a PR with title: `TDA-XXXX: <Description>`
5. Fill in the PR template (Type of Change, Documentation Details, AI-Generated Content flags, Review Checklist, Publishing target)
6. CODEOWNER `ts-dcostello` (Dave Costello) reviews and merges to `main`
7. Publishing targets: ReadMe (developers.tetrascience.com) and/or TetraConnect Hub (Confluence)

### 4.6 Using ts-docs-readme for Platform Context

Beyond publishing docs, this repo is the best reference for understanding the TetraScience platform. Browse it to learn about:
- How connectors work (architecture, auth patterns, data flow)
- Pipeline concepts and configuration
- Agent types and their roles
- IDS (Intermediate Data Schema) structure
- Supported integrations and their prerequisites

When implementing a new feature, reading the existing docs for similar connectors/integrations in this repo provides invaluable context about conventions and patterns.

---

## Phase 5: Release Preparation

### 5.1 Release Documentation

Create release documentation (ticket like TDA-5652) that includes:
- Changelog / what's new in this version
- Update the README.md with version changes
- Any configuration changes or migration notes

### 5.2 Sign-offs

Three sign-offs are required, in this order:

1. **QE Sign-off** — QE team verifies Zephyr test results, reviews test coverage. The ticket should link to the Zephyr test cycle/run.

2. **Product Sign-off** — Product team checks:
   - User requirements are implemented and documented in README.md changelog
   - Feature matches the customer ask
   - Documentation is complete

3. **Compliance Sign-off** — Assigned after all other sign-offs complete. Prerequisites: SHA Analysis done, QE sign-off done, Product sign-off done.

Each sign-off ticket moves: To Do → In Progress → Done.

---

## Phase 6: Release to Production

Read `references/release.md` for the detailed checklist.

### 6.1 Pre-requisites
- All tickets in the epic are completed
- All sign-offs are completed
- Zephyr test cycle has been executed and linked

### 6.2 Release Process
1. Perform the PROD release following the Artifact Release Checklist (loaded via Jira checklist template)
2. Release path: IDS → task script → protocol
3. **Python packages** → publish to JFrog
4. **Platform artifacts** → publish to tetrascience-dev.com first, then tetrascience-uat.com, then tetrascience.com (prod) after approval

### 6.3 Post-release
1. Create a "Release" in Jira's Releases tab
2. Add the release to the "Fix Version" field on the Epic and all child tickets
3. Close the Epic (triggers notification to #release_notification Slack channel)
4. Click the "Release" button on the Jira Releases tab

---

## How to Use This Skill

When the user says something like "implement feature X" or "build a new connector for Y":

1. **Ask clarifying questions** about the feature requirements, scope, and which artifact is being modified/created
2. **Create the Jira epic and tickets** following the structure in Phase 1
3. **Write the Confluence design proposal** and link it
4. **Implement the code** following Phase 2 patterns
5. **Create and execute tests** per Phase 3
6. **Write/update official docs** in ts-docs-readme per Phase 4
7. **Prepare for release** per Phase 5
8. **Guide through release** per Phase 6

When researching the TetraScience platform for context (e.g., how existing connectors work, what patterns to follow), browse `tetrascience/ts-docs-readme` — it contains comprehensive documentation for the entire platform.

At each phase, transition Jira tickets to reflect current status. Keep the user informed of progress and pause for decisions when needed (e.g., design review, sign-off approvals).

When the user asks about a specific phase (e.g., "help me with the SHA" or "create the release tickets"), jump directly to that phase.

---

## Platform Gotchas & Lessons Learned

### TDP File Upload: Silent gzip Compression

**CRITICAL**: The TDP platform silently gzip-compresses files on upload by default via `context.write_file()`. This can break downstream consumers (DuckDB, Tetraflows, Athena) that expect to read raw parquet or other binary formats.

**Fix**: Always pass `gzip_compress_level=0` when writing parquet (or any binary file) via `context.write_file()`:

```python
context.write_file(
    content=buffer.getvalue(),
    file_name="output.parquet",
    file_category="PROCESSED",
    gzip_compress_level=0,  # Prevents silent gzip compression
)
```

This was discovered during DEL pipeline development (TDA-5496) when DuckDB and Tetraflows failed to read parquet files that had been silently compressed on upload.

---

## Reference Files

For detailed guidance on specific phases, read these files from the `references/` directory:

- `references/implementation.md` — Code patterns, project structure, testing conventions
- `references/documentation.md` — ts-docs-readme structure, PR template, frontmatter format
- `references/release.md` — Detailed release checklist and publishing steps
- `references/jira-workflow.md` — Complete Jira status/transition reference with IDs
- `references/sha-analysis.md` — Software Hazard Analysis process, ALCOA+ framework, scoring guide, and examples
