import assert from 'node:assert/strict';
import {beforeGrammarBytes,beforeGrammarLessons,grammarSharedFiles} from './grammar-preservation.mjs';
import {readFileSync} from 'node:fs';
import {withOldClassicImage, withoutClassicCoverBytes} from './classic-covers.mjs';

// Course classes (ids above 300, written from 2026-10-20) as listed in the grammar catalog additions.
const courseLessons=[...readFileSync(new URL('../../app/grammar-classroom/catalog.ts',import.meta.url),'utf8').matchAll(/^  \[([3-5]\d\d), '[^']*', '[^']*', '([^']*)'/gm)].map(([,id,slug])=>({id:Number(id),path:`/gramatica/${slug}`,files:/^$/,edits:{}}));

// New lessons approved after the Batch 1 / Wave 1–3 snapshots were taken.
// Historical hashes stay authoritative: before comparing, remove exactly the
// shared-file lines each addition needs and nothing else. Every edit must be
// found exactly once, so drift or a second copy still fails the old hashes.
// The additions' own behaviour is covered by their tests (tests/noche-abierta.test.mjs).
const additions = [
  ...courseLessons,
  {
    // 2027-01-01: Página en blanco (ID 622, A0–C2), daily new classic on the escenas engine (formato calendario), 42 different life topics, question banks like IDs 246–255.
    id:622,path:'/pagina-en-blanco',files:/^(?:app\/pagina-en-blanco\/|public\/conversation-classics\/pagina-en-blanco\.webp$|scripts\/covers\/art\/pagina-en-blanco\.webp$|public\/conversation-previews\/622\.mp4$|docs\/audits\/pagina-en-blanco-english-additions-20270101\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:622,')&&line.includes('path:"/pagina-en-blanco"')?[i]:[]);
        assert.equal(at.length,1,'one pagina-en-blanco catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',615,616,617,618,619,620,621,622],',',615,616,617,618,619,620,621],']],
      'app/conversation-preview-videos.ts':[[',619,620,621,622]);',',619,620,621]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/pagina-en-blanco-english-additions-20270101.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 409);','assert.equal(lessons.length, 408);'],['615,616,617,618,619,620,621,622].includes(lesson.id)','615,616,617,618,619,620,621].includes(lesson.id)'],["l.levels?.includes('A0')).length,78);","l.levels?.includes('A0')).length,77);"],['assert.equal(a1Lessons.length, 158);','assert.equal(a1Lessons.length, 157);'],["relative.startsWith('app/pagina-en-blanco/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/402(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/401(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-31: Lo que sembramos (ID 621, A0–C2), daily new classic on the escenas engine (formato huerto), 42 different life topics, question banks like IDs 246–255.
    id:621,path:'/lo-que-sembramos',files:/^(?:app\/lo-que-sembramos\/|public\/conversation-classics\/lo-que-sembramos\.webp$|scripts\/covers\/art\/lo-que-sembramos\.webp$|public\/conversation-previews\/621\.mp4$|docs\/audits\/lo-que-sembramos-english-additions-20261231\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:621,')&&line.includes('path:"/lo-que-sembramos"')?[i]:[]);
        assert.equal(at.length,1,'one lo-que-sembramos catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',615,616,617,618,619,620,621],',',615,616,617,618,619,620],']],
      'app/conversation-preview-videos.ts':[[',619,620,621]);',',619,620]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/lo-que-sembramos-english-additions-20261231.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 408);','assert.equal(lessons.length, 407);'],['615,616,617,618,619,620,621].includes(lesson.id)','615,616,617,618,619,620].includes(lesson.id)'],["l.levels?.includes('A0')).length,77);","l.levels?.includes('A0')).length,76);"],['assert.equal(a1Lessons.length, 157);','assert.equal(a1Lessons.length, 156);'],["relative.startsWith('app/lo-que-sembramos/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/401(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/400(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-30: Como pez en el agua (ID 620, A0–C2), daily new classic on the escenas engine (formato pecera), 42 different life topics, question banks like IDs 246–255.
    id:620,path:'/como-pez-en-el-agua',files:/^(?:app\/como-pez-en-el-agua\/|public\/conversation-classics\/como-pez-en-el-agua\.webp$|scripts\/covers\/art\/como-pez-en-el-agua\.webp$|public\/conversation-previews\/620\.mp4$|docs\/audits\/como-pez-en-el-agua-english-additions-20261230\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:620,')&&line.includes('path:"/como-pez-en-el-agua"')?[i]:[]);
        assert.equal(at.length,1,'one como-pez-en-el-agua catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',615,616,617,618,619,620],',',615,616,617,618,619],']],
      'app/conversation-preview-videos.ts':[[',616,617,618,619,620]);',',616,617,618,619]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/como-pez-en-el-agua-english-additions-20261230.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 407);','assert.equal(lessons.length, 406);'],['615,616,617,618,619,620].includes(lesson.id)','615,616,617,618,619].includes(lesson.id)'],["l.levels?.includes('A0')).length,76);","l.levels?.includes('A0')).length,75);"],['assert.equal(a1Lessons.length, 156);','assert.equal(a1Lessons.length, 155);'],["relative.startsWith('app/como-pez-en-el-agua/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/400(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/399(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-29: Dar en el blanco (ID 619, A0–C2), daily new classic on the escenas engine (formato diana de dardos), 42 different life topics, question banks like IDs 246–255.
    id:619,path:'/dar-en-el-blanco',files:/^(?:app\/dar-en-el-blanco\/|public\/conversation-classics\/dar-en-el-blanco\.webp$|scripts\/covers\/art\/dar-en-el-blanco\.webp$|public\/conversation-previews\/619\.mp4$|docs\/audits\/dar-en-el-blanco-english-additions-20261229\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:619,')&&line.includes('path:"/dar-en-el-blanco"')?[i]:[]);
        assert.equal(at.length,1,'one dar-en-el-blanco catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619],',',600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618],']],
      'app/conversation-preview-videos.ts':[[',616,617,618,619]);',',616,617,618]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/dar-en-el-blanco-english-additions-20261229.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 406);','assert.equal(lessons.length, 405);'],['615,616,617,618,619].includes(lesson.id)','615,616,617,618].includes(lesson.id)'],["l.levels?.includes('A0')).length,75);","l.levels?.includes('A0')).length,74);"],['assert.equal(a1Lessons.length, 155);','assert.equal(a1Lessons.length, 154);'],["relative.startsWith('app/dar-en-el-blanco/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/399(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/398(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-28: Primer día de rebajas (ID 618, A0–C2), a PRO 3D morning in a 1924 department store on the first day of the January sales, where the student helps at the customer-service desk, wired like Sábado en el mercado.
    id:618,path:'/primer-dia-de-rebajas',files:/^(?:app\/primer-dia-de-rebajas\/|app\/escucha-3d\/content\/rebajas\/|public\/primer-dia-de-rebajas\/|public\/audio\/escucha-3d\/rebajas-|tests\/primer-dia-de-rebajas\.test\.mjs$|scripts\/check-primer-dia-de-rebajas\.mjs$|scripts\/covers\/art\/primer-dia-de-rebajas\.webp$|public\/conversation-previews\/618\.mp4$|docs\/audits\/primer-dia-de-rebajas-english-additions-20261228\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:618,')&&line.includes('path:"/primer-dia-de-rebajas"')?[i]:[]);
        assert.equal(at.length,1,'one primer-dia-de-rebajas catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618],',',600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618]);',',602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/primer-dia-de-rebajas-english-additions-20261228.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/primer-dia-de-rebajas.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 405);','assert.equal(lessons.length, 404);'],['615,616,617,618].includes(lesson.id)','615,616,617].includes(lesson.id)'],["l.levels?.includes('A0')).length,74);","l.levels?.includes('A0')).length,73);"],['assert.equal(a1Lessons.length, 154);','assert.equal(a1Lessons.length, 153);'],["relative.startsWith('app/primer-dia-de-rebajas/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/398(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/397(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-26: Un año más (ID 617, A0–C2), daily new classic on the escenas engine (formato tarta con velas), 42 different life topics, question banks like IDs 246–255.
    id:617,path:'/un-ano-mas',files:/^(?:app\/un-ano-mas\/|public\/conversation-classics\/un-ano-mas\.webp$|scripts\/covers\/art\/un-ano-mas\.webp$|public\/conversation-previews\/617\.mp4$|docs\/audits\/un-ano-mas-english-additions-20261226\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:617,')&&line.includes('path:"/un-ano-mas"')?[i]:[]);
        assert.equal(at.length,1,'one un-ano-mas catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617],',',600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617]);',',602,603,604,605,606,607,608,609,610,611,612,613,614,615,616]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/un-ano-mas-english-additions-20261226.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 404);','assert.equal(lessons.length, 403);'],['613,614,615,616,617].includes(lesson.id)','613,614,615,616].includes(lesson.id)'],["l.levels?.includes('A0')).length,73);","l.levels?.includes('A0')).length,72);"],['assert.equal(a1Lessons.length, 153);','assert.equal(a1Lessons.length, 152);'],["relative.startsWith('app/un-ano-mas/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/397(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/396(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-25: Lo que guardamos (ID 616, A0–C2), daily new classic on the escenas engine (formato cápsula del tiempo), 42 different life topics, question banks like IDs 246–255.
    id:616,path:'/lo-que-guardamos',files:/^(?:app\/lo-que-guardamos\/|public\/conversation-classics\/lo-que-guardamos\.webp$|scripts\/covers\/art\/lo-que-guardamos\.webp$|public\/conversation-previews\/616\.mp4$|docs\/audits\/lo-que-guardamos-english-additions-20261225\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:616,')&&line.includes('path:"/lo-que-guardamos"')?[i]:[]);
        assert.equal(at.length,1,'one lo-que-guardamos catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616],',',600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607,608,609,610,611,612,613,614,615,616]);',',602,603,604,605,606,607,608,609,610,611,612,613,614,615]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/lo-que-guardamos-english-additions-20261225.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 403);','assert.equal(lessons.length, 402);'],['613,614,615,616].includes(lesson.id)','613,614,615].includes(lesson.id)'],["l.levels?.includes('A0')).length,72);","l.levels?.includes('A0')).length,71);"],['assert.equal(a1Lessons.length, 152);','assert.equal(a1Lessons.length, 151);'],["relative.startsWith('app/lo-que-guardamos/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/396(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/395(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-24: Encrucijadas (ID 615, A0–C2), daily new classic on the escenas engine (formato cruce de caminos), 42 different life topics, question banks like IDs 246–255.
    id:615,path:'/encrucijadas',files:/^(?:app\/encrucijadas\/|public\/conversation-classics\/encrucijadas\.webp$|scripts\/covers\/art\/encrucijadas\.webp$|public\/conversation-previews\/615\.mp4$|docs\/audits\/encrucijadas-english-additions-20261224\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:615,')&&line.includes('path:"/encrucijadas"')?[i]:[]);
        assert.equal(at.length,1,'one encrucijadas catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615],',',600,601,602,603,604,605,606,607,608,609,610,611,612,613,614],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607,608,609,610,611,612,613,614,615]);',',602,603,604,605,606,607,608,609,610,611,612,613,614]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/encrucijadas-english-additions-20261224.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 402);','assert.equal(lessons.length, 401);'],['610,611,612,613,614,615].includes(lesson.id)','610,611,612,613,614].includes(lesson.id)'],["l.levels?.includes('A0')).length,71);","l.levels?.includes('A0')).length,70);"],['assert.equal(a1Lessons.length, 151);','assert.equal(a1Lessons.length, 150);'],["relative.startsWith('app/encrucijadas/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/395(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/394(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-23: Volver a casa (ID 614, A0–C2), daily new classic on the escenas engine (formato GPS), 42 different life topics, question banks like IDs 246–255.
    id:614,path:'/volver-a-casa',files:/^(?:app\/volver-a-casa\/|public\/conversation-classics\/volver-a-casa\.webp$|scripts\/covers\/art\/volver-a-casa\.webp$|public\/conversation-previews\/614\.mp4$|docs\/audits\/volver-a-casa-english-additions-20261223\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:614,')&&line.includes('path:"/volver-a-casa"')?[i]:[]);
        assert.equal(at.length,1,'one volver-a-casa catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608,609,610,611,612,613,614],',',600,601,602,603,604,605,606,607,608,609,610,611,612,613],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607,608,609,610,611,612,613,614]);',',602,603,604,605,606,607,608,609,610,611,612,613]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/volver-a-casa-english-additions-20261223.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 401);','assert.equal(lessons.length, 400);'],['610,611,612,613,614].includes(lesson.id)','610,611,612,613].includes(lesson.id)'],["l.levels?.includes('A0')).length,70);","l.levels?.includes('A0')).length,69);"],['assert.equal(a1Lessons.length, 150);','assert.equal(a1Lessons.length, 149);'],["relative.startsWith('app/volver-a-casa/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/394(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/393(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-22: Gente que deja huella (ID 613, A0–C2), daily new classic on the escenas engine (formato pasaporte), 42 different life topics, question banks like IDs 246–255.
    id:613,path:'/gente-que-deja-huella',files:/^(?:app\/gente-que-deja-huella\/|public\/conversation-classics\/gente-que-deja-huella\.webp$|scripts\/covers\/art\/gente-que-deja-huella\.webp$|public\/conversation-previews\/613\.mp4$|docs\/audits\/gente-que-deja-huella-english-additions-20261222\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:613,')&&line.includes('path:"/gente-que-deja-huella"')?[i]:[]);
        assert.equal(at.length,1,'one gente-que-deja-huella catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608,609,610,611,612,613],',',600,601,602,603,604,605,606,607,608,609,610,611,612],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607,608,609,610,611,612,613]);',',602,603,604,605,606,607,608,609,610,611,612]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/gente-que-deja-huella-english-additions-20261222.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 400);','assert.equal(lessons.length, 399);'],['296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608,609,610,611,612,613].includes(lesson.id)','296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608,609,610,611,612].includes(lesson.id)'],["l.levels?.includes('A0')).length,69);","l.levels?.includes('A0')).length,68);"],['assert.equal(a1Lessons.length, 149);','assert.equal(a1Lessons.length, 148);'],["relative.startsWith('app/gente-que-deja-huella/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/393(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/392(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-21: Sábado en el mercado (ID 612, A0–C2), a PRO 3D Saturday morning in a 120-year-old covered food market, where the student helps at the information desk, wired like La Noche de los Museos.
    id:612,path:'/sabado-en-el-mercado',files:/^(?:app\/sabado-en-el-mercado\/|app\/escucha-3d\/content\/mercado\/|public\/sabado-en-el-mercado\/|public\/audio\/escucha-3d\/mercado-|tests\/sabado-en-el-mercado\.test\.mjs$|scripts\/check-sabado-en-el-mercado\.mjs$|scripts\/covers\/art\/sabado-en-el-mercado\.webp$|public\/conversation-previews\/612\.mp4$|docs\/audits\/sabado-en-el-mercado-english-additions-20261221\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:612,')&&line.includes('path:"/sabado-en-el-mercado"')?[i]:[]);
        assert.equal(at.length,1,'one sabado-en-el-mercado catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608,609,610,611,612],',',600,601,602,603,604,605,606,607,608,609,610,611],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607,608,609,610,611,612]);',',602,603,604,605,606,607,608,609,610,611]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/sabado-en-el-mercado-english-additions-20261221.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/sabado-en-el-mercado.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 399);','assert.equal(lessons.length, 398);'],['296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608,609,610,611,612].includes(lesson.id)','296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608,609,610,611].includes(lesson.id)'],["l.levels?.includes('A0')).length,68);","l.levels?.includes('A0')).length,67);"],['assert.equal(a1Lessons.length, 148);','assert.equal(a1Lessons.length, 147);'],["relative.startsWith('app/sabado-en-el-mercado/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/392(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/391(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-21: Altibajos (ID 611, A0–C2), daily new classic on the escenas engine (formato ascensor), 42 different life topics, question banks like IDs 246–255.
    id:611,path:'/altibajos',files:/^(?:app\/altibajos\/|public\/conversation-classics\/altibajos\.webp$|scripts\/covers\/art\/altibajos\.webp$|public\/conversation-previews\/611\.mp4$|docs\/audits\/altibajos-english-additions-20261221\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:611,')&&line.includes('path:"/altibajos"')?[i]:[]);
        assert.equal(at.length,1,'one altibajos catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608,609,610,611],',',600,601,602,603,604,605,606,607,608,609,610],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607,608,609,610,611]);',',602,603,604,605,606,607,608,609,610]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/altibajos-english-additions-20261221.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 398);','assert.equal(lessons.length, 397);'],['296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608,609,610,611].includes(lesson.id)','296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608,609,610].includes(lesson.id)'],["l.levels?.includes('A0')).length,67);","l.levels?.includes('A0')).length,66);"],['assert.equal(a1Lessons.length, 147);','assert.equal(a1Lessons.length, 146);'],["relative.startsWith('app/altibajos/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/391(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/390(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-19: Con el tiempo (ID 610, A0–C2), daily new classic on the escenas engine (formato globos), 42 different life topics, question banks like IDs 246–255.
    id:610,path:'/con-el-tiempo',files:/^(?:app\/con-el-tiempo\/|public\/conversation-classics\/con-el-tiempo\.webp$|scripts\/covers\/art\/con-el-tiempo\.webp$|public\/conversation-previews\/610\.mp4$|docs\/audits\/con-el-tiempo-english-additions-20261219\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:610,')&&line.includes('path:"/con-el-tiempo"')?[i]:[]);
        assert.equal(at.length,1,'one con-el-tiempo catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608,609,610],',',600,601,602,603,604,605,606,607,608,609],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607,608,609,610]);',',602,603,604,605,606,607,608,609]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/con-el-tiempo-english-additions-20261219.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 397);','assert.equal(lessons.length, 396);'],['296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608,609,610].includes(lesson.id)','296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608,609].includes(lesson.id)'],["l.levels?.includes('A0')).length,66);","l.levels?.includes('A0')).length,65);"],['assert.equal(a1Lessons.length, 146);','assert.equal(a1Lessons.length, 145);'],["relative.startsWith('app/con-el-tiempo/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/390(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/389(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-18: Pequeños placeres (ID 609, A0–C2), daily new classic on the escenas engine (formato máquina de chicles), 42 different life topics, question banks like IDs 246–255.
    id:609,path:'/pequenos-placeres',files:/^(?:app\/pequenos-placeres\/|public\/conversation-classics\/pequenos-placeres\.webp$|scripts\/covers\/art\/pequenos-placeres\.webp$|public\/conversation-previews\/609\.mp4$|docs\/audits\/pequenos-placeres-english-additions-20261218\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:609,')&&line.includes('path:"/pequenos-placeres"')?[i]:[]);
        assert.equal(at.length,1,'one pequenos-placeres catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608,609],',',600,601,602,603,604,605,606,607,608],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607,608,609]);',',602,603,604,605,606,607,608]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/pequenos-placeres-english-additions-20261218.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 396);','assert.equal(lessons.length, 395);'],['296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608,609].includes(lesson.id)','296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608].includes(lesson.id)'],["l.levels?.includes('A0')).length,65);","l.levels?.includes('A0')).length,64);"],['assert.equal(a1Lessons.length, 145);','assert.equal(a1Lessons.length, 144);'],["relative.startsWith('app/pequenos-placeres/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/389(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/388(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-17: Cuestión de suerte (ID 608, A0–C2), daily new classic on the escenas engine (formato galleta de la fortuna), 42 different life topics, question banks like IDs 246–255.
    id:608,path:'/cuestion-de-suerte',files:/^(?:app\/cuestion-de-suerte\/|public\/conversation-classics\/cuestion-de-suerte\.webp$|scripts\/covers\/art\/cuestion-de-suerte\.webp$|public\/conversation-previews\/608\.mp4$|docs\/audits\/cuestion-de-suerte-english-additions-20261217\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:608,')&&line.includes('path:"/cuestion-de-suerte"')?[i]:[]);
        assert.equal(at.length,1,'one cuestion-de-suerte catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607,608],',',600,601,602,603,604,605,606,607],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607,608]);',',602,603,604,605,606,607]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/cuestion-de-suerte-english-additions-20261217.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 395);','assert.equal(lessons.length, 394);'],['296,297,301,302,216,11,17,600,601,602,603,604,605,606,607,608].includes(lesson.id)','296,297,301,302,216,11,17,600,601,602,603,604,605,606,607].includes(lesson.id)'],["l.levels?.includes('A0')).length,64);","l.levels?.includes('A0')).length,63);"],['assert.equal(a1Lessons.length, 144);','assert.equal(a1Lessons.length, 143);'],["relative.startsWith('app/cuestion-de-suerte/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/388(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/387(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-15: Lo que nos da miedo (ID 607, A0–C2), daily new classic on the escenas engine (formato ruleta), 42 different life topics, question banks like IDs 246–255.
    id:607,path:'/lo-que-nos-da-miedo',files:/^(?:app\/lo-que-nos-da-miedo\/|public\/conversation-classics\/lo-que-nos-da-miedo\.webp$|scripts\/covers\/art\/lo-que-nos-da-miedo\.webp$|public\/conversation-previews\/607\.mp4$|docs\/audits\/lo-que-nos-da-miedo-english-additions-20261215\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:607,')&&line.includes('path:"/lo-que-nos-da-miedo"')?[i]:[]);
        assert.equal(at.length,1,'one lo-que-nos-da-miedo catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606,607],',',600,601,602,603,604,605,606],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606,607]);',',602,603,604,605,606]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/lo-que-nos-da-miedo-english-additions-20261215.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 394);','assert.equal(lessons.length, 393);'],['296,297,301,302,216,11,17,600,601,602,603,604,605,606,607].includes(lesson.id)','296,297,301,302,216,11,17,600,601,602,603,604,605,606].includes(lesson.id)'],["l.levels?.includes('A0')).length,63);","l.levels?.includes('A0')).length,62);"],['assert.equal(a1Lessons.length, 143);','assert.equal(a1Lessons.length, 142);'],["relative.startsWith('app/lo-que-nos-da-miedo/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/387(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/386(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-14: La Noche de los Museos (ID 606, A0–C2), a PRO 3D night in a great city museum open free until three, where the student is the night guide, wired like Refugio de montaña.
    id:606,path:'/noche-de-los-museos',files:/^(?:app\/noche-de-los-museos\/|app\/escucha-3d\/content\/museos\/|public\/noche-de-los-museos\/|public\/audio\/escucha-3d\/museos-|tests\/noche-de-los-museos\.test\.mjs$|scripts\/check-noche-de-los-museos\.mjs$|scripts\/covers\/art\/noche-de-los-museos\.webp$|public\/conversation-previews\/606\.mp4$|docs\/audits\/noche-de-los-museos-english-additions-20261214\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:606,')&&line.includes('path:"/noche-de-los-museos"')?[i]:[]);
        assert.equal(at.length,1,'one noche-de-los-museos catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605,606],',',600,601,602,603,604,605],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605,606]);',',602,603,604,605]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/noche-de-los-museos-english-additions-20261214.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/noche-de-los-museos.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 393);','assert.equal(lessons.length, 392);'],['296,297,301,302,216,11,17,600,601,602,603,604,605,606].includes(lesson.id)','296,297,301,302,216,11,17,600,601,602,603,604,605].includes(lesson.id)'],["l.levels?.includes('A0')).length,62);","l.levels?.includes('A0')).length,61);"],['assert.equal(a1Lessons.length, 142);','assert.equal(a1Lessons.length, 141);'],["relative.startsWith('app/noche-de-los-museos/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/386(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/385(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-14: Nadie es perfecto (ID 605, A0–C2), daily new classic on the escenas engine (formato cartas), 42 different life topics, question banks like IDs 246–255.
    id:605,path:'/nadie-es-perfecto',files:/^(?:app\/nadie-es-perfecto\/|public\/conversation-classics\/nadie-es-perfecto\.webp$|scripts\/covers\/art\/nadie-es-perfecto\.webp$|public\/conversation-previews\/605\.mp4$|docs\/audits\/nadie-es-perfecto-english-additions-20261214\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:605,')&&line.includes('path:"/nadie-es-perfecto"')?[i]:[]);
        assert.equal(at.length,1,'one nadie-es-perfecto catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604,605],',',600,601,602,603,604],']],
      'app/conversation-preview-videos.ts':[[',602,603,604,605]);',',602,603,604]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/nadie-es-perfecto-english-additions-20261214.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 392);','assert.equal(lessons.length, 391);'],['296,297,301,302,216,11,17,600,601,602,603,604,605].includes(lesson.id)','296,297,301,302,216,11,17,600,601,602,603,604].includes(lesson.id)'],["l.levels?.includes('A0')).length,61);","l.levels?.includes('A0')).length,60);"],['assert.equal(a1Lessons.length, 141);','assert.equal(a1Lessons.length, 140);'],["relative.startsWith('app/nadie-es-perfecto/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/385(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/384(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-12: Lo que nadie te enseña (ID 604, A0–C2), daily new classic on the escenas engine (formato dado), 42 different life topics, question banks like IDs 246–255.
    id:604,path:'/lo-que-nadie-te-ensena',files:/^(?:app\/lo-que-nadie-te-ensena\/|public\/conversation-classics\/lo-que-nadie-te-ensena\.webp$|scripts\/covers\/art\/lo-que-nadie-te-ensena\.webp$|public\/conversation-previews\/604\.mp4$|docs\/audits\/lo-que-nadie-te-ensena-english-additions-20261212\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:604,')&&line.includes('path:"/lo-que-nadie-te-ensena"')?[i]:[]);
        assert.equal(at.length,1,'one lo-que-nadie-te-ensena catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',600,601,602,603,604],',',600,601,602,603],']],
      'app/conversation-preview-videos.ts':[[',602,603,604]);',',602,603]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/lo-que-nadie-te-ensena-english-additions-20261212.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 391);','assert.equal(lessons.length, 390);'],['296,297,301,302,216,11,17,600,601,602,603,604].includes(lesson.id)','296,297,301,302,216,11,17,600,601,602,603].includes(lesson.id)'],["l.levels?.includes('A0')).length,60);","l.levels?.includes('A0')).length,59);"],['assert.equal(a1Lessons.length, 140);','assert.equal(a1Lessons.length, 139);'],["relative.startsWith('app/lo-que-nadie-te-ensena/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/384(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/383(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-11: Habla ya 3 · Moverte por la ciudad (ID 603, A0–A1), third PRO class of the survival series («Supervivencia · Intensivo»), same engine as 294–295, opens with «Paso a paso».
    id:603,path:'/habla-ya-ciudad',files:/^(?:app\/habla-ya-ciudad\/|public\/conversation-classics\/habla-ya-ciudad\.webp$|scripts\/covers\/art\/habla-ya-ciudad\.webp$|public\/conversation-previews\/603\.mp4$|docs\/audits\/habla-ya-ciudad-english-additions-20261211\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:603,')&&line.includes('path:"/habla-ya-ciudad"')?[i]:[]);
        assert.equal(at.length,1,'one habla-ya-ciudad catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',301,302,600,601,602,603],',',301,302,600,601,602],']],
      'app/conversation-preview-videos.ts':[[',602,603]);',',602]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/habla-ya-ciudad-english-additions-20261211.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 390);','assert.equal(lessons.length, 389);'],['296,297,301,302,216,11,17,600,601,602,603].includes(lesson.id)','296,297,301,302,216,11,17,600,601,602].includes(lesson.id)'],["l.levels?.includes('A0')).length,59);","l.levels?.includes('A0')).length,58);"],['assert.equal(a1Lessons.length, 139);','assert.equal(a1Lessons.length, 138);'],["relative.startsWith('app/habla-ya-ciudad/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/383(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/382(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-11: Lo que el dinero no compra (ID 302, A0–C2), daily new classic on the escenas engine (formato ruleta), 42 different life topics, question banks like IDs 246–255.
    id:302,path:'/lo-que-el-dinero-no-compra',files:/^(?:app\/lo-que-el-dinero-no-compra\/|public\/conversation-classics\/lo-que-el-dinero-no-compra\.webp$|scripts\/covers\/art\/lo-que-el-dinero-no-compra\.webp$|public\/conversation-previews\/302\.mp4$|docs\/audits\/lo-que-el-dinero-no-compra-english-additions-20261211\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:302,')&&line.includes('path:"/lo-que-el-dinero-no-compra"')?[i]:[]);
        assert.equal(at.length,1,'one lo-que-el-dinero-no-compra catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',298,299,300,301,302,600,601,602],',',298,299,300,301,600,601,602],']],
      'app/conversation-preview-videos.ts':[[',298,299,300,301,302,600,601,602]);',',298,299,300,301,600,601,602]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/lo-que-el-dinero-no-compra-english-additions-20261211.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 389);','assert.equal(lessons.length, 388);'],['296,297,301,302,216,11,17,600,601,602].includes(lesson.id)','296,297,301,216,11,17,600,601,602].includes(lesson.id)'],["l.levels?.includes('A0')).length,58);","l.levels?.includes('A0')).length,57);"],['assert.equal(a1Lessons.length, 138);','assert.equal(a1Lessons.length, 137);'],["relative.startsWith('app/lo-que-el-dinero-no-compra/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/382(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/381(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-10: Cambiar de vida (ID 301, A0–C2), daily new classic on the escenas engine (formato cartas), 42 different life topics, question banks like IDs 246–255.
    id:301,path:'/cambiar-de-vida',files:/^(?:app\/cambiar-de-vida\/|public\/conversation-classics\/cambiar-de-vida\.webp$|scripts\/covers\/art\/cambiar-de-vida\.webp$|public\/conversation-previews\/301\.mp4$|docs\/audits\/cambiar-de-vida-english-additions-20261210\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:301,')&&line.includes('path:"/cambiar-de-vida"')?[i]:[]);
        assert.equal(at.length,1,'one cambiar-de-vida catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',298,299,300,301,600,601,602],',',298,299,300,600,601,602],']],
      'app/conversation-preview-videos.ts':[[',298,299,300,301,600,601,602]);',',298,299,300,600,601,602]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/cambiar-de-vida-english-additions-20261210.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 388);','assert.equal(lessons.length, 387);'],['296,297,301,216,11,17,600,601,602].includes(lesson.id)','296,297,216,11,17,600,601,602].includes(lesson.id)'],["l.levels?.includes('A0')).length,57);","l.levels?.includes('A0')).length,56);"],['assert.equal(a1Lessons.length, 137);','assert.equal(a1Lessons.length, 136);'],["relative.startsWith('app/cambiar-de-vida/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/381(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/380(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-10: «Learn with Chunks» A0 1–3 (IDs 600–602), beginner decks on the simplified chunks engine (one chunk per screen, own word, Habla), included in PRO.
    id:600,path:'/chunks-a0-primeras-frases',files:/^(?:app\/chunks-a0-[a-z-]+\/|public\/conversation-classics\/chunks-a0-[a-z-]+\.webp$|scripts\/covers\/art\/chunks-a0-[a-z-]+\.webp$|public\/audio\/habla-ya\/chunks-a0-[a-z-]+-\d+\.mp3$|public\/datos\/habla-ya-voz\/chunks-a0-[a-z-]+\.json$|public\/conversation-previews\/(?:600|601|602)\.mp4$|docs\/audits\/chunks-a0-english-additions-20261210\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        for(const [id,slug] of [[602,'chunks-a0-hablar-de-mi'],[601,'chunks-a0-para-pedir'],[600,'chunks-a0-primeras-frases']]){
          const at=lines.flatMap((line,i)=>line.startsWith(`  {id:${id},`)&&line.includes(`path:"/${slug}"`)?[i]:[]);
          assert.equal(at.length,1,`one ${slug} catalog entry`);lines.splice(at[0],1);
        }
        return lines.join('\n');
      },[',298,299,300,600,601,602],',',298,299,300],']],
      'app/conversation-preview-videos.ts':[[',298,299,300,600,601,602]);',',298,299,300]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/chunks-rehacer-english-additions-20261211.json',",''],["\n  'docs/audits/chunks-a0-english-additions-20261210.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 387);','assert.equal(lessons.length, 384);'],['296,297,216,11,17,600,601,602].includes','296,297,216,11,17].includes'],["includes('A0')).length,56);","includes('A0')).length,53);"],["relative.startsWith('app/clasicas-ui/chunks/')||relative.startsWith('app/chunks-a0-')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/380(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/377(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {id:601,path:'/chunks-a0-para-pedir',files:/^$/,edits:{}},
  {id:602,path:'/chunks-a0-hablar-de-mi',files:/^$/,edits:{}},
  {
    // 2026-12-10: «Learn with Chunks» 1–3 (IDs 298–300, A1–B1), lexical-approach series on its own engine (app/clasicas-ui/chunks), included in PRO.
    id:298,path:'/chunks-para-charlar',files:/^(?:app\/chunks-(?:para-charlar|hablar-de-ti|combinaciones-nativas)\/|app\/clasicas-ui\/chunks\/|public\/conversation-classics\/chunks-[a-z-]+\.webp$|scripts\/covers\/art\/chunks-[a-z-]+\.webp$|public\/conversation-previews\/(?:298|299|300)\.mp4$|public\/audio\/habla-ya\/chunks-[a-z-]+-\d+\.mp3$|public\/datos\/habla-ya-voz\/chunks-[a-z-]+\.json$|scripts\/(?:chunks-audio-texts|qa-chunks-browser|record-chunks-preview)\.mjs$|docs\/audits\/(?:learn-with-chunks|chunks-charla)-english-additions-20261210\.json$|docs\/audits\/chunks-rehacer-english-additions-20261211\.json$|scripts\/covers\/chunks\.html$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        for(const [id,slug] of [[300,'chunks-combinaciones-nativas'],[299,'chunks-hablar-de-ti'],[298,'chunks-para-charlar']]){
          const at=lines.flatMap((line,i)=>line.startsWith(`  {id:${id},`)&&line.includes(`path:"/${slug}"`)?[i]:[]);
          assert.equal(at.length,1,`one ${slug} catalog entry`);lines.splice(at[0],1);
        }
        return lines.join('\n');
      },[',296,297,298,299,300],',',296,297],']],
      'app/conversation-preview-videos.ts':[[',296,297,298,299,300]);',',296,297]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/chunks-charla-english-additions-20261210.json',\n  'docs/audits/learn-with-chunks-english-additions-20261210.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 384);','assert.equal(lessons.length, 381);'],['assert.equal(a1Lessons.length, 136);','assert.equal(a1Lessons.length, 134);']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/377(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/374(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  // Learn with Chunks 2–3: their files and shared edits are covered by the ID 298 entry above.
  {id:299,path:'/chunks-hablar-de-ti',files:/^$/,edits:{}},
  {id:300,path:'/chunks-combinaciones-nativas',files:/^$/,edits:{}},
  {
    // 2026-12-09: Si pudiera volver atrás (ID 297, A0–C2), daily new classic on the escenas engine (formato dado), 42 different life topics, question banks like IDs 246–255.
    id:297,path:'/si-pudiera-volver-atras',files:/^(?:app\/si-pudiera-volver-atras\/|public\/conversation-classics\/si-pudiera-volver-atras\.webp$|scripts\/covers\/art\/si-pudiera-volver-atras\.webp$|public\/conversation-previews\/297\.mp4$|docs\/audits\/si-pudiera-volver-atras-english-additions-20261209\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:297,')&&line.includes('path:"/si-pudiera-volver-atras"')?[i]:[]);
        assert.equal(at.length,1,'one si-pudiera-volver-atras catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',294,295,296,297],',',294,295,296],']],
      'app/conversation-preview-videos.ts':[[',294,295,296,297]);',',294,295,296]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/si-pudiera-volver-atras-english-additions-20261209.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 381);','assert.equal(lessons.length, 380);'],['296,297,216].includes(lesson.id)','296,216].includes(lesson.id)'],["l.levels?.includes('A0')).length,51);","l.levels?.includes('A0')).length,50);"],['assert.equal(a1Lessons.length, 132);','assert.equal(a1Lessons.length, 131);'],["relative.startsWith('app/si-pudiera-volver-atras/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/374(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/373(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-08: Vivir en la ciudad (ID 296, A0–C2), the first daily new classic on the escenas engine (new escena «ciudad», formato ruleta), question banks like IDs 246–255.
    id:296,path:'/vivir-en-la-ciudad',files:/^(?:app\/vivir-en-la-ciudad\/|public\/conversation-classics\/vivir-en-la-ciudad\.webp$|scripts\/covers\/art\/vivir-en-la-ciudad\.webp$|public\/conversation-previews\/296\.mp4$|docs\/audits\/vivir-en-la-ciudad-english-additions-20261208\.json$|docs\/audits\/clasicas-temas-variados-english-additions-20261208\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:296,')&&line.includes('path:"/vivir-en-la-ciudad"')?[i]:[]);
        assert.equal(at.length,1,'one vivir-en-la-ciudad catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',293,294,295,296],',',293,294,295],']],
      'app/conversation-preview-videos.ts':[[',293,294,295,296]);',',293,294,295]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/vivir-en-la-ciudad-english-additions-20261208.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 380);','assert.equal(lessons.length, 379);'],['293,294,295,296,216].includes(lesson.id)','293,294,295,216].includes(lesson.id)'],["l.levels?.includes('A0')).length,50);","l.levels?.includes('A0')).length,49);"],['assert.equal(a1Lessons.length, 131);','assert.equal(a1Lessons.length, 130);'],["relative.startsWith('app/vivir-en-la-ciudad/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/373(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/372(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-08: Habla ya 2 · En el restaurante (ID 295, A0–A1), second PRO class of the survival series («Supervivencia · Intensivo»), same engine as 294.
    id:295,path:'/habla-ya-restaurante',files:/^(?:app\/habla-ya-restaurante\/|public\/conversation-classics\/habla-ya-restaurante\.webp$|scripts\/covers\/art\/habla-ya-restaurante\.webp$|public\/conversation-previews\/295\.mp4$|docs\/audits\/habla-ya-restaurante-english-additions-20261208\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:295,')&&line.includes('path:"/habla-ya-restaurante"')?[i]:[]);
        assert.equal(at.length,1,'one habla-ya-restaurante catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',293,294,295],',',293,294],']],
      'app/conversation-preview-videos.ts':[[',293,294,295]);',',293,294]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/habla-ya-restaurante-english-additions-20261208.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 379);','assert.equal(lessons.length, 378);'],['293,294,295,216].includes(lesson.id)','293,294,216].includes(lesson.id)'],["l.levels?.includes('A0')).length,49);","l.levels?.includes('A0')).length,48);"],['assert.equal(a1Lessons.length, 130);','assert.equal(a1Lessons.length, 129);'],["relative.startsWith('app/habla-ya-restaurante/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/372(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/371(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-08: Habla ya 1 · Presentarte (ID 294, A0–A1), first PRO class of the «Habla ya» survival-Spanish series (app/clasicas-ui/habla-ya), one mission per class.
    id:294,path:'/habla-ya-presentarte',files:/^(?:app\/habla-ya-presentarte\/|app\/clasicas-ui\/habla-ya\/|public\/conversation-classics\/habla-ya-presentarte\.webp$|scripts\/covers\/art\/habla-ya-presentarte\.webp$|scripts\/qa-habla-ya-browser\.mjs$|public\/conversation-previews\/294\.mp4$|docs\/audits\/habla-ya-presentarte-english-additions-20261208\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:294,')&&line.includes('path:"/habla-ya-presentarte"')?[i]:[]);
        assert.equal(at.length,1,'one habla-ya-presentarte catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',290,291,292,293,294],',',290,291,292,293],']],
      'app/conversation-preview-videos.ts':[[',290,291,292,293,294]);',',290,291,292,293]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/habla-ya-presentarte-english-additions-20261208.json',",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 378);','assert.equal(lessons.length, 377);'],['289,290,291,292,293,294,216].includes(lesson.id)','289,290,291,292,293,216].includes(lesson.id)'],["l.levels?.includes('A0')).length,48);","l.levels?.includes('A0')).length,47);"],['assert.equal(a1Lessons.length, 129);','assert.equal(a1Lessons.length, 128);'],["relative.startsWith('app/habla-ya-presentarte/')||relative.startsWith('app/clasicas-ui/habla-ya/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/371(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/370(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-07: Refugio de montaña (ID 293, A0–C2), a PRO 3D night in a mountain refuge of the Andes cut off by an avalanche, wired like Gimnasio La Estación.
    id:293,path:'/refugio-de-montana',files:/^(?:app\/refugio-de-montana\/|app\/escucha-3d\/content\/refugio\/|public\/refugio-de-montana\/|public\/audio\/escucha-3d\/refugio-|tests\/refugio-de-montana\.test\.mjs$|scripts\/check-refugio-de-montana\.mjs$|public\/conversation-previews\/293\.mp4$|docs\/audits\/refugio-de-montana-english-additions-20261207\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:293,')&&line.includes('path:"/refugio-de-montana"')?[i]:[]);
        assert.equal(at.length,1,'one refugio catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',289,290,291,292,293],',',289,290,291,292],']],
      'app/conversation-preview-videos.ts':[[',290,291,292,293]);',',290,291,292]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/refugio-de-montana-english-additions-20261207.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/refugio-de-montana.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 377);','assert.equal(lessons.length, 376);'],['289,290,291,292,293,216].includes(lesson.id)','289,290,291,292,216].includes(lesson.id)'],["l.levels?.includes('A0')).length,47);","l.levels?.includes('A0')).length,46);"],['assert.equal(a1Lessons.length, 128);','assert.equal(a1Lessons.length, 127);'],["relative.startsWith('app/refugio-de-montana/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/370(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/369(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-03: Gimnasio La Estación (ID 292, A0–C2), a PRO 3D gym in a 1912 railway station where the student is the personal trainer, wired like Nochevieja.
    id:292,path:'/gimnasio-la-estacion',files:/^(?:app\/gimnasio-la-estacion\/|app\/escucha-3d\/content\/gimnasio\/|public\/gimnasio-la-estacion\/|public\/audio\/escucha-3d\/gimnasio-|public\/mundo-real\/mascota\/entrenador\.glb$|tests\/gimnasio-la-estacion\.test\.mjs$|scripts\/check-gimnasio-la-estacion\.mjs$|scripts\/gimnasio-questions\.mjs$|scripts\/mundo-real\/mascota\/entrenador\.py$|scripts\/covers\/art\/gimnasio-la-estacion\.webp$|public\/conversation-previews\/292\.mp4$|docs\/audits\/gimnasio-la-estacion-english-additions-20261203\.json$|docs\/clases-3d\/brief-gimnasio-20261203\.md$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:292,')&&line.includes('path:"/gimnasio-la-estacion"')?[i]:[]);
        assert.equal(at.length,1,'one gimnasio catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',288,289,290,291,292],',',288,289,290,291],']],
      'app/conversation-preview-videos.ts':[[',288,289,290,291,292]);',',288,289,290,291]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/gimnasio-la-estacion-english-additions-20261203.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/gimnasio-la-estacion.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 374);','assert.equal(lessons.length, 373);'],['261,264,263,286,287,288,289,290,291,292].includes(lesson.id)','261,264,263,286,287,288,289,290,291].includes(lesson.id)'],["l.levels?.includes('A0')).length,45);","l.levels?.includes('A0')).length,44);"],['assert.equal(a1Lessons.length, 125);','assert.equal(a1Lessons.length, 124);'],["relative.startsWith('app/gimnasio-la-estacion/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/367(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/366(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-03: Dormir es un lujo (A0–C2), a weekly new classic on the escenas engine (app/clasicas-ui/escenas), question banks like IDs 246–255.
    id:291,path:'/dormir-es-un-lujo',files:/^(?:app\/dormir-es-un-lujo\/|public\/conversation-classics\/dormir-es-un-lujo\.webp$|scripts\/covers\/art\/dormir-es-un-lujo\.webp$|public\/conversation-previews\/291\.mp4$|docs\/audits\/clasicas-semana-20261203-english-additions\.json$|docs\/audits\/clasicas-preguntas-profundas-20261203-english-additions\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:291,')&&line.includes('path:"/dormir-es-un-lujo"')?[i]:[]);
        assert.equal(at.length,1,'one dormir-es-un-lujo catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',284,286,287,288,289,290,291],',',284,286,287,288,289,290],']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/clasicas-preguntas-profundas-20261203-english-additions.json',\n  'docs/audits/clasicas-semana-20261203-english-additions.json',",'']],
      'app/conversation-preview-videos.ts':[[',288,289,290,291]);',',288,289,290]);']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 373);','assert.equal(lessons.length, 372);'],['261,264,263,286,287,288,289,290,291].includes(lesson.id)','261,264,263,286,287,288,289,290].includes(lesson.id)'],["l.levels?.includes('A0')).length,44);","l.levels?.includes('A0')).length,43);"],['assert.equal(a1Lessons.length, 124);','assert.equal(a1Lessons.length, 123);'],["relative.startsWith('app/dormir-es-un-lujo/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/366(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/365(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-03: Mi mascota manda (A0–C2), a weekly new classic on the escenas engine (app/clasicas-ui/escenas), question banks like IDs 246–255.
    id:290,path:'/mi-mascota-manda',files:/^(?:app\/mi-mascota-manda\/|public\/conversation-classics\/mi-mascota-manda\.webp$|scripts\/covers\/art\/mi-mascota-manda\.webp$|public\/conversation-previews\/290\.mp4$|docs\/audits\/lo-que-de-verdad-importa-english-additions-20261208\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:290,')&&line.includes('path:"/mi-mascota-manda"')?[i]:[]);
        assert.equal(at.length,1,'one mi-mascota-manda catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',284,286,287,288,289,290],',',284,286,287,288,289],']],
      'app/conversation-preview-videos.ts':[[',288,289,290]);',',288,289]);']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 372);','assert.equal(lessons.length, 371);'],['261,264,263,286,287,288,289,290].includes(lesson.id)','261,264,263,286,287,288,289].includes(lesson.id)'],["l.levels?.includes('A0')).length,43);","l.levels?.includes('A0')).length,42);"],['assert.equal(a1Lessons.length, 123);','assert.equal(a1Lessons.length, 122);'],["relative.startsWith('app/mi-mascota-manda/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/365(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/364(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-02: Nochevieja: la cuenta atrás a 2027 (A0–C2), a PRO 3D New Year's Eve from the clock-tower square to a neighbours' rooftop, wired like La vendimia.
    id:289,path:'/nochevieja-cuenta-atras-2027',files:/^(?:app\/nochevieja-cuenta-atras-2027\/|app\/escucha-3d\/content\/nochevieja\/|public\/nochevieja-cuenta-atras-2027\/|public\/audio\/escucha-3d\/nochevieja-|tests\/nochevieja-cuenta-atras-2027\.test\.mjs$|scripts\/check-nochevieja-cuenta-atras-2027\.mjs$|scripts\/nochevieja-questions\.mjs$|scripts\/covers\/art\/nochevieja-cuenta-atras-2027\.webp$|public\/conversation-previews\/289\.mp4$|docs\/audits\/nochevieja-cuenta-atras-2027-english-additions-20261202\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:289,')&&line.includes('path:"/nochevieja-cuenta-atras-2027"')?[i]:[]);
        assert.equal(at.length,1,'one nochevieja catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',284,286,287,288,289],',',284,286,287,288],']],
      'app/conversation-preview-videos.ts':[[',284,286,287,288,289]);',',284,286,287,288]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/nochevieja-cuenta-atras-2027-english-additions-20261202.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/nochevieja-cuenta-atras-2027.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 371);','assert.equal(lessons.length, 370);'],['261,264,263,286,287,288,289].includes(lesson.id)','261,264,263,286,287,288].includes(lesson.id)'],["l.levels?.includes('A0')).length,42);","l.levels?.includes('A0')).length,41);"],['assert.equal(a1Lessons.length, 122);','assert.equal(a1Lessons.length, 121);'],["relative.startsWith('app/nochevieja-cuenta-atras-2027/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/364(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/363(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-12-02: Nochebuena en la Calle de la Estrella (A0–C2), a PRO 3D Christmas Eve on a street half in snow and half in summer, wired like La vendimia.
    id:288,path:'/navidad-calle-de-la-estrella',files:/^(?:app\/navidad-calle-de-la-estrella\/|app\/escucha-3d\/content\/navidad\/|public\/navidad-calle-de-la-estrella\/|public\/audio\/escucha-3d\/navidad-|tests\/navidad-calle-de-la-estrella\.test\.mjs$|scripts\/check-navidad-calle-de-la-estrella\.mjs$|scripts\/covers\/art\/navidad-calle-de-la-estrella\.webp$|public\/conversation-previews\/288\.mp4$|docs\/audits\/navidad-calle-de-la-estrella-english-additions-20261202\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:288,')&&line.includes('path:"/navidad-calle-de-la-estrella"')?[i]:[]);
        assert.equal(at.length,1,'one Nochebuena catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',284,286,287,288],',',284,286,287],']],
      'app/conversation-preview-videos.ts':[[',284,286,287,288]);',',284,286,287]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/navidad-calle-de-la-estrella-english-additions-20261202.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/navidad-calle-de-la-estrella.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 370);','assert.equal(lessons.length, 369);'],['261,264,263,286,287,288].includes(lesson.id)','261,264,263,286,287].includes(lesson.id)'],["l.levels?.includes('A0')).length,41);","l.levels?.includes('A0')).length,40);"],['assert.equal(a1Lessons.length, 121);','assert.equal(a1Lessons.length, 120);'],["relative.startsWith('app/navidad-calle-de-la-estrella/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/363(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/362(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-11-30: La vendimia (A0–C2), a PRO 3D family winery on the last day of the grape harvest with a storm coming, wired like Lluvia de estrellas.
    id:287,path:'/la-vendimia',files:/^(?:app\/la-vendimia\/|app\/escucha-3d\/content\/vendimia\/|public\/la-vendimia\/|public\/audio\/escucha-3d\/vendimia-|tests\/la-vendimia\.test\.mjs$|scripts\/check-la-vendimia\.mjs$|scripts\/covers\/art\/la-vendimia\.webp$|public\/conversation-previews\/287\.mp4$|docs\/audits\/la-vendimia-english-additions-20261130\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:287,')&&line.includes('path:"/la-vendimia"')?[i]:[]);
        assert.equal(at.length,1,'one la vendimia catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',284,286,287],',',284,286],']],
      'app/conversation-preview-videos.ts':[[',284,286,287]);',',284,286]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/la-vendimia-english-additions-20261130.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/la-vendimia.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 369);','assert.equal(lessons.length, 368);'],['261,264,263,286,287].includes(lesson.id)','261,264,263,286].includes(lesson.id)'],["l.levels?.includes('A0')).length,40);","l.levels?.includes('A0')).length,39);"],['assert.equal(a1Lessons.length, 120);','assert.equal(a1Lessons.length, 119);'],["relative.startsWith('app/la-vendimia/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/362(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/361(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-11-30: Tinta Brava (A0–C2), a PRO 3D Saturday at the reception of a tattoo studio, wired like Lluvia de estrellas.
    id:286,path:'/estudio-de-tatuajes',files:/^(?:app\/estudio-de-tatuajes\/|app\/escucha-3d\/content\/tatuajes\/|public\/estudio-de-tatuajes\/|public\/audio\/escucha-3d\/tatuajes-|tests\/estudio-de-tatuajes\.test\.mjs$|scripts\/check-estudio-de-tatuajes\.mjs$|scripts\/covers\/art\/estudio-de-tatuajes\.webp$|public\/conversation-previews\/286\.mp4$|docs\/audits\/estudio-de-tatuajes-english-additions-20261130\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:286,')&&line.includes('path:"/estudio-de-tatuajes"')?[i]:[]);
        assert.equal(at.length,1,'one estudio de tatuajes catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',283,284,286],',',283,284],']],
      'app/conversation-preview-videos.ts':[[',283,284,286]);',',283,284]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/estudio-de-tatuajes-english-additions-20261130.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/estudio-de-tatuajes.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 368);','assert.equal(lessons.length, 367);'],['261,264,263,286].includes(lesson.id)','261,264,263].includes(lesson.id)'],["l.levels?.includes('A0')).length,39);","l.levels?.includes('A0')).length,38);"],['assert.equal(a1Lessons.length, 119);','assert.equal(a1Lessons.length, 118);'],["relative.startsWith('app/estudio-de-tatuajes/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/361(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/360(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  // 2026-11-24: Roleplays del mundo hispano, twenty country roleplay classes (A1–A2, ids 265–284)
  // on the shared engine app/roleplays-hispanos. Every shared-file edit sits on the first entry (265);
  // the other nineteen only take their lesson out of the historical catalog.
  ...['mexico','guatemala','honduras','el-salvador','nicaragua','costa-rica','panama','cuba','republica-dominicana','puerto-rico','colombia','venezuela','ecuador','peru','bolivia','chile','paraguay','uruguay','espana','guinea-ecuatorial'].map((slug,i)=>({
    id:265+i,path:`/roleplays-${slug}`,files:i?/^$/:/^(?:app\/roleplays-[a-z-]+\/|public\/roleplays-hispanos\/|tests\/roleplays-hispanos\.test\.mjs$|scripts\/check-roleplays-hispanos\.mjs$|scripts\/record-roleplays-preview\.mjs$|public\/conversation-previews\/2(?:6[5-9]|7\d|8[0-4])\.mp4$|scripts\/covers\/roleplays-hispanos\.(?:mjs|html)$|scripts\/covers\/art\/roleplays-[a-z-]+\.(?:webp|png)$|docs\/audits\/roleplays-hispanos-english-additions-20261124\.json$)/,
    edits:i?{}:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,n)=>/^  \{id:(26[5-9]|27\d|28[0-4]),.*path:"\/roleplays-/.test(line)?[n]:[]);
        assert.equal(at.length,20,'twenty country roleplay catalog entries');
        assert.deepEqual(at,at.map((_,k)=>at[0]+k),'the twenty entries sit together');lines.splice(at[0],20);return lines.join('\n');
      },['259,258,260,261,264,263,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284]','259,258,260,261,264,263]'],[', 227, 228, 229, 265, 266, 267, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284]);',', 227, 228, 229]);']],
      'app/conversation-preview-videos.ts':[[',261,264,263,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284]);',',261,264,263]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/roleplays-hispanos-english-additions-20261124.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/roleplays-hispanos.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 367);','assert.equal(lessons.length, 347);'],['assert.equal(a1Lessons.length, 118);','assert.equal(a1Lessons.length, 98);']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/360(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/340(?:<!-- -->|\\s)+clases totales/);']],
    },
  })),
  {
    // 2026-11-23: Lluvia de estrellas (A0–C2), a PRO 3D desert campsite with an observatory on the night of a great meteor shower, wired like Último crucero.
    id:263,path:'/lluvia-de-estrellas',files:/^(?:app\/lluvia-de-estrellas\/|app\/escucha-3d\/content\/estrellas\/|public\/lluvia-de-estrellas\/|public\/audio\/escucha-3d\/estrellas-|tests\/lluvia-de-estrellas\.test\.mjs$|scripts\/check-lluvia-de-estrellas\.mjs$|scripts\/covers\/art\/lluvia-de-estrellas\.webp$|public\/conversation-previews\/263\.mp4$|docs\/audits\/lluvia-de-estrellas-english-additions-20261123\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:263,')&&line.includes('path:"/lluvia-de-estrellas"')?[i]:[]);
        assert.equal(at.length,1,'one lluvia de estrellas catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',257,259,258,260,261,264,263],',',257,259,258,260,261,264],']],
      'app/conversation-preview-videos.ts':[[',257,259,258,260,261,264,263]);',',257,259,258,260,261,264]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/lluvia-de-estrellas-english-additions-20261123.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/lluvia-de-estrellas.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 347);','assert.equal(lessons.length, 346);'],['261,264,263].includes(lesson.id)','261,264].includes(lesson.id)'],["l.levels?.includes('A0')).length,38);","l.levels?.includes('A0')).length,37);"],['assert.equal(a1Lessons.length, 98);','assert.equal(a1Lessons.length, 97);'],["relative.startsWith('app/lluvia-de-estrellas/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/340(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/339(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-11-23: Objetos perdidos (A0–C2), a PRO 3D night shift at the municipal lost-and-found office, wired like Último crucero.
    id:264,path:'/objetos-perdidos',files:/^(?:app\/objetos-perdidos\/|app\/escucha-3d\/content\/perdidos\/|public\/objetos-perdidos\/|public\/audio\/escucha-3d\/perdidos-|tests\/objetos-perdidos\.test\.mjs$|scripts\/check-objetos-perdidos\.mjs$|scripts\/covers\/art\/objetos-perdidos\.webp$|scripts\/covers\/objetos-perdidos\.html$|public\/conversation-previews\/264\.mp4$|docs\/audits\/objetos-perdidos-english-additions-20261123\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:264,')&&line.includes('path:"/objetos-perdidos"')?[i]:[]);
        assert.equal(at.length,1,'one objetos perdidos catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',257,259,258,260,261,264],',',257,259,258,260,261],']],
      'app/conversation-preview-videos.ts':[[',257,259,258,260,261,264]);',',257,259,258,260,261]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/objetos-perdidos-english-additions-20261123.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/objetos-perdidos.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 346);','assert.equal(lessons.length, 345);'],['255,256,257,259,260,261,264].includes(lesson.id)','255,256,257,259,260,261].includes(lesson.id)'],["l.levels?.includes('A0')).length,37);","l.levels?.includes('A0')).length,36);"],['assert.equal(a1Lessons.length, 97);','assert.equal(a1Lessons.length, 96);'],["||relative.startsWith('app/objetos-perdidos/')",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/339(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/338(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-11-18: Clase de nivelación, a PRO trial lesson (student sheet, phonetics with native audio, countries, closing plan).
    id:262,path:'/clase-de-nivelacion',files:/^(?:app\/clase-de-nivelacion\/|public\/clase-de-nivelacion\/|public\/audio\/nivelacion\/|tests\/clase-de-nivelacion\.test\.mjs$|scripts\/generate-nivelacion-audio\.py$|docs\/audits\/clase-de-nivelacion-english-additions-20261118\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:262,')&&line.includes('path:"/clase-de-nivelacion"')?[i]:[]);
        assert.equal(at.length,1,'one clase de nivelacion catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },['"Fonética":[201,202,38,224,225,262],','"Fonética":[201,202,38,224,225],']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/clase-de-nivelacion-english-additions-20261118.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/clase-de-nivelacion.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 345);','assert.equal(lessons.length, 344);'],['assert.equal(a1Lessons.length, 96);','assert.equal(a1Lessons.length, 95);'],["idsFor('Fonética'), [201, 202, 38, 224, 225, 262]","idsFor('Fonética'), [201, 202, 38, 224, 225]"]],
      'tests/rendered-html.test.mjs':[['assert.match(html,/338(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/337(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-11-16: Último crucero (A0–C2), a PRO 3D ocean liner on its last night in a storm, wired like La boda.
    id:261,path:'/ultimo-crucero',files:/^(?:app\/ultimo-crucero\/|app\/escucha-3d\/content\/crucero\/|public\/ultimo-crucero\/|public\/audio\/escucha-3d\/crucero-|tests\/ultimo-crucero\.test\.mjs$|scripts\/check-crucero\.mjs$|scripts\/covers\/art\/ultimo-crucero\.webp$|public\/conversation-previews\/261\.mp4$|docs\/audits\/ultimo-crucero-english-additions-20261116\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:261,')&&line.includes('path:"/ultimo-crucero"')?[i]:[]);
        assert.equal(at.length,1,'one ultimo crucero catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',257,259,258,260,261],',',257,259,258,260],']],
      'app/conversation-preview-videos.ts':[[',257,259,258,260,261]);',',257,259,258,260]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/ultimo-crucero-english-additions-20261116.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/ultimo-crucero.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 344);','assert.equal(lessons.length, 343);'],['255,256,257,259,260,261].includes(lesson.id)','255,256,257,259,260].includes(lesson.id)'],["l.levels?.includes('A0')).length,36);","l.levels?.includes('A0')).length,35);"],['assert.equal(a1Lessons.length, 95);','assert.equal(a1Lessons.length, 94);'],["relative.startsWith('app/ultimo-crucero/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/337(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/336(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-11-16: La casa (A0–C2), a PRO 3D reality-show house over one night, wired like La boda.
    id:260,path:'/la-casa-del-reality',files:/^(?:app\/la-casa-del-reality\/|app\/escucha-3d\/content\/reality\/|public\/la-casa-del-reality\/|public\/audio\/escucha-3d\/reality-|tests\/la-casa-del-reality\.test\.mjs$|scripts\/check-la-casa-del-reality\.mjs$|scripts\/covers\/art\/la-casa-del-reality\.webp$|public\/conversation-previews\/260\.mp4$|docs\/audits\/la-casa-del-reality-english-additions-20261116\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:260,')&&line.includes('path:"/la-casa-del-reality"')?[i]:[]);
        assert.equal(at.length,1,'one la casa catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',257,259,258,260],',',257,259,258],']],
      'app/conversation-preview-videos.ts':[[',257,259,258,260]);',',257,259,258]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/la-casa-del-reality-english-additions-20261116.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/la-casa-del-reality.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 343);','assert.equal(lessons.length, 342);'],['255,256,257,259,260].includes(lesson.id)','255,256,257,259].includes(lesson.id)'],["l.levels?.includes('A0')).length,35);","l.levels?.includes('A0')).length,34);"],['assert.equal(a1Lessons.length, 94);','assert.equal(a1Lessons.length, 93);'],["relative.startsWith('app/la-casa-del-reality/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/336(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/335(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-11-10: HR Crisis (A1–C1), a PRO 3D chaotic office with the mascot Tizia, wired like La boda.
    id:258,path:'/hr-crisis',files:/^(?:app\/hr-crisis\/|app\/escucha-3d\/content\/hr\/|public\/hr-crisis\/|public\/audio\/escucha-3d\/hr-|tests\/hr-crisis\.test\.mjs$|scripts\/covers\/art\/hr-crisis\.webp$|public\/conversation-previews\/258\.mp4$|docs\/audits\/hr-crisis-english-additions-20261110\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:258,')&&line.includes('path:"/hr-crisis"')?[i]:[]);
        assert.equal(at.length,1,'one hr crisis catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',257,259,258],',',257,259],']],
      'app/conversation-preview-videos.ts':[[',257,259,258]);',',257,259]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/hr-crisis-english-additions-20261110.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/hr-crisis.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 333);','assert.equal(lessons.length, 332);'],['assert.equal(a1Lessons.length, 93);','assert.equal(a1Lessons.length, 92);'],["relative.startsWith('app/hr-crisis/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/326(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/325(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-11-11: El mundo en blanco (A0–C2), a PRO 3D paper world that gets its ink back, wired like La boda.
    id:259,path:'/el-mundo-en-blanco',files:/^(?:app\/el-mundo-en-blanco\/|app\/escucha-3d\/content\/papel\/|public\/el-mundo-en-blanco\/|public\/audio\/escucha-3d\/papel-|tests\/el-mundo-en-blanco\.test\.mjs$|scripts\/check-mundo-en-blanco\.mjs$|scripts\/covers\/art\/el-mundo-en-blanco\.webp$|public\/conversation-previews\/259\.mp4$|docs\/audits\/el-mundo-en-blanco-english-additions-20261111\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:259,')&&line.includes('path:"/el-mundo-en-blanco"')?[i]:[]);
        assert.equal(at.length,1,'one el mundo en blanco catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',253,254,255,256,257,259],',',253,254,255,256,257],']],
      'app/conversation-preview-videos.ts':[[',253,254,255,256,257,259]);',',253,254,255,256,257]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/el-mundo-en-blanco-english-additions-20261111.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/el-mundo-en-blanco.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 332);','assert.equal(lessons.length, 331);'],['253,254,255,256,257,259].includes(lesson.id)','253,254,255,256,257].includes(lesson.id)'],["l.levels?.includes('A0')).length,34);","l.levels?.includes('A0')).length,33);"],['assert.equal(a1Lessons.length, 92);','assert.equal(a1Lessons.length, 91);'],["relative.startsWith('app/el-mundo-en-blanco/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/325(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/324(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-11-04: El tren de las 23:40 (A0–C2), a PRO 3D night train across the Andes, wired like El consorcio.
    id:256,path:'/el-tren-de-las-2340',files:/^(?:app\/el-tren-de-las-2340\/|app\/escucha-3d\/content\/tren\/|public\/el-tren-de-las-2340\/|public\/audio\/escucha-3d\/tren-|tests\/el-tren-de-las-2340\.test\.mjs$|scripts\/check-tren\.mjs$|docs\/audits\/el-tren-de-las-2340-english-additions-20261104\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:256,')&&line.includes('path:"/el-tren-de-las-2340"')?[i]:[]);
        assert.equal(at.length,1,'one el tren catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',253,254,255,256,257],',',253,254,255,257],']],
      'app/conversation-preview-videos.ts':[[',253,254,255,256,257]);',',253,254,255,257]);']],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/el-tren-de-las-2340-english-additions-20261104.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/el-tren-de-las-2340.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 331);','assert.equal(lessons.length, 330);'],['253,254,255,256,257].includes(lesson.id)','253,254,255,257].includes(lesson.id)'],["l.levels?.includes('A0')).length,33);","l.levels?.includes('A0')).length,32);"],['assert.equal(a1Lessons.length, 91);','assert.equal(a1Lessons.length, 90);'],["relative.startsWith('app/el-tren-de-las-2340/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/324(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/323(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-11-04: La boda (A0–C2), a PRO 3D wedding at a country estate, wired like El consorcio.
    id:257,path:'/la-boda',files:/^(?:app\/la-boda\/|app\/escucha-3d\/content\/boda\/|public\/la-boda\/|public\/audio\/escucha-3d\/boda-|tests\/la-boda\.test\.mjs$|scripts\/check-boda\.mjs$|scripts\/covers\/art\/la-boda\.webp$|public\/conversation-previews\/257\.mp4$|docs\/audits\/la-boda-english-additions-20261104\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:257,')&&line.includes('path:"/la-boda"')?[i]:[]);
        assert.equal(at.length,1,'one la boda catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',254,255,257],',',254,255],']],
      'app/conversation-preview-videos.ts':[[',254,255,257]);',',254,255]);']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/la-boda.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 330);','assert.equal(lessons.length, 329);'],['252,253,254,255,257].includes(lesson.id)','252,253,254,255].includes(lesson.id)'],["l.levels?.includes('A0')).length,32);","l.levels?.includes('A0')).length,31);"],['assert.equal(a1Lessons.length, 90);','assert.equal(a1Lessons.length, 89);'],["relative.startsWith('app/la-boda/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/323(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/322(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  // 2026-11-02: ten classic conversation classes (question banks by category, A0–C2) on the
  // shared engine app/conversacion-clasica. Every shared-file edit sits on the first entry (255);
  // the other nine only take their lesson out of the historical catalog.
  ...[255,254,253,252,251,250,249,248,247,246].map((id,i)=>({
    id,path:`/${['el-tribunal-de-las-cosas-pequenas','un-dia-sin-pantallas','el-billete-ganador','resenas-de-una-estrella','el-consultorio-sentimental','mi-yo-de-2035','tradiciones-que-nadie-entiende','el-dia-que-todo-salio-mal','el-restaurante-imposible','speed-dating-de-personajes'][i]}`,files:i?/^$/:/^(?:app\/conversacion-clasica\/|app\/(?:speed-dating-de-personajes|el-restaurante-imposible|el-dia-que-todo-salio-mal|tradiciones-que-nadie-entiende|mi-yo-de-2035|el-consultorio-sentimental|resenas-de-una-estrella|el-billete-ganador|un-dia-sin-pantallas|el-tribunal-de-las-cosas-pequenas)\/|public\/conversation-classics\/(?:speed-dating-de-personajes|el-restaurante-imposible|el-dia-que-todo-salio-mal|tradiciones-que-nadie-entiende|mi-yo-de-2035|el-consultorio-sentimental|resenas-de-una-estrella|el-billete-ganador|un-dia-sin-pantallas|el-tribunal-de-las-cosas-pequenas)\.webp$|scripts\/covers\/art\/(?:speed-dating-de-personajes|el-restaurante-imposible|el-dia-que-todo-salio-mal|tradiciones-que-nadie-entiende|mi-yo-de-2035|el-consultorio-sentimental|resenas-de-una-estrella|el-billete-ganador|un-dia-sin-pantallas|el-tribunal-de-las-cosas-pequenas)\.webp$|public\/conversation-previews\/2(?:4[6-9]|5[0-5])\.mp4$|tests\/clasicas-(?:conversacion|routes)\.test\.mjs$|scripts\/(?:check-clasicas|question-index|record-clasica-preview|clasicas-content)\.mjs$|docs\/audits\/clasicas-conversacion-english-additions-20261102\.json$)/,
    edits:i?{}:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,n)=>/^  \{id:(24[6-9]|25[0-5]),/.test(line)?[n]:[]);
        assert.equal(at.length,10,'ten classic conversation catalog entries');
        assert.deepEqual(at,at.map((_,k)=>at[0]+k),'the ten entries sit together');lines.splice(at[0],10);return lines.join('\n');
      },[',244,245,246,247,248,249,250,251,252,253,254,255],',',244,245],']],
      'app/conversation-preview-videos.ts':[[',244,245,246,247,248,249,250,251,252,253,254,255]);',',244,245]);']],
      'scripts/covers/clasicas.mjs':[text=>{
        const at=text.indexOf('  // 2026-11-02: the ten classic question banks');assert.ok(at>0,'classic cover block');
        const end=text.indexOf('];',at);return text.slice(0,at)+text.slice(end);
      }],
      'scripts/check-english-copy.mjs':[["\n  'docs/audits/clasicas-conversacion-english-additions-20261102.json',",'']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/clasicas-conversacion.test.mjs']);\n",''],["'tests/lesson-reports-routes.test.mjs','tests/clasicas-routes.test.mjs']","'tests/lesson-reports-routes.test.mjs']"]],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 329);','assert.equal(lessons.length, 319);'],['244,245,246,247,248,249,250,251,252,253,254,255].includes(lesson.id)','244,245].includes(lesson.id)'],["l.levels?.includes('A0')).length,31);","l.levels?.includes('A0')).length,21);"],['assert.equal(a1Lessons.length, 89);','assert.equal(a1Lessons.length, 79);'],["relative.startsWith('app/conversacion-clasica/')||relative.startsWith('app/speed-dating-de-personajes/')||relative.startsWith('app/el-restaurante-imposible/')||relative.startsWith('app/el-dia-que-todo-salio-mal/')||relative.startsWith('app/tradiciones-que-nadie-entiende/')||relative.startsWith('app/mi-yo-de-2035/')||relative.startsWith('app/el-consultorio-sentimental/')||relative.startsWith('app/resenas-de-una-estrella/')||relative.startsWith('app/el-billete-ganador/')||relative.startsWith('app/un-dia-sin-pantallas/')||relative.startsWith('app/el-tribunal-de-las-cosas-pequenas/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/307(?:<!-- -->|\\s)+resultados/);assert.match(html,/322(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/297(?:<!-- -->|\\s)+resultados/);assert.match(html,/312(?:<!-- -->|\\s)+clases totales/);']],
    },
  })),
  {
    // 2026-11-01: El consorcio (A0–C2), a PRO 3D apartment building in Buenos Aires, wired like Vuelo cancelado.
    id:245,path:'/el-consorcio',files:/^(?:app\/el-consorcio\/|app\/escucha-3d\/content\/consorcio\/|public\/el-consorcio\/|public\/audio\/escucha-3d\/consorcio-|tests\/el-consorcio\.test\.mjs$|scripts\/check-consorcio\.mjs$|docs\/audits\/el-consorcio-english-additions-20261101\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:245,')&&line.includes('path:"/el-consorcio"')?[i]:[]);
        assert.equal(at.length,1,'one el consorcio catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',237,238,240,241,242,243,244,245],',',237,238,240,241,242,243,244],']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/el-consorcio.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 319);','assert.equal(lessons.length, 318);'],['238,240,242,243,244,245].includes(lesson.id)','238,240,242,243,244].includes(lesson.id)'],["l.levels?.includes('A0')).length,21);","l.levels?.includes('A0')).length,20);"],['assert.equal(a1Lessons.length, 79);','assert.equal(a1Lessons.length, 78);'],["relative.startsWith('app/el-consorcio/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/297(?:<!-- -->|\\s)+resultados/);assert.match(html,/312(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/296(?:<!-- -->|\\s)+resultados/);assert.match(html,/311(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-10-31: Vuelo cancelado (A0–C2), a PRO 3D airport at night, wired like Más allá.
    id:244,path:'/vuelo-cancelado',files:/^(?:app\/vuelo-cancelado\/|app\/escucha-3d\/content\/vuelo\/|public\/vuelo-cancelado\/|public\/audio\/escucha-3d\/vuelo-|tests\/vuelo-cancelado\.test\.mjs$|scripts\/check-vuelo\.mjs$|docs\/audits\/vuelo-cancelado-english-additions-20261031\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:244,')&&line.includes('path:"/vuelo-cancelado"')?[i]:[]);
        assert.equal(at.length,1,'one vuelo cancelado catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',237,238,240,241,242,243,244],',',237,238,240,241,242,243],']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/vuelo-cancelado.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 318);','assert.equal(lessons.length, 317);'],['238,240,242,243,244].includes(lesson.id)','238,240,242,243].includes(lesson.id)'],["l.levels?.includes('A0')).length,20);","l.levels?.includes('A0')).length,19);"],['assert.equal(a1Lessons.length, 78);','assert.equal(a1Lessons.length, 77);'],["relative.startsWith('app/vuelo-cancelado/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/296(?:<!-- -->|\\s)+resultados/);assert.match(html,/311(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/295(?:<!-- -->|\\s)+resultados/);assert.match(html,/310(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-10-29: Más allá (A0–C2), a PRO 3D world (hospital intro, Umbral, Cielo, Infierno), wired like Madrid.
    id:243,path:'/mas-alla',files:/^(?:app\/mas-alla\/|app\/escucha-3d\/content\/masalla\/|public\/mas-alla\/|public\/audio\/escucha-3d\/masalla-|tests\/mas-alla\.test\.mjs$|scripts\/check-mas-alla\.mjs$|docs\/audits\/mas-alla-english-additions-20261029\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:243,')&&line.includes('path:"/mas-alla"')?[i]:[]);
        assert.equal(at.length,1,'one más allá catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',237,238,240,241,242,243],',',237,238,240,241,242],']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/mas-alla.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 317);','assert.equal(lessons.length, 316);'],['238,240,242,243].includes(lesson.id)','238,240,242].includes(lesson.id)'],["l.levels?.includes('A0')).length,19);","l.levels?.includes('A0')).length,18);"],['assert.equal(a1Lessons.length, 77);','assert.equal(a1Lessons.length, 76);'],["relative.startsWith('app/mas-alla/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/295(?:<!-- -->|\\s)+resultados/);assert.match(html,/310(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/294(?:<!-- -->|\\s)+resultados/);assert.match(html,/309(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-10-22: Madrid infectada (A0–C2), a PRO 3D world in ten zones, wired like the feria.
    id:242,path:'/madrid-infectada',files:/^(?:app\/madrid-infectada\/|app\/escucha-3d\/content\/madrid\/|public\/madrid-infectada\/|public\/audio\/escucha-3d\/madrid-|tests\/madrid-infectada\.test\.mjs$|scripts\/check-madrid\.mjs$|docs\/audits\/madrid-infectada-english-additions-20261022\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:242,')&&line.includes('path:"/madrid-infectada"')?[i]:[]);
        assert.equal(at.length,1,'one madrid catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',237,238,240,241,242],',',237,238,240,241],']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/madrid-infectada.test.mjs']);\n",'']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 316);','assert.equal(lessons.length, 315);'],['238,240,242].includes(lesson.id)','238,240].includes(lesson.id)'],["l.levels?.includes('A0')).length,18);","l.levels?.includes('A0')).length,17);"],['assert.equal(a1Lessons.length, 76);','assert.equal(a1Lessons.length, 75);'],["relative.startsWith('app/madrid-infectada/')||",'']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/294(?:<!-- -->|\\s)+resultados/);assert.match(html,/309(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/293(?:<!-- -->|\\s)+resultados/);assert.match(html,/308(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    // 2026-10-20: the grammar course in order (G001–G236). Its data names the A0 first class.
    id:300,path:'/spanish-grammar-lessons#course',files:/^(?:app\/grammar-classroom\/(?:curriculum\.ts|course\.ts|GrammarCourse\.tsx|course\.module\.css|live\/progress\.ts)$|tests\/grammar-course\.test\.mjs$|docs\/curriculum\/)/,
    edits:{
      // The course classes (ids above 300) arrive in batches: these steps undo every batch at once.
      'app/grammar-classroom/catalog.ts':[text=>text.replace(/^  \[3\d\d, .*\n/gm,'').replace(/(const addedAt: Record<number, string> = \{ 239: '2026-10-14')(?:, 3\d\d: '[\d-]+')+ \};/,'$1 };')],
      'app/lesson-catalog.ts':[text=>text.replace("// place at the end of the sequence so no other grammar class is renumbered. The course\n// classes written since 2026-10-20 (ids above 300) follow it in their course order.\nconst sequenceLevel = (lesson:LessonSource) => lesson.id === 239 || lesson.id > 300 ? 99 : levelOrder[lesson.level] ?? 99;","// place at the end of the sequence so no other grammar class is renumbered.\nconst sequenceLevel = (lesson:LessonSource) => lesson.id === 239 ? 99 : levelOrder[lesson.level] ?? 99;")],
      'tests/level-cleanup.test.mjs':[text=>text.replace("'app/conversation-families/types.ts','app/lesson-catalog.ts','app/grammar-classroom/curriculum.ts'].includes(relative);","'app/conversation-families/types.ts','app/lesson-catalog.ts'].includes(relative);"),text=>text.replace(/assert\.equal\(lessons\.length, \d+\);/,'assert.equal(lessons.length, 132);').replace(/assert\.equal\(a1Lessons\.length, \d+\);/,'assert.equal(a1Lessons.length, 43);')],
      'tests/grammar-classroom.test.mjs':[text=>text.replace(/ assert\.equal\(grammar\.length,\d+\);\n for\(const id of \[230,231,232,233,234,235,239(?:,3\d\d)*\]\)\{/,' assert.equal(grammar.length,58);\n for(const id of [230,231,232,233,234,235,239]){').replace(/ assert\.equal\(new Set\(grammar\.map\(l=>l\.id\)\)\.size,\d+\);/,' assert.equal(new Set(grammar.map(l=>l.id)).size,58);')],
      'tests/teacher-access.test.mjs':[text=>text.replace(/ assert\.equal\(grammar\.length,\d+\);/,' assert.equal(grammar.length,58);')],
      'tests/rendered-html.test.mjs':[text=>text.replace(/assert\.match\(html,\/\d+ clases\/\);/,'assert.match(html,/58 clases/);').replace(/assert\.match\(html,\/\d+\(\?:<!-- -->\|\\s\)\+resultados\/\);assert\.match\(html,\/\d+\(\?:<!-- -->\|\\s\)\+clases totales\/\);/,'assert.match(html,/110(?:<!-- -->|\\s)+resultados/);assert.match(html,/125(?:<!-- -->|\\s)+clases totales/);')],
    },
  },
  {
    // 2026-10-21: La feria de Villaluz (LES-001), an A2 PRO 3D world, wired like the hospital.
    id:241,path:'/la-feria-de-villaluz',files:/^(?:app\/la-feria-de-villaluz\/|app\/escucha-3d\/content\/feria\/|public\/la-feria-de-villaluz\/|public\/audio\/escucha-3d\/feria-|tests\/la-feria-de-villaluz\.test\.mjs$|tests\/feria-look-contract\.test\.mjs$|scripts\/check-feria\.mjs$|scripts\/export-feria-announcements\.mjs$|scripts\/qa-feria-browser\.mjs$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:241,')&&line.includes('path:"/la-feria-de-villaluz"')?[i]:[]);
        assert.equal(at.length,1,'one feria catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',237,238,240,241],',',237,238,240],']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/la-feria-de-villaluz.test.mjs','tests/feria-look-contract.test.mjs']);\n",'']],
    },
  },
  {
    id:240,path:'/hospital-san-casi-vivo',files:/^(?:app\/hospital-san-casi-vivo\/|app\/escucha-3d\/content\/hospital\/|public\/hospital-san-casi-vivo\/|public\/audio\/escucha-3d\/hospital-|tests\/hospital-san-casi-vivo\.test\.mjs$|scripts\/check-hospital\.mjs$|docs\/audits\/hospital-a0-english-additions-20261015\.json$)/,
    edits:{
      // 2026-10-16: the casino (237) and the forest (226) gained an authored A0 level.
      'app/lesson-catalog.ts':[text=>text.split('\n').map(line=>line.startsWith('  {id:237,')||line.startsWith('  {id:226,')?line.replace('levels:["A0","A1","A2","B1","B2","C1","C2"],displayLevel:"A0–C2"','levels:["A1","A2","B1","B2","C1","C2"],displayLevel:"A1–C2"').replace('tag:"MODO PLAY · 3D · 12 ZONAS · A0–C2"','tag:"MODO PLAY · 3D · 12 ZONAS · A1–C2"'):line).join('\n'),text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:240,')&&line.includes('path:"/hospital-san-casi-vivo"')?[i]:[]);
        assert.equal(at.length,1,'one hospital catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',227,228,229,237,238,240],',',227,228,229,237,238],']],
      'tests/level-cleanup.test.mjs':[["[223,226,227,228,229,236,237,238,240].includes(lesson.id)","[223,227,228,229,236,238,240].includes(lesson.id)"],["assert.equal(lessons.filter(l=>l.levels?.includes('A0')).length,9);","assert.equal(lessons.filter(l=>l.levels?.includes('A0')).length,7);"],["relative.startsWith('app/marketing-de-casinos/')||relative.startsWith('app/bosque-de-los-hongos-gigantes/')||",""],['assert.equal(lessons.length, 132);','assert.equal(lessons.length, 131);'],['assert.equal(a1Lessons.length, 43);','assert.equal(a1Lessons.length, 41);'],["[223,227,228,229,236,238,240].includes(lesson.id)","[223,227,228,229,236,238].includes(lesson.id)"],["assert.equal(lessons.filter(l=>l.levels?.includes('A0')).length,7);","assert.equal(lessons.filter(l=>l.levels?.includes('A0')).length,6);"],["relative.startsWith('app/el-reino-de-la-rosa-dormida/')||relative.startsWith('app/hospital-san-casi-vivo/')||","relative.startsWith('app/el-reino-de-la-rosa-dormida/')||"]],
      'tests/rendered-html.test.mjs':[['assert.match(html,/110(?:<!-- -->|\\s)+resultados/);assert.match(html,/125(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/109(?:<!-- -->|\\s)+resultados/);assert.match(html,/124(?:<!-- -->|\\s)+clases totales/);']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/hospital-san-casi-vivo.test.mjs']);\n",'']],
    },
  },
  {
    id:239,path:'/gramatica/clase-inicial',files:/^(?:app\/grammar-classroom\/live\/lessons\/g239\.ts$|app\/grammar-classroom\/live\/audio\/|public\/audio\/grammar-live\/|public\/grammar-classroom\/previews\/clase-inicial\.webp$|scripts\/generate-grammar-live-audio\.py$|\.github\/workflows\/grammar-live-audio\.yml$|docs\/audits\/grammar-live-a0-english-additions-20261014\.json$|public\/grammar-thumbnails\/|scripts\/grammar-thumbnails\/)/,
    edits:{
      // 2026-10-15: grammar thumbnails redrawn and the first class listed under A1 (display only).
      'app/lesson-catalog.ts':[["image:lesson.category===\"Gram\u00e1tica\"?`/grammar-thumbnails/${lesson.id}.webp`:lessonPreviews[lesson.id]||lesson.image||categoryPreviews[lesson.category]};", "image:lessonPreviews[lesson.id]||lesson.image||categoryPreviews[lesson.category]};"], ["// The first class (239) moved from A0 to the A1 filter on 2026-10-15; it keeps its\n// place at the end of the sequence so no other grammar class is renumbered.\nconst sequenceLevel = (lesson:LessonSource) => lesson.id === 239 ? 99 : levelOrder[lesson.level] ?? 99;\n", ''], ["  .sort((a,b) => sequenceLevel(a) - sequenceLevel(b) ||", "  .sort((a,b) => (levelOrder[a.level] ?? 99) - (levelOrder[b.level] ?? 99) ||"]],
      'app/grammar-classroom/catalog.ts':[["  [239, 'A1', 'ser-estar', 'clase-inicial', 'Clase inicial: tu primer «hola» en español', 'El abecedario, yo / tú / vos, «soy» y «estoy»: lo justo para tu primera charla con tus abuelos argentinos.', 50, []],\n] as const;\n/** When each addition reached the library (the «Nuevo» badge). */\nconst addedAt: Record<number, string> = { 239: '2026-10-14' };","] as const;"],["news:{addedAt:addedAt[id] ?? '2026-10-07',featured:true}","news:{addedAt:'2026-10-07',featured:true}"]],
      'tests/grammar-classroom.test.mjs':[[' assert.equal(grammar.length,58);\n for(const id of [230,231,232,233,234,235,239]){',' assert.equal(grammar.length,57);\n for(const id of [230,231,232,233,234,235]){'],[' assert.equal(new Set(grammar.map(l=>l.id)).size,58);',' assert.equal(new Set(grammar.map(l=>l.id)).size,57);']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 131);','assert.equal(lessons.length, 130);'],["['app/grammar-classroom/catalog.ts','app/grammar-classroom/live/LiveClassroom.tsx','app/grammar-classroom/live/lessons/g239.ts','app/argentina/layout.tsx'","['app/argentina/layout.tsx'"]],
      'tests/teacher-access.test.mjs':[[' assert.equal(grammar.length,58);',' assert.equal(grammar.length,57);']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/58 clases/);','assert.match(html,/57 clases/);'],['assert.match(html,/109(?:<!-- -->|\\s)+resultados/);assert.match(html,/124(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/108(?:<!-- -->|\\s)+resultados/);assert.match(html,/123(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    id:238,path:'/el-reino-de-la-rosa-dormida',files:/^(?:app\/el-reino-de-la-rosa-dormida\/|public\/reino\/|tests\/reino-[^/]*\.test\.mjs$|scripts\/qa-reino-browser\.mjs$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:238,')&&line.includes('path:"/el-reino-de-la-rosa-dormida"')?[i]:[]);
        assert.equal(at.length,1,'one Valdoria catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',227,228,229,237,238],',',227,228,229,237],']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 130);','assert.equal(lessons.length, 129);'],['assert.equal(a1Lessons.length, 41);','assert.equal(a1Lessons.length, 40);']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/108(?:<!-- -->|\\s)+resultados/);assert.match(html,/123(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/107(?:<!-- -->|\\s)+resultados/);assert.match(html,/122(?:<!-- -->|\\s)+clases totales/);']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/reino-engine.test.mjs','tests/reino-movement.test.mjs','tests/reino-world.test.mjs','tests/reino-integration.test.mjs']);\n",'']],
    },
  },
  {
    id:237,path:'/marketing-de-casinos',files:/^(?:app\/marketing-de-casinos\/|public\/marketing-de-casinos\/|tests\/casino-marketing-b1\.test\.mjs$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{
        const lines=text.split('\n');
        const at=lines.flatMap((line,i)=>line.startsWith('  {id:237,')&&line.includes('path:"/marketing-de-casinos"')?[i]:[]);
        assert.equal(at.length,1,'one casino marketing catalog entry');lines.splice(at[0],1);return lines.join('\n');
      },[',227,228,229,237],',',227,228,229],']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 129);','assert.equal(lessons.length, 128);'],['assert.equal(a1Lessons.length, 40);','assert.equal(a1Lessons.length, 39);']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/107(?:<!-- -->|\\s)+resultados/);assert.match(html,/122(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/106(?:<!-- -->|\\s)+resultados/);assert.match(html,/121(?:<!-- -->|\\s)+clases totales/);']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/casino-marketing-b1.test.mjs']);\n",'']],
    },
  },
  {
    id:236,path:'/the-sound-map',files:/^(?:app\/the-sound-map\/|public\/(?:the-sound-map|audio\/the-sound-map)\/|tests\/sound-map[^/]*\.test\.mjs$|scripts\/generate-sound-map-audio\.py$)/,
    edits:{
      'tests/rendered-html.test.mjs':[['assert.match(html,/106(?:<!-- -->|\\s)+resultados/);assert.match(html,/121(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/105(?:<!-- -->|\\s)+resultados/);assert.match(html,/120(?:<!-- -->|\\s)+clases totales/);']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/sound-map.test.mjs','tests/sound-map-ui.test.mjs','tests/sound-map-page-ui.test.mjs','tests/sound-map-audio-ui.test.mjs']);\n",'']],
      'app/lesson-catalog.ts':[text=>{const lines=text.split('\n');const at=lines.flatMap((line,i)=>line.startsWith('  {"id":236,')&&line.includes('"path":"/the-sound-map"')?[i]:[]);assert.equal(at.length,1,'one sound map entry');lines.splice(at[0],1);return lines.join('\n');},['"Escucha":[130,131,105,28,132,133,134,135,236],','"Escucha":[130,131,105,28,132,133,134,135],']],
    },
  },
  // Owner-requested country atlases. Exact inversions preserve every historical byte.
  {
    id:227,path:'/suecia',files:/^(?:app\/(?:country-atlas|suecia|argentina|espana)\/|public\/country-atlas\/|tests\/country-atlas[^/]*\.test\.mjs$)/,
    edits:{
      'tests/rendered-html.test.mjs':[['assert.match(html,/114(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/111(?:<!-- -->|\\s)+clases totales/);']],

      'app/lesson-catalog.ts':[text=>{const lines=text.split('\n');for(const [id,path] of [[227,'/suecia'],[228,'/argentina'],[229,'/espana']]){const at=lines.flatMap((line,i)=>line.startsWith(`  {"id":${id},`)&&line.includes(`"path":"${path}"`)?[i]:[]);assert.equal(at.length,1,'one country catalog entry');lines.splice(at[0],1);}return lines.join('\n');},[', 39, 210, 227, 228, 229]);',', 39, 210]);'],[',136,223,226,227,228,229],',',136,223,226],']],
      'app/conversation-families/ConversationFamily.tsx':[["export function ConversationFamily<const Level extends CEFRLevel>({ id, title, levels, defaultLevel, children, bilingual = false }: {\n  id: string; title: string; levels: readonly Level[]; defaultLevel: Level; bilingual?: boolean;\n  children: (level: Level) => ReactNode;\n", "export function ConversationFamily({ id, title, levels, defaultLevel, children }: {\n  id: string; title: string; levels: readonly CEFRLevel[]; defaultLevel: CEFRLevel;\n  children: (level: CEFRLevel) => ReactNode;\n"], ["  const snapshot = useCallback(() => resolveConversationLevel({availableLevels: levels, defaultLevel}, new URLSearchParams(window.location.search).get('level')) as Level, [levels, defaultLevel]);\n", "  const snapshot = useCallback(() => resolveConversationLevel({availableLevels: levels, defaultLevel}, new URLSearchParams(window.location.search).get('level')), [levels, defaultLevel]);\n"], ["      <div className=\"cf-family-title\"><span>{bilingual ? 'CONVERSACIÓN / CONVERSATION' : 'CONVERSACIÓN'}</span><strong>{title}</strong></div>\n", "      <div className=\"cf-family-title\"><span>CONVERSACIÓN</span><strong>{title}</strong></div>\n"], ["        <span>{bilingual ? 'Nivel / Level' : 'Nivel'}</span>\n", "        <span>Nivel</span>\n"]]
    }
  },
  {id:228,path:'/argentina',files:/^app\/argentina\//,edits:{}},
  {id:229,path:'/espana',files:/^app\/espana\//,edits:{}},

  {
    id:226,path:'/bosque-de-los-hongos-gigantes',
    files:/^(?:app\/bosque-de-los-hongos-gigantes\/|app\/conversation-vocabulary\/|public\/bosque-hongos\/|tests\/bosque-[^/]*\.test\.mjs$|docs\/superpowers\/(?:plans|specs)\/2026-10-04-bosque[^/]*|docs\/audits\/bosque-vocabulary-additions-20261004\.json$)/,
    edits:{
      'app/lesson-catalog.ts':[text=>{const lines=text.split('\n');const at=lines.flatMap((line,i)=>line.startsWith('  {id:226,')&&line.includes('path:"/bosque-de-los-hongos-gigantes"')?[i]:[]);assert.equal(at.length,1,'one forest catalog entry');lines.splice(at[0],1);return lines.join('\n');},[',129,136,223,226],',',129,136,223],']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 118);','assert.equal(lessons.length, 117);'],['assert.equal(a1Lessons.length, 35);','assert.equal(a1Lessons.length, 34);']],
      'tests/rendered-html.test.mjs':[['assert.match(html,/82(?:<!-- -->|\\s)+resultados/);assert.match(html,/111(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/81(?:<!-- -->|\\s)+resultados/);assert.match(html,/110(?:<!-- -->|\\s)+clases totales/);']],
      'package.json':[text=>{const pkg=JSON.parse(text);assert.ok(pkg.scripts['test:bosque']);assert.equal(pkg.devDependencies.jsdom,'^26.1.0');delete pkg.scripts['test:bosque'];delete pkg.devDependencies.jsdom;assert.ok(pkg.scripts.test.includes(' && npm run test:bosque'));pkg.scripts.test=pkg.scripts.test.replace(' && npm run test:bosque','');return JSON.stringify(pkg,null,2)+'\n';}],
      'package-lock.json':[text=>withoutForestTestPackages(text)],
    },
  },
  {
    id:225,path:'/la-entonacion-cambia-todo',
    files:/^(?:app\/la-entonacion-cambia-todo\/|app\/phonetics-family\/|public\/(?:la-entonacion-cambia-todo|audio\/la-entonacion-cambia-todo)\/|tests\/entonacion[^/]*\.test\.mjs$|scripts\/generate-entonacion-audio\.py$|docs\/lessons\/la-entonacion-cambia-todo\.md$)/,
    edits:{
      '.github/workflows/ci-automerge.yml':[text=>{const step='      - name: Install audio verification dependency\n        run: sudo apt-get update -qq && sudo apt-get install -y --no-install-recommends ffmpeg\n\n';assert.equal(text.split(step).length-1,2,'audio dependency for both CI verification jobs');return text.split(step).join('');}],
      'app/lesson-catalog.ts':[text=>{const lines=text.split('\n');const at=lines.flatMap((line,i)=>line.startsWith('  {id:225,')&&line.includes('path:"/la-entonacion-cambia-todo"')?[i]:[]);assert.equal(at.length,1,'one intonation catalog entry');lines.splice(at[0],1);return lines.join('\n');},['"Fonética":[201,202,38,224,225],','"Fonética":[201,202,38,224],']],
      'tests/level-cleanup.test.mjs':[['assert.equal(lessons.length, 117);','assert.equal(lessons.length, 116);'],['assert.equal(a1Lessons.length, 34);','assert.equal(a1Lessons.length, 33);'],["idsFor('Fonética'), [201, 202, 38, 224, 225]","idsFor('Fonética'), [201, 202, 38, 224]"]],
      'tests/rendered-html.test.mjs':[['assert.match(html,/81(?:<!-- -->|\\s)+resultados/);assert.match(html,/110(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/80(?:<!-- -->|\\s)+resultados/);assert.match(html,/109(?:<!-- -->|\\s)+clases totales/);']],
      'scripts/test-worker.mjs':[[" await run(['--test','tests/entonacion.test.mjs','tests/entonacion-ui.test.mjs','tests/hablar-sin-cortar.test.mjs','tests/hablar-sin-cortar-ui.test.mjs','tests/hablar-sin-cortar-assets.test.mjs']);\n",'']],
    },
  },
  {
    id: 224, path: '/hablar-sin-cortar',
    files: /^(?:app\/(?:hablar-sin-cortar|phonetics-family)\/|public\/(?:hablar-sin-cortar|audio\/hablar-sin-cortar)\/|tests\/hablar-sin-cortar[^/]*\.test\.mjs$|scripts\/generate-hablar-audio\.py$|docs\/(?:lessons\/hablar-sin-cortar[^/]*|superpowers\/plans\/2026-10-01-hablar-sin-cortar)\.md$)/,
    edits: {
      'app/lesson-catalog.ts': [text => {
        const lines=text.split('\n'); const at=lines.flatMap((line,i)=>line.startsWith('  {id:224,') && line.includes('path:"/hablar-sin-cortar"')?[i]:[]);
        assert.equal(at.length,1,'one Hablar sin cortar catalog entry'); lines.splice(at[0],1); return lines.join('\n');
      }, ['"Fonética":[201,202,38,224],','"Fonética":[201,202,38],']],
      'app/Library.tsx': [
        ['import { phoneticsFamilyHref } from "./phonetics-family/navigation";\n',''],
        ['    phoneticsFamilyHref(lesson, selectedLevel) || conversationLessonHref(lesson, selectedLevel) ||','    conversationLessonHref(lesson, selectedLevel) ||'],
        ['? phoneticsFamilyHref(lesson, selectedLevel) || conversationLessonHref(lesson, selectedLevel) ||','? conversationLessonHref(lesson, selectedLevel) ||'],
      ],
      'tests/level-cleanup.test.mjs': [
        ['assert.equal(lessons.length, 116);','assert.equal(lessons.length, 115);'],
        ['assert.equal(a1Lessons.length, 33);','assert.equal(a1Lessons.length, 32);'],
        ["idsFor('Fonética'), [201, 202, 38, 224]","idsFor('Fonética'), [201, 202, 38]"],
      ],
      'tests/rendered-html.test.mjs': [['assert.match(html,/80(?:<!-- -->|\\s)+resultados/);assert.match(html,/109(?:<!-- -->|\\s)+clases totales/);','assert.match(html,/79(?:<!-- -->|\\s)+resultados/);assert.match(html,/108(?:<!-- -->|\\s)+clases totales/);']],
    },
  },
  {
    id: 223,
    path: '/noche-abierta',
    files: /^(?:app\/noche-abierta\/|public\/noche-abierta\/|tests\/noche-abierta\.test\.mjs$|scripts\/check-noche-level\.mjs$|docs\/lessons\/noche-abierta-(?:b1|3d-assets)\.md$)/,
    edits: {
      'app/lesson-catalog.ts': [
        text => {
          const lines = text.split('\n');
          const at = lines.flatMap((line, index) => line.startsWith('  {id:223,') && line.includes('path:"/noche-abierta"') ? [index] : []);
          assert.equal(at.length, 1, 'one Noche abierta catalog entry');
          lines.splice(at[0], 1);
          return lines.join('\n');
        },
        [',129,136,223],', ',129,136],'],
      ],
      // Since 2026-10-01 the lesson is listed under every level from A1 to C2.
      'tests/level-cleanup.test.mjs': [['assert.equal(lessons.length, 115);', 'assert.equal(lessons.length, 114);'], ['assert.equal(a1Lessons.length, 32);', 'assert.equal(a1Lessons.length, 31);']],
      'tests/rendered-html.test.mjs': [['assert.match(html,/79(?:<!-- -->|\\s)+resultados/);assert.match(html,/108(?:<!-- -->|\\s)+clases totales/);', 'assert.match(html,/78(?:<!-- -->|\\s)+resultados/);assert.match(html,/107(?:<!-- -->|\\s)+clases totales/);']],
      'scripts/test-worker.mjs': [["await run(['--test','tests/urban-city.test.mjs','tests/noche-abierta.test.mjs']);", "await run(['--test','tests/urban-city.test.mjs']);"]],
      // The 3D street (2026-09-30) adds three.js: remove exactly its lockfile entries.
      'package.json': [[',\n    "three": "0.186.1"\n  },', '\n  },'], ['    "@types/three": "0.186.0",\n', '']],
      'package-lock.json': [text => withoutPackages(text, threePackages, { dependencies: ['three'], devDependencies: ['@types/three'] })],
    },
  },
  {
    // 2026-10-01: Autoestudio, the A1–C2 self-study course. It is not a catalog
    // lesson: one Library entry point, its own routes and a Worker gate for PRO
    // weeks (behaviour covered by tests/autoestudio-*.test.mjs).
    id: null,
    path: '/autoestudio',
    files: /^(?:app\/autoestudio\/|public\/autoestudio\/|public\/audio\/autoestudio\/|tests\/autoestudio-[a-z-]+\.test\.mjs$|scripts\/autoestudio-[a-z-]+\.mjs$|docs\/autoestudio\/)/,
    edits: {
      'app/Library.tsx': [
        ['import AutoestudioLibraryEntry from "./autoestudio/LibraryEntry";\n', ''],
        ['        {view === "Biblioteca" && <AutoestudioLibraryEntry />}\n', ''],
      ],
      'worker/index.ts': [
        ['import { isAutoestudioPath, isPremiumAutoestudioPath } from "../app/autoestudio/access";\n', ''],
        ["  // Autoestudio lets learners record themselves; the audio never leaves the browser.\n  headers.set('Permissions-Policy',isAutoestudioPath(url.pathname)?'camera=(), microphone=(self), geolocation=()':'camera=(), microphone=(), geolocation=()');", "  headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=()');"],
        ['    const autoestudio=isAutoestudioPath(pathname);\n    const premiumAutoestudio=isPremiumAutoestudioPath(pathname);\n', ''],
        ['||premiumBoard||autoestudio||Boolean(lesson);', '||premiumBoard||Boolean(lesson);'],
        ['||(premiumBoard&&!fullAccess)||(premiumAutoestudio&&!fullAccess)) {', '||(premiumBoard&&!fullAccess)) {'],
      ],
      'scripts/protect-client-assets.mjs': [
        ['  // Autoestudio engines carry no lesson bodies: module data arrives only in\n  // the authorized page render (the Worker gates PRO weeks).\n  "app/autoestudio/AutoestudioLanding.tsx",\n  "app/autoestudio/LevelMap.tsx",\n  "app/autoestudio/ModulePlayer.tsx",\n', ''],
      ],
      'scripts/test-worker.mjs': [
        [" await run(['--test','tests/autoestudio-curriculum.test.mjs']);\n", ''],
        [" await run(['--test','tests/autoestudio-routes.test.mjs'],{...process.env,CHESPANISH_TEST_ORIGIN:origin});\n", ''],
      ],
    },
  },
];

// Approved repairs of EXISTING lessons: the lesson stays in every ledger; before
// comparing, its shared-file edits are undone and its display copy is restored.
const OLD_17_ROW = "{id:17,level:\"A2\",category:\"Conversación\",title:\"La Ruleta de Tu Vida\",subtitle:\"17 temas potentes, 51 preguntas diferentes y un desafío argentino\",duration:\"60 min\",tag:\"51 preguntas\",special:true,path:\"/life-roulette\",goals:[\"Responder preguntas A2 con una idea, una razón y un ejemplo\",\"Hablar de experiencias, opiniones y decisiones sin repetir fórmulas\",\"Usar apoyos bilingües y español argentino natural\"],warmup:\"Gira la ruleta y deja que un tema inesperado abra la conversación.\",explanation:\"Una experiencia conversacional A2 con preguntas variadas que invitan a contar, explicar, elegir y reaccionar.\",practice:[],speaking:[],homework:\"\"},";
const NEW_17_ROW = "{id:17,level:\"A2\",levels:[\"A0\",\"A1\",\"A2\",\"B1\",\"B2\",\"C1\",\"C2\"],displayLevel:\"A0–C2\",category:\"Conversación\",title:\"La ruleta de tu vida\",subtitle:\"Gira la ruleta y cae un tema de tu vida: hogar, infancia, amistades, salud, amor, identidad, memoria y azar. Seis temas y treinta preguntas por nivel, de A0 bilingüe a C2\",duration:\"≈ 45 min\",tag:\"Ruleta de temas · A0–C2\",special:true,path:\"/life-roulette\",goals:[\"Hablar de la propia vida con preguntas abiertas a cualquier nivel\",\"Contar experiencias, comparar el antes y el ahora y opinar con ejemplos\",\"Reflexionar sobre identidad, pérdidas, libertad, azar y destino en C1 y C2\"],warmup:\"Gira la ruleta y responde la primera pregunta como si se lo contaras a alguien que acabas de conocer.\",explanation:\"Un escenario pop con una ruleta de seis temas por nivel. Cada tema trae cinco preguntas abiertas con frases de ayuda. A0 y A1 llevan inglés; A2 conserva los temas de la ruleta original.\",practice:[],speaking:[],homework:\"\"},";
const OLD_17 = {"title": "La Ruleta de Tu Vida", "subtitle": "17 temas potentes, 51 preguntas diferentes y un desafío argentino", "duration": "60 min", "tag": "51 preguntas", "goals": ["Responder preguntas A2 con una idea, una razón y un ejemplo", "Hablar de experiencias, opiniones y decisiones sin repetir fórmulas", "Usar apoyos bilingües y español argentino natural"], "warmup": "Gira la ruleta y deja que un tema inesperado abra la conversación.", "explanation": "Una experiencia conversacional A2 con preguntas variadas que invitan a contar, explicar, elegir y reaccionar."};
const NEW_17 = {"title": "La ruleta de tu vida", "subtitle": "Gira la ruleta y cae un tema de tu vida: hogar, infancia, amistades, salud, amor, identidad, memoria y azar. Seis temas y treinta preguntas por nivel, de A0 bilingüe a C2", "duration": "≈ 45 min", "tag": "Ruleta de temas · A0–C2", "goals": ["Hablar de la propia vida con preguntas abiertas a cualquier nivel", "Contar experiencias, comparar el antes y el ahora y opinar con ejemplos", "Reflexionar sobre identidad, pérdidas, libertad, azar y destino en C1 y C2"], "warmup": "Gira la ruleta y responde la primera pregunta como si se lo contaras a alguien que acabas de conocer.", "explanation": "Un escenario pop con una ruleta de seis temas por nivel. Cada tema trae cinco preguntas abiertas con frases de ayuda. A0 y A1 llevan inglés; A2 conserva los temas de la ruleta original."};
const OLD_11_ROW = "{id:11,level:\"C1\",category:\"Conversación\",title:\"Preguntas que dan ganas de hablar\",subtitle:\"16 categorías y 80 preguntas para una conversación avanzada libre\",duration:\"75 min\",tag:\"80 preguntas\",special:true,path:\"/advanced-conversation\",goals:[\"Sostener ideas complejas\",\"Matizar opiniones\",\"Conectar experiencias y argumentos\"],warmup:\"Elige una categoría y una pregunta que realmente te dé ganas de responder.\",explanation:\"Conversación libre de nivel avanzado.\",practice:[],speaking:[],homework:\"\"},";
const NEW_11_ROW = "{id:11,level:\"C1\",levels:[\"A0\",\"A1\",\"A2\",\"B1\",\"B2\",\"C1\",\"C2\"],displayLevel:\"A0–C2\",category:\"Conversación\",title:\"Preguntas que dan ganas de hablar\",subtitle:\"Tiras el dado y sale un tema: tu gente, tus recuerdos, tus decisiones, el dinero, el futuro. Seis temas y treinta preguntas por nivel, de A0 bilingüe a C2\",duration:\"≈ 45 min\",tag:\"Dado de temas · A0–C2\",special:true,path:\"/advanced-conversation\",goals:[\"Hablar de la propia vida con preguntas abiertas a cualquier nivel\",\"Opinar, contar experiencias y justificar elecciones\",\"Sostener ideas complejas y matizar en C1 y C2\"],warmup:\"Tira el dado y responde la primera pregunta como si se lo contaras a un amigo.\",explanation:\"Un cine ilustrado con un dado de seis temas por nivel. Cada tema trae cinco preguntas abiertas con frases de ayuda. A0 y A1 llevan inglés; B2, C1 y C2 conservan el banco avanzado original.\",practice:[],speaking:[],homework:\"\"},";
const OLD_11 = {"subtitle": "16 categorías y 80 preguntas para una conversación avanzada libre", "duration": "75 min", "tag": "80 preguntas", "goals": ["Sostener ideas complejas", "Matizar opiniones", "Conectar experiencias y argumentos"], "warmup": "Elige una categoría y una pregunta que realmente te dé ganas de responder.", "explanation": "Conversación libre de nivel avanzado."};
const NEW_11 = {"subtitle": "Tiras el dado y sale un tema: tu gente, tus recuerdos, tus decisiones, el dinero, el futuro. Seis temas y treinta preguntas por nivel, de A0 bilingüe a C2", "duration": "≈ 45 min", "tag": "Dado de temas · A0–C2", "goals": ["Hablar de la propia vida con preguntas abiertas a cualquier nivel", "Opinar, contar experiencias y justificar elecciones", "Sostener ideas complejas y matizar en C1 y C2"], "warmup": "Tira el dado y responde la primera pregunta como si se lo contaras a un amigo.", "explanation": "Un cine ilustrado con un dado de seis temas por nivel. Cada tema trae cinco preguntas abiertas con frases de ayuda. A0 y A1 llevan inglés; B2, C1 y C2 conservan el banco avanzado original."};
const OLD_216_ROW = "{id:216,level:\"B1\",category:\"Conversación\",conversationMode:\"play\",collection:\"Modo Play\",title:\"Entrenador personal\",subtitle:\"Conviértete en entrenador y dirige una sesión completa con decenas de imperativos afirmativos y negativos\",duration:\"≈ 45 min\",tag:\"MODO PLAY · IMPERATIVO · 8 ESTACIONES · DESAFÍO FINAL\",special:true,path:\"/entrenador-personal\",image:\"/entrenador-personal/hero.webp\",searchAliases:[\"entrenador\",\"gimnasio\",\"imperativo\",\"órdenes\",\"ejercicio\",\"rutina\",\"salud\"],goals:[\"Dar órdenes directas con imperativos afirmativos y negativos\",\"Reaccionar rápidamente ante errores y situaciones de entrenamiento\",\"Dirigir una sesión completa sin recurrir a perífrasis de consejo\"],warmup:\"Soy tu cliente y acabo de llegar al gimnasio. Prepárame para entrenar usando solamente órdenes.\",explanation:\"Una experiencia por estaciones dentro de un gimnasio moderno. El alumno es el entrenador, el profesor es el cliente y cada pantalla provoca nuevas órdenes orales con contadores manuales.\",practice:[],speaking:[\"Prepárame para entrenar desde que entro al gimnasio\",\"Corrige mis errores usando solamente órdenes\",\"Organízame cuatro días de entrenamiento y tres de recuperación\"],homework:\"\"},";
const NEW_216_ROW = "{id:216,level:\"B1\",levels:[\"A0\",\"A1\",\"A2\",\"B1\",\"B2\",\"C1\",\"C2\"],displayLevel:\"A0–C2\",category:\"Conversación\",conversationMode:\"play\",collection:\"Preguntas por categorías\",title:\"Entrenador personal\",subtitle:\"Un circuito de seis estaciones para hablar de deporte, gimnasio, dietas, excusas y clientes difíciles. En la última estación, el alumno es el entrenador\",duration:\"≈ 45 min\",tag:\"MODO PLAY · IMPERATIVO · 8 ESTACIONES · DESAFÍO FINAL\",special:true,path:\"/entrenador-personal\",image:\"/entrenador-personal/hero.webp\",searchAliases:[\"entrenador\",\"gimnasio\",\"imperativo\",\"órdenes\",\"ejercicio\",\"rutina\",\"salud\",\"deporte\",\"fitness\",\"dieta\"],goals:[\"Hablar de deporte, hábitos y salud desde la propia experiencia, de A0 a C2\",\"Opinar, aconsejar y debatir sobre el gimnasio, las redes y la industria del fitness\",\"Dirigir una sesión como entrenador personal con órdenes, correcciones y ánimo\"],warmup:\"¿Qué hiciste hoy para moverte? Cuéntalo como si fuera tu primer informe para tu entrenador personal.\",explanation:\"Un gimnasio ilustrado con un circuito de seis estaciones por nivel. Cada estación es un tema con cinco preguntas: cada respuesta suma una repetición. A0 y A1 llevan inglés, y la última estación convierte al alumno en entrenador personal.\",practice:[],speaking:[\"Cuenta tu historia con el deporte, del colegio a hoy\",\"Defiende qué sale ganando: el gimnasio o el aire libre\",\"Atiende como entrenador a un cliente que hoy no tiene ganas\"],homework:\"\"},";
const OLD_137_SUBTITLE = 'Un banco reutilizable de elecciones que se convierten en razones, cambios de regla, comparaciones, rankings y una vida ideal que hay que defender';
const NEW_137_SUBTITLE = 'Un banco reutilizable de elecciones que se convierten en razones, dilemas con dos condiciones que se suman, comparaciones, rankings y una vida ideal que hay que defender';
const OLD_137_EXPLANATION = 'Banco de 48 elecciones filtrables, con seis rondas de dificultad creciente: decisión instantánea, justificación, doble cambio, descarte, ranking y conversación libre sobre una vida ideal.';
const NEW_137_EXPLANATION = 'Banco de 48 elecciones filtrables, con seis rondas de dificultad creciente: decisión instantánea, justificación, dilema con dos condiciones acumuladas, descarte, ranking y conversación libre sobre una vida ideal.';
const OLD_36_LINE = "  {id:36,level:\"A2\",levels:[\"A2\",\"B1\"],displayLevel:\"A2–B1\",category:\"Conversación\",countrySequence:2,searchAliases:[\"USA\",\"United States\",\"US\",\"EEUU\",\"Estados Unidos\"],title:\"ESTADOS UNIDOS\",subtitle:\"50 estados. 50 formas de vivir.\",duration:\"90+ min\",tag:\"50 estados · 300 preguntas A2/B1\",special:true,path:\"/estados-unidos-a2-b1\",goals:[\"Responder preguntas A2 desde la experiencia propia\",\"Comparar estados y formas de vivir sin necesitar conocimientos previos\",\"Extender una respuesta con una pregunta B1 opcional\"],warmup:\"Elige un estado del mapa y explica qué tipo de vida imaginas allí.\",explanation:\"Un atlas interactivo basado en fronteras estatales reales. Los 50 estados —con Alaska y Hawái en recuadros— abren preguntas A2, comparaciones personales, modos de decisión y un cierre para diseñar tus Estados Unidos.\",practice:[],speaking:[],homework:\"Diseña tus Estados Unidos: un estado para vivir, trabajar, viajar, comer y retirarte.\"},";
const NEW_36_LINE = "  {id:36,level:\"A2\",levels:[\"A0\",\"A1\",\"A2\",\"B1\"],displayLevel:\"A0–B1\",category:\"Conversación\",countrySequence:2,searchAliases:[\"USA\",\"United States\",\"US\",\"EEUU\",\"Estados Unidos\"],title:\"ESTADOS UNIDOS\",subtitle:\"Un viaje en 3D por seis estados.\",duration:\"90+ min\",tag:\"3D · 6 estados · 30 lugares · A0–B1\",special:true,path:\"/estados-unidos-a2-b1\",goals:[\"Conversar con personajes en treinta lugares reales de Estados Unidos\",\"Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1\",\"Comprender una escucha por estado y comparar formas de vivir\"],warmup:\"Elige un estado del mapa y explica qué tipo de vida imaginas allí.\",explanation:\"Un mundo 3D con Florida, Nueva York, California, Texas, Hawái y Colorado. En cada estado caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El atlas de los 50 estados sigue disponible.\",practice:[],speaking:[],homework:\"Diseña tus Estados Unidos: un estado para vivir, trabajar, viajar, comer y retirarte.\"},";
const OLD_36_GOALS = ["Responder preguntas A2 desde la experiencia propia","Comparar estados y formas de vivir sin necesitar conocimientos previos","Extender una respuesta con una pregunta B1 opcional"];
const NEW_36_GOALS = ["Conversar con personajes en treinta lugares reales de Estados Unidos","Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1","Comprender una escucha por estado y comparar formas de vivir"];
const OLD_36_EXPLANATION = "Un atlas interactivo basado en fronteras estatales reales. Los 50 estados —con Alaska y Hawái en recuadros— abren preguntas A2, comparaciones personales, modos de decisión y un cierre para diseñar tus Estados Unidos.";
const NEW_36_EXPLANATION = "Un mundo 3D con Florida, Nueva York, California, Texas, Hawái y Colorado. En cada estado caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El atlas de los 50 estados sigue disponible.";
const OLD_210_HEAD = '{id:210,level:"B1",category:"Conversación",countrySequence:1,searchAliases:["Mexico","México","mexicano","mexicana"],title:"MÉXICO",subtitle:"32 estados y entidades para descubrir México mientras hablas de tu propia vida",duration:"90+ min",tag:"32 territorios · conversación B1",';
const NEW_210_HEAD = '{id:210,level:"B1",levels:["A0","A1","A2","B1"],displayLevel:"A0–B1",category:"Conversación",countrySequence:1,searchAliases:["Mexico","México","mexicano","mexicana"],title:"MÉXICO",subtitle:"Un viaje en 3D por cuatro estados.",duration:"90+ min",tag:"3D · 4 estados · 20 lugares · A0–B1",';
const OLD_210_GOALS = ["Comparar formas de vivir usando experiencias personales","Explicar preferencias sobre vivienda, trabajo, movilidad y tiempo libre","Diseñar un México ideal con decisiones justificadas"];
const NEW_210_GOALS = ["Conversar con personajes en veinte lugares reales de México","Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1","Comprender una escucha por estado y comparar formas de vivir"];
const OLD_210_EXPLANATION = "Un mapa vectorial interactivo de las 31 entidades federativas y Ciudad de México. Cada territorio abre contexto breve, vocabulario, cinco preguntas B1 y repreguntas opcionales que no exigen conocimientos previos.";
const NEW_210_EXPLANATION = "Un mundo 3D con Ciudad de México, Jalisco, Oaxaca y Quintana Roo. En cada estado caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El mapa de las 32 entidades sigue disponible.";
const OLD_32_HEAD = "{id:32,level:\"B1\",levels:[\"A1\",\"B1\"],displayLevel:\"A1 · B1\",category:\"Conversación\",title:\"Reino Unido en Relieve\",subtitle:\"12 territorios y 48 lugares reales con recorridos de conversación A1 y B1\",duration:\"90+ min\",tag:\"12 territorios · 48 lugares\",";
const NEW_32_HEAD = "{id:32,level:\"B1\",levels:[\"A0\",\"A1\",\"A2\",\"B1\"],displayLevel:\"A0–B1\",category:\"Conversación\",title:\"Reino Unido en Relieve\",subtitle:\"Un viaje en 3D por las cuatro naciones.\",duration:\"90+ min\",tag:\"3D · 4 naciones · 20 lugares · A0–B1\",";
const OLD_32_GOALS = ["Ubicar las cuatro naciones y las nueve regiones oficiales de Inglaterra", "Elegir lugares, preguntar dónde están y expresar gustos en A1", "Comparar lugares y justificar decisiones en B1"];
const NEW_32_GOALS = ["Conversar con personajes en veinte lugares reales del Reino Unido", "Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1", "Comprender una escucha por nación y comparar formas de vivir"];
const OLD_32_EXPLANATION = "Una expedición conversacional por las doce áreas ITL1 del Reino Unido: cada territorio abre cuatro lugares reales y preguntas diferentes según el nivel, con vocabulario y apoyos bilingües.";
const NEW_32_EXPLANATION = "Un mundo 3D con Inglaterra, Escocia, Gales e Irlanda del Norte. En cada nación caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El mapa en relieve de las doce áreas sigue disponible.";
const OLD_33_ROW = "{id:33,level:\"B1\",category:\"Conversación\",title:\"Irlanda en Relieve\",subtitle:\"26 condados, 104 lugares reales y 260 detonadores para descubrir la República de Irlanda condado por condado\",duration:\"90+ min\",tag:\"260 preguntas\",special:true,path:\"/irlanda-en-relieve\",goals:[\"Sostener respuestas B1 con razones, ejemplos y comparaciones\",\"Distinguir los 26 condados de la República y sus cuatro provincias históricas\",\"Hablar de costa, lengua irlandesa, vivienda, turismo, patrimonio, movilidad y vida rural\"],warmup:\"Elige un condado en el mapa real y anticipa qué decisión local podría aparecer allí.\",explanation:\"Una expedición conversacional por los 26 condados tradicionales de la República de Irlanda: cada territorio abre cuatro lugares concretos, una pregunta propia y seis preguntas centrales para desarrollar respuestas B1.\",practice:[],speaking:[],homework:\"\"}";
const NEW_33_ROW = "{id:33,level:\"B1\",levels:[\"A0\",\"A1\",\"A2\",\"B1\"],displayLevel:\"A0–B1\",category:\"Conversación\",title:\"Irlanda en Relieve\",subtitle:\"Un viaje en 3D por Dublín, Galway, Kerry y Cork.\",duration:\"90+ min\",tag:\"3D · 4 regiones · 20 lugares · A0–B1\",special:true,path:\"/irlanda-en-relieve\",goals:[\"Conversar con personajes en veinte lugares reales de Irlanda\",\"Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1\",\"Comprender una escucha por región y comparar formas de vivir\"],warmup:\"Elige una región en el mapa y di qué lugar quieres visitar.\",explanation:\"Un mundo 3D con Dublín, Galway y Connemara, Kerry y Cork. En cada región caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El mapa en relieve de los 26 condados sigue disponible.\",practice:[],speaking:[],homework:\"\"}";
const OLD_25_ROW = "{id:25,level:\"B1\",category:\"Conversación\",title:\"Israel en Capas\",subtitle:\"14 destinos y lentes culturales, 98 preguntas B1 y un mapa para pensar hablando\",duration:\"90+ min\",tag:\"98 preguntas\",special:true,path:\"/israel-en-capas\",goals:[\"Comparar lugares, ritmos de vida y perspectivas culturales\",\"Explicar opiniones con razones, ejemplos y matices\",\"Usar vocabulario B1 para hablar de paisajes, idiomas, comida, comunidad e innovación\"],warmup:\"Elige un punto del mapa o una lente cultural y explica qué te gustaría descubrir.\",explanation:\"Una clase conversacional por capas: cada destino presenta un dato real y abre preguntas B1 para observar, comparar, tomar postura e imaginar soluciones.\",practice:[],speaking:[],homework:\"\"}";
const NEW_25_ROW = "{id:25,level:\"B1\",levels:[\"A0\",\"A1\",\"A2\",\"B1\"],displayLevel:\"A0–B1\",category:\"Conversación\",title:\"Israel en Capas\",subtitle:\"Un viaje en 3D por Tel Aviv, Jerusalén, el Norte y el Sur.\",duration:\"90+ min\",tag:\"3D · 4 regiones · 20 lugares · A0–B1\",special:true,path:\"/israel-en-capas\",goals:[\"Conversar con personajes en veinte lugares reales de Israel\", \"Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1\", \"Comprender una escucha por región y comparar formas de vivir\"],warmup:\"Elige una región en el mapa y di qué lugar quieres visitar.\",explanation:\"Un mundo 3D con Tel Aviv y Jaffa, Jerusalén, el Norte y el Sur. En cada región caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El mapa de las 14 estaciones en capas sigue disponible.\",practice:[],speaking:[],homework:\"\"}";
const OLD_24_ROW = "{id:24,level:\"A1\",category:\"Conversación\",title:\"Indonesia Fantástica\",subtitle:\"38 provincias reales, 380 preguntas y recursos bilingües para hablar desde cero\",duration:\"75+ min\",tag:\"380 preguntas\",special:true,path:\"/indonesia-fantastica\",goals:[\"Responder preguntas simples desde el primer minuto\",\"Usar wordbanks bilingües sin frenar la conversación\",\"Hablar de lugares, comida, cultura, naturaleza y planes de viaje reales\"],warmup:\"Elige una provincia o deja que el archipiélago elija por ti.\",explanation:\"Una aventura 1000% conversacional por las 38 provincias reales de Indonesia, con contenido cultural auténtico y una experiencia visual fantástica.\",practice:[],speaking:[],homework:\"\"}";
const NEW_24_ROW = "{id:24,level:\"A1\",levels:[\"A0\",\"A1\",\"A2\",\"B1\"],displayLevel:\"A0–B1\",category:\"Conversación\",title:\"Indonesia Fantástica\",subtitle:\"Un viaje en 3D por Bali, Java, Sumatra y Komodo.\",duration:\"75+ min\",tag:\"3D · 4 regiones · 20 lugares · A0–B1\",special:true,path:\"/indonesia-fantastica\",goals:[\"Conversar con personajes en veinte lugares reales de Indonesia\", \"Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1\", \"Comprender una escucha por región y comparar formas de vivir\"],warmup:\"Elige una isla en el mapa y di qué lugar quieres visitar.\",explanation:\"Un mundo 3D con Bali, Java, Sumatra y Komodo con Flores. En cada isla caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El mapa de las 38 provincias sigue disponible.\",practice:[],speaking:[],homework:\"\"}";
const OLD_29_ROW = "{id:29,level:\"B1\",category:\"Conversación\",title:\"Suiza en Relieve\",subtitle:\"26 cantones, 104 lugares reales y 260 detonadores para descubrir una Suiza nada típica\",duration:\"90+ min\",tag:\"260 preguntas\",special:true,path:\"/suiza-en-relieve\",goals:[\"Sostener respuestas B1 con razones y ejemplos\",\"Comparar formas de vivir, lenguas, paisajes y decisiones locales\",\"Usar vocabulario bilingüe para proponer soluciones y expresar matices\"],warmup:\"Elige un cantón en el mapa real y anticipa qué decisión cotidiana podría aparecer allí.\",explanation:\"Una expedición conversacional por los 26 cantones: cada territorio abre cuatro lugares concretos con contexto local, una pregunta propia y seis preguntas centrales para desarrollar respuestas B1.\",practice:[],speaking:[],homework:\"\"}";
const NEW_29_ROW = "{id:29,level:\"B1\",levels:[\"A0\",\"A1\",\"A2\",\"B1\"],displayLevel:\"A0–B1\",category:\"Conversación\",title:\"Suiza en Relieve\",subtitle:\"Un viaje en 3D por Zúrich, Ginebra, el Tesino y los Alpes.\",duration:\"90+ min\",tag:\"3D · 4 regiones · 20 lugares · A0–B1\",special:true,path:\"/suiza-en-relieve\",goals:[\"Conversar con personajes en veinte lugares reales de Suiza\",\"Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1\",\"Comprender una escucha por región y comparar formas de vivir\"],warmup:\"Elige una región en el mapa y di qué lugar quieres visitar.\",explanation:\"Un mundo 3D con Zúrich, Ginebra y el lago Lemán, el Tesino y los Alpes. En cada región caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El mapa en relieve de los 26 cantones sigue disponible.\",practice:[],speaking:[],homework:\"\"}";
const OLD_30_ROW = "{id:30,level:\"A2\",levels:[\"A2\",\"B1\"],displayLevel:\"A2–B1\",category:\"Conversación\",title:\"Australia en Movimiento\",subtitle:\"8 territorios, 48 preguntas nuevas y un atlas 3D investigado con fuentes australianas\",duration:\"90+ min\",tag:\"48 preguntas\",special:true,path:\"/australia-en-movimiento\",goals:[\"Responder preguntas A2 con una idea, una razón y un detalle\",\"Entrar de forma gradual en preguntas B1 simples\",\"Explorar lugares, decisiones y contrastes reales de los ocho territorios australianos\"],warmup:\"Elige un territorio sobre el relieve o deja que Australia elija por ti.\",explanation:\"Una expedición conversacional A2–B1 con mapa 3D por capas, rutas reales, wordbanks bilingües y una animación propia para cada pregunta.\",practice:[],speaking:[],homework:\"\"}";
const NEW_30_ROW = "{id:30,level:\"A2\",levels:[\"A0\",\"A1\",\"A2\",\"B1\"],displayLevel:\"A0–B1\",category:\"Conversación\",title:\"Australia en Movimiento\",subtitle:\"Un viaje en 3D por Sídney, Melbourne, Queensland y el Outback.\",duration:\"90+ min\",tag:\"3D · 4 regiones · 20 lugares · A0–B1\",special:true,path:\"/australia-en-movimiento\",goals:[\"Conversar con personajes en veinte lugares reales de Australia\",\"Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1\",\"Comprender una escucha por región y comparar formas de vivir\"],warmup:\"Elige una región en el mapa y di qué lugar quieres visitar.\",explanation:\"Un mundo 3D con Nueva Gales del Sur, Victoria, Queensland y el Outback. En cada región caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El atlas de los ocho territorios sigue disponible.\",practice:[],speaking:[],homework:\"\"}";
// 2026-10-15: every grammar class got its own teacher-style thumbnail (scripts/grammar-thumbnails)
// and the first class (239) moved from the A0 filter to A1. Display-only: before comparing
// against the historical ledger, the previous shared preview is restored.
const OLD_GRAMMAR_IMAGES = {"3": "/grammar-worlds/verb-city.webp", "18": "/past-b1/surf-indefinido.webp", "23": "/catalog-thumbnails/conditional-multiverse.webp", "31": "/catalog-thumbnails/conditionals-path.webp", "37": "/subjuntivo/alicia-hero.webp", "40": "/previews/noun-studio-v91.webp", "41": "/previews/agreement-studio-v91.webp", "42": "/grammar-worlds/article-gallery.webp", "43": "/grammar-worlds/demonstrative-observatory.webp", "44": "/grammar-worlds/possession-house.webp", "45": "/grammar-worlds/quantity-market.webp", "46": "/grammar-worlds/pronoun-central.webp", "47": "/grammar-worlds/adverb-tower.webp", "48": "/grammar-worlds/verb-city.webp", "106": "/objetos-pronombres/estacion-hero.webp", "107": "/grammar-worlds/verb-city.webp", "110": "/catalog-thumbnails/layers-workshop.webp", "111": "/catalog-thumbnails/sentence-assembly.webp", "112": "/catalog-thumbnails/detail-studio.webp", "113": "/catalog-thumbnails/positions-gallery.webp", "114": "/catalog-thumbnails/second-version-lab.webp", "115": "/catalog-thumbnails/change-line.webp", "116": "/catalog-thumbnails/editor-table.webp", "117": "/catalog-thumbnails/connection-panel.webp", "118": "/catalog-thumbnails/two-readings-archive.webp", "119": "/catalog-thumbnails/action-camera.webp", "140": "/grammar-worlds/verb-city.webp", "141": "/past-b1/surf-perfecto.webp", "142": "/past-b1/surf-indefinido.webp", "143": "/past-b1/surf-imperfecto.webp", "144": "/catalog-thumbnails/future-city.webp", "145": "/la-isla-vota/island-command-table-v1.webp", "146": "/catalog-thumbnails/conditionals-path.webp", "147": "/past-b1/surf-perfecto.webp", "148": "/subjuntivo/alicia-hero.webp", "149": "/subjuntivo/alicia-hero.webp", "150": "/subjuntivo/wonderland-garden.webp", "151": "/subjuntivo/alicia-hero.webp", "152": "/catalog-thumbnails/conditional-multiverse.webp", "153": "/catalog-thumbnails/future-city.webp", "154": "/past-b1/surf-indefinido.webp", "155": "/subjuntivo/wonderland-garden.webp", "156": "/subjuntivo/wonderland-garden.webp", "211": "/grammar-worlds/adverb-tower.webp", "212": "/grammar-worlds/pronoun-central.webp", "213": "/grammar-worlds/adverb-tower.webp", "214": "/catalog-thumbnails/conditionals-path.webp", "217": "/catalog-thumbnails/connection-panel.webp", "218": "/catalog-thumbnails/positions-gallery.webp", "219": "/catalog-thumbnails/conditionals-path.webp", "220": "/catalog-thumbnails/connection-panel.webp", "230": "/grammar-classroom/previews/desde-hace-duracion.webp", "231": "/grammar-classroom/previews/por-para-razones-objetivos.webp", "232": "/grammar-classroom/previews/pasiva-impersonal-informar.webp", "233": "/grammar-classroom/previews/estilo-indirecto-transmitir.webp", "234": "/grammar-classroom/previews/relativos-con-preposicion.webp", "235": "/grammar-classroom/previews/consecuencias-tan-tanto.webp", "239": "/grammar-classroom/previews/clase-inicial.webp"};
const repairs = [
  {
    // 2026-12-08 (Ale): «La ruleta de tu vida» (ID 17, A2 only) moves onto the escenas engine
    // with all seven levels: escena pop, formato ruleta, general life topics. data.ts keeps the
    // original A2 bank and slang cards. Route, ID and access are unchanged.
    id: 17,
    path: '/life-roulette',
    latest: true,
    files: /^(?:app\/life-roulette\/|public\/conversation-classics\/life-roulette\.webp$|public\/conversation-previews\/17\.mp4$|docs\/audits\/ruleta-de-tu-vida-english-additions-20261208\.json$)/,
    restore: {
      levels: [["A0", "A1", "A2", "B1", "B2", "C1", "C2"], undefined],
      displayLevel: ["A0–C2", undefined],
      title: [NEW_17.title, OLD_17.title],
      subtitle: [NEW_17.subtitle, OLD_17.subtitle],
      duration: [NEW_17.duration, OLD_17.duration],
      tag: [NEW_17.tag, OLD_17.tag],
      goals: [NEW_17.goals, OLD_17.goals],
      warmup: [NEW_17.warmup, OLD_17.warmup],
      explanation: [NEW_17.explanation, OLD_17.explanation],
    },
    edits: {
      'app/lesson-catalog.ts': [[NEW_17_ROW, OLD_17_ROW]],
      'scripts/check-english-copy.mjs': [["\n  'docs/audits/ruleta-de-tu-vida-english-additions-20261208.json',", '']],
      'tests/level-cleanup.test.mjs': [
        ["296,297,216,11,17].includes(lesson.id)", "296,297,216,11].includes(lesson.id)"],
        ["l.levels?.includes('A0')).length,53);", "l.levels?.includes('A0')).length,52);"],
        ["assert.equal(a1Lessons.length, 134);", "assert.equal(a1Lessons.length, 133);"],
        ["relative.startsWith('app/advanced-conversation/')||relative.startsWith('app/life-roulette/')||", "relative.startsWith('app/advanced-conversation/')||"],
      ],
    },
  },
  {
    // 2026-12-04 (Ale): the bespoke classics move onto the escenas engine with all seven
    // levels. «Preguntas que dan ganas de hablar» (ID 11, C1 only) now rolls a die of six
    // topics per level: B2, C1 and C2 keep the original bank, A0–B1 are authored anew.
    // Route, ID and access are unchanged.
    id: 11,
    path: '/advanced-conversation',
    latest: true,
    files: /^(?:app\/advanced-conversation\/|public\/conversation-classics\/advanced-conversation\.webp$|docs\/audits\/preguntas-ganas-de-hablar-english-additions-20261204\.json$)/,
    restore: {
      levels: [["A0", "A1", "A2", "B1", "B2", "C1", "C2"], undefined],
      displayLevel: ["A0–C2", undefined],
      subtitle: [NEW_11.subtitle, OLD_11.subtitle],
      duration: [NEW_11.duration, OLD_11.duration],
      tag: [NEW_11.tag, OLD_11.tag],
      goals: [NEW_11.goals, OLD_11.goals],
      warmup: [NEW_11.warmup, OLD_11.warmup],
      explanation: [NEW_11.explanation, OLD_11.explanation],
    },
    edits: {
      'app/lesson-catalog.ts': [[NEW_11_ROW, OLD_11_ROW]],
      'scripts/check-english-copy.mjs': [["\n  'docs/audits/preguntas-ganas-de-hablar-english-additions-20261204.json',", '']],
      'tests/level-cleanup.test.mjs': [
        ["290,291,292,293,294,295,296,297,216,11].includes(lesson.id)", "290,291,292,293,294,295,296,297,216].includes(lesson.id)"],
        ["l.levels?.includes('A0')).length,52);", "l.levels?.includes('A0')).length,51);"],
        ["assert.equal(a1Lessons.length, 133);", "assert.equal(a1Lessons.length, 132);"],
        ["relative.startsWith('app/entrenador-personal/')||relative.startsWith('app/advanced-conversation/')||", "relative.startsWith('app/entrenador-personal/')||"],
      ],
    },
  },
  {
    // 2026-12-03 (Ale): «Entrenador personal» (ID 216) had no conversation questions and a
    // yellowish look. Rebuilt on the escenas engine (app/clasicas-ui/escenas: escena gimnasio,
    // formato circuito) with question banks at every level A0–C2 like IDs 246–255 and 290–291.
    // Route, ID, conversationMode and PRO access are unchanged; the old station component stays
    // in the folder for tests/personal-trainer.test.mjs, which keeps its historical bytes.
    id: 216,
    path: '/entrenador-personal',
    latest: true,
    files: /^(?:app\/entrenador-personal\/|public\/conversation-classics\/entrenador-personal\.webp$|public\/conversation-previews\/216\.mp4$|scripts\/covers\/clasicas\.mjs$|docs\/audits\/entrenador-personal-english-additions-20261203\.json$)/,
    restore: {
      subtitle: ["Un circuito de seis estaciones para hablar de deporte, gimnasio, dietas, excusas y clientes difíciles. En la última estación, el alumno es el entrenador", "Conviértete en entrenador y dirige una sesión completa con decenas de imperativos afirmativos y negativos"],
      warmup: ["¿Qué hiciste hoy para moverte? Cuéntalo como si fuera tu primer informe para tu entrenador personal.", "Soy tu cliente y acabo de llegar al gimnasio. Prepárame para entrenar usando solamente órdenes."],
      explanation: ["Un gimnasio ilustrado con un circuito de seis estaciones por nivel. Cada estación es un tema con cinco preguntas: cada respuesta suma una repetición. A0 y A1 llevan inglés, y la última estación convierte al alumno en entrenador personal.", "Una experiencia por estaciones dentro de un gimnasio moderno. El alumno es el entrenador, el profesor es el cliente y cada pantalla provoca nuevas órdenes orales con contadores manuales."],
      collection: ["Preguntas por categorías", "Modo Play"],
      displayLevel: ["A0–C2", undefined],
      goals: [["Hablar de deporte, hábitos y salud desde la propia experiencia, de A0 a C2", "Opinar, aconsejar y debatir sobre el gimnasio, las redes y la industria del fitness", "Dirigir una sesión como entrenador personal con órdenes, correcciones y ánimo"], ["Dar órdenes directas con imperativos afirmativos y negativos", "Reaccionar rápidamente ante errores y situaciones de entrenamiento", "Dirigir una sesión completa sin recurrir a perífrasis de consejo"]],
      speaking: [["Cuenta tu historia con el deporte, del colegio a hoy", "Defiende qué sale ganando: el gimnasio o el aire libre", "Atiende como entrenador a un cliente que hoy no tiene ganas"], ["Prepárame para entrenar desde que entro al gimnasio", "Corrige mis errores usando solamente órdenes", "Organízame cuatro días de entrenamiento y tres de recuperación"]],
      searchAliases: [["entrenador", "gimnasio", "imperativo", "órdenes", "ejercicio", "rutina", "salud", "deporte", "fitness", "dieta"], ["entrenador", "gimnasio", "imperativo", "órdenes", "ejercicio", "rutina", "salud"]],
      levels: [["A0", "A1", "A2", "B1", "B2", "C1", "C2"], undefined],
    },
    edits: {
      'app/lesson-catalog.ts': [[NEW_216_ROW, OLD_216_ROW]],
      'scripts/check-english-copy.mjs': [["\n  'docs/audits/entrenador-personal-english-additions-20261203.json',", '']],
      'tests/level-cleanup.test.mjs': [
        ["261,264,263,286,287,288,289,290,291,292,216].includes(lesson.id)", "261,264,263,286,287,288,289,290,291,292].includes(lesson.id)"],
        ["l.levels?.includes('A0')).length,46);", "l.levels?.includes('A0')).length,45);"],
        ["assert.equal(a1Lessons.length, 126);", "assert.equal(a1Lessons.length, 125);"],
        ["relative.startsWith('app/dormir-es-un-lujo/')||relative.startsWith('app/entrenador-personal/')||", "relative.startsWith('app/dormir-es-un-lujo/')||"],
      ],
    },
  },
  {
    // 2026-09-30, PR #78: «Uno o el otro» dilemma stage rebuilt with two accumulating conditions
    // (behaviour covered by tests/uno-o-el-otro-dilemmas.test.mjs).
    id: 137,
    path: '/modo-play-uno-o-el-otro',
    files: /^(?:app\/modo-play-uno-o-el-otro\/|app\/play-mode\/(?:PlayShell\.tsx|play-mode\.css)$|tests\/uno-o-el-otro-dilemmas\.test\.mjs$)/,
    restore: {subtitle: [NEW_137_SUBTITLE, OLD_137_SUBTITLE], explanation: [NEW_137_EXPLANATION, OLD_137_EXPLANATION]},
    edits: {
      'app/lesson-catalog.ts': [[`subtitle:"${NEW_137_SUBTITLE}"`, `subtitle:"${OLD_137_SUBTITLE}"`], [`explanation:"${NEW_137_EXPLANATION}"`, `explanation:"${OLD_137_EXPLANATION}"`]],
      'package.json': [['"test:conversation": "node --test tests/uno-o-el-otro-dilemmas.test.mjs ', '"test:conversation": "node --test ']],
    },
  },
  // 2026-10-23 (Ale): every grammar class belongs to exactly one level, the one it has in the course
  // (app/grammar-classroom/curriculum.ts). Seven classes lost their level range; content, route and access are unchanged.
  ...[
    [46,'/la-central-de-las-identidades','{id:46,curriculumOrder:1300,requires:[48,111],level:"A1",','["A1","A2"]','A1–A2'],
    [47,'/la-torre-de-las-coordenadas','{id:47,curriculumOrder:1200,requires:[48,111],level:"A1",','["A1","A2"]','A1–A2'],
    [48,'/la-ciudad-de-los-motores','{id:48,curriculumOrder:700,requires:[40,42],level:"A1",','["A1","A2"]','A1–A2'],
    [106,'/la-estacion-de-los-dos-destinos','{id:106,curriculumOrder:1400,requires:[46,111],level:"A1",','["A1","A2"]','A1 · ampliación A2'],
    [107,'/modo-vs-tiempo-verbal','{id:107,curriculumOrder:800,requires:[48],level:"A1",','["A1","A2","B1","B2","C1"]','A1–C1'],
    [31,'/condicionales-b1','{id:31,curriculumOrder:2000,requires:[18,107],level:"B1",','["B1","B2"]','B1+'],
    [23,'/condicionales','{id:23,curriculumOrder:2300,requires:[31],level:"B2",','["B2","C1"]','B2–C1'],
  ].map(([id,path,head,levels,range])=>{
    const level=head.match(/level:"(..)"/)[1];
    const edits=[[`${head}levels:["${level}"],displayLevel:"${level}"`,`${head}levels:${levels},displayLevel:"${range}"`]];
    if(id===23)edits.push(['tag:"Clase maestra · B2",','tag:"Clase maestra · B2–C1",']);
    return {id,path,latest:true,files:/^(?:public\/grammar-thumbnails\/(?:46|47|48|106|107)\.webp|scripts\/grammar-thumbnails\/data\.mjs|app\/(?:la-central-de-las-identidades|la-torre-de-las-coordenadas|la-ciudad-de-los-motores|modo-vs-tiempo-verbal|condicionales)\/(?:LegacyLesson|layout)\.tsx)$/,
      restore:{levels:[[level],JSON.parse(levels)],displayLevel:[level,range]},edits:{'app/lesson-catalog.ts':edits}};
  }),
  {
    // 2026-10-21: Indonesia (ID 24) became a 3D world like Estados Unidos (four regions, twenty
    // places, A0–B1; behaviour covered by tests/paises-3d.test.mjs). The map of the 38 provinces (A1)
    // stays inside it (?vista=atlas, app/indonesia-fantastica/Atlas.tsx); route, ID and PRO access are unchanged.
    id: 24,
    path: '/indonesia-fantastica',
    // Undone first: it is the latest change to the files it shares (before ID 25).
    latest: true,
    files: /^(?:app\/indonesia-fantastica\/|app\/escucha-3d\/content\/indonesia\/|tests\/paises-3d\.test\.mjs$)/,
    restore: {
      levels: [['A0', 'A1', 'A2', 'B1'], undefined],
      displayLevel: ['A0–B1', undefined],
      subtitle: ["Un viaje en 3D por Bali, Java, Sumatra y Komodo.", "38 provincias reales, 380 preguntas y recursos bilingües para hablar desde cero"],
      tag: ["3D · 4 regiones · 20 lugares · A0–B1", "380 preguntas"],
      goals: [["Conversar con personajes en veinte lugares reales de Indonesia", "Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1", "Comprender una escucha por región y comparar formas de vivir"], ["Responder preguntas simples desde el primer minuto", "Usar wordbanks bilingües sin frenar la conversación", "Hablar de lugares, comida, cultura, naturaleza y planes de viaje reales"]],
      warmup: ["Elige una isla en el mapa y di qué lugar quieres visitar.", "Elige una provincia o deja que el archipiélago elija por ti."],
      explanation: ["Un mundo 3D con Bali, Java, Sumatra y Komodo con Flores. En cada isla caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El mapa de las 38 provincias sigue disponible.", "Una aventura 1000% conversacional por las 38 provincias reales de Indonesia, con contenido cultural auténtico y una experiencia visual fantástica."],
    },
    edits: {
      'app/lesson-catalog.ts': [[NEW_24_ROW, OLD_24_ROW]],
      'tests/level-cleanup.test.mjs': [["// Indonesia (24) left this list in 2026-10-21: its 3D world has a genuinely authored A0.\nconst movedLessonIds = [16, 19, 26, 27, 38, 201];", "const movedLessonIds = [16, 19, 24, 26, 27, 38, 201];"], ["[24,25,29,", "[25,29,"], ["includes('A0')).length,17);", "includes('A0')).length,16);"]],
    },
  },
  {
    // 2026-10-21: Israel (ID 25) became a 3D world like Estados Unidos (four regions, twenty
    // places, A0–B1; behaviour covered by tests/paises-3d.test.mjs). The layered map of 14 stations (B1)
    // stays inside it (?vista=atlas, app/israel-en-capas/Atlas.tsx); route, ID and PRO access are unchanged.
    id: 25,
    path: '/israel-en-capas',
    // Undone first: it is the latest change to the files it shares (before ID 29).
    latest: true,
    files: /^(?:app\/israel-en-capas\/|app\/escucha-3d\/content\/israel\/|tests\/paises-3d\.test\.mjs$)/,
    restore: {
      levels: [['A0', 'A1', 'A2', 'B1'], undefined],
      displayLevel: ['A0–B1', undefined],
      subtitle: ["Un viaje en 3D por Tel Aviv, Jerusalén, el Norte y el Sur.", "14 destinos y lentes culturales, 98 preguntas B1 y un mapa para pensar hablando"],
      tag: ["3D · 4 regiones · 20 lugares · A0–B1", "98 preguntas"],
      goals: [["Conversar con personajes en veinte lugares reales de Israel", "Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1", "Comprender una escucha por región y comparar formas de vivir"], ["Comparar lugares, ritmos de vida y perspectivas culturales", "Explicar opiniones con razones, ejemplos y matices", "Usar vocabulario B1 para hablar de paisajes, idiomas, comida, comunidad e innovación"]],
      warmup: ["Elige una región en el mapa y di qué lugar quieres visitar.", "Elige un punto del mapa o una lente cultural y explica qué te gustaría descubrir."],
      explanation: ["Un mundo 3D con Tel Aviv y Jaffa, Jerusalén, el Norte y el Sur. En cada región caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El mapa de las 14 estaciones en capas sigue disponible.", "Una clase conversacional por capas: cada destino presenta un dato real y abre preguntas B1 para observar, comparar, tomar postura e imaginar soluciones."],
    },
    edits: {
      'app/lesson-catalog.ts': [[NEW_25_ROW, OLD_25_ROW]],
      'tests/level-cleanup.test.mjs': [["[25,29,", "[29,"], ["includes('A0')).length,16);", "includes('A0')).length,15);"], ["assert.equal(a1Lessons.length, 75);", "assert.equal(a1Lessons.length, 74);"]],
    },
  },
  {
    // 2026-10-21: Suiza (ID 29) became a 3D world like Estados Unidos (four regions, twenty
    // places, A0–B1; behaviour covered by tests/paises-3d.test.mjs). The relief map of the
    // 26 cantons (B1) stays inside it (?vista=atlas, app/suiza-en-relieve/Atlas.tsx);
    // route, ID and PRO access are unchanged.
    id: 29,
    path: '/suiza-en-relieve',
    // Undone first: it is the latest change to the files it shares (before ID 30).
    latest: true,
    files: /^(?:app\/suiza-en-relieve\/|app\/escucha-3d\/content\/suiza\/|tests\/paises-3d\.test\.mjs$)/,
    restore: {
      levels: [['A0', 'A1', 'A2', 'B1'], undefined],
      displayLevel: ['A0–B1', undefined],
      subtitle: ["Un viaje en 3D por Zúrich, Ginebra, el Tesino y los Alpes.", "26 cantones, 104 lugares reales y 260 detonadores para descubrir una Suiza nada típica"],
      tag: ["3D · 4 regiones · 20 lugares · A0–B1", "260 preguntas"],
      goals: [["Conversar con personajes en veinte lugares reales de Suiza", "Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1", "Comprender una escucha por región y comparar formas de vivir"], ["Sostener respuestas B1 con razones y ejemplos", "Comparar formas de vivir, lenguas, paisajes y decisiones locales", "Usar vocabulario bilingüe para proponer soluciones y expresar matices"]],
      warmup: ["Elige una región en el mapa y di qué lugar quieres visitar.", "Elige un cantón en el mapa real y anticipa qué decisión cotidiana podría aparecer allí."],
      explanation: ["Un mundo 3D con Zúrich, Ginebra y el lago Lemán, el Tesino y los Alpes. En cada región caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El mapa en relieve de los 26 cantones sigue disponible.", "Una expedición conversacional por los 26 cantones: cada territorio abre cuatro lugares concretos con contexto local, una pregunta propia y seis preguntas centrales para desarrollar respuestas B1."],
    },
    edits: {
      'app/lesson-catalog.ts': [[NEW_29_ROW, OLD_29_ROW]],
      'tests/level-cleanup.test.mjs': [["[29,30,32,33,36,210,", "[30,32,33,36,210,"], ["includes('A0')).length,15);", "includes('A0')).length,14);"], ["assert.equal(a1Lessons.length, 74);", "assert.equal(a1Lessons.length, 73);"]],
    },
  },
  {
    // 2026-10-21: Australia (ID 30) became a 3D world like Estados Unidos (four regions, twenty
    // places, A0–B1; behaviour covered by tests/paises-3d.test.mjs). The atlas of the eight
    // territories (A2–B1) stays inside it (?vista=atlas, app/australia-en-movimiento/Atlas.tsx);
    // route, ID and PRO access are unchanged.
    id: 30,
    path: '/australia-en-movimiento',
    // Undone first: it is the latest change to the files it shares (before ID 33).
    latest: true,
    files: /^(?:app\/australia-en-movimiento\/|app\/escucha-3d\/content\/australia\/|tests\/paises-3d\.test\.mjs$)/,
    restore: {
      levels: [['A0', 'A1', 'A2', 'B1'], ['A2', 'B1']],
      displayLevel: ['A0–B1', 'A2–B1'],
      subtitle: ['Un viaje en 3D por Sídney, Melbourne, Queensland y el Outback.', '8 territorios, 48 preguntas nuevas y un atlas 3D investigado con fuentes australianas'],
      tag: ['3D · 4 regiones · 20 lugares · A0–B1', '48 preguntas'],
      goals: [["Conversar con personajes en veinte lugares reales de Australia", "Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1", "Comprender una escucha por región y comparar formas de vivir"], ["Responder preguntas A2 con una idea, una razón y un detalle", "Entrar de forma gradual en preguntas B1 simples", "Explorar lugares, decisiones y contrastes reales de los ocho territorios australianos"]],
      warmup: ['Elige una región en el mapa y di qué lugar quieres visitar.', 'Elige un territorio sobre el relieve o deja que Australia elija por ti.'],
      explanation: ['Un mundo 3D con Nueva Gales del Sur, Victoria, Queensland y el Outback. En cada región caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El atlas de los ocho territorios sigue disponible.', 'Una expedición conversacional A2–B1 con mapa 3D por capas, rutas reales, wordbanks bilingües y una animación propia para cada pregunta.'],
    },
    edits: {
      'app/lesson-catalog.ts': [[NEW_30_ROW, OLD_30_ROW]],
      'tests/level-cleanup.test.mjs': [["[30,32,33,36,210,", "[32,33,36,210,"], ["includes('A0')).length,14);", "includes('A0')).length,13);"], ["assert.equal(a1Lessons.length, 73);", "assert.equal(a1Lessons.length, 72);"]],
      'tests/conversation-family-rendering.test.mjs': [["['app/australia-en-movimiento/Atlas.tsx',{},", "['app/australia-en-movimiento/page.tsx',{},"], ["readFile('app/australia-en-movimiento/Atlas.tsx','utf8')", "readFile('app/australia-en-movimiento/page.tsx','utf8')"]],
    },
  },
  {
    // 2026-10-21: Irlanda (ID 33) became a 3D world like Estados Unidos (four regions, twenty
    // places, A0–B1; behaviour covered by tests/paises-3d.test.mjs). The relief map of the
    // 26 counties (B1) stays inside it (?vista=atlas, app/irlanda-en-relieve/Atlas.tsx);
    // route, ID and PRO access are unchanged.
    id: 33,
    path: '/irlanda-en-relieve',
    // Undone first: it is the latest change to the files it shares (before ID 32).
    latest: true,
    files: /^(?:app\/irlanda-en-relieve\/|app\/escucha-3d\/content\/irlanda\/|tests\/paises-3d\.test\.mjs$)/,
    restore: {
      levels: [['A0', 'A1', 'A2', 'B1'], undefined],
      displayLevel: ['A0–B1', undefined],
      subtitle: ['Un viaje en 3D por Dublín, Galway, Kerry y Cork.', '26 condados, 104 lugares reales y 260 detonadores para descubrir la República de Irlanda condado por condado'],
      tag: ['3D · 4 regiones · 20 lugares · A0–B1', '260 preguntas'],
      goals: [["Conversar con personajes en veinte lugares reales de Irlanda", "Decidir, reaccionar a sorpresas y responder preguntas de tu nivel, de A0 a B1", "Comprender una escucha por región y comparar formas de vivir"], ["Sostener respuestas B1 con razones, ejemplos y comparaciones", "Distinguir los 26 condados de la República y sus cuatro provincias históricas", "Hablar de costa, lengua irlandesa, vivienda, turismo, patrimonio, movilidad y vida rural"]],
      warmup: ['Elige una región en el mapa y di qué lugar quieres visitar.', 'Elige un condado en el mapa real y anticipa qué decisión local podría aparecer allí.'],
      explanation: ['Un mundo 3D con Dublín, Galway y Connemara, Kerry y Cork. En cada región caminas por cinco lugares y hablas con su gente: una situación, una decisión, una sorpresa y preguntas con ayuda, en A0, A1, A2 o B1. El mapa en relieve de los 26 condados sigue disponible.', 'Una expedición conversacional por los 26 condados tradicionales de la República de Irlanda: cada territorio abre cuatro lugares concretos, una pregunta propia y seis preguntas centrales para desarrollar respuestas B1.'],
    },
    edits: {
      'app/lesson-catalog.ts': [[NEW_33_ROW, OLD_33_ROW]],
      'tests/level-cleanup.test.mjs': [["[32,33,36,210,", "[32,36,210,"], ["includes('A0')).length,13);", "includes('A0')).length,12);"], ["assert.equal(a1Lessons.length, 72);", "assert.equal(a1Lessons.length, 71);"]],
    },
  },
  {
    // 2026-10-21: Reino Unido (ID 32) became a 3D world like Estados Unidos (four nations,
    // twenty places, A0–B1; behaviour covered by tests/paises-3d.test.mjs). The relief map
    // of the twelve areas (A1 and B1) stays inside it (?vista=atlas, app/reino-unido-en-relieve/Atlas.tsx);
    // route, ID and PRO access are unchanged.
    id: 32,
    path: '/reino-unido-en-relieve',
    // Undone first: it is the latest change to the files it shares (before ID 210).
    latest: true,
    files: /^(?:app\/reino-unido-en-relieve\/|app\/escucha-3d\/content\/uk\/|tests\/paises-3d\.test\.mjs$)/,
    restore: {
      levels: [['A0', 'A1', 'A2', 'B1'], ['A1', 'B1']],
      displayLevel: ['A0–B1', 'A1 · B1'],
      subtitle: ['Un viaje en 3D por las cuatro naciones.', '12 territorios y 48 lugares reales con recorridos de conversación A1 y B1'],
      tag: ['3D · 4 naciones · 20 lugares · A0–B1', '12 territorios · 48 lugares'],
      goals: [NEW_32_GOALS, OLD_32_GOALS],
      explanation: [NEW_32_EXPLANATION, OLD_32_EXPLANATION],
    },
    edits: {
      'app/lesson-catalog.ts': [[NEW_32_HEAD, OLD_32_HEAD], [`goals:${JSON.stringify(NEW_32_GOALS)}`, `goals:${JSON.stringify(OLD_32_GOALS)}`], [`explanation:"${NEW_32_EXPLANATION}"`, `explanation:"${OLD_32_EXPLANATION}"`]],
      'tests/level-cleanup.test.mjs': [["[32,36,210,223,", "[36,210,223,"], ["includes('A0')).length,12);", "includes('A0')).length,11);"]],
      'tests/conversation-family-rendering.test.mjs': [["['app/reino-unido-en-relieve/Atlas.tsx',{},", "['app/reino-unido-en-relieve/page.tsx',{},"]],
      'tests/uk-relief-levels.test.mjs': [["readFile('app/reino-unido-en-relieve/Atlas.tsx', 'utf8')", "readFile('app/reino-unido-en-relieve/page.tsx', 'utf8')"], ['assert.match(seed, /level:"B1",levels:\\["A0","A1","A2","B1"\\]/);', 'assert.match(seed, /level:"B1",levels:\\["A1","B1"\\]/);']],
    },
  },
  {
    // 2026-10-21: México (ID 210) became a 3D world like Estados Unidos (four states, twenty
    // places, A0–B1; behaviour covered by tests/paises-3d.test.mjs). The 32-entity map stays
    // inside it (?vista=atlas) and the route, ID and FREE access are unchanged.
    id: 210,
    path: '/mexico',
    // Undone first: it is the latest change to the files it shares (before ID 36).
    latest: true,
    files: /^(?:app\/mexico\/|app\/mundo-3d\/|tests\/paises-3d\.test\.mjs$)/,
    restore: {
      levels: [['A0', 'A1', 'A2', 'B1'], undefined],
      displayLevel: ['A0–B1', undefined],
      subtitle: ['Un viaje en 3D por cuatro estados.', '32 estados y entidades para descubrir México mientras hablas de tu propia vida'],
      tag: ['3D · 4 estados · 20 lugares · A0–B1', '32 territorios · conversación B1'],
      goals: [NEW_210_GOALS, OLD_210_GOALS],
      explanation: [NEW_210_EXPLANATION, OLD_210_EXPLANATION],
    },
    edits: {
      'app/lesson-catalog.ts': [[NEW_210_HEAD, OLD_210_HEAD], [`goals:${JSON.stringify(NEW_210_GOALS)}`, `goals:${JSON.stringify(OLD_210_GOALS)}`], [`explanation:"${NEW_210_EXPLANATION}"`, `explanation:"${OLD_210_EXPLANATION}"`]],
      'package.json': [[' tests/estados-unidos-3d.test.mjs tests/paises-3d.test.mjs"', ' tests/estados-unidos-3d.test.mjs"']],
      'tests/level-cleanup.test.mjs': [["[36,210,223,", "[36,223,"], ["includes('A0')).length,11);", "includes('A0')).length,10);"], ["assert.equal(a1Lessons.length, 71);", "assert.equal(a1Lessons.length, 70);"], ["const authored=relative.includes('/mundo/')||", "const authored="]],
    },
  },
  {
    // 2026-10-21: the free United States flagship became a 3D world (six states, thirty places,
    // A0–B1; behaviour covered by tests/estados-unidos-3d.test.mjs). The 50-state atlas stays
    // inside it (?vista=atlas) and the route, ID and FREE access are unchanged.
    id: 36,
    path: '/estados-unidos-a2-b1',
    // Undone first: it is the latest change to the files it shares.
    latest: true,
    files: /^(?:app\/estados-unidos-a2-b1\/|app\/mundo-3d\/|tests\/estados-unidos-3d\.test\.mjs$)/,
    restore: {
      levels: [['A0', 'A1', 'A2', 'B1'], ['A2', 'B1']],
      displayLevel: ['A0–B1', 'A2–B1'],
      subtitle: ['Un viaje en 3D por seis estados.', '50 estados. 50 formas de vivir.'],
      tag: ['3D · 6 estados · 30 lugares · A0–B1', '50 estados · 300 preguntas A2/B1'],
      goals: [NEW_36_GOALS, OLD_36_GOALS],
      explanation: [NEW_36_EXPLANATION, OLD_36_EXPLANATION],
    },
    edits: {
      'app/lesson-catalog.ts': [[NEW_36_LINE, OLD_36_LINE]],
      'package.json': [[' tests/country-atlas-ui.test.mjs tests/estados-unidos-3d.test.mjs"', ' tests/country-atlas-ui.test.mjs"']],
      'tests/level-cleanup.test.mjs': [["[36,223,226,227,228,229,236,237,238,240].includes(lesson.id)", "[223,226,227,228,229,236,237,238,240].includes(lesson.id)"], ["assert.equal(lessons.filter(l=>l.levels?.includes('A0')).length,10);", "assert.equal(lessons.filter(l=>l.levels?.includes('A0')).length,9);"], ["assert.equal(a1Lessons.length, 70);", "assert.equal(a1Lessons.length, 69);"], ["const authored=relative.startsWith('app/estados-unidos-a2-b1/')||relative.startsWith('app/mundo-3d/')||relative.startsWith('app/the-sound-map/')||", "const authored=relative.startsWith('app/the-sound-map/')||"]],
    },
  },
];


const forestTestPackages = ["node_modules/@asamuzakjp/css-color", "node_modules/@asamuzakjp/css-color/node_modules/lru-cache", "node_modules/@csstools/color-helpers", "node_modules/@csstools/css-calc", "node_modules/@csstools/css-color-parser", "node_modules/@csstools/css-parser-algorithms", "node_modules/@csstools/css-tokenizer", "node_modules/cssstyle", "node_modules/data-urls", "node_modules/data-urls/node_modules/tr46", "node_modules/data-urls/node_modules/webidl-conversions", "node_modules/data-urls/node_modules/whatwg-url", "node_modules/decimal.js", "node_modules/entities", "node_modules/html-encoding-sniffer", "node_modules/iconv-lite", "node_modules/is-potential-custom-element-name", "node_modules/jsdom", "node_modules/jsdom/node_modules/tr46", "node_modules/jsdom/node_modules/webidl-conversions", "node_modules/jsdom/node_modules/whatwg-url", "node_modules/nwsapi", "node_modules/parse5", "node_modules/rrweb-cssom", "node_modules/safer-buffer", "node_modules/saxes", "node_modules/symbol-tree", "node_modules/tldts", "node_modules/tldts-core", "node_modules/tough-cookie", "node_modules/w3c-xmlserializer", "node_modules/whatwg-encoding", "node_modules/whatwg-mimetype", "node_modules/xml-name-validator", "node_modules/xmlchars"];
function withoutForestTestPackages(text) {
 const lock=JSON.parse(withoutPackages(text,forestTestPackages,{devDependencies:['jsdom']}));
 const proxy=lock.packages['node_modules/http-proxy-agent'];
 assert.equal(proxy.devOptional,true);
 const {devOptional,...preserved}=proxy;
 void devOptional;
 lock.packages['node_modules/http-proxy-agent']={version:preserved.version,resolved:preserved.resolved,integrity:preserved.integrity,license:preserved.license,optional:true,dependencies:preserved.dependencies,engines:preserved.engines};
 return JSON.stringify(lock,null,2)+'\n';
}

const threePackages = ['@dimforge/rapier3d-compat', '@tweenjs/tween.js', '@types/stats.js', '@types/three', '@types/three/node_modules/fflate', '@types/webxr', 'meshoptimizer', 'three'].map(name => `node_modules/${name}`);

function withoutPackages(text, packages, root) {
  const lock = JSON.parse(text);
  for (const key of packages) {
    assert.ok(lock.packages[key], `lockfile addition ${key}`);
    delete lock.packages[key];
  }
  for (const [field, names] of Object.entries(root)) for (const name of names) {
    assert.ok(lock.packages[''][field][name], `root ${field} ${name}`);
    delete lock.packages[''][field][name];
  }
  const restored = `${JSON.stringify(lock, null, 2)}\n`;
  assert.equal(JSON.stringify(JSON.parse(text), null, 2) + '\n', text, 'lockfile keeps npm formatting');
  return restored;
}

// Shared files whose only change is an approved addition (checked by the byte tests).
const sharedFiles = new Set([...[...additions, ...repairs].flatMap(item => Object.keys(item.edits)), 'tests/helpers/catalog-additions.mjs', 'tests/helpers/batch1-preservation.mjs']);

export function isApprovedAdditionPath(path) {
  return grammarSharedFiles.includes(path) || path==='tests/helpers/grammar-preservation.mjs' || path==='docs/audits/grammar-preservation-20261007.json' || sharedFiles.has(path) || [...additions, ...repairs].some(item => item.files.test(path));
}

// 2026-10-30: the 3D country worlds use a flag as their library cover (Ale, «Países» inside
// Conversación → Mundos 3D; scripts/flag-previews.mjs). Only the cover changes: id, route,
// access, levels and copy stay as they were. [id, flag, old cover, whether the old cover
// had its own override line]; 227–229 used the image in their catalog record.
const FLAG_COVERS = [
  [24, 'indonesia', '/indonesia-fantasy-hero.webp'], [25, 'israel', '/israel-b1-hero.webp'], [29, 'suiza', '/suiza-en-relieve-hero.webp'],
  [30, 'australia', '/australia-3d-hero.webp'], [32, 'reino-unido', '/catalog-thumbnails/uk-relief.webp'], [33, 'irlanda', '/catalog-thumbnails/ireland-relief.webp'],
  [36, 'estados-unidos', '/catalog-thumbnails/us-relief.webp'], [210, 'mexico', '/catalog-thumbnails/mexico-relief.svg'],
  [227, 'suecia', '/catalog-thumbnails/suecia-new.webp', false], [228, 'argentina', '/catalog-thumbnails/argentina-new.webp', false],
  [229, 'espana', '/catalog-thumbnails/espana-new.webp', false],
].map(([id, flag, before, override = true]) => ({ id, now: `/catalog-thumbnails/banderas/${flag}.webp`, before, override }));

function withoutFlagCovers(path, bytes) {
  if (path !== 'app/lesson-catalog.ts') return bytes;
  let text = bytes.toString('utf8');
  for (const { id, now, before, override } of FLAG_COVERS) {
    const line = `  ${id}:"${now}",\n`;
    assert.equal(text.split(line).length - 1, 1, `one flag cover for ${id}`);
    text = text.replace(line, override ? `  ${id}:"${before}",\n` : '');
  }
  return Buffer.from(text);
}

export function withoutApprovedAdditions(path, bytes) {
  bytes = withoutFlagCovers(path, bytes);
  bytes = withoutClassicCoverBytes(path, bytes);
  for (const repair of repairs.filter(item => item.latest && item.edits[path])) {
    let text = bytes.toString('utf8');
    for (const [after, before] of repair.edits[path]) {
      assert.equal(text.split(after).length - 1, 1, `one ${repair.id} repair edit in ${path}`);
      text = text.replace(after, before);
    }
    bytes = Buffer.from(text);
  }
  // Undo the latest additive lessons in reverse order before the grammar snapshot.
  for (const addition of additions.filter(item=>item.id===622||item.id===621||item.id===620||item.id===619||item.id===618||item.id===617||item.id===616||item.id===615||item.id===614||item.id===613||item.id===612||item.id===611||item.id===610||item.id===609||item.id===608||item.id===607||item.id===606||item.id===286||item.id===287||item.id===288||item.id===289||item.id===290||item.id===291||item.id===292||item.id===293||item.id===294||item.id===295||item.id===296||item.id===297||item.id===298||item.id===301||item.id===302||item.id===603||item.id===604||item.id===605||item.id===600||(item.id>=265&&item.id<=284)||item.id===300||item.id===264||item.id===263||item.id===262||item.id===260||item.id===261||item.id===258||item.id===259||item.id===256||item.id===257||(item.id>=246&&item.id<=255)||item.id===245||item.id===244||item.id===243||item.id===242||item.id===241||item.id===240||item.id===239||item.id===238||item.id===237||item.id===236)) {
    const latestSteps=addition.edits[path]||[];
    if(!latestSteps.length)continue;
    let latest=bytes.toString('utf8');
    for(const step of latestSteps){
      if(typeof step==='function'){latest=step(latest);continue;}
      const [after,before]=step;assert.equal(latest.split(after).length-1,1,`one ${addition.id} edit in ${path}`);latest=latest.replace(after,before);
    }
    bytes=Buffer.from(latest);
  }
  bytes=beforeGrammarBytes(path,bytes);
  const steps = [...additions.filter(item=>item.id!==622&&item.id!==621&&item.id!==620&&item.id!==619&&item.id!==618&&item.id!==617&&item.id!==616&&item.id!==615&&item.id!==614&&item.id!==613&&item.id!==612&&item.id!==611&&item.id!==610&&item.id!==609&&item.id!==608&&item.id!==607&&item.id!==606&&item.id!==286&&item.id!==287&&item.id!==288&&item.id!==289&&item.id!==290&&item.id!==291&&item.id!==292&&item.id!==293&&item.id!==294&&item.id!==295&&item.id!==296&&item.id!==297&&item.id!==298&&item.id!==301&&item.id!==302&&item.id!==603&&item.id!==604&&item.id!==605&&item.id!==600&&!(item.id>=265&&item.id<=284)&&item.id!==300&&item.id!==264&&item.id!==263&&item.id!==262&&item.id!==260&&item.id!==261&&item.id!==258&&item.id!==259&&item.id!==256&&item.id!==257&&!(item.id>=246&&item.id<=255)&&item.id!==245&&item.id!==244&&item.id!==236&&item.id!==237&&item.id!==238&&item.id!==239&&item.id!==240&&item.id!==241&&item.id!==242&&item.id!==243), ...repairs.filter(item => !item.latest)].flatMap(item => item.edits[path] || []);
  if (!steps.length) return bytes;
  let text = bytes.toString('utf8');
  for (const step of steps) {
    if (typeof step === 'function') { text = step(text); continue; }
    const [after, before] = step;
    assert.equal(text.split(after).length - 1, 1, `one bounded addition edit in ${path}`);
    text = text.replace(after, before);
  }
  if (path === 'app/lesson-catalog.ts') {
    // Approved editorial metadata is outside the historical teaching/access contract.
    const fields = [
      ['news?:{addedAt:string;featured:boolean}; ', ''],
      ['{id:221,news:{addedAt:"2026-09-29",featured:true},', '{id:221,'],
    ];
    for (const [after,before] of fields) {
      assert.equal(text.split(after).length-1,1,'one exact approved news metadata edit');
      text=text.replace(after,before);
    }
  }
  return Buffer.from(text);
}

export function withoutApprovedLessons(lessons) {
  lessons = lessons.map(lesson => {
    const cover = FLAG_COVERS.find(item => item.id === lesson.id);
    if (!cover || lesson.image !== cover.now) return lesson;
    return { ...lesson, image: cover.before };
  });
  return beforeGrammarLessons(lessons.map(withOldClassicImage)).filter(lesson => !additions.some(item => item.id === lesson.id && item.path === lesson.path)).map(lesson => {
    if (lesson.id === 221) {
      assert.deepEqual(lesson.news,{addedAt:'2026-09-29',featured:true});
      const preserved = {...lesson}; delete preserved.news; lesson = preserved;
    }
    if (lesson.category === 'Gramática' && OLD_GRAMMAR_IMAGES[lesson.id]) {
      assert.equal(lesson.image, `/grammar-thumbnails/${lesson.id}.webp`, `grammar thumbnail for ${lesson.id}`);
      lesson = {...lesson, image: OLD_GRAMMAR_IMAGES[lesson.id]};
    }
    const repair = repairs.find(item => item.id === lesson.id && item.path === lesson.path);
    if (!repair) return lesson;
    const restored = {...lesson};
    for (const [field, [now, before]] of Object.entries(repair.restore)) {
      assert.deepEqual(lesson[field], now, `approved ${field} for lesson ${lesson.id}`);
      if (before === undefined) delete restored[field]; else restored[field] = before;
    }
    return restored;
  });
}
