"""The personal-trainer outfit of the mascot (Gimnasio La Estación).

Reads public/mundo-real/mascota/mascota.glb and writes entrenador.glb next to it:
the black bomber becomes a red tracksuit jacket (no flag patches), the jeans
become charcoal joggers, the platinum mullet turns dark brown, and the silver
chain becomes a red lanyard (the whistle is added at runtime by mascota.ts).
Same skeleton, morphs and meshes, so attachMascot drives it unchanged.
Usage: python3 scripts/mundo-real/mascota/entrenador.py   (needs Pillow + numpy)
"""
import io, json, struct, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
SRC = ROOT / 'public/mundo-real/mascota/mascota.glb'
OUT = ROOT / 'public/mundo-real/mascota/entrenador.glb'
JACKET = np.array([206, 44, 48], float)   # tracksuit red
JOGGERS = np.array([46, 48, 54], float)   # charcoal
HAIR = np.array([74, 50, 34], float)      # dark brown


def read_glb(path):
    b = path.read_bytes()
    jl = struct.unpack('<I', b[12:16])[0]
    j = json.loads(b[20:20 + jl])
    off = 20 + jl
    bl = struct.unpack('<I', b[off:off + 4])[0]
    return j, b[off + 8:off + 8 + bl]


def write_glb(path, j, chunks):
    # chunks: list of bytes, one per bufferView, in order
    out, views = bytearray(), []
    for data in chunks:
        while len(out) % 4: out.append(0)
        views.append((len(out), len(data)))
        out += data
    while len(out) % 4: out.append(0)
    for v, (o, n) in zip(j['bufferViews'], views):
        v['byteOffset'], v['byteLength'] = o, n
    j['buffers'][0]['byteLength'] = len(out)
    js = json.dumps(j, separators=(',', ':')).encode()
    js += b' ' * (-len(js) % 4)
    total = 12 + 8 + len(js) + 8 + len(out)
    path.write_bytes(struct.pack('<III', 0x46546C67, 2, total) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(out), 0x004E4942) + bytes(out))


def recolor_clothes(img):
    a = np.asarray(img.convert('RGB')).astype(float)
    h, w = a.shape[:2]
    r, g, bch = a[..., 0], a[..., 1], a[..., 2]
    luma = 0.3 * r + 0.59 * g + 0.11 * bch
    sat = a.max(axis=2) - a.min(axis=2)
    yy, xx = np.mgrid[0:h, 0:w]
    jeans = (xx < 0.6 * w) & (yy > 0.55 * h)        # the two denim islands, bottom left of the atlas
    tee = (luma > 150) & (sat < 30) & ~jeans          # the white tee sleeves
    patch = (sat > 30) & ~jeans                       # the flag patches on the bomber
    from PIL import ImageFilter
    grown = Image.fromarray((patch * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(25))
    patch = (np.asarray(grown) > 0) & ~jeans          # with their white stripes and borders
    jacket = ~jeans & ~tee
    out = a.copy()
    t = np.clip(luma / 40.0, 0, 1.6)[..., None]
    shade = JACKET * (0.55 + 0.45 * t)
    out[jacket] = shade[jacket]
    out[patch] = shade[patch] * 0 + JACKET * 0.78
    # Joggers: the denim's own light and dark, in charcoal.
    jl = np.clip(luma / 55.0, 0, 1.6)[..., None]
    jog = JOGGERS * (0.6 + 0.55 * jl)
    out[jeans] = jog[jeans]
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))


def recolor_hair(img):
    rgba = img.convert('RGBA')
    a = np.asarray(rgba).astype(float)
    luma = (0.3 * a[..., 0] + 0.59 * a[..., 1] + 0.11 * a[..., 2]) / 255.0
    rgb = HAIR[None, None, :] * (0.45 + 0.9 * luma[..., None])
    out = np.dstack([np.clip(rgb, 0, 255), a[..., 3:4]]).astype(np.uint8)
    return Image.fromarray(out, 'RGBA')


def encode(img, mime):
    buf = io.BytesIO()
    if 'png' in mime: img.save(buf, 'PNG', optimize=True)
    else: img.convert('RGB').save(buf, 'JPEG', quality=86)
    return buf.getvalue()


def main():
    j, binary = read_glb(SRC)
    chunks = [binary[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']] for v in j['bufferViews']]
    for img in j['images']:
        name, view = img.get('name', ''), img['bufferView']
        if name == 'mascota_ropa':
            chunks[view] = encode(recolor_clothes(Image.open(io.BytesIO(chunks[view]))), img['mimeType'])
        elif name in ('mascota_long01', 'mascota_short01'):
            chunks[view] = encode(recolor_hair(Image.open(io.BytesIO(chunks[view]))), img['mimeType'])
    # The silver chain becomes a red lanyard; the cross and the wallet chain are hidden at runtime.
    for m in j['materials']:
        if m['name'] == 'mascota_plata':
            m['name'] = 'entrenador_cordon'
            m['pbrMetallicRoughness'].update(baseColorFactor=[0.75, 0.06, 0.08, 1], metallicFactor=0, roughnessFactor=0.7)
    write_glb(OUT, j, chunks)
    print(OUT, OUT.stat().st_size)


if __name__ == '__main__':
    sys.exit(main())
