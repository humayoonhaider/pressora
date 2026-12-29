# Pressora Deploy Tayyari

## 1. GitHub repo (USER ka step)
Muse ka GitHub App naya repo NAHI bana sakta (2026-12-20 ko 403 confirm hua tha).
Humayoon ko khud banana hoga:
1. github.com par **humayoonhaider** account se login
2. New repository → naam **pressora** → Public → bilkul empty (README/.gitignore/license add NA karo)
3. Muse ko batao, phir Muse approval card se saari files push kar dega

Push hone wali files (text only, dist/node_modules nahi):
index.html, package.json, vite.config.ts, tsconfig*.json, wrangler.toml,
.gitignore, .env.example, README.md, DEPLOY.md, src/*, public/*

## 2. Cloudflare deploy
- wrangler.toml tayyar hai: Worker naam `pressora`, static assets `./dist`, SPA routing.
- Cloudflare dashboard → Workers & Pages → Create → GitHub repo `pressora` connect karo
- Build command: `npm run build` · Deploy: `npx wrangler deploy`
- Live URL milega jaisa: `https://pressora.<tumhara-subdomain>.workers.dev`
- Deploy ke baad SEO placeholder `pressora.example.com` ko asal URL se badalna hai
  (index.html canonical/OG, public/robots.txt, public/sitemap.xml), phir dobara push.
- Phir Google Search Console mein site verify + sitemap.xml submit (user ka step).

## 3. Real Google login (Gmail login) setup
Abhi login DEMO hai. Real karne ke steps:
1. console.cloud.google.com → naya project "Pressora"
2. APIs & Services → OAuth consent screen → External → app naam Pressora,
   support email apna Gmail, save
3. Credentials → Create Credentials → OAuth Client ID → Web application
4. Authorized JavaScript origins mein live URL dalo:
   `https://pressora.<subdomain>.workers.dev` (aur local test ke liye `http://localhost:5173`)
5. Client ID copy karke `.env` mein: `VITE_GOOGLE_CLIENT_ID=...` (`.env.example` dekho)
   Client ID public hota hai, secret kabhi frontend mein nahi dalna.
6. Frontend mein Google Identity Services button lagana hai (Muse code karega
   Client ID milne ke baad), ID token backend/Worker par verify hoga.
7. Users + admin access localStorage se database (Supabase ya Cloudflare D1/KV)
   par le jana lazmi hai, warna admin grants sirf aik browser mein rahenge aur
   user khud edit kar sakega. Admin sirf Humayoon ka Gmail hoga.

## Order
Repo banao (user) → Muse push karega (approval) → Cloudflare connect (user/Muse guide)
→ live URL par SEO fix push → Google OAuth Client ID (user) → Muse real login + database lagayega
