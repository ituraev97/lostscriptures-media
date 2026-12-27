import sys,subprocess,json; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
from PIL import Image
def tr(im,l=0,t=0,r=0,b=0):
    W,H=im.size; return im.crop((int(l*W),int(t*H),int(W*(1-r)),int(H*(1-b))))
N={}
for n in ('s280','s282','s284','s286','s290','s292','s298'): N[n]=(Image.open(f'raw2/cr_{n}.jpg'),.65)
N['b408']=(tr(Image.open('raw2/cr_b408.jpg'),.01,.01,.01,.07),.65)
N['b412']=(tr(Image.open('raw2/cr_b412.jpg'),.01,.01,.01,.03),.65)
N['d174']=(tr(Image.open('raw2/cr_d174.jpg'),.02,.02,.03,.07),.65)
N['d178']=(tr(Image.open('raw2/cr_d178.jpg'),.02,.02,.03,.07),.65)
for n in ('r128','r131','r134','r243','r246','r270'):
    im=Image.open(f'raw2/cr_{n}.jpg').rotate(-90,expand=True); N[n]=(tr(im,.03,.03,.03,.03),.35)
info={}
for n,(im,sep) in N.items():
    im.save(f'raw2/f_{n}.jpg',quality=94); info[n]=im.size
    subprocess.run(['python3','/home/claude/lostscriptures-media/pipeline/visuals/pd.py','prep',f'raw2/f_{n}.jpg','proj/public',n,'--sepia',str(sep)],capture_output=True)
json.dump(info,open('picinfo.json','w')); print(info)
from PIL import ImageDraw
tw,th,cols=480,320,5
S=Image.new('RGB',(cols*tw,((len(N)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S)
for k,n in enumerate(N):
    c=Image.open(f'proj/public/{n}.jpg'); c.thumbnail((tw-6,th-6)); S.paste(c,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),n,fill=(255,0,0))
S.save('sheets/final_pics.jpg',quality=80)
