import { Arrow } from "@/components/arrow";
import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
import { formatUsd, hrDay, nav, site, tickets } from "@/lib/site";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getYear();
  return (
    <footer className="m-2 overflow-hidden rounded-[2.25rem] bg-forest-ink text-white/70 sm:m-3">
      <div className="shell-inset">
        {/* Closing call to action */}
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pt-20 pb-16 sm:pt-28 lg:flex-row lg:items-end">
          <h2 className="max-w-3xl text-5xl leading-[1] text-white sm:text-7xl">Ready When You Are</h2>
          <a href="#contact" data-intent="event" className="btn-light w-fit">
            Start planning <Arrow />
          </a>
        </div>

        <div className="mb-8 grid gap-14 border-b border-white/10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-xs leading-relaxed">
            <LowveldLogo variant="stacked" tone="light" className="mb-6 block h-auto w-32" />
            <p>{site.tagline}</p>
            <p className="mt-12 border-t font-sans border-white/10 pt-6 text-[0.65rem] md:mt-32 tracking-[0.28em] text-white/50 uppercase">
              In partnership with
            </p>
            <ThirdEyeLogo tone="light" className="mt-4 block h-auto w-36" />
          </div>
          <nav aria-label="Footer">
            <h2 className="font-sans text-xs font-semibold tracking-[0.28em] text-white uppercase">Explore</h2>
            <ul className="mt-5 space-y-3">
              {[...nav, { href: "#faq", label: "FAQ" }, { href: "#contact", label: "Contact" }].map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="text-sm leading-relaxed">
            <h2 className="font-sans text-xs font-semibold tracking-[0.28em] text-white uppercase">Up next</h2>
            <p className="mt-5 text-base font-semibold text-white">
              {hrDay.name} {hrDay.edition}
            </p>
            <p className="mt-1">
              {hrDay.dateLabel} · {hrDay.venue}
            </p>
            <p className="mt-1">From {formatUsd(tickets[0].price)} per delegate</p>
            <a
              href="#tickets"
              className="mt-5 inline-flex items-center gap-1.5 font-semibold text-ember transition-colors hover:text-white"
            >
              Get tickets <Arrow />
            </a>
          </div>
        </div>
      </div>

      <div className="shell-inset grid items-baseline justify-items-center gap-2 pb-8 font-sans text-sm sm:grid-cols-[1fr_auto_1fr]">
        <p className="sm:justify-self-start">
          © {year} {site.name}. All rights reserved.
        </p>
        <a
          href="https://x.com/exxstatix"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Site by exxstatix"
          className="text-sm font-thin tracking-normal lowercase text-white/75 transition-colors hover:text-ember"
        >
          *exxstatix
        </a>
      </div>
    </footer>
  );
}
