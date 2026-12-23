import subprocess, json, sys
from PIL import Image
P='/home/claude/lostscriptures-media/pipeline/visuals/pd.py'
A='raw/ac_'
J=[('d_carry',A+'d_carry.jpg',(0,0,1,1),.65),('d_cruc',A+'d_cruc.jpg',(0,0,1,1),.65),('d_death',A+'d_death.jpg',(0,0,1,1),.55),('d_down',A+'d_down.jpg',(0,0,1,1),.65),('d_entomb',A+'d_entomb.jpg',(0,0,1,1),.65),('d_kiss',A+'d_kiss.jpg',(0,0,1,1),.65),('d_scourge',A+'d_scourge.jpg',(0,0,1,1),.65),('d_supper',A+'d_supper.jpg',(0,0,1,1),.65),
('t_afar',A+'t_afar.jpg',(0,0,1,.93),.12),('t_alone',A+'t_alone.jpg',(.0,.07,1,.97),.12),('t_anoint',A+'t_anoint.jpg',(0,0,1,.92),.5),('t_appears',A+'t_appears.jpg',(0,0,1,.98),.12),('t_descent',A+'t_descent.jpg',(0,0,1,.98),.12),('t_feet',A+'t_feet.jpg',(0,0,1,.98),.5),('t_intomb',A+'t_intomb.jpg',(0,0,1,.98),.3),('t_repent',A+'t_repent.jpg',(0,0,.57,.98),.12),('t_res',A+'t_res.jpg',(0,0,1,.98),.12),('t_run',A+'t_run.jpg',(0,0,1,.94),.12),('t_tomb',A+'t_tomb.jpg',(0,.03,.93,.96),.12),('t_watch',A+'t_watch.jpg',(0,0,1,.98),.3),('t_women',A+'t_women.jpg',(0,0,1,.78),.5),
('s_martha','raw/s_martha.jpg',(.05,.02,.95,.78),.65),('s_bethany','raw/s_bethany.jpg',(.05,.02,.95,.78),.65),('s_cross','raw/s_cross.jpg',(.05,.02,.95,.78),.65),('s_burial','raw/s_burial.jpg',(.05,.02,.95,.78),.65),('s_res','raw/s_res.jpg',(.05,.02,.95,.78),.65),('s_women','raw/s_women.jpg',(.05,.02,.95,.78),.65),('s_seek','raw/s_seek.jpg',(.05,.02,.95,.78),.65),('s_appear','raw/s_appear.jpg',(.05,.02,.95,.78),.65),
('r2','raw/ac_r2.jpg',(0,0,1,.93),.35),('r3','raw/ac_r3.jpg',(0,0,1,.93),.35)]
out={}
for n,src,c,s in J:
    im=Image.open(src).convert('RGB'); W,H=im.size
    im.crop((int(c[0]*W),int(c[1]*H),int(c[2]*W),int(c[3]*H))).save(f'raw/cr_{n}.jpg',quality=94)
    r=subprocess.run(['python3',P,'prep',f'raw/cr_{n}.jpg','proj/public','tx_'+n,'--sepia',str(s)],capture_output=True,text=True)
    out[n]=json.loads(r.stdout.strip().splitlines()[-1]); print(n,out[n]['w'],out[n]['h'])
json.dump(out,open('pics.json','w'))
