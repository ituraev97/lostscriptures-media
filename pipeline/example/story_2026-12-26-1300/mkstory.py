import json
P=json.load(open('pics.json'))
old=open('Story_old.tsx').read()
def cut(a,b=None):
    i=old.index(a); j=old.index(b,i) if b else len(old); return old[i:j]
head=old[:old.index("const T_JONATHAN")]
cr={'d40':('DOR','“Jérémie”'),'d46':('DOR','“Jérémie dicte ses prophéties à Baruch”'),'d52':('DOR','“Deuil de Jérusalem après sa ruine”'),'d58':('DOR','“Baruch”'),'d64':('DOR','“Ézéchiel prophétisant”'),'d28':('DOR','“Isaïe voit en songe Babylone détruite”'),
't348':('TO','“By the waters of Babel”'),'t349':('TO','“I will worship toward the temple”'),'t350':('TO','“Jeremiah”'),'t352':('TO','“Baruch”'),'t357':('TO','“Ezekiel”'),'t358':('TO','“Daniel and the young men”'),'t360':('TO','“The statue of Nebuchadnezzar”'),
'r65':('ROB','“Jerusalem, from the road leading to Bethany”'),'r71':('ROB','“Mosque of Omar, on the ancient site of the Temple”'),'r77':('ROB','“Jerusalem from the South”'),'r113':('ROB','“Jerusalem from the North”'),'r101':('ROB','“Jerusalem from the Mount of Olives”'),'r92':('ROB','“The Golden Gate”'),'r56':('ROB','“Damascus Gate”'),'r86':('ROB','“The Tower of David”')}
cons="const IN = 'Intolerance (1916)' + pd;\n"
for n,(s,c) in cr.items():
    p=P[n]; cons+=f"const {n.upper()} = mk('{n}', {p['w']}, {p['h']}, {s} + ' · {c}');\n"
