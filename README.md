# my-3d-website

An interactive 3D website built with Next.js (App Router), React Three Fiber, drei and Supabase. Deployed on Netlify from the `main` branch.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase values
npm run dev
```

Open http://localhost:3000.

## Supabase

The guestbook uses the table in `supabase/migrations/0001_init.sql`. Run it in the Supabase SQL editor (or apply it as a migration). If the env vars are not set, the site still runs and the guestbook shows as off.

## Netlify

Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` under Site settings > Environment variables. Netlify detects Next.js automatically.
