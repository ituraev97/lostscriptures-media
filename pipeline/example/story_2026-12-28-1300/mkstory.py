import json
old=open('Story_old.tsx').read()
info=json.load(open('picinfo.json'))
def cut(a,b=None):
    i=old.index(a); j=old.index(b,i) if b else len(old); return old[i:j]
head=cut("import React","const DOR")
head=head.replace("const mk","const mk")
SC="const SCH = 'Julius Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;\nconst DORE = 'Gustave Doré, Bible (1866)' + pd;\nconst DG = 'Gustave Doré, Bible Gallery (1866)' + pd;\nconst ROB = 'David Roberts, The Holy Land (1842–49)' + pd;\nconst MC = 'From the Manger to the Cross (1912)' + pd;\nconst mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });\n"
cr={'s292':('SCH','“Elisa erweckt den Sohn der Sunamitin vom Tode” (Elisha and the Shunammite, 2 Kings 4)'),
's282':('SCH','“Auferweckung des Sohnes der Witwe” (Elijah and the widow’s son, 1 Kings 17)'),
's280':('SCH','“Elias wird von Raben gespeist” (Elijah fed by ravens)'),
's284':('SCH','“Elias tödtet die Baalspriester” (Elijah and the priests of Baal)'),
's286':('SCH','“Der Herr erscheint dem Elia auf dem Berge Horeb” (Elijah on Horeb)'),
's290':('SCH','“Elias Himmelfahrt” (Elijah taken up, 2 Kings 2)'),
's298':('SCH','“Josias vernimmt des Herrn Wort aus dem Gesetzbuch” (a king hears a scribe read)'),
'b408':('DORE','“Ruth et Noémi” (Ruth and Naomi)'),'b412':('DORE','“Ruth et Booz” (Ruth gleaning among the reapers)'),
'd174':('DG','“Elijah destroying the messengers of Ahaziah”'),'d178':('DG','“Elijah’s ascent in a chariot of fire”'),
'r128':('ROB','“Mount Tabor, from the Plain of Esdraelon”'),'r131':('ROB','“General View of Nazareth”'),'r134':('ROB','“Fountain of the Virgin, Nazareth”'),
'r243':('ROB','“Mount Carmel”'),'r246':('ROB','“Ramla”'),'r270':('ROB','“Sarepta”')}
cons=SC
for n,(s,c) in cr.items():
    w,h=info[n]; cons+=f"const {n.upper()} = mk('{n}', {w}, {h}, {s} + ' · {c}');\n"
