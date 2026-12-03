from PIL import Image, ImageDraw
import numpy as np
def bbox(src,thr=150):
    im=Image.open(src).convert('RGB'); a=np.array(im.convert('L')); m=a<thr
    ys=np.where(m.mean(1)>.3)[0]; xs=np.where(m.mean(0)>.3)[0]
    return im,(xs[0],ys[0],xs[-1],ys[-1])
def frac(src,x0,y0,x1,y1,out):
    im=Image.open(src).convert('RGB'); w,h=im.size; im.crop((int(x0*w),int(y0*h),int(x1*w),int(y1*h))).save(out,quality=92)
if __name__=='__main__':
    for n in ['d_isa','d_nat','d_supper','d_agony','d_garden','d_betray','d_faint','d_flag','d_joseph']:
        im,b=bbox(f'pg/{n}.jpg',165); im.crop(b).save(f'pg/{n}_c.jpg',quality=92); print(n,b)
    SP={'t_fell':(.04,.08,.97,.66),'t_multi':(.07,.09,.97,.79),'t_led':(.02,.11,.97,.54),'t_pilate':(.08,.11,.93,.45),'t_pass':(.11,.11,.93,.54),'t_twelve':(.07,.11,.92,.55),'t_peter':(.33,.29,.56,.52),'t_heal':(.07,.30,.65,.55)}
    for n,c in SP.items(): frac(f'pg/{n}.jpg',*c,f'pg/{n}_c.jpg')
    fs=[f'{n}_c' for n in ['d_isa','d_nat','d_supper','d_agony','d_garden','d_betray','d_faint','d_flag','d_joseph']+list(SP)]
    S=Image.new('RGB',(6*300,3*420),(20,20,20)); d=ImageDraw.Draw(S)
    for i,f in enumerate(fs):
        im=Image.open(f'pg/{f}.jpg'); print(f,im.size); im.thumbnail((296,396)); x,y=(i%6)*300,(i//6)*420
        S.paste(im,(x,y+20)); d.text((x+4,y+3),f,fill=(255,220,120))
    S.save('sh/crops.jpg',quality=85)
