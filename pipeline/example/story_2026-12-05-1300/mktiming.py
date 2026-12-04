import json,re
segs=json.load(open('/tmp/claude-0/-home-claude-lostscriptures-media/499b60e2-d9eb-5cc3-b963-8824a61d9a2c/scratchpad/w/segs.json')); keep=json.load(open('keep.json')); full=json.load(open('/tmp/claude-0/-home-claude-lostscriptures-media/499b60e2-d9eb-5cc3-b963-8824a61d9a2c/scratchpad/w/segs_all.json')); st=json.load(open('segt.json')); ws=json.load(open('wstart.json'))
kout=[]
for i,s in enumerate(segs):
    nxt = st['starts'][i+1] if i+1<len(segs) else st['ends'][i]+2.0
    kout.append({'s':round(st['starts'][i],2),'e':round(st['ends'][i],2),'n':round(nxt,2),'txt':s[0],'ws':ws[i]})
out=[];ki=0
for oi,s in enumerate(full):
    if oi in keep: out.append(kout[keep.index(oi)])
    else:
        nk=kout[keep.index(min(k for k in keep if k>oi))]
        out.append({'s':nk['s'],'e':nk['s'],'n':nk['s'],'txt':s[0],'ws':[nk['s']]*len(s[0].split())})
json.dump(out,open('timing.json','w'))
open('proj/src/timing.ts','w').write('export const SEG:{s:number;e:number;n:number;txt:string;ws:number[]}[]='+json.dumps(out)+';\nexport const VO_END='+str(round(st['ends'][-1],2))+';\n')
print('end',st['ends'][-1])
