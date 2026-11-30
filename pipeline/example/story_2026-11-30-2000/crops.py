from PIL import Image, ImageFilter
import numpy as np, subprocess, json
def bbox(f, thr=150, margin=6, region=None):
    im=Image.open(f).convert('L'); a=np.array(im.resize((im.width//4,im.height//4)))
    dark=(a<thr)
    # rows/cols with >8% dark pixels
    rows=np.where(dark.mean(1)>.15)[0]; cols=np.where(dark.mean(0)>.15)[0]
    return (cols[0]*4+margin, rows[0]*4+margin, cols[-1]*4-margin, rows[-1]*4-margin)
def frac(f,x0,y0,x1,y1,out):
    im=Image.open(f);W,H=im.size;im.crop((int(x0*W),int(y0*H),int(x1*W),int(y1*H))).save(out,quality=92)
import sys
P='python3 /home/claude/lostscriptures-media/pipeline/visuals/pd.py'
spec={ # name: (page, crop fracs or None=auto, sepia)
 'loaves':('t69',(.07,.09,.955,.495),.12),
 'king':('t70',(.075,.09,.95,.50),.12),
 'walk':('t74',(.34,.09,.77,.79),.15),
 'peter':('t77',(.28,.27,.71,.79),.2),
 'ye':('t78',(.08,.09,.96,.515),.2),
 'gennes':('t79',(.21,.06,.80,.38),.2),
 'reprove':('t81',(.07,.043,.955,.395),.2),
 'tempt':('t82',(.075,.043,.95,.45),.12),
 'judas':('t3_67',(.09,.045,.96,.45),.2),
 'heal':('d262',None,.65),'sermon':('d266',None,.65),'tempest':('d270',None,.65),'synag':('d278',None,.65),'corn':('d282',None,.65),'water':('d286',None,.65),
 'tiber':('r152',None,.35),'sea':('r155',None,.35),'tiber2':('r158',None,.35),'nazar':('r131',None,.35),'fount':('r134',None,.35),
}
out={}
for n,(p,c,s) in spec.items():
    src=f'pg/{p}.jpg'
    if c is None:
        thr=150 if n[0]!='t' and p[0]=='d' else 215
        b=bbox(src,thr=thr if p[0]=='d' else 225)
        im=Image.open(src);im.crop(b).save(f'pg/{n}_c.jpg',quality=92)
    else: frac(src,*c,f'pg/{n}_c.jpg')
    r=subprocess.run(f'{P} prep pg/{n}_c.jpg public {n} --sepia {s}',shell=True,capture_output=True,text=True)
    out[n]=r.stdout.strip()[-200:]
    print(n,Image.open(f'pg/{n}_c.jpg').size,r.stdout.strip()[-120:],r.stderr[-100:])
