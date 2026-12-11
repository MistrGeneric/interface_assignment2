---
kind: component
component: Chips
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=234-2569&m=dev
facts_complete: true
open_questions: 0
---

# Chips component plan — Airbnb UI Kit

## 1. Request and Applied Rules

- Requested task: Implement Chips component from Airbnb UI Kit Figma design
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node/read time/cache: Airbnb UI Kit, node 234:2569, read 2026-12-08 via Figma MCP
- Target code/token version: New component, tokens from `src/tokens/tokens.css` (Airbnb palette)

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts and Source | AI Interpretation | User Confirmation/Correction |
|---|---|---|---|
| Component role | Figma: "A chip represents a small, manageable piece of information or data, such as a tag, keyword, or selected item" | Selectable filter/tag button | |
| Clickable area | Full chip area (59×40px default) | Entire chip is clickable | |
| Click/select/open behavior | Select state shown in Figma | Toggles selected state | |
| Keyboard/focus scope | Focus state shown with double border | Focus ring around entire chip | |
| Disabled behavior | Not shown in Figma | Will use standard disabled styling | |

## 3. Existing Components and Change Scope

- Same-role existing component: None (new component)
- Existing props/stories confirmed support scope: N/A
- Reason for modifying existing source or needing new component: New component from Figma
- Files to change:
  - `src/components/Chips/index.ts` — barrel export so catalog discovers Chips
  - `src/components/Chips/Chips.tsx` — support uncontrolled click-to-toggle selected state when `selected` is omitted
  - `src/components/Chips/Chips.css` — keep approved styles
  - `src/components/Chips/Chips.stories.tsx` — verify click toggle + `aria-pressed` in `Default` play
  - `src/components/Chips/Chips.figma.tsx` — Code Connect

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Heart icon (in Map Chips Favorited) | Icon | — | Map Chips | Icon { name="heart" } | confirmed |

- Confirmed absence: No other nested instances. Text label is direct content.

## 5. Figma State/Size Full List

