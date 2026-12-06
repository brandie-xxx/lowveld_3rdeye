import { BriefcaseIcon, FlowerIcon, HeartIcon, MusicIcon, PartyPopperIcon, SparklesIcon } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: HeartIcon,
    title: "Weddings",
    text: "Venue sourcing, décor, catering and on-the-day coordination, so you can be present for every moment of your day.",
    featured: true,
  },
  { icon: BriefcaseIcon, title: "Corporate events", text: "Conferences, launches, year-end functions and retreats, delivered on brief and on budget." },
  { icon: MusicIcon, title: "Festivals & concerts", text: "Staging, sound, lighting, ticketing and crowd flow for outdoor and large-scale productions." },
  { icon: PartyPopperIcon, title: "Private celebrations", text: "Birthdays, anniversaries and milestones, designed entirely around you and your guests." },
  { icon: FlowerIcon, title: "Décor & styling", text: "Concepts, florals, furniture and lighting that turn a space into an atmosphere." },
  {
    icon: SparklesIcon,
    title: "Production & logistics",
    text: "Supplier management, run-sheets, permits and transport: the details guests never see, handled flawlessly.",
    wide: true,
  },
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
                Every detail, <em className="italic text-forest dark:text-leaf">handled.</em>
              </>
            }
            description="One team from first idea to final farewell. Choose a single service or hand us the whole event."
          />
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text, featured, wide }, i) => (
            <Reveal
              key={title}
              delay={i * 0.06}
              className={cn(featured && "sm:col-span-2 lg:col-span-1 lg:row-span-2", wide && "sm:col-span-2 lg:col-span-3")}
            >
              <article
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-leaf/40 hover:shadow-2xl hover:shadow-forest/10 sm:p-8",
                  featured && "bg-gradient-to-br from-forest to-forest-ink text-white",
                  wide && "lg:flex-row lg:items-center lg:gap-10",
                )}
              >
                {featured ? (
                  <div aria-hidden className="absolute -right-24 -bottom-24 size-72 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-110" />
                ) : null}
                <span
                  className={cn(
                    "grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6",
                    featured && "bg-white/10 text-leaf",
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <div className={cn(featured && "mt-auto", wide && "lg:flex lg:flex-1 lg:items-center lg:gap-10")}>
                  <h3 className={cn("mt-8 text-2xl font-normal", featured && "pt-24 text-4xl", wide && "lg:mt-0 lg:shrink-0")}>{title}</h3>
                  <p className={cn("mt-3 leading-relaxed text-muted-foreground", featured && "text-white/70", wide && "lg:mt-0 lg:max-w-xl")}>{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
