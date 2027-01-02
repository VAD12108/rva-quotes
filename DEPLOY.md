# Deploy Richmond Quotes on Render

This puts the site on `https://rvaquotes.com` so Google can index it. The current Grok Build site at `https://rva-quotes.apps.grok.bot` can stay up until the new domain works.

Render deploys from GitHub, GitLab, or Bitbucket. It cannot read the private Origin repository directly. Use a **private** GitHub repository. Do not make that repository public: it is the site source, and lead backups must never be committed.

The Blueprint uses the paid Starter web service (`starter`, also called `0.5c-512mb`, about $7/month) and paid Basic Postgres (`basic-256mb`, also called `0.1c-256mb`, about $6/month), both in Virginia.

## 1. Put the code in a private GitHub repo

This agent cannot create a GitHub repository or push to GitHub. The connected GitHub account can be read, and `gh` is not signed in here. Create the repository yourself, and keep it private.

1. Sign in at [https://github.com](https://github.com).
2. Create a new repository named `rva-quotes`. Set visibility to **Private**. Do not add a README, license, or `.gitignore`.
3. On a computer that already has this project, push the Render-ready code to that repository's `main` branch. Replace `YOUR-GITHUB-USER` with your GitHub username:

```bash
git checkout cursor/rva-quote-redesign-6fd8
git remote add github https://github.com/YOUR-GITHUB-USER/rva-quotes.git
git push -u github cursor/rva-quote-redesign-6fd8:main
```

4. Confirm the private repository shows `render.yaml` at the top level.
5. In Render, connect that GitHub account so Render can read the private repository.

If the code is only on Origin, clone `https://origin.cursor.com/consigliere-dev/rva-quote-desk.git`, check out `cursor/rva-quote-redesign-6fd8`, then run the push above.

## 2. Create the Render services

1. Create a Render account at [https://dashboard.render.com](https://dashboard.render.com) and add a payment method. The free web service and free database are not used.
2. Click **New > Blueprint**.
3. Connect the private `rva-quotes` repository and select branch `main`.
4. When Render asks for `RVA_ADMIN_PASSWORD`, enter a password of at least 16 characters. Store it somewhere safe. It is not saved in the repository.
5. Apply the Blueprint. Render creates the database, runs migrations, and starts the web service.
6. Wait until the service shows **Live**. Open the `onrender.com` address and confirm the home page loads. Then open `/admin` and sign in with the password from step 4.

`SITE_URL` is already set to `https://rvaquotes.com`. `DATABASE_URL` is filled in from the database.

## 3. Buy the domain and add it in Render

1. Buy `rvaquotes.com` at the registrar you prefer. Do this only when you are ready.
2. In the Render service, open **Settings > Custom Domains**.
3. Add `rvaquotes.com` and `www.rvaquotes.com`. If you add the root domain, Render also adds `www` and redirects `www` to the root domain.

## 4. DNS records

Copy the service hostname from the Render dashboard. It looks like `rva-quotes.onrender.com`. Remove any `AAAA` records. Render does not use IPv6.

**Cloudflare DNS** (proxy status **DNS only** until the certificate is issued):

| Type | Name | Target |
| --- | --- | --- |
| CNAME | `@` | `rva-quotes.onrender.com` |
| CNAME | `www` | `rva-quotes.onrender.com` |

In Cloudflare, set **SSL/TLS** to **Full**. After Render shows the certificates as issued, the CNAME records can be switched to Proxied.

**Namecheap, or any DNS host that cannot CNAME the root:**

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `216.24.57.1` |
| CNAME | `www` | `rva-quotes.onrender.com` |

Use the real `onrender.com` hostname from your service, not the example above.

## 5. Verify

1. In Render, click **Verify** next to each custom domain. Wait until the certificate is issued.
2. Open `https://rvaquotes.com` and `https://www.rvaquotes.com`. The `www` address should redirect to `https://rvaquotes.com`.
3. Check indexing headers:

```bash
curl -sI https://rvaquotes.com/ | grep -iE 'HTTP/|x-robots'
curl -s https://rvaquotes.com/robots.txt
curl -sI https://rvaquotes.com/admin | grep -i x-robots
```

The home page response must not include `X-Robots-Tag: noindex`. `robots.txt` must allow `/` and disallow `/admin`. `/admin` must send `noindex`.

4. Submit `https://rvaquotes.com/sitemap.xml` in Google Search Console.
5. Leave the Grok Build site running until these checks pass.

## 6. Move existing leads

The live Grok Build dashboard can already export a CSV, but that CSV does not include photo files. To copy leads and photos:

1. From a machine that has this repository, export the current leads. The script signs in to the live admin and downloads each lead and photo. The Grok Build site does not need to be republished for this. The current dashboard returns up to 1,000 leads.

```bash
RVA_ADMIN_PASSWORD='your-current-admin-password' \
  node scripts/export-leads.mjs --admin-url https://rva-quotes.apps.grok.bot --out leads-backup.json
```

2. In the Render database page, copy the **External Database URL**. Then import:

```bash
DATABASE_URL='the-external-database-url' \
  node scripts/import-leads.mjs leads-backup.json
```

3. Sign in at `https://rvaquotes.com/admin` and confirm the leads and photos are there.
4. Delete `leads-backup.json` from the computer. It contains names, phone numbers, emails, and photos. Do not commit it.

The export file stays on your computer. The live Grok Build site keeps its current leads.

## 7. Optional alerts and analytics

These settings are optional. The site still saves leads if they are missing. Do not put the values in the repository.

On the Render web service, open **Environment** and add the variables below. After you add or change `NEXT_PUBLIC_GA_ID`, trigger a new deploy so the production build picks up the measurement ID.

| Variable | Required for | Example |
| --- | --- | --- |
| `LEAD_ALERT_EMAIL` | New-lead email alerts | the inbox that should receive alerts |
| `RESEND_API_KEY` | New-lead email alerts | `re_...` from Resend |
| `ALERT_FROM_EMAIL` | From address on those alerts | `alerts@rvaquotes.com` |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 | `G-XXXXXXXXXX` |

If `LEAD_ALERT_EMAIL` or `RESEND_API_KEY` is missing, the site skips the email and still saves the lead. `ALERT_FROM_EMAIL` defaults to `alerts@rvaquotes.com` when it is unset. If `NEXT_PUBLIC_GA_ID` is missing, the site loads no analytics script.

Leave `LEAD_ALERT_DRY_RUN` unset on Render. That variable is only for a local check that the alert path would send.

### Resend account, API key, and rvaquotes.com DNS at Porkbun

1. Create a free Resend account at [https://resend.com](https://resend.com). The free tier is enough for lead alerts.
2. In Resend, open **API Keys**, create a key with sending access, and copy it once. Paste that value into Render as `RESEND_API_KEY`.
3. In Resend, open **Domains** and add `rvaquotes.com`. Choose a sending region. Copy every DNS record Resend shows on the domain’s **Records** tab. The values are unique to this domain; do not invent them.
4. Sign in at [https://porkbun.com](https://porkbun.com), open **Domain Management**, and open the DNS records for `rvaquotes.com`.
5. Add each Resend record exactly as shown:
   - For a host such as `resend._domainkey.rvaquotes.com`, Porkbun usually wants the host `resend._domainkey`.
   - For a host such as `send.rvaquotes.com`, Porkbun usually wants the host `send`.
   - Keep the existing website records that point `rvaquotes.com` and `www` at Render. Do not replace those with the Resend records.
6. Back in Resend, wait until the domain shows as verified. Verification is often ready within 15 minutes and can take up to 72 hours.
7. Set `ALERT_FROM_EMAIL` to an address on the verified domain, such as `alerts@rvaquotes.com`. Resend will reject a from address on an unverified domain.
8. Set `LEAD_ALERT_EMAIL` to the inbox that should receive new-lead and insurance opt-in alerts.

Until the domain is verified, leave the Resend variables unset. A failed alert never blocks a saved lead.

### Google Analytics 4 measurement ID

1. Sign in at [https://analytics.google.com](https://analytics.google.com) and create a GA4 property for Richmond Quotes if you do not already have one.
2. Add a **Web** data stream for `https://rvaquotes.com`.
3. Copy the stream’s **Measurement ID**. It starts with `G-`.
4. Paste that value into Render as `NEXT_PUBLIC_GA_ID`.
5. Redeploy the Render service so the new build includes the ID.
6. In GA4, mark the `generate_lead` event as a key event if you want quote submissions counted as conversions. The site sends `generate_lead` with the service name only. It does not send the visitor’s name, phone number, or email.
