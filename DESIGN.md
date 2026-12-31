# Design System & Global Color Specification

This document is the single source of truth for the portfolio's color system, theme rules, surface hierarchy, and interactive styling. All new and modified components must strictly follow these tokens and patterns.

> **Core Rule:** Never introduce raw hex values, arbitrary Tailwind palette classes (`slate-*`, `gray-*`, `yellow-*`, `blue-*`, `bg-black`, `bg-white`, etc.), or legacy Material You tokens (`primary`, `secondary`, `surface`). Always use the semantic tokens defined in [`tailwind.config.js`](./tailwind.config.js).

---

## 1. Color Tokens

Defined under `theme.extend.colors` in [`tailwind.config.js`](./tailwind.config.js) with `darkMode: 'class'`.

### Brand / Accent Tokens
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `electric-blue` | `#0055FF` | Primary brand accent, active nav items, CTAs, primary buttons, status dots, focus outlines |
| `on-electric-blue` | `#FFFFFF` | Text/icons placed on `electric-blue` surfaces |
| `electric-blue-glow` | `#3B82F6` | Dark-mode accent text (AA contrast on dark surfaces), hover glow borders, starfield accents |
| `electric-blue-soft` | `#EBF2FF` | Soft accent background (light-mode selected states, detail bars, stable badges) |
| `on-electric-blue-soft` | `#002B80` | High-contrast text/icons on `electric-blue-soft` |

### Light Mode Palette (Editorial Look)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `light-primary` | `#000000` | Primary button hover fill, strong emphasis |
| `light-on-primary` | `#FFFFFF` | Text on `light-primary` |
| `light-secondary` | `#525252` | Muted body text, metadata, years, inactive nav links |
| `light-on-secondary` | `#FFFFFF` | Text on `light-secondary` |
| `light-surface` | `#FFFFFF` | Page base, sticky header, translucent sections/cards |
| `light-on-surface` | `#000000` | Primary text and headings |
| `light-surface-container` | `#F5F5F5` | Media/image containers, subtle recessed surfaces |
| `light-on-surface-container` | `#000000` | Text on `light-surface-container` |
| `light-outline` | `#E5E5E5` | Subtle dividers, card borders, icon button borders |
| `light-outline-strong` | `#000000` | High-contrast structural dividers, footer top border, secondary buttons |

### Dark Mode Palette (System Tokens — Active via `<html class="dark">`)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `dark-primary` | `#0055FF` | Primary dark-mode accent |
| `dark-on-primary` | `#FFFFFF` | Text on `dark-primary` |
| `dark-secondary` | `#A1A1AA` | Muted body text, metadata, years, inactive nav links |
| `dark-on-secondary` | `#09090B` | Text on `dark-secondary` |
| `dark-surface` | `#09090B` | Page base, sticky header, translucent sections |
| `dark-on-surface` | `#FFFFFF` | Primary text and headings |
| `dark-surface-container` | `#121318` | Cards, elevated containers |
| `dark-on-surface-container` | `#FFFFFF` | Text on `dark-surface-container` |
| `dark-surface-container-high` | `#181A20` | Media/image containers, selected tiles, interactive hover fills |
| `dark-on-surface-container-high` | `#FFFFFF` | Text on `dark-surface-container-high` |
| `dark-outline` | `#27272A` | Standard dark borders and dividers |
| `dark-outline-glow` | `#3B82F6` | Active/hover accent borders and focus highlights |

---

## 2. CSS Custom Properties (`src/index.css`)

Keep `@tailwind base;`, `@tailwind components;`, and `@tailwind utilities;` at the **top** of [`src/index.css`](./src/index.css). Structural brutalist utilities use direct CSS variables mapped to the exact palette hexes so they remain resilient during dev-server reloads:

- `--color-on-surface`: `#000000` (light) / `#FFFFFF` (dark)
- `--color-surface`: `#FFFFFF` (light) / `#09090B` (dark)
- `--color-outline`: `#000000` (light) / `#27272A` (dark)
- `--color-accent`: `#0055FF`
- `--color-accent-glow`: `#3B82F6`

Avoid referencing new Tailwind tokens inside `@apply` rules if they can be expressed with these CSS variables (`.brutal-border`, `.brutal-border-4`, `.brutal-shadow*`, `introCardLock`).

---

## 3. Component Surface & Color Hierarchy

Always apply light tokens with matching `dark:*` tokens for full dual-theme parity.

