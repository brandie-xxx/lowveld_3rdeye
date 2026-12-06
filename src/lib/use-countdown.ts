import { useSyncExternalStore } from "react";
import { hrDay } from "@/lib/site";

const target = new Date(hrDay.startsAt).getTime();

// One shared one-second clock. The server snapshot is null, so prerendered HTML never
// bakes in a stale time; the numbers appear once the page hydrates.
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function subscribe(cb: () => void) {
  listeners.add(cb);
  timer ??= setInterval(() => listeners.forEach((l) => l()), 1000);
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}
const getSecond = () => Math.floor(Date.now() / 1000);
const getServerSecond = () => null;

export function useCountdown() {
  const sec = useSyncExternalStore(subscribe, getSecond, getServerSecond);
  if (sec === null) return null;
  const diff = Math.max(0, target - sec * 1000);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
    done: diff === 0,
  };
}
