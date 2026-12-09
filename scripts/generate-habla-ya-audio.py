#!/usr/bin/env python3
"""Recorded native voices for the «Habla ya» classes (2026-12-09).

Ale heard the device voice (on a Mac it can be a robotic English-sounding one)
and called it horrible. Every fixed line of the class is now recorded once with
the native Edge neural voices the rest of the site uses (es-MX Dalia for women
and default, es-MX Jorge for men; never pitch-shifted) and packed into a few
MP3 sprites. The manifest maps a hash of the spoken text (no plaintext, so the
class content does not leak) to [file, start, end].

  node scripts/habla-ya-audio-texts.mjs <slug> > /tmp/<slug>.json
  TTS_CA_BUNDLE=/root/.ccr/ca-bundle.crt python3 scripts/generate-habla-ya-audio.py <slug> /tmp/<slug>.json
"""
import asyncio, json, subprocess, sys, os

import ssl

import edge_tts
import edge_tts.communicate as _c

if os.environ.get('TTS_CA_BUNDLE'):  # TLS-intercepting proxies (cloud container)
    _c.SSL_CTX = ssl.create_default_context(cafile=os.environ['TTS_CA_BUNDLE'])

VOICE = {'f': 'es-MX-DaliaNeural', 'm': 'es-MX-JorgeNeural'}
RATE = '-8%'
SR = 24000
GAP = 0.35  # seconds of silence around each clip
PER_FILE = 90


def fnv1a(text: str) -> str:
    h = 0x811c9dc5
    for b in text.encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xffffffff
    return format(h, '08x')


async def tts(text, voice, sem):
    async with sem:
        for attempt in range(4):
            try:
                data = b''
                async for m in edge_tts.Communicate(text, voice, rate=RATE).stream():
                    if m['type'] == 'audio':
                        data += m['data']
                if data:
                    return data
            except Exception as e:  # network hiccup: retry
                err = e
            await asyncio.sleep(1 + attempt)
        raise RuntimeError(f'TTS failed: {text!r}')


def pcm_of(mp3: bytes) -> bytes:
    return subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-f', 's16le', '-ac', '1', '-ar', str(SR), 'pipe:1'],
                          input=mp3, capture_output=True, check=True).stdout


async def main(slug, texts_path):
    items = json.load(open(texts_path))
    sem = asyncio.Semaphore(10)
    audio = await asyncio.gather(*(tts(i['text'], VOICE[i['voice']], sem) for i in items))
    out_dir = 'public/audio/habla-ya'
    os.makedirs(out_dir, exist_ok=True)
    os.makedirs('public/datos/habla-ya-voz', exist_ok=True)
    clips = {}
    gap = b'\x00\x00' * int(SR * GAP)
    for start in range(0, len(items), PER_FILE):
        name = f'{slug}-{start // PER_FILE + 1}.mp3'
        pcm = bytearray(gap)
        for item, mp3 in zip(items[start:start + PER_FILE], audio[start:start + PER_FILE]):
            begin = len(pcm) / 2 / SR
            pcm += pcm_of(mp3)
            end = len(pcm) / 2 / SR
            pcm += gap
            clips[fnv1a(item['text'])] = [name, round(max(0, begin - 0.05), 2), round(end + 0.12, 2)]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-i', 'pipe:0',
                        '-codec:a', 'libmp3lame', '-b:a', '48k', f'{out_dir}/{name}'], input=bytes(pcm), check=True)
    json.dump({'version': 1, 'clips': clips}, open(f'public/datos/habla-ya-voz/{slug}.json', 'w'), separators=(',', ':'))
    print(slug, len(clips), 'clips')


asyncio.run(main(sys.argv[1], sys.argv[2]))
