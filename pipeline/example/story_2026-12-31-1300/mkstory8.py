import json,re
old=open('Story_old.tsx').read(); info=json.load(open('picinfo.json'))
def idx(a,start=0): return old.index(a,start)
head=old[:idx("const SCH =")]
cons="""const SCH = 'Julius Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const GAL = 'Gustave Doré, Bible Gallery (c. 1880)' + pd;
const TOT = 'James Tissot, Old Testament (1904)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const M1 = 'The Ten Commandments (1923)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
"""
cr={
'a214':('TOT','“Moses and Aaron Speak to the People” (stand-in plate: priests before a crowd)'),
'a275':('TOT','“Moses Forbids the People to Follow Him” (stand-in plate: a priest before the people)'),
'a276':('TOT','“The Costume of the High Priest”'),
'a290':('TOT','“Miriam Shut Out from the Camp” (Numbers 12, stand-in plate: a leper outside the camp)'),
'a302':('TOT','“Death of Aaron” (stand-in plate: a burial on a hillside)'),
'b194':('TOT','“The Wisdom of Solomon” (stand-in plate: a king on his throne)'),
'b198':('TOT','“Solomon and the Queen of Sheba” (stand-in plate: a royal court)'),
'b240':('TOT','“The Dead Bodies Thrown Outside the Temple” (2 Kings 10, stand-in plate: temple steps)'),
'b260':('TOT','“The Priests” (1 Chronicles 24: priests in white linen)'),
'b277':('TOT','“Solomon Is Made King” (stand-in plate: a king on his throne)'),
'b285':('TOT','“The Procession on the Walls of Jerusalem” (Nehemiah 12: walls and towers)'),
'b332':('TOT','“Praying in the Temple” (Psalm 66)'),
'b349':('TOT','“I Will Worship Toward Thy Temple” (Psalm 138)'),
'b351':('TOT','“Isaiah”'),
'g158':('GAL','“Solomon” (stand-in plate: an aged king)'),
'g162':('GAL','“The Judgment of Solomon” (stand-in plate: a king on his throne)'),
'g166':('GAL','“The Cedars Destined for the Temple” (1 Kings 5)'),
'g190':('GAL','“Isaiah”'),
'g194':('GAL','“The Destruction of Sennacherib’s Host” (Isaiah 37)'),
'g238':('GAL','“Heliodorus Punished in the Temple” (2 Maccabees 3, stand-in plate: a man struck down in the temple)'),
's266':('SCH','“Davids Volkszählung wird mit Pestilenz gestraft” (2 Samuel 24, stand-in plate: an angel and an altar)'),
's272':('SCH','“Salomo baut das Haus des Herrn” (1 Kings 6: building the temple)'),
's300':('SCH','“Die Zerstörung Jerusalems und Wegführung der Israeliten nach Babel” (stand-in plate: soldiers and captives)'),
's304':('SCH','“Die Gründung des neuen Tempels zu Jerusalem” (Ezra 3: a priest with trumpets)'),
's306':('SCH','“Bau und Befestigung der neuen Stadtmauer” (Nehemiah, stand-in plate: a city wall)'),
's308':('SCH','“Des Volkes Buße” (Nehemiah 9, stand-in plate: a priest and the people)'),
's336':('SCH','“Der Prophet Hesekiel” (Ezekiel 1, stand-in plate: a prophet seeing God enthroned)'),
'r65':('ROB','“Jerusalem from the road leading to Bethany”'),
'r77':('ROB','“Jerusalem from the South”'),
'r192':('ROB','“Encampment of the pilgrims at Jericho”'),
'r113':('ROB','a Holy Land landscape (stand-in plate: a field)')}
for n,(s,c) in cr.items():
    w,h=info[n]; cons+=f"const {n.upper()} = mk('{n}', {w}, {h}, {s} + ' · {c}');\n"
