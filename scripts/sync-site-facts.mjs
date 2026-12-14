#!/usr/bin/env node
// Writes the public files that cannot import TypeScript (public/brand/ads/manifest.json) from the
// single source of prices and counts (app/site-facts.ts). Run after changing a value there:
//   node scripts/sync-site-facts.mjs        (writes)
//   node scripts/sync-site-facts.mjs --check (fails if a generated file is out of date)
import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const built = await build({ entryPoints: [resolve(root, 'app/site-facts.ts')], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'error' });
const f = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);

const manifestPath = resolve(root, 'public/brand/ads/manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
manifest.pricing = {
  currency: 'USD',
  featured: f.FEATURED_PLAN,
  annual: {
    name: 'Founder annual plan',
    amount: f.ANNUAL_CENTS / 100,
    taxIncluded: true,
    renews: 'yearly',
    terms: `Card subscription: ${f.usd(f.ANNUAL_CENTS, 'en')} now and yearly until cancelled. Featured plan. Provider amounts must match checkout.`,
  },
  monthly: {
    name: 'Founder monthly plan',
    amount: f.MONTHLY_CENTS / 100,
    taxIncluded: true,
    renews: 'monthly',
    terms: `Card or PayPal subscription: ${f.usd(f.MONTHLY_CENTS, 'en')} now and monthly until cancelled. Founder offer for the first ${f.FOUNDER_LIMIT.toLocaleString('en-US')} eligible subscriptions. Preserve founder price while the same subscription remains active. Provider amounts must match checkout.`,
  },
  quarterly: {
    name: '3-month plan',
    amount: f.QUARTERLY_CENTS / 100,
    taxIncluded: true,
    renews: 'every 3 months',
    terms: `Card subscription: ${f.usd(f.QUARTERLY_CENTS, 'en')} now and every ${f.QUARTERLY_MONTHS} months until cancelled. Provider amounts must match checkout.`,
  },
  dayPass: {
    amount: f.DAY_PASS_CENTS / 100,
    hours: f.DAY_PASS_HOURS,
    renews: false,
    terms: `One card payment of ${f.dollars(f.DAY_PASS_CENTS, 'en')}: the whole library for ${f.DAY_PASS_HOURS} hours, no renewal.`,
  },
  centro: {
    amount: f.CENTRO_ANNUAL_CENTS / 100,
    renews: 'yearly',
    teachers: f.CENTRO_TEACHERS,
    students: f.CENTRO_STUDENTS,
  },
  free: {
    amount: 0,
    lessons: f.FREE_PLAN_CLASSES,
    worlds3d: f.FREE_PLAN_3D_WORLDS,
    cardRequired: false,
  },
  lessons: f.SITE_CLASS_COUNT,
  source: 'https://spanishcue.com/pricing',
};
for (const claim of [...(manifest.features ?? []), ...(manifest.copy ?? [])]) {
  if (typeof claim.en === 'string' && /free lessons/.test(claim.en) && /without a card/.test(claim.en)) {
    claim.en = `Try ${f.FREE_PLAN_CLASSES} complete free lessons and ${f.FREE_PLAN_3D_WORLDS} 3D world without a card.`;
    claim.es = `Prueba ${f.FREE_PLAN_CLASSES} clases completas y ${f.FREE_PLAN_3D_WORLDS} mundo 3D gratis, sin tarjeta.`;
  }
}
const next = `${JSON.stringify(manifest, null, 2)}\n`;
if (process.argv.includes('--check')) {
  if (readFileSync(manifestPath, 'utf8') !== next) { console.error('public/brand/ads/manifest.json is out of date: run node scripts/sync-site-facts.mjs'); process.exit(1); }
  console.log('site facts: generated files up to date');
} else {
  writeFileSync(manifestPath, next);
  console.log('site facts: wrote public/brand/ads/manifest.json');
}
