# BlindUI — Master Project Context

You are designing and developing a production-quality web platform named **BlindUI**.

BlindUI is not a single landing page, a one-off accessibility demonstration, or a generic educational portal. It is a multi-purpose accessibility platform combining interactive experiences, practical education, digital safety, and accessible web awareness.

The platform must be designed and implemented as a coherent product with a distinctive identity, clear information architecture, reusable technical foundations, and strong accessibility from the first line of code.

---

# 1. Core purpose

BlindUI exists to make the internet more accessible, understandable, and safer.

Its primary goals are:

1. Demonstrate that the web is not made only of visual interfaces.
2. Show how semantic HTML, keyboard navigation, accessible names, headings, landmarks, forms, and screen readers create an interface beyond the visible layer.
3. Provide practical learning resources for blind and visually impaired users.
4. Teach screen-reader and keyboard-based internet usage through real examples and exercises.
5. Help users understand suspicious websites, misleading domain names, and common online fraud signals.
6. Help developers and designers understand the real effects of accessible and inaccessible implementation decisions.
7. Build a platform that users can return to for education, practice, tools, and guidance.

BlindUI must provide real value rather than only raising awareness.

---

# 2. Central product principle

BlindUI's central statement is:

> Ekran kapalı. Arayüz hâlâ açık.

English version:

> The screen is off. The interface is still there.

This sentence represents the idea that visual presentation may disappear while meaning, structure, interaction, and content continue to exist.

BlindUI must never claim that it simulates blindness or shows sighted users what being blind feels like.

The project is about experiencing the importance of accessible structure, not imitating disability.

---

# 3. Target users

BlindUI serves several related user groups.

## Blind and visually impaired users

They should be able to:

- Learn how to use the internet with screen readers.
- Discover useful keyboard and gesture shortcuts.
- Practise navigating headings, links, forms, tables, and documents.
- Access practical guides for everyday digital tasks.
- Understand common online fraud and fake-site warning signs.
- Use every part of the platform without relying on sight.

## People beginning to use assistive technologies

They should be able to:

- Understand what a screen reader is.
- Choose an appropriate tool for their device.
- Learn the basic mental model of screen-reader navigation.
- Progress from beginner lessons to practical tasks.

## Developers and designers

They should be able to:

- Experience the difference between visual appearance and semantic structure.
- Compare accessible and inaccessible implementations.
- Understand how real HTML semantics affect usability.
- Learn why accessible design is not the opposite of high-quality visual design.

## Educators, institutions, and the general public

They should be able to:

- Use BlindUI as an educational resource.
- Understand how blind users interact with websites.
- Learn the fundamentals of accessible and safe digital experiences.

---

# 4. Main product areas

BlindUI should initially contain the following primary areas.

## Home

The home page introduces BlindUI, explains its purpose, and directs users toward the most relevant part of the platform.

It should help users choose between:

- Experiencing BlindUI.
- Learning to use the internet with a screen reader.
- Practising accessible web interactions.
- Checking a suspicious website.
- Learning about accessible web design.

The home page must feel like the entrance to a coherent platform, not a collection of unrelated product cards.

---

## BlindUI Experience

Route group:

- `/experience`
- `/experience/start`

BlindUI Experience is the platform's central interactive experience.

During this experience, the visual layer of the interface will be deliberately withdrawn while the semantic HTML, keyboard interaction, accessible structure, and screen-reader experience remain available.

The user is the subject of the experience. Do not introduce an unnecessary fictional guide or central character.

The detailed narrative, visual transitions, humour, philosophical references, tasks, and final reveal will be designed in a later dedicated phase.

For the initial platform architecture, only prepare the correct technical and navigational foundation for this experience.

---

## Learn

Route group:

- `/learn`
- `/learn/:category`
- `/learn/:category/:slug`

This is the main educational area for blind and visually impaired users.

Possible content areas include:

- What screen readers are.
- NVDA basics.
- VoiceOver basics.
- TalkBack basics.
- Keyboard navigation.
- Heading navigation.
- Link navigation.
- Forms and validation.
- Tables.
- Images and alternative text.
- PDFs and scanned documents.
- Email and attachments.
- Online shopping.
- Government services.
- Banking and secure transactions.
- Common accessibility problems.

Content must support different formats:

- Quick explanation.
- Step-by-step guide.
- Practical example.
- Interactive exercise.
- Troubleshooting section.
- Related shortcuts.

Do not fill the project with low-quality generated articles. Build a strong content structure first.

