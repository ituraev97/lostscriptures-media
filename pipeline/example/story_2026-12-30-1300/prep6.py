import subprocess,json
from PIL import Image
def tr(im,l=0,t=0,r=0,b=0):
    W,H=im.size; return im.crop((int(l*W),int(t*H),int(W*(1-r)),int(H*(1-b))))
ld=lambda n:Image.open(f'raw2/cr_{n}.jpg')
N={}
N['t48']=(tr(ld('t48'),.01,.01,.035,.075),.15)
N['t20']=(tr(ld('t20'),.01,.01,.01,.07),.1)
N['t74']=(tr(ld('t74'),.02,.01,.04,.05),.15)
N['t77']=(tr(ld('t77'),.02,.01,.08,.05),.15)
for n in ('t78','t82','t90','t69'): N[n]=(tr(ld(n),.01,.01,.01,.07),.15)
for n in ('g294','g258','g262'): N[n]=(tr(ld(n),.01,.01,.03,.01),.5)
for n in ('s432','s440','s442','s452','s436','s408','s430'): N[n]=(tr(ld(n),.005,.005,.005,.005),.65)
for n in ('r155','r152','r161'): N[n]=(ld(n),.2)
info={}
for n,(im,sep) in N.items():
    im.save(f'raw2/f_{n}.jpg',quality=94); info[n]=im.size
    r=subprocess.run(['python3','/root/lostscriptures-media/pipeline/visuals/pd.py','prep',f'raw2/f_{n}.jpg','proj/public',n,'--sepia',str(sep)],capture_output=True,text=True)
    if r.returncode: print(n,r.stderr[-200:])
json.dump(info,open('picinfo.json','w')); print(info)
