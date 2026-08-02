# Vatsal Pitroda — Portfolio

React 18 + TypeScript + Vite + Tailwind CSS + lucide-react.

## Run locally

```bash
npm install
npm run dev
```

Open the printed localhost URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

Output goes to `dist/`.

## Deploy (free options)

**Vercel** — easiest for Vite projects:
1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: Vite. Click Deploy. Done.

**Netlify**:
1. Push to GitHub, or just drag the `dist/` folder (after `npm run build`) into
   [app.netlify.com/drop](https://app.netlify.com/drop) for an instant live link.

## Editing content

- **Project titles/descriptions/links** → `src/data/projects.ts`
  Several titles were guessed from the Streamlit URL slug (marked `guessedTitle: true`).
  Just edit the `title` and `description` strings — nothing else needs to change.
- **Certificates** → `src/data/achievements.ts` (PDFs live in `public/certs/`)
- **Photos** → `public/images/photo-base.png` (hero base) and
  `public/images/photo-reveal.jpeg` (spotlight reveal image)
- **Resume** → `public/resume/Vatsal_Pitroda_Resume.pdf`
- **Bio text** → `src/components/Bio.tsx`
- **Colors/fonts** → `tailwind.config.js`

## How the spotlight hero works

`src/components/Hero.tsx` layers two images. The top one (the "reveal" photo) is
clipped with a CSS `mask-image: radial-gradient(...)` centered on the cursor
position, which is tracked via `--x` / `--y` CSS custom properties updated on
`mousemove` (and `touchmove` on mobile). Only the area inside the circle shows
the second image — everywhere else shows the base image underneath.
