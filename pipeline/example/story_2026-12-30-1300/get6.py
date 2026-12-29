import sys; sys.path.insert(0,'/root/lostscriptures-media/pipeline/visuals')
import pd,os
from concurrent.futures import ThreadPoolExecutor
L=[('lifeofoursaviour03tiss_0',48,'t48',0),('lifeofoursaviour02tiss_0',32,'t32',0),('lifeofoursaviour02tiss_0',74,'t74',0),('lifeofoursaviour02tiss_0',77,'t77',0),('lifeofoursaviour02tiss_0',69,'t69',0),('lifeofoursaviour02tiss_0',58,'t58',0),('lifeofoursaviour02tiss_0',20,'t20',0),('lifeofoursaviour02tiss_0',78,'t78',0),('lifeofoursaviour02tiss_0',90,'t90',0),('lifeofoursaviour02tiss_0',82,'t82',0),
('dorbiblegaller00doruoft',294,'g294',0),('dorbiblegaller00doruoft',258,'g258',0),('dorbiblegaller00doruoft',262,'g262',0),('dorbiblegaller00doruoft',268,'g268',0),
('diebibelinbilder00schn',432,'s432',-90),('diebibelinbilder00schn',440,'s440',-90),('diebibelinbilder00schn',436,'s436',-90),('diebibelinbilder00schn',442,'s442',-90),('diebibelinbilder00schn',452,'s452',-90),('diebibelinbilder00schn',408,'s408',-90),('diebibelinbilder00schn',430,'s430',-90),
('holylandsyriaidu1to2robe',156,'r156',-90),('holylandsyriaidu1to2robe',162,'r162',-90),('holylandsyriaidu1to2robe',151,'r151',-90),('holylandsyriaidu1to2robe',139,'r139',-90)]
def go(a):
    it,l,n,rot=a
    if os.path.exists(f'raw2/{n}.jpg'): return
    try:
        im=pd.img(it,l,2400)
        if rot: im=im.rotate(rot,expand=True)
        im.save(f'raw2/{n}.jpg',quality=90); print(n,im.size,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(5) as ex: list(ex.map(go,L))
