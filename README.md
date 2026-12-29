# Hospital website

Next.js (App Router), TypeScript and Tailwind CSS. The home page is static and
works from phone to laptop widths.

## Commands

```bash
npm install
npm run dev     # develop at http://localhost:3000
npm run lint
npm run build   # production build
npm start       # serve the production build
```

## Where things are

- `src/lib/site.ts`: hospital name, contact details, departments (placeholders to replace)
- `src/app/page.tsx`: home page
- `src/app/globals.css`: colours and shared styles

## Keeping it fast

- Use Server Components; add `"use client"` only where interaction needs it.
- Use `next/image` with `sizes` for every photo.
- Test speed with `npm run build` and `npm start`, not `npm run dev`.
