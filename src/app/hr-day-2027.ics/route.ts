import { hrDay } from "@/lib/site";

// Static "save the date" calendar file for International HR Day Zimbabwe.
export function GET() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lowveld Events//HR Day//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:hr-day-zimbabwe-2027@lowveld-events",
    "DTSTAMP:20261206T000000Z",
    "DTSTART:20270520T060000Z",
    "DTEND:20270520T150000Z",
    `SUMMARY:${hrDay.name} ${hrDay.edition}`,
    "DESCRIPTION:Hosted by Lowveld Events and Third Eye Africa. Times and venue to be confirmed.",
    `LOCATION:${hrDay.city}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="international-hr-day-zimbabwe-2027.ics"',
    },
  });
}
