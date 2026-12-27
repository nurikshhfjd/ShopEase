# ShopEase

## Project Overview

ShopEase is a responsive single-page storefront built for the SFT6311 Front-end Development final project. Users can discover products, filter the catalogue, save favourites, manage a cart, and submit a local demo delivery order.

## Target Users

Shoppers using a phone, tablet, or desktop browser who want a straightforward product catalogue and cart demonstration.

## Main Features

- Search, category filters, sorting, and URL-preserved catalogue state.
- Product details, favourites, quantity controls, cart, and order confirmation.
- Registration and sign-in demo, protected profile and checkout routes.
- Light/dark theme and browser-persisted cart, favourites, session, and orders.
- Responsive navigation, validation feedback, and keyboard-operable modal.

## Technology Stack

React, React Router, Vite, JavaScript, CSS, Vitest, React Testing Library, `user-event`, and ESLint. No external runtime API key is required.

## Project Structure

```text
src/
  components/       shared layout, forms, product UI, common controls
  contexts/         auth, cart, favourites, theme, notifications
  hooks/            useFetch, useDebounce
  pages/            route-level screens
  routes/           route declarations
  services/         fetch API client and endpoint definitions
  tests/            unit, component, API, and interaction tests
  utils/            pure product filtering and sorting
public/             product JSON and static assets
```

## Installation and Running

Requires Node.js 20+ and npm.

```bash
npm install
npm start
```

Open the local URL printed by Vite. `npm run dev` is also supported. `npm run build` creates the production bundle; `npm run preview` serves that bundle locally with the Vite mock API enabled.

## Available Routes

| Route | Purpose | Access |
|---|---|---|
| `/` | Home | Public |
| `/products` | Searchable, filterable catalogue | Public |
| `/products/:id` | Product detail | Public |
| `/favorites` | Saved products | Public |
| `/cart` | Cart and quantity changes | Public |
| `/checkout` | Delivery form | Protected |
| `/success` | Order confirmation | Protected |
| `/login`, `/register` | Local demo account forms | Public |
| `/profile`, `/profile/orders`, `/profile/settings` | Account pages | Protected |
| `/about` | Project information | Public |
| `*` | Not found | Public |

## REST API

The product screens call `fetch` through `src/services/api.js`. During Vite development and preview, `vite.config.js` serves `GET /api/products` and `GET /api/products/:id` from `public/data-products.json`; missing IDs return 404 and unsupported methods return 405. `useFetch` exposes loading, error, retry, and abort behavior. This API is a local Vite plugin, not a production backend or static-host function. Deploying to a plain static host requires a compatible serverless/API implementation; local launch remains the verified option.

## State Management

Local form and view state use React state. Theme, account, cart, favourites, and notifications use separate Context providers and custom context hooks. Cart totals and item counts derive from current cart data. Theme, cart, favourites, session, and demo orders persist in `localStorage`.

## Custom Hooks

- `useFetch` is used by catalogue and product detail screens. It cancels stale requests with `AbortController` and exposes `refetch`.
- `useDebounce` delays catalogue search URL updates and clears its timeout during cleanup.
- Each context exports a guarded custom hook such as `useCart` and `useAuth`.

## Performance Optimizations

`CatalogPage` memoizes category and filtered/sorted product calculations with `useMemo`; it stabilizes child callbacks with `useCallback`. `ProductList` and `ProductCard` use `React.memo` so unchanged props can skip work. Catalogue search is debounced to avoid writing every keystroke to the URL.

## Advanced React Pattern

The product detail page composes `Accordion`, `Accordion.Item`, `Accordion.Title`, and `Accordion.Content`. The compound parts share open-state through the parent context while the page controls their content and composition.

## Automated Testing

```bash
npm test
npm run lint
npm run build
npm audit
```

Tests cover pure product utilities, API responses, product-card behavior, modal keyboard behavior, and shopping flows. See the verified test count in `AUDIT.md`; this README avoids pinning a count that can become stale after a test change.

## Accessibility and Responsive Design

The shared layout provides semantic landmarks, a skip link, labelled navigation, visible focus styles, and responsive mobile navigation. Form controls have labels and connected inline errors. The modal supports Escape, focus trapping, and focus restoration. Fourteen route URLs were checked on the local production preview at 360, 768, and 1280 CSS pixels; none had measured horizontal overflow. The modal-open and every interactive state still need a human visual review at all widths. The recorded Lighthouse run is documented in `AUDIT.md`.

## Screenshots

![ShopEase home page, mobile view](docs/ShopEase_Homepage_Mobile.jpg)

Captured on the local production preview at 412 × 823 CSS pixels.

## Team Contributions

The partner names, shared repository, and individual contribution split have not been provided. Add verified details before submission; no names or contribution claims are inferred here.

## Known Limitations

- The product API runs through Vite locally and is not included in a plain static deployment.
- Authentication, saved orders, and shopping state are browser-local demos; there is no server account database, payment processor, or order backend.
- No public deployment URL or shared Git repository was supplied.

## External Libraries and Credits

Runtime: React, React DOM, React Router, and Vite. Development and verification: ESLint, Vitest, React Testing Library, `user-event`, and jsdom. Product data and interface assets are part of this project; no external API credentials are used.
