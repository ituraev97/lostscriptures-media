from PIL import Image, ImageDraw
import json
A='/home/claude/w/art/'
C={
 't_vine':('tv_76.jpg',0,(.21,.16,.76,.75),.45),
 't_first':('tv_93.jpg',0,(.075,.11,.93,.595),.12),
 't_peter':('tv_90.jpg',0,(.08,.11,.92,.54),.45),
 't_twelve':('tv_62.jpg',0,(.066,.12,.91,.59),.12),
 't_rich':('tv_109.jpg',0,(.08,.115,.93,.553),.12),
 't_child':('tv_94.jpg',0,(.08,.115,.93,.495),.12),
 't_glean':('to_80.jpg',0,(.095,.14,.829,.485),.12),
 't_well':('to_79.jpg',0,(.136,.127,.862,.502),.12),
 't_barley':('to_83.jpg',0,(.127,.268,.468,.628),.45),
 'd_ruth':('d_130.jpg',0,(.04,.092,.894,.876),.55),
 'd_corn':('d_282.jpg',0,(.07,.09,.935,.885),.55),
 'r_jer':('rob_101.jpg',-90,(.30,.08,.88,.93),.3),
 'r_nor':('rob_113.jpg',-90,(.40,.09,.86,.90),.3),
 'r_cit':('rob_119.jpg',-90,(.18,.06,.85,.89),.3),
}
tiles=[]
for n,(f,rot,(a,b,c,d),sp) in C.items():
    im=Image.open(A+f); w,h=im.size
    cr=im.crop((int(a*w),int(b*h),int(c*w),int(d*h)))
    if rot: cr=cr.rotate(rot,expand=True)
    cr.save(A+f'c_{n}.jpg',quality=93)
    t=cr.copy(); t.thumbnail((420,420)); tiles.append((n,t,cr.size))
S=Image.new('RGB',(420*5,440*3),(20,20,20)); dr=ImageDraw.Draw(S)
for k,(n,t,sz) in enumerate(tiles):
    x,y=(k%5)*420,(k//5)*440; S.paste(t,(x,y+18)); dr.text((x+4,y+3),f'{n} {sz}',fill=(255,220,120))
S.save(A+'crops.jpg')
json.dump({n:v[3] for n,v in C.items()},open(A+'sepia.json','w'))
