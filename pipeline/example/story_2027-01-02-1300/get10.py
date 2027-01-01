import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd,os
from concurrent.futures import ThreadPoolExecutor
A='oldtestamentthre0001unse'; B='oldtestamentthre0002unse'; S='diebibelinbilder00schn'; G='dorbiblegaller00doruoft'
L=[(A,273,'t273',0),(A,283,'t283',0),(A,284,'t284',0),(A,292,'t292',0),(A,301,'t301',0),(A,302,'t302',0),(A,313,'t313',0),(A,328,'t328',0),(A,314,'t314',0),(A,274,'t274',0),(A,281,'t281',0),
(B,260,'u260',0),(B,162,'u162',0),(B,28,'u28',0),(B,240,'u240',0),(B,90,'u90',0),
(S,160,'s160',-90),(S,162,'s162',-90),(S,164,'s164',-90),(S,170,'s170',-90),(S,172,'s172',-90),
(G,46,'g46',0),(G,174,'g174',0),(G,134,'g134',-90)]
def go(a):
    it,l,n,rot=a
    if os.path.exists(f'raw2/{n}.jpg'): return
    try:
        im=pd.img(it,l,2400)
        if rot: im=im.rotate(rot,expand=True)
        im.save(f'raw2/{n}.jpg',quality=90); print(n,im.size,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(6) as ex: list(ex.map(go,L))
