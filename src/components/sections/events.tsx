import { CalendarIcon, MapPinIcon } from "lucide-react";
import { Arrow } from "@/components/arrow";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { LowveldScene } from "@/components/scene/lowveld-scene";
import { palettes } from "@/components/scene/palettes";

// TODO: replace with real listings (or load them from a CMS / database).
const upcoming = [
  {
    title: "International HR Day Zimbabwe 2027",
    venue: "Venue to be announced",
    category: "Flagship · HR",
    date: "20 May",
    when: "Thursday, 20 May 2027",
    palette: palettes.dusk,
    seed: 3,
    href: "#hr-day",
  },
  { title: "Event name", venue: "Venue to be announced", category: "Awards evening", palette: palettes.night, seed: 11 },
  { title: "Event name", venue: "Venue to be announced", category: "Leadership forum", palette: palettes.dawn, seed: 17 },
] as {
  title: string;
  venue: string;
  category: string;
  date?: string;
  when?: string;
  palette: (typeof palettes)[keyof typeof palettes];
  seed: number;
  href?: string;
}[];

export function Events() {
  return (
    <section id="events" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Tabs defaultValue="upcoming" className="gap-0">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Events" title="what's on." description="Dates and tickets land here first." />
            <Reveal>
              <TabsList className="h-12 rounded-full p-1">
                <TabsTrigger value="upcoming" className="rounded-full px-5">Upcoming</TabsTrigger>
                <TabsTrigger value="past" className="rounded-full px-5">Past events</TabsTrigger>
              </TabsList>
            </Reveal>
          </div>

          <TabsContent value="upcoming" className="mt-14">
            <div className="grid gap-6 md:grid-cols-3">
              {upcoming.map((e, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <article className="matte group relative overflow-hidden rounded-3xl">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <div className="absolute inset-0">
                        <LowveldScene palette={e.palette} seed={e.seed} fireflies={false} tent={i !== 1} />
                      </div>
                      <span className={`absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-medium ${e.href ? "bg-ember text-white" : "bg-background text-foreground"}`}>
                        {e.category}
                      </span>
                      <span className="absolute bottom-4 left-4 rounded-full bg-background px-3 py-1 font-mono text-xs tabular-nums">
                        {e.date ?? "Date TBA"}
                      </span>
                    </div>
                    <div className="p-7">
                      <h3 className="flex items-start justify-between gap-4 text-2xl font-normal">
                        {e.href ? (
                          <a href={e.href} className="after:absolute after:inset-0">
                            {e.title}
                          </a>
                        ) : (
                          e.title
                        )}
                        {e.href ? <Arrow className="mt-1.5 text-muted-foreground transition-colors group-hover:text-foreground" /> : null}
                      </h3>
                      <dl className="mt-4 space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <dt className="sr-only">Venue</dt>
                          <MapPinIcon className="size-4 text-leaf" />
                          <dd>{e.venue}</dd>
                        </div>
                        <div className="flex items-center gap-2">
                          <dt className="sr-only">Date</dt>
                          <CalendarIcon className="size-4 text-leaf" />
                          <dd>{e.when ?? "Coming soon"}</dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="past" className="mt-14">
            <div className="list-rows py-16 text-center">
              <h3 className="text-2xl font-normal">gallery coming soon.</h3>
              <p className="mt-2 max-w-sm text-muted-foreground">Highlights from our past events will live here.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
