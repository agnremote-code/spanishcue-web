// The order in which options and tiles are shown. Lessons often keep the right answer first, so the
// class, the PDF and the worksheets show them in another order. Saved classes store the position of an option
// in the lesson data, never its position on screen: only the display may use these functions.

/** Small seeded generator: the same text always gives the same order, on the server and on every device. */
function random(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(length: number, next: () => number) {
  const order = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** «Both are correct» only makes sense after the options it talks about. */
const refersToOthers = (option: string) => (/^(both|all|neither|none)( of (them|these|the above))?( (are|is) (correct|right|possible|short|long))?\.?$/i.test(option) && /\s/.test(option.trim()))
  || /^((las dos|los dos|ambas|ambos)( (opciones|formas))?( (son|es) (correctas?|correctos?|posibles?|válidas?))?|(ninguna|ninguno|todas|todos) de (las|los) (anteriores|dos|opciones))\.?$/i.test(option.trim());

export type Closed = { text: string; options: string[]; answer: number };

/**
 * One display order per item: `order[position on screen] = index in the data`.
 * The right answer never stands in the same position three items in a row.
 */
export function optionOrders(items: (Closed | undefined)[]): number[][] {
  const places: number[] = [];
  return items.map(item => {
    if (!item) return [];
    const next = random(`${item.text}|${item.options.join('|')}`);
    const last = item.options.flatMap((option, i) => refersToOthers(option) ? [i] : []);
    let order: number[] = [];
    for (let attempt = 0; attempt < 20; attempt++) {
      order = [...shuffled(item.options.length, next).filter(i => !last.includes(i)), ...last];
      const place = order.indexOf(item.answer);
      if (places.at(-1) !== place || places.at(-2) !== place) break;
    }
    places.push(order.indexOf(item.answer));
    return order;
  });
}

/** Display order of the word tiles; it never spells the answer by itself. */
export function tileOrder(tiles: string[], solved: (sentence: string) => boolean): number[] {
  const next = random(tiles.join('|'));
  let order: number[] = [];
  for (let attempt = 0; attempt < 20; attempt++) {
    order = shuffled(tiles.length, next);
    if (!solved(order.map(i => tiles[i]).join(' '))) break;
  }
  return order;
}
