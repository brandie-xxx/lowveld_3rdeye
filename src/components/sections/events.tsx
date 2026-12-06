import { CalendarIcon, ImageIcon, MapPinIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

// TODO: replace with real listings (or load them from a CMS / database).
const upcoming = [
  { title: "Event name", venue: "Venue to be announced", category: "Festival", hue: "from-forest to-leaf" },
  { title: "Event name", venue: "Venue to be announced", category: "Gala", hue: "from-forest-ink to-forest" },
  { title: "Event name", venue: "Venue to be announced", category: "Showcase", hue: "from-leaf/80 to-forest-deep" },
];

export function Events() {
  return (
    <section id="events" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Tabs defaultValue="upcoming" className="gap-0">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="What's on" title="Upcoming events" description="Dates and tickets are announced here first." />
            <Reveal>
              <TabsList className="h-11 rounded-full p-1">
                <TabsTrigger value="upcoming" className="rounded-full px-5">Upcoming</TabsTrigger>
                <TabsTrigger value="past" className="rounded-full px-5">Past events</TabsTrigger>
              </TabsList>
            </Reveal>
          </div>

          <TabsContent value="upcoming" className="mt-14">
            <div className="grid gap-6 md:grid-cols-3">
              {upcoming.map((e, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <article className="group overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-forest/10">
                    <div className={`relative aspect-[16/11] overflow-hidden bg-gradient-to-br ${e.hue}`}>
                      <div aria-hidden className="bg-grid absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
                      <div aria-hidden className="absolute -right-10 -bottom-10 size-48 rounded-full border border-white/20 transition-transform duration-700 group-hover:scale-125" />
                      <Badge className="absolute top-5 left-5 rounded-full bg-white/90 text-forest backdrop-blur">{e.category}</Badge>
                      <div className="absolute bottom-5 left-5 rounded-2xl bg-black/20 px-4 py-2 text-white backdrop-blur-md">
                        <span className="block font-heading text-2xl leading-none">TBA</span>
                        <span className="text-[0.65rem] tracking-[0.25em] uppercase">Date</span>
                      </div>
                    </div>
                    <div className="p-7">
                      <h3 className="text-2xl font-normal">{e.title}</h3>
                      <dl className="mt-4 space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <dt className="sr-only">Venue</dt>
                          <MapPinIcon className="size-4 text-leaf" />
                          <dd>{e.venue}</dd>
                        </div>
                        <div className="flex items-center gap-2">
                          <dt className="sr-only">Date</dt>
                          <CalendarIcon className="size-4 text-leaf" />
                          <dd>Coming soon</dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="past" className="mt-14">
            <div className="grid place-items-center rounded-3xl border border-dashed border-border bg-muted/40 px-6 py-24 text-center">
              <span className="grid size-14 place-items-center rounded-2xl bg-accent text-accent-foreground">
                <ImageIcon className="size-6" />
              </span>
              <h3 className="mt-6 text-2xl font-normal">Gallery coming soon</h3>
              <p className="mt-2 max-w-sm text-muted-foreground">Highlights from our past events will live here.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
