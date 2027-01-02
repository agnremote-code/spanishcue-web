#!/usr/bin/env python3
"""Replaces every voice in class audio with Ale's cloned voice
(ElevenLabs) until the month's characters run out: grammar classes first (A0 to C2), then the
nivelación class, then Autoestudio, lowest level first. Women and deliberate country accents keep
their voices. The legacy grammar-classroom listenings are not touched (their word-timing metadata
comes from edge-tts).

Runs in GitHub Actions after scripts/generate-trainer-voice.ts (.github/workflows/trainer-voice.yml).
Clips come from scripts/ale-voice-class-clips.mjs. Each family keeps its own files, formats and
manifests: this script writes the new MP3 in place and updates the manifest/state fields that the
family's edge-tts generator checks, so that generator treats the clip as current and never records
over it. If a clip's text changes later, the edge-tts generator records it again with the old voice
(the fallback) until there is quota for Ale's voice. docs/voz-ale/ledger.json lists every clip
recorded with Ale's voice. Audio generated during a paid ElevenLabs plan keeps its commercial licence.
"""
import array, base64, hashlib, json, os, pathlib, subprocess, sys, time, urllib.error, urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
API = 'https://api.elevenlabs.io/v1'
KEY = os.environ.get('ELEVENLABS_API_KEY', '')
VOICE_NAME = os.environ.get('ELEVENLABS_VOICE_NAME', 'Ale SpanishCue')
MODEL = os.environ.get('ELEVENLABS_MODEL', 'eleven_multilingual_v2')
BUDGET_SHARE = float(os.environ.get('VOICE_BUDGET_SHARE', '0.95'))
MONTH_CAP = int(os.environ.get('VOICE_MONTH_CAP', '95000'))  # Creator: 100,000 characters a month
LEDGER = ROOT / 'docs/voz-ale/ledger.json'
SPEED = {'a0': 0.88, 'a1': 0.9, 'a2': 0.94, 'b1': 0.97, 'b2': 1.0, 'c1': 1.0, 'c2': 1.0}
ORDER = ['a0', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2']

NIV_MANIFEST = ROOT / 'app/clase-de-nivelacion/audio-manifest.json'
GL_MANIFEST = ROOT / 'app/grammar-classroom/live/audio/manifest.json'
GC_MANIFEST = ROOT / 'app/grammar-classroom/audio-manifest.json'
E3_MANIFEST = ROOT / 'app/escucha-3d/audio-manifest.json'
AE_STATE = ROOT / 'scripts/autoestudio-audio-state.json'


def autoestudio_helpers():
    """spoken(), digest() and compact() exactly as the Autoestudio generator defines them."""
    source = (ROOT / 'scripts/generate-autoestudio-audio.py').read_text()
    source = source.replace('import edge_tts', 'edge_tts = None').replace('edge_tts.communicate._SSL_CTX = ssl.create_default_context()', '')
    source = source.rsplit('asyncio.run(main())', 1)[0]
    scope = {'__file__': str(ROOT / 'scripts/generate-autoestudio-audio.py'), '__name__': 'autoestudio_audio'}
    exec(compile(source, 'generate-autoestudio-audio.py', 'exec'), scope)
    return scope


def api(path, body=None, accept='application/json'):
    data = json.dumps(body).encode() if body is not None else None
    headers = {'xi-api-key': KEY, 'accept': accept}
    if data:
        headers['content-type'] = 'application/json'
    for attempt in range(1, 5):
        try:
            with urllib.request.urlopen(urllib.request.Request(API + path, data=data, headers=headers), timeout=120) as response:
                return response.read()
        except urllib.error.HTTPError as error:
            if attempt == 4 or (error.code < 500 and error.code != 429):
                raise RuntimeError(f'{path}: HTTP {error.code} {error.read()[:300]!r}')
        except urllib.error.URLError:
            if attempt == 4:
                raise
        time.sleep(2 * attempt)


PLAN_LIMIT = int(os.environ.get('VOICE_PLAN_LIMIT', '0'))  # credits in the plan cycle, as the ElevenLabs dashboard shows (131000)


def history_budget():
    """Characters still affordable from the real cycle counter in the history (History: Read), or None.
    Each history item carries the counter before and after it; credits per character are measured, not assumed."""
    if not PLAN_LIMIT:
        return None
    try:
        items = json.loads(api('/history?page_size=200'))['history']
    except RuntimeError as error:
        print(f'History not readable: {error}', flush=True)
        return None
    if not items:
        return None
    used = items[0]['character_count_change_to']
    cycle = os.environ.get('VOICE_CYCLE_START', '')  # YYYY-MM-DD the plan renewed: older items belong to the last cycle
    if cycle and items[0]['date_unix'] < time.mktime(time.strptime(cycle, '%Y-%m-%d')) - time.timezone:
        print(f'Newest history item predates the renewal on {cycle}: counter starts at 0.', flush=True)
        used = 0
    spent = sum(i['character_count_change_to'] - i['character_count_change_from'] for i in items)
    chars = sum(len(i.get('text') or '') for i in items)
    ratio = max(0.3, spent / chars) if chars else 1.0
    left = int((PLAN_LIMIT - used) * BUDGET_SHARE / ratio)
    print(f'Cycle counter {used}/{PLAN_LIMIT} credits; {ratio:.3f} credits per character -> {left} characters affordable.', flush=True)
    return max(0, left)


def remaining_budget():
    """From the account when the key may read it (user_read), else MONTH_CAP minus what this month already recorded."""
    real = history_budget()
    try:
        sub = json.loads(api('/user/subscription'))
        print(f"Plan: {sub['character_count']}/{sub['character_limit']} characters used.", flush=True)
        return int((sub['character_limit'] - sub['character_count']) * BUDGET_SHARE)
    except RuntimeError as error:
        if 'HTTP 401' not in str(error):
            raise
    trainer = json.loads((ROOT / 'public/datos/entrenador-voz.json').read_text())
    month = time.strftime('%Y-%m')
    ledger = json.loads(LEDGER.read_text()) if LEDGER.exists() else {}
    used = (trainer.get('characters', 0) if trainer.get('month') == month else 0) + (ledger.get('characters', 0) if ledger.get('month') == month else 0)
    print(f'The key cannot read the plan; month cap {MONTH_CAP} minus {used} already recorded.', flush=True)
    capped = max(0, MONTH_CAP - used)
    return capped if real is None else min(capped, real)


def find_voice():
    if os.environ.get('ELEVENLABS_VOICE_ID'):
        return os.environ['ELEVENLABS_VOICE_ID']
    voices = [v for v in json.loads(api('/voices'))['voices'] if v.get('category') == 'cloned']
    match = [v for v in voices if v['name'].strip().lower() == VOICE_NAME.lower()] or (voices if len(voices) == 1 else [])
    if not match:
        raise RuntimeError(f'No cloned voice named {VOICE_NAME!r}')
    return match[0]['voice_id']


def synthesize(voice, text, level):
    audio = api(f'/text-to-speech/{voice}?output_format=mp3_44100_128', {
        'text': text, 'model_id': MODEL,
        'voice_settings': {'stability': 0.55, 'similarity_boost': 0.85, 'style': 0, 'use_speaker_boost': True, 'speed': SPEED[level]},
    }, accept='audio/mpeg')
    if len(audio) < 1000:
        raise RuntimeError(f'Empty audio for {text[:40]!r}')
    return audio


def synthesize_timed(voice, text, level):
    """Same voice and settings, plus character timings (same price) for the word metadata the listening pages keep."""
    body = json.loads(api(f'/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128', {
        'text': text, 'model_id': MODEL,
        'voice_settings': {'stability': 0.55, 'similarity_boost': 0.85, 'style': 0, 'use_speaker_boost': True, 'speed': SPEED[level]},
    }))
    audio = base64.b64decode(body['audio_base64'])
    if len(audio) < 1000:
        raise RuntimeError(f'Empty audio for {text[:40]!r}')
    align = body.get('alignment') or {}
    starts, ends = align.get('character_start_times_seconds') or [], align.get('character_end_times_seconds') or []
    if len(starts) != len(text):  # never expected; spread the words evenly rather than fail
        total = (ends[-1] if ends else len(text) / 14)
        starts = [total * i / len(text) for i in range(len(text))]
        ends = [total * (i + 1) / len(text) for i in range(len(text))]
    words, i = [], 0
    while i < len(text):
        if text[i].isspace():
            i += 1
            continue
        j = i
        while j < len(text) and not text[j].isspace():
            j += 1
        offset = int(round(starts[i] * 1e7))
        words.append({'offset': offset, 'duration': max(1, int(round(ends[j - 1] * 1e7)) - offset), 'text': text[i:j]})
        i = j
    for k in range(1, len(words)):
        words[k]['offset'] = max(words[k]['offset'], words[k - 1]['offset'])
    return audio, words


def synthesize_lines(voice, lines, level):
    """One recording per line (a 3D dialogue); joined later with the pauses the listenings use."""
    return [synthesize(voice, line['text'], level) for line in lines]


def assemble_3d(mp3s, lines, level, dest):
    """Same assembly as scripts/generate-escucha-3d-audio.py: 24 kHz mono, pauses by turn, loudnorm, 40k MP3."""
    sr = 24000
    pause_same = b'\0\0' * int(sr * (0.35 if level in ('a0', 'a1') else 0.22))
    pause_turn = b'\0\0' * int(sr * (0.7 if level in ('a0', 'a1') else 0.45))
    pcm, last = bytearray(b'\0\0' * int(sr * 0.3)), None
    for mp3, line in zip(mp3s, lines):
        if last is not None:
            pcm += pause_turn if line['s'] != last else pause_same
        pcm += subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-f', 's16le', '-ar', str(sr), '-ac', '1', 'pipe:1'], input=mp3, capture_output=True, check=True).stdout
        last = line['s']
    pcm += b'\0\0' * int(sr * 0.4)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', 'pipe:0', '-af', 'loudnorm=I=-17:TP=-1.5:LRA=11',
                    '-ar', str(sr), '-codec:a', 'libmp3lame', '-b:a', '40k', str(dest)], input=bytes(pcm), check=True)
    return round(len(pcm) / 2 / sr, 2)


