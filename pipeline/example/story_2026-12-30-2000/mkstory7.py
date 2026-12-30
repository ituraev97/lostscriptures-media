import json,re
old=open('Story_old.tsx').read(); info=json.load(open('picinfo.json'))
def idx(a,start=0): return old.index(a,start)
head=old[:idx("const SCH =")]
cons="""const SCH = 'Julius Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const GAL = 'Gustave Doré, Bible Gallery (c. 1880)' + pd;
const TIL = 'James Tissot, Life of Our Saviour (1899)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const M1 = 'From the Manger to the Cross (1912)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
"""
cr={'t150':('TIL','“The Prodigal Son” (Luke 15)'),
't153':('TIL','“The Return of the Prodigal Son” (Luke 15)'),
't152':('TIL','“The Tribunal” (stand-in plate: two robed elders)'),
't140':('TIL','“The Pharisee and the Publican” (Luke 18, stand-in plate: a Pharisee)'),
't156':('TIL','“The Evil Counsel of Caiaphas” (stand-in plate: Pharisees on the steps)'),
't160':('TIL','“Zacchaeus in the Sycamore Tree” (Luke 19, stand-in plate: tax collectors and a crowd)'),
't81':('TIL','“Christ reproving the Pharisees” (Luke 11, a dinner in a Pharisee’s house)'),
't82':('TIL','“The Pharisees and Sadducees come to tempt Jesus” (stand-in plate: men in a debate)'),
'g314':('GAL','“The Return of the Prodigal Son” (Luke 15)'),
'g318':('GAL','“Lazarus and the Rich Man” (Luke 16, stand-in plate: a house with servants at the gate)'),
'g322':('GAL','“The Pharisee and the Publican” (Luke 18, stand-in plate: a man outside a lit doorway)'),
'g310':('GAL','“Arrival of the Samaritan at the Inn” (Luke 10, stand-in plate: arrival at a door)'),
's448':('SCH','“Gleichnis vom verlornen Sohn” (Luke 15)'),
's452':('SCH','“Gleichnis von dem Pharisäer und dem Zöllner” (Luke 18, stand-in plate: a Pharisee)'),
's450':('SCH','“Gleichnis von dem reichen Mann und dem armen Lazarus” (Luke 16, stand-in plate: a rich man’s house)'),
's454':('SCH','“Die Ehebrecherin vor Christo” (John 8, stand-in plate: Pharisees accusing)'),
's444':('SCH','“Jesus in dem Hause der Martha” (Luke 10, stand-in plate: Jesus in a house)'),
's460':('SCH','“Maria von Bethanien salbt Jesus” (stand-in plate: a supper)'),
'r65':('ROB','“Jerusalem from the road leading to Bethany”'),
'r77':('ROB','“Jerusalem from the South”'),
'r192':('ROB','“Encampment of the pilgrims at Jericho”'),
'r113':('ROB','a Holy Land landscape (stand-in plate: a field)'),
'r152':('ROB','Tiberias on the Sea of Galilee'),
'r155':('ROB','“Sea of Tiberias, looking towards Bashan”'),
'r161':('ROB','“The Lake of Tiberias, looking towards Hermon”')}
for n,(s,c) in cr.items():
    w,h=info[n]; cons+=f"const {n.upper()} = mk('{n}', {w}, {h}, {s} + ' · {c}');\n"
