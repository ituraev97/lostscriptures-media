from PIL import Image, ImageDraw
C={'t105':(.09,.16,.85,.62),'t106':(0.26,0.18,0.68,0.48),'t24':(0.25,0.28,0.74,0.69),'t59':(.09,.11,.93,.55),'t60':(.04,.11,.80,.49),'t68':(.15,.11,.75,.60),'t87':(0.1,0.12,0.85,0.51),'t88':(0.06,0.13,0.92,0.415),'t91':(0.09,0.22,0.95,0.585),'t92':(.07,.24,.91,.68),'t96':(0.25,0.17,0.66,0.74),'u143':(.07,.11,.94,.55),'u144':(.07,.12,.96,.52),'u120':(.18,.44,.75,.73)}
for n in ['g258','g266','g342','g346','g350','g386','g382','g378','g290','g294','g278']: C[n]=(.095,.07,.90,.865)
C.update({'r65':(.05,.10,.92,.80),'r77':(.08,.07,.92,.82),'r192':(.2,.12,.86,.86)})
out=[]
for n,b in C.items():
    im=Image.open(f'raw2/{n}.jpg').convert('RGB'); W,H=im.size
    if n[0] in 'tu':
        ww=b[2]-b[0]; hh=b[3]-b[1]; b=(b[0]+.02*ww,b[1]+.02*hh,b[2]-.02*ww,b[3]-.02*hh)
    c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H))); c.save(f'raw2/cr_{n}.jpg',quality=94); out.append((n,c))
tw,th,cols=640,520,6
S=Image.new('RGB',(cols*tw,((len(out)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S)
for k,(n,c) in enumerate(out):
    c=c.copy(); c.thumbnail((tw-6,th-6)); S.paste(c,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),n,fill=(255,0,0))
S.save('sheets/crops9.jpg',quality=82)
