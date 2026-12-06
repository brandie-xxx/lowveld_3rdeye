"use client";

import { useState } from "react";
import { ArrowRightIcon, CheckCircle2Icon, Clock3Icon, MessageCircleHeartIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Reveal } from "@/components/reveal";
import { eventTypes, site } from "@/lib/site";

const promises = [
  { icon: MessageCircleHeartIcon, title: "A real conversation", text: "Speak to a planner, not a form letter." },
  { icon: Clock3Icon, title: "Tailored to you", text: "Every plan starts from your brief, not a template." },
  { icon: CheckCircle2Icon, title: "One team throughout", text: "From first idea to final farewell." },
];

const guestRanges = ["Under 50", "50–150", "150–300", "300+"];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const chip =
  "h-10 rounded-full border border-border bg-background px-4 text-sm font-medium transition-all hover:border-leaf/60 hover:bg-background data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground";

export function Contact() {
  const [type, setType] = useState<string>(eventTypes[0]);
  const [guests, setGuests] = useState<string>("");
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "A few more details will help us plan.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (!site.contactEmail) {
      toast.info("Enquiries aren't connected yet", { description: "Please check back soon." });
      return;
    }

    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${data.get("phone") || "-"}`,
      `Event type: ${type}`,
      `Preferred date: ${data.get("date") || "-"}`,
      `Guests: ${guests || "-"}`,
      "",
      message,
    ];
    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
      `Event enquiry: ${type}`,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
    toast.success("Opening your email app", { description: "Your enquiry details are ready to send." });
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute top-1/3 -right-40 -z-10 size-[36rem] rounded-full bg-leaf/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-normal sm:text-6xl">
            Let&apos;s plan something <em className="text-gradient-brand italic">unforgettable.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Registering interest in HR Day 2027, enquiring about sponsorship, or planning your own event? Tell us a little and we&apos;ll be in touch.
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
          <form
            noValidate
            onSubmit={onSubmit}
            aria-label="Event enquiry"
            className="relative rounded-[2rem] border border-border bg-card/80 p-6 shadow-2xl shadow-forest/10 backdrop-blur sm:p-10"
          >
            <fieldset>
              <legend className="text-sm font-medium">What are you planning?</legend>
              <ToggleGroup
                type="single"
                value={type}
                onValueChange={(v) => v && setType(v)}
                spacing={2}
                className="mt-3 flex flex-wrap justify-start"
                aria-label="Event type"
              >
                {eventTypes.map((t) => (
                  <ToggleGroupItem key={t} value={t} className={chip}>
                    {t}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </fieldset>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Full name" error={errors.name}>
                <Input id="name" name="name" autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className="h-12 rounded-xl px-4" />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className="h-12 rounded-xl px-4" />
              </Field>
              <Field id="phone" label="Phone" optional>
                <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Optional" className="h-12 rounded-xl px-4" />
              </Field>
              <Field id="date" label="Preferred date" optional>
                <Input id="date" name="date" type="date" className="h-12 rounded-xl px-4" />
              </Field>
            </div>

            <fieldset className="mt-8">
              <legend className="text-sm font-medium">
                Guests <span className="font-normal text-muted-foreground">(optional)</span>
              </legend>
              <ToggleGroup
                type="single"
                value={guests}
                onValueChange={setGuests}
                spacing={2}
                className="mt-3 flex flex-wrap justify-start"
                aria-label="Number of guests"
              >
                {guestRanges.map((g) => (
                  <ToggleGroupItem key={g} value={g} className={chip}>
                    {g}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </fieldset>

            <div className="mt-8">
              <Field id="message" label="Tell us about your event" error={errors.message}>
                <Textarea id="message" name="message" rows={5} placeholder="Vision, venue ideas, budget range…" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} className="min-h-36 rounded-xl px-4 py-3" />
              </Field>
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-sm text-muted-foreground">We&apos;ll only use your details to reply to your enquiry.</p>
              <Button type="submit" className="group h-13 w-full rounded-full px-8 text-base sm:w-auto">
                Send enquiry
                <ArrowRightIcon data-icon="inline-end" className="transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </form>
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
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
        {optional ? <span className="font-normal text-muted-foreground">(optional)</span> : null}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