helpers=cut("const A = (i: number","const mc = ")
clips="""const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, MC + ' · ' + cr, at, mx);
const F1 = (at: number, mx = 3) => mc('f1.mp4', 720, 'a mother and child at a window', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 720, 'a mother, a boy and a man at a doorway', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 720, 'a rider at a city gate', at, mx), F4 = (at: number, mx = 3) => mc('f4.mp4', 720, 'a caravan of travellers', at, mx), F5 = (at: number, mx = 3) => mc('f5.mp4', 720, 'travellers on a hill road', at, mx), F6 = (at: number, mx = 3) => mc('f6.mp4', 720, 'a man speaking to a crowd on a hillside', at, mx), F7 = (at: number, mx = 3) => mc('f7.mp4', 720, 'a man leading a veiled woman on a donkey', at, mx);
"""
shots="""L(0, [ft(S292, [.5, .5, 1.0], [.4, .6, 1.6]), ft(S282, [.35, .45, 1.1], [.3, .55, 1.8]), F1(0, 2.0)]);
L(1, [ft(R128, [.3, .5, 1.0], [.7, .5, 1.4]), F2(0, 2.4), ft(R134, [.5, .5, 1.0], [.5, .45, 1.4]), ft(R131, [.3, .5, 1.1], [.6, .5, 1.5])]);
L(2, [F1(2, 2.4), ft(S292, [.75, .3, 1.2], [.75, .3, 1.7]), ft(R131, [.7, .5, 1.0], [.3, .5, 1.3]), F2(3, 2.0)]);
L(3, [ft(B412, [.5, .4, 1.0], [.55, .65, 1.5]), ft(B412, [.4, .85, 1.4], [.35, .75, 1.7]), F2(1, 2.0), ft(S282, [.25, .5, 1.5], [.2, .55, 1.9])]);
L(4, [ft(S292, [.15, .5, 1.5], [.2, .45, 1.8]), F7(0, 2.8), F3(0, 2.4)]);
L(5, [ft(R243, [.5, .5, 1.0], [.7, .5, 1.5]), F5(0, 2.6), F7(3, 2.4)]);
L(6, [ft(S292, [.4, .5, 1.0], [.75, .35, 1.7]), F6(0, 3.0), ft(D178, [.3, .8, 1.0], [.3, .7, 1.8])]);
L(7, [ft(S282, [.7, .3, 1.3], [.35, .55, 1.6]), ft(D178, [.5, .2, 1.2], [.5, .3, 1.4])]);
L(8, [ft(S282, [.5, .5, 1.0], [.4, .6, 1.6]), ft(S282, [.15, .6, 1.6], [.2, .65, 2.0]), ft(S292, [.45, .6, 1.4], [.5, .5, 1.1]), ft(D178, [.5, .3, 1.0], [.5, .25, 1.5]), F2(2, 2.0)]);
L(9, [ft(S292, [.4, .6, 1.7], [.4, .55, 2.2])]);
L(10, [ft(R131, [.5, .5, 1.0], [.5, .5, 1.4]), ft(B408, [.5, .5, 1.1], [.4, .4, 1.6]), F1(0, 2.4), ft(S292, [.7, .4, 1.1], [.3, .4, 1.5])]);
L(11, [ft(R246, [.3, .5, 1.0], [.7, .5, 1.4]), ft(R270, [.5, .5, 1.0], [.3, .5, 1.4]), F7(0, 2.6), ft(B408, [.5, .5, 1.0], [.45, .6, 1.4])]);
L(12, [ft(S298, [.3, .5, 1.0], [.7, .5, 1.5]), ft(S298, [.75, .5, 1.5], [.7, .4, 1.9]), F3(2, 2.4), ft(S292, [.5, .5, 1.0], [.5, .4, 1.3])]);
L(13, [ft(R243, [.7, .5, 1.0], [.3, .5, 1.3]), ft(S292, [.5, .5, 1.0], [.5, .5, 1.3])]);
L(14, [F5(0, 2.8), ft(R128, [.3, .5, 1.0], [.7, .5, 1.3])]);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'the room'], [A(3), 'the death'], [A(5), 'the ride'], [A(8), 'the miracle'], [A(10), 'it is well'], [A(11), 'the land']];
"""
mid2=cut("const SHs = ","const HITS").replace('Matthew 23 · rabbi, father, master','2 Kings 4 · the Shunammite woman')
hits="const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'well'), 18, 6], [wt(0, 'dead'), 18, 6], [wt(3, 'head'), 16, 6], [wt(3, 'dies'), 22, 6], [wt(4, 'well'), 14, 6], [wt(5, 'well', 0, 1), 22, 6], [wt(6, 'feet'), 16, 6], [wt(7, 'hearing'), 18, 6], [wt(8, 'sneezes'), 26, 8], [wt(9, 'son'), 14, 6], [wt(10, 'shalom'), 18, 6], [wt(11, 'famine'), 18, 6], [wt(12, 'restores'), 14, 6], [A(LAST), 24, 8]];\n"
mid3=cut("const shotAt","    {T(t, .25")
titles="""    {T(t, .25, wt(0, 'son', -.1), ['SHE SAID', 'IT IS WELL'], 108, ['g', 'r'], 'up')}
    {T(t, wt(0, 'son', -.1), NX(0), ['HER SON WAS', 'DEAD'], 100, ['g', 'r'])}
    {CHIP(t, .3, NX(0), '2 KINGS 4:26')}
    {T(t, A(1), wt(1, 'builds', -.1), ['SHUNEM'], 130, ['g'], 'up')}
    {T(t, wt(1, 'builds', -.1), NX(1), ['A LITTLE ROOM', 'ON THE WALL'], 100, ['g', 'c'])}
    {CHIP(t, A(1), NX(1), '2 KINGS 4:8–10')}
    {T(t, A(2), wt(2, 'promises', -.1), ['NO SON.', 'HUSBAND OLD.'], 108, ['g', 'r'], 'up')}
    {T(t, wt(2, 'promises', -.1), wt(2, 'says', -.1), ['“THOU SHALT', 'EMBRACE A SON”'], 92, ['g', 'c'])}
    {T(t, wt(2, 'says', -.1), NX(2), ['“DO NOT LIE UNTO', 'THINE HANDMAID”'], 80, ['g', 'c'])}
    {CHIP(t, A(2), NX(2), '2 KINGS 4:14–16')}
    {T(t, A(3), wt(3, 'cries', -.1), ['THE REAPERS'], 120, ['g'], 'up')}
    {T(t, wt(3, 'cries', -.1), wt(3, 'sits', -.1), ['“MY HEAD,', 'MY HEAD”'], 120, ['g', 'r'])}
    {T(t, wt(3, 'sits', -.1), NX(3), ['NOON.', 'THEN HE DIES.'], 100, ['g', 'r'])}
    {CHIP(t, A(3), NX(3), '2 KINGS 4:18–20')}
    {T(t, A(4), wt(4, 'says', -.1), ['THE PROPHET’S', 'BED'], 100, ['g', 'c'], 'up')}
    {T(t, wt(4, 'says', -.1), NX(4), ['“IT SHALL', 'BE WELL”'], 108, ['g', 'r'])}
    {CHIP(t, A(4), NX(4), '2 KINGS 4:21–23')}
    {T(t, A(5), wt(5, 'is', -.1), ['MOUNT CARMEL'], 100, ['g'], 'up')}
    {T(t, wt(5, 'is', -.1), wt(5, 'says', -.1), ['“IS IT WELL', 'WITH THE CHILD?”'], 92, ['g', 'c'])}
    {T(t, wt(5, 'says', -.1), NX(5), ['“IT IS', 'WELL”'], 130, ['g', 'g'])}
    {CHIP(t, A(5), NX(5), '2 KINGS 4:25–26')}
    {T(t, A(6), wt(6, 'says', -.1), ['SHE SEIZES', 'HIS FEET'], 108, ['g', 'r'], 'up')}
    {T(t, wt(6, 'says', -.1), NX(6), ['“THE LORD HATH', 'HID IT FROM ME”'], 84, ['g', 'c'])}
    {CHIP(t, A(6), NX(6), '2 KINGS 4:27')}
    {T(t, A(7), wt(7, 'neither', -.1), ['GEHAZI’S STAFF'], 104, ['g'], 'up')}
    {T(t, wt(7, 'neither', -.1), NX(7), ['NEITHER VOICE,', 'NOR HEARING'], 96, ['g', 'r'])}
    {CHIP(t, A(7), NX(7), '2 KINGS 4:29–31')}
    {T(t, A(8), wt(8, 'lies', -.1), ['DOOR SHUT.', 'HE PRAYS.'], 108, ['g', 'c'], 'up')}
    {T(t, wt(8, 'lies', -.1), wt(8, 'boy', -.1), ['MOUTH TO MOUTH', 'EYES TO EYES'], 92, ['g', 'c'])}
    {T(t, wt(8, 'boy', -.1), NX(8), ['SEVEN', 'SNEEZES'], 130, ['g', 'r'])}
    {CHIP(t, A(8), NX(8), '2 KINGS 4:33–35')}
    {T(t, A(9), NX(9), ['“TAKE UP', 'THY SON”'], 120, ['g', 'c'], 'up')}
    {CHIP(t, A(9), NX(9), '2 KINGS 4:36–37')}
    {T(t, A(10), wt(10, 'shalom', -.1), ['WHAT DID', 'SHE MEAN?'], 108, ['g', 'r'], 'up')}
    {T(t, wt(10, 'shalom', -.1), wt(10, 'spurgeon', -.1), ['SHALOM', '= PEACE'], 130, ['g', 'c'])}
    {CHIP(t, wt(10, 'shalom', -.1), wt(10, 'spurgeon', -.1), 'HEBREW · 2 KINGS 4:23, 26')}
    {T(t, wt(10, 'spurgeon', -.1), wt(10, 'coffman', -.1), ['SPURGEON:', 'FAITH'], 108, ['g', 'c'])}
    {T(t, wt(10, 'coffman', -.1), wt(10, 'never', -.1), ['COFFMAN:', 'A GUARDED ANSWER'], 88, ['g', 'c'])}
    {T(t, wt(10, 'never', -.1), NX(10), ['SHE NEVER SAYS', '“MY SON IS DEAD”'], 84, ['g', 'r'])}
    {T(t, A(11), wt(11, 'warns', -.1), ['FAMINE'], 130, ['g', 'r'], 'up')}
    {T(t, wt(11, 'warns', -.1), wt(11, 'returns', -.1), ['SEVEN YEARS', 'AWAY'], 108, ['g', 'c'])}
    {T(t, wt(11, 'returns', -.1), NX(11), ['HER LAND', 'TAKEN'], 108, ['g', 'r'])}
    {CHIP(t, A(11), NX(11), '2 KINGS 8:1–3')}
    {T(t, A(12), wt(12, 'restores', -.1), ['THAT VERY', 'MOMENT'], 108, ['g', 'c'], 'up')}
    {T(t, wt(12, 'restores', -.1), NX(12), ['“RESTORE ALL', 'THAT WAS HERS”'], 92, ['g', 'c'])}
    {CHIP(t, A(12), NX(12), '2 KINGS 8:4–6')}
    {T(t, A(13), NX(13), ['DENIAL,', 'OR FAITH?'], 120, ['g', 'r'], 'up')}
"""
k=cut("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'","export const StoryCover")
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={S292} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>2 KINGS 4:26</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 118, lineHeight: 1.04, whiteSpace: 'nowrap' }}>SHE SAID</div>
  <div style={{ ...abs(30, 580, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>IT IS WELL</div>
  <div style={{ ...abs(30, 800, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 64, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>HER SON WAS DEAD</div>
  <div style={{ ...abs(90, 890, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“is it well with the child?” “it is well”</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+helpers+clips+shots+mid2+hits+mid3+titles+k+cover)
