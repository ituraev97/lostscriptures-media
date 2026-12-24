import json
P=json.load(open('pics.json'))
old=open('Story_old.tsx').read().split('\n')
def seg(a,b): return '\n'.join(old[a-1:b])
head=seg(1,17)+'\n'+seg(19,21)+'\n'+seg(23,23)
TLS='TLS_OT';DOR='DOR';SCH='SCH';ROB='ROB'
defs=[('t_wood','TO',' · “Isaac bears the wood for his sacrifice”'),('t_offer','TO',' · “The Offering of Abraham”'),('t_promise','TO',' · “God renews his promises to Abraham”'),('t_angels','TO',' · “Abraham and the three angels”'),('t_sodom','TO',' · “Abraham sees Sodom in flames”'),
('d_going','DOR',' · “Abraham et Isaac se rendant au lieu du sacrifice”'),('d_angels','DOR',' · “Abraham reçoit la visite de trois anges”'),('d_hagar','DOR',' · “Abraham renvoie Agar”'),('d_desert','DOR',' · “Agar et Ismaël dans le désert”'),('d_sarah','DOR',' · “Abraham enterrant Sara”'),('d_lot','DOR',' · “Fuite de Lot”'),
('s_108','SCH',' · “Die Aufopferung Isaaks”'),('s_96','SCH',' · “Abram empfängt die Verheißung”'),('s_98','SCH',' · “Abraham empfängt die Verheißung, dass ihm ein Sohn geboren werden soll”'),('s_106','SCH',' · “Austreibung Ismaels und seiner Mutter”'),('s_104','SCH',' · “Lot flieht aus Sodom”'),('s_110','SCH',' · “Elieser wirbt für Isaak um Rebecca”'),('s_160','SCH',' · Moses with the tablets'),
('r_omar','ROB',' · “The Mosque of Omar, on the ancient site of the Temple”'),('r_beth','ROB',' · “Jerusalem, from the road leading to Bethany”'),('r_south','ROB',' · “Jerusalem from the South”')]
cons="const TO = 'James Tissot, Old Testament (1904)' + pd;\nconst MC = 'From the Manger to the Cross (1912)' + pd;\n"
src={'TO':'TO','DOR':'DOR','SCH':'SCH','ROB':'ROB'}
for n,s_,cr in defs:
    p=P[n]; cons+=f"const {n.upper()} = mk('{n}', {p['w']}, {p['h']}, {s_} + '{cr}');\n"
