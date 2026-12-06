import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Brand logos. Lowveld Events is the primary brand; Third Eye Africa is the partner.
 * `tone="auto"` swaps to the white artwork in dark mode; `tone="light"` is for always-dark surfaces.
 */
const lowveld = {
  stacked: { src: "/logos/lowveld-events-logo.svg", white: "/logos/lowveld-events-logo-white.svg", w: 625, h: 502 },
  horizontal: {
    src: "/logos/lowveld-events-logo-horizontal.svg",
    white: "/logos/lowveld-events-logo-horizontal-white.svg",
    w: 941,
    h: 353,
  },
  icon: { src: "/logos/lowveld-events-icon.svg", white: "/logos/lowveld-events-icon-white.svg", w: 378, h: 469 },
};

type Tone = "auto" | "light" | "dark";

function Swap({
  src,
  white,
  w,
  h,
  alt,
  tone,
  className,
  eager,
}: {
  src: string;
  white: string;
  w: number;
  h: number;
  alt: string;
  tone: Tone;
  className?: string;
  eager?: boolean;
}) {
  if (tone !== "auto") {
    return (
      <Image src={tone === "light" ? white : src} alt={alt} width={w} height={h} className={className} loading={eager ? "eager" : undefined} />
    );
  }
  return (
    <>
      <Image src={src} alt={alt} width={w} height={h} className={cn("dark:hidden", className)} loading={eager ? "eager" : undefined} />
      <Image src={white} alt={alt} width={w} height={h} className={cn("hidden dark:block", className)} loading={eager ? "eager" : undefined} />
    </>
  );
}

export function LowveldLogo({
  variant = "horizontal",
  tone = "auto",
  className,
  eager,
  alt = "Lowveld Events",
}: {
  variant?: keyof typeof lowveld;
  tone?: Tone;
  className?: string;
  eager?: boolean;
  alt?: string;
}) {
  return <Swap {...lowveld[variant]} alt={alt} tone={tone} className={className} eager={eager} />;
}

export function ThirdEyeLogo({
  variant = "full",
  tone = "auto",
  className,
}: {
  variant?: "full" | "icon";
  tone?: Tone;
  className?: string;
}) {
  if (variant === "icon") {
    return (
      <Image src="/logos/third-eye-africa-icon.svg" alt="Third Eye Africa" width={556} height={556} className={className} />
    );
  }
  return (
    <Swap
      src="/logos/third-eye-africa-logo.svg"
      white="/logos/third-eye-africa-logo-white.svg"
      w={1482}
      h={556}
      alt="Third Eye Africa Consulting Group"
      tone={tone}
      className={className}
    />
  );
}
