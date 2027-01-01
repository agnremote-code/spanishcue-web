import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT_ROOTS, DERIVED, SOURCE_EXTENSION, extractCopy, isMachineValue, sourceFiles } from './neutral-spanish.mjs';
// Generated copies (DERIVED) add no English: every literal in them must
// already exist, word for word, in their source files.
export const BASE_SHA = '43e4b3eb1dc76031481d2406a62b9210f0dd97e2';
// Exact server-wrapper relocations. Compare every original English literal at
// its new path; changes, missing copies and duplicate old copies still fail.
export function relocateEnglishSources(files) {
  const relocated=new Map(files);
  const moves=[...['condicionales','la-estacion-de-los-dos-destinos','past-b1'].map(folder=>[`app/${folder}/page.tsx`,`app/${folder}/LegacyLesson.tsx`]),
    // The old Estados Unidos atlas lives on as the no-3D fallback of the 3D world.
    ['app/estados-unidos-a2-b1/page.tsx','app/estados-unidos-a2-b1/Atlas.tsx'],
    ['app/mexico/page.tsx','app/mexico/Atlas.tsx'],
    ['app/reino-unido-en-relieve/page.tsx','app/reino-unido-en-relieve/Atlas.tsx'],
    ['app/irlanda-en-relieve/page.tsx','app/irlanda-en-relieve/Atlas.tsx'],
    ['app/australia-en-movimiento/page.tsx','app/australia-en-movimiento/Atlas.tsx'],
    ['app/suiza-en-relieve/page.tsx','app/suiza-en-relieve/Atlas.tsx'],
    ['app/israel-en-capas/page.tsx','app/israel-en-capas/Atlas.tsx'],
    ['app/indonesia-fantastica/page.tsx','app/indonesia-fantastica/Atlas.tsx']];
  for(const [from,to] of moves) {
    if(!relocated.has(from))continue;
    if(relocated.has(to))throw new Error(`Duplicate English relocation: ${to}`);
    relocated.set(to,relocated.get(from));relocated.delete(from);
  }
  return relocated;
}
// A module split in two keeps its English under the original path: the parts
// are compared together against the original file.
export const SPLITS = [
  ['app/noche-abierta/street.mjs', 'app/noche-abierta/street-core.mjs'],
  ['app/noche-abierta/talk/a0.mjs', 'app/noche-abierta/talk/a0-places.mjs'],
];
export function mergeSplitSources(files) {
  const merged = new Map(files);
  for (const [original, part] of SPLITS) {
    if (!merged.has(part)) continue;
    merged.set(original, `${merged.get(original) ?? ''}\n${merged.get(part)}`);
    merged.delete(part);
  }
  return merged;
}
export function checkDerivedCopies(files) {
  const findings = [];
  const remaining = new Map(files);
  for (const [path, sources] of DERIVED) {
    if (!remaining.has(path)) continue;
    const known = new Set();
    for (const [source, text] of files) if (sources.some(prefix => source === prefix || (prefix.endsWith('/') && source.startsWith(prefix)))) for (const item of extractCopy(text, source)) if (item.language === 'en') known.add(item.text);
    for (const item of extractCopy(remaining.get(path), path)) if (item.language === 'en' && !isMachineValue(item.text) && !known.has(item.text)) findings.push({ ...item, kind: 'english-added' });
    remaining.delete(path);
  }
  return { findings, remaining };
}
/** Multiset per file allows harmless object restructuring but detects removals/edits. */
export function compareEnglishCopy(beforeFiles, afterFiles) {
  const findings = [];
  for (const path of new Set([...beforeFiles.keys(), ...afterFiles.keys()])) {
    const source = beforeFiles.get(path) || '';
    // URL templates and locale codes under English keys are plumbing, not copy.
    const englishCopy = c => c.language === 'en' && !isMachineValue(c.text);
    const before = extractCopy(source, path).filter(englishCopy);
    const after = extractCopy(afterFiles.get(path) || '', path).filter(englishCopy);
    const counts = new Map();
    for (const item of after) counts.set(item.text, (counts.get(item.text) || 0) + 1);
    for (const item of before) {
      const n = counts.get(item.text) || 0;
      if (n) counts.set(item.text, n - 1);
      else findings.push({ ...item, kind: 'english-changed-or-deleted' });
    }
    for (const item of after) {
      const n = counts.get(item.text) || 0;
      if (n) { findings.push({ ...item, kind: 'english-added' }); counts.set(item.text, n - 1); }
    }
  }
  return findings;
}
// Exact owner-authorized lexical additions; existing English edits/deletions
// are never exempt. The reviewable manifest carries each path and literal.
export function filterApprovedAdditions(findings, additions) {
  const allowed = new Set(additions.map(a => JSON.stringify([a.path, a.text])));
  return findings.filter(f => f.kind !== 'english-added' || !allowed.has(JSON.stringify([f.path, f.text])));
}
/** Exact, counted owner-requested copy changes; unrelated English remains protected. */
export function filterReviewedChanges(findings, reviewed) {
  const counts = new Map();
  for (const {path, text, kind} of reviewed) {
    const key = JSON.stringify([path, text, kind]);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return findings.filter(f => {
    const key = JSON.stringify([f.path, f.text, f.kind]);
    const remaining = counts.get(key) || 0;
    if (!remaining) return true;
    counts.set(key, remaining - 1);
    return false;
  });
}
/**
 * Owner-authorized manifests of exact English additions. Each file lists the
 * authorization and every (path, text) literal it approves; nothing in them can
 * exempt an edit or deletion of existing English copy.
 */
export const APPROVAL_MANIFESTS = [
  'docs/audits/deberes-sin-cuenta-english-additions-20261230.json',
  'docs/audits/dar-en-el-blanco-english-additions-20261229.json',
  'docs/audits/como-pez-en-el-agua-english-additions-20261230.json',
  'docs/audits/lo-que-sembramos-english-additions-20261231.json',
  'docs/audits/pagina-en-blanco-english-additions-20270101.json',
  'docs/audits/deberes-para-alumnos-english-additions-20261228.json',
  'docs/audits/autoestudio-modo-clase-english-additions-20261227.json',
  'docs/audits/peter-practica-english-additions-20261223.json',
  'docs/audits/cta-que-venda-english-additions-20261222.json',
  'docs/audits/clase-gratis-cuenta-english-additions-20261221.json',
  'docs/audits/home-sin-3d-english-additions-20261221.json',
  'docs/audits/aceleracion-3d-english-additions-20261218.json',
  'docs/audits/balance-2026-english-additions-20261215.json',
  'docs/audits/seo-spanish-grammar-title-english-additions-20261214.json',
  'docs/audits/habla-ya-ciudad-english-additions-20261211.json',
  'docs/audits/habla-ya-claves-english-additions-20261211.json',
  'docs/audits/habla-ya-restaurante-pasos-english-additions-20261211.json',
  'docs/audits/oferta-inline-english-additions-20261211.json',
  'docs/audits/oferta-demanda-english-additions-20261215.json',
  'docs/audits/cta-compra-english-additions-20261212.json',
  'docs/audits/habla-ya-presentarte-calendario-english-additions-20261211.json',
  'docs/audits/precios-checkout-un-clic-english-additions-20261211.json',
  'docs/audits/formula60-dia1-english-additions-20261210.json',
  'docs/audits/habla-ya-presentarte-negar-largo-english-additions-20261210.json',
  'docs/audits/chunks-rehacer-english-additions-20261211.json',
  'docs/audits/chunks-a0-english-additions-20261210.json',
  'docs/audits/chunks-charla-english-additions-20261210.json',
  'docs/audits/learn-with-chunks-english-additions-20261210.json',
  'docs/audits/cta-no-suscriptos-english-additions-20261209.json',
  'docs/audits/ordenar-biblioteca-english-additions-20261208.json',
  'docs/audits/seo-tutor-cost-title-english-additions-20261207.json',
  'docs/audits/verdad-general-g140-english-additions-20261207.json',
  'docs/audits/monedas-solo-monedas-english-additions-20261202.json',
  'docs/audits/entrenador-personal-english-additions-20261203.json',
  'docs/audits/grammar-pdf-english-additions-20261203.json',
  'docs/audits/precios-trimestral-20261203-english-additions.json',
  'docs/audits/clasicas-preguntas-profundas-20261203-english-additions.json',
  'docs/audits/clasicas-semana-20261203-english-additions.json',
  'docs/audits/monedas-pagos-modernos-english-additions-20261202.json',
  'docs/audits/guias-ingles-fase7-english-additions-20261201.json',
  'docs/audits/fuente-unica-precios-english-20261201.json',
  'docs/audits/entrenador-verbos-voz-english-additions-20261201.json',
  'docs/audits/a0-a1-bilingue-tanda2-english-additions-20261201.json',
  'docs/audits/a0-a1-bilingue-tanda3-english-additions-20261201.json',
  'docs/audits/a0-a1-bilingue-g46-english-additions-20261201.json',
  'docs/audits/cta-promo-english-additions-20261128.json',
  'docs/audits/entrenador-verbos-english-additions-20261127.json',
  'docs/audits/datos-autocompletado-english-additions-20261127.json',
  'docs/audits/lectura-comprensiva-english-additions-20261127.json',
  'docs/audits/prueba-10-dias-english-changes-20261126.json',
  'docs/audits/cumplimiento-legal-english-20261126.json',
  'docs/audits/newsletter-popup-english-additions-20261126.json',
  'docs/audits/spanish-verbs-english-additions-20261125.json',
  'docs/audits/seo-ctr-tutor-rates-english-changes-20261125.json',
  'docs/audits/roleplays-hispanos-english-additions-20261124.json',
  'docs/audits/descuento-10-english-additions-20261124.json',
  'docs/audits/promo-hero-limpio-english-additions-20261118.json',
  'docs/audits/clase-inicial-oraciones-english-additions-20261118.json',
  'docs/audits/promo-cta-english-additions-20261118.json',
  'docs/audits/promo-semana-099-english-additions-20261117.json',
  'docs/audits/jugar-hub-english-additions-20261116.json',
  'docs/audits/home-cta-english-additions-20261104.json',
  'docs/audits/precio-1990-english-changes-20261103.json',
  'docs/audits/trust-stats-english-additions-20261103.json',
  'docs/audits/faq-precios-english-additions-20261103.json',
  'docs/audits/clasicas-conversacion-english-additions-20261102.json',
  'docs/audits/pricing-free-doors-english-additions-20261101.json',
  'docs/audits/brand-query-english-additions-20261102.json',
  'docs/audits/how-it-works-videos-english-additions-20261101.json',
  'docs/audits/referidos-english-additions-20261031.json',
  'docs/audits/plan-anual-english-additions-20261031.json',
  'docs/audits/recursos-es-english-additions-20261031.json',
  'docs/audits/guarantee-30-days-english-additions-20261030.json',
  'docs/audits/paises-3d-categoria-english-additions-20261030.json',
  'docs/audits/post-payment-email-link-english-additions-20261030.json',
  'docs/audits/google-teachers-free-grammar-english-additions-20261030.json',
  'docs/audits/free-version-bar-english-additions-20261030.json',
  'docs/audits/academias-english-additions-20261023.json',
  'docs/audits/academias-panel-english-additions-20261023.json',
  'docs/audits/academias-bauti-english-additions-20261023.json',
  'docs/audits/duration-english-additions-20261009.json',
  'docs/audits/content-protection-english-additions-20261021.json',
  'docs/audits/account-sharing-english-additions-20261102.json',
  'docs/audits/resource-3d-worlds-english-additions-20261017.json',
  'docs/audits/grammar-live-english-additions-20261013.json',
  'docs/audits/grammar-live-english-all-20261013.json',
  'docs/audits/grammar-live-a0-english-additions-20261014.json',
  'docs/audits/grammar-live-a0-english-additions-20261015.json',
  'docs/audits/hospital-a0-english-additions-20261015.json',
  'docs/audits/hospital-patients-english-additions-20261015.json',
  'docs/audits/grammar-course-english-additions-20261020.json',
  'docs/audits/grammar-course-extensions-english-additions-20261111.json',
  'docs/audits/grammar-course-monedas-english-additions-20261116.json',
  'docs/audits/grammar-course-pronombres-english-additions-20261202.json',
  'docs/audits/grammar-course-pronombres-posesivos-english-additions-20261204.json',
  'docs/audits/grammar-course-numeros-cardinales-english-additions-20261204.json',
  'docs/audits/article-immersive-english-additions-20261009.json',
  'docs/audits/instagram-funnel-english-additions-20261009.json',
  'docs/audits/article-studio-english-additions-20261009.json',
  'docs/audits/adjective-studio-english-additions-20261009.json',
  'docs/audits/noun-studio-english-additions-20261009.json',
  'docs/audits/observatory-english-additions-20261009.json',
  'docs/audits/bosque-vocabulary-additions-20261004.json',
  'docs/audits/seo-english-copy-additions-20261007.json',
  'docs/audits/paid-landing-english-copy-additions-20261008.json',
  'docs/audits/reino-conversation-english-additions-20261013.json',
  'docs/audits/account-dashboard-english-additions-20261013.json',
  'docs/audits/student-roster-english-additions-20261013.json',
  'docs/audits/subscription-panel-english-additions-20261014.json',
  'docs/audits/noche-abierta-a0-english-additions-20261014.json',
  'docs/audits/noche-abierta-talk-english-additions-20261015.json',
  'docs/audits/seo-grammar-cluster-english-additions-20261012.json',
  'docs/audits/two-audiences-english-additions-20261015.json',
  'docs/audits/google-teachers-english-additions-20261015.json',
  'docs/audits/library-level-pairs-english-additions-20261016.json',
  'docs/audits/3d-a0-a1-english-additions-20261016.json',
  'docs/audits/3d-freemium-english-additions-20261016.json',
  'docs/audits/seo-commercial-intent-english-additions-20261019.json',
  'docs/audits/autoestudio-bilingual-english-additions-20261020.json',
  'docs/audits/estados-unidos-3d-english-additions-20261021.json',
  'docs/audits/home-free-classes-english-20261021.json',
  'docs/audits/paises-3d-english-additions-20261021.json',
  'docs/audits/library-two-routes-english-20261022.json',
  'docs/audits/madrid-infectada-english-additions-20261022.json',
  'docs/audits/madrid-ciudad-english-additions-20261022.json',
  'docs/audits/mas-alla-english-additions-20261029.json',
  'docs/audits/charlas-3d-english-additions-20261030.json',
  'docs/audits/mas-alla-voces-english-additions-20261030.json',
  'docs/audits/vuelo-cancelado-english-additions-20261031.json',
  'docs/audits/el-consorcio-english-additions-20261101.json',
  'docs/audits/la-boda-english-additions-20261104.json',
  'docs/audits/el-tren-de-las-2340-english-additions-20261104.json',
  'docs/audits/el-mundo-en-blanco-english-additions-20261111.json',
  'docs/audits/pulido-lote-03-english-additions-20261112.json',
  'docs/audits/autoestudio-espejo-english-20261105.json',
  'docs/audits/hr-crisis-english-additions-20261110.json',
  'docs/audits/la-casa-del-reality-english-additions-20261116.json',
  'docs/audits/ultimo-crucero-english-additions-20261116.json',
  'docs/audits/clase-de-nivelacion-english-additions-20261118.json',
  'docs/audits/objetos-perdidos-english-additions-20261123.json',
  'docs/audits/lluvia-de-estrellas-english-additions-20261123.json',
  'docs/audits/estudio-de-tatuajes-english-additions-20261130.json',
  'docs/audits/la-vendimia-english-additions-20261130.json',
  'docs/audits/navidad-calle-de-la-estrella-english-additions-20261202.json',
  'docs/audits/nochevieja-cuenta-atras-2027-english-additions-20261202.json',
  'docs/audits/gimnasio-la-estacion-english-additions-20261203.json',
  'docs/audits/refugio-de-montana-english-additions-20261207.json',
  'docs/audits/noche-de-los-museos-english-additions-20261214.json',
  'docs/audits/sabado-en-el-mercado-english-additions-20261221.json',
  'docs/audits/primer-dia-de-rebajas-english-additions-20261228.json',
  'docs/audits/habla-ya-presentarte-english-additions-20261208.json',
  'docs/audits/habla-ya-restaurante-english-additions-20261208.json',
  'docs/audits/habla-ya-presentarte-todo-junto-english-additions-20261209.json',
  'docs/audits/vivir-en-la-ciudad-english-additions-20261208.json',
  'docs/audits/si-pudiera-volver-atras-english-additions-20261209.json',
  'docs/audits/cambiar-de-vida-english-additions-20261210.json',
  'docs/audits/lo-que-el-dinero-no-compra-english-additions-20261211.json',
  'docs/audits/lo-que-nadie-te-ensena-english-additions-20261212.json',
  'docs/audits/nadie-es-perfecto-english-additions-20261214.json',
  'docs/audits/lo-que-nos-da-miedo-english-additions-20261215.json',
  'docs/audits/cuestion-de-suerte-english-additions-20261217.json',
  'docs/audits/pequenos-placeres-english-additions-20261218.json',
  'docs/audits/con-el-tiempo-english-additions-20261219.json',
  'docs/audits/altibajos-english-additions-20261221.json',
  'docs/audits/gente-que-deja-huella-english-additions-20261222.json',
  'docs/audits/volver-a-casa-english-additions-20261223.json',
  'docs/audits/encrucijadas-english-additions-20261224.json',
  'docs/audits/lo-que-guardamos-english-additions-20261225.json',
  'docs/audits/un-ano-mas-english-additions-20261226.json',
  'docs/audits/pase-fin-anual-english-additions-20261223.json',
  'docs/audits/en-toggle-completo-english-additions-20261204.json',
  'docs/audits/seo-nonstop-english-additions-20261208.json',
  'docs/audits/preguntas-ganas-de-hablar-english-additions-20261204.json',
  'docs/audits/lo-que-de-verdad-importa-english-additions-20261208.json',
  'docs/audits/ruleta-de-tu-vida-english-additions-20261208.json',
  'docs/audits/clasicas-temas-variados-english-additions-20261208.json',
  'docs/audits/formula60-paso5-english-additions-20261210.json',
  'docs/audits/clasicas-boton-en-english-additions-20261211.json',
  'docs/audits/clasicas-formatos-english-additions-20261215.json',
  'docs/audits/legal-ofertas-vigentes-english-additions-20261221.json',
  'docs/audits/pase-consentimiento-english-additions-20261221.json',
];
export function loadApprovedAdditions(root) {
  return APPROVAL_MANIFESTS.flatMap(path => {
    const file = resolve(root, path);
    if (!existsSync(file)) return [];
    const manifest = JSON.parse(readFileSync(file, 'utf8'));
    if (manifest.version !== 1 || !Array.isArray(manifest.additions)) throw new Error(`${path}: expected version 1 with an additions array`);
    for (const addition of manifest.additions) {
      if (!addition.path || typeof addition.text !== 'string' || !addition.text || /[*?]/.test(addition.path)) throw new Error(`${path}: every addition needs an exact path and exact text`);
    }
    return manifest.additions;
  });
}
export function checkEnglishCopy(root, base = BASE_SHA) {
  const git = args => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  // The base inventory deliberately includes files deleted from the working tree.
  const paths = git(['ls-tree', '-r', '--name-only', base, '--', ...CONTENT_ROOTS]).trim().split('\n').filter(p => SOURCE_EXTENSION.test(p));
  const before = new Map(); const after = new Map();
  for (const path of paths) {
    const source = git(['show', `${base}:${path}`]);
    if (!extractCopy(source, path).some(c => c.language === 'en')) continue;
    before.set(path, source);

  }
  for (const path of sourceFiles(root)) {
    const source = readFileSync(resolve(root, path), 'utf8');
    if (extractCopy(source, path).some(c => c.language === 'en')) after.set(path, source);
  }
  const additions = loadApprovedAdditions(root);
  const reviewedPath = resolve(root, 'docs/audits/new-classes-copy-20261007.json');
  const reviewed = existsSync(reviewedPath) ? JSON.parse(readFileSync(reviewedPath, 'utf8')).changes : [];
  const grammarReviewedPath=resolve(root,'docs/audits/grammar-copy-changes-20261007.json');
  if(existsSync(grammarReviewedPath))reviewed.push(...JSON.parse(readFileSync(grammarReviewedPath,'utf8')).changes);
  const checkoutReviewedPath=resolve(root,'docs/audits/checkout-copy-changes-20261008.json');
  if(existsSync(checkoutReviewedPath))reviewed.push(...JSON.parse(readFileSync(checkoutReviewedPath,'utf8')).changes);
  const accountReviewedPath=resolve(root,'docs/audits/account-dashboard-copy-changes-20261013.json');
  if(existsSync(accountReviewedPath))reviewed.push(...JSON.parse(readFileSync(accountReviewedPath,'utf8')).changes);
  const freemiumReviewedPath=resolve(root,'docs/audits/3d-freemium-english-reviewed-20261016.json');
  if(existsSync(freemiumReviewedPath))reviewed.push(...JSON.parse(readFileSync(freemiumReviewedPath,'utf8')).changes);
  const homeFreeReviewedPath=resolve(root,'docs/audits/home-free-classes-english-20261021.json');
  if(existsSync(homeFreeReviewedPath))reviewed.push(...JSON.parse(readFileSync(homeFreeReviewedPath,'utf8')).changes);
  const libraryRoutesReviewedPath=resolve(root,'docs/audits/library-two-routes-english-20261022.json');
  if(existsSync(libraryRoutesReviewedPath))reviewed.push(...JSON.parse(readFileSync(libraryRoutesReviewedPath,'utf8')).changes);
  const pricingDoorsReviewedPath=resolve(root,'docs/audits/pricing-free-doors-english-additions-20261101.json');
  if(existsSync(pricingDoorsReviewedPath))reviewed.push(...JSON.parse(readFileSync(pricingDoorsReviewedPath,'utf8')).changes);
  const brandQueryReviewedPath=resolve(root,'docs/audits/brand-query-english-additions-20261102.json');
  if(existsSync(brandQueryReviewedPath))reviewed.push(...JSON.parse(readFileSync(brandQueryReviewedPath,'utf8')).changes);
  const priceChangeReviewedPath=resolve(root,'docs/audits/precio-1990-english-changes-20261103.json');
  if(existsSync(priceChangeReviewedPath))reviewed.push(...JSON.parse(readFileSync(priceChangeReviewedPath,'utf8')).changes);
  const espejoReviewedPath=resolve(root,'docs/audits/autoestudio-espejo-english-20261105.json');
  if(existsSync(espejoReviewedPath))reviewed.push(...JSON.parse(readFileSync(espejoReviewedPath,'utf8')).changes);
  const tutorRatesReviewedPath=resolve(root,'docs/audits/seo-ctr-tutor-rates-english-changes-20261125.json');
  if(existsSync(tutorRatesReviewedPath))reviewed.push(...JSON.parse(readFileSync(tutorRatesReviewedPath,'utf8')).changes);
  const legalReviewedPath=resolve(root,'docs/audits/cumplimiento-legal-english-20261126.json');
  if(existsSync(legalReviewedPath))reviewed.push(...JSON.parse(readFileSync(legalReviewedPath,'utf8')).changes);
  const sourceOfTruthReviewedPath=resolve(root,'docs/audits/fuente-unica-precios-english-20261201.json');
  if(existsSync(sourceOfTruthReviewedPath))reviewed.push(...JSON.parse(readFileSync(sourceOfTruthReviewedPath,'utf8')).changes);
  const pricingThreePlansReviewedPath=resolve(root,'docs/audits/pricing-3-planes-english-20261204.json');
  if(existsSync(pricingThreePlansReviewedPath))reviewed.push(...JSON.parse(readFileSync(pricingThreePlansReviewedPath,'utf8')).changes);
  const pricingEnCentroPath=resolve(root,'docs/audits/pricing-en-centro-faq-20261207.json');
  if(existsSync(pricingEnCentroPath))reviewed.push(...JSON.parse(readFileSync(pricingEnCentroPath,'utf8')).changes);
  const referralCashPath=resolve(root,'docs/audits/referidos-efectivo-english-20261208.json');
  if(existsSync(referralCashPath))reviewed.push(...JSON.parse(readFileSync(referralCashPath,'utf8')).changes);
  const pricingWhatsappPath=resolve(root,'docs/audits/pricing-whatsapp-english-20261208.json');
  if(existsSync(pricingWhatsappPath))reviewed.push(...JSON.parse(readFileSync(pricingWhatsappPath,'utf8')).changes);
  const pricingFaqPresentPath=resolve(root,'docs/audits/pricing-faq-presente-english-20261208.json');
  if(existsSync(pricingFaqPresentPath))reviewed.push(...JSON.parse(readFileSync(pricingFaqPresentPath,'utf8')).changes);
  const chatgptWave2Path=resolve(root,'docs/audits/chatgpt-ola2-english-20261208.json');
  if(existsSync(chatgptWave2Path))reviewed.push(...JSON.parse(readFileSync(chatgptWave2Path,'utf8')).changes);
  const worthItPath=resolve(root,'docs/audits/vale-la-pena-english-20261221.json');
  if(existsSync(worthItPath))reviewed.push(...JSON.parse(readFileSync(worthItPath,'utf8')).changes);
  const homeSin3dPath=resolve(root,'docs/audits/home-sin-3d-english-reviewed-20261221.json');
  if(existsSync(homeSin3dPath))reviewed.push(...JSON.parse(readFileSync(homeSin3dPath,'utf8')).changes);
  // Free 7-day trial without a card (owner decision 2026-12-22, app/prueba/trial.ts): its English strings.
  const freeTrialPath=resolve(root,'docs/audits/prueba-gratis-english-20261222.json');
  if(existsSync(freeTrialPath))reviewed.push(...JSON.parse(readFileSync(freeTrialPath,'utf8')).changes);
  const derived = checkDerivedCopies(after);
  const compared = compareEnglishCopy(relocateEnglishSources(before), mergeSplitSources(derived.remaining));
  return { findings: [...derived.findings, ...filterReviewedChanges(filterApprovedAdditions(compared, additions), reviewed)], files: before.size, strings: [...before].reduce((n, [path, source]) => n + extractCopy(source, path).filter(c => c.language === 'en').length, 0), base };
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = checkEnglishCopy(process.cwd(), process.argv.find(a => a.startsWith('--base='))?.slice(7) || BASE_SHA);
  if (process.argv.includes('--json')) console.log(JSON.stringify(result, null, 2));
  else {
    for (const f of result.findings) console.error(`${f.path}:${f.line}: ${f.kind}: ${JSON.stringify(f.text)}`);
    console.log(`${result.findings.length ? 'ENGLISH COPY: CHANGED' : 'ENGLISH COPY: UNCHANGED'} (${result.strings} strings in ${result.files} files; base ${result.base})`);
  }
  process.exitCode = result.findings.length ? 1 : 0;
}
