"use client";

import {
  ArrowRightIcon,
  CalendarPlusIcon,
  CopyIcon,
  HandshakeIcon,
  MapPinIcon,
  MicIcon,
  PresentationIcon,
  CheckIcon,
  TicketIcon,
  Share2Icon,
  UsersIcon,
  WrenchIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
import { Reveal } from "@/components/reveal";
import { formatUsd, hrDay, hrDayCalendar, tickets } from "@/lib/site";
import { cn } from "@/lib/utils";
import { copyText, shareHrDay } from "@/lib/share";
import { useCountdown } from "@/lib/use-countdown";

const formats = [
  { icon: MicIcon, title: "Keynotes", text: "Leaders on the future of work and people in Zimbabwe and beyond." },
  { icon: PresentationIcon, title: "Panels", text: "Practitioners debate the issues HR teams face right now." },
  { icon: WrenchIcon, title: "Workshops", text: "Hands-on sessions you can take straight back to your organisation." },
  { icon: HandshakeIcon, title: "Networking", text: "Meet peers, partners and sponsors across the HR community." },
];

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
              <h2 id="hr-day-title" className="text-[clamp(2.3rem,5.6vw,5.25rem)] leading-[1] font-light tracking-[-0.035em]">
                International HR Day <em className="text-gradient-ember not-italic">Zimbabwe {hrDay.edition}</em>
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
                A day to celebrate the people who look after people. HR leaders, practitioners and partners from across the
                country come together on 20 May, International HR Day.
              </p>
              <p className="mt-4 text-sm text-white/55">
                This year&apos;s global message:{" "}
                <span className="font-heading text-base text-white/85 not-italic">&ldquo;Lead change. Keep it human.&rdquo;</span>{" "}
                <button
                  type="button"
                  onClick={() => copyText(hrDay.hashtag, "Hashtag")}
                  className="group/tag inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-xs transition-colors hover:border-ember hover:text-white"
                  aria-label={`Copy hashtag ${hrDay.hashtag}`}
                >
                  {hrDay.hashtag}
                  <CopyIcon className="size-3 opacity-60 group-hover/tag:opacity-100" />
                </button>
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
                <TicketIcon className="size-4 text-ember" />
                <dt className="sr-only">Tickets</dt>
                <dd className="text-white/80">Tickets from {formatUsd(tickets[0].price)}</dd>
              </div>
            </dl>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="group h-13 rounded-full bg-ember px-7 text-base text-white shadow-[0_12px_40px_-12px_var(--color-ember)] hover:bg-ember-deep"
              >
                <a href="#tickets">
                  Get tickets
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
            <a href={hrDayCalendar.ics} className="underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-ember">
              Apple / Outlook (.ics)
            </a>
            <a href={hrDayCalendar.google} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-ember">
              Google Calendar
            </a>
            <span aria-hidden className="hidden h-4 w-px bg-white/15 sm:block" />
            <button
              type="button"
              onClick={() => shareHrDay()}
              className="inline-flex items-center gap-1.5 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-ember"
            >
              <Share2Icon className="size-3.5" /> Share with your team
            </button>
          </Reveal>

          {/* Tickets */}
          <div id="tickets" className="mt-20 scroll-mt-28 border-t border-white/10 pt-14">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow eyebrow-ember">Tickets</p>
                <h3 className="mt-4 text-3xl font-light sm:text-5xl">Choose your ticket</h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-white/60 sm:text-right">
                Prices in US dollars, per ticket. Request yours below and we&apos;ll reply to confirm your booking.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {tickets.map((t, i) => (
                <Reveal key={t.id} delay={i * 0.08}>
                  <div className={cn("h-full rounded-[2rem] p-px", t.featured ? "bg-brand-blend shadow-[0_30px_80px_-30px_var(--color-ember)]" : "bg-white/12")}>
                    <article className="relative flex h-full flex-col overflow-hidden rounded-[calc(2rem-1px)] bg-[oklch(0.2_0.03_45)] p-8 sm:p-10">
                      {t.featured ? (
                        <span aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-ember/30 blur-3xl" />
                      ) : null}
                      <div className="relative flex items-start justify-between gap-4">
                        <div>
                          <h4 className="font-heading text-2xl font-bold">{t.name}</h4>
                          <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/65 sm:min-h-[2.75rem]">{t.summary}</p>
                        </div>
                        {t.featured ? (
                          <span className="shrink-0 rounded-full bg-ember px-3 py-1 text-[0.65rem] font-semibold tracking-wider text-white uppercase">
                            For exhibitors
                          </span>
                        ) : null}
                      </div>
                      <p className="relative mt-8 flex items-baseline gap-2">
                        <span className={cn("font-heading text-6xl font-bold tracking-tight sm:text-7xl", t.featured && "text-gradient-ember")}>
                          {formatUsd(t.price)}
                        </span>
                        <span className="text-sm text-white/60">USD / ticket</span>
                      </p>
                      <ul className="relative mt-8 space-y-3">
                        {t.includes.map((inc) => (
                          <li key={inc} className="flex gap-3 text-sm text-white/80">
                            <CheckIcon className="mt-0.5 size-4 shrink-0 text-ember" />
                            {inc}
                          </li>
                        ))}
                      </ul>
                      <div className="relative mt-auto pt-10">
                        <Button
                          asChild
                          className={cn(
                            "group h-13 w-full rounded-full text-base",
                            t.featured
                              ? "bg-ember text-white shadow-[0_12px_40px_-12px_var(--color-ember)] hover:bg-ember-deep"
                              : "bg-white text-forest-ink hover:bg-gold hover:text-forest-ink",
                          )}
                        >
                          <a href="#contact" data-intent="attend" data-intent-option={t.option}>
                            Request {t.featured ? "exhibition tickets" : "delegate tickets"}
                            <ArrowRightIcon data-icon="inline-end" className="transition-transform group-hover:translate-x-1" />
                          </a>
                        </Button>
                      </div>
                    </article>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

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
