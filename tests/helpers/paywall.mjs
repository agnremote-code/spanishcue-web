/**
 * A PRO class denies a visitor without access in one of two ways (citability phase 3, 2026-12-02):
 * its clean URL answers 200 with the public block and the wall (`x-spanishcue-view: preview`, never cached),
 * and query variants or client payloads keep the 302. Neither carries the class body.
 */
export function deniesPaidLesson(response) {
  // 302: /acceso, or the newsletter gift landing for the one class it can unlock.
  if (response.status === 302) return ['/acceso', '/clase-gratis'].includes(new URL(response.headers.get('location'), 'https://spanishcue.com').pathname);
  return response.status === 200 && response.headers.get('x-spanishcue-view') === 'preview' && /private, no-store/.test(response.headers.get('cache-control') || '');
}
