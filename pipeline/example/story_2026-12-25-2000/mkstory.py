import json
P=json.load(open('pics.json'))
old=open('Story_old.tsx').read()
def cut(a,b=None):
    i=old.index(a); j=old.index(b,i) if b else len(old); return old[i:j]
head=old[:old.index("const TO =")]
cr={'t_jonathan':('TO',"“Saul casts a javelin at Jonathan”"),'t_nob':('TO',"“David and Ahimelech”"),'t_adullam':('TO',"“David goes to the cave of Adullam”"),'t_doeg':('TO',"“Saul commands Doeg to slay the priests”"),'t_ziph':('TO',"“David in the wilderness of Ziph”"),
'n_corn':('TN',"“The Disciples pluck Corn on the Sabbath”"),'n_hand':('TN',"“Christ healing the withered hand”"),'n_herod':('TN',"“The Pharisees and the Herodians”"),'n_question':('TN',"“The Pharisees question Jesus”"),'n_woe':('TN',"“Woe unto you, Scribes and Pharisees”"),
'r_omar':('ROB',"“Mosque of Omar, on the ancient site of the Temple”"),'r_beth':('ROB',"“Jerusalem, from the road leading to Bethany”"),'r_south':('ROB',"“Jerusalem from the South”")}
cons="const TO = 'James Tissot, Old Testament (1904)' + pd;\nconst TN = 'James Tissot, Life of Our Saviour (1899)' + pd;\nconst MC = 'From the Manger to the Cross (1912)' + pd;\n"
for n,(s,c) in cr.items():
    p=P[n]; cons+=f"const {n.upper()} = mk('{n}', {p['w']}, {p['h']}, {s} + ' · {c}');\n"
