'use client';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import AudioDeck from '../../listening-studio/AudioDeck';
import type { Block, ChoiceItem, TalkCard } from './types';
import { English, plain, Rich, useEnglish, useLive, useModeText } from './Rich';
import { useStore, useStored, type Result } from './store';
import { LiveVisual } from './visuals';
import { ConceptArt } from './visuals/art';
import { reviewWithRules, reviewWriting } from './writing';
import { hintFor, normalize, sentenceHint } from './hints';
import { optionOrders, tileOrder } from './order';

/** Where a block lives, so results can link back to it. */
export type Where = { id: string; stage: number; step: number };

/** Lets the mascot react to a checked answer. */
function react(ok: boolean) {
  window.dispatchEvent(new window.CustomEvent('gl-react', { detail: { ok } }));
}

/** Wrong tries of each item in a block, so the second one gets the explanation. */
function useMisses(where: Where) {
  const [misses, setMisses] = useStored<Record<number, number>>(`${where.id}:misses`, {});
  // An answer saved before tries were counted is a first miss.
  return { missesOf: (item: number) => misses[item] ?? 1, miss: (item: number) => setMisses(prev => ({ ...prev, [item]: (prev[item] ?? 0) + 1 })) };
}

function useRecord(where: Where) {
  const { record } = useStore();
  return (item: number | string, ok: boolean, prompt: string, right: string) => {
    record(`${where.id}:${item}`, { ok, prompt, right, stage: where.stage, step: where.step });
    react(ok);
  };
}

function Card({ kind, title, children, actions }: { kind: string; title?: string; children: ReactNode; actions?: ReactNode }) {
  return <section className={`gl-card gl-${kind}`} data-block={kind}>
    {(title || actions) && <header className="gl-card-head">{title && <h3><Rich text={title} /><English of={title} tight /></h3>}{actions}</header>}
    {children}
  </section>;
}

function Feedback({ ok, children }: { ok: boolean; children: ReactNode }) {
  const en = useEnglish();
  const head = ok ? '✓ Correcto.' : 'Todavía no.';
  const line = typeof children === 'string' ? en(children) : undefined;
  const top = en(head);
  return <p className={`gl-feedback ${ok ? 'is-ok' : 'is-no'}`} role="status"><b>{head}</b> {children}{top && <small className="gl-en gl-en-tight" lang="en"><b>{top}</b> {line ? <Rich text={line} marks={false} /> : null}</small>}</p>;
}

/** Teacher-only shortcut to show every answer at once. */
function TeacherReveal({ open, set }: { open: boolean; set: (v: boolean) => void }) {
  const { mode } = useLive();
  return mode === 'teacher' ? <button type="button" className="gl-chip-button" data-reveal-all aria-pressed={open} onClick={() => set(!open)}>{open ? 'Ocultar respuestas' : 'Mostrar respuestas'}<English of={open ? 'Ocultar respuestas' : 'Mostrar respuestas'} tight /></button> : null;
}

function Guide({ text }: { text: Extract<Block, { kind: 'guide' }>['text'] }) {
  const { mode } = useLive();
  const line = useModeText(text);
  return line ? <p className="gl-guide" data-guide={mode}><span aria-hidden="true">{mode === 'teacher' ? '🧑‍🏫' : '🎯'}</span><span className="gl-guide-text"><Rich text={line} /><English of={line} /></span></p> : null;
}

/** Option buttons show English only when EVERY option has it: translating just some (usually only the right one) gives the answer away. */
const allEnglish = (en: ReturnType<typeof useEnglish>, options?: readonly string[]) => !!options?.length && options.every(option => !!en(option));

/** Choose the right option; a wrong one explains itself and can be retried. */
function ChoiceList({ items, where, title, retry = 'Vuelve a leer la frase y prueba otra opción.' }: { items: ChoiceItem[]; where: Where; title?: string; retry?: string }) {
  const { optionNotes } = useLive();
  const [picked, setPicked] = useStored<Record<number, number>>(`${where.id}:picked`, {});
  const [shown, setShown] = useState(false);
  const save = useRecord(where);
  const en = useEnglish();
  const optionEnglish = items.map(item => allEnglish(en, item.options));
  const { missesOf, miss } = useMisses(where);
  const orders = useMemo(() => optionOrders(items.map(item => ({ text: item.prompt, options: item.options, answer: item.answer }))), [items]);
  return <Card kind="choice" title={title} actions={<TeacherReveal open={shown} set={setShown} />}>
    <ol className="gl-exercise-list">{items.map((item, i) => {
      const choice = shown ? item.answer : picked[i];
      const right = choice === item.answer;
      const parts = item.prompt.split('___');
      const wrongNote = choice !== undefined && !right ? optionNotes[item.options[choice]] : undefined;
      const optionsEn = optionEnglish[i];
      return <li key={i} className="gl-choice-item" data-state={choice === undefined ? 'open' : right ? 'right' : 'wrong'}>
        {item.context && <p className="gl-context">{item.context}<English of={item.context} tight /></p>}
        <p className="gl-prompt"><Rich text={parts[0]} />{parts.length > 1 && <span className="gl-blank">{choice === undefined ? '_____' : item.options[choice]}</span>}<Rich text={parts.slice(1).join('___')} /></p>
        <English of={item.prompt} text={item.en} />
        <div className="gl-options" role="group" aria-label={`Opciones ${i + 1}`}>
          {orders[i].map(o => ({ o, option: item.options[o] })).map(({ o, option }) => <button type="button" key={o} data-option={o} aria-pressed={choice === o} className={choice === o ? (right ? 'is-right' : 'is-wrong') : ''} onClick={() => {
            setShown(false); setPicked(prev => ({ ...prev, [i]: o }));
            if (o !== item.answer && o !== picked[i]) miss(i);
            save(i, o === item.answer, plain(item.prompt).replace('___', '…'), item.options[item.answer]);
          }}>{option}{optionsEn && <English of={option} tight />}</button>)}
        </div>
        {choice !== undefined && (right ? <Feedback ok>{item.why}</Feedback> : <Feedback ok={false}>{hintFor(item, missesOf(i), retry, wrongNote)}</Feedback>)}
      </li>;
    })}</ol>
  </Card>;
}

