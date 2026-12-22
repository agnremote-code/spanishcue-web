/**
 * `<Image width={N}>` writes N into the tag's own `src`, while its `srcset` only uses the allowed
 * responsive sizes. Browsers pick from `srcset`, so visitors never noticed, but crawlers read `src`:
 * every class cover declared at 720, 960, 1280 or 1536 answered 400 to Googlebot (Search Console
 * crawl stats, 2026-12-22: 5 % of all crawl requests) and none could enter Google Images.
 *
 * A width that is not an allowed size is served at the next allowed size up. That is the same
 * transform a `srcset` candidate already runs, so it adds no new image variants: 720 → 750,
 * 960 → 1080, 1280 and 1536 → 1920. Anything else (no width, zero, not a number, above the largest
 * size) is left for the image handler to accept or refuse as before.
 */
export function snapImageWidth(requestUrl: string, allowedWidths: readonly number[]): string {
  const url = new URL(requestUrl);
  const raw = url.searchParams.get("w");
  if (!raw || !/^[1-9]\d{0,3}$/.test(raw)) return requestUrl;
  const width = Number(raw);
  if (allowedWidths.includes(width)) return requestUrl;
  const next = [...allowedWidths].sort((a, b) => a - b).find((candidate) => candidate >= width);
  if (next === undefined) return requestUrl;
  url.searchParams.set("w", String(next));
  return url.toString();
}
