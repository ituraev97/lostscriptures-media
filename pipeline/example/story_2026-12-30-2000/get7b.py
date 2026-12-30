import sys; sys.path.insert(0,'/root/lostscriptures-media/pipeline/visuals')
import pd,os
from concurrent.futures import ThreadPoolExecutor
R='holylandsyriaidu1to2robe'; R2='holylandsyriaidu3to4robe'
L=[(R,65,'r65'),(R,67,'r67'),(R,77,'r77'),(R,79,'r79'),(R,190,'r190'),(R,192,'r192'),(R,113,'r113'),(R2,12,'q12'),(R2,14,'q14')]
def go(a):
    it,l,n=a
    im=pd.img(it,l,2400).rotate(-90,expand=True); im.save(f'raw2/{n}.jpg',quality=90); print(n,im.size,flush=True)
with ThreadPoolExecutor(5) as ex: list(ex.map(go,L))
