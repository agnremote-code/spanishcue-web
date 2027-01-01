import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

import { availableLevels, groupLessonsByLevel } from '../app/library-filters.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicLevels = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
// Indonesia (24) left this list in 2026-10-21: its 3D world has a genuinely authored A0.
const movedLessonIds = [16, 19, 26, 27, 38, 201];
const lessons = JSON.parse(execFileSync(process.execPath, [
  '--import', 'tsx', '--input-type=module', '--eval',
  "import { lessons } from './app/lesson-catalog.ts'; console.log(JSON.stringify(lessons));",
], { cwd: root, encoding: 'utf8' }));

test('all former A0 lessons are A1 without A0 metadata', () => {
  assert.equal(lessons.length, 409);
  for (const id of movedLessonIds) {
    const lesson = lessons.find((candidate) => candidate.id === id);
    assert.ok(lesson, `missing lesson ${id}`);
    assert.equal(lesson.level, 'A1', `lesson ${id} must be A1`);
    assert.ok(!lesson.levels?.includes('A0'), `lesson ${id} still includes A0`);
    assert.doesNotMatch(lesson.displayLevel ?? '', /\bA0\b/);
  }
  for (const lesson of lessons) {
    assert.ok(publicLevels.includes(lesson.level), `lesson ${lesson.id} has level ${lesson.level}`);
    assert.equal(Boolean(lesson.levels?.includes('A0')), [24,25,29,30,32,33,36,210,223,226,227,228,229,236,237,238,240,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,259,260,261,264,263,286,287,288,289,290,291,292,293,294,295,296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622].includes(lesson.id), `lesson ${lesson.id}: A0 only when authored`);
  }
});

test('A0 appears in filters only for the explicitly authored lessons', () => {
  assert.deepEqual(availableLevels(lessons), publicLevels);
  assert.deepEqual(groupLessonsByLevel(lessons).map(({ level }) => level), publicLevels);
  assert.equal(lessons.filter(l=>l.levels?.includes('A0')).length,78);
});

test('A1 has the merged total and pedagogical route order', () => {
  const a1Lessons = lessons.filter((lesson) => lesson.level === 'A1' || lesson.levels?.includes('A1'));
  assert.equal(a1Lessons.length, 158);
  assert.ok(a1Lessons.some(lesson => lesson.id === 32), 'Reino Unido offers an A1 route');
  const idsFor = (category) => lessons.filter((lesson) => lesson.category === category)
    .sort((a, b) => a.routeSequence - b.routeSequence).map((lesson) => lesson.id);
  assert.deepEqual(idsFor('Conversación').slice(0, 4), [27, 24, 26, 19]);
  assert.deepEqual(idsFor('Fonética'), [201, 202, 38, 224, 225, 262]);
  assert.deepEqual(idsFor('Vocabulario'), [16, 204, 108]);
  for (const category of ['Gramática', 'Conversación', 'Escucha', 'Fonética', 'Vocabulario']) {
    const route = lessons.filter((lesson) => lesson.category === category)
      .sort((a, b) => a.routeSequence - b.routeSequence).map((lesson) => lesson.routeSequence);
    assert.deepEqual(route, Array.from({ length: route.length }, (_, index) => index + 1), `${category} route has gaps`);
  }
});

