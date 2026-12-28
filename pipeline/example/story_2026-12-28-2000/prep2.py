import sys,subprocess,json
from PIL import Image
def tr(im,l=0,t=0,r=0,b=0):
    W,H=im.size; return im.crop((int(l*W),int(t*H),int(W*(1-r)),int(H*(1-b))))
N={}
for n in ('s230','s232','s238','s240','s242','s246','s248'): N[n]=(Image.open(f'raw2/cr_{n}.jpg'),.65)
TT={'t98':(.01,.01,.08,.01),'t102':(.01,.01,.035,.01),'t105':(.01,.06,.01,.01),'t106':(.01,.01,.01,.01)}
for n,v in TT.items(): N[n]=(tr(Image.open(f'raw2/cr_{n}.jpg'),*v),.15)
for n in ('b438','b464'): N[n]=(tr(Image.open(f'raw2/cr_{n}.jpg'),.01,.01,.02,.02),.65)
for n in ('r201','r213','r225','r228'): N[n]=(tr(Image.open(f'raw2/cr_{n}.jpg'),.02,.02,.02,.02),.35)
info={}
for n,(im,sep) in N.items():
    im.save(f'raw2/f_{n}.jpg',quality=94); info[n]=im.size
    r=subprocess.run(['python3','/home/claude/lostscriptures-media/pipeline/visuals/pd.py','prep',f'raw2/f_{n}.jpg','proj/public',n,'--sepia',str(sep)],capture_output=True,text=True)
    if r.returncode: print(n,r.stderr[-200:])
json.dump(info,open('picinfo.json','w')); print(info)
from PIL import ImageDraw
tw,th,cols=480,380,5
S=Image.new('RGB',(cols*tw,((len(N)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S)
for k,n in enumerate(N):
    c=Image.open(f'proj/public/{n}.jpg'); c.thumbnail((tw-6,th-6)); S.paste(c,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),n,fill=(255,0,0))
S.save('sheets/final_pics.jpg',quality=80)
