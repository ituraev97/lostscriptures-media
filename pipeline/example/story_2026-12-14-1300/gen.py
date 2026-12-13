import json,re
R='/root/lostscriptures-media/pipeline/example/story_2026-12-13-2000/'
old=open(R+'Story.tsx').read()
A=old[:old.index("const TIS")]
Cpart=old[old.index("const goldText"):old.index("const HITS")]
Cpart=Cpart.replace("fontFamily: CIN, fontWeight: 700, fontSize: size, lineHeight: 1.08","fontFamily: CIN, fontWeight: 700, fontSize: Math.min(size, Math.floor(840 / (Math.max(...lines.map(l => l.length)) * .74))), lineHeight: 1.08")
Cpart=Cpart.replace("Luke 16 · the rich man and Lazarus","Joshua 7 · Achan at Jericho and Ai")
pj={}
for l in open('picjson.txt'):
    k,j=l.strip().split(' ',1); pj[k]=json.loads(j)
for k,(w,h) in {'r192':(1983,1442),'r195':(2412,1604),'r198':(1983,1371),'r201':(2396,1645),'r204':(1983,1391)}.items(): pj[k]['w']=w;pj[k]['h']=h
cred={'t322':('T','“Joshua in the Sanctuary”'),'t323':('T','“The Harlot of Jericho and the Two Spies”'),'t326':('T','“The Ark Passes over the Jordan”'),'t328':('T','“The Seven Trumpets of Jericho”'),'t329':('T','“Joshua and the Angel before Jericho”'),'t331':('T','“The Taking of Jericho”'),'t332':('T','“Achan and Joshua”'),'t334':('T','“Achan and His Family Stoned to Death”'),'t335':('T','“Ai Is Taken by Joshua”'),'t338':('T','“Joshua Gives the Signal for the Attack”'),'d94':('D','“The War Against Gibeon”'),'r192':('R','Encampment of the Pilgrims at Jericho'),'r195':('R','Descent to the Valley of the Jordan'),'r198':('R','The Immersion of the Pilgrims in the Jordan'),'r201':('R','Jericho'),'r204':('R','The Dead Sea, looking towards Moab')}
names={'t322':'TSANC','t323':'TSPY','t326':'TARK','t328':'TTRUMP','t329':'TANG','t331':'TTAKE','t332':'TACH','t334':'TSTONE','t335':'TAI','t338':'TSIG','d94':'DGIB','r192':'RENC','r195':'RDESC','r198':'RIMM','r201':'RJER','r204':'RDEAD'}
B="const TIS = 'James Tissot, Old Testament (1904)' + pd;\nconst DOR = 'Gustave Doré, Bible Gallery' + pd;\nconst ROB = 'David Roberts, The Holy Land (1842–49)' + pd;\n"
B+="const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });\n"
for k,v in names.items():
    c,t=cred[k]; pref={'T':'TIS','D':'DOR','R':'ROB'}[c]
    B+=f"const {v} = mk('{k}', {pj[k]['w']}, {pj[k]['h']}, {pref} + ' · {t}');\n"
B+=open('part_b.txt').read()
D=open('part_d.txt').read()
open('proj/src/Story.tsx','w').write(A+B+Cpart+D)
open('proj/src/Root.tsx','w').write(open(R+'Root.tsx').read())
