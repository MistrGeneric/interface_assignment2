---
kind: component
component: ReviewCard
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Assignment-2?node-id=235-2442
facts_complete: true
open_questions: 0
---

# ReviewCard — component plan

## 1. Request and rules

- Requested work: Build a ReviewCard component from Figma section 235:2442 and add Storybook stories
- Read common rules: `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time: `OaFZuuz4HHcueQZcWa4va7` · 235:2442 · 2026-12-08 18:11 (cached)
- Target code / token baseline: `src/tokens/tokens.css` (current)

## 2. Component role and AI interpretation

| Item | Confirmed facts (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Section 235:2442 contains two instances (239:2899 = 567×102, 239:2900 = 309×196) both named "Reviews" | A card displaying a single user review with star rating, reviewer name, and review text | Confirmed: "Same card, two sizes" |
| Clickable area | No interactive elements in Figma facts | Display-only card; no click handler | Confirmed by absence of interactive states |
| Click / select / open | No events in Figma | None — static display component | Confirmed |
| Keyboard / focus | No focus states in Figma | No focus ring needed (non-interactive) | Confirmed |
| Disabled | No disabled state in Figma | Not applicable | Confirmed |

## 3. Existing components and change scope

- Same-role existing component: None — no ReviewCard exists in the kit
- Existing Icon component has `name="star"` (outline stroke, 16×16 viewBox) — will be reused for star rendering
- New component needed: yes
- Files to create:
  - `src/components/ReviewCard/ReviewCard.tsx`
  - `src/components/ReviewCard/ReviewCard.css`
  - `src/components/ReviewCard/ReviewCard.stories.tsx`
  - `src/components/ReviewCard/index.ts`
- No existing consumers affected

## 4. Nested parts

The two Figma instances (239:2899 and 239:2900) are both instances of the ReviewCard itself at different sizes — they are not child components but size variants of this component.

The component uses the existing **Icon** component (`name="star"`) for star rendering.

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| — | — | — | — | Icon { name="star" } for each star | confirmed |

- No nested Figma instances requiring child component imports.

## 5. Figma states and sizes — full list

| Figma node ID / combination | Read basis | Event or persistent state | Applied area | Values differing from base | Icon presence | Code API / CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 239:2899 — wide · 567×102 | facts file | persistent display | full card | dimensions only | star icons for rating | `size="wide"` | ✓ |
| 239:2900 — compact · 309×196 | facts file | persistent display | full card | dimensions only | star icons for rating | `size="compact"` | ✓ |

- No interactive states (hover/focus/active/disabled) in Figma source
- No Figma states failed or truncated

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · variable | primitive | semantic / role | CSS computed value | Value·role match | Notes |
|---|---|---|---|---|---|---|
| Card background | #FFFFFF · Shade 01 | shade-01 | --color-surface-raised | var(--color-surface-raised) | ✓ | |
| Card border | #DDDDDD · Neutral 03 | neutral-03 | --color-border | var(--color-border) | ✓ | |
| Reviewer name text | #222222 · Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | |
| Review text | #717171 · Neutral 07 | neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✓ | |
| Filled star | #222222 · Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | Same as text color |
| Empty star | #D3D3D3 · Neutral 04 | neutral-04 | --color-border (nearest semantic) | var(--color-border) | ≈ | #D3D3D3 vs #DDDDDD — 1-step lighter; no dedicated semantic token exists |

- Parent background: section sits on white (Shade 01); card background is also Shade 01 — border provides visual separation
- Empty star mapping: Figma Neutral 04 (#D3D3D3) has no exact semantic token; --color-border (#DDDDDD) is the closest neutral. The 1-step difference is visually minimal.

## 7. Source icons and assets

| Asset / Figma node | Source path or hash | Size · color · stroke · rotation | Appears in | Does not appear in | Confirmed |
|---|---|---|---|---|---|
| star (filled) | Existing Icon glyph — `M8 2l1.8 4.2L14 7l-3.2 3 .8 4.4L8 12.2 4.4 14.4l.8-4.4L2 7l4.2-.8L8 2z` | 16×16 · fill: --color-text (filled) / --color-border (empty) · strokeWidth 1.2 | both sizes | — | ✓ (from kit Icon) |

- The Icon component's star glyph uses `fill="none"` (outline). For filled stars, the ReviewCard will render the star SVG path directly with `fill="currentColor"` to achieve the filled look. Empty stars use the outline style.

## 8. Public API and real behavior

| Prop / event | Basis | Default · allowed values | Real behavior / result | Keyboard · disabled handling | User confirmed |
|---|---|---|---|---|---|
| `rating` | Figma shows star rating | required · number 0–5 | Number of filled stars (0 = all empty, 5 = all filled) | N/A | ✓ |
| `name` | Figma "Body Copy/16pt Semibold" text | required · string | Reviewer name displayed in semibold 16px | N/A | ✓ |
| `text` | Figma "Body Copy/14pt Regular" text | required · string | Review body text in regular 14px | N/A | ✓ |
| `size` | Two Figma instances at different dimensions | `"wide"` · `"wide"` \| `"compact"` | Layout variant: wide (567×102) or compact (309×196) | N/A | ✓ |

## 9. Q&A and user decisions

| ID | Unsettled item and basis | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | What are the two nested instances? | Same card two sizes / Two different components / Only build one | Same card, two sizes (chosen in chat) | resolved |
| Q-02 | What does the card contain? | Stars+name+text / Stars+name+date+text / Avatar+stars+name+text | Stars + name + text (chosen in chat) | resolved |
| Q-03 | Component name? | ReviewCard / Review | ReviewCard (chosen in chat) | resolved |
| Q-04 | Star rating appearance? | 5 stars filled black / 5 stars outline / Custom | 5 stars, filled black (chosen in chat) | resolved |
| Q-05 | Wide layout arrangement? | Horizontal row / Two-line stack | Two-line stack (chosen in chat) | resolved |
| Q-06 | How should breakdown ratings format decimal scores like 4.9 and style the container? | Display exact 1-decimal values (`toFixed(1)`) with proportional bar width and borderless breakdown layout matching Figma | Q: Fix ReviewCard differences vs Figma → A: Preserve 1-decimal values (4.9 / 5.0) and clean borderless breakdown style (chosen in chat) | resolved |

### Revision 2 Changes (Decimal precision + borderless breakdown)
- In `src/components/ReviewCard/ReviewCard.tsx`, preserve 1-decimal rating values (`Math.max(0, Math.min(5, item.value))` and `clamped.toFixed(1)`) instead of rounding to integers, and render the `.ds-review-card__name` heading only when `name.trim()` is non-empty.
- In `src/components/ReviewCard/ReviewCard.css`, make `.ds-review-card--breakdown` borderless (`border: none; background: transparent; padding: 0;`) with clean semantic tokens (`--color-border` track, `--color-text` fill) matching Figma's Listing reviews breakdown.
- Update `src/components/ReviewCard/ReviewCard.stories.tsx` to cover decimal scores (`4.9`, `5.0`) in breakdown play checks.

## 10. Verification plan

| Check | Expected result from source | Method | Completion evidence |
|---|---|---|---|
| Both sizes render at correct dimensions | wide: 567×102, compact: 309×196 | Storybook render + computed style | Both stories match Figma dimensions |
| Star rating displays correctly | Filled stars = rating count, empty = remainder | Visual check in Storybook | Star count matches `rating` prop |
| Colors match tokens | All colors trace to semantic tokens | `ai:check` + computed style | No primitive literals in CSS |
| Typography matches Figma | Name: 16px/590, Text: 14px/400 | Computed style check | Values match Figma text styles |
| Stories include play functions | Basic render assertion | `ai:verify` | All stories pass |
| Type safety | No type errors | `pnpm typecheck` | Exit 0 |
| Design system guards | No G1–G16 violations | `pnpm ds:guard` | Exit 0 |

Required commands: `pnpm ai:check ReviewCard`, `pnpm ai:verify ReviewCard`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- User decisions recorded in §9
- Approved revision: (pending)
- Conditions before implementation: user approval of this plan
