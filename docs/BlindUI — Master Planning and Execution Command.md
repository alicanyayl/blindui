# BlindUI — Master Planning and Execution Command

Use the BlindUI Master Project Context as the permanent source of truth for this project.

Your job is to design and implement BlindUI through controlled, reviewable phases.

Do not attempt to generate the entire platform in one pass.

Do not jump directly into page styling before understanding the repository, product structure, accessibility requirements, and information architecture.

Every phase must produce a usable and reviewable result.

---

# General working method

For every phase:

1. Inspect the current repository and previous phase results.
2. Identify what already exists.
3. List the exact tasks required for the current phase.
4. Identify dependencies, risks, and decisions.
5. Implement only the current phase.
6. Run relevant checks.
7. Review the result for accessibility, design quality, maintainability, and scope.
8. Repair problems discovered during review.
9. Provide a factual completion report.
10. Stop and wait for approval before beginning the next phase.

Never describe a phase as complete when required work, tests, or review remain unfinished.

Do not overwrite stable infrastructure without a clear reason.

Do not add unrelated scope.

When information is missing, make a reasonable product decision consistent with the master context. Ask for input only when the decision would materially change the identity or scope of the product.

---

# Phase 0 — Repository and Environment Assessment

## Goal

Understand the repository and establish a reliable baseline.

## Tasks

- Inspect the complete repository.
- Identify the existing framework, package manager, dependencies, scripts, and conventions.
- Check Node.js and pnpm requirements.
- Inspect existing lint, typecheck, testing, and build configuration.
- Run baseline commands.
- Separate pre-existing failures from new failures.
- Propose the final repository structure.
- Confirm whether a single application or pnpm workspace is appropriate.
- Create an initial architecture note.

## Deliverable

A verified technical baseline and an approved repository architecture.

Do not begin visual design in this phase.

---

# Phase 1 — Product Architecture and Information Architecture

## Goal

Turn the BlindUI product purpose into a clear website structure.

## Tasks

- Define the final top-level routes.
- Define the relationship between Home, Experience, Learn, Practice, Site Check, Tools, Accessibility Lab, and About.
- Define primary and secondary navigation.
- Define page hierarchy.
- Define initial user journeys for each target audience.
- Define content types.
- Define which features require client state, server state, static content, or an API.
- Define layout boundaries between the normal platform and BlindUI Experience.
- Produce route and information-architecture documentation.

## Deliverable

An approved site map, route plan, content map, and user-flow model.

Do not implement detailed page visuals until this structure is approved.

---

# Phase 2 — Visual Direction Exploration

## Goal

Find a distinctive visual identity before building the final design system.

## Tasks

- Study the BlindUI purpose and product areas.
- Propose at least three genuinely different visual directions.
- For each direction, define:
  - Visual concept.
  - Typography approach.
  - Layout rhythm.
  - Colour logic.
  - Motion philosophy.
  - Illustration or graphic approach.
  - Accessibility risks.
  - How it avoids generic SaaS design.
- Produce representative visual compositions for:
  - Home.
  - A guide page.
  - Site Check.
  - BlindUI Experience entry.
- Compare the options honestly.
- Recommend one direction without implementing the full product.

## Deliverable

A reviewed and approved art direction.

Do not combine all options into one unfocused design.

Wait for visual approval before Phase 3.

---

# Phase 3 — Technical Foundation

## Goal

Create the production-ready project foundation.

## Tasks

- Configure React, Vite, TypeScript, and pnpm.
- Configure Tailwind CSS v4.
- Configure TanStack Router.
- Configure TanStack Query.
- Configure Zustand only for appropriate shared state.
- Configure Zod and React Hook Form.
- Configure Motion and shared motion preferences.
- Configure aliases and folder structure.
- Configure environment validation.
- Add ESLint and Prettier.
- Add Vitest and React Testing Library.
- Add Playwright and axe support.
- Add base error handling.
- Add initial GitHub Actions workflow.
- Add `.env.example`, licence, and initial README.

## Deliverable

A clean application that passes:

