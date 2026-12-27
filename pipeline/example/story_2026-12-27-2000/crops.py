from PIL import Image, ImageDraw
C={
'a27':(.07,.12,.93,.55),'a28':(.08,.25,.95,.68),'a36':(.06,.14,.95,.60),'a44':(.05,.10,.95,.54),'a48':(.05,.10,.95,.57),'a51':(.05,.10,.95,.54),'a52':(.05,.11,.95,.52),'a55':(.05,.11,.95,.52),'a56':(.05,.25,.95,.65),
'dd258':(.07,.09,.93,.85),'dd266':(.05,.076,.91,.89),'dd294':(.057,.10,.915,.82),'dd314':(.085,.10,.92,.88),'dd318':(.07,.098,.92,.90),'dd58':(.07,.098,.91,.886),'dd42':(.10,.098,.90,.894),'dd62':(.06,.09,.90,.89),
'r_omar':('r71',(.11,.07,.935,.875)),'r_beth':('r65',(.057,.115,.905,.89)),'r_south':('r77',(.08,.06,.92,.875)),'r_damas':('r56',(.08,.08,.92,.84)),'r_tower':('r86',(.08,.08,.92,.84)),'r_golden':('r92',(.08,.08,.92,.84)),'r_olives':('r101',(.08,.08,.92,.84)),'r_north':('r113',(.08,.08,.92,.84)),
}
ims=[]
for n,b in C.items():
    s=n
    if isinstance(b[0],str): s,b=b
    im=Image.open(f'raw/{s}.jpg').convert('RGB')
    if n.startswith('r_'): im=im.rotate(-90,expand=True)
    W,H=im.size; c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H))); c.save(f'raw/cr_{n}.jpg',quality=94); ims.append((n,c))
tw=380;th=300;cols=6;rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(cols*tw,rows*th),(20,20,20));d=ImageDraw.Draw(S)
for k,(n,c) in enumerate(ims):
    c=c.copy();c.thumbnail((tw-6,th-6));x,y=(k%cols)*tw,(k//cols)*th;S.paste(c,(x+3,y+3));d.text((x+6,y+6),n,fill=(255,0,0))
S.save('sheets/crops.jpg',quality=85)
