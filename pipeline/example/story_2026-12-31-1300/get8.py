import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd,os
from concurrent.futures import ThreadPoolExecutor
V1='oldtestamentthre0001unse'; V2='oldtestamentthre0002unse'; S='diebibelinbilder00schn'; G='dorbiblegaller00doruoft'
L=[(V1,283,'a283',0),(V1,290,'a290',0),(V1,302,'a302',0),(V1,214,'a214',0),(V1,270,'a270',0),(V1,272,'a272',0),(V1,273,'a273',0),(V1,275,'a275',0),(V1,276,'a276',0),
(V2,351,'b351',0),(V2,332,'b332',0),(V2,349,'b349',0),(V2,260,'b260',0),(V2,194,'b194',0),(V2,198,'b198',0),(V2,240,'b240',0),(V2,277,'b277',0),(V2,285,'b285',0),(V2,258,'b258',0),(V2,255,'b255',0),(V2,256,'b256',0),
(G,189,'g189',0),(G,193,'g193',0),(G,237,'g237',0),(G,165,'g165',0),(G,157,'g157',0),(G,161,'g161',0),
(S,320,'s320',-90),(S,322,'s322',-90),(S,324,'s324',-90),(S,326,'s326',-90),(S,304,'s304',-90),(S,306,'s306',-90),(S,308,'s308',-90),(S,266,'s266',-90),(S,272,'s272',-90),(S,300,'s300',-90),(S,336,'s336',-90),(S,298,'s298',-90)]
def go(a):
    it,l,n,rot=a
    if os.path.exists(f'raw2/{n}.jpg'): return
    try:
        im=pd.img(it,l,2400)
        if rot: im=im.rotate(rot,expand=True)
        im.save(f'raw2/{n}.jpg',quality=90); print(n,im.size,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(5) as ex: list(ex.map(go,L))
