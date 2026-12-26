import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd, os
T='lifeofoursaviour04tiss'; R='holylandsyriaidu1to2robe'
L=[(f't{l}',T,l) for l in (31,35,36,39,40,42,45,47,49,50,54,61,65,66,69,72,75,76,57,58)]+[(f'r{l}',R,l) for l in (56,65,71,77,86,92,101,113)]
from concurrent.futures import ThreadPoolExecutor
def go(a):
    n,it,l=a; f=f'raw/{n}.jpg'
    if os.path.exists(f): return
    try:
        im=pd.img(it,l,2400); im.save(f,quality=92); print(n,im.size,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(go,L))
print('alldone')
