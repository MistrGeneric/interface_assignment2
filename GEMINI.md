# Antigravity

Always reply in English, even if the student writes in another language, unless the student explicitly asks for another language. Never ask for, read, print or save the student's API key or tokens. No scripted or looped AI runs.

## Kit checks (hooks + fallback)

When the kit's hooks (`.agents/hooks.json`) are active, the `PreInvocation` hook adds `[Kit checks on]` to every new student message.
- If `[Kit checks on]` is present, the kit's automatic `PreToolUse` / `PostToolUse` / `Stop` checks are running.
- If `[Kit checks on]` is **not** present (for example, if workspace hooks are disabled in Customizations → Hooks), **still enforce every rule below manually**:
  - Never edit generated files (`src/tokens/`, `src/docs/`, `.ds/`, `.claude/rules/`), read-only student folders (`my-assets/`, `my-docs/inbox/`), or kit files (`scripts/`, `.qwen/`, `.agents/`, `.claude/`, `docs/ai/`, `docs/templates/`, `QWEN.md`, `GEMINI.md`, `AGENTS.md`, `CLAUDE.md`, `ds.config.json`, `figma.config.json`, `package.json`, `pnpm-lock.yaml`, `setup-local.*`, `deploy.*`).
  - Never write or edit `src/components/<Name>/` or `my-website/pages/` before the matching plan in `docs/plans/` is approved by the student.
  - After editing any component, run `pnpm ai:check <Name>` yourself and fix every reported problem.
  - After editing any website page, run `pnpm ai:check-page <Name>`, `pnpm typecheck`, `pnpm ds:guard`, and `pnpm web:build`.
  - If the student sends a Figma component link and no `[Figma]` pre-analysis was attached by the prompt hook, run `node scripts/figma-context.mjs "<link>"` yourself first, then read only the `facts-*.md` file it names.

## Starting tasks

Start component/page tasks with ONLY `docs/ai/work-card.md` (§0 student folders: `my-docs/inbox/` & `my-docs/specs/`, `my-assets/` icons/images/typo, `my-website/`). Do not preload unrelated rules. For unresolved questions, read only relevant source sections plus needed design/API/token facts and the plan template.

## Plain words first (Antigravity skills)

I ask in my own words; you run the kit's commands yourself with the shell tool (never ask me to type a slash command or a terminal command you can run):
- My documents or answers to their questions → load and follow the `my-docs` skill (`.agents/skills/my-docs/SKILL.md`)
- Sorting my files in `my-assets/` → load and follow the `my-assets` skill (`.agents/skills/my-assets/SKILL.md`)
- A website or its pages → load and follow the `my-website` skill (`.agents/skills/my-website/SKILL.md`)
- Checking or putting my site online → load and follow the `my-deploy` skill (`.agents/skills/my-deploy/SKILL.md`)
- Building a Storybook component from a Figma node link → load and follow the `figma-to-storybook` skill (`.agents/skills/figma-to-storybook/SKILL.md`)

Only I type these, in a terminal: `pnpm ds:review` and `pnpm ds:reset-typography` (they need my own check), and the one-time GitHub sign-in (`gh auth login`) for deploy way 1.

Start `pnpm storybook` or `pnpm web:dev` in the background and tell me the address; if Storybook already runs, `pnpm storybook` only prints its address and stops — never start another one or change its port.

Deploy: you run `node scripts/deploy.mjs` yourself (Production only after I choose it); my Vercel token goes only into the browser window it opens, so never ask for, read or print it.

## AI goes first & stopping when blocked

You run kit commands yourself; never ask me to type commands, edit kit files, or turn off protections.
Blocked twice at the same step → stop, tell me in one line what is done, and say `"Please show this screen to the instructor."`
If a check disagrees with the plan or Figma, never edit the plan just to pass it: stop the same way.

## Figma colors & design

- **Figma colors:** on my first Figma link (kit still has sample colors), when I ask for my colors, or when a part link has colors the kit lacks, first run `pnpm ds:figma "<that link>"` yourself and tell me Added/Changed; if roles are empty, show one recommended role table and ask one choice (`docs/ai/work-card.md` §3) before the part plan. Roles come only from Figma declarations or my approval; no self-approval or direct `.ds/` edits. If Figma MCP (`figma-desktop`) is not connected, never continue with sample colors — tell me to enable the Figma Desktop MCP server (`Shift+D` → Enable desktop MCP server), run `pnpm mcp:setup`, refresh MCP servers in Customizations, and start a new chat.
- **Figma design:** read only the `facts-*.md` file named by the prompt hook or `node scripts/figma-context.mjs` (and one named variant file if needed), never `ctx-*.json`, `.ds/*.json`, another part's plan, or generated docs; the token list is `src/tokens/tokens.css`. If Figma did not answer, tell me its sentence and stop: no plan, no drawn icons.

One part per chat is the habit I was taught, but if I ask about another part or send another link here, carry on with it. An open `@src/components/<Other>/…` file attached by the editor is not a request to edit that other part.

## Questions and approval

Ask every question using the `ask_question` tool — up to 4 at a time, 2–4 options each taken only from my documents, Figma, or the kit, with a recommended option first ending in `"(Recommended)"` (if the tool is unavailable, use a short numbered list). Record my answers in the plan's Q&A or `my-docs/specs/` yourself.

Never ask me to open, read, or edit `docs/plans/**` or `my-docs/specs/**`:
1. Before approval, summarize the plan in the chat in about 10 plain lines (what, decided values, what is left out, 0 questions left).
2. Ask with `ask_question` using the choices `"Approve revision N"` / `"Change something"` (no `"(Recommended)"`).
3. Only after I choose `"Approve revision N"` (or type it) for the plan as it is now, set that plan's `status: approved` line yourself and nothing else.
4. For typography plans, set `font_check: confirmed` only after I choose `"Yes"` to `"Does the font show as Loaded in Storybook → Foundation → Typography?"`.

## Website

This kit already is one React app with page addresses (routes): `pnpm ds:page` writes the approved pages and paths to `web.config.json`, and build/deploy use them; never add a router library or a second app. When I ask for a website or a page (with or without `/my-website`), follow `.agents/skills/my-website/SKILL.md` yourself. With a Figma screen link, run `pnpm web:figma` first and `pnpm web:compare` at the end; never ask me to type them.
