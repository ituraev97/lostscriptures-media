import json,re
old=open('Story.tsx').read(); info=json.load(open('picinfo.json'))
def idx(a,start=0): return old.index(a,start)
head=old[:idx("const SCH =")]
cons="""const SCH = 'Julius Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const DORE = 'Gustave Doré, Bible (1866)' + pd;
const GAL = 'Gustave Doré, Bible Gallery (c. 1880)' + pd;
const TIS = 'James Tissot, Old Testament (1904)' + pd;
const TIL = 'James Tissot, Life of Our Saviour (1899)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const M1 = 'From the Manger to the Cross (1912)' + pd;
const M2 = 'The King of Kings (1927)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
"""
cr={'s508':('SCH','“Die Steinigung Stephani” (stand-in plate: Stephen stoned, Acts 7)'),
's512':('SCH','“Sauli Bekehrung” (stand-in plate: Saul struck down, Acts 9)'),
's516':('SCH','“Paulus und Barnabas zu Lystra” (Acts 14)'),
's518':('SCH','“Paulus lehrt auf dem Marktplatze in Athen” (Paul preaching, Acts 17)'),
's520':('SCH','“Paulus nimmt Abschied von den Ephesern” (Paul’s farewell embrace at Miletus, Acts 20:37)'),
's522':('SCH','“Pauli Ankunft in Rom” (Paul arrives at Rome, Acts 28)'),
'g390':('GAL','“Martyrdom of St. Stephen” (stand-in plate: a young man struck down)'),
'g394':('GAL','“Saul’s Conversion” (stand-in plate: a man struck to the ground)'),
'g398':('GAL','“Deliverance of St. Peter” (stand-in plate: a night scene)'),
'g402':('GAL','“Paul at Ephesus” (Paul preaching, Acts 19)'),
'g406':('GAL','“Paul menaced by the Jews” (Acts 21)'),
'g410':('GAL','“Paul’s Shipwreck” (Acts 27)'),
'b574':('DORE','“La Pentecôte” (stand-in plate: a room lit by flames)'),
'b564':('DORE','“Jésus et ses disciples à Emmaüs” (stand-in plate: dusk)'),
't208':('TIS','a dead boy on his bed (1 Kings 17, the widow’s son)'),
'j146':('TIL','“Jesus wept” (John 11)'),
'j148':('TIL','“The Raising of Lazarus” (John 11, stand-in plate)'),
'k30':('TIL','“The Raising of Jairus’ Daughter” (Mark 5, stand-in plate)'),
'r252':('ROB','a harbour on the Syrian coast'),
'r258':('ROB','a harbour on the Syrian coast (Tyre)'),
'r282':('ROB','a coastal city and ships (Syria)')}
for n,(s,c) in cr.items():
    w,h=info[n]; cons+=f"const {n.upper()} = mk('{n}', {w}, {h}, {s} + ' · {c}');\n"
