import subprocess, json
from PIL import Image
P='/home/claude/lostscriptures-media/pipeline/visuals/pd.py'
A='raw/ac_'
SC=(.08,.03,.895,.835)
J=[('t_dumb',A+'t_dumb.jpg',(0,.02,.66,.93),.12),('t_dumb2',A+'t_dumb2.jpg',(0,.27,1,.98),.12),('t_poss',A+'t_poss.jpg',(0,0,1,.9),.12),('t_little',A+'t_little.jpg',(0,0,1,.87),.12),('t_first',A+'t_first.jpg',(0,0,1,.97),.12),('t_twelve',A+'t_twelve.jpg',(0,0,1,.93),.12),('t_way',A+'t_way.jpg',(0,0,1,.86),.3),('t_crowd',A+'t_crowd.jpg',(0,0,1,.97),.12),('t_trans',A+'t_trans.jpg',(.18,0,1,.95),.3),
('d_phar',A+'d_phar.jpg',(0,0,1,.97),.65),('d_adult',A+'d_adult.jpg',(0,0,1,.97),.65),('d_temple',A+'d_temple.jpg',(0,0,1,.97),.65),('d_tribute',A+'d_tribute.jpg',(0,0,1,.97),.65),('d_corn',A+'d_corn.jpg',(0,0,1,.97),.65),('d_paul',A+'d_paul.jpg',(0,0,1,.97),.65),
('o_ma',A+'o_ma.jpg',(0,0,1,.93),.3),('o_speak',A+'o_speak.jpg',(0,0,1,.93),.3)]
for n in ['434','424','436','438','160','170','180','520','516']: J.append(('s_'+n,f'raw/s_{n}.jpg',SC,.65))
J+= [('r2',A+'r2.jpg',(0,0,1,.93),.35),('r3',A+'r3.jpg',(0,0,1,.93),.35)]
out={}
for n,src,c,s in J:
    im=Image.open(src).convert('RGB'); W,H=im.size
    im.crop((int(c[0]*W),int(c[1]*H),int(c[2]*W),int(c[3]*H))).save(f'raw/cr_{n}.jpg',quality=94)
    r=subprocess.run(['python3',P,'prep',f'raw/cr_{n}.jpg','proj/public','tx_'+n,'--sepia',str(s)],capture_output=True,text=True)
    out[n]=json.loads(r.stdout.strip().splitlines()[-1]); print(n,out[n]['w'],out[n]['h'])
json.dump(out,open('pics.json','w'))
