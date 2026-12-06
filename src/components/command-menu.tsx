"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Dialog } from "radix-ui";
import { useTheme } from "next-themes";
import {
  ArrowRightIcon,
  CalendarPlusIcon,
  CornerDownLeftIcon,
  HashIcon,
  HandshakeIcon,
  LaptopIcon,
  MicIcon,
  MoonIcon,
  SearchIcon,
  Share2Icon,
  SunIcon,
  TicketIcon,
  CalendarHeartIcon,
  type LucideIcon,
} from "lucide-react";
import { requestEnquiry } from "@/lib/enquiry";
import { scrollToId } from "@/lib/scroll";
import { copyText, shareHrDay } from "@/lib/share";
import { formatUsd, hrDay, hrDayCalendar, nav, tickets } from "@/lib/site";
import { cn } from "@/lib/utils";

const noSubscribe = () => () => {};
const isMacClient = () => /Mac|iPhone|iPad/.test(navigator.userAgent);
const isMacServer = () => true;

type Command = { id: string; group: string; label: string; icon: LucideIcon; keywords?: string; hint?: string; run: () => void };

/**
 * ⌘K / Ctrl+K (or "/") opens a quick menu to jump to any section or take any action.
 * Built on Radix Dialog with an ARIA combobox + listbox, so it works fully from the keyboard.
 */
