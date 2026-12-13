from PIL import Image, ImageDraw
C={'t322':(.43,.21,.725,.725),'t323':(.14,.21,.64,.73),'t326':(.095,.26,.775,.68),'t328':(.11,.255,.91,.595),'t329':(.35,.20,.73,.655),
't331':(.15,.22,.66,.69),'t332':(.117,.145,.867,.529),'t334':(.40,.28,.79,.69),'t335':(.155,.14,.975,.495),'t338':(.40,.225,.895,.73),
'd94':(.05,.09,.88,.885),'r192':(.135,.10,.84,.79),'r195':(.30,.08,.87,.90),'r198':(.195,.10,.885,.79),'r201':(.36,.06,.89,.89),'r204':(.165,.10,.855,.79)}
ims=[]
for k,(a,b,c,d) in C.items():
    im=Image.open(f'pages/{k}.jpg').convert('RGB'); W,H=im.size
    o=im.crop((int(a*W),int(b*H),int(c*W),int(d*H))); o.save(f'pics/c_{k}.jpg',quality=94)
    t=o.copy(); t.thumbnail((420,420)); ImageDraw.Draw(t).text((4,4),k,fill=(255,0,0)); ims.append(t)
M=Image.new('RGB',(420*4,420*4),(30,30,30))
for i,t in enumerate(ims): M.paste(t,((i%4)*420,(i//4)*420))
M.save('pics/cropsheet.jpg',quality=85)
