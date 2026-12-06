import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

/** One heading pattern for every section: a small label, a short lowercase title with a full stop, one line under it. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("eyebrow", align === "center" && "justify-center")}>{eyebrow}</p>
      <h2 className="mt-4 text-4xl leading-[1.05] font-normal tracking-tight sm:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{description}</p> : null}
    </Reveal>
  );
}
