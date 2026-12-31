#!/usr/bin/env python3
"""Build the Comprensión auditiva audio for the 3D games from
app/escucha-3d/content/<game>/<level>.json with Edge neural voices from many
Spanish-speaking countries. Runs in GitHub Actions (.github/workflows/
escucha-3d-audio.yml): the content hash in audio-manifest.json skips clips
that did not change. Requires edge-tts and ffmpeg."""
import asyncio, hashlib, json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'app/escucha-3d/content'
OUT = ROOT / 'public/audio/escucha-3d'
# Clips a public page plays (games.mjs `publicClips`, Material ELE) keep a public
# prefix; every other clip is protected. tests/escucha-3d.test.mjs checks that the
# manifest src matches games.mjs audioSrc, so this set cannot drift silently.
PUBLIC_CLIPS = {
    'usa': {'a1-florida', 'a1-california', 'a2-nueva-york', 'a2-texas', 'b1-hawai', 'b1-california'},
    'mexico': {'a1-cdmx', 'a1-jalisco', 'a2-cdmx', 'a2-oaxaca', 'b1-oaxaca', 'b1-jalisco'},
}
FREE_OUT = ROOT / 'public/audio/escucha-3d-libre'


def out_dir(game, level, clip_id):
    return FREE_OUT if f"{level.lower()}-{clip_id}" in PUBLIC_CLIPS.get(game, set()) else OUT
MANIFEST = ROOT / 'app/escucha-3d/audio-manifest.json'
RATE = {'A0': '-22%', 'A1': '-14%', 'A2': '-7%', 'B1': '-3%', 'B2': '+0%', 'C1': '+0%', 'C2': '+4%'}
SR = 24000
VERSION = 3
# Owner decision (2026-11-12/13): every woman is spoken by Dalia (es-MX) and every man
# by Jorge (es-MX). Owner 2026-11-25: the multilingual Emma/Florian sounded
# American (aspirated h, untrilled r), so both are native Spanish now. The `voice` in the content stays as the character's identity
# (country + gender, app/escucha-3d/voices.json); a small pitch shift per
# character keeps two women or two men in one dialogue apart.
VOICES = json.loads((ROOT / 'app/escucha-3d/voices.json').read_text())
ENGINE = {'f': 'es-MX-DaliaNeural', 'm': 'es-MX-JorgeNeural'}
SHIFT = {'f': [0, -8, 8, -14, 14, -20, 20], 'm': [0, -5, 5, -9, 9, -13, 13]}
_ORDER = {g: sorted(v for v, d in VOICES.items() if d['gender'] == g) for g in 'fm'}


def gender_of(voice):
    return VOICES[voice]['gender']


def base_shift(voice):
    g = gender_of(voice)
    return SHIFT[g][_ORDER[g].index(voice) % len(SHIFT[g])]


def casting(speakers):
    """(engine voice, pitch) per speaker; same-gender speakers never share a pitch."""
    out, used = [], {'f': set(), 'm': set()}
    for sp in speakers:
        g = gender_of(sp['voice'])
        options = SHIFT[g]
        start = options.index(base_shift(sp['voice']))
        shift = next((options[(start + k) % len(options)] for k in range(len(options)) if options[(start + k) % len(options)] not in used[g]), options[start])
        used[g].add(shift)
        out.append((ENGINE[g], f'{shift:+d}Hz'))
    return out


def clip_digest(level, item):
    """The audio-manifest.json `hash` of one listening clip. The provable-gate
    checker calls this too (BOARD-DECISION-008 Part B), so it must stay the only
    place the clip digest is computed."""
    return hashlib.sha256(json.dumps([VERSION, RATE[level], item['speakers'], item['lines']], sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:20]


sem = asyncio.Semaphore(4)


def pcm_of(mp3: bytes) -> bytes:
    return subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-f', 's16le', '-ar', str(SR), '-ac', '1', 'pipe:1'],
                          input=mp3, capture_output=True, check=True).stdout


async def speak(text, voice, rate, pitch='+0Hz'):
    import edge_tts  # imported here so the BOARD-DECISION-006 checker can reuse casting() without it
    for attempt in range(5):
        try:
            chunks = []
            async for message in edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).stream():
                if message['type'] == 'audio':
                    chunks.append(message['data'])
            data = b''.join(chunks)
            if data:
                return data
        except Exception as error:  # network hiccups: retry
            print(f'retry {attempt + 1} {voice}: {error}', flush=True)
        await asyncio.sleep(2 + attempt * 3)
    raise RuntimeError(f'Could not synthesize with {voice}: {text[:60]}')