i=idx("const A = (i: number"); j=idx("const mc = ")
helpers=old[i:j]
fl=[('f1',810,'Egyptian temple gate with a crowd'),('f2',810,'a king alone in a dark temple'),('f3',810,'a king in a temple'),('f4',810,'a crowd on temple steps'),('f5',810,'a procession down an avenue of sphinxes'),('f6',810,'a court with chariots')]
clips="const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, cr, at, mx);\nconst "+", ".join(f"{n.upper()} = (at: number, mx = 3) => mc('{n}.mp4', {vh}, M1 + ' · film still, stand-in: {d}', at, mx)" for n,vh,d in fl)+";\n"
shots="""L(0, [ft(B194, [.5, .3, 1.0], [.5, .45, 1.5], 2.3), F1(0, 2.3), ft(A290, [.5, .75, 1.0], [.45, .35, 1.4])]);
L(1, [ft(B277, [.5, .25, 1.0], [.5, .5, 1.5], 2.4), ft(R77, [.2, .5, 1.0], [.8, .5, 1.3], 2.4), ft(G162, [.5, .3, 1.1], [.5, .5, 1.5])]);
L(2, [ft(S300, [.8, .4, 1.1], [.3, .4, 1.5], 2.1), ft(B285, [.3, .3, 1.0], [.5, .6, 1.5], 2.1), F6(0, 2.1)]);
L(3, [ft(G158, [.5, .3, 1.0], [.5, .45, 1.6], 2.6), F2(0, 2.6)]);
L(4, [F3(0, 2.0), ft(B332, [.5, .3, 1.0], [.5, .6, 1.5])]);
L(5, [ft(B260, [.9, .5, 1.2], [.15, .5, 1.6], 2.2), ft(S304, [.5, .3, 1.1], [.6, .35, 1.7], 2.2), ft(A276, [.5, .3, 1.0], [.5, .55, 1.5])]);
L(6, [F4(0, 2.2), ft(G238, [.5, .3, 1.0], [.5, .6, 1.6], 2.2), ft(A290, [.5, .3, 1.2], [.5, .55, 1.7])]);
L(7, [ft(B240, [.3, .4, 1.1], [.7, .5, 1.6], 2.0), ft(S308, [.4, .4, 1.1], [.7, .45, 1.6], 2.0), F5(0, 2.0)]);
L(8, [ft(A290, [.5, .8, 1.1], [.5, .4, 1.5], 2.4), ft(R113, [.2, .5, 1.0], [.8, .5, 1.4], 2.3), ft(A302, [.3, .5, 1.1], [.7, .5, 1.5])]);
L(9, [ft(A276, [.5, .3, 1.1], [.5, .6, 1.6], 2.2), ft(A214, [.3, .5, 1.1], [.7, .5, 1.6], 2.2), ft(A275, [.5, .4, 1.1], [.5, .4, 1.6])]);
L(10, [ft(B349, [.5, .3, 1.1], [.5, .6, 1.5], 2.7), ft(B332, [.5, .2, 1.1], [.5, .65, 1.5], 2.7), ft(G194, [.5, .5, 1.0], [.6, .3, 1.7], 2.7), ft(G190, [.5, .5, 1.0], [.5, .45, 1.7])]);
L(11, [ft(S266, [.7, .4, 1.1], [.35, .4, 1.6], 2.5), ft(R192, [.3, .5, 1.0], [.7, .5, 1.5], 2.5), ft(G238, [.3, .2, 1.1], [.5, .6, 1.6])]);
L(12, [ft(G190, [.5, .6, 1.0], [.5, .45, 1.6], 2.7), ft(S336, [.5, .3, 1.1], [.5, .55, 1.7], 2.7), ft(B351, [.5, .3, 1.0], [.5, .55, 1.5])]);
L(13, [ft(R65, [.2, .5, 1.0], [.8, .5, 1.4], 3.0), ft(A302, [.7, .4, 1.1], [.3, .5, 1.6], 2.8), ft(B285, [.3, .5, 1.1], [.7, .4, 1.6], 2.8), ft(R113, [.8, .5, 1.0], [.2, .5, 1.3])]);
L(14, [ft(G158, [.5, .55, 1.4], [.5, .4, 1.9])]);
L(15, [ft(R77, [.2, .5, 1.0], [.8, .5, 1.1])]);
const CH: [number, string][] = [[0, 'the hook'], [A(1), 'the king'], [A(3), 'the verse'], [A(5), 'the priests'], [A(6), 'leprosy'], [A(9), 'why so harsh?'], [A(12), 'Isaiah'], [A(13), 'the tablet']];
"""
a=idx("const SHs ="); b=idx("const HITS")
mid=old[a:b].replace('Luke 15 · the Prodigal Son','King Uzziah · 2 Chronicles 26')
assert 'Uzziah' in mid
hits="""const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'struck'), 14, 6], [wt(3, 'destruction'), 18, 8], [wt(5, 'sanctuary'), 14, 6], [wt(6, 'leprosy'), 28, 8], [wt(7, 'thrust'), 16, 6], [wt(8, 'leper'), 18, 8], [wt(11, 'earthquake'), 22, 8], [wt(13, 'open'), 24, 8], [A(LAST), 24, 8]];
"""
c=idx("const shotAt"); d=idx("export const StoryVideo")
mid2=old[c:d]
e=idx("    {T(t, .25,")
ov="""    {T(t, .25, wt(0, 'fiftytwo', -.1), ['A GOOD KING'], 130, ['g'], 'up')}
    {T(t, wt(0, 'fiftytwo', -.1), wt(0, 'then', -.1), ['52 YEARS', 'ON THE THRONE'], 104, ['g', 'c'])}
    {T(t, wt(0, 'then', -.1), wt(0, 'and', -.1), ['ONE STEP INTO', 'THE TEMPLE'], 100, ['g', 'r'])}
    {T(t, wt(0, 'and', -.1), NX(0), ['STRUCK WITH', 'LEPROSY'], 120, ['g', 'r'], 'slam')}
    {CHIP(t, .3, NX(0), '2 CHRONICLES 26')}
    {T(t, A(1), wt(1, 'uzziah', -.1), ['2 CHRONICLES', 'CHAPTER 26'], 104, ['g', 'c'], 'up')}
    {T(t, wt(1, 'uzziah', -.1), wt(1, 'did', -.1), ['KING UZZIAH', 'AT SIXTEEN'], 108, ['g', 'c'])}
    {T(t, wt(1, 'did', -.1), NX(1), ['“RIGHT IN THE SIGHT', 'OF THE LORD”'], 84, ['g', 'g'], 'slam')}
    {CHIP(t, A(1), NX(1), '2 CHRONICLES 26:3–4')}
    {T(t, A(2), wt(2, 'builds', -.1), ['HE BEATS THE', 'PHILISTINES'], 100, ['g', 'c'], 'up')}
    {T(t, wt(2, 'builds', -.1), wt(2, 'shoot', -.1), ['TOWERS AND', 'WAR ENGINES'], 108, ['g', 'g'])}
    {T(t, wt(2, 'shoot', -.1), NX(2), ['ARROWS AND', 'GREAT STONES'], 108, ['g', 'r'], 'slam')}
    {CHIP(t, A(2), NX(2), '2 CHRONICLES 26:6–15')}
    {T(t, A(3), wt(3, 'but', -.1), ['THEN COMES', 'THE VERSE'], 110, ['g', 'c'], 'up')}
    {T(t, wt(3, 'but', -.1), wt(3, 'heart', -.1), ['“WHEN HE', 'WAS STRONG”'], 112, ['g', 'g'])}
    {T(t, wt(3, 'heart', -.1), NX(3), ['“HIS HEART WAS', 'LIFTED UP”'], 100, ['g', 'r'], 'slam')}
    {CHIP(t, A(3), NX(3), '2 CHRONICLES 26:16')}
    {T(t, A(4), wt(4, 'to', -.1), ['ONE DAY, HE WALKS', 'INTO THE TEMPLE'], 88, ['g', 'c'], 'up')}
    {T(t, wt(4, 'to', -.1), NX(4), ['TO BURN', 'INCENSE'], 130, ['g', 'r'], 'slam')}
    {T(t, A(5), wt(5, 'it', -.1), ['EIGHTY', 'PRIESTS'], 130, ['g', 'c'], 'up')}
    {T(t, wt(5, 'it', -.1), wt(5, 'go', -.1), ['“IT APPERTAINETH', 'NOT UNTO THEE”'], 84, ['g', 'r'], 'slam')}
    {T(t, wt(5, 'go', -.1), NX(5), ['“GO OUT OF', 'THE SANCTUARY”'], 92, ['g', 'g'])}
    {CHIP(t, A(5), NX(5), '2 CHRONICLES 26:17–18')}
    {T(t, A(6), wt(6, 'and', -.1), ['THE KING', 'IS FURIOUS'], 118, ['g', 'r'], 'up')}
    {T(t, wt(6, 'and', -.1), wt(6, 'leprosy', -.1), ['HE RAGES AT', 'THE PRIESTS'], 104, ['g', 'c'])}
    {T(t, wt(6, 'leprosy', -.1), NX(6), ['LEPROSY ON', 'HIS FOREHEAD'], 104, ['r', 'g'], 'slam')}
    {CHIP(t, A(6), NX(6), '2 CHRONICLES 26:19')}
    {T(t, A(7), wt(7, 'yea', -.1), ['THEY THRUST', 'HIM OUT'], 116, ['g', 'c'], 'up')}
    {T(t, wt(7, 'yea', -.1), NX(7), ['HE HIMSELF HASTED', 'TO GO OUT'], 92, ['g', 'r'], 'slam')}
    {CHIP(t, A(7), NX(7), '2 CHRONICLES 26:20')}
    {T(t, A(8), wt(8, 'and', -.1), ['A SEPARATE', 'HOUSE'], 120, ['g', 'c'], 'up')}
    {T(t, wt(8, 'and', -.1), wt(8, 'for', -.1), ['BURIED IN', 'THE FIELD'], 116, ['g', 'g'])}
    {T(t, wt(8, 'for', -.1), NX(8), ['“HE IS', 'A LEPER”'], 130, ['g', 'r'], 'slam')}
    {CHIP(t, A(8), NX(8), '2 CHRONICLES 26:21, 23')}
    {T(t, A(9), wt(9, 'the', -.1), ['SO WHY', 'SO HARSH?'], 130, ['g', 'r'], 'up')}
    {T(t, wt(9, 'the', -.1), wt(9, 'korah\\'s', -.1), ['INCENSE WAS FOR', 'AARON’S SONS'], 92, ['g', 'c'])}
    {T(t, wt(9, 'korah\\'s', -.1), NX(9), ['KORAH’S MEN DIED', 'HOLDING CENSERS'], 84, ['g', 'r'], 'slam')}
    {CHIP(t, A(9), NX(9), 'NUMBERS 16:40')}
    {T(t, A(10), wt(10, 'and', -.1), ['THE ROOT:', 'PRIDE'], 124, ['g', 'r'], 'up')}
    {T(t, wt(10, 'and', -.1), wt(10, 'when', -.1), ['RAGE, NOT', 'REPENTANCE'], 108, ['g', 'r'])}
    {T(t, wt(10, 'when', -.1), wt(10, 'he', -.1), ['HEZEKIAH’S HEART', 'WAS LIFTED UP TOO'], 80, ['g', 'c'])}
    {T(t, wt(10, 'he', -.1), NX(10), ['HE HUMBLED', 'HIMSELF'], 112, ['g', 'g'], 'slam')}
    {CHIP(t, wt(10, 'when', -.1), NX(10), '2 CHRONICLES 32:25–26')}
    {T(t, A(11), wt(11, 'josephus', -.1), ['THE BOOK OF KINGS', 'NEVER SAYS WHY'], 84, ['g', 'c'], 'up')}
    {T(t, wt(11, 'josephus', -.1), wt(11, 'and', -.1), ['JOSEPHUS ADDS', 'AN EARTHQUAKE'], 96, ['g', 'r'])}
    {T(t, wt(11, 'and', -.1), NX(11), ['A RAY OF SUNLIGHT', 'ON HIS FACE'], 84, ['g', 'g'], 'slam')}
    {CHIP(t, wt(11, 'josephus', -.1), NX(11), 'JOSEPHUS · ANTIQUITIES 9')}
    {T(t, A(12), wt(12, 'in', -.1), ['THEN', 'ISAIAH'], 140, ['g', 'c'], 'up')}
    {T(t, wt(12, 'in', -.1), wt(12, 'saw', -.1), ['“IN THE YEAR THAT', 'KING UZZIAH DIED”'], 80, ['g', 'g'])}
    {T(t, wt(12, 'saw', -.1), wt(12, 'house', -.1), ['“I SAW', 'THE LORD”'], 120, ['g', 'g'], 'slam')}
    {T(t, wt(12, 'house', -.1), NX(12), ['THE HOUSE WAS', 'FILLED WITH SMOKE'], 88, ['g', 'c'])}
    {CHIP(t, A(12), NX(12), 'ISAIAH 6:1, 4')}
    {T(t, A(13), wt(13, 'a', -.1), ['CENTURIES', 'LATER'], 120, ['g', 'c'], 'up')}
    {T(t, wt(13, 'a', -.1), wt(13, 'reads', -.1), ['A TABLET FOUND', 'IN 1931'], 104, ['g', 'g'])}
    {T(t, wt(13, 'reads', -.1), wt(13, 'do', -.1), ['“TO THIS PLACE WERE', 'BROUGHT THE BONES', 'OF UZZIAH, KING OF JUDAH”'], 72, ['g', 'g', 'g'], 'up')}
    {T(t, wt(13, 'do', -.1), NX(13), ['DO NOT', 'OPEN'], 140, ['r', 'r'], 'slam')}
    {CHIP(t, wt(13, 'a', -.1), NX(13), 'UZZIAH TABLET · ISRAEL MUSEUM')}
    {T(t, A(14), wt(14, 'or', -.1), ['WAS IT THE', 'INCENSE?'], 120, ['g', 'r'], 'up')}
    {T(t, wt(14, 'or', -.1), NX(14), ['OR THE HEART', 'BEHIND IT?'], 112, ['g', 'r'], 'slam')}
"""
g=idx("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'"); h=idx("export const StoryCover")
endcard=old[g:h]
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={G158} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>2 CHRONICLES 26</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>GOD STRUCK</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>A GOOD KING</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>FOR BURNING INCENSE</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>King Uzziah and the temple altar</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+helpers+clips+shots+mid+hits+mid2+old[d:e]+ov+endcard+cover)
