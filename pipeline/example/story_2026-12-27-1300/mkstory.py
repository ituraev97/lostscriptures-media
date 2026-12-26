import json,re
P=json.load(open('pics.json'))
s=open('Story_prev.tsx').read()
def seg(a,b):
    i=s.index(a); j=s.index(b,i); return i,j
# constants
i,j=seg("const D_GETH","const A = (i: number")
cr={'d_baruch':('DOR','“Baruch” (Doré Bible Gallery)'),'d_cedars':('DOR','“The Cedars Destined for the Temple”'),'d_senn':('DOR','“The Destruction of Sennacherib’s Host”'),'d_furn':('DOR','“The Fiery Furnace”'),'d_belsh':('DOR','“Belshazzar’s Feast”'),
't_baruch':('TO','“Baruch”'),'t_jerem':('TO','“Jeremiah”'),'t_babel':('TO','“By the Waters of Babel”'),
'r_omar':('ROB','“The Mosque of Omar, on the ancient site of the Temple”'),'r_beth':('ROB','“Jerusalem, from the road leading to Bethany”'),'r_south':('ROB','“Jerusalem from the South”'),'r_damas':('ROB','“Damascus Gate”'),'r_tower':('ROB','“The Tower of David”'),'r_golden':('ROB','“The Golden Gate”'),'r_olives':('ROB','“Jerusalem from the Mount of Olives”'),'r_north':('ROB','“Jerusalem from the North”')}
cons="const TO = 'James Tissot, Old Testament (1904)' + pd;\nconst IN = 'Intolerance (1916)' + pd;\n"
for n,(sr,c) in cr.items():
    p=P[n]; cons+=f"const {n.upper()} = mk('{n}', {p['w']}, {p['h']}, {sr} + ' · {c}');\n"
