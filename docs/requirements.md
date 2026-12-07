# Job Listings App — Requirements

## Screens
| # | Screen | Scope |
|---|--------|-------|
| S1 | Onboarding | 3-slide intro, role select (candidate or recruiter) |
| S2 | Login / Register | Email/password + Google login, JWT stored securely |
| S3 | Home - Job Feed | Paginated listings, keyword search, category filter |
| S4 | Job Detail | Full job info, save to bookmarks, apply button |
| S5 | Post a Job | Form - title, description, salary, location, type |
| S6 | Saved Jobs | Bookmarked listings, remove from saved |
| S7 | Profile | Edit name, avatar upload (Cloudinary; originally Firebase Storage, switched because new Storage buckets need the paid Blaze plan), logout |

## Day-by-day plan
- Day 1: Boilerplate, Express setup, MongoDB schema, auth endpoints (register, login, JWT)
- Day 2: Frontend: Onboarding + Login screens. Backend: Jobs CRUD endpoints
- Day 3: Frontend: Home feed with search + pagination. Backend: search query + pagination
- Day 4: Job Detail screen, bookmarks, Post Job form
- Day 5: Saved Jobs screen, Profile screen, avatar upload
- Day 6: Push notifications setup, Google login integration, UI polish
- Day 7: Integration testing, edge cases, error states, loading states
