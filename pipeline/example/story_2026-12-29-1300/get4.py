import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd
for l in (252,258,282):
    im=pd.img('holylandsyriaidu1to2robe',l,2400); im.save(f'raw2/r{l}.jpg',quality=92); print(l,im.size)
