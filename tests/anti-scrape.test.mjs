import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { build } from "esbuild";

const load = async (entry) => {
  const compiled = await build({ entryPoints: [entry], bundle: true, write: false, format: "esm", platform: "node" });
  return import(`data:text/javascript;base64,${Buffer.from(compiled.outputFiles[0].text).toString("base64")}`);
};
const policy = await load("app/crawler-policy.ts");
const { refusedAgent, refusedAgentResponse, pageReadKey, pageReadLimitResponse } = await load("worker/anti-scrape.ts");

const UA = {
  chrome: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
  safari: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
  googlebot: "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  bingbot: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/116.0.1938.76 Safari/537.36",
  applebot: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)",
  gptbot: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)",
  chatgptUser: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot",
  claudebot: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
  perplexity: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
  bytespider: "Mozilla/5.0 (Linux; Android 5.0) AppleWebKit/537.36 (KHTML, like Gecko) Mobile Safari/537.36 (compatible; Bytespider; spider-feedback@bytedance.com)",
  ahrefs: "Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)",
  facebookPreview: "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
  whatsapp: "WhatsApp/2.23.20.0 A",
  oaiAds: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; OAI-AdsBot/1.0; +https://openai.com/adsbot)",
  python: "python-requests/2.32.3",
  curl: "curl/8.5.0",
  scrapy: "Scrapy/2.11.2 (+https://scrapy.org)",
  node: "node",
  headless: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/131.0.0.0 Safari/537.36",
  wayback: "Mozilla/5.0 (compatible; archive.org_bot +http://archive.org/details/archive.org_bot)",
  lighthouse: "Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 Chrome-Lighthouse",
};

test("default automated browsers and archive crawlers are refused on content pages, never Googlebot", () => {
  for (const path of ["/material-ele", "/material-ele/fichas", "/clase-gratis", "/demo/noche-abierta"]) {
    assert.equal(refused(path, UA.headless), true, `headless ${path}`);
    assert.equal(refused(path, UA.wayback), true, `wayback ${path}`);
    assert.equal(refused(path, UA.lighthouse), false, `lighthouse ${path}`);
    assert.equal(refused(path, UA.googlebot), false, `googlebot ${path}`);
  }
  assert.equal(refused("/", UA.headless), false, "home stays open to smokes");
  assert.equal(refused("/assets/app.js", UA.headless), false, "presentation files stay open");
});

const get = (path, ua, extra = {}) => new Request(`https://spanishcue.com${path}`, { headers: { ...(ua ? { "user-agent": ua } : {}), "cf-connecting-ip": "203.0.113.7", ...extra } });
const refused = (path, ua, init) => refusedAgent(init ? new Request(`https://spanishcue.com${path}`, { ...init, headers: { "user-agent": ua } }) : get(path, ua), path);

test("search engines, link previews and real browsers are never refused", () => {
  for (const name of ["chrome", "safari", "googlebot", "bingbot", "applebot", "facebookPreview", "whatsapp", "oaiAds", "node"]) {
    for (const path of ["/", "/material-ele", "/material-ele/fichas", "/material-ele/guia/como-ensenar-gustar", "/clase-gratis", "/demo/noche-abierta", "/sitemap.xml", "/robots.txt"]) {
      assert.equal(refused(path, UA[name]), false, `${name} ${path}`);
    }
  }
  assert.equal(refused("/material-ele", null), false, "a missing User-Agent is not refused");
  assert.equal(policy.isSearchEngineAgent(UA.googlebot), true);
  assert.equal(policy.isBlockedCrawlerAgent(UA.googlebot), false);
  assert.equal(policy.isBlockedCrawlerAgent(UA.applebot), false);
});

test("Google and Bing are never in the blocked lists", () => {
  for (const token of [...policy.BLOCKED_CRAWLERS, ...policy.SCRAPING_TOOLS]) {
    assert.doesNotMatch(token, /^(googlebot|bingbot|applebot|duckduckbot|adsbot-google|facebookexternalhit)$/i, token);
  }
  assert.ok(!policy.BLOCKED_CRAWLERS.includes("Google-Extended"), "Google-Extended allowed since 2026-12-03 (Ale)");
  assert.ok(!policy.AI_CRAWLERS.includes("OAI-AdsBot"), "the ad landing-page check stays allowed");
});

