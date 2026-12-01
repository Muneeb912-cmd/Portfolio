# Eman Muneeb — Portfolio

Portfolio of Eman Muneeb, Mobile Software Engineer in Lahore.

**Live:** https://muneeb912-cmd.github.io/Portfolio/

## Stack
React 18, Vite 5, Three.js (background, desktop only), plain CSS. The page is prerendered to static HTML at build time and hosted on GitHub Pages.

## Edit content
All text, projects, skills, experience, and links are in [`src/content.js`](src/content.js). The page, the terminal, and the structured data read from it.

- **Add a project:** add it to `featuredProjects` or `moreProjects`. Describe only what the repository actually does.
- **Add a photo:** put the file in `public/` and set `profile.photo` to its file name.
- **Social preview image:** `public/og-image.png` (1200×630) is a static file; update it if your name or role changes.

## Develop
```bash
npm install
npm run dev       # local development server
npm run lint
npm run build     # production build with prerendering and sitemap
npm run preview   # serve the production build
```

## Deploy
```bash
npm run deploy    # builds, then publishes dist/ to the gh-pages branch
```

## Structure
```text
src/content.js       Page content and metadata
src/sections/        Page sections
src/ui/              Terminal, background, and shared pieces
scripts/prerender.mjs  Writes HTML, metadata, JSON-LD, and sitemap into dist/
public/              Static files
```
