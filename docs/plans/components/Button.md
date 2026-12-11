---
kind: component
component: Button
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=238-2188&m=dev
facts_complete: true
open_questions: 0
---

# Button component plan — Airbnb UI Kit

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: Implement 12 Figma designs for Button component from Airbnb UI Kit
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점·캐시 여부: Airbnb UI Kit, nodes 238:2145-238:2309, 238:2188, 238:2256, 246:7384; read 2026-12-08 via Figma MCP
- 대상 코드·토큰 기준 버전: Existing Button component at `src/components/Button/`, tokens from `src/tokens/tokens.css` (Airbnb palette applied)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: Primary/Secondary/Tertiary Buttons frames with Type×Size×State variants | Main action button with 3 visual variants | |
| 누를 수 있는 영역 | Full button area (520px wide × 47px tall for Full Width, 91px × 48px for Small) | Clickable area = entire button | |
| 클릭/선택/열림 동작 | Native button element | Standard button click behavior | |
| 키보드·포커스 범위 | Focus state shown in Figma (238:2237, 238:2283, 238:2253) | Focus ring around entire button | |
| disabled 동작 | Disabled state shown (238:2195, 238:2229, 238:2307) | Native disabled attribute | |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Button/Button.tsx` (starter sample, Figma SAMPLEKEY123)
- 기존 props: variant (primary/secondary/outline/tertiary), size (l/m/s), hasIcon (boolean)
- 기존 원본 수정 또는 새 부품이 필요한 이유: Update existing Button to match Airbnb Figma design (new colors, gradient, sizes)
- 변경할 파일:
  - `src/components/Button/Button.tsx` — update props and structure
  - `src/components/Button/Button.css` — update styles for Airbnb design
  - `src/components/Button/Button.stories.tsx` — update stories for new variants
  - `src/components/Button/Button.figma.tsx` — update Code Connect mapping

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Icon (when Icon=On) | Icon | — | Secondary, Tertiary | Icon { name } | confirmed |

- Confirmed absence: No other nested instances. Text label is direct content, not a Text component instance.

## 5. Figma 상태·크기 전체 목록

### Primary Buttons (246:7384 instance, source ~238:2154)
| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| Default, Full Width, Icon=Off | 238:2164 | base | button | gradient bg, white text | Off | CSS | |
| Hover, Full Width, Icon=Off | 238:2154 | hover | button | different gradient | Off | CSS :hover | |
| Default, Full Width, Icon=On | 238:2164 | base | button | gradient bg, white text, icon | On | CSS + Icon | |
| Default, Small, Icon=Off | ~238:2170 | base | button | smaller width (~91px) | Off | CSS | |

### Secondary Buttons (238:2188)
| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| Default, Full Width, Icon=Off | 238:2189 | base | button | #222222 bg, white text | Off | CSS | |
| Hover, Full Width, Icon=Off | 238:2191 | hover | button | slightly lighter bg | Off | CSS :hover | |
| Pressed, Full Width, Icon=Off | 238:2193 | active | button | darker bg | Off | CSS :active | |
| Focus, Full Width, Icon=Off | 238:2237 | focus | button | focus ring | Off | CSS :focus-visible | |
| Disabled, Full Width, Icon=Off | 238:2195 | disabled | button | gray bg, gray text | Off | CSS :disabled | |
| Loading, Full Width, Icon=Off | 238:2197 | loading | button | spinner replaces text | Off | CSS + spinner | |
| Default, Full Width, Icon=On | 238:2203 | base | button | #222222 bg, white text, icon | On | CSS + Icon | |
| Default, Small, Icon=Off | 238:2223 | base | button | smaller width (~91px) | Off | CSS | |
| Hover, Small, Icon=Off | 238:2225 | hover | button | slightly lighter bg | Off | CSS :hover | |
| Pressed, Small, Icon=Off | 238:2227 | active | button | darker bg | Off | CSS :active | |
| Disabled, Small, Icon=Off | 238:2229 | disabled | button | gray bg, gray text | Off | CSS :disabled | |
| Loading, Small, Icon=Off | 238:2231 | loading | button | spinner | Off | CSS + spinner | |
| Focus, Small, Icon=Off | 238:2253 | focus | button | focus ring | Off | CSS :focus-visible | |

### Tertiary Buttons (238:2256)
| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| Default, Full Width, Icon=Off | 238:2271 | base | button | transparent bg, #222222 border & text | Off | CSS | |
| Hover, Full Width, Icon=Off | 238:2275 | hover | button | rgba(34,34,34,0.05) bg | Off | CSS :hover | |
| Pressed, Full Width, Icon=Off | 238:2279 | active | button | slightly darker bg | Off | CSS :active | |
| Focus, Full Width, Icon=Off | 238:2294 | focus | button | focus ring | Off | CSS :focus-visible | |
| Disabled, Full Width, Icon=Off | 238:2257 | disabled | button | gray border & text | Off | CSS :disabled | |
| Loading, Full Width, Icon=Off | 238:2259 | loading | button | spinner | Off | CSS + spinner | |
| Default, Full Width, Icon=On | 238:2285 | base | button | transparent bg, #222222 border & text, icon | On | CSS + Icon | |
| Default, Small, Icon=Off | 238:2273 | base | button | smaller width (~91px) | Off | CSS | |
| Hover, Small, Icon=Off | 238:2277 | hover | button | rgba(34,34,34,0.05) bg | Off | CSS :hover | |
| Pressed, Small, Icon=Off | 238:2281 | active | button | slightly darker bg | Off | CSS :active | |
| Focus, Small, Icon=Off | 238:2283 | focus | button | focus ring | Off | CSS :focus-visible | |
| Disabled, Small, Icon=Off | 238:2307 | disabled | button | gray border & text | Off | CSS :disabled | |
| Loading, Small, Icon=Off | 238:2265 | loading | button | spinner | Off | CSS + spinner | |

- Focus 링이 감싸는 정확한 범위와 근거: Focus state shows ring around entire button (238:2237: 528×55px vs default 520×47px, indicating 4px ring with 4px offset)
- Figma에 실제로 없는 상태·조합: Outline variant (the existing "outline" variant in starter doesn't match Airbnb's Tertiary)
- 미조회/실패/잘린 응답과 필요한 추가 조회: None

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Primary bg (Default) | radial gradient #D33753→#C72D65 | — | --color-primary (solid) | var(--color-primary) | ⚠️ Figma uses gradient, token is solid | Need gradient token or use solid |
| Primary bg (Hover) | radial gradient #C72D65→#D23755 | — | --color-primary-hover | var(--color-primary-hover) | ⚠️ Different gradient | |
| Primary text | #FFFFFF | shade-01 | --color-on-primary | var(--color-on-primary) | ✅ | |
| Secondary bg | #222222 | shade-02 | — | #222222 | ⚠️ No semantic token for dark bg | Need new token or use primitive |
| Secondary text | #FFFFFF | shade-01 | --color-on-primary | var(--color-on-primary) | ✅ | |
| Tertiary bg | transparent | — | — | transparent | ✅ | |
| Tertiary border | #222222 | shade-02 | — | #222222 | ⚠️ No semantic token | |
| Tertiary text | #222222 | shade-02 | — | #222222 | ⚠️ No semantic token | |
| Tertiary hover bg | rgba(34,34,34,0.05) | shade-02-5% | — | rgba(34,34,34,0.05) | ⚠️ No semantic token | |
| Disabled bg | light gray | neutral-02 | --color-surface | var(--color-surface) | ✅ | |
| Disabled text | gray | neutral-05 | --color-text-disabled | var(--color-text-disabled) | ✅ | |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: Button backgrounds are self-contained; no parent background dependency
- 같은 값의 후보가 여러 개일 때 선택 근거: Using existing semantic tokens where possible, primitives for Airbnb-specific colors
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: Secondary/Tertiary use #222222 which doesn't have a semantic role yet
- 토큰 생성 경로·검증 계획: May need to add semantic tokens for dark surfaces and borders

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Icon (when Icon=On) | Kit Icon component (add/close/search) | 16px, currentColor | Icon=On variants | Icon=Off variants | confirmed |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| variant | Figma Type property | "primary" \| "secondary" \| "tertiary" | Changes visual style | — | |
| size | Figma Size property | "l" (Full Width) \| "s" (Small) | Changes width | — | |
| loading | Figma Loading state | boolean (default false) | Shows spinner, disables button | disabled when loading | |
| hasIcon | Figma Icon property | boolean (default false) | Shows icon before text | — | |
| onClick | Native button | function | Fires on click | — | |
| disabled | Native button | boolean | Disables button | Native disabled | |
| type | Native button | "button" \| "submit" \| "reset" | Form behavior | — | |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Primary button uses radial gradient in Figma, but current token is solid color. How to handle? | 1. Use solid --color-primary (simpler, matches token system) (Recommended) / 2. Add gradient token (more accurate to Figma) / 3. Use inline gradient style (accurate but breaks token system) | Add gradient token | resolved |
| Q-02 | Icon prop: Figma shows Icon=On/Off but doesn't specify which icon. What icon to use? | 1. Add icon prop that accepts icon name/component (flexible) (Recommended) / 2. Use a default icon (simpler but less flexible) / 3. Remove icon support for now (simplest) | Add icon prop (Recommended) | resolved |
| Q-03 | How should footer items be clickable text that does nothing without navigating? | Add `"text"` variant to `Button` (transparent, no border/padding, dark neutral text `--color-text-secondary`, hover underline `--color-text`) | Q: Remove the link functions of the footer section, make them a clickable text that does nothing → A: Add `variant="text"` to Button (chosen in chat) | resolved |

### Revision 2 Changes (Clickable neutral text variant)
- Add `"text"` to `ButtonVariant` (`"primary" | "secondary" | "tertiary" | "text"`) in `src/components/Button/Button.tsx`.
- In `src/components/Button/Button.css`, style `.ds-button--text` with transparent background, no border, minimal padding (`0`), `min-height: auto`, `min-width: 0`, `width: auto`, `justify-content: flex-start`, `color: var(--color-text-secondary)`, `font-size: var(--text-body-2)`, `font-weight: var(--font-weight-regular)`, and hover `color: var(--color-text); text-decoration: underline;`.
- Add `TextVariant` story with `play` click verification in `src/components/Button/Button.stories.tsx`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | Primary: gradient/solid red, Secondary: dark, Tertiary: outlined | Storybook visual + computed style | |
| 모든 상태·크기 | Default/Hover/Pressed/Focus/Disabled/Loading × Full Width/Small | Storybook play + pointer events | |
| 아이콘과 노출 조건 | Icon shows when hasIcon=true | DOM check + screenshot | |
| 클릭·입력·선택 등 기능 | onClick fires, loading disables | Storybook play with fn() | |
| disabled / Tab / Focus | Native disabled, focus ring visible | Keyboard test + :focus-visible | |
| 공통 규칙 및 기존 사용처 | No token violations, typecheck passes | pnpm ds:guard, pnpm typecheck | |

필수 명령: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
- 승인한 revision:
- 구현 전에 남은 조건: Q-01, Q-02 답변 필요
