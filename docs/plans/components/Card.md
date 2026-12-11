---
kind: component
component: Card
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=232-1780&m=dev
facts_complete: true
open_questions: 0
---

# Card component plan — Airbnb UI Kit (revision 2: all 6 types)

## 1. Request and Applied Rules

- Requested task: Implement all 6 Card variants from Airbnb UI Kit Figma design (user chose "All 6 types")
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node/read time/cache: Airbnb UI Kit, node 232:1780, read 2026-12-09 via Figma MCP get_design_context on each sub-node
- Target code/token version: Existing `src/components/Card/` (basic container), tokens from `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts and Source | AI Interpretation | User Confirmation/Correction |
|---|---|---|---|
| Component role | Figma section "Cards" with 6 Card instances of varying sizes and content | A Cards component with 6 variants: Default (listing), Sleep (bedroom), Reservation (booking), Discount (sale listing), Reservation Confirmation (booking receipt), Map (map overlay) | confirmed in chat |
| Clickable area | Not specified in Figma | Each card is a clickable surface; onClick prop fires on click | AI interpretation |
| Keyboard/focus scope | Not specified | Standard focus-visible ring on card root | AI interpretation |
| Disabled behavior | Not shown in Figma | N/A for cards | — |

## 3. Existing Components and Change Scope

- Same-role existing component: `src/components/Card/Card.tsx` — basic generic container (div with border, padding, surface background). Does NOT match Figma design.
- Reason for modifying: Replace basic container with Figma-accurate Cards component with 6 variants
- Files to change:
  - `src/components/Card/Card.tsx` — rewrite with 6 variants
  - `src/components/Card/Card.css` — rewrite with Figma-accurate styles
  - `src/components/Card/Card.stories.tsx` — rewrite with all 6 variant stories
  - `src/components/Card/Card.figma.tsx` — update Code Connect
  - `src/components/Card/index.ts` — update exports
- Impact on existing consumers: The generic Card container will be replaced. Any consumer using it as a plain wrapper will need to adapt.

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Heart icon (24×24) | Icon | — | Default, Discount, Reservation Confirmation, Map | Icon { name="heart", size=24 } | confirmed |
| Star icon (16×16) | Icon | — | Default, Discount, Reservation, Reservation Confirmation, Map | Icon { name="star", size=16 } | confirmed |
| Ellipses / carousel dots | — | — | Default, Discount, Map | none — drawn inside this part from the Figma SVG | confirmed |
| Close button (Map only) | — | — | Map | none — drawn inside this part from the Figma SVG | confirmed |
| Reserve button | Button | — | Reservation | Button { variant="primary" } | confirmed |
| Text labels | Text | — | All variants | none — direct text elements | confirmed |

- Confirmed absence: No other nested kit components beyond Icon and Button.

## 5. Figma State/Size Full List

### Default Card (238:2494) — 303×387px
| Element | Figma Value | Token Mapping |
|---|---|---|
| Image area | 303×287px, #B0B0B0 bg, 12px radius | --color-neutral-06, --radius-lg |
| Heart icon | 24×24px, top-right (16px from edge) | Icon heart, white stroke |
| Title | "Groveland, California", 14pt Semibold (590), #222 | --color-text, 14px/590 |
| Subtitle | "Yosemite National Park", 14pt Regular, #5E5E5E | --color-text-secondary |
| Dates | "Oct 23 - 28", 14pt Regular, #5E5E5E | --color-text-secondary |
| Price | "$289" Semibold + " night" Regular, #222 | --color-text |
| Star rating | 16px star + "4.91", 14pt Regular, #222 | --color-text |
| Ellipses | 49×6px carousel dots, centered below image | Inline SVG |
| Layout | Info left-aligned, star right-aligned, both at y=303 | flex row, justify-between |

### Sleep Card (238:2379) — 319×268px
| Element | Figma Value | Token Mapping |
|---|---|---|
| Image area | 319×212px, #B0B0B0 bg, 12px radius | --color-neutral-06, --radius-lg |
| Title | "Bedroom 2", 16pt Regular, #222 | --color-text, 16px/400 |
| Subtitle | "2 single beds", 14pt Regular, #5E5E5E | --color-text-secondary |
| Layout | Simple: image on top, text below | flex column |

### Reservation Card (238:2383) — 373×532px
| Element | Figma Value | Token Mapping |
|---|---|---|
| Card bg | #FFFFFF, border #DDDDDD, 12px radius, drop shadow | --color-bg, --color-border, --radius-lg, Elevation 03 |
| Price display | "$500" strikethrough 22pt Semibold #717171 + "$440" 22pt Semibold #222 + "night" 16pt Regular | --color-text-secondary (strikethrough), --color-text |
| Star + reviews | 16px star + "4.99" + dot + "337 reviews", 14pt | --color-text, --color-text-secondary |
| Date picker area | CHECK-IN / CHECKOUT / GUESTS labels 10pt Semibold #222, values 14pt Regular #5E5E5E, border #717171, 12px top-left radius | --color-text, --color-text-secondary, --color-border-strong |
| Reserve button | Full width, gradient bg (radial #D33753→#D03660→#C72D65), white text 16pt, 8px radius | --color-primary gradient, --color-bg (text), --radius-md |
| "You won't be charged yet" | 14pt Regular, #5E5E5E, centered | --color-text-secondary |
| Price breakdown rows | Label 16pt Regular underlined #222, value 16pt Regular #222 | --color-text |
| Discount row | "Long stay discount" underlined, value "-$300" 16pt #008A05 | --color-success |
| Divider line | 1px horizontal, #DDDDDD | --color-border |
| Total row | "Total before taxes" 16pt Semibold #222, "$2,400" 16pt Regular #222 | --color-text |

### Discount Card (238:2461) — 324×429px
| Element | Figma Value | Token Mapping |
|---|---|---|
| Image area | 324×308px, #B0B0B0 bg, 12px radius | --color-neutral-06, --radius-lg |
| Superhost badge | White bg, 8px h-padding, 4px v-padding, 4px radius, "Superhost" 14pt Semibold #222 | --color-bg, --radius-sm, --color-text |
| Heart icon | 24×24px, top-right | Icon heart |
| Title | "Private room in San Francisco", 14pt Semibold, #222 | --color-text |
| Subtitle | "Private Room & Balcony-Connected...", 14pt Regular, #5E5E5E | --color-text-secondary |
| Bed info | "1 queen bed", 14pt Regular, #5E5E5E | --color-text-secondary |
| Dates | "Oct 23 - 28", 14pt Regular, #5E5E5E | --color-text-secondary |
| Original price | "$289" strikethrough, 14pt Semibold, #5E5E5E | --color-text-secondary, text-decoration: line-through |
| Current price | "$289 night", 14pt Semibold + Regular, #222 | --color-text |
| Total price | "· $120 total", 14pt Regular, #5E5E5E | --color-text-secondary |
| Star rating | 16px star + "4.91 (484)", 14pt Regular, #222 | --color-text |
| Ellipses | 49×6px carousel dots | Inline SVG |

### Reservation Confirmation Card (238:2420) — 477×509px
| Element | Figma Value | Token Mapping |
|---|---|---|
| Card bg | #FFFFFF, border #DDDDDD, 12px radius, drop shadow (0,6,16,0, rgba(0,0,0,0.12)) | --color-bg, --color-border, --radius-lg, Elevation 03 |
| Property thumbnail | 124×106px, #B0B0B0 bg, 12px radius | --color-neutral-06, --radius-lg |
| Property type | "Entire cabin", 12pt Regular, #717171 | --color-text-secondary |
| Property name | "Glacier Pines Cabin (New Hot Tub Installed!)", 14pt Regular, #222 | --color-text |
| Rating row | 16px star + "4.66 (110 reviews)" + dot + Superhost icon + "Superhost", 14pt | --color-text, --color-text-secondary |
| Divider | 1px horizontal, #DDDDDD | --color-border |
| Aircover badge | "Your booking is protected by" 14pt #5E5E5E + aircover logo SVG | --color-text-secondary |
| Divider | 1px horizontal | --color-border |
| "Price details" heading | 22pt Semibold, #222 | --color-text, 22px/590 |
| Price breakdown rows | Label 16pt Regular underlined #222, value 16pt Regular #222 | --color-text |
| Discount row | "Long stay discount" underlined, value "$2,500" (note: same as base, no green) | --color-text |
| Divider | 1px horizontal before total | --color-border |
| Total row | "Total (USD)" 16pt Semibold #222, "$2,400" 16pt Semibold #222 | --color-text |

### Map Card (238:2517) — 327×289px
| Element | Figma Value | Token Mapping |
|---|---|---|
| Image area | 327×289px (full card), #B0B0B0 bg, 12px radius | --color-neutral-06, --radius-lg |
| Drop shadow | 0,6,16,0 rgba(0,0,0,0.12) | Elevation 03 |
| Close button | 24×24px, top-left (16px), X icon in circle | Inline SVG |
| Heart icon | 24×24px, top-right (16px) | Icon heart |
| Ellipses | 49×6px carousel dots, centered at y=193 | Inline SVG |
| Info bar | White bg, bottom portion (y=211, h=78px), rounded bottom corners | --color-bg |
| Title | "Groveland, California", 14pt Semibold, #222 | --color-text |
| Price + dates | "$289 night · Apr 17-22", 14pt Semibold + Regular, #222/#5E5E5E | --color-text, --color-text-secondary |
| Star rating | 16px star + "4.91", 14pt Regular, #222, right-aligned | --color-text |

## 6. Color/Alpha/Design Token Mapping

| Element / State | Figma Original Value | Primitive | Semantic / Role | CSS Value |
|---|---|---|---|---|
| Image placeholder bg | #B0B0B0 | neutral-06 | --color-neutral-06 | var(--color-neutral-06) |
| Primary text | #222222 | shade-02 | --color-text | var(--color-text) |
| Secondary text | #5E5E5E | neutral-08 | --color-text-secondary | var(--color-text-secondary) |
| Muted text | #717171 | neutral-07 | --color-text-secondary | var(--color-text-secondary) |
| Card border | #DDDDDD | neutral-03 | --color-border | var(--color-border) |
| Date picker border | #717171 | neutral-07 | --color-border-strong | var(--color-border-strong) |
| Card bg (Reservation/Confirmation) | #FFFFFF | shade-01 | --color-bg | var(--color-bg) |
| Badge bg | #FFFFFF | shade-01 | --color-bg | var(--color-bg) |
| Heart icon | white stroke (on image) | shade-01 | --color-bg | var(--color-bg) |
| Discount/success text | #008A05 | discounts | --color-success | var(--color-success) |
| Reserve button gradient | radial #D33753→#D03660→#C72D65 | primary-02 family | --color-primary | var(--color-primary) |
| Card radius | 12px | — | --radius-lg | var(--radius-lg) |
| Badge radius | 4px | — | --radius-sm | var(--radius-sm) |
| Button radius | 8px | — | --radius-md | var(--radius-md) |
| Drop shadow (Reservation/Confirmation/Map) | 0 6px 16px rgba(0,0,0,0.12) | — | Elevation 03 | var(--shadow-md) approx |

## 7. Original Icon/Asset

| Asset / Figma Node | Original File/Vector Path or Hash | Size/Color/Stroke/Rotation | States/Combinations Where Present | States/Combinations Where Absent | Confirmed |
|---|---|---|---|---|---|
| Heart icon | f68c3df52dc504b479625514aee4ee6773879446.svg | 24×24px, white stroke | Default, Discount, Reservation Confirmation, Map | Sleep, Reservation | confirmed |
| Star icon | 962426c60ef26d3a0050f76ef60ea8600ce77668.svg | 16×16px, #222 | Default, Discount, Reservation, Reservation Confirmation, Map | Sleep | confirmed |
| Ellipses (carousel dots) | bee15707a33baeb59ed668c3828c0fbd19361b39.svg | 49×6px, white dots | Default, Discount, Map | Sleep, Reservation, Reservation Confirmation | confirmed |
| Close button (Map) | fd9e4b421a500f73acd129aa587bcd4406582f21.svg | 24×24px, X in circle | Map | All others | confirmed |
| Superhost icon | 77042ce24ffec8526c1509f128ef91d5c0b950a1.svg | 14×14px | Reservation Confirmation | All others | confirmed |
| Reserve button gradient | Inline SVG radial gradient | #D33753→#D03660→#C72D65 | Reservation | All others | confirmed |
| Divider lines | Various SVG line assets | 1px, #DDDDDD or #717171 | Reservation, Reservation Confirmation | Default, Sleep, Discount, Map | confirmed |

## 8. Public API and Actual Functionality

| Prop / Event | Basis | Default/Allowed Values | Actual Behavior / Result | Keyboard/Disabled Handling | User Confirmed |
|---|---|---|---|---|---|
| variant | Figma card types | "default" \| "sleep" \| "reservation" \| "discount" \| "confirmation" \| "map" | Changes layout, content, and styling | — | AI interpretation |
| title | Text content | string | Card title (location, room name, property name) | — | AI interpretation |
| subtitle | Text content | string | Card subtitle (description, bed info) | — | AI interpretation |
| dates | Text content | string | Date range text | — | AI interpretation |
| price | Text content | string | Current price | — | AI interpretation |
| originalPrice | Text content | string | Original price (strikethrough) | — | AI interpretation |
| totalPrice | Text content | string | Total price text | — | AI interpretation |
| rating | Number | number | Star rating value | — | AI interpretation |
| reviewCount | Number | number | Review count | — | AI interpretation |
| favorited | Boolean | boolean (default false) | Heart icon fill state | — | AI interpretation |
| superhost | Boolean | boolean (default false) | Superhost badge/icon | — | AI interpretation |
| imageSrc | Image source | string | Property image URL (placeholder if absent) | — | AI interpretation |
| onClick | Native | function | Fires on card click | — | AI interpretation |
| onClose | Native | function | Fires on close button click (Map variant) | — | AI interpretation |
| priceBreakdown | Array | {label, value, discount?}[] | Price breakdown rows (Reservation/Confirmation) | — | AI interpretation |
| totalLabel | Text content | string | "Total before taxes" / "Total (USD)" | — | AI interpretation |
| checkIn / checkOut / guests | Text content | string | Date picker values (Reservation) | — | AI interpretation |
| onReserve | Native | function | Fires on Reserve button click (Reservation) | — | AI interpretation |

## 9. Q&A and User Decisions

| Question ID | Unresolved Item and Basis | Choices / Impact | User Answer | Resolution Status |
|---|---|---|---|---|
| Q-01 | Which card types to build | All 6 / Listing only / Booking only / Default+Reservation | All 6 types (chosen in chat) | resolved |

## 10. Verification Plan

| Check Target | Expected Result from Source | Check Method | Completion Evidence |
|---|---|---|---|
| Default card layout | Image, heart, title, subtitle, dates, price, star rating, ellipses at correct positions | Storybook visual + computed style | |
| Sleep card layout | Image, title "Bedroom 2", subtitle "2 single beds" | Storybook visual | |
| Reservation card layout | Price display, star+reviews, date picker, Reserve button, price breakdown, total | Storybook visual + computed style | |
| Discount card layout | Superhost badge, image, heart, title, subtitle, bed, dates, strikethrough price, current price, total, star+count, ellipses | Storybook visual | |
| Confirmation card layout | Thumbnail, property info, rating+superhost, aircover, price details, total | Storybook visual | |
| Map card layout | Full image, close button, heart, ellipses, white info bar at bottom | Storybook visual | |
| Icon presence | Heart, star, ellipses, close, superhost icons render correctly | DOM check + screenshot | |
| Click functionality | onClick fires on card click | Storybook play with fn() | |
| Reserve button | onReserve fires | Storybook play with fn() | |
| Close button (Map) | onClose fires | Storybook play with fn() | |
| Token compliance | No primitive color/spacing literals in CSS | pnpm ds:guard | |
| Typecheck | No TS errors | pnpm typecheck | |

Required commands: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User modifications/decisions on plan content: User chose "All 6 types" in chat
- Approved revision: pending
- Remaining conditions before implementation: User approval of revision 2
