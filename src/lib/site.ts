export const site = {
  name: "Lowveld Events",
  partner: "Third Eye Africa Consulting Group",
  tagline: "Unforgettable events, rooted in the Lowveld.",
  description:
    "Lowveld Events plans, designs and produces weddings, corporate functions, festivals and private celebrations, in partnership with Third Eye Africa Consulting Group.",
  // Set NEXT_PUBLIC_SITE_URL in your hosting environment (used for SEO and social previews).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Set NEXT_PUBLIC_CONTACT_EMAIL to the inbox that should receive enquiries.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const;

export const nav = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#events", label: "Events" },
  { href: "#partnership", label: "Partnership" },
  { href: "#faq", label: "FAQ" },
] as const;

export const eventTypes = [
  "Wedding",
  "Corporate event",
  "Festival / concert",
  "Private celebration",
  "Other",
] as const;
