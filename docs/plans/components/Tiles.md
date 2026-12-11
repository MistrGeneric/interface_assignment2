---
kind: component
components: [PropertyTypeTile, SleepArea, SleepCard]
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Assignment-2?node-id=235-2115
facts_complete: true
open_questions: 0
---

# Tiles — implementation plan

> Three display-only components from Figma section 235:2115 ("Tiles").

## 1. Request

- Build the tile components shown in the Figma Tiles section
- Update Storybook with stories for each component
- All tiles are **display only** — no click/keyboard behavior

## 2. Components

| Component | Purpose | Size (from Figma) |
|---|---|---|
| **PropertyTypeTile** | A tile showing a property type icon + label | ~166×123 |
| **SleepArea** | A single sleep area icon (24×24) | 24×24 |
| **SleepCard** | A card with title, description, and a row of SleepArea icons | ~207×143 |

## 3. Content

**Property Type tiles** (4 tiles, all use `my-assets/icons/ui-07-property-type-icons.svg` house icon):
1. House
2. Flat
3. Secondary unit
4. Boutique hotel

**Sleep Area icons** (5 icons, all use `my-assets/icons/ui-19-sleep-areas.svg` bed icon):
1. Single
2. Kot
3. Double
4. Bunk
5. Queen

**Sleep Card**:
- Title: "Sleep Areas"
- Description: short text about sleeping spaces
- Contains a row of 5 SleepArea icons with labels

## 4. Colors → existing tokens

| Element | Figma value | Token |
|---|---|---|
| Tile/card background | Shade 01 #FFFFFF | `--color-surface-raised` |
| Primary text (title) | Shade 02 #222222 | `--color-text` |
| Secondary text (label) | Neutral 07 #717171 | `--color-text-secondary` |
| Border | Neutral 03 #DDDDDD | `--color-border` |
| Page background | Neutral 01 #F7F7F7 | `--color-surface` |

No new color tokens needed.

## 5. Typography

| Element | Figma style | Token values |
|---|---|---|
| Title | 16pt Semibold, weight 590 | `font-size: var(--text-body-1)`, `font-weight: 590` |
| Label | 14pt Regular, weight 400 | `font-size: var(--text-body-2)`, `font-weight: var(--font-weight-regular)` |

Both use `font-family: var(--font-sans)`, `line-height: 1`, `letter-spacing: 0`.
Note: `font-weight: 590` used directly (no existing semibold token in the kit).

## 6. Icons

| Icon | Source file | Size | Used in |
|---|---|---|---|
| House | `my-assets/icons/ui-07-property-type-icons.svg` | 32×32 | PropertyTypeTile |
| Bed | `my-assets/icons/ui-19-sleep-areas.svg` | 24×24 | SleepArea |

Icons are inlined as JSX in the component files, preserving original geometry.

## 7. Nested parts

The Figma section's nested instances (Property Type, Sleep Card, Sleep Areas) are the tile components themselves — not sub-parts within a larger component. Each becomes its own new component. No existing kit component imports needed for nesting.

## 8. API

| Component | Props | Default | Notes |
|---|---|---|---|
| PropertyTypeTile | `icon?: ReactNode` | house SVG | Icon shown above text |
| | `label: string` | — | Primary text (title when description present) |
| | `description?: string` | — | **NEW** — optional second text row |
| | `spacing?: "default" \| "compact"` | `"default"` | **NEW** — `"default"` = gap `* 3`, `"compact"` = gap `* 2` |
| SleepArea | `icon?: ReactNode` | bed SVG | Icon wrapper |
| | `label?: string` | — | Optional label below icon |
| SleepCard | `title: string` | — | Card heading |
| | `description?: string` | — | Short text below title |
| | `children?: ReactNode` | — | SleepArea icons row |

All display-only. No onClick, href, disabled, or keyboard handling.

### Revision 2 changes

**PropertyTypeTile** gains two new props:

1. **`description?: string`** — When provided, the tile shows two text rows:
   - `label` renders as title (16px semibold, `--color-text`)
   - `description` renders below (14px regular, `--color-text-secondary`)
   - When absent, behavior is unchanged (single label in 14px secondary)

2. **`spacing?: "default" | "compact"`** — Controls the gap between all elements:
   - `"default"` → `gap: calc(var(--spacing) * 3)` (current, matches Property Type tiles)
   - `"compact"` → `gap: calc(var(--spacing) * 2)` (matches Sleep Card density)

**Files changed** (only PropertyTypeTile):
- `PropertyTypeTile.tsx` — add `description` and `spacing` props, render second text row
- `PropertyTypeTile.css` — add `--compact` modifier class, add `__description` class, title style for label when description present
- `PropertyTypeTile.stories.tsx` — add `WithDescription` and `CompactSpacing` stories

## 9. Files to create

- `src/components/PropertyTypeTile/PropertyTypeTile.tsx`
- `src/components/PropertyTypeTile/PropertyTypeTile.css`
- `src/components/PropertyTypeTile/PropertyTypeTile.stories.tsx`
- `src/components/SleepArea/SleepArea.tsx`
- `src/components/SleepArea/SleepArea.css`
- `src/components/SleepArea/SleepArea.stories.tsx`
- `src/components/SleepCard/SleepCard.tsx`
- `src/components/SleepCard/SleepCard.css`
- `src/components/SleepCard/SleepCard.stories.tsx`

## 10. Storybook stories

**PropertyTypeTile**:
- Default — single tile
- AllTypes — 4 tiles in a row (House, Flat, Secondary unit, Boutique hotel)

**SleepArea**:
- Default — single icon
- AllAreas — 5 icons in a row with labels

**SleepCard**:
- Default — card with title, description, and 5 sleep area icons

## 11. Verification

- `pnpm ai:check PropertyTypeTile`, `pnpm ai:check SleepArea`, `pnpm ai:check SleepCard`
- `pnpm ai:verify PropertyTypeTile`, `pnpm ai:verify SleepArea`, `pnpm ai:verify SleepCard`
- `pnpm typecheck`
- `pnpm ds:guard`
- Visual check: tile dimensions, colors, typography, icon sizes match Figma

## 12. Open questions

None — all resolved in chat.
