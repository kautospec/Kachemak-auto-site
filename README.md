# Kachemak Auto Specialties

Public website for Kachemak Auto Specialties in Homer, Alaska. Static React app — no login, no paid backend.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The build output is in `dist/` and is served by the Cloudflare Worker in `worker/index.ts`. `npm run build` first generates any missing or out-of-date responsive WebP variants in `public/images/`, then prerenders `/`, `/services`, `/gallery`, `/about`, `/contact`, and `/book` to static HTML for crawlers and link previews.

### Cloudflare Workers

- Build command: `npm run build`
- Output directory: `dist`
- Worker entry: `worker/index.ts`
- SPA fallback is handled by `wrangler.jsonc` (`not_found_handling: "single-page-application"`)

## Quote requests

The `/book` form validates the request and posts it to `/api/quote`. The Worker emails the shop at `kautospec@gmail.com` through the Cloudflare `send_email` binding. Visitors can still copy the submitted request after it is sent.

## Photos

Real shop photos live in `public/images/`. Remaining gallery cards are labeled **Photo slot ready** so they can be replaced later:

1. Drop a new image into `public/images/`
2. Run `npm run build` (or `npm run optimize-images`) to generate responsive WebP variants. The production build does this automatically, including Cloudflare deploys.
3. Register the image in `src/data/images.ts` and point the matching item in `src/data/site.ts` at the original file (`src: "/images/your-photo.jpg"`)

`npm run optimize-images` skips sources whose contents and settings have not changed, so local rebuilds stay quiet in git. Pass `--force` to rewrite every variant: `npm run optimize-images -- --force`.

## Shop

- Phone: (907) 630-1486
- Email: kautospec@gmail.com
- Address: 41551 Wandering St Unit 4, Homer, AK 99603
