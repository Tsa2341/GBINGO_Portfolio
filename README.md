# G.BINGO Ltd — Company Website

Next.js 16 + Tailwind CSS 4 with Payload CMS built in (admin at `/admin`), Postgres, GSAP + Motion + Lenis animations, and a quote form that saves requests privately in the CMS and emails a notification through Mailjet or Gmail SMTP.

All site content comes from Payload. Pages are cached for up to an hour and refresh within seconds when content is edited in the admin. If content is missing, visitors see a maintenance page. If the database is unreachable while refreshing, the last cached page keeps being served.

## Requirements

- Node.js 24.22.1+ (pinned with Volta in `package.json`)
- pnpm
- PostgreSQL (local install for development)

## Develop

```bash
createdb gbingo          # once, on your local Postgres
cp .env.example .env     # then fill in DATABASE_URL, PAYLOAD_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
pnpm install
pnpm seed                # first time: creates the admin user and the starting content
pnpm dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin — sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

In development the database schema is synced automatically. Without S3 settings, uploads are stored in `./media`.

## Structure

| Path | Purpose |
|---|---|
| `src/app/(site)/` | Public website: layout, page, maintenance page (`error.tsx`) |
| `src/app/(payload)/` | Payload admin and API routes |
| `src/payload.config.ts` | Payload configuration (Postgres, Neon Object Storage) |
| `src/collections/` | Services, Projects, Partners, Media, Users, Quote Requests |
| `src/globals/Settings.ts` | Company Settings (contact details, mission, stats…) |
| `src/migrations/` | Database migrations for production |
| `src/lib/content.ts` | Loads site content (cached, tag `cms`) |
| `src/app/actions.ts` | Quote form: saves the request, then emails a notification |
| `scripts/seed/` | `pnpm seed`: starting content (`data.ts`) and partner logos |

## Quote requests

Requests from the website appear in the admin under **Inbox → Quote Requests**. They are private: only signed-in admin users can read them. Each request has a **status** (New, In progress, Quoted, Won, Lost), a **resolved** checkbox and internal notes. The list can be searched (name, organisation, email, phone, details) and filtered (e.g. status, resolved).

## Seeding

`pnpm seed` uploads the partner logos and creates or updates Company Settings, the services, partners and projects from `scripts/seed/data.ts`. Running it again updates those documents with the seed content, so only re-run it on purpose.

If the database has no users, it also creates the first admin from `ADMIN_EMAIL` and `ADMIN_PASSWORD` (at least 12 characters), and stops with an error when they are missing. Payload lets anyone create the first account at `/admin` while no user exists, so always seed before a database is reachable from a public site. Once a user exists, the admin variables are ignored and can be removed.

## SEO

- Metadata (title, description, canonical, Open Graph, Twitter, robots, verification) in `src/app/(site)/layout.tsx` and `page.tsx`; shared values in `src/lib/site.ts`. Set `NEXT_PUBLIC_SITE_URL` to the live domain.
- `robots.txt`, `sitemap.xml` and the web manifest come from `src/app/robots.ts`, `sitemap.ts` and `manifest.ts`; `/admin` and `/api` are disallowed and sent with `X-Robots-Tag: noindex`.
- Organization/LocalBusiness and WebSite structured data (JSON-LD) are built from Company Settings in `src/lib/jsonLd.ts`. Check them with Google's Rich Results Test after deploying.
- Social preview image: `src/app/(site)/opengraph-image.tsx`; icons: `src/app/icon.svg` and `apple-icon.tsx`.
- After going live, add the site to Google Search Console and Bing Webmaster Tools (set the verification codes) and submit `/sitemap.xml`.

## Analytics

Set `NEXT_PUBLIC_GTM_ID` (Google Tag Manager, configure GA4 inside it) or `NEXT_PUBLIC_GA_ID` (GA4 directly), and optionally `NEXT_PUBLIC_CLARITY_ID` (Microsoft Clarity). With any of them set:

- Google Consent Mode v2 defaults to **denied**; a cookie banner lets visitors accept or decline, and "Cookie settings" in the footer reopens it. Clarity receives the same choice through its consent API.
- Events sent: `generate_lead` (quote submitted), `form_start`, `quote_step`, `contact` (phone / email / WhatsApp clicks), `view_project`, `filter_projects`, `navigate_section`, `consent_update` and `web_vitals` (Core Web Vitals). In GA4, mark `generate_lead` as a key event.

## Accessibility

Skip link, labelled landmarks and headings, visible focus styles, labelled form fields with focus moved to each step, an accessible project dialog (focus trap, Escape, focus return), a pause button for the logo carousel, and reduced-motion support for all animations. The e2e suite runs axe (WCAG 2.2 AA) against the page, form, dialog and cookie banner.

## Tests

```bash
pnpm test:unit   # Vitest: email provider, analytics/consent, JSON-LD, robots/sitemap/manifest, quote action
pnpm test:e2e    # Playwright: content, SEO tags, quote flow + privacy, admin access, axe, keyboard, consent, mobile
pnpm test        # both
```

The e2e suite recreates a local `gbingo_test` database (needs the Postgres `createdb`/`dropdb` tools), migrates and seeds it, builds into `.next-e2e` and serves on port 3200. Uploads and email are disabled and third-party scripts are blocked during the run.

## Database changes

After changing collections or fields, create a migration and commit it:

```bash
pnpm payload migrate:create <name>
```

## Deploy on Netlify (free)

1. **Database:** create a free Neon project and copy its connection string.
2. **Media storage:** in the same Neon project, create an Object Storage bucket and credentials with
   `storage:read` and `storage:write` scopes. Note the branch's storage endpoint and region.
3. **Prepare the production database from your machine, before the first deploy**, with the Neon `DATABASE_URL`,
   the storage `S3_*` values (so the logos go to Neon storage) and the admin credentials set:
   ```bash
   NODE_ENV=production pnpm payload migrate
   pnpm seed
   ```
   This creates the tables, the first admin user and the starting content, so `/admin` is never open for sign-up.
4. Push to GitHub, then in Netlify: **Add new site → Import from Git**. `netlify.toml` runs the migrations, then builds.
5. Under **Site configuration → Environment variables**, add `DATABASE_URL` (Neon), a new `PAYLOAD_SECRET`,
   the `S3_*` storage values and the email values. `ADMIN_EMAIL` and `ADMIN_PASSWORD` are not needed there.
6. Sign in at `/admin` on the live site with the admin credentials.

## Email

Email is used for quote notifications (to `QUOTE_TO_EMAIL`) and admin password resets. Pick a provider with
`EMAIL_PROVIDER`; both send over SMTP through Payload's Nodemailer adapter (`src/lib/email.ts`).

| `EMAIL_PROVIDER` | Settings | Notes |
|---|---|---|
| `mailjet` | `MAILJET_API_KEY`, `MAILJET_SECRET_KEY`, `EMAIL_FROM_ADDRESS` | The sender must be verified in Mailjet. A Gmail sender fails DMARC alignment and may land in spam; a sender on your own domain (with Mailjet's SPF/DKIM records) avoids that. |
| `gmail` | `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Needs 2-Step Verification and an app password on that Google account. Sends from `GMAIL_USER`; personal accounts are limited to roughly 500 emails a day. |

`EMAIL_FROM_NAME` sets the sender name. With `EMAIL_PROVIDER` empty, no email is sent: quote requests are still
saved in the admin, and Payload prints its own emails (like password resets) to the server log.
