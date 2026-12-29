# Richmond Quotes

Licensed local property and casualty site for Richmond City, Henrico, Chesterfield, and Hanover. Visitors can send a short Quick Quote, a home-service request, or an insurance quote request. Insurance quotes are handled by the licensed agent through the brokerage. Home-service requests may be shared with partner contractors.

Quotes and coverage are subject to underwriting and carrier approval. A carrier is not guaranteed to accept or renew a policy. The footer shows “Licensed P&C agent, License #1475894.” The site does not publish an agent name, NPN, or brokerage name.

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

`/admin` and the lead export stay locked until the owner password is set. Public pages stay open. The password is the `RVA_ADMIN_PASSWORD` secret. It is not stored in this repository.
