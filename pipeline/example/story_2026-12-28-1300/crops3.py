from PIL import Image, ImageDraw
import os
SCH=(.08,.035,.92,.80)
C={'b408':(.126,.187,.818,.796),'b412':(.099,.194,.792,.78),'d174':(.06,.07,.93,.93),'d178':(.06,.07,.93,.93),
'r128':(.10,.10,.88,.81),'r131':(.02,.04,.88,.88),'r134':(.12,.10,.88,.60),'r243':(.09,.09,.88,.90),'r246':(.07,.10,.87,.81),'r270':(.08,.15,.88,.87)}
for n in ('s280','s282','s284','s286','s290','s292','s298'): C[n]=SCH
out=[]
for n,b in C.items():
    im=Image.open(f'raw2/{n}.jpg').convert('RGB'); W,H=im.size
    c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H))); c.save(f'raw2/cr_{n}.jpg',quality=94); out.append((n,c))
tw,th,cols=480,380,4
S=Image.new('RGB',(cols*tw,((len(out)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S)
for k,(n,c) in enumerate(out):
    c=c.copy(); c.thumbnail((tw-6,th-6)); S.paste(c,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),n,fill=(255,0,0))
S.save('sheets/crops3.jpg',quality=82)
