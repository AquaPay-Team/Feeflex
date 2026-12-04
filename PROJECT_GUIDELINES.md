# FeeFlex — Project Guidelines & Frontend Engineering Standards

> **Mandatory Reference Document**
> Every developer and AI coding agent working on the FeeFlex frontend **must** read and follow this document before creating, editing, or reviewing any code in this repository.

---

## Table of Contents

1. [Technology Stack & File Conventions](#1-technology-stack--file-conventions)
2. [Typography System](#2-typography-system)
3. [Spacing System](#3-spacing-system)
4. [Layout Dimensions](#4-layout-dimensions)
5. [Component Dimensions](#5-component-dimensions)
6. [Border Radius & Elevation](#6-border-radius--elevation)
7. [Responsive Breakpoints](#7-responsive-breakpoints)
8. [Architecture & React Coding Standards](#8-architecture--react-coding-standards)
9. [Tailwind CSS Standards](#9-tailwind-css-standards)
10. [Financial UI Standards](#10-financial-ui-standards)
11. [Accessibility Standards (WCAG 2.2 AA)](#11-accessibility-standards-wcag-22-aa)
12. [Mandatory AI Development Rules](#12-mandatory-ai-development-rules)
13. [Design Scope & Deferred Decisions](#13-design-scope--deferred-decisions)

---

## 1. Technology Stack & File Conventions

### 1.1 Approved Core Stack

FeeFlex uses **only** the following core technologies:

| Layer | Technology |
|---|---|
| UI Library | React.js |
| Language | JavaScript (ES6+) |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| Icons | Lucide React |

### 1.2 Prohibited & Restricted Additions

- **Do not use TypeScript.** All source files must be written in standard ES6+ JavaScript.
- **Do not introduce unnecessary dependencies** (such as Redux, Zustand, TanStack Query, Next.js, or external UI component kits) without explicit architectural justification and approval.
- Use native React primitives (`useState`, `useReducer`, `useContext`, custom hooks) and browser/Vite capabilities first.

### 1.3 File & Naming Conventions

| Artifact Type | Extension | Naming Convention | Example |
|---|---|---|---|
| React Components & Layouts | `.jsx` | `PascalCase` | `DashboardLayout.jsx`, `InstallmentCard.jsx` |
| Hooks, Utilities, Helpers, Config, Services | `.js` | `camelCase` | `apiClient.js`, `formatCurrency.js`, `useDebounce.js` |
| Route & Constant Definitions | `.js` | `camelCase` filenames; `UPPER_SNAKE_CASE` constants | `routeConfig.js`, `endpoints.js` |
| Stylesheets | `.css` | `kebab-case` or standard `index.css` | `index.css` |
| Feature Directories | — | `kebab-case` | `tutor-discovery/`, `institute-management/` |
| Page Route Directories | — | `PascalCase` | `MyTutors/`, `ForgotPassword/` |

---

## 2. Typography System

Consistent typography is mandatory across all public pages, authentication flows, and role-based dashboards (Parent/Student, Tutor, Institute, Admin).

### 2.1 Font Families

- **Primary Font:** `Inter`
- **Secondary Font:** `Plus Jakarta Sans`
- **Fallback Stack:** `system-ui, sans-serif`

**Usage Rules:**
- Use `Inter` as the default font family across the entire application (`body`, forms, tables, dashboards, and controls).
- `Plus Jakarta Sans` may be used selectively for prominent display/hero headings, provided its usage remains consistent across similar page contexts.

### 2.2 Font Weights

| Weight Name | Numeric Value | Tailwind Utility | Primary Usage |
|---|---:|---|---|
| Regular | `400` | `font-normal` | Body copy, table cells, descriptions, helper text |
| Medium | `500` | `font-medium` | Form labels, navigation links, button labels, badges |
| Semibold | `600` | `font-semibold` | Card headings, subheadings (`H3`–`H5`), overlines |
| Bold | `700` | `font-bold` | Page headings (`H1`, `H2`), primary KPI figures |
| Extra Bold | `800` | `font-extrabold` | Selected hero display headings |

> Avoid introducing intermediate or excessive font-weight variations outside this scale.

### 2.3 Desktop Typography Scale

| Element | Font Size | Weight | Line Height |
|---|---:|---:|---:|
| Hero heading | `56px` | `700` | `1.1` |
| H1 | `40px` | `700` | `1.2` |
| H2 | `32px` | `700` | `1.25` |
| H3 | `24px` | `600` | `1.3` |
| H4 | `20px` | `600` | `1.4` |
| H5 | `18px` | `600` | `1.4` |
| Body large | `16px` | `400` | `1.6` |
| Body | `14px` | `400` | `1.5` |
| Small text | `13px` | `400` | `1.5` |
| Caption | `12px` | `400` | `1.4` |
| Overline | `11px` | `600` | `1.4` |

### 2.4 Mobile Typography Scale

| Element | Font Size |
|---|---:|
| Hero heading | `36px` |
| H1 | `32px` |
| H2 | `26px` |
| H3 | `22px` |
| H4 | `18px` |
| Body large | `16px` |
| Body | `14px` |
| Small text | `13px` |
| Caption | `12px` |

> **Responsive Requirement:** Always apply responsive typography utilities to all hero, page, and section headings so text scales cleanly between mobile and desktop viewports.

### 2.5 Letter Spacing

| Context | Letter Spacing |
|---|---|
| Hero headings | `-1.5px` to `-2px` |
| Page headings (`H1`, `H2`) | `-0.8px` to `-1px` |
| Section headings (`H3`, `H4`) | `-0.5px` |
| Body text | `normal` (`0`) |
| Uppercase labels / overlines | `0.5px` to `1px` |

---

## 3. Spacing System

All margins, paddings, gaps, and structural offsets must follow a strict **4px-based spacing scale**.

| Token | Size (`px`) | Size (`rem`) | Common Usage |
|---|---:|---:|---|
| `1` | `4px` | `0.25rem` | Tight inline gaps, icon-to-text micro spacing |
| `2` | `8px` | `0.5rem` | Label-to-input gap, compact badge/chip gaps |
| `3` | `12px` | `0.75rem` | Small button padding, compact list item gaps |
| `4` | `16px` | `1rem` | Mobile container padding, compact card padding, form field spacing |
| `5` | `20px` | `1.25rem` | Standard card padding, standard card gap |
| `6` | `24px` | `1.5rem` | Tablet container padding, large card padding, standard grid gap |
| `8` | `32px` | `2rem` | Desktop container padding, major block separation |
| `10` | `40px` | `2.5rem` | Mobile vertical section padding |
| `12` | `48px` | `3rem` | Large feature group separation |
| `16` | `64px` | `4rem` | Mobile navbar height, dashboard header height |
| `20` | `80px` | `5rem` | Desktop vertical section padding |
| `24` | `96px` | `6rem` | Extended hero/landing section spacing |

> **Rule:** Avoid arbitrary pixel values (e.g., `17px`, `22px`, `35px`) unless a specific layout constraint explicitly requires them.

---

## 4. Layout Dimensions

### 4.1 Main Containers

| Container / Padding | Dimension |
|---|---|
| Maximum content width | `1440px` |
| Standard content width | `1280px` |
| Reading content width (long-form prose, FAQs, legal) | `760px` |
| Desktop horizontal padding | `32px` |
| Tablet horizontal padding | `24px` |
| Mobile horizontal padding | `16px` |

### 4.2 Navigation & Shell Chrome

| Element | Dimension |
|---|---|
| Desktop navbar height | `72px` |
| Mobile navbar height | `64px` |
| Dashboard header height | `64px` |
| Desktop sidebar width (expanded) | `260px` |
| Desktop sidebar width (collapsed) | `76px` |

### 4.3 Section & Grid Spacing

| Context | Dimension |
|---|---|
| Desktop section padding (vertical) | `80px` (`py-20`) |
| Tablet section padding (vertical) | `56px` |
| Mobile section padding (vertical) | `40px` (`py-10`) |
| Standard card gap | `20px` (`gap-5`) |
| Standard grid gap | `24px` (`gap-6`) |

---

## 5. Component Dimensions

### 5.1 Buttons

| Size | Height | Horizontal Padding | Text Size |
|---|---:|---:|---:|
| Small | `32px` | `12px` | `12px` |
| Medium (default) | `40px` | `16px` | `14px` |
| Large | `48px` | `24px` | `15px` |
| Extra large | `52px` | `28px` | `16px` |

- Maintain consistent vertical alignment (`inline-flex items-center justify-center`) and clear touch targets on mobile.

### 5.2 Form Elements

| Element | Standard Height / Size |
|---|---:|
| Text / Email / Password / Number Input | `44px` |
| Large Input | `48px` |
| Select Dropdown | `44px` |
| Search Field | `44px` |
| Textarea (minimum height) | `100px` |

**Form Typography:**
- Input text: `14px`
- Form labels: `13px`, weight `500`
- Helper / validation text: `12px`

### 5.3 Cards

| Property | Dimension |
|---|---|
| Compact padding | `16px` |
| Standard padding | `20px` |
| Large padding | `24px` |
| Standard border radius | `12px` |
| Large border radius | `16px` |

### 5.4 Modals & Drawers

| Variant | Maximum Width |
|---|---|
| Small modal | `400px` |
| Medium modal | `560px` |
| Large modal | `760px` |
| Extra large modal | `960px` |
| Mobile modal | Maximum available viewport width with `16px` horizontal margins (`calc(100vw - 32px)`) |

---

## 6. Border Radius & Elevation

### 6.1 Border Radius Tokens

| Token | Value | Typical Usage |
|---|---:|---|
| Small | `6px` | Checkboxes, small tags, inner badges, compact inputs |
| Medium | `8px` | Standard buttons, form inputs, selects, dropdown items |
| Large | `12px` | Standard cards, table containers, alert banners |
| Extra large | `16px` | Large cards, modals, drawers, feature panels |
| Section / Container | `20px` | Hero containers, spotlight sections, large callout blocks |
| Full pill | `9999px` | Pill badges, avatars, toggle switches, pill buttons |

### 6.2 Elevation & Shadow Hierarchy

Use subtle, consistent elevation levels to communicate layering without heavy drop shadows:

| Level | Usage |
|---|---|
| Level 0 (Flat) | Base page canvas, inline containers, flat table rows |
| Level 1 (Subtle) | Standard cards, summary tiles, resting interactive surfaces |
| Level 2 (Raised) | Sticky headers, hovered cards, active floating controls |
| Level 3 (Overlay) | Dropdown menus, popovers, tooltips, autocomplete lists |
| Level 4 (Modal) | Dialogs, confirmation modals, slide-over drawers |

---

## 7. Responsive Breakpoints

FeeFlex strictly follows **mobile-first** responsive development. Base classes target mobile viewports (`0–639px`), and progressive enhancements are layered upward using breakpoint prefixes.

| Device Category | Breakpoint | Tailwind Prefix |
|---|---:|---|
| Mobile | `0–639px` | *(default / unprefixed)* |
| Small tablet | `640px` | `sm:` |
| Tablet | `768px` | `md:` |
| Laptop | `1024px` | `lg:` |
| Desktop | `1280px` | `xl:` |
| Large desktop | `1536px` | `2xl:` |

### Responsive Implementation Rules

- **Navigation:** Collapse desktop horizontal navbars and `260px` sidebars into mobile-friendly headers (`64px`) and accessible drawers below `lg` (`1024px`).
- **Tables & Financial Ledgers:** Support horizontal scroll wrappers or responsive stacked card views on mobile so amounts, dates, and statuses never clip or overflow.
- **Dashboards:** Stack KPI and summary grids cleanly on mobile (`1` column), expand to `2` columns on `sm`/`md`, and scale to `3–4` columns on `lg`/`xl`.
- **Forms & Modals:** Stack multi-column form rows vertically on mobile; enforce `16px` viewport margins on mobile modals.

---

## 8. Architecture & React Coding Standards

### 8.1 Feature-Based Modular Architecture

Organize all code according to the established repository layout under `src/`:

- `src/components/`: Globally reusable UI primitives (`ui/`, `forms/`, `navigation/`, `feedback/`, `common/`). Must remain domain-agnostic.
- `src/layouts/`: Portal and page structural shells (`PublicLayout.jsx`, `AuthLayout.jsx`, `DashboardLayout.jsx`, `ParentLayout.jsx`, `TutorLayout.jsx`, `InstituteLayout.jsx`, `AdminLayout.jsx`).
- `src/features/`: Isolated business domains (`authentication`, `tutor-discovery`, `tutor-management`, `student-management`, `institute-management`, `payments`, `installments`, `transactions`, `settlements`, `attendance`, `scheduling`, `notifications`, `analytics`). Feature-specific components, hooks, and domain logic belong inside their respective feature directory.
- `src/pages/`: Thin route entry views grouped by portal (`public`, `auth`, `parent`, `tutor`, `institute`, `admin`). Pages compose layouts and feature modules without embedding raw API calls or complex business logic.
- `src/routes/`: Centralized routing (`routeConfig.js`, `PublicRoutes.jsx`, `ProtectedRoutes.jsx`, `AppRoutes.jsx`).
- `src/services/`: Centralized API transport (`services/api/apiClient.js`, `services/api/endpoints.js`) and domain API service wrappers (`services/modules/`).
- `src/hooks/`, `src/context/`, `src/constants/`, `src/utils/`, `src/helpers/`, `src/data/`, `src/config/`: Shared cross-cutting utilities, static mock data, and app-wide configuration.

### 8.2 Component & Logic Rules

1. **Functional Components Only:** Write all React components as ES6+ functional components using Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`, `useContext`).
2. **Single Responsibility:** Keep components small and focused. Split large UI blocks or complex logic into well-named subcomponents or custom hooks.
3. **Separation of Concerns:** Keep presentation components pure and free of direct `fetch` calls, raw endpoint strings, or complex business transformations. Place API interactions inside `src/services/` and state orchestration inside custom hooks or feature containers.
4. **Reuse Before Creating:** Check `src/components/` and existing feature modules before building a new component or utility. Never duplicate helpers, formatters, or UI primitives.
5. **Avoid Prop Drilling:** Use component composition (`children`), layout slots, or scoped Context (`src/context/` or feature-level context) instead of threading props through multiple intermediate layers.
6. **Meaningful Naming:** Use descriptive, domain-accurate names for components, hooks (`use*`), event handlers (`handle*` / `on*`), and utilities.
7. **Consistent Imports & Exports:** Use the `@/` path alias configured in `vite.config.js` for cross-directory imports, keep import groups ordered consistently (external packages → `@/` internal modules → relative imports → styles), and keep component/file exports predictable.

---

## 9. Tailwind CSS Standards

1. **Tailwind First:** Use Tailwind CSS utility classes as the primary styling mechanism across all components and layouts.
2. **Mobile-First Ordering:** Write base mobile utilities first, followed by progressive breakpoint modifiers (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`).
3. **Avoid Arbitrary Value Sprawl:** Do not litter JSX with arbitrary bracket values (`text-[15.5px]`, `p-[19px]`, `w-[317px]`) when standard Tailwind tokens or the defined design tokens cover the specification.
4. **Centralize Shared Tokens:** Define custom typography, spacing, radius, and container tokens centrally (in `src/styles/index.css` via `@theme` or shared style constants) rather than repeating magic values across files.
5. **Reuse Styling Patterns:** Extract repeated multi-utility patterns into reusable React components in `src/components/` rather than copy-pasting long class strings across features.
6. **Avoid Inline Styles:** Do not use inline `style={{ ... }}` attributes for layout, spacing, or typography except for genuinely dynamic runtime values (such as computed progress percentages or positioning coordinates).
7. **Maintainable Class Lists:** Keep utility lists clean, logical (layout → spacing → sizing → typography → borders/elevation → states), and easy to scan.

---

## 10. Financial UI Standards

Because FeeFlex manages tuition billing, installment schedules, platform settlements, and fee reconciliation, all financial UI must adhere to strict accuracy and clarity standards.

### 10.1 Formatting & Precision

- **Currency Symbol & Locale:** Format all monetary amounts in Indian Rupees (`₹`) using Indian numbering grouping (`en-IN`, e.g., `₹1,25,000` or `₹1,25,000.00`).
- **Precision Consistency:** Display consistent decimal precision within a given context (e.g., `2` decimal places for invoices, transactions, taxes, and settlements; rounded whole-rupee display only where explicitly appropriate for marketing summaries).
- **Tabular Numerals:** Apply tabular figure alignment (`tabular-nums`) in financial tables, ledgers, installment timelines, and summary cards so columns of numbers align vertically.

### 10.2 Financial Calculations & Data Integrity

- **Integer Minor Units / Decimal-Safe Math:** Never perform raw IEEE-754 floating-point arithmetic (e.g., `0.1 + 0.2`) for fee totals, discounts, split installments, platform fees, or settlement calculations. Operate in integer minor units (paise) or use dedicated decimal-safe helper utilities in `src/utils/`.
- **Backend Authority:** Frontend calculations are strictly for display previews and UX responsiveness. **Backend responses remain the single source of truth** for payable amounts, late fees, installment schedules, transaction verification, payment statuses, settlement payouts, and digital receipts.
- **Explicit Financial Context:** Always display clear context alongside monetary figures across:
  - **Transaction Amounts:** Gross amount, fee/tax breakdown (when applicable), net amount, currency (`₹`), timestamp, and transaction reference ID.
  - **Installments:** Installment number/total (e.g., *Installment 2 of 6*), due date, amount due, paid amount, and remaining balance.
  - **Outstanding Balances:** Clear distinction between total fee, paid-to-date, overdue balance, and upcoming due balance.
  - **Payment History & Statuses:** Unambiguous status labels (e.g., `Paid`, `Pending`, `Processing`, `Failed`, `Overdue`, `Refunded`, `Partially Paid`) without relying solely on visual cues.
  - **Settlement Records:** Settlement batch/reference ID, payout period, gross collections, deductions/fees, net settled amount, and payout status.
  - **Digital Receipts:** Immutable receipt number, payer/student/institute/tutor details, itemized fee breakdown, payment method/reference, date/time, and printable/downloadable layout structure.

---

## 11. Accessibility Standards (WCAG 2.2 AA)

Every FeeFlex interface must conform to **WCAG 2.2 Level AA** requirements:

1. **Semantic HTML:** Use native landmarks and elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<h1>`–`<h6>`, `<button>`, `<a>`, `<table>`) rather than clickable `<div>` or `<span>` elements. Maintain a single logical heading hierarchy per page.
2. **Keyboard Navigation:** Every interactive control (links, buttons, inputs, tabs, dropdowns, modals, drawers) must be fully operable via keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, arrow keys where applicable) in a logical DOM order.
3. **Visible Focus States:** Never suppress focus outlines (`outline-none`) without providing an equally clear, high-visibility custom focus indicator (`focus-visible:`).
4. **Form Accessibility:** Every input, select, search field, and textarea must have a programmatically associated `<label>` (via `htmlFor`/`id` or proper ARIA labeling), descriptive error messages linked via `aria-describedby`, and `aria-invalid` states when validation fails.
5. **Accessible Dialogs & Drawers:** Modals and slide-over drawers must use `role="dialog"` with `aria-modal="true"`, `aria-labelledby`, focus trapping while open, `Escape` key dismissal, and focus restoration to the triggering element upon close.
6. **Screen-Reader Support:** Provide meaningful `alt` text for informative images, `aria-hidden="true"` on purely decorative icons, `aria-live` regions for asynchronous status/toast feedback, and descriptive `aria-label` attributes on icon-only buttons.
7. **Responsive Text & Zoom:** Support browser zoom up to 200% and relative `rem`-based scaling without horizontal page breakage or clipped text.
8. **Reduced-Motion Support:** Respect user `prefers-reduced-motion` preferences (`motion-reduce:`) for any transitions or state changes.

---

## 12. Mandatory AI Development Rules

Every AI coding agent **must read `PROJECT_GUIDELINES.md` in full before creating or modifying any FeeFlex frontend code.**

All future development must strictly obey these 10 rules:

1. **Use the approved technology stack.** (`React.js`, ES6+ `JavaScript`, `Vite`, `Tailwind CSS`, `React Router DOM`, `Lucide React` only.)
2. **Follow the defined font families and typography sizes.** (`Inter` default, `Plus Jakarta Sans` selective display headings, exact desktop/mobile scale, weights, line heights, and letter spacing.)
3. **Follow the defined spacing and component dimensions.** (4px spacing scale, exact container widths, navbar/sidebar heights, button/input/card/modal dimensions.)
4. **Maintain consistent responsive behavior.** (Mobile-first breakpoints `0–639px`, `640px`, `768px`, `1024px`, `1280px`, `1536px` across tables, dashboards, navigation, forms, cards, and modals.)
5. **Reuse existing components.** (Check `src/components/` and feature modules before creating new UI elements or utilities.)
6. **Preserve the established architecture.** (Feature-based modular folders under `src/features/`, thin `src/pages/`, centralized `src/routes/` and `src/services/`, and strict `.jsx`/`.js` separation.)
7. **Do not introduce random font sizes or spacing.** (No ad-hoc sizing or unapproved arbitrary values.)
8. **Do not introduce unnecessary dependencies.** (No external state managers, CSS frameworks, or TypeScript.)
9. **Do not modify established design tokens without justification.** (Keep spacing, typography, radius, layout, and breakpoint tokens intact unless explicitly updated in this specification.)
10. **Do not break existing functionality.** (Verify builds, routing, responsiveness, and accessibility after every change.)

---

## 13. Design Scope & Deferred Decisions

This guideline intentionally defines structural, typographic, spatial, architectural, financial, and accessibility standards **only**. It deliberately does **not** prescribe:

- Specific color palettes or brand color hex tokens
- Specific color combinations, surface themes, or semantic status color schemes
- Specific icon designs, stroke weights, or visual icon styling conventions

Those visual design decisions remain flexible and will be defined separately during the dedicated UI design system phase.
