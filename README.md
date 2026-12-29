# Richmond Quotes

Home repair and maintenance requests for Richmond City, Henrico, Chesterfield, and Hanover. Visitors can send a short Quick Quote or a longer request for water damage and mold, roofing, foundation and crawl space, HVAC, gutter cleaning, or home cleaning. Requests may be shared with partner contractors.

After a request is saved, the confirmation page has an optional, unchecked box asking an independent insurance agent to contact the visitor about home and auto coverage. The site does not sell insurance and does not publish an agent name, license number, or brokerage name. Public questions can go to hello@rvaquotes.com.

## Run locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:43123. The leads dashboard is at `/admin`.

Locally, data is stored in `.pglite/`. With `DATABASE_URL` set, data is stored in Postgres. `SITE_URL` sets canonical, sitemap, and Open Graph URLs. If `SITE_URL` is unset, Grok Build keeps `https://rva-quotes.apps.grok.bot` and other hosts use `https://rvaquotes.com`.

Render deploy steps are in `DEPLOY.md`.

## Add a niche

Add an entry to `src/lib/niches.ts`. The home page, landing page, form, sitemap, and admin filter are driven by that list.

## Admin

`/admin` and the lead export stay locked until the owner password is set. Public pages stay open. The password is the `RVA_ADMIN_PASSWORD` secret. It is not stored in this repository.
