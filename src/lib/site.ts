export const site = {
  name: "Lowveld Events",
  partner: "Third Eye Africa Consulting Group",
  tagline: "Unforgettable events, rooted in the Lowveld.",
  description:
    "Lowveld Events and Third Eye Africa Consulting Group host International HR Day Zimbabwe on 20 May 2027, and plan, design and produce conferences, corporate functions and celebrations.",
  // Set NEXT_PUBLIC_SITE_URL in your hosting environment (used for SEO and social previews).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Set NEXT_PUBLIC_CONTACT_EMAIL to the inbox that should receive enquiries.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const;

export const nav = [
  { href: "#hr-day", label: "HR Day 2027" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#events", label: "Events" },
  { href: "#sponsors", label: "Sponsors" },
  { href: "#faq", label: "FAQ" },
] as const;

export const eventTypes = [
  "HR Day 2027",
  "Conference / summit",
  "Wedding",
  "Corporate event",
  "Festival / concert",
  "Private celebration",
  "Other",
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
