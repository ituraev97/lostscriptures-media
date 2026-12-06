import json,re
w=json.load(open('words.json')); segs=json.load(open('/tmp/hagar/w/segs.json'))
tok=[]; segof=[]
for si,s in enumerate(segs):
    for t in s[0].split(): tok.append(t); segof.append(si)
out=[];i=0
for tk,si in zip(tok,segof):
    n=len(re.sub(r"[^a-z' ]",' ',tk.lower().replace('-',' ').replace('twenty-three','twenty three')).split()) or 1
    out.append({"w":tk,"s":round(w[i][1],2),"e":round(w[i+n-1][2],2),"si":si}); i+=n
assert i==len(w),(i,len(w))
KW={'bread','water','skin','desert','abraham','ishmael','hagar','sarai','abram','slave','child','custom','harsh','runs','angel','suffering','god','name','roy','sees','isaac','mocking','cast','inheritance','grievous','nation','dawn','sixteen','wilderness','beersheba','death','hears','voice','lad','well','eyes','drinks','only','woman','bible','follow','stories','noozy','hammurabi\'s','conceives','father','son'}
phr=[];cur=[]
for k,o in enumerate(out):
    b=o["w"].strip('.,?!:;\'"').lower(); o["k"]=1 if b in KW else 0
    o['w']={'Roy.':'Roi.','Roy,':'Roi,','Noozy':'Nuzi'}.get(o['w'],o['w'])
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
