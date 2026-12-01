from PIL import Image
import subprocess
exec(open('crops.py').read().split("import sys")[0])
P='python3 /home/claude/lostscriptures-media/pipeline/visuals/pd.py'
spec={
 'follow':('t3_119',(.12,.38,.49,.81),.2),'deny2':('t3_125',(.11,.115,.94,.47),.15),'annas':('t3_125',(.29,.57,.74,.84),.15),
 'turned':('t3_129',(.52,.135,.92,.485),.2),'cock':('t3_133',(.32,.27,.70,.665),.2),
 'walksea':('t2_77',(.30,.31,.70,.86),.2),'shore':('t2_78',(.08,.12,.91,.585),.2),'charge':('t2_90',(.08,.12,.92,.53),.15),
 'ship':('t1_144',(.07,.09,.93,.60),.15),'gennes':('t1_108',(.19,.36,.77,.585),.2),
 'cruc':('d366',None,.65),'angel':('d378',None,.65),'emmaus':('d382',None,.65),'prison':('d398',None,.65),
 'tiber':('r152',(.19,.15,.89,.84),.35),'sea':('r155',(.09,.065,.92,.88),.35),'hermon':('r161',(.10,.08,.92,.85),.35),
}
for n,(p,c,s) in spec.items():
    src=f'pg/{p}.jpg'
    if p[0]=='r':
        Image.open(src).rotate(-90,expand=True).save(f'pg/{p}_rot.jpg',quality=92); src=f'pg/{p}_rot.jpg'
    if c is None and p[0]!='r':
        b=bbox(src,thr=150 if p[0]=='d' else 225); Image.open(src).crop(b).save(f'pg/{n}_c.jpg',quality=92)
    elif c is not None: frac(src,*c,f'pg/{n}_c.jpg')
    r=subprocess.run(f'{P} prep pg/{n}_c.jpg proj/public {n} --sepia {s}',shell=True,capture_output=True,text=True)
    print(n,Image.open(f'pg/{n}_c.jpg').size,r.stderr[-80:])
