import json
P=json.load(open('pics.json'))
old=open('Story_old.tsx').read()
def cut(a,b=None,incl=False):
    i=old.index(a); j=old.index(b,i) if b else len(old)
    return old[i:j]
head=old[:old.index("const DOR =")]
defs=[('t_lodging','TO'),('t_vision','TO'),('t_nativity','TO'),('t_gloria','TO'),('t_adore','TO'),('t_goodshep','TO'),('d_nativity','DOR'),('s_david','SCH'),('r_beth','ROB')]
cr={'t_lodging':'“Saint Joseph seeks a lodging at Bethlehem”','t_vision':'“The Vision of Saint Joseph”','t_nativity':'“The Nativity of Our Lord and Saviour Jesus Christ”','t_gloria':'“Gloria in Excelsis Deo”','t_adore':'“The Adoration of the Shepherds”','t_goodshep':'“The Good Shepherd”','d_nativity':'“The Nativity”','s_david':'“Davids erste Salbung zum König”','r_beth':'“Bethlehem”'}
cons="const DOR = 'Gustave Doré, Bible Gallery' + pd;\nconst SCH = 'Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;\nconst ROB = 'David Roberts, The Holy Land (1842–49)' + pd;\nconst mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: 'tx_' + n + '.jpg', w, h, bg: 'tx_' + n + '_bg.jpg', credit });\nconst TO = 'James Tissot, Life of Our Saviour (1899)' + pd;\nconst MC = 'From the Manger to the Cross (1912)' + pd;\n"
for n,s in defs:
    p=P[n]; cons+=f"const {n.upper()} = mk('{n}', {p['w']}, {p['h']}, {s} + ' · {cr[n]}');\n"
