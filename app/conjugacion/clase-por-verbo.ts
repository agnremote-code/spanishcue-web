import { verbModel } from "./verbos";

/**
 * Verb → class map (Ale, 2026-12-01, «Fase 3»). Every conjugated verb points at ONE class or topic
 * page, chosen automatically: first the owner's named verbs, then the semantic field, then the
 * irregularity group. A verb with no clear family goes to the 24-hour pass (/pase, variant C).
 * The 30 «más buscados» verbs were reviewed on 2026-12-08 (jugar and seguir moved to the
 * stem-changing present; ir stays in the owner's movement row) and no longer carry a review flag (Ale: publish without asking).
 * Destinations are checked by tests/clase-por-verbo.test.mjs against the real routes; no family may
 * send more than 150 verbs to one destination.
 */
export type ClassDestination = { path: string; topic: string };

export const DESTINATIONS = {
  serEstar: { path: "/la-ciudad-de-los-motores", topic: "ser, estar y hay" },
  tenerQue: { path: "/material-ele/tener-que-y-hay-que", topic: "tener que y hay que" },
  gustar: { path: "/gramatica/gustar-y-encantar", topic: "gustar y encantar" },
  // «presente-de-indicativo» is not a route: resolved from the catalog into its two real classes (2026-12-01).
  presente: { path: "/gramatica/presente-irregular-hacer-poner-salir-venir", topic: "presente irregular (hacer, poner, salir, venir)" },
  presenteVocalico: { path: "/gramatica/presente-con-cambio-vocalico", topic: "presente con cambio vocálico" },
  porPara: { path: "/gramatica/por-y-para-motivo-y-destino", topic: "por y para" },
  // «/material-ele/saber-o-conocer» does not exist: resolved to the saber/conocer page of «Dudas del español».
  saberConocer: { path: "/dudas-del-espanol/saber-o-conocer", topic: "saber o conocer" },
  recomendaciones: { path: "/gramatica/recomendaciones-sugerir-que-aconsejar-que", topic: "recomendaciones con subjuntivo" },
  deseos: { path: "/gramatica/deseos-querer-que-esperar-que-ojala", topic: "deseos con subjuntivo" },
  imperativo: { path: "/gramatica/imperativo-afirmativo-tu-vos-usted", topic: "imperativo afirmativo" },
  indefinido: { path: "/gramatica/indefinido-e-imperfecto", topic: "indefinido e imperfecto" },
  futuro: { path: "/gramatica/futuro-y-condicional-de-probabilidad", topic: "futuro y condicional de probabilidad" },
  temporales: { path: "/gramatica/temporales-con-subjuntivo-para-futuro-incierto", topic: "subjuntivo en oraciones temporales" },
  comoSi: { path: "/gramatica/como-si-imperfecto-pluscuamperfecto-subjuntivo", topic: "como si + subjuntivo" },
  opinion: { path: "/gramatica/alternancia-de-indicativo-y-subjuntivo-segun", topic: "indicativo o subjuntivo con verbos de opinión" },
  regimen: { path: "/gramatica/queismo-y-dequeismo-regimen-y-norma", topic: "queísmo y dequeísmo" },
  cambio: { path: "/material-ele/verbos-de-cambio", topic: "verbos de cambio" },
  reflexivos: { path: "/material-ele/verbos-reflexivos", topic: "verbos reflexivos" },
  pase: { path: "/pase", topic: "" },
} as const satisfies Record<string, ClassDestination>;
export type DestinationKey = keyof typeof DESTINATIONS;

const words = (text: string) => new Set(text.trim().split(/\s+/));

