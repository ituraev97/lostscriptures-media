import subprocess,json
from PIL import Image
SEP={'t273':.5,'t284':.15,'t292':.15,'t301':.5,'t302':.5,'t313':.5,'t328':.15,'t314':.15,'u260':.5,'u162':.5,'u28':.15,'u240':.15,'s160':.65,'s162':.65,'s164':.65,'s170':.65,'s172':.65,'g46':.65,'g174':.65}
info={}
for n,sp in SEP.items():
    im=Image.open(f'raw2/cr_{n}.jpg'); info[n]=im.size
    r=subprocess.run(['python3','/home/claude/lostscriptures-media/pipeline/visuals/pd.py','prep',f'raw2/cr_{n}.jpg','proj/public',n,'--sepia',str(sp)],capture_output=True,text=True)
    if r.returncode: print(n,r.stderr[-200:])
json.dump(info,open('picinfo.json','w')); print(info)
