# WRAPSTREET — Next.js restaurant site

The WRAPSTREET restaurant template, converted from static HTML to a [Next.js](https://nextjs.org) (App Router, TypeScript) app. Every page is pre-rendered as static HTML, so it is fast and deploys to Vercel with zero configuration.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, click **Add New → Project** and import the repository.
3. Keep the defaults (Framework: Next.js, Build command: `next build`) and click **Deploy**.

Or from the command line: `npx vercel` (preview) / `npx vercel --prod`.

Old `.html` URLs (e.g. `/menu.html`) permanently redirect to the new routes (`/menu`).

## Project structure

| Path | What it is |
| --- | --- |
| `app/layout.tsx` | Shared shell: loader, header, footer, chat, cookie notice, site title template |
| `app/page.tsx`, `app/<page>/page.tsx` | One route per page: `/`, `/about`, `/menu`, `/locations`, `/franchise`, `/catering`, `/rewards`, `/gift-cards`, `/careers`, `/blog`, `/blog-post`, `/faqs`, `/contact`, `/privacy`, `/terms` |
| `app/globals.css` | All styles. Colours and font names are in `:root` at the top |
| `components/Header.tsx` | Header + mega menu (highlights the current page) |
| `components/Footer.tsx` | Footer, newsletter, chat bubble, cookie notice |
| `components/SiteEffects.tsx` | All interactions (slider, rails, filters, FAQ, reveal-on-scroll, page wipe, forms…) |
| `components/Loader.tsx` | Intro loader, first page of a visit only |
| `public/assets/` | Images, fonts and videos |
| `docs/website-image-prompts.pdf` | Guide for generating the placeholder images |

## Customising

- **Images:** every file in `public/assets/img` is a labelled placeholder at its final size. Overwrite it with a file of the same name — no code changes needed.
- **Videos:** put the `.mp4` files in `public/assets/video`, then set `USE_VIDEOS = true` at the top of `components/SiteEffects.tsx`.
- **Brand name:** find and replace `WRAPSTREET` across `app/` and `components/`.
- **Colours / fonts:** `:root` at the top of `app/globals.css`.

## Not connected yet

- Forms and the newsletter show a "thanks" message but send nothing — see the "Forms" section in `components/SiteEffects.tsx` (a Next.js Route Handler or Server Action is the natural place to add a backend).
- EN/FR only switches the active state; no French text is included.
- Chat, map, order, cookie consent and social links are placeholders.

## Fonts

Free, SIL Open Font Licence (see `public/assets/fonts`): Saira Extra Condensed (headings), Saira Condensed (body), Gloria Hallelujah (handwritten notes).
