<!-- @ds-generated d5f9c6c33bed6d8f — `pnpm ds:gen` 이 만든 파일입니다.
   Made from the real public exports, starter baseline and student review versions
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. -->
# Parts catalog

Schema: 1; Inventory: b42a2faf9b9566c3253647a0cac9444abd49887a200b9559d5fae607f7a5d311; Tokens: 06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed

Look up parts: pnpm ds:catalog [part names...]. The command only reads the current code, starter baseline and student review records and works out the latest state.
An unchanged starter part can use its full public API and shipped states. A changed part is blocked until the student checks it with pnpm ds:review <Name>; that approval is valid only for the recorded props/states. If only token values change after a student review, behavior approval still counts and visuals become needs_review. Do not use failed, unreadable or stale parts.
Native attributes show what the type allows. They are not permission to override a part's look on a page. Auto check results are not_run in this version.
A default of unknown does not mean there is no value. Notes from the code do not replace usage examples or an accessibility review.
Starter baseline: scripts/starter-catalog-baseline.json. Release maintainers update it with pnpm ds:starter-baseline. Student review records: .ds/catalog-review.json (the generator only reads them).

## Accordion

Role: A stack of titled sections that open and close.
Import: `import { Accordion } from "@/components/Accordion"`
Source: `src/components/Accordion/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Accordion in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: AccordionSize`; default: `"md"`; Figma: Size
- `align?: AccordionAlign`; default: `"end"`; Figma: Align — whether the expand marker goes before or after the title.
- `disabled?: boolean`; default: `false`; Figma: Disabled — turns off the whole accordion. To turn off just one item, use item.disabled.
- `items?: AccordionItem[]`; default: `[]`
- `single?: boolean`; default: `false`; Whether only one item can be open at a time. By default, several can be open at once.
- `defaultOpen?: string[]`; default: `[]`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type AccordionAlign = "start" | "end";
export interface AccordionItem { id: string; title: string; content: ReactNode; disabled?: boolean; }
export type AccordionSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A stack of titled sections that open and close.
> 
> Follows the WAI-ARIA accordion pattern. Each title is a **button**, so Enter and Space just work;
> only moving between titles is added on top (↑↓ Home End).
> `aria-expanded` and `aria-controls` tie each title to its panel.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"c6c4a9c22ceb8dde8188405933406f58ae6ede9df48e5365a56f5351a6bc29d2","cssHash":"e5c96b95941b5e9e61d46e150e41eee69f01a24df4c0791aa0512144ae875689","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## Badge

Role: (no role written)
Import: `import { Badge } from "@/components/Badge"`
Source: `src/components/Badge/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Badge in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `tone?: BadgeTone`; default: `"neutral"`; Figma: Tone
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type BadgeTone = "neutral" | "info" | "success" | "warning" | "danger";
````

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"23792806a82aa3b22b812c5fd8e64e653b3f50cb46153a70fabda2c3aaa67aca","cssHash":"0a37288200cbb51f69f1b15709d6a9dd9c010208494a2c701c87f682786837e4","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## Breadcrumb

Role: A trail of links showing where the current page sits in the site.
Import: `import { Breadcrumb } from "@/components/Breadcrumb"`
Source: `src/components/Breadcrumb/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Breadcrumb in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: BreadcrumbSize`; default: `"md"`; Figma: Size
- `noTrailingSlash?: boolean`; default: `false`; Figma: NoTrailingSlash
- `items?: BreadcrumbItem[]`; default: `[]`
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface BreadcrumbItem { label: string; href?: string; onSelect?: () => void; }
export type BreadcrumbSize = "sm" | "md";
````

Notes written in the code (not proof of review):
> A trail of links showing where the current page sits in the site.
> 
> The last item is the **current page**, so it is not a link — it gets `aria-current="page"` and
> stays as plain text. A link that leads to the page you are already on confuses people.
> The separators are `aria-hidden`, so screen readers don't read out "slash".

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"3e032bc3044e129932acc9c5af863fffafb0436317f0e952f0ff70c8b7f0e4e6","cssHash":"2b0963be8538847af24477ff79379f4b3b7f7a7874e58eb8d864ad806017b09d","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Button

Role: A button that runs the main action. Use only one Primary button per screen.
Import: `import { Button } from "@/components/Button"`
Source: `src/components/Button/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope
Behavior/structure/API: approved_scope; Visual: approved_scope

### Public props (! = required, ? = optional)
- `variant?: ButtonVariant`; default: `"primary"`; Figma: Type
- `size?: ButtonSize`; default: `"l"`; Figma: Size
- `icon?: IconName`; default: `unknown`; Figma: Icon=On/Off — icon name from Icon component
- `loading?: boolean`; default: `false`; Loading state — shows spinner, disables button
- `children?: ReactNode`; default: `unknown`

