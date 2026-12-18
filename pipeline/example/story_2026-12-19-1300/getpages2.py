import sys; sys.path.insert(0,'/home/claude/work_hosea')
import pd
from PIL import Image, ImageDraw
jobs=[('diebibelinbilder00schn',l,-90) for l in (294,278,276)]+[('holylandsyriaidu1to2robe',l,-90) for l in (180,174,127,202,196,132,244,168)]
tiles=[]
for it,l,rot in jobs:
    im=pd.img(it,l,2400)
    tag=f'q_{it[:3]}_{l}'
    t0=im.copy(); t0.thumbnail((300,300)); 
    # decide rotation: if page portrait & text sideways unknown -> save both candidates view
    im.save(tag+'_raw.jpg')
    t=im.copy(); t.thumbnail((560,560)); d=ImageDraw.Draw(t)
    for k in range(1,10):
        x=t.width*k/10; y=t.height*k/10
        d.line([(x,0),(x,t.height)],fill=(255,0,0)); d.line([(0,y),(t.width,y)],fill=(255,0,0))
        d.text((x+2,2),str(k),fill=(255,0,0)); d.text((2,y+2),str(k),fill=(255,0,0))
    d.text((5,t.height-12),f'{it[:3]} {l} {im.size}',fill=(0,0,255)); tiles.append(t)
for n in range(0,len(tiles),6):
    ch=tiles[n:n+6]; S=Image.new('RGB',(560*3,560*2),(30,30,30))
    for k,t in enumerate(ch): S.paste(t,((k%3)*560,(k//3)*560))
    S.save(f'gridb{n//6}.jpg')
