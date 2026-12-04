import json,re
w=json.load(open('words.json')); segs=json.load(open('/tmp/claude-0/-home-claude-lostscriptures-media/499b60e2-d9eb-5cc3-b963-8824a61d9a2c/scratchpad/w/segs.json'))
tok=[]; segof=[]
for si,s in enumerate(segs):
    for t in s[0].split(): tok.append(t); segof.append(si)
out=[];i=0
for tk,si in zip(tok,segof):
    n=len(re.sub(r"[^a-z' ]",' ',tk.lower().replace('-',' ').replace('twenty-three','twenty three')).split()) or 1
    out.append({"w":tk,"s":round(w[i][1],2),"e":round(w[i+n-1][2],2),"si":si}); i+=n
assert i==len(w),(i,len(w))
KW={'widow','veiled','trapped','right','tamar','judah','dies','wicked','onan','shelah','never','veil','prostitute','pledge','seal','cord','staff','gone','burnt','harlotry','message','whose','righteous','assyrian','neither','twins','perez','zerah','david','matthew','jesus','changed','slave','benjamin','follow','stories','bible'}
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
json.dump(phr,open('caps.json','w'))
# word starts per segment
ws=[[] for _ in segs]
for o,si in zip(out,segof): ws[si].append(round(o['s'],2))
json.dump(ws,open('wstart.json','w'))
print(len(phr),max(sum(len(x['w'])+1 for x in p) for p in phr))