---

## Practice

Route group:

- `/practice`
- `/practice/:slug`

This area contains interactive exercises based on real accessible web behaviours.

Initial exercise categories may include:

- Navigating by headings.
- Navigating by landmarks.
- Understanding meaningful link text.
- Filling accessible forms.
- Finding and correcting form errors.
- Reading tables.
- Understanding alternative text.
- Comparing accessible and inaccessible controls.

Practice activities must use real semantic HTML and realistic keyboard behaviour.

Do not simulate screen-reader behaviour with fake custom controls when native HTML can provide the actual experience.

---

## Site Check

Route:

- `/site-check`

Public-facing title:

> Bu site gerçek mi, sahte mi?

This feature helps users evaluate suspicious websites and domain names.

It should eventually combine:

- Verified official-domain records.
- Organisation and brand matching.
- Domain-name similarity analysis.
- Suspicious character and homoglyph detection.
- URL structure analysis.
- Threat reputation services.
- Registration and domain-age signals.
- Official registry and regulatory evidence.

The system must never present an uncertain result as a guarantee.

Possible result categories:

- Matches a verified official domain.
- A registered organisation record was found.
- Similar to an official domain but does not match.
- Could not be verified.
- Known security threat detected.

The first implementation should focus on architecture and an explainable user interface. Real data integrations will be introduced in later phases.

---

## Tools and Shortcuts

Route group:

- `/tools`
- `/tools/screen-readers`
- `/tools/shortcuts`
- `/tools/:slug`

This area helps users discover assistive technologies and relevant commands.

It may include:

- NVDA.
- VoiceOver for macOS.
- VoiceOver for iPhone and iPad.
- TalkBack.
- JAWS where reliable information and testing are available.
- Browser accessibility settings.
- OCR and document tools.
- Troubleshooting resources.

The shortcut interface should be task-oriented.

Instead of showing only a massive table, it should answer questions such as:

- How do I move to the next heading?
- How do I list links?
- How do I find a form field?
- How do I navigate a table?
- How do I stop reading?
- How do I open the rotor or elements list?

Shortcuts must later be verified against reliable and current documentation.

---

## Accessibility Lab

Route group:

- `/accessibility`
- `/accessibility/lab`
- `/accessibility/:slug`

This area is primarily for developers, designers, educators, and curious users.

It should compare accessible and inaccessible implementations such as:

- Native button versus clickable `div`.
- Meaningful link versus "click here".
- Correct heading structure versus visual-only headings.
- Labelled form field versus placeholder-only field.
- Useful alternative text versus meaningless alternative text.
- Textual error message versus colour-only error.
- Logical focus order versus visual-only ordering.

The accessible and inaccessible examples must be clearly identified and safely contained so intentionally bad examples do not damage the accessibility of the entire page.

---

## About

Route group:

- `/about`
- `/accessibility-statement`
- `/methodology`

These pages explain:

- What BlindUI is.
- What BlindUI is not.
- Why the project exists.
- Its accessibility principles.
- How educational content is researched.
- How site-verification evidence is evaluated.
- Known limitations.
- How users can provide feedback.

---

# 5. Information architecture

The top-level navigation should remain understandable and limited.

Recommended primary navigation concepts:

- Ana Sayfa
- Deneyim
- Öğren
- Pratik
- Site Kontrolü
- Araçlar
- Erişilebilir Web
- Hakkında

The final labels and grouping may be refined during the information-architecture phase.

Do not hide essential sections inside unclear menus.

The navigation must work with:

- Keyboard.
- Screen readers.
- Touch.
- Mobile devices.
- Browser zoom.
- Reduced-motion settings.

---

# 6. Technical stack

Use a modern React and TypeScript architecture.

## Core web application

- React 19
- Vite
- TypeScript with strict mode
- pnpm
- Tailwind CSS v4
- TanStack Router
- TanStack Query
- Zustand
- Zod
- React Hook Form
- `@hookform/resolvers`
- Motion
- Lucide React
- Radix UI primitives or carefully adapted ShadCN components
- `class-variance-authority`
- `clsx`
- `tailwind-merge`
- Sonner
- date-fns

TanStack Query should be used for actual server state and asynchronous data, not for static local content.

Zustand should be used only where shared client state is genuinely required.

Prefer native HTML before using Radix, ARIA, or custom interaction patterns.

## Testing

- Vitest
- React Testing Library
- `@testing-library/user-event`
- Playwright
- `@axe-core/playwright`

## Code quality