/** Owner-named verbs and semantic fields, in priority order (first match wins). */
export const FAMILIES: { family: string; destination: DestinationKey; verbs: Set<string> }[] = [
  { family: "ser-estar-hay", destination: "serEstar", verbs: words("ser estar") },
  { family: "tener-deber-haber", destination: "tenerQue", verbs: words("tener deber haber necesitar obligar") },
  { family: "gustar", destination: "gustar", verbs: words("gustar encantar interesar molestar importar doler fascinar aburrir preocupar apetecer faltar sobrar disgustar agradar fastidiar emocionar sorprender asustar divertir quedar desagradar entusiasmar impresionar irritar cautivar deprimir cansar bastar extrañar ofender humillar") },
  { family: "saber-conocer", destination: "saberConocer", verbs: words("saber conocer") },
  { family: "hacer-poner-salir-venir-traer-decir", destination: "presente", verbs: words("hacer poner salir venir traer decir") },
  { family: "cambio-vocalico-querer-poder-pedir-preferir", destination: "presenteVocalico", verbs: words("poder pedir preferir jugar seguir") },
  { family: "dar-recomendar", destination: "recomendaciones", verbs: words("dar preguntar aconsejar sugerir recomendar rogar proponer exigir ordenar mandar prohibir permitir invitar animar suplicar solicitar implorar prescribir persuadir motivar reclamar") },
  { family: "deseos", destination: "deseos", verbs: words("querer esperar desear anhelar") },
  { family: "movimiento", destination: "porPara", verbs: words("ir llegar volver viajar conducir manejar caminar correr andar subir bajar entrar cruzar pasear navegar volar regresar avanzar partir huir marchar mudar trasladar recorrer atravesar transportar aterrizar despegar circular acercar alejar abandonar zarpar escalar escapar emigrar inmigrar migrar galopar patinar remar trepar saltar empujar arrastrar rodear acompañar adelantar atrasar retroceder evacuar exiliar estacionar desfilar penetrar ingresar") },
  { family: "opinion", destination: "opinion", verbs: words("creer pensar considerar parecer dudar negar sospechar afirmar asegurar juzgar estimar admitir argumentar cuestionar declarar notar percibir reflexionar razonar ignorar confirmar") },
  { family: "regimen-preposicional", destination: "regimen", verbs: words("insistir confiar depender alegrar informar avisar advertir convencer consistir tratar carecer constar acordar olvidar aspirar renunciar optar coincidir abusar burlar asistir prescindir disculpar acudir participar colaborar persistir") },
  { family: "cambio", destination: "cambio", verbs: words("convertir transformar cambiar mejorar empeorar envejecer engordar adelgazar enriquecer empobrecer enfermar enamorar enojar enfadar madurar evolucionar progresar debilitar oxidar adaptar alterar aumentar incrementar evaporar congelar descongelar hinchar inflar") },
  { family: "reflexivos-rutina", destination: "reflexivos", verbs: words("levantar duchar bañar peinar afeitar acostar despertar vestir maquillar lavar cepillar arreglar secar sentar relajar emborrachar desmayar agachar asomar apresurar hidratar divorciar alojar refugiar estirar") },
  { family: "como-si", destination: "comoSi", verbs: words("fingir comportar simular disimular pretender exagerar imitar") },
  { family: "temporales", destination: "temporales", verbs: words("terminar acabar graduar jubilar cumplir cobrar ahorrar casar culminar completar licenciar matricular estrenar inaugurar iniciar retirar") },
  { family: "futuro-planes", destination: "futuro", verbs: words("planear planificar prever predecir programar prometer adivinar calcular vaticinar anticipar") },
  { family: "habitos-descripcion", destination: "indefinido", verbs: words("vivir trabajar estudiar jugar soler acostumbrar llevar usar tocar bailar comer cenar desayunar almorzar leer escuchar mirar pasar celebrar visitar nadar describir narrar relatar hablar escribir pintar dibujar cocinar limpiar ayudar aprender beber comprar charlar chatear descansar disfrutar fumar ganar gastar guardar llamar llorar preparar regalar tomar vender cuidar enseñar entrenar ensayar habitar existir durar brillar ladrar latir pesar residir veranear bucear acampar alquilar cultivar coser tejer hornear planchar barrer telefonear conversar convivir compartir coleccionar decorar adornar bordar pintar grabar filmar votar orar meditar ayunar sudar toser estornudar respirar susurrar silbar murmurar gritar bromear chismear saludar besar acariciar amar adorar odiar admirar temer soportar aguantar sufrir trabajar recibir responder contestar comprender") },
];

