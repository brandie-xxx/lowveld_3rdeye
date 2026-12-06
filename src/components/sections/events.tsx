import { CalendarIcon, MapPinIcon } from "lucide-react";
import { Arrow } from "@/components/arrow";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { LowveldScene } from "@/components/scene/lowveld-scene";
import { palettes } from "@/components/scene/palettes";
import { cn } from "@/lib/utils";

// TODO: replace with real listings (or load them from a CMS / database).
const upcoming = [
  {
    title: "International HR Day Zimbabwe 2027",
    venue: "Venue to be announced",
    category: "Flagship · HR",
    when: "Thursday, 20 May 2027",
    palette: palettes.dusk,
    seed: 3,
    href: "#hr-day",
  },
  { title: "Event Name", venue: "Venue to be announced", category: "Awards evening", palette: palettes.night, seed: 11 },
  { title: "Event Name", venue: "Venue to be announced", category: "Leadership forum", palette: palettes.dawn, seed: 17 },
] as {
  title: string;
  venue: string;
  category: string;
    when?: string;
  palette: (typeof palettes)[keyof typeof palettes];
  seed: number;
  href?: string;
}[];

export function Events() {
  return (
    <section id="events" className="shell py-24 sm:py-32">
      <Tabs defaultValue="upcoming" className="gap-0">
        <SectionHeading eyebrow="Events" title="What’s On" description="Dates and tickets land here first.">
          <TabsList className="h-12 rounded-full p-1">
            <TabsTrigger value="upcoming" className="rounded-full px-5">
              Upcoming
            </TabsTrigger>
            <TabsTrigger value="past" className="rounded-full px-5">
              Past events
            </TabsTrigger>
          </TabsList>
        </SectionHeading>

        <TabsContent value="upcoming" className="mt-14 grid gap-6 md:grid-cols-3">
          {upcoming.map((e, i) => (
            <Reveal as="article" key={i} delay={i * 0.08} className="matte group relative overflow-hidden rounded-3xl pb-7">
              <LowveldScene
                palette={e.palette}
                seed={e.seed}
                fireflies={false}
                tent={i !== 1}
                className="aspect-[4/3] h-auto"
              />
              <span
                className={cn(
                  "absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-medium",
                  e.href ? "bg-ember text-white" : "bg-background text-foreground",
                )}
              >
                {e.category}
              </span>
              <h3 className="flex items-start justify-between gap-4 px-7 pt-7 text-2xl font-normal">
                {e.href ? (
                  <a href={e.href} className="after:absolute after:inset-0">
                    {e.title}
                  </a>
                ) : (
                  e.title
                )}
                {e.href ? (
                  <Arrow className="mt-1.5 text-muted-foreground transition-colors group-hover:text-foreground" />
                ) : null}
              </h3>
              <dl className="mt-4 space-y-2 px-7 text-sm text-muted-foreground [&_dd]:flex [&_dd]:items-center [&_dd]:gap-2 [&_svg]:size-4 [&_svg]:text-leaf">
                <dt className="sr-only">Venue</dt>
                <dd>
                  <MapPinIcon strokeWidth={1.5} />
                  {e.venue}
                </dd>
                <dt className="sr-only">Date</dt>
                <dd>
                  <CalendarIcon strokeWidth={1.5} />
                  {e.when ?? "Date to be announced"}
                </dd>
              </dl>
            </Reveal>
          ))}
        </TabsContent>

        <TabsContent value="past" className="list-rows mt-14 py-16 text-center">
          <h3 className="text-2xl font-normal">Gallery Coming Soon</h3>
          <p className="mx-auto mt-2 max-w-sm text-muted-foreground">Highlights from our past events will live here.</p>
        </TabsContent>
      </Tabs>
    </section>
  );
}
