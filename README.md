# React + TypeScript + Vite

## Deploying to Hostinger managed Node.js (test.legalmate.uk)

Deploy the project source (not a `dist/`-only ZIP). Use the Node.js/Express runtime, build command `npm run build`, and start command `npm start` (entry file `server.js`). The server listens on the host-provided `PORT` and serves the built app for browser routes. Redeploy and open `/solicitors/12157` directly to verify. This deployment does not rely on `.htaccess`.

## Alternative: Apache/LiteSpeed web hosting

Run `npm run build`. In hPanel File Manager, upload the contents of `dist/`, including the hidden `.htaccess` file, to the document root for `test.legalmate.uk`. The rewrite file must sit beside `index.html`. If the host already has an `.htaccess`, merge the [SPA rewrite rules](./public/.htaccess) after any existing proxy or redirect rules. Open `/solicitors` directly and refresh to verify. No DNS changes are needed.

## Alternative: self-managed Nginx

Serve the contents of `dist/` from the site's document root. In the Nginx `server` block for `test.legalmate.uk`, merge the locations from [spa-routes.conf](./deploy/nginx/spa-routes.conf) with any existing matching locations; keep existing API proxy rules. Validate with `nginx -t`, then reload Nginx. Uploading the frontend build alone does not apply this server configuration.

To verify, open `/solicitor/login` directly and refresh: both requests should return the app with HTTP 200 without changing the URL. A missing `/assets/` file should still return 404.

## Client accounts

Set `VITE_API_BASE_URL` to the backend origin (default: `https://admin.legalmate.uk`). `/register` posts to `/api/register` with role `user`; `/verify` uses `/api/verify-email` and `/api/resend-otp`. After verification, `/login` exchanges email and password for a bearer token and opens `/my-account`.

## Public directory and editorial pages

Both directory search forms use `GET /api/locations/autocomplete` after two characters and a 300 ms pause. Selecting a suggestion preserves its coordinates in the results URL; submitting free text lets the backend resolve the place or postcode. Geographic searches request `GET /api/solicitors` with `radius` in miles (default 25) and default to `sort_by=nearest`. Nation-wide searches do not require distances. For radius searches, location matches returned without a distance remain visible and are labelled as unverified for the radius. Measured distances outside the radius are excluded.

Before release, the backend operator should apply the location migrations and run `php artisan solicitors:geocode`. Verify that a query near East Ham returns numeric `distance_miles` within the requested radius and that autocomplete distinguishes the London borough of Newham.

About, Privacy, Terms and FAQs read `/api/pages/{about,privacy,terms,faqs}`. Homepage sections and the footer reuse `/api/homepage/data`. The approved registered office is configured locally and no phone is published because the homepage payload currently contains obsolete contact details. Correct the CMS address and clear `support_phone` before handing those fields back to CMS control.

Basic information uses the authenticated user returned by login. Profile edits use the existing `PUT /client/profile` contract; the other tabs use `GET /client/account`. Failed requests do not display example records or report successful edits. Saved-list removal and appointment cancellation remain unavailable until their mutation contracts are confirmed.

## Solicitor accounts

`/solicitor/register` registers role `solicitor`. Email verification starts a bearer session and opens profile setup. Password recovery uses an emailed OTP, not a reset link. Setup saves each section through the same profile, services, fees and location APIs used in the portal. Finishing setup does not submit or publish the listing: the collection has no approval-submission endpoint.

`/solicitor/portal` requires a solicitor session. It loads dashboard metrics, reviews, enquiries, notifications and private account settings from `/api/solicitor/*`. The portal supports review refresh, enquiry status/outcome/private notes, notification read status, password change and server-side logout. Appointment management, individual review editing and remote session revocation are omitted because the collection does not support them.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