mid1=cut("const A = (i: number","const MC_SH")
clips="""const cl2 = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, MC + ' · ' + cr, at, mx);
const F1 = (at: number) => cl2('mc_flock1.mp4', 730, 'shepherds and sheep at night', at), F2 = (at: number) => cl2('mc_flock2.mp4', 734, 'shepherds and sheep at night', at), F3 = (at: number) => cl2('mc_flock3.mp4', 738, 'shepherds on a hillside at night', at);
const MG = (at: number) => cl2('mc_manger.mp4', 726, 'Mary and Joseph at the manger', at), CV = (at: number) => cl2('mc_cave.mp4', 730, 'the stable', at);
const V1 = (at: number) => cl2('mc_visit1.mp4', 724, 'the shepherds visit the manger', at), V2 = (at: number) => cl2('mc_visit2.mp4', 728, 'the shepherds visit the manger', at);
"""
shots="""L(0, [F3(0), ft(T_ADORE, [.5, .5, 1.0], [.45, .4, 1.4]), ft(D_NATIVITY, [.5, .4, 1.0], [.7, .35, 1.5])]);
L(1, [ft(D_NATIVITY, [.85, .3, 1.5], [.9, .35, 1.9])]);
L(2, [ft(T_LODGING, [.5, .3, 1.0], [.5, .6, 1.3]), ft(R_BETH, [.3, .5, 1.0], [.7, .45, 1.5])]);
L(3, [MG(0), ft(T_NATIVITY, [.5, .5, 1.0], [.45, .6, 1.4]), MG(3)]);
L(4, [ft(T_LODGING, [.5, .7, 1.4], [.5, .45, 1.2]), CV(0), ft(R_BETH, [.7, .5, 1.1], [.3, .5, 1.5])]);
L(5, [F1(0), F1(3), F2(0)]);
L(6, [ft(T_VISION, [.5, .3, 1.0], [.5, .25, 1.4]), F2(3), ft(T_VISION, [.5, .8, 1.3], [.45, .7, 1.5])]);
L(7, [ft(T_GLORIA, [.5, .5, 1.0], [.4, .45, 1.5]), F3(3), ft(T_VISION, [.5, .2, 1.1], [.5, .3, 1.6])]);
L(8, [ft(T_NATIVITY, [.5, .5, 1.0], [.55, .6, 1.6]), MG(6), ft(T_ADORE, [.5, .55, 1.0], [.45, .6, 1.5])]);
L(9, [ft(T_GLORIA, [.35, .35, 1.2], [.55, .45, 1.6]), F3(6), ft(T_VISION, [.5, .25, 1.0], [.5, .2, 1.5])]);
L(10, [V1(0), ft(T_ADORE, [.3, .5, 1.3], [.7, .5, 1.5]), V1(3)]);
L(11, [ft(D_NATIVITY, [.3, .55, 1.4], [.35, .5, 1.8]), V2(0), ft(T_ADORE, [.5, .5, 1.0], [.5, .45, 1.3])]);
L(12, [ft(T_GOODSHEP, [.5, .3, 1.0], [.5, .55, 1.3]), ft(D_NATIVITY, [.8, .35, 1.5], [.75, .4, 1.8]), F1(6)]);
L(13, [F2(6), ft(T_GOODSHEP, [.5, .8, 1.2], [.5, .5, 1.1]), F3(9)]);
L(14, [ft(S_DAVID, [.35, .5, 1.0], [.7, .45, 1.5]), ft(R_BETH, [.5, .5, 1.0], [.4, .4, 1.5]), ft(S_DAVID, [.8, .5, 1.3], [.55, .5, 1.1])]);
L(15, [ft(R_BETH, [.6, .35, 1.2], [.35, .35, 1.6]), F1(9), F2(9)]);
L(16, [V2(4), ft(T_ADORE, [.5, .5, 1.0], [.6, .55, 1.4]), ft(D_NATIVITY, [.5, .5, 1.0], [.5, .4, 1.3])]);
L(17, [ft(T_GOODSHEP, [.5, .4, 1.0], [.5, .55, 1.4])]);
L(18, [ft(D_NATIVITY, [.5, .5, 1.0], [.45, .4, 1.3])]);
L(19, [ft(T_GLORIA, [.5, .5, 1.0], [.5, .5, 1.2])]);
const CH: [number, string][] = [[0, 'the night'], [A(2), 'Bethlehem'], [A(5), 'the field'], [A(7), 'good news'], [A(10), 'the visit'], [A(12), 'why shepherds'], [A(16), 'what Luke says']];
"""
mid2=cut("const SHs = ","const HITS").replace('Genesis 22 · the test','Luke 2 · the shepherds')
hits="const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'born'), 18, 6], [wt(0, 'shepherds'), 18, 6], [wt(1, 'them'), 16, 6], [wt(6, 'angel'), 20, 6], [wt(7, 'fear'), 18, 6], [wt(8, 'manger'), 16, 6], [wt(9, 'glory'), 16, 6], [wt(12, 'why'), 16, 6], [wt(15, 'inference'), 16, 6], [wt(16, 'trough'), 16, 6], [A(LAST), 14, 6]];\n"
mid3=cut("const shotAt","    {T(t, .25")
titles="""    {T(t, .25, wt(0, 'priests', -.1), ['THE FIRST', 'TO HEAR'], 104, ['g', 'r'], 'up')}
    {CHIP(t, .3, NX(0), 'LUKE 2:8–20')}
    {T(t, wt(0, 'priests', -.1), wt(0, 'shepherds', -.1), ['NOT PRIESTS', 'NOT KINGS'], 100, ['c', 'g'])}
    {T(t, wt(0, 'shepherds', -.1), NX(0), ['SHEPHERDS'], 120, ['g'])}
    {T(t, A(1), NX(1), ['WHY', 'THEM?'], 150, ['g', 'r'])}
    {T(t, A(2), wt(2, 'bethlehem', -.1), ['THE CENSUS'], 120, ['g'], 'up')}
    {T(t, wt(2, 'bethlehem', -.1), NX(2), ['BETHLEHEM', 'CITY OF DAVID'], 100, ['g', 'c'])}
    {T(t, A(3), wt(3, 'lays', -.1), ['BORN IN', 'BETHLEHEM'], 100, ['g', 'c'], 'up')}
    {T(t, wt(3, 'lays', -.1), wt(3, 'because', -.1), ['LAID IN', 'A MANGER'], 108, ['g', 'r'])}
    {T(t, wt(3, 'because', -.1), NX(3), ['“NO ROOM', 'IN THE INN”'], 104, ['g', 'c'])}
    {T(t, A(4), wt(4, 'luke', -.1), ['“INN” =', 'KATALUMA'], 112, ['g', 'r'], 'up')}
    {T(t, wt(4, 'luke', -.1), wt(4, 'some', -.1), ['LUKE 22:11', 'THE GUEST ROOM'], 92, ['c', 'g'])}
    {T(t, wt(4, 'some', -.1), NX(4), ['A CROWDED', 'FAMILY HOME?'], 100, ['g', 'c'])}
    {T(t, A(5), NX(5), ['SHEPHERDS', 'WATCHING', 'BY NIGHT'], 96, ['g', 'g', 'c'], 'up')}
    {CHIP(t, A(5), NX(5), 'LUKE 2:8')}
    {T(t, A(6), wt(6, 'they', -.1), ['AN ANGEL', 'OF THE LORD'], 100, ['g', 'c'], 'up')}
    {T(t, wt(6, 'they', -.1), NX(6), ['“SORE', 'AFRAID”'], 120, ['r', 'g'])}
    {T(t, A(7), wt(7, 'behold', -.1), ['“FEAR NOT”'], 130, ['g'], 'up')}
    {T(t, wt(7, 'behold', -.1), wt(7, 'unto', -.1), ['“GOOD TIDINGS', 'OF GREAT JOY”'], 90, ['g', 'c'])}
    {T(t, wt(7, 'unto', -.1), NX(7), ['“UNTO YOU IS BORN', 'A SAVIOUR”'], 80, ['g', 'c'])}
    {CHIP(t, A(7), NX(7), 'LUKE 2:10–11')}
    {T(t, A(8), wt(8, 'not', -.1), ['THE SIGN'], 140, ['g'], 'up')}
    {T(t, wt(8, 'not', -.1), wt(8, 'babe', -.1), ['NOT A PALACE'], 104, ['r'])}
    {T(t, wt(8, 'babe', -.1), NX(8), ['A BABY', 'IN A MANGER'], 108, ['g', 'c'])}
    {T(t, A(9), wt(9, 'glory', -.1), ['THE HEAVENLY', 'HOST'], 108, ['g', 'c'], 'up')}
    {T(t, wt(9, 'glory', -.1), NX(9), ['“GLORY TO GOD', 'IN THE HIGHEST”'], 88, ['g', 'c'])}
    {CHIP(t, A(9), NX(9), 'LUKE 2:13–14')}
    {T(t, A(10), wt(10, 'they', -.1), ['“LET US NOW GO', 'EVEN UNTO', 'BETHLEHEM”'], 84, ['g', 'g', 'c'], 'up')}
    {T(t, wt(10, 'they', -.1), NX(10), ['THEY CAME', 'WITH HASTE'], 108, ['g', 'r'])}
    {T(t, A(11), wt(11, 'but', -.1), ['ALL', 'WONDERED'], 118, ['g', 'c'], 'up')}
    {T(t, wt(11, 'but', -.1), NX(11), ['MARY PONDERED', 'IT IN HER HEART'], 88, ['g', 'c'])}
    {T(t, A(12), wt(12, 'popular', -.1), ['SO WHY', 'SHEPHERDS?'], 112, ['g', 'r'], 'up')}
    {T(t, wt(12, 'popular', -.1), wt(12, 'scholar', -.1), ['“DESPISED', 'OUTCASTS”?'], 104, ['r', 'g'])}
    {T(t, wt(12, 'scholar', -.1), NX(12), ['JOACHIM', 'JEREMIAS'], 112, ['g', 'c'])}
    {T(t, A(13), wt(13, 'moses', -.1), ['MUCH OF IT:', 'THE LATER TALMUD'], 88, ['c', 'g'], 'up')}
    {T(t, wt(13, 'moses', -.1), NX(13), ['MOSES AND DAVID', 'WERE SHEPHERDS'], 86, ['g', 'c'])}
    {T(t, A(14), wt(14, 'micah', -.1), ['DAVID’S', 'TOWN'], 120, ['g', 'c'], 'up')}
    {T(t, wt(14, 'micah', -.1), NX(14), ['MICAH 5:2', 'A RULER FROM', 'BETHLEHEM'], 88, ['c', 'g', 'g'])}
    {T(t, A(15), wt(15, 'that', -.1), ['EDERSHEIM’S', 'GUESS'], 104, ['g', 'c'], 'up')}
    {T(t, wt(15, 'that', -.1), wt(15, 'mishnah', -.1), ['AN INFERENCE,', 'NOT A FACT'], 92, ['g', 'r'])}
    {T(t, wt(15, 'mishnah', -.1), NX(15), ['MISHNAH:', 'A BOUNDARY', 'MARKER'], 92, ['c', 'g', 'g'])}
    {T(t, A(16), wt(16, 'news', -.1), ['WHAT LUKE', 'SAYS'], 112, ['g', 'c'], 'up')}
    {T(t, wt(16, 'news', -.1), wt(16, 'sign', -.1), ['NEWS FIRST TO', 'WORKING PEOPLE'], 88, ['g', 'c'])}
    {T(t, wt(16, 'sign', -.1), NX(16), ['AN ORDINARY', 'BABY'], 104, ['g', 'r'])}
    {T(t, A(17), NX(17), ['“THE GOOD', 'SHEPHERD”'], 108, ['g', 'c'], 'up')}
    {CHIP(t, A(17), NX(17), 'JOHN 10:11')}
    {T(t, A(18), NX(18), ['WHY', 'SHEPHERDS?'], 118, ['g', 'r'], 'up')}
"""
k=cut("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'","export const StoryCover")
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={T_ADORE} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>LUKE 2 · CHRISTMAS NIGHT</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>FIRST TO</div>
  <div style={{ ...abs(30, 625, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>KNOW</div>
  <div style={{ ...abs(30, 825, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>WHY SHEPHERDS?</div>
  <div style={{ ...abs(90, 915, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“keeping watch over their flock by night”</div>
</AbsoluteFill>;
"""
out=head+cons+mid1+clips+shots+mid2+hits+mid3+titles+k+cover
open('proj/src/Story.tsx','w').write(out)
