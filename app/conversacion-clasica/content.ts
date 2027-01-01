// Question banks of the classic conversation classes, read on the server only.
// In the Worker build this file is replaced by an index that decrypts one static
// blob per class (scripts/clasicas-content.mjs), so the 2,100 questions never
// sit in the Worker bundle. Pages call loadClassicContent(slug); the client
// engine gets the content as props.
import type { ClassicContent } from './types';
import { CONTENT as speedDatingDePersonajes } from '../speed-dating-de-personajes/content/index.mjs';
import { CONTENT as elRestauranteImposible } from '../el-restaurante-imposible/content/index.mjs';
import { CONTENT as elDiaQueTodoSalioMal } from '../el-dia-que-todo-salio-mal/content/index.mjs';
import { CONTENT as tradicionesQueNadieEntiende } from '../tradiciones-que-nadie-entiende/content/index.mjs';
import { CONTENT as miYoDe2035 } from '../mi-yo-de-2035/content/index.mjs';
import { CONTENT as elConsultorioSentimental } from '../el-consultorio-sentimental/content/index.mjs';
import { CONTENT as resenasDeUnaEstrella } from '../resenas-de-una-estrella/content/index.mjs';
import { CONTENT as elBilleteGanador } from '../el-billete-ganador/content/index.mjs';
import { CONTENT as unDiaSinPantallas } from '../un-dia-sin-pantallas/content/index.mjs';
import { CONTENT as elTribunalDeLasCosasPequenas } from '../el-tribunal-de-las-cosas-pequenas/content/index.mjs';
import { CONTENT as miMascotaManda } from '../mi-mascota-manda/content/index.mjs';
import { CONTENT as dormirEsUnLujo } from '../dormir-es-un-lujo/content/index.mjs';
import { CONTENT as vivirEnLaCiudad } from '../vivir-en-la-ciudad/content/index.mjs';
import { CONTENT as siPudieraVolverAtras } from '../si-pudiera-volver-atras/content/index.mjs';
import { CONTENT as cambiarDeVida } from '../cambiar-de-vida/content/index.mjs';
import { CONTENT as loQueElDineroNoCompra } from '../lo-que-el-dinero-no-compra/content/index.mjs';
import { CONTENT as loQueNadieTeEnsena } from '../lo-que-nadie-te-ensena/content/index.mjs';
import { CONTENT as nadieEsPerfecto } from '../nadie-es-perfecto/content/index.mjs';
import { CONTENT as loQueNosDaMiedo } from '../lo-que-nos-da-miedo/content/index.mjs';
import { CONTENT as cuestionDeSuerte } from '../cuestion-de-suerte/content/index.mjs';
import { CONTENT as pequenosPlaceres } from '../pequenos-placeres/content/index.mjs';
import { CONTENT as conElTiempo } from '../con-el-tiempo/content/index.mjs';
import { CONTENT as altibajos } from '../altibajos/content/index.mjs';
import { CONTENT as genteQueDejaHuella } from '../gente-que-deja-huella/content/index.mjs';
import { CONTENT as volverACasa } from '../volver-a-casa/content/index.mjs';
import { CONTENT as encrucijadas } from '../encrucijadas/content/index.mjs';
import { CONTENT as loQueGuardamos } from '../lo-que-guardamos/content/index.mjs';
import { CONTENT as unAnoMas } from '../un-ano-mas/content/index.mjs';
import { CONTENT as darEnElBlanco } from '../dar-en-el-blanco/content/index.mjs';
import { CONTENT as comoPezEnElAgua } from '../como-pez-en-el-agua/content/index.mjs';
import { CONTENT as loQueSembramos } from '../lo-que-sembramos/content/index.mjs';
import { CONTENT as paginaEnBlanco } from '../pagina-en-blanco/content/index.mjs';
import { CONTENT as entrenadorPersonal } from '../entrenador-personal/content/index.mjs';
import { CONTENT as hablaYaPresentarte } from '../habla-ya-presentarte/content/index.mjs';
import { CONTENT as hablaYaRestaurante } from '../habla-ya-restaurante/content/index.mjs';
import { CONTENT as hablaYaCiudad } from '../habla-ya-ciudad/content/index.mjs';
import { CONTENT as chunksParaCharlar } from '../chunks-para-charlar/content/index.mjs';
import { CONTENT as chunksHablarDeTi } from '../chunks-hablar-de-ti/content/index.mjs';
import { CONTENT as chunksCombinacionesNativas } from '../chunks-combinaciones-nativas/content/index.mjs';
import { CONTENT as chunksA0PrimerasFrases } from '../chunks-a0-primeras-frases/content/index.mjs';
import { CONTENT as chunksA0ParaPedir } from '../chunks-a0-para-pedir/content/index.mjs';
import { CONTENT as chunksA0HablarDeMi } from '../chunks-a0-hablar-de-mi/content/index.mjs';
import { CONTENT as advancedConversation } from '../advanced-conversation/content/index.mjs';
import { CONTENT as lifeRoulette } from '../life-roulette/content/index.mjs';

