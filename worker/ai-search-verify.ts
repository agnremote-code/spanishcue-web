/**
 * Verified AI search agents (owner request 2026-12-02).
 *
 * OAI-SearchBot, ChatGPT-User, PerplexityBot and Perplexity-User answer a
 * person's question live and can recommend SpanishCue with a link. Like
 * Googlebot and Bingbot, they should never be slowed down by the per-IP page
 * limiter (worker/anti-scrape.ts), but only when the request really comes from
 * them: a scraper that copies their User-Agent stays counted.
 *
 * Proof, in order:
 * 1. Cloudflare marks the request as a verified bot (`cf.verifiedBotCategory`
 *    or `cf.botManagement.verifiedBot`, present when the zone has them).
 * 2. The client IP is inside the ranges the operator publishes for that agent.
 *    The lists are fetched on first use, kept per isolate for 12 hours and
 *    cached at the edge; if a list cannot be read the agent is simply limited
 *    as before (fail closed, never blocked: the limit is 120 pages/minute).
 *
 * Model crawlers (GPTBot, ClaudeBot…, AI_MODEL_CRAWLERS) are allowed since
 * 2026-12-03 but are not search agents: they stay under the page limiter.
 */

/** Published IP lists per User-Agent token (checked 2026-12-02). */
export const AI_AGENT_IP_LISTS: Readonly<Record<string, readonly string[]>> = {
  "OAI-SearchBot": ["https://openai.com/searchbot.json"],
  "ChatGPT-User": ["https://openai.com/chatgpt-user.json"],
  PerplexityBot: ["https://www.perplexity.com/perplexitybot.json"],
  "Perplexity-User": ["https://www.perplexity.com/perplexity-user.json"],
};

/** Agents that may also be proven by Cloudflare's verified-bot flag alone. */
const VERIFIABLE_BY_CLOUDFLARE = ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User", "DuckAssistBot", "MistralAI-User"];

const REFRESH_MS = 12 * 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 3000;

type Range = { v6: boolean; base: bigint; bits: number };
type CacheEntry = { ranges: Range[]; fetchedAt: number; pending?: Promise<Range[]> };
const cache = new Map<string, CacheEntry>();

/** The token in AI_AGENT_IP_LISTS / VERIFIABLE_BY_CLOUDFLARE that this User-Agent announces, if any. */
export function claimedAiSearchAgent(agent: string | null | undefined): string | null {
  if (!agent) return null;
  const lower = agent.toLowerCase();
  // Longest first so "Perplexity-User" never matches as "PerplexityBot" and vice versa.
  const tokens = [...new Set([...Object.keys(AI_AGENT_IP_LISTS), ...VERIFIABLE_BY_CLOUDFLARE])].sort((a, b) => b.length - a.length);
  return tokens.find((token) => lower.includes(token.toLowerCase())) ?? null;
}

function parseIp(ip: string): { v6: boolean; value: bigint } | null {
  const v4 = ip.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (v4) {
    const parts = v4.slice(1).map(Number);
    if (parts.some((part) => part > 255)) return null;
    return { v6: false, value: parts.reduce((acc, part) => (acc << BigInt(8)) | BigInt(part), BigInt(0)) };
  }
  if (!ip.includes(":")) return null;
  const [head, tail = ""] = ip.split("::");
  if (ip.split("::").length > 2) return null;
  const headParts = head ? head.split(":") : [];
  const tailParts = tail ? tail.split(":") : [];
  const missing = ip.includes("::") ? 8 - headParts.length - tailParts.length : 0;
  const groups = [...headParts, ...Array(missing).fill("0"), ...tailParts];
  if (groups.length !== 8 || groups.some((group) => !/^[0-9a-f]{1,4}$/i.test(group))) return null;
  return { v6: true, value: groups.reduce((acc, group) => (acc << BigInt(16)) | BigInt(parseInt(group, 16)), BigInt(0)) };
}

