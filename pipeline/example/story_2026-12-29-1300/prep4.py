import subprocess,json
from PIL import Image
N={}
def tr(im,l=0,t=0,r=0,b=0):
    W,H=im.size; return im.crop((int(l*W),int(t*H),int(W*(1-r)),int(H*(1-b))))
for n in ('s508','s512','s516','s518','s520','s522'): N[n]=(Image.open(f'raw2/cr_{n}.jpg'),.65)
for n in ('g390','g394','g398','g402','g406','g410'): N[n]=(tr(Image.open(f'raw2/cr_{n}.jpg'),.01,.01,.03,.01),.5)
for n in ('b574','b564'): N[n]=(tr(Image.open(f'raw2/cr_{n}.jpg'),.01,.01,.02,.01),.65)
for n in ('t208','j146','j148','k30'): N[n]=(tr(Image.open(f'raw2/cr_{n}.jpg'),.01,.01,.01,.01),.15)
for n in ('r252','r258','r282'): N[n]=(Image.open(f'raw2/cr_{n}.jpg'),.2)
info={}
for n,(im,sep) in N.items():
    im.save(f'raw2/f_{n}.jpg',quality=94); info[n]=im.size
    r=subprocess.run(['python3','/home/claude/lostscriptures-media/pipeline/visuals/pd.py','prep',f'raw2/f_{n}.jpg','proj/public',n,'--sepia',str(sep)],capture_output=True,text=True)
    if r.returncode: print(n,r.stderr[-200:])
json.dump(info,open('picinfo.json','w')); print(info)
from PIL import ImageDraw
tw,th,cols=480,380,6
S=Image.new('RGB',(cols*tw,((len(N)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S)
for k,n in enumerate(N):
    c=Image.open(f'proj/public/{n}.jpg'); c.thumbnail((tw-6,th-6)); S.paste(c,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),n,fill=(255,0,0))
S.save('sheets/final4.jpg',quality=80)
