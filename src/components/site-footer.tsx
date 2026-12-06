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
    <footer className="m-2 overflow-hidden rounded-[2.25rem] bg-forest-ink text-white/70 sm:m-3">
      <div className="shell sm:px-10">
        {/* Closing call to action */}
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pt-20 pb-16 sm:pt-28 lg:flex-row lg:items-end">
          <h2 className="max-w-3xl text-5xl leading-[1] font-normal text-white sm:text-7xl">Ready When You Are</h2>
          <a href="#contact" data-intent="event" className="btn-light w-fit">
            Start planning <Arrow />
          </a>
        </div>

        <div className="grid gap-14 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
          <p className="max-w-xs leading-relaxed">
            <LowveldLogo variant="stacked" tone="light" className="mb-6 block h-auto w-44" />
            {site.tagline}
          </p>
          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold tracking-[0.28em] text-white uppercase">Explore</h2>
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
          <p className="max-w-xs text-sm leading-relaxed">
            <span className="block text-xs font-semibold tracking-[0.28em] text-white uppercase">In partnership with</span>
            <ThirdEyeLogo tone="light" className="my-6 block h-auto w-44" />
            {site.partner}
          </p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div
        aria-hidden
        className="mx-4 aspect-[625/239] bg-white/[0.07] sm:mx-8 min-[98rem]:mx-auto min-[98rem]:max-w-[94rem]"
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

      <p className="shell flex flex-col justify-between gap-4 py-8 text-sm sm:flex-row sm:items-center sm:px-10">
        <span>
          © {year} {site.name}. All rights reserved.
        </span>
        <span className="flex items-center gap-6">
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
        </span>
      </p>
    </footer>
  );
}
