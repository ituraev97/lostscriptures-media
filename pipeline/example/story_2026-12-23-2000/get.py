import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd, os
L=[('t_anoint','lifeofoursaviour02tiss_0',49),('t_women','lifeofoursaviour02tiss_0',96),('t_repent','lifeofoursaviour02tiss_0',102),('t_feet','lifeofoursaviour02tiss_0',117),
('t_afar','lifeofoursaviour04tiss',54),('t_alone','lifeofoursaviour04tiss',112),('t_descent','lifeofoursaviour04tiss',116),('t_tomb','lifeofoursaviour04tiss',135),('t_run','lifeofoursaviour04tiss',140),('t_intomb','lifeofoursaviour04tiss',141),('t_appears','lifeofoursaviour04tiss',143),('t_touch','lifeofoursaviour04tiss',144),('t_res','lifeofoursaviour04tiss',133),('t_watch','lifeofoursaviour04tiss',130),
('d_supper','bnf-bpt6k10443187',456),('d_kiss','bnf-bpt6k10443187',472),('d_scourge','bnf-bpt6k10443187',484),('d_carry','bnf-bpt6k10443187',508),('d_cruc','bnf-bpt6k10443187',520),('d_death','bnf-bpt6k10443187',532),('d_down','bnf-bpt6k10443187',548),('d_entomb','bnf-bpt6k10443187',552),
('s_martha','diebibelinbilder00schn',444),('s_bethany','diebibelinbilder00schn',460),('s_cross','diebibelinbilder00schn',484),('s_burial','diebibelinbilder00schn',486),('s_res','diebibelinbilder00schn',488),('s_women','diebibelinbilder00schn',490),('s_seek','diebibelinbilder00schn',492),('s_appear','diebibelinbilder00schn',494)]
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
