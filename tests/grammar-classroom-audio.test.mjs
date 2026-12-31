import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
// The free live-only classes (Clase inicial 239 and one class per level A2–C2) keep its recording here too; the live manifest owns it.
const LIVE_FREE=new Set([239,350].map(id=>`${id}.mp3`));
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const contexts={...read('app/grammar-classroom/content/legacy-contexts.json'),...read('app/grammar-classroom/content/new-lessons.json')};
const manifest=read('app/grammar-classroom/audio-manifest.json');
const hash=s=>createHash('sha256').update(s).digest('hex');
const normalize=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').normalize('NFC').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();
test('57 native neural recordings match the exact current transcript and reported speech boundaries',()=>{
  assert.equal(manifest.clips.length,57);assert.equal(new Set(manifest.clips.map(c=>c.sha256)).size,57);
  for(const prefix of ['grammar-free','grammar-classroom']){
    assert.deepEqual(readdirSync(`public/audio/${prefix}`).filter(f=>!LIVE_FREE.has(f)).sort(),manifest.clips.filter(c=>c.src.startsWith(`/audio/${prefix}/`)).map(c=>`${c.id}.mp3`).sort(),'no orphan or superseded recording remains');
  }
  for(const clip of manifest.clips){
    const input=contexts[clip.id].listening;
    assert.equal(clip.voice,input.voice,`${clip.id} voice`);assert.match(clip.voice,/^es-MX-(?:Dalia|Jorge)Neural$/);
    assert.equal(clip.transcriptSha256,hash(input.transcript),`${clip.id} stale transcript`);
    assert.equal(clip.sha256,hash(readFileSync('public'+clip.src)),`${clip.id} asset hash`);
    const words=read(clip.wordMetadata);
    assert.equal(normalize(words.map(w=>w.text).join(' ')),normalize(input.transcript),`${clip.id} spoken input`);
    assert.ok(words.every((w,i)=>w.duration>0&&w.offset>=0&&(!i||w.offset>=words[i-1].offset)),`${clip.id} timing`);
    assert.ok((words.at(-1).offset+words.at(-1).duration)/1e7<=clip.durationSeconds+1,`${clip.id} end boundary`);
  }
});
// 41 is PRO since the three-class free plan (owner 2026-12-03) and no public page plays it, so it is protected (board 2026-12-31).
test('recordings decode with an audible signal and only the public sample 40 uses the free prefix',()=>{
  assert.deepEqual(readdirSync('public/audio/grammar-free').filter(f=>!LIVE_FREE.has(f)).sort(),['40.mp3']);
  for(const clip of manifest.clips){
    assert.equal(clip.src.startsWith('/audio/grammar-free/'),clip.id===40);
    const path='public'+clip.src;
    const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','format=duration:stream=codec_name,sample_rate,channels','-of','json',path],{encoding:'utf8'}));
    assert.equal(probe.streams[0].codec_name,'mp3');assert.equal(probe.streams[0].channels,1);
    assert.ok(Math.abs(Number(probe.format.duration)-clip.durationSeconds)<.1);
    assert.ok(clip.durationSeconds>10&&clip.durationSeconds<180);
    const pcm=execFileSync('ffmpeg',['-v','error','-i',path,'-f','s16le','-ar','8000','-ac','1','-'],{maxBuffer:4*1024*1024});
    let energy=0,peak=0;for(let i=0;i<pcm.length;i+=2){const v=pcm.readInt16LE(i);energy+=v*v;peak=Math.max(peak,Math.abs(v));}
    assert.ok(peak>100&&Math.sqrt(energy/(pcm.length/2))>20,`${clip.id} silent signal`);
  }
});
