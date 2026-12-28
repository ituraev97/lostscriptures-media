import json
old=open('Story_old.tsx').read()
info=json.load(open('picinfo.json'))
def cut(a,b=None):
    i=old.index(a); j=old.index(b,i) if b else len(old); return old[i:j]
head=cut("import React","const SCH")
SC="const SCH = 'Julius Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;\nconst DORE = 'Gustave Doré, Bible (1866)' + pd;\nconst TIS = 'James Tissot, Old Testament (1904)' + pd;\nconst ROB = 'David Roberts, The Holy Land (1842–49)' + pd;\nconst MC = 'Intolerance (1916)' + pd;\nconst mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });\n"
cr={'t106':('TIS','“Jonathan tastes of the honey” (1 Samuel 14:27)'),
't105':('TIS','“Saul sacrifices the oxen” (1 Samuel 11)'),
't98':('TIS','“Saul meeteth with Samuel” (1 Samuel 9)'),
't102':('TIS','“Saul prophesies with the prophets” (1 Samuel 10)'),
's230':('SCH','“Samuel salbt den Benjaminiten Saul zum König” (Samuel anoints Saul)'),
's232':('SCH','“Saul wird wegen Ungehorsam von Gott verworfen” (Saul rejected for disobedience)'),
's238':('SCH','“Saul will David töten” (Saul tries to kill David)'),
's240':('SCH','“Jonathan und Davids Freundschaft” (Jonathan and David)'),
's246':('SCH','“Saul bei der Wahrsagerin zu Endor” (Saul at Endor, 1 Samuel 28)'),
'b438':('DORE','“Saül lance son javelot contre David” (Saul hurls his spear at David)'),
'b464':('DORE','a battle with fallen riders (Chronicles volume)'),
'r201':('ROB','“Jericho”'),'r213':('ROB','“Wilderness of Engedi”'),'r225':('ROB','“Askelon”'),'r228':('ROB','“Ashdod”')}
cons=SC
for n,(s,c) in cr.items():
    w,h=info[n]; cons+=f"const {n.upper()} = mk('{n}', {w}, {h}, {s} + ' · {c}');\n"
