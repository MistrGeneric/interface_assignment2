---
kind: typography
revision: 1
status: approved
source_url: https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
typography_hash: 36de5e8f95c76e7fe05496f8faf302d0e1ef83182be9287065f8053e03e0386d
base_hash: 0bbe81e2de29142dbda4ea833da4fd3e452fc54203abd0f1c05b2b1e36273fac
content_hash: 8131ef0d7f0d12fdbb6275cc6583957c025fc82afc3b9b637d9d125ed6b75677
open_questions: 0
font_check: confirmed
---
# Typography token plan — Airbnb (SF Pro)

Figma file/node & source: `https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev` (node `245:3518`, imported via `ds:figma`).
Student-chosen primary font and roles: `"SF Pro"` (loaded from `my-assets/typo/SF_Pro-Variable.ttf` and `SF_Pro_Text-Regular.woff2`) applied to `--font-sans`, with Figma `Body Copy/12pt Regular` and `Body Copy/18pt Semibold` applied to `--text-body-2`, `--text-title`, and `--font-weight-medium`. Line-height defaults (`--leading-tight` / `--leading-normal`) remain unchanged because raw `100` has no unit in Figma variables.

<!-- typography-mappings:start -->
| 기존 CSS 토큰 | Figma 스타일 이름 | 필드 | 원본 값 | 단위/참조 확인 | 근거 |
|---|---|---|---|---|---|
| --font-sans | Body Copy/12pt Regular | family | SF Pro | - | Primary Airbnb typeface confirmed Loaded in Storybook from my-assets/typo/ |
| --text-body-2 | Body Copy/12pt Regular | size | 12 | - | Matches Figma Body Copy/12pt Regular (12px) for captions, metadata and small links |
| --text-title | Body Copy/18pt Semibold | size | 18 | - | Matches Figma Body Copy/18pt Semibold (18px) for section and card titles |
| --font-weight-medium | Body Copy/18pt Semibold | weight | 590 | - | Matches Figma SF Pro Semibold weight (590) for titles and emphasis |
<!-- typography-mappings:end -->

| 질문 | 선택지·영향 | 학생 답 | 상태 |
|---|---|---|---|
| Does the font show as Loaded in Storybook → Foundation → Typography? | Yes / No | Q: Does the font show as Loaded in Storybook → Foundation → Typography? → A: Yes (chosen in chat) | closed |
| Apply SF Pro font family and Figma text scale/weight tokens to the website? | Apply SF Pro + Body Copy 12pt/18pt tokens | Q: Make the website use the correct text style and font accurate to the figma → A: Apply SF Pro family, 12px body-2, 18px title, and 590 weight (chosen in chat) | closed |