test('legacy surfaces keep A0 absent outside the shared selector and explicitly authored lessons', async () => {
  const entries = await readdir(join(root, 'app'), { recursive: true, withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile() && ['.ts', '.tsx', '.mjs', '.css'].includes(extname(entry.name)))
    .map((entry) => join(entry.parentPath, entry.name));
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    const relative=file.slice(root.length+1);
    const authored=relative.includes('/mundo/')||relative.startsWith('app/estados-unidos-a2-b1/')||relative.startsWith('app/mundo-3d/')||relative.startsWith('app/the-sound-map/')||relative.startsWith('app/escucha-3d/')||relative.startsWith('app/el-reino-de-la-rosa-dormida/')||relative.startsWith('app/hospital-san-casi-vivo/')||relative.startsWith('app/madrid-infectada/')||relative.startsWith('app/mas-alla/')||relative.startsWith('app/vuelo-cancelado/')||relative.startsWith('app/el-consorcio/')||relative.startsWith('app/el-tren-de-las-2340/')||relative.startsWith('app/la-boda/')||relative.startsWith('app/el-mundo-en-blanco/')||relative.startsWith('app/hr-crisis/')||relative.startsWith('app/la-casa-del-reality/')||relative.startsWith('app/ultimo-crucero/')||relative.startsWith('app/objetos-perdidos/')||relative.startsWith('app/lluvia-de-estrellas/')||relative.startsWith('app/estudio-de-tatuajes/')||relative.startsWith('app/la-vendimia/')||relative.startsWith('app/navidad-calle-de-la-estrella/')||relative.startsWith('app/nochevieja-cuenta-atras-2027/')||relative.startsWith('app/gimnasio-la-estacion/')||relative.startsWith('app/refugio-de-montana/')||relative.startsWith('app/noche-de-los-museos/')||relative.startsWith('app/primer-dia-de-rebajas/')||relative.startsWith('app/sabado-en-el-mercado/')||relative.startsWith('app/habla-ya-restaurante/')||relative.startsWith('app/habla-ya-ciudad/')||relative.startsWith('app/si-pudiera-volver-atras/')||relative.startsWith('app/cambiar-de-vida/')||relative.startsWith('app/lo-que-el-dinero-no-compra/')||relative.startsWith('app/lo-que-nadie-te-ensena/')||relative.startsWith('app/nadie-es-perfecto/')||relative.startsWith('app/lo-que-nos-da-miedo/')||relative.startsWith('app/cuestion-de-suerte/')||relative.startsWith('app/pequenos-placeres/')||relative.startsWith('app/con-el-tiempo/')||relative.startsWith('app/altibajos/')||relative.startsWith('app/gente-que-deja-huella/')||relative.startsWith('app/volver-a-casa/')||relative.startsWith('app/encrucijadas/')||relative.startsWith('app/lo-que-guardamos/')||relative.startsWith('app/un-ano-mas/')||relative.startsWith('app/dar-en-el-blanco/')||relative.startsWith('app/como-pez-en-el-agua/')||relative.startsWith('app/lo-que-sembramos/')||relative.startsWith('app/pagina-en-blanco/')||relative.startsWith('app/vivir-en-la-ciudad/')||relative.startsWith('app/habla-ya-presentarte/')||relative.startsWith('app/clasicas-ui/habla-ya/')||relative.startsWith('app/clasicas-ui/chunks/')||relative.startsWith('app/chunks-a0-')||relative.startsWith('app/conversacion-clasica/')||relative.startsWith('app/clasicas-ui/escenas/')||relative.startsWith('app/speed-dating-de-personajes/')||relative.startsWith('app/el-restaurante-imposible/')||relative.startsWith('app/el-dia-que-todo-salio-mal/')||relative.startsWith('app/tradiciones-que-nadie-entiende/')||relative.startsWith('app/mi-yo-de-2035/')||relative.startsWith('app/el-consultorio-sentimental/')||relative.startsWith('app/resenas-de-una-estrella/')||relative.startsWith('app/el-billete-ganador/')||relative.startsWith('app/un-dia-sin-pantallas/')||relative.startsWith('app/el-tribunal-de-las-cosas-pequenas/')||relative.startsWith('app/mi-mascota-manda/')||relative.startsWith('app/dormir-es-un-lujo/')||relative.startsWith('app/entrenador-personal/')||relative.startsWith('app/advanced-conversation/')||relative.startsWith('app/life-roulette/')||relative.startsWith('app/marketing-de-casinos/')||relative.startsWith('app/bosque-de-los-hongos-gigantes/')||relative.startsWith('app/noche-abierta/')||relative.startsWith('app/conversacion-general/')||relative.startsWith('app/charlas-3d/')||relative.startsWith('app/country-atlas/')||relative.startsWith('app/balance-2026/')||['app/grammar-classroom/catalog.ts','app/grammar-classroom/live/LiveClassroom.tsx','app/grammar-classroom/live/lessons/g239.ts','app/argentina/layout.tsx','app/suecia/layout.tsx','app/espana/layout.tsx','app/Library.tsx','app/library-filters.mjs','app/conversation-families/types.ts','app/lesson-catalog.ts','app/grammar-classroom/curriculum.ts','app/datos/catalogo.ts','app/datos/catalogo-spanishcue-en-cifras/page.tsx'].includes(relative);
    if(!authored) assert.doesNotMatch(source, /\bA0\b/, `${file} exposes unauthored A0`);
    assert.doesNotMatch(source, /(?:a0-entry|level-a0|accent-a0)/, `${file} retains A0 styling`);
  }
});
