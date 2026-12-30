import sys; sys.path.insert(0,'/root/lostscriptures-media/pipeline/visuals')
import pd,os
from concurrent.futures import ThreadPoolExecutor
V2='lifeofoursaviour02tiss_0'; S='diebibelinbilder00schn'; G='dorbiblegaller00doruoft'; R='holylandsyriaidu1to2robe'
L=[(V2,150,'t150',0),(V2,152,'t152',0),(V2,153,'t153',0),(V2,151,'t151',0),(V2,58,'t58',0),(V2,59,'t59',0),(V2,48,'t48',0),(V2,82,'t82',0),(V2,142,'t142',0),(V2,140,'t140',0),(V2,81,'t81',0),(V2,80,'t80',0),(V2,156,'t156',0),(V2,148,'t148',0),(V2,160,'t160',0),
(G,314,'g314',0),(G,318,'g318',0),(G,322,'g322',0),(G,310,'g310',0),
(S,448,'s448',-90),(S,452,'s452',-90),(S,450,'s450',-90),(S,454,'s454',-90),(S,458,'s458',-90),(S,460,'s460',-90),(S,444,'s444',-90),(S,442,'s442',-90),
(R,152,'r152',-90),(R,155,'r155',-90),(R,161,'r161',-90),(R,139,'r139',-90),(R,151,'r151',-90),(R,156,'r156',-90),(R,162,'r162',-90)]
def go(a):
    it,l,n,rot=a
    if os.path.exists(f'raw2/{n}.jpg'): return
    try:
        im=pd.img(it,l,2400)
        if rot: im=im.rotate(rot,expand=True)
        im.save(f'raw2/{n}.jpg',quality=90); print(n,im.size,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(5) as ex: list(ex.map(go,L))
