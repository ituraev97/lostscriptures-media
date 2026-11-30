from PIL import Image
import numpy as np, subprocess, sys
exec(open('crops.py').read().split("import sys")[0])
P='python3 /root/lostscriptures-media/pipeline/visuals/pd.py'
spec={
 'voice':('t1_87',(.30,.19,.68,.80),.2),
 'sees':('t1_94',(.03,.07,.97,.46),.2),
 'pharis':('t1_93',(.08,.07,.97,.46),.2),
 'bapt':('t1_96',(.18,.11,.78,.86),.15),
 'nain':('t2_41',(.06,.05,.94,.50),.12),
 'dumb':('t2_61',(.29,.33,.67,.73),.2),
 'dance':('t2_65',(.21,.22,.89,.86),.2),
 'blind2':('t2_58',(.31,.22,.75,.74),.2),
 'lepers':('t2_112',(.26,.49,.82,.77),.2),
 'lame':('t1_148',(.06,.10,.95,.60),.15),
 'sick':('d262',None,.65),'jairus':('d302',None,.65),'laz':('d334',None,.65),
 'jordan':('r195',None,.35),'jericho':('r201',None,.35),'dead':('r204',None,.35),'engedi':('r213',None,.35),'saba':('r207',None,.35),'immers':('r198',None,.35),'pilg':('r192',None,.35),
}
for n,(p,c,s) in spec.items():
    src=f'pg/{p}.jpg'
    if c is None:
        b=bbox(src,thr=150 if p[0]=='d' else 225)
        Image.open(src).crop(b).save(f'pg/{n}_c.jpg',quality=92)
    else: frac(src,*c,f'pg/{n}_c.jpg')
    r=subprocess.run(f'{P} prep pg/{n}_c.jpg proj/public {n} --sepia {s}',shell=True,capture_output=True,text=True)
    print(n,Image.open(f'pg/{n}_c.jpg').size,r.stdout.strip()[-110:],r.stderr[-80:])
