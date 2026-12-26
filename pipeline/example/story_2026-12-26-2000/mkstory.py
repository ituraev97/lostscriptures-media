import json
P=json.load(open('pics.json'))
old=open('Story_old.tsx').read()
def cut(a,b=None):
    i=old.index(a); j=old.index(b,i) if b else len(old); return old[i:j]
head=old[:old.index("const T_WOOD")]
head=head.replace("const SCH = 'Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;\n","")
head=head.replace("const TO = 'James Tissot, Old Testament (1904)' + pd;\n","const TL = 'James Tissot, Life of Our Saviour (1899)' + pd;\n")
cr={'d_geth':('DOR','“Prayer of Jesus in the Garden of Olives”'),'d_bet':('DOR','“The Betrayal”'),'d_flag':('DOR','“The Flagellation”'),'d_bear':('DOR','“Christ fainting under the Cross”'),'d_cross':('DOR','“The Crucifixion”'),'d_close':('DOR','“Close of the Crucifixion”'),
't_leaves':('TL','“Jesus leaves the Praetorium”'),'t_raiment':('TL','“And they put his own raiment on him”'),'t_bear':('TL','“Christ bearing His Cross”'),'t_falls':('TL','“Christ falls beneath His Cross”'),'t_mother':('TL','“Jesus meets His Mother”'),'t_women':('TL','“The Holy Women look on from afar”'),'t_calv1':('TL','Calvary seen from the walls of Jerusalem'),'t_calv2':('TL','Calvary seen from the walls of Jerusalem'),'t_nail1':('TL','“The first nail”'),'t_nail2':('TL','“The nail driven into the feet”'),'t_elev':('TL','“The elevation of the Cross”'),'t_thief':('TL','“The pardon of the penitent thief”'),'t_lots':('TL','“They parted his raiment and cast lots”'),'t_watch':('TL','“And sitting down they watched him there”'),'t_disc':('TL','“The disciples watch from afar”'),
'r_omar':('ROB','“The Mosque of Omar, on the ancient site of the Temple”'),'r_beth':('ROB','“Jerusalem, from the road leading to Bethany”'),'r_south':('ROB','“Jerusalem from the South”'),'r_damas':('ROB','“Damascus Gate”'),'r_tower':('ROB','“The Tower of David”'),'r_golden':('ROB','“The Golden Gate”'),'r_olives':('ROB','“Jerusalem from the Mount of Olives”'),'r_north':('ROB','“Jerusalem from the North”')}
cons=""
for n,(s,c) in cr.items():
    p=P[n]; cons+=f"const {n.upper()} = mk('{n}', {p['w']}, {p['h']}, {s} + ' · {c}');\n"
