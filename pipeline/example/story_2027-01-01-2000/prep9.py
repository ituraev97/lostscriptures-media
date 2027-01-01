import subprocess,json
SEP={'g':.65,'r':.35,'t':.15,'u':.15}
names="t105 t106 t24 t59 t60 t68 t87 t88 t91 t92 t96 u143 u144 u120 g258 g266 g342 g346 g350 g386 g382 g378 g290 g294 g278 r65 r77 r192".split()
info={}
from PIL import Image
for n in names:
    im=Image.open(f'raw2/cr_{n}.jpg'); info[n]=im.size
    sep=SEP[n[0]]
    if n in ('u120',): sep=.5
    r=subprocess.run(['python3','/home/claude/lostscriptures-media/pipeline/visuals/pd.py','prep',f'raw2/cr_{n}.jpg','proj/public',n,'--sepia',str(sep)],capture_output=True,text=True)
    if r.returncode: print(n,r.stderr[-200:])
json.dump(info,open('picinfo.json','w')); print(info)