export function parseRange(cidr: string): Range | null {
  const [ip, bitsText] = cidr.trim().split("/");
  const parsed = parseIp(ip ?? "");
  if (!parsed) return null;
  const width = parsed.v6 ? 128 : 32;
  const bits = bitsText === undefined ? width : Number(bitsText);
  if (!Number.isInteger(bits) || bits < 0 || bits > width) return null;
  return { v6: parsed.v6, base: parsed.value >> BigInt(width - bits), bits };
}

export function ipInRanges(ip: string, ranges: readonly Range[]): boolean {
  const parsed = parseIp(ip.trim());
  if (!parsed) return false;
  const width = parsed.v6 ? 128 : 32;
  return ranges.some((range) => range.v6 === parsed.v6 && parsed.value >> BigInt(width - range.bits) === range.base);
}

/** Reads `{ prefixes: [{ ipv4Prefix | ipv6Prefix }] }`, the format OpenAI, Perplexity and Google use. */
export function rangesFromList(body: unknown): Range[] {
  const prefixes = (body as { prefixes?: unknown })?.prefixes;
  if (!Array.isArray(prefixes)) return [];
  return prefixes.flatMap((entry) => {
    const cidr = (entry as { ipv4Prefix?: unknown; ipv6Prefix?: unknown })?.ipv4Prefix ?? (entry as { ipv6Prefix?: unknown })?.ipv6Prefix;
    const range = typeof cidr === "string" ? parseRange(cidr) : null;
    return range ? [range] : [];
  });
}

type Fetcher = (url: string, init?: RequestInit & { cf?: Record<string, unknown> }) => Promise<Response>;

async function loadList(url: string, fetcher: Fetcher): Promise<Range[]> {
  try {
    const response = await fetcher(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS), cf: { cacheTtl: 43200, cacheEverything: true } });
    if (!response.ok) return [];
    return rangesFromList(await response.json());
  } catch {
    return [];
  }
}

async function rangesFor(url: string, fetcher: Fetcher, now: number): Promise<Range[]> {
  const entry = cache.get(url);
  if (entry && entry.ranges.length && now - entry.fetchedAt < REFRESH_MS) return entry.ranges;
  if (entry?.pending) return entry.pending;
  const pending = loadList(url, fetcher).then((ranges) => {
    // Keep the last good list if a refresh fails.
    const kept = ranges.length ? ranges : entry?.ranges ?? [];
    cache.set(url, { ranges: kept, fetchedAt: ranges.length ? now : entry?.fetchedAt ?? 0 });
    return kept;
  });
  cache.set(url, { ranges: entry?.ranges ?? [], fetchedAt: entry?.fetchedAt ?? 0, pending });
  return pending;
}

function cloudflareVerified(request: Request): boolean {
  const cf = (request as unknown as { cf?: { verifiedBotCategory?: unknown; botManagement?: { verifiedBot?: unknown } } }).cf;
  return (typeof cf?.verifiedBotCategory === "string" && cf.verifiedBotCategory.length > 0) || cf?.botManagement?.verifiedBot === true;
}

/**
 * True when the request announces a live AI search agent AND proves it. Only
 * GET/HEAD requests whose User-Agent names one of the agents ever reach the
 * network; every other visitor returns false at once.
 */
export async function verifiedAiSearchAgent(request: Request, fetcher: Fetcher = fetch, now = Date.now()): Promise<boolean> {
  if (request.method !== "GET" && request.method !== "HEAD") return false;
  const token = claimedAiSearchAgent(request.headers.get("user-agent"));
  if (!token) return false;
  if (cloudflareVerified(request)) return true;
  const lists = AI_AGENT_IP_LISTS[token];
  const ip = request.headers.get("cf-connecting-ip")?.trim();
  if (!lists || !ip) return false;
  for (const url of lists) {
    if (ipInRanges(ip, await rangesFor(url, fetcher, now))) return true;
  }
  return false;
}

/** Test hook: forget the cached lists. */
export function resetAiSearchVerifyCache(): void {
  cache.clear();
}
