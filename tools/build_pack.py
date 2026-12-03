# assets/*.webp -> assets_pack/packN.js (한 파일당 최대 50장, data URI)
import os, base64, hashlib, re, glob
G=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A=G+'/assets'; O=G+'/assets_pack'
os.makedirs(O,exist_ok=True)
for f in glob.glob(O+'/*.js'): os.remove(f)
files=sorted(f for f in os.listdir(A) if f.endswith('.webp'))
data={}; skip=0
for f in files:
    b=open(f'{A}/{f}','rb').read(); key=f[:-5]
    if key.endswith('_shop'):
        t=f'{A}/{key[:-5]}_top.webp'
        if os.path.exists(t) and open(t,'rb').read()==b: skip+=1; continue
    data[key]='data:image/webp;base64,'+base64.b64encode(b).decode()
keys=list(data); packs=[]
for i in range(0,len(keys),50):
    n=len(packs)+1; name=f'pack{n}.js'
    with open(f'{O}/{name}','w') as w:
        w.write('// 자동 생성 파일 (build_pack.py) — 직접 고치지 마세요\nwindow.ASSET_PACK=Object.assign(window.ASSET_PACK||{},{\n')
        w.write(',\n'.join(f'"{k}":"{data[k]}"' for k in keys[i:i+50]))
        w.write('\n});\n')
    packs.append(name)
tags='\n'.join(f'<script src="assets_pack/{p}"></script>' for p in packs)
h=open(G+'/index.html').read()
h=re.sub(r'<!--PACKS-->.*?<!--/PACKS-->','<!--PACKS-->\n'+tags+'\n<!--/PACKS-->',h,flags=re.S)
open(G+'/index.html','w').write(h)
print(len(keys),'images,',skip,'duplicate shop skipped,',len(packs),'packs')
