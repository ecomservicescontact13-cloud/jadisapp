---
name: ui-ux-pro-max
description: AI-powered design intelligence toolkit for building professional UI/UX. Covers 67 UI styles, 161 color palettes, 57 font pairings, 99 UX guidelines, and 25 chart types across 15+ tech stacks. Includes sub-skills for brand identity, design systems, UI styling (shadcn/ui + Tailwind), logo design (55+ styles), corporate identity programs (50+ deliverables), banner design (22 styles), icon design (15 styles), slide presentations, and social media photos. Use when the user needs to create or design user interfaces, build design systems, generate logos, create brand identities, design banners or icons, build slide decks, choose color palettes, select typography pairings, or implement UI components with shadcn/ui and Tailwind CSS.
---

# UI/UX Pro Max

Comprehensive design intelligence toolkit. Route tasks to the appropriate sub-skill.

## Sub-skill Routing

| Task | Sub-skill | Path |
|------|-----------|------|
| Brand identity, voice, assets, guidelines | `brand` | `brand/SKILL.md` |
| Design system tokens, specs, CSS vars | `design-system` | `design-system/SKILL.md` |
| UI with shadcn/ui + Tailwind, canvas visuals | `ui-styling` | `ui-styling/SKILL.md` |
| Logo, CIP, slides, banners, icons, social photos | `design` | `design/SKILL.md` |
| Slide presentations, pitch decks | `slides` | `slides/SKILL.md` |
| Banner design (social/ads/web/print) | `banner-design` | `banner-design/SKILL.md` |

## Search Databases

```bash
python3 src/ui-ux-pro-max/scripts/search.py "<query>" --domain <domain> [-n <max_results>]
```

**Domains:** `product`, `style`, `typography`, `color`, `landing`, `chart`, `ux`

**Stacks:** `html-tailwind`, `react`, `nextjs`, `astro`, `vue`, `nuxtjs`, `nuxt-ui`, `svelte`, `swiftui`, `react-native`, `flutter`, `shadcn`, `jetpack-compose`

## CLI Installer

```bash
npx uipro-cli init --ai <platform>
```

## Core Data

- **UI Styles**: 67 styles with AI prompts and CSS keywords (`src/ui-ux-pro-max/data/styles.csv`)
- **Color Palettes**: 161 palettes by product type (`src/ui-ux-pro-max/data/colors.csv`)
- **Typography**: 57 font pairings with Google Fonts imports (`src/ui-ux-pro-max/data/typography.csv`)
- **UX Guidelines**: 99 best practices and anti-patterns (`src/ui-ux-pro-max/data/ux-guidelines.csv`)
- **Charts**: 25 chart types and library recommendations (`src/ui-ux-pro-max/data/charts.csv`)
- **Products**: Product type recommendations (`src/ui-ux-pro-max/data/products.csv`)
