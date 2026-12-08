import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// nosotros.jsonld (repo root) is the single source of truth for the SpanishCue entity (plan SEO 2026-12-08, nivel 0).
const entity = JSON.parse(readFileSync("nosotros.jsonld", "utf8"));
const org = entity["@graph"].find((node) => [].concat(node["@type"]).includes("Organization"));
const schema = readFileSync("app/growth/SiteSchema.tsx", "utf8");

test("nosotros.jsonld declares the organization, founder, website and software", () => {
  const types = entity["@graph"].flatMap((node) => [].concat(node["@type"]));
  for (const type of ["Organization", "Person", "WebSite", "SoftwareApplication"]) assert.ok(types.includes(type), type);
  assert.equal(org.url, "https://spanishcue.com");
  assert.equal(org.founder["@id"], "https://spanishcue.com/equipo#ale");
  assert.doesNotMatch(JSON.stringify(entity), /aggregateRating|"review"|award/);
});

test("the site schema repeats exactly the profiles in nosotros.jsonld", () => {
  const block = schema.match(/BRAND_PROFILES = \[([\s\S]*?)\]/)[1];
  const profiles = [...block.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(profiles, org.sameAs);
  const names = [...schema.match(/BRAND_ALTERNATE_NAMES = \[([^\]]*)\]/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(names, org.alternateName);
  assert.match(schema, /founder: \{ "@id": `\$\{SITE_ORIGIN\}\/equipo#ale` \}/);
});
