# ShopEase final project audit

Audit scope: source tree in this workspace, local Vite application, supplied assignment criteria, and checks recorded below. No Git repository, shared remote, partner identity, or deployment account was supplied.

## Functional requirements F1–F12

| Criterion | Status | Evidence and explanation | How to verify | Limits |
|---|---|---|---|---|
| F1 Component UI | PASS | Reusable layout, product filters/list/card/image, modal, common controls and state components; props and callbacks compose the UI. `src/components/`, `src/pages/`, `src/contexts/`, `src/hooks/` | Inspect `ProductList.jsx`, `ProductCard.jsx`, `MainLayout.jsx`; `npm run lint` | No formal component inventory count is automatically enforced. |
| F2 useState | PASS | Search input, form fields, modal, selectors, notifications and interactions use state; collections update immutably and list keys use product IDs. `src/pages/CatalogPage.jsx`, context files, `src/components/common/Modal.jsx` | `npm test`; inspect map keys and context reducers/actions | UI interactions covered by tests; not every control has an individual test. |
| F3 useEffect | PASS | Fetch lifecycle, abort cleanup, debounced timer cleanup, storage syncing, event-listener cleanup and page title update. `src/hooks/useFetch.js`, `useDebounce.js`, `src/components/MainLayout.jsx`, contexts | `npm test`, inspect cleanup and dependencies | Browser storage can be unavailable under restrictive browser settings. |
| F4 Context API | PASS | Theme, auth, cart, favourites and notifications providers expose custom hooks and shared state. `src/contexts/` | Tests and cross-route UI flow | Demo auth is local only; there is no server identity. |
| F5 React Router | PASS | BrowserRouter, shared layout, public/protected routes, dynamic product IDs, wildcard 404, active navigation, `Link`, `useNavigate`, and URL-backed catalog search/filter/sort. `src/routes/AppRoutes.jsx`, `src/components/ProtectedRoute.jsx`, `src/pages/CatalogPage.jsx` | Open routes directly in local preview and test refresh/back; integration tests cover protected redirect and product route | Full browser direct-refresh/back matrix was not recorded for every route in this final run. |
| F6 Controlled forms | PASS | Registration, login and checkout use controlled fields, validation, inline feedback, disabled submit, accessible error references and reset handlers. `RegisterForm.jsx`, `LoginPage.jsx`, `CheckoutPage.jsx` | `npm test`; manually blur invalid fields, correct them, reset, and submit valid data | Login/checkout are demo flows without server submission. |
| F7 REST API | PASS | Vite JSON-backed `GET /api/products` and `/api/products/:id`, fetch client, loading/error/empty UI, abort and retry. `vite.config.js`, `src/services/api.js`, `src/hooks/useFetch.js` | `npm test` API cases; local `npm start`, disable/fail endpoint to inspect error | API exists only under Vite dev/preview and needs a serverless/server implementation for static hosting. |
| F8 Custom Hooks | PASS | `useFetch` is used by catalogue and product detail; context hooks wrap shared providers. `src/hooks/`, `src/contexts/` | Search `useFetch(` and custom hook imports | `useDebounce` is currently used by the catalogue search only. |
| F9 Performance | PASS | Memoized filtering/categories, stable callbacks, memoized list/cards, debounced search. `CatalogPage.jsx`, `ProductList.jsx`, `ProductCard.jsx`, `useDebounce.js` | Inspect dependencies; Lighthouse and production build | Gains depend on list size and unchanged props; no profiling claim is made. |
| F10 Advanced pattern | PASS | Compound Accordion is composed in the real product detail interface. `src/components/common/Accordion.jsx`, `src/pages/ProductPage.jsx` | Open a product and operate accordion | Pattern is demonstrated in one route. |
| F11 Responsive layout | PARTIAL | Local production preview checked at 14 route URLs and widths 360, 768, 1280 px; measured document width matched viewport in all 42 route/width checks. Protected routes redirected guests to login. | Directly open route list in browser responsive mode and compare `scrollWidth` with viewport width | Modal-open and all interactive states were not individually checked at all widths; visual overlap and text clipping still merit a final human review. |
| F12 Accessibility | PARTIAL | Landmarks, skip link, labels, alt text, visible focus, modal Escape/focus trap/return; Lighthouse Accessibility 100/100. `MainLayout.jsx`, `Modal.jsx`, form files | `npm test`, Lighthouse, keyboard core path | Contrast of every text/theme pair was not separately measured; score does not prove complete WCAG AA conformance. |

