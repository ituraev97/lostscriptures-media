import sys,numpy as np
from PIL import Image
from scipy import ndimage as ndi
def crop(f,out,pad=0.006):
    im=Image.open(f).convert('RGB'); a=np.asarray(im.resize((im.width//8,im.height//8))).astype(float)
    g=a.mean(2); paper=np.median(g[g>np.percentile(g,60)])
    B=6; h,w=g.shape; gb=g[:h//B*B,:w//B*B].reshape(h//B,B,w//B,B).mean((1,3))
    m=gb<paper-35
    m=ndi.binary_closing(m,iterations=1); m=ndi.binary_opening(m,iterations=2)
    lab,n=ndi.label(m)
    if n==0: return None
    sizes=ndi.sum(m,lab,range(1,n+1)); k=np.argmax(sizes)+1
    ys,xs=np.where(lab==k)
    x0,x1,y0,y1=xs.min()*B*8,(xs.max()+1)*B*8,ys.min()*B*8,(ys.max()+1)*B*8
    # shrink inwards slightly to avoid border
    d=int(.004*im.width); box=(x0+d,y0+d,x1-d,y1-d)
    im.crop(box).save(out,quality=93); return box
for f in sys.argv[1:]:
    print(f,crop(f,'ac_'+f))
