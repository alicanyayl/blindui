# BlindUI — Visual Review: Current State

**Review Date:** 2026-08-07  
**Reviewer:** Autonomous AI Review  
**Viewport Sizes Tested:** Desktop 1440×900 · Mobile 390×844  
**App State:** Development server (`pnpm run dev`)

---

## Factual Platform Classification

| Module | Status |
|---|---|
| Platform foundation | Implemented |
| Learn architecture | Implemented — content expansion required |
| Tools architecture | Implemented — verified data expansion required |
| Practice framework | Implemented — exercise expansion required, critical render bug found |
| Accessibility Lab | Implemented — methodology review required |
| Site Check | Front-end / mock prototype only |
| BlindUI Experience | Technical prototype only |
| BlindUI Experience art direction | Intentionally unresolved |
| Threat/domain verification backend | **Not implemented** |
| Screen-reader manual verification of shortcut data | **Not completed** |

---

## Route-by-Route Findings

### `/` — Homepage

**Desktop:** Renders correctly. The headline "Ekran Kapalı. Arayüz Hâlâ Açık." is strong and has appropriate typographic scale. The amber/gold accent on the second line creates the Signal & Noise color contrast. The intent-card section works structurally.

**Mobile:** Renders reasonably but the hero section has excessive empty space above the headline and below the intent cards.

**Visual problems:**
- The homepage hero section is almost entirely empty dark space. The headline appears in roughly the top-left quarter; the rest of the viewport is unoccupied dark background. This is the most critical visual failure — the "above the fold" moment is a near-empty dark box.
- All four intent cards are visually indistinguishable — same icon style, same typography weight, same border treatment. None has a visual hierarchy signal.
- A bright cyan/blue glow line appears at the bottom of every hero section across the platform. This is visually inconsistent with the amber/charcoal palette and looks unintentional — likely a `border-color` token resolving to a blue value.
- "Metodolojimizi inceleyin" link leads to `/about`, which is currently a blank stub page.

---

### `/experience` — BlindUI Experience

**Desktop:** A narrow, centered text block. A bordered amber box ("Teknik Prototip" disclaimer), a single sentence, a Guided Mode explanation, and a CTA button. Approximately 70% of the viewport is empty dark background.

**Critical visual problems:**
- Zero visual differentiation from the rest of the platform. This page — which should be the most dramatic entry point — uses the same generic card/box layout as every other page.
- The "Deneyimi Başlat" CTA button is entirely unstyled — plain white/gray, no amber accent, no personality.
- **`/experience/start` returns a 404.** The start route does not exist or is misconfigured. This is a broken user journey.

---

### `/learn` — Learning Center Index

**Desktop:** Renders cleanly. A 2×2 category card grid.

**Visual problems:**
- All four category cards (Temeller, Semantik HTML, WAI-ARIA, Bileşenler) are visually identical — same amber book icon, same card dimensions, same minimal description.
- "WAI-ARIA" and "Bileşenler" are empty categories — this is not communicated visually.
- The card grid visual density is too low. There is nothing to draw the eye.
- The hero section is a generic left-aligned h1 + subtitle with no visual composition.

---

### `/learn/Temeller` — Category View

**Desktop:** Renders correctly. Five real guide articles display with titles, dates, level badges, and summaries.

**Visual problems:**
- The article list items are plain bordered rectangles with no visual differentiation.
- No visual indication of learning sequence. Nothing says "start here."
- The section boundary uses the same cyan/blue glow line seen on all other pages.

---

### `/learn/Temeller/ekran-okuyucu-nedir` — Guide Detail

**Desktop:** Title, breadcrumb, metadata badges, and content body render correctly.

**Critical visual problems:**
- The guide body contains a single paragraph only. The content block looks like a stub.
- Reading width is too narrow at 1440px — roughly 700px centred leaves ~370px of empty space on each side.
- No "next article" navigation, no related articles, no progress indication.
- The article structure is not differentiated from the page template.

---

### `/practice` — Practice Index

**Desktop:** Three exercise cards shown.

