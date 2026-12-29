from PIL import Image, ImageDraw
C={'j69':(.075,.105,.925,.56),'j70':(.075,.11,.925,.62),'j78':(.083,.115,.935,.60),'j81':(.08,.12,.91,.57),'j82':(.08,.12,.93,.565),'j90':(.09,.14,.95,.55),'j91':(.23,.28,.57,.585),'j93':(.08,.12,.96,.565),'j77':(.29,.31,.64,.875),'j74':(.33,.31,.65,.885),
'jj67':(.1,.115,.9,.585),'jj88':(.065,.12,.935,.44),'jj92':(.09,.24,.86,.675),'jj94':(.57,.27,.86,.65),'k129':(.255,.16,.545,.60),'k140':(.26,.36,.585,.855),
'r152':(.2,.12,.95,.78),'r155':(.12,.08,.92,.78),'r149':(.05,.10,.95,.85)}
for n in ('g258','g262','g266','g270'): C[n]=(.095,.07,.90,.865)
for n,b in (('s408',(.03,.02,.98,.62)),('s418',(.03,.02,.98,.73)),('s424',(.03,.02,.98,.66)),('s428',(.03,.02,.98,.72)),('s430',(.03,.02,.98,.72)),('s436',(.03,.02,.98,.70))): C[n]=b
src=lambda n:'raw2/j3_'+n[2:]+'.jpg' if n.startswith('jj') else f'raw2/{n}.jpg'
out=[]
for n,b in C.items():
    im=Image.open(src(n)).convert('RGB'); W,H=im.size
    c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H))); c.save(f'raw2/cr_{n}.jpg',quality=94); out.append((n,c))
tw,th,cols=640,520,4
S=Image.new('RGB',(cols*tw,((len(out)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S)
for k,(n,c) in enumerate(out):
    c=c.copy(); c.thumbnail((tw-6,th-6)); S.paste(c,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),n,fill=(255,0,0))
S.save('sheets/crops5.jpg',quality=82)
