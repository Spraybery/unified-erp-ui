# Unified ERP UI

Delan Mutua's personal, framework-agnostic utilitarian ERP & dashboard design system — flat `4px` panels, crisp `1px` hairlines, deep rail navigation with `3px` active left accent, sticky light top bar, connected 4-column KPI strip with 6-bar micro-sparklines, dense `36px` data tables with plain colored text statuses, `Inter` + `JetBrains Mono` tabular figures, and **12 live switchable color palettes**.

Works identically in **React / Next.js**, **Laravel Blade**, **Vue / Nuxt**, **Django**, **Flutter Web**, or **plain HTML**.

---

## What's Inside

| Path | Purpose |
| :--- | :--- |
| [`DESIGN_STYLE_GUIDE.md`](./DESIGN_STYLE_GUIDE.md) | Non-negotiable visual rules, spacing scale, typography, and anti-patterns |
| [`AI_PROMPT_BLUEPRINT.md`](./AI_PROMPT_BLUEPRINT.md) | Drop-in system prompt so any AI assistant builds dashboards in this exact style |
| [`tokens/erp-themes.json`](./tokens/erp-themes.json) | All 12 color palettes as pure JSON tokens |
| [`css/erp-utilitarian.css`](./css/erp-utilitarian.css) | Standalone stylesheet (zero framework dependencies) |
| [`js/erp-theme.js`](./js/erp-theme.js) | ES module theme switcher (`applyErpTheme`, `getSavedErpTheme`, `initErpTheme`) |
| [`js/erp-theme-umd.js`](./js/erp-theme-umd.js) | Zero-build browser `<script>` exposing `window.DelanErpTheme` |
| [`adapters/react/ThemeSwitcher.jsx`](./adapters/react/ThemeSwitcher.jsx) | Drop-in React theme dropdown component |
| [`adapters/blade/erp-shell.blade.php`](./adapters/blade/erp-shell.blade.php) | Drop-in Laravel Blade layout starter |
| [`examples/preview.html`](./examples/preview.html) | Standalone interactive preview — open directly in any browser |

---

## Quick Start

### 1. Plain HTML / Any Server Framework (Django, PHP, Rails, Go)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/erp-utilitarian.css">
<script src="js/erp-theme-umd.js"></script>
<script>window.DelanErpTheme.init();</script>
```

### 2. React / Vite / Next.js
```js
import './css/erp-utilitarian.css';
import { initErpTheme } from './js/erp-theme';

initErpTheme('cerulean'); // Call before first paint
```
Drop [`adapters/react/ThemeSwitcher.jsx`](./adapters/react/ThemeSwitcher.jsx) into your top bar.

### 3. Laravel Blade
Include [`adapters/blade/erp-shell.blade.php`](./adapters/blade/erp-shell.blade.php) as your master ERP layout and extend it with `@extends('layouts.erp-shell')`.

---

## The 12 Built-In Palettes

| Key | Label | Accent | Rail | Background |
| :--- | :--- | :--- | :--- | :--- |
| `cerulean` | Cerulean (Default) | `#0369A1` | `#162636` | `#F2F7FA` |
| `amber` | Amber Cocoa (LUZ) | `#B45309` | `#2B2520` | `#F5F2EB` |
| `navy` | Executive Navy | `#1D4ED8` | `#132038` | `#F3F6FA` |
| `emerald` | Emerald Ledger | `#059669` | `#0B0F19` | `#F2F7F5` |
| `teal` | Teal Slate | `#0F766E` | `#112A30` | `#F1F7F7` |
| `sage` | Sage Forest | `#276749` | `#1B3028` | `#F2F6F3` |
| `terracotta` | Terracotta | `#C2410C` | `#3A1F16` | `#F7F2EE` |
| `burgundy` | Burgundy | `#9F1239` | `#361724` | `#F7F2F4` |
| `indigo` | Indigo | `#4338CA` | `#1B213B` | `#F3F5FA` |
| `violet` | Violet | `#6D28D9` | `#251836` | `#F6F4FA` |
| `olive` | Olive Grove | `#4D6B2A` | `#24291C` | `#F6F6F0` |
| `graphite` | Graphite | `#334155` | `#1B1E23` | `#F4F5F6` |

---

## License

MIT — Personal branding & unified UI standard for all ERP, SaaS, and operations dashboards built by Delan Mutua.
