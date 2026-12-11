---
kind: tokens
revision: 2
status: approved
source_url: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: 280b5e24aa95bd4f602f12d26a0313f3372ad39ebf0acfc080cfb3c2bfe4593e
content_hash: 9af9effa77a4c7d5b18d25102344a48c6f76b99336402ef0f10c590aed244372
open_questions: 0
---
# Airbnb colour roles

색·글자 계획에는 부품 계획용 `source_kind`·`source_ref`를 추가하지 않는다. 머리말은 이 템플릿의 항목만 쓴다. `source_url`에는 가져온 노드 링크(`.ds/figma-variables.json`의 `nodes` 중 하나, 예: `?node-id=0-1`)를 적는다. 파일 링크만 적지 않는다.

글자는 기본값을 유지한다. 바꿀 때만 `docs/templates/typography-plan.md`를 사용한다. 글자 질문은 색 계획의 미해결 수에 섞지 않는다.

Airbnb UI Kit (node 245:3518), imported 2026-12-08:
20 primitive colors imported from Figma.

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 (예: 0:1) | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | Main page background — Airbnb uses pure white |
| surface | neutral-01 | 245:3518 | #F7F7F7 | Card and section backgrounds — slight off-white for subtle contrast |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | Elevated elements (dropdowns, modals) — white on gray surface |
| border | neutral-03 | 245:3518 | #DDDDDD | Default borders — light gray, matches Airbnb dividers |
| border-strong | neutral-06 | 245:3518 | #B0B0B0 | Emphasized borders — medium gray for focus and active states |
| text | shade-02 | 245:3518 | #222222 | Primary text — near-black for high readability |
| text-secondary | neutral-07 | 245:3518 | #717171 | Secondary text — medium gray for descriptions and captions |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Disabled text — light gray indicating inactive state |
| primary | primary-02 | 245:3518 | #FF385C | Airbnb Rausch — the signature brand red for CTAs |
| primary-hover | accent-02 | 245:3518 | #D03660 | Darker magenta for hover — provides clear interaction feedback |
| primary-active | primary-01 | 245:3518 | #F6475F | Pressed state — slightly lighter than hover for active feedback |
| on-primary | shade-01 | 245:3518 | #FFFFFF | Text on primary buttons — white for contrast on red |
| danger | error-02 | 245:3518 | #C13515 | Error and destructive actions — Airbnb's error red |
| success | discounts | 245:3518 | #008A05 | Positive feedback — green from Airbnb's discount/success color |
| warning | neutral-08 | 245:3518 | #5E5E5E | No amber in palette — using dark neutral as fallback; may need review |
| info | link | 245:3518 | #004CC4 | Informational — Airbnb's link blue for info indicators |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.66:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 4.80:1 | pass |
| on-primary | primary-active | 3.51:1 | warning |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 6.48:1 | pass |
| warning | surface | 6.05:1 | pass |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## 학생 검토

- Q: Use these color role assignments for the Airbnb palette? → A: Use these roles (Recommended) (AI proposal, chosen in chat)
- 학생의 실제 대화 답변과 해당 역할을 기록하고 반영한 뒤에만 open_questions를 0으로 줄인다. AI가 스스로 답하거나 질문을 없애지 않는다.
- `pnpm ds:apply-token-plan --prepare`로 대비표와 해시를 고정한다. 이 명령은 승인하지 않는다.
- 질문은 `ask_user_question` 선택지로 묻고 답은 AI가 여기에 `Q: … → A: … (chosen in chat)`으로 기록한다. 준비 뒤 AI가 역할→색을 대화창에 짧게 요약하고 "Approve revision N" / "Change something"으로 승인을 묻는다. 학생이 승인을 고른 뒤에만 AI가 `status: approved` 한 줄을 쓰고 `pnpm ds:apply-token-plan`을 실행한다. 학생에게 이 파일을 열어 고치라고 하지 않는다. JSON을 직접 편집하지 않는다.
- 승인 후 내용 변경은 새 revision과 재검토가 필요하다. AI는 학생의 승인 선택 없이 approved를 쓰지 않는다.