i=idx("const A = (i: number"); j=idx("const mc = ")
helpers=old[i:j]
clips="""const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, cr, at, mx);
const F1 = (at: number, mx = 3) => mc('f1.mp4', 734, M1 + ' · film still, travellers on a hillside at night', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 720, M1 + ' · film still, men at a table by an arched window', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 728, M1 + ' · film still, a crowd pressing around a robed man', at, mx), F7 = (at: number, mx = 3) => mc('f7.mp4', 816, M2 + ' · film still, a mother holding her child', at, mx), F8 = (at: number, mx = 3) => mc('f8.mp4', 814, M2 + ' · film still, a vast crowd', at, mx);
"""
shots="""L(0, [ft(G402, [.5, .3, 1.0], [.5, .35, 1.5], 2.8), ft(S518, [.45, .35, 1.1], [.5, .3, 1.7])]);
L(1, [ft(R258, [.3, .5, 1.0], [.7, .5, 1.4], 2.7), ft(R282, [.3, .5, 1.0], [.7, .5, 1.4], 2.7), F1(0, 2.7)]);
L(2, [F8(0, 2.3), ft(B574, [.5, .6, 1.0], [.5, .45, 1.7], 2.3), F3(0, 2.3)]);
L(3, [F2(0, 2.6), ft(G398, [.5, .4, 1.0], [.5, .55, 1.5])]);
L(4, [ft(B574, [.25, .5, 1.5], [.75, .5, 1.5], 3), ft(G394, [.5, .5, 1.0], [.4, .6, 1.5], 3), ft(G390, [.5, .3, 1.0], [.5, .75, 1.6])]);
L(5, [ft(T208, [.5, .5, 1.0], [.5, .5, 1.3])]);
L(6, [ft(T208, [.25, .6, 1.8], [.75, .55, 1.8], 2.7), ft(S522, [.5, .4, 1.1], [.4, .5, 1.6], 2.7), ft(R252, [.3, .5, 1.0], [.7, .5, 1.5])]);
L(7, [ft(S520, [.5, .4, 1.1], [.45, .35, 1.8], 3.1), ft(T208, [.5, .5, 1.1], [.85, .45, 1.7], 3.1), ft(S520, [.8, .7, 1.6], [.2, .5, 1.5])]);
L(8, [ft(G402, [.5, .25, 1.6], [.5, .2, 2.0])]);
L(9, [F2(3, 2.0), ft(B564, [.3, .5, 1.1], [.7, .5, 1.5])]);
L(10, [ft(K30, [.5, .5, 1.0], [.45, .55, 1.6], 2.1), ft(T208, [.5, .7, 1.5], [.4, .7, 1.9])]);
L(11, [F7(0, 2.9), ft(K30, [.75, .6, 1.9], [.7, .5, 2.4], 2.9), ft(S518, [.1, .7, 1.8], [.25, .6, 2.1])]);
L(12, [F8(1, 2.1), ft(S520, [.3, .4, 1.8], [.5, .35, 1.4], 2.1), ft(R258, [.7, .5, 1.1], [.3, .5, 1.5])]);
L(13, [ft(G402, [.5, .5, 1.0], [.6, .4, 1.4], 2.4), ft(B574, [.5, .4, 1.2], [.5, .5, 1.0], 2.4), ft(J148, [.4, .5, 1.1], [.5, .35, 1.6])]);
L(14, [ft(R282, [.3, .5, 1.0], [.7, .5, 1.3])]);
const CH: [number, string][] = [[0, 'the fall'], [A(1), 'troas'], [A(2), 'the lamps'], [A(4), 'the sleep'], [A(5), 'dead'], [A(7), 'the embrace'], [A(10), 'was he dead?'], [A(12), 'alive']];
"""
k=idx("const SHs ="); l=idx("const HITS")
mid=old[k:l].replace("1 Samuel 14 · Saul’s rash vow","Acts 20 · Eutychus at Troas")
hits="""const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'fell'), 14, 6], [wt(0, 'preacher'), 18, 6], [wt(2, 'lights'), 10, 6], [wt(4, 'fell', 0, 0), 24, 8], [A(5), 26, 8], [wt(6, 'dead'), 14, 6], [wt(7, 'falls'), 14, 6], [wt(8, 'life'), 14, 6], [wt(10, 'nekros'), 20, 6], [wt(11, 'pais'), 14, 6], [wt(12, 'alive'), 18, 6], [A(LAST), 24, 8]];
"""
m=idx("const shotAt"); n=idx("    {T(t, .25,")
mid2=old[m:n]
titles="""    {T(t, .25, wt(0, 'middle', -.1), ['FELL FROM A', 'THIRD-FLOOR WINDOW'], 92, ['g', 'r'], 'up')}
    {T(t, wt(0, 'middle', -.1), NX(0), ['DURING', 'PAUL’S SERMON'], 108, ['g', 'r'])}
    {CHIP(t, .3, NX(0), 'ACTS 20:7–12')}
    {T(t, A(1), wt(1, 'first', -.1), ['TROAS', 'ASIA MINOR'], 110, ['g', 'c'], 'up')}
    {T(t, wt(1, 'first', -.1), wt(1, 'preaches', -.1), ['FIRST DAY', 'OF THE WEEK'], 100, ['g', 'c'])}
    {T(t, wt(1, 'preaches', -.1), NX(1), ['PREACHING', 'UNTIL MIDNIGHT'], 100, ['g', 'r'])}
    {CHIP(t, A(1), NX(1), 'ACTS 20:6–7')}
    {T(t, A(2), wt(2, 'luke', -.1), ['A PACKED', 'UPPER ROOM'], 104, ['g', 'c'], 'up')}
    {T(t, wt(2, 'luke', -.1), wt(2, 'barclay', -.1), ['“MANY LIGHTS”', 'OIL LAMPS'], 100, ['g', 'c'])}
    {T(t, wt(2, 'barclay', -.1), NX(2), ['BARCLAY:', 'HOT, HEAVY AIR'], 100, ['g', 'r'])}
    {CHIP(t, A(2), NX(2), 'ACTS 20:8')}
    {T(t, A(3), wt(3, 'name', -.1), ['A YOUNG MAN', 'IN THE WINDOW'], 100, ['g', 'c'], 'up')}
    {T(t, wt(3, 'name', -.1), NX(3), ['EUTYCHUS', '= “FORTUNATE”'], 110, ['g', 'g'])}
    {CHIP(t, A(3), NX(3), 'ACTS 20:9')}
    {T(t, A(4), wt(4, 'sunk', -.1), ['A DEEP SLEEP'], 124, ['r'], 'up')}
    {T(t, wt(4, 'sunk', -.1), wt(4, 'fell', -.1), ['SUNK DOWN', 'WITH SLEEP'], 104, ['g', 'c'])}
    {T(t, wt(4, 'fell', -.1), NX(4), ['FELL FROM THE', 'THIRD LOFT'], 108, ['g', 'r'])}
    {T(t, A(5), NX(5), ['TAKEN UP', 'DEAD'], 150, ['g', 'r'], 'slam')}
    {T(t, A(6), wt(6, 'barnes', -.1), ['DEAD.'], 160, ['r'], 'slam')}
    {T(t, wt(6, 'barnes', -.1), wt(6, 'physician', -.1), ['BARNES:', 'KILLED BY THE FALL'], 90, ['g', 'r'])}
    {T(t, wt(6, 'physician', -.1), wt(6, 'we', -.1), ['LUKE WAS', 'A PHYSICIAN'], 100, ['g', 'c'])}
    {T(t, wt(6, 'we', -.1), NX(6), ['“WE”: LUKE WAS', 'IN THAT ROOM'], 92, ['g', 'g'])}
    {CHIP(t, A(6), NX(6), 'ACTS 20:5–10')}
    {T(t, A(7), wt(7, 'falls', -.1), ['PAUL RUNS', 'DOWN'], 108, ['g', 'c'], 'up')}
    {T(t, wt(7, 'falls', -.1), wt(7, 'elijah', -.1), ['HE EMBRACES', 'THE YOUNG MAN'], 96, ['g', 'r'])}
    {T(t, wt(7, 'elijah', -.1), NX(7), ['ELIJAH · 1 KINGS 17', 'ELISHA · 2 KINGS 4'], 82, ['g', 'c'])}
    {T(t, A(8), NX(8), ['“HIS LIFE', 'IS IN HIM”'], 112, ['g', 'g'], 'slam')}
    {CHIP(t, A(8), NX(8), 'ACTS 20:10')}
    {T(t, A(9), NX(9), ['BREAD, THEN', 'TALK TILL DAWN'], 100, ['g', 'c'], 'up')}
    {CHIP(t, A(9), NX(9), 'ACTS 20:11')}
    {T(t, A(10), wt(10, 'nekros', -.1), ['ONLY', 'STUNNED?'], 118, ['g', 'c'], 'up')}
    {T(t, wt(10, 'nekros', -.1), NX(10), ['NEKROS =', 'A CORPSE'], 118, ['g', 'r'])}
    {T(t, A(11), wt(11, 'neeaneeus', -.1), ['HOW OLD', 'WAS HE?'], 118, ['g', 'c'], 'up')}
    {T(t, wt(11, 'neeaneeus', -.1), wt(11, 'verse', -.1), ['NEANIAS =', 'YOUNG MAN'], 100, ['g', 'c'])}
    {T(t, wt(11, 'verse', -.1), NX(11), ['VERSE 12:', 'PAIS = A BOY'], 100, ['g', 'r'])}
    {T(t, A(12), wt(12, 'chrysostom', -.1), ['BROUGHT IN', 'ALIVE'], 112, ['g', 'g'], 'up')}
    {T(t, wt(12, 'chrysostom', -.1), NX(12), ['CHRYSOSTOM:', 'NEVER FORGOTTEN'], 90, ['g', 'c'])}
    {CHIP(t, A(12), NX(12), 'ACTS 20:12')}
    {T(t, A(13), wt(13, 'lamps', -.1), ['A LONG', 'SERMON'], 112, ['g', 'c'], 'up')}
    {T(t, wt(13, 'lamps', -.1), wt(13, 'would', -.1), ['DEATH', 'UNDONE'], 124, ['g', 'g'])}
    {T(t, wt(13, 'would', -.1), NX(13), ['WOULD YOU HAVE', 'STAYED AWAKE?'], 100, ['g', 'r'])}
"""
p=idx("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'"); q=idx("export const StoryCover")
tail=old[p:q]
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={G402} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>ACTS 20:9</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 132, lineHeight: 1.04, whiteSpace: 'nowrap' }}>FELL DURING</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 112, lineHeight: 1.04, whiteSpace: 'nowrap' }}>PAUL’S SERMON</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 56, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>“TAKEN UP DEAD”</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>a young man, three floors, one window</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+helpers+clips+shots+mid+hits+mid2+titles+tail+cover)
