---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Assignment-2?node-id=235-2642&m=dev
facts_complete: true
open_questions: 0
---

# Callout component plan

## 1. Request and Applied Rules

- Requested task: Implement Callout component from Figma design (node 235:2642) and create Storybook stories
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node/read time/cache: Assignment-2, node 235:2642 (section), read 2026-12-09 via Figma MCP hook
- Target code/token version: New component, tokens from `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts and Source | AI Interpretation | User Confirmation/Correction |
|---|---|---|---|
| Component role | Figma: "A callout highlights or emphasizes specific information, such as a warning, message, or important feature" | Static informational box that highlights content with an icon | |
| Clickable area | Section metadata only; no interaction indicated | None — purely informational | |
| Click/select/open behavior | Not specified | None — no interaction | |
| Keyboard/focus scope | Not specified | None — no focusable elements | |
| Disabled behavior | Not shown | N/A | |

## 3. Existing Components and Change Scope

- Same-role existing component: None (new component). Notification is similar in concept but serves a different purpose (dismissible alerts with tones).
- Existing props/stories confirmed support scope: N/A
- Reason for new component: Callout is a new pattern from Figma — no existing component matches
- Files to change:
  - `src/components/Callout/Callout.tsx` — new component
  - `src/components/Callout/Callout.css` — new styles
  - `src/components/Callout/Callout.stories.tsx` — new Storybook stories
- No existing consumers affected

## 4. Nested Parts

**User clarification received (chat):**
- Only 2 icon types needed: `ui-09` (diamond — info/rare find) and `ui-10` (clock/timer circle)
- 3rd icon instance in Figma is not needed
- The 2 layout variants are **icon position** variants (icon left vs icon top), not different content types

**Resolution:**
- The "Callout Icons" instances are custom multi-color SVGs from `my-assets/icons/`, not kit Icon components. They will be drawn inline inside this Callout component.
- The "Callouts" instances (238:3070, 238:3071) are inner layers of the section itself (235:2642), not separate nested kit components — they are the two layout variants of the Callout being built.

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Callout Icons (238:3067, 238:3068, 238:3069) | my-assets/icons SVGs | diamond (ui-09), clock (ui-10) | Callouts (235:2642) | none — drawn inside this part from the Figma SVG | confirmed |
| Callouts (238:3070) | section inner layer | vertical layout (icon top) | Callouts (235:2642) | this Callout component itself — not a nested part | confirmed |
| Callouts (238:3071) | section inner layer | horizontal layout (icon left) | Callouts (235:2642) | this Callout component itself — not a nested part | confirmed |

## 5. Figma State/Size Full List

Source is a section node (sparse metadata). Dimensions from section code.

| Figma node ID / combination | Read basis | Event or persistent state | Applied area | Different from base | Icon presence | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:3071 — horizontal layout · 361×165 | section code | persistent display | full callout box | wider, taller (more text content) | yes — icon left | `layout="horizontal"` | confirmed |
| 238:3070 — vertical layout · 349×86 | section code | persistent display | full callout box | narrower, shorter (less text) | yes — icon top | `layout="vertical"` | confirmed |

- Focus ring: N/A — no interactive elements
- Figma states not present: no hover/active/disabled states shown (informational only)
- Sparse metadata: section node does not expose internal padding, border-radius, border color, or background fill of the callout boxes — AI interpretation below

## 6. Color/Alpha/Design Token Mapping

Colors from Figma facts (section variables):

| Element / state | Figma original value / variable | primitive | semantic / role | CSS interpretation | Value/role match | Uncertain reason |
|---|---|---|---|---|---|---|
| Title text | #222222 / Shade 02 | shade-02 | text | var(--color-text) | match | — |
| Description text | #717171 / Neutral 07 | neutral-07 | text-secondary | var(--color-text-secondary) | match | — |
| Icon fill (diamond + clock) | #F6D7DF / Accent 01 | accent-01 | — | used directly in SVG | match | role: decorative icon fill |
| Icon stroke (diamond + clock) | #D03660 / Accent 02 | accent-02 | — | used directly in SVG | match | role: decorative icon stroke |
| Callout background | user confirmed | shade-01 | surface-raised | var(--color-surface-raised) (#FFFFFF) | match | — |
| Callout border | user confirmed | neutral-03 | border | var(--color-border) (#DDDDDD), 1px solid | match | — |
| Callout border-radius | user confirmed | — | — | var(--radius-md) (8px) | match | — |

- Component fill vs parent background: separated — the section has its own background rectangle (235:2643); callout boxes sit below it
- Same value candidates: #DDDDDD (Neutral 03) is the only light border candidate; #FFFFFF (Shade 01) is the only white background candidate
- New tokens: none proposed — using existing semantic tokens for text; SVG icon colors are decorative and used directly
- Token creation path: no new tokens needed; verify background/border/radius against Figma screenshot during verification

## 7. Original Icons/Assets

| Asset / Figma node | Source file / vector path | Size / color / stroke / rotation | Appears in | Confirmed |
|---|---|---|---|---|
| Diamond icon (ui-09) | my-assets/icons/ui-09-callout-icons.svg | 32×32, fill #F6D7DF, stroke #D03660, strokeWidth 2.38/1.19 | Callout (any layout) | yes — user confirmed |
| Clock icon (ui-10) | my-assets/icons/ui-10-callout-icons.svg | 32×32, fill #F6D7DF (circle segment), stroke #D03660, strokeWidth 1.5 | Callout (any layout) | yes — user confirmed |

- Both icons are multi-color (fill + stroke), not compatible with the kit Icon component (currentColor only)
- Icons will be embedded as inline SVG JSX inside the Callout component, preserving original geometry/colors
- 3rd Figma instance (238:3069) not needed per user confirmation

## 8. Public API and Actual Behavior

| Prop / event | Basis | Default / allowed values | Actual behavior / result | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `type` | 2 icon types from user | `"diamond"` (default), `"clock"` | Selects which SVG icon to render | N/A | confirmed |
| `layout` | 2 Figma layout variants | `"horizontal"` (default), `"vertical"` | Icon left + text right vs icon top + text below | N/A | confirmed |
| `title` | Figma title text | required string | Heading text of the callout | N/A | confirmed |
| `children` | Figma description text | ReactNode (optional) | Body text / description content | N/A | confirmed |

## 9. Q&A and User Decisions

| ID | Open item and basis | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Callout variant types — what differentiates the two instances | Icon position vs content density vs tone/type | Icon position variants (chosen in chat) | resolved |
| Q-02 | Icon types — what the 3 icons represent | Info/Warning/Tip vs only 2 needed | Only 2 icons needed; ui-09 = diamond (info/rare find) (chosen in chat) | resolved |
| Q-03 | Interactive or static | Informational vs dismissible vs clickable | Informational only (chosen in chat) | resolved |
| Q-04 | Callout box background — section metadata does not expose fill | White (#FFFFFF / surface-raised) vs light pink (accent-01) vs surface (#F7F7F7) | White (#FFFFFF / surface-raised) (chosen in chat) | resolved |
| Q-05 | Callout box border — section metadata does not expose border | Neutral border (#DDDDDD) vs accent border (#D03660) vs no border | Neutral thin border 1px solid #DDDDDD (chosen in chat) | resolved |
| Q-06 | Callout box border-radius — section metadata does not expose radius | 8px (radius-md) vs 12px (radius-lg) vs 4px (radius-sm) | 8px — radius-md (chosen in chat) | resolved |

## 10. Verification Plan

| Check | Expected result | Method | Completion evidence |
|---|---|---|---|
| Base state and canvas background | Callout renders on white background with correct colors | Storybook iframe / computed style | — |
| Both layout variants | horizontal (icon left) and vertical (icon top) match Figma dimensions | Storybook matrix / DOM measurement | — |
| Both icon types | Diamond and clock SVGs render with correct geometry and colors | DOM / screenshot comparison | — |
| No interaction | No focusable elements, no click handlers | Tab navigation / Storybook play | — |
| Common rules and existing consumers | No regressions | typecheck / ds:guard | — |

Required commands: `pnpm ai:check Callout`, `pnpm ai:verify Callout`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User decisions on plan content:
  - Variants = icon position (horizontal/vertical)
  - Icons = 2 types (diamond, clock) from my-assets/icons
  - Behavior = informational only
- Approved revision: —
- Conditions before implementation: resolve Q-04 through Q-06 (background, border, radius)
