// Where a new newsletter subscriber or free account came from, as a short tag
// «source.campaign.content» (for example youtube.shorts-pasado.pasado-ayer).
// Shared by client forms and the server; it carries no personal data.

const part = (value: string | null | undefined, max: number) =>
  (value ?? '').trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, max);

const TAG = /^[a-z0-9_-]{1,40}(?:\.[a-z0-9_-]{0,60}){0,2}$/;

export function originTag(source?: string | null, campaign?: string | null, content?: string | null): string | undefined {
  const s = part(source, 40);
  if (!s) return undefined;
  const tag = [s, part(campaign, 60), part(content, 60)].join('.').replace(/\.+$/, '');
  return TAG.test(tag) ? tag : undefined;
}

/** Server side: a validated tag, or undefined for anything else. */
export function validOriginTag(value: unknown): string | undefined {
  return typeof value === 'string' && value.length <= 165 && TAG.test(value) ? value : undefined;
}

/** Appends `?o=<tag>` to a stored source path; a path that already has a query is left as is. */
export function withOrigin(path: string, origin: unknown): string {
  const tag = validOriginTag(origin);
  return tag && !path.includes('?') ? `${path}?o=${tag}` : path;
}
