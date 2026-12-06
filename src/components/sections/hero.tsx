import Image from "next/image";
import { ArrowRightIcon, CalendarHeartIcon, ClipboardCheckIcon, PaletteIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThirdEyeLogo } from "@/components/logo";
import { Reveal } from "@/components/reveal";

const pillars = ["Weddings", "Corporate", "Festivals", "Private celebrations"];

const floating = [
  { icon: PaletteIcon, title: "Concept & design", text: "Styling, décor, experience", className: "left-[-1.5rem] top-[24%] animate-float" },
  { icon: ClipboardCheckIcon, title: "Full production", text: "Suppliers, staging, logistics", className: "right-[-1.25rem] top-[52%] animate-float-slow" },
  { icon: CalendarHeartIcon, title: "On the day", text: "Coordinated end to end", className: "left-[8%] bottom-[-1.25rem] animate-float" },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-32">
      {/* Atmosphere */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-leaf/20 blur-3xl dark:bg-leaf/10" />
        <div className="absolute top-1/3 left-[-15%] size-[32rem] rounded-full bg-forest/10 blur-3xl dark:bg-forest/30" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <Reveal>
            <Badge variant="outline" className="h-8 gap-2 rounded-full border-border bg-background/60 px-3.5 text-xs font-medium backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-leaf" />
              </span>
              Lowveld Events × Third Eye Africa
            </Badge>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-7 text-5xl leading-[0.98] font-light sm:text-6xl lg:text-[5.25rem]">
              Unforgettable events,{" "}
              <em className="font-normal text-forest italic dark:text-leaf">rooted</em> in the Lowveld.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              From intimate celebrations to large-scale festivals, we plan, design and produce events that people talk about
              long after the last guest leaves.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="group h-12 rounded-full px-7 text-base shadow-lg shadow-forest/20">
              <a href="#contact">
                Plan your event
                <ArrowRightIcon data-icon="inline-end" className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
            <Button asChild variant="outline" className="h-12 rounded-full px-7 text-base">
              <a href="#services">Explore our services</a>
            </Button>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {pillars.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span aria-hidden className="size-1.5 rounded-full bg-leaf" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Signature panel */}
        <Reveal delay={0.15} y={40} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-forest via-forest-deep to-forest-ink shadow-2xl shadow-forest/30 ring-1 ring-white/10 dark:shadow-black/40 dark:ring-leaf/20">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,oklch(0.66_0.15_140/0.35),transparent_55%)]" />
            <div aria-hidden className="absolute inset-0 grid place-items-center">
              {[88, 68, 48].map((s) => (
                <span key={s} className="absolute rounded-full border border-white/10" style={{ width: `${s}%`, aspectRatio: "1" }} />
              ))}
              <span className="absolute aspect-square w-[88%] animate-spin-slower rounded-full border-t border-leaf/60" />
            </div>
            <div className="absolute inset-0 grid place-items-center">
              <Image
                src="/logos/lowveld-events-icon.svg"
                alt=""
                width={378}
                height={469}
                loading="eager"
                className="w-[34%] drop-shadow-[0_10px_40px_oklch(0.66_0.15_140/0.45)]"
              />
            </div>
            <div className="absolute inset-x-0 top-0 flex items-start justify-between p-7 text-white/80">
              <span className="font-heading text-2xl text-white italic">Lowveld Events</span>
              <span className="hidden text-[0.65rem] tracking-[0.3em] uppercase sm:block">Est. in the Lowveld</span>
            </div>
          </div>

          {floating.map(({ icon: Icon, title, text, className }) => (
            <div
              key={title}
              className={`absolute hidden items-center gap-3 rounded-2xl border border-border/60 bg-background/85 p-3.5 pr-5 shadow-xl backdrop-blur-xl sm:flex ${className}`}
            >
              <span className="grid size-10 place-items-center rounded-xl bg-accent text-accent-foreground">
                <Icon className="size-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold">{title}</span>
                <span className="block text-xs text-muted-foreground">{text}</span>
              </span>
            </div>
          ))}
        </Reveal>
      </div>

      {/* Partner strip */}
      <Reveal delay={0.4} className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-border/70 bg-card/60 px-6 py-5 backdrop-blur sm:flex-row sm:gap-8">
          <span className="text-xs font-medium tracking-[0.28em] text-muted-foreground uppercase">In partnership with</span>
          <ThirdEyeLogo className="h-auto w-40" />
        </div>
      </Reveal>
    </section>
  );
}
