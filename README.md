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

The build output is in `dist/` and can be hosted on Cloudflare Pages, Netlify, Grok Build, or any static host.

### Cloudflare Pages / Netlify

- Build command: `npm run build`
- Output directory: `dist`
- SPA fallback is included (`public/_redirects` and `netlify.toml`)

## Quote requests

The `/book` form validates the request, shows a summary, and opens a pre-filled email to `kautospec@gmail.com`. Visitors can also copy the request. No server is required.

## Photos

Real shop photos live in `public/images/`. Remaining gallery cards are labeled **Photo slot ready** so they can be replaced later:

1. Drop a new image into `public/images/`
2. Point the matching item in `src/data/site.ts` at that file (`src: "/images/your-photo.jpg"`)

## Shop

- Phone: (907) 630-1486
- Email: kautospec@gmail.com
- Address: 41551 Wandering St Unit 4, Homer, AK 99603
