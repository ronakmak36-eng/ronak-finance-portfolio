# Ronak Creative Finance Portfolio (React + Vite)

## Included
- React + Vite foundation
- GSAP + ScrollTrigger scroll choreography
- Lenis smooth scrolling
- Three.js interactive 3D hero sculpture
- Framer Motion project filtering and transitions
- SplitType kinetic typography
- Responsive layout

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code or a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local address printed by Vite.

## Important: preserve your existing project pages
Before deploying, copy these existing files from your old website into this project's `public/` folder:
- `ronak-profile.jpg`
- `company-analysis.html`
- `budget-planner.html`
- `compound-growth.html`
- `break-even.html`
- `company-comparison.html`
- `finance-guide.html`
- `stock-dashboard.html`
- `technical-analysis.html`
- `portfolio-tracker.html`
- `digital-marketing.html`
- `marketing-campaign.html`

The project links already point to those root-level paths. Files inside `public/` are served from the website root by Vite.

## GitHub + Vercel
1. Upload the contents of this project folder to your existing GitHub repository (not the outer folder itself).
2. Keep the existing project HTML pages and profile image in `public/`.
3. In Vercel, open your existing project > Settings > Build & Development Settings.
4. Framework preset: Vite
5. Build command: `npm run build`
6. Output directory: `dist`
7. Install command: `npm install`
8. Deploy.

If Vercel is already connected to your GitHub repository, pushing a commit should trigger a new deployment.

## Notes
- The 3D sculpture is generated locally with Three.js; no external 3D model is required.
- Google Fonts and the JavaScript libraries are loaded/installed as dependencies.
- Do not delete the old `index.html` until the new Vite version has successfully deployed and you have checked all project links.
