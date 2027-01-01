import json,re
old=open('Story_old.tsx').read(); info=json.load(open('picinfo.json'))
def idx(a,start=0): return old.index(a,start)
head=old[:idx("const SCH =")]
cons="""const TIS = 'James Tissot, The Life of Our Saviour Jesus Christ (1899)' + pd;
const GAL = 'Gustave Doré, Bible Gallery (c. 1880)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const M1 = 'From the Manger to the Cross (1912)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
"""
cr={
't60':('TIS','“The Prophecy of the Destruction of the Temple” (Mark 13)'),
't59':('TIS','“The Disciples Admire the Buildings of the Temple”'),
't68':('TIS','“Christ Going to the Mount of Olives at Night”'),
't105':('TIS','“The Agony in the Garden”'),
't106':('TIS','“Could Ye Not Watch with Me One Hour?”'),
't24':('TIS','“The Procession in the Streets of Jerusalem”'),
't87':('TIS','“The Jew’s Passover”'),
't88':('TIS','“The Lord’s Supper”'),
't91':('TIS','“Jesus Washing the Disciples’ Feet”'),
't92':('TIS','“The Communion of the Apostles”'),
't96':('TIS','“Our Lord Jesus Christ”'),
'u143':('TIS','“The Wise Virgins” (Matthew 25)'),
'u144':('TIS','“The Foolish Virgins” (Matthew 25)'),
'u120':('TIS','“Jerusalem, seen from the Mount of Olives”'),
'g258':('GAL','“Jesus Questioning the Doctors” (Luke 2)'),
'g266':('GAL','“Sermon on the Mount”'),
'g342':('GAL','“The Last Supper”'),
'g346':('GAL','“The Agony in the Garden”'),
'g350':('GAL','“Prayer of Jesus in the Garden of Olives”'),
'g386':('GAL','“The Ascension”'),
'g382':('GAL','“The Journey to Emmaus”'),
'g378':('GAL','“The Angel at the Sepulchre”'),
'g290':('GAL','“Christ’s Entry into Jerusalem”'),
'g294':('GAL','“Jesus and the Tribute Money”'),
'g278':('GAL','“Christ in the Synagogue”'),
'r65':('ROB','“Jerusalem from the road leading to Bethany”'),
'r77':('ROB','“Jerusalem from the South”'),
'r192':('ROB','“Encampment of the pilgrims at Jericho”')}
for n,(s,c) in cr.items():
    w,h=info[n]; cons+=f"const {n.upper()} = mk('{n}', {w}, {h}, {s} + ' · {c}');\n"
