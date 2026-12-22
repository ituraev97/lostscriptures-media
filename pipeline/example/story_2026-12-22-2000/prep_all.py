import subprocess, json, sys
from PIL import Image
P='/home/claude/lostscriptures-media/pipeline/visuals/pd.py'
# name, source, crop(x0,y0,x1,y1) fractions, sepia
J=[('cain','ac_cain.jpg',(.14,0,1,.97),.7),('tubal','ac_tubal.jpg',(.3,0,1,.97),.7),('sold','ac_sold.jpg',(0,0,1,1),.55),('jprison','ac_jprison.jpg',(0,0,1,.97),.55),('pdream','ac_pdream.jpg',(0,0,1,1),.5),
('mill','ac_mill.jpg',(0,0,1,.93),.6),('ziklag','ac_ziklag.jpg',(0,0,1,1),.55),('moab','ac_moab.jpg',(0,0,1,1),.55),('sheba','ac_sheba.jpg',(0,0,1,1),.12),('samprison','ac_samprison.jpg',(0,0,1,1),.5),
('teach','ac_teach.jpg',(0,0,1,.97),.12),('peter','ac_peter.jpg',(0,0,1,.89),.5),('accuse','ac_accuse.jpg',(0,0,1,1),.5),('shore','ac_shore.jpg',(0,0,1,.9),.5),
('tribute','ac_tribute.jpg',(0,0,1,.93),.12),('widow','ac_widow.jpg',(0,0,1,.84),.5),('judas','ac_judas.jpg',(0,0,1,.88),.5),('preach','ac_preach.jpg',(0,0,1,.62),.5),
('sprod','sprod.jpg',(.05,.02,.95,.78),.65),('spub','spub.jpg',(.05,.02,.95,.78),.65),('sadult','sadult.jpg',(.05,.02,.95,.78),.65),('ssam','ssam.jpg',(.05,.02,.95,.78),.65)]
out={}
for n,src,c,s in J:
    im=Image.open(src).convert('RGB'); W,H=im.size
    im.crop((int(c[0]*W),int(c[1]*H),int(c[2]*W),int(c[3]*H))).save(f'cr_{n}.jpg',quality=94)
    r=subprocess.run(['python3',P,'prep',f'cr_{n}.jpg','../proj/public','tx_'+n,'--sepia',str(s)],capture_output=True,text=True)
    out[n]=json.loads(r.stdout.strip().splitlines()[-1]); print(n,out[n]['w'],out[n]['h'])
json.dump(out,open('../pics.json','w'))