async def clip(game, level, item, key, digest):
    async with sem:
        rate = RATE[level]
        pause_same = b'\0\0' * int(SR * (0.35 if level in ('A0', 'A1') else 0.22))
        pause_turn = b'\0\0' * int(SR * (0.7 if level in ('A0', 'A1') else 0.45))
        pcm = bytearray(b'\0\0' * int(SR * 0.3))
        last = None
        cast = casting(item['speakers'])
        for line in item['lines']:
            voice, pitch = cast[line['s']]
            if last is not None:
                pcm += pause_turn if line['s'] != last else pause_same
            pcm += pcm_of(await speak(line['text'], voice, rate, pitch))
            last = line['s']
        pcm += b'\0\0' * int(SR * 0.4)
        dest = out_dir(game, level, item['id']) / f"{game}-{level.lower()}-{item['id']}.mp3"
        dest.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', 'pipe:0',
                        '-af', 'loudnorm=I=-17:TP=-1.5:LRA=11', '-ar', str(SR), '-codec:a', 'libmp3lame', '-b:a', '40k', str(dest)],
                       input=bytes(pcm), check=True)
        seconds = round(len(pcm) / 2 / SR, 2)
        print(f'{key} {seconds}s', flush=True)
        return key, {'hash': digest, 'seconds': seconds, 'src': f"/audio/{out_dir(game, level, item['id']).name}/{game}-{level.lower()}-{item['id']}.mp3"}


VOCES = ROOT / 'app/escucha-3d/voces.json'


async def shout(line, key, digest):
    # Shouted lines (a bumped passer-by, a cry in the hospital): faster, a little
    # higher and louder than the listenings. They use the line's own native
    # voice (es-AR, es-MX...), not the main voices: the owner heard the multilingual
    # voices swear with an English accent («mierda» without a rolled r).
    async with sem:
        pcm = pcm_of(await speak(line['text'], line['voice'], '+8%', '+4Hz')) + b'\0\0' * int(SR * 0.15)
        dest = OUT / f"voces-{line['id']}.mp3"
        dest.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', 'pipe:0',
                        '-af', 'loudnorm=I=-13:TP=-1:LRA=7', '-ar', str(SR), '-codec:a', 'libmp3lame', '-b:a', '48k', str(dest)],
                       input=pcm, check=True)
        seconds = round(len(pcm) / 2 / SR, 2)
        print(f'{key} {seconds}s', flush=True)
        return key, {'hash': digest, 'seconds': seconds, 'src': f"/audio/escucha-3d/voces-{line['id']}.mp3"}


async def main():
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {'clips': {}}
    old = manifest.get('clips', {})
    jobs, keep = [], {}
    for path in sorted(CONTENT.glob('*/*.json')):
        data = json.loads(path.read_text())
        game, level = data['game'], data['level']
        # <level>.busca.json: one-voice announcements (La feria de Villaluz,
        # "Busca y describe"), built like a one-line listening.
        items = data['items'] if 'items' in data else [
            {'id': f"busca-{a['id']}", 'speakers': [{'voice': a['voice']}], 'lines': [{'s': 0, 'text': a['text']}]}
            for a in data.get('announcements', [])]
        for item in items:
            key = f"{game}/{level.lower()}-{item['id']}"
            digest = clip_digest(level, item)
            dest = out_dir(game, level, item['id']) / f"{game}-{level.lower()}-{item['id']}.mp3"
            if old.get(key, {}).get('hash') == digest and dest.exists():
                keep[key] = old[key]
            else:
                jobs.append(clip(game, level, item, key, digest))
    for line in json.loads(VOCES.read_text())['lines']:
        key = f"voces/{line['id']}"
        digest = hashlib.sha256(json.dumps([VERSION, 'shout-native', line['voice'], line['text']], ensure_ascii=False).encode()).hexdigest()[:20]
        dest = OUT / f"voces-{line['id']}.mp3"
        if old.get(key, {}).get('hash') == digest and dest.exists():
            keep[key] = old[key]
        else:
            jobs.append(shout(line, key, digest))
    print(f'{len(jobs)} clips to build, {len(keep)} unchanged', flush=True)
    results = await asyncio.gather(*jobs)
    clips = {**keep, **dict(results)}
    for mp3 in [*OUT.glob('*.mp3'), *FREE_OUT.glob('*.mp3')]:
        if mp3.stem.replace('-', '/', 1) not in clips:
            mp3.unlink()
    MANIFEST.write_text(json.dumps({'producer': 'Edge neural voices (Dalia es-MX for women, Jorge es-MX for men), generated by scripts/generate-escucha-3d-audio.py', 'clips': dict(sorted(clips.items()))}, ensure_ascii=False, indent=1) + '\n')
    print(f'Done: {len(clips)} clips', flush=True)

# Guarded so scripts/check-escucha-3d-provable-stt.py can import this module
# and build its seeded clips with exactly this casting and assembly.
if __name__ == '__main__':
    asyncio.run(main())
