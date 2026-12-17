import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd
jobs=[('lifeofoursaviour02tiss_0',59,0,'T59'),('lifeofoursaviour02tiss_0',129,0,'T129'),('lifeofoursaviour02tiss_0',75,0,'T75'),('lifeofoursaviour02tiss_0',109,0,'T109'),('lifeofoursaviour03tiss_0',32,0,'T32'),('lifeofoursaviour03tiss_0',55,0,'T55'),('lifeofoursaviour03tiss_0',56,0,'T56'),('lifeofoursaviour03tiss_0',67,0,'T67'),('storyofbiblefrom00fost_0',82,0,'F82'),
('holylandsyriaidu1to2robe',66,0,'R66'),('holylandsyriaidu1to2robe',102,0,'R102'),('holylandsyriaidu1to2robe',132,0,'R132'),('holylandsyriaidu1to2robe',133,0,'R133'),('holylandsyriaidu1to2robe',65,0,'R65'),('holylandsyriaidu1to2robe',131,0,'R131')]
for it,l,rot,n in jobs:
    try:
        im=pd.img(it,l,2200)
        if rot: im=im.rotate(rot,expand=True)
        im.save(f'/root/w5/pics/{n}.jpg',quality=92); print(n,im.size,flush=True)
    except Exception as e: print(n,'ERR',e,flush=True)
