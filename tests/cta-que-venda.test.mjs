// Ale, 2026-12-22: «NECESITAMOS CTA QUE VENDA». The pages that receive the Google clicks sell the finished class of
// the topic the teacher searched, on the first screen, with one button that opens it (docs/cta-que-venda.md).
// Against the built Worker: tests/cta-que-venda-rendered.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const read = (file) => readFile(file, 'utf8');
const [offer, css, components, eleCss, banco, slug, tema, nivel, guide, guideCss, inline, wall, trialPage, trialCss] = await Promise.all([
  'app/marketing/ClassOffer.tsx', 'app/marketing/marketing.css', 'app/material-ele/components.tsx', 'app/material-ele/material-ele.module.css',
  'app/material-ele/banco-components.tsx', 'app/material-ele/[slug]/page.tsx', 'app/material-ele/[slug]/[tema]/page.tsx', 'app/material-ele/[slug]/[tema]/[nivel]/page.tsx',
  'app/material-ele/guia/[articulo]/page.tsx', 'app/material-ele/guia.module.css', 'app/marketing/InlineProOffer.tsx', 'app/vista-previa/[id]/page.tsx',
  'app/prueba/page.tsx', 'app/prueba/prueba.css',
].map(read));

test('the class card sells one class: the trial opens inside it, the pass takes over after it, PRO just opens it', () => {
  assert.match(offer, /classTrialHref = \(lessonPath: string \| null \| undefined\) => \(lessonPath \? `\/prueba\?returnTo=\$\{encodeURIComponent\(lessonPath\)\}` : "\/prueba"\)/);
  assert.match(offer, /<aside className="class-offer class-cta"/);
  assert.match(offer, /<TrialLink className="class-offer-go trial-cta" href=\{classTrialHref\(lesson\.lessonPath\)\} placement=\{`\$\{placement\}_trial`\}>Abrir esta clase gratis →/);
  assert.match(offer, /<CtaLink className="class-offer-go trial-ended-only" href="\/pase" placement=\{`\$\{placement\}_pass`\} ctaType="day_pass">/);
  assert.match(offer, /<CtaLink className="class-offer-go class-cta-open" href=\{classPath\} placement=\{`\$\{placement\}_open`\} ctaType="view_lesson">Abrir la clase →/);
  // The trial needs no card and no account, and the card says only that; a free class is not sold as a trial.
  assert.match(offer, /Sin tarjeta: solo tu email\./);
  assert.match(offer, /Con la cuenta gratis, sin tarjeta, se abre entera\./);
  assert.doesNotMatch(offer, /sin (crear )?cuenta|sin registr/i);
  // Prices and counts come from app/site-facts.ts, never typed here.
  assert.match(offer, /usd\(DAY_PASS_CENTS, "es"\)/);
  assert.doesNotMatch(offer, /US\$\s?\d|\b\d{3} clases/);
});

test('the states are CSS on a page that is the same HTML for everyone, and a teacher\'s students see none of it', () => {
  assert.ok(css.includes('.class-cta .class-cta-open{display:none!important}'));
  // The button that opens the class shows with PRO or a running trial, never for a student (whose page also has no free bar).
  assert.ok(css.includes('html:not(.sc-student) body:not(.has-free-bar) .class-cta .class-cta-open,html.sc-trial:not(.sc-student) .class-cta .class-cta-open{display:flex!important}'));
  for (const rule of css.match(/[^{}]*\.class-cta-open\{display:flex[^}]*\}/g) ?? []) for (const selector of rule.split('{')[0].split(',')) assert.match(selector, /:not\(\.sc-student\)/, selector);
  assert.ok(css.includes('body:not(.has-free-bar) .class-cta .trial-cta,body:not(.has-free-bar) .class-cta .trial-ended-only{display:none!important}'));
  for (const cls of ['.class-offer', '.class-cta-open', '.trial-cta', '.trial-ended-only', 'a[href^="/prueba"]', 'a[href="/pase"]', 'a[href^="/pricing"]']) assert.ok(css.includes(`html.sc-student ${cls}`), `students: ${cls}`);
  assert.ok(css.includes('@media print{.class-offer{display:none!important}}'));
  // On a phone the card is the offer under the title: the general card would say it twice.
  assert.match(css, /@media\(max-width:1039px\)\{[^@]*\.hero-with-class\+\.inline-pro-offer\{display:none!important\}\}/);
  // There the card comes right after the title and its answer, without moving the hero in the HTML.
  assert.match(css, /\.hero-with-class>section\{display:contents\}\.hero-with-class>section>\*\{order:3\}\.hero-with-class>section>:nth-child\(-n\+3\)\{order:1\}\.hero-with-class>\.class-offer\{order:2;/);
  assert.doesNotMatch(css, /trial-running-only/);
});

