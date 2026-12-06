import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
import { nav, site } from "@/lib/site";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getYear();
  return (
    <footer className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-forest-ink text-white/70">
        <div aria-hidden className="absolute -top-48 left-1/2 -z-10 size-[44rem] -translate-x-1/2 rounded-full bg-forest/70 blur-3xl" />
        <div aria-hidden className="absolute right-0 bottom-1/3 -z-10 size-80 rounded-full bg-ember/10 blur-3xl" />

        {/* Closing call to action */}
        <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-10 sm:pt-28">
          <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-16 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl text-5xl leading-[1] font-light text-white sm:text-7xl">
              Ready when <em className="text-gradient-brand not-italic">you are.</em>
            </h2>
            <Button
              asChild
              className="group h-14 w-fit rounded-full bg-white px-8 text-base text-forest-ink hover:bg-gold hover:text-forest-ink"
            >
              <a href="#contact" data-intent="event">
                Start planning
                <ArrowUpRightIcon data-icon="inline-end" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Button>
          </div>

          <div className="grid gap-14 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <LowveldLogo variant="stacked" tone="light" className="h-auto w-44" />
              <p className="mt-6 max-w-xs leading-relaxed">{site.tagline}</p>
            </div>
            <nav aria-label="Footer">
              <p className="text-xs font-semibold tracking-[0.28em] text-white uppercase">Explore</p>
              <ul className="mt-5 space-y-3">
                {[...nav, { href: "#contact", label: "Contact" }].map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="inline-block transition-all hover:translate-x-1 hover:text-gold">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="text-xs font-semibold tracking-[0.28em] text-white uppercase">In partnership with</p>
              <ThirdEyeLogo tone="light" className="mt-6 h-auto w-44" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed">{site.partner}</p>
            </div>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div aria-hidden className="mx-auto max-w-[96rem] px-4 sm:px-8">
          <div
            className="aspect-[625/239] w-full bg-gradient-to-b from-white/[0.14] to-white/0"
            style={{
              maskImage: "url(/logos/lowveld-events-wordmark.svg)",
              WebkitMaskImage: "url(/logos/lowveld-events-wordmark.svg)",
              maskSize: "contain",
              WebkitMaskSize: "contain",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskPosition: "center bottom",
              WebkitMaskPosition: "center bottom",
            }}
          />
        </div>

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-8 text-sm sm:flex-row sm:px-10">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <a href="#top" className="transition-colors hover:text-gold">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
