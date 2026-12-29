import subprocess,json
from PIL import Image,ImageDraw
def tr(im,l=0,t=0,r=0,b=0):
    W,H=im.size; return im.crop((int(l*W),int(t*H),int(W*(1-r)),int(H*(1-b))))
N={}
ld=lambda n:Image.open(f'raw2/cr_{n}.jpg')
for n,t in (('j69',(.01,.01,.01,.07)),('j70',(.01,.01,.01,.07)),('j78',(.01,.01,.01,.07)),('j81',(.01,.01,.01,.07)),('j82',(.01,.01,.01,.07)),('j90',(.01,.01,.01,.07)),('j93',(.01,.01,.01,.06)),('j91',(.02,.02,.04,.13)),('j77',(.02,.01,.08,.05)),('j74',(.02,.01,.04,.05)),
 ('jj67',(.01,.01,.01,.06)),('jj88',(.01,.01,.06,.10)),('jj92',(.01,.01,.05,.07)),('jj94',(.03,.01,.03,.09)),('k129',(.01,.01,.01,.05)),('k140',(.02,.01,.02,.02))):
    N[n]=(tr(ld(n),*t),.15)
for n in ('g258','g262','g266','g270'): N[n]=(tr(ld(n),.01,.01,.03,.01),.5)
for n in ('s408','s418','s424','s428','s430','s436'): N[n]=(tr(ld(n),.005,.005,.005,.005),.65)
for n in ('r152','r155'): N[n]=(ld(n),.2)
N['r149']=(tr(ld('r149'),.07,.02,.03,.05),.2)
info={}
for n,(im,sep) in N.items():
    im.save(f'raw2/f_{n}.jpg',quality=94); info[n]=im.size
    r=subprocess.run(['python3','/root/lostscriptures-media/pipeline/visuals/pd.py','prep',f'raw2/f_{n}.jpg','proj/public',n,'--sepia',str(sep)],capture_output=True,text=True)
    if r.returncode: print(n,r.stderr[-200:])
json.dump(info,open('picinfo.json','w')); print(info)
