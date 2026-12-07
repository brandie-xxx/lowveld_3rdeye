import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { FloatingDock } from "@/components/floating-dock";
import { Hero } from "@/components/sections/hero";
import { HrDay } from "@/components/sections/hr-day";
import { QuickActions } from "@/components/sections/quick-actions";
import { GlobalDay } from "@/components/sections/global-day";
import { Sponsors } from "@/components/sections/sponsors";
import { Manifesto } from "@/components/sections/manifesto";
import { Services } from "@/components/sections/services";
import { Process } from "@/components/sections/process";
import { Events } from "@/components/sections/events";
import { Partnership } from "@/components/sections/partnership";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-background focus:px-5 focus:py-3 focus:shadow-lg"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <QuickActions />
        <HrDay />
        <GlobalDay />
        <Manifesto />
        <Services />
        <Process />
        <Events />
        <Faq />
        <Sponsors />
        <Partnership />
        <Contact />
      </main>
      <SiteFooter />
      <SmoothScroll />
      <FloatingDock />
    </>
  );
}
