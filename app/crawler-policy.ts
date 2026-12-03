/**
 * Who may read SpanishCue automatically.
 *
 * Search engines (Google, Bing, Apple, DuckDuckGo…), link previews, AI search
 * agents and, since 2026-12-03, the crawlers of the companies that train the
 * big language models (AI_MODEL_CRAWLERS) are welcome. Everything else that
 * reads the site in bulk is refused: dataset resellers, archive copiers,
 * SEO-tool crawlers and generic scraping libraries. robots.txt asks politely (app/robots.ts); the Worker
 * enforces it for the ones that ignore robots.txt (worker/anti-scrape.ts).
 *
 * This raises the cost of copying; it cannot make public pages uncopyable. A
 * person with a browser can always read what a visitor can read.
 */

/** SEO-tool crawlers: thousands of page renders, no visitors (incident 2026-11-02). */
export const SEO_TOOL_CRAWLERS = ["AhrefsBot", "SemrushBot", "MJ12bot", "DotBot", "PetalBot", "DataForSeoBot", "BLEXBot", "serpstatbot", "Barkrowler"] as const;

/**
 * AI crawlers and AI assistant fetchers, by the token they publish. Each is
 * both a robots.txt user-agent and a substring of the real User-Agent header.
 * `OAI-AdsBot` (OpenAI's ad landing-page check) is deliberately absent, and
 * so are the live AI search agents below.
 */
export const AI_CRAWLERS = [
  "Bytespider", "TikTokSpider",
  "Meta-ExternalFetcher", "FacebookBot",
  "cohere-training-data-crawler",
  "Diffbot", "ImagesiftBot", "Omgilibot", "Omgili", "Webzio-Extended",
  "Timpibot", "YouBot", "AI2Bot",
  "PanguBot", "ICC-Crawler", "iaskspider", "Kangaroo Bot", "img2dataset",
  "FirecrawlAgent", "Crawl4AI", "Google-CloudVertexBot",
  // 2026-12-01: more dataset and archive crawlers that copy whole sites (none is a search engine).
  "Brightbot", "Novellum", "Cotoyogi", "SBIntuitionsBot", "QualifiedBot", "Awario",
  "archive.org_bot", "ia_archiver",
] as const;

/**
 * AI search agents that answer a person's question live and can recommend
 * SpanishCue with a link (owner decision 2026-11-14). They are allowed, never
 * listed in robots.txt. When their request is proven (published IP ranges or
 * Cloudflare's verified-bot flag, worker/ai-search-verify.ts) the per-IP page
 * limiter skips them like Google and Bing; unproven copies stay counted. The same companies' training crawlers are in AI_MODEL_CRAWLERS below.
 */
export const AI_SEARCH_AGENTS = [
  "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User",
  // 2026-11-17, checked against each operator's own page: Claude-Agent is the browser Claude uses to finish a
  // task for a person; DuckAssistBot fetches pages for DuckDuckGo's cited answers and is not used for training;
  // MistralAI-User and MistralAI-Index serve Mistral's cited answers (MistralAI-Training stays blocked above).
  "Claude-Agent", "DuckAssistBot", "MistralAI-User", "MistralAI-Index",
  // 2026-12-03 (Ale's SEO plan v3, fase 0): Google-NotebookLM only fetches a URL a person added to their own
  // notebook, the way a teacher would open the page; it is not a training or bulk crawler. FirecrawlAgent,
  // Crawl4AI and the archive crawlers stay blocked above (scraping and Wayback copies, anti-copy rule).
  "Google-NotebookLM",
] as const;

/**
 * Crawlers of the companies whose models answer teachers' questions (owner decision 2026-12-03, Ale: «abrir los
 * bots… tu sitio tiene que permitirlos a todos»). Allowed in robots.txt and served by the Worker; the per-IP page
 * limiter still counts them, so a burst slows down instead of overloading the site. Bytespider stays blocked above
 * (it ignores crawl limits), and so do dataset resellers, scraping services and archive copiers (anti-copy rule).
 */
