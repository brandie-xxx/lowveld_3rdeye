# Lowveld Events × Third Eye Africa

Events site for **Lowveld Events** (primary brand) and **Third Eye Africa Consulting Group**, co-hosts of **International HR Day Zimbabwe, 20 May 2027**.

**Stack:** Next.js 16 (App Router, React 19, TypeScript) · Tailwind CSS v4 · shadcn/ui (Radix) · Motion · Lenis smooth scroll · next-themes · lucide icons

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
```

## Configuration

Set these in `.env.local` or your hosting dashboard (e.g. Vercel):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for SEO, the sitemap and social previews |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Inbox for enquiries. The form opens the visitor's email app pre-filled. Until set, it shows a "not connected yet" notice. |

## Structure

```
src/app/                 layout, page, theme (globals.css), OG image, robots, sitemap, manifest, icon
src/components/sections/ hero, marquee, manifesto, services, process, events, partnership, faq, contact
src/components/scene/    illustrated Lowveld landscape (SVG) + dusk/night/dawn palettes
src/components/ui/       shadcn/ui primitives
src/components/          header, footer, logos, theme toggle, reveal animation
src/lib/site.ts          site name, nav, copy constants
public/logos/            vector logos (SVG)
brand/source/            original logo PDFs supplied (not served)
```

## Brand

- Lowveld Events is always the lead logo. Third Eye Africa appears as the partner, smaller and second.
- Colours: forest `#134630`, leaf `#58A746`, Third Eye ember `#FF5A1F` (accent only). Tokens are in `src/app/globals.css`.
- Colour balance: Lowveld greens lead, and Third Eye ember runs through the site as the second voice (HR Day section, sponsor tier, accents, the leaf → gold → ember blend). Utilities: `text-gradient-brand`, `bg-brand-blend`, `text-gradient-ember`, `eyebrow-ember`.
- Type: **Fraunces** (display headings) + **Geist** (body and UI) + **Geist Mono** (dates, countdown, agenda times). Alternatives considered: Instrument Serif + Inter (classic corporate), Geist only (modern tech), Bricolage Grotesque + Plus Jakarta Sans (bold and festive). Swap fonts in `src/app/layout.tsx`.
- Light and dark themes follow the visitor's system setting, with a toggle in the header.

### Logo files (`public/logos/`)

The supplied PDFs were scans, so these SVGs were traced from them.

| File | Use |
|---|---|
| `lowveld-events-logo.svg` / `-white` | Primary stacked logo |
| `lowveld-events-logo-horizontal.svg` / `-white` | Header and wide spaces |
| `lowveld-events-icon.svg` / `-white` | Tree icon (favicon, avatars) |
| `lowveld-events-wordmark.svg` | Wordmark only |
| `third-eye-africa-logo.svg` / `-white` | Partner logo |
| `third-eye-africa-icon.svg` | Partner mark |

## International HR Day Zimbabwe 2027

All event details live in `hrDay` in `src/lib/site.ts`: date, start time, venue and hashtag. Update the venue there once it's confirmed.

- `#hr-day`: flagship section with a live countdown (client-only), save-the-date links (`/hr-day-2027.ics` and Google Calendar), programme formats and calls to action.
- `#sponsors`: Headline, Gold and Exhibitor packages (indicative; confirm before launch), plus "host your own HR Day moment", "speak at HR Day" and a campaign toolkit (coming soon).
- References: internationalhrday.org (20 May; 2027 message "Lead change. Keep it human."; #internationalHRday; toolkit and partner pages) and the AfriConfex/ZITF event page pattern (register, book a stand, add to calendar, programme coming soon).

## Design notes

- **Hero scene:** an illustrated golden-hour Lowveld landscape (acacias, baobab, stretch tent, festoon lights, fireflies) drawn in SVG with scroll parallax. No photos needed, and it stays sharp at any size. The same scene, with night and dawn palettes, decorates the Weddings card and the event cards.
- **Motion:** staggered headline entrance, rotating event word, scroll-linked manifesto text, sticky process timeline with a progress line, cursor spotlight cards and a hero partner badge. All of it respects "reduce motion".
- **Navigation:** a floating pill header (light over the hero, solid afterwards), active-section highlight, scroll progress bar, back-to-top button and Lenis smooth scrolling.

## To do

- Replace placeholder listings in `src/components/sections/events.tsx`.
- Set `NEXT_PUBLIC_CONTACT_EMAIL`, or connect the form to an email service.
- Add real event photography when available.
