# BlindUI — Information Architecture

**Phase 1 Deliverable** | Product Architecture and Information Architecture

---

## 1. Site Map

### Route Hierarchy

```
/                                    Ana Sayfa (Home)
├── /experience                      Deneyim (Experience intro)
│   └── /experience/start            Deneyimi Başlat (Experience — special layout)
├── /learn                           Öğren (Learn index)
│   ├── /learn/:category             Category listing
│   └── /learn/:category/:slug       Guide detail
├── /practice                        Pratik (Practice index)
│   └── /practice/:slug              Exercise
├── /site-check                      Site Kontrolü (Site Check)
├── /tools                           Araçlar (Tools index)
│   ├── /tools/screen-readers        Ekran Okuyucular
│   ├── /tools/shortcuts             Kısayollar
│   └── /tools/:slug                 Tool detail
├── /accessibility                   Erişilebilir Web (Accessibility section)
│   ├── /accessibility/lab           Laboratuvar
│   └── /accessibility/:slug         Comparison detail
├── /about                           Hakkında (About)
├── /accessibility-statement         Erişilebilirlik Bildirimi
└── /methodology                     Metodoloji
```

---

## 2. Complete Route Table

| #   | Route                      | Turkish Label             | Parent             | Page Type         | Layout     |
| --- | -------------------------- | ------------------------- | ------------------ | ----------------- | ---------- |
| 1   | `/`                        | Ana Sayfa                 | —                  | Landing           | Standard   |
| 2   | `/experience`              | Deneyim                   | —                  | Feature intro     | Standard   |
| 3   | `/experience/start`        | Deneyimi Başlat           | `/experience`      | Interactive       | Experience |
| 4   | `/learn`                   | Öğren                     | —                  | Category index    | Standard   |
| 5   | `/learn/:category`         | [Category]                | `/learn`           | Guide list        | Standard   |
| 6   | `/learn/:category/:slug`   | [Guide]                   | `/learn/:category` | Guide detail      | Standard   |
| 7   | `/practice`                | Pratik                    | —                  | Exercise index    | Standard   |
| 8   | `/practice/:slug`          | [Exercise]                | `/practice`        | Exercise          | Standard   |
| 9   | `/site-check`              | Site Kontrolü             | —                  | Tool              | Standard   |
| 10  | `/tools`                   | Araçlar                   | —                  | Tool index        | Standard   |
| 11  | `/tools/screen-readers`    | Ekran Okuyucular          | `/tools`           | Listing           | Standard   |
| 12  | `/tools/shortcuts`         | Kısayollar                | `/tools`           | Searchable list   | Standard   |
| 13  | `/tools/:slug`             | [Tool]                    | `/tools`           | Detail            | Standard   |
| 14  | `/accessibility`           | Erişilebilir Web          | —                  | Section intro     | Standard   |
| 15  | `/accessibility/lab`       | Laboratuvar               | `/accessibility`   | Comparison list   | Standard   |
| 16  | `/accessibility/:slug`     | [Comparison]              | `/accessibility`   | Comparison detail | Standard   |
| 17  | `/about`                   | Hakkında                  | —                  | About             | Standard   |
| 18  | `/accessibility-statement` | Erişilebilirlik Bildirimi | `/about`           | Statement         | Standard   |
| 19  | `/methodology`             | Metodoloji                | `/about`           | Methodology       | Standard   |

---

## 3. Navigation Structure

### Primary Navigation (8 items)

| Order | Label            | Route            |
| ----- | ---------------- | ---------------- |
| 1     | Ana Sayfa        | `/`              |
| 2     | Deneyim          | `/experience`    |
| 3     | Öğren            | `/learn`         |
| 4     | Pratik           | `/practice`      |
| 5     | Site Kontrolü    | `/site-check`    |
| 6     | Araçlar          | `/tools`         |
| 7     | Erişilebilir Web | `/accessibility` |
| 8     | Hakkında         | `/about`         |

### Skip Navigation

"Ana içeriğe atla" targeting `<main id="main-content">`

### Breadcrumbs

On all pages except Home and Experience Start.
Format: `Ana Sayfa > [Section] > [Subsection] > [Page]`

---

## 4. Layout Boundaries

### Standard Layout

All pages except `/experience/start`:

- Skip link → Header (logo + nav) → Breadcrumb (conditional) → Main → Footer

### Experience Layout

Only `/experience/start`:

- Skip link → Minimal header (exit only) → Main (visual layer withdrawable) → No footer
- Navigation hidden visually but preserved in accessibility tree
- Visual withdrawal via CSS (not `display: none`)

---

## 5. Content Types

| Type                 | Feature Area      | Format                |
| -------------------- | ----------------- | --------------------- |
| Guide                | Learn             | Typed TS with Zod     |
| GuideCategory        | Learn             | Typed TS              |
| PracticeExercise     | Practice          | Typed TS + Component  |
| ScreenReader         | Tools             | Typed TS              |
| Shortcut             | Tools             | Typed TS              |
| ShortcutCategory     | Tools             | Typed TS              |
| Comparison           | Accessibility Lab | Typed TS + Component  |
| VerifiedOrganisation | Site Check        | Typed TS (future API) |
| OfficialDomain       | Site Check        | Typed TS (future API) |
| SiteAnalysisResult   | Site Check        | Runtime (future API)  |

---

## 6. State Requirements

| Feature           | Zustand           | TanStack Query | Local Content | API |
| ----------------- | ----------------- | -------------- | ------------- | --- |
| Home              | —                 | —              | ✓             | No  |
| Experience        | ✓ (state machine) | —              | ✓             | No  |
| Learn             | —                 | —              | ✓             | No  |
| Practice          | Local state       | —              | ✓             | No  |
| Site Check        | Local state       | ✓ (Phase 14+)  | —             | Yes |
| Tools             | Local state       | —              | ✓             | No  |
| Accessibility Lab | Local state       | —              | ✓             | No  |
| About             | —                 | —              | ✓             | No  |

---

## 7. Route Change Behaviour

1. Update `<title>` to `[Page Title] — BlindUI`
2. Move focus to `<h1>` of new page
3. Screen readers announce via title update
