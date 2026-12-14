import test from 'node:test';
import assert from 'node:assert/strict';
import { consolidatedPath, runSmoke } from '../scripts/production-smoke.mjs';

const resourcePages = {
  '/resources/spanish-conversation-activity-a0-c2-hospital-san-casi-vivo': '3D Spanish Conversation Activity A0–C2: Hospital San Casi Vivo',
  '/resources/spanish-conversation-activity-a2-la-feria-de-villaluz': '3D Spanish Conversation Activity A2: La feria de Villaluz',
  '/resources/spanish-conversation-activity-a0-c2-el-bosque-de-los-hongos-gigantes': '3D Spanish Conversation Activity A0–C2: El bosque de los hongos gigantes',
};
const retiredLevels = {
  '/material-ele/gramatica/comparativos-y-superlativos/c1': consolidatedPath('/material-ele/gramatica/comparativos-y-superlativos'),
  '/material-ele/gramatica/oraciones-finales/a1': consolidatedPath('/material-ele/gramatica/oraciones-finales'),
};
const legacyResource = '/resources/spanish-grammar-lesson-a1-a2-ser-estar-y-hay-describir-personas-y-lugares';
function fixture(overrides = {}) {
  return async (url, options) => {
    const path = new URL(url).pathname;
    if (overrides[path]) return overrides[path]();
    if (path === '/cuenta') return new Response(null, { status: 307, headers: { location: '/ingresar?next=/cuenta' } });
    if (path === '/tablero-de-eso-si-hablo' || path === '/noche-abierta' || path === '/hospital-san-casi-vivo' || path === '/bosque-de-los-hongos-gigantes' || path === '/la-feria-de-villaluz') return new Response(null, { status: 302, headers: { location: '/acceso' } });
    if (path.startsWith('/audio/')) return new Response('Forbidden', { status: 403 });
    if (path === '/api/students') return Response.json({ error: 'unauthorized' }, { status: 401, headers: { 'cache-control': 'private, no-store' } });
    if (path === '/api/auth/verification-email') return Response.json({ code: 'INVALID_SESSION' }, { status: 401 });
    if (path === '/api/auth/session') return options.method === 'GET'
      ? Response.json({authenticated:false},{headers:{'cache-control':'private, no-store'}})
      : Response.json({ error: 'invalid session' }, { status: 401 });
    if (path === '/api/billing/founder-status') return Response.json({ mode: 'live', paddleCheckoutAvailable: true, trialCheckoutAvailable: false, priceUsd: 19.9, trialPriceUsd: 2 });
    if (path === '/api/billing/paddle/webhook') return new Response('invalid signature', { status: 401 });
    if (path.startsWith('/api/billing/')) {
      if (options.headers?.origin !== 'https://spanishcue.com') return Response.json({ error: 'origin' }, { status: 403 });
      return Response.json({ error: 'invalid' }, { status: 400 });
    }
    if (retiredLevels[path]) return new Response(null, { status: 308, headers: { location: retiredLevels[path] } });
    if (path === legacyResource) return new Response(null, { status: 308, headers: { location: '/resources/spanish-grammar-lesson-a1-ser-estar-y-hay-describir-personas-y-lugares' } });
    if (resourcePages[path]) return new Response(`<html><title>${resourcePages[path]} | SPANISHCUE</title><h2>Inside the 3D world</h2><script type="application/ld+json">{"@type":"BreadcrumbList"}</script></html>`);
    if (path.startsWith('/does-not-exist')) return new Response('404', { status: 404 });
    if (path === '/gramatica/clase-inicial') return new Response('<html>Clase inicial: tu primer «hola» en español</html>');
    if (path === '/para-profesores' || path === '/aprender-espanol') return new Response(`<html><link rel="canonical" href="https://spanishcue.com${path}"/><nav class="audience-switch"></nav></html>`);
    return new Response('<html>SPANISHCUE</html>');
  };
}
test('valid 307 and 302 protection plus bounded invalid-token checks pass', async () => {
  assert.ok((await runSmoke('https://spanishcue.com', fixture())).length >= 9);
});
test('a protected (403) script chunk on the Google landing fails smoke', async () => {
  const normal = fixture({ '/lp/google-teachers': () => new Response('<html>SPANISHCUE<script type="module" src="/assets/GoogleTeachersLanding-abc.js"></script></html>') });
  await assert.rejects(() => runSmoke('https://spanishcue.com', (url, options) =>
    new URL(url).pathname === '/assets/GoogleTeachersLanding-abc.js' ? new Response('Forbidden', { status: 403 }) : normal(url, options)), /GoogleTeachersLanding-abc\.js: expected 200, got 403/);
  assert.ok((await runSmoke('https://spanishcue.com', normal)).some(r => r.path === '/assets/GoogleTeachersLanding-abc.js'));
});
test('the three reviewed Noche level URLs fail smoke if any deployed route breaks', async () => {
  for (const level of ['A1', 'B2', 'C1']) {
    const normal = fixture();
    await assert.rejects(() => runSmoke('https://spanishcue.com', (url, options) => {
      const parsed = new URL(url);
      return parsed.pathname === '/noche-abierta' && parsed.searchParams.get('level') === level
        ? new Response('Worker error', { status: 500 }) : normal(url, options);
    }));
  }
});
test('anonymous session status cannot report authentication or be cached', async () => {
  for(const response of [
    ()=>Response.json({authenticated:true},{headers:{'cache-control':'private, no-store'}}),
    ()=>Response.json({authenticated:false},{headers:{'cache-control':'public, max-age=3600'}}),
  ]){
    const normal=fixture();
    await assert.rejects(()=>runSmoke('https://spanishcue.com', (url,options)=>
      new URL(url).pathname === '/api/auth/session' && options.method === 'GET'
        ? response() : normal(url,options)));
  }
});
test('soft 404, leaked account, foreign redirect and verification 500 each fail', async () => {
  for (const [path, response] of [
    ['/does-not-exist-automated-smoke', () => new Response('home')],
    ['/cuenta', () => new Response('private account')],
    ['/cuenta', () => new Response(null, { status: 302, headers: { location: 'https://evil.test/ingresar' } })],
    ['/api/auth/verification-email', () => new Response('Worker error', { status: 500 })],
  ]) await assert.rejects(() => runSmoke('https://spanishcue.com', fixture({ [path]: response })));
});
test('billing smoke fails when Live Paddle checkout or its webhook is not ready', async () => {
  for (const [path, response] of [
    ['/api/billing/founder-status', () => Response.json({ mode: 'sandbox', paddleCheckoutAvailable: true, trialCheckoutAvailable: true, priceUsd: 19.9, trialPriceUsd: 2 })],
    ['/api/billing/founder-status', () => Response.json({ mode: 'live', paddleCheckoutAvailable: true, trialCheckoutAvailable: true, priceUsd: 19.9, trialPriceUsd: 2 })],
    ['/api/billing/paddle/webhook', () => new Response('billing unavailable', { status: 503 })],
    ['/api/billing/conversion', () => Response.json({}, { status: 200 })],
    ['/demo/noche-abierta', () => new Response('Worker error', { status: 500 })],
  ]) await assert.rejects(() => runSmoke('https://spanishcue.com', fixture({ [path]: response })));
});
test('staging (Sandbox, no Paddle) passes the billing smoke without Live checks', async () => {
  const staging = 'https://spanishcue-staging.agnremote.workers.dev';
  const normal = fixture();
  const results = await runSmoke(staging, (url, options) => {
    const path = new URL(url).pathname;
    if (path === '/api/billing/founder-status') return Response.json({ mode: 'sandbox', paddleCheckoutAvailable: false, trialCheckoutAvailable: false, priceUsd: 19.9, trialPriceUsd: 2 });
    if (path === '/api/billing/paddle/webhook') return new Response('billing unavailable', { status: 503 });
    if (path.startsWith('/api/billing/') && options.headers?.origin === staging) return Response.json({ error: 'invalid' }, { status: 400 });
    return normal(url, options);
  });
  assert.ok(!results.some(r => r.path === '/api/billing/paddle/webhook'));
});

