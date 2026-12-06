import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
import { nav, site } from "@/lib/site";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getYear();
  return (
    <footer className="relative overflow-hidden bg-forest-ink text-white/70">
      <div aria-hidden className="absolute -top-40 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-forest/60 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-14 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <LowveldLogo variant="stacked" tone="light" className="h-auto w-48" />
            <p className="mt-6 max-w-xs leading-relaxed">{site.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <p className="text-xs font-semibold tracking-[0.28em] text-white uppercase">Explore</p>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-leaf">{n.label}</a>
                </li>
              ))}
              <li>
                <a href="#contact" className="transition-colors hover:text-leaf">Contact</a>
              </li>
            </ul>
          </nav>
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-white uppercase">In partnership with</p>
            <ThirdEyeLogo tone="light" className="mt-6 h-auto w-44" />
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row">
          <p>© {year} {site.name}. All rights reserved.</p>
          <a href="#top" className="transition-colors hover:text-leaf">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
