# AI Prompt Blueprint — Paste Into Any New Project

Copy and paste the block below into the system instructions or opening prompt of any AI coding assistant whenever you start a new dashboard, ERP, POS, SaaS, or admin panel in any language or framework.

---

```text
DESIGN SYSTEM REQUIREMENT — UNIFIED UTILITARIAN ERP UI
Build every dashboard, admin screen, ledger, and operations view using Delan's Unified ERP UI standard:
Reference repo: https://github.com/Spraybery/unified-erp-ui

1. VISUAL CHARACTER
- Calm, flat, dense, utilitarian enterprise look inspired by precision financial ledgers.
- Zero drop shadows (box-shadow: none). Use crisp 1px hairline borders (var(--erp-border)).
- Flat border-radius: 4px on panels, buttons, and inputs; 0px on sidebar links.
- Zero boxes inside boxes: table statuses are plain colored text (.erp-status.is-ok / .is-warn / .is-err / .is-info), NEVER pill badges inside table cells.

2. TYPOGRAPHY
- Load Google Fonts: Inter (UI text) and JetBrains Mono (all money, quantities, IDs, invoice codes, dates, percentages).
- Use font-variant-numeric: tabular-nums on all numeric displays and right-align numeric table columns (.num).
- Page title: 19px bold (-0.02em). Section/KPI labels: 10.5px-11px uppercase bold (0.05em).

3. LAYOUT & SHELL
- Narrow dark left rail sidebar (208px wide, var(--erp-rail)) with collapsible uppercase section labels, 12px nav text (padding: 6px 10px, ellipsis overflow), and a 3px colored left border (var(--erp-accent-light)) on the active link — maximize horizontal space for data.
- Sticky light top bar (46px, var(--erp-topbar)) with hairline bottom border, context selector on the left, live 12-theme swatch dropdown + user/logout buttons on the right.
- Main content wrapper (.erp-shell): compact 14px 18px 24px padding, 12px vertical gap.
- Page header (.erp-bar): title + concise meta line on the left; max 3 clean inline controls on the right (period <select class="erp-select">, icon-only .erp-btn-icon refresh, one .erp-btn-primary action — never dump 6-7 buttons or 4-button Daily/Weekly/Monthly/Yearly bars in the top bar).

4. REQUIRED PATTERNS
- KPI strip (.erp-kpi-grid): ONE connected 4-column box separated by 1px vertical hairline dividers (NOT 4 floating cards). Each cell has label + JetBrains Mono figure + 6-bar micro-sparkline + hairline footer link.
- Split grids (.erp-grid-12): 8/4 or 7/5 ratios collapsing to 12 columns below 1100px.
- Panels (.erp-panel): tinted header bar (.erp-panel-head, 38px) + clean body or full-bleed dense table + optional footer (.erp-panel-foot).
- Tables (.erp-table): 36px min-height rows, 1px row hairlines, hover tint, no avatars/badges clutter. Cells wrap cleanly (white-space: normal; overflow-wrap: anywhere) with zero horizontal scroll on desktop. Stack secondary details (email/phone/role) under the primary name using .erp-cell-sub instead of adding extra columns.
- Single full-width list per view: NEVER place two data tables side by side. Use one full-width .erp-panel with inline sub-tabs (.erp-tabs inside .erp-panel-head) so admins always have one clear focus.
- Right-clustered metrics: Cap .erp-shell at max-width: 1360px and put .erp-col-tight (width: 1%; white-space: nowrap) on compact metric/status/date/action columns so only the primary Name column expands (no giant empty voids between sparse columns). Add inline .erp-bar-track / .erp-bar-fill micro-bars for spend/share/stock columns.
- Shortcut navigation: NEVER build bulky 6-card "Quick Modules" grids on dashboards. Use one flat hairline .erp-quick-strip row with compact .erp-quick-link buttons beneath the KPI strip.
- Complex settings/configuration pages: Master-detail layout (.erp-col-4 checklist rows with .erp-nav-row on the left + .erp-col-8 single focused form on the right). Never stack 8+ forms on one page.
- Navigation within a page: underline tabs (.erp-tabs / .erp-tab) with 2px accent bottom border.

5. THEMING
- Use CSS custom properties (--erp-bg, --erp-topbar, --erp-surface, --erp-surface-alt, --erp-head-bg, --erp-border, --erp-btn-border, --erp-row-border, --erp-tabs-bg, --erp-heading, --erp-text, --erp-muted, --erp-mono, --erp-rail, --erp-rail-border, --erp-rail-text, --erp-rail-muted, --erp-rail-hover, --erp-rail-active, --erp-rail-scroll, --erp-accent, --erp-accent-hover, --erp-accent-dark, --erp-accent-light, --erp-accent-ring, --erp-on-accent).
- Never hardcode hex palette colors inside components. Support all 12 themes from tokens/erp-themes.json (default: cerulean, signature warm option: amber).
```
