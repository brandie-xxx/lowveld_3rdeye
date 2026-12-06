import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/arrow";
import { LowveldLogo } from "@/components/logo";
import { LowveldScene } from "@/components/scene/lowveld-scene";
import { palettes } from "@/components/scene/palettes";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="relative isolate m-2 flex min-h-[calc(100dvh-1rem)] flex-col items-center justify-center overflow-hidden rounded-[2.25rem] bg-forest-ink px-6 text-center text-white before:absolute before:inset-0 before:-z-10 before:bg-forest-ink/55 sm:m-3 sm:min-h-[calc(100dvh-1.5rem)]">
      <LowveldScene palette={palettes.night} seed={404} className="absolute inset-0 -z-20 opacity-80" />
      <LowveldLogo variant="horizontal" tone="light" className="h-auto w-40" />
      <p className="mt-12 font-mono text-sm tracking-[0.3em] text-ember uppercase">Error 404</p>
      <h1 className="mt-4 text-5xl leading-[1] font-normal sm:text-7xl">
        Lost in the <span className="text-gold">Bush</span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-white/75">This page doesn&apos;t exist. Head back to the homepage.</p>
      <Link href="/" className="btn-light mt-10">
        <Arrow back /> Back to the homepage
      </Link>
    </main>
  );
}
