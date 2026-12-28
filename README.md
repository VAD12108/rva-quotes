# RVA Cover Prep

Free referral site for Richmond City, Henrico, Chesterfield, and Hanover. Visitors can send a short Quick Quote, a home-service request, or an insurance request. Leads are stored for the owner and may be shared with partner contractors or partner insurance agents and companies.

This site is not a contractor, an insurance company, or an insurance agent. It does not give quotes or insurance advice, and it cannot guarantee that an insurer will accept or renew a policy.

## Run locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:43123. The leads dashboard is at `/admin`.

Locally, data is stored in `.pglite/`. On the published app, data is stored in the app Postgres database.

## Add a niche

Add an entry to `src/lib/niches.ts` or `src/lib/insurance-niches.ts`. The home page, landing page, form, and admin filter are driven by that list.

## Admin

`/admin` is limited to a signed-in Grok Bot person. Public pages stay open.