def encode(mp3, bitrate):
    """24 kHz mono MP3, the format every class family already uses."""
    return subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-ar', '24000', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', bitrate, '-f', 'mp3', 'pipe:1'],
                          input=mp3, capture_output=True, check=True).stdout


def signal(path):
    pcm = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 's16le', '-ar', '24000', '-ac', '1', '-'])
    samples = array.array('h', pcm)
    peak = max(abs(x) for x in samples)
    rms = (sum(x * x for x in samples) / len(samples)) ** .5
    return len(samples) / 24000, peak, rms


def main():
    dry = os.environ.get('VOICE_DRY_RUN')  # plan only: VOICE_DRY_RUN=<characters available>
    if dry:
        voice, budget = 'dry-run', int(dry)
    else:
        if not KEY:
            sys.exit('ELEVENLABS_API_KEY is missing (repository secret).')
        voice = find_voice()
        budget = remaining_budget()

    clips = json.loads(subprocess.run(['node', 'scripts/ale-voice-class-clips.mjs'], cwd=ROOT, capture_output=True, check=True, text=True).stdout)
    ae = autoestudio_helpers()
    ledger = json.loads(LEDGER.read_text()) if LEDGER.exists() else {'voice': voice, 'clips': {}}
    if ledger.get('month') != time.strftime('%Y-%m'):
        ledger['characters'] = 0  # new month, new quota
    niv = json.loads(NIV_MANIFEST.read_text())
    gl = json.loads(GL_MANIFEST.read_text())
    gc = json.loads(GC_MANIFEST.read_text())
    gc_by_id = {c['id']: c for c in gc['clips']}
    e3 = json.loads(E3_MANIFEST.read_text())
    ae_state = json.loads(AE_STATE.read_text())
    niv_by_id = {c['id']: c for c in niv['clips']}
    gl_by_id = {c['id']: c for c in gl['clips']}
    sha = lambda text: hashlib.sha256(text.encode()).hexdigest()

    jobs = []  # (level, rank, ledger id, text to say, writer)
    for clip in clips['nivelacion']:
        entry = niv_by_id.get(clip['id'])
        if not entry or entry.get('textSha256') != sha(clip['text']):
            continue  # not recorded yet by its own generator: leave it alone
        path = ROOT / 'public/audio/nivelacion' / f"{clip['id']}.mp3"
        def write(mp3, entry=entry, path=path):
            path.write_bytes(encode(mp3, '48k'))
            duration, _, _ = signal(path)
            entry.update(sha256=hashlib.sha256(path.read_bytes()).hexdigest(), durationSeconds=round(duration, 2))
        jobs.append((clip['level'], 0, f"nivelacion/{clip['id']}", clip['text'], write))
    for clip in clips['grammarLive']:
        entry = gl_by_id.get(clip['id'])
        if not entry or entry.get('transcriptSha256') != sha(clip['text']):
            continue
        path = ROOT / 'public' / entry['src'].lstrip('/')
        def write(mp3, entry=entry, path=path):
            path.write_bytes(encode(mp3, '48k'))
            duration, peak, rms = signal(path)
            entry.update(sha256=hashlib.sha256(path.read_bytes()).hexdigest(), durationSeconds=round(duration, 2), codec='mp3', sampleRate=24000, channels=1, peakPCM=peak, rmsPCM=round(rms, 2))
        jobs.append((clip['level'], 1, f"grammar-live/{clip['id']}", clip['text'], write))
    for clip in clips['grammarClassroom']:
        entry = gc_by_id.get(clip['id'])
        if not entry or entry.get('transcriptSha256') != sha(clip['text']):
            continue
        path = ROOT / 'public' / entry['src'].lstrip('/')
        def write(timed, entry=entry, path=path):
            mp3, words = timed
            path.write_bytes(encode(mp3, '48k'))
            probe = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', str(path)]))
            _, peak, rms = signal(path)
            (ROOT / entry['wordMetadata']).write_text(json.dumps(words, ensure_ascii=False) + '\n')
            # voice keeps the edge-tts key so that generator still treats the file as current.
            entry.update(sha256=hashlib.sha256(path.read_bytes()).hexdigest(), durationSeconds=float(probe['format']['duration']), codec='mp3', sampleRate=24000, channels=1, peakPCM=peak, rmsPCM=round(rms, 2), recordedWith="Ale's own cloned voice (ElevenLabs)")
        jobs.append((clip['level'], 0, f"grammar-classroom/{clip['id']}", clip['text'], write))
    for clip in clips['escucha3d']:
        entry = e3['clips'].get(clip['key'])
        if not entry:
            continue  # the edge-tts generator has not built it yet: nothing to replace
        path = ROOT / 'public' / entry['src'].lstrip('/')
        def write(mp3s, entry=entry, path=path, clip=clip):
            # hash stays: the edge-tts generator keeps the file while the lines do not change.
            entry.update(seconds=assemble_3d(mp3s, clip['lines'], clip['level'], path), voice="Ale (ElevenLabs)")
        text = '\n'.join(line['text'] for line in clip['lines'])
        jobs.append((clip['level'], 0 if clip['free'] else 1, f"escucha-3d/{clip['key']}", text, write))
    for clip in clips['autoestudio']:
        path = ROOT / 'public/audio/autoestudio' / f"{clip['key']}.mp3"
        if ae_state.get(clip['key']) != ae['digest'](clip) or not path.exists():
            continue
        def write(mp3, clip=clip, path=path):
            path.write_bytes(ae['compact'](mp3))
            ae_state[clip['key']] = ae['digest'](clip)  # unchanged: the edge-tts generator keeps it
        jobs.append((clip['level'], 2 if clip['role'] == 'teacher' else 3, f"autoestudio/{clip['key']}", ae['spoken'](clip['text']), write))

    # Ale, 2026-12-02: grammar classes first (A0 to C2), then nivelación, then Autoestudio lowest level first.
    # Ale, 2026-12-03: the main listening of every grammar class first (they were left out before).
    # 2026-12-03: then the FREE 3D listenings shown on Material ELE (all their levels), then Navidad/Nochevieja level by level.
    family = lambda job: (-1 if job[2].startswith('grammar-classroom/') else 0 if job[2].startswith('grammar-live/') else 1 if job[2].startswith('nivelacion/')
                          else (1.5 if job[1] == 0 else 1.6) if job[2].startswith('escucha-3d/') else 2)
    jobs.sort(key=lambda job: (family(job), ORDER.index(job[0]) if family(job) not in (1, 1.5) else 0, job[1], job[2]))
    todo = []
    for job in jobs:
        level, _, ident, text, _ = job
        if ledger['clips'].get(ident) == sha(text):
            continue
        if len(text) > budget:
            break  # priority order: stop, never skip ahead
        budget -= len(text)
        todo.append(job)
    if dry:
        plan = {}
        for level, rank, ident, text, _ in todo:
            key = f"{level}:{ident.split('/')[0]}"
            plan[key] = plan.get(key, 0) + len(text)
        print(f'{len(jobs)} eligible, {len(todo)} planned:', plan)
        return
    print(f'{len(jobs)} class clips can use Ale\'s voice; {sum(1 for j in jobs if ledger["clips"].get(j[2]) == sha(j[3]))} done; recording {len(todo)} now.', flush=True)

    def save():
        NIV_MANIFEST.write_text(json.dumps(niv, ensure_ascii=False, indent=2) + '\n')
        GL_MANIFEST.write_text(json.dumps(gl, ensure_ascii=False, indent=2) + '\n')
        GC_MANIFEST.write_text(json.dumps(gc, ensure_ascii=False, indent=2) + '\n')
        E3_MANIFEST.write_text(json.dumps(e3, ensure_ascii=False, indent=1) + '\n')
        AE_STATE.write_text(json.dumps(ae_state, ensure_ascii=False, sort_keys=True, separators=(',', ':')) + '\n')
        LEDGER.parent.mkdir(parents=True, exist_ok=True)
        LEDGER.write_text(json.dumps({'voice': voice, 'note': "Clips recorded with Ale's cloned voice (ElevenLabs); value = sha256 of the spoken text. characters = spent so far this month.", 'month': time.strftime('%Y-%m'), 'characters': ledger.get('characters', 0), 'clips': dict(sorted(ledger['clips'].items()))}, ensure_ascii=False, indent=0) + '\n')

    done = 0
    try:
        for level, _, ident, text, write in todo:
            try:
                if ident.startswith('escucha-3d/'):
                    audio = synthesize_lines(voice, next(c for c in clips['escucha3d'] if f"escucha-3d/{c['key']}" == ident)['lines'], level)
                else:
                    audio = (synthesize_timed if ident.startswith('grammar-classroom/') else synthesize)(voice, text, level)
            except RuntimeError as error:
                if 'quota' in str(error).lower():
                    print('Quota reached: stopping.', flush=True)
                    break
                raise
            write(audio)
            ledger['clips'][ident] = sha(text)
            ledger['characters'] = ledger.get('characters', 0) + len(text)
            done += 1
            if done % 50 == 0:
                save()
                print(f'{done} class clips…', flush=True)
    finally:
        save()
        levels = {}
        for level, _, ident, text, _ in jobs:
            stats = levels.setdefault(level, [0, 0])
            stats[1] += 1
            stats[0] += ledger['clips'].get(ident) == sha(text)
        print('Coverage by level (done/total): ' + ', '.join(f'{k.upper()} {v[0]}/{v[1]}' for k, v in sorted(levels.items(), key=lambda kv: ORDER.index(kv[0]))), flush=True)


if __name__ == '__main__':
    main()
