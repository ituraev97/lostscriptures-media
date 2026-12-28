from PIL import Image, ImageDraw
SCH=(.04,.03,.97,.77)
C={'t98':(.075,.115,.905,.80),'t102':(.07,.085,.94,.79),'t105':(.13,.105,.885,.54),'t106':(.372,.133,.882,.578),
'b438':(.13,.18,.82,.62),'b464':(.12,.20,.785,.65),
'r201':(.08,.07,.88,.89),'r213':(.10,.06,.88,.89),'r225':(.09,.07,.88,.89),'r228':(.12,.10,.79,.78)}
for n in ('s230','s232','s238','s240','s242','s246','s248'): C[n]=SCH
out=[]
for n,b in C.items():
    im=Image.open(f'raw2/{n}.jpg').convert('RGB')
    if n.startswith('r'): im=im.rotate(-90,expand=True); 
    W,H=im.size
    if n.startswith('r'):
        # boxes were in unrotated page fractions
        im=Image.open(f'raw2/{n}.jpg').convert('RGB'); W,H=im.size
        c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H))).rotate(-90,expand=True)
    else: c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H)))
    c.save(f'raw2/cr_{n}.jpg',quality=94); out.append((n,c))
tw,th,cols=480,420,5
S=Image.new('RGB',(cols*tw,((len(out)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S)
for k,(n,c) in enumerate(out):
    c=c.copy(); c.thumbnail((tw-6,th-6)); S.paste(c,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),n,fill=(255,0,0))
S.save('sheets/crops3.jpg',quality=82)
