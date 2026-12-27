import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd, os
S='diebibelinbilder00schn'; B='bnf-bpt6k1044316d'; D='dorbiblegaller00doruoft'; T='oldtestamentthre0002unse'; R='holylandsyriaidu1to2robe'
L=[(f's{l}',S,l,-90) for l in (280,282,284,286,290,292,298)]+[('b412',B,412,0),('b408',B,408,0),('d174',D,174,0),('d178',D,178,0),('t214',T,214,0),('t222',T,222,0),('t232',T,232,0)]+[(f'r{l}',R,l,0) for l in (128,131,134,243,246,270)]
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
import glob
fs=sorted(glob.glob('raw2/*.jpg')); tw,th=600,460; cols=5
S_=Image.new('RGB',(cols*tw,((len(fs)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S_)
for k,f in enumerate(fs):
    im=Image.open(f); im.thumbnail((tw-6,th-6)); S_.paste(im,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),os.path.basename(f),fill=(255,0,0))
S_.save('sheets/raw2.jpg',quality=80)
