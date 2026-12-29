# Pressora — 3D Website Template Platform

WordPress-style template marketplace with iconic 3D themes: free + premium templates,
Google sign-in design, and an admin panel that controls which user can use which template.

## Run locally
```bash
npm install
npm run dev
```

## What's built (local demo)
- 3D landing page: floating browser mockups, orbs, tilt-on-hover template previews (pure CSS 3D)
- Template library: 8 templates, search, category + free/premium filters, live-preview modal
- Google login UI (demo): user + admin demo accounts
- Admin panel (`#/admin`): per-user premium template access on/off, template free/premium toggle, stats
- My Templates (`#/mine`): free + admin-unlocked templates for the signed-in user
- State persists in localStorage (`pressora_users`, `pressora_templates`, `pressora_current`)
- SEO: title/meta/OG/Twitter/JSON-LD in `index.html`, `public/robots.txt`, `public/sitemap.xml`
  (canonical domain is a placeholder `pressora.example.com` — replace on deploy)

## Before deploy (needs approval + setup)
1. Real Google OAuth: create a Google Cloud OAuth Client ID; verify ID tokens on a backend
   (e.g. Cloudflare Worker) and issue sessions. The current login buttons are demo-only.
2. Move users/access/templates from localStorage to a database (Supabase or Cloudflare KV/D1)
   so admin grants apply across devices and can't be edited by users.
3. Premium payment: JazzCash/Easypaisa manual unlock via admin panel first; gateway later.
4. Replace placeholder domain in SEO files, submit sitemap to Google Search Console.
5. Template downloads / site generation: each template needs a real downloadable theme package.
