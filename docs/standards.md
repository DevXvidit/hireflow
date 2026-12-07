# Coding Standards & Folder Structure

## 1. Mobile folder structure (`apps/mobile/src`)

Organized **by feature**. Route files stay thin: they compose feature components and contain no business logic.

```
src/
├── app/                         # ROUTES ONLY (Expo Router)
│   ├── _layout.tsx              # providers (QueryClient, theme), auth gate
│   ├── (onboarding)/            # S1: slides, role select
│   ├── (auth)/                  # S2: login.tsx, register.tsx
│   ├── (tabs)/                  # bottom tabs
│   │   ├── _layout.tsx
│   │   ├── index.tsx            # S3 Home feed
│   │   ├── saved.tsx            # S6 Saved jobs
│   │   └── profile.tsx          # S7 Profile
│   ├── edit-profile.tsx         # S7 Edit name (and avatar)
│   ├── jobs/[id]/index.tsx      # S4 Job detail
│   ├── jobs/[id]/edit.tsx       # S5 Edit a job (recruiter only, owner checked by the API)
│   └── jobs/new.tsx             # S5 Post a job (recruiter only)
├── features/
│   ├── auth/        { api.ts, hooks.ts, components/, store.ts }
│   ├── onboarding/  { components/ }
│   ├── jobs/        { api.ts, hooks.ts, components/ }
│   ├── bookmarks/   { api.ts, hooks.ts, components/ }
│   ├── profile/     { api.ts, hooks.ts, components/ }
│   └── notifications/ { api.ts, push.ts, hooks.ts }
├── components/ui/               # app-text, avatar, button, icon-button, back-button, input, form-input, chip, form-chips, card, icon, list-row, logo, brand-splash, dialog (`showDialog` + `DialogHost`), screen (header/hero/footer slots, `padded`, `heroAttached`), state-views (Loading/Error/Empty)
├── lib/                         # api-client.ts (axios + AppError), query-client.ts, form-errors.ts (API errors → form fields), secure-storage.ts, runtime.ts (isExpoGo)
├── hooks/                       # app-wide hooks (use-theme, use-debounce)
├── types/                       # api.ts (response envelope types)
└── constants/                   # theme.ts, config.ts, jobs.ts
```

Rules:
- `features/*` may import from `components/`, `lib/`, `hooks/`, `constants/`, and `types/`. One feature should not import another feature's internals.
- `features/<x>/api.ts` holds the raw axios calls. `hooks.ts` wraps them in React Query.
- Query keys use one factory per feature, e.g. `jobKeys.list(filters)`, `jobKeys.detail(id)`.

UI rules (mobile):
- Every screen is wrapped in `<Screen>`. Tab screens pass `withTabBar`.
- Text uses `<AppText variant=… color=…>`, never a raw `<Text>`.
- Colors come only from `useTheme()` / `ThemeColor` (company logo tiles use `useCompanyTint(name)`). Text on a `primary` background uses `onPrimary`, on `accent` uses `onAccent`, on `hero` uses `onHero`/`onHeroMuted`. Sizes come from `Spacing`, `Radius`, `Typography` in `constants/theme.ts`. No hard-coded hex values or font sizes in screens.
- Confirmations and messages use `showDialog(title, message, actions)` from `components/ui/dialog.tsx` (same shape as `Alert.alert`), never the system `Alert`.
- API errors arrive as `AppError` (`message`, `code`, `status`). Show `error.message` to the user.

Auth rules (mobile):
- The session lives in `features/auth/store.ts` (zustand), backed by SecureStore (`lib/secure-storage.ts`).
- Navigation is decided **only** by `Stack.Protected` guards in `app/_layout.tsx` (signed in, and signed in as a recruiter for `jobs/new` and `jobs/[id]/edit`). Don't call `router.replace` after login or logout; changing the store is enough.
- Native-only modules (`google-signin`, push registration) are loaded with a dynamic `import()` behind `isExpoGo` checks, so the app still opens in Expo Go.
- `lib/api-client.ts` attaches the token and handles 401s through `setAuthHandlers` (registered in `features/auth/setup.ts`), so `lib/` never imports from `features/`.

