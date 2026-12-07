import json,re
w=json.load(open('words.json')); segs=json.load(open('/tmp/rach/w/segs.json'))
tok=[]; segof=[]
for si,s in enumerate(segs):
    for t in s[0].split(): tok.append(t); segof.append(si)
out=[];i=0
for tk,si in zip(tok,segof):
    n=len(re.sub(r"[^a-z' ]",' ',tk.lower().replace('-',' ').replace('twenty-three','twenty three')).split()) or 1
    out.append({"w":tk,"s":round(w[i][1],2),"e":round(w[i+n-1][2],2),"si":si}); i+=n
assert i==len(w),(i,len(w))
KW={'stole','gods','saddle','sat','thief','die','rachel','laban','jacob','terafim','idols','dream','unclean','nothing','nuzi','scholars','irony','veiled','curse','killed','dies','childbirth','bethlehem','oak','rashi','rabbah','genesis','follow','stories','bible','hear','live','money','devoured','rise','custom','women','tricks','explodes','stones','buries','seven','twenty','wages','home','stolen'}
phr=[];cur=[]
for k,o in enumerate(out):
    b=o["w"].strip('.,?!:;\'"').lower(); o["k"]=1 if b in KW else 0
    o['w']={'terafim':'teraphim','terafim.':'teraphim.'}.get(o['w'],o['w'])
    cur.append(o)
    nxt=out[k+1]["s"] if k+1<len(out) else 999; nw=out[k+1]['w'] if k+1<len(out) else ''
    if re.search(r'[.?,!:;]$',o["w"]) or len(cur)>=4 or nxt-o["e"]>0.35 or (k+1<len(out) and sum(len(x['w'])+1 for x in cur)+len(nw)>21):
        phr.append(cur);cur=[]
if cur: phr.append(cur)
for p in phr:
    for o in p: o.pop('si',None)
json.dump(phr,open('caps.json','w'))
# word starts per segment
ws=[[] for _ in segs]
for o,si in zip(out,segof): ws[si].append(round(o['s'],2))
json.dump(ws,open('wstart.json','w'))
print(len(phr),max(sum(len(x['w'])+1 for x in p) for p in phr))