s=s[:i]+cons+s[j:]
# remove old TL / MC consts lines if present
s=re.sub(r"const TL = .*\n","",s); s=re.sub(r"const MC = .*\n","",s)
s=s.replace("const mk = (n","const mk = (n")
# shots
i,j=seg("const mc = (f: string","const SHs = ")
shots="""const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, IN + ' · ' + cr, at, mx);
const B1 = (at: number, mx = 3) => mc('b1.mp4', 818, 'the walls of Babylon', at, mx), B2 = (at: number, mx = 3) => mc('b2.mp4', 812, 'siege towers before Babylon', at, mx), B3 = (at: number, mx = 3) => mc('b3.mp4', 818, 'a market street of Babylon', at, mx), B4 = (at: number, mx = 3) => mc('b4.mp4', 820, 'a court of Babylon', at, mx), B5 = (at: number, mx = 3) => mc('b5.mp4', 818, 'the army of Babylon', at, mx), B6 = (at: number, mx = 3) => mc('b6.mp4', 864, 'smoke over a Babylonian court', at, mx);
L(0, [ft(D_FURN, [.5, .7, 1.0], [.5, .75, 1.5]), ft(T_BARUCH, [.5, .3, 1.1], [.5, .55, 1.6])]);
L(1, [ft(R_OMAR, [.7, .5, 1.0], [.4, .45, 1.5])]);
L(2, [B1(0, 2.4), ft(D_BELSH, [.3, .5, 1.0], [.65, .5, 1.5])]);
L(3, [ft(T_JEREM, [.5, .2, 1.1], [.5, .4, 1.6]), ft(D_BARUCH, [.5, .4, 1.0], [.5, .55, 1.5])]);
L(4, [ft(D_CEDARS, [.4, .5, 1.0], [.6, .45, 1.5])]);
L(5, [ft(R_DAMAS, [.5, .5, 1.0], [.5, .45, 1.3])]);
L(6, [B3(0, 2.6), ft(D_FURN, [.5, .6, 1.1], [.5, .7, 1.6])]);
L(7, [ft(D_FURN, [.3, .75, 1.2], [.7, .8, 1.7]), B6(0, 3.0), ft(T_BARUCH, [.5, .6, 1.0], [.5, .2, 1.5])]);
L(8, [B4(0, 3.4), ft(D_BELSH, [.7, .5, 1.1], [.3, .55, 1.6])]);
L(9, [ft(R_BETH, [.3, .5, 1.0], [.7, .5, 1.5])]);
L(10, [ft(D_BARUCH, [.5, .35, 1.0], [.5, .5, 1.5]), ft(R_OLIVES, [.7, .5, 1.0], [.3, .5, 1.5])]);
L(11, [B2(0, 3.4), ft(T_BABEL, [.3, .5, 1.0], [.7, .5, 1.5]), B5(0, 3.4)]);
L(12, [ft(R_SOUTH, [.3, .5, 1.0], [.7, .5, 1.5]), ft(T_JEREM, [.5, .7, 1.0], [.5, .3, 1.6])]);
L(13, [ft(R_TOWER, [.5, .4, 1.0], [.5, .35, 1.5]), ft(R_NORTH, [.3, .5, 1.0], [.7, .5, 1.4]), ft(T_BARUCH, [.5, .25, 1.0], [.5, .5, 1.5])]);
L(14, [ft(R_GOLDEN, [.5, .5, 1.0], [.5, .45, 1.25])]);
const CH: [number, string][] = [[0, 'the question'], [A(3), 'the scroll'], [A(6), 'the fire'], [A(9), 'the contrast'], [A(11), 'the evidence'], [A(13), 'the end']];
"""
s=s[:i]+shots+s[j:]
s=s.replace('Luke 23:34 · the prayer','Jeremiah 36 · the scroll')
# hits
i,j=seg("const HITS","const shotAt")
hits="const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'fed'), 18, 6], [wt(0, 'why'), 16, 6], [A(2), 12, 6], [wt(3, 'dictated'), 12, 6], [wt(5, 'hide'), 14, 6], [wt(6, 'fire'), 12, 6], [wt(7, 'cut'), 24, 8], [wt(7, 'fire', 0, 1), 20, 8], [wt(7, 'gone'), 16, 6], [wt(8, 'refused'), 16, 6], [wt(9, 'tore'), 18, 6], [wt(10, 'hid'), 14, 6], [wt(11, 'ashkelon'), 18, 6], [wt(12, 'argue'), 14, 6], [wt(13, 'died'), 14, 6], [A(LAST), 14, 6]];\n"
s=s[:i]+hits+s[j:]
# titles
i=s.index("    {T(t, .25, wt(0, 'and'"); j=s.index("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'")
titles="""    {T(t, .25, wt(0, 'fed', -.1), ['A KING BURNED', 'GOD’S SCROLL'], 100, ['g', 'r'], 'up')}
    {T(t, wt(0, 'fed', -.1), NX(0), ['ONE PIECE', 'AT A TIME'], 108, ['g', 'r'])}
    {CHIP(t, .3, NX(0), 'JEREMIAH 36')}
    {T(t, A(1), NX(1), ['JEHOIAKIM', 'c. 604 B.C.'], 110, ['g', 'c'], 'up')}
    {CHIP(t, A(1), NX(1), 'KING OF JUDAH')}
    {T(t, A(2), NX(2), ['BABYLON', 'IS RISING'], 112, ['g', 'r'], 'up')}
    {T(t, A(3), wt(3, 'scribe', -.1), ['JEREMIAH', 'DICTATES'], 112, ['g', 'c'], 'up')}
    {T(t, wt(3, 'scribe', -.1), NX(3), ['BARUCH', 'THE SCRIBE'], 112, ['g', 'c'])}
    {CHIP(t, A(3), NX(3), 'JEREMIAH 36:4')}
    {T(t, A(4), NX(4), ['A FAST DAY'], 130, ['g'], 'up')}
    {CHIP(t, A(4), NX(4), 'READ IN THE TEMPLE')}
    {T(t, A(5), NX(5), ['“GO AND HIDE”'], 112, ['r'], 'up')}
    {CHIP(t, A(5), NX(5), 'JEREMIAH 36:19')}
    {T(t, A(6), NX(6), ['WINTER.', 'A FIRE BURNS.'], 112, ['c', 'r'], 'up')}
    {CHIP(t, A(6), NX(6), 'JEREMIAH 36:22')}
    {T(t, A(7), wt(7, 'until', -.1), ['3 OR 4 COLUMNS', 'CUT AND BURNED'], 88, ['g', 'r'], 'up')}
    {T(t, wt(7, 'until', -.1), NX(7), ['THE WHOLE', 'SCROLL IS GONE'], 100, ['g', 'r'])}
    {CHIP(t, A(7), NX(7), 'JEREMIAH 36:23')}
    {T(t, A(8), wt(8, 'refused', -.1), ['THREE OFFICIALS', 'BEG HIM'], 96, ['g', 'c'], 'up')}
    {T(t, wt(8, 'refused', -.1), wt(8, 'neither', -.1), ['HE REFUSED'], 130, ['r'])}
    {T(t, wt(8, 'neither', -.1), NX(8), ['NO FEAR.', 'NO TORN CLOTHES.'], 88, ['r', 'g'])}
    {T(t, A(9), NX(9), ['KING JOSIAH', 'TORE HIS CLOTHES'], 92, ['g', 'c'], 'up')}
    {CHIP(t, A(9), NX(9), '2 KINGS 22')}
    {T(t, A(10), wt(10, 'lord', -.1), ['ARREST BARUCH', 'AND JEREMIAH'], 92, ['r', 'g'], 'up')}
    {T(t, wt(10, 'lord', -.1), wt(10, 'simply', -.1), ['“THE LORD', 'HID THEM”'], 112, ['g', 'g'])}
    {T(t, wt(10, 'simply', -.1), NX(10), ['DICTATED', 'AGAIN'], 112, ['g', 'c'])}
    {T(t, A(11), wt(11, 'babylonian', -.1), ['OUTSIDE', 'EVIDENCE?'], 120, ['g', 'c'], 'up')}
    {T(t, wt(11, 'babylonian', -.1), wt(11, 'some', -.1), ['ASHKELON TAKEN', 'IN KISLEV'], 92, ['g', 'r'])}
    {T(t, wt(11, 'some', -.1), NX(11), ['SAME MONTH', 'AS THE FAST?'], 100, ['c', 'g'])}
    {CHIP(t, A(11), NX(11), 'BABYLONIAN CHRONICLE')}
    {T(t, A(12), wt(12, 'baruch', -.1, 0), ['CLAY SEALS', 'WITH THESE NAMES'], 96, ['g', 'c'], 'up')}
    {T(t, wt(12, 'baruch', -.1, 0), NX(12), ['SOME FROM THE', 'ANTIQUITIES MARKET'], 84, ['g', 'r'])}
    {CHIP(t, A(12), NX(12), 'SCHOLARS DEBATE')}
    {T(t, A(13), wt(13, 'story', -.1), ['c. 598 B.C.', 'JEHOIAKIM DIES'], 100, ['c', 'g'], 'up')}
    {T(t, wt(13, 'story', -.1), NX(13), ['BURNING IT', 'CHANGED NOTHING'], 96, ['g', 'r'])}
"""
s=s[:i]+titles+s[j:]
# cover
i=s.index("export const StoryCover")
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={D_FURN} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>JEREMIAH 36</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 130, lineHeight: 1.04, whiteSpace: 'nowrap' }}>HE BURNED</div>
  <div style={{ ...abs(30, 610, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 118, lineHeight: 1.04, whiteSpace: 'nowrap' }}>GOD’S SCROLL</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 56, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>ONE PIECE AT A TIME. WHY?</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“he cut it with the penknife, and cast it into the fire”</div>
</AbsoluteFill>;
"""
s=s[:i]+cover
open('proj/src/Story.tsx','w').write(s)
