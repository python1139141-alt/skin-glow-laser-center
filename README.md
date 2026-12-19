# Skin Glow & Laser Center — Mansehra

Sample website for **Skin Glow & Laser Center, Mansehra** (skin & laser clinic).
Built with **Next.js (App Router) + TypeScript**. No database, no backend —
appointments open WhatsApp with a pre-filled message to the clinic's number.

## Pages

- **Home** — hero, services, why-us, booking form + clinic hours, FAQ preview
- **Services** — list + a detail page per service (`/services/<slug>`)
- **About** — clinic story + doctor card
- **Appointment** — form that opens WhatsApp with the booking message ready
- **Contact** — address, Google Maps directions link, phone/WhatsApp, hours
- **FAQ** — common patient questions

## ✏️ Editing clinic details (the only file you need)

**`src/data/clinic.ts`** contains EVERYTHING: clinic name, phone, WhatsApp
number, address, timings, services, about text and FAQs. Edit that one file
and the whole site updates.

Items marked `[PLACEHOLDER]` are sample text (exact address, doctor name,
qualifications, prices). Replace them with the clinic's real information
before going live. Friday timing is set to "Call to confirm" until confirmed.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build (production check)

```bash
npm run build
npm start
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Skin Glow & Laser Center website"
git branch -M main
git remote add origin https://github.com/<your-username>/skin-glow-laser-center.git
git push -u origin main
```

(Create the empty repository on GitHub first, with the same name.)

## Deploy on Vercel

1. Go to https://vercel.com and sign in (GitHub login is easiest).
2. **Add New → Project**, import the `skin-glow-laser-center` repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables needed.
4. Click **Deploy**. Your site goes live on a `*.vercel.app` link.
5. Every future `git push` to `main` redeploys automatically — so to update
   the site, edit `src/data/clinic.ts`, commit, and push.

## Notes

- WhatsApp booking number is set in `src/data/clinic.ts` (`whatsappNumber`).
- Design: plum / rose / rose-gold theme, Playfair Display + Jost fonts.
- Remove `footerNote` in `src/data/clinic.ts` when the real site goes live.

## GitHub Pages deployment

This project is configured for GitHub Pages (public repo `skin-glow-laser-center`) via
`.github/workflows/deploy.yml`. Pushing to `main` builds a static export and
deploys it to https://python1139141-alt.github.io/skin-glow-laser-center/

The workflow sets `NEXT_PUBLIC_BASE_PATH=/skin-glow-laser-center` so asset paths work under
the repo subpath. Local development is unaffected: `npm run dev` serves at
http://localhost:3000/ as usual. If you build locally with
`NEXT_PUBLIC_BASE_PATH=/skin-glow-laser-center npm run build`, the exported `out/` must be
previewed under the `/skin-glow-laser-center/` path (e.g. serve the parent folder), otherwise
CSS/JS assets will 404.

One-time setup after creating the repo: Settings → Pages → Source:
"GitHub Actions".
