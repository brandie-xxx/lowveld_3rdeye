import type { Metadata, Viewport } from "next";
import { Geist, Sintony } from "next/font/google";
import { Providers } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { site } from "@/lib/site";
import "./globals.css";

// Type system: two families only.
// Sintony: headings, display numbers and short labels (400 and 700).
// Geist: body copy, UI, forms and the countdown (variable weight, tabular figures).
const sintony = Sintony({
  variable: "--font-sintony",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["Lowveld Events", "Third Eye Africa", "International HR Day Zimbabwe", "HR events", "HR conference Zimbabwe", "HR awards", "HR masterclass", "employee engagement events"],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    locale: "en_ZW",
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1d17" },
  ],
  colorScheme: "light dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sintony.variable} ${geist.variable}`}>
      <body className="grain min-h-dvh">
        <Providers>
          {children}
          <Toaster position="top-center" richColors closeButton offset={{ top: 96 }} mobileOffset={{ top: 88 }} />
        </Providers>
      </body>
    </html>
  );
}