mid1=cut("const A = (i: number","const MC_SH")
clips="""const cl2 = (f: string, cr: string, at: number, mx = 3): D => cl(f, 720, MC + ' · ' + cr, at, mx);
const HL = (at: number) => cl2('mc_hill.mp4', 'travelers on a hillside road', at), ST = (at: number) => cl2('mc_street.mp4', 'pilgrims on the road', at, 2.6), DR = (at: number) => cl2('mc_door.mp4', 'robed men in conversation', at), MN = (at: number) => cl2('mc_men.mp4', 'men at a table', at), SHO = (at: number) => cl2('mc_shore.mp4', 'figures at the water’s edge', at, 2.6);
"""
shots="""L(0, [ft(N_CORN, [.5, .5, 1.0], [.5, .45, 1.3]), ft(T_NOB, [.5, .5, 1.0], [.45, .4, 1.3])]);
L(1, [ft(N_HEROD, [.3, .5, 1.2], [.55, .5, 1.5])]);
L(2, [HL(0), ft(N_CORN, [.5, .75, 1.0], [.5, .45, 1.3])]);
L(3, [ft(N_QUESTION, [.5, .5, 1.0], [.4, .4, 1.4])]);
L(4, [ft(R_SOUTH, [.3, .5, 1.0], [.7, .5, 1.4]), HL(3), ft(N_CORN, [.4, .85, 1.5], [.6, .8, 1.7])]);
L(5, [ft(N_WOE, [.5, .5, 1.0], [.55, .45, 1.3]), ft(R_OMAR, [.6, .5, 1.0], [.4, .45, 1.5]), DR(0), ft(N_QUESTION, [.35, .45, 1.3], [.6, .5, 1.5])]);
L(6, [ft(T_ZIPH, [.5, .5, 1.0], [.4, .5, 1.4]), ft(T_ADULLAM, [.5, .5, 1.0], [.45, .45, 1.4])]);
L(7, [ft(T_JONATHAN, [.4, .5, 1.0], [.6, .4, 1.3]), ft(T_NOB, [.5, .5, 1.0], [.5, .45, 1.4]), ft(T_NOB, [.35, .72, 1.7], [.3, .78, 2.0])]);
L(8, [DR(3), ft(N_HAND, [.5, .55, 1.1], [.5, .4, 1.4])]);
L(9, [ft(N_HEROD, [.5, .5, 1.0], [.55, .5, 1.4]), ft(T_NOB, [.7, .35, 1.6], [.75, .4, 1.9]), ft(T_DOEG, [.5, .5, 1.0], [.5, .5, 1.4])]);
L(10, [MN(0), ft(N_QUESTION, [.5, .5, 1.0], [.6, .45, 1.3])]);
L(11, [ft(N_WOE, [.6, .5, 1.0], [.4, .5, 1.4]), ST(0), ft(T_ADULLAM, [.3, .5, 1.1], [.6, .45, 1.5]), ft(R_BETH, [.3, .5, 1.0], [.7, .5, 1.4])]);
L(12, [ft(T_NOB, [.35, .72, 1.5], [.4, .6, 1.2]), ft(T_ZIPH, [.5, .5, 1.1], [.6, .5, 1.5])]);
L(13, [ft(N_QUESTION, [.45, .35, 1.3], [.5, .35, 1.7]), SHO(0)]);
L(14, [ft(N_HEROD, [.3, .5, 1.1], [.5, .5, 1.4]), ft(R_SOUTH, [.6, .5, 1.1], [.3, .5, 1.5]), ft(N_HAND, [.5, .4, 1.1], [.5, .6, 1.4])]);
L(15, [ft(N_CORN, [.5, .5, 1.0], [.5, .6, 1.3])]);
L(16, [ft(R_OMAR, [.5, .5, 1.0], [.5, .45, 1.2])]);
const CH: [number, string][] = [[0, 'the charge'], [A(2), 'the grainfield'], [A(6), 'David'], [A(9), 'the wrong priest'], [A(13), 'Lord of the sabbath'], [A(14), 'two readings']];
"""
mid2=cut("const SHs = ","const HITS").replace('Genesis 22 · the test','Mark 2 · the sabbath')
hits="const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'break'), 18, 6], [wt(0, 'wrong'), 18, 6], [wt(1, 'did'), 16, 6], [wt(4, 'surprise'), 14, 6], [wt(5, 'work'), 14, 6], [wt(6, 'david'), 14, 6], [wt(7, 'showbread'), 16, 6], [wt(8, 'made'), 14, 6], [wt(9, 'abiathar'), 20, 6], [wt(10, 'omit'), 14, 6], [wt(11, 'slip'), 16, 6], [wt(13, 'lord'), 18, 6], [wt(14, 'disagree'), 14, 6], [A(LAST), 14, 6]];\n"
mid3=cut("const shotAt","    {T(t, .25")
titles="""    {T(t, .25, wt(0, 'then', -.1), ['THE SABBATH', 'BROKEN?'], 112, ['g', 'r'], 'up')}
    {T(t, wt(0, 'then', -.1), NX(0), ['THE WRONG', 'PRIEST?'], 120, ['g', 'r'])}
    {CHIP(t, .3, NX(0), 'MARK 2:23–28')}
    {T(t, A(1), NX(1), ['OR DID HE?'], 140, ['r'])}
    {T(t, A(2), wt(2, 'hungry', -.1), ['THE', 'GRAINFIELDS'], 110, ['g', 'c'], 'up')}
    {T(t, wt(2, 'hungry', -.1), NX(2), ['HUNGRY', 'DISCIPLES'], 112, ['g', 'c'])}
    {CHIP(t, A(2), NX(2), 'MARK 2:23')}
    {T(t, A(3), NX(3), ['“NOT LAWFUL', 'ON THE SABBATH”'], 92, ['g', 'r'], 'up')}
    {T(t, A(4), wt(4, 'deuteronomy', -.1), ['THE SURPRISE'], 120, ['g'], 'up')}
    {T(t, wt(4, 'deuteronomy', -.1), wt(4, 'lets', -.1), ['DEUTERONOMY', '23:25'], 84, ['g', 'c'])}
    {T(t, wt(4, 'lets', -.1), NX(4), ['PLUCKING BY HAND', 'WAS ALLOWED'], 90, ['g', 'r'])}
    {T(t, A(5), wt(5, 'exodus', -.1), ['THE OBJECTION:', 'WORK'], 100, ['g', 'r'], 'up')}
    {T(t, wt(5, 'exodus', -.1), wt(5, 'later', -.1), ['EXODUS 34:21', 'REST IN HARVEST'], 92, ['c', 'g'])}
    {T(t, wt(5, 'later', -.1), wt(5, 'written', -.1), ['LATER RABBINIC LAW:', '39 KINDS OF LABOR'], 80, ['c', 'g'])}
    {T(t, wt(5, 'written', -.1), NX(5), ['WRITTEN DOWN', 'AFTER JESUS'], 100, ['g', 'r'])}
    {T(t, A(6), NX(6), ['“HAVE YE NEVER READ', 'WHAT DAVID DID?”'], 78, ['g', 'c'], 'up')}
    {T(t, A(7), wt(7, 'asks', -.1), ['DAVID FLEES', 'SAUL'], 104, ['g', 'r'], 'up')}
    {T(t, wt(7, 'asks', -.1), wt(7, 'given', -.1), ['THE PRIEST', 'AT NOB'], 108, ['g', 'c'])}
    {T(t, wt(7, 'given', -.1), wt(7, 'which', -.1), ['THE HOLY', 'SHOWBREAD'], 112, ['g', 'r'])}
    {T(t, wt(7, 'which', -.1), NX(7), ['LEVITICUS 24:9', 'PRIESTS ONLY'], 96, ['c', 'g'])}
    {T(t, A(8), NX(8), ['“THE SABBATH WAS', 'MADE FOR MAN”'], 88, ['g', 'c'], 'up')}
    {CHIP(t, A(8), NX(8), 'ONLY IN MARK 2:27')}
    {T(t, A(9), wt(9, 'days', -.1), ['MARK 2:26'], 130, ['g'], 'up')}
    {T(t, wt(9, 'days', -.1), wt(9, 'first', -.1), ['“IN THE DAYS OF', 'ABIATHAR”'], 88, ['g', 'r'])}
    {T(t, wt(9, 'first', -.1), NX(9), ['1 SAMUEL 21:', 'THE PRIEST IS', 'AHIMELECH'], 88, ['c', 'g', 'r'])}
    {T(t, A(10), wt(10, 'few', -.1), ['MATTHEW & LUKE', 'DROP THE NAME'], 92, ['g', 'c'], 'up')}
    {T(t, wt(10, 'few', -.1), NX(10), ['SOME MANUSCRIPTS', 'OMIT IT TOO'], 92, ['c', 'g'])}
    {T(t, A(11), wt(11, 'epi', -.1), ['SO WHAT', 'HAPPENED?'], 112, ['g', 'r'], 'up')}
    {T(t, wt(11, 'epi', -.1), wt(11, 'others', -.1), ['“EPI ABIATHAR”', '= “IN THE PASSAGE', 'ABOUT ABIATHAR”?'], 78, ['g', 'c', 'c'])}
    {T(t, wt(11, 'others', -.1), wt(11, 'and', -.1), ['THE MORE', 'FAMOUS PRIEST?'], 100, ['g', 'c'])}
    {T(t, wt(11, 'and', -.1), NX(11), ['OR A SLIP', 'OF MEMORY?'], 104, ['g', 'r'])}
    {T(t, A(12), wt(12, 'if', -.1), ['THE ARGUMENT', 'STANDS'], 100, ['g', 'c'], 'up')}
    {T(t, wt(12, 'if', -.1), NX(12), ['HUNGER VS.', 'HOLY BREAD'], 104, ['r', 'g'])}
    {T(t, A(13), NX(13), ['“THE SON OF MAN', 'IS LORD ALSO', 'OF THE SABBATH”'], 84, ['g', 'g', 'c'], 'up')}
    {CHIP(t, A(13), NX(13), 'MARK 2:28')}
    {T(t, A(14), wt(14, 'scholars', -.1), ['DID HE BREAK', 'THE SABBATH?'], 100, ['g', 'r'], 'up')}
    {T(t, wt(14, 'scholars', -.1), wt(14, 'sanders', -.1), ['SCHOLARS', 'DISAGREE'], 112, ['g', 'c'])}
    {T(t, wt(14, 'sanders', -.1), wt(14, 'others', -.1), ['E. P. SANDERS:', 'LITTLE REAL', 'CONFLICT'], 84, ['c', 'g', 'g'])}
    {T(t, wt(14, 'others', -.1), NX(14), ['OTHERS HEAR', 'A CHALLENGE'], 100, ['g', 'r'])}
    {T(t, A(15), wt(15, 'or', -.1), ['LOOSENING', 'THE LAW?'], 112, ['g', 'r'], 'up')}
    {T(t, wt(15, 'or', -.1), NX(15), ['OR SHOWING ITS', 'PURPOSE?'], 100, ['c', 'g'])}
"""
k=cut("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'","export const StoryCover")
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={N_HEROD} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>MARK 2 · PLUCKING GRAIN</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>BROKE THE</div>
  <div style={{ ...abs(30, 625, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>SABBATH?</div>
  <div style={{ ...abs(30, 825, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 64, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>JESUS ALLOWED IT</div>
  <div style={{ ...abs(90, 915, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“the Son of man is Lord also of the sabbath”</div>
</AbsoluteFill>;
"""
out=head+cons+mid1+clips+shots+mid2+hits+mid3+titles+k+cover
open('proj/src/Story.tsx','w').write(out)
