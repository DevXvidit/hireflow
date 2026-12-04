# Progress Log

Update this at the end of every task so the next session knows where we are.

## Status
- [x] Repo skeleton (one repo, two independent apps, each with its own node_modules; no workspaces), Expo app scaffolded in `apps/mobile` (still the default template)
- [x] Project docs: CLAUDE.md, tech-stack.md, standards.md
- [x] Removed `packages/shared` (user decision). Constants and types are copied into `apps/api/src` and `apps/mobile/src`
- [x] `apps/api` boilerplate: Express 5, env validation, Mongo connect, helmet/cors/morgan, `validate()` middleware, `ApiError` + error handler, `GET /api/v1/health`. Deps installed, typecheck and build pass
- [ ] Day 1 (rest): User model, auth endpoints (register, login, JWT), `requireAuth`/`requireRole` middleware, rate limit
- [ ] Day 2 … Day 7 (see requirements.md)

## Open decisions
- Google login library (decide on Day 6)
- Decided: **one GitHub repo** for both apps. Git is set up at the root on `main`; no GitHub remote yet

## Known issues
- `npm run typecheck` fails in `apps/mobile` only because of Expo template demo files (`*.web.tsx`, `global.css`). This goes away when the template is cleaned.

## Next up
Day 1 (rest): User model + auth module in `apps/api`, auth zod schemas in `modules/auth/auth.schemas.ts`. Then clean the Expo template demo screens.