## 2. API folder structure (`apps/api/src`)

```
src/
├── server.ts                    # starts the HTTP server
├── app.ts                       # express app, middleware, routes
├── config/env.ts                # zod-validated env vars
├── config/cloudinary.ts         # Cloudinary SDK setup (503 if not configured)
├── db/connect.ts
├── middleware/                  # auth.ts (requireAuth, requireRole), validate.ts, upload.ts (multer), error-handler.ts
├── modules/
│   ├── auth/    { auth.routes.ts, auth.controller.ts, auth.service.ts }
│   ├── users/   { user.model.ts, users.routes.ts, users.controller.ts, users.service.ts }
│   ├── jobs/    { job.model.ts, jobs.routes.ts, jobs.controller.ts, jobs.service.ts }
│   ├── bookmarks/ { ... }
│   └── notifications/ { notifications.service.ts }   # Expo Push API sender
└── utils/                       # ApiError, asyncHandler, pagination
```

Layering: **routes → controller (HTTP only) → service (business logic) → model**. Controllers never call Mongoose directly.

## 3. Code used by both apps (no shared package)
We don't use a shared package. Each app owns its copy:

| What | API | Mobile |
|---|---|---|
| Roles, job types, categories, pagination limits | `src/constants.ts` | `src/constants/jobs.ts` |
| Response envelope types | `src/types/api.ts` | `src/types/api.ts` |
| Request validation (zod) | `modules/<x>/<x>.schemas.ts` | `features/<x>/schemas.ts` |

Rules:
- **The API is the source of truth.** If you change a constant or type in the API, update the mobile copy in the same commit.
- **Categories and job types come from the backend:** `GET /api/v1/meta` returns them, and the app fetches them with React Query. `constants/jobs.ts` is only a fallback.
- Mobile validation exists for user experience. The API always validates again.

## 4. Naming
| Thing | Convention | Example |
|---|---|---|
| Files & folders | kebab-case | `job-card.tsx`, `api-client.ts` |
| Components | PascalCase, named export | `export function JobCard()` |
| Hooks | `use` prefix | `useJobs`, `useSaveJob` |
| Zod schemas | camelCase + `Schema` | `createJobSchema` |
| Types | PascalCase | `Job`, `CreateJobInput` |
| Mongo models | singular PascalCase | `Job`, `User` |
| API routes | plural, REST, `/api/v1` prefix | `GET /api/v1/jobs?page=1&q=react&category=design` |

## 5. API contract
- Success: `{ "data": ..., "meta"?: { page, limit, total, totalPages } }`
- Error: `{ "error": { "code": "VALIDATION_ERROR", "message": "...", "details"?: ... } }`
- Pagination: `page` (1-based) and `limit` (default 20, max 50).
- Auth: `Authorization: Bearer <jwt>`. Role checks (`candidate` / `recruiter`) happen on the server.

## 6. Code rules
- **No comments in code.** No `//`, `/* */`, JSDoc, JSX comments or eslint-disable lines. Use clear names instead, and put explanations in `docs/`.
- TypeScript `strict`. No `any`; use `unknown` and narrow it.
- No secrets in code. Use `.env` files (git-ignored) and commit `.env.example`. Mobile public config uses `EXPO_PUBLIC_*`.
- Every screen that loads data handles **loading, error, and empty** states.
- Use absolute imports through the `@/` alias in mobile. The API uses relative imports.
- Keep components under about 150 lines. When one grows past that, split it.
- Commit messages follow Conventional Commits: `feat(jobs): add pagination`.

## 7. Definition of done
- [ ] Typecheck and lint pass
- [ ] Loading, error, and empty states are handled
- [ ] Works on iOS and Android
- [ ] `docs/progress.md` is updated
