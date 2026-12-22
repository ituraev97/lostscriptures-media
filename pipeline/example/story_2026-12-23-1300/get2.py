import sys; sys.path.insert(0,'/home/claude/lostscriptures-media/pipeline/visuals')
import pd, os
L=[('tnebo','oldtestamentthre0001unse',311),('tdeath','oldtestamentthre0001unse',321),('tserp','oldtestamentthre0001unse',304),('tsinai','oldtestamentthre0001unse',272),('tbattle','oldtestamentthre0001unse',268),('tjosh','oldtestamentthre0001unse',314),('ttab','oldtestamentthre0001unse',313),
('d188','bnf-bpt6k1044316d',188),('d218','bnf-bpt6k1044316d',218),('d236','bnf-bpt6k1044316d',236),('d206','bnf-bpt6k1044316d',206),('d212','bnf-bpt6k1044316d',212)]
for n,it,l in L:
    f=f'{n}.jpg'
    if os.path.exists(f): continue
    im=pd.img(it,l,2400); im.save(f,quality=92); print(n,im.size)
