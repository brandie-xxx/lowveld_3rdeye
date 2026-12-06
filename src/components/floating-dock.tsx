"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpIcon, XIcon } from "lucide-react";
import { useCountdown } from "@/lib/use-countdown";
import { hrDay } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Arrow } from "@/components/arrow";

/**
 * Bottom-of-screen dock: once the visitor has scrolled past the HR Day section, a compact
 * countdown with a "Register" shortcut follows them (until they reach the form or dismiss it),
 * next to a back-to-top button. On phones it spans the width, clear of the home indicator.
 */
export function FloatingDock() {
  const [state, setState] = useState({ pill: false, top: false });
  const [dismissed, setDismissed] = useState(false);
  const c = useCountdown();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const hr = document.getElementById("hr-day")?.getBoundingClientRect();
      const contact = document.getElementById("contact")?.getBoundingClientRect();
      const footer = document.querySelector("footer")?.getBoundingClientRect();
      const pastHr = hr ? hr.bottom < vh * 0.4 : false;
      const atForm = (contact && contact.top < vh * 0.9 && contact.bottom > 0) || (footer && footer.top < vh);
      const next = { pill: pastHr && !atForm, top: window.scrollY > vh * 1.5 };
      setState((s) => (s.pill === next.pill && s.top === next.top ? s : next));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const showPill = state.pill && !dismissed;
  const spring = { type: "spring", stiffness: 380, damping: 30 } as const;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-end gap-2 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-8 sm:pb-8">
      <AnimatePresence>
        {showPill ? (
          <motion.aside
            key="pill"
            aria-label="International HR Day countdown"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={spring}
            className="pointer-events-auto flex min-w-0 flex-1 items-center gap-2 sm:flex-none"
          >
            <div className="flex h-13 min-w-0 flex-1 items-center gap-3 rounded-full border border-white/10 bg-[oklch(0.18_0.025_45)] pr-2 pl-4 text-white sm:pl-5">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-ember" />
              <a href="#hr-day" className="min-w-0 flex-1 leading-tight sm:flex-none">
                <span className="block truncate text-sm font-semibold">HR Day 2027</span>
                <span className="block truncate font-mono text-[0.7rem] text-white/65 tabular-nums">
                  {c ? (
                    c.done ? (
                      "Happening today"
                    ) : (
                      <>
                        {c.days} days
                        <span className="hidden sm:inline">
                          {" "}
                          · {String(c.hours).padStart(2, "0")}h {String(c.minutes).padStart(2, "0")}m
                        </span>{" "}
                        to go
                      </>
                    )
                  ) : (
                    hrDay.dateLabel
                  )}
                </span>
              </a>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Hide HR Day reminder"
                className="grid size-8 shrink-0 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <XIcon className="size-4" />
              </button>
            </div>
            <a href="#tickets" className="btn-ember h-13 shrink-0 px-5 text-sm sm:px-6">
              Tickets <Arrow />
            </a>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {state.top ? (
          <motion.a
            key="top"
            href="#top"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            transition={spring}
            className={cn(
              "pointer-events-auto ml-auto grid size-13 shrink-0 place-items-center rounded-full border border-border bg-background transition-colors hover:border-foreground/40",
            )}
          >
            <ArrowUpIcon className="size-5" />
          </motion.a>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
