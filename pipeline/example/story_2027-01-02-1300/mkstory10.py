import json,re
old=open('Story_old.tsx').read(); info=json.load(open('picinfo.json'))
def idx(a,start=0): return old.index(a,start)
head=old[:idx("const SCH =")] if "const SCH =" in old else old[:idx("const pd = ")]
# keep everything up to and including the 'pd' const, then our constants
head=old[:idx("const TIS =")]
cons="""const TIS = 'James Tissot, Old Testament (1904)' + pd;
const DOR = 'Gustave Doré, Bible Gallery (c. 1880)' + pd;
const SCN = 'Julius Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const M1 = 'The Ten Commandments (1923)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
"""
cr={
't273':('TIS','“The Cloud of Smoke on Mount Sinai”'),
't284':('TIS','“Moses Destroyeth the Tables of the Ten Commandments”'),
't292':('TIS','“Moses and the Ten Commandments”'),
't301':('TIS','“The Fire of Atonement” (Numbers 16:47)'),
't313':('TIS','“Moses and Joshua in the Tabernacle”'),
't328':('TIS','“The Seven Trumpets of Jericho”: priests bearing the ark'),
't314':('TIS','“Moses Blesseth Joshua before the High Priest”'),
'u260':('TIS','“The Priests” (1 Chronicles 24:1–2)'),
'u162':('TIS','“The Chastisement of Uzzah” (2 Samuel 6)'),
'u28':('TIS','“The Angel Puts Fire on the Altar of Gideon”'),
's160':('SCN','Moses receives the tablets'),
's162':('SCN','Moses breaks the tablets'),
's172':('SCN','Aaron’s priesthood confirmed by the budding rod (Numbers 17)'),
's170':('SCN','“Die Strafe Korahs und seiner Rotte” (the punishment of Korah)'),
'g46':('DOR','“The Destruction of Sodom” (fire from heaven)'),
'g174':('DOR','“Elijah Destroying the Messengers of Ahaziah” (fire from heaven)')}
for n,(s,c) in cr.items():
    w,h=info[n]; cons+=f"const {n.upper()} = mk('{n}', {w}, {h}, {s} + ' · {c}');\n"