/** Irregularity group of a verb (from the conjugator's own model) → destination. */
function irregularityFamily(verb: string): { family: string; destination: DestinationKey } {
  const key = verbModel(verb).key;
  if (key === "zc" || key === "ducir") return { family: "zco", destination: "presente" };
  if (/^stem:(ie|ue):/.test(key) || ["stem:u>ue", "stem:o>hue", "stem:i>ie"].includes(key)) return { family: "diptongo-e-ie-o-ue", destination: "presenteVocalico" };
  if (key === "stem:i") return { family: "e-i", destination: "imperativo" };
  if (key === "fuerte" || ["como:poner", "como:tener", "como:traer", "como:venir", "como:decir", "como:hacer"].includes(key)) return { family: "indefinido-fuerte", destination: "indefinido" };
  if (key === "yo" || key.startsWith("como:") || key.startsWith("propio:")) return { family: "irregular-propio", destination: "presente" };
  if (key === "stem:í" || key === "stem:ú" || key === "regular:uir") return { family: "presente-tilde-y", destination: "presenteVocalico" };
  if (key === "regular:ger" || key === "regular:guir" || key === "regular:cer") return { family: "presente-yo-ortografico", destination: "presente" };
  if (key === "regular:car") return { family: "indefinido-car", destination: "indefinido" };
  if (key === "regular:zar") return { family: "indefinido-zar", destination: "indefinido" };
  if (key === "regular:gar") return { family: "indefinido-gar", destination: "indefinido" };
  if (key === "regular:vocal" || key === "regular:guar" || key === "regular:ñ") return { family: "indefinido-ortografico", destination: "indefinido" };
  return { family: "sin-familia", destination: "pase" };
}

/** Third-person and weather verbs teach the present first. */
const DEFECTIVE = words("llover nevar lloviznar granizar diluviar tronar amanecer anochecer atardecer acontecer ocurrir suceder");

export type VerbClass = { verb: string; family: string; destination: DestinationKey; path: string; topic: string; revisar: boolean };


export function classForVerb(verb: string): VerbClass {
  const named = FAMILIES.find((family) => family.verbs.has(verb));
  const chosen = named ?? (DEFECTIVE.has(verb) ? { family: "defectivos", destination: "presenteVocalico" as DestinationKey } : irregularityFamily(verb));
  const target = DESTINATIONS[chosen.destination];
  return { verb, family: chosen.family, destination: chosen.destination, path: target.path, topic: target.topic, revisar: false };
}

/** 50/50 split of the mapped verbs, stable per page (cache- and SEO-safe): A or B; unmapped verbs get C. */
export function blockVariant(verb: string, destination: DestinationKey): "a" | "b" | "c" {
  if (destination === "pase") return "c";
  let hash = 0;
  for (const char of verbSlugForSplit(verb)) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash % 2 === 0 ? "a" : "b";
}
const verbSlugForSplit = (verb: string) => verb.normalize("NFD").replace(/\p{M}/gu, "");

/** One UTM campaign per variant, so pass and PRO purchases keep the variant that brought them. */
export function withBlockUtm(path: string, variant: "a" | "b" | "c", verb: string) {
  const query = new URLSearchParams({ utm_source: "conjugador", utm_medium: "bloque", utm_campaign: `conjugador_${variant}`, utm_content: verbSlugForSplit(verb) });
  return `${path}?${query}`;
}

export function blockForVerb(verb: string) {
  const target = classForVerb(verb);
  const variant = blockVariant(verb, target.destination);
  return {
    variant, verb, family: target.family, topic: target.topic,
    classHref: withBlockUtm(target.path, variant, verb),
    passHref: withBlockUtm(DESTINATIONS.pase.path, variant, verb),
    annualHref: withBlockUtm("/pricing", variant, verb),
  };
}
