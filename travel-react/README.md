# Travel React (Vite)

A clean React port of your static travel website with Swiper sliders and ScrollReveal animations. Ready for deployment.

## Quick start

1. Install dependencies

```powershell
cd .\travel-react
npm install
```

2. Copy assets (images and videos) from your current project into the React app public folder so paths like `/images/...` work:

```powershell
# From repo root
Copy-Item -Path .\images\* -Destination .\travel-react\public\images -Recurse -Force
```

3. Run dev server

```powershell
npm run dev
```

Open the printed local URL in your browser.

4. Build for production

```powershell
npm run build
npm run preview
```

## Features ✨

- **Responsive Design**: Mobile-first approach with clean breakpoints
- **Modern React**: Functional components with hooks (useState, useEffect, useRef)
- **Interactive Sliders**: Swiper.js integration for hero, about, and trips sections
- **Smooth Animations**: ScrollReveal animations matching original design
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation
- **SEO Ready**: Meta tags, sitemap.xml, robots.txt included
- **Clean Code**: Modular components, constants, proper state management

## Architecture

- **Global styles**: `src/styles.css` (ported and optimized from original CSS)
- **Components**: Organized by sections in `src/App.jsx`
  - Loader (preloader with timing)
  - NavBar (responsive navigation with smooth scroll)
  - Header (hero slider with custom controls)
  - About (content slider)
  - Service (tour information)
  - Discount (video background with play/pause)
  - Trips (coverflow slider with pagination)
  - More (destination showcase)
  - Newsletter (functional form with state management)
  - Contact (embedded map)
  - Footer (comprehensive links and gallery)
- **Assets**: Public folder structure for optimal loading

## Deploy

- Netlify: drag `dist/` or connect repo and set build command `npm run build` and publish directory `dist`.
- Vercel: import project, framework: Vite, build `npm run build`, output `dist`.
- GitHub Pages: build then push `dist` to `gh-pages` (use a GitHub Pages action or `vite-plugin-gh-pages`).

### Single Page App routing

A `_redirects` file is included in `public/` for Netlify to route all paths to `index.html`. Vercel handles SPA routing automatically.

## Customize

- Update copy and images in `public/images`.
- Modify navigation items in `NavBar` inside `src/App.jsx`.
- Tune Swiper settings where declared in `Header`, `About`, and `Trips` sections.

## License

This project is a port of your existing site for educational and deployment purposes.
