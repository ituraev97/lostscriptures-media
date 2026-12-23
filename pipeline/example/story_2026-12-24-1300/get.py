import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd, os
T2='lifeofoursaviour02tiss_0'; D2='bnf-bpt6k10443187'; S='diebibelinbilder00schn'; O='oldtestamentthre0001unse'
L=[('t_dumb',T2,33),('t_dumb2',T2,61),('t_poss',T2,26),('t_pharis',T2,80),('t_little',T2,94),('t_first',T2,93),('t_trans',T2,86),('t_demboy',T2,88),('t_twelve',T2,62),('t_seventy',T2,90),('t_way',T2,97),('t_crowd',T2,69),('t_three',T2,92),
('t3_a','lifeofoursaviour03tiss_0',22),('t3_b','lifeofoursaviour03tiss_0',24),
('d_phar',D2,422),('d_adult',D2,416),('d_temple',D2,440),('d_tribute',D2,446),('d_corn',D2,608),('d_paul',D2,584),
('o_speak',O,220),('o_ma',O,214),
('s_434',S,434),('s_436',S,436),('s_438',S,438),('s_424',S,424),('s_160',S,160),('s_170',S,170),('s_180',S,180),('s_520',S,520),('s_516',S,516)]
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
