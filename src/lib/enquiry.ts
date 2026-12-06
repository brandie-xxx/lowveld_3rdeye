import { scrollToId } from "@/lib/scroll";

/**
 * Every call to action on the page routes to one enquiry form, pre-set for what the visitor
 * wants. Links carry `data-intent` (and optionally `data-intent-option`) so they work from
 * server components; client code can call `requestEnquiry` directly.
 */
export const intents = [
  { id: "attend", label: "Attend HR Day 2027", hint: "Register interest for you or your team" },
  { id: "sponsor", label: "Sponsor or exhibit", hint: "Request the HR Day prospectus" },
  { id: "speak", label: "Speak or take part", hint: "Propose a session or HR Day activity" },
  { id: "event", label: "Plan an HR event", hint: "Conferences, awards, masterclasses, wellness days" },
] as const;

export type IntentId = (typeof intents)[number]["id"];
export type EnquiryRequest = { intent: IntentId; option?: string };

export const ENQUIRY_EVENT = "lowveld:enquiry";

export function isIntent(value: string | undefined | null): value is IntentId {
  return intents.some((i) => i.id === value);
}

export function requestEnquiry(request: EnquiryRequest) {
  window.dispatchEvent(new CustomEvent<EnquiryRequest>(ENQUIRY_EVENT, { detail: request }));
  scrollToId("contact");
}
