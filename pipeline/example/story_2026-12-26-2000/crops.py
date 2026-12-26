from PIL import Image, ImageDraw
import json
C={ # name: (src, box)
't_leaves':('t31',(.03,.44,.34,.88)),
't_raiment':('t35',(.445,.175,.97,.47)),
't_bear':('t36',(.33,.555,.975,.835)),
't_falls':('t39',(.04,.095,.96,.50)),
't_mother':('t40',(.06,.08,.95,.53)),
't_women':('t54',(.04,.09,.97,.45)),
't_calv1':('t49',(.05,.10,.96,.43)),
't_calv2':('t50',(.05,.10,.96,.37)),
't_nail1':('t65',(.03,.06,.97,.48)),
't_nail2':('t66',(.05,.07,.96,.48)),
't_elev':('t69',(.06,.09,.92,.52)),
't_thief':('t72',(.21,.07,.85,.83)),
't_lots':('t75',(.215,.275,.69,.61)),
't_watch':('t76',(.10,.26,.95,.55)),
't_disc':('t57',(.05,.10,.96,.45)),
'd_flag':('d362',(.06,.08,.93,.85)),'d_bear':('d358',(.06,.08,.93,.85)),'d_cross':('d366',(.06,.08,.93,.85)),'d_close':('d370',(.06,.08,.93,.85)),'d_bet':('d354',(.06,.08,.93,.85)),'d_geth':('d350',(.06,.08,.93,.85)),
'r_omar':('r71',(.11,.07,.935,.875)),'r_beth':('r65',(.057,.115,.905,.89)),'r_south':('r77',(.08,.06,.92,.875)),
'r_damas':('r56',(.08,.08,.92,.84)),'r_tower':('r86',(.08,.08,.92,.84)),'r_golden':('r92',(.08,.08,.92,.84)),'r_olives':('r101',(.08,.08,.92,.84)),'r_north':('r113',(.08,.08,.92,.84)),
}
ims=[]
for n,(s,b) in C.items():
    im=Image.open(f'raw/{s}.jpg').convert('RGB')
    if n.startswith('r_'): im=im.rotate(-90,expand=True)
    W,H=im.size; c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H))); c.save(f'raw/cr_{n}.jpg',quality=94); ims.append((n,c))
tw=380;th=300;cols=6;rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(cols*tw,rows*th),(20,20,20));d=ImageDraw.Draw(S)
for k,(n,c) in enumerate(ims):
    c=c.copy();c.thumbnail((tw-6,th-6));x,y=(k%cols)*tw,(k//cols)*th;S.paste(c,(x+3,y+3));d.text((x+6,y+6),n,fill=(255,0,0))
S.save('sheets/crops.jpg',quality=85)
