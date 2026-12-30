import subprocess,json
from PIL import Image
def tr(im,l=0,t=0,r=0,b=0):
    W,H=im.size; return im.crop((int(l*W),int(t*H),int(W*(1-r)),int(H*(1-b))))
ac=lambda n:Image.open(f'raw2/ac_{n}.jpg')
N={}
N['a214']=(tr(ac('a214'),.005,.005,.005,.01),.4)
N['a275']=(tr(ac('a275'),.005,.005,.005,.075),.15)
N['a276']=(tr(ac('a276'),.01,.01,.01,.01),.4)
N['a290']=(tr(ac('a290'),.005,.005,.005,.005),.4)
N['a302']=(tr(ac('a302'),.005,.005,.005,.01),.4)
N['b194']=(tr(ac('b194'),.005,.005,.005,.005),.12)
N['b198']=(tr(ac('b198'),.01,.01,.01,.01),.12)
N['b240']=(tr(ac('b240'),.005,.005,.005,.06),.12)
N['b260']=(tr(ac('b260'),.005,.005,.005,.01),.4)
N['b277']=(tr(ac('b277'),.01,.01,.12,.01),.4)
N['b285']=(tr(ac('b285'),.01,.01,.09,.01),.4)
N['b332']=(tr(ac('b332'),.01,.01,.01,.04),.12)
N['b349']=(tr(ac('b349'),.01,.01,.01,.07),.4)
N['b351']=(tr(ac('b351'),.01,.01,.01,.01),.12)
for n in ('g158','g162','g166','g190','g194','g238'):
    im=Image.open(f'raw2/{n}.jpg'); N[n]=(tr(im,.075,.08,.075,.125),.5)
for n in ('s266','s272','s298','s300','s304','s306','s308','s336'):
    im=Image.open(f'raw2/{n}.jpg'); N[n]=(tr(im,.03,.02,.02,.22),.65)
info=json.load(open('/tmp/w1/picinfo.json'))
info={k:v for k,v in info.items() if k in ('r65','r77','r192','r113')}
for n,(im,sep) in N.items():
    im.save(f'raw2/f_{n}.jpg',quality=94); info[n]=im.size
    r=subprocess.run(['python3','/home/claude/lostscriptures-media/pipeline/visuals/pd.py','prep',f'raw2/f_{n}.jpg','proj/public',n,'--sepia',str(sep)],capture_output=True,text=True)
    if r.returncode: print(n,r.stderr[-200:])
json.dump(info,open('picinfo.json','w')); print(info)
