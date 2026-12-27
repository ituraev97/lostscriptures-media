import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd, os
V3='lifeofoursaviour03tiss_0'; V2='lifeofoursaviour02tiss_0'; D='dorbiblegaller00doruoft'; R='holylandsyriaidu1to2robe'
L=[(f'a{l}',V3,l) for l in (27,28,36,44,48,50,51,52,55,56)]+[(f'b{l}',V2,l) for l in (71,72,81,82,84,53,54)]+[(f'd{l}',D,l) for l in (265,313,317,293,257,57,41,61)]+[(f'r{l}',R,l) for l in (56,65,71,77,86,92,101,113)]
from concurrent.futures import ThreadPoolExecutor
def go(a):
    n,it,l=a; f=f'raw/{n}.jpg'
    if os.path.exists(f): return
    try:
        im=pd.img(it,l,2400); im.save(f,quality=92); print(n,im.size,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(go,L))
print('alldone')