function Classify({ block, where }: { block: Extract<Block, { kind: 'classify' }>; where: Where }) {
  const [picked, setPicked] = useStored<Record<number, string>>(`${where.id}:picked`, {});
  const [shown, setShown] = useState(false);
  const save = useRecord(where);
  const { missesOf, miss } = useMisses(where);
  const labels = block.categories.map(category => category.label);
  return <Card kind="classify" title={block.title} actions={<TeacherReveal open={shown} set={setShown} />}>
    <ol className="gl-exercise-list">{block.items.map((item, i) => {
      const choice = shown ? item.answer : picked[i];
      const right = choice === item.answer;
      return <li key={i} className="gl-classify-item" data-state={choice === undefined ? 'open' : right ? 'right' : 'wrong'}>
        <p className="gl-prompt"><Rich text={item.text} /></p>
        <English of={item.text} />
        <div className="gl-options" role="group" aria-label={plain(item.text)}>{block.categories.map((category, k) => <button type="button" key={k} data-category={category.id} aria-pressed={choice === category.id} className={`gl-tone-${category.tone} ${choice === category.id ? (right ? 'is-right' : 'is-wrong') : ''}`} onClick={() => {
          setShown(false); setPicked(prev => ({ ...prev, [i]: category.id }));
          if (category.id !== item.answer && category.id !== picked[i]) miss(i);
          save(i, category.id === item.answer, plain(item.text), block.categories.find(c => c.id === item.answer)?.label ?? '');
        }}>{category.label}<English of={category.label} tight /></button>)}</div>
        {choice !== undefined && <Feedback ok={right}>{right ? item.why : hintFor({ options: labels, answer: block.categories.findIndex(c => c.id === item.answer), why: item.why }, missesOf(i), 'Vuelve a leer la frase y piensa en lo que significa.')}</Feedback>}
      </li>;
    })}</ol>
  </Card>;
}

/** First decide if the sentence is right; if it is not, choose the correction. */
function Fix({ block, where }: { block: Extract<Block, { kind: 'fix' }>; where: Where }) {
  const [state, setState] = useStored<Record<number, { judge?: boolean; pick?: number }>>(`${where.id}:state`, {});
  const save = useRecord(where);
  const { missesOf, miss } = useMisses(where);
  const orders = useMemo(() => optionOrders(block.items.map(item => item.options ? { text: item.sentence, options: item.options, answer: item.answer ?? 0 } : undefined)), [block.items]);
  return <Card kind="fix" title={block.title}>
    <ol className="gl-exercise-list">{block.items.map((item, i) => {
      const s = state[i] ?? {};
      const judged = s.judge !== undefined;
      const judgedRight = judged && s.judge === item.ok;
      const needsFix = judgedRight && !item.ok;
      const fixed = needsFix && s.pick === item.answer;
      const right = item.options?.[item.answer ?? 0] ?? item.sentence;
      const finish = (ok: boolean) => save(i, ok, item.sentence, right);
      return <li key={i} data-state={judgedRight && (item.ok || fixed) ? 'right' : judged && !judgedRight ? 'wrong' : 'open'}>
        <p className="gl-prompt">«{item.sentence}»</p>
        <English of={item.sentence} />
        <div className="gl-options" role="group" aria-label={`¿Es correcta la frase ${i + 1}?`}>
          {([[true, 'Está bien'], [false, 'Tiene un error']] as const).map(([value, label]) => <button type="button" key={label} data-judge={String(value)} aria-pressed={s.judge === value} className={s.judge === value ? (value === item.ok ? 'is-right' : 'is-wrong') : ''} onClick={() => {
            setState(prev => ({ ...prev, [i]: { judge: value } }));
            if (value !== item.ok) finish(false); else if (item.ok) finish(true);
          }}>{label}<English of={label} tight /></button>)}
        </div>
        {judged && !judgedRight && <Feedback ok={false}>{item.ok ? `Esta frase es correcta. ${item.why}` : 'Hay un error. Lee la frase despacio, palabra por palabra.'}</Feedback>}
        {judgedRight && item.ok && <Feedback ok>{item.why}</Feedback>}
        {needsFix && <>
          <p className="gl-step-label">¿Cómo se corrige?<English of="¿Cómo se corrige?" tight /></p>
          <div className="gl-options gl-options-stack" role="group" aria-label={`Corrección ${i + 1}`}>{item.options && orders[i].map(o => ({ o, option: item.options![o] })).map(({ o, option }) => <button type="button" key={o} data-fix={o} aria-pressed={s.pick === o} className={s.pick === o ? (o === item.answer ? 'is-right' : 'is-wrong') : ''} onClick={() => { setState(prev => ({ ...prev, [i]: { judge: false, pick: o } })); if (o !== item.answer && o !== s.pick) miss(i); finish(o === item.answer); }}>{option}</button>)}</div>
          {fixed && <English of={right} />}
          {s.pick !== undefined && <Feedback ok={fixed}>{fixed || !item.options ? item.why : hintFor({ options: item.options, answer: item.answer ?? 0, why: item.why }, missesOf(i), 'Esa corrección no resuelve el problema. Prueba otra.')}</Feedback>}
        </>}
      </li>;
    })}</ol>
  </Card>;
}

