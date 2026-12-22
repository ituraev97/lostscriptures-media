import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd
for n,it,l in [('r195','holylandsyriaidu1to2robe',195),('r198','holylandsyriaidu1to2robe',198),('r201','holylandsyriaidu1to2robe',201),('r204','holylandsyriaidu1to2robe',204),('r192','holylandsyriaidu1to2robe',192),('r89','holylandsyriaidu3to4robe',89),('r101','holylandsyriaidu3to4robe',101),('r113','holylandsyriaidu3to4robe',113)]:
    im=pd.img(it,l,2400); im.save(n+'.jpg',quality=92); print(n,im.size)
