# KGM corporate platform

Next.js 16 (App Router), React 19, Tailwind 4, TypeScript strict. English, French and Arabic.

    npm install
    npm run dev      # development
    npm run build    # translation check, then production build
    npm start        # serve the build

## Settings (`.env.local`, see `.env.example`)
- `ENQUIRY_ENDPOINT`: where form submissions are POSTed as JSON. Until it is set, forms hand the message to WhatsApp or email. Tender enquiries with an attached RFP are sent as `multipart/form-data` with the file in `attachment`, so the receiving service must accept file uploads.
- `NEXT_PUBLIC_PORTAL_URL`: address of the Official Association Portal.

## Editing content
- Copy, metrics, projects, listings: `src/data/*.ts`. English text is the translation key.
- Translations: `src/i18n/content/{fr,ar}.json`. After changing copy run `npm run i18n:check -- --sync`; the build fails if a string is untranslated.
- CEO briefing media: set `CEO_BRIEFING.media` in `src/data/saudi-and-realestate.ts` to `{ kind: "video", src, poster }` or `{ kind: "audio", src }`.

## Two corridors
- `src/lib/corridor.ts` holds desk hours and time zones. The clocks, status dots, map, WhatsApp panel and workweek guide all read from it.
- `data-corridor="nigeria|saudi"` is set per route in `components/layout/CorridorScope.tsx`; the palettes are in `src/app/globals.css`.
- Map desks: `src/data/corridor.ts`. Reception pathways: `src/components/shared/pathways.ts`.

## Saudi Entry Checklist
Edit `SAUDI_CHECKLIST` in `src/data/saudi-and-realestate.ts`, then build, start the site and run `python3 scripts/checklist-pdf.py` to rebuild the three PDFs.
