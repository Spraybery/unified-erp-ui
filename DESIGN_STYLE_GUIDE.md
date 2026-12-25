# Unified ERP Design Style Guide

This guide defines the exact visual grammar, layout structure, and CSS rules for every dashboard, ERP, POS, admin panel, and operations web app we ship — regardless of backend language or frontend framework.

---

## 1. Core Aesthetic: Calm, Utilitarian, Data-First

Every screen should feel like a precision financial instrument, not a marketing landing page:

- **Flat surfaces, zero drop shadows:** Panels use `border: 1px solid var(--erp-border)` and `box-shadow: none`.
- **Crisp geometry:** `border-radius: 4px` for panels, buttons, and inputs; `2px` for micro-bars and swatches; `0` for sidebar nav items.
- **Tight vertical rhythm:** Never waste above-the-fold space on oversized hero banners, empty white cards, or giant icon tiles.
- **Zero boxes inside boxes:** Inside tables, statuses are plain colored text (`.erp-status.is-ok`, `.is-warn`, `.is-err`, `.is-info`), NEVER heavy pill badges.

---

## 2. Typography

Always load Google Fonts **`Inter`** (UI copy) and **`JetBrains Mono`** (all numbers, amounts, IDs, dates, timestamps, invoice codes).

- **Page title (`.erp-title`):** `19px`, weight `700`, `letter-spacing: -0.02em`, `color: var(--erp-heading)`
- **Subtitle / meta (`.erp-meta`):** `12px`, `color: var(--erp-muted)`
- **Section / KPI labels (`.erp-kpi-label`, `.erp-panel-head h3`):** `10.5px–11px`, uppercase, weight `700`, `letter-spacing: 0.05em`
- **KPI figures (`.erp-kpi-val`):** `JetBrains Mono`, `clamp(14px, 1.15vw, 18px)`, weight `700`, `font-variant-numeric: tabular-nums`
- **Table body (`.erp-table td`):** `12.5px`, `height: 36px`, `padding: 7px 12px`, `tabular-nums`
- **Numeric columns (`.num`):** Right-aligned, `JetBrains Mono`, `tabular-nums`

---

## 3. Global Shell Anatomy

```
┌───────────────┬─────────────────────────────────────────────────────────┐
│ Deep Rail     │ Sticky Light Top Bar (46px, var(--erp-topbar))          │
│ Sidebar       ├─────────────────────────────────────────────────────────┤
│ (208px)       │ .erp-shell (padding: 14px 18px 24px, gap: 12px)         │
│ var(--erp-    │  ┌───────────────────────────────────────────────────┐  │
│ rail)         │  │ .erp-bar (title + meta left | actions right)      │  │
│               │  └───────────────────────────────────────────────────┘  │
│ 3px active    │  ┌────────────┬────────────┬────────────┬────────────┐  │
│ left bar      │  │ KPI 1 +    │ KPI 2 +    │ KPI 3 +    │ KPI 4 +    │  │
│               │  │ sparkline  │ sparkline  │ sparkline  │ sparkline  │  │
│ Collapsible   │  └────────────┴────────────┴────────────┴────────────┘  │
│ sections      │  ┌─────────────────────────┬─────────────────────────┐  │
│               │  │ .erp-col-7 / .erp-col-8 │ .erp-col-5 / .erp-col-4 │  │
│               │  │ .erp-panel + .erp-table │ .erp-panel + list/table │  │
│               │  └─────────────────────────┴─────────────────────────┘  │
└───────────────┴─────────────────────────────────────────────────────────┘
```

### Sidebar Rules
- Fixed/sticky dark rail (`var(--erp-rail)`) with `1px solid var(--erp-rail-border)` right edge.
- Section labels: `10px`, uppercase, `letter-spacing: 0.08em`, muted (`var(--erp-rail-muted)`).
- Nav links: `12.5px`, weight `500`, `padding: 7px 12px`, `border-left: 3px solid transparent`.
- Active link: `background: var(--erp-rail-active)`, `border-left: 3px solid var(--erp-accent-light)`, `#FFFFFF` text, weight `600`.
- Thin `5px` custom scrollbar tinted with `var(--erp-rail-scroll)`.

### Top Bar Rules
- Sticky (`position: sticky; top: 0; z-index: 40`), height `46px`, light tinted surface (`var(--erp-topbar)`), `1px solid var(--erp-border)` bottom edge.
- Left: mobile hamburger + context selector (branch/campus/workspace).
- Right: live 12-theme swatch picker, profile button, logout button.

---

## 4. Component Specifications

### Connected 4-Column KPI Strip (`.erp-kpi-grid`)
- Single outer `1px solid var(--erp-border)` container split by hairline vertical dividers — **NOT 4 separate floating cards with gaps**.
- Each `.erp-kpi` has:
  1. `.erp-kpi-body`: uppercase label + `JetBrains Mono` value on the left; 6-bar micro-sparkline (`.erp-kpi-bars`) on the right.
  2. `.erp-kpi-foot`: `var(--erp-surface-alt)` background, hairline top border, brief context string on left, clickable `.erp-kpi-trend` action link on right.

