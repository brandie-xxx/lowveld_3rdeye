"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/** A card surface with a soft light that follows the pointer, plus a glowing border. */
export function Spotlight({
  className,
  children,
  glow = "oklch(0.66 0.15 140 / 0.18)",
  ...props
}: React.ComponentProps<"div"> & { glow?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
        ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      style={{ "--glow": glow } as React.CSSProperties}
      className={cn(
        "group/spot relative isolate overflow-hidden",
        "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100",
        "before:bg-[radial-gradient(420px_circle_at_var(--x,50%)_var(--y,50%),var(--glow),transparent_65%)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
