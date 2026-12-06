import { toast } from "sonner";
import { hrDay } from "@/lib/site";

export async function copyText(text: string, what: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${what} copied`);
  } catch {
    toast.error(`Couldn't copy ${what.toLowerCase()}`, { description: text });
  }
}

/** Native share sheet where available (mostly phones), otherwise copy the link. */
export async function shareHrDay() {
  const url = `${window.location.origin}/#hr-day`;
  const data = {
    title: `${hrDay.name} ${hrDay.edition}`,
    text: `${hrDay.name}, ${hrDay.dateLabel}. ${hrDay.hashtag}`,
    url,
  };
  if (navigator.share && navigator.canShare?.(data) !== false) {
    try {
      await navigator.share(data);
      return;
    } catch (e) {
      if ((e as DOMException).name === "AbortError") return;
    }
  }
  await copyText(url, "Link");
}
