import json,sys
from PIL import Image
C={ # name:(page,x0,y0,x1,y1)
'prot':(102,.075,.185,.945,.515),
'led':(108,.05,.13,.95,.88),
'pit':(116,.12,.1,.88,.9),
'afar':(119,.085,.34,.485,.80),
'false':(122,.06,.115,.94,.545),
'second':(125,.09,.135,.93,.425),
'annas':(125,.50,.575,.755,.835),
'look':(129,.52,.127,.925,.485),
'mock':(130,.10,.08,.92,.90),
'cock':(133,.30,.27,.72,.63),

}
ims=[]
for n,(p,a,b,c,d) in C.items():
    im=Image.open(f'pg/p{p}.jpg'); W,H=im.size
    cr=im.crop((int(a*W),int(b*H),int(c*W),int(d*H))); cr.save(f'crop_{n}.jpg',quality=92); print(n,cr.size)
    t=cr.copy(); t.thumbnail((420,420)); ims.append((n,t))
S=Image.new('RGB',(420*4,420*3),'white')
from PIL import ImageDraw
for i,(n,t) in enumerate(ims):
    S.paste(t,((i%4)*420,(i//4)*420)); ImageDraw.Draw(S).text(((i%4)*420+4,(i//4)*420+4),n,fill=(255,0,0))
S.save('cs.jpg')