export const AI_MODEL_CRAWLERS = [
  "GPTBot", "ClaudeBot", "Claude-Web", "anthropic-ai", "CCBot", "Amazonbot", "Meta-ExternalAgent",
  "cohere-ai", "MistralAI-Training", "DeepSeekBot", "Google-Extended", "Applebot-Extended",
] as const;

/**
 * robots.txt-only opt-outs (none since 2026-12-03: Google-Extended and Applebot-Extended moved to AI_MODEL_CRAWLERS): these never appear in a User-Agent header. They
 * tell Google and Apple not to use the pages for AI training while Googlebot
 * and Applebot keep indexing them for search.
 */
export const AI_TRAINING_OPT_OUTS: readonly string[] = [];

/** Everything robots.txt disallows outright. Google and Bing are never listed here. */
export const BLOCKED_CRAWLERS = [...SEO_TOOL_CRAWLERS, ...AI_CRAWLERS, ...AI_TRAINING_OPT_OUTS] as const;

/** Scraping libraries and site copiers, by their default User-Agent. */
export const SCRAPING_TOOLS = [
  "python-requests", "python-urllib", "python-httpx", "aiohttp", "Scrapy", "curl/", "Wget", "HTTrack",
  "Go-http-client", "Java/", "libwww-perl", "okhttp", "node-fetch", "axios/", "got (", "colly",
  "PhantomJS", "WebCopier", "SiteSucker", "Offline Explorer", "WebZIP", "Teleport",
  // 2026-12-01: more HTTP libraries, scraping services and automated browsers. A headless browser that keeps its
  // default User-Agent (HeadlessChrome, Puppeteer, Playwright, Selenium) is a deep scraper, not a teacher;
  // Google and Bing render with their own Googlebot/bingbot User-Agents and stay exempt above all of this.
  "HeadlessChrome", "Puppeteer", "Playwright", "Selenium", "Apache-HttpClient", "Guzzle", "Faraday", "Mechanize",
  "Crawlee", "ScrapingBee", "Apify", "ZenRows", "lwp-", "Nutch", "heritrix", "Bun/", "Deno/",
] as const;

/** Search engines and link previews that must never be refused or slowed down. */
const SEARCH_ENGINES = /Googlebot|Google-InspectionTool|Google-Site-Verification|Storebot-Google|AdsBot-Google|Mediapartners-Google|APIs-Google|FeedFetcher-Google|bingbot|BingPreview|adidxbot|msnbot|MicrosoftPreview|DuckDuckBot|Applebot|YandexBot|Baiduspider|Slurp|SeznamBot|Qwantbot|facebookexternalhit|Twitterbot|LinkedInBot|WhatsApp|TelegramBot|Slackbot|Discordbot|Pinterest|OAI-AdsBot|IndexNow/i;

const lower = (list: readonly string[]) => list.map((item) => item.toLowerCase());
const BLOCKED_AGENTS = lower([...SEO_TOOL_CRAWLERS, ...AI_CRAWLERS]);
const BLOCKED_TOOLS = lower(SCRAPING_TOOLS);

export function isSearchEngineAgent(userAgent: string | null | undefined): boolean {
  return Boolean(userAgent && SEARCH_ENGINES.test(userAgent));
}

/** An AI or SEO-tool crawler that identifies itself honestly. */
export function isBlockedCrawlerAgent(userAgent: string | null | undefined): boolean {
  if (!userAgent || isSearchEngineAgent(userAgent)) return false;
  const agent = userAgent.toLowerCase();
  return BLOCKED_AGENTS.some((token) => agent.includes(token));
}

/** A scraping library that did not bother to change its default User-Agent. */
export function isScrapingToolAgent(userAgent: string | null | undefined): boolean {
  if (!userAgent || isSearchEngineAgent(userAgent)) return false;
  const agent = userAgent.toLowerCase();
  return BLOCKED_TOOLS.some((token) => agent.includes(token));
}