- Install.
- Lint.
- Typecheck.
- Unit test.
- Production build.
- Basic Playwright smoke test.

No polished page design is required yet.

---

# Phase 4 — Design System and Accessibility Primitives

## Goal

Convert the approved art direction into reusable foundations.

## Tasks

- Define colour tokens.
- Define typography.
- Define spacing and layout scales.
- Define borders, radii, surfaces, shadows, and depth.
- Define motion durations and reduced-motion behaviour.
- Define focus styles.
- Implement foundational components:
  - Button.
  - Link.
  - Heading.
  - Text.
  - Container.
  - Section.
  - Form field.
  - Alert.
  - Status message.
  - Dialog.
  - Skip link.
  - Visually hidden utility.
- Adapt Radix or ShadCN primitives without retaining their default visual identity.
- Verify keyboard, focus, contrast, zoom, and reflow behaviour.

## Deliverable

A reusable and accessible BlindUI design foundation.

Do not build a public component-library website.

---

# Phase 5 — Global Application Shell

## Goal

Create the common platform structure.

## Tasks

- Build the desktop and mobile header.
- Build primary navigation.
- Build accessible mobile navigation.
- Build footer.
- Implement page layouts.
- Implement route-level page titles and metadata.
- Implement route-change focus management.
- Implement skip navigation.
- Implement breadcrumb rules where appropriate.
- Create error and not-found pages.
- Create a basic accessibility preferences area where genuinely useful.

## Deliverable

A fully navigable platform shell with working empty routes.

---

# Phase 6 — Home Page

## Goal

Create the primary entrance to BlindUI.

## Tasks

- Explain BlindUI clearly without overwhelming the user.
- Present the primary slogan.
- Direct users toward:
  - BlindUI Experience.
  - Learning.
  - Practice.
  - Site Check.
  - Accessible web content.
- Create an intent-based entry section such as "Why are you here?"
- Introduce the platform's major areas without relying on repetitive cards.
- Create a distinctive but accessible opening composition.
- Verify mobile and reduced-motion variants.
- Test keyboard and screen-reader navigation.

## Deliverable

A polished and production-quality home page that accurately represents the complete platform.

---

# Phase 7 — Content and Learning Architecture

## Goal

Create the system that will support educational content.

## Tasks

- Define typed guide models.
- Define categories, levels, platforms, screen readers, and tags.
- Create guide-list and guide-detail layouts.
- Create related-content logic.
- Create table-of-contents behaviour.
- Create source and last-reviewed metadata.
- Create content validation.
- Add a small, high-quality sample content set.
- Do not mass-generate final articles.

## Deliverable

A working Learn area with a proven content architecture.

---

# Phase 8 — Tools and Shortcut Architecture

## Goal

Build a scalable structure for screen-reader tools and commands.

## Tasks

- Define screen-reader and shortcut data models.
- Create platform and device filters.
- Create task-based command categories.
- Create search and filtering.
- Ensure key combinations are announced correctly.
- Create shortcut-detail views.
- Add a small verified initial data set.
- Separate desktop commands, mobile gestures, and browser-specific behaviour.
- Display source and review information.

## Deliverable

A working Tools and Shortcuts section with a limited but trustworthy initial data set.

Do not attempt to add every screen reader and every command in this phase.

---

# Phase 9 — Practice Framework

## Goal

Create the reusable engine for practical accessibility exercises.

## Tasks

- Define practice lesson states.
- Create instructions, task, feedback, completion, and restart behaviour.
- Add accessible status announcements.
- Add predictable focus handling.
- Prevent custom shortcuts from interfering with form inputs.
- Build initial exercises for:
  - Headings.
  - Landmarks.
  - Meaningful links.
  - Form labels and errors.
  - Alternative text.
- Ensure exercises use real HTML behaviour.

## Deliverable

A reusable and accessible practice framework with several complete exercises.

---

# Phase 10 — Accessibility Lab

## Goal

Create the comparison area for developers and designers.

## Tasks

