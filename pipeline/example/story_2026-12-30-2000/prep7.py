import subprocess,json
from PIL import Image
def tr(im,l=0,t=0,r=0,b=0):
    W,H=im.size; return im.crop((int(l*W),int(t*H),int(W*(1-r)),int(H*(1-b))))
ld=lambda n:Image.open(f'raw2/cr_{n}.jpg')
N={}
for n,sp in [('t150',.12),('t153',.3),('t152',.1),('t140',.12),('t156',.12),('t160',.4),('t81',.4),('t82',.15)]: N[n]=(tr(ld(n),.01,.01,.01,.02),sp)
for n in ('g314','g318','g322','g310'): N[n]=(tr(ld(n),.01,.01,.03,.01),.5)
for n in ('s448','s452','s450','s454','s444','s460'): N[n]=(tr(ld(n),.005,.005,.005,.005),.65)
for n in ('r65','r77','r192','r113','r152','r155','r161'): N[n]=(ld(n),.2)
info={}
for n,(im,sep) in N.items():
    im.save(f'raw2/f_{n}.jpg',quality=94); info[n]=im.size
    r=subprocess.run(['python3','/root/lostscriptures-media/pipeline/visuals/pd.py','prep',f'raw2/f_{n}.jpg','proj/public',n,'--sepia',str(sep)],capture_output=True,text=True)
    if r.returncode: print(n,r.stderr[-200:])
json.dump(info,open('picinfo.json','w')); print(info)
