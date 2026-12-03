# Ale's voice (ElevenLabs clone)

Owner decision 2026-12-02: Ale's cloned voice («Ale SpanishCue») on every site audio, every speaker,
unchanged (no pitch shift). Order: trainer → grammar classes A0→C2 → nivelación → Autoestudio → 3D worlds last.

- Run: change `docs/voz-ale/RUN` on a `claude/voz-ale-*` branch → `.github/workflows/trainer-voice.yml`.
  Needs the `ELEVENLABS_API_KEY` secret (permissions: Text to Speech, Voices read, History read).
- Earlier generations are downloaded from the ElevenLabs history for free before anything new is paid.
- The run commits with GITHUB_TOKEN, which does not start CI: push a normal commit afterwards.
- Month cap: `VOICE_MONTH_CAP` against the repository counters (`public/datos/entrenador-voz.json`
  `characters`, `docs/voz-ale/ledger.json` `characters`). The key cannot read the plan.
- Audio generated during a paid plan keeps its commercial licence after cancelling.

## Coverage after month 1 (December 2026)
- Trainer: 102 verbs × presente, indefinido, imperfecto, futuro, perfecto, all pronouns incl. vos (3,597 forms).
- Grammar classes (grammar-live): A0, A1, A2, B1, B2, C1 complete; C2 5 of 32.
- Pending: C2 rest, nivelación, Autoestudio (~360k characters), 3D worlds (~1.5M). Legacy grammar-classroom
  listenings keep edge-tts (word-timing metadata).
- 2026-12-02: lesson 549 voice message re-recorded after the modern-payments update (735 characters; cap raised to 146,000 with Ale's OK).

## 2026-12-03: main grammar listenings

The 57 main listenings of the grammar classes (`/audio/grammar-classroom/<id>.mp3` and the free
`/audio/grammar-free/40|41.mp3`) were left out of the first month by mistake. They now go first,
recorded with ElevenLabs `with-timestamps` so `docs/audits/grammar-audio-words/<id>.json` keeps real
word timings. Measured cost on this account: about 0.44 credits per character (history 2026-12-02:
62,884 credits for 142,926 characters). Cycle counter on 2026-12-03: 82,627 of 131,000 used.
- 2026-12-03T04:01:48Z checkpoint

## 2026-12-03: 3D listenings

FREE worlds Estados Unidos and México (all levels, the Material ELE free audios), Navidad A0–A2,
Nochevieja A0–A1 and 8 of 18 A2 listenings now use Ale's voice. The plan's credits ran out
(«quota reached») during Nochevieja A2; everything else stays on edge-tts until the next paid cycle.
