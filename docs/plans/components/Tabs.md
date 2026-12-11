---
kind: component
component: Tabs
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=234-3963
facts_complete: true
open_questions: 0
---

# Tabs Component Implementation Plan

> AI distinguishes confirmed facts, interpretations, and open questions. No implementation files are modified before user approval.

## 1. Request and Applied Rules

- Requested work: Implement a Tabs component from Figma with two visual variants (Underline and Pill styles)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file·node·query time·cache: Node 234:3963, read by hook on 2026-12-08, cached in `node_modules/.cache/ds-figma/facts-OaFZuuz4HHcueQZcWa4va7-234-3963.md`
- Target code·token baseline version: Current `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Tab navigation allowing users to switch between related content panels | A toggle control for switching between 2+ mutually exclusive content views | Confirmed: Controlled component with parent managing active state |
| Clickable area | Each tab is a button element within a tablist container | Full tab label area is clickable | Confirmed: Native `<button>` elements with ARIA roles |
| Click/selection behavior | User chose "Controlled" | Parent provides `selectedTab` prop and `onTabChange` callback; component renders active state based on prop | Confirmed |
| Keyboard·focus scope | Standard tablist pattern (ARIA Authoring Practices) | Arrow keys navigate between tabs; Tab key moves focus into/out of tablist; active tab receives focus on mount | To be confirmed |
| Disabled behavior | Not specified in Figma facts | Support `disabled` prop on individual tabs; disabled tabs are not clickable and have reduced opacity | To be confirmed |

## 3. Existing Components and Change Scope

- Same-role existing components: None found (no existing Tabs component)
- Existing props·stories support: N/A (new component)
- Reason for new component: First tabs implementation in the design system
- Files to change:
  - `src/components/Tabs/Tabs.tsx` (new)
  - `src/components/Tabs/Tabs.css` (new)
  - `src/components/Tabs/Tabs.stories.tsx` (new)
  - `src/components/Tabs/index.ts` (new)
- Impact on existing consumers: None (new component)

## 4. Nested Parts

The Figma section contains instances named "Underline Tabs" and "Pill Tabs", but these are not separate kit components—they are visual variants of this Tabs component itself. The individual tab items inside are not separate Figma instances but text/button elements within each variant.

- Confirmed absence of nested kit instances: The "Underline Tabs" and "Pill Tabs" instances are this component's own variants, not children. Individual tabs are rendered as `<button>` elements, not imported kit components.

## 5. Figma States·Sizes Full List

| Figma node ID / combination | Read basis | Event or persistent state | Applied area | Values different from base | Icon presence | Code API/CSS connection | Confirmation |
|---|---|---|---|---|---|---|---|
| 234:3963 Tabs (section) | facts file | Container for both variants | Root wrapper | N/A | No | `ds-tabs` | Confirmed |
| Underline Tabs variant | facts file shows 16 instances at various positions | Visual variant | Root element with `variant="underline"` | Different styling from pill | No | `ds-tabs--underline` | Interpretation |
| Pill Tabs variant | facts file shows 3 instances (239:3085, 239:3086, 239:3087) | Visual variant | Root element with `variant="pill"` | Different styling from underline | No | `ds-tabs--pill` | Interpretation |
| Active tab (underline) | Inferred from typical pattern | Selected state | Individual tab button | Shade 02 text, bottom border | No | `ds-tabs__tab--active` | Interpretation |
| Inactive tab (underline) | Inferred from typical pattern | Default state | Individual tab button | Neutral 07 text, no border | No | `ds-tabs__tab` | Interpretation |
| Active tab (pill) | Inferred from typical pattern | Selected state | Individual tab button | Neutral 02 background, Shade 02 text, rounded | No | `ds-tabs__tab--active` | Interpretation |
| Inactive tab (pill) | Inferred from typical pattern | Default state | Individual tab button | Transparent background, Neutral 07 text | No | `ds-tabs__tab` | Interpretation |

- Focus ring scope and basis: Standard `:focus-visible` ring around individual tab buttons (ARIA pattern)
- States/combinations not in Figma: Hover states, disabled states, focus states not explicitly shown in facts
- Unread/failed/truncated responses: The facts file is from a section node with sparse metadata; detailed visual differences between states require inference from typical tab patterns and available color tokens

## 6. Color·Alpha·Design Token Mapping

| Element / state | Figma source value·alpha / variable ID | primitive | semantic / role | Generated CSS interpreted value | Value·role match | Open or new mapping reason |
|---|---|---|---|---|---|---|
| Active tab text (underline) | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | Match | Confirmed |
| Inactive tab text (underline) | Neutral 07 #717171 | --color-neutral-07 | --color-text-secondary | var(--color-text-secondary) | Match | Confirmed |
| Underline indicator | Shade 02 #222222 (inferred) | --color-shade-02 | --color-text | var(--color-text) | Interpretation | Not explicitly shown; inferred from active text color |
| Active tab background (pill) | Neutral 02 #EBEBEB (inferred) | --color-neutral-02 | --color-surface | var(--color-surface) | Interpretation | Typical pill pattern; not explicitly confirmed |
| Inactive tab background (pill) | Transparent | N/A | N/A | transparent | Match | Confirmed |
| Active tab text (pill) | Shade 02 #222222 (inferred) | --color-shade-02 | --color-text | var(--color-text) | Interpretation | Inferred from underline pattern |
| Inactive tab text (pill) | Neutral 07 #717171 (inferred) | --color-neutral-07 | --color-text-secondary | var(--color-text-secondary) | Interpretation | Inferred from underline pattern |
| Tab container background | Shade 01 #FFFFFF (inferred) | --color-shade-01 | --color-bg | var(--color-bg) | Interpretation | Standard background |
| Divider line (underline) | Neutral 04 #D3D3D3 (inferred) | --color-neutral-04 | --color-border | var(--color-border) | Interpretation | Typical underline tab pattern |

- Component fill vs Figma parent background separation: Component uses --color-bg for container; individual tabs have variant-specific backgrounds
- Multiple candidates with same value: N/A
- New token usage and reason: No new tokens needed; all colors map to existing semantic tokens
- Token generation path·validation plan: Use existing semantic tokens only; verify computed styles match Figma values

## 7. Source Icons·Assets

| Asset / Figma node | Source file/vector path or hash | Size·color·stroke·rotation | States/combinations where it appears | States/combinations where it doesn't appear | Confirmation |
|---|---|---|---|---|---|
| Tab icons | User request for revision 2 | 16px or 20px (TBD), currentColor | All tabs (optional) | Tabs without icons | User confirmed: Icon above text layout |

## 8. Public API and Real Functionality

| Prop / event | Basis | Default·allowed values | Real action / result | Keyboard·disabled handling | User confirmation |
|---|---|---|---|---|---|
| `tabs` | Required data structure | `Array<{ id: string; label: ReactNode; icon?: ReactNode; disabled?: boolean }>` | Defines tab items with optional icons | N/A | Confirmed |
| `selectedTab` | Controlled pattern | `string` (tab id) | Determines which tab is active | N/A | Confirmed |
| `onTabChange` | Controlled pattern | `(tabId: string) => void` | Callback when tab is clicked | N/A | Confirmed |
| `variant` | Figma shows two styles | `"underline" \| "pill"` (default: `"underline"`) | Changes visual style | N/A | Confirmed |
| `iconPosition` | User request revision 2 | `"top" \| "start" \| "end"` (default: `"top"`) | Position of icon relative to label | N/A | User confirmed: "top" (above text) |
| `toggleMode` | User request revision 2 | `boolean` (default: `false`) | When true, renders as 2-option toggle (on/off) | N/A | User confirmed: Two-option toggle |
| `className` | Standard pattern | `string` (optional) | Additional CSS classes | N/A | Standard |
| `disabled` (per tab) | Accessibility pattern | `boolean` in tab object | Prevents click, reduces opacity | Tab is skipped in keyboard navigation | To be confirmed |
| Keyboard navigation | ARIA tablist pattern | Arrow keys, Home, End | Navigate between tabs | Focus moves to next/previous tab | To be confirmed |

## 9. Q&A and User Decisions

| Question ID | Open item and basis | Choices / impact of each | User answer | Resolution status |
|---|---|---|---|---|
| Q-01 | Should the component support disabled tabs? | Yes: Add disabled prop per tab, skip in keyboard nav / No: Simpler API, all tabs always clickable | Yes (chosen in chat) | resolved |
| Q-02 | Should keyboard navigation follow ARIA tablist pattern (arrow keys cycle through tabs)? | Yes: Standard accessibility pattern / No: Only Tab key moves between tabs | Yes (chosen in chat) | resolved |
| Q-03 | Should the underline variant have a bottom border across the full tablist, or only under the active tab? | Full border with active indicator (typical) / Only under active tab (minimal) | Full border line (chosen in chat) | resolved |
| Q-04 | Should hover states be implemented even though not shown in Figma facts? | Yes: Add :hover styles for better UX / No: Only implement confirmed states | Yes (chosen in chat) | resolved |
| Q-05 | How should pill tabs be styled? | Pill-shaped individual tabs with circular left/right edges / Rectangular with rounded corners | Pill-shaped with circular edges (chosen in chat) | resolved |
| Q-06 | Where should icons appear in tabs? | Icon above text (vertical layout) / Icon before text (horizontal) / Icon after text | Icon above text (chosen in chat) | resolved |
| Q-07 | What is the toggle functionality? | Special 2-option toggle mode (on/off, true/false) / Visual variant / Just tabs with 2 items | Two-option toggle mode (chosen in chat) | resolved |
| Q-08 | How should Home service tabs show icons and full-width spacing? | Add `iconSrc?: string` on `TabItem` (24px image icon) + `fullWidth?: boolean` (spreads tablist evenly across width) | Q: Fix the tab type on top of the stay card (icons, spacing) → A: Add `iconSrc` and `fullWidth` to Tabs (chosen in chat) | resolved |

### Revision 3 Changes (Image icons + fullWidth spread)
- Add `iconSrc?: string` to `TabItem` in `src/components/Tabs/Tabs.tsx`, rendered inside `.ds-tabs__icon` as `<img src={item.iconSrc} alt="" className="ds-tabs__icon-img" aria-hidden="true" />` (`width/height: calc(var(--spacing) * 6)`).
- Add `fullWidth?: boolean` (default `false`) to `TabsProps` (`ds-tabs--full-width`: `width: 100%` on `.ds-tabs` and `.ds-tabs__list`, `max-width: 100%`, `justify-content: space-between`).
- Add `FullWidthWithIcons` story in `src/components/Tabs/Tabs.stories.tsx`.

## 10. Verification Plan

| Check target | Expected result from source | Test method | Completion evidence |
|---|---|---|---|
| Base state and canvas background | White background, correct text colors | Actual iframe / computed style | Screenshot matches Figma colors |
| All states·sizes | Underline and pill variants render correctly | Source comparison / actual pointer·keyboard | Both variants visually match |
| Icons and exposure conditions | No icons expected | Source asset·DOM·screenshot comparison | No icons rendered |
| Click·input·selection functions | Tab click triggers onTabChange callback | Actual event and result confirmation | Storybook play function verifies callback |
| Disabled / Tab / Focus | Disabled tabs not clickable; keyboard nav works | Actual keyboard·callback confirmation | Tab key and arrow key navigation verified |
| Nested parts identity | N/A (no nested kit parts) | N/A | N/A |
| Nested part → composite callback | N/A | N/A | N/A |
| Common rules and existing consumers | No breaking changes | Type·token·regression tests | `pnpm typecheck`, `pnpm ds:guard` pass |

Required commands: `pnpm ai:check Tabs`, `pnpm ai:verify Tabs`, `pnpm typecheck`, `pnpm ds:guard`. Command tests and visual source comparison are separate. Tests not yet performed are not marked as passed.

## 11. User Review

- User modifications·decisions on plan content:
  - Revision 1: Chose to implement both Underline and Pill variants
  - Revision 1: Chose controlled component pattern
  - Revision 1: Chose simple button elements with ARIA roles
  - Revision 2: Pill tabs should have circular left/right edges (pill-shaped individual tabs)
  - Revision 2: Icons positioned above text (vertical layout)
  - Revision 2: Add toggle mode for 2-option switching (on/off, true/false)
- Approved revision: (pending revision 2)
- Conditions before implementation: All questions resolved
