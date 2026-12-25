import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd, os
O='oldtestamentthre0002unse'; N1='lifeofoursaviour01tiss'; N2='lifeofoursaviour02tiss_0'; N3='lifeofoursaviour03tiss_0'; R='holylandsyriaidu1to2robe'
L=[('to137',O,137),('to140',O,140),('to141',O,141),('to142',O,142),('tn157',N1,157),('tn161',N1,161),('tn51',N3,51),('tn52',N3,52),('tn41',N2,41),
('r_omar',R,71),('r_beth',R,65),('r_south',R,77)]
from concurrent.futures import ThreadPoolExecutor
def go(a):
    n,it,l=a; f=f'raw/{n}.jpg'
    if os.path.exists(f): return
    try:
        im=pd.img(it,l,2400); im.save(f,quality=92); print(n,im.size,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(go,L))
