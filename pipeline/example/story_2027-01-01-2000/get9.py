import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd,os
from concurrent.futures import ThreadPoolExecutor
V3='lifeofoursaviour03tiss_0'; V2='lifeofoursaviour02tiss_0'; G='dorbiblegaller00doruoft'; R='holylandsyriaidu1to2robe'
L=[(V3,l,f't{l}',0) for l in (59,60,68,88,91,92,105,106,24,87,93,96)]+[(V2,l,f'u{l}',0) for l in (53,119,120,143,144,145)]+[(G,l,f'g{l}',0) for l in (258,266,342,346,350,386,382,378,290,294,278)]+[(R,65,'r65',-90),(R,77,'r77',-90),(R,192,'r192',-90)]
def go(a):
    it,l,n,rot=a
    if os.path.exists(f'raw2/{n}.jpg'): return
    try:
        im=pd.img(it,l,2400)
        if rot: im=im.rotate(rot,expand=True)
        im.save(f'raw2/{n}.jpg',quality=90); print(n,im.size,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(6) as ex: list(ex.map(go,L))
