"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SearchIcon, XIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export type Faq = { cat: "HR Day" | "Planning" | "Partnership"; q: string; a: string };

// The accordion item animates itself, so no extra wrapper per question.
const MotionItem = motion.create(AccordionItem);

const categories = ["All", "HR Day", "Planning", "Partnership"] as const;

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return text;
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig");
  return text.split(re).map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded-sm bg-gold/40 text-inherit">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [open, setOpen] = useState(faqs[0]?.q ?? "");

  const results = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return faqs.filter(
      (f) => (cat === "All" || f.cat === cat) && words.every((w) => `${f.q} ${f.a}`.toLowerCase().includes(w)),
    );
  }, [faqs, query, cat]);

  // While searching, keep an answer open: the visitor's choice if it still matches, else the top hit.
  const openValue = open && !results.some((r) => r.q === open) ? (results[0]?.q ?? "") : open;

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions"
            aria-label="Search frequently asked questions"
            className="h-12 w-full rounded-full border border-border bg-card pr-11 pl-11 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <XIcon className="size-4" />
            </button>
          ) : null}
        </div>
        <div role="group" aria-label="Filter by topic" className="flex gap-1 overflow-x-auto rounded-full border border-border bg-card p-1">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={cn(
                "h-10 shrink-0 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors",
                cat === c ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {results.length} {results.length === 1 ? "question" : "questions"} shown
      </p>

      <Accordion type="single" collapsible value={openValue} onValueChange={setOpen} className="mt-4 w-full">
        <AnimatePresence initial={false}>
          {results.map((f) => (
            <MotionItem
              key={f.q}
              value={f.q}
              layout="position"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="border-border py-2"
            >
                <AccordionTrigger className="gap-4 py-6 font-heading text-xl font-semibold hover:no-underline sm:text-[1.375rem] sm:leading-tight">
                  <span className="flex-1">
                    <Highlight text={f.q} query={query} />
                  </span>
                  {f.cat === "HR Day" ? (
                    <span className="mt-[0.3em] shrink-0 rounded-full bg-ember/12 px-2 py-0.5 font-sans text-[0.6rem] leading-normal font-semibold tracking-wider whitespace-nowrap text-[oklch(0.5_0.18_38)] uppercase dark:text-ember">
                      HR Day
                    </span>
                  ) : null}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                  <Highlight text={f.a} query={query} />
                </AccordionContent>
            </MotionItem>
          ))}
        </AnimatePresence>
      </Accordion>

      {results.length === 0 ? (
        <div className="list-rows mt-6 py-10 text-center">
          <p className="font-heading text-2xl tracking-[-0.03em] font-semibold">No questions match{query ? ` “${query}”` : ""}.</p>
          <p className="mt-2 text-muted-foreground">Ask us directly and we&apos;ll get back to you.</p>
          <div className="mt-5 flex justify-center gap-3">
            <button type="button" onClick={() => { setQuery(""); setCat("All"); }} className="h-11 rounded-full border border-border px-5 text-sm font-medium hover:bg-muted">
              Show all questions
            </button>
            <a href="#contact" data-intent="event" className="h-11 rounded-full bg-primary px-5 text-sm leading-11 font-medium text-primary-foreground hover:bg-forest-deep dark:hover:bg-leaf/85">
              Ask a question
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
