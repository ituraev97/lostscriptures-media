import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd, os
O='oldtestamentthre0001unse'; D='bnf-bpt6k1044316d'; S='diebibelinbilder00schn'; R='holylandsyriaidu1to2robe'
L=[('t_wood',O,100),('t_offer',O,103),('t_promise',O,78),('t_angels',O,80),('t_sodom',O,86),
('d_going',D,100),('d_angels',D,76),('d_hagar',D,88),('d_desert',D,94),('d_sarah',D,106),('d_lot',D,82),
('s_108',S,108),('s_96',S,96),('s_98',S,98),('s_106',S,106),('s_104',S,104),('s_110',S,110),
('r_omar',R,71),('r_beth',R,65),('r_south',R,77)]
from concurrent.futures import ThreadPoolExecutor
def go(a):
    n,it,l=a; f=f'raw/{n}.jpg'
    if os.path.exists(f): return
    try:
        im=pd.img(it,l,2400)
        if n.startswith('s_'): im=im.rotate(-90,expand=True)
        im.save(f,quality=92); print(n,im.size,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(go,L))
