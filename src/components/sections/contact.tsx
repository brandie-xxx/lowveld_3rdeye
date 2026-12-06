"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRightIcon,
  CalendarHeartIcon,
  CheckCircle2Icon,
  CheckIcon,
  Clock3Icon,
  CopyIcon,
  HandshakeIcon,
  HistoryIcon,
  MessageCircleHeartIcon,
  MicIcon,
  MinusIcon,
  PlusIcon,
  RotateCcwIcon,
  TicketIcon,
  XIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Reveal } from "@/components/reveal";
import { ENQUIRY_EVENT, intents, isIntent, type EnquiryRequest, type IntentId } from "@/lib/enquiry";
import { copyText } from "@/lib/share";
import { eventTypes, formatUsd, site, tickets } from "@/lib/site";
import { cn } from "@/lib/utils";

const promises = [
  { icon: MessageCircleHeartIcon, title: "A real conversation", text: "Speak to a planner, not a form letter." },
  { icon: Clock3Icon, title: "Tailored to you", text: "Every plan starts from your brief, not a template." },
  { icon: CheckCircle2Icon, title: "One team throughout", text: "From first brief to final session." },
];

const intentIcons: Record<IntentId, typeof TicketIcon> = {
  attend: TicketIcon,
  sponsor: HandshakeIcon,
  speak: MicIcon,
  event: CalendarHeartIcon,
};

/** What each kind of visitor is asked. Only the relevant questions are shown. */
const config: Record<
  IntentId,
  {
    optionLabel: string;
    options: readonly string[];
    org: boolean;
    messageLabel: string;
    placeholder: string;
    messageRequired: boolean;
    subject: string;
    submit: string;
  }
> = {
  attend: {
    optionLabel: "Which ticket?",
    options: tickets.map((t) => t.option),
    org: true,
    messageLabel: "Anything we should know?",
    placeholder: "Names of other delegates, invoicing details, accessibility needs…",
    messageRequired: false,
    subject: "HR Day 2027: ticket request",
    submit: "Request tickets",
  },
  sponsor: {
    optionLabel: "Which package interests you?",
    options: ["Headline partner", "Gold sponsor", "Not sure yet"],
    org: true,
    messageLabel: "Your goals for HR Day",
    placeholder: "Who you'd like to reach, products to showcase, budget range…",
    messageRequired: false,
    subject: "HR Day 2027: sponsorship prospectus request",
    submit: "Request the prospectus",
  },
  speak: {
    optionLabel: "What would you like to do?",
    options: ["Keynote", "Panel", "Workshop", "Host an HR Day activity"],
    org: true,
    messageLabel: "Your idea",
    placeholder: "A working title and a few lines on what HR leaders will take away…",
    messageRequired: true,
    subject: "HR Day 2027: session or activity proposal",
    submit: "Send proposal",
  },
  event: {
    optionLabel: "What are you planning?",
    options: eventTypes,
    org: false,
    messageLabel: "Tell us about your HR event",
    placeholder: "Objectives, audience, venue ideas, budget range…",
    messageRequired: true,
    subject: "HR event enquiry",
    submit: "Send enquiry",
  },
};

const guestRanges = ["Under 50", "50–150", "150–300", "300+"]; // delegates
const textFields = ["name", "email", "phone", "organisation", "role", "date", "message"] as const;
type TextField = (typeof textFields)[number];
type Errors = Partial<Record<"name" | "email" | "message", string>>;

// ---- Draft autosave -------------------------------------------------------------------------
const DRAFT_KEY = "lowveld-enquiry-draft";
type Draft = { intent: IntentId; option: string; guests: string; qty?: number; fields: Partial<Record<TextField, string>> };

// Read once per page load, so the "restore" prompt reflects the previous visit, not this one.
let draftAtLoad: string | undefined;
const readDraftAtLoad = () => {
  if (draftAtLoad === undefined) {
    try {
      draftAtLoad = localStorage.getItem(DRAFT_KEY) ?? "";
    } catch {
      draftAtLoad = "";
    }
  }
  return draftAtLoad;
};
const noSubscribe = () => () => {};
const emptyDraft = () => "";

