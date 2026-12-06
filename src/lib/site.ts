export const site = {
  name: "Lowveld Events",
  partner: "Third Eye Africa Consulting Group",
  tagline: "HR events for the people who look after people.",
  description:
    "Lowveld Events and Third Eye Africa Consulting Group host International HR Day Zimbabwe on 20 May 2027, and plan and produce HR conferences, awards, masterclasses and employee engagement events.",
  // Set NEXT_PUBLIC_SITE_URL in your hosting environment (used for SEO and social previews).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Set NEXT_PUBLIC_CONTACT_EMAIL to the inbox that should receive enquiries.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const;

export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

/** Header navigation. FAQ sits under Events. */
export const nav: NavItem[] = [
  { href: "#hr-day", label: "Upcoming" },
  { href: "#tickets", label: "Tickets" },
  { href: "#services", label: "Services" },
  { href: "#events", label: "Events", children: [{ href: "#faq", label: "FAQ" }] },
  { href: "#sponsors", label: "Sponsors" },
];

/** Every nav destination in one flat list (footer, mobile menu, section tracking). */
export const navFlat = nav.flatMap((n) => [{ href: n.href, label: n.label }, ...(n.children ?? [])]);

export const eventTypes = [
  "HR conference / summit",
  "HR awards evening",
  "Workshop / masterclass",
  "Leadership forum",
  "Engagement / wellness day",
  "Other HR event",
] as const;

/** Flagship event. Keep these details in one place so every section stays in sync. */
export const hrDay = {
  name: "International HR Day Zimbabwe",
  edition: "2027",
  // 20 May 2027, 08:00 Harare time (CAT, UTC+2). Adjust when the programme is confirmed.
  startsAt: "2027-05-20T08:00:00+02:00",
  dateLabel: "20 May 2027",
  venue: "Venue to be announced",
  city: "Zimbabwe",
  hosts: ["Lowveld Events", "Third Eye Africa"],
  hashtag: "#internationalHRday",
} as const;

/** Save-the-date links, shared by the HR Day section, the command menu and anywhere else. */
export const hrDayCalendar = {
  ics: "/hr-day-2027.ics",
  google: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${hrDay.name} ${hrDay.edition}`,
  )}&dates=20270520T060000Z/20270520T150000Z&details=${encodeURIComponent(
    "Hosted by Lowveld Events and Third Eye Africa. Details at the event website.",
  )}&location=${encodeURIComponent(hrDay.city)}`,
} as const;

/** HR Day 2027 ticket prices (USD). `option` is the label used in the enquiry form. */
export const tickets = [
  {
    id: "delegate",
    name: "Delegate",
    price: 100,
    option: "Delegate ($100)",
    summary: "Your seat at International HR Day Zimbabwe 2027.",
    includes: ["Keynotes, panels and workshops", "Networking with HR peers, partners and sponsors"],
    featured: false,
  },
  {
    id: "exhibition",
    name: "Delegate + Exhibition",
    price: 350,
    option: "Delegate + exhibition ($350)",
    summary: "A delegate ticket plus space to showcase your organisation to the HR community.",
    includes: ["Everything in the Delegate ticket", "Exhibition space at HR Day 2027"],
    featured: true,
  },
] as const;

export const formatUsd = (n: number) => "$" + n.toLocaleString("en-US");