### Chips (238:3303-3307)
| Figma Node ID / Combination | Read Basis | Event or Persistent State | Applied Area | Values Different from Base | Icon Presence | Code API/CSS Connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:3303 Default | design context | base | chip | bg: white, border: #DDD, text: #222, 14px Regular, 40×59px, radius 50px | None | CSS | |
| 238:3304 Hover | design context | hover | chip | border: #222 | None | CSS :hover | |
| 238:3305 Pressed | design context | active | chip | border: #222, smaller size (35.9×53px, radius 44.9px) | None | CSS :active | |
| 238:3306 Selected | design context | selected | chip | bg: #222, border: #222, text: white | None | CSS class | |
| 238:3307 Focus | design context | focus | chip | double border effect (outer #222 at 46×65px, inner white at 40×59px with 3px offset) | None | CSS :focus-visible | |

### Map Chips (238:3297-3302)
| Figma Node ID / Combination | Read Basis | Event or Persistent State | Applied Area | Values Different from Base | Icon Presence | Code API/CSS Connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:3297 Default | design context | base | chip | bg: white, no border, shadow, 14px Semibold, 29×44px, radius 43px | None | CSS | |
| 238:3302 Favorited | design context | favorited | chip | same as Default + heart icon (16px, #F6475F) | Heart icon | CSS + Icon | |

- Focus ring exact scope and basis: Double border effect (238:3307) — outer #222222 border at 46×65px, inner white chip at 40×59px with 3px offset
- States/combinations not actually in Figma: Disabled state
- Unread/failed/truncated responses and needed additional queries: None

## 6. Color/Alpha/Design Token Mapping

| Element / State | Figma Original Value/Alpha / Variable ID | Primitive | Semantic / Role | Generated CSS Interpretation Value | Value/Role Match | Unconfirmed or New Mapping Needed Reason |
|---|---|---|---|---|---|---|
| Chips Default bg | #FFFFFF | shade-01 | --color-bg | var(--color-bg) | ✅ | |
| Chips Default border | #DDDDDD | neutral-03 | --color-border | var(--color-border) | ✅ | |
| Chips Default text | #222222 | shade-02 | --color-text | var(--color-text) | ✅ | |
| Chips Hover border | #222222 | shade-02 | --color-text | var(--color-text) | ✅ | |
| Chips Selected bg | #222222 | shade-02 | --color-text | var(--color-text) | ✅ | |
| Chips Selected text | #FFFFFF | shade-01 | --color-bg | var(--color-bg) | ✅ | |
| Map Chips Default bg | #FFFFFF | shade-01 | --color-bg | var(--color-bg) | ✅ | |
| Map Chips Favorited icon | #F6475F | primary-01 | --color-primary | var(--color-primary) | ✅ | |
| Map Chips shadow | rgba(0,0,0,0.19) | — | — | box-shadow | ⚠️ No token | Need shadow token or inline |

- Component fill and Figma parent background separated result: Chip backgrounds are self-contained
- Selection basis when multiple candidates have same value: Using existing semantic tokens
- New token usage and reason existing tokens can't handle: Map Chips shadow needs inline value
- Token generation path/verification plan: Using existing tokens where possible

## 7. Original Icon/Asset

| Asset / Figma Node | Original File/Vector Path or Hash | Size/Color/Stroke/Rotation | States/Combinations Where Present | States/Combinations Where Absent | Confirmed |
|---|---|---|---|---|---|
| Heart icon (Map Chips Favorited) | Kit Icon component (heart) | 16px, #F6475F | Favorited | Default | confirmed |

## 8. Public API and Actual Functionality

| Prop / Event | Basis | Default/Allowed Values | Actual Behavior / Result | Keyboard/Disabled Handling | User Confirmed |
|---|---|---|---|---|---|
| variant | Figma Chips vs Map Chips | "default" \| "map" | Changes visual style | — | |
| selected | Figma Selected state | boolean (default false) | Toggles selected styling | — | |
| favorited | Figma Map Chips Favorited | boolean (default false) | Shows heart icon | — | |
| onClick | Native button | function | Fires on click | — | |
| disabled | Standard pattern | boolean | Disables chip | Native disabled | |
| children | Text content | ReactNode | Chip label | — | |

## 9. Q&A and User Decisions

| Question ID | Unconfirmed Item and Basis | Options / Impact of Each | User Answer | Resolution Status |
|---|---|---|---|---|
| Q-01 | Map Chips has shadow but no shadow token exists. How to handle? | 1. Use inline box-shadow (simpler) (Recommended) / 2. Add shadow token (requires token system change) | Use inline box-shadow (Recommended) | resolved |
| Q-02 | How should Chips be exported to the catalog and toggle selection on click in pages? | 1. Add `src/components/Chips/index.ts` barrel export and support uncontrolled click-to-toggle (`useState(false)` + `aria-pressed`) when `selected` is omitted, while keeping `selected` prop controlled when passed (Recommended) / 2. Controlled-only `selected` prop | Requested by user for clickable quick filter chips | resolved |

### Revision 2 Changes (Catalog export + uncontrolled click-to-toggle)
- Add `src/components/Chips/index.ts` exporting `Chips`, `ChipsProps`, and `ChipsVariant` so `pnpm ds:catalog Chips` discovers it for page assembly.
- Update `src/components/Chips/Chips.tsx`: when `selected` is `undefined`, clicking the chip toggles internal selected state (`useState(false)`), applies `.ds-chips--selected`, sets `aria-pressed={isSelected}`, and invokes `onClick?.(e)`. Passing `selected={true}` or `selected={false}` remains fully controlled.
- Update `src/components/Chips/Chips.stories.tsx` `Default` story `play` check to assert `aria-pressed` toggles on click and `onClick` fires.

## 10. Verification Plan

| Check Target | Expected Result from Source | Check Method | Completion Evidence |
|---|---|---|---|
| Default state and canvas background | White bg, #DDD border, #222 text | Storybook visual + computed style | |
| All states/sizes | Default/Hover/Pressed/Selected/Focus × Chips/Map Chips | Storybook play + pointer events | |
| Icon and exposure conditions | Heart icon shows when favorited=true | DOM check + screenshot | |
| Click/select functionality | onClick fires, selected toggles | Storybook play with fn() | |
| Focus ring | Double border visible on :focus-visible | Keyboard test | |
| Common rules and existing usage | No token violations, typecheck passes | pnpm ds:guard, pnpm typecheck | |

Required commands: `pnpm ai:check Chips`, `pnpm ai:verify Chips`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User modifications/decisions on plan content:
- Approved revision:
- Remaining conditions before implementation: Q-01 answer needed