mid1=seg(54,69)
clips="""const MC_SH = cl('mc_sheep.mp4', 734, MC + ' · shepherds and a flock of sheep', 0, 3.0), MC_SH2 = cl('mc_sheep.mp4', 734, MC + ' · shepherds and a flock of sheep', 3, 3.0), MC_HI = cl('mc_hill.mp4', 738, MC + ' · figures on a hillside at night', 0, 3.0), MC_CA = cl('mc_camel.mp4', 734, MC + ' · a caravan with camels', 0, 3.0), MC_CA2 = cl('mc_camel.mp4', 734, MC + ' · a caravan with camels', 3, 3.0);
"""
shots="""L(0, [ft(T_OFFER, [.5, .45, 1.0], [.45, .35, 1.4]), ft(D_GOING, [.5, .4, 1.0], [.4, .5, 1.5])]);
L(1, [ft(T_WOOD, [.5, .3, 1.0], [.5, .4, 1.3])]);
L(2, [ft(S_96, [.35, .6, 1.0], [.55, .4, 1.5]), ft(T_PROMISE, [.5, .5, 1.0], [.5, .4, 1.3])]);
L(3, [ft(S_98, [.3, .5, 1.1], [.6, .45, 1.5])]);
L(4, [ft(R_OMAR, [.7, .5, 1.0], [.4, .4, 1.6]), ft(R_SOUTH, [.3, .5, 1.0], [.7, .5, 1.4])]);
L(5, [MC_CA, ft(R_BETH, [.3, .5, 1.0], [.7, .5, 1.5]), MC_HI]);
L(6, [ft(T_WOOD, [.5, .25, 1.1], [.5, .6, 1.4]), ft(D_GOING, [.2, .45, 1.5], [.3, .55, 1.3]), MC_SH]);
L(7, [ft(D_GOING, [.75, .55, 1.4], [.7, .45, 1.7]), MC_SH2]);
L(8, [ft(T_OFFER, [.5, .5, 1.0], [.4, .55, 1.5]), ft(S_108, [.3, .3, 1.3], [.4, .4, 1.6])]);
L(9, [ft(S_108, [.75, .2, 1.3], [.65, .25, 1.6]), ft(T_OFFER, [.7, .2, 1.4], [.65, .25, 1.7])]);
L(10, [ft(T_OFFER, [.5, .5, 1.0], [.5, .4, 1.3]), ft(S_108, [.5, .5, 1.0], [.35, .4, 1.4])]);
L(11, [ft(S_108, [.85, .6, 1.6], [.9, .55, 1.9]), ft(T_OFFER, [.1, .5, 1.6], [.15, .45, 1.9])]);
L(12, [ft(R_OMAR, [.5, .5, 1.0], [.6, .45, 1.5]), MC_SH, ft(R_BETH, [.6, .5, 1.1], [.3, .5, 1.5])]);
L(13, [ft(T_ANGELS, [.5, .5, 1.0], [.5, .4, 1.3]), ft(S_98, [.7, .4, 1.3], [.4, .45, 1.5]), ft(D_ANGELS, [.5, .4, 1.0], [.5, .5, 1.3])]);
L(14, [ft(D_LOT, [.5, .45, 1.0], [.5, .55, 1.4]), ft(T_SODOM, [.5, .5, 1.0], [.5, .4, 1.5]), ft(S_104, [.5, .5, 1.0], [.45, .45, 1.5])]);
L(15, [ft(S_108, [.9, .6, 1.8], [.85, .55, 2.0]), ft(S_160, [.5, .5, 1.0], [.4, .35, 1.5]), MC_SH2]);
L(16, [ft(D_SARAH, [.5, .5, 1.0], [.6, .45, 1.4]), ft(T_WOOD, [.5, .6, 1.0], [.5, .4, 1.5])]);
L(17, [ft(D_GOING, [.2, .4, 1.6], [.25, .45, 1.8]), ft(R_OMAR, [.4, .5, 1.2], [.7, .5, 1.5])]);
L(18, [ft(T_WOOD, [.5, .3, 1.0], [.5, .7, 1.4]), ft(S_108, [.9, .55, 1.8], [.85, .5, 2.0]), MC_CA2]);
L(19, [ft(D_ANGELS, [.5, .4, 1.0], [.5, .35, 1.3]), ft(T_OFFER, [.5, .5, 1.0], [.5, .4, 1.2])]);
L(20, [ft(D_GOING, [.5, .5, 1.0], [.5, .45, 1.2])]);
const CH: [number, string][] = [[0, 'the command'], [A(2), 'the test'], [A(5), 'the mountain'], [A(8), 'the knife'], [A(11), 'the ram'], [A(13), 'the meaning'], [A(16), 'two readings']];"""
mid2=seg(97,153).replace('Luke 11 · Mark 9 · two sayings','Genesis 22 · the test')
hits="""const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'burnt'), 18, 6], [wt(1, 'ask'), 16, 6], [wt(2, 'tempt'), 14, 6], [wt(3, 'years'), 12, 6], [wt(4, 'moriah'), 16, 6], [wt(5, 'third'), 14, 6], [wt(6, 'lamb'), 20, 6], [wt(7, 'provide'), 14, 6], [wt(8, 'knife'), 22, 6], [wt(9, 'lay'), 22, 6], [wt(10, 'know'), 16, 6], [wt(11, 'ram'), 18, 6], [wt(12, 'provide'), 14, 6], [wt(13, 'test'), 14, 6], [wt(14, 'wall'), 18, 6], [wt(15, 'redeem'), 16, 6], [wt(16, 'dead'), 16, 6], [wt(17, 'consented'), 12, 6], [wt(18, 'rosh'), 12, 6], [wt(19, 'trust'), 14, 6], [A(LAST), 14, 6]];"""
mid3=seg(155,172)
titles="""    {T(t, .25, NX(0), ['GOD ASKED', 'FOR HIS SON'], 104, ['g', 'r'], 'up')}
    {CHIP(t, .3, NX(0), 'GENESIS 22:2')}
    {T(t, A(1), NX(1), ['WHY?'], 170, ['r'])}
    {T(t, A(2), wt(2, 'tempt', -.1), ['GENESIS 22'], 130, ['g'], 'up')}
    {T(t, wt(2, 'tempt', -.1), wt(2, 'means', -.1), ['“GOD DID TEMPT', 'ABRAHAM”'], 92, ['g', 'c'])}
    {T(t, wt(2, 'means', -.1), NX(2), ['“TEMPT”', '= TEST'], 120, ['g', 'r'])}
    {T(t, A(3), NX(3), ['25 YEARS', 'OF WAITING'], 104, ['g', 'c'], 'up')}
    {T(t, A(4), wt(4, 'second', -.1), ['THE LAND', 'OF MORIAH'], 104, ['g', 'c'], 'up')}
    {T(t, wt(4, 'second', -.1), NX(4), ['2 CHRONICLES 3:1', 'JERUSALEM'], 88, ['c', 'g'])}
    {T(t, A(5), wt(5, 'third', -.1), ['EARLY', 'IN THE MORNING'], 100, ['g', 'c'], 'up')}
    {T(t, wt(5, 'third', -.1), NX(5), ['THE THIRD DAY'], 110, ['g'])}
    {T(t, A(6), wt(6, 'behold', -.1), ['ISAAC CARRIES', 'THE WOOD'], 96, ['g', 'c'], 'up')}
    {T(t, wt(6, 'behold', -.1), NX(6), ['“WHERE IS', 'THE LAMB?”'], 112, ['g', 'r'])}
    {T(t, A(7), NX(7), ['“GOD WILL PROVIDE', 'HIMSELF', 'A LAMB”'], 80, ['g', 'g', 'c'], 'up')}
    {CHIP(t, A(7), NX(7), 'GENESIS 22:7–8')}
    {T(t, A(8), wt(8, 'takes', -.1), ['THE ALTAR'], 130, ['g'], 'up')}
    {T(t, wt(8, 'takes', -.1), NX(8), ['THE KNIFE'], 150, ['r'])}
    {T(t, A(9), NX(9), ['“LAY NOT', 'THINE HAND', 'UPON THE LAD”'], 92, ['g', 'r', 'g'])}
    {CHIP(t, A(9), NX(9), 'GENESIS 22:11–12')}
    {T(t, A(10), NX(10), ['“NOW I KNOW', 'THAT THOU', 'FEAREST GOD”'], 88, ['g', 'c', 'g'], 'up')}
    {T(t, A(11), NX(11), ['A RAM', 'IN THE THICKET'], 100, ['g', 'c'], 'up')}
    {T(t, A(12), wt(12, 'names', -.1), ['THE LORD', 'WILL PROVIDE'], 100, ['g', 'c'], 'up')}
    {T(t, wt(12, 'names', -.1), NX(12), ['JEHOVAH-JIREH'], 92, ['g'])}
    {T(t, A(13), wt(13, 'scholar', -.1), ['SO WHAT WAS', 'THE TEST?'], 104, ['g', 'r'], 'up')}
    {T(t, wt(13, 'scholar', -.1), NX(13), ['E. A. SPEISER:', 'A COMMAND MEANT', 'TO BE REVOKED'], 78, ['c', 'g', 'r'])}
    {T(t, A(14), wt(14, 'second', -.1), ['CHILD SACRIFICE', 'WAS REAL'], 92, ['r', 'g'], 'up')}
    {T(t, wt(14, 'second', -.1), NX(14), ['2 KINGS 3:27', 'MOAB’S KING'], 100, ['g', 'c'])}
    {T(t, A(15), wt(15, 'law', -.1), ['A RAM,', 'NOT A CHILD'], 104, ['g', 'r'], 'up')}
    {T(t, wt(15, 'law', -.1), wt(15, 'some', -.1), ['“THE FIRSTBORN', 'THOU SHALT', 'REDEEM”'], 80, ['g', 'g', 'c'])}
    {T(t, wt(15, 'some', -.1), NX(15), ['THE SAME RULE,', 'TOLD AS A STORY'], 88, ['c', 'g'])}
    {CHIP(t, wt(15, 'law', -.1), wt(15, 'some', -.1), 'EXODUS 34:20')}
    {T(t, A(16), NX(16), ['HEBREWS 11:19', '“EVEN FROM', 'THE DEAD”'], 88, ['c', 'g', 'r'], 'up')}
    {T(t, A(17), wt(17, 'jewish', -.1), ['JOSEPHUS:', 'ISAAC WAS 25'], 100, ['g', 'c'], 'up')}
    {T(t, wt(17, 'jewish', -.1), NX(17), ['ISAAC', 'CONSENTED'], 108, ['c', 'g'])}
    {T(t, A(18), wt(18, 'jews', -.1), ['CHRISTIANS:', 'THE CROSS'], 100, ['c', 'g'], 'up')}
    {T(t, wt(18, 'jews', -.1), NX(18), ['JEWS:', 'THE RAM’S HORN'], 100, ['c', 'g'])}
    {T(t, A(19), NX(19), ['OBEDIENCE', 'OR TRUST?'], 118, ['g', 'r'], 'up')}
"""
mid4=seg(224,237)
cover="""
export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={T_OFFER} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>GENESIS 22</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>GOD ASKED</div>
  <div style={{ ...abs(30, 625, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 112, lineHeight: 1.04, whiteSpace: 'nowrap' }}>FOR HIS SON</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>WHY WOULD HE?</div>
  <div style={{ ...abs(90, 885, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“take now thy son, thine only son Isaac”</div>
</AbsoluteFill>;
"""
out='\n'.join([head,cons,mid1,clips,shots,mid2,hits,mid3,titles,mid4,cover])
open('proj/src/Story.tsx','w').write(out)