## Additional requirements

| Requirement | Status | Evidence / limitation |
|---|---|---|
| ProtectedRoute | PASS | `src/components/ProtectedRoute.jsx`, route config; guest login redirect interaction test. |
| useSearchParams | PASS | Catalogue search, category and sort persist in query string. |
| document.title | PASS | `src/components/MainLayout.jsx` updates title by route. |
| handleReset | PASS | Registration, login and checkout expose reset handlers and buttons. |
| localStorage | PASS | Theme, session, cart, favourites and demo orders persist locally. |
| No unrelated lab stubs | PASS | Active `src/` tree is ShopEase-specific; old reference materials moved outside the project. |
| Automated tests | PASS | 21 tests passed across 5 test files; includes registration and login feedback/reset plus checkout blur validation/reset. |
| ESLint | PASS | `npm run lint` completed without errors in final verification. |
| Build | PASS | `npm run build` completed; Vite reports two non-blocking React Router `use client` bundling notices. |
| Git workflow | FAIL | Workspace is not a Git repository. Cannot verify 15 recent commits, pair history, feature branch, or merged PR. No commits were invented. |
| README | PASS | English README now includes all 18 requested headings and local API/deployment limitation. |
| PDF report | PASS | 4–6 page report regenerated from current implementation and real verification values. |
| Presentation | PASS | Nine-slide English deck exists in the connected presentation workspace. |
| Lighthouse | PASS | Lighthouse 13.9.1 at 412 × 823 on local production preview: Performance 100, Accessibility 100, Best Practices 100, SEO 100. |
| Team/public URL | FAIL | Partner names, verified contribution split, shared repository, and public URL were not supplied. |

## Scoring estimate

Using the supplied weights, current evidence supports **69/80** across the measurable categories before the oral defense:

| Rubric group | Weight | Evidence-based estimate |
|---|---:|---:|
| F1–F8 | 25 | 23 |
| F9–F10 | 10 | 10 |
| Code quality and Git | 10 | 5 (code checks pass; Git workflow unverified and repository absent) |
| Responsive and accessibility | 15 | 12 (all 14 routes sampled at all widths without horizontal overflow; full modal state and contrast matrix incomplete) |
| Testing | 10 | 9 (automated suite passes; coverage is not exhaustive) |
| Documentation | 10 | 10 |
| Oral defense | 20 | Not observed; excluded from estimate |

This estimate is provisional. The measurable non-oral categories sum to **69/80**; the oral defense is **not yet assessed (0–20 points remain)**. A final numeric total cannot be responsibly assigned before the defense. If a single conservative placeholder is needed, it is **69/100 before oral-defense credit**, not a predicted final grade.

## Final verification record

Commands run after the current source edits:

```text
npm install — completed; managed npm skipped the optional `fsevents` install script
npm test — 21 passed across 5 files
npm run lint — passed without errors
npm run build — passed; two non-blocking React Router `use client` notices
npm audit --offline — 0 known vulnerabilities
```

Manual evidence already recorded: mobile keyboard path through skip link, menu, search, cart, protected login redirect and checkout validation; modal keyboard behavior is also covered by automated tests. Browser route/width sampling covered 14 URLs at 360, 768 and 1280 px with no measured horizontal overflow, and zero console errors or warnings on the restored preview page.

## Manual items before submission

1. Add both students' confirmed names, shared repository URL, and factual contribution split.
2. Meet the real Git history / feature branch / merged PR requirements in the shared repository; do not manufacture history.
3. If a public demo is required, deploy the app together with a working API endpoint and retest it.
4. Perform the complete route-by-route responsive and contrast checks, then update the report with those results.
5. Rehearse and complete the oral defense; its 20 rubric points are not assessable from source files.
