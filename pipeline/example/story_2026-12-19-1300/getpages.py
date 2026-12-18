import sys; sys.path.insert(0,'/home/claude/work_hosea')
import pd
from PIL import Image, ImageDraw
jobs=[('oldtestamentthre0002unse',l,None) for l in (384,236,240,209,79,80,83,67,247)]+[('dorbiblegaller00doruoft',l,None) for l in (182,130,226,190)]
jobs+= [('holylandsyriaidu3to4robe',l,None) for l in ()]
tiles=[]
for it,l,_ in jobs:
    im=pd.img(it,l,2400); im.save(f'p_{it[:3]}_{l}.jpg')
    t=im.copy(); t.thumbnail((560,760)); d=ImageDraw.Draw(t)
    for k in range(1,10):
        x=t.width*k/10; y=t.height*k/10
        d.line([(x,0),(x,t.height)],fill=(255,0,0),width=1); d.line([(0,y),(t.width,y)],fill=(255,0,0),width=1)
        d.text((x+2,2),str(k),fill=(255,0,0)); d.text((2,y+2),str(k),fill=(255,0,0))
    d.text((5,t.height-12),f'{it[:3]} {l}',fill=(0,0,255)); tiles.append(t)
for n in range(0,len(tiles),6):
    ch=tiles[n:n+6]; S=Image.new('RGB',(560*3,760*2),(30,30,30))
    for k,t in enumerate(ch): S.paste(t,((k%3)*560,(k//3)*760))
    S.save(f'grid{n//6}.jpg')
print(len(tiles))
