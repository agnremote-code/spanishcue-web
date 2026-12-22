import { useSyncExternalStore } from "react";
import { trialDaysLeft, trialEndLabel, trialHintCookie, trialHintEnd } from "./trial";

/** Fired on `window` when a trial starts in this page, so the bar fills in without a reload. */
export const TRIAL_EVENT = "spanishcue:trial";

/** The end of the trial this browser shows, while it runs (readable cookie: display only). */
export function shownTrialEnd(): number | null {
  try {
    const end = typeof document === "undefined" ? null : trialHintEnd(document.cookie);
    return end && end > Date.now() / 1000 ? end : null;
  } catch { return null; }
}

/** True during a trial: the offer bars and the leaving offer stay quiet, like for a teacher's student. */
export function isTrialView(): boolean {
  return shownTrialEnd() !== null;
}

/**
 * A form on this page just opened the trial (the API answered with its cookies): do now what the boot script does on
 * the next page load, so the offers leave and the trial bar shows at once.
 */
export function applyTrialToPage(): void {
  try {
    if (!isTrialView()) return;
    document.documentElement.classList.add("sc-trial");
    document.documentElement.classList.remove("sc-trial-ended");
    if (document.body.classList.contains("has-free-bar")) {
      document.body.classList.remove("has-free-bar");
      document.body.classList.add("has-trial-bar");
    }
    // The bottom offer bar is hidden from now on: the page gives back the room it kept for it.
    document.body.classList.remove("has-promo-bar");
    window.dispatchEvent(new Event(TRIAL_EVENT));
  } catch { /* The next page load applies it. */ }
}

/**
 * A private page just said that this visitor's trial ended at `end` (the account's, on a browser that never saw it):
 * keep the readable end, so the walls of the pages kept at the edge stop offering a trial that is already used.
 * Display only, like the cookie itself: access never depends on it.
 */
export function rememberTrialEnd(end: number): void {
  try {
    if (!Number.isInteger(end) || end <= 0 || end > Date.now() / 1000 || trialHintEnd(document.cookie) === end) return;
    document.cookie = trialHintCookie(end);
    document.documentElement.classList.remove("sc-trial");
    document.documentElement.classList.add("sc-trial-ended");
  } catch { /* The offer stays; /prueba answers with the real state. */ }
}

const never = () => () => {};

/**
 * True in a browser that never had the free trial (no readable end): the offer bars can still lead with it. False on
 * the server and while the page hydrates, so the HTML kept at the edge stays the same for everyone.
 */
export function useTrialAvailable(): boolean {
  return useSyncExternalStore(never, () => { try { return trialHintEnd(document.cookie) === null; } catch { return false; } }, () => false);
}

/** «lunes, 29 de diciembre» in the reader's own time zone: empty on the server, which has another one. */
export function useTrialDate(endsAt: number | null | undefined, locale: "es" | "en"): string {
  return useSyncExternalStore(never, () => (endsAt ? trialEndLabel(endsAt, locale) : ""), () => "");
}

/** Whole days left of a trial, rounded up, by the reader's clock: null on the server and while the page hydrates. */
export function useTrialDaysLeft(endsAt: number | null | undefined): number | null {
  return useSyncExternalStore(never, () => (endsAt ? trialDaysLeft(endsAt, Date.now() / 1000) : null), () => null);
}
