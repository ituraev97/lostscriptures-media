import json,re
old=open('Story_old.tsx').read(); info=json.load(open('picinfo.json'))
def idx(a,start=0): return old.index(a,start)
head=old[:idx("const SCH =")]
cons="""const SCH = 'Julius Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const GAL = 'Gustave Doré, Bible Gallery (c. 1880)' + pd;
const TIL = 'James Tissot, Life of Our Saviour (1899)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const M1 = 'From the Manger to the Cross (1912)' + pd;
const M2 = 'The King of Kings (1927)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
"""
cr={'j69':('TIL','“The Miracle of the Loaves and Fishes” (John 6)'),
'j70':('TIL','“The People seek Christ to make Him a King” (John 6)'),
'j78':('TIL','“Ye seek me because ye did eat of the Loaves” (John 6)'),
'j81':('TIL','“Christ reproving the Pharisees” (stand-in plate: men gathered in a hall)'),
'j82':('TIL','“The Pharisees and Sadducees come to tempt Jesus” (stand-in plate)'),
'j90':('TIL','“The Charge to Saint Peter” (Matthew 16)'),
'j93':('TIL','“The First shall be Last” (stand-in plate: Jesus teaching his disciples)'),
'j91':('TIL','“The Pharisees accusing Jesus” (stand-in plate)'),
'j77':('TIL','“Saint Peter walks on the Sea” (Matthew 14, stand-in plate for Peter)'),
'j74':('TIL','“Jesus walking on the Sea” (stand-in plate)'),
'jj67':('TIL','“Judas goes to the Chief Priests” (Mark 14)'),
'jj88':('TIL','“The Lord’s Supper — Judas dipping his hand in the dish”'),
'jj92':('TIL','“The Communion of the Apostles” (Luke 22)'),
'jj94':('TIL','“The Departure of Judas” (John 13)'),
'k129':('TIL','“Jesus in the Synagogue” (Luke 4, stand-in plate)'),
'k140':('TIL','“Jesus teaching in the Synagogue” (Matthew 4, stand-in plate)'),
'g258':('GAL','“Christ among the Doctors” (stand-in plate: scholars and elders)'),
'g262':('GAL','“Jesus healing the Sick” (stand-in plate: a crowd)'),
'g266':('GAL','“The Sermon on the Mount” (stand-in plate: Jesus teaching a crowd)'),
's408':('SCH','“Jesu erste Jünger” (Jesus and his first disciples)'),
's418':('SCH','“Die Heilung des Gichtbrüchigen” (stand-in plate: a crowd with scribes)'),
's424':('SCH','“Die Bergpredigt Jesu” (stand-in plate: Jesus teaching)'),
's430':('SCH','“Jesus und die Sünderin” (stand-in plate: Jesus at a Pharisee’s table)'),
's436':('SCH','“Die Aussendung der zwölf Apostel” (the Twelve)'),
'r152':('ROB','Tiberias on the Sea of Galilee'),
'r155':('ROB','“Sea of Tiberias, looking towards Bashan”'),
'r149':('ROB','a road in Galilee (Cana)')}
for n,(s,c) in cr.items():
    w,h=info[n]; cons+=f"const {n.upper()} = mk('{n}', {w}, {h}, {s} + ' · {c}');\n"