Native attributes: `ButtonHTMLAttributes<HTMLButtonElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.
Native defaults: `{"type":"\"button\""}`

Types:
````ts
export type ButtonSize = "l" | "s";
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "text";
export type IconName = "add" | "close" | "search" | "chevron-right" | "chevron-left" | "star" | "heart" | "share" | "menu";
````

Review scope: `[{"props":{"variant":"primary","size":"l","loading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"secondary","size":"l","loading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"tertiary","size":"l","loading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"text","size":"s","loading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"primary","size":"l","icon":"chevron-right","loading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"primary","size":"l","loading":true,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"primary","size":"l","loading":false,"disabled":true,"type":"button"},"states":["default","disabled"]},{"props":{"variant":"primary","size":"s","loading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"secondary","size":"s","loading":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"tertiary","size":"s","loading":false,"type":"button"},"states":["default","hover","active","focus"]}]`
Review evidence: `{"reviewer":"Shum Ka Yuen","evidenceId":"Storybook: Primary, Secondary, Tertiary, TextVariant, WithIcon, Loading, DisabledState, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true, disabled:true; ","reviewedAt":"2026-12-11T07:16:08.510Z","source":{"kind":"figma","ref":"https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=238-2188&m=dev"}}`
Versions: `{"codeHash":"7917bb30ed4fcd42ade01a78ed59fb0deda84324c7df82bfa08e1f87e1359f05","cssHash":"3b13c5820aea21ec3777cfb8766ee69818af6b037e046b957d76da504e507e22","dependencyHash":"f00da4792466ff3e16f1bc709a6404036b7f5b6e8a86b1117f03bc4128e0a81a","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/components/Icon/Icon.css`, `src/components/Icon/Icon.tsx`, `src/components/Icon/Icon.tsx`

## Card

Role: A surface that groups related content.
Import: `import { Card } from "@/components/Card"`
Source: `src/components/Card/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `variant?: CardVariant`; default: `"default"`
- `title?: string`; default: `unknown`
- `subtitle?: string`; default: `unknown`
- `dates?: string`; default: `unknown`
- `price?: string`; default: `unknown`
- `originalPrice?: string`; default: `unknown`
- `totalPrice?: string`; default: `unknown`
- `rating?: number`; default: `unknown`
- `reviewCount?: number`; default: `unknown`
- `favorited?: boolean`; default: `false`
- `superhost?: boolean`; default: `false`
- `imageSrc?: string`; default: `unknown`
- `priceBreakdown?: PriceBreakdownItem[]`; default: `unknown`
- `totalLabel?: string`; default: `unknown`
- `checkIn?: string`; default: `unknown`
- `checkOut?: string`; default: `unknown`
- `guests?: string`; default: `unknown`
- `propertyType?: string`; default: `unknown`
- `propertyName?: string`; default: `unknown`
- `aircoverText?: string`; default: `unknown`
- `imageCount?: number`; default: `unknown`
- `children?: ReactNode`; default: `unknown`
- `href?: string`; default: `unknown`
- `onReserve?: () => void`; default: `unknown`; event
- `onClose?: () => void`; default: `unknown`; event
- `onFavorite?: () => void`; default: `unknown`; event
- `onCardClick?: () => void`; default: `unknown`; event

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type CardVariant = "default" | "sleep" | "reservation" | "confirmation" | "map";
export interface PriceBreakdownItem { label: string; value: string; discount?: boolean; }
````

Review scope: `[{"props":{"variant":"default","favorited":false,"superhost":false},"states":["default","hover","focus"]},{"props":{"variant":"default","favorited":false,"superhost":true},"states":["default","hover","focus"]},{"props":{"variant":"sleep","favorited":false,"superhost":false},"states":["default","hover","focus"]},{"props":{"variant":"reservation","favorited":false,"superhost":false},"states":["default","hover","focus"]},{"props":{"variant":"confirmation","favorited":false,"superhost":true},"states":["default","hover","focus"]},{"props":{"variant":"map","favorited":false,"superhost":false},"states":["default","hover","focus"]}]`
Review evidence: `{"reviewer":"Shum Ka Yuen","evidenceId":"Storybook: Default, DefaultWithDiscount, DefaultSingleImage, DefaultClickable, Sleep, SleepClickable, Reservation, Confirmation, Map, MapSingleImage, MapClickable; appearance:true, pointer:true, keyboard:true; ","reviewedAt":"2026-12-11T05:45:39.383Z","source":{"kind":"figma","ref":"https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=232-1780&m=dev"}}`
Versions: `{"codeHash":"9a8e115333b1182a66e43b03104d9d1a9d11c0c238f6e3697fd06aa02a34e410","cssHash":"82029eb8ae9949b4410aa8331653d22df4bf7656f9ac7fdc105ce718f233a874","dependencyHash":"a8690df98952284785ca24226f51be4418f02e3aa4bae3383aac1f3d5f15932f","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/components/Icon/Icon.css`, `src/components/Icon/Icon.tsx`

## Checkbox

Role: A checkbox for turning one option on or off.
Import: `import { Checkbox } from "@/components/Checkbox"`
Source: `src/components/Checkbox/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Checkbox in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `indeterminate?: boolean`; default: `false`; Figma: Indeterminate
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`; The text shown next to the box. If it is not given, children is used instead.
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<InputHTMLAttributes<HTMLInputElement>, "type">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Notes written in the code (not proof of review):
> A checkbox for turning one option on or off.
> 
> Uses the native `input[type=checkbox]` — the browser takes care of the keyboard (Space), form submission and what screen readers announce.
> The ref points to the input (so a form library's register attaches to it directly).
> `indeterminate` is a DOM property, not an HTML attribute, so it is set in an effect.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"32f755f2973680bbd1fdde69c32ce357b1f617ff221a963312221c299fda1936","cssHash":"f7deaba28bc662bc3c36203e2aff3313b42890337b157d45803c66d69ddc2bf9","dependencyHash":"d28f3440f310183a819dc02ba031561c15cf17c21b06138662b5b7e16f187b0b","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/refs.ts`

## Chips

Role: (no role written)
Import: `import { Chips } from "@/components/Chips"`
Source: `src/components/Chips/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope
Behavior/structure/API: approved_scope; Visual: approved_scope

### Public props (! = required, ? = optional)
- `variant?: ChipsVariant`; default: `"default"`; Visual variant: "default" for filter chips, "map" for price chips
- `selected?: boolean`; default: `unknown`; Selected state — toggles selected styling (controlled when set; self-toggles on click when omitted)
- `favorited?: boolean`; default: `false`; Favorited state — shows heart icon on Map Chips
- `children?: ReactNode`; default: `unknown`

Native attributes: `ButtonHTMLAttributes<HTMLButtonElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.
Native defaults: `{"type":"\"button\""}`

Types:
````ts
export type ChipsVariant = "default" | "map";
````

Review scope: `[{"props":{"variant":"default","favorited":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"map","favorited":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"default","selected":true,"favorited":false,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"map","favorited":true,"type":"button"},"states":["default","hover","active","focus"]},{"props":{"variant":"default","favorited":false,"disabled":true,"type":"button"},"states":["default","disabled"]}]`
Review evidence: `{"reviewer":"Shum Ka Yuen","evidenceId":"Storybook: Default, Map, Selected, Favorited, DisabledState, Matrix, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true, disabled:true; ","reviewedAt":"2026-12-11T09:59:41.945Z","source":{"kind":"figma","ref":"https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=234-2569&m=dev"}}`
Versions: `{"codeHash":"caeffdc794d7ef01ec8cde85d8005a0824d10920f7d74b1cb247bbc79288e1bc","cssHash":"e8dd15dc4e213c4829381f3a269523c94577cd749f6aeeaab67c41b5f037a973","dependencyHash":"a8690df98952284785ca24226f51be4418f02e3aa4bae3383aac1f3d5f15932f","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/components/Icon/Icon.css`, `src/components/Icon/Icon.tsx`

## CodeSnippet

Role: A piece of code to show and copy.
Import: `import { CodeSnippet } from "@/components/CodeSnippet"`
Source: `src/components/CodeSnippet/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review CodeSnippet in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `type?: CodeSnippetType`; default: `"single"`; Figma: Type
- `wrapText?: boolean`; default: `false`; Figma: WrapText
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `code?: string`; default: `""`
- `collapsedLines?: number`; default: `15`; How many lines to show when a multi snippet is collapsed.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type CodeSnippetType = "single" | "multi" | "inline";
````

Notes written in the code (not proof of review):
> A piece of code to show and copy.
> 
> A successful copy is announced **in words** — if only the icon changes, screen reader users can't tell whether it was copied.
> The result is written into an `aria-live="polite"` region.
> `inline` renders only `code`, with no button.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"643bae3a37757eaa6937d05e6330a29735db93d7fbf9ddc911b4da94ee809106","cssHash":"b047eeb58d7fd729b299cd09a2a3a4a233ee0c2b07488308c51d1c9555c38c70","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## ComboBox

Role: Combo box — a choice you narrow down by typing.
Import: `import { ComboBox } from "@/components/ComboBox"`
Source: `src/components/ComboBox/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review ComboBox in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: ComboBoxSize`; default: `"md"`; Figma: Size
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `items?: ComboBoxOption[]`; default: `[]`
- `value?: string`; default: `unknown`
- `defaultValue?: string`; default: `unknown`
- `placeholder?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `onValueChange?: (value: string) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface ComboBoxOption { value: string; label: string; disabled?: boolean; }
export type ComboBoxSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> Combo box — a choice you narrow down by typing.
> 
> How it differs from Dropdown: the trigger is a **text input**, so you narrow the list by typing.
> `aria-autocomplete="list"` tells screen readers that "typing narrows the list".
> The number of results is read out through `aria-live` — seeing the list shrink must not be the only way to notice it.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"5070dc7acadd2b6a46d5b3572169272655626282d1aa7d3c9377b8a3efd810a8","cssHash":"84560471f12dce2da4fc80c1ab675cf9f59e26a9151a70038a84c97772dba238","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## ContainedList

Role: A list with a title.
Import: `import { ContainedList } from "@/components/ContainedList"`
Source: `src/components/ContainedList/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review ContainedList in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: ContainedListSize`; default: `"md"`; Figma: Size
- `variant?: ContainedListVariant`; default: `"on-page"`; Figma: Variant
- `title?: string`; default: `unknown`
- `items?: ContainedListEntry[]`; default: `[]`
- `action?: ReactNode`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface ContainedListEntry { id: string; label: string; meta?: string; onSelect?: () => void; disabled?: boolean; }
export type ContainedListSize = "sm" | "md" | "lg";
export type ContainedListVariant = "on-page" | "disclosed";
````

Notes written in the code (not proof of review):
> A list with a title.
> 
> The title and the list are tied together with `aria-labelledby`, so screen readers first say "what this is a list of".
> If items can be clicked, use a `button` — an `li` with only onClick can't be pressed with the keyboard.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"2177f3cb66b1c0f8d46bc54aa36a68238bf1b75637b5f952feaca001852424c5","cssHash":"d9fc49c4cbada1df460e528b32cb77400e5341529bd4bbafba0fa58602d2347b","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## ContentSwitcher

Role: A row of options that switches the content shown in one place.
Import: `import { ContentSwitcher } from "@/components/ContentSwitcher"`
Source: `src/components/ContentSwitcher/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review ContentSwitcher in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: ContentSwitcherSize`; default: `"md"`; Figma: Size
- `items?: ContentSwitcherOption[]`; default: `[]`
- `value?: string`; default: `unknown`
- `defaultValue?: string`; default: `unknown`
- `onValueChange?: (id: string) => void`; default: `unknown`; event
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface ContentSwitcherOption { id: string; label: string; disabled?: boolean; }
export type ContentSwitcherSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A row of options that switches the content shown in one place.
> 
> Unlike Tabs, it does not hold the panels itself — it is a **selection tool** that changes what is shown in the same spot.
> That is why `role="radiogroup"` is the right fit. With tablist, screen readers would go looking for panels.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"90cbd876264796aa52d60fdd3472a8f0b713459ab150c384e254b40e89acfff5","cssHash":"af2f361d71149a8cce3c381ae42e4571194ce4aa550682d094522398793a775c","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## DatePicker

Role: A date input with a pop-up calendar.
Import: `import { DatePicker } from "@/components/DatePicker"`
Source: `src/components/DatePicker/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review DatePicker in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `type?: DatePickerType`; default: `"single"`; Figma: Type
- `size?: DatePickerSize`; default: `"md"`; Figma: Size
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `value?: string`; default: `unknown`; YYYY-MM-DD. For range, "start/end".
- `defaultValue?: string`; default: `unknown`
- `onValueChange?: (value: string) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type DatePickerSize = "sm" | "md" | "lg";
export type DatePickerType = "single" | "range";
````

Notes written in the code (not proof of review):
> A date input with a pop-up calendar.
> 
> **The text input is always there too.** With only a calendar, entering "1987-03-02" would mean
> pressing the previous-month button hundreds of times. The calendar is a helper.
> 
> The calendar is a `role="grid"` and the keyboard is essential.
>   ←→↑↓ one day / one week  ·  PageUp/Down one month  ·  Home/End start/end of the week  ·  Esc close
> Today is marked with `aria-current="date"`, and the chosen day with `aria-selected`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"5aec0f137da5c162995bb81d6285479b80aba4964d55cca896025b97bee841fc","cssHash":"ec5614ed566fd36a95df8506a29ba747ad072df296b81e8a4e2ccccf193fb40f","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Dropdown

Role: A custom-built dropdown for picking one option.
Import: `import { Dropdown } from "@/components/Dropdown"`
Source: `src/components/Dropdown/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Dropdown in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `type?: DropdownType`; default: `"default"`; Figma: Type
- `size?: DropdownSize`; default: `"md"`; Figma: Size
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `items?: DropdownOption[]`; default: `[]`
- `value?: string`; default: `unknown`
- `defaultValue?: string`; default: `unknown`
- `placeholder?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `onValueChange?: (value: string) => void`; default: `unknown`; event; Not named onSelect, because onSelect is already a native DOM event and can't be used.
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface DropdownOption { value: string; label: string; disabled?: boolean; }
export type DropdownSize = "sm" | "md" | "lg";
export type DropdownType = "default" | "inline";
````

Notes written in the code (not proof of review):
> A custom-built dropdown for picking one option.
> 
> Follows the WAI-ARIA combobox + listbox pattern. If a native `select` can do the job, use `Select` —
> the native one works much better on mobile. Use this one only when the options need formatting.
> 
> Focus stays on the trigger, and `aria-activedescendant` points to the active option.
> If focus moved to each option, screen readers would announce it as if you had left the list.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"2aa3213563c2c626f50a23d0869ef4c4d08a14e7bc84bdae406da623c61e1e70","cssHash":"02a67f3d2fa085685d21510a8cd90adb7403fc83d33d42cd1a8605b4fdaba629","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## FileUploader

Role: A control for choosing and uploading files.
Import: `import { FileUploader } from "@/components/FileUploader"`
Source: `src/components/FileUploader/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review FileUploader in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: FileUploaderSize`; default: `"md"`; Figma: Size
- `variant?: FileUploaderVariant`; default: `"button"`; Figma: Variant
- `multiple?: boolean`; default: `false`; Figma: Multiple
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `accept?: string`; default: `unknown`
- `files?: UploadedFile[]`; default: `unknown`; The file list (controlled). If you pass it, you must update it yourself in onFilesAdd and onFileRemove.
- `defaultFiles?: UploadedFile[]`; default: `[]`; The starting file list (uncontrolled). Chosen files are added as "Done" and removed with ×.
- `onFilesAdd?: (files: File[]) => void`; default: `unknown`; event
- `onFileRemove?: (id: string) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type FileUploaderSize = "sm" | "md" | "lg";
export type FileUploaderVariant = "button" | "dropArea";
export interface UploadedFile { id: string; name: string; size?: number; status?: "uploading" | "done" | "error"; message?: string; }
````

Notes written in the code (not proof of review):
> A control for choosing and uploading files.
> 
> **A drop area on its own is not enough.** Dragging only works with a mouse, so keyboard users could not add files.
> That is why the dropArea variant also has a real `label`+`input[type=file]` button inside it.
> Progress and failure are read out through `aria-live` — a color change in the list alone does not get the message across.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"7aecbd308c206aab0f82d4eed0e65c9e699bdcad170daa6ea7f7abfe2f8f0ced","cssHash":"7cac4b5c4bab50e768446ccd277a1416dd79e231f58ab155b24582d47efcab0b","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Icon

Role: A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link.
Import: `import { Icon } from "@/components/Icon"`
Source: `src/components/Icon/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `name!: IconName`; default: `unknown`; One name from a fixed list of icons whose source has been checked.
- `size?: IconSize`; default: `"md"`; Size when the icon is shown on its own. Inside an IconButton, it follows the parent slot's size.
- `tone?: IconTone`; default: `"inherit"`; With inherit, the icon follows the parent's semantic color.
- `decorative?: boolean`; default: `true`; Decorative icons are hidden from screen readers; meaningful mode (false) requires a label.
- `label?: string`; default: `unknown`; The accessible name in meaningful mode. Do not provide it in decorative mode.

Types:
````ts
export type IconName = "add" | "close" | "search" | "chevron-right" | "chevron-left" | "star" | "heart" | "share" | "menu";
export type IconSize = "sm" | "md" | "lg";
export type IconTone = "inherit" | "default" | "secondary";
````

Notes written in the code (not proof of review):
> A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link.

Review scope: `[{"props":{"name":"add","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-right","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-left","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"star","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"heart","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"share","size":"md","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"add","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"close","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"search","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-right","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-right","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-right","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-right","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-right","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-right","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-right","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-right","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-right","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-right","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-right","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-right","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-right","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-right","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-right","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-right","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-right","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-left","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-left","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-left","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-left","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-left","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-left","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-left","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-left","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-left","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-left","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-left","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-left","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-left","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-left","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-left","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"chevron-left","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"chevron-left","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"star","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"star","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"star","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"star","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"star","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"star","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"star","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"star","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"star","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"star","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"star","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"star","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"star","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"star","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"star","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"star","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"star","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"heart","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"heart","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"heart","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"heart","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"heart","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"heart","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"heart","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"heart","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"heart","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"heart","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"heart","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"heart","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"heart","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"heart","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"heart","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"heart","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"heart","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"share","size":"sm","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"share","size":"sm","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"share","size":"sm","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"share","size":"sm","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"share","size":"sm","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"share","size":"sm","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"share","size":"md","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"share","size":"md","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"share","size":"md","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"share","size":"md","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"share","size":"md","tone":"secondary","decorative":false},"states":["default","static"]},{"props":{"name":"share","size":"lg","tone":"inherit","decorative":true},"states":["default","static"]},{"props":{"name":"share","size":"lg","tone":"inherit","decorative":false},"states":["default","static"]},{"props":{"name":"share","size":"lg","tone":"default","decorative":true},"states":["default","static"]},{"props":{"name":"share","size":"lg","tone":"default","decorative":false},"states":["default","static"]},{"props":{"name":"share","size":"lg","tone":"secondary","decorative":true},"states":["default","static"]},{"props":{"name":"share","size":"lg","tone":"secondary","decorative":false},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Shum Ka Yuen","evidenceId":"Storybook: Default, Close, Search, Assets, Assets, Assets, Assets, Assets, Assets, Assets, Assets, Sizes, Sizes, Sizes, Tones, Tones, Tones, Meaningful, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, InputContract, WithIconButton, WithIconButton; appearance:true; ","reviewedAt":"2026-12-11T05:46:30.981Z","source":{"kind":"spec","ref":"docs/plans/components/Icon.md#revision-2"}}`
Versions: `{"codeHash":"fdff6b57e0d30452144822b0d9b0b0c3d4ae6e7a7aa85b1254550cafa915755a","cssHash":"90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## IconButton

Role: A button that shows only an icon. It is square, and `label` is its accessible name.
Import: `import { IconButton } from "@/components/IconButton"`
Source: `src/components/IconButton/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review IconButton in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `variant?: IconButtonVariant`; default: `"primary"`; Figma: Variant
- `size?: IconButtonSize`; default: `"md"`; Figma: Size
- `icon?: ReactNode`; default: `unknown`; Figma: Icon — if not given, `children` is used as the icon.
- `label!: string`; default: `unknown`; What the button does. The button has no visible text, so this becomes its accessible name (aria-label) and its tooltip (title). If you leave it out, a screen reader only says "button".
- `children?: ReactNode`; default: `unknown`

Native attributes: `ButtonHTMLAttributes<HTMLButtonElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.
Native defaults: `{"type":"\"button\""}`

Types:
````ts
export type IconButtonSize = "sm" | "md" | "lg";
export type IconButtonVariant = "primary" | "secondary" | "ghost" | "danger";
````

Notes written in the code (not proof of review):
> A button that shows only an icon. It is square, and `label` is its accessible name.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"76bf2df2a38896f19f08fb17df6489aff828da8342041ca99261eccb3d613f8f","cssHash":"a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## InlineLoading

Role: A small progress indicator that sits next to a button or form. It shows the status with both an icon shape (spinner, check mark, exclamation mark) and text — never by color alone.
Import: `import { InlineLoading } from "@/components/InlineLoading"`
Source: `src/components/InlineLoading/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review InlineLoading in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `status?: InlineLoadingStatus`; default: `"active"`; Figma: Status
- `description?: string`; default: `unknown`; Text shown next to the status. For example: "Saving", "Saved".
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type InlineLoadingStatus = "active" | "finished" | "error" | "inactive";
````

Notes written in the code (not proof of review):
> A small progress indicator that sits next to a button or form.
> It shows the status with both an icon shape (spinner, check mark, exclamation mark) and text — never by color alone.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"f8e2c527250696cdf38a7c1501ce075de42ec5aca60ebb585fac040a9a66e9ac","cssHash":"56fbdf93cc9ec238b090aaf67e3794769b41e231e669ad4f3f914332b951f1f3","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Link

Role: A text link. Use it only to go to another page — to run an action, use Button.
Import: `import { Link } from "@/components/Link"`
Source: `src/components/Link/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `variant?: LinkVariant`; default: `"default"`; Figma: Variant — `inline` is a link inside a sentence (always underlined).
- `size?: LinkSize`; default: `"md"`; Figma: Size
- `disabled?: boolean`; default: `false`; Figma: Disabled — removes `href` so the link does not go anywhere.
- `external?: boolean`; default: `false`; Figma: External — opens in a new window and tells screen readers that it does.
- `children?: ReactNode`; default: `unknown`

Native attributes: `AnchorHTMLAttributes<HTMLAnchorElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type LinkSize = "sm" | "md";
export type LinkVariant = "default" | "inline";
````

Notes written in the code (not proof of review):
> A text link. Use it only to go to another page — to run an action, use Button.
> 
> When disabled, it removes `href` and adds `aria-disabled`. `<a>` has no disabled attribute, so
> changing only the class would still take you to the page when clicked.

Review scope: `[{"props":{"variant":"default","size":"md","disabled":false,"external":false},"states":["default","hover","active","focus"]},{"props":{"variant":"inline","size":"md","disabled":false,"external":false},"states":["default","hover","active","focus"]},{"props":{"variant":"default","size":"md","disabled":true,"external":false},"states":["default","disabled"]},{"props":{"variant":"default","size":"md","disabled":false,"external":true},"states":["default","hover","active","focus"]},{"props":{"variant":"default","size":"sm","disabled":false,"external":false},"states":["default","hover","active","focus"]},{"props":{"variant":"inline","size":"sm","disabled":false,"external":false},"states":["default","hover","active","focus"]}]`
Review evidence: `{"reviewer":"Shum Ka Yuen","evidenceId":"Storybook: Default, Inline, Disabled, External, Matrix, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true, disabled:true; ","reviewedAt":"2026-12-11T05:47:36.621Z","source":{"kind":"spec","ref":"components.baseline.json#Link"}}`
Versions: `{"codeHash":"82396063aae9810eff777ea7145ac81bbf9e65ad1361f6643a1e27118a3cc162","cssHash":"b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Loading

Role: A loading indicator (spinner).
Import: `import { Loading } from "@/components/Loading"`
Source: `src/components/Loading/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Loading in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: LoadingSize`; default: `"md"`; Figma: Size
- `overlay?: boolean`; default: `false`; Figma: Overlay — covers the whole screen and shows the spinner in the middle.
- `label?: string`; default: `unknown`; Text read out by screen readers. It is not shown on screen.
- `children?: ReactNode`; default: `unknown`; Text shown below the spinner.

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type LoadingSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A loading indicator (spinner).
> 
> It has `role=status`, so screen readers read the label. The spinner is only decoration, so it is hidden from them.
> For users who have turned on reduced motion, the spinning stops (CSS).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"c57b284e771acafed492cebd92f5c2cabf14604c88696366ee349c37de162f0d","cssHash":"983697dab7b8aa98ebf1ecd035acacf80c899c4b3a9c15e9a194d18221a2a6ed","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Modal

Role: A dialog that opens on top of the page.
Import: `import { Modal } from "@/components/Modal"`
Source: `src/components/Modal/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Modal in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `variant?: ModalVariant`; default: `"default"`; Figma: Variant
- `size?: ModalSize`; default: `"md"`; Figma: Size
- `open?: boolean`; default: `unknown`; Figma: Open — controlled mode. If you pass it, the modal closes only when you set it to `false` in `onClose`.
- `defaultOpen?: boolean`; default: `false`; Whether it starts open, when the modal manages its own state (uncontrolled).
- `trigger?: ReactNode`; default: `unknown`; If given, draws a button with this text (or element) that opens the modal. Use it in uncontrolled mode.
- `title?: string`; default: `unknown`
- `onClose?: () => void`; default: `unknown`; event
- `footer?: ReactNode`; default: `unknown`
- `dismissOnOverlay?: boolean`; default: `true`; Whether clicking the background closes the modal. Set it to `false` if there is unsaved input.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type ModalSize = "sm" | "md" | "lg";
export type ModalVariant = "default" | "danger";
````

Notes written in the code (not proof of review):
> A dialog that opens on top of the page.
> 
> It always does three things — if any one is missing, keyboard users get stuck or lost.
>   1. Focus trap: Tab never moves outside the modal
>   2. Esc closes it
>   3. When it closes, **focus goes back to where it was before it opened**
> 
> It is attached to body with `createPortal`. This is the only way to keep it from being
> cut off by a parent's `overflow: hidden` or `transform`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"f183f772822ba50259e11f1b9b9e1f0ececf33f3fd44ac9acf897a95fb8e3f23","cssHash":"163f3645a1594ce790877aaa6ab7e58de946f499112b72148f06499f8799b15a","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## MultiSelect

Role: A dropdown for choosing several options.
Import: `import { MultiSelect } from "@/components/MultiSelect"`
Source: `src/components/MultiSelect/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review MultiSelect in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: MultiSelectSize`; default: `"md"`; Figma: Size
- `type?: MultiSelectType`; default: `"default"`; Figma: Type
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `items?: MultiSelectOption[]`; default: `[]`
- `value?: string[]`; default: `unknown`
- `defaultValue?: string[]`; default: `unknown`
- `placeholder?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `onValueChange?: (values: string[]) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface MultiSelectOption { value: string; label: string; disabled?: boolean; }
export type MultiSelectSize = "sm" | "md" | "lg";
export type MultiSelectType = "default" | "inline";
````

Notes written in the code (not proof of review):
> A dropdown for choosing several options.
> 
> The list has `aria-multiselectable="true"`, and each option's `aria-selected` tells whether it is chosen.
> The number of chosen options is read out with `aria-live` — a count badge alone can only be seen, not heard.
> The list **stays open** after you choose an option (because the point is to choose several).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"dba62738d6416338d414d63546759ce245e022e0ecdab5ce314cc87187a28e3e","cssHash":"21eb19ad6dbced5f9331e435c4440dbe87efc69518e18aa03f23baef85d4b879","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Navigation

Role: Airbnb-style navigation bar with 3 variants: - "main": full nav bar with logo, search bar, and right actions (1440×81) - "stays": small search bar pill — "Anywhere | Any week | Add guests" (352×48) - "stays-expanded": expanded search bar with labels — "Where | Check-in | Check-out | Who" (743×63)
Import: `import { Navigation } from "@/components/Navigation"`
Source: `src/components/Navigation/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope
Behavior/structure/API: approved_scope; Visual: approved_scope

### Public props (! = required, ? = optional)
- `variant?: NavigationVariant`; default: `"main"`; Which navigation variant to render
- `onSearch?: () => void`; default: `unknown`; event; Callback when search button is clicked
- `onLocationClick?: () => void`; default: `unknown`; event; Callback when "Anywhere" / "Where" is clicked
- `onDateClick?: () => void`; default: `unknown`; event; Callback when "Any week" / "Check-in" is clicked
- `onCheckOutClick?: () => void`; default: `unknown`; event; Callback when "Check-out" is clicked (expanded only)
- `onGuestsClick?: () => void`; default: `unknown`; event; Callback when "Add guests" / "Who" is clicked
- `onBecomeHostClick?: () => void`; default: `unknown`; event; Callback when "Become a Host" link is clicked (main only)
- `onLanguageClick?: () => void`; default: `unknown`; event; Callback when language/globe icon is clicked (main only)
- `onMenuClick?: () => void`; default: `unknown`; event; Callback when hamburger menu icon is clicked (main only)
- `onProfileClick?: () => void`; default: `unknown`; event; Callback when user avatar is clicked (main only)
- `logoHref?: string`; default: `unknown`; Optional URL for the top-left Airbnb logo link (renders as <a> when set)
- `logo?: ReactNode`; default: `unknown`; Airbnb logo element — uses my-assets/icons/Airbnb_Logo.svg
- `avatar?: ReactNode`; default: `unknown`; User avatar element — uses my-assets/icons/Avatar.svg

Native attributes: `HTMLAttributes<HTMLElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type NavigationVariant = "main" | "header" | "stays" | "stays-expanded";
````

Notes written in the code (not proof of review):
> Airbnb-style navigation bar with 3 variants:
> - "main": full nav bar with logo, search bar, and right actions (1440×81)
> - "stays": small search bar pill — "Anywhere | Any week | Add guests" (352×48)
> - "stays-expanded": expanded search bar with labels — "Where | Check-in | Check-out | Who" (743×63)

Review scope: `[{"props":{"variant":"main"},"states":["default","hover","active","focus"]},{"props":{"variant":"header"},"states":["default","hover","active","focus"]},{"props":{"variant":"stays"},"states":["default","hover","active","focus"]},{"props":{"variant":"stays-expanded"},"states":["default","hover","active","focus"]}]`
Review evidence: `{"reviewer":"Shum Ka Yuen","evidenceId":"Storybook: Main, Header, Stays, StaysExpanded; appearance:true, pointer:true, keyboard:true; ","reviewedAt":"2026-12-11T09:24:23.590Z","source":{"kind":"figma","ref":"https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Assignment-2?node-id=234-2096&m=dev"}}`
Versions: `{"codeHash":"d8bc4d4fd0f0d363622cde7f8ea7468f8cfad9a5a1635ea75596534cbb6b9cbc","cssHash":"3c7c6466db1597c5cf85df177c9d311b3a161dae5676cf2a38c3731047eb865e","dependencyHash":"e0ee18d884456a20457e3dca58f2df977c6c3783c6d3e2b08352c5ddc68007c2","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/assets/images.ts`, `src/components/Icon/Icon.css`, `src/components/Icon/Icon.tsx`

## Notification

Role: A notification message.
Import: `import { Notification } from "@/components/Notification"`
Source: `src/components/Notification/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Notification in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `tone?: NotificationTone`; default: `"info"`; Figma: Tone
- `variant?: NotificationVariant`; default: `"inline"`; Figma: Variant
- `dismissible?: boolean`; default: `false`; Figma: Dismissible
- `title?: string`; default: `unknown`
- `onDismiss?: () => void`; default: `unknown`; event; Called when the close button is clicked. Only matters when `dismissible` is on.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type NotificationTone = "info" | "success" | "warning" | "danger";
export type NotificationVariant = "inline" | "toast";
````

Notes written in the code (not proof of review):
> A notification message.
> 
> `danger` uses `role="alert"`, so the screen reader **interrupts** what it is saying to read it. The others use `role="status"`
> and are read after the screen reader finishes what it is saying — an informational message should not interrupt the user's work.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"4872558261a62b3dda0dc61ce608b1311c91475838d0d3f2d8b6fbcd0921729e","cssHash":"233165b0121b7565ac55180ff6f1b30207a97b75fd12d422f158ff9c34c480ff","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## NumberInput

Role: A field for entering a number.
Import: `import { NumberInput } from "@/components/NumberInput"`
Source: `src/components/NumberInput/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review NumberInput in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: NumberInputSize`; default: `"md"`; Figma: Size
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `hideSteppers?: boolean`; default: `false`; Figma: HideSteppers
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `value?: number`; default: `unknown`
- `defaultValue?: number`; default: `unknown`
- `min?: number`; default: `unknown`
- `max?: number`; default: `unknown`
- `step?: number`; default: `1`
- `onValueChange?: (value: number) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type NumberInputSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A field for entering a number.
> 
> It uses `input[type=number]` but adds its own up/down buttons — the browser's built-in spinner
> is too small to press easily and cannot be given an `aria-label`.
> The Up/Down arrow keys are handled here instead of by the browser, so the value stays within `min` and `max`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"dd2c746607c4e053ebb065fc23c1360b3ef4b293e5bd1c0e8dea0f4558e20de8","cssHash":"fbcb4dbaea41732febcc45537c5e4183ce0f28eeb9da556d1e310837fa2cdc66","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## OverflowMenu

Role: A "more actions" menu behind a three-dot button.
Import: `import { OverflowMenu } from "@/components/OverflowMenu"`
Source: `src/components/OverflowMenu/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review OverflowMenu in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: OverflowMenuSize`; default: `"md"`; Figma: Size
- `align?: OverflowMenuAlign`; default: `"end"`; Figma: Align
- `flipped?: boolean`; default: `false`; Figma: Flipped — opens upward.
- `items?: OverflowMenuEntry[]`; default: `[]`
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type OverflowMenuAlign = "start" | "end";
export interface OverflowMenuEntry { id: string; label: string; onSelect?: () => void; disabled?: boolean; danger?: boolean; }
export type OverflowMenuSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A "more actions" menu behind a three-dot button.
> 
> Inside `role="menu"` you move with the **arrow keys, not Tab** (the WAI-ARIA menu pattern).
> That is why items have tabIndex -1 and the code moves focus itself.
> The trigger has `aria-haspopup="menu"` so screen readers announce that it opens a menu.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"a931d1bac28ebb5acdc225159762bf351c0a4ec310eb2e91f3c4682c150b0456","cssHash":"3dc00f43723cc226c69d0cc73e4f4bfd46bef4c997932197f0bca96e3d4763a7","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Pagination

Role: Controls for moving between pages.
Import: `import { Pagination } from "@/components/Pagination"`
Source: `src/components/Pagination/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Pagination in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `variant?: PaginationVariant`; default: `"default"`; Figma: Variant
- `size?: PaginationSize`; default: `"md"`; Figma: Size
- `page?: number`; default: `unknown`; The current page, counting from 1 (controlled). If you pass it, you must update it yourself in `onPageChange`.
- `defaultPage?: number`; default: `1`; The page shown first (uncontrolled).
- `pageCount?: number`; default: `1`
- `onPageChange?: (page: number) => void`; default: `unknown`; event; Called with the new page number. (It is not named `onChange` because that is already a native DOM event.)
- `siblings?: number`; default: `1`; How many page numbers to show on each side of the current page.
- `label?: string`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type PaginationSize = "sm" | "md" | "lg";
export type PaginationVariant = "default" | "compact";
````

Notes written in the code (not proof of review):
> Controls for moving between pages.
> 
> `nav` + `aria-label` give the area a name, and the current page gets `aria-current="page"`.
> The ellipsis is an `aria-hidden` mark, not a button, so it is not in the Tab order.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"b80aa9930f386560e5ffb9c42347b64c8e5495b9eea486c613e6db287c07dff5","cssHash":"82c55c9353ce2d24c1d97bf63b7dca51c3a871f464a09bbf701ef971de2bfea7","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Popover

Role: A small pop-up panel that opens next to a button.
Import: `import { Popover } from "@/components/Popover"`
Source: `src/components/Popover/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Popover in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `align?: PopoverAlign`; default: `"bottom"`; Figma: Align
- `caret?: boolean`; default: `true`; Figma: Caret
- `open?: boolean`; default: `unknown`; Figma: Open — to control it yourself, use it together with `onOpenChange`.
- `defaultOpen?: boolean`; default: `false`
- `onOpenChange?: (open: boolean) => void`; default: `unknown`; event
- `trigger?: ReactNode`; default: `unknown`; What is shown on the button that opens the popover (text or an icon). It is already inside a button, so the keyboard can open it — don't pass another button.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type PopoverAlign = "top" | "bottom" | "left" | "right";
````

Notes written in the code (not proof of review):
> A small pop-up panel that opens next to a button.
> 
> It is different from Tooltip — **it can contain buttons and links.** So it opens on click, not on
> hover (if it opened on hover, it would close while you move the mouse, and you could not click inside).
> When it opens, focus moves to the first element inside; when it closes, focus goes back to the trigger.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"4ff598eca65062a713ad5c4f431ff5e056a4807a8c5ca67f0b26f7ddc4ea9f67","cssHash":"09eaf97bf3d7669864f61df00e7e5c2ee9c091b08ec47e60adf3fc635ae22646","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## ProgressBar

Role: A bar that shows how far a task has progressed.
Import: `import { ProgressBar } from "@/components/ProgressBar"`
Source: `src/components/ProgressBar/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review ProgressBar in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: ProgressBarSize`; default: `"md"`; Figma: Size
- `status?: ProgressBarStatus`; default: `"active"`; Figma: Status
- `indeterminate?: boolean`; default: `false`; Figma: Indeterminate — for a task whose end is unknown.
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `value?: number`; default: `0`
- `max?: number`; default: `100`
- `hideValue?: boolean`; default: `false`; Whether to hide the percentage shown next to the label.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type ProgressBarSize = "sm" | "md";
export type ProgressBarStatus = "active" | "finished" | "error";
````

Notes written in the code (not proof of review):
> A bar that shows how far a task has progressed.
> 
> `role="progressbar"` + `aria-valuenow/min/max`. **When indeterminate, valuenow must be left out** —
> if the value is unknown and you put 0, screen readers wrongly read "0%".
> Finished and failed are not shown by color alone; they are also written as text.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"c363d51b9facfb1cc7e2741e25ed69ec2ad4883561f4e4511ffb232695780180","cssHash":"7070bf09e46496d1b963470405fb45d9ca4cacf2586c4b55e537f9cda07d0a1a","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## ProgressIndicator

Role: A step-by-step progress tracker.
Import: `import { ProgressIndicator } from "@/components/ProgressIndicator"`
Source: `src/components/ProgressIndicator/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review ProgressIndicator in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `orientation?: ProgressIndicatorOrientation`; default: `"horizontal"`; Figma: Orientation
- `size?: ProgressIndicatorSize`; default: `"md"`; Figma: Size
- `steps?: ProgressStep[]`; default: `[]`
- `current?: number`; default: `0`; The current step, counting from 0.
- `interactive?: boolean`; default: `false`; Whether users can click a step to go to it. Turn it off if the flow cannot go back.
- `onStepChange?: (index: number) => void`; default: `unknown`; event
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type ProgressIndicatorOrientation = "horizontal" | "vertical";
export type ProgressIndicatorSize = "sm" | "md";
export interface ProgressStep { id: string; label: string; description?: string; error?: boolean; disabled?: boolean; }
````

Notes written in the code (not proof of review):
> A step-by-step progress tracker.
> 
> The current step gets `aria-current="step"`. Complete / current / upcoming are not told apart **by color alone**;
> a symbol (✓ · ! · number) is shown too — color-blind users also need to see how far they have come.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"a3543ab8c51d13c7d00c44f8f237809c5a489956e9644d602ba4b75ea6c5cc71","cssHash":"5d29ea5bb0ee9de5fff22fe41af2ebfc1cb1c89e20fe2c6030fa11afbf7dc9e2","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## RadioButton

Role: A radio button for choosing one option from a set.
Import: `import { RadioButton } from "@/components/RadioButton"`
Source: `src/components/RadioButton/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review RadioButton in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `orientation?: RadioButtonOrientation`; default: `"horizontal"`; Figma: Orientation — the layout direction when used as a group (`items`).
- `label?: string`; default: `unknown`; For a single radio button, the text next to it; for a group, the group's title (legend).
- `items?: RadioButtonOption[]`; default: `unknown`; If given, draws a group of radio buttons (radiogroup). A single radio button gives nothing to choose between, so you usually use this.
- `selected?: string`; default: `unknown`; The selected value of the group (controlled).
- `defaultSelected?: string`; default: `unknown`; The value selected at first in the group (uncontrolled).
- `onSelectedChange?: (value: string) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<InputHTMLAttributes<HTMLInputElement>, "type">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface RadioButtonOption { value: string; label: string; disabled?: boolean; }
export type RadioButtonOrientation = "horizontal" | "vertical";
````

Notes written in the code (not proof of review):
> A radio button for choosing one option from a set.
> 
> Without `items`, it draws one native `input[type=radio]` (group several by giving them the same name).
> With `items`, it draws a group with fieldset + legend — moving with the arrow keys is handled by
> the native radios that share the same name. ref points to the input for a single radio, or to the first input for a group.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"9adb7ce51877343589c73ed26550a9edb66269e19f6597b90c3db739bf05db3c","cssHash":"c90a941dc80141a4087e87014e83aff99869ce726e870b0f5cd5592cbdff3fec","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## ReviewCard

Role: (no role written)
Import: `import { ReviewCard } from "@/components/ReviewCard"`
Source: `src/components/ReviewCard/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope
Behavior/structure/API: approved_scope; Visual: approved_scope

### Public props (! = required, ? = optional)
- `name!: string`; default: `unknown`
- `variant?: ReviewCardVariant`; default: `"review"`
- `size?: ReviewCardSize`; default: `"wide"`
- `rating?: number`; default: `unknown`
- `text?: string`; default: `unknown`
- `ratings?: RatingItem[]`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface RatingItem { label: string; value: number; }
export type ReviewCardSize = "wide" | "compact";
export type ReviewCardVariant = "review" | "breakdown";
````

Review scope: `[{"props":{"variant":"review","size":"wide"},"states":["default","static"]},{"props":{"variant":"review","size":"compact"},"states":["default","static"]},{"props":{"variant":"breakdown","size":"compact"},"states":["default","static"]},{"props":{"variant":"breakdown","size":"wide"},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Shum Ka Yuen","evidenceId":"Storybook: Default, Wide, Compact, ZeroRating, Breakdown, BreakdownWide; appearance:true; ","reviewedAt":"2026-12-11T07:15:31.688Z","source":{"kind":"figma","ref":"https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Assignment-2?node-id=235-2442"}}`
Versions: `{"codeHash":"647c31b75a15e57adcaa3ed7d437f7c3971cea6ce74e49ac97033b7c419b0e6b","cssHash":"e9ae34179c4394be9d285da62e96691aee9c61fa9fccf3cc6e5515e2a9341f96","dependencyHash":"a8690df98952284785ca24226f51be4418f02e3aa4bae3383aac1f3d5f15932f","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/components/Icon/Icon.css`, `src/components/Icon/Icon.tsx`

## Search

Role: Search field.
Import: `import { Search } from "@/components/Search"`
Source: `src/components/Search/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Search in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: SearchSize`; default: `"md"`; Figma: Size
- `expandable?: boolean`; default: `false`; Figma: Expandable — while the field is empty, only the magnifying-glass button is shown.
- `label?: string`; default: `unknown`; Accessible name (what screen readers announce). It is not shown on screen (the placeholder does not count as a name).
- `onClear?: () => void`; default: `unknown`; event; Called when the field is emptied with the clear button or the Esc key. onChange is also called, with an empty value.
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type SearchSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> Search field.
> 
> `input[type=search]` + a magnifying-glass icon + a clear button. The outer wrapper is a `role=search` landmark.
> The clear button appears once there is a value, and Esc also clears it. The ref points to the input.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"a9e5d1e4c54a3632e5232b9d9f016ac1bb76487e3b03a0f1445486309ca00f78","cssHash":"5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77","dependencyHash":"0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`, `src/lib/refs.ts`

## Select

Role: Native select box. On mobile the phone's own picker opens, and the browser handles keyboard and screen-reader support. Use Dropdown only when the options need custom formatting. The ref points to the `<select>`.
Import: `import { Select } from "@/components/Select"`
Source: `src/components/Select/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Select in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: SelectSize`; default: `"md"`; Figma: Size
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `items?: SelectOption[]`; default: `unknown`; The choices. If omitted, the `<option>` elements in children are used as they are.
- `placeholder?: string`; default: `unknown`; Hint text shown while nothing is chosen. If given, an empty first option is added.
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<SelectHTMLAttributes<HTMLSelectElement>, "size">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface SelectOption { value: string; label: string; disabled?: boolean; }
export type SelectSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> Native select box. On mobile the phone's own picker opens, and the browser handles keyboard and screen-reader support.
> Use Dropdown only when the options need custom formatting. The ref points to the `<select>`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"e1fd56842cbcde4875c975e97e2558a951ebb3e611e38d7d10d56d7ec336c25c","cssHash":"f2fef4fdb86774cd1490e70a3c992329e0d93752ba4f079dc39cca7af268c9cd","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## Skeleton

Role: Loading placeholder.
Import: `import { Skeleton } from "@/components/Skeleton"`
Source: `src/components/Skeleton/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Skeleton in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `variant?: SkeletonVariant`; default: `"text"`; Figma: Variant — text (lines of text) · placeholder (space for an image or card) · icon (small square)
- `animated?: boolean`; default: `false`; Figma: Animated — a moving shimmer effect. It stops when the user's "reduce motion" setting is on.
- `lines?: number`; default: `1`; Number of lines when the variant is text. The last line is drawn shorter.
- `children?: ReactNode`; default: `unknown`; A skeleton never shows content. Children are accepted but ignored.

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type SkeletonVariant = "text" | "placeholder" | "icon";
````

Notes written in the code (not proof of review):
> Loading placeholder.
> 
> The skeleton itself carries no meaning, so it is `aria-hidden`. To announce "loading", put
> `aria-busy` on the surrounding area or use Loading. Override the size with style/className.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"6336b6e6acbdf198e1c38342d13ee5472a76effe776716889177ef0cc8f4629b","cssHash":"3540007f15a9577ea45ee51e4fbb1cf4f6a90584b8d7be349f3bedf4182ef15e","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## Slider

Role: A slider for picking a number by dragging a handle along a track.
Import: `import { Slider } from "@/components/Slider"`
Source: `src/components/Slider/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Slider in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `hideTextInput?: boolean`; default: `false`; Figma: HideTextInput
- `label?: string`; default: `unknown`
- `min?: number`; default: `0`
- `max?: number`; default: `100`
- `step?: number`; default: `1`
- `value?: number`; default: `unknown`
- `defaultValue?: number`; default: `unknown`
- `onValueChange?: (value: number) => void`; default: `unknown`; event
- `helperText?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Notes written in the code (not proof of review):
> A slider for picking a number by dragging a handle along a track.
> 
> Uses the native `input[type=range]`, because the browser already handles the arrow, Home, End
> and PageUp/Down keys and `aria-valuenow` correctly.
> Building it by hand means re-implementing all of that, and something usually gets missed.
> 
> The number box beside it is **a second control for the same value**, so screen readers
> are shown it as one thing (the box is not `aria-hidden`; it shares the slider's label instead).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"c83540aa490bbae268ce742edcf9eacc42b9731316809b476a357fe1b883c393","cssHash":"da542604799594aef7db6d4296c03f03980c89f0275dc9742dd9fb764b9e18fb","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## StructuredList

Role: A list laid out in rows and columns, like a simple table.
Import: `import { StructuredList } from "@/components/StructuredList"`
Source: `src/components/StructuredList/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review StructuredList in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `selectable?: boolean`; default: `false`; Figma: Selectable
- `condensed?: boolean`; default: `false`; Figma: Condensed
- `headers?: string[]`; default: `[]`
- `rows?: StructuredRow[]`; default: `[]`
- `value?: string`; default: `unknown`
- `defaultValue?: string`; default: `unknown`
- `onValueChange?: (id: string) => void`; default: `unknown`; event
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface StructuredRow { id: string; cells: ReactNode[]; disabled?: boolean; }
````

Notes written in the code (not proof of review):
> A list laid out in rows and columns, like a simple table.
> 
> Lighter than DataTable, and meant for choosing **only one** row.
> When selectable, each row gets a real `radio` — with `aria-selected` alone, rows can't be picked with the keyboard.
> When not selectable, it still uses a table (instead of `dl`) rather than a meaningless grid with no `role="table"`.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"4a6f7b49e02e4c495fbad8c1493aaa1dd1e07fb6d69b62ec8808958d424d5ae3","cssHash":"3e37e77b59716514f16b4a9cfbc9c29765f7b29c31edb1e52e21c4ffac29ce4b","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Tabs

Role: A row of tabs that switches between panels of content.
Import: `import { Tabs } from "@/components/Tabs"`
Source: `src/components/Tabs/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope
Behavior/structure/API: approved_scope; Visual: approved_scope

### Public props (! = required, ? = optional)
- `variant?: TabsVariant`; default: `"underline"`; Figma: Variant
- `size?: TabsSize`; default: `"md"`; Figma: Size
- `orientation?: TabsOrientation`; default: `"horizontal"`; Figma: Orientation
- `iconPosition?: TabsIconPosition`; default: `"top"`; Icon position relative to label (default: "top")
- `toggleMode?: boolean`; default: `false`; Enable 2-option toggle mode (on/off, true/false)
- `fullWidth?: boolean`; default: `false`; Spread tabs evenly across the full container width
- `items?: TabItem[]`; default: `[]`
- `defaultTab?: string`; default: `unknown`
- `onTabChange?: (id: string) => void`; default: `unknown`; event; Called with the tab's id when the selected tab changes. It isn't named onChange because that name belongs to the native DOM event.
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface TabItem { id: string; label: string; icon?: ReactNode; iconSrc?: string; content: ReactNode; disabled?: boolean; }
export type TabsIconPosition = "top" | "start" | "end";
export type TabsOrientation = "horizontal" | "vertical";
export type TabsSize = "sm" | "md";
export type TabsVariant = "underline" | "pill";
````

Notes written in the code (not proof of review):
> A row of tabs that switches between panels of content.
> 
> Follows the WAI-ARIA tabs pattern and uses a **roving tabindex**: one press of the Tab key moves
> into the whole tab list, and inside it the arrow keys move between tabs. With 10 tabs, nobody has to press Tab 10 times.
> The arrow direction follows orientation (←→ when horizontal, ↑↓ when vertical).

Review scope: `[{"props":{"variant":"underline","size":"md","orientation":"horizontal","iconPosition":"top","toggleMode":false,"fullWidth":false},"states":["default","hover","focus"]},{"props":{"variant":"pill","size":"md","orientation":"horizontal","iconPosition":"top","toggleMode":false,"fullWidth":false},"states":["default","hover","focus"]},{"props":{"variant":"underline","size":"md","orientation":"horizontal","iconPosition":"start","toggleMode":false,"fullWidth":false},"states":["default","hover","focus"]},{"props":{"variant":"pill","size":"md","orientation":"horizontal","iconPosition":"top","toggleMode":true,"fullWidth":false},"states":["default","hover","focus"]},{"props":{"variant":"underline","size":"md","orientation":"horizontal","iconPosition":"top","toggleMode":true,"fullWidth":false},"states":["default","hover","focus"]},{"props":{"variant":"underline","size":"sm","orientation":"horizontal","iconPosition":"top","toggleMode":false,"fullWidth":false},"states":["default","hover","focus"]},{"props":{"variant":"underline","size":"md","orientation":"horizontal","iconPosition":"start","toggleMode":false,"fullWidth":true},"states":["default","hover","focus"]}]`
Review evidence: `{"reviewer":"Shum Ka Yuen","evidenceId":"Storybook: Underline, Pill, WithIcons, WithIconsHorizontal, ToggleMode, ToggleModeUnderline, WithDisabledTab, SmallSize, FullWidthWithIcons, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true; ","reviewedAt":"2026-12-11T07:21:09.317Z","source":{"kind":"figma","ref":"https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=234-3963"}}`
Versions: `{"codeHash":"9bf3a2830b292e288eb52ffb3ad0fe0577b58e22da2273897f9d9007d698d5d8","cssHash":"270311b8db3fdfb5a71f6c5d4fa874d95a3d29a3c590f9dc3aa7e51387fcb0c3","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Tag

Role: Category or filter label. If it can be removed (dismissible), a × button follows the text. Only the ×, not the whole tag, is a button, so pressing the tag and removing it never get mixed up.
Import: `import { Tag } from "@/components/Tag"`
Source: `src/components/Tag/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope; Token values changed: check the visuals again
Behavior/structure/API: approved_scope; Visual: needs_review (check again)

### Public props (! = required, ? = optional)
- `tone?: TagTone`; default: `"neutral"`; Figma: Tone
- `size?: TagSize`; default: `"md"`; Figma: Size
- `dismissible?: boolean`; default: `false`; Figma: Dismissible — adds a remove button.
- `icon?: ReactNode`; default: `unknown`; Figma: Icon
- `onDismiss?: () => void`; default: `unknown`; event; Called when the remove button is pressed. After it is called, the tag removes itself.
- `dismissLabel?: string`; default: `unknown`; Accessible name of the remove button (what screen readers announce). Defaults to "Remove <text>".
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLSpanElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TagSize = "sm" | "md";
export type TagTone = "neutral" | "info" | "success" | "warning" | "danger";
````

Notes written in the code (not proof of review):
> Category or filter label. If it can be removed (dismissible), a × button follows the text.
> Only the ×, not the whole tag, is a button, so pressing the tag and removing it never get mixed up.

Review scope: `[{"props":{"tone":"neutral","size":"md","dismissible":false},"states":["default","static"]},{"props":{"tone":"info","size":"md","dismissible":false},"states":["default","static"]},{"props":{"tone":"success","size":"md","dismissible":false},"states":["default","static"]},{"props":{"tone":"warning","size":"md","dismissible":false},"states":["default","static"]},{"props":{"tone":"danger","size":"md","dismissible":false},"states":["default","static"]},{"props":{"tone":"neutral","size":"md","dismissible":true},"states":["default","hover","focus"]},{"props":{"tone":"neutral","size":"sm","dismissible":false},"states":["default","static"]},{"props":{"tone":"info","size":"sm","dismissible":false},"states":["default","static"]},{"props":{"tone":"success","size":"sm","dismissible":false},"states":["default","static"]},{"props":{"tone":"warning","size":"sm","dismissible":false},"states":["default","static"]},{"props":{"tone":"danger","size":"sm","dismissible":false},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Shum Ka Yuen","evidenceId":"Storybook: Neutral, Info, Success, Warning, Danger, Dismissible, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix; appearance:true, pointer:true, keyboard:true; ","reviewedAt":"2026-12-11T05:45:15.938Z","source":{"kind":"spec","ref":"components.baseline.json#Tag"}}`
Versions: `{"codeHash":"3cf7b4cf357406c918c657b2cb6df65b4ffa83c6953a8ae8915465e56d79a784","cssHash":"a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Text

Role: Single source for static text and native headings. Starter spec Text revision 4.
Import: `import { Text } from "@/components/Text"`
Source: `src/components/Text/index.ts`
Status: approved_scope; API: supported; Page use: reviewed scope only; Auto checks: not_run
Reason: Can be used only within the reviewed scope
Behavior/structure/API: approved_scope; Visual: approved_scope

### Public props (! = required, ? = optional)
- `children!: ReactNode`; default: `unknown`; The text to show. Give headings meaningful text.
- `as?: TextAs`; default: `"span"`; Meaning in the document (which HTML tag is used, such as a paragraph or a heading). Independent of the visual preset.
- `variant?: TextVariant`; default: `"body"`; An approved combination of typography tokens.
- `tone?: TextTone`; default: `"default"`; Semantic color of the text.
- `divider?: boolean`; default: `false`; Render a full-width top divider line above this text block.
- `id?: string`; default: `unknown`
- `lang?: string`; default: `unknown`
- `dir?: "ltr" | "rtl" | "auto"`; default: `unknown`

Types:
````ts
export type TextAs = "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type TextTone = "default" | "secondary" | "inverse";
export type TextVariant = "body" | "body-sm" | "label" | "title" | "heading" | "display";
````

Notes written in the code (not proof of review):
> Single source for static text and native headings. Starter spec Text revision 4.

Review scope: `[{"props":{"as":"span","variant":"body","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"body-sm","tone":"secondary","divider":false,"dir":"auto"},"states":["default","static"]},{"props":{"as":"h1","variant":"title","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"title","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"body-sm","tone":"secondary","divider":true},"states":["default","static"]},{"props":{"as":"span","variant":"body","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"body","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"body-sm","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"body-sm","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"body-sm","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"label","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"label","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"label","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"title","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"title","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"title","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"heading","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"heading","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"heading","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"display","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"display","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"span","variant":"display","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"body","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"body","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"body","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"body-sm","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"body-sm","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"body-sm","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"label","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"label","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"label","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"title","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"title","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"title","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"heading","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"heading","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"heading","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"display","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"display","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"p","variant":"display","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"body","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"body","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"body","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"body-sm","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"body-sm","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"body-sm","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"label","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"label","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"label","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"title","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"heading","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"heading","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"heading","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"display","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"display","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h1","variant":"display","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"body","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"body","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"body","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"body-sm","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"body-sm","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"body-sm","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"label","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"label","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"label","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"title","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"title","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"title","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"heading","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"heading","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"heading","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"display","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"display","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h2","variant":"display","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"body","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"body","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"body","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"body-sm","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"body-sm","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"body-sm","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"label","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"label","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"label","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"title","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"title","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"title","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"heading","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"heading","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"heading","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"display","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"display","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h3","variant":"display","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"body","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"body","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"body","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"body-sm","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"body-sm","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"body-sm","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"label","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"label","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"label","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"title","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"title","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"title","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"heading","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"heading","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"heading","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"display","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"display","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h4","variant":"display","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"body","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"body","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"body","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"body-sm","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"body-sm","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"body-sm","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"label","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"label","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"label","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"title","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"title","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"title","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"heading","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"heading","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"heading","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"display","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"display","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h5","variant":"display","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"body","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"body","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"body","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"body-sm","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"body-sm","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"body-sm","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"label","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"label","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"label","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"title","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"title","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"title","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"heading","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"heading","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"heading","tone":"inverse","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"display","tone":"default","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"display","tone":"secondary","divider":false},"states":["default","static"]},{"props":{"as":"h6","variant":"display","tone":"inverse","divider":false},"states":["default","static"]}]`
Review evidence: `{"reviewer":"Shum Ka Yuen","evidenceId":"Storybook: Default, BodySmall, Title, Inverse, WithDivider, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, Matrix, KeyboardFlow; appearance:true; ","reviewedAt":"2026-12-11T11:59:39.095Z","source":{"kind":"spec","ref":"docs/plans/components/Text.md#revision-4"}}`
Versions: `{"codeHash":"3d67814859b5c7e633b54c829076a3666b77b091dfacd88deb26d5e33bd2e1f1","cssHash":"987cb819d248e2e225a5670fcf8f7ab148e9470549ed57a8b0f64783600f4153","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## TextInput

Role: Single-line text input.
Import: `import { TextInput } from "@/components/TextInput"`
Source: `src/components/TextInput/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review TextInput in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: TextInputSize`; default: `"md"`; Figma: Size
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `helperText?: string`; default: `unknown`
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<InputHTMLAttributes<HTMLInputElement>, "size">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TextInputSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> Single-line text input.
> 
> The ref points to the `<input>`, so form libraries (register) and focus() work as they are.
> `className` goes on the outer wrapper, which also holds the label and helper text.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"8dfc42b8c014854f0339833f07ce34f0390d3fc595b995ed5fd3e158abea994a","cssHash":"390cc18d732cd02b6ca7808d86443abf2c24fc98af785fbd95a03823aeab00b2","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## Textarea

Role: Multi-line text input. The ref points to the `<textarea>`. `children` goes below the helper text, not inside the textarea (set the textarea's value with value/defaultValue).
Import: `import { Textarea } from "@/components/Textarea"`
Source: `src/components/Textarea/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Textarea in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: TextareaSize`; default: `"md"`; Figma: Size
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `helperText?: string`; default: `unknown`
- `label?: string`; default: `unknown`
- `children?: ReactNode`; default: `unknown`

Native attributes: `TextareaHTMLAttributes<HTMLTextAreaElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TextareaSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> Multi-line text input. The ref points to the `<textarea>`.
> `children` goes below the helper text, not inside the textarea (set the textarea's value with value/defaultValue).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"a7c0fa1e7bd1cb9bcb63be7e70b867002616be179105330e2fba37dcde78e466","cssHash":"819344f50c97e1eaba57920cb604c8fa45293b57e079bb14127f95d2d2df62f9","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## Tile

Role: Tile — a surface that holds content. Each variant behaves differently.
Import: `import { Tile } from "@/components/Tile"`
Source: `src/components/Tile/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Tile in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `variant?: TileVariant`; default: `"base"`; Figma: Variant
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `selected?: boolean`; default: `unknown`; Figma: Selected — whether a selectable tile is selected (controlled).
- `defaultSelected?: boolean`; default: `false`; Whether a selectable tile starts out selected (uncontrolled).
- `onSelectedChange?: (selected: boolean) => void`; default: `unknown`; event
- `href?: string`; default: `unknown`; Set this when a clickable tile goes to another page. If set, the tile is drawn as an `<a>` link.
- `details?: ReactNode`; default: `unknown`; Content shown when an expandable tile is opened.
- `defaultExpanded?: boolean`; default: `false`
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TileVariant = "base" | "clickable" | "selectable" | "expandable";
````

Notes written in the code (not proof of review):
> Tile — a surface that holds content. Each variant behaves differently.
> 
>   base        plain surface
>   clickable   the whole tile is one link/button (`<a>` if href is set, otherwise role=button)
>   selectable  role=checkbox — click to select; Space also toggles it
>   expandable  a title button (aria-expanded) opens the details

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"9c6f15455ad6b2ab0ed646951c1d224ecd5f24c19f903a7248cdf9bf345db2a9","cssHash":"8f1cc36dcd38fcae79b9245961b46325495f46df43e1f0fd7792fb79f8e33140","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## TimePicker

Role: A field for entering a time.
Import: `import { TimePicker } from "@/components/TimePicker"`
Source: `src/components/TimePicker/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review TimePicker in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: TimePickerSize`; default: `"md"`; Figma: Size
- `disabled?: boolean`; default: `false`; Figma: Disabled
- `invalid?: boolean`; default: `false`; Figma: Invalid
- `label?: string`; default: `unknown`
- `helperText?: string`; default: `unknown`
- `hour24?: boolean`; default: `false`; Whether to use the 24-hour clock. The default is the 12-hour clock with AM/PM.
- `value?: string`; default: `unknown`; "HH:MM" (always written in 24-hour time).
- `defaultValue?: string`; default: `unknown`
- `onValueChange?: (value: string) => void`; default: `unknown`; event
- `minuteStep?: number`; default: `5`; Gap between minute choices. With 5, the choices are 00·05·10…
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<HTMLAttributes<HTMLDivElement>, "defaultValue">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TimePickerSize = "sm" | "md" | "lg";
````

Notes written in the code (not proof of review):
> A field for entering a time.
> 
> Hours and minutes are **each a separate `select`**. A free-text box would have to accept "9 o'clock",
> "09:00", "9 AM" and so on, so checking the input would never end; native selects are also much better on mobile.
> 
> The 12/24-hour format is shown on screen — if only "9:00" is visible, you can't tell whether it is AM or PM.
> The three boxes make up one value, so they are grouped with `fieldset`+`legend` and screen readers read the name only once.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"fb43fce9b294c7c716d0f6fa9c24c485887db896b13b7914b1443cf16250a00c","cssHash":"a1ce6889c7d97ffd68855973fe43ee8b95b5ce1a0a921f69db693867d4fd413a","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Toggle

Role: On/off switch.
Import: `import { Toggle } from "@/components/Toggle"`
Source: `src/components/Toggle/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Toggle in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: ToggleSize`; default: `"md"`; Figma: Size
- `checked?: boolean`; default: `unknown`; Figma: Checked — controlled. If you pass it, you must update it yourself in onCheckedChange.
- `defaultChecked?: boolean`; default: `false`; Starting state when uncontrolled.
- `onCheckedChange?: (checked: boolean) => void`; default: `unknown`; event
- `label?: string`; default: `unknown`; Text next to the switch. If omitted, children is used. If both are missing, give it an aria-label.
- `children?: ReactNode`; default: `unknown`

Native attributes: `Omit<ButtonHTMLAttributes<HTMLButtonElement>, "defaultChecked">`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.
Native defaults: `{"type":"\"button\""}`

Types:
````ts
export type ToggleSize = "sm" | "md";
````

Notes written in the code (not proof of review):
> On/off switch.
> 
> WAI-ARIA switch pattern — a `button[role=switch]` with `aria-checked`. The text sits inside the button, so it
> becomes the accessible name, and clicking the text also switches it. Use it only for settings that apply right away (use Checkbox if a form must be submitted).

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"155f77cd7de5a8a9962369460d37174d8de6edf4b953bd21b8307d13f1f4c557","cssHash":"2381be07c87ac877ea3f4b997e61e94cb7c1f074f29d228a544b2a40174c7698","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## Toggletip

Role: A small help bubble that opens when you click an info button.
Import: `import { Toggletip } from "@/components/Toggletip"`
Source: `src/components/Toggletip/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Toggletip in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `align?: ToggletipAlign`; default: `"bottom"`; Figma: Align
- `label?: string`; default: `unknown`; Name for the trigger button. The button shows only an icon, so it must have one.
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type ToggletipAlign = "top" | "bottom" | "left" | "right";
````

Notes written in the code (not proof of review):
> A small help bubble that opens when you click an info button.
> 
> Sits between Tooltip and Popover. It **opens on click** and can hold links, but unlike Popover it
> does not move focus inside — instead it reads the content aloud through `aria-live`.
> This is the toggletip approach WAI-ARIA recommends.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"c0f0350610ce688789b33b92d626cfb0bf58fda2376490b7ef6e6f12166940a7","cssHash":"d0679a0b489a6b1d9032f3a0d8628ca74621174a798b2aa5bd601ac8a64e3fd7","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`

## Tooltip

Role: A short hint that appears when you hover over or focus an element.
Import: `import { Tooltip } from "@/components/Tooltip"`
Source: `src/components/Tooltip/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review Tooltip in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `align?: TooltipAlign`; default: `"top"`; Figma: Align
- `label?: string`; default: `unknown`; The description shown in the bubble.
- `children?: ReactNode`; default: `unknown`; The element the description belongs to.

Native attributes: `HTMLAttributes<HTMLSpanElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export type TooltipAlign = "top" | "bottom" | "left" | "right";
````

Notes written in the code (not proof of review):
> A short hint that appears when you hover over or focus an element.
> 
> If it opened only on `hover`, keyboard users could never see it, so it also opens on `focus`.
> Don't put buttons or links inside. If people need to interact with it, use Toggletip or Popover.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"67bc25798aedcfa11282571e4e0da3b48c6b164c9e5cd68d9a040bb15d736b7e","cssHash":"2f7fa4e6b9fd261c3edbd45b96b38a7b6c1955c31b55964f2bf5bd5eee45d001","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`

## TreeView

Role: A list of items nested in folders that open and close.
Import: `import { TreeView } from "@/components/TreeView"`
Source: `src/components/TreeView/index.ts`
Status: stale; API: supported; Page use: blocked; Auto checks: not_run
Reason: Starter part changed: codeHash. The student must run pnpm ds:review TreeView in a terminal.
Behavior/structure/API: stale; Visual: stale

### Public props (! = required, ? = optional)
- `size?: TreeViewSize`; default: `"md"`; Figma: Size
- `multiselect?: boolean`; default: `false`; Figma: Multiselect
- `hideLabel?: boolean`; default: `false`; Figma: HideLabel
- `nodes?: TreeNode[]`; default: `[]`
- `label?: string`; default: `unknown`
- `defaultExpanded?: string[]`; default: `[]`
- `onNodeSelect?: (ids: string[]) => void`; default: `unknown`; event
- `children?: ReactNode`; default: `unknown`

Native attributes: `HTMLAttributes<HTMLDivElement>`. Not every event or ARIA attribute is listed here. Check the code or the review notes to see where they are passed.

Types:
````ts
export interface TreeNode { id: string; label: string; children?: TreeNode[]; disabled?: boolean; }
export type TreeViewSize = "sm" | "md";
````

Notes written in the code (not proof of review):
> A list of items nested in folders that open and close.
> 
> WAI-ARIA tree pattern. The arrow keys mean something different than in a list.
>   →  expands a collapsed branch; if it is already expanded, moves to its first child
>   ←  collapses an expanded branch; if it is already collapsed, moves to its parent
>   ↑↓ moves between visible items (children of collapsed branches are skipped)
> 
> One press of Tab moves into the whole tree (roving tabindex), and inside it the arrow keys move.

Review scope: `[]`
Review evidence: `null`
Versions: `{"codeHash":"3068b7c091899f58dabf1d9cae7e4b38d27a061993a343f886e0f9273ab1e9c8","cssHash":"dd1edf1ddf942ae54026d0b510206370ea4c88a1e5f3ab267cc037010920f5d5","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"06678c9a67dc6cf7f050dd709d3333e26a992f8227649a934c3e7a840edee2ed"}`
Depends on: `pnpm-lock.yaml`, `src/lib/i18n.tsx`
