# Tech Stack

Use only what is listed here. To add or swap something, update this file first.

## Monorepo
| Concern | Choice |
|---|---|
| Package manager | **npm**, with **no workspaces**. Each app has its own `node_modules` and `package-lock.json`. Nothing is installed at the root |
| Language | **TypeScript** everywhere, `strict: true` |
| Shared code | **None, on purpose.** Each app has its own copies (see standards.md §3) |

## Mobile: `apps/mobile`
| Concern | Choice | Notes |
|---|---|---|
| Framework | **Expo SDK 58** + React Native 0.88 | Check `package.json` for the exact versions; Expo APIs change between SDKs |
| Navigation | **Expo Router** (file-based, typed routes) | Only routes go in `src/app/` |
| Server state | **TanStack Query v5** | Every API call goes through a query/mutation hook |
| Client state | **Zustand** | Auth session, onboarding flag, selected role. Keep it small |
| HTTP | **axios** | One instance in `src/lib/api-client.ts` with a JWT interceptor |
| Forms | **react-hook-form** + **zod** (`@hookform/resolvers`) | Schemas live in `src/features/<x>/schemas.ts` |
| Token storage | **expo-secure-store** | Never AsyncStorage for the JWT |
| Images | **expo-image** | |
| Avatar picking | **expo-image-picker** → upload to **Firebase Storage** | |
| Push notifications | **expo-notifications** + Expo Push Service | Backend stores the Expo push token |
| Google login | **Decide on Day 6**: `expo-auth-session` or `@react-native-google-signin/google-signin` | The app sends the Google ID token to the API, and the API issues our JWT |
| Styling | `StyleSheet` + theme tokens in `src/constants/theme.ts` | No UI kit unless one is added here |
| Animations | react-native-reanimated | |

## API: `apps/api`
| Concern | Choice | Notes |
|---|---|---|
| Runtime | **Node.js** + **Express 5** | ESM TypeScript. Dev: `tsx watch`. Build: `tsup`. Env loaded with Node's `--env-file` |
| Database | **MongoDB** via **Mongoose 9** (local: `mongodb://127.0.0.1:27017/job-listings`) | Text index on job title/description for search |
| Auth | **JWT** (`jsonwebtoken`) + **bcrypt** for passwords | Google: verify the ID token with `google-auth-library` |
| Validation | **zod** (schemas in each module, e.g. `modules/jobs/jobs.schemas.ts`) | Validate every request body/query |
| Bookmarks | **MongoDB** (`savedJobs` on user, or a `Bookmark` collection) | Keep all app data in one database, not Firestore |
| Config | `.env` + a zod-validated `src/config/env.ts` (no dotenv) | Copy `.env.example` to `.env` |
| Security | `helmet`, `cors`, `express-rate-limit` on auth routes (add on Day 1) | |
| Logging | `morgan` (dev) | |
| Testing | **Vitest** + **supertest** (+ `mongodb-memory-server`) | Day 7 |

## Firebase
Used **only** for Storage (avatar images). Auth and data stay on our API/MongoDB.

## Not using (on purpose)
Redux, AsyncStorage for tokens, Firestore, NativeWind/Tailwind, Expo Go-only workarounds. Once we add native modules we test on a dev build.
