# Hakimi Glass & Aluminium website
React + Vite + Tailwind + Framer Motion + Lucide.

## Run
```
npm install
cp .env.example .env
npm run dev        # http://localhost:5173
npm run build      # also generates sitemap.xml and robots.txt
```
## Before launch (important)
1. Add real photos (see `src/assets/work/README.md`) and `docs/RESEARCH.md` open items.
2. Confirm phone, address and WhatsApp number in `src/data.js`.
3. Enquiry form: create a Supabase project, run `supabase.sql`, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Without them the form opens WhatsApp with the enquiry prefilled. View enquiries in Supabase Table Editor.
4. Set `VITE_SITE_URL` to your domain.
5. Edit canonical hours/logo into the JSON-LD in `index.html` once verified.

## Deploy on Vercel
Push to GitHub, import in Vercel (framework: Vite), add the three env vars, deploy. `vercel.json` handles SPA routing.
