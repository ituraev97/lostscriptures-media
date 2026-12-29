import sys; sys.path.insert(0,'/root/lostscriptures-media/pipeline/visuals')
import pd
for l in (155,152,149):
    im=pd.img('holylandsyriaidu1to2robe',l,2400); im=im.rotate(-90,expand=True); im.save(f'raw2/r{l}.jpg',quality=90); print(l,im.size)