i=idx("const A = (i: number"); j=idx("const mc = ")
helpers=old[i:j]
fl=[('f1',724,'Jesus seated among his followers'),('f2',728,'Jesus among a crowd of listeners'),('f5',720,'Jesus seated with his disciples, a foot basin in front'),('f6',720,'Jesus standing behind a table with reclining diners')]
clips="const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, cr, at, mx);\nconst "+", ".join(f"{n.upper()} = (at: number, mx = 3) => mc('{n}.mp4', {vh}, M1 + ' · film still: {d}', at, mx)" for n,vh,d in fl)+";\n"
shots="""L(0, [ft(T60, [.5, .4, 1.0], [.4, .5, 1.7], 2.3), F2(0, 2.3)]);
L(1, [ft(T59, [.3, .4, 1.0], [.7, .5, 1.5], 2.5), ft(U120, [.2, .5, 1.0], [.8, .5, 1.3], 2.5), ft(T60, [.7, .5, 1.2], [.4, .5, 1.8])]);
L(2, [ft(R77, [.2, .5, 1.0], [.8, .5, 1.2], 2.8), ft(G278, [.5, .3, 1.1], [.5, .5, 1.6], 2.8), ft(T68, [.5, .3, 1.0], [.5, .55, 1.5])]);
L(3, [ft(T60, [.55, .55, 1.3], [.5, .4, 1.9], 2.2), ft(G378, [.4, .5, 1.1], [.5, .7, 1.6], 2.2), F1(0, 2.2), ft(G266, [.5, .3, 1.1], [.5, .55, 1.6])]);
L(4, [ft(G350, [.5, .5, 1.0], [.5, .35, 1.5])]);
L(5, [ft(G342, [.5, .5, 1.1], [.5, .3, 1.6], 2.6), ft(T92, [.5, .4, 1.1], [.6, .4, 1.6], 2.6), ft(T88, [.2, .5, 1.0], [.8, .5, 1.4])]);
L(6, [ft(T105, [.5, .4, 1.0], [.5, .6, 1.5], 2.6), ft(G346, [.5, .4, 1.1], [.5, .55, 1.6], 2.6), ft(T106, [.5, .3, 1.0], [.5, .6, 1.5], 2.6), F5(0, 2.6)]);
L(7, [ft(G294, [.5, .3, 1.1], [.5, .55, 1.6], 2.8), F2(1.5, 2.8), F1(2.5, 2.8)]);
L(8, [ft(T91, [.5, .4, 1.0], [.5, .55, 1.5], 2.7), F5(2, 2.7), ft(G258, [.5, .3, 1.0], [.5, .6, 1.6])]);
L(9, [ft(R65, [.2, .5, 1.0], [.8, .5, 1.3], 3.1), ft(U120, [.8, .5, 1.1], [.2, .5, 1.4], 3.1), ft(G290, [.5, .4, 1.1], [.5, .55, 1.6], 3.1), ft(T24, [.5, .3, 1.0], [.5, .6, 1.4])]);
L(10, [ft(U143, [.3, .4, 1.0], [.7, .5, 1.5], 3), ft(U144, [.5, .4, 1.0], [.5, .5, 1.5])]);
L(11, [ft(G382, [.5, .5, 1.1], [.5, .4, 1.6], 2.4), ft(G378, [.5, .7, 1.1], [.5, .4, 1.6], 2.4), ft(G386, [.5, .6, 1.0], [.5, .3, 1.6], 2.4), ft(T68, [.5, .3, 1.0], [.5, .55, 1.5])]);
L(12, [F6(0, 2.2), ft(T60, [.4, .4, 1.2], [.5, .5, 1.8], 2.2), ft(R65, [.8, .5, 1.0], [.2, .5, 1.2])]);
L(13, [ft(R77, [.2, .5, 1.0], [.8, .5, 1.1])]);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'Olivet'], [A(3), 'the verse'], [A(5), 'the debate'], [A(9), 'the text'], [A(10), 'watch']];
"""
a=idx("const SHs ="); b=idx("const HITS")
mid=old[a:b].replace('King Uzziah · 2 Chronicles 26','Mark 13:32 · The Olivet Discourse')
assert 'Olivet Discourse' in mid
hits="""const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'know'), 14, 6], [wt(3, 'neither'), 20, 8], [wt(4, 'even'), 18, 6], [wt(5, 'weapon'), 18, 6], [wt(9, 'firm'), 16, 6], [wt(10, 'take'), 14, 6], [wt(12, 'trust'), 18, 6], [A(LAST), 24, 8]];
"""
c=idx("const shotAt"); d=idx("export const StoryVideo")
mid2=old[c:d]
e=idx("    {T(t, .25,")
ov="""    {T(t, .25, wt(0, 'does', -.1), ['JESUS SAID EVEN', 'THE SON'], 100, ['g', 'c'], 'up')}
    {T(t, wt(0, 'does', -.1), NX(0), ['DOESN’T KNOW', 'THE DAY OR HOUR'], 96, ['g', 'r'], 'slam')}
    {CHIP(t, .3, NX(0), 'MARK 13:32')}
    {T(t, A(1), wt(1, 'olives', -.1), ['MARK', 'CHAPTER 13'], 120, ['g', 'c'], 'up')}
    {T(t, wt(1, 'olives', -.1), wt(1, 'disciples', -.1), ['THE MOUNT', 'OF OLIVES'], 110, ['g', 'g'])}
    {T(t, wt(1, 'disciples', -.1), NX(1), ['THE DISCIPLES', 'ASK: WHEN?'], 104, ['g', 'r'], 'slam')}
    {CHIP(t, A(1), NX(1), 'MARK 13:1–4')}
    {T(t, A(2), wt(2, 'generation', -.1), ['WARS, EARTHQUAKES', 'TRIBULATION'], 84, ['g', 'c'], 'up')}
    {T(t, wt(2, 'generation', -.1), wt(2, 'till', -.1), ['“THIS GENERATION', 'SHALL NOT PASS”'], 88, ['g', 'g'])}
    {T(t, wt(2, 'till', -.1), NX(2), ['“TILL ALL THESE', 'THINGS BE DONE”'], 88, ['g', 'r'], 'slam')}
    {CHIP(t, A(2), NX(2), 'MARK 13:8, 19, 30')}
    {T(t, A(3), wt(3, 'but', -.1), ['AND THEN', 'COMES THE VERSE'], 100, ['g', 'c'], 'up')}
    {T(t, wt(3, 'but', -.1), wt(3, 'angels', -.1), ['“THAT DAY', 'AND THAT HOUR”'], 100, ['g', 'g'])}
    {T(t, wt(3, 'angels', -.1), wt(3, 'neither', -.1), ['“NO, NOT', 'THE ANGELS”'], 108, ['g', 'c'])}
    {T(t, wt(3, 'neither', -.1), NX(3), ['“NEITHER', 'THE SON”'], 126, ['r', 'r'], 'slam')}
    {CHIP(t, A(3), NX(3), 'MARK 13:32 · KJV')}
    {T(t, A(4), wt(4, 'angels', -.1), ['READ THAT', 'AGAIN'], 120, ['g', 'c'], 'up')}
    {T(t, wt(4, 'angels', -.1), wt(4, 'even', -.1), ['NOT THE', 'ANGELS'], 120, ['g', 'g'])}
    {T(t, wt(4, 'even', -.1), NX(4), ['NOT EVEN', 'THE SON'], 120, ['r', 'r'], 'slam')}
    {T(t, A(5), wt(5, 'weapon', -.1), ['THE FOURTH', 'CENTURY'], 116, ['g', 'c'], 'up')}
    {T(t, wt(5, 'weapon', -.1), wt(5, 'followers', -.1), ['A WEAPON'], 140, ['r'], 'slam')}
    {T(t, wt(5, 'followers', -.1), wt(5, 'less', -.1), ['THE FOLLOWERS', 'OF ARIUS'], 104, ['g', 'c'])}
    {T(t, wt(5, 'less', -.1), NX(5), ['“LESS THAN', 'THE FATHER”'], 104, ['g', 'r'], 'slam')}
    {CHIP(t, A(5), NX(5), 'THE ARIAN DEBATE')}
    {T(t, A(6), wt(6, 'said', -.1), ['ATHANASIUS', 'ANSWERS'], 112, ['g', 'c'], 'up')}
    {T(t, wt(6, 'said', -.1), wt(6, 'flesh', -.1), ['HE SAID IT', 'AS A MAN'], 112, ['g', 'g'], 'slam')}
    {T(t, wt(6, 'flesh', -.1), wt(6, 'good', -.1), ['THE FLESH,', 'NOT THE WORD'], 104, ['g', 'c'])}
    {T(t, wt(6, 'good', -.1), NX(6), ['FOR OUR GOOD:', 'KEEP WATCH'], 100, ['g', 'g'], 'slam')}
    {CHIP(t, A(6), NX(6), 'ATHANASIUS · AGAINST THE ARIANS')}
    {T(t, A(7), wt(7, 'knows', -.1), ['AUGUSTINE', 'TAKES A DIFFERENT WAY'], 84, ['g', 'c'], 'up')}
    {T(t, wt(7, 'knows', -.1), wt(7, 'teacher', -.1), ['THE SON KNOWS,', 'BUT DOES NOT REVEAL'], 88, ['g', 'g'])}
    {T(t, wt(7, 'teacher', -.1), NX(7), ['LIKE A TEACHER', 'HOLDING BACK'], 100, ['g', 'r'], 'slam')}
    {CHIP(t, A(7), NX(7), 'AUGUSTINE')}
    {T(t, A(8), wt(8, 'emptied', -.1), ['PHILIPPIANS', 'CHAPTER 2'], 110, ['g', 'c'], 'up')}
    {T(t, wt(8, 'emptied', -.1), wt(8, 'luke', -.1), ['“HE EMPTIED', 'HIMSELF”'], 112, ['g', 'g'], 'slam')}
    {T(t, wt(8, 'luke', -.1), wt(8, 'increased', -.1), ['LUKE 2:52'], 130, ['g', 'c'])}
    {T(t, wt(8, 'increased', -.1), NX(8), ['INCREASED IN', 'WISDOM'], 112, ['g', 'g'], 'slam')}
    {CHIP(t, A(8), NX(8), 'PHILIPPIANS 2:7 · LUKE 2:52')}
    {T(t, A(9), wt(9, 'manuscripts', -.1), ['A TWIST', 'IN THE TEXT'], 112, ['g', 'c'], 'up')}
    {T(t, wt(9, 'manuscripts', -.1), wt(9, 'ambrose', -.1), ['MATTHEW 24:36', 'SOME EARLY MANUSCRIPTS', 'OMIT IT'], 70, ['g', 'c', 'r'])}
    {T(t, wt(9, 'ambrose', -.1), wt(9, 'but', -.1), ['AMBROSE: THE', 'ARIANS ADDED IT'], 92, ['g', 'r'])}
    {T(t, wt(9, 'but', -.1), NX(9), ['IN MARK,', 'IT STANDS FIRM'], 104, ['g', 'g'], 'slam')}
    {CHIP(t, A(9), NX(9), 'MATTHEW 24:36 · MARK 13:32')}
    {T(t, A(10), wt(10, 'take', -.1), ['WHAT JESUS', 'DOES NEXT'], 112, ['g', 'c'], 'up')}
    {T(t, wt(10, 'take', -.1), NX(10), ['“WATCH', 'AND PRAY”'], 130, ['g', 'g'], 'slam')}
    {CHIP(t, A(10), NX(10), 'MARK 13:33–37')}
    {T(t, A(11), wt(11, 'says', -.1), ['AFTER THE', 'RESURRECTION'], 104, ['g', 'c'], 'up')}
    {T(t, wt(11, 'says', -.1), wt(11, 'times', -.1), ['“IT IS NOT FOR YOU', 'TO KNOW”'], 88, ['g', 'r'], 'slam')}
    {T(t, wt(11, 'times', -.1), NX(11), ['THE FATHER’S', 'OWN POWER'], 108, ['g', 'g'])}
    {CHIP(t, A(11), NX(11), 'ACTS 1:6–7')}
    {T(t, A(12), wt(12, 'trust', -.1), ['THE LIMIT', 'OF A MAN?'], 120, ['g', 'r'], 'up')}
    {T(t, wt(12, 'trust', -.1), wt(12, 'churches', -.1), ['OR A LESSON', 'IN TRUST?'], 116, ['g', 'g'], 'slam')}
    {T(t, wt(12, 'churches', -.1), NX(12), ['1,600 YEARS', 'OF DEBATE'], 112, ['g', 'c'])}
"""
g=idx("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'"); h=idx("export const StoryCover")
endcard=old[g:h]
cover="""export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={T60} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>MARK 13:32</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>JESUS</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 116, lineHeight: 1.04, whiteSpace: 'nowrap' }}>DIDN’T KNOW</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>THE DAY OR THE HOUR</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>The Olivet Discourse</div>
</AbsoluteFill>;
"""
open('proj/src/Story.tsx','w').write(head+cons+helpers+clips+shots+mid+hits+mid2+old[d:e]+ov+endcard+cover)