mid1=cut("const A = (i: number","const cl2")
clips="""const cl2 = (f: string, cr: string, at: number, mx = 3): D => cl(f, 720, MC + ' · ' + cr, at, mx);
const cl3 = (f: string, cr: string, at: number, mx = 3): D => cl(f, 720, IN + ' · ' + cr, at, mx);
const ST = (at: number) => cl2('mc_street.mp4', 'pilgrims on the road', at, 2.6), HL = (at: number) => cl2('mc_hill.mp4', 'travelers on a hillside road', at), DR = (at: number) => cl2('mc_door.mp4', 'robed men in conversation', at);
const KG = (at: number, mx = 3) => cl3('in_king.mp4', 'a Babylonian court scene', at, mx), HA = (at: number, mx = 3) => cl3('in_hall.mp4', 'a Babylonian throne hall', at, mx), SG = (at: number, mx = 3.2) => cl3('in_siege.mp4', 'siege towers of the Babylon set', at, mx);
"""
shots="""L(0, [ft(T357, [.5, .22, 1.8], [.5, .2, 2.3]), ft(D52, [.4, .5, 1.0], [.6, .45, 1.3])]);
L(1, [ft(D40, [.5, .4, 1.0], [.5, .35, 1.4]), ft(D64, [.5, .4, 1.0], [.5, .3, 1.4])]);
L(2, [ft(R65, [.3, .5, 1.0], [.7, .5, 1.3]), KG(0, 2.6), ft(T360, [.5, .5, 1.0], [.5, .35, 1.5])]);
L(3, [HA(0, 2.8), ft(T358, [.5, .5, 1.0], [.5, .4, 1.5]), ft(R101, [.3, .5, 1.0], [.7, .5, 1.4])]);
L(4, [SG(0, 2.4), ft(R77, [.3, .5, 1.0], [.7, .5, 1.4]), ft(D52, [.45, .6, 1.2], [.55, .4, 1.6])]);
L(5, [ft(T350, [.5, .35, 1.0], [.5, .25, 1.5]), ft(D46, [.5, .4, 1.0], [.45, .3, 1.5]), ft(T349, [.5, .5, 1.0], [.5, .6, 1.3])]);
L(6, [ft(D46, [.5, .22, 1.9], [.5, .2, 2.3]), DR(0)]);
L(7, [ft(D64, [.5, .35, 1.0], [.5, .25, 1.6]), ft(T357, [.5, .5, 1.0], [.5, .3, 1.5])]);
L(8, [ft(D64, [.3, .6, 1.2], [.7, .6, 1.5]), ft(D40, [.5, .25, 1.6], [.5, .3, 1.9])]);
L(9, [ft(R56, [.5, .5, 1.0], [.5, .4, 1.4]), HL(0), ft(R92, [.4, .5, 1.1], [.6, .45, 1.5])]);
L(10, [ft(R113, [.3, .5, 1.0], [.7, .5, 1.4]), ft(R65, [.7, .55, 1.1], [.35, .5, 1.5])]);
L(11, [KG(3, 2.6), ft(T360, [.5, .3, 1.5], [.5, .55, 1.2]), ft(T357, [.5, .2, 2.2], [.5, .2, 2.7])]);
L(12, [ft(T348, [.2, .5, 1.1], [.8, .5, 1.4]), ST(0), ft(D28, [.3, .5, 1.1], [.7, .5, 1.4])]);
L(13, [ft(D64, [.5, .3, 1.1], [.5, .25, 1.6]), ft(D40, [.45, .45, 1.0], [.5, .35, 1.4]), ft(D46, [.4, .5, 1.1], [.55, .4, 1.5])]);
L(14, [ft(D58, [.5, .5, 1.0], [.55, .4, 1.4]), ft(T352, [.5, .4, 1.0], [.5, .3, 1.4]), ft(R71, [.5, .5, 1.0], [.4, .4, 1.4])]);
L(15, [ft(R86, [.4, .5, 1.0], [.6, .45, 1.4]), ft(T352, [.5, .3, 1.1], [.5, .25, 1.5]), ft(R101, [.5, .45, 1.1], [.3, .5, 1.5]), ft(D46, [.35, .55, 1.3], [.5, .35, 1.7])]);
L(16, [ft(R77, [.55, .4, 1.3], [.45, .35, 1.8]), ft(R113, [.4, .45, 1.1], [.6, .5, 1.5]), ft(T349, [.5, .3, 1.2], [.5, .4, 1.5])]);
L(17, [ft(D52, [.5, .4, 1.1], [.5, .55, 1.5]), ft(T360, [.5, .35, 1.1], [.5, .3, 1.6])]);
L(18, [ft(R71, [.5, .5, 1.0], [.5, .45, 1.2])]);
const CH: [number, string][] = [[0, 'the claim'], [A(2), 'the last king'], [A(4), 'the siege'], [A(6), 'two prophecies'], [A(9), 'the flight'], [A(11), 'Riblah'], [A(15), 'the evidence']];
"""
mid2=cut("const SHs = ","const HITS").replace('Mark 2 · the sabbath','Zedekiah · 2 Kings 25')
hits="const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'then'), 18, 6], [wt(1, 'both'), 14, 6], [wt(4, 'famine'), 14, 6], [wt(6, 'eye'), 18, 6], [wt(7, 'not'), 16, 6], [wt(8, 'contradiction'), 14, 6], [wt(9, 'broken'), 18, 6], [wt(10, 'caught'), 16, 6], [wt(11, 'sons'), 18, 6], [wt(11, 'sight'), 20, 6], [wt(12, 'fetters'), 14, 6], [wt(13, 'never'), 16, 6], [wt(15, 'seals'), 12, 6], [A(LAST), 14, 6]];\n"
mid3=cut("const shotAt","    {T(t, .25")
titles="""    {T(t, .25, wt(0, 'then', -.1), ['HE SAW', 'HIS SONS DIE'], 110, ['g', 'r'], 'up')}
    {T(t, wt(0, 'then', -.1), NX(0), ['THEN HE SAW', 'NOTHING'], 112, ['g', 'r'])}
    {CHIP(t, .3, NX(0), 'ZEDEKIAH · 2 KINGS 25')}
    {T(t, A(1), wt(1, 'and', -.1), ['TWO PROPHETS.', 'ONE KING.'], 110, ['g', 'r'], 'up')}
    {T(t, wt(1, 'and', -.1), NX(1), ['BOTH CAME', 'TRUE'], 120, ['g', 'c'])}
    {T(t, A(2), wt(2, 'nebuchadnezzar', -.1), ['THE LAST KING', 'OF JUDAH'], 100, ['g', 'c'], 'up')}
    {T(t, wt(2, 'nebuchadnezzar', -.1), wt(2, 'changed', -.1), ['PUT ON THE THRONE', 'BY BABYLON'], 84, ['g', 'r'])}
    {T(t, wt(2, 'changed', -.1), NX(2), ['RENAMED', 'MATTANIAH'], 104, ['c', 'g'])}
    {CHIP(t, A(2), NX(2), '2 KINGS 24:17')}
    {T(t, A(3), wt(3, 'five', -.1), ['THE BABYLONIAN', 'CHRONICLE'], 100, ['g', 'c'], 'up')}
    {T(t, wt(3, 'five', -.1), wt(3, 'that', -.1), ['597 B.C.:', 'JERUSALEM FALLS'], 100, ['g', 'r'])}
    {T(t, wt(3, 'that', -.1), NX(3), ['“A KING OF', 'HIS OWN CHOICE”'], 92, ['g', 'c'])}
    {T(t, A(4), wt(4, 'babylon', -.1), ['THE REBEL'], 130, ['r'], 'up')}
    {T(t, wt(4, 'babylon', -.1), wt(4, 'famine', -.1), ['SIEGE OF', 'JERUSALEM'], 104, ['g', 'c'])}
    {T(t, wt(4, 'famine', -.1), NX(4), ['FAMINE.', 'NO BREAD.'], 110, ['r', 'g'])}
    {CHIP(t, A(4), NX(4), '2 KINGS 25:1–3')}
    {T(t, A(5), wt(5, 'but', -.1), ['“SURRENDER,', 'AND LIVE”'], 104, ['g', 'c'], 'up')}
    {T(t, wt(5, 'but', -.1), wt(5, 'met', -.1), ['HE FEARED HIS', 'OWN OFFICIALS'], 92, ['g', 'r'])}
    {T(t, wt(5, 'met', -.1), NX(5), ['A SECRET', 'MEETING'], 110, ['c', 'g'])}
    {CHIP(t, A(5), NX(5), 'JEREMIAH 37–38')}
    {T(t, A(6), NX(6), ['“EYE TO EYE”'], 130, ['g'], 'up')}
    {CHIP(t, A(6), NX(6), 'JEREMIAH 32:4 · 34:3')}
    {T(t, A(7), wt(7, 'said', -.1), ['EZEKIEL,', 'IN BABYLON'], 104, ['g', 'c'], 'up')}
    {T(t, wt(7, 'said', -.1), wt(7, 'yet', -.1), ['“I WILL BRING HIM', 'TO BABYLON”'], 88, ['g', 'c'])}
    {T(t, wt(7, 'yet', -.1), NX(7), ['“YET SHALL HE', 'NOT SEE IT”'], 96, ['g', 'r'])}
    {CHIP(t, A(7), NX(7), 'EZEKIEL 12:13')}
    {T(t, A(8), wt(8, 'it', -.1), ['SEE BABYLON.', 'NOT SEE BABYLON.'], 84, ['g', 'r'], 'up')}
    {T(t, wt(8, 'it', -.1), NX(8), ['A CONTRADICTION?'], 100, ['c'])}
    {T(t, A(9), wt(9, 'slipped', -.1), ['THE WALL', 'IS BROKEN'], 110, ['g', 'r'], 'up')}
    {T(t, wt(9, 'slipped', -.1), wt(9, 'through', -.1), ['FLIGHT', 'BY NIGHT'], 110, ['g', 'c'])}
    {T(t, wt(9, 'through', -.1), NX(9), ['THE GATE BETWEEN', 'TWO WALLS'], 88, ['c', 'g'])}
    {CHIP(t, A(9), NX(9), 'JEREMIAH 39:4')}
    {T(t, A(10), wt(10, 'his', -.1), ['CAUGHT AT', 'JERICHO'], 110, ['r', 'g'], 'up')}
    {T(t, wt(10, 'his', -.1), NX(10), ['HIS ARMY', 'SCATTERED'], 104, ['g', 'c'])}
    {T(t, A(11), wt(11, 'passed', -.1), ['RIBLAH'], 130, ['g'], 'up')}
    {T(t, wt(11, 'passed', -.1), wt(11, "zedekiah's", -.1), ['JUDGMENT'], 112, ['r'])}
    {T(t, wt(11, "zedekiah's", -.1), wt(11, 'and', -.1), ['HIS SONS,', 'BEFORE HIS EYES'], 92, ['g', 'r'])}
    {T(t, wt(11, 'and', -.1), NX(11), ['THE LAST THING', 'HE SAW'], 96, ['r', 'g'])}
    {CHIP(t, A(11), NX(11), 'JEREMIAH 52:9–11')}
    {T(t, A(12), wt(12, 'led', -.1), ['BRONZE', 'FETTERS'], 118, ['g', 'c'], 'up')}
    {T(t, wt(12, 'led', -.1), wt(12, 'prison', -.1), ['LED TO', 'BABYLON'], 112, ['g', 'c'])}
    {T(t, wt(12, 'prison', -.1), NX(12), ['IN PRISON UNTIL', 'HE DIED'], 92, ['r', 'g'])}
    {T(t, A(13), wt(13, 'and', -.1), ['HE SAW HIM,', 'EYE TO EYE'], 104, ['g', 'c'], 'up')}
    {T(t, wt(13, 'and', -.1), wt(13, 'as', -.1), ['HE NEVER SAW', 'BABYLON'], 100, ['g', 'r'])}
    {T(t, wt(13, 'as', -.1), NX(13), ['BOTH PROPHECIES', 'CAME TRUE'], 96, ['g', 'c'])}
    {T(t, A(14), wt(14, 'believers', -.1), ['SKEPTICS:', 'POLISHED AFTER', 'THE EVENTS'], 84, ['c', 'g', 'g'], 'up')}
    {T(t, wt(14, 'believers', -.1), NX(14), ['BELIEVERS:', 'A WARNING', 'FULFILLED'], 90, ['c', 'g', 'g'])}
    {T(t, A(15), wt(15, 'jehucal', -.1), ['ARCHAEOLOGY'], 112, ['g'], 'up')}
    {T(t, wt(15, 'jehucal', -.1), wt(15, 'officials', -.1), ['SEALS OF JEHUCAL', '& GEDALIAH'], 84, ['g', 'c'])}
    {T(t, wt(15, 'officials', -.1), wt(15, 'mazar', -.1), ['OFFICIALS IN', 'JEREMIAH 38'], 92, ['c', 'g'])}
    {T(t, wt(15, 'mazar', -.1), wt(15, 'others', -.1), ['EILAT MAZAR', 'LINKED THEM'], 96, ['g', 'c'])}
    {T(t, wt(15, 'others', -.1), NX(15), ['OTHERS: THE NAMES', 'WERE COMMON'], 84, ['g', 'r'])}
    {T(t, A(16), wt(16, 'we', -.1), ['THE LACHISH', 'LETTERS'], 104, ['g', 'c'], 'up')}
    {T(t, wt(16, 'we', -.1), wt(16, 'many', -.1), ['“WE CANNOT SEE', 'AZEKAH”'], 92, ['g', 'r'])}
    {T(t, wt(16, 'many', -.1), NX(16), ['AZEKAH HAD', 'FALLEN?'], 104, ['c', 'g'])}
    {T(t, A(17), wt(17, 'or', -.1), ['FATE…?'], 140, ['g'], 'up')}
    {T(t, wt(17, 'or', -.1), NX(17), ['OR A KING WHO', 'TRUSTED NEITHER?'], 92, ['g', 'r'])}
"""
k=cut("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'","export const StoryCover")
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={T357} mode="fit" from={[.5, .3, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>ZEDEKIAH · 2 KINGS 25</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 118, lineHeight: 1.04, whiteSpace: 'nowrap' }}>SEE BABYLON</div>
  <div style={{ ...abs(30, 610, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 118, lineHeight: 1.04, whiteSpace: 'nowrap' }}>NEVER SEE IT</div>
  <div style={{ ...abs(30, 800, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 56, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>TWO PROPHETS, ONE KING</div>
  <div style={{ ...abs(90, 890, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“yet shall he not see it, though he shall die there”</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+mid1+clips+shots+mid2+hits+mid3+titles+k+cover)
