---
kind: component
component: Navigation
revision: 4
status: approved
source_kind: figma
source_url: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Assignment-2?node-id=234-2096&m=dev
facts_complete: true
open_questions: 0
---

# Navigation component plan — Airbnb Assignment 2 (revision 2: add variants)

## 1. Request and Applied Rules

- Requested task: Add Stays Navigation (small, 352×48) and Expanded Stays Navigation (big, 743×63) variants to existing Navigation component; check style parity (elevation, spacing)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node/read time/cache: Assignment-2, nodes 239:2832 (352×48) and 239:2833 (743×63), read 2026-12-09 via Figma MCP get_design_context
- Target code/token version: Existing Navigation component; tokens from `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts and Source | AI Interpretation | User Confirmation/Correction |
|---|---|---|---|
| Component role | Figma section "Navigation" with 3 variants: full nav bar (1440×81), small search bar (352×48), expanded search bar (743×63) | Navigation component with `variant` prop: "main" \| "stays" \| "stays-expanded" | AI proposal |
| Stays Navigation (small) | 239:2832, 352×48, rounded-full pill, white bg, border #EBEBEB, shadow 0 4px 2px rgba(0,0,0,0.04) | Collapsed search bar: "Anywhere \| Any week \| Add guests 🔍" — same style as search bar inside Main Navigation | AI proposal |
| Expanded Stays Navigation (big) | 239:2833, 743×63, rounded-full, white bg, border #D3D3D3, NO shadow | Expanded search bar: "Where \| Check-in \| Check-out \| Who 🔍" with labels + sublabels, no shadow, darker border | AI proposal |
| Style parity | Small search bar uses same elevation (shadow) and border (#EBEBEB) as Main Nav's inner search bar. Expanded uses different border (#D3D3D3) and no shadow. | Parity confirmed for small variant; expanded is intentionally different | AI proposal |

## 3. Existing Components and Change Scope

- Same-role existing component: Navigation (revision 1, approved)
- Files to change:
  - `src/components/Navigation/Navigation.tsx` — add `variant` prop, render small/expanded search bars
  - `src/components/Navigation/Navigation.css` — add styles for small and expanded variants
  - `src/components/Navigation/Navigation.stories.tsx` — add stories for new variants
- No changes to Icon component or other files

## 4. Nested Parts

No new nested instances. Both new variants are search-bar-only (no logo, no right actions).

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| 239:2832 Stays Navigation 352×48 | unknown | none confirmed | Navigation (234:2096) | none — built inline with Button/Icon primitives | confirmed |
| 239:2833 Expanded Stays Navigation 743×63 | unknown | none confirmed | Navigation (234:2096) | none — built inline with Button/Icon primitives | confirmed |

## 5. Figma State/Size Full List

### Variant 1: Main Navigation (239:2831, 1440×81) — already implemented
| Figma Node ID | Read Basis | Applied Area | Values | Confirmed |
|---|---|---|---|---|
| 239:2831 | design context | full bar | bg: white, border-bottom: #DDD, shadow | ✅ |

### Variant 2: Stays Navigation — Small (239:2832, 352×48)
| Figma Node ID | Read Basis | Applied Area | Values Different from Base | Icon Presence | Code API/CSS Connection | Confirmed |
|---|---|---|---|---|---|---|
| 239:2832 | design context | search bar pill | bg: white, border: #EBEBEB, shadow: 0 4px 2px rgba(0,0,0,0.04), rounded-full, padding: 8px 28px 8px 8px, gap: 24px | Search button (32×32 red), chevrons | CSS | confirmed |

Content (same as Main Nav's inner search bar):
- "Anywhere": 13px Semibold, #222 + chevron-down
- "Any week": 13px Semibold, #222 + chevron-down
- "Add guests": 13px Regular, #5E5E5E
- Search button: 32×32, red circle with white magnifying glass

### Variant 3: Expanded Stays Navigation — Big (239:2833, 743×63)
| Figma Node ID | Read Basis | Applied Area | Values Different from Base | Icon Presence | Code API/CSS Connection | Confirmed |
|---|---|---|---|---|---|---|
| 239:2833 | design context | search bar pill | bg: white, border: #D3D3D3, NO shadow, rounded-full, padding: 14px 24px 14px 6px (px:6px), gap: 4px (1px divider) | Search button (48×48 red) | CSS | confirmed |

Content (different from small — has labels + sublabels):
- "Where" / "Search destinations": 12px Semibold #222 + 14px Regular #717171, width: 209px
- "Check-in" / "Add dates": 12px Semibold #222 + 14px Regular #717171, width: 129px
- "Check-out" / "Add dates": 12px Semibold #222 + 14px Regular #717171, width: 129px
- "Who" / "Add guests": 12px Semibold #222 + 14px Regular #717171, width: 209px
- Search button: 48×48, red circle with white magnifying glass
- Dividers between sections: 1px vertical lines

### Style Parity Check
| Property | Main Nav inner search | Stays small (239:2832) | Expanded stays (239:2833) |
|---|---|---|---|
| Border color | #EBEBEB (--color-surface) | #EBEBEB (--color-surface) ✅ parity | #D3D3D3 (--color-neutral-04) ⚠️ different |
| Shadow | 0 4px 2px rgba(0,0,0,0.04) | 0 4px 2px rgba(0,0,0,0.04) ✅ parity | None ⚠️ different |
| Border radius | rounded-full (500px) | rounded-full ✅ parity | rounded-full ✅ parity |
| Background | white | white ✅ parity | white ✅ parity |

## 6. Color/Alpha/Design Token Mapping (new variants)

| Element / State | Figma Original Value | Primitive | Semantic / Role | CSS Value | Match |
|---|---|---|---|---|---|
| Expanded border | #D3D3D3 | neutral-04 | --color-neutral-04 | var(--color-neutral-04) | ✅ |
| Expanded label text | #222222 | shade-02 | --color-text | var(--color-text) | ✅ |
| Expanded sublabel text | #717171 | neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✅ |
| Expanded search button | #FF385C | primary-02 | --color-primary | var(--color-primary) | ✅ |
| Expanded divider | #D3D3D3 | neutral-04 | --color-neutral-04 | var(--color-neutral-04) | ✅ |

## 7. Original Icon/Asset (new variants)

| Asset | Source | Size/Color | Variants Where Present | Confirmed |
|---|---|---|---|---|
| Search button (expanded) | my-assets/icons/icon-search-action.svg | 48×48 (scaled from 32×32) | Expanded only | confirmed |
| Chevron-down (expanded) | Icon component (chevron-right, rotated) | #222, ~16px | Expanded only | confirmed |

## 8. Public API and Actual Functionality (updated)

| Prop / Event | Basis | Default/Allowed Values | Actual Behavior | Confirmed |
|---|---|---|---|---|
| variant | Figma variants | "main" \| "stays" \| "stays-expanded" | Changes layout and content | AI proposal |
| onSearch | Search button click | () => void | Fires when search button clicked | |
| onLocationClick / onWhereClick | "Anywhere" / "Where" click | () => void | Fires when clicked | |
| onDateClick / onCheckInClick / onCheckOutClick | "Any week" / "Check-in" / "Check-out" click | () => void | Fires when clicked | |
| onGuestsClick / onWhoClick | "Add guests" / "Who" click | () => void | Fires when clicked | |
| onBecomeHostClick | "Become a Host" click | () => void | Main variant only | |
| onLanguageClick | Globe icon click | () => void | Main variant only | |
| onMenuClick | Hamburger menu click | () => void | Main variant only | |
| onProfileClick | Avatar click | () => void | Main variant only | |

## 9. Q&A and User Decisions

| Question ID | Unconfirmed Item and Basis | Options / Impact | User Answer | Resolution Status |
|---|---|---|---|---|
| Q-03 | How should the variant prop be named? | 1. `variant="main" \| "stays" \| "stays-expanded"` (Recommended) / 2. `type="main" \| "stays" \| "expanded"` | variant prop (chosen in chat) | resolved |
| Q-04 | How should Navigation hide the top header search bar and fix broken icon paths in web builds? | 1. Add `"header"` variant without search + fix logo/search/globe icon assets via `imageUrl()` / `<Icon name="search">` (Recommended) / 2. Add `showSearch` prop | Q: How should Navigation hide the top header search bar? → A: Add a "header" variant without search + fix broken icons (chosen in chat) | resolved |
| Q-05 | How should the logo link to Home, Listing search bar be centered, and expanded search bar height be tightened? | 1. Add optional `logoHref?: string` (`<a>` wrapper), center `.ds-navigation--main` search pill via 3-column CSS Grid (`1fr auto 1fr`), and remove doubled vertical padding on `.ds-navigation--stays-expanded` to match Figma's 63px height (Recommended) / 2. Leave Navigation unchanged | Requested by user in Revision 7 | resolved |

### Revision 3 Changes (Home header variant + web-safe icon assets)
- Add `"header"` to `NavigationVariant` (`"main" | "header" | "stays" | "stays-expanded"`): renders the full header bar (logo left, right actions: Become a Host, language/globe, menu, profile avatar) without the center search bar, matching Figma's Home top header.
- Replace broken `/icons/*.svg` paths in `Navigation.tsx` with Vite-bundled assets: `imageUrl("img-airbnb-logo")` for logo, `<Icon name="search" size="sm" decorative tone="inherit" />` inside the primary circular search button (crisp white icon via `currentColor`), and `imageUrl("icon-language2x")` for the globe button.
- Update `Navigation.stories.tsx` with a `Header` story and interactive `play` checks.

### Revision 4 Changes (Logo Home link, centered Listing search bar, shorter hero search bar)
- Add optional `logoHref?: string` prop to `NavigationProps`: when provided, render the Airbnb logo inside a native `<a href={logoHref} className="ds-navigation__logo" aria-label="Airbnb Home">` (keeping `<div className="ds-navigation__logo">` when omitted).
- Center `.ds-navigation__search` in `.ds-navigation--main` using 3-column CSS Grid (`display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;`) with logo `justify-self: start`, search `justify-self: center`, and actions `justify-self: end`.
- Tighten `.ds-navigation--stays-expanded` vertical height from ~96px to ~63px (matching Figma node 239:2833 743×63) by removing doubled vertical padding (`padding: calc(var(--spacing) * 1.5) calc(var(--spacing) * 2) calc(var(--spacing) * 1.5) calc(var(--spacing) * 3)` on root and `padding: calc(var(--spacing) * 1.5) calc(var(--spacing) * 5); gap: 0;` on `.ds-navigation__expanded-field`).
- Update `Navigation.stories.tsx` to test `logoHref` rendering as `<a href="/">` in `Main` and `Header` stories.

## 10. Verification Plan

| Check Target | Expected Result | Check Method |
|---|---|---|
| Small variant renders | 352×48 pill, "Anywhere \| Any week \| Add guests 🔍", #EBEBEB border, shadow | Storybook visual + computed style |
| Expanded variant renders | 743×63 pill, "Where/Check-in/Check-out/Who 🔍" with sublabels, #D3D3D3 border, no shadow | Storybook visual + computed style |
| Style parity (small vs main search) | Same border color, same shadow, same rounded-full | Computed style comparison |
| All variants callbacks | onClick fires for each interactive element | Storybook play with fn() |
| Token compliance | No primitive color values in CSS | pnpm ds:guard |
| Type check | No TypeScript errors | pnpm typecheck |

Required commands: `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User modifications/decisions on plan content:
  - Add small search bar variant (Stays Navigation, 352×48)
  - Add expanded search bar variant (Expanded Stays Navigation, 743×63)
  - Check style parity for elevation and spacing
- Approved revision: 1 (previous)
- Remaining conditions before implementation: Q-03 (variant prop naming)
