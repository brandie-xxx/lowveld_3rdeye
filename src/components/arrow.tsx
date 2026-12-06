import { ArrowUpLeftIcon, ArrowUpRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** The site's single arrow: thin, pointing up at 45°, never boxed or circled. */
export function Arrow({ back, className }: { back?: boolean; className?: string }) {
  const Icon = back ? ArrowUpLeftIcon : ArrowUpRightIcon;
  return <Icon aria-hidden strokeWidth={1.5} className={cn("size-4 shrink-0", className)} />;
}
