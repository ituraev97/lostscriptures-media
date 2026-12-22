import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd, os
L=[('cain','oldtestamentthre0001unse',34),('tubal','oldtestamentthre0001unse',37),('sold','oldtestamentthre0001unse',146),('jprison','oldtestamentthre0001unse',152),('pdream','oldtestamentthre0001unse',154),
('mill','oldtestamentthre0002unse',65),('ziklag','oldtestamentthre0002unse',152),('moab','oldtestamentthre0002unse',166),('sheba','oldtestamentthre0002unse',198),('samprison','oldtestamentthre0002unse',64),
('teach','lifeofoursaviour02tiss_0',11),('peter','lifeofoursaviour02tiss_0',90),('accuse','lifeofoursaviour02tiss_0',91),('publican','lifeofoursaviour02tiss_0',142),('shore','lifeofoursaviour02tiss_0',78),
('tribute','lifeofoursaviour03tiss_0',48),('widow','lifeofoursaviour03tiss_0',56),('judas','lifeofoursaviour03tiss_0',67),('judasret','lifeofoursaviour03tiss_0',138),('preach','lifeofoursaviour03tiss_0',55),
('rob1','holylandsyriaidu1to2robe',67),('rob2','holylandsyriaidu1to2robe',71),('rob3','holylandsyriaidu1to2robe',77),
('sprod','diebibelinbilder00schn',448),('spub','diebibelinbilder00schn',452),('sadult','diebibelinbilder00schn',454),('ssam','diebibelinbilder00schn',446)]
for n,it,l in L:
    f=f'raw/{n}.jpg'
    if os.path.exists(f): continue
    im=pd.img(it,l,2400)
    if n.startswith('s') and it.startswith('diebibel'): im=im.rotate(-90,expand=True)
    im.save(f,quality=92); print(n,im.size)
