from pathlib import Path
import json
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent / 'wallpapers'
files = json.loads((root / 'manifest.json').read_text(encoding='utf-8'))
out = root / 'thumbs'
out.mkdir(exist_ok=True)
for old in out.glob('*.webp'):
    old.unlink()
for filename in files:
    with Image.open(root / filename) as im:
        im = ImageOps.exif_transpose(im).convert('RGB')
        im = ImageOps.fit(im, (320, 220), method=Image.Resampling.LANCZOS)
        target = out / (Path(filename).stem + '.webp')
        im.save(target, 'WEBP', quality=72, method=6)
        print('Thumbnail:', target.name, target.stat().st_size, 'bytes')
