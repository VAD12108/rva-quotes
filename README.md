# RVA Quote Desk

Homeowner request site for Richmond City, Henrico, Chesterfield, and Hanover. Visitors submit a quote request. Leads are stored for the owner and shared with partner companies.

This site is not a contractor and does not impersonate a local company.

## Run locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:43123. The leads dashboard is at `/admin`.

Locally, data is stored in `.pglite/`. On the published app, data is stored in the app Postgres database.

## Add a niche

Add an entry to `src/lib/niches.ts`. The home page, navigation, landing page, and form are driven by that list.

## Admin

`/admin` is limited to a signed-in Grok Bot person. Public pages stay open.
