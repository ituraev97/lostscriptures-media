from PIL import Image, ImageDraw
C={'t194':(.105,.135,.968,.53,0),'t198':(.425,.25,.965,.655,0),'t200':(.585,.20,.93,.685,0),'t202':(.11,.20,.90,.68,0),'t204':(.19,.10,.85,.85,0),'t216':(.11,.14,.86,.495,0),'t248':(.10,.31,.855,.66,0),'t260':(.10,.22,.89,.615,0),'dg90':(.07,.08,.93,.87,0),'db182':(.10,.18,.75,.77,0),'r144':(.10,.15,.90,.85,-90),'r147':(.0,.0,1,1,-90)}
ims=[]
for k,(a,b,c,d,rot) in C.items():
    im=Image.open(f'pages/{k}.jpg').convert('RGB'); W,H=im.size
    o=im.crop((int(a*W),int(b*H),int(c*W),int(d*H)))
    if rot: o=o.rotate(rot,expand=True)
    o.save(f'pics/c_{k}.jpg',quality=94); print(k,o.size)
    t=o.copy(); t.thumbnail((420,420)); ImageDraw.Draw(t).text((4,4),k,fill=(255,0,0)); ims.append(t)
M=Image.new('RGB',(420*4,420*3),(30,30,30))
for i,t in enumerate(ims): M.paste(t,((i%4)*420,(i//4)*420))
M.save('scan/cropsheet.jpg',quality=85)
