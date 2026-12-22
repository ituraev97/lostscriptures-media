import subprocess, json
from PIL import Image
P='/home/claude/lostscriptures-media/pipeline/visuals/pd.py'
J=[('tnebo','ac_tnebo.jpg',(0,0,.7,.975),.15),('tdeath','ac_tdeath.jpg',(0,0,1,.9),.12),('tserp','ac_tserp.jpg',(0,0,1,.93),.12),('tsinai','ac_tsinai.jpg',(0,0,1,.92),.6),
('tbattle','ac_tbattle.jpg',(0,0,1,.97),.12),('tjosh','ac_tjosh.jpg',(0,0,1,.87),.12),('ttab','ac_ttab.jpg',(0,0,1,.97),.6),
('d188','ac_d188.jpg',(0,0,1,.94),.65),('d236','ac_d236.jpg',(0,0,1,.96),.65),('d224','ac_dore224r.jpg',(0,0,1,.97),.65),('d230','ac_dore230r.jpg',(0,0,1,.97),.65),
('s174','ac_s174.jpg',(0,0,1,.92),.65),('s180','ac_s180.jpg',(0,0,1,.95),.65),('s182','ac_s182.jpg',(0,0,1,.95),.65),('s186','ac_s186.jpg',(0,0,1,.95),.65),
('r195','ac_r195.jpg',(0,0,1,1),.3),('r198','ac_r198.jpg',(0,0,1,1),.3),('r201','ac_r201.jpg',(0,0,1,1),.3),('r204','ac_r204.jpg',(0,0,1,1),.3),('r192','ac_r192.jpg',(0,0,1,1),.3),
('r89','ac_r89.jpg',(0,.07,1,.93),.3),('r101','ac_r101.jpg',(0,0,1,.93),.3),('r113','ac_r113.jpg',(0,.1,1,.93),.3)]
out={}
for n,src,c,s in J:
    im=Image.open(src).convert('RGB'); W,H=im.size
    im.crop((int(c[0]*W),int(c[1]*H),int(c[2]*W),int(c[3]*H))).save(f'cr_{n}.jpg',quality=94)
    r=subprocess.run(['python3',P,'prep',f'cr_{n}.jpg','../proj/public','tx_'+n,'--sepia',str(s)],capture_output=True,text=True)
    out[n]=json.loads(r.stdout.strip().splitlines()[-1]); print(n,out[n]['w'],out[n]['h'])
json.dump(out,open('../pics.json','w'))
