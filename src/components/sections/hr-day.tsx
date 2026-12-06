"use client";

import { useSyncExternalStore } from "react";
import {
  ArrowRightIcon,
  CalendarPlusIcon,
  HandshakeIcon,
  MapPinIcon,
  MicIcon,
  PresentationIcon,
  QrCodeIcon,
  UsersIcon,
  WrenchIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
import { Reveal } from "@/components/reveal";
import { hrDay } from "@/lib/site";

const target = new Date(hrDay.startsAt).getTime();

// A one-second clock shared through useSyncExternalStore. The server snapshot is null,
// so the prerendered page never bakes in a stale time.
function subscribe(cb: () => void) {
  const t = setInterval(cb, 1000);
  return () => clearInterval(t);
}
const getSecond = () => Math.floor(Date.now() / 1000);
const getServerSecond = () => null;

function useCountdown() {
  const sec = useSyncExternalStore(subscribe, getSecond, getServerSecond);
  if (sec === null) return null;
  const diff = Math.max(0, target - sec * 1000);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

const formats = [
  { icon: MicIcon, title: "Keynotes", text: "Leaders on the future of work and people in Zimbabwe and beyond." },
  { icon: PresentationIcon, title: "Panels", text: "Practitioners debate the issues HR teams face right now." },
  { icon: WrenchIcon, title: "Workshops", text: "Hands-on sessions you can take straight back to your organisation." },
  { icon: HandshakeIcon, title: "Networking", text: "Meet peers, partners and sponsors across the HR community." },
];

const googleCal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
  `${hrDay.name} ${hrDay.edition}`,
)}&dates=20270520T060000Z/20270520T150000Z&details=${encodeURIComponent(
  "Hosted by Lowveld Events and Third Eye Africa. Details at the event website.",
)}&location=${encodeURIComponent(hrDay.city)}`;

export function HrDay() {
  const c = useCountdown();
  const units = [
    { label: "Days", value: c?.days },
    { label: "Hours", value: c?.hours },
    { label: "Minutes", value: c?.minutes },
    { label: "Seconds", value: c?.seconds },
  ];

  return (
    <section id="hr-day" aria-labelledby="hr-day-title" className="px-2 py-6 sm:px-3">
      <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-[oklch(0.17_0.03_45)] text-white">
        {/* Ember + leaf atmosphere: the two brands meeting */}
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-32 size-[42rem] rounded-full bg-ember/45 blur-[140px]" />
          <div className="absolute top-1/3 -left-40 size-[34rem] rounded-full bg-forest/80 blur-[120px]" />
          <div className="absolute right-1/4 -bottom-48 size-[30rem] rounded-full bg-gold/25 blur-[120px]" />
          <div className="bg-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        </div>

        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-12 sm:py-28">
          {/* Co-host lockup */}
          <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="eyebrow eyebrow-ember">Co-hosted by</p>
            <div className="flex items-center gap-4">
              <LowveldLogo variant="horizontal" tone="light" className="h-auto w-32" />
              <span aria-hidden className="text-white/40">×</span>
              <ThirdEyeLogo tone="light" className="h-auto w-28" />
            </div>
          </Reveal>

          <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <Reveal delay={0.05}>
              <h2 id="hr-day-title" className="text-[clamp(2.6rem,6.5vw,6rem)] leading-[0.95] font-light tracking-[-0.03em]">
                International HR Day <em className="text-gradient-ember italic">Zimbabwe {hrDay.edition}</em>
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
                A day to celebrate the people who look after people. HR leaders, practitioners and partners from across the
                country come together on 20 May, International HR Day.
              </p>
              <p className="mt-4 text-sm text-white/55">
                This year&apos;s global message:{" "}
                <span className="font-heading text-base text-white/85 italic">&ldquo;Lead change. Keep it human.&rdquo;</span>{" "}
                <span className="font-mono text-xs">#internationalHRday</span>
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:text-right">
              <p className="font-mono text-[clamp(3.5rem,9vw,8rem)] leading-none font-light tracking-tighter">
                <span className="text-white">20</span>
                <span className="text-ember">.</span>
                <span className="text-white">05</span>
                <span className="text-ember">.</span>
                <span className="text-gradient-ember">27</span>
              </p>
              <p className="mt-3 font-mono text-xs tracking-[0.3em] text-white/60 uppercase">Thursday · {hrDay.dateLabel}</p>
            </Reveal>
          </div>

          {/* Countdown */}
          <Reveal delay={0.15} className="mt-14">
            <div
              role="timer"
              aria-live="off"
              aria-label={c ? `${c.days} days until ${hrDay.name}` : `Countdown to ${hrDay.dateLabel}`}
              className="grid grid-cols-4 gap-2 sm:gap-4"
            >
              {units.map((u) => (
                <div key={u.label} className="glass relative overflow-hidden rounded-2xl px-3 py-5 text-center sm:rounded-3xl sm:py-8">
                  <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
                  <span className="block font-mono text-3xl font-medium tabular-nums sm:text-6xl">
                    {u.value === undefined ? "--" : String(u.value).padStart(2, "0")}
                  </span>
                  <span className="mt-2 block text-[0.6rem] tracking-[0.25em] text-white/60 uppercase sm:text-xs">{u.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Details + actions */}
          <Reveal delay={0.2} className="mt-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <dl className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
              <div className="flex items-center gap-2.5">
                <MapPinIcon className="size-4 text-ember" />
                <dt className="sr-only">Venue</dt>
                <dd className="text-white/80">{hrDay.venue}</dd>
              </div>
              <div className="flex items-center gap-2.5">
                <UsersIcon className="size-4 text-ember" />
                <dt className="sr-only">Audience</dt>
                <dd className="text-white/80">HR leaders, practitioners & partners</dd>
              </div>
              <div className="flex items-center gap-2.5">
                <QrCodeIcon className="size-4 text-ember" />
                <dt className="sr-only">Registration</dt>
                <dd className="text-white/80">Registration opens soon</dd>
              </div>
            </dl>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="group h-13 rounded-full bg-ember px-7 text-base text-white shadow-[0_12px_40px_-12px_var(--color-ember)] hover:bg-ember-deep"
              >
                <a href="#contact">
                  Register your interest
                  <ArrowRightIcon data-icon="inline-end" className="transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild variant="ghost" className="glass h-13 rounded-full px-6 text-base text-white hover:bg-white/20 hover:text-white">
                <a href="#sponsors">Become a sponsor</a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.25} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/65">
            <CalendarPlusIcon className="size-4" />
            <span>Save the date:</span>
            <a href="/hr-day-2027.ics" className="underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-ember">
              Apple / Outlook (.ics)
            </a>
            <a href={googleCal} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-ember">
              Google Calendar
            </a>
          </Reveal>

          {/* Programme formats */}
          <div className="mt-20 border-t border-white/10 pt-14">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h3 className="text-3xl font-light sm:text-4xl">What to expect</h3>
              <p className="font-mono text-xs tracking-[0.2em] text-white/55 uppercase">Full programme & speakers announced soon</p>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {formats.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.06}>
                  <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ember/40 hover:bg-white/[0.07]">
                    <span className="grid size-11 place-items-center rounded-2xl bg-ember/15 text-ember transition-transform duration-500 group-hover:scale-110">
                      <Icon className="size-5" />
                    </span>
                    <p className="mt-6 font-heading text-2xl">{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
