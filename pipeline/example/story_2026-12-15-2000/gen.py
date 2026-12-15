import json,re
R='/root/lostscriptures-media/pipeline/example/story_2026-12-14-2000/'
old=open(R+'Story.tsx').read()
head=old[:old.index("const TIS")]
comp=old[old.index("const goldText"):old.index("const HITS")]
comp=comp.replace("Luke 10 · Martha and Mary","Luke 10 · The Good Samaritan")
pj={}
for l in open('picjson.txt'):
    k,j=l.strip().split(' ',1); pj[k]=json.loads(j)
cred={'t105':('T','“The Lawyer Standing Up and Tempting Jesus”'),'t113':('T','“The Healing of the Ten Lepers”'),'t70':('T','“The People Seek Christ to Make Him a King”'),'t36':('T','“The Healing of the Lame in the Temple”'),'t52':('T','“Woe Unto You, Scribes and Pharisees”'),'t35':('T','“Jesus Forbids the Carrying of Vessels Through the Temple”'),'d306':('D','“The Good Samaritan”'),'d310':('D','“Arrival of the Samaritan at the Inn”'),'r195':('R','Descent upon the Valley of the Jordan'),'r201':('R','Jericho'),'r192':('R','Encampment of the Pilgrims at Jericho'),'r204':('R','The Dead Sea, Looking Towards Moab')}
names={'t105':'TLAW','t113':'TLEP','t70':'TROAD','t36':'TTEMP','t52':'TWOE','t35':'TVESS','d306':'DSAM','d310':'DINN','r195':'RDESC','r201':'RJER','r192':'RPILG','r204':'RDEAD'}
B="const TIS = 'James Tissot, Life of Our Saviour (1899)' + pd;\nconst DOR = 'Gustave Doré (1866)' + pd;\nconst ROB = 'David Roberts, The Holy Land (1842–49)' + pd;\n"
B+="const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });\n"
for k,v in names.items():
    c,t=cred[k]; pref={'T':'TIS','D':'DOR','R':'ROB'}[c]
    B+=f"const {v} = mk('{k}', {pj[k]['w']}, {pj[k]['h']}, {pref} + ' · {t}');\n"
B+=open('part_b.txt').read()
open('proj/src/Story.tsx','w').write(head+B+comp+open('part_d.txt').read())
open('proj/src/Root.tsx','w').write(open('/root/lostscriptures-media/pipeline/example/story_2026-12-14-1300/Root.tsx').read())