**Visual problems:**
- Cards are visually identical to the category cards on `/learn`. Same card template, same amber icon.
- The three cards form an irregular grid (2+1) that looks unbalanced.
- No visual distinction between "User Practice" and "Developer Practice" types.

---

### `/practice/navigate-headings` — Practice Exercise Detail

**CRITICAL BUG:** The exercise renders as **"Exercise not implemented yet."** — a placeholder string. The Navigate Headings user practice, which was claimed as implemented, does not actually render interactive content. This is a significant functional and accessibility failure.

---

### `/tools` — Shortcuts Database

**Desktop:** Search/filter controls and three sample shortcut cards display correctly. The `<kbd>` key tag display is readable. Metadata grid (Girdi Türü, Kaynak, Doğrulama) is functional.

**Visual problems:**
- Shortcut cards are very long vertically — each card contains a multi-row metadata grid.
- "Unverified" / "Sample" badges are colored text, not visually distinct pills.
- At 1440px the content area is visually narrow — large empty gutters.
- The filter buttons look like disabled secondary buttons rather than interactive controls.

---

### `/accessibility/lab` — Accessibility Lab Index

**Desktop:** Three lab scenario cards shown.

**Visual problems:**
- Identical layout treatment to `/learn` and `/practice`. These three section index pages are visually indistinguishable.
- The amber icon is the same as used throughout the site.
- Hero section is structurally identical to every other page hero.

---

### `/accessibility` — 404

**The `/accessibility` route returns 404.** Only `/accessibility/lab` works. The bare route is unhandled.

---

### `/site-check` — Domain Scanner

**Desktop:** Heading, subtitle, a disclosure box ("ÖNEMLİ NOT"), and a search field + button. Minimal and correct.

**Visual problems:**
- The "ÖNEMLİ NOT" box uses the same treatment as "Teknik Prototip" on `/experience`. The disclosure box pattern is becoming a template.
- At 1440px wide, all content is squeezed into ~50% of the viewport. The lower half is entirely empty dark space.
- The "Kontrol Et" button lacks the amber accent treatment.

---

### `/about` — About Page

**CRITICAL STUB:** The `/about` page renders with only the word "About" as a heading. Completely empty. Any user who navigates here gets effectively nothing. The homepage "Metodolojimizi inceleyin" link points here.

---

## Cross-Cutting Issues

### 1. Structural Uniformity — All Pages Look the Same

Every page follows exactly the same layout pattern:

```
[dark hero section]
  - left-aligned h1
  - 2-line subtitle
[slightly-lighter section]
  - 2-column card grid
[footer]
```

Learn, Practice, and Accessibility Lab are visually identical index pages. A user navigating between them sees no visual cue that they are in a different area of the platform.

### 2. The Cyan/Blue Glow Line

A `box-shadow` or `border` rendering artefact creates a bright cyan/blue glow along the bottom edge of the hero section on every page. Inconsistent with the amber/charcoal palette.

### 3. Empty Dark Space

Hero sections are very tall relative to content. At 1440px, a typical hero occupies 200-250px of vertical space for a heading + 1-2 sentences. 50-60% of each hero is pure dark background.

### 4. Color Palette Too Conservative

The amber accent is used almost only for the logo mark and active navigation states. The entire platform is dark grey on near-black. "Signal & Noise" has been interpreted as "use bare minimum color." The result reads as unfinished rather than intentionally sparse.

### 5. Typography Has No Hierarchy Scale

h2, h3, body text, and secondary text all appear at nearly the same visual weight. Article titles and article summaries on the guide list appear at virtually the same font size, making cards feel flat.

---

## Areas Where "Signal & Noise" Has Been Interpreted Too Literally

Signal & Noise does not mean visually empty. It means the visual layer communicates only what is meaningful. The platform currently operationalizes the concept as "remove all visual decoration," resulting in:

- Hero sections with no visual composition — just text on plain dark background
- Card grids with no differentiation between items
- CTA button on `/experience` with no visual presence
- No use of subtle textures, grid overlays, typographic scale contrasts, or compositional anchors

