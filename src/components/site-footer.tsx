import { Arrow } from "@/components/arrow";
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

        {/* Closing call to action */}
        <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-10 sm:pt-28">
          <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-16 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl text-5xl leading-[1] font-normal text-white sm:text-7xl">ready when you are.</h2>
            <a href="#contact" data-intent="event" className="btn-light w-fit">
              Start planning <Arrow />
            </a>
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
                    <a href={n.href} className="transition-colors hover:text-white">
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
            className="aspect-[625/239] w-full bg-white/[0.07]"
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
          <div className="flex items-center gap-6">
            <a href="#top" className="transition-colors hover:text-white">
              Back to top
            </a>
            <a
              href="https://x.com/exxstatix"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Site by exxstatix"
              className="text-xs font-black lowercase text-white/55 transition-colors hover:text-ember"
            >
              *exxstatix
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
