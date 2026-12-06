"use client";

import { useEffect, useState } from "react";
import { ArrowUpRightIcon, MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LowveldLogo, ThirdEyeLogo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the nav item for the section currently in view.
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
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-border/70 bg-background/80 shadow-[0_1px_30px_-12px_rgb(0_0_0/0.15)] backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <div className={cn("mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8", scrolled ? "h-16" : "h-20")}>
        <a href="#top" aria-label="Lowveld Events, back to top" className="rounded-md">
          <LowveldLogo variant="horizontal" eager className={cn("h-auto transition-all duration-500", scrolled ? "w-36" : "w-40 sm:w-44")} />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                "aria-[current=true]:text-foreground",
              )}
            >
              {item.label}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-leaf transition-transform duration-300",
                  active === item.href && "scale-x-100",
                )}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Button asChild className="hidden h-10 rounded-full px-5 sm:inline-flex">
            <a href="#contact">
              Plan your event <ArrowUpRightIcon data-icon="inline-end" />
            </a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="rounded-full lg:hidden" aria-label="Open menu">
                <MenuIcon className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm gap-0 p-0">
              <div className="border-b border-border p-6">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
                <LowveldLogo variant="horizontal" className="h-auto w-40" />
              </div>
              <nav aria-label="Mobile" className="flex flex-col p-4">
                {nav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <a
                      href={item.href}
                      className="rounded-xl px-4 py-3.5 font-heading text-2xl transition-colors hover:bg-muted"
                    >
                      {item.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto space-y-6 border-t border-border p-6">
                <SheetClose asChild>
                  <Button asChild className="h-12 w-full rounded-full text-base">
                    <a href="#contact">Plan your event</a>
                  </Button>
                </SheetClose>
                <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-muted-foreground uppercase">
                  <span>In partnership with</span>
                  <ThirdEyeLogo className="h-auto w-24" />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