mid1=cut("const A = (i: number","const MC_SH")
clips="""const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, MC + ' · ' + cr, at, mx);
const M1 = (at: number, mx = 3) => mc('m1.mp4', 722, 'a judgment scene before Pilate', at, mx), M2 = (at: number, mx = 3) => mc('m2.mp4', 722, 'Pilate before the crowd', at, mx), M3 = (at: number, mx = 3) => mc('m3.mp4', 722, 'a crowd outside the judgment hall', at, mx), M4 = (at: number, mx = 3) => mc('m4.mp4', 720, 'a street of Jerusalem', at, mx), M5 = (at: number, mx = 3) => mc('m5.mp4', 720, 'the road to Golgotha', at, mx);
"""
shots="""L(0, [ft(D_CROSS, [.5, .35, 1.0], [.5, .45, 1.4]), ft(T_NAIL1, [.25, .5, 1.0], [.7, .5, 1.5])]);
L(1, [ft(T_LEAVES, [.5, .25, 1.0], [.5, .3, 1.5])]);
L(2, [ft(T_ELEV, [.3, .45, 1.0], [.5, .35, 1.5])]);
L(3, [ft(T_THIEF, [.5, .15, 1.2], [.5, .2, 1.7]), ft(D_CLOSE, [.5, .35, 1.0], [.5, .3, 1.5])]);
L(4, [ft(T_LOTS, [.35, .55, 1.0], [.6, .6, 1.6])]);
L(5, [ft(R_OMAR, [.7, .5, 1.0], [.4, .4, 1.6]), M4(0, 3.2), ft(T_CALV1, [.2, .5, 1.0], [.8, .5, 1.5])]);
L(6, [ft(R_SOUTH, [.3, .5, 1.0], [.7, .5, 1.5])]);
L(7, [ft(T_WOMEN, [.2, .55, 1.0], [.6, .45, 1.5]), ft(R_BETH, [.3, .5, 1.1], [.7, .5, 1.5])]);
L(8, [ft(R_TOWER, [.5, .4, 1.0], [.5, .35, 1.5]), ft(R_GOLDEN, [.3, .5, 1.1], [.7, .5, 1.5])]);
L(9, [M3(0, 3), ft(D_BET, [.5, .4, 1.0], [.45, .45, 1.4])]);
L(10, [ft(R_OLIVES, [.7, .5, 1.0], [.3, .5, 1.5]), ft(R_NORTH, [.3, .5, 1.0], [.7, .5, 1.4]), ft(T_DISC, [.4, .5, 1.0], [.6, .45, 1.5])]);
L(11, [ft(T_NAIL2, [.3, .5, 1.0], [.7, .5, 1.5]), ft(T_WATCH, [.2, .5, 1.1], [.7, .5, 1.5])]);
L(12, [ft(T_BEAR, [.5, .5, 1.0], [.4, .45, 1.5]), ft(D_BEAR, [.5, .4, 1.0], [.5, .45, 1.4])]);
L(13, [M1(0, 3.4), M2(0, 3.4), ft(T_FALLS, [.3, .5, 1.0], [.7, .5, 1.5])]);
L(14, [ft(D_GETH, [.5, .5, 1.0], [.5, .4, 1.4])]);
L(15, [ft(R_DAMAS, [.5, .5, 1.0], [.5, .45, 1.25])]);
const CH: [number, string][] = [[0, 'the claim'], [A(2), 'the crucifixion'], [A(5), 'the manuscripts'], [A(7), 'early witnesses'], [A(10), 'why omit it?'], [A(12), 'the editions'], [A(13), 'who is “them”?']];
"""
mid2=cut("const SHs = ","const HITS").replace('Genesis 22 · the test','Luke 23:34 · the prayer')
hits="const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'nailed'), 18, 6], [wt(0, 'out'), 16, 6], [wt(1, 'really'), 14, 6], [wt(3, 'forgive'), 18, 6], [wt(4, 'lots'), 12, 6], [wt(5, 'not'), 20, 6], [wt(6, 'alexandrinus'), 12, 6], [wt(7, 'early'), 14, 6], [wt(8, 'killed'), 16, 6], [wt(9, 'stoned'), 18, 6], [wt(10, 'unanswered'), 18, 6], [wt(11, 'seven'), 14, 6], [wt(12, 'original'), 16, 6], [wt(13, 'everyone'), 14, 6], [wt(14, 'disagree'), 14, 6], [A(LAST), 14, 6]];\n"
mid3=cut("const shotAt","    {T(t, .25")
titles="""    {T(t, .25, wt(0, 'and', -.1), ['HE PRAYED FOR', 'HIS KILLERS'], 104, ['g', 'r'], 'up')}
    {T(t, wt(0, 'and', -.1), NX(0), ['SOME MANUSCRIPTS', 'LEAVE IT OUT'], 96, ['g', 'r'])}
    {CHIP(t, .3, NX(0), 'LUKE 23:34')}
    {T(t, A(1), NX(1), ['DID HE', 'REALLY SAY IT?'], 110, ['g', 'r'])}
    {T(t, A(2), NX(2), ['CALVARY'], 140, ['g'], 'up')}
    {CHIP(t, A(2), NX(2), 'LUKE 23:33')}
    {T(t, A(3), NX(3), ['“FATHER,', 'FORGIVE THEM”'], 110, ['g', 'g'], 'up')}
    {CHIP(t, A(3), NX(3), 'LUKE 23:34')}
    {T(t, A(4), NX(4), ['THEY CAST', 'LOTS'], 120, ['g', 'r'], 'up')}
    {T(t, A(5), wt(5, 'papyrus', -.1), ['THE', 'MANUSCRIPTS'], 112, ['g', 'c'], 'up')}
    {T(t, wt(5, 'papyrus', -.1), wt(5, 'neither', -.1), ['PAPYRUS 75', 'c. A.D. 200: NOT THERE'], 84, ['g', 'r'])}
    {T(t, wt(5, 'neither', -.1), NX(5), ['CODEX VATICANUS', '4TH CENTURY: NOT THERE'], 80, ['g', 'r'])}
    {T(t, A(6), NX(6), ['CODEX', 'ALEXANDRINUS', 'HAS IT'], 100, ['c', 'g', 'g'], 'up')}
    {T(t, A(7), wt(7, 'including', -.1), ['QUOTED IN THE', '2ND CENTURY'], 100, ['g', 'c'], 'up')}
    {T(t, wt(7, 'including', -.1), NX(7), ['IRENAEUS'], 130, ['g'])}
    {T(t, A(8), wt(8, 'pray', -.1), ['HEGESIPPUS', 'c. A.D. 170'], 100, ['g', 'c'], 'up')}
    {T(t, wt(8, 'pray', -.1), NX(8), ['JAMES PRAYS', 'ALMOST THE SAME WORDS'], 84, ['g', 'r'])}
    {CHIP(t, A(8), NX(8), 'VIA EUSEBIUS')}
    {T(t, A(9), wt(9, 'lord', -.1), ['STEPHEN', 'IS STONED'], 110, ['g', 'r'], 'up')}
    {T(t, wt(9, 'lord', -.1), NX(9), ['“LAY NOT THIS SIN', 'TO THEIR CHARGE”'], 84, ['g', 'c'])}
    {CHIP(t, A(9), NX(9), 'ACTS 7:60')}
    {T(t, A(10), wt(10, 'bruce', -.1), ['SO WHY', 'OMIT IT?'], 120, ['g', 'r'], 'up')}
    {T(t, wt(10, 'bruce', -.1), wt(10, 'might', -.1), ['A.D. 70:', 'JERUSALEM DESTROYED'], 88, ['g', 'r'])}
    {T(t, wt(10, 'might', -.1), NX(10), ['A PRAYER THAT', 'SEEMED UNANSWERED?'], 88, ['c', 'g'])}
    {CHIP(t, A(10), NX(10), 'BRUCE METZGER')}
    {T(t, A(11), wt(11, 'suggest', -.1), ['OR ADDED', 'LATER?'], 120, ['g', 'r'], 'up')}
    {T(t, wt(11, 'suggest', -.1), NX(11), ['SEVEN SAYINGS', 'FROM THE CROSS'], 92, ['g', 'c'])}
    {CHIP(t, A(11), NX(11), 'WHITLARK & PARSONS')}
    {T(t, A(12), wt(12, 'tyndale', -.1), ['NESTLE–ALAND', 'BRACKETS IT'], 100, ['g', 'c'], 'up')}
    {T(t, wt(12, 'tyndale', -.1), NX(12), ['TYNDALE HOUSE GNT', 'PRINTS IT AS ORIGINAL'], 80, ['g', 'c'])}
    {T(t, A(13), wt(13, 'nathan', -.1), ['WHO ARE', '“THEY”?'], 120, ['g', 'r'], 'up')}
    {T(t, wt(13, 'nathan', -.1), wt(13, 'others', -.1), ['EARLY READERS:', 'THE JEWISH PEOPLE'], 84, ['g', 'c'])}
    {T(t, wt(13, 'others', -.1), NX(13), ['OTHERS:', 'EVERYONE'], 112, ['c', 'g'])}
    {CHIP(t, wt(13, 'nathan', -.1), wt(13, 'others', -.1), 'NATHAN EUBANK')}
    {T(t, A(14), NX(14), ['LUKE WROTE IT?', 'OR THE CHURCH', 'REMEMBERED IT?'], 84, ['g', 'c', 'r'], 'up')}
"""
k=cut("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'","export const StoryCover")
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={D_CROSS} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>LUKE 23:34</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 130, lineHeight: 1.04, whiteSpace: 'nowrap' }}>HE FORGAVE</div>
  <div style={{ ...abs(30, 610, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 118, lineHeight: 1.04, whiteSpace: 'nowrap' }}>HIS KILLERS</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 56, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>SOME COPIES OMIT IT</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“Father, forgive them; for they know not what they do”</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+mid1+clips+shots+mid2+hits+mid3+titles+k+cover)