function parseDraft(raw: string): Draft | null {
  try {
    const d = JSON.parse(raw) as Draft;
    return isIntent(d.intent) && (d.fields.name || d.fields.message) ? d : null;
  } catch {
    return null;
  }
}

const chip =
  "h-10 rounded-full border border-border bg-background px-4 text-sm font-medium transition-all hover:border-leaf/60 hover:bg-background data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground";

function validate(field: keyof Errors, value: string, messageRequired: boolean): string | undefined {
  if (field === "name" && !value.trim()) return "Please tell us your name.";
  if (field === "email" && !/^\S+@\S+\.\S+$/.test(value.trim())) return "Please enter a valid email address.";
  if (field === "message" && messageRequired && value.trim().length < 10) return "A few more details will help us plan.";
  return undefined;
}

export function Contact() {
  const [intent, setIntent] = useState<IntentId>("attend");
  const [options, setOptions] = useState<Partial<Record<IntentId, string>>>({});
  const [guests, setGuests] = useState("");
  const [qty, setQty] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const [messageLength, setMessageLength] = useState(0);
  const [sent, setSent] = useState<string | null>(null);
  const [draftDismissed, setDraftDismissed] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const headingId = useId();

  const cfg = config[intent];
  const option = options[intent] ?? "";
  const ticket = intent === "attend" ? tickets.find((t) => t.option === option) : undefined;
  const savedDraft = parseDraft(useSyncExternalStore(noSubscribe, readDraftAtLoad, emptyDraft));
  const showDraft = Boolean(savedDraft) && !draftDismissed && !sent;

  // Calls to action anywhere on the page land here, pre-set.
  const applyRequest = useCallback((req: EnquiryRequest) => {
    setIntent(req.intent);
    if (req.option) setOptions((o) => ({ ...o, [req.intent]: req.option }));
    setSent(null);
    // Replay a soft ring around the form so the visitor sees where they landed.
    const card = cardRef.current;
    if (card) {
      card.classList.remove("animate-attention");
      void card.offsetWidth;
      card.classList.add("animate-attention");
    }
    window.setTimeout(() => {
      formRef.current?.querySelector<HTMLInputElement>('[name="name"]')?.focus({ preventScroll: true });
    }, 900);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-intent]");
      const id = el?.dataset.intent;
      if (isIntent(id)) applyRequest({ intent: id, option: el?.dataset.intentOption });
    };
    const onRequest = (e: Event) => applyRequest((e as CustomEvent<EnquiryRequest>).detail);
    document.addEventListener("click", onClick, true);
    window.addEventListener(ENQUIRY_EVENT, onRequest);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(ENQUIRY_EVENT, onRequest);
    };
  }, [applyRequest]);

  function readFields(): Partial<Record<TextField, string>> {
    const form = formRef.current;
    if (!form) return {};
    const data = new FormData(form);
    return Object.fromEntries(textFields.map((f) => [f, String(data.get(f) ?? "")]).filter(([, v]) => v));
  }

  function saveDraft() {
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      try {
        const draft: Draft = { intent, option, guests, qty, fields: readFields() };
        if (draft.fields.name || draft.fields.message) localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } catch {
        /* storage unavailable: autosave is a nicety */
      }
    }, 400);
  }

  function restoreDraft() {
    if (!savedDraft) return;
    flushSync(() => {
      setIntent(savedDraft.intent);
      if (savedDraft.option) setOptions((o) => ({ ...o, [savedDraft.intent]: savedDraft.option }));
      setGuests(savedDraft.guests);
      setQty(savedDraft.qty ?? 1);
      setDraftDismissed(true);
    });
    const form = formRef.current;
    for (const [name, value] of Object.entries(savedDraft.fields)) {
      const el = form?.elements.namedItem(name);
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) el.value = value ?? "";
    }
    setMessageLength(savedDraft.fields.message?.length ?? 0);
    toast.success("Draft restored");
  }

  function discardDraft() {
    setDraftDismissed(true);
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {}
  }

  function onBlur(e: React.FocusEvent<HTMLFormElement>) {
    const t = e.target as unknown as HTMLInputElement;
    const name = t.name as keyof Errors;
    if (!["name", "email", "message"].includes(name)) return;
    // Validate on leaving a field, but only once something was typed or an error is showing.
    if (!t.value && !errors[name]) return;
    setErrors((prev) => ({ ...prev, [name]: validate(name, t.value, cfg.messageRequired) }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = readFields();
    const next: Errors = {};
    for (const field of ["name", "email", "message"] as const) {
      const err = validate(field, f[field] ?? "", cfg.messageRequired);
      if (err) next[field] = err;
    }
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const intentLabel = intents.find((i) => i.id === intent)!.label;
    const lines = [
      `Enquiry: ${intentLabel}`,
      option && `${cfg.optionLabel.replace("?", "")}: ${option}`,
      ticket && `Number of tickets: ${qty}`,
      ticket && `Estimated total: ${formatUsd(ticket.price * qty)} USD`,
      `Name: ${f.name}`,
      `Email: ${f.email}`,
      f.phone && `Phone: ${f.phone}`,
      f.organisation && `Organisation: ${f.organisation}`,
      f.role && `Role: ${f.role}`,
      intent === "event" && f.date && `Preferred date: ${f.date}`,
      intent === "event" && guests && `Delegates: ${guests}`,
      f.message && `\n${f.message}`,
    ].filter(Boolean) as string[];
    const body = lines.join("\n");

    if (!site.contactEmail) {
      toast.info("Enquiries aren't connected yet", { description: "Please check back soon." });
      return;
    }

    const subject = intent === "event" && option ? `${cfg.subject}: ${option}` : cfg.subject;
    window.location.assign(`mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {}
    setSent(body);
  }

  function reset() {
    setSent(null);
    setErrors({});
    setGuests("");
    setQty(1);
    setMessageLength(0);
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute top-1/3 -right-40 -z-10 size-[36rem] rounded-full bg-leaf/10 blur-3xl" />
      <div aria-hidden className="absolute bottom-0 -left-40 -z-10 size-[30rem] rounded-full bg-ember/8 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-normal sm:text-6xl">
            Let&apos;s plan your next <em className="text-gradient-brand not-italic">HR event.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Registering for HR Day 2027, sponsoring, speaking, or planning an HR event for your organisation? Choose what fits
            and we&apos;ll only ask what we need.
          </p>
          <ul className="mt-12 space-y-6">
            {promises.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="block text-muted-foreground">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            ref={cardRef}
            className="relative rounded-[2rem] border border-border bg-card/80 shadow-2xl shadow-forest/10 backdrop-blur"
          >
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="p-8 text-center sm:p-14"
                  role="status"
                >
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                    className="mx-auto grid size-16 place-items-center rounded-full bg-leaf/15 text-leaf"
                  >
                    <CheckIcon className="size-8" strokeWidth={2.5} />
                  </motion.span>
                  <h3 className="mt-6 text-3xl font-normal sm:text-4xl">Almost there</h3>
                  <p className="mx-auto mt-3 max-w-sm leading-relaxed text-muted-foreground">
                    Your email app should now be open with everything filled in. Press send and we&apos;ll take it from there.
                  </p>
                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Button variant="outline" className="h-11 rounded-full px-5" onClick={() => copyText(sent, "Enquiry")}>
                      <CopyIcon data-icon="inline-start" /> Didn&apos;t open? Copy it
                    </Button>
                    <Button variant="ghost" className="h-11 rounded-full px-5" onClick={reset}>
                      <RotateCcwIcon data-icon="inline-start" /> New enquiry
                    </Button>
                  </div>
                  {site.contactEmail ? (
                    <p className="mt-6 text-sm text-muted-foreground">
                      Or email us at{" "}
                      <a href={`mailto:${site.contactEmail}`} className="font-medium text-foreground underline underline-offset-4">
                        {site.contactEmail}
                      </a>
                    </p>
                  ) : null}
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  noValidate
                  onSubmit={onSubmit}
                  onInput={saveDraft}
                  onBlur={onBlur}
                  aria-labelledby={headingId}
                  className="p-6 sm:p-10"
                >
                  <h3 id={headingId} className="sr-only">
                    Enquiry form
                  </h3>

                  <AnimatePresence initial={false}>
                    {showDraft ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm">
                          <HistoryIcon className="size-4 shrink-0 text-ember-deep dark:text-gold" />
                          <span className="mr-auto">You have an unfinished enquiry.</span>
                          <Button type="button" size="sm" className="h-8 rounded-full px-3" onClick={restoreDraft}>
                            Restore
                          </Button>
                          <Button type="button" size="icon-sm" variant="ghost" className="rounded-full" onClick={discardDraft} aria-label="Discard draft">
                            <XIcon />
                          </Button>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  <fieldset>
                    <legend className="text-sm font-medium">How can we help?</legend>
                    <ToggleGroup
                      type="single"
                      value={intent}
                      onValueChange={(v) => {
                        if (!isIntent(v)) return;
                        setIntent(v);
                        setErrors((e) => ({ ...e, message: undefined }));
                      }}
                      spacing={2}
                      className="mt-3 grid w-full grid-cols-2 gap-2"
                      aria-label="Enquiry type"
                    >
                      {intents.map((it) => {
                        const Icon = intentIcons[it.id];
                        return (
                          <ToggleGroupItem
                            key={it.id}
                            value={it.id}
                            className="group/intent relative h-auto w-full flex-col items-start justify-start gap-0 rounded-2xl border border-border bg-background p-4 text-left whitespace-normal transition-all hover:border-leaf/50 hover:bg-background data-[state=on]:border-primary data-[state=on]:bg-primary/[0.06] data-[state=on]:shadow-[inset_0_0_0_1px_var(--color-primary)] sm:p-5"
                          >
                            <span className="flex w-full items-center justify-between">
                              <span
                                className={cn(
                                  "grid size-9 place-items-center rounded-xl transition-colors",
                                  it.id === "event"
                                    ? "bg-accent text-accent-foreground group-data-[state=on]/intent:bg-primary group-data-[state=on]/intent:text-primary-foreground"
                                    : "bg-ember/12 text-ember-deep group-data-[state=on]/intent:bg-ember group-data-[state=on]/intent:text-white dark:text-ember dark:group-data-[state=on]/intent:text-white",
                                )}
                              >
                                <Icon className="size-4" />
                              </span>
                              <span className="grid size-5 place-items-center rounded-full border border-border transition-all group-data-[state=on]/intent:border-primary group-data-[state=on]/intent:bg-primary">
                                <CheckIcon className="size-3 text-primary-foreground opacity-0 group-data-[state=on]/intent:opacity-100" />
                              </span>
                            </span>
                            <span className="mt-3 text-sm leading-snug font-semibold sm:text-base">{it.label}</span>
                            <span className="mt-0.5 hidden text-xs leading-snug font-normal text-muted-foreground sm:block">{it.hint}</span>
                          </ToggleGroupItem>
                        );
                      })}
                    </ToggleGroup>
                  </fieldset>

                  {/* Questions that depend on the visitor's choice */}
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={intent}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <fieldset className="mt-8">
                        <legend className="text-sm font-medium">
                          {cfg.optionLabel} <span className="font-normal text-muted-foreground">(optional)</span>
                        </legend>
                        <ToggleGroup
                          type="single"
                          value={option}
                          onValueChange={(v) => setOptions((o) => ({ ...o, [intent]: v }))}
                          spacing={2}
                          className="mt-3 flex flex-wrap justify-start"
                          aria-label={cfg.optionLabel}
                        >
                          {cfg.options.map((t) => (
                            <ToggleGroupItem key={t} value={t} className={chip}>
                              {t}
                            </ToggleGroupItem>
                          ))}
                        </ToggleGroup>
                      </fieldset>
                    </motion.div>
                  </AnimatePresence>

                  {intent === "attend" ? (
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-background/60 p-4 sm:px-5">
                      <div>
                        <p id="qty-label" className="text-sm font-medium">Number of tickets</p>
                        <p className="mt-0.5 text-xs text-muted-foreground" aria-live="polite">
                          {ticket ? (
                            <>
                              {qty} × {formatUsd(ticket.price)} ={" "}
                              <span className="font-semibold text-foreground tabular-nums">{formatUsd(ticket.price * qty)} USD</span>
                            </>
                          ) : (
                            "Choose a ticket above to see your total"
                          )}
                        </p>
                      </div>
                      <div role="group" aria-labelledby="qty-label" className="flex items-center gap-1 rounded-full border border-border bg-background p-1">
                        <Button type="button" variant="ghost" size="icon" className="size-9 rounded-full" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="One fewer ticket">
                          <MinusIcon />
                        </Button>
                        <input
                          name="qty"
                          inputMode="numeric"
                          value={qty}
                          onChange={(e) => setQty(Math.min(200, Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1)))}
                          aria-label="Number of tickets"
                          className="w-10 bg-transparent text-center text-base font-semibold tabular-nums outline-none"
                        />
                        <Button type="button" variant="ghost" size="icon" className="size-9 rounded-full" onClick={() => setQty((q) => Math.min(200, q + 1))} aria-label="One more ticket">
                          <PlusIcon />
                        </Button>
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <Field id="name" label="Full name" error={errors.name}>
                      <Input id="name" name="name" autoComplete="name" enterKeyHint="next" placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className="h-12 rounded-xl px-4" />
                    </Field>
                    <Field id="email" label="Email" error={errors.email}>
                      <Input id="email" name="email" type="email" inputMode="email" autoComplete="email" enterKeyHint="next" placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className="h-12 rounded-xl px-4" />
                    </Field>
                    <Field id="organisation" label="Organisation" optional>
                      <Input id="organisation" name="organisation" autoComplete="organization" enterKeyHint="next" placeholder="Company or institution" className="h-12 rounded-xl px-4" />
                    </Field>
                    {cfg.org ? (
                      <Field id="role" label="Role" optional>
                        <Input id="role" name="role" autoComplete="organization-title" enterKeyHint="next" placeholder="e.g. HR Manager" className="h-12 rounded-xl px-4" />
                      </Field>
                    ) : (
                      <Field id="date" label="Preferred date" optional>
                        <Input id="date" name="date" type="date" className="h-12 rounded-xl px-4" />
                      </Field>
                    )}
                    <Field id="phone" label="Phone" optional className="sm:col-span-2">
                      <Input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" placeholder="+263…" className="h-12 rounded-xl px-4" />
                    </Field>
                  </div>

                  {intent === "event" ? (
                    <fieldset className="mt-8">
                      <legend className="text-sm font-medium">
                        Delegates <span className="font-normal text-muted-foreground">(optional)</span>
                      </legend>
                      <ToggleGroup
                        type="single"
                        value={guests}
                        onValueChange={setGuests}
                        spacing={2}
                        className="mt-3 flex flex-wrap justify-start"
                        aria-label="Number of delegates"
                      >
                        {guestRanges.map((g) => (
                          <ToggleGroupItem key={g} value={g} className={chip}>
                            {g}
                          </ToggleGroupItem>
                        ))}
                      </ToggleGroup>
                    </fieldset>
                  ) : null}

                  <div className="mt-8">
                    <Field
                      id="message"
                      label={cfg.messageLabel}
                      optional={!cfg.messageRequired}
                      error={errors.message}
                      aside={
                        <span className={cn("font-mono text-xs tabular-nums", messageLength > 1800 ? "text-ember" : "text-muted-foreground")}>
                          {messageLength}/2000
                        </span>
                      }
                    >
                      <Textarea
                        id="message"
                        name="message"
                        rows={5}
                        maxLength={2000}
                        placeholder={cfg.placeholder}
                        onChange={(e) => setMessageLength(e.target.value.length)}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className="min-h-36 rounded-xl px-4 py-3"
                      />
                    </Field>
                  </div>

                  <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <p className="text-sm text-muted-foreground">
                      We&apos;ll only use your details to reply. Your draft is saved on this device as you type.
                    </p>
                    <Button
                      type="submit"
                      className={cn(
                        "group h-13 w-full shrink-0 rounded-full px-8 text-base sm:w-auto",
                        intent !== "event" && "bg-ember text-white shadow-[0_12px_40px_-14px_var(--color-ember)] hover:bg-ember-deep",
                      )}
                    >
                      {cfg.submit}
                      <ArrowRightIcon data-icon="inline-end" className="transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  aside,
  className,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  aside?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("grid gap-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <Label htmlFor={id} className="text-sm font-medium">
          {label}
          {optional ? <span className="font-normal text-muted-foreground">(optional)</span> : null}
        </Label>
        {aside}
      </div>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm text-destructive"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
