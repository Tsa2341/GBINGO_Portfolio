# G.BINGO Ltd — Company Website

The website of G.BINGO Ltd, a Kigali company supplying office materials, branding and printing, and IT solutions.

Visitors can browse the company's services, past projects and clients, and send a quote request. The team manages everything from the admin panel at `/admin`:

- **Content:** company details, services, projects and client logos.
- **Quote requests:** every request from the website lands in **Inbox → Quote Requests**, visible only to signed-in admins. Each one has a status (New, In progress, Quoted, Won, Lost), a resolved checkbox and internal notes, and the list can be searched and filtered. A notification email is also sent for each new request.

## Getting started

You need Node.js 24, pnpm and a local PostgreSQL.

```bash
createdb gbingo
cp .env.example .env
pnpm install
pnpm seed
pnpm dev
```

Before `pnpm seed`, fill in at least `DATABASE_URL`, `PAYLOAD_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`. The seed creates the first admin account and the starting content.

- Website: http://localhost:3000
- Admin: http://localhost:3000/admin (sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`)

Every setting is described in `.env.example`, including email (Mailjet or Gmail), media storage and analytics.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Run the site locally |
| `pnpm seed` | Create the first admin and load the starting content (re-running overwrites seeded content) |
| `pnpm test` | Run all tests (`pnpm test:unit`, `pnpm test:e2e`) |
| `pnpm lint` | Check the code |
| `pnpm build` | Production build |
| `pnpm payload migrate:create <name>` | Create a database migration after changing the content model |

## Deploying

The site runs on Netlify with a Neon Postgres database and Neon Object Storage for uploaded images.

1. Create a Neon project, and an Object Storage bucket with read/write credentials.
2. From your machine, with the production `DATABASE_URL`, `S3_*` values and admin credentials in your environment, prepare the database:
   ```bash
   NODE_ENV=production pnpm payload migrate
   pnpm seed
   ```
3. Import the repository in Netlify and add the environment variables from `.env.example` (a new `PAYLOAD_SECRET`, `DATABASE_URL`, `S3_*`, email settings and `NEXT_PUBLIC_SITE_URL`). Each deploy applies pending migrations and builds the site.
4. Sign in at `/admin` on the live site.

After going live, add the site to Google Search Console and submit `/sitemap.xml`.
