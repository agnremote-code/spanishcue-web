import { readMarketingAttribution } from './analytics';
import { originTag } from './signup-origin';

/**
 * Origin of this visit for a signup. The current URL's UTM is used first (no storage involved);
 * otherwise the first-touch attribution that analytics.ts keeps only with marketing consent.
 */
export function signupOrigin(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const params = new URL(window.location.href).searchParams;
    const here = originTag(params.get('utm_source'), params.get('utm_campaign'), params.get('utm_content'));
    if (here) return here;
    const first = readMarketingAttribution()?.first;
    return first ? originTag(first.utm_source, first.utm_campaign, first.utm_content) : undefined;
  } catch {
    return undefined;
  }
}
