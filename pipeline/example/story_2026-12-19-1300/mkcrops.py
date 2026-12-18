from PIL import Image
import os
A='/home/claude/work_hosea/art/'
def op(f,rot=0):
    im=Image.open(A+f)
    return im.rotate(rot,expand=True) if rot else im
# name: (file, rot, crop fractions, sepia)
C={
 't_hosea':('hosea_p.jpg',0,(.132,.181,.509,.742),.12),
 't_amos':('p_old_384.jpg',0,(.512,.175,.872,.728),.45),
 't_jez':('p_old_236.jpg',0,(.518,.198,.838,.642),.45),
 't_dead':('p_old_240.jpg',0,(.09,.132,.826,.51),.12),
 't_baal':('p_old_209.jpg',0,(.082,.14,.853,.535),.45),
 't_well':('p_old_79.jpg',0,(.136,.127,.862,.502),.12),
 't_glean':('p_old_80.jpg',0,(.095,.14,.829,.485),.12),
 't_barley':('p_old_83.jpg',0,(.127,.268,.468,.628),.45),
 't_idols':('p_old_67.jpg',0,(.136,.132,.862,.498),.12),
 't_flight':('p_old_247.jpg',0,(.1,.148,.834,.505),.12),
 'd_jez':('p_dor_182.jpg',0,(.077,.123,.908,.888),.55),
 'd_ruth':('p_dor_130.jpg',0,(.04,.092,.894,.876),.55),
 'd_amos':('p_dor_226.jpg',0,(.056,.084,.9,.872),.55),
 's_jez':('sch_294.jpg',0,(.077,.025,.912,.822),.5),
 's_div':('sch_278.jpg',0,(.07,.025,.915,.822),.5),
 's_sol':('sch_276.jpg',0,(.07,.025,.915,.822),.5),
 'r_nab':('rob_173.jpg',0,(.07,.04,.94,.76),.3),
 'r_seb':('rob_179.jpg',0,(.07,.04,.94,.76),.3),
 'r_jor':('rob_195.jpg',0,(.07,.04,.94,.76),.3),
 'r_jer':('rob_201.jpg',0,(.07,.04,.94,.76),.3),
 'r_carm':('rob_243.jpg',0,(.07,.04,.94,.76),.3),
}
import json
tiles=[]
for n,(f,rot,(a,b,c,d),sp) in C.items():
    im=op(f,rot); w,h=im.size
    cr=im.crop((int(a*w),int(b*h),int(c*w),int(d*h))); cr.save(A+f'c_{n}.jpg',quality=93)
    t=cr.copy(); t.thumbnail((420,420)); tiles.append((n,t,cr.size))
from PIL import ImageDraw
S=Image.new('RGB',(420*5,440*5),(20,20,20)); dr=ImageDraw.Draw(S)
for k,(n,t,sz) in enumerate(tiles):
    x,y=(k%5)*420,(k//5)*440; S.paste(t,(x,y+18)); dr.text((x+4,y+3),f'{n} {sz}',fill=(255,220,120))
S.save(A+'crops.jpg')
json.dump({n:[v[3]] for n,v in C.items()},open(A+'sepia.json','w'))
