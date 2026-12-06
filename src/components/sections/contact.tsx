"use client";

import { useState } from "react";
import { ArrowRightIcon, CheckCircle2Icon, Clock3Icon, MessageCircleHeartIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Reveal } from "@/components/reveal";
import { eventTypes, site } from "@/lib/site";

const promises = [
  { icon: MessageCircleHeartIcon, title: "A real conversation", text: "Speak to a planner, not a form letter." },
  { icon: Clock3Icon, title: "Tailored to you", text: "Every plan starts from your brief, not a template." },
  { icon: CheckCircle2Icon, title: "One team throughout", text: "From first idea to final farewell." },
];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function Contact() {
  const [type, setType] = useState<string>(eventTypes[0]);
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "A few more details will help us plan.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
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
      `Date: ${data.get("date") || "-"}`,
      `Guests: ${data.get("guests") || "-"}`,
      "",
      message,
    ];
    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
      `Event enquiry: ${type}`,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
    toast.success("Opening your email app", { description: "Your enquiry details are ready to send." });
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-normal sm:text-5xl">
            Let&apos;s plan something <em className="italic text-forest dark:text-leaf">unforgettable.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Tell us a little about your event. The more we know, the better our first conversation will be.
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
            className="rounded-[2rem] border border-border bg-card p-6 shadow-2xl shadow-forest/5 sm:p-10"
            aria-label="Event enquiry"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Full name" error={errors.name}>
                <Input id="name" name="name" autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className="h-12 rounded-xl px-4" />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className="h-12 rounded-xl px-4" />
              </Field>
              <Field id="phone" label="Phone" optional>
                <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Optional" className="h-12 rounded-xl px-4" />
              </Field>
              <Field id="type" label="Event type">
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger id="type" className="h-12! w-full rounded-xl px-4">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {eventTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field id="date" label="Preferred date" optional>
                <Input id="date" name="date" type="date" className="h-12 rounded-xl px-4" />
              </Field>
              <Field id="guests" label="Guests" optional>
                <Input id="guests" name="guests" type="number" min={1} inputMode="numeric" placeholder="Approx. number" className="h-12 rounded-xl px-4" />
              </Field>
              <div className="sm:col-span-2">
                <Field id="message" label="Tell us about your event" error={errors.message}>
                  <Textarea id="message" name="message" rows={5} placeholder="Vision, venue ideas, budget range…" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} className="min-h-32 rounded-xl px-4 py-3" />
                </Field>
              </div>
            </div>
            <Button type="submit" className="group mt-8 h-12 w-full rounded-full text-base sm:w-auto sm:px-8">
              Send enquiry
              <ArrowRightIcon data-icon="inline-end" className="transition-transform group-hover:translate-x-0.5" />
            </Button>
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
