import sys; sys.path.insert(0,'/root/lostscriptures-media/pipeline/visuals')
import pd,os
from concurrent.futures import ThreadPoolExecutor
L=[('lifeofoursaviour03tiss_0',67,'j3_67'),('lifeofoursaviour03tiss_0',88,'j3_88'),('lifeofoursaviour03tiss_0',94,'j3_94'),('dorbiblegaller00doruoft',264,'g264'),('oldtestamentthre0001unse',118,'t118'),('lifeofoursaviour01tiss',129,'k129'),('lifeofoursaviour01tiss',140,'k140')]
def go(a):
    it,l,n=a
    if os.path.exists(f'raw2/{n}.jpg'): return
    try: pd.img(it,l,2400).save(f'raw2/{n}.jpg',quality=90); print(n,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(go,L))
