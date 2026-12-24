import subprocess, json
from PIL import Image
P='/home/claude/lostscriptures-media/pipeline/visuals/pd.py'
A='raw/ac_'
SC=(.08,.03,.895,.835)
J=[('t_wood',A+'t_wood.jpg',(0,0,1,.93),.12),('t_offer',A+'t_offer.jpg',(0,0,1,.955),.3),('t_promise',A+'t_promise.jpg',(0,0,1,.965),.3),('t_angels',A+'t_angels.jpg',(0,.06,1,1),.3),('t_sodom',A+'t_sodom.jpg',(0,0,1,1),.3),
('d_going',A+'d_going.jpg',(0,0,1,.97),.65),('d_angels',A+'d_angels.jpg',(0,0,1,.97),.65),('d_hagar',A+'d_hagar.jpg',(0,0,1,.97),.65),('d_desert',A+'d_desert.jpg',(0,0,1,.97),.65),('d_sarah',A+'d_sarah.jpg',(0,0,1,.97),.65),('d_lot',A+'d_lot.jpg',(0,0,1,.97),.65),
('r_omar',A+'r_omar.jpg',(0,0,1,.92),.35),('r_beth',A+'r_beth.jpg',(0,0,1,.9),.35),('r_south',A+'r_south.jpg',(0,0,1,.9),.35)]
for n in ['108','96','98','106','104','110']: J.append(('s_'+n,f'raw/s_{n}.jpg',SC,.65))
out={}
for n,src,c,s in J:
    im=Image.open(src).convert('RGB'); W,H=im.size
    im.crop((int(c[0]*W),int(c[1]*H),int(c[2]*W),int(c[3]*H))).save(f'raw/cr_{n}.jpg',quality=94)
    r=subprocess.run(['python3',P,'prep',f'raw/cr_{n}.jpg','proj/public','tx_'+n,'--sepia',str(s)],capture_output=True,text=True)
    out[n]=json.loads(r.stdout.strip().splitlines()[-1]); print(n,out[n]['w'],out[n]['h'])
json.dump(out,open('pics.json','w'))
