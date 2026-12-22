# Elisha Nyong

Portfolio site for the painter Elisha Nyong (@elishanyong). Built with Next.js.

```bash
npm install
npm run dev
```

- **Copy, titles, sizes and years:** `src/content/site.ts`. Give a work `cm: [width, height]` and add its id to `hung` in `src/app/page.tsx` to include it in the to-scale wall.
- **Images and film:** `public/works`, `public/film`. After adding a picture run `python3 scripts/resize-images.py`; images are served as static files, not through the Vercel optimiser.
- **Layout and colour:** `src/app/globals.css`.

The enquiry form stores nothing: it copies the message and opens the artist's Instagram chat.
