# Job Listings App — Claude Instructions

Read these before writing any code. They are the source of truth for every session.

- @docs/requirements.md: the screens (S1–S7) and the day-by-day plan
- @docs/tech-stack.md: the libraries we use and the ones we don't
- @docs/standards.md: folder structure, naming, and coding rules
- @apps/mobile/AGENTS.md: Expo-specific rules (check the SDK version, use `npx expo install`)

## Repo layout (npm workspaces monorepo)

```
job-listings-app/
├── CLAUDE.md            ← you are here
├── docs/                ← requirements, tech stack, standards, progress log
├── apps/
│   ├── mobile/          ← Expo app (workspace name: "mobile")
│   └── api/             ← Express + MongoDB backend (workspace name: "api")
```

One GitHub repo for both apps. **No shared package.** Each app keeps its own constants and types (see standards.md §3).

## Working rules

1. **Docs before code.** If a change goes against `tech-stack.md` or `standards.md`, update the doc first (ask the user) and then write the code.
2. **Follow the day plan** in `requirements.md`. Do one day/feature at a time and don't jump ahead.
3. **Ask before adding a dependency** that isn't listed in `tech-stack.md`.
4. **Track progress** by updating `docs/progress.md` at the end of each task (what was done and what is next).
5. Before you say a task is done, run typecheck + lint for the workspace you touched.

## Commands (run from the repo root)

```bash
npm run mobile              # start Expo dev server
npm run api                 # start API in watch mode
npm run typecheck           # tsc across all workspaces
npx expo install <pkg>      # (inside apps/mobile) add mobile deps — never plain npm install
npm install <pkg> -w api    # add api deps
```
