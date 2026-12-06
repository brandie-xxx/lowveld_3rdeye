import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LowveldLogo } from "@/components/logo";
import { LowveldScene } from "@/components/scene/lowveld-scene";
import { palettes } from "@/components/scene/palettes";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="p-2 sm:p-3">
      <div className="relative isolate grid min-h-[calc(100dvh-1rem)] place-items-center overflow-hidden rounded-[2.25rem] bg-forest-ink px-6 text-center text-white">
        <div aria-hidden className="absolute inset-0 -z-10 opacity-80">
          <LowveldScene palette={palettes.night} seed={404} />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-ink/40 via-forest-ink/20 to-forest-ink/80" />
        <div className="max-w-xl">
          <LowveldLogo variant="horizontal" tone="light" className="mx-auto h-auto w-40" />
          <p className="mt-12 font-mono text-sm tracking-[0.3em] text-ember uppercase">Error 404</p>
          <h1 className="mt-4 text-5xl leading-[1] font-light sm:text-7xl">
            Lost in the <em className="text-gradient-gold not-italic">bush.</em>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lg text-white/75">
            The page you&apos;re looking for has wandered off. Let&apos;s get you back to the programme.
          </p>
          <Button asChild className="group mt-10 h-13 rounded-full bg-white px-7 text-base text-forest-ink hover:bg-gold hover:text-forest-ink">
            <Link href="/">
              <ArrowLeftIcon data-icon="inline-start" className="transition-transform group-hover:-translate-x-1" />
              Back to the homepage
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
