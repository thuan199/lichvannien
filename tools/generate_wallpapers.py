from pathlib import Path
import json,re
root=Path(__file__).resolve().parent.parent/'wallpapers'
files=sorted((f.name for f in root.iterdir() if f.is_file() and re.fullmatch(r'[0-9]+\.(jpg|jpeg|png|webp)',f.name,re.I)),key=lambda n:(int(n.split('.')[0]),n.lower()))
(root/'manifest.json').write_text(json.dumps(files,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Wallpapers:',len(files))