test("live AI search agents are served but still counted by the page limiter", () => {
  const agents = { ...UA, oaiSearch: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot", claudeUser: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-User/1.0; +Claude-User@anthropic.com)" };
  for (const name of ["chatgptUser", "perplexity", "oaiSearch", "claudeUser"]) {
    for (const path of ["/", "/material-ele", "/material-ele/fichas", "/clase-gratis"]) assert.equal(refused(path, agents[name]), false, `${name} ${path}`);
    assert.equal(pageReadKey(get("/material-ele", agents[name]), "/material-ele", undefined), "production:pages:203.0.113.7", name);
  }
  for (const token of policy.AI_SEARCH_AGENTS) assert.ok(!policy.BLOCKED_CRAWLERS.includes(token), token);
  for (const token of ["Bytespider", "FirecrawlAgent", "archive.org_bot"]) assert.ok(policy.BLOCKED_CRAWLERS.includes(token), token);
  for (const token of ["GPTBot", "ClaudeBot", "CCBot", "Google-Extended", "MistralAI-Training"]) assert.ok(!policy.BLOCKED_CRAWLERS.includes(token) && policy.AI_MODEL_CRAWLERS.includes(token), token);
  for (const [token, agent] of [["Claude-Agent", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Claude-Agent/1.0"], ["DuckAssistBot", "DuckAssistBot/1.2; (+http://duckduckgo.com/duckassistbot.html)"], ["MistralAI-User", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; MistralAI-User/1.0; +https://docs.mistral.ai/robots)"], ["MistralAI-Index", "Mozilla/5.0 (compatible; MistralAI-Index/1.0; +https://docs.mistral.ai/robots)"]]) {
    assert.ok(policy.AI_SEARCH_AGENTS.includes(token), token);
    for (const path of ["/", "/material-ele", "/material-ele/fichas"]) assert.equal(refused(path, agent), false, `${token} ${path}`);
  }
  assert.equal(refused("/material-ele", "Mozilla/5.0 (compatible; MistralAI-Training/1.0; +https://docs.mistral.ai/robots)"), false, "model crawlers allowed since 2026-12-03");
});

test("model crawlers (GPTBot, ClaudeBot) read the site; Bytespider and SEO tools are refused except robots.txt", () => {
  for (const name of ["gptbot", "claudebot"]) for (const path of ["/", "/material-ele", "/material-ele/fichas", "/clase-gratis"]) assert.equal(refused(path, UA[name]), false, `${name} ${path}`);
  for (const name of ["bytespider", "ahrefs"]) {
    for (const path of ["/", "/material-ele", "/material-ele/fichas", "/clase-gratis", "/demo/noche-abierta", "/noche-abierta/demo-calle.json", "/sitemap.xml", "/assets/app.js"]) {
      assert.equal(refused(path, UA[name]), true, `${name} ${path}`);
    }
    assert.equal(refused("/robots.txt", UA[name]), false, `${name} may read robots.txt`);
  }
});

test("scraping libraries may load presentation files (link previews), not content files", () => {
  for (const ua of [UA.curl, "okhttp/4.12.0", "Go-http-client/2.0"]) {
    for (const path of ["/assets/index-abc.js", "/assets/app.css", "/favicon.svg", "/favicon.ico", "/icon-192.png", "/brand/spanishcue-logo.png", "/social/preview.jpg", "/mas-alla/portada.webp", "/manifest.webmanifest", "/fonts/inter.woff2", "/_next/static/chunks/a.js"]) {
      assert.equal(refused(path, ua), false, `${ua} ${path}`);
    }
    for (const path of ["/noche-abierta/demo-calle.json", "/audio/escucha-3d/feria-a2-baile.mp3", "/audio/free/a.mp3", "/video/demo.mp4", "/_vinext/image", "/material-ele/fichas"]) {
      assert.equal(refused(path, ua), true, `${ua} ${path}`);
    }
  }
  assert.equal(refused("/assets/app.js", UA.bytespider), true, "blocked crawlers stay refused on static files");
});

test("scraping libraries are refused on content, never on smokes, APIs, webhooks or student links", () => {
  for (const name of ["python", "curl", "scrapy"]) {
    assert.equal(refused("/material-ele/fichas", UA[name]), true, name);
    assert.equal(refused("/indefinido-e-imperfecto", UA[name]), true, name);
    for (const path of ["/", "/sitemap.xml", "/robots.txt", "/feed.xml", "/644c3f7ecabe04d2135933a3118a3bb3.txt", "/api/billing/founder-status", "/s/abc"]) {
      assert.equal(refused(path, UA[name]), false, `${name} ${path}`);
    }
    assert.equal(refused("/api/billing/paddle/webhook", UA[name], { method: "POST", body: "{}" }), false, "webhooks are POSTs and never refused");
  }
  const response = refusedAgentResponse();
  assert.equal(response.status, 403);
  assert.equal(response.headers.get("cache-control"), "private, no-store");
});

test("page reads are counted per IP; static files, APIs, student links and search engines are not", () => {
  assert.equal(pageReadKey(get("/material-ele", UA.chrome), "/material-ele", undefined), "production:pages:203.0.113.7");
  assert.equal(pageReadKey(get("/material-ele", UA.chrome), "/material-ele", "staging"), "staging:pages:203.0.113.7");
  assert.equal(pageReadKey(get("/material-ele.rsc", UA.chrome), "/material-ele", undefined, true), "production:payloads:203.0.113.7");
  assert.equal(pageReadKey(get("/material-ele", UA.chrome, { "cf-connecting-ip": "127.0.0.1" }), "/material-ele", undefined), null, "local preview and worker tests");
  for (const path of ["/assets/app.js", "/audio/free/a.mp3", "/noche-abierta/demo-calle.json", "/brand/spanishcue-logo.png", "/sitemap.xml", "/robots.txt", "/api/progress", "/s/abc", "/_vinext/image"]) {
    assert.equal(pageReadKey(get(path, UA.chrome), path, undefined), null, path);
  }
  assert.equal(pageReadKey(get("/material-ele", UA.googlebot), "/material-ele", undefined), null, "Googlebot is never slowed down");
  assert.equal(pageReadKey(get("/material-ele", UA.bingbot), "/material-ele", undefined), null);
  assert.equal(pageReadKey(new Request("https://spanishcue.com/material-ele", { headers: { "user-agent": UA.chrome } }), "/material-ele", undefined), null, "no IP, no counter");
  assert.equal(pageReadKey(new Request("https://spanishcue.com/api/x", { method: "POST" }), "/material-ele", undefined), null, "only GET");
});

test("a fake Googlebot from a foreign network is counted, a real or unknown one is not", () => {
  const from = (asn) => Object.assign(get("/material-ele", UA.googlebot), { cf: { asn } });
  assert.equal(pageReadKey(from(15169), "/material-ele", undefined), null);
  assert.equal(pageReadKey(from(undefined), "/material-ele", undefined), null);
  assert.equal(pageReadKey(from(14061), "/material-ele", undefined), "production:pages:203.0.113.7");
  const slowed = pageReadLimitResponse();
  assert.equal(slowed.status, 429);
  assert.equal(slowed.headers.get("retry-after"), "60");
});

test("robots.txt, the Worker and the build agree", async () => {
  const robots = await readFile("app/robots.ts", "utf8");
  assert.match(robots, /from "\.\/crawler-policy"/);
  assert.match(robots, /userAgent: "\*", allow: "\/"/, "everyone else, Google included, may crawl");
  const worker = await readFile("worker/index.ts", "utf8");
  assert.ok(worker.indexOf("refusedAgent(request, pathname)") > 0);
  assert.ok(worker.indexOf("refusedAgent(request, pathname)") < worker.indexOf("getFirebaseUserFromHeaders(routedHeaders)"), "refusals run before identity work");
  assert.ok(worker.indexOf("env.SCRAPE_LIMITER, pageKey)") > 0);
  assert.ok(worker.indexOf("const pageKey = pageReadKey(") > 0);
  assert.ok(worker.indexOf("env.SCRAPE_LIMITER, pageKey)") < worker.indexOf("store.match(edgeKey)"), "the page limiter runs before the edge cache");
  const config = await readFile("vite.config.ts", "utf8");
  assert.match(config, /name: "SCRAPE_LIMITER"/);
  assert.match(config, /name: "PAYLOAD_LIMITER"/);
});

test("the client build ships no source maps", async () => {
  const config = `${await readFile("vite.config.ts", "utf8")}\n${await readFile("next.config.ts", "utf8")}`;
  assert.doesNotMatch(config, /sourcemap:\s*(true|"inline"|'inline')/);
  assert.doesNotMatch(config, /productionBrowserSourceMaps:\s*true/);
});
