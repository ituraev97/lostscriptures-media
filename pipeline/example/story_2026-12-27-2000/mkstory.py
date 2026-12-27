import json
from PIL import Image
old=open('Story_old.tsx').read()
def cut(a,b=None):
    i=old.index(a); j=old.index(b,i) if b else len(old); return old[i:j]
head=old[:old.index("const T_WOOD")]
head=head.replace("const SCH = 'Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;\n","")
head=head.replace("const TO = 'James Tissot, Old Testament (1904)' + pd;\n","const TL = 'James Tissot, Life of Our Saviour (1899)' + pd;\nconst DG = 'Gustave Doré, Bible Gallery (1866)' + pd;\n")
head=head.replace("const MC = 'From the Manger to the Cross (1912)' + pd;","const MC = 'From the Manger to the Cross (1912)' + pd;")
cr={'a27':('TL','“The Multitude in the Temple”'),'a28':('TL','“The Chief Priests take counsel together”'),'a36':('TL','“The Healing of the Lame in the Temple”'),'a44':('TL','“The Chief Priests ask Jesus by whose authority He acts”'),'a48':('TL','“The Tribute Money”'),'a51':('TL','“The Pharisees question Jesus”'),'a52':('TL','“Woe unto you, Scribes and Pharisees!”'),'a55':('TL','“Jerusalem, Jerusalem!”'),'a56':('TL','“The Widow’s mite”'),
'b81':('TL','“Christ reproving the Pharisees”'),'b82':('TL','“The Pharisees and Sadducees come to tempt Jesus”'),'b84':('TL','“The woman who had an infirmity eighteen years”'),
'dd258':('DG','“Jesus questioning the doctors”'),'dd266':('DG','“Sermon on the Mount”'),'dd294':('DG','“Jesus and the tribute money”'),'dd314':('DG','“The Prodigal Son”'),'dd318':('DG','“Lazarus and the rich man”'),'dd58':('DG','“Trial of the faith of Abraham”'),'dd42':('DG','“Abraham entertains three strangers”'),'dd62':('DG','“The burial of Sarah”'),
'r_omar':('ROB','“The Mosque of Omar, on the ancient site of the Temple”'),'r_beth':('ROB','“Jerusalem, from the road leading to Bethany”'),'r_south':('ROB','“Jerusalem from the South”'),'r_damas':('ROB','“Damascus Gate”'),'r_tower':('ROB','“The Tower of David”'),'r_golden':('ROB','“The Golden Gate”'),'r_olives':('ROB','“Jerusalem from the Mount of Olives”'),'r_north':('ROB','“Jerusalem from the North”')}
cons=""
for n,(s,c) in cr.items():
    w,h=Image.open(f'proj/public/tx_{n}.jpg').size
    cons+=f"const {n.upper()} = mk('{n}', {w}, {h}, {s} + ' · {c}');\n"
