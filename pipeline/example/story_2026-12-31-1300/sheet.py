import sys,glob
from PIL import Image,ImageDraw
fs=[f for a in sys.argv[2:] for f in sorted(glob.glob(a))]
tw,th,cols=640,800,5
S=Image.new('RGB',(cols*tw,((len(fs)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S)
for k,f in enumerate(fs):
    im=Image.open(f); im.thumbnail((tw-6,th-6)); S.paste(im,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),f,fill=(255,0,0))
S.save(sys.argv[1],quality=80)