i=idx("const A = (i: number"); j=idx("const mc = ")
helpers=old[i:j]
fl=[('f1',810,'a line of flame across a desert plain, a crowd beyond'),('f2',810,'a crowd gathered around firelight below a rocky height'),('f3',810,'smoke and firelight over a crowd'),('f4',810,'a bearded man holding two tablets among rocks'),('f5',810,'two men with arms outstretched above a crowd'),('f6',810,'an older man in dark robes pointing upward among watching people')]
clips="const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, cr, at, mx);\nconst "+", ".join(f"{n.upper()} = (at: number, mx = 3) => mc('{n}.mp4', {vh}, M1 + ' · film still: {d}', at, mx)" for n,vh,d in fl)+";\n"
shots="""L(0, [ft(G174, [.35, .3, 1.0], [.35, .5, 1.6], 2.2), F2(0, 2.2)]);
L(1, [ft(T328, [.2, .5, 1.0], [.75, .5, 1.5], 2.8), ft(U28, [.4, .6, 1.1], [.5, .5, 1.7], 2.8), F3(0, 2.8)]);
L(2, [ft(U260, [.15, .5, 1.1], [.85, .5, 1.5], 2.7), ft(T313, [.35, .6, 1.1], [.55, .5, 1.8], 2.7), F2(1.5, 2.6), ft(S172, [.55, .3, 1.1], [.4, .5, 1.6], 2.6), ft(U28, [.6, .5, 1.3], [.4, .6, 1.9])]);
L(3, [F3(1.5, 2.4), ft(G46, [.5, .6, 1.0], [.5, .3, 1.5])]);
L(4, [F5(1.0, 2.7), ft(S162, [.3, .3, 1.1], [.5, .5, 1.6], 2.7), ft(T314, [.2, .5, 1.0], [.7, .5, 1.5])]);
L(5, [F6(0, 2.7), ft(T313, [.7, .6, 1.2], [.3, .5, 1.6], 2.7), ft(U260, [.85, .5, 1.3], [.2, .5, 1.6])]);
L(6, [ft(U28, [.5, .4, 1.0], [.5, .6, 1.5], 3.0), ft(S160, [.5, .3, 1.1], [.5, .5, 1.6], 3.0), ft(T301, [.2, .3, 1.1], [.6, .4, 1.6])]);
L(7, [ft(S162, [.6, .5, 1.0], [.3, .4, 1.5], 2.6), F6(1.5, 2.6), ft(T314, [.7, .4, 1.1], [.3, .5, 1.6], 2.6), ft(T292, [.5, .3, 1.0], [.5, .6, 1.5])]);
L(8, [ft(T313, [.3, .5, 1.1], [.7, .5, 1.6], 2.7), ft(U260, [.2, .5, 1.1], [.8, .5, 1.5], 2.7), F5(1.2, 2.7), ft(S172, [.3, .5, 1.1], [.6, .5, 1.6])]);
L(9, [ft(T284, [.5, .3, 1.0], [.5, .5, 1.5], 2.1), ft(T292, [.5, .3, 1.1], [.5, .55, 1.6])]);
L(10, [ft(S170, [.4, .4, 1.0], [.6, .5, 1.5], 2.5), ft(U162, [.3, .5, 1.1], [.7, .5, 1.6])]);
L(11, [ft(T301, [.6, .3, 1.1], [.4, .5, 1.6], 2.5), ft(T328, [.2, .5, 1.1], [.8, .5, 1.5], 2.5), ft(T313, [.5, .5, 1.1], [.5, .4, 1.8])]);
L(12, [F1(0, 1.7), ft(T273, [.5, .3, 1.0], [.5, .6, 1.5])]);
L(13, [F4(0, 2.0), ft(T292, [.5, .3, 1.1], [.5, .55, 1.6])]);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'the fire'], [A(2), 'strange fire'], [A(6), 'the offense'], [A(7), 'the readings'], [A(10), 'the echoes']];
"""
a=idx("const SHs ="); b=idx("const HITS")
mid=old[a:b].replace('Mark 13:32 · The Olivet Discourse','Leviticus 10:1–7 · Nadab and Abihu')
assert 'Nadab and Abihu' in mid
hits="""const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'strange'), 14, 6], [wt(3, 'fire'), 22, 8], [wt(3, 'devoured'), 20, 8], [wt(4, 'peace'), 16, 6], [wt(8, 'silence'), 14, 6], [wt(9, 'greater'), 16, 6], [wt(12, 'mystery'), 18, 6], [A(LAST), 24, 8]];
"""
c=idx("const shotAt"); d=idx("export const StoryVideo")
mid2=old[c:d]
e=idx("    {T(t, .25,")
ov="""    {T(t, .25, wt(0, 'aaron\\'s', -.1), ['GOD STRUCK DOWN', 'AARON’S SONS'], 100, ['g', 'c'], 'up')}
    {T(t, wt(0, 'aaron\\'s', -.1), NX(0), ['“STRANGE', 'FIRE”'], 126, ['g', 'r'], 'slam')}
    {CHIP(t, .3, NX(0), 'LEVITICUS 10:1–2')}
    {T(t, A(1), wt(1, 'fire', -.1), ['LEVITICUS 9', 'THE TABERNACLE IS DEDICATED'], 70, ['g', 'c'], 'up')}
    {T(t, wt(1, 'fire', -.1), wt(1, 'shout', -.1), ['FIRE FROM THE LORD', 'CONSUMES THE OFFERING'], 76, ['g', 'r'], 'slam')}
    {T(t, wt(1, 'shout', -.1), NX(1), ['THE PEOPLE SHOUT', 'AND FALL ON THEIR FACES'], 76, ['g', 'g'])}
    {CHIP(t, A(1), NX(1), 'LEVITICUS 9:24')}
    {T(t, A(2), wt(2, 'censer', -.1), ['NADAB AND ABIHU', 'AARON’S OLDEST SONS'], 88, ['g', 'c'], 'up')}
    {T(t, wt(2, 'censer', -.1), wt(2, 'offered', -.1), ['EACH TAKES', 'A CENSER'], 110, ['g', 'g'])}
    {T(t, wt(2, 'offered', -.1), wt(2, 'which', -.1), ['“STRANGE FIRE', 'BEFORE THE LORD”'], 92, ['g', 'r'], 'slam')}
    {T(t, wt(2, 'which', -.1), NX(2), ['“WHICH HE COMMANDED', 'THEM NOT”'], 84, ['g', 'r'], 'slam')}
    {CHIP(t, A(2), NX(2), 'LEVITICUS 10:1 · KJV')}
    {T(t, A(3), wt(3, 'devoured', -.1), ['FIRE WENT OUT', 'FROM THE LORD'], 110, ['g', 'r'], 'slam')}
    {T(t, wt(3, 'devoured', -.1), NX(3), ['DEVOURED', 'THEM'], 130, ['r', 'r'], 'slam')}
    {CHIP(t, A(3), NX(3), 'LEVITICUS 10:2')}
    {T(t, A(4), wt(4, 'sanctified', -.1), ['MOSES TO AARON'], 104, ['g'], 'up')}
    {T(t, wt(4, 'sanctified', -.1), wt(4, 'and', -.1, 1), ['“I WILL BE SANCTIFIED', 'IN THEM THAT COME', 'NIGH ME”'], 78, ['g', 'c', 'g'])}
    {T(t, wt(4, 'held', -.1), NX(4), ['“AND AARON', 'HELD HIS PEACE”'], 110, ['g', 'r'], 'slam')}
    {CHIP(t, A(4), NX(4), 'LEVITICUS 10:3')}
    {T(t, A(5), wt(5, 'carry', -.1), ['TWO COUSINS', 'MISHAEL AND ELZAPHAN'], 84, ['g', 'c'], 'up')}
    {T(t, wt(5, 'carry', -.1), wt(5, 'forbidden', -.1), ['CARRY THEM OUT', 'IN THEIR COATS'], 100, ['g', 'g'])}
    {T(t, wt(5, 'forbidden', -.1), NX(5), ['AARON MAY', 'NOT MOURN'], 120, ['g', 'r'], 'slam')}
    {CHIP(t, A(5), NX(5), 'LEVITICUS 10:4–7')}
    {T(t, A(6), wt(6, 'strange', -.1), ['SO WHAT', 'WAS THE OFFENSE?'], 104, ['g', 'c'], 'up')}
    {T(t, wt(6, 'strange', -.1), wt(6, 'milgrom', -.1), ['“STRANGE” =', 'FOREIGN, OR', 'UNAUTHORIZED'], 90, ['g', 'c', 'r'])}
    {T(t, wt(6, 'milgrom', -.1), NX(6), ['JACOB MILGROM:', 'THE FIRE CAME FROM', 'THE WRONG SOURCE'], 78, ['g', 'c', 'g'], 'slam')}
    {CHIP(t, A(6), NX(6), 'MILGROM · LEVITICUS COMMENTARY')}
    {T(t, A(7), wt(7, 'rashi', -.1), ['RABBINIC', 'TRADITION'], 120, ['g', 'c'], 'up')}
    {T(t, wt(7, 'rashi', -.1), wt(7, 'and', -.1, 1), ['RASHI CITES', 'RABBI ISHMAEL:', 'DRUNK WITH WINE'], 86, ['g', 'c', 'r'])}
    {T(t, wt(7, 'eliezer', -.3), NX(7), ['RABBI ELIEZER:', 'THEY RULED ON LAW', 'BEFORE MOSES'], 80, ['g', 'c', 'r'], 'slam')}
    {CHIP(t, A(7), NX(7), 'RASHI ON LEVITICUS 10:1')}
    {T(t, A(8), wt(8, 'wine', -.1), ['WHAT COMES', 'NEXT'], 120, ['g', 'c'], 'up')}
    {T(t, wt(8, 'wine', -.1), wt(8, 'rashi', -.1), ['NO WINE', 'IN THE TENT'], 120, ['g', 'r'], 'slam')}
    {T(t, wt(8, 'silence', -.3), NX(8), ['AARON WAS', 'REWARDED', 'FOR HIS SILENCE'], 90, ['g', 'c', 'g'], 'slam')}
    {CHIP(t, A(8), NX(8), 'LEVITICUS 10:8–11 · LEV. RABBAH')}
    {T(t, A(9), wt(9, 'greater', -.1), ['RASHI ALSO', 'RECORDS MOSES'], 104, ['g', 'c'], 'up')}
    {T(t, wt(9, 'greater', -.1), NX(9), ['“GREATER THAN', 'I OR YOU”'], 112, ['g', 'r'], 'slam')}
    {T(t, A(10), wt(10, 'korah', -.1), ['READERS SET IT', 'BESIDE OTHERS'], 96, ['g', 'c'], 'up')}
    {T(t, wt(10, 'korah', -.1), wt(10, 'uzzah', -.1), ['KORAH’S', 'CENSERS'], 120, ['g', 'r'], 'slam')}
    {T(t, wt(10, 'uzzah', -.1), NX(10), ['UZZAH', 'AT THE ARK'], 120, ['g', 'r'], 'slam')}
    {CHIP(t, A(10), NX(10), 'NUMBERS 16 · 2 SAMUEL 6')}
    {T(t, A(11), wt(11, 'atonement', -.1), ['LEVITICUS 16'], 126, ['g'], 'up')}
    {T(t, wt(11, 'atonement', -.1), wt(11, 'after', -.1), ['THE DAY', 'OF ATONEMENT'], 120, ['g', 'g'])}
    {T(t, wt(11, 'after', -.1), NX(11), ['“AFTER THE DEATH', 'OF THE TWO SONS”'], 88, ['g', 'r'], 'slam')}
    {CHIP(t, A(11), NX(11), 'LEVITICUS 16:1')}
    {T(t, A(12), wt(12, 'mystery', -.1), ['A SIN? A WARNING?'], 100, ['g', 'r'], 'up')}
    {T(t, wt(12, 'mystery', -.1), NX(12), ['OR A', 'MYSTERY?'], 130, ['g', 'r'], 'slam')}
"""
g=idx("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'"); h=idx("export const StoryCover")
endcard=old[g:h]
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={G174} mode="fit" from={[.5, .5, 1.0]} y={1190} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>LEVITICUS 10:1–2</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>STRANGE</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>FIRE</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>GOD KILLED AARON’S SONS</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>Nadab and Abihu</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+helpers+clips+shots+mid+hits+mid2+old[d:e]+ov+endcard+cover)