helpers=cut("const A = (i: number","const mc = ")
helpers=helpers.replace("const ft = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to, mode: 'fit', y: 900 });","const ft = (pic: Pic, from: Cam, to: Cam, mx = 0): D => ({ pic, from, to, mode: 'fit', y: 900, mx: mx || undefined });")
clips="""const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, MC + ' · ' + cr, at, mx);
const F1 = (at: number, mx = 3) => mc('f1.mp4', 818, 'a walled city under siege (Babylon set)', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 816, 'towers along a city wall (Babylon set)', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 820, 'a crowd storming a wall (Babylon set)', at, mx), F4 = (at: number, mx = 3) => mc('f4.mp4', 818, 'defenders on a wall under attack', at, mx), F5 = (at: number, mx = 3) => mc('f5.mp4', 818, 'a siege tower at the wall', at, mx), F6 = (at: number, mx = 3) => mc('f6.mp4', 818, 'burning towers', at, mx), F7 = (at: number, mx = 3) => mc('f7.mp4', 812, 'siege towers and a street', at, mx);
"""
shots="""L(0, [ft(T106, [.5, .5, 1.0], [.5, .4, 1.4], 2.2), ft(T105, [.5, .45, 1.0], [.5, .35, 1.5])]);
L(1, [ft(S240, [.3, .5, 1.1], [.4, .45, 1.6], 2.2), ft(R213, [.3, .5, 1.0], [.7, .5, 1.5], 2.2), F1(0, 2.2), ft(B464, [.5, .5, 1.0], [.5, .6, 1.5])]);
L(2, [ft(T102, [.5, .4, 1.0], [.5, .5, 1.5], 2.5), ft(T105, [.5, .3, 1.5], [.5, .4, 1.1], 2.5), ft(S232, [.3, .5, 1.2], [.7, .4, 1.6])]);
L(3, [F5(0, 2.4), ft(T106, [.5, .3, 1.2], [.5, .6, 1.7])]);
L(4, [ft(T106, [.5, .5, 1.1], [.55, .68, 2.3], 3.3), ft(S240, [.65, .35, 1.3], [.65, .35, 2.0])]);
L(5, [ft(B438, [.78, .35, 1.3], [.72, .45, 1.8], 2.6), ft(T106, [.15, .55, 1.6], [.25, .5, 1.3], 2.4), ft(R201, [.3, .5, 1.0], [.7, .5, 1.4])]);
L(6, [ft(R228, [.3, .55, 1.0], [.7, .6, 1.5], 2.5), ft(T105, [.5, .85, 1.6], [.5, .8, 1.9], 2.5), F6(0, 2.5)]);
L(7, [ft(S246, [.3, .5, 1.1], [.4, .5, 1.6], 2.7), ft(S232, [.75, .4, 1.4], [.7, .45, 1.8], 2.7), F2(0, 2.7)]);
L(8, [ft(T102, [.5, .7, 1.4], [.4, .6, 1.8], 2.2), ft(T106, [.5, .5, 1.5], [.5, .55, 2.0], 2.2), F4(0, 2.3)]);
L(9, [ft(B438, [.8, .35, 1.6], [.8, .35, 1.9], 2.5), ft(S238, [.3, .5, 1.1], [.6, .5, 1.5])]);
L(10, [ft(T102, [.5, .5, 1.0], [.65, .35, 1.6], 2.3), F3(2, 2.3), ft(S240, [.5, .5, 1.0], [.5, .5, 1.4], 2.3), ft(T106, [.55, .6, 1.3], [.5, .45, 1.1])]);
L(11, [ft(S240, [.5, .5, 1.3], [.5, .45, 1.8])]);
L(12, [ft(S232, [.5, .5, 1.0], [.5, .5, 1.4], 2.5), ft(T98, [.4, .5, 1.0], [.6, .4, 1.4], 2.5), ft(R213, [.7, .5, 1.1], [.3, .5, 1.5], 2.5), ft(S246, [.5, .3, 1.2], [.7, .4, 1.5])]);
L(13, [ft(S230, [.4, .5, 1.1], [.55, .45, 1.6], 2.9), ft(B438, [.6, .5, 1.0], [.65, .5, 1.3])]);
L(14, [F5(0, 2.2), ft(R225, [.3, .5, 1.0], [.7, .5, 1.3])]);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'the cliffs'], [A(2), 'the vow'], [A(3), 'the honey'], [A(6), 'the silence'], [A(8), 'the lot'], [A(10), 'the people']];
"""
mid2=cut("const SHs = ","const HITS").replace('2 Kings 4 · the Shunammite woman','1 Samuel 14 · Saul’s rash vow')
hits="const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'die'), 18, 6], [wt(0, 'honey'), 14, 6], [wt(2, 'cursed'), 22, 6], [wt(4, 'enlightened'), 16, 6], [wt(6, 'blood'), 18, 6], [wt(7, 'die'), 20, 6], [wt(8, 'falls'), 18, 6], [wt(9, 'jonathan'), 24, 8], [wt(10, 'fall'), 14, 6], [wt(11, 'rescued'), 18, 6], [A(LAST), 24, 8]];\n"
mid3=cut("const shotAt","    {T(t, .25")
titles="""    {T(t, .25, wt(0, 'son', -.1), ['HE ORDERED', 'HIS OWN SON'], 108, ['g', 'r'], 'up')}
    {T(t, wt(0, 'son', -.1), NX(0), ['TO DIE FOR A', 'SPOONFUL OF HONEY'], 88, ['g', 'r'])}
    {CHIP(t, .3, NX(0), '1 SAMUEL 14:43–44')}
    {T(t, A(1), wt(1, 'cliffs', -.1), ['JONATHAN +', 'ONE ARMOR-BEARER'], 92, ['g', 'c'], 'up')}
    {T(t, wt(1, 'cliffs', -.1), NX(1), ['THE CLIFFS OF', 'MICHMASH'], 108, ['g', 'c'])}
    {CHIP(t, A(1), NX(1), '1 SAMUEL 14:4–15')}
    {T(t, A(2), wt(2, 'vow', -.1), ['GOD SAVES', 'ISRAEL'], 108, ['g', 'c'], 'up')}
    {T(t, wt(2, 'vow', -.1), wt(2, 'cursed', -.1), ['SAUL SWEARS', 'A VOW'], 108, ['g', 'r'])}
    {T(t, wt(2, 'cursed', -.1), NX(2), ['“CURSED BE THE MAN', 'THAT EATETH FOOD”'], 76, ['g', 'r'])}
    {CHIP(t, A(2), NX(2), '1 SAMUEL 14:24')}
    {T(t, A(3), wt(3, 'forest', -.1), ['STARVING'], 130, ['r'], 'up')}
    {T(t, wt(3, 'forest', -.1), NX(3), ['HONEY ON', 'THE GROUND'], 108, ['g', 'c'])}
    {CHIP(t, A(3), NX(3), '1 SAMUEL 14:25–26')}
    {T(t, A(4), wt(4, 'dips', -.1), ['HE NEVER HEARD', 'THE CURSE'], 92, ['g', 'r'], 'up')}
    {T(t, wt(4, 'dips', -.1), wt(4, 'hebrew', -.1), ['A ROD IN', 'THE HONEYCOMB'], 96, ['g', 'c'])}
    {T(t, wt(4, 'hebrew', -.1), NX(4), ['HIS EYES', 'LIGHT UP'], 130, ['g', 'g'])}
    {CHIP(t, A(4), NX(4), '1 SAMUEL 14:27')}
    {T(t, A(5), wt(5, 'warns', -.1), ['ELLICOTT:', 'EXHAUSTION FADED'], 92, ['g', 'c'], 'up')}
    {T(t, wt(5, 'warns', -.1), NX(5), ['“MY FATHER HATH', 'TROUBLED THE LAND”'], 80, ['g', 'r'])}
    {CHIP(t, A(5), NX(5), '1 SAMUEL 14:28–29')}
    {T(t, A(6), wt(6, 'slaughters', -.1), ['THAT EVENING'], 110, ['g'], 'up')}
    {T(t, wt(6, 'slaughters', -.1), wt(6, 'sin', -.1), ['MEAT WITH', 'THE BLOOD'], 108, ['g', 'r'])}
    {T(t, wt(6, 'sin', -.1), NX(6), ['A SIN AGAINST', 'THE LAW'], 100, ['g', 'r'])}
    {CHIP(t, A(6), NX(6), '1 SAMUEL 14:32–33')}
    {T(t, A(7), wt(7, 'swears', -.1), ['GOD DOES NOT', 'ANSWER'], 100, ['g', 'r'], 'up')}
    {T(t, wt(7, 'swears', -.1), wt(7, 'nobody', -.1), ['“HE SHALL', 'SURELY DIE”'], 108, ['g', 'r'])}
    {T(t, wt(7, 'nobody', -.1), NX(7), ['NOBODY', 'SPEAKS'], 120, ['g', 'r'])}
    {CHIP(t, A(7), NX(7), '1 SAMUEL 14:37–39')}
    {T(t, A(8), wt(8, 'falls', -.1), ['THEY CAST', 'LOTS'], 120, ['g', 'c'], 'up')}
    {T(t, wt(8, 'falls', -.1), NX(8), ['THE LOT FALLS', 'ON JONATHAN'], 100, ['g', 'r'])}
    {CHIP(t, A(8), NX(8), '1 SAMUEL 14:41–43')}
    {T(t, A(9), NX(9), ['“THOU SHALT SURELY', 'DIE, JONATHAN”'], 84, ['g', 'r'], 'slam')}
    {CHIP(t, A(9), NX(9), '1 SAMUEL 14:44')}
    {T(t, A(10), wt(10, 'shall', -.1), ['THE PEOPLE', 'CRY OUT'], 108, ['g', 'c'], 'up')}
    {T(t, wt(10, 'shall', -.1), wt(10, 'liveth', -.1), ['“SHALL JONATHAN', 'DIE?”'], 100, ['g', 'c'])}
    {T(t, wt(10, 'liveth', -.1), NX(10), ['NOT ONE HAIR', 'SHALL FALL'], 100, ['g', 'g'])}
    {CHIP(t, A(10), NX(10), '1 SAMUEL 14:45')}
    {T(t, A(11), NX(11), ['THE PEOPLE', 'RESCUED HIM'], 108, ['g', 'g'], 'up')}
    {T(t, A(12), wt(12, 'echoes', -.1), ['JOSEPHUS', 'TELLS IT TOO'], 108, ['g', 'c'], 'up')}
    {T(t, wt(12, 'echoes', -.1), wt(12, 'ellicott', -.1), ['JEPHTHAH’S VOW', 'JUDGES 11'], 100, ['g', 'r'])}
    {T(t, wt(12, 'ellicott', -.1), NX(12), ['SCRUPULOUS,', 'YET CARELESS'], 110, ['g', 'c'])}
    {T(t, A(13), NX(13), ['WOULD YOU HAVE', 'STOPPED HIM?'], 108, ['g', 'r'], 'up')}
"""
k=cut("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'","export const StoryCover")
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={T106} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>1 SAMUEL 14:44</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 136, lineHeight: 1.04, whiteSpace: 'nowrap' }}>DIE FOR</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 168, lineHeight: 1.04, whiteSpace: 'nowrap' }}>HONEY</div>
  <div style={{ ...abs(30, 810, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 60, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>THE KING’S OWN SON</div>
  <div style={{ ...abs(90, 895, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“cursed be the man that eateth any food”</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+helpers+clips+shots+mid2+hits+mid3+titles+k+cover)
