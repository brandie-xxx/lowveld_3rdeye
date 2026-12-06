"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { MenuIcon } from "lucide-react";
import { Arrow } from "@/components/arrow";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LowveldLogo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandMenu } from "@/components/command-menu";
import { useCountdown } from "@/lib/use-countdown";
import { hrDay, nav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  // "over" = floating over the dark hero scene; "solid" = past the hero.
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string>("");
  // Tucks away while reading down the page, returns as soon as the visitor scrolls up.
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const c = useCountdown();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 });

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

    const sections = ["#top", ...nav.map((n) => n.href)]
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

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-ember"
      />
      <header
        className={cn(
          "fixed inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] z-50 mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl border pr-2 pl-5 transition-[translate,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:translate-y-0 sm:inset-x-6 sm:top-5 sm:pl-6",
          solid ? "border-border bg-background/80 backdrop-blur-xl" : "border-white/10 bg-white/5 text-white backdrop-blur-md",
          hidden && !menuOpen && "-translate-y-[calc(100%+2rem)]",
        )}
      >
          <a href="#top" aria-label="Lowveld Events, back to top" className="rounded-md">
            {solid ? (
              <LowveldLogo variant="horizontal" eager className="h-auto w-36" />
            ) : (
              <LowveldLogo variant="horizontal" tone="light" eager className="h-auto w-36" />
            )}
          </a>

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {nav.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? solid
                        ? "text-ember-deep dark:text-ember"
                        : "text-gold"
                      : solid
                        ? "text-muted-foreground hover:text-foreground"
                        : "text-white/75 hover:text-white",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className={cn("flex items-center gap-1", !solid && "[&_button]:text-white [&_button:hover]:bg-white/15")}>
            <CommandMenu className={solid ? "text-muted-foreground hover:bg-muted hover:text-foreground" : "text-white hover:bg-white/15"} />
            <ThemeToggle />
            <a
              href="#contact"
              data-intent="event"
              className={cn(
                "ml-2 hidden items-center gap-1.5 px-2 text-sm font-semibold underline-offset-6 transition-colors hover:underline sm:inline-flex",
                solid ? "text-forest dark:text-leaf" : "text-white",
              )}
            >
              Plan your event <Arrow />
            </a>
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon-lg" className="size-11 rounded-full lg:hidden" aria-label="Open menu">
                  <MenuIcon className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" data-lenis-prevent className="w-full gap-0 overflow-y-auto p-0 sm:max-w-md [&>*]:shrink-0">
                <div className="border-b border-border p-6">
                  <SheetTitle className="sr-only">Menu</SheetTitle>
                  <SheetDescription className="sr-only">Site navigation</SheetDescription>
                  <LowveldLogo variant="horizontal" className="h-auto w-40" />
                </div>
                <SheetClose asChild>
                  <a
                    href="#hr-day"
                    className="relative mx-4 mt-4 block overflow-hidden rounded-3xl bg-[oklch(0.18_0.025_45)] p-5 text-white"
                  >
                    <span className="relative font-mono text-[0.65rem] tracking-[0.25em] text-ember uppercase">{hrDay.dateLabel}</span>
                    <span className="relative mt-1 block font-heading text-xl font-semibold">{hrDay.name}</span>
                    <span className="relative mt-3 flex gap-4 font-mono text-sm tabular-nums">
                      {(
                        [
                          ["d", c?.days],
                          ["h", c?.hours],
                          ["m", c?.minutes],
                        ] as const
                      ).map(([u, v]) => (
                        <span key={u}>
                          <span className="text-2xl">{v === undefined ? "--" : String(v).padStart(2, "0")}</span>
                          <span className="ml-0.5 text-white/55">{u}</span>
                        </span>
                      ))}
                    </span>
                  </a>
                </SheetClose>
                <nav aria-label="Mobile" className="flex flex-col p-4">
                  {[...nav, { href: "#contact", label: "Contact" }].map((item, i) => (
                    <SheetClose asChild key={item.href}>
                      <a
                        href={item.href}
                        aria-current={active === item.href ? "true" : undefined}
                        className="group flex items-baseline gap-4 px-4 py-3 transition-colors hover:text-ember-deep aria-[current]:text-ember-deep dark:hover:text-ember dark:aria-[current]:text-ember"
                      >
                        <span className="font-heading text-sm text-muted-foreground group-aria-[current]:text-ember">0{i + 1}</span>
                        <span className="font-heading text-3xl font-semibold tracking-tight">
                          {item.label}
                        </span>
                      </a>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto space-y-6 border-t border-border p-6">
                  <SheetClose asChild>
                    <Button asChild className="h-12 w-full rounded-full text-base">
                      <a href="#contact" data-intent="event">Plan your event</a>
                    </Button>
                  </SheetClose>
                  <p className="text-sm text-muted-foreground">With Third Eye Africa Consulting Group</p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
      </header>
    </>
  );
}
