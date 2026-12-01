from PIL import Image
import numpy as np, sys
def bbox(src,thr=225,rot=0):
    im=Image.open(src).convert('RGB')
    if rot: im=im.rotate(rot,expand=True)
    a=np.array(im.convert('L')); m=a<thr
    ys=np.where(m.mean(1)>.3)[0]; xs=np.where(m.mean(0)>.3)[0]
    return im,(xs[0],ys[0],xs[-1],ys[-1])
def frac(src,x0,y0,x1,y1,out,rot=0):
    im=Image.open(src).convert('RGB')
    if rot: im=im.rotate(rot,expand=True)
    w,h=im.size; im.crop((int(x0*w),int(y0*h),int(x1*w),int(y1*h))).save(out,quality=92)
SPEC={
'transf':('t2_85',(.25,.31,.75,.89),.1),
'foot':('t2_86',(.22,.17,.67,.76),.1),
'smoke':('o1_273',(.12,.22,.52,.70),.45),
'sinaiup':('o1_272',(.16,.23,.82,.70),.45),
'tables':('o1_284',(.11,.16,.80,.74),.12),
'moses':('o1_292',(.12,.12,.88,.89),.12),
'nebo':('o1_311',(.12,.10,.56,.68),.12),
'death':('o1_321',(.09,.12,.81,.44),.12),
'runs':('o2_212',(.09,.16,.93,.42),.12),
'cave':('o2_214',(.11,.11,.80,.71),.45),
'chariot':('o2_224',(.12,.13,.68,.70),.45),
'carmel':('o2_211',(.12,.14,.52,.72),.12),
}
if __name__=='__main__':
    for n,(p,c,s) in SPEC.items(): frac(f'pg/{p}.jpg',*c,f'pg/{n}_c.jpg')
    for n,p in (('d366','cross1'),('d370','cross2')):
        im,b=bbox(f'pg/{n}.jpg',150); im.crop(b).save(f'pg/{p}_c.jpg',quality=92); print(p,b)
    for n,p,rot in (('r128','tabor',90),('r77','sinai',90),('r80','horeb',0)):
        im,b=bbox(f'pg/{n}.jpg',215,rot); im.crop(b).save(f'pg/{p}_c.jpg',quality=92); print(p,b,im.size)
