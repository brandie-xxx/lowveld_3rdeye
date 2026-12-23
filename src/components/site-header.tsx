"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Arrow } from "@/components/arrow";
import { LowveldLogo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { useCountdown } from "@/lib/use-countdown";
import { hrDay, nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Every page section the menu lists, in page order. */
const menu = [...nav, { href: "#faq", label: "FAQ" }, { href: "#contact", label: "Contact" }] as const;

const bar =
  "flex h-[calc(4.5rem+env(safe-area-inset-top))] items-center justify-between px-5 pt-[env(safe-area-inset-top)] sm:px-8 xl:px-[calc((100%-80rem)/2+2rem)]";

/** Two-line hamburger that folds into a cross. */
function Burger({ open }: { open: boolean }) {
  const line =
    "absolute left-1/2 h-[1.5px] w-5 -translate-x-1/2 rounded-full bg-current transition-transform duration-300";
  return (
    <span aria-hidden className="relative block size-5">
      <span className={cn(line, "top-[7px]", open && "translate-y-[2.75px] rotate-45")} />
      <span className={cn(line, "top-[12.5px]", open && "-translate-y-[2.75px] -rotate-45")} />
    </span>
  );
}

export function SiteHeader() {
  // Over the dark hero the bar is transparent with white marks; past it, it turns solid.
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string>("");
  // Tucks away while reading down the page, returns as soon as the visitor scrolls up.
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const c = useCountdown();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > window.innerHeight * 0.75);
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > window.innerHeight * 1.2);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = ["#top", ...menu.map((n) => n.href)]
      .map((href) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id === "top" ? "" : `#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const iconBtn =
    "grid size-12 place-items-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember";

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[translate,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:translate-y-0",
          bar,
          solid ? "border-border bg-background" : "border-transparent text-white",
          hidden && !open && "-translate-y-full",
        )}
      >
        <a href="#top" aria-label="Lowveld Events, back to top" className="rounded-md">
          <LowveldLogo variant="icon" tone={solid ? "auto" : "dark"} eager className="h-10 w-auto" />
        </a>
        <DialogPrimitive.Trigger
          aria-label="Open menu"
          className={cn(
            iconBtn,
            solid ? "border-border hover:bg-muted" : "border-white/30 hover:border-white/60 hover:bg-white/10",
          )}
        >
          <Burger open={false} />
        </DialogPrimitive.Trigger>
      </header>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Content
          data-lenis-prevent
          aria-describedby={undefined}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-background text-foreground data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0 data-open:duration-300"
        >
          <DialogPrimitive.Title className="sr-only">Menu</DialogPrimitive.Title>
          <div className={cn(bar, "shrink-0 border-b border-border")}>
            <DialogPrimitive.Close asChild>
              <a href="#top" aria-label="Lowveld Events, back to top" className="rounded-md">
                <LowveldLogo variant="horizontal" className="h-9 w-auto" />
              </a>
            </DialogPrimitive.Close>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <DialogPrimitive.Close aria-label="Close menu" className={cn(iconBtn, "border-border hover:bg-muted")}>
                <Burger open />
              </DialogPrimitive.Close>
            </div>
          </div>

          <div className="shell grid flex-1 gap-12 py-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:py-16">
            <nav aria-label="Main">
              <ol className="border-t border-border">
                {menu.map((item, i) => (
                  <li
                    key={item.href}
                    style={{ animationDelay: `${80 + i * 45}ms` }}
                    className="border-b border-border animate-in fill-mode-both fade-in-0 slide-in-from-bottom-3 duration-500 motion-reduce:animate-none"
                  >
                    <DialogPrimitive.Close asChild>
                      <a
                        href={item.href}
                        aria-current={active === item.href ? "true" : undefined}
                        className="group flex items-baseline gap-5 py-3.5 transition-colors hover:text-ember-deep aria-[current]:text-ember-deep sm:py-4 dark:hover:text-ember dark:aria-[current]:text-ember"
                      >
                        <span className="w-6 text-xs text-muted-foreground tabular-nums group-aria-[current]:text-current">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-hero text-[clamp(1.5rem,3.4vw,2.75rem)] leading-none font-semibold tracking-[-0.015em]">
                          {item.label}
                        </span>
                        <Arrow className="ml-auto size-5 -translate-x-2 opacity-0 transition-[translate,opacity] duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </a>
                    </DialogPrimitive.Close>
                  </li>
                ))}
              </ol>
            </nav>

            <aside
              style={{ animationDelay: "220ms" }}
              className="flex flex-col gap-8 animate-in fill-mode-both fade-in-0 slide-in-from-bottom-3 duration-500 motion-reduce:animate-none"
            >
              <DialogPrimitive.Close asChild>
                <a href="#hr-day" className="backdrop-night block rounded-[1.75rem] p-7 text-white">
                  <span className="text-xs font-semibold tracking-[0.25em] text-ember uppercase">Up next</span>
                  <span className="mt-2 block font-heading text-2xl font-semibold tracking-tight">{hrDay.name}</span>
                  <span className="mt-1 block text-sm text-white/65">
                    {hrDay.dateLabel} · {hrDay.venue}
                  </span>
                  <span className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-5">
                    {(
                      [
                        ["Days", c?.days],
                        ["Hours", c?.hours],
                        ["Minutes", c?.minutes],
                      ] as const
                    ).map(([u, v]) => (
                      <span key={u}>
                        <span className="block text-[2.25rem] font-semibold tracking-[-0.03em] tabular-nums">
                          {v === undefined ? "--" : String(v).padStart(2, "0")}
                        </span>
                        <span className="mt-1 block text-[0.65rem] tracking-[0.2em] text-white/55 uppercase">{u}</span>
                      </span>
                    ))}
                  </span>
                </a>
              </DialogPrimitive.Close>

              <div className="grid gap-3 sm:grid-cols-2">
                <DialogPrimitive.Close asChild>
                  <a href="#tickets" className="btn-ember">
                    Get tickets <Arrow />
                  </a>
                </DialogPrimitive.Close>
                <DialogPrimitive.Close asChild>
                  <a href="#contact" data-intent="event" className="btn-outline">
                    Plan your event <Arrow />
                  </a>
                </DialogPrimitive.Close>
              </div>

              <dl className="mt-auto grid gap-5 text-sm">
                {site.contactEmail ? (
                  <div>
                    <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Email</dt>
                    <dd className="mt-1">
                      <a href={`mailto:${site.contactEmail}`} className="underline-offset-4 hover:underline">
                        {site.contactEmail}
                      </a>
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">In partnership with</dt>
                  <dd className="mt-1">{site.partner}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