export function CommandMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const { setTheme } = useTheme();
  const listId = useId();
  const isMac = useSyncExternalStore(noSubscribe, isMacClient, isMacServer);

  const commands = useMemo<Command[]>(
    () => [
      ...[...nav, { href: "#contact", label: "Contact" }].map((n) => ({
        id: `go-${n.href}`,
        group: "Jump to",
        label: n.label,
        icon: ArrowRightIcon,
        keywords: n.href,
        run: () => scrollToId(n.href.slice(1)),
      })),
      { id: "delegate", group: "HR Day 2027", label: "Request delegate tickets", icon: TicketIcon, keywords: "attend register book price", hint: formatUsd(tickets[0].price), run: () => requestEnquiry({ intent: "attend", option: tickets[0].option }) },
      { id: "exhibition", group: "HR Day 2027", label: "Request exhibition tickets", icon: TicketIcon, keywords: "exhibit stand exhibitor book price", hint: formatUsd(tickets[1].price), run: () => requestEnquiry({ intent: "attend", option: tickets[1].option }) },
      { id: "sponsor", group: "HR Day 2027", label: "Request the sponsor prospectus", icon: HandshakeIcon, keywords: "sponsor exhibit partner package", run: () => requestEnquiry({ intent: "sponsor" }) },
      { id: "speak", group: "HR Day 2027", label: "Propose a session", icon: MicIcon, keywords: "speak keynote panel workshop", run: () => requestEnquiry({ intent: "speak" }) },
      { id: "ics", group: "HR Day 2027", label: "Add to Apple / Outlook calendar", icon: CalendarPlusIcon, keywords: "save the date ics", hint: hrDay.dateLabel, run: () => (window.location.href = hrDayCalendar.ics) },
      { id: "gcal", group: "HR Day 2027", label: "Add to Google Calendar", icon: CalendarPlusIcon, keywords: "save the date", run: () => window.open(hrDayCalendar.google, "_blank", "noopener,noreferrer") },
      { id: "share", group: "HR Day 2027", label: "Share HR Day", icon: Share2Icon, keywords: "link send", run: () => void shareHrDay() },
      { id: "hashtag", group: "HR Day 2027", label: "Copy the hashtag", icon: HashIcon, hint: hrDay.hashtag, run: () => void copyText(hrDay.hashtag, "Hashtag") },
      { id: "event", group: "Lowveld Events", label: "Plan an HR event", icon: CalendarHeartIcon, keywords: "conference summit awards masterclass workshop wellness engagement forum enquiry quote", run: () => requestEnquiry({ intent: "event" }) },
      { id: "light", group: "Appearance", label: "Light theme", icon: SunIcon, keywords: "mode", run: () => setTheme("light") },
      { id: "dark", group: "Appearance", label: "Dark theme", icon: MoonIcon, keywords: "mode night", run: () => setTheme("dark") },
      { id: "system", group: "Appearance", label: "Match my device", icon: LaptopIcon, keywords: "system auto theme", run: () => setTheme("system") },
    ],
    [setTheme],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    const words = q.split(/\s+/);
    return commands.filter((c) => {
      const hay = `${c.label} ${c.group} ${c.keywords ?? ""} ${c.hint ?? ""}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [commands, query]);

  const current = Math.min(active, Math.max(results.length - 1, 0));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest("input, textarea, select, [contenteditable='true']");
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${current}"]`)?.scrollIntoView({ block: "nearest" });
  }, [current]);

  function onOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setQuery("");
      setActive(0);
    }
  }

  function run(cmd: Command | undefined) {
    if (!cmd) return;
    onOpenChange(false);
    // Let the dialog close and hand focus back before scrolling or opening anything.
    window.setTimeout(cmd.run, 60);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((current + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((current - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Home") {
      setActive(0);
    } else if (e.key === "End") {
      setActive(results.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[current]);
    }
  }

  let lastGroup = "";

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Search and quick actions"
          aria-keyshortcuts="Control+K Meta+K"
          className={cn(
            "group inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm font-medium transition-colors",
            className,
          )}
        >
          <SearchIcon className="size-[1.1rem]" />
          <kbd className="hidden rounded-md border border-current/20 px-1.5 py-0.5 font-mono text-[0.65rem] opacity-70 xl:inline">{isMac ? "⌘K" : "Ctrl K"}</kbd>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-forest-ink/40 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-[12vh] left-1/2 z-[81] w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-3xl border border-border bg-popover text-popover-foreground shadow-[0_40px_120px_-30px_rgb(0_0_0/0.5)] outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
        >
          <Dialog.Title className="sr-only">Search and quick actions</Dialog.Title>
          <div className="flex items-center gap-3 border-b border-border px-5">
            <SearchIcon className="size-5 shrink-0 text-muted-foreground" />
            <input
              autoFocus
              role="combobox"
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={results[current] ? `${listId}-${results[current].id}` : undefined}
              aria-autocomplete="list"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              placeholder="Jump to a section or take an action…"
              className="h-16 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground focus-visible:outline-none"
            />
            <kbd className="hidden rounded-md border border-border px-1.5 py-0.5 font-mono text-[0.65rem] text-muted-foreground sm:inline">esc</kbd>
          </div>

          <div ref={listRef} id={listId} role="listbox" aria-label="Results" data-lenis-prevent className="max-h-[min(60vh,28rem)] overflow-y-auto overscroll-contain p-2">
            {results.length === 0 ? (
              <p className="px-4 py-10 text-center text-sm text-muted-foreground">
                Nothing matches &ldquo;{query}&rdquo;. Try &ldquo;sponsor&rdquo;, &ldquo;calendar&rdquo; or &ldquo;FAQ&rdquo;.
              </p>
            ) : (
              results.map((cmd, i) => {
                const header = cmd.group !== lastGroup ? cmd.group : null;
                lastGroup = cmd.group;
                const Icon = cmd.icon;
                const isActive = i === current;
                return (
                  <div key={cmd.id}>
                    {header ? (
                      <p role="presentation" className="px-3 pt-3 pb-1.5 font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                        {header}
                      </p>
                    ) : null}
                    <div
                      id={`${listId}-${cmd.id}`}
                      role="option"
                      aria-selected={isActive}
                      data-index={i}
                      onPointerMove={() => setActive(i)}
                      onClick={() => run(cmd)}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                        isActive ? "bg-muted text-foreground" : "text-foreground/85",
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-8 shrink-0 place-items-center rounded-lg border border-border transition-colors",
                          isActive && (cmd.group === "HR Day 2027" ? "border-ember/40 bg-ember/10 text-ember" : "border-leaf/40 bg-leaf/10 text-leaf"),
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="flex-1 truncate">{cmd.label}</span>
                      {cmd.hint ? <span className="font-mono text-xs text-muted-foreground">{cmd.hint}</span> : null}
                      {isActive ? <CornerDownLeftIcon className="size-3.5 text-muted-foreground" /> : null}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="flex items-center gap-4 border-t border-border bg-muted/40 px-5 py-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <kbd className="rounded border border-border bg-background px-1 font-mono">↑</kbd>
              <kbd className="rounded border border-border bg-background px-1 font-mono">↓</kbd> navigate
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="rounded border border-border bg-background px-1 font-mono">↵</kbd> select
            </span>
            <span className="ml-auto hidden sm:inline">
              Press <kbd className="rounded border border-border bg-background px-1 font-mono">/</kbd> anywhere to open
            </span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