i=idx("const A = (i: number"); j=idx("const mc = ")
helpers=old[i:j]
clips="""const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, cr, at, mx);
const F1 = (at: number, mx = 3) => mc('f1.mp4', 728, M1 + ' · film still, stand-in: a crowd pressing in', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 728, M1 + ' · film still, stand-in: a feast', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 720, M1 + ' · film still, stand-in: a caravan crossing the desert', at, mx), F4 = (at: number, mx = 3) => mc('f4.mp4', 720, M1 + ' · film still, stand-in: travellers on a road', at, mx), F5 = (at: number, mx = 3) => mc('f5.mp4', 724, M1 + ' · film still, stand-in: men in debate', at, mx), F6 = (at: number, mx = 3) => mc('f6.mp4', 724, M1 + ' · film still, stand-in: guests at a table', at, mx), F7 = (at: number, mx = 3) => mc('f7.mp4', 724, M1 + ' · film still, stand-in: a crowd on a hillside', at, mx);
"""
shots="""L(0, [ft(T150, [.5, .3, 1.0], [.5, .62, 1.4], 2.0), ft(S448, [.3, .5, 1.0], [.7, .5, 1.6], 1.9), ft(G314, [.5, .3, 1.0], [.5, .6, 1.2])]);
L(1, [F5(0, 2.2), ft(S454, [.7, .4, 1.1], [.3, .4, 1.6], 2.2), ft(T156, [.5, .8, 1.0], [.5, .3, 1.4])]);
L(2, [ft(T150, [.5, .2, 1.6], [.5, .5, 1.9], 2.0), ft(S444, [.5, .5, 1.1], [.3, .5, 1.6], 2.0), ft(R65, [.8, .5, 1.0], [.3, .5, 1.4])]);
L(3, [ft(T152, [.3, .3, 1.2], [.7, .35, 1.5], 2.0), ft(R192, [.3, .5, 1.0], [.7, .55, 1.5], 1.9), ft(T82, [.7, .5, 1.1], [.3, .5, 1.5])]);
L(4, [F3(0, 2.2), ft(R113, [.2, .5, 1.0], [.8, .5, 1.4], 2.2), ft(T150, [.5, .85, 1.8], [.5, .9, 2.0])]);
L(5, [F4(0, 2.4), ft(G314, [.5, .5, 1.0], [.4, .6, 1.5], 2.8), ft(T153, [.5, .5, 1.0], [.6, .6, 1.6])]);
L(6, [ft(S448, [.4, .4, 1.2], [.5, .5, 1.8], 2.4), F6(0, 2.4), ft(G314, [.6, .4, 1.7], [.5, .6, 1.7])]);
L(7, [ft(R113, [.2, .5, 1.0], [.8, .5, 1.4], 2.7), F2(0, 2.7), ft(T152, [.7, .3, 1.2], [.4, .4, 1.5])]);
L(8, [ft(T81, [.3, .5, 1.0], [.7, .5, 1.5], 2.4), ft(G310, [.5, .5, 1.0], [.5, .4, 1.6])]);
L(9, [ft(G322, [.5, .5, 1.0], [.4, .5, 1.5], 2.0), ft(S450, [.5, .5, 1.0], [.6, .5, 1.6], 2.0), F7(0, 2.0)]);
L(10, [ft(T152, [.7, .3, 1.3], [.3, .3, 1.6], 2.0), ft(S452, [.7, .5, 1.0], [.3, .5, 1.6], 2.0), ft(T140, [.5, .3, 1.0], [.5, .6, 1.5])]);
L(11, [ft(S448, [.5, .5, 1.0], [.3, .5, 1.8], 2.5), ft(G314, [.4, .3, 1.4], [.5, .5, 1.8], 2.5), ft(T153, [.5, .6, 1.3], [.5, .4, 1.8])]);
L(12, [ft(G322, [.5, .5, 1.0], [.5, .4, 1.8], 2.2), ft(T152, [.5, .4, 1.0], [.5, .4, 1.4])]);
L(13, [ft(T82, [.5, .4, 1.0], [.6, .5, 1.5], 2.3), ft(S454, [.6, .4, 1.1], [.4, .4, 1.6], 2.3), F5(2.5, 2.4)]);
L(14, [ft(R155, [.2, .5, 1.0], [.8, .5, 1.3], 2.3), ft(S460, [.5, .5, 1.1], [.5, .4, 1.7], 1.8), ft(T160, [.5, .5, 1.0], [.5, .6, 1.2])]);
L(15, [ft(R65, [.2, .5, 1.0], [.8, .5, 1.1])]);
const CH: [number, string][] = [[0, 'the hook'], [A(1), 'the grumbling'], [A(2), 'the request'], [A(4), 'far country'], [A(5), 'the father runs'], [A(7), 'the elder son'], [A(12), 'no ending'], [A(14), 'which one?']];
"""
a=idx("const SHs ="); b=idx("const HITS")
mid=old[a:b].replace('Matthew 17 · Capernaum','Luke 15 · the Prodigal Son')
assert 'Luke 15' in mid
hits="""const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'stopped'), 14, 6], [wt(3, 'dead'), 18, 8], [wt(5, 'ran'), 16, 6], [wt(6, 'alive'), 14, 6], [wt(7, 'angry'), 18, 8], [wt(9, 'twice'), 16, 6], [wt(12, 'stops'), 24, 8], [wt(14, 'you'), 20, 8], [A(LAST), 24, 8]];
"""
c=idx("const shotAt"); d=idx("export const StoryVideo")
mid2=old[c:d]
e=idx("    {T(t, .25,"); 
ov="""    {T(t, .25, wt(0, 'and', -.1, 1), ['A FATHER,', 'TWO SONS'], 118, ['g', 'g'], 'up')}
    {T(t, wt(0, 'and', -.1, 1), NX(0), ['JESUS STOPS', 'BEFORE THE ENDING'], 90, ['g', 'r'], 'slam')}
    {CHIP(t, .3, NX(0), 'LUKE 15:11–32')}
    {T(t, A(1), wt(1, 'pharisees', -.1), ['LUKE 15'], 130, ['g'], 'up')}
    {T(t, wt(1, 'pharisees', -.1), wt(1, 'this', -.1), ['THE PHARISEES', 'MUTTER'], 104, ['g', 'r'])}
    {T(t, wt(1, 'this', -.1), NX(1), ['“THIS MAN RECEIVETH', 'SINNERS”'], 84, ['g', 'r'], 'up')}
    {CHIP(t, A(1), NX(1), 'LUKE 15:1–2')}
    {T(t, A(2), wt(2, 'younger', -.1), ['JESUS TELLS', 'A STORY'], 110, ['g', 'c'], 'up')}
    {T(t, wt(2, 'younger', -.1), wt(2, 'father', -.1), ['THE YOUNGER', 'SON'], 116, ['g', 'c'])}
    {T(t, wt(2, 'father', -.1), NX(2), ['“GIVE ME THE', 'PORTION OF GOODS”'], 88, ['g', 'g'], 'slam')}
    {CHIP(t, A(2), NX(2), 'LUKE 15:12')}
    {T(t, A(3), wt(3, 'father', -.1), ['SCHOLAR', 'KENNETH BAILEY'], 100, ['g', 'c'], 'up')}
    {T(t, wt(3, 'father', -.1), NX(3), ['“FATHER, I WISH', 'YOU WERE DEAD”'], 92, ['g', 'r'], 'slam')}
    {T(t, A(4), wt(4, 'son', -.1), ['THE FATHER', 'AGREES'], 112, ['g', 'c'], 'up')}
    {T(t, wt(4, 'son', -.1), wt(4, 'feeding', -.1), ['HE WASTES', 'IT ALL'], 112, ['g', 'c'])}
    {T(t, wt(4, 'feeding', -.1), wt(4, 'for', -.1), ['FEEDING', 'SWINE'], 128, ['g', 'r'], 'slam')}
    {T(t, wt(4, 'for', -.1), NX(4), ['NO LOWER', 'PLACE'], 116, ['g', 'r'])}
    {CHIP(t, A(4), NX(4), 'LUKE 15:13–16')}
    {T(t, A(5), wt(5, 'saw', -.1), ['“A GREAT', 'WAY OFF”'], 112, ['g', 'g'], 'up')}
    {T(t, wt(5, 'saw', -.1), wt(5, 'an', -.1), ['HIS FATHER', 'RAN'], 124, ['g', 'g'], 'slam')}
    {T(t, wt(5, 'an', -.1), wt(5, 'this', -.1), ['OLD MEN DID', 'NOT RUN'], 104, ['g', 'r'])}
    {T(t, wt(5, 'this', -.1), NX(5), ['THIS ONE', 'DID'], 124, ['g', 'g'], 'slam')}
    {CHIP(t, A(5), NX(5), 'LUKE 15:20')}
    {T(t, A(6), wt(6, 'put', -.1), ['THE BEST', 'ROBE'], 120, ['g', 'g'], 'up')}
    {T(t, wt(6, 'put', -.1), wt(6, 'bring', -.1, 1), ['A RING ON', 'HIS HAND'], 108, ['g', 'g'])}
    {T(t, wt(6, 'bring', -.1, 1), wt(6, 'for', -.1), ['THE FATTED', 'CALF'], 116, ['g', 'g'])}
    {T(t, wt(6, 'for', -.1), NX(6), ['“DEAD,', 'AND ALIVE AGAIN”'], 100, ['g', 'g'], 'slam')}
    {CHIP(t, A(6), NX(6), 'LUKE 15:22–24')}
    {T(t, A(7), wt(7, 'he', -.1), ['A SECOND', 'SON'], 118, ['g', 'c'], 'up')}
    {T(t, wt(7, 'he', -.1), wt(7, 'thy', -.1), ['HE HEARS', 'THE MUSIC'], 104, ['g', 'c'])}
    {T(t, wt(7, 'thy', -.1), wt(7, 'and', -.1), ['“THY BROTHER', 'IS COME”'], 100, ['g', 'g'])}
    {T(t, wt(7, 'and', -.1), NX(7), ['ANGRY.', 'WOULD NOT GO IN'], 104, ['g', 'r'], 'slam')}
    {CHIP(t, A(7), NX(7), 'LUKE 15:25–28')}
    {T(t, A(8), wt(8, 'and', -.1), ['THE GUESTS', 'ARE SEATED'], 104, ['g', 'c'], 'up')}
    {T(t, wt(8, 'and', -.1), NX(8), ['HE REFUSES', 'TO ENTER'], 112, ['g', 'r'], 'slam')}
    {T(t, A(9), wt(9, 'goes', -.1), ['THE FATHER LEAVES', 'HIS GUESTS'], 88, ['g', 'c'], 'up')}
    {T(t, wt(9, 'goes', -.1), wt(9, 'twice', -.1), ['GOES OUT.', 'PLEADS.'], 112, ['g', 'g'])}
    {T(t, wt(9, 'twice', -.1), NX(9), ['TWICE IN', 'ONE DAY'], 126, ['g', 'g'], 'slam')}
    {T(t, A(10), wt(10, 'and', -.1), ['“THESE MANY YEARS', 'DO I SERVE THEE”'], 84, ['g', 'c'], 'up')}
    {T(t, wt(10, 'and', -.1), wt(10, 'he', -.1, 2), ['HE WILL NOT', 'SAY “BROTHER”'], 104, ['g', 'r'], 'slam')}
    {T(t, wt(10, 'he', -.1, 2), NX(10), ['“THIS THY', 'SON”'], 126, ['g', 'g'])}
    {CHIP(t, A(10), NX(10), 'LUKE 15:29–30')}
    {T(t, A(11), wt(11, 'for', -.1), ['“SON, THOU ART', 'EVER WITH ME”'], 90, ['g', 'g'], 'up')}
    {T(t, wt(11, 'for', -.1), wt(11, 'and', -.1), ['“THY', 'BROTHER”'], 120, ['g', 'g'], 'slam')}
    {T(t, wt(11, 'and', -.1), wt(11, 'was', -.1, 1), ['ALIVE', 'AGAIN'], 120, ['g', 'g'])}
    {T(t, wt(11, 'was', -.1, 1), NX(11), ['LOST.', 'FOUND.'], 130, ['g', 'g'], 'slam')}
    {CHIP(t, A(11), NX(11), 'LUKE 15:31–32')}
    {T(t, A(12), wt(12, 'not', -.1), ['LUKE', 'STOPS'], 140, ['g', 'r'], 'slam')}
    {T(t, wt(12, 'not', -.1), wt(12, 'did', -.1), ['NOT A WORD:', 'HE WENT IN?'], 100, ['g', 'c'])}
    {T(t, wt(12, 'did', -.1), NX(12), ['DID HE?'], 170, ['r'], 'slam')}
    {T(t, A(13), wt(13, 'older', -.1), ['THE SILENCE', 'IS THE POINT'], 100, ['g', 'c'], 'up')}
    {T(t, wt(13, 'older', -.1), wt(13, 'ending', -.1), ['THE OLDER BROTHER', 'IS THE PHARISEES'], 80, ['g', 'r'])}
    {CHIP(t, wt(13, 'older', -.1), wt(13, 'ending', -.1), 'LUKE 15:2')}
    {T(t, wt(13, 'ending', -.1), NX(13), ['THE ENDING IS', 'THEIRS TO WRITE'], 96, ['g', 'g'], 'slam')}
    {T(t, A(14), wt(14, 'the', -.1), ['LOST', 'FAR AWAY'], 122, ['g', 'c'], 'up')}
    {T(t, wt(14, 'the', -.1), wt(14, 'which', -.1), ['LOST INSIDE', 'THE HOUSE'], 104, ['g', 'r'])}
    {T(t, wt(14, 'which', -.1), NX(14), ['WHICH ONE', 'ARE YOU?'], 120, ['g', 'r'], 'slam')}
"""
g=idx("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'"); h=idx("export const StoryCover")
endcard=old[g:h]
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={G314} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>LUKE 15:11–32</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>THE MISSING</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>ENDING</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>OF THE PRODIGAL SON</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>and the brother who stayed outside</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+helpers+clips+shots+mid+hits+mid2+old[d:e]+ov+endcard+cover)