/** A natural conversation with gaps. */
function ChatFill({ block, where }: { block: Extract<Block, { kind: 'chat-fill' }>; where: Where }) {
  const [picked, setPicked] = useStored<Record<number, number>>(`${where.id}:picked`, {});
  const save = useRecord(where);
  const speakers = [...new Set(block.lines.map(line => line.who))];
  const en = useEnglish();
  const { missesOf, miss } = useMisses(where);
  const orders = useMemo(() => optionOrders(block.lines.map(line => line.options ? { text: line.text, options: line.options, answer: line.answer ?? 0 } : undefined)), [block.lines]);
  return <Card kind="chat-fill" title={block.title}>
    <div className="gl-chat">{block.lines.map((line, i) => {
      const choice = picked[i];
      const right = choice === line.answer;
      const parts = line.text.split('___');
      return <div key={i} className={`gl-bubble gl-side-${speakers.indexOf(line.who) % 2}`} data-gap={line.options ? i : undefined}>
        <b>{line.who}</b>
        <p>{parts[0]}{line.options && <span className={`gl-blank ${choice === undefined ? '' : right ? 'is-right' : 'is-wrong'}`}>{choice === undefined ? '_____' : line.options[choice]}</span>}{parts.slice(1).join('')}</p>
        <English of={line.text} />
        {line.options && <div className="gl-options gl-options-small" role="group" aria-label={`Hueco ${i + 1}`}>{orders[i].map(o => ({ o, option: line.options![o] })).map(({ o, option }) => <button type="button" key={o} data-option={o} aria-pressed={choice === o} onClick={() => { setPicked(prev => ({ ...prev, [i]: o })); if (o !== line.answer && o !== choice) miss(i); save(i, o === line.answer, line.text.replace('___', '…'), line.options![line.answer ?? 0]); }}>{option}{allEnglish(en, line.options) && <English of={option} tight />}</button>)}</div>}
        {line.options && choice !== undefined && <Feedback ok={right}>{right ? line.why : hintFor({ options: line.options, answer: line.answer ?? 0, why: line.why ?? '' }, missesOf(i), 'Lee la respuesta completa y piensa en lo que quiere decir la persona.')}</Feedback>}
      </div>;
    })}</div>
  </Card>;
}

/** Tap the words in order to build the sentence. */
function Build({ block, where }: { block: Extract<Block, { kind: 'build' }>; where: Where }) {
  const [chosen, setChosen] = useStored<Record<number, number[]>>(`${where.id}:chosen`, {});
  const save = useRecord(where);
  const orders = useMemo(() => block.items.map(item => tileOrder(item.tiles, sentence => item.accept.some(a => normalize(a) === normalize(sentence)))), [block.items]);
  return <Card kind="build" title={block.title}>
    <ol className="gl-exercise-list">{block.items.map((item, i) => {
      const order = chosen[i] ?? [];
      const done = order.length === item.tiles.length;
      const sentence = order.map(t => item.tiles[t]).join(' ');
      const right = done && item.accept.some(a => normalize(a) === normalize(sentence));
      const put = (next: number[]) => {
        setChosen(prev => ({ ...prev, [i]: next }));
        if (next.length === item.tiles.length) save(i, item.accept.some(a => normalize(a) === normalize(next.map(t => item.tiles[t]).join(' '))), `Ordena: ${orders[i].map(t => item.tiles[t]).join(' / ')}`, item.accept[0]);
      };
      return <li key={i} data-state={!done ? 'open' : right ? 'right' : 'wrong'}>
        <p className="gl-built" aria-live="polite">{order.length ? sentence : <span className="gl-muted">Toca las palabras en orden.<English of="Toca las palabras en orden." tight /></span>}</p>
        <English text={item.en} />
        <div className="gl-tiles" role="group" aria-label={`Palabras ${i + 1}`}>{orders[i].map(t => <button type="button" key={t} data-tile={t} disabled={order.includes(t)} onClick={() => put([...order, t])}>{item.tiles[t]}<English of={item.tiles[t]} tight /></button>)}</div>
        <div className="gl-row">
          <button type="button" className="gl-chip-button" disabled={!order.length} onClick={() => setChosen(prev => ({ ...prev, [i]: order.slice(0, -1) }))}>Deshacer<English of="Deshacer" tight /></button>
          <button type="button" className="gl-chip-button" disabled={!order.length} onClick={() => setChosen(prev => ({ ...prev, [i]: [] }))}>Empezar de nuevo<English of="Empezar de nuevo" tight /></button>
        </div>
        {done && <Feedback ok={right}>{right ? `${item.accept[0]}` : sentenceHint(sentence, item.accept)}</Feedback>}
      </li>;
    })}</ol>
  </Card>;
}