- Build safe accessible/inaccessible comparisons.
- Clearly identify intentionally bad examples.
- Prevent bad examples from damaging the overall page.
- Add explanations based on actual user impact.
- Cover initial comparisons:
  - Button versus clickable `div`.
  - Meaningful versus vague links.
  - Correct versus incorrect headings.
  - Labelled versus unlabelled forms.
  - Useful versus meaningless alternative text.
  - Textual versus colour-only errors.
  - Logical versus misleading focus order.

## Deliverable

A working Accessibility Lab with clear, practical comparisons.

---

# Phase 11 — BlindUI Experience Concept and Storyboard

## Goal

Design the central BlindUI Experience before implementing it.

## Tasks

- Define the exact experience objective.
- Define the emotional progression.
- Define where the user briefly feels lost.
- Define how semantic structure helps the user recover.
- Define the sequence of tasks.
- Define visual-layer withdrawal.
- Define guided and natural screen-reader modes.
- Define humour boundaries.
- Define the final reveal.
- Define all text, transitions, states, and accessibility behaviours.
- Produce a complete storyboard and interaction map.

## Deliverable

An approved BlindUI Experience specification.

Do not implement the full experience before this phase is approved.

---

# Phase 12 — BlindUI Experience Technical Prototype

## Goal

Prove that the central technical idea works safely.

## Tasks

- Build the experience layout.
- Build mode selection.
- Implement the visual blackout layer.
- Keep semantic content in the accessibility tree.
- Implement focus and escape behaviour.
- Prototype guided narration.
- Add transcript and fallback behaviour.
- Test natural screen-reader mode.
- Test reduced motion.
- Verify that visual hiding does not remove content semantics.

## Deliverable

A working technical prototype proving the experience is viable.

---

# Phase 13 — BlindUI Experience Full Implementation

## Goal

Build the complete approved experience.

## Tasks

- Implement the full storyboard.
- Implement all semantic tasks.
- Implement transitions and visual composition.
- Implement guided narration.
- Implement status announcements.
- Implement error recovery.
- Implement the final reveal.
- Implement restart and exit.
- Implement mobile and reduced-motion variants.
- Add unit and end-to-end tests.
- Perform a dedicated visual review.

## Deliverable

A complete, polished, and tested BlindUI Experience.

---

# Phase 14 — Site Check Product Design

## Goal

Design the "Bu site gerçek mi, sahte mi?" feature before adding external data.

## Tasks

- Design URL input and validation.
- Design loading and analysis states.
- Design explainable result categories.
- Design evidence presentation.
- Design safety recommendations.
- Design unknown and conflicting states.
- Ensure results are understandable without colour.
- Create realistic mocked scenarios.

## Deliverable

A complete front-end prototype of Site Check using mocked evidence.

---

# Phase 15 — Verified Domain and Evidence System

## Goal

Create the trusted-data architecture behind Site Check.

## Tasks

- Define organisation, brand, domain, evidence, source, and verification models.
- Support active, redirected, retired, and disputed domains.
- Record source and last-verification dates.
- Create import boundaries for official sources.
- Create manual-review states.
- Add an initial verified data set from authoritative sources.
- Document evidence strength.

## Deliverable

A working verified-domain registry with traceable evidence.

---

# Phase 16 — URL and Threat Analysis

## Goal

Add dynamic analysis for unknown or suspicious addresses.

## Tasks

- Normalise URLs safely.
- Extract registrable domains correctly.
- Detect misleading subdomains.
- Detect lookalike domains and homoglyphs.
- Detect suspicious words and patterns.
- Integrate appropriate threat-reputation services.
- Add RDAP or registration signals where reliable.
- Protect all server-side requests from SSRF.
- Add rate limiting, timeout, caching, and error handling.
- Keep threat reputation separate from official-domain verification.

## Deliverable

A secure and explainable URL-analysis service.

---

# Phase 17 — Site Check Integration

## Goal

Combine verified evidence and dynamic analysis into the final product.

## Tasks

- Connect the front end to the protected API.
- Combine official-domain matching, similarity analysis, threat results, and registration signals.
- Produce understandable result summaries.
- Never label an unknown site as safe.
- Provide clear next actions.
- Add accessible live status and focus behaviour.
- Add unit, integration, and end-to-end tests.