| Layer / Element | Light Mode Classes | Dark Mode Classes |
| :--- | :--- | :--- |
| **Page Base (`<body>`)** | `bg-light-surface text-light-on-surface` | `dark:bg-dark-surface dark:text-dark-on-surface` |
| **Sticky Header** | `bg-light-surface/85 backdrop-blur-sm border-b border-light-outline` | `dark:bg-dark-surface/85 dark:border-dark-outline` |
| **Main Sections** | `bg-light-surface/65 border-t border-light-outline` | `dark:bg-dark-surface/65 dark:border-dark-outline` |
| **Cards / Tiles** | `bg-light-surface/75 backdrop-blur-sm border border-light-outline` | `dark:bg-dark-surface-container/75 dark:border-dark-outline` |
| **Media / Image Containers** | `bg-light-surface-container` | `dark:bg-dark-surface-container-high` |
| **Footer** | `bg-light-surface/80 backdrop-blur-sm border-t border-light-outline-strong` | `dark:bg-dark-surface/80 dark:border-dark-outline` |
| **Primary Text / Headings** | `text-light-on-surface` | `dark:text-dark-on-surface` |
| **Secondary / Muted / Years** | `text-light-secondary` | `dark:text-dark-secondary` |
| **Accent Text** | `text-electric-blue` | `dark:text-electric-blue-glow` |
| **Subtle Borders & Dividers** | `border-light-outline` | `dark:border-dark-outline` |
| **Strong Structural Dividers** | `border-light-outline-strong` | `dark:border-dark-outline` |

---

## 4. Interactive States & Focus Rings

- **Primary Button**: `bg-electric-blue text-on-electric-blue border border-electric-blue hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary dark:hover:bg-dark-on-surface dark:hover:text-dark-surface dark:hover:border-dark-on-surface`
- **Secondary Button**: `bg-light-surface text-light-on-surface border border-light-outline-strong hover:bg-light-primary hover:text-light-on-primary dark:bg-dark-surface dark:text-dark-on-surface dark:border-dark-outline dark:hover:bg-dark-surface-container-high dark:hover:text-dark-on-surface-container-high`
- **Icon Button**: `border border-light-outline text-light-on-surface hover:border-electric-blue hover:text-electric-blue dark:border-dark-outline dark:text-dark-on-surface dark:hover:border-electric-blue-glow dark:hover:text-electric-blue-glow`
- **Nav & Text Links**: Inactive `text-light-secondary dark:text-dark-secondary`; hover transitions to `hover:text-electric-blue dark:hover:text-electric-blue-glow` (or `hover:text-light-on-surface dark:hover:text-dark-on-surface` for secondary links)
- **Focus Rings**: `focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue`

---

## 5. Background Layers

Handled by [`StarfieldBackground.jsx`](./src/components/ui/StarfieldBackground.jsx) (`fixed inset-0 -z-10 pointer-events-none`):

- **Light Mode (`dark:hidden`)**: Subtle ambient radial mesh (`.ambient-mesh-bg` in `src/index.css`) with base `#FFFFFF`, radial gradients in `rgba(0, 85, 255, 0.11)`, `rgba(0, 0, 0, 0.07)`, `rgba(0, 85, 255, 0.06)`, and `rgba(0, 0, 0, 0.045)`, plus a blurred orb (`.ambient-mesh-orb`: `rgba(0, 85, 255, 0.09)` fading to transparent).
- **Dark Mode (`hidden dark:block`)**: Vertical gradient from `dark-surface` (`#09090B`) through `dark-surface-container` (`#121318`) back to `dark-surface`, overlaid with the dynamic canvas starfield using star tints mapped to `#3B82F6`, `#A1A1AA`, and `#FFFFFF`.

---

## 6. Contrast Standards (WCAG AA+)

All text/surface combinations must maintain at least **4.5:1** contrast:
- Light `#000000` on `#FFFFFF` → **21.0:1** (AAA)
- Light `#525252` on `#FFFFFF` → **7.7:1** (AAA)
- Light `#002B80` on `#EBF2FF` → **11.8:1** (AAA)
- Light `#0055FF` on `#FFFFFF` → **5.5:1** (AA)
- Brand `#FFFFFF` on `#0055FF` → **5.5:1** (AA)
- Dark `#FFFFFF` on `#09090B` → **20.1:1** (AAA)
- Dark `#A1A1AA` on `#09090B` → **7.7:1** (AAA)
- Dark `#3B82F6` on `#09090B` → **5.2:1** (AA) — always prefer `dark:text-electric-blue-glow` over `text-electric-blue` for text on dark surfaces.

---

## 7. Typography, Spacing & Geometry

- **Monospace Display / Headings / Labels / Code**: `JetBrains Mono` (`display-lg`, `display-lg-mobile`, `headline-md`, `label-bold`, `code-sm`)
- **Body Copy**: `Work Sans` (`body-lg`, `body-md`)
- **Spacing Scale**: `xs` (`4px`), `sm` (`8px`), `md` (`16px`), `lg` (`24px`), `xl` (`48px`), `gutter` (`24px`), `margin` (`32px`)
- **Border Radius**: Strictly sharp (`0px` globally via `* { border-radius: 0px !important; }`)
- **Shadows**: Hard brutalist offset shadows (`.brutal-shadow`, `.brutal-shadow-lg`, `.brutal-shadow-button`) with no soft drop shadows.

---

## 8. Development Checklist

Before merging any UI change:
1. Confirm no raw hex values or legacy Tailwind color utilities were introduced.
2. Confirm both Light and Dark mode token pairs are present and meet WCAG AA contrast.
3. Keep `pointer-events-none` on decorative background layers.
4. Run `npm run build` and `npm run lint` to verify zero errors or warnings.
5. After any change to `tailwind.config.js`, restart the Vite dev server (`Ctrl+C`, then `npm run dev`).