i=idx("const A = (i: number"); j=idx("const mc = ")
helpers=old[i:j]
clips="""const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, cr, at, mx);
const F1 = (at: number, mx = 3) => mc('f1.mp4', 734, M1 + ' · film still, travellers on a hillside at night', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 720, M1 + ' · film still, men at a table by an arched window', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 728, M1 + ' · film still, a robed man among a crowd', at, mx), F8 = (at: number, mx = 3) => mc('f8.mp4', 814, M2 + ' · film still, a vast crowd', at, mx);
"""
shots="""L(0, [ft(K140, [.5, .35, 1.0], [.5, .65, 1.0], 2.6), F3(0, 2.3), ft(K129, [.5, .3, 1.0], [.5, .7, 1.0])]);
L(1, [ft(R152, [.3, .5, 1.0], [.7, .5, 1.3], 2.3), ft(J69, [.2, .4, 1.0], [.8, .5, 1.5], 2.3), ft(J70, [.7, .6, 1.0], [.3, .6, 1.4])]);
L(2, [ft(R155, [.2, .5, 1.0], [.8, .5, 1.4], 2.6), ft(J78, [.7, .3, 1.1], [.4, .4, 1.6], 2.6), ft(G266, [.5, .45, 1.0], [.5, .4, 1.6])]);
L(3, [ft(J91, [.5, .3, 1.0], [.5, .6, 1.0], 2.3), ft(G258, [.5, .5, 1.0], [.5, .4, 1.5])]);
L(4, [ft(S418, [.4, .5, 1.0], [.7, .45, 1.6], 2.5), F3(0, 2.5), ft(K129, [.5, .65, 1.0], [.5, .25, 1.0])]);
L(5, [ft(G258, [.5, .35, 1.4], [.5, .6, 1.4], 2.8), ft(J81, [.5, .4, 1.0], [.3, .5, 1.5], 2.8), F2(0, 2.8)]);
L(6, [ft(J91, [.35, .35, 1.8], [.65, .35, 1.8], 1.9), ft(G262, [.65, .4, 1.6], [.4, .5, 1.3])]);
L(7, [F1(0, 2.5), ft(R149, [.3, .6, 1.0], [.7, .5, 1.3])]);
L(8, [ft(S436, [.5, .4, 1.0], [.5, .35, 1.8], 3.4)]);
L(9, [ft(J77, [.5, .5, 1.0], [.5, .35, 1.0], 2.6), ft(J90, [.3, .4, 1.0], [.7, .5, 1.5])]);
L(10, [ft(JJ92, [.5, .5, 1.0], [.65, .45, 1.5], 2.6), ft(JJ88, [.5, .5, 1.0], [.7, .5, 1.5], 2.6), ft(S430, [.5, .45, 1.0], [.5, .5, 1.5])]);
L(11, [ft(G266, [.5, .45, 1.3], [.5, .4, 1.9], 2.7), ft(J74, [.5, .3, 1.0], [.5, .7, 1.0], 2.7), ft(S424, [.5, .35, 1.0], [.5, .35, 1.7])]);
L(12, [F8(0, 2.6), ft(J91, [.3, .5, 1.5], [.7, .4, 1.5], 2.6), ft(R155, [.8, .5, 1.1], [.3, .5, 1.5], 2.6), ft(G262, [.5, .5, 1.1], [.5, .4, 1.6])]);
L(13, [ft(JJ88, [.4, .5, 1.1], [.8, .4, 1.6], 2.7), ft(JJ94, [.5, .3, 1.0], [.5, .7, 1.0], 2.7), ft(JJ67, [.5, .5, 1.0], [.8, .5, 1.6])]);
L(14, [ft(S408, [.8, .35, 1.4], [.4, .4, 1.4], 1.6), ft(J77, [.5, .65, 1.0], [.5, .4, 1.0])]);
L(15, [ft(R155, [.5, .5, 1.0], [.6, .5, 1.2])]);
const CH: [number, string][] = [[0, 'the saying'], [A(1), 'capernaum'], [A(4), 'the hard saying'], [A(5), 'blood law'], [A(7), 'they left'], [A(9), 'peter'], [A(10), 'two readings'], [A(12), 'the slander'], [A(13), 'judas'], [A(14), 'would you stay?']];
"""
a=idx("const SHs =")
b=idx("const HITS")
mid=old[a:b].replace("Acts 20 · Eutychus at Troas","John 6 · Capernaum")
hits="""const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'flesh'), 14, 6], [wt(0, 'blood'), 16, 6], [wt(0, 'away'), 18, 6], [wt(4, 'flesh'), 14, 6], [wt(4, 'blood'), 22, 8], [A(7), 26, 8], [wt(9, 'eternal'), 12, 6], [wt(13, 'judas'), 16, 6], [wt(13, 'betrayed'), 24, 8], [A(LAST), 24, 8]];
"""
c=idx("const shotAt"); d=idx("export const StoryVideo")
mid2=old[c:d]
e=idx("    {T(t, .25,"); f=idx("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'")
ov="""    {T(t, .25, wt(0, 'jesus', -.1), ['EAT MY FLESH', 'DRINK MY BLOOD'], 100, ['g', 'r'], 'up')}
    {T(t, wt(0, 'jesus', -.1), wt(0, 'almost', -.1), ['SAID IN A', 'SYNAGOGUE'], 110, ['g', 'c'])}
    {T(t, wt(0, 'almost', -.1), NX(0), ['ALMOST EVERYONE', 'WALKED AWAY'], 100, ['g', 'r'])}
    {CHIP(t, .3, NX(0), 'JOHN 6:53–66')}
    {T(t, A(1), wt(1, 'passover', -.1), ['CAPERNAUM', 'JOHN 6'], 110, ['g', 'c'], 'up')}
    {T(t, wt(1, 'passover', -.1), wt(1, 'crowd', -.1), ['PASSOVER', 'IS NEAR'], 110, ['g', 'r'])}
    {T(t, wt(1, 'crowd', -.1), NX(1), ['THE CROWD', 'WANTS BREAD'], 104, ['g', 'c'])}
    {CHIP(t, A(1), NX(1), 'JOHN 6:4')}
    {T(t, A(2), wt(2, 'then', -.1), ['THEIR FATHERS ATE', 'MANNA — AND DIED'], 92, ['g', 'c'], 'up')}
    {T(t, wt(2, 'then', -.1), NX(2), ['“I AM THE', 'LIVING BREAD”'], 112, ['g', 'g'], 'slam')}
    {CHIP(t, A(2), NX(2), 'JOHN 6:48–51')}
    {T(t, A(3), NX(3), ['“HOW CAN THIS MAN', 'GIVE US HIS FLESH?”'], 90, ['g', 'r'], 'up')}
    {CHIP(t, A(3), NX(3), 'JOHN 6:52')}
    {T(t, A(4), wt(4, 'except', -.1), ['HE DOES NOT', 'SOFTEN IT'], 112, ['g', 'c'], 'up')}
    {T(t, wt(4, 'except', -.1), NX(4), ['EAT HIS FLESH', 'DRINK HIS BLOOD'], 100, ['g', 'r'], 'slam')}
    {CHIP(t, A(4), NX(4), 'JOHN 6:53')}
    {T(t, A(5), wt(5, 'god', -.1), ['LEVITICUS 17'], 130, ['g'], 'up')}
    {T(t, wt(5, 'god', -.1), wt(5, 'jewish', -.1), ['GOD FORBIDS', 'EATING BLOOD'], 104, ['g', 'r'])}
    {T(t, wt(5, 'jewish', -.1), NX(5), ['A JEWISH EAR:', 'BEYOND SHOCKING'], 96, ['g', 'c'])}
    {CHIP(t, A(5), NX(5), 'LEVITICUS 17:10–14')}
    {T(t, A(6), NX(6), ['“AN HARD SAYING.', 'WHO CAN HEAR IT?”'], 92, ['g', 'r'], 'up')}
    {CHIP(t, A(6), NX(6), 'JOHN 6:60')}
    {T(t, A(7), NX(7), ['MANY WENT BACK,', 'WALKED NO MORE'], 74, ['g', 'r'], 'slam')}
    {CHIP(t, A(7), NX(7), 'JOHN 6:66')}
    {T(t, A(8), NX(8), ['“WILL YE ALSO', 'GO AWAY?”'], 118, ['g', 'c'], 'slam')}
    {CHIP(t, A(8), NX(8), 'JOHN 6:67')}
    {T(t, A(9), wt(9, 'thou', -.1), ['“LORD, TO WHOM', 'SHALL WE GO?”'], 96, ['g', 'g'], 'up')}
    {T(t, wt(9, 'thou', -.1), NX(9), ['“WORDS OF', 'ETERNAL LIFE”'], 108, ['g', 'c'])}
    {CHIP(t, A(9), NX(9), 'JOHN 6:68 · PETER')}
    {T(t, A(10), wt(10, 'catholic', -.1), ['WHAT DID', 'HE MEAN?'], 124, ['g', 'c'], 'up')}
    {T(t, wt(10, 'catholic', -.1), wt(10, 'many', -.1), ['COMMUNION:', 'CATHOLIC · ORTHODOX'], 86, ['g', 'c'])}
    {T(t, wt(10, 'many', -.1), NX(10), ['BELIEF ITSELF:', 'MANY PROTESTANTS'], 92, ['g', 'c'])}
    {T(t, A(11), wt(11, 'spirit', -.1), ['JOHN 6:63'], 150, ['g'], 'up')}
    {T(t, wt(11, 'spirit', -.1), wt(11, 'flesh', -.1), ['“THE SPIRIT', 'QUICKENETH”'], 108, ['g', 'g'])}
    {T(t, wt(11, 'flesh', -.1), wt(11, 'words', -.1), ['“THE FLESH', 'PROFITETH NOTHING”'], 88, ['g', 'r'])}
    {T(t, wt(11, 'words', -.1), NX(11), ['“THEY ARE', 'SPIRIT”'], 120, ['g', 'c'])}
    {T(t, A(12), wt(12, 'tertullian', -.1), ['OUTSIDERS WERE', 'HORRIFIED TOO'], 100, ['g', 'c'], 'up')}
    {T(t, wt(12, 'tertullian', -.1), wt(12, 'minooshus', -.1), ['TERTULLIAN:', '“MURDER AND EAT', 'A CHILD”'], 82, ['g', 'r', 'r'])}
    {T(t, wt(12, 'minooshus', -.1), NX(12), ['MINUCIUS FELIX:', 'AN INFANT', 'COVERED WITH MEAL'], 76, ['g', 'c', 'r'])}
    {CHIP(t, A(12), NX(12), 'APOLOGY 7 · OCTAVIUS 9')}
    {T(t, A(13), wt(13, 'devil', -.1), ['ONE MORE NAME'], 96, ['g'], 'up')}
    {T(t, wt(13, 'devil', -.1), wt(13, 'judas', -.1), ['“ONE OF YOU', 'IS A DEVIL”'], 108, ['g', 'r'])}
    {T(t, wt(13, 'judas', -.1), wt(13, 'stayed', -.1), ['JUDAS,', 'SON OF SIMON'], 108, ['g', 'c'])}
    {T(t, wt(13, 'stayed', -.1), wt(13, 'betrayed', -.1), ['JUDAS', 'STAYED'], 124, ['g', 'c'], 'slam')}
    {T(t, wt(13, 'betrayed', -.1), NX(13), ['AND BETRAYED', 'HIM'], 112, ['g', 'r'], 'slam')}
    {CHIP(t, A(13), NX(13), 'JOHN 6:70–71')}
    {T(t, A(14), wt(14, 'peter', -.1), ['MANY LEFT OVER', 'ONE SENTENCE'], 96, ['g', 'r'], 'up')}
    {T(t, wt(14, 'peter', -.1), NX(14), ['PETER STAYED.', 'WOULD YOU?'], 108, ['g', 'r'], 'slam')}
"""
g=idx("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'"); h=idx("export const StoryCover")
endcard=old[g:h]
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={JJ92} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>JOHN 6:53</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>EAT MY FLESH</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 100, lineHeight: 1.04, whiteSpace: 'nowrap' }}>DRINK MY BLOOD</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>AND THEY WALKED AWAY</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>Capernaum · the hard saying</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+helpers+clips+shots+mid+hits+mid2+old[d:e]+ov+endcard+cover)