### Flat Panels (`.erp-panel`)
- Header (`.erp-panel-head`): `min-height: 38px`, `var(--erp-head-bg)` tint, uppercase `11px` title on left, single action link/count on right.
- Footer (`.erp-panel-foot`): `var(--erp-surface-alt)` tint, hairline top border, pagination or summary count.

### Dense Data Tables (`.erp-table`)
- Header row: `var(--erp-head-bg)`, `10.5px` uppercase, `1px solid var(--erp-border)` bottom border.
- Body rows: `min-height: 36px`, `1px solid var(--erp-row-border)` bottom border, hover tint `var(--erp-surface-alt)`.
- **Zero horizontal scrolling on desktop:** Body cells wrap naturally (`white-space: normal; overflow-wrap: anywhere;`), while only headers, `.num`, `.erp-nowrap`, and `.erp-col-action` stay single-line. Stack secondary identifiers (email, phone, role) beneath the primary name using `.erp-cell-sub` instead of adding extra wide columns.
- **Single full-width table per view:** Never place two data tables side by side on one row. Use ONE full-width `.erp-panel` with inline `.erp-tabs` inside `.erp-panel-head` so the user always knows where to look and every column has room to breathe.
- **Right-clustered bank-ledger columns:** Put `.erp-col-tight` (`width: 1%; white-space: nowrap;`) on compact metric, status, date, and action columns so ONLY the primary Name/Description column absorbs extra width — preventing giant blank gaps between sparse columns. Pair with `.erp-bar-track` / `.erp-bar-fill` micro-bars for spend/stock/share columns, and cap `.erp-shell` at `max-width: 1360px`.
- Always right-align money, quantities, percentages, and counts with `.num`.
- Never put colored pill badges, stacked avatars, or nested cards inside table cells.

### Minimal Shortcut Strip (`.erp-quick-strip`)
- Replace bulky 6-card "Quick Modules" / "Branch Navigation" grids with ONE compact hairline bar (`.erp-quick-strip` + `.erp-quick-link`) directly beneath the KPI strip. One clean horizontal strip saves 200+ vertical pixels above the fold.

### Underline Tabs (`.erp-tabs` / `.erp-tab` / `.erp-tab-count`)
- Clean horizontal tab strip with subtle right hairline dividers inside `.erp-panel-head`, crisp hover surface fill, active white background + `2px` bottom accent indicator in `var(--erp-accent)`.
- Show live record counts inside a compact monospace `.erp-tab-count` chip (`is-zero` hairline outline when count is `0`) so tabs clearly communicate *"click me — real data is here"* without bulky pills.

### Calm Page Header Controls (`.erp-select` / `.erp-btn-icon`)
- Keep `.erp-bar .erp-actions` to **at most 3 controls**: period/scope dropdown (`.erp-select`), icon-only refresh button (`.erp-btn-icon`), and one primary action (`.erp-btn-primary`).
- Replace 4-button `Daily | Weekly | Monthly | Yearly` segmented rows in page headers with a single `<select className="erp-select">`. Never duplicate links that already exist in the sidebar.

### Master-Detail Settings Screens (`.erp-nav-row`)
- For dense configuration/keys pages: left column (`.erp-col-4`) lists 1 row per section with status text; right column (`.erp-col-8`) shows ONLY the currently selected configuration panel. Never dump 10 forms onto one screen.

---

## 5. Harmonized Semantic Color System (2026 60-30-10 Standard)

Each of the 12 themes pairs its neutral/accent family with **temperature-matched** confirmation, caution, danger, and info tokens (cool themes use emerald/amber/crimson; warm themes use forest/ochre/brick; earth themes use olive/gold/rust):

| Class | Tokens | Meaning |
| :--- | :--- | :--- |
| `.erp-status.is-ok` / `.erp-alert-ok` | `--erp-ok`, `--erp-ok-bg`, `--erp-ok-border`, `--erp-ok-icon` | Completed, active, paid, verified |
| `.erp-status.is-warn` / `.erp-alert-warn` | `--erp-warn`, `--erp-warn-bg`, `--erp-warn-border`, `--erp-warn-icon` | Pending, low stock, partial, due |
| `.erp-status.is-err` / `.erp-alert-err` | `--erp-err`, `--erp-err-bg`, `--erp-err-border`, `--erp-err-icon` | Cancelled, failed, overdue, danger |
| `.erp-status.is-info` / `.erp-alert-info` | `--erp-info`, `--erp-info-bg`, `--erp-info-border`, `--erp-info-icon` | In progress, dispatched, synced |

Every `.erp-status` includes a subtle `5px` dot paired with text so color is never the sole indicator (WCAG-safe without loud pill boxes).

---

## 6. Anti-Patterns (Never Do These)

1. Never use rounded `12px–20px` marketing cards with drop shadows inside an ERP dashboard.
2. Never put 4 floating KPI cards with wide gaps and big circular icon badges.
3. Never use proportional fonts for money, balances, counts, IDs, or invoice numbers — always `JetBrains Mono` with `tabular-nums`.
4. Never wrap table statuses in heavy rounded pill badges (`border-radius: 999px`) — use plain `.erp-status` text.
5. Never hardcode hex colors inside components when a `var(--erp-*)` token exists — every component must adapt cleanly to all 12 themes.
6. Never cram multiple unrelated forms side by side without a master-detail switcher or underline tabs.