test('every landing template puts the class of its topic beside the title and ends the trial inside it', () => {
  for (const [name, source] of Object.entries({ banco, slug, tema, nivel })) {
    assert.match(source, /const heroClass = heroClassFor\(\w+\.lessonIds, (page\.)?path\);/, name);
    assert.match(source, /<HeroWithClass lesson=\{heroClass\}>/, name);
    assert.match(source, /<InlineProOffer [^>]*trialReturnTo=\{heroClass\?\.lessonPath\}/, name);
    assert.match(source, /<EleBuyBand [^>]*trialReturnTo=\{heroClass\?\.lessonPath\}/, name);
  }
  // What the teacher searched for, PRO (its button starts the trial), a classic class before a 3D world.
  const pick = components.slice(components.indexOf('export function heroClassFor'), components.indexOf('const CONVERSATION_CLASS_STEPS'));
  assert.match(pick, /const kind = demand === "escucha" \? "Escucha" : demand === "conversacion" \? "Conversación" : demand \? undefined : "Gramática";/);
  assert.match(pick, /const classic = pro\.filter\(\(card\) => !worldIds\.has\(card\.id\)\);/);
  assert.match(pick, /return ofKind\.find\(oneLevel\) \?\? ofKind\[0\] \?\? classic\[0\] \?\? \(featured && !featured\.free \? featured : undefined\) \?\? pro\[0\] \?\? featured \?\? cards\[0\];/);
  assert.match(components, /const worldIds = new Set\(catalogLessons\.filter\(\(lesson\) => lesson\.conversationMode === "play" \|\|/);
  assert.match(inline, /href=\{classTrialHref\(trialReturnTo\)\}/);
  // Guides: the first PRO class they cite, beside the title on a desktop (a phone has the page's own offer there).
  assert.match(guide, /const heroClass = lessons\.find\(\(lesson\) => !lesson\.free\);/);
  assert.match(guide, /\{heroClass \? <ClassOffer lesson=\{heroClass\} placement="guide_hero_class" \/> : null\}/);
  assert.match(guideCss, /\.heroSplit :global\(\.class-offer\) \{ display: none; \}/);
  // A guide never gets wider than a phone: its row of section links scrolls inside the card.
  assert.match(guideCss, /@media \(max-width: 980px\) \{[^@]*\.layout \{ grid-template-columns: minmax\(0, 1fr\); gap: 0; \}[^@]*\.toc \{[^}]*min-width: 0; \}/);
});

test('the featured class and its recording open the class instead of asking for a subscription cold', () => {
  for (const placement of ['featured_class_trial', 'featured_class_pass', 'featured_class_open', 'featured_class_plans', 'preview_video_trial', 'preview_video_pass', 'preview_video_open']) assert.ok(components.includes(`placement="${placement}"`), placement);
  assert.ok(components.includes('<section className={`${ele.featured} class-cta`}'));
  assert.ok(components.includes('<figure className={`${ele.preview} class-cta`}'));
  assert.doesNotMatch(components, /Desbloquear · \$\{PRICE_LABEL\}/);
  // Paying straight away stays one click from the class.
  assert.ok(components.includes('<CtaLink className={styles.secondaryButton} href={PRICING_PATH} placement="featured_class_plans" ctaType="buy">{`Suscribirme · ${PRICE_LABEL}`}</CtaLink>'));
  assert.match(eleCss, /\.previewGo \{ display: flex;/);
});

test('the band that closes the page leads with the trial and keeps both plans', () => {
  const band = components.slice(components.indexOf('export function EleBuyBand'));
  const at = (text) => { const index = band.indexOf(text); assert.ok(index > 0, text); return index; };
  assert.ok(at('placement="buy_band_trial"') < at('placement="buy_band_annual"'));
  assert.ok(at('placement="buy_band_annual"') < at('placement="buy_band_monthly"'));
  assert.match(band, /href=\{classTrialHref\(trialReturnTo\)\}/);
  // With PRO there is no trial to offer: the band is a `class-cta`, so its trial button and line hide with the free bar.
  assert.ok(band.includes('<section className={`${styles.ctaBand} class-cta`}'));
  // The annual plan is the main button again once this browser has a trial running or ended.
  assert.match(eleCss, /:global\(html\.sc-trial\) \.bandPay, :global\(html\.sc-trial-ended\) \.bandPay \{ background: #ffc936;/);
});

test('the public page of a PRO class has the way in and the class on screen before its description', () => {
  const at = (text) => { const index = wall.indexOf(text); assert.ok(index > 0, text); return index; };
  assert.ok(at('placement="preview_hero_trial"') < at('<Section id="clase"'));
  assert.ok(at('className="class-wall-media"') < at('<Section id="clase"'));
  // The wall keeps every way in, after the free part of the page.
  assert.ok(at('<Section id="clase"') < at('data-muro'));
  assert.ok(at('data-muro') < at('placement="preview_wall_trial"'));
  assert.ok(wall.includes('const trialHref = `/prueba?returnTo=${encodeURIComponent(path)}`;'));
  assert.match(wall, /<TrialLink className="class-wall-go trial-cta" href=\{trialHref\} placement="preview_hero_trial">/);
  assert.match(wall, /<CtaLink className="class-wall-go trial-ended-only" href="\/pase" placement="preview_hero_pass" ctaType="day_pass">/);
  // The recording never plays by itself or with sound, and costs nothing until a teacher presses play.
  assert.match(wall, /<video src=\{video\} poster=\{lesson\.image\} controls muted playsInline preload="none"/);
  assert.match(css, /@media\(min-width:1040px\)\{\.class-wall-hero\{display:grid;/);
});

test('the trial page shows the class it is about to open', () => {
  assert.ok(trialPage.includes('const wanted = returnTo === "/" ? undefined : lessonAtPath(returnTo.split(/[?#]/)[0], lessons);'));
  assert.ok(trialPage.includes('const classStep = Boolean(wanted) && (state === "signup" || state === "start" || listForm);'));
  assert.match(trialPage, /\{wanted && classStep && <p className="trial-wanted" data-trial-class=\{wanted\.id\}>/);
  // With a class named the page is one step: the form comes before the long description, on screen only.
  assert.ok(trialPage.includes('className={classStep ? "pase-hero prueba-hero prueba-hero-class" : "pase-hero prueba-hero"}'));
  assert.match(trialCss, /\.prueba-hero-class \.prueba-cta\{order:2;[^}]*\}\n\.pase-page \.prueba-hero-class>p\{order:3;/);
  assert.match(trialPage, /<b>\{wanted\.title\}<\/b> · \{previewLevel\(wanted\)\}/);
  assert.ok(trialPage.includes('"Es la clase que vas a abrir: en cuanto empieza la prueba, entras directo a ella."'));
  assert.ok(trialPage.includes('"This is the lesson you are opening: as soon as the trial starts, you go straight to it."'));
  assert.match(trialCss, /\.trial-wanted\{display:flex;/);
});

test('none of it reaches the free worksheets, which carry nothing that leads to a payment', async () => {
  for (const dir of ['app/material-ele/fichas-gratis', 'app/material-ele/fichas-para-profes']) {
    const files = (await readdir(dir, { recursive: true })).filter((file) => /\.(tsx?|css)$/.test(file));
    assert.ok(files.length > 0, dir);
    for (const file of files) assert.doesNotMatch(await read(`${dir}/${file}`), /ClassOffer|HeroWithClass|class-cta|class-offer|classTrialHref/, `${dir}/${file}`);
  }
});