---

## Areas Where Visual Experimentation Can Safely Increase

1. **Homepage hero** — large typographic treatment, subtle grid/noise texture, or a visual composition reinforcing "Ekran Kapalı" concept
2. **Experience entry page** — the most justified place for dramatic visual art direction; currently generic
3. **Card differentiation** — Learn, Practice, and Lab cards can have distinct visual treatments without violating Signal & Noise
4. **Typography scale** — increasing the gap between heading sizes and body text improves hierarchy without adding noise
5. **Amber accent** — can appear more broadly as typographic accent and structural divider

---

## Mobile-Specific Problems

1. **Homepage hero:** Excessive vertical padding above headline produces a large dead zone at the top of the viewport
2. **Learn guide detail:** Very short line lengths on mobile (~35-40 chars) due to generous side padding
3. **Tools page filter buttons:** Full-width stacked buttons read as content rows rather than interactive filters
4. **Navigation:** Mobile hamburger menu was not fully tested for focus management

---

## Accessibility Concerns Visible During Inspection

1. **`/practice/navigate-headings` renders "Exercise not implemented yet."** — Keyboard-only or screen-reader users cannot complete the exercise. Functional bug + accessibility failure.
2. **`/experience/start` is a 404** — broken user journey
3. **`/about` is empty** — particularly confusing for screen-reader users relying on page content
4. **Experience CTA button** — unstyled button may have insufficient contrast against dark background
5. **Amber inline links** (e.g., in guide body text) need contrast verification against dark background

---

## Prioritized Recommended Changes

### P0 — Critical Bugs (Break user journeys)

1. Fix `/practice/navigate-headings` — exercise component renders placeholder, not interactive content
2. Fix `/experience/start` — returns 404; determine correct route and implement or redirect
3. Implement `/about` — currently only a heading; any linked page must have content
4. Fix the cyan/blue glow line — `border-b border-border` token producing visually jarring bright blue separator on every page

### P1 — High Impact Visual Failures

5. Homepage hero section is empty — above-fold moment needs composition
6. All section index pages look identical — Learn, Practice, Lab need visual differentiation
7. Experience entry page needs design — the platform's most distinctive feature uses the same layout as everything else

### P2 — Visual Polish

8. Increase typographic scale contrast — h2 vs body text needs more differentiation
9. Differentiate card types — Learn guides, Practice exercises, Lab scenarios should not share the same card template
10. Amber accent is underused — apply more deliberately as structural and typographic accent
11. Content areas at 1440px leave excessive empty side margins — review max-width decisions
12. Site Check page needs more presence — currently feels like a form field on an empty page

### P3 — Content Gaps

13. WAI-ARIA and Bileşenler categories are empty — add placeholder content or hide until populated
14. Guide articles contain single-paragraph content — stub-level reading experience
15. Shortcut database has only 3 entries — appears sparse to users landing on `/tools`

---

## Screenshots Reference

All screenshots stored at: `docs/screenshots/review-current/`

| Route | Desktop | Mobile |
|---|---|---|
| `/` | homepage-desktop.png | homepage-mobile.png |
| `/experience` | experience-desktop.png | experience-mobile.png |
| `/experience/start` | experience_start_desktop — **404** | — |
| `/learn` | learn-desktop.png | learn-mobile.png |
| `/learn/Temeller` | learn_temeller_desktop.png | learn_temeller_mobile.png |
| `/learn/Temeller/ekran-okuyucu-nedir` | learn-guide-desktop.png | learn_ekran_mobile.png |
| `/practice` | practice-desktop.png | practice-mobile.png |
| `/practice/navigate-headings` | practice-headings-desktop.png | practice_headings_mobile.png |
| `/tools` | tools-desktop.png | tools-mobile.png |
| `/accessibility` | accessibility_desktop — **404** | — |
| `/accessibility/lab` | accessibility-lab-desktop.png | accessibility_lab_mobile.png |
| `/site-check` | site-check-desktop.png | site-check-mobile.png |
| `/about` | about-desktop.png | about-mobile.png |
