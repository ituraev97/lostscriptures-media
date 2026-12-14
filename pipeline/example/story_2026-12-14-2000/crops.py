from PIL import Image, ImageDraw
C={'t114':(.08,.11,.92,.565),'t115':(.35,.365,.58,.79),'t117':(.065,.115,.93,.60),'t96':(.08,.115,.915,.535),'t146':(.065,.115,.915,.565),'t148':(.13,.10,.86,.865),'t17':(.25,.42,.755,.745),'t18':(.27,.32,.735,.77),'d334':(.065,.09,.92,.885),'r65':(.117,.095,.9,.95)}
ims=[]
for k,(a,b,c,d) in C.items():
    im=Image.open(f'pages/{k}.jpg').convert('RGB'); W,H=im.size
    o=im.crop((int(a*W),int(b*H),int(c*W),int(d*H)))
    if k=='r65': o=o.rotate(-90,expand=True)
    o.save(f'pics/c_{k}.jpg',quality=94); print(k,o.size)
    t=o.copy(); t.thumbnail((380,380)); ImageDraw.Draw(t).text((4,4),k,fill=(255,0,0)); ims.append(t)
M=Image.new('RGB',(380*5,380*2),(30,30,30))
for i,t in enumerate(ims): M.paste(t,((i%5)*380,(i//5)*380))
M.save('pics/cropsheet.jpg',quality=85)
