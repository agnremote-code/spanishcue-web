/**
 * Ale's recorded voice for the conjugation trainer (ElevenLabs clone, generated once as static MP3s).
 *
 * The clip list is derived from the public conjugation engine and shared by the generator
 * (scripts/generate-trainer-voice.ts), the trainer (spokenText) and the tests. The clips themselves
 * never enter the bundle: the trainer fetches /datos/entrenador-voz.json (text → [file, start, end]) once and
 * falls back to the browser's own voice for any form without a clip.
 */
import { FREE_VERBS } from "./drill";
import { PRONOUNS, PRACTICE_TENSES, answerPrefixOf, answersFor, isNonPersonal, pronounLabel, validPronoun, type Card, type PracticeTense } from "./srs";

export const VOICE_CLIP_DIR = "/audio/entrenador";
export const VOICE_MANIFEST_PATH = "/datos/entrenador-voz.json"; // outside /audio: that folder holds MP3s only

/** The exact words the trainer reads aloud for a card («vos hablás», «ellos no hablen»). */
export function spokenText(card: Card, answer: string) {
  const pronoun = card.pronoun === "-" ? "" : pronounLabel(card.tense, card.pronoun).split(" / ")[0];
  const prefix = answerPrefixOf(card.tense);
  return `${pronoun} ${prefix ? `${prefix} ` : ""}${answer}`.trim();
}

/** Generation priority: what free users hear first, then the most taught PRO tenses. */
/** Month 1 (Ale, 2026-12-02): basic levels first, so only the A1–A2 tenses; the rest of the quota goes to grammar classes. */
export const VOICE_TENSE_PRIORITY: PracticeTense[] = ["presente", "indefinido", "imperfecto", "futuro", "perfecto"];
/** Next in line when there is more quota (B1+). */
export const VOICE_TENSE_LATER: PracticeTense[] = [
  "condicional", "subjPresente", "imperativo", "gerundio", "participio", "imperativoNegativo", "pluscuamperfecto", "subjImperfecto",
];

export type VoiceClipGroup = { id: string; verb: string; tense: PracticeTense; texts: string[] };

/**
 * Clips grouped by verb and tense (one MP3 per group, its forms back to back with short pauses),
 * in priority order: tense by tense, verbs by frequency. The presente group starts with the
 * infinitive. A text already in an earlier group is not recorded twice.
 */
export function voiceClipGroups(verbs: string[] = FREE_VERBS, tenses: PracticeTense[] = VOICE_TENSE_PRIORITY): VoiceClipGroup[] {
  const seen = new Set<string>();
  const groups: VoiceClipGroup[] = [];
  for (const tense of tenses) {
    if (!PRACTICE_TENSES.some((info) => info.key === tense)) continue;
    for (const verb of verbs) {
      const texts: string[] = [];
      const add = (text: string) => { if (text && !seen.has(text)) { seen.add(text); texts.push(text); } };
      if (tense === "presente") add(verb);
      const pronouns = isNonPersonal(tense) ? (["-"] as const) : PRONOUNS.map((pronoun) => pronoun.key);
      for (const pronoun of pronouns) {
        const card: Card = { verb, tense, pronoun };
        if (!validPronoun(tense, pronoun)) continue;
        const answer = answersFor(card)[0];
        if (answer) add(spokenText(card, answer));
      }
      if (texts.length) groups.push({ id: `${verb}-${tense}`, verb, tense, texts });
    }
  }
  return groups;
}

/** Every text to record, in priority order. */
export const voiceClipTexts = (verbs?: string[], tenses?: PracticeTense[]) => voiceClipGroups(verbs, tenses).flatMap((group) => group.texts);
