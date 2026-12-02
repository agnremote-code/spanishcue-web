#!/usr/bin/env node
/**
 * Notify IndexNow after a release when a canonical page was added, updated
 * (its sitemap lastmod advanced), or removed. The key is public by design.
 * Google reads the sitemap separately.
 *
 * node scripts/indexnow-ping.mjs --before before.xml [--after https://spanishcue.com/sitemap.xml]
 * node scripts/indexnow-ping.mjs --all
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const INDEXNOW_KEY = '644c3f7ecabe04d2135933a3118a3bb3';
export const INDEXNOW_HOST = 'spanishcue.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_BATCH = 10000;

/** Read the <url> records emitted by app/sitemap.ts. Media URLs are namespaced. */
function sitemapEntries(xml) {
  const entries = new Map();
  if (!xml) return entries;
  const document = xml.trim().match(/^(?:<\?xml\b[^?]*\?>\s*)?<urlset\b[^>]*>([\s\S]*)<\/urlset>$/);
  if (!document) throw new Error('Expected a complete sitemap urlset.');

  const body = document[1];
  // Reject partial/malformed input instead of announcing thousands of removals.
  const records = /<url>([\s\S]*?)<\/url>/g;
  let end = 0;
  for (const record of body.matchAll(records)) {
    const loc = record[1].match(/<loc>\s*([^<\s]+)\s*<\/loc>/);
    if (!loc || body.slice(end, record.index).trim() || /<url>/.test(record[1])) {
      throw new Error('Incomplete sitemap URL record.');
    }
    end = record.index + record[0].length;
    const url = loc[1].replaceAll('&amp;', '&');
    if (!url.startsWith(`https://${INDEXNOW_HOST}/`)) continue;
    const lastmod = record[1].match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/)?.[1];
    const timestamp = lastmod ? Date.parse(lastmod) : NaN;
    entries.set(url, Number.isFinite(timestamp) ? timestamp : null);
  }
  if (body.slice(end).trim() || !entries.size) throw new Error('No complete SpanishCue sitemap available.');
  return entries;
}

export function sitemapUrls(xml) {
  return [...sitemapEntries(xml).keys()];
}

export function newUrls(beforeXml, afterXml) {
  const before = sitemapEntries(beforeXml);
  return sitemapUrls(afterXml).filter(url => !before.has(url));
}

export function removedUrls(beforeXml, afterXml) {
  if (!afterXml.trim()) throw new Error('Missing post-release sitemap.');
  const after = sitemapEntries(afterXml);
  return sitemapUrls(beforeXml).filter(url => !after.has(url));
}

export function changedUrls(beforeXml, afterXml) {
  if (!afterXml.trim()) throw new Error('Missing post-release sitemap.');
  const before = sitemapEntries(beforeXml);
  const after = sitemapEntries(afterXml);
  const changed = [];
  for (const [url, latest] of after) {
    const previous = before.get(url);
    if (previous === undefined || (latest !== null && (previous === null || latest > previous))) changed.push(url);
  }
  for (const url of before.keys()) {
    if (!after.has(url)) changed.push(url);
  }
  return changed;
}

async function main() {
  const args = process.argv.slice(2);
  const opt = name => {
    const index = args.indexOf(name);
    return index === -1 ? undefined : args[index + 1];
  };
  const all = args.includes('--all');
  const beforeFile = opt('--before');
  if (!all && !beforeFile) throw new Error('Provide --before with a pre-release sitemap or choose --all.');
  const before = all ? '' : readFileSync(beforeFile, 'utf8');
  if (!all && !before.trim()) throw new Error('Missing pre-release sitemap. Skipping submission.');

  const after = opt('--after') ?? `https://${INDEXNOW_HOST}/sitemap.xml`;
  const response = await fetch(after, { headers: { 'user-agent': 'SpanishCue-IndexNow/1.0', 'cache-control': 'no-cache' } });
  if (!response.ok) throw new Error(`Sitemap returned HTTP ${response.status}. Skipping submission.`);
  const xml = await response.text();
  if (!xml.trim()) throw new Error('Missing post-release sitemap.');
  const urls = all ? sitemapUrls(xml) : changedUrls(before, xml);
  if (!urls.length) { console.log('IndexNow: no new, updated or removed URLs.'); return; }
  for (let start = 0; start < urls.length; start += MAX_BATCH) {
    const urlList = urls.slice(start, start + MAX_BATCH);
    const body = { host: INDEXNOW_HOST, key: INDEXNOW_KEY, keyLocation: `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`, urlList };
    const result = await fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
    if (!result.ok) throw new Error(`IndexNow returned HTTP ${result.status} for ${urlList.length} URLs.`);
    console.log(`IndexNow: submitted ${urlList.length} URLs, HTTP ${result.status}`);
    for (const url of urlList.slice(0, 50)) console.log(`  ${url}`);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
