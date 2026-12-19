# tng-value-site
The Nicholson Group website

## Turning on the content editor (Sanity)

1. Create a free project at sanity.io/manage with a **private** dataset named `production`
   (private keeps the website leads stored there out of Sanity's public API; the site reads with the token).
2. In the project's API settings, add these CORS origins with **Allow credentials** on:
   `https://tngvalue.com`, `https://www.tngvalue.com`, `https://tng-value-dev-cabin-tech.vercel.app`, `http://localhost:3000`.
3. Create an API token with the **Editor** role.
4. In Vercel (project `tng-value`, Settings, Environment Variables, all environments):
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = the project ID
   - `SANITY_API_WRITE_TOKEN` = the Editor token (mark Sensitive)
5. Redeploy. The first build copies the site's current text, people, headshots and license
   certificates into Sanity (`scripts/seed-sanity.mjs`, runs once, never overwrites edits).
6. Invite Caleb as an **Editor** under Members. He edits at `/studio`; changes show in about a minute.

## Google Analytics and Search Console (optional, live site only)

- `NEXT_PUBLIC_GA_MEASUREMENT_ID` = the GA4 measurement ID (G-...). Loads only when
  `NEXT_PUBLIC_SITE_LIVE=1`, never on previews or `/studio`. The privacy page switches to
  Google Analytics wording automatically when it's set.
- `NEXT_PUBLIC_GSC_VERIFICATION` = the `content` value of Search Console's "HTML tag" method,
  or skip it and verify the domain with a DNS TXT record instead. Submit `/sitemap.xml` after.
