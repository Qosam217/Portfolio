# Personal CV Portfolio

A Dark Technical single-page CV and software engineering portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Motion**, **Supabase Storage**, and **Vercel**.

## Local Development

```bash
npm install
npm run dev
```

## Updating Personal Content

All personal information is isolated in `src/data/` so nothing is hardcoded in UI components:

- `src/data/profile.ts` — Name, title, statement, portrait path, and CV PDF path
- `src/data/skills.ts` — Categorized technical skills
- `src/data/experience.ts` — Experience timeline (newest first)
- `src/data/projects.ts` — Project showcase entries, media paths, and modal details
- `src/data/education.ts` — Academic/training cards and footer contact links

## Supabase Storage Setup

1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor.
2. Upload your media into the public `portfolio-media` bucket:
   - `profile/portrait.webp`
   - `resume/resume.pdf`
   - `projects/thumbnails/<project-id>.webp`
   - `projects/videos/<project-id>.mp4`
3. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

## Deploying to Vercel

1. Import this repository in Vercel (framework preset: **Vite**).
2. Add environment variables `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and optionally `VITE_ENABLE_ANALYTICS=true`.
3. Deploy — Vercel uses `vercel.json` and runs `npm run build`.
