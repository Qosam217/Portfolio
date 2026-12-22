# Static Portfolio — Vue 3 + Vite (GitHub Pages Ready)

A static, database-free developer portfolio built with **Vue 3** and **Vite**, styled in full dark mode with an obsidian black, emerald green, and ocean blue palette.

## Structure

- **Floating Right Icon Sidebar** (`src/components/FloatingSidebar.vue`): Fixed icon-only dock on the right edge with hover tooltips and scroll-spy tracking (adapts to a floating bottom bar on narrow mobile screens).
- **01 · Summary** (`src/components/SummarySection.vue`): Two-column layout pairing the subject portrait with biography, key metrics, CV download, and social links.
- **02 · Experience** (`src/components/TimelineSection.vue`): Vertical timeline ordered newest-to-oldest from top to bottom.
- **03 · Projects** (`src/components/ProjectsSection.vue` + `src/components/ProjectModal.vue`): Horizontal swipe/drag slider with preview cards. Clicking any project opens a modal with a video preview player (local MP4/WebM or YouTube/Vimeo/Loom embed) and full project details.
- **04 · Education** (`src/components/TimelineSection.vue`): Matching vertical timeline ordered newest-to-oldest.

## Customizing Content

All text, links, images, and videos live in one static file:

- Edit `src/data/portfolio.js` to replace the dummy profile, experience, projects, and education items.
- Replace images inside `public/images/` and videos inside `public/videos/`.
- To use a YouTube/Vimeo/Loom embed instead of a local `.mp4`, set `videoType: 'embed'` and provide the embed URL in `videoUrl`.
- Replace `public/Adrian_Vance_Resume.txt` with your PDF CV and update `profile.resumeUrl`.

## Local Development

```bash
npm install
npm run dev
```

## Deploying to GitHub Pages

This project is pre-configured with `base: './'` in `vite.config.js` and an automated GitHub Actions workflow in `.github/workflows/deploy.yml`.

1. Push this repository to GitHub (default branch `main`).
2. Open **Repository Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` automatically builds and deploys `dist/` to GitHub Pages.
