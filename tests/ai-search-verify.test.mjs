import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";

const compiled = await build({ entryPoints: ["worker/ai-search-verify.ts"], bundle: true, write: false, format: "esm", platform: "node" });
const mod = await import(`data:text/javascript;base64,${Buffer.from(compiled.outputFiles[0].text).toString("base64")}`);
const { verifiedAiSearchAgent, claimedAiSearchAgent, ipInRanges, parseRange, rangesFromList, resetAiSearchVerifyCache, AI_AGENT_IP_LISTS } = mod;

const UA = {
  search: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.3; +https://openai.com/searchbot",
  user: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot",
  perplexity: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
  perplexityUser: "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)",
  chrome: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
};
const lists = {
  "https://openai.com/searchbot.json": { prefixes: [{ ipv4Prefix: "20.42.10.176/28" }, { ipv6Prefix: "2a03:2880:f000::/36" }] },
  "https://openai.com/chatgpt-user.json": { prefixes: [{ ipv4Prefix: "23.98.142.176/28" }] },
  "https://www.perplexity.com/perplexitybot.json": { prefixes: [{ ipv4Prefix: "18.97.9.96/32" }] },
  "https://www.perplexity.com/perplexity-user.json": { prefixes: [{ ipv4Prefix: "18.97.43.80/32" }] },
};
let calls = 0;
const fetcher = async (url) => { calls++; return lists[url] ? new Response(JSON.stringify(lists[url])) : new Response("no", { status: 404 }); };
const failing = async () => { calls++; throw new Error("offline"); };
const req = (agent, ip, init = {}) => new Request("https://spanishcue.com/material-ele", { method: init.method ?? "GET", headers: { "user-agent": agent, ...(ip ? { "cf-connecting-ip": ip } : {}) } });

test("CIDR matching for IPv4 and IPv6", () => {
  const r4 = parseRange("20.42.10.176/28");
  assert.ok(ipInRanges("20.42.10.176", [r4]));
  assert.ok(ipInRanges("20.42.10.191", [r4]));
  assert.ok(!ipInRanges("20.42.10.192", [r4]));
  assert.ok(!ipInRanges("not-an-ip", [r4]));
  const r6 = parseRange("2a03:2880:f000::/36");
  assert.ok(ipInRanges("2a03:2880:f00a::1", [r6]));
  assert.ok(!ipInRanges("2a03:2881::1", [r6]));
  assert.ok(!ipInRanges("20.42.10.176", [r6]), "families never mix");
  assert.equal(rangesFromList({ prefixes: [{ ipv4Prefix: "1.2.3.4/32" }, { nope: 1 }, { ipv4Prefix: "999.1.1.1/8" }] }).length, 1);
  assert.deepEqual(rangesFromList(null), []);
});

test("agent tokens", () => {
  assert.equal(claimedAiSearchAgent(UA.search), "OAI-SearchBot");
  assert.equal(claimedAiSearchAgent(UA.user), "ChatGPT-User");
  assert.equal(claimedAiSearchAgent(UA.perplexity), "PerplexityBot");
  assert.equal(claimedAiSearchAgent(UA.perplexityUser), "Perplexity-User");
  assert.equal(claimedAiSearchAgent(UA.chrome), null);
  assert.equal(claimedAiSearchAgent("GPTBot/1.2"), null, "training crawler is never an AI search agent");
  for (const urls of Object.values(AI_AGENT_IP_LISTS)) for (const url of urls) assert.match(url, /^https:\/\/(openai\.com|www\.perplexity\.com)\//);
});

test("real AI search agents from published ranges are verified; spoofed ones are not", async () => {
  resetAiSearchVerifyCache();
  assert.equal(await verifiedAiSearchAgent(req(UA.search, "20.42.10.180"), fetcher), true);
  assert.equal(await verifiedAiSearchAgent(req(UA.search, "2a03:2880:f001::5"), fetcher), true);
  assert.equal(await verifiedAiSearchAgent(req(UA.user, "23.98.142.177"), fetcher), true);
  assert.equal(await verifiedAiSearchAgent(req(UA.perplexity, "18.97.9.96"), fetcher), true);
  assert.equal(await verifiedAiSearchAgent(req(UA.perplexityUser, "18.97.43.80"), fetcher), true);
  // Spoofed: right User-Agent, wrong network, or another agent's range.
  assert.equal(await verifiedAiSearchAgent(req(UA.search, "203.0.113.7"), fetcher), false);
  assert.equal(await verifiedAiSearchAgent(req(UA.user, "20.42.10.180"), fetcher), false, "ChatGPT-User must come from its own list");
  assert.equal(await verifiedAiSearchAgent(req(UA.perplexity, null), fetcher), false, "no IP, no proof");
  assert.equal(await verifiedAiSearchAgent(req(UA.search, "20.42.10.180", { method: "POST" }), fetcher), false);
});

test("people never trigger a list fetch; lists are cached", async () => {
  resetAiSearchVerifyCache();
  calls = 0;
  assert.equal(await verifiedAiSearchAgent(req(UA.chrome, "20.42.10.180"), fetcher), false);
  assert.equal(calls, 0);
  await verifiedAiSearchAgent(req(UA.search, "20.42.10.180"), fetcher);
  await verifiedAiSearchAgent(req(UA.search, "20.42.10.181"), fetcher);
  await verifiedAiSearchAgent(req(UA.search, "203.0.113.7"), fetcher);
  assert.equal(calls, 1, "one fetch per list per isolate");
});

test("an unreadable list fails closed (agent stays limited, never blocked)", async () => {
  resetAiSearchVerifyCache();
  assert.equal(await verifiedAiSearchAgent(req(UA.search, "20.42.10.180"), failing), false);
});

test("Cloudflare's verified-bot flag also proves it", async () => {
  resetAiSearchVerifyCache();
  const request = req(UA.search, "203.0.113.7");
  Object.defineProperty(request, "cf", { value: { verifiedBotCategory: "AI Search" } });
  assert.equal(await verifiedAiSearchAgent(request, failing), true);
  const human = req(UA.chrome, "203.0.113.7");
  Object.defineProperty(human, "cf", { value: { verifiedBotCategory: "Search Engine Crawler" } });
  assert.equal(await verifiedAiSearchAgent(human, failing), false, "the flag never helps a request that does not claim an AI search agent");
});

test("the Worker skips the page limiter only for verified agents", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile("worker/index.ts", "utf8");
  assert.match(source, /pageKey && !\(await verifiedAiSearchAgent\(request\)\) && await rateLimited\(/);
});
