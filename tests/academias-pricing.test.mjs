import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../app/academias/page.tsx', import.meta.url), 'utf8');

test('Plan Centro (Ale, 2026-12-08) is the only academy price, from site-facts', () => {
  assert.match(page, /Plan Centro · hasta \$\{CENTRO_TEACHERS\} profesores`, PRICE_LABELS\.es\.centro/);
  assert.match(page, /Plan Centro: \$\{PRICE_LABELS\.es\.centro\}/);
  assert.doesNotMatch(page, /US\$79|US\$149|US\$790|1\.490/);
  assert.match(page, /\{es && <section className="academy-section academy-wrap" id="precios"/);
  assert.doesNotMatch(page, /No hay una tarifa institucional pública/);
});