mid1=cut("const A = (i: number","const MC_SH")
clips="""const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, MC + ' · ' + cr, at, mx);
const F1 = (at: number, mx = 3) => mc('f1.mp4', 728, 'a crowd around Jesus', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 728, 'Jesus among robed men', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 728, 'Jesus in a crowd', at, mx), F4 = (at: number, mx = 3) => mc('f4.mp4', 724, 'Jesus teaching, seated', at, mx), F5 = (at: number, mx = 3) => mc('f5.mp4', 728, 'a crowd listens', at, mx), F6 = (at: number, mx = 3) => mc('f6.mp4', 724, 'a banquet scene', at, mx), F7 = (at: number, mx = 3) => mc('f7.mp4', 724, 'Jesus speaks to the crowd', at, mx), F8 = (at: number, mx = 3) => mc('f8.mp4', 720, 'men look on from a window', at, mx);
"""
shots="""L(0, [ft(DD294, [.5, .4, 1.0], [.5, .45, 1.4]), F1(0, 2.6), ft(A28, [.3, .5, 1.0], [.7, .5, 1.5])]);
L(1, [ft(A44, [.5, .5, 1.1], [.4, .5, 1.5])]);
L(2, [ft(R_OMAR, [.7, .5, 1.0], [.4, .4, 1.6]), ft(A52, [.3, .5, 1.0], [.7, .5, 1.5]), F8(0, 2.4)]);
L(3, [ft(A56, [.3, .5, 1.1], [.6, .5, 1.5]), ft(B82, [.7, .5, 1.1], [.4, .5, 1.5])]);
L(4, [F4(0, 3), ft(DD266, [.5, .3, 1.0], [.5, .45, 1.5]), ft(A48, [.3, .5, 1.1], [.7, .5, 1.5])]);
L(5, [ft(A55, [.5, .4, 1.0], [.5, .35, 1.6]), F5(0, 2.4)]);
L(6, [ft(B84, [.5, .3, 1.0], [.5, .6, 1.4]), ft(A27, [.7, .5, 1.1], [.3, .5, 1.5])]);
L(7, [ft(R_DAMAS, [.5, .5, 1.0], [.5, .45, 1.3]), ft(DD258, [.5, .5, 1.0], [.45, .45, 1.4]), F7(0, 2.4), ft(R_GOLDEN, [.3, .5, 1.1], [.7, .5, 1.5])]);
L(8, [ft(DD58, [.5, .4, 1.0], [.5, .5, 1.4]), ft(DD42, [.5, .4, 1.0], [.5, .55, 1.4]), ft(DD62, [.5, .5, 1.0], [.55, .45, 1.4])]);
L(9, [ft(DD314, [.5, .4, 1.1], [.5, .5, 1.6])]);
L(10, [ft(A36, [.3, .5, 1.1], [.7, .5, 1.5]), F6(0, 2.6), ft(A52, [.6, .5, 1.1], [.3, .5, 1.5])]);
L(11, [ft(A27, [.4, .5, 1.0], [.6, .5, 1.5]), ft(R_TOWER, [.5, .4, 1.0], [.5, .35, 1.5]), F2(0, 2.6), ft(B81, [.5, .5, 1.0], [.5, .4, 1.5])]);
L(12, [ft(R_NORTH, [.3, .5, 1.0], [.7, .5, 1.4]), ft(A44, [.7, .5, 1.1], [.3, .5, 1.5]), F1(3, 2.4)]);
L(13, [ft(DD266, [.5, .3, 1.2], [.5, .4, 1.6]), ft(R_OLIVES, [.7, .5, 1.0], [.3, .5, 1.5]), F4(3, 2.6), ft(R_SOUTH, [.3, .5, 1.0], [.7, .5, 1.5])]);
L(14, [ft(DD294, [.5, .45, 1.0], [.5, .4, 1.3]), ft(A51, [.5, .5, 1.0], [.5, .45, 1.4])]);
L(15, [ft(R_BETH, [.3, .5, 1.0], [.7, .5, 1.3])]);
const CH: [number, string][] = [[0, 'the question'], [A(2), 'the scene'], [A(5), 'the command'], [A(7), 'the problem'], [A(10), 'two readings'], [A(13), 'abba']];
"""
mid2=cut("const SHs = ","const HITS").replace('Genesis 22 · the test','Matthew 23 · rabbi, father, master')
hits="const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'father'), 18, 6], [wt(0, 'priest'), 16, 6], [wt(1, 'ban'), 18, 6], [wt(3, 'rabbi'), 14, 6], [wt(4, 'master'), 14, 6], [wt(5, 'father'), 22, 6], [wt(6, 'servant'), 16, 6], [wt(7, 'fathers'), 18, 6], [wt(8, 'abraham'), 14, 6], [wt(9, 'honour'), 16, 6], [wt(10, 'status'), 18, 6], [wt(11, 'rival'), 14, 6], [wt(12, 'caution'), 14, 6], [wt(13, 'abba'), 16, 6], [wt(14, 'pride'), 14, 6], [A(LAST), 14, 6]];\n"
mid3=cut("const shotAt","    {T(t, .25")
titles="""    {T(t, .25, wt(0, 'jesus', -.1), ['CALL NO MAN', 'YOUR FATHER'], 108, ['g', 'r'], 'up')}
    {T(t, wt(0, 'jesus', -.1), NX(0), ['SO WHY DO WE', 'SAY “FATHER”?'], 96, ['g', 'c'])}
    {CHIP(t, .3, NX(0), 'MATTHEW 23:9')}
    {T(t, A(1), NX(1), ['A BANNED', 'WORD?'], 130, ['g', 'r'])}
    {T(t, A(2), wt(2, 'jerusalem', -.1), ['MATTHEW 23'], 130, ['g'], 'up')}
    {T(t, wt(2, 'jerusalem', -.1), NX(2), ['SCRIBES &', 'PHARISEES'], 112, ['g', 'c'])}
    {CHIP(t, A(2), NX(2), 'JERUSALEM · HOLY WEEK')}
    {T(t, A(3), NX(3), ['CHIEF SEATS.', '“RABBI, RABBI”'], 100, ['g', 'r'], 'up')}
    {CHIP(t, A(3), NX(3), 'MATTHEW 23:6–7')}
    {T(t, A(4), NX(4), ['“ONE IS', 'YOUR MASTER”'], 108, ['g', 'c'], 'up')}
    {CHIP(t, A(4), NX(4), 'MATTHEW 23:8')}
    {T(t, A(5), wt(5, 'heaven', -.1), ['“CALL NO MAN', 'YOUR FATHER”'], 100, ['g', 'r'], 'up')}
    {T(t, wt(5, 'heaven', -.1), NX(5), ['“ONE IS YOUR', 'FATHER IN HEAVEN”'], 84, ['g', 'c'])}
    {CHIP(t, A(5), NX(5), 'MATTHEW 23:9')}
    {T(t, A(6), NX(6), ['THE GREATEST', 'SHALL SERVE'], 108, ['g', 'c'], 'up')}
    {CHIP(t, A(6), NX(6), 'MATTHEW 23:11')}
    {T(t, A(7), wt(7, 'stephen', -.1), ['A FLAT', 'BAN?'], 130, ['g', 'r'], 'up')}
    {T(t, wt(7, 'stephen', -.1), NX(7), ['“MEN, BRETHREN,', 'AND FATHERS”'], 92, ['g', 'c'])}
    {CHIP(t, wt(7, 'stephen', -.1), NX(7), 'ACTS 7:2 · STEPHEN')}
    {T(t, A(8), wt(8, 'abraham', -.1), ['PAUL: “I HAVE', 'BEGOTTEN YOU”'], 92, ['g', 'c'], 'up')}
    {CHIP(t, A(8), wt(8, 'abraham', -.1), '1 CORINTHIANS 4:15')}
    {T(t, wt(8, 'abraham', -.1), NX(8), ['ABRAHAM:', '“FATHER OF US ALL”'], 88, ['g', 'c'])}
    {CHIP(t, wt(8, 'abraham', -.1), NX(8), 'ROMANS 4:16')}
    {T(t, A(9), NX(9), ['“HONOUR', 'THY FATHER”'], 108, ['g', 'c'], 'up')}
    {CHIP(t, A(9), NX(9), 'MATTHEW 15:4')}
    {T(t, A(10), wt(10, 'many', -.1), ['SO WHAT', 'DID HE MEAN?'], 108, ['g', 'r'], 'up')}
    {T(t, wt(10, 'many', -.1), NX(10), ['A WARNING', 'ABOUT STATUS'], 104, ['g', 'c'])}
    {T(t, A(11), wt(11, 'exaggeration', -.1), ['CATHOLIC &', 'ORTHODOX'], 108, ['g', 'c'], 'up')}
    {T(t, wt(11, 'exaggeration', -.1), NX(11), ['EXAGGERATION.', 'A SPIRITUAL FATHER'], 84, ['g', 'c'])}
    {T(t, A(12), NX(12), ['MANY', 'PROTESTANTS:', 'A CAUTION'], 96, ['g', 'g', 'c'], 'up')}
    {T(t, A(13), wt(13, 'jeremias', -.1), ['ABBA', '= FATHER'], 130, ['g', 'c'], 'up')}
    {CHIP(t, A(13), wt(13, 'jeremias', -.1), 'MARK 14:36')}
    {T(t, wt(13, 'jeremias', -.1), wt(13, 'barr', -.1), ['JEREMIAS:', '“A CHILD’S WORD”'], 92, ['g', 'c'])}
    {T(t, wt(13, 'barr', -.1), NX(13), ['JAMES BARR:', 'THE ORDINARY WORD'], 92, ['g', 'c'])}
    {T(t, A(14), NX(14), ['A BAN', 'ON A WORD?', 'OR ON PRIDE?'], 96, ['g', 'c', 'r'], 'up')}
"""
k=cut("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'","export const StoryCover")
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={DD294} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>MATTHEW 23:9</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 118, lineHeight: 1.04, whiteSpace: 'nowrap' }}>CALL NO MAN</div>
  <div style={{ ...abs(30, 580, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 190, lineHeight: 1.04, whiteSpace: 'nowrap' }}>FATHER</div>
  <div style={{ ...abs(30, 800, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 66, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>DID HE MEAN IT?</div>
  <div style={{ ...abs(90, 890, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“call no man your father upon the earth”</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+mid1+clips+shots+mid2+hits+mid3+titles+k+cover)