const CONTENT: Record<string, ClassicContent> = {
  'speed-dating-de-personajes': speedDatingDePersonajes,
  'el-restaurante-imposible': elRestauranteImposible,
  'el-dia-que-todo-salio-mal': elDiaQueTodoSalioMal,
  'tradiciones-que-nadie-entiende': tradicionesQueNadieEntiende,
  'mi-yo-de-2035': miYoDe2035,
  'el-consultorio-sentimental': elConsultorioSentimental,
  'resenas-de-una-estrella': resenasDeUnaEstrella,
  'el-billete-ganador': elBilleteGanador,
  'un-dia-sin-pantallas': unDiaSinPantallas,
  'el-tribunal-de-las-cosas-pequenas': elTribunalDeLasCosasPequenas,
  'mi-mascota-manda': miMascotaManda,
  'dormir-es-un-lujo': dormirEsUnLujo,
  'vivir-en-la-ciudad': vivirEnLaCiudad,
  'si-pudiera-volver-atras': siPudieraVolverAtras,
  'cambiar-de-vida': cambiarDeVida,
  'lo-que-el-dinero-no-compra': loQueElDineroNoCompra,
  'lo-que-nadie-te-ensena': loQueNadieTeEnsena,
  'nadie-es-perfecto': nadieEsPerfecto,
  'lo-que-nos-da-miedo': loQueNosDaMiedo,
  'cuestion-de-suerte': cuestionDeSuerte,
  'pequenos-placeres': pequenosPlaceres,
  'con-el-tiempo': conElTiempo,
  'altibajos': altibajos,
  'gente-que-deja-huella': genteQueDejaHuella,
  'volver-a-casa': volverACasa,
  'encrucijadas': encrucijadas,
  'lo-que-guardamos': loQueGuardamos,
  'un-ano-mas': unAnoMas,
  'dar-en-el-blanco': darEnElBlanco,
  'como-pez-en-el-agua': comoPezEnElAgua,
  'lo-que-sembramos': loQueSembramos,
  'pagina-en-blanco': paginaEnBlanco,
  'entrenador-personal': entrenadorPersonal,
  // «Habla ya» series (2026-12-08): its own content shape, read by app/clasicas-ui/habla-ya.
  'habla-ya-presentarte': hablaYaPresentarte as unknown as ClassicContent,
  'habla-ya-restaurante': hablaYaRestaurante as unknown as ClassicContent,
  'habla-ya-ciudad': hablaYaCiudad as unknown as ClassicContent,
  // «Learn with Chunks» series (2026-12-10): its own content shape, read by app/clasicas-ui/chunks.
  'chunks-para-charlar': chunksParaCharlar as unknown as ClassicContent,
  'chunks-hablar-de-ti': chunksHablarDeTi as unknown as ClassicContent,
  'chunks-combinaciones-nativas': chunksCombinacionesNativas as unknown as ClassicContent,
  'chunks-a0-primeras-frases': chunksA0PrimerasFrases as unknown as ClassicContent,
  'chunks-a0-para-pedir': chunksA0ParaPedir as unknown as ClassicContent,
  'chunks-a0-hablar-de-mi': chunksA0HablarDeMi as unknown as ClassicContent,
  'advanced-conversation': advancedConversation,
  'life-roulette': lifeRoulette,
};

export async function loadClassicContent(slug: string): Promise<ClassicContent | undefined> {
  return Object.hasOwn(CONTENT, slug) ? CONTENT[slug] : undefined;
}
