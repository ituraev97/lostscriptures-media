from PIL import Image, ImageDraw
C={'t48':(.02,.11,.98,.60),'t20':(.08,.26,.92,.69),'t74':(.33,.31,.65,.885),'t77':(.29,.31,.64,.875),'t78':(.083,.115,.935,.60),'t82':(.08,.12,.93,.565),'t90':(.09,.14,.95,.55),'t69':(.075,.105,.925,.56),
'r155':(.12,.08,.92,.78),'r152':(.2,.12,.95,.78),'r161':(.05,.08,.95,.80),
'g294':(.095,.07,.90,.865),'g258':(.095,.07,.90,.865),'g262':(.095,.07,.90,.865),
's432':(.03,.02,.98,.80),'s440':(.03,.02,.98,.80),'s442':(.03,.02,.98,.80),'s452':(.03,.02,.98,.80),'s436':(.03,.02,.98,.72),'s408':(.03,.02,.98,.72),'s430':(.03,.02,.98,.72)}
out=[]
for n,b in C.items():
    im=Image.open(f'raw2/{n}.jpg').convert('RGB'); W,H=im.size
    c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H))); c.save(f'raw2/cr_{n}.jpg',quality=94); out.append((n,c))
tw,th,cols=640,520,4
S=Image.new('RGB',(cols*tw,((len(out)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S)
for k,(n,c) in enumerate(out):
    c=c.copy(); c.thumbnail((tw-6,th-6)); S.paste(c,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),n,fill=(255,0,0))
S.save('sheets/crops6.jpg',quality=82)
