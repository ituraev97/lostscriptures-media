import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd, os
S='diebibelinbilder00schn'; G='dorbiblegaller00doruoft'; B='bnf-bpt6k10443187'; TO='oldtestamentthre0002unse'; TL='lifeofoursaviour02tiss_0'; TL1='lifeofoursaviour01tiss'
L=[(f's{l}',S,l,-90) for l in (508,512,516,518,520,522)]+[(f'g{l}',G,l,0) for l in (390,394,398,402,406,410)]+[(f'b{l}',B,l,0) for l in (564,574,578,558)]+[('t208',TO,208,0),('t209',TO,209,0),('j39',TL,39,0),('j40',TL,40,0),('j147',TL,147,0),('j148',TL,148,0),('j146',TL,146,0),('k30',TL,30,0),('k31',TL,31,0),('k29',TL,29,0)]
from concurrent.futures import ThreadPoolExecutor
def go(a):
    n,it,l,rot=a; f=f'raw2/{n}.jpg'
    if os.path.exists(f): return
    try:
        im=pd.img(it,l,2400)
        if rot: im=im.rotate(rot,expand=True)
        im.save(f,quality=92); print(n,im.size,flush=True)
    except Exception as e: print('ERR',n,e,flush=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(go,L))
from PIL import Image, ImageDraw
fs=[f'raw2/{a[0]}.jpg' for a in L if os.path.exists(f'raw2/{a[0]}.jpg')]; tw,th=600,520; cols=4
S_=Image.new('RGB',(cols*tw,((len(fs)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S_)
for k,f in enumerate(fs):
    im=Image.open(f); im.thumbnail((tw-6,th-6)); S_.paste(im,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),os.path.basename(f),fill=(255,0,0))
S_.save('sheets/raw3.jpg',quality=80)
