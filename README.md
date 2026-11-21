# G.BINGO Ltd — Company Website

Next.js 16 + Tailwind CSS 4, Sanity CMS (embedded at `/studio`), GSAP + Motion + Lenis animations, and a quote form sent through Resend.

The site runs without any accounts: until Sanity is configured it uses the content in `src/lib/fallback.ts`.

## Develop

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. Copy `.env.example` to `.env.local` and fill in the values you have.

## Structure

| Path | Purpose |
|---|---|
| `src/app/(site)/page.tsx` | Home page (all sections) |
| `src/components/` | Sections: Hero, About, Services, Partners, Projects, WhyUs, Contact, QuoteForm |
| `src/lib/content.ts` | Fetches Sanity content (cached, tag `sanity`), falls back to `fallback.ts` |
| `src/sanity/schemaTypes.ts` | CMS content model: Company Settings, Services, Projects, Partners |
| `src/app/studio/` | Embedded Sanity Studio at `/studio` |
| `src/app/api/revalidate/` | Webhook endpoint that refreshes content after edits |
| `src/app/actions.ts` | Quote form server action (Resend) |

## Set up the CMS (free)

1. Create a project at https://www.sanity.io/manage (free plan), dataset `production`.
2. Put the project ID in `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. In the Sanity project → API → CORS origins, add `http://localhost:3000` and your live URL (allow credentials).
4. Visit `/studio`, sign in, and fill in Company Settings, Partners (with logos), Services and Projects.
   Empty lists keep showing the built-in content.
5. Instant updates: in Sanity → API → Webhooks, add a webhook to `https://<your-site>/api/revalidate`,
   trigger on create/update/delete, and set a secret equal to `SANITY_REVALIDATE_SECRET`.
   Without the webhook, content still refreshes within about an hour.

## Set up the quote form (free)

1. Create a Resend account and API key → `RESEND_API_KEY`.
2. `QUOTE_TO_EMAIL` = the inbox that receives requests.
3. Verify your domain in Resend and set `QUOTE_FROM_EMAIL`. Until then Resend only delivers to the account owner's own email.

If these are missing, the form shows a message asking visitors to call or WhatsApp.

## Deploy on Netlify (free)

1. Push to GitHub, then in Netlify: **Add new site → Import from Git** and pick the repo.
2. Netlify detects Next.js; `netlify.toml` sets `pnpm build`.
3. Add the environment variables from `.env.example` under **Site configuration → Environment variables**.
4. Add your live URL to Sanity CORS origins and point the webhook at it.