- ESLint
- Prettier
- TypeScript strict mode
- GitHub Actions

## API layer

The site-verification feature will eventually require a protected server-side API.

Preferred stack:

- Node.js
- Express
- TypeScript
- Zod
- Rate limiting
- Request timeouts
- SSRF protection
- Secure environment-variable handling

Do not expose external threat-intelligence API keys to the browser.

The repository may use a pnpm workspace with:

```txt
apps/
  web/
  api/

packages/
  shared/
```

Use this structure only if it improves maintainability. Do not introduce monorepo complexity without a clear benefit.

---

# 7. Content architecture

Content must not be scattered across large JSX files.

Create typed models for:

- Guides.
- Guide categories.
- Practice lessons.
- Assistive tools.
- Screen readers.
- Keyboard shortcuts.
- Verified organisations.
- Official domains.
- Evidence sources.
- Site-analysis results.

Use TypeScript and Zod where validation provides value.

The architecture should allow content to begin as local typed files and move to a database or CMS later without rewriting the entire UI.

Do not add a CMS during the initial foundation unless explicitly requested.

---

# 8. Accessibility principles

Accessibility is the product foundation, not a later audit task.

The implementation must follow these principles:

1. Use semantic HTML.
2. Prefer native elements and behaviours.
3. Provide logical heading hierarchy.
4. Provide meaningful landmarks.
5. Provide visible and consistent keyboard focus.
6. Support full keyboard operation.
7. Manage focus after route changes and dialogs.
8. Provide proper labels, descriptions, instructions, and errors.
9. Do not rely on colour, sound, position, or animation alone.
10. Respect `prefers-reduced-motion`.
11. Support zoom and content reflow.
12. Keep DOM order meaningful.
13. Avoid unnecessary ARIA.
14. Ensure status messages are announced appropriately.
15. Avoid keyboard traps.
16. Test with actual browser accessibility behaviour.
17. Design for blind users as direct users of the product, not as an abstract audience.

Target WCAG 2.2 AA as the minimum baseline.

---

# 9. Design principles

The visual design must be distinctive, thoughtful, modern, and intentionally art-directed.

Avoid:

- Generic SaaS layouts.
- Repeated rounded feature cards.
- Purple and blue gradient branding.
- Glassmorphism.
- Excessive floating panels.
- Giant centred marketing headlines.
- Decorative accessibility icons everywhere.
- Random animations.
- Template-like AI-generated copy.
- A sterile government-portal appearance.

BlindUI should demonstrate that accessible design can also be visually ambitious.

The visual identity may use:

- Perceptual composition.
- Layered typography.
- Controlled movement.
- Alignment and misalignment.
- Depth, shadows, traces, and transitions.
- Editorial layouts.
- Meaningful visual transformations.
- Different visual rhythms across product areas.

However:

- Visual experimentation must never damage readability or accessibility.
- DOM order must remain logical.
- Motion must have a reduced-motion alternative.
- Text must remain selectable.
- The interface must not depend on a canvas-only experience.
- Visual novelty must serve the product idea.

During the visual-direction phase, propose multiple genuinely different design directions before implementing the final system.

Do not commit to a final aesthetic before review.

---

# 10. Tone and writing

The product voice should be:

- Clear.
- Intelligent.
- Human.
- Calm.
- Respectful.
- Occasionally dry or lightly humorous.
- Never condescending.
- Never overly corporate.
- Never artificially inspirational.

Humour may target:

- Bad links.
- Missing labels.
- Poor alternative text.
- Confusing interfaces.
- "It works on my machine" culture.
- Inaccessible corporate websites.

Humour must not target blind users or disability.

Do not generate large quantities of final educational copy before the content model and editorial standards are approved.

---

# 11. Product boundaries

Do not add unrelated features such as:

- Social network functionality.
- User profiles.
- Gamified leaderboards.
- Generic dashboards.
- Component marketplaces.
- Accessibility certification claims.
- An automatic legal-compliance guarantee.
- A browser extension.
- A public CMS.
- A design-system registry.
- An AI chatbot added only because the project mentions AI.
- Features that do not directly support BlindUI's goals.

Do not describe unfinished prototypes as complete tools.

---

# 12. Definition of the product

BlindUI is:

> A multi-purpose accessibility platform that combines interactive web experiences, practical screen-reader education, accessible interaction practice, digital-safety guidance, and accessible web awareness.

Its primary objective is:

> To help build an internet that remains usable, understandable, and trustworthy beyond its visual layer.
