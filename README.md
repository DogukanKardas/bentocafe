# Bento Cafe

A cinematic, single-page site for a Japanese omakase & teishoku restaurant in
Vancouver, with a lightweight admin CMS backed by Supabase.

- **Framework:** Next.js 16 (App Router) + React 19
- **Styling:** Tailwind CSS v4
- **Motion:** `motion` + `lenis` smooth scroll
- **Content store:** Supabase (`site_content` table, `jsonb` values)
- **Admin auth:** signed HTTP-only cookie (HMAC-SHA256)

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000. The admin panel is at `/admin`
(default login `admin` / value of `ADMIN_PASS`).

## Environment variables

| Variable                    | Required | Description                                            |
| --------------------------- | -------- | ------------------------------------------------------ |
| `ADMIN_USER`                | yes      | Admin panel username.                                  |
| `ADMIN_PASS`                | yes      | Admin panel password.                                  |
| `AUTH_SECRET`               | yes\*    | Secret for signing session cookies. `openssl rand -hex 32`. Required in production. |
| `SUPABASE_URL`              | yes      | Supabase project URL.                                  |
| `SUPABASE_SERVICE_ROLE_KEY` | yes      | Server-side service role key (secret).                 |

\* In production the app refuses to start a session without `AUTH_SECRET`.

The site runs on built-in default content if Supabase is not configured, but
admin edits cannot be saved until `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`
are present.

## Database setup

Run the migration in `supabase/migrations/` against your project (Supabase SQL
editor or CLI). It creates a single `site_content` table with RLS enabled and
**no policies** — all reads and writes go through the server using the service
role key; anonymous access is fully closed.

On the first successful admin login, missing content rows are seeded
automatically from the built-in defaults.

## Deploying to Vercel

1. Push the repo to GitHub and import it in Vercel.
2. Add all environment variables above in **Project → Settings → Environment
   Variables** (Production + Preview).
3. Deploy. The build command is the default `next build`.

## Security notes

- Session cookies are `httpOnly`, `sameSite=lax`, and `secure` in production.
- Login is rate-limited (5 attempts / 15 min per IP).
- Credential and cookie-signature checks are constant-time.
- Security headers (HSTS, `X-Frame-Options`, `X-Content-Type-Options`,
  `Referrer-Policy`, `Permissions-Policy`) are set in `next.config.ts`.
- `/admin` is disallowed in `robots.txt` and marked `noindex`.
- The Supabase service role key is only ever read on the server.
# bentocafe
