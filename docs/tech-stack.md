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
| Navigation | **Expo Router** (file-based, typed routes) | Only routes go in `src/app/`. Bottom tabs use the JS tabs bundled with Expo Router (`expo-router/js-tabs`), not `NativeTabs`: the Android native bar is a fixed 80dp, the JS bar is `TabBarHeight` (62) + safe area, with the `shift` screen animation and an animated pill behind the active icon (`TabIcon`); tab buttons are a plain `Pressable` (no Android ripple) and screens sit above it, so no bottom inset is needed |
| Server state | **TanStack Query v5** | Every API call goes through a query/mutation hook |
| Client state | **Zustand** | Auth session, onboarding flag, selected role. Keep it small |
| HTTP | **axios** | One instance in `src/lib/api-client.ts` with a JWT interceptor |
| Forms | **react-hook-form** + **zod** (`@hookform/resolvers`) | Schemas live in `src/features/<x>/schemas.ts` |
| Token storage | **expo-secure-store** | Never AsyncStorage for the JWT |
| Images | **expo-image** | |
| Avatar picking | **expo-image-picker** → sent to our API as multipart (`PUT /users/me/avatar`) | No Cloudinary SDK or keys in the app. The API uploads to Cloudinary |
| Push notifications | **expo-notifications** + Expo Push Service | Candidates only. The app registers its Expo push token after login and removes it on logout. Tapping a notification opens the job. Android needs a development build (not Expo Go) and Firebase Cloud Messaging credentials uploaded to EAS |
| Google login | **@react-native-google-signin/google-signin** (native account picker, configured with the Google **web** client ID `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`) | The app sends the Google ID token + chosen role to `POST /auth/google`, and the API issues our JWT. Needs a development build |
| Dev builds | **expo-dev-client** + **EAS Build** (cloud, free tier) | Native features (Google login, push) don't run in Expo Go. In Expo Go the Google button is hidden and push registration is skipped, so everything else still works there |
| Styling | `StyleSheet` + theme tokens in `src/constants/theme.ts` | No UI kit unless one is added here |
| Fonts | **Bricolage Grotesque** (headlines) + **Figtree** (body), static `.ttf` files in `assets/fonts/` (Google Fonts, OFL), loaded with `expo-font` `useFonts` in the root layout | No `@expo-google-fonts/*` package. Families are referenced by name through `Fonts` in `theme.ts`; don't set `fontWeight` with them |
| Brand & splash | Logo mark + icons generated from one SVG (jade `#0B6E5F`, marigold `#F4A62A`). Native splash via the `expo-splash-screen` plugin, then the in-app `BrandSplash` overlay (reanimated) fades into the app | Changing icons or the native splash needs a new build |
| Animations | react-native-reanimated | |
| Icons | **expo-symbols** via `components/ui/icon.tsx` | SF Symbols on iOS, Material Symbols on Android. Register names in `Icons` |
| Lint | **ESLint** + `eslint-config-expo` (`npx expo lint`) | |

## API: `apps/api`
| Concern | Choice | Notes |
|---|---|---|
| Runtime | **Node.js** + **Express 5** | ESM TypeScript. Dev: `tsx watch`. Build: `tsup`. Env loaded with Node's `--env-file` |
| Database | **MongoDB** via **Mongoose 9** (local: `mongodb://127.0.0.1:27017/job-listings`) | Search uses an escaped, case-insensitive regex on title, company and location (partial words match). Switch to Atlas Search if the data grows |
| Auth | **JWT** (`jsonwebtoken`) + **bcrypt** for passwords | Google: verify the ID token with `google-auth-library` against `GOOGLE_WEB_CLIENT_ID`. Google accounts have no password; an existing email account is linked on first Google sign-in (Google verifies the email) |
| Push sending | Expo Push API over `fetch` (no SDK) | `POST https://exp.host/--/api/v2/push/send`, 100 messages per request. Tokens that come back `DeviceNotRegistered` are removed. New job → every candidate with a token; fine at this size, move to a queue if it grows |
| Validation | **zod** (schemas in each module, e.g. `modules/jobs/jobs.schemas.ts`) | Validate every request body/query |
| Bookmarks | **MongoDB** `Bookmark` collection (`user`, `job`, `createdAt`; unique on user+job) | Keep all app data in one database, not Firestore. Deleting a job must also delete its bookmarks |
| Config | `.env` + a zod-validated `src/config/env.ts` (no dotenv) | Copy `.env.example` to `.env` |
| Security | `helmet`, `cors`, `express-rate-limit` on auth routes (add with Auth) | |
| Logging | `morgan` (dev) | |
| File uploads | **multer** (memory storage, 5 MB limit, images only) | The API checks the file's real type from its first bytes, not only the mimetype |
| Image hosting | **cloudinary** (Node SDK, avatars only) | One env var, `CLOUDINARY_URL`. Optional in dev: avatar upload returns 503 until it's set |
| Testing | **Vitest** + **supertest** (+ `mongodb-memory-server`) | Roadmap step 8 |

## Cloudinary
Used **only** for avatar images (free plan, no card needed). Auth and data stay on our API/MongoDB.
- Only the API uploads, with the API key and secret from `CLOUDINARY_URL`. The app never sees Cloudinary keys.
- One image per user: public ID `avatars/<userId>`, overwritten on each upload. Cloudinary resizes it to at most 512×512 and serves it from its CDN. The versioned `secure_url` is saved in `user.avatarUrl`, so a new photo gets a new URL and old caches don't show the previous one.
- Removing the avatar deletes the image from Cloudinary and clears `avatarUrl`.

## Not using (on purpose)
Redux, AsyncStorage for tokens, Firebase (Storage and Firestore), NativeWind/Tailwind, Expo Go-only workarounds. Once we add native modules we test on a dev build.
