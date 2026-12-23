# Lowveld Events × Third Eye Africa

HR events site for **Lowveld Events** (primary brand) and **Third Eye Africa Consulting Group**, co-hosts of **International HR Day Zimbabwe, 20 May 2027**.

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
- Type: two families, both loaded through `next/font` in `src/app/layout.tsx`, split by role. **Mona Sans** (variable grotesk, set bold at 112.5% width with tight tracking) is for titles: the hero h1, every section title (h2, e.g. "What We Run", "Questions, Answered"), the menu links, and display statements (the "Lead change. Keep it human." quote). **Geist** (sans) is for everything else: card and item headings (h3-h4), body copy, descriptions, FAQ answers, eyebrows, labels, buttons, forms and every number shown as data (the 20/05/27 date, the countdown and ticket prices). The base styles in `globals.css` apply this automatically (`h1`/`h2` → `font-hero`, `h3`/`h4` → `font-heading`, text → `font-sans`). Emphasis uses solid colour rather than slant.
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
- `#tickets`: Delegate **$100** and Delegate + exhibition **$350** (USD, per ticket). Prices live in `tickets` in `src/lib/site.ts`; the form shows a live total for the chosen ticket and quantity.
- `#sponsors`: Headline and Gold packages (indicative; pricing in the prospectus) and the $350 Exhibitor option, plus "host your own HR Day moment", "speak at HR Day" and a campaign toolkit (coming soon).
- References: internationalhrday.org (20 May; 2027 message "Lead change. Keep it human."; #internationalHRday; toolkit and partner pages) and the AfriConfex/ZITF event page pattern (register, book a stand, add to calendar, programme coming soon).

## User experience

- **One smart enquiry form.** Every call to action carries `data-intent` (`attend`, `sponsor`, `speak`, `event`) and optionally `data-intent-option`, so clicking e.g. "Request the prospectus" on the Gold tier scrolls to the form with *Sponsor or exhibit → Gold sponsor* already chosen. Client code can call `requestEnquiry()` from `src/lib/enquiry.ts`.
- **Adaptive questions.** The form only asks what each visitor type needs (organisation and role for HR Day, organisation, date and delegate numbers for HR events), validates when a field is left, autosaves a draft on the device, and offers to restore it on the next visit. After sending, a confirmation panel gives a copy-to-clipboard fallback in case the email app doesn't open.
- **Navigation.** One page. The header carries only the Lowveld mark and a hamburger, on every screen size. The hamburger opens a full-screen menu: numbered links to every section (Upcoming, Tickets, Services, Events, Sponsors, FAQ, Contact) with the current one highlighted, a live HR Day countdown card, Get tickets and Plan your event, and the theme toggle.
- **Quick actions.** A card overlapping the foot of the hero with Get tickets, Book a stand, Programme and Add to calendar, plus the key facts (date, format, ticket price, venue).
- **The Global Day.** After HR Day: what International HR Day is (20 May, first celebrated 2019, 80+ countries, the 2027 message), with Host an activity, Speak and the official campaign toolkit. Facts follow internationalhrday.org.
- **Floating HR Day dock.** After the HR Day section, a compact live countdown with a Register button follows the visitor until they reach the form; it can be dismissed. It sits beside back-to-top and respects the phone's safe area.
- **Header** tucks away while reading down and returns on scroll up; the mobile menu carries a live countdown and highlights the current section.
- **FAQ** has search with highlighted matches and topic filters.
- **Photos.** Sample photos from Unsplash (free to use under the [Unsplash License](https://unsplash.com/license)) stand in until real event photography is available. Replace each file at the same path and the site picks it up:

  | File | Used in | Unsplash photo |
  | --- | --- | --- |
  | `public/images/hr-day-hero.jpg` | HR Day panel background (under a dark tint) | `photo-1587825140708-dfaf72ae4b04` |
  | `public/images/hr-day-2027.jpg` | HR Day date card | `photo-1544531586-fde5298cdd40` |
  | `public/images/global-day.jpg` | The Global Day | `photo-1531482615713-2afd69097998` |
  | `public/images/process-workshop.jpg` | How We Work | `photo-1552664730-d307ca884978` |
  | `public/images/event-hr-day.jpg` | Featured event card, menu "Up next" card | `photo-1559223607-a43c990c692c` |
  | `public/images/partnership.jpg` | Partnership panel background (under a forest tint) | `photo-1582213782179-e0d53f98f2ca` |

  Panel backgrounds use `next/image` with `fill` and `object-cover`, with a gradient tint on top so text stays readable whatever the photo. The footer is a plain panel.
- **Theme switch** reveals the new theme as a circle growing from the toggle (skipped for reduced motion).
- Branded 404 page, share sheet support, and touch, keyboard and screen reader friendly controls throughout.

## Design notes

- **Hero scene:** an illustrated golden-hour Lowveld landscape (acacias, baobab, stretch tent, festoon lights, fireflies) drawn in SVG with scroll parallax. No photos needed, and it stays sharp at any size. The same scene, with night and dawn palettes, decorates the HR conferences card.
- **Surfaces:** matte. Flat fills, hairline borders and film grain. No gradients on text, no glows, no blur orbs, no glass (except the header), no hover lifts.
- **Buttons:** one shape, a flat pill with a thin up-right arrow last (`btn-primary`, `btn-ember`, `btn-light`, `btn-outline`, `btn-outline-dark` utilities in `globals.css`, `<Arrow />` in `src/components/arrow.tsx`).
- **Lists:** editorial rows with hairline rules (`list-rows`, `list-rows-dark`) instead of icon-in-box card grids.
- **Headings:** Title Case, no trailing full stop ("What We Run", "Choose Your Ticket"). Descriptions and body copy are sentence case. Labels above headings are small caps. Numbers use tabular figures.
- **Lean markup:** sections carry their own layout (`shell` class) instead of nesting wrappers; `<Reveal as="ol">`, `as="article"` etc. animate the element itself; row numbers come from the CSS `numbered` counter; the landscape scene draws stars, lights and poles as shared paths.
- **Copy:** short, specific sentences. No emoji.
- **Motion:** a quiet fade-up on entry and the hero parallax. All of it respects "reduce motion".
- **Navigation:** a flat full-width header bar (transparent over the hero, solid with a hairline afterwards) holding the mark and a hamburger only, a full-screen menu, back-to-top button and Lenis smooth scrolling.
- **Logos:** the Third Eye Africa logo appears once, in the hero. Everywhere else the partnership is named in text.
- **Header:** logo mark and hamburger only; the menu shows the active section in coloured text.
- **Light mode:** cards lift off the warm page with a soft shadow (flat in dark mode).
- **Credit:** the footer carries the `*exxstatix` signature, linking to x.com/exxstatix.

## To do

- Replace placeholder listings in `src/components/sections/events.tsx`.
- Set `NEXT_PUBLIC_CONTACT_EMAIL`, or connect the form to an email service.
- Swap the sample Unsplash photos for real event photography (see **Photos** above).
