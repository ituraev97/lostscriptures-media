import sys; sys.path.insert(0,'/root/lostscriptures-media/pipeline/visuals')
import pd,os
from concurrent.futures import ThreadPoolExecutor
L=[('diebibelinbilder00schn',l,f's{l}',-90) for l in (408,418,420,422,424,428,436,430)]+[('dorbiblegaller00doruoft',l,f'g{l}',0) for l in (258,262,266,270)]
def go(a):
    it,l,n,rot=a
    if os.path.exists(f'raw2/{n}.jpg'): return
    try:
        im=pd.img(it,l,2400)
        if rot: im=im.rotate(rot,expand=True)
        im.save(f'raw2/{n}.jpg',quality=90); print(n,im.size,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(go,L))
