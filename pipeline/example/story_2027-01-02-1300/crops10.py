from PIL import Image, ImageDraw
C={'t273':(.125,.205,.635,.635),'t284':(.2,.16,.81,.855),'t292':(.24,.14,.76,.86),'t301':(.11,.2,.87,.74),'t302':(.1,.2,.95,.52),'t313':(.07,.25,.92,.62),'t328':(.11,.25,.93,.6),'t314':(.13,.24,.86,.65),
'u260':(.1,.13,.88,.41),'u162':(.07,.135,.91,.4),'u28':(.07,.13,.9,.43),'u240':(.1,.13,.87,.4),
's160':(.03,.02,.97,.85),'s162':(.03,.02,.97,.85),'s164':(.03,.02,.97,.85),'s170':(.03,.02,.97,.85),'s172':(.03,.02,.97,.85),'g46':(.06,.05,.93,.93),'g174':(.06,.05,.93,.93)}
import json,os
if os.path.exists('crops10.json'): C.update({k:tuple(v) for k,v in json.load(open('crops10.json')).items()})
out=[]
for n,b in C.items():
    im=Image.open(f'raw2/{n}.jpg').convert('RGB'); W,H=im.size
    c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H))); c.save(f'raw2/cr_{n}.jpg',quality=94); out.append((n,c))
tw,th,cols=600,480,5
S=Image.new('RGB',(cols*tw,((len(out)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S)
for k,(n,c) in enumerate(out):
    c=c.copy(); c.thumbnail((tw-6,th-6)); S.paste(c,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),n,fill=(255,0,0))
S.save('sheets/crops10.jpg',quality=85)
