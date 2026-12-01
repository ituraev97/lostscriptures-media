from PIL import Image
import numpy as np
def f(n,box):
    im=Image.open(f'pg/{n}_c.jpg'); w,h=im.size; im.crop((int(box[0]*w),int(box[1]*h),int(box[2]*w),int(box[3]*h))).save(f'pg/{n}_c.jpg',quality=92)
f('carmel',(0,.04,1,1)); f('cave',(.44,0,.99,.87)); f('chariot',(.47,.12,1,.93)); f('death',(.11,.02,.99,.99))
f('horeb',(.06,.12,.85,.80)); f('moses',(0,0,1,.95)); f('nebo',(0,.12,1,1)); f('smoke',(0,0,.94,1)); f('sinaiup',(.09,0,1,.97))
for n,p in (('r128','tabor'),('r77','sinai')):
    im=Image.open(f'pg/{n}.jpg').convert('RGB').rotate(-90,expand=True); a=np.array(im.convert('L')); m=a<175
    ys=np.where(m.mean(1)>.15)[0]; xs=np.where(m.mean(0)>.15)[0]; print(p,im.size,xs[0],xs[-1],ys[0],ys[-1])
    im.crop((xs[0],ys[0],xs[-1],ys[-1])).save(f'pg/{p}_c.jpg',quality=92)
