# KAFI. Portfolio

Vanilla HTML/CSS/JavaScript portfolio starter for `https://kafi.dev.bd/`. No React, Next.js, or build step.

## Important verification notes
- The public site could not be reliably inspected in this session (fetch/cache failure). Compare this package against the current production website before replacing it.
- Project statuses and case-study descriptions are intentionally cautious. Audit each repository/live app before changing them to “Completed”.
- Kafi TV and Netfox repo links need exact repository confirmation. The Kafi TV card currently links to the GitHub profile, not a guessed repo.
- `assets/resume/kafi-cv.pdf` is not included because no verified PDF was provided. Add the real PDF there before enabling download.
- No LinkedIn URL or education details were supplied; they are not fabricated.
- The contact form opens the visitor’s email app (mailto). WhatsApp +8801945312372 and Telegram @Abdullahalkafi1 are linked on every page.

## Structure
- HTML pages: home, about, projects, resume, contact, 404
- `projects/`: one page per project (18 total), generated from the project list in `js/projects-data.js`
- `css/`: tokens, global styles, components, animation, responsive rules
- `js/`: theme, shared navigation/footer, project data, filtering, reveal animations, form
- `sitemap.xml`, `robots.txt`

## Deploy to Vercel
1. Upload/push this folder to a new or existing GitHub repository.
2. Import the repository into Vercel. Framework preset: **Other** (static HTML).
3. Keep the domain `kafi.dev.bd` attached to the existing Vercel project or add it in Vercel Domains. Do not change DNS until Vercel confirms the required records.
4. Deploy. No environment variables are needed.

## Local preview
Static HTML. Run `python3 -m http.server` in this folder and open http://localhost:8000.

## Before launch checklist
- [ ] Review current `kafi.dev.bd` content and keep any accurate details that are missing here.
- [ ] Verify Kafi TV and Netfox repository URLs.
- [ ] Add real project screenshots under `assets/images/projects/` and update `js/projects-data.js`.
- [ ] Update project status/feature descriptions after source review.
- [ ] Optional: add a real CV PDF and link it from the resume page.
- [ ] Set up Resend + Vercel environment variables.
- [ ] Test all pages, internal links, form API, keyboard navigation, dark mode, reduced motion, mobile widths, and 404.
- [ ] Run Lighthouse and fix any regressions; 90+ scores are goals, not guaranteed.
- [ ] Confirm domain/SSL and canonical URL behavior after deployment.

## Notes
- Theme preference uses `localStorage`, and first render uses saved preference or OS preference.
- Contact endpoint includes server-side validation, origin allowlist, honeypot, and length limits. Add rate limiting (e.g. Vercel Firewall/Upstash) before public launch for stronger abuse protection.
- `vercel.json` enables clean URLs; test project detail URL rewrite behavior after deployment. If clean URLs do not resolve in your chosen setup, add explicit rewrites or link to `.html` paths.


## Reference-design update (Nov 2026)
The homepage was redesigned to follow the supplied KAFI cream/forest-green portfolio reference. The portrait assets `assets/images/kafi-hero-reference.jpg` and `assets/images/kafi-about-reference.jpg` are crops from the user-provided reference image and are placeholders; replace them with your original portrait photos before publishing for best quality. Homepage uses `css/reference-home.css` and `js/reference-home.js`.

**Important:** This ZIP is an updated version of the previously generated portfolio scaffold, not a verified modification of the live website source. Review live URLs, project links, CV PDF, and contact API configuration before deploying.


## Personal photo
The hero currently uses `assets/images/profile-placeholder.svg` because a verified personal portrait was not available in this build. Replace it with your own photo at `assets/images/profile.webp` and update the hero image path in `index.html` to `/assets/images/profile.webp`. Use a clear portrait crop (roughly 4:5 or 3:4) for best results.

## Project covers and links
Project cards use lightweight local SVG cover art in `assets/images/projects/`. Replace any cover with project screenshots by updating the `image` property in `js/projects-data.js`. Confirm each live/demo URL before deployment.


## GitHub Pages
All paths are relative and links use `.html`, so the site works on GitHub Pages (user or project site), and when opened directly from a file manager. No server or build step. The contact form opens the visitor's email app (mailto); no backend is needed. Settings > Pages > Deploy from branch > `main` / root.
