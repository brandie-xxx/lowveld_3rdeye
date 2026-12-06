const items = [
  "International HR Day · 20.05.27",
  "HR summits",
  "HR excellence awards",
  "Masterclasses",
  "Leadership forums",
  "Wellness days",
  "Engagement days",
  "Networking breakfasts",
  "HR conferences",
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center">
          <span className="px-8 font-heading text-4xl font-light whitespace-nowrap not-italic sm:text-6xl">{t}</span>
          <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-ember sm:size-6" aria-hidden>
            <path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0Z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <section aria-label="HR events we produce" className="mask-fade-x group relative overflow-hidden py-14 sm:py-20">
      <div className="flex w-max animate-marquee text-foreground/85 group-hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
