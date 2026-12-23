import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd
from PIL import Image, ImageDraw
item=sys.argv[1]; out=sys.argv[2]; ls=[int(x) for x in sys.argv[3:]]
tw,th,cols=360,420,5
ims=[]
for l in ls:
    try: im=pd.img(item,l,700)
    except Exception as e: print('skip',l); continue
    ims.append((l,im))
rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(tw*cols,th*rows),(20,20,20)); d=ImageDraw.Draw(S)
for k,(l,im) in enumerate(ims):
    im.thumbnail((tw-6,th-26)); x,y=(k%cols)*tw,(k//cols)*th
    S.paste(im,(x+3,y+22)); d.text((x+4,y+4),f'{l}',fill=(255,220,120))
S.save(out,quality=85); print(out,len(ims))
