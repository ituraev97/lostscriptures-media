import sys,numpy as np
from PIL import Image
def crop(path,out,dens=.30,minh=.12):
    im=Image.open(path).convert('RGB'); a=np.asarray(im).astype(float)
    lum=a.mean(2); mx=a.max(2); mn=a.min(2); sat=(mx-mn)
    paper=np.median(lum)
    ink=(lum<paper-55)|(sat>95)
    H,W=ink.shape
    rows=ink.mean(1)>dens
    # longest run of rows
    best=(0,0);s=None
    for y in range(H+1):
        v=rows[y] if y<H else False
        if v and s is None: s=y
        if not v and s is not None:
            if y-s>best[1]-best[0]: best=(s,y)
            s=None
    y0,y1=best
    cols=ink[y0:y1].mean(0)>dens
    xs=np.where(cols)[0]
    x0,x1=xs.min(),xs.max()
    print(path,W,H,(x0/W,y0/H,x1/W,y1/H))
    im.crop((x0,y0,x1,y1)).save(out,quality=92)
if __name__=='__main__':
    crop(sys.argv[1],sys.argv[2],*(float(x) for x in sys.argv[3:]))
