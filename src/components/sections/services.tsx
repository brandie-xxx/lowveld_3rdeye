import { ArrowUpRightIcon, AwardIcon, GraduationCapIcon, HeartPulseIcon, MicIcon, SparklesIcon, UsersRoundIcon } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Spotlight } from "@/components/spotlight";
import { LowveldScene } from "@/components/scene/lowveld-scene";
import { palettes } from "@/components/scene/palettes";
import { cn } from "@/lib/utils";

const services = [
  { icon: AwardIcon, ember: true, title: "HR awards & recognition", text: "Awards evenings that celebrate HR excellence and the people practices behind great workplaces." },
  { icon: GraduationCapIcon, ember: false, title: "Workshops & masterclasses", text: "Focused learning days for HR teams and people leaders, from briefing facilitators to the last evaluation form." },
  { icon: UsersRoundIcon, ember: false, title: "Leadership & HR forums", text: "Roundtables, networking breakfasts and member forums where practitioners compare notes." },
  { icon: HeartPulseIcon, ember: true, title: "Engagement & wellness days", text: "Employee wellness, engagement and team days that HR teams can be proud to put their name to." },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Every detail, <em className="text-forest not-italic dark:text-leaf">handled.</em>
              </>
            }
            description="HR events are all we do. Choose a single service or hand us the whole programme."
          />
          <Reveal>
            <a href="#contact" data-intent="event" className="group inline-flex items-center gap-2 text-sm font-semibold">
              <span className="border-b border-foreground/30 pb-0.5 transition-colors group-hover:border-leaf">Start a brief</span>
              <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto]">
          {/* Featured: HR conferences & summits, with a night-time scene */}
          <Reveal className="sm:col-span-2 lg:col-span-1 lg:row-span-2">
            <article className="group relative isolate flex h-full min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl bg-forest-ink p-8 text-white">
              <div className="absolute inset-0 -z-10 transition-transform duration-[1.6s] ease-out group-hover:scale-105">
                <LowveldScene palette={palettes.night} tent={false} seed={21} />
              </div>
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-ink via-forest-ink/50 to-transparent" />
              <span className="glass grid size-12 place-items-center rounded-2xl text-gold">
                <MicIcon className="size-5" />
              </span>
              <h3 className="mt-6 text-4xl font-light">HR conferences & summits</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-white/75">
                Programme design, speakers, delegate registration and on-the-day coordination for the HR community, from 50 delegates to a national summit.
              </p>
            </article>
          </Reveal>

          {services.map(({ icon: Icon, title, text, ember }, i) => (
            <Reveal key={title} delay={0.05 + i * 0.06}>
              <Spotlight className="h-full rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-leaf/40 hover:shadow-2xl hover:shadow-forest/10">
                <article className="flex h-full flex-col p-7 sm:p-8">
                  <span
                    className={cn(
                      "grid size-12 place-items-center rounded-2xl transition-transform duration-500 group-hover/spot:scale-110 group-hover/spot:-rotate-6",
                      ember ? "bg-ember/12 text-ember" : "bg-accent text-accent-foreground",
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-8 text-2xl font-normal">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
                </article>
              </Spotlight>
            </Reveal>
          ))}

          {/* Wide: production & logistics */}
          <Reveal delay={0.3} className="sm:col-span-2 lg:col-span-3">
            <Spotlight
              glow="oklch(0.83 0.12 78 / 0.2)"
              className="rounded-3xl border border-border bg-gradient-to-br from-card to-secondary transition-all duration-500 hover:border-gold/40 hover:shadow-2xl hover:shadow-forest/10"
            >
              <article className="flex flex-col gap-6 p-7 sm:p-8 lg:flex-row lg:items-center lg:gap-10">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-forest text-gold dark:bg-leaf/15">
                  <SparklesIcon className="size-5" />
                </span>
                <h3 className="text-2xl font-normal lg:w-64 lg:shrink-0">Production & logistics</h3>
                <p className="leading-relaxed text-muted-foreground lg:max-w-xl">
                  Venues, AV, delegate registration, badges and run-sheets: the details delegates never see, handled flawlessly.
                </p>
                <ul className={cn("flex flex-wrap gap-2 lg:ml-auto")}>
                  {["Venues & AV", "Registration", "Badges", "Run-sheets"].map((t) => (
                    <li key={t} className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Spotlight>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