test('an audience landing without its own canonical fails smoke', async () => {
  const broken = fixture({ '/aprender-espanol': () => new Response('<html><link rel="canonical" href="https://spanishcue.com/"/><nav class="audience-switch"></nav></html>') });
  await assert.rejects(runSmoke('https://spanishcue.com', broken), /aprender-espanol must carry its own canonical/);
});

test('production may not have the audience landings yet, but staging must', async () => {
  const notYet = fixture({ '/para-profesores': () => new Response('404', { status: 404 }), '/aprender-espanol': () => new Response('404', { status: 404 }) });
  await runSmoke('https://spanishcue.com', notYet);
  await assert.rejects(runSmoke('https://spanishcue-staging.agnremote.workers.dev', notYet), /para-profesores: expected 200, got 404/);
  const broken = fixture({ '/para-profesores': () => new Response('error', { status: 500 }) });
  await assert.rejects(runSmoke('https://spanishcue.com', broken), /para-profesores: expected 200,404, got 500/);
});

test('released PRO 3D worlds stay private while their teacher pages stay public', async () => {
  const results = await runSmoke('https://spanishcue.com', fixture());
  for (const path of ['/la-feria-de-villaluz', '/audio/escucha-3d/feria-a2-baile.mp3', ...Object.keys(resourcePages)]) assert.ok(results.some(r => r.path === path), path);
  for (const [path, response, message] of [
    ['/la-feria-de-villaluz', () => new Response('<html>world</html>'), /la-feria-de-villaluz: 200 without the public preview/],
    ['/hospital-san-casi-vivo', () => new Response(null, { status: 302, headers: { location: '/ingresar' } }), /wrong protection target/],
    ['/audio/escucha-3d/feria-a2-baile.mp3', () => new Response('mp3'), /feria-a2-baile\.mp3: expected 403, got 200/],
    ['/resources/spanish-conversation-activity-a2-la-feria-de-villaluz', () => new Response('<html><title>Spanish Conversation Activity A2: La feria de Villaluz | SPANISHCUE</title><h2>Inside the 3D world</h2>"BreadcrumbList"</html>'), /must carry its 3D title/],
    ['/resources/spanish-conversation-activity-a0-c2-hospital-san-casi-vivo', () => new Response('404', { status: 404 }), /expected 200, got 404/],
  ]) await assert.rejects(runSmoke('https://spanishcue.com', fixture({ [path]: response })), message, path);
});

