# Our Little Universe ❤️

A cinematic, mobile-first New Year 2027 digital scrapbook and surprise website built with **React**, **Vite**, **Framer Motion**, and **Lucide React**.

## Included Chapters & Experiences

1. **Chapter 01 — The Invitation:** Velvet burgundy opening screen with blooming rose, floating petals, and music start trigger.
2. **Chapter 02 — Our Story:** Chronological Polaroid timeline (September–December 2026) with period filters and uncropped detail modal.
3. **Chapter 03 — Flowers For You:** Interactive botanical flower garden plus a portal to the photorealistic **Garden Walk** experience.
4. **Chapter 04 — Our Little Cinema:** 16-reel video theater (`Prev`/`Next`, live thumbnail cards, automatic music ducking) and 35mm photo roll lightbox.
5. **Chapter 05 — Memory Diary:** Interactive wax-sealed paper diary cards.
6. **Chapter 06 — A Letter For You:** Animated wax-seal envelope with grapheme-safe handwritten typewriter reveal.
7. **Chapter 07 — Happy New Year 2027:** Midnight sky with subtle fireworks, floating Polaroids, and interactive wish burst button.
8. **Garden Walk (`/#garden-walk`):** Full-screen photorealistic walk-through rose garden with dolly-zoom depth, floating fireflies, foreground petals, interactive bloom notes, and Auto-Walk mode.

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy to GitHub & Vercel

1. Push this repo to a **private** GitHub repository:
   ```bash
   git remote add origin https://github.com/<your-username>/<private-repo>.git
   git push -u origin main
   ```
2. Import the repository on [Vercel](https://vercel.com/new):
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`

> **Privacy note:** `index.html` and `vercel.json` include `noindex, nofollow, noarchive` and `Referrer-Policy: no-referrer`, and there is zero tracking or analytics. However, an unguessable URL is **not** password protection — anyone with the link can access the page and media files in `public/`. For strict confidentiality, enable **Vercel Password Protection** or **Cloudflare Access**.
