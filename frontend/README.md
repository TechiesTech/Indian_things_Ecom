# Indian Things Storefront

The customer storefront is a React and Vite application organized by app shell, layouts, customer features, and shared UI.

## Run locally

```sh
npm install
npm run dev
```

The Vite development server proxies `/api` requests to `http://localhost:8080` by default. Set `API_PROXY_TARGET` to use a different local backend, or set `VITE_API_URL` in `.env.local` when the frontend should call an API directly. Direct cross-origin calls require the backend's `FRONTEND_ORIGINS` setting to include the storefront origin; cross-site deployments also need `SESSION_COOKIE_SAME_SITE=none` and `SESSION_COOKIE_SECURE=true`.

Sign-in and registration use password-based backend endpoints at `/api/auth/login` and `/api/auth/register`. Authentication is maintained with an HTTP-only server session cookie.

## Validate

```sh
npm run lint
npm run build
```

## Source structure

- `src/app/`: app entry, providers, route definitions, and shared store
- `src/layouts/`: customer application shell
- `src/features/auth/`: sign-in form and page
- `src/features/user/`: customer home, product, cart, checkout, order, profile, and address flows
- `src/shared/`: reusable customer-facing components
- `src/styles/`: global Tailwind styles

Vendor and admin features are not part of this storefront migration.