test('a PRO class may answer its gated public preview (200, never cached, with the wall) instead of the redirect', async () => {
  const preview = (html = '<main data-vista-publica><section data-muro><a href="/acceso?returnTo=%2Ftablero-de-eso-si-hablo">Ya tengo cuenta</a></section></main>', headers = {}) =>
    () => new Response(html, { headers: { 'x-spanishcue-view': 'preview', 'cache-control': 'private, no-store', ...headers } });
  const results = await runSmoke('https://spanishcue.com', fixture({ '/tablero-de-eso-si-hablo': preview() }));
  assert.ok(results.some(r => r.path === '/tablero-de-eso-si-hablo' && r.status === 200));
  for (const [response, message] of [
    [() => new Response('<html>class body</html>'), /200 without the public preview/],
    [preview(undefined, { 'cache-control': 'public, max-age=3600' }), /preview must never be cached/],
    [preview('<main data-vista-publica>no wall</main>'), /preview without the wall/],
    [preview('<main><section data-muro><a href="/ingresar?returnTo=x">x</a></section></main>'), /wall must point to \/acceso/],
  ]) await assert.rejects(runSmoke('https://spanishcue.com', fixture({ '/tablero-de-eso-si-hablo': response })), message);
});

test('a retired /resources slug must 308 to the current lesson page (404 tolerated on production until released)', async () => {
  assert.ok((await runSmoke('https://spanishcue.com', fixture())).some(r => r.path === legacyResource && r.status === 308));
  const notYet = fixture({ [legacyResource]: () => new Response('404', { status: 404 }) });
  await runSmoke('https://spanishcue.com', notYet);
  await assert.rejects(runSmoke('https://spanishcue-staging.agnremote.workers.dev', notYet), /ser-estar-y-hay-describir-personas-y-lugares: expected 308, got 404/);
  const wrong = fixture({ [legacyResource]: () => new Response(null, { status: 308, headers: { location: '/resources' } }) });
  await assert.rejects(runSmoke('https://spanishcue.com', wrong), /wrong redirect target/);
});
test('a 503 on a GET right after the version switch is retried twice, a third one or a 500 is final', async () => {
  const normal = fixture();
  let calls = 0;
  const switching = (url, options) => new URL(url).pathname === '/' && ++calls <= 2 ? new Response('busy', { status: 503 }) : normal(url, options);
  assert.ok((await runSmoke('https://spanishcue.com', switching, { retryDelayMs: 0 })).some(r => r.path === '/'));
  assert.equal(calls, 4, 'two 503s, the successful third try, then the later / check');
  const down = (url, options) => new URL(url).pathname === '/' ? new Response('busy', { status: 503 }) : normal(url, options);
  await assert.rejects(runSmoke('https://spanishcue.com', down, { retryDelayMs: 0 }), /\/: expected 200, got 503/);
  let crashes = 0;
  const crash = (url, options) => new URL(url).pathname === '/' && ++crashes ? new Response('boom', { status: 500 }) : normal(url, options);
  await assert.rejects(runSmoke('https://spanishcue.com', crash, { retryDelayMs: 0 }), /\/: expected 200, got 500/);
  assert.equal(crashes, 1);
});
test('a dropped GET is retried once, and a network failure names the request it hit', async () => {
  const timeout = () => { throw new DOMException('The operation was aborted due to timeout', 'TimeoutError'); };
  const normal = fixture();
  let calls = 0;
  const blip = (url, options) => new URL(url).pathname === '/ingresar' && ++calls === 1 ? timeout() : normal(url, options);
  assert.ok((await runSmoke('https://spanishcue.com', blip, { retryDelayMs: 0 })).some(r => r.path === '/ingresar'));
  assert.equal(calls, 2);
  await assert.rejects(runSmoke('https://spanishcue.com', (url, options) => new URL(url).pathname === '/ingresar' ? timeout() : normal(url, options), { retryDelayMs: 0 }),
    /GET \/ingresar: TimeoutError: The operation was aborted due to timeout/);
  let posts = 0;
  await assert.rejects(runSmoke('https://spanishcue.com', (url, options) => options.method === 'POST' && new URL(url).pathname === '/api/auth/verification-email' ? (posts++, timeout()) : normal(url, options)),
    /POST \/api\/auth\/verification-email: TimeoutError/);
  assert.equal(posts, 1, 'a write is never retried');
  // A body that stalls is a network failure of that request too.
  const stalled = { status: 200, headers: new Headers(), arrayBuffer: timeout };
  await assert.rejects(runSmoke('https://spanishcue.com', (url, options) => new URL(url).pathname === '/ingresar' ? stalled : normal(url, options), { retryDelayMs: 0 }),
    /GET \/ingresar: TimeoutError/);
});

