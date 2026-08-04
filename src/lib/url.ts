// Prepends Vite's configured base path (e.g. '/' on Vercel, '/portfolio/' on GitHub Pages)
// so that absolute-looking paths like '/images/photo.png' resolve correctly no matter
// where the site is hosted.
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL // trailing slash guaranteed by Vite
  return base.replace(/\/$/, '') + path
}