## Deliverable

A functional Site Check feature with explainable results.

---

# Phase 18 — Real Content Expansion

## Goal

Expand the platform with carefully researched content.

## Tasks

- Add verified beginner guides.
- Add daily internet-use guides.
- Expand shortcut data by platform.
- Add troubleshooting content.
- Add additional practice lessons.
- Add source citations and review dates.
- Review tone and clarity.
- Remove duplicated and low-value content.

## Deliverable

A useful initial content library, not an empty product shell.

---

# Phase 19 — Global Search and Discovery

## Goal

Help users find relevant content across the platform.

## Tasks

- Search guides, tools, shortcuts, practices, and accessibility content.
- Group results by content type.
- Support keyboard navigation.
- Support tolerant matching.
- Provide useful empty states.
- Avoid exposing sensitive site-check queries in public search history.

## Deliverable

An accessible platform-wide search experience.

---

# Phase 20 — Accessibility Verification

## Goal

Perform a serious accessibility review beyond automated scanning.

## Tasks

- Test full keyboard operation.
- Test route focus management.
- Test forms and errors.
- Test dialogs and menus.
- Test zoom and reflow.
- Test reduced motion.
- Test high-contrast behaviour.
- Run axe checks.
- Perform real NVDA testing where available.
- Perform VoiceOver and TalkBack testing where available.
- Document tools and environments actually tested.
- Repair all project-created critical and serious issues.

## Deliverable

An accessibility report and a repaired product.

Never claim testing that was not actually performed.

---

# Phase 21 — Visual and Responsive Review

## Goal

Polish the complete product across screen sizes.

## Tasks

- Review every major page on desktop, tablet, and mobile.
- Capture representative screenshots.
- Check typography, spacing, rhythm, motion, and visual hierarchy.
- Remove generic AI-generated design patterns.
- Repair repeated layouts and unnecessary cards.
- Confirm the product retains one coherent identity.
- Verify that experimental visuals do not harm accessibility.

## Deliverable

A visually approved product across supported viewports.

---

# Phase 22 — Performance, Security, and SEO

## Goal

Prepare BlindUI for production.

## Tasks

- Review bundle size.
- Add route-based code splitting.
- Optimise images and fonts.
- Add metadata and social previews.
- Add sitemap and robots configuration.
- Add structured data where appropriate.
- Review external links and security headers.
- Review API rate limits and SSRF protection.
- Review secrets and environment variables.
- Review logging and user privacy.

## Deliverable

A production-ready technical build.

---

# Phase 23 — Documentation, CI, and Repository Presentation

## Goal

Prepare the project for GitHub and future maintenance.

## Tasks

- Complete README.
- Document project purpose and scope.
- Document installation and commands.
- Document architecture.
- Document accessibility decisions.
- Document Site Check methodology and limitations.
- Document content sources.
- Complete GitHub Actions.
- Add screenshots.
- Add licence and contribution guidance where appropriate.

## Deliverable

A professional and understandable repository.

---

# Phase 24 — Final Scope Review and Release

## Goal

Close the project intentionally.

## Tasks

- Compare the implementation with the master context.
- Identify missing required features.
- Remove unrelated scope.
- Repair incomplete user journeys.
- Run all final commands.
- Run production smoke tests.
- Review open issues.
- Classify genuine limitations.
- Confirm deployment.
- Confirm GitHub presentation.
- Produce the final completion report.

## Deliverable

A coherent, tested, documented, and deployable BlindUI release.

---

# Required phase report format

At the end of every phase, report:

## Completed

What was actually implemented.

## Main decisions

Important architectural, product, and design decisions.

## Files changed

Important files created or modified.

## Verification

Commands and tests executed with exact results.

## Accessibility review

What was checked and what remains unverified.

## Visual review

What was inspected and whether screenshots were produced.

## Limitations

Real limitations or unfinished work.

## Next phase

The exact scope of the following phase.

Then stop and wait for approval.