test('the Paddle webhook status is reported and never fails the smoke', async () => {
  const report = await runSmoke('https://spanishcue.com', fixture({ '/api/billing/paddle/webhook-status': () => Response.json({ destination: 'found', active: true, missingEvents: [] }) }));
  assert.deepEqual(report.find(r => r.path === '/api/billing/paddle/webhook-status').paddleWebhook, { destination: 'found', active: true, missingEvents: [] });
  const broken = await runSmoke('https://spanishcue.com', fixture({ '/api/billing/paddle/webhook-status': () => new Response('boom', { status: 500 }) }));
  assert.equal(broken.find(r => r.path === '/api/billing/paddle/webhook-status').status, 500);
});

test('the Bosque PRO world stays private and its teacher page public (W47 item 4b)', async () => {
  const results = await runSmoke('https://spanishcue.com', fixture());
  for (const path of ['/bosque-de-los-hongos-gigantes', '/resources/spanish-conversation-activity-a0-c2-el-bosque-de-los-hongos-gigantes']) assert.ok(results.some(r => r.path === path), path);
  await assert.rejects(runSmoke('https://spanishcue.com', fixture({ '/bosque-de-los-hongos-gigantes': () => new Response('<html>world</html>') })), /bosque-de-los-hongos-gigantes: 200 without the public preview/);
  await assert.rejects(runSmoke('https://spanishcue.com', fixture({ '/resources/spanish-conversation-activity-a0-c2-el-bosque-de-los-hongos-gigantes': () => new Response('<html><title>Bosque</title></html>') })), /must carry its 3D title/);
});

test('the expected retired-level target follows the consolidation map of this checkout', () => {
  assert.equal(consolidatedPath('/material-ele/gramatica/comparativos-y-superlativos'), '/material-ele/comparativos-y-superlativos');
  assert.equal(consolidatedPath('/x', '  ["/x", "/y"],\n'), '/y');
  assert.equal(consolidatedPath('/x', '  ["/x/a1", "/y"],\n'), '/x');
});

test('retired /material-ele level pages must 308 to their topic page (#357)', async () => {
  const results = await runSmoke('https://spanishcue.com', fixture());
  for (const path of Object.keys(retiredLevels)) assert.ok(results.some(r => r.path === path && r.status === 308), path);
  const [first, topic] = Object.entries(retiredLevels)[0];
  await assert.rejects(runSmoke('https://spanishcue.com', fixture({ [first]: () => new Response('404', { status: 404 }) })), /comparativos-y-superlativos\/c1: expected 308, got 404/);
  await assert.rejects(runSmoke('https://spanishcue.com', fixture({ [first]: () => new Response(null, { status: 308, headers: { location: '/material-ele' } }) })), /wrong redirect target/);
  await assert.rejects(runSmoke('https://spanishcue.com', fixture({ [first]: () => new Response(null, { status: 308, headers: { location: 'https://example.com' + topic } }) })), /foreign redirect/);
  // SEO plan R1/R3: the 308 lands on the consolidated topic in one hop. Production may still serve the old
  // grammar-index target until the consolidation is released; staging must already serve the final URL.
  const previous = { [first]: () => new Response(null, { status: 308, headers: { location: '/material-ele/gramatica/comparativos-y-superlativos' } }) };
  const production = await runSmoke('https://spanishcue.com', fixture(previous));
  assert.ok(production.some(r => r.path === first && r.status === 308));
  await assert.rejects(runSmoke('https://spanishcue-staging.agnremote.workers.dev', fixture(previous)), /wrong redirect target \/material-ele\/gramatica\/comparativos-y-superlativos/);
});
