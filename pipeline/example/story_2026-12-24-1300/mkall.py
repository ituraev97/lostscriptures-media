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
KW={'with','against','not','us','me','opposites','beelzebub','strong','forbid','forbade','forbidden','luke','mark','numbers','acts','eldad','medad','joshua','moses','prophets','millstone','cup','water','jerusalem','cicero','caesar','pompey','pronouns','loyalty','group','paul','mcknight','sworn','enemies','sympathizers','sceva','skeeva','stumble','reward','follow','stories','bible','never','hear','greatest','disciples','satanic','face','sea','rule','fences','evil','sons','ian','scot','jesus','eleven','nine','twelve','fifty','forty','six'}
phr=[];cur=[]
for k,o in enumerate(out):
    b=o["w"].strip('.,?!:;\'"').lower(); o["k"]=1 if b in KW else 0
    DISP={'skeeva':'Sceva'}
    if b in DISP: o['w']=o['w'].lower().replace(b,DISP[b]) if False else re.sub(b,DISP[b],o['w'],flags=re.I)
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
    print(si,st,round(marks[si][0]/1.15,2),e)
json.dump(TM,open('timing.json','w'))
open('src/timing.ts','w').write('export const SEG:{s:number;e:number;n:number;txt:string;ws:number[]}[]='+json.dumps(TM)+';\nexport const VO_END='+str(round(last[-1],2))+';\n')
print(len(phr),max(sum(len(x['w'])+1 for x in p) for p in phr))
