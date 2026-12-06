# Astralith Official Website

Official download portal and landing page for **Astralith** — the offline-first, monochrome celestial personal money management app for Android.

## Deploy on Vercel (1 Click)

1. Push this repository to GitHub (`dreverrse/astralith-web`).
2. Open [vercel.com/new](https://vercel.com/new) and import `dreverrse/astralith-web`.
3. Click **Deploy** (zero build configuration required — `vercel.json` serves `public/` automatically).

## Live Auto-Synced Releases

The Download button and Changelog automatically read the latest release from:
1. Supabase `public.app_releases` table (read-only public feed)
2. GitHub Releases API (`dreverrse/astralith-web/releases/latest`) fallback
