import json,re
old=open('Story_old.tsx').read(); info=json.load(open('picinfo.json'))
def idx(a,start=0): return old.index(a,start)
head=old[:idx("const SCH =")]
cons="""const SCH = 'Julius Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const GAL = 'Gustave Doré, Bible Gallery (c. 1880)' + pd;
const TIL = 'James Tissot, Life of Our Saviour (1899)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const M1 = 'From the Manger to the Cross (1912)' + pd;
const M2 = 'The King of Kings (1927)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
"""
cr={'t48':('TIL','“The Tribute Money” (Luke 20, Caesar’s coin: stand-in plate for a tax scene)'),
't20':('TIL','“Jesus stilling the tempest” (stand-in plate: a boat on the lake)'),
't74':('TIL','“Jesus walking on the Sea” (stand-in plate)'),
't77':('TIL','“Saint Peter walks on the Sea” (Matthew 14, stand-in plate for Peter)'),
't78':('TIL','“Ye seek me because ye did eat of the Loaves” (stand-in plate: Jesus on the shore of the lake)'),
't82':('TIL','“The Pharisees and Sadducees come to tempt Jesus” (stand-in plate: men in a debate)'),
't90':('TIL','“The Charge to Saint Peter” (Matthew 16)'),
't69':('TIL','“The Miracle of the Loaves and Fishes” (stand-in plate: Galilee hillside)'),
'g294':('GAL','“Jesus and the Tribute Money” (Mark 12, Caesar’s coin: stand-in plate for a tax scene)'),
'g258':('GAL','“Christ among the Doctors” (stand-in plate: scholars and elders)'),
'g262':('GAL','“Jesus healing the Sick” (stand-in plate: a crowd)'),
's432':('SCH','“Jesus schläft während des Sturmes” (stand-in plate: fishermen’s boat on the lake)'),
's440':('SCH','“Jesus hält den sinkenden Petrus über dem Meere” (Matthew 14, stand-in plate for Peter)'),
's442':('SCH','“Die Verklärung Jesu” (Matthew 17:1-8, the scene just before the tax story)'),
's452':('SCH','“Das Gleichnis vom Pharisäer und dem Zöllner” (stand-in plate: a tax collector)'),
's436':('SCH','“Die Aussendung der zwölf Apostel” (the Twelve)'),
's408':('SCH','“Jesu erste Jünger” (stand-in plate: Jesus and fishermen disciples)'),
's430':('SCH','“Jesus und die Sünderin” (stand-in plate: Jesus at a table)'),
'r152':('ROB','Tiberias on the Sea of Galilee'),
'r155':('ROB','“Sea of Tiberias, looking towards Bashan”'),
'r161':('ROB','“The Lake of Tiberias, looking towards Hermon”')}
for n,(s,c) in cr.items():
    w,h=info[n]; cons+=f"const {n.upper()} = mk('{n}', {w}, {h}, {s} + ' · {c}');\n"
