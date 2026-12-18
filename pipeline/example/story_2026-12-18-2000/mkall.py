import json,re
w=json.load(open('words.json')); segs=json.load(open('segs.json')); marks=json.load(open('marks_raw.json'))
tok=[];segof=[]
for si,s in enumerate(segs):
    for t in s[0].split(): tok.append(t); segof.append(si)
out=[];i=0
for tk,si in zip(tok,segof):
    n=len(re.sub(r"[^a-z' ]",' ',tk.lower().replace('-',' ')).split()) or 1
    out.append({"w":tk,"s":round(w[i][1],2),"e":round(w[i+n-1][2],2),"si":si}); i+=n
assert i==len(w)
KW={'withered','hand','anger','synagogue','sabbath','accuse','lawful','kill','peace','grieved','mishnah','danger','doubt','emergency','sundown','heal','words','restored','sheep','pit','madness','destroy','herodians','plot','hand.','galilee','john','rome','chapter','three','right','shabbat','broken','bone','forbidden','herod','killed','wife','sons','baby','king','jews','matthew','star','wise','troubled','jerusalem','secret','worship','josephus','mariamne','executed','alexander','aristobulus','strangled','orders','pig','son','joke','roman','gold','frankincense','myrrh','dream','mocked','wroth','bethlehem','kill','child','egypt','soldiers','jeremiah','rachel','weeping','comforted','problem','historians','handful','village','jericho','agony','mourn','salome','free','dead','angel','follow','never','hear','bible','stories','died','mentions','scholars','seven'}
phr=[];cur=[]
for k,o in enumerate(out):
    b=o["w"].strip('.,?!:;\'"').lower(); o["k"]=1 if b in KW else 0
    cur.append(o)
    nxt=out[k+1]["s"] if k+1<len(out) else 999; nw=out[k+1]['w'] if k+1<len(out) else ''
    if re.search(r'[.?,!:;]$',o["w"]) or len(cur)>=4 or nxt-o["e"]>0.35 or (k+1<len(out) and sum(len(x['w'])+1 for x in cur)+len(nw)>21):
        phr.append(cur);cur=[]
if cur: phr.append(cur)
for p in phr:
    for o in p: o.pop('si',None)
open('src/caps.ts','w').write('export const CAPS:{w:string;s:number;e:number;k:number}[][]='+json.dumps(phr)+';\n')
ws=[[] for _ in segs]; first=[None]*len(segs); last=[0]*len(segs)
for o,si in zip(out,segof):
    ws[si].append(round(o['s'],2)); last[si]=o['e']
TM=[]
for si,s in enumerate(segs):
    st=ws[si][0]; e=last[si]
    nxt=ws[si+1][0] if si+1<len(segs) else e+2.0
    TM.append({'s':st,'e':round(e,2),'n':round(nxt,2),'txt':s[0],'ws':ws[si]})
    print(si,st,round(marks[si][0]/1.12,2),e)
json.dump(TM,open('timing.json','w'))
open('src/timing.ts','w').write('export const SEG:{s:number;e:number;n:number;txt:string;ws:number[]}[]='+json.dumps(TM)+';\nexport const VO_END='+str(round(last[-1],2))+';\n')
print(len(phr),max(sum(len(x['w'])+1 for x in p) for p in phr))
