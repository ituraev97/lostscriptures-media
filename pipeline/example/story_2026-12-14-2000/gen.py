import json
R='/home/claude/lostscriptures-media/pipeline/example/story_2026-12-14-1300/'
old=open(R+'Story.tsx').read()
head=old[:old.index("const TIS")]
comp=old[old.index("const goldText"):old.index("const HITS")]
comp=comp.replace("Joshua 7 · Achan at Jericho and Ai","Luke 10 · Martha and Mary")
pj={}
for l in open('/root/w/art/picjson.txt'):
    k,j=l.strip().split(' ',1); pj[k]=json.loads(j)
cred={'t114':('T','“Jesus at Bethany”'),'t115':('T','“Martha”'),'t117':('T','“Mary Magdalene at the Feet of Jesus”'),'t96':('T','“The Holy Women”'),'t146':('T','“Jesus Wept”'),'t148':('T','“Resurrection of Lazarus”'),'t17':('T','“The Two Women at the Mill”'),'t18':('T','“When Ye Come into a House, Salute It”'),'d334':('D','“The Raising of Lazarus”'),'r65':('R','Jerusalem, from the Road Leading to Bethany')}
names={'t114':'TBETH','t115':'TMART','t117':'TMARY','t96':'THOLY','t146':'TWEPT','t148':'TLAZ','t17':'TMILL','t18':'TDOOR','d334':'DLAZ','r65':'RJER'}
B="const TIS = 'James Tissot, Life of Our Saviour (1899)' + pd;\nconst DOR = 'Gustave Doré (1866)' + pd;\nconst ROB = 'David Roberts, The Holy Land (1842–49)' + pd;\n"
B+="const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });\n"
for k,v in names.items():
    c,t=cred[k]; pref={'T':'TIS','D':'DOR','R':'ROB'}[c]
    B+=f"const {v} = mk('{k}', {pj[k]['w']}, {pj[k]['h']}, {pref} + ' · {t}');\n"
B+=open('part_b.txt').read()
open('proj/src/Story.tsx','w').write(head+B+comp+open('part_d.txt').read())
open('proj/src/Root.tsx','w').write(open(R+'Root.tsx').read())
