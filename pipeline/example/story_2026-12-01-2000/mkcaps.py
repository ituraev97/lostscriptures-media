import json,re
w=json.load(open('words.json')); segs=json.load(open('/tmp/w4/segs.json'))
tok=[]; segof=[]
for si,s in enumerate(segs):
    for t in s[0].split(): tok.append(t); segof.append(si)
out=[];i=0
for tk,si in zip(tok,segof):
    n=len(re.sub(r"[^a-z' ]",' ',tk.lower().replace('-',' ').replace('twenty-one','twenty one').replace('fifty-three','fifty three')).split()) or 1
    out.append({"w":tk,"s":round(w[i][1],2),"e":round(w[i+n-1][2],2),"si":si}); i+=n
assert i==len(w),(i,len(w))
KW={'peter','denied','three','times','questions','fish','hundred','fire','charcoal','anthrakia','twice','courtyard','denied','breakfast','lovest','agapao','phileo','love','friend','lambs','sheep','feed','tend','grieved','knowest','denials','confessions','young','old','gird','carry','follow','crucified','tertullian','eusebius','origen','rome','downwards','failed','failure','jesus','twenty','','john','doubted','prison','baptized','machaerus','josephus','herod','fortress','dungeon','isaiah','qumran','scroll','messiah','blind','lame','lepers','deaf','dead','raised','sight','walk','cleansed','blessed','offended','reed','prophet','greater','greatest','elijah','beheaded','doubt','axe','fire','healing','another','come','wilderness','five','thousand','boy','lunch','walked','away','why','john','six','passover','crown','king','capernaum','signs','bread','life','full','moses','manna','wilderness','sign','died','living','heaven','flesh','erupts','blood','shocking','law','forbids','gnaw','chew','faith','supper','debate','unbearable','synagogue','ruins','hard','saying','twelve','peter','lord','eternal','nowhere','devil','judas','betray','miracle','meaning','back','followers','disciples','follow','stories','bible','never'}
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
