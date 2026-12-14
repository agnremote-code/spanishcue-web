/**
 * Frequency order of the verbs the trainer introduces first (most used first). The head of the
 * list follows general Spanish frequency lists for speech and classroom use; every other verb of
 * the dictionary comes after it in alphabetical order. Used only to rank: no paid content.
 */
import { verbos } from "../conjugacion/verbos";

const HEAD = `
ser estar tener haber hacer ir poder decir querer saber ver dar poner venir pensar salir creer
hablar llegar pasar deber quedar seguir llevar dejar encontrar llamar parecer conocer sentir volver
tomar trabajar vivir esperar empezar buscar entrar mirar entender comer escribir leer gustar necesitar
pedir jugar abrir conseguir perder recordar terminar usar cambiar ayudar oír traer dormir comprar
escuchar contar mostrar aprender estudiar beber pagar preguntar responder caminar viajar correr
morir nacer cerrar ganar olvidar recibir subir decidir elegir preferir servir repetir caer construir
conducir traducir enseñar costar almorzar cenar desayunar limpiar lavar cocinar bailar nadar vender
contestar visitar mandar mover sacar tratar crear presentar producir ofrecer mantener existir
considerar permitir aparecer resultar realizar acabar intentar convertir formar continuar explicar
cumplir desarrollar sufrir lograr suponer ocurrir reconocer valer partir dirigir obtener descubrir
evitar aceptar exigir mejorar demostrar imaginar compartir preparar levantar despertar sentar acostar
duchar vestir poner cuidar casar enamorar alegrar preocupar quejar reír sonreír llorar gritar
cantar tocar pintar dibujar manejar arreglar romper mentir doler sonar soñar probar volar
nevar llover acordar despedir divertir entretener invitar celebrar regalar enviar devolver
prestar alquilar reservar viajar cruzar girar parar seguir bajar empujar tirar coger agarrar
guardar esconder perdonar odiar amar querer besar abrazar saludar conversar charlar discutir
negociar votar elegir organizar planear proponer sugerir recomendar aconsejar advertir avisar
prometer jurar confiar dudar negar afirmar asegurar comprobar revisar corregir medir pesar
calcular contar sumar restar dividir multiplicar ordenar clasificar comparar analizar investigar
`;

const known = new Set(verbos);
const head = [...new Set(HEAD.trim().split(/\s+/))].filter((verb) => known.has(verb));
const headSet = new Set(head);
const rest = verbos.filter((verb) => !headSet.has(verb)).sort((a, b) => a.localeCompare(b, "es"));

/** All verbs, most frequent first. */
export const VERBS_BY_FREQUENCY: string[] = [...head, ...rest];
const RANK = new Map(VERBS_BY_FREQUENCY.map((verb, index) => [verb, index + 1]));
/** 1 = most used. Unknown verbs rank last. */
export const frequencyRank = (verb: string) => RANK.get(verb) ?? VERBS_BY_FREQUENCY.length + 1;
