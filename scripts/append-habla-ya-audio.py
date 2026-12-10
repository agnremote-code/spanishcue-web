#!/usr/bin/env python3
"""Append-only recorded voices for a «Habla ya» class (2026-12-10).

Records only the lines of the class that have no clip yet (same voices and settings as
generate-habla-ya-audio.py) into one NEW sprite, `<slug>-<n>.mp3`, and merges them into the
manifest. Existing sprites are never rewritten, so browsers that cached them stay correct.

  node scripts/habla-ya-audio-texts.mjs <slug> > /tmp/<slug>.json
  python3 scripts/append-habla-ya-audio.py <slug> /tmp/<slug>.json
"""
import asyncio, json, os, ssl, subprocess, sys
import edge_tts, edge_tts.communicate as _c
if os.environ.get('TTS_CA_BUNDLE'):  # TLS-intercepting proxies (cloud container)
    _c.SSL_CTX = ssl.create_default_context(cafile=os.environ['TTS_CA_BUNDLE'])
VOICE={'f':'es-MX-DaliaNeural','m':'es-MX-JorgeNeural'}; SR=24000; GAP=0.35
def fnv(t):
    h=0x811c9dc5
    for b in t.encode():
        h^=b; h=(h*0x01000193)&0xffffffff
    return format(h,'08x')
async def tts(text, voice):
    for a in range(4):
        try:
            d=b''
            async for m in edge_tts.Communicate(text, voice, rate='-8%', proxy=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')).stream():
                if m['type']=='audio': d+=m['data']
            if d: return d
        except Exception as e: print(e)
        await asyncio.sleep(1+a)
    raise RuntimeError(text)
def pcm(mp3): return subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-f','s16le','-ac','1','-ar',str(SR),'pipe:1'],input=mp3,capture_output=True,check=True).stdout
async def main(slug, path):
    man_p=f'public/datos/habla-ya-voz/{slug}.json'
    man=json.load(open(man_p))
    items=[i for i in json.load(open(path)) if fnv(i['text']) not in man['clips']]
    if not items: print(slug, 'no new lines'); return
    n=1
    while os.path.exists(f'public/audio/habla-ya/{slug}-{n}.mp3'): n+=1
    name=f'{slug}-{n}.mp3'
    audio=await asyncio.gather(*(tts(i['text'],VOICE[i['voice']]) for i in items))
    gap=b'\x00\x00'*int(SR*GAP); buf=bytearray(gap)
    for it,mp3 in zip(items,audio):
        b=len(buf)/2/SR; buf+=pcm(mp3); e=len(buf)/2/SR; buf+=gap
        man['clips'][fnv(it['text'])]=[name,round(max(0,b-0.05),2),round(e+0.12,2)]
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ac','1','-ar',str(SR),'-i','pipe:0','-codec:a','libmp3lame','-b:a','48k',f'public/audio/habla-ya/{name}'],input=bytes(buf),check=True)
    json.dump(man,open(man_p,'w'),separators=(',',':')); print(name,len(items))
asyncio.run(main(sys.argv[1],sys.argv[2]))