i=idx("const A = (i: number"); j=idx("const mc = ")
helpers=old[i:j]
clips="""const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, cr, at, mx);
const F1 = (at: number, mx = 3) => mc('f1.mp4', 734, M1 + ' · film still, stand-in: travellers on a hillside at night', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 720, M1 + ' · film still, stand-in: men at a table', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 728, M1 + ' · film still, stand-in: a robed man in a crowd', at, mx), F8 = (at: number, mx = 3) => mc('f8.mp4', 814, M2 + ' · film still, stand-in: a vast crowd', at, mx);
"""
shots="""L(0, [ft(S432, [.3, .5, 1.0], [.7, .45, 1.5], 2.1), ft(T48, [.2, .5, 1.0], [.8, .5, 1.5], 2.1), ft(S408, [.8, .35, 1.2], [.3, .4, 1.5])]);
L(1, [ft(R152, [.3, .5, 1.0], [.7, .5, 1.3], 2.4), F2(0, 2.4), ft(G294, [.5, .3, 1.0], [.5, .6, 1.0])]);
L(2, [ft(S452, [.8, .4, 1.0], [.3, .5, 1.5], 2.3), ft(G258, [.5, .5, 1.0], [.5, .4, 1.5], 2.2), ft(R161, [.2, .5, 1.0], [.8, .5, 1.3])]);
L(3, [ft(T90, [.3, .4, 1.0], [.7, .5, 1.5], 2.6), ft(S436, [.5, .4, 1.0], [.4, .35, 1.8], 2.6), ft(G294, [.3, .45, 1.6], [.6, .45, 1.6], 2.6), ft(T82, [.7, .5, 1.0], [.3, .5, 1.5])]);
L(4, [ft(S430, [.4, .5, 1.1], [.8, .5, 1.6], 2.0), ft(T82, [.4, .5, 1.5], [.7, .5, 1.5])]);
L(5, [ft(G294, [.5, .3, 1.4], [.5, .5, 1.7], 2.5), F1(0, 2.5)]);
L(6, [ft(R155, [.2, .5, 1.0], [.8, .5, 1.4], 2.2), ft(T20, [.3, .5, 1.0], [.7, .5, 1.5], 2.2), ft(S432, [.7, .5, 1.1], [.3, .5, 1.6])]);
L(7, [ft(S408, [.3, .4, 1.1], [.8, .4, 1.6], 2.2), F3(0, 2.2), ft(T48, [.3, .6, 1.5], [.5, .55, 2.0])]);
L(8, [ft(T48, [.5, .6, 2.2], [.3, .7, 2.2], 1.9), ft(S452, [.3, .5, 1.8], [.4, .5, 2.2], 1.9), ft(R161, [.8, .5, 1.0], [.3, .55, 1.3])]);
L(9, [ft(T78, [.5, .4, 1.0], [.6, .55, 1.5], 2.1), ft(R155, [.8, .5, 1.0], [.3, .5, 1.3], 2.1), F1(0, 2.1), ft(T74, [.5, .3, 1.0], [.5, .7, 1.0])]);
L(10, [ft(G258, [.5, .35, 1.4], [.5, .6, 1.4], 2.7), ft(S442, [.5, .45, 1.0], [.5, .4, 1.5], 2.7), ft(T82, [.3, .5, 1.1], [.7, .5, 1.5])]);
L(11, [ft(R152, [.7, .5, 1.0], [.3, .5, 1.5], 2.8), F8(0, 2.8), ft(S436, [.7, .4, 1.1], [.3, .4, 1.6], 2.8), ft(G262, [.5, .5, 1.1], [.5, .4, 1.6])]);
L(12, [ft(T48, [.3, .45, 1.2], [.7, .5, 1.5], 1.9), F1(0, 1.9)]);
L(13, [ft(S440, [.5, .4, 1.0], [.4, .5, 1.5], 2.6), ft(R155, [.5, .5, 1.0], [.6, .5, 1.2])]);
L(14, [ft(T20, [.5, .5, 1.0], [.6, .5, 1.2])]);
const CH: [number, string][] = [[0, 'the hook'], [A(1), 'capernaum'], [A(2), 'the half shekel'], [A(3), 'the question'], [A(6), 'the fish'], [A(8), 'the stater'], [A(9), 'what is missing'], [A(10), 'why?'], [A(11), 'after AD 70'], [A(13), 'would you go?']];
"""
a=idx("const SHs =")
b=idx("const HITS")
mid=old[a:b].replace('John 6 · Capernaum','Matthew 17 · Capernaum').replace("Acts 20 · Eutychus at Troas","Matthew 17 · Capernaum")
hits="""const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'fish'), 14, 6], [wt(0, 'never'), 18, 6], [wt(4, 'free'), 16, 6], [wt(7, 'money'), 18, 8], [wt(8, 'stater'), 14, 6], [wt(9, 'stops'), 24, 8], [wt(11, 'capitol'), 16, 6], [wt(12, 'pagan'), 20, 8], [A(LAST), 24, 8]];
"""
c=idx("const shotAt"); d=idx("export const StoryVideo")
mid2=old[c:d]
e=idx("    {T(t, .25,"); f=idx("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'")
ov="""    {T(t, .25, wt(0, 'and', -.1), ['MONEY', 'IN A FISH'], 118, ['g', 'g'], 'up')}
    {T(t, wt(0, 'and', -.1), NX(0), ['MATTHEW NEVER', 'SAYS IT HAPPENED'], 90, ['g', 'r'], 'slam')}
    {CHIP(t, .3, NX(0), 'MATTHEW 17:24–27')}
    {T(t, A(1), wt(1, 'men', -.1), ['CAPERNAUM', 'MATTHEW 17'], 110, ['g', 'c'], 'up')}
    {T(t, wt(1, 'men', -.1), wt(1, 'doth', -.1), ['THE TEMPLE TAX', 'COLLECTORS'], 96, ['g', 'c'])}
    {T(t, wt(1, 'doth', -.1), NX(1), ['“DOTH NOT YOUR', 'MASTER PAY TRIBUTE?”'], 88, ['g', 'r'], 'up')}
    {CHIP(t, A(1), NX(1), 'MATTHEW 17:24')}
    {T(t, A(2), wt(2, 'every', -.1), ['THE HALF', 'SHEKEL'], 120, ['g', 'g'], 'up')}
    {T(t, wt(2, 'every', -.1), NX(2), ['EVERY MAN 20', 'AND OLDER PAID'], 100, ['g', 'c'])}
    {CHIP(t, A(2), NX(2), 'EXODUS 30:11–16')}
    {T(t, A(3), wt(3, 'but', -.1), ['PETER:', '“YES”'], 120, ['g', 'c'], 'slam')}
    {T(t, wt(3, 'but', -.1), wt(3, 'whom', -.1), ['JESUS SPEAKS', 'FIRST'], 110, ['g', 'c'])}
    {T(t, wt(3, 'whom', -.1), NX(3), ['KINGS TAKE TRIBUTE', 'FROM WHOM?'], 92, ['g', 'r'])}
    {CHIP(t, A(3), NX(3), 'MATTHEW 17:25')}
    {T(t, A(4), wt(4, 'and', -.1), ['“OF STRANGERS”'], 110, ['g'], 'up')}
    {T(t, wt(4, 'and', -.1), NX(4), ['“THEN ARE THE', 'CHILDREN FREE”'], 96, ['g', 'g'], 'slam')}
    {CHIP(t, A(4), NX(4), 'MATTHEW 17:26')}
    {T(t, A(5), wt(5, 'and', -.1), ['THE SON OWES', 'THE KING NOTHING'], 96, ['g', 'c'], 'up')}
    {T(t, wt(5, 'and', -.1), wt(5, 'lest', -.1), ['AND YET', 'HE PAYS'], 118, ['g', 'r'], 'slam')}
    {T(t, wt(5, 'lest', -.1), NX(5), ['“LEST WE SHOULD', 'OFFEND THEM”'], 92, ['g', 'c'])}
    {T(t, A(6), wt(6, 'go', -.1), ['THE STRANGE', 'PART'], 110, ['g', 'c'], 'up')}
    {T(t, wt(6, 'go', -.1), wt(6, 'fish', -.1), ['“CAST', 'AN HOOK”'], 118, ['g', 'g'])}
    {T(t, wt(6, 'fish', -.1), NX(6), ['THE FIRST FISH', 'THAT COMES UP'], 96, ['g', 'r'])}
    {CHIP(t, A(6), NX(6), 'MATTHEW 17:27')}
    {T(t, A(7), wt(7, 'find', -.1), ['IN ITS MOUTH'], 118, ['g'], 'up')}
    {T(t, wt(7, 'find', -.1), wt(7, 'that', -.1), ['“A PIECE', 'OF MONEY”'], 120, ['g', 'g'], 'slam')}
    {T(t, wt(7, 'that', -.1), NX(7), ['“FOR ME', 'AND THEE”'], 118, ['g', 'c'])}
    {T(t, A(8), wt(8, 'four', -.1), ['A STATER'], 130, ['g'], 'up')}
    {T(t, wt(8, 'four', -.1), wt(8, 'exactly', -.1), ['FOUR', 'DRACHMAS'], 120, ['g', 'g'], 'slam')}
    {T(t, wt(8, 'exactly', -.1), wt(8, 'jesus', -.1), ['ENOUGH', 'FOR TWO'], 120, ['g', 'r'])}
    {T(t, wt(8, 'jesus', -.1), NX(8), ['JESUS', 'AND PETER'], 120, ['g', 'c'])}
    {T(t, A(9), wt(9, 'never', -.1, 0), ['WHAT MATTHEW', 'LEAVES OUT'], 100, ['g', 'r'], 'up')}
    {T(t, wt(9, 'never', -.1, 0), wt(9, 'never', -.1, 1), ['NEVER SAYS', 'PETER WENT'], 104, ['g', 'c'])}
    {T(t, wt(9, 'never', -.1, 1), wt(9, 'never', -.1, 2), ['NEVER SAYS A', 'FISH WAS CAUGHT'], 92, ['g', 'c'])}
    {T(t, wt(9, 'never', -.1, 2), wt(9, 'story', -.1), ['NEVER SHOWS', 'THE COIN'], 108, ['g', 'r'])}
    {T(t, wt(9, 'story', -.1), NX(9), ['THE STORY', 'JUST STOPS'], 116, ['g', 'r'], 'slam')}
    {T(t, A(10), wt(10, 'jerome', -.1), ['READERS HAVE', 'WONDERED WHY'], 96, ['g', 'c'], 'up')}
    {T(t, wt(10, 'jerome', -.1), wt(10, 'paid', -.1), ['JEROME', 'AND BEDE'], 112, ['g', 'c'])}
    {T(t, wt(10, 'paid', -.1), NX(10), ['HE PAID TO SHOW', 'HE WAS NO', 'TAX REBEL'], 88, ['g', 'r', 'r'])}
    {T(t, A(11), wt(11, 'after', -.1), ['A DARK', 'FUTURE'], 118, ['g', 'r'], 'up')}
    {T(t, wt(11, 'after', -.1), wt(11, 'josephus', -.1), ['AD 70:', 'THE TEMPLE FALLS'], 100, ['g', 'r'])}
    {T(t, wt(11, 'josephus', -.1), wt(11, 'two', -.1), ['JOSEPHUS:', 'VESPASIAN’S ORDER'], 92, ['g', 'c'])}
    {T(t, wt(11, 'two', -.1), wt(11, 'capitol', -.1), ['TWO DRACHMAS', 'A YEAR'], 100, ['g', 'g'])}
    {T(t, wt(11, 'capitol', -.1), NX(11), ['TO THE CAPITOL', 'IN ROME'], 100, ['g', 'r'])}
    {CHIP(t, A(11), NX(11), 'JOSEPHUS · WARS 7.218')}
    {T(t, A(12), wt(12, 'would', -.1), ['THE TAX JESUS', 'CHOSE TO PAY'], 96, ['g', 'c'], 'up')}
    {T(t, wt(12, 'would', -.1), NX(12), ['COLLECTED FOR', 'A PAGAN GOD'], 100, ['g', 'r'], 'slam')}
    {T(t, A(13), wt(13, 'sentence', -.1), ['ONE COIN.', 'ONE FISH.'], 120, ['g', 'g'], 'up')}
    {T(t, wt(13, 'sentence', -.1), wt(13, 'would', -.1), ['A SENTENCE', 'NEVER FINISHED'], 96, ['g', 'r'])}
    {T(t, wt(13, 'would', -.1), NX(13), ['WOULD YOU', 'HAVE GONE?'], 112, ['g', 'r'], 'slam')}
"""
g=idx("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'"); h=idx("export const StoryCover")
endcard=old[g:h]
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={T48} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>MATTHEW 17:27</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>MONEY</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>IN A FISH</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>FOR THE TEMPLE TAX</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>Capernaum · Peter and the stater</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+helpers+clips+shots+mid+hits+mid2+old[d:e]+ov+endcard+cover)
