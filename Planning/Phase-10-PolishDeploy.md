# Phase 10 — Polish & Deploy

**Status:** ⬜ Not Started  
**Depends on:** All previous phases

---

## Objectives

Final integration, error handling, polish, and deployment.

## Steps

### Frontend Polish

- [ ] Global error handler for API errors (401, 403, 404, 500)
  - [ ] 401 → redirect to login
  - [ ] 403 → "Access denied" message
  - [ ] 404 → "Not found" page
  - [ ] 500 → "Something went wrong" page
- [ ] Global loading state composable (`useLoading`)
- [ ] `app/error.vue` — custom error page
- [ ] Loading skeletons on all pages
- [ ] Empty states on all list pages
- [ ] Verify all pages use correct layout
- [ ] SEO head tags (title, description) on all pages
- [ ] Favicon and logo assets
- [ ] Mobile responsiveness audit (375px, 768px, 1024px, 1440px)
- [ ] Cross-browser testing (Chrome, Safari, Firefox)
- [ ] RTL audit — every page checked in Arabic
- [ ] Dark mode audit — every page checked in dark mode
- [ ] Accessibility: keyboard navigation, focus states, ARIA labels

### Backend Polish

- [ ] `main.ts` finalized:
  - [ ] Global validation pipe
  - [ ] CORS for frontend domain
  - [ ] Helmet security headers
  - [ ] Global exception filter
- [ ] Rate limiting on `/auth/login`
- [ ] Request logging
- [ ] Health check endpoint: `GET /health`
- [ ] API response format consistent everywhere

### Testing (Final)

- [ ] Run ALL unit tests — 100% pass
- [ ] Run ALL e2e tests — 100% pass
- [ ] Manual QA pass: every feature tested in both AR+EN, light+dark
- [ ] Multi-tenant isolation verified (Clinic A ≠ Clinic B)
- [ ] Performance check: page loads < 2s, API < 500ms

### Deployment

- [ ] Frontend → Vercel
  - [ ] Connect to Git repo
  - [ ] Set environment variables
  - [ ] Verify build + deploy
  - [ ] Test custom domain (if ready)
- [ ] Backend → Railway
  - [ ] Connect to Git repo
  - [ ] Set environment variables (DATABASE_URL, JWT secrets, etc.)
  - [ ] Verify deploy + health check
- [ ] Database → Neon
  - [ ] Production database created
  - [ ] Run `prisma migrate deploy`
  - [ ] Run seed (or manual data entry)
- [ ] Storage → Supabase
  - [ ] Create storage bucket for uploads
  - [ ] Configure access policies
- [ ] DNS → Cloudflare (if custom domain)

### Documentation

- [ ] README.md updated with:
  - [ ] Full setup instructions
  - [ ] Demo credentials (doctor@demo.com / Demo1234!)
  - [ ] Environment variable documentation
  - [ ] Deployment guide
- [ ] Update Planning/Overview.md — all phases marked ✅

## Testing — Phase 10

### Full Regression

- [ ] Login → Dashboard → View stats
- [ ] Create patient → View profile → QR code
- [ ] Record visit → Payment auto-created
- [ ] Book appointment → See on calendar
- [ ] Import Excel → Patients created
- [ ] Scan QR → Portal loads (no login)
- [ ] Settings → Update clinic → Change password
- [ ] Logout → Redirected to login

### Production Smoke Test

- [ ] Frontend loads on Vercel URL
- [ ] Backend responds on Railway URL
- [ ] Login works with demo credentials
- [ ] Full CRUD cycle on production
- [ ] Portal accessible without auth

## Completion Criteria

App deployed and accessible. All features work in production. Demo clinic set up. README complete.

## Notes

_(Add decisions or issues encountered here)_
