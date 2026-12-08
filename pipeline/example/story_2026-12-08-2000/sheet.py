import sys,glob
from PIL import Image, ImageDraw
fs=sorted(glob.glob(sys.argv[1]+'/f*.jpg')); a,b=int(sys.argv[2]),int(sys.argv[3]); fs=fs[a:b]
tw,th=270,480; cols=6; rows=(len(fs)+cols-1)//cols
M=Image.new('RGB',(tw*cols,th*rows))
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB'); d=ImageDraw.Draw(im,'RGBA')
    d.rectangle([0,0,1080,190],fill=(255,0,0,60)); d.rectangle([940,700,1080,1700],fill=(255,0,0,60)); d.rectangle([0,1440,1080,1920],fill=(255,0,0,60))
    im=im.resize((tw,th)); ImageDraw.Draw(im).text((4,4),f.split('/')[-1][1:6],fill=(255,255,0))
    M.paste(im,((i%cols)*tw,(i//cols)*th))
M.save(sys.argv[4],quality=85)
