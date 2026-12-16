import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd
jobs=[('storyofbiblefrom00fost_0',368,0,'F368'),('storyofbiblefrom00fost_0',370,0,'F370'),('diebibelinbilder00schn',292,-90,'S292'),('oldtestamentthre0002unse',216,0,'T216'),
('holylandsyriaidu1to2robe',179,0,'R179'),('holylandsyriaidu1to2robe',192,0,'R192'),('holylandsyriaidu1to2robe',195,0,'R195'),('holylandsyriaidu1to2robe',201,0,'R201'),('holylandsyriaidu1to2robe',198,0,'R198'),('holylandsyriaidu1to2robe',197,0,'R197')]
for it,l,rot,n in jobs:
    try:
        im=pd.img(it,l,2200)
        if rot: im=im.rotate(rot,expand=True)
        im.save(f'/root/w4/pics/{n}.jpg',quality=92); print(n,im.size,flush=True)
    except Exception as e: print(n,'ERR',e,flush=True)
