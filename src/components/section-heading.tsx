import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

/**
 * One heading pattern for every section: a small label, a Title Case heading, one line under it.
 * `children` (a button, tabs…) sit beside the text on wide screens, inside the same <header>.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal
      as="header"
      className={cn(
        "grid gap-y-4",
        children && "lg:grid-cols-[minmax(0,42rem)_auto] lg:items-center lg:justify-between lg:gap-x-8",
        className,
      )}
    >
      <p className="eyebrow lg:col-start-1">{eyebrow}</p>
      <h2 className="text-[2.75rem] leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-7xl lg:col-start-1">{title}</h2>
      {description ? <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground lg:col-start-1">{description}</p> : null}
      {children ? <div className="mt-4 lg:col-start-2 lg:row-start-3 lg:mt-0 lg:justify-self-end">{children}</div> : null}
    </Reveal>
  );
}