/** One tile per column (person + verb + rest): the sentence appears as it is built, one mission at a time. */
function Machine({ block, where }: { block: Extract<Block, { kind: 'machine' }>; where: Where }) {
  const [picks, setPicks] = useStored<Record<number, (number | null)[]>>(`${where.id}:picks`, {});
  const [at, setAt] = useStored<number>(`${where.id}:at`, 0);
  const save = useRecord(where);
  const free = useModeText(block.free ?? {});
  const en = useEnglish();
  const i = Math.max(0, Math.min(at, block.items.length - 1));
  const item = block.items[i];
  const pick = block.columns.map((_, c) => picks[i]?.[c] ?? null);
  const words = (list: (number | null)[]) => block.columns.map((column, c) => list[c] === null ? null : column.options[list[c] as number]);
  const wrongColumn = (list: (number | null)[]) => words(list).findIndex((word, c) => word !== item.answer[c]);
  const done = pick.every(p => p !== null);
  const right = done && wrongColumn(pick) === -1;
  const solved = (n: number) => block.columns.every((column, c) => column.options[picks[n]?.[c] ?? -1] === block.items[n].answer[c]);
  const sentence = (list: string[]) => { const text = list.join(' '); return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`; };
  const choose = (c: number, o: number) => {
    const next = pick.map((p, k) => k === c ? o : p);
    setPicks(prev => ({ ...prev, [i]: next }));
    if (next.every(p => p !== null)) save(i, wrongColumn(next) === -1, item.goal, sentence(item.answer));
  };
  return <Card kind="machine" title={block.title}>
    <div className="gl-machine-pips" role="group" aria-label="Oraciones">{block.items.map((_, n) => <button type="button" key={n} data-mission={n} aria-current={n === i ? 'step' : undefined} className={solved(n) ? 'is-done' : ''} onClick={() => setAt(n)}>{solved(n) ? '✓' : n + 1}</button>)}</div>
    <p className="gl-prompt gl-machine-goal">«{item.goal}»</p>
    <English of={item.goal} text={item.en} />
    <p className="gl-machine-sentence" data-state={!done ? 'open' : right ? 'right' : 'wrong'} aria-live="polite">{block.columns.map((column, c) => <span key={c} className={`gl-machine-slot gl-tone-${column.tone}`} data-filled={pick[c] !== null}>{pick[c] === null ? column.label : c === 0 ? sentence([column.options[pick[c] as number]]).slice(0, -1) : column.options[pick[c] as number]}</span>)}</p>
    <div className="gl-machine-columns">{block.columns.map((column, c) => <div key={c} className={`gl-machine-column gl-tone-${column.tone}`} role="group" aria-label={column.label}>
      <span className="gl-badge">{column.label}<English of={column.label} tight /></span>
      {column.options.map((option, o) => <button type="button" key={o} data-column={c} data-option={o} aria-pressed={pick[c] === o} onClick={() => choose(c, o)}>{option}{allEnglish(en, column.options) && <English of={option} tight />}</button>)}
    </div>)}</div>
    {done && (right
      ? <Feedback ok>{sentence(item.answer)}</Feedback>
      : <Feedback ok={false}>Mira la columna «{block.columns[wrongColumn(pick)].label}» y prueba otra palabra.</Feedback>)}
    <div className="gl-row">
      <button type="button" className="gl-chip-button" disabled={pick.every(p => p === null)} onClick={() => setPicks(prev => ({ ...prev, [i]: [] }))}>Empezar de nuevo<English of="Empezar de nuevo" tight /></button>
      {right && i < block.items.length - 1 && <button type="button" className="gl-primary" data-machine-next onClick={() => setAt(i + 1)}>Siguiente oración →<English of="Siguiente oración →" tight /></button>}
    </div>
    {free && right && i === block.items.length - 1 && <p className="gl-guide"><span aria-hidden="true">🎲</span><span className="gl-guide-text"><Rich text={free} /><English of={free} /></span></p>}
  </Card>;
}

/** Type the new sentence. After two tries a model answer is offered. */
function Rewrite({ block, where }: { block: Extract<Block, { kind: 'rewrite' }>; where: Where }) {
  const [typed, setTyped] = useStored<Record<number, string>>(`${where.id}:typed`, {});
  const [checks, setChecks] = useStored<Record<number, { ok: boolean; tries: number; said?: string }>>(`${where.id}:checks`, {});
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const save = useRecord(where);
  return <Card kind="rewrite" title={block.title}>
    <ol className="gl-exercise-list">{block.items.map((item, i) => {
      const check = checks[i];
      const submit = () => {
        const ok = item.accept.some(a => normalize(a) === normalize(typed[i] ?? ''));
        setChecks(prev => ({ ...prev, [i]: { ok, tries: (prev[i]?.tries ?? 0) + 1, said: ok ? undefined : typed[i] } }));
        save(i, ok, `${item.prompt} → ${item.instruction}`, item.accept[0]);
      };
      return <li key={i} data-state={!check ? 'open' : check.ok ? 'right' : 'wrong'}>
        <p className="gl-prompt">«{item.prompt}»</p>
        <English of={item.prompt} />
        <p className="gl-context">{item.instruction}<English of={item.instruction} tight /></p>
        <form className="gl-type" onSubmit={event => { event.preventDefault(); submit(); }}>
          <input aria-label={`Respuesta ${i + 1}`} value={typed[i] ?? ''} onChange={event => setTyped(prev => ({ ...prev, [i]: event.target.value }))} autoComplete="off" spellCheck={false} lang="es" />
          <button type="submit" className="gl-chip-button" disabled={!(typed[i] ?? '').trim()}>Comprobar<English of="Comprobar" tight /></button>
        </form>
        {check && <Feedback ok={check.ok}>{check.ok ? 'Bien escrito.' : check.said ? sentenceHint(check.said, item.accept) : 'Revisa el verbo y las palabras que lo rodean.'}</Feedback>}
        {check && !check.ok && check.tries >= 2 && (open[i] ? <p className="gl-answer">{item.accept[0]}</p> : <button type="button" className="gl-link" data-answer-toggle onClick={() => setOpen(prev => ({ ...prev, [i]: true }))}>Ver una respuesta posible<English of="Ver una respuesta posible" tight /></button>)}
      </li>;
    })}</ol>
  </Card>;
}

/** Tap a highlighted expression to see why the speaker used it. */
function Explore({ block, where }: { block: Extract<Block, { kind: 'explore' }>; where: Where }) {
  const { legend } = useLive();
  const { results } = useStore();
  const [active, setActive] = useState<{ line: number; mark: string }>();
  const save = useRecord(where);
  const keys = Object.keys(block.notes);
  const seen = keys.filter((_, k) => results[`${where.id}:${k}`]?.ok).length;
  const speakers = [...new Set(block.lines.map(line => line.who))];
  const tap = (line: number, mark: string) => {
    setActive(prev => prev?.mark === mark && prev.line === line ? undefined : { line, mark });
    const k = keys.indexOf(mark);
    if (k >= 0 && !results[`${where.id}:${k}`]) save(k, true, mark, block.notes[mark]);
  };
  return <Card kind="explore" title={block.title} actions={<span className="gl-counter" data-explored={seen}>{seen} de {keys.length} expresiones</span>}>
    <p className="gl-setting">{block.setting}<English of={block.setting} /></p>
    <div className="gl-chat">{block.lines.map((line, i) => {
      const tone = active?.line === i ? /\[\[([^\]|]+)\|([a-z]+)\]\]/g : null;
      const activeTone = tone ? [...line.text.matchAll(tone)].find(m => m[1] === active?.mark)?.[2] : undefined;
      return <div key={i} className={`gl-bubble gl-side-${speakers.indexOf(line.who) % 2}`}>
        <b>{line.who}</b>
        <p><Rich text={line.text} onMark={mark => tap(i, mark)} active={active?.line === i ? active.mark : undefined} /></p>
        <English of={line.text} text={line.en} />
        {active?.line === i && <div className={`gl-why gl-tone-${activeTone ?? 'neutral'}`} role="status">
          <span className="gl-badge">{legend.find(l => l.tone === activeTone)?.label ?? 'Expresión'}</span>
          <p><Rich text={block.notes[active.mark] ?? ''} /></p><English of={block.notes[active.mark]} />
        </div>}
      </div>;
    })}</div>
  </Card>;
}

function Listen({ block, where }: { block: Extract<Block, { kind: 'listen' }>; where: Where }) {
  const { mode } = useLive();
  const [heard, setHeard] = useStored(`${where.id}:heard`, false);
  const [transcript, setTranscript] = useState(false);
  const [reply, setReply] = useStored(`${where.id}:reply`, '');
  const replyText = useModeText(block.reply);
  return <section className="gl-listen" data-block="listen">
    <div className="gl-listen-before"><small>Antes de escuchar<English of="Antes de escuchar" tight /></small><p>{block.before}</p><English of={block.before} /></div>
    <AudioDeck src={block.src} title={block.title} channel={block.channel} accent="#7fd3ff" allowSlow playingMessage="Escucha sin leer. La transcripción sigue oculta." onComplete={() => setHeard(true)} />
    {!heard ? <div className="gl-listen-locked">
      <p>Las preguntas se abren cuando termina el audio.<English of="Las preguntas se abren cuando termina el audio." tight /></p>
      <button type="button" className="gl-link" data-open-questions onClick={() => setHeard(true)}>{mode === 'teacher' ? 'Abrir las preguntas ahora' : 'No puedo escuchar el audio: abrir las preguntas'}</button>
    </div> : <>
      <ChoiceList title="Primera escucha: la idea general" items={[block.gist]} where={{ ...where, id: `${where.id}:gist` }} retry="Escucha otra vez y piensa en el mensaje completo." />
      <ChoiceList title="Segunda escucha: los detalles" items={block.details} where={{ ...where, id: `${where.id}:details` }} retry="Escucha otra vez esa parte y prueba otra opción." />
      <div className="gl-row"><button type="button" className="gl-chip-button" data-transcript aria-pressed={transcript} onClick={() => setTranscript(v => !v)}>{transcript ? 'Ocultar transcripción' : 'Ver transcripción'}<English of={transcript ? 'Ocultar transcripción' : 'Ver transcripción'} tight /></button></div>
      {transcript && <p className="gl-transcript"><Rich text={block.transcript} /><English of={block.transcript} /></p>}
      {replyText && <div className="gl-listen-reply">
        <h4>Y ahora tú<English of="Y ahora tú" tight /></h4><p><Rich text={replyText} /></p><English of={replyText} />
        {mode === 'self' && <textarea aria-label="Tu respuesta" rows={3} value={reply} onChange={event => setReply(event.target.value)} placeholder="Escribe tu respuesta…" lang="es" />}
      </div>}
    </>}
  </section>;
}

type Recognition = { lang: string; interimResults: boolean; continuous: boolean; start: () => void; stop: () => void; onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };
type VoiceWindow = Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };

/** Browser dictation when the browser really supports it; otherwise the button is not shown. */
function Dictate({ onText }: { onText: (text: string) => void }) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const recognition = useRef<Recognition | null>(null);
  useEffect(() => {
    const voice = window as VoiceWindow;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupported(Boolean(voice.SpeechRecognition ?? voice.webkitSpeechRecognition));
    return () => recognition.current?.stop();
  }, []);
  if (!supported) return null;
  const toggle = () => {
    if (listening) { recognition.current?.stop(); return; }
    const voice = window as VoiceWindow;
    const Engine = voice.SpeechRecognition ?? voice.webkitSpeechRecognition;
    if (!Engine) return;
    const engine = new Engine();
    engine.lang = 'es-MX'; engine.interimResults = false; engine.continuous = false;
    engine.onresult = event => { const text = Array.from(event.results).map(r => r[0]?.transcript ?? '').join(' ').trim(); if (text) onText(text); };
    engine.onend = () => setListening(false);
    engine.onerror = () => setListening(false);
    recognition.current = engine;
    setListening(true);
    try { engine.start(); } catch { setListening(false); }
  };
  return <button type="button" className="gl-chip-button" data-dictate aria-pressed={listening} onClick={toggle}>{listening ? '■ Detener' : '🎙 Dictar'}</button>;
}

/** One conversation card at a time: the question leads, help is there when needed. */
function Talk({ block, where }: { block: Extract<Block, { kind: 'talk' }>; where: Where }) {
  const { mode } = useLive();
  const { results } = useStore();
  const [index, setIndex] = useStored(`${where.id}:card`, 0);
  const [answers, setAnswers] = useStored<Record<number, string>>(`${where.id}:answers`, {});
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [follow, setFollow] = useState<Record<number, number>>({});
  const save = useRecord(where);
  const card: TalkCard = block.cards[Math.min(index, block.cards.length - 1)];
  const talked = (i: number) => Boolean(results[`${where.id}:${i}`]?.ok);
  const toggle = (key: string) => setOpen(prev => ({ ...prev, [`${index}:${key}`]: !prev[`${index}:${key}`] }));
  const isOpen = (key: string) => Boolean(open[`${index}:${key}`]);
  const shownFollowUps = mode === 'teacher' ? card.followUps.length : follow[index] ?? 0;
  const swap = useModeText(block.swap);
  const last = index === block.cards.length - 1;
  const done = () => { if (!talked(index)) save(index, true, card.q, ''); if (!last) setIndex(index + 1); };
  return <section className="gl-talk" data-block="talk">
    <nav className="gl-talk-dots" aria-label="Preguntas">{block.cards.map((c, i) => <button type="button" key={i} data-card={i} aria-current={i === index ? 'step' : undefined} className={talked(i) ? 'is-done' : ''} aria-label={`Pregunta ${i + 1}${talked(i) ? ', conversada' : ''}`} onClick={() => setIndex(i)}>{i + 1}</button>)}</nav>
    <article className="gl-talk-card" key={index}>
      <small>Pregunta {index + 1} de {block.cards.length}</small>
      <h3 className="gl-talk-q">{card.q}<English of={card.q} tight /></h3>
      {shownFollowUps > 0 && <ul className="gl-follow" data-follow-list>{card.followUps.slice(0, shownFollowUps).map((f, k) => <li key={k}>{f}<English of={f} tight /></li>)}</ul>}
      {mode === 'self' && shownFollowUps < card.followUps.length && <button type="button" className="gl-talk-more" data-follow-ups onClick={() => setFollow(prev => ({ ...prev, [index]: (prev[index] ?? 0) + 1 }))}>＋ Otra pregunta sobre esto</button>}
      <ul className="gl-phrases" aria-label="Expresiones útiles">{card.phrases.map((p, k) => <li key={k}><Rich text={p} /><English of={p} tight /></li>)}</ul>
      <div className="gl-row">
        <button type="button" className="gl-chip-button" data-hint aria-pressed={isOpen('hint')} onClick={() => toggle('hint')}>Pista<English of="Pista" tight /></button>
        <button type="button" className="gl-chip-button" data-example aria-pressed={isOpen('example')} onClick={() => toggle('example')}>Ejemplo de respuesta<English of="Ejemplo de respuesta" tight /></button>
      </div>
      {isOpen('hint') && <p className="gl-talk-help"><Rich text={card.hint} /><English of={card.hint} /></p>}
      {isOpen('example') && <p className="gl-talk-help gl-talk-example"><Rich text={card.example} /><English of={card.example} /></p>}
      {mode === 'self' ? <div className="gl-talk-answer">
        <label htmlFor={`${where.id}-answer`}>Responde en voz alta y, si quieres, escribe tu respuesta aquí.</label>
        <textarea id={`${where.id}-answer`} rows={3} value={answers[index] ?? ''} onChange={event => setAnswers(prev => ({ ...prev, [index]: event.target.value }))} placeholder="Yo vivo en… desde…" lang="es" />
        <Dictate onText={text => setAnswers(prev => ({ ...prev, [index]: `${prev[index] ? `${prev[index]} ` : ''}${text}` }))} />
      </div> : card.teacher && <aside className="gl-teacher-note" data-teacher-note><b>Para el profesor</b><p>{card.teacher}</p><English of={card.teacher} /></aside>}
      <footer className="gl-talk-foot">
        {card.next && <p className="gl-talk-next">{card.next}<English of={card.next} tight /></p>}
        <button type="button" className="gl-primary" data-talked onClick={done}>{last ? (talked(index) ? '✓ Conversada' : 'Terminar la conversación') : 'Siguiente pregunta →'}<English of={last ? (talked(index) ? '✓ Conversada' : 'Terminar la conversación') : 'Siguiente pregunta →'} tight /></button>
      </footer>
    </article>
    {swap && <p className="gl-swap"><span aria-hidden="true">⇄</span> <Rich text={swap} /><English of={swap} /></p>}
  </section>;
}

function Write({ block, where }: { block: Extract<Block, { kind: 'write' }>; where: Where }) {
  const { mode } = useLive();
  const [text, setText] = useStored(`${where.id}:text`, '');
  const [review, setReview] = useStored<ReturnType<typeof reviewWriting> | null>(`${where.id}:review`, null);
  const [help, setHelp] = useState<'starters' | 'words' | 'model' | null>(null);
  const save = useRecord(where);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const box = useRef<HTMLTextAreaElement>(null);
  const insert = (starter: string) => { setText(prev => `${prev}${prev && !prev.endsWith(' ') ? ' ' : ''}${starter}`); box.current?.focus(); };
  return <Card kind="write" title={block.title}>
    <p className="gl-situation"><Rich text={block.situation} /><English of={block.situation} /></p>
    <ul className="gl-task-list">{block.task.map((t, k) => <li key={k}><Rich text={t} /><English of={t} tight /></li>)}</ul>
    <textarea ref={box} className="gl-write-box" aria-label="Tu texto" rows={7} value={text} onChange={event => setText(event.target.value)} placeholder="Hola a todos: me llamo…" lang="es" />
    <div className="gl-write-meta"><span data-words={words}>{words} palabras</span><span>{words < block.minWords ? `Mínimo: ${block.minWords}` : 'Buena extensión'}</span></div>
    <div className="gl-row">
      {(['starters', 'words', 'model'] as const).map((kind, k) => <button type="button" key={k} className="gl-chip-button" data-help={kind} aria-pressed={help === kind} onClick={() => setHelp(prev => prev === kind ? null : kind)}>{kind === 'starters' ? 'Comienzos de frase' : kind === 'words' ? 'Palabras útiles' : 'Ver un ejemplo'}<English of={kind === 'starters' ? 'Comienzos de frase' : kind === 'words' ? 'Palabras útiles' : 'Ver un ejemplo'} tight /></button>)}
    </div>
    {help === 'starters' && <div className="gl-tiles gl-tiles-soft">{block.starters.map((s, k) => <button type="button" key={k} onClick={() => insert(s)}>{s}<English of={s} tight /></button>)}</div>}
    {help === 'words' && <ul className="gl-phrases">{block.words.map((w, k) => <li key={k}>{w}<English of={w} tight /></li>)}</ul>}
    {help === 'model' && <p className="gl-model"><Rich text={block.model} /><English of={block.model} /></p>}
    <div className="gl-row gl-write-actions">
      <button type="button" className="gl-primary" data-review disabled={words < 5} onClick={() => { const result = block.checks ? reviewWithRules(text, block.checks, block.warnings) : reviewWriting(text); setReview(result); save(0, words >= block.minWords, block.title, ''); }}>Revisar mi texto<English of="Revisar mi texto" tight /></button>
      {mode === 'teacher' && <span className="gl-hint">Después, léanlo juntos y corrijan lo que la revisión no ve.</span>}
    </div>
    {review && <div className="gl-review" data-review-result>
      <h4>Revisión de las estructuras de la clase<English of="Revisión de las estructuras de la clase" tight /></h4>
      <ul>{review.uses.map((use, k) => <li key={k} className={use.found ? 'is-ok' : 'is-missing'}><span aria-hidden="true">{use.found ? '✓' : '○'}</span><div><b>{use.label}</b>{use.found ? <small>«{use.found}»</small> : <small>{use.tip}<English of={use.tip} tight /></small>}<English of={use.label} tight /></div></li>)}</ul>
      {review.problems.length > 0 && <><h4>Revisa estas frases</h4><ul>{review.problems.map((p, k) => <li key={k} className="is-problem"><span aria-hidden="true">!</span><div><b>«{p.text}»</b><small>{p.why}<English of={p.why} tight /></small></div></li>)}</ul></>}
      <p className="gl-hint">Esta revisión busca solo las estructuras de la clase y sus errores típicos. No corrige la ortografía ni el resto del texto.</p>
    </div>}
  </Card>;
}

/** The first-try mistakes of this class, from the real answers. */
function Review() {
  const { results } = useStore();
  const { go } = useLive();
  const mistakes = Object.entries(results).filter(([, r]) => !r.first && r.right).map(([id, r]) => ({ id, ...r })) as (Result & { id: string })[];
  if (!mistakes.length) return <Card kind="review" title="Tus errores en esta clase"><p className="gl-hint">{Object.keys(results).length ? 'No hay errores registrados: todas tus respuestas fueron correctas al primer intento.' : 'Todavía no hay respuestas registradas. Cuando hagas los ejercicios, aquí verás los errores para repasarlos.'}</p></Card>;
  return <Card kind="review" title="Tus errores en esta clase">
    <ul className="gl-review-list">{mistakes.slice(0, 8).map((m, k) => <li key={k}>
      <div><p>{m.prompt}</p><small>Respuesta: <b>{m.right}</b>{m.ok ? ' · ya la corregiste' : ''}</small></div>
      <button type="button" className="gl-chip-button" data-review-go onClick={() => go(m.stage, m.step)}>Repasar<English of="Repasar" tight /></button>
    </li>)}</ul>
    {mistakes.length > 8 && <p className="gl-hint">Y {mistakes.length - 8} más.</p>}
  </Card>;
}

function Restart() {
  const { clear } = useStore();
  const { go } = useLive();
  const [confirm, setConfirm] = useState(false);
  return <div className="gl-restart">
    <button type="button" className="gl-chip-button" data-repeat="practicar" onClick={() => { clear('practicar:'); go(2, 0); }}>Repetir la práctica<English of="Repetir la práctica" tight /></button>
    {confirm ? <span className="gl-row"><span className="gl-hint">Se borran tus respuestas de esta clase en este navegador.</span><button type="button" className="gl-chip-button gl-accent" data-restart-confirm onClick={() => { clear(); setConfirm(false); go(0, 0); }}>Sí, empezar de nuevo</button><button type="button" className="gl-link" onClick={() => setConfirm(false)}>Cancelar</button></span>
      : <button type="button" className="gl-chip-button" data-restart onClick={() => setConfirm(true)}>Empezar la clase de nuevo<English of="Empezar la clase de nuevo" tight /></button>}
  </div>;
}

function Mistakes({ block }: { block: Extract<Block, { kind: 'mistakes' }> }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return <Card kind="mistakes" title={block.title}>
    <ul>{block.items.map((item, i) => <li key={i}>
      <span className="gl-wrong"><i aria-hidden="true">✗</i><s>{item.wrong}</s></span><English of={item.wrong} tight />
      {open[i] ? <><span className="gl-right"><i aria-hidden="true">✓</i>{item.right}</span><English of={item.right} tight /><small>{item.why}<English of={item.why} tight /></small></> : <button type="button" className="gl-link" data-answer-toggle onClick={() => setOpen(prev => ({ ...prev, [i]: true }))}>¿Dónde está el error?<English of="¿Dónde está el error?" tight /></button>}
    </li>)}</ul>
  </Card>;
}

export function LiveBlock({ block, where }: { block: Block; where: Where }) {
  const { mode } = useLive();
  switch (block.kind) {
    case 'guide': return <Guide text={block.text} />;
    case 'lead': return <div className="gl-lead"><p><Rich text={block.text} /></p><English of={block.text} text={block.en} /></div>;
    case 'concept': return <section className={`gl-concept gl-tone-${block.tone}`} data-block="concept">
      <div className="gl-concept-copy">
        <header><span className="gl-badge">{block.label}</span><English of={block.label} text={block.en} gloss /></header>
        <h3>{block.question}<English of={block.question} tight /></h3>
        <p className="gl-meaning"><Rich text={block.meaning} /></p>
        <English of={block.meaning} />
        <div className="gl-formulas">{block.formula.map((f, k) => <code key={k}>{f}<English of={f} tight /></code>)}</div>
      </div>
      {block.art && <ConceptArt art={block.art} />}
      <ul className="gl-examples">{block.examples.map((example, e) => <li key={e}><span><Rich text={example.es} /></span><English of={example.es} text={example.en} /></li>)}</ul>
      {block.note && <p className="gl-note"><Rich text={block.note} /><English of={block.note} /></p>}
    </section>;
    case 'compare': return <Card kind="compare" title={block.title}><div className="gl-compare-grid">{block.columns.map((col, k) => <article key={k} className={`gl-tone-${col.tone}`}>
      <span className="gl-badge">{col.label}</span><p><Rich text={col.sentence} /></p><English of={col.sentence} tight /><small>{col.idea}</small><English of={col.idea} text={col.en} />
    </article>)}</div></Card>;
    case 'tip': return <aside className="gl-tip"><span aria-hidden="true">{block.icon}</span><div><h4>{block.title}<English of={block.title} tight /></h4><p><Rich text={block.text} /></p><English of={block.text} text={block.en} /></div></aside>;
    case 'table': return <Card kind="ref-table" title={block.title}><div className="gl-table-wrap"><table className="gl-table"><thead><tr>{block.head.map((h, k) => <th key={k} scope="col"><Rich text={h} /><English of={h} tight /></th>)}</tr></thead><tbody>{block.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => c === 0 ? <th key={c} scope="row"><Rich text={cell} /><English of={cell} tight /></th> : <td key={c}><Rich text={cell} /><English of={cell} tight /></td>)}</tr>)}</tbody></table></div>{block.note && <p className="gl-note"><Rich text={block.note} /><English of={block.note} /></p>}</Card>;
    case 'mistakes': return <Mistakes block={block} />;
    case 'visual': return <LiveVisual visual={block.visual} where={where} />;
    case 'explore': return <Explore block={block} where={where} />;
    case 'choice': return <ChoiceList title={block.title} items={block.items} where={where} />;
    case 'classify': return <Classify block={block} where={where} />;
    case 'fix': return <Fix block={block} where={where} />;
    case 'chat-fill': return <ChatFill block={block} where={where} />;
    case 'build': return <Build block={block} where={where} />;
    case 'machine': return <Machine block={block} where={where} />;
    case 'rewrite': return <Rewrite block={block} where={where} />;
    case 'listen': return <Listen block={block} where={where} />;
    case 'talk': return <Talk block={block} where={where} />;
    case 'write': return <Write block={block} where={where} />;
    case 'recap': return <div className="gl-recap">{block.items.map((item, r) => <article key={r} className={`gl-tone-${item.tone}`}><span className="gl-badge">{item.label}</span><English of={item.label} text={item.en} gloss /><code>{item.formula}<English of={item.formula} tight /></code><p>{item.example}</p><English of={item.example} tight /><small>{item.caption}<English of={item.caption} tight /></small></article>)}</div>;
    case 'review': return <Review />;
    case 'restart': return <Restart />;
    case 'link': return <section className="gl-next" data-block="link"><h3>{block.title}<English of={block.title} tight /></h3><p><Rich text={block.text} /></p><English of={block.text} text={block.en} /><a className="gl-primary" href={block.href} data-next-link>{block.label} →<English of={block.label} tight /></a></section>;
    case 'teacher': return mode === 'teacher' ? <aside className="gl-teacher-note" data-teacher-note><b>Para el profesor</b><p>{block.text}</p><English of={block.text} /></aside> : null;
  }
}
