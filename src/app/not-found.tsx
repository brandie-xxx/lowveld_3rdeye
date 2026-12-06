import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/arrow";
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
        <div aria-hidden className="absolute inset-0 -z-10 bg-forest-ink/55" />
        <div className="max-w-xl">
          <LowveldLogo variant="horizontal" tone="light" className="mx-auto h-auto w-40" />
          <p className="mt-12 font-mono text-sm tracking-[0.3em] text-ember uppercase">Error 404</p>
          <h1 className="mt-4 text-5xl leading-[1] font-normal sm:text-7xl">
            lost in the <span className="text-gold">bush.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lg text-white/75">
            This page doesn&apos;t exist. Head back to the homepage.
          </p>
          <Link href="/" className="btn-light mt-10">
            <Arrow back /> Back to the homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
