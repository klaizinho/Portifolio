# Guilherme Klai: Portfolio

Portfolio of Guilherme Klai, video editor (long-form YouTube, podcasts, trailers, reels, illustrated shorts), in English and Portuguese.
Built with **Next.js 15 + React 19 + TypeScript** and exported as a static site for **GitHub Pages**.

Live: https://klaizinho.github.io/Portifolio/

## Run it on your computer

```bash
npm install
npm run dev        # then open http://localhost:3000/Portifolio/
```

`npm run build` writes the finished static site to `out/`.

## Where things are

| What | File |
| --- | --- |
| Projects, posted videos and view counts, hero ring, kit, tracks | `lib/content.ts` |
| Every text in English and Portuguese | `lib/i18n-dict.ts` |
| The Premiere timeline drawn in "Under the video" | `lib/timeline.ts` |
| One component per section (hero, results, before/after, work...) | `components/` |
| Page order | `app/page.tsx` |
| Styles | `app/globals.css` |
| Videos and posters | `public/media/` |
| Thumbnails (one `.webp` per post or project) | `public/th/` (list them in `lib/thumbs.ts`) |

### Add a posted video

1. Add it to `POSTS` in `lib/content.ts` with its view count and link.
2. Put a thumbnail in `public/th/<key>.webp` and add the key to `lib/thumbs.ts`.
3. Optional: put the video in `public/media/<name>.mp4` (+ `<name>.jpg` poster) and map it in `MEDIA` so it plays on the site.

## Publishing

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages
(repository **Settings → Pages → Source: GitHub Actions**).

On GitHub Pages the site is served under `/Portifolio`. On Vercel (which sets `VERCEL=1`) it is served from the domain root.
To force a path, build with `BASE_PATH="..."`.
