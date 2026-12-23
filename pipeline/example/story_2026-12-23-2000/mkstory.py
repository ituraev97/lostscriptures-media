import re
old=open('/home/claude/lostscriptures-media/pipeline/example/story_2026-12-22-2000/Story.tsx').read()
def seg(a,b):
    i=old.index(a); j=old.index(b,i); return old[i:j]
head=old[:old.index("const pd = ")]
mid1=seg("const SANS","const TIS")   # SANS + DUR
mid1=mid1  # includes DUR line
helpers=seg("const A = (i","const K1")
pics='''const pd = ' · public domain';
const TLS = 'James Tissot, Life of Our Saviour (1899)' + pd;
const DOR = 'Gustave Doré, Bible (1866)' + pd;
const SCH = 'Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const KK = 'The King of Kings (1927)' + pd;
const MC = 'From the Manger to the Cross (1912)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: 'tx_' + n + '.jpg', w, h, bg: 'tx_' + n + '_bg.jpg', credit });
const T_REPENT = mk('t_repent', 977, 2600, TLS + ' · “The Repentant Magdalene”');
const T_WOMEN = mk('t_women', 2600, 1656, TLS + ' · “The Holy Women”');
const T_FEET = mk('t_feet', 2568, 1952, TLS + ' · “Mary Magdalene at the feet of Jesus”');
const T_ANOINT = mk('t_anoint', 2568, 1523, TLS + ' · “A Woman anointeth the feet of Jesus”');
const T_INTOMB = mk('t_intomb', 1038, 1346, TLS + ' · “Mary Magdalene in the Tomb”');
const T_APPEARS = mk('t_appears', 1182, 1769, TLS + ' · “Christ appears to Mary Magdalene”');
const T_RUN = mk('t_run', 1420, 1786, TLS + ' · “Saint Peter and Saint John run to the Sepulchre”');
const T_AFAR = mk('t_afar', 2188, 1856, TLS + ' · “The Holy Women look on from afar”');
const T_TOMB = mk('t_tomb', 1456, 1679, TLS + ' · “Mary Magdalene and the Holy Women at the Tomb”');
const T_RES = mk('t_res', 1735, 2600, TLS + ' · “The Resurrection”');
const D_SUPPER = mk('d_supper', 2075, 2600, DOR + ' · “La Cène”');
const D_DEATH = mk('d_death', 2040, 2600, DOR + ' · “Mort du Christ”');
const S_BETHANY = mk('s_bethany', 2600, 1880, SCH + ' · “Maria von Bethanien salbt Jesu”');
const S_CROSS = mk('s_cross', 2600, 1880, SCH + ' · “Jesu Tod am Kreuz”');
const S_RES = mk('s_res', 2600, 1880, SCH + ' · “Die Auferstehung Jesu”');
const S_WOMEN = mk('s_women', 2600, 1880, SCH + ' · “Die Frauen am Grabe Jesu”');
const S_SEEK = mk('s_seek', 2600, 1880, SCH + ' · “Magdalena sucht den Herrn”');
const S_APPEAR = mk('s_appear', 2600, 1880, SCH + ' · “Der auferstandene Heiland erscheint Magdalena”');
const R2 = mk('r2', 2426, 1006, ROB + ' · “Mosque of Omar, on the site of the Temple”');
const R3 = mk('r3', 2426, 1095, ROB + ' · “Jerusalem, from the South”');

'''
shots='''const KB = cl('kk_kb.mp4', 814, KK + ' · a banquet, as the film imagines Mary of Magdala', 0, 3.2), KC = cl('kk_kc.mp4', 814, KK + ' · the film’s Mary of Magdala, haunted', 1, 3.4);
const MA = cl('mc_a.mp4', 725, MC + ' · a woman at the table of Jesus', 0, 3.2), MCc = cl('mc_c.mp4', 725, MC + ' · a woman kneels by Jesus', 0, 3.0);
L(0, [cv(T_REPENT, [.5, .3, 1.0], [.5, .5, 1.06]), KB]);
L(1, [ft(T_WOMEN, [.4, .5, 1.0], [.55, .5, 1.3]), ft(T_WOMEN, [.8, .5, 1.5], [.3, .5, 1.5])]);
L(2, [ft(R3, [.5, .5, 1.0], [.6, .4, 1.5]), KC]);
L(3, [ft(T_FEET, [.3, .4, 1.0], [.25, .45, 1.5]), ft(R2, [.5, .5, 1.0], [.4, .5, 1.4])]);
L(4, [ft(T_ANOINT, [.5, .5, 1.0], [.3, .6, 1.5]), MA, MCc]);
L(5, [ft(T_ANOINT, [.2, .6, 1.7], [.12, .62, 2.2])]);
L(6, [ft(T_INTOMB, [.5, .5, 1.0], [.55, .6, 1.3]), ft(S_SEEK, [.4, .5, 1.0], [.5, .45, 1.5])]);
L(7, [cv(T_APPEARS, [.5, .35, 1.0], [.5, .55, 1.08]), ft(S_APPEAR, [.7, .45, 1.0], [.3, .5, 1.5])]);
L(8, [ft(T_AFAR, [.3, .6, 1.0], [.2, .65, 1.5]), ft(T_TOMB, [.5, .5, 1.0], [.4, .45, 1.5])]);
L(9, [cv(T_REPENT, [.5, .7, 1.0], [.5, .35, 1.1]), ft(R3, [.8, .5, 1.3], [.3, .5, 1.5])]);
L(10, [ft(T_ANOINT, [.8, .55, 1.2], [.6, .55, 1.6]), ft(S_BETHANY, [.3, .5, 1.0], [.6, .5, 1.5]), ft(T_WOMEN, [.2, .5, 1.5], [.5, .5, 1.5])]);
L(11, [cv(T_REPENT, [.5, .4, 1.1], [.5, .65, 1.0]), ft(T_FEET, [.8, .5, 1.3], [.3, .5, 1.5])]);
L(12, [ft(D_SUPPER, [.5, .4, 1.0], [.5, .35, 1.4]), ft(R2, [.3, .5, 1.3], [.7, .5, 1.3])]);
L(13, [ft(S_RES, [.5, .5, 1.0], [.5, .35, 1.5]), cv(T_RES, [.5, .4, 1.0], [.5, .3, 1.1])]);
L(14, [cv(T_RUN, [.5, .4, 1.0], [.5, .5, 1.1]), ft(S_APPEAR, [.3, .5, 1.3], [.7, .45, 1.5])]);
L(15, [ft(S_CROSS, [.5, .5, 1.0], [.4, .6, 1.5]), cv(D_DEATH, [.5, .3, 1.0], [.5, .6, 1.1]), ft(S_WOMEN, [.5, .5, 1.0], [.4, .45, 1.5])]);
L(16, [ft(S_SEEK, [.3, .5, 1.3], [.6, .45, 1.6])]);
L(17, [ft(T_WOMEN, [.5, .5, 1.0], [.6, .5, 1.3])]);
const CH: [number, string][] = [[0, 'the myth'], [A(1), 'the text'], [A(4), 'Luke 7'], [A(6), 'the tomb'], [A(9), 'Gregory'], [A(12), 'the fix'], [A(15), 'the witness']];
'''
mid2=seg("const SHs","const HITS")
hits='''const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'prostitute'), 18, 6], [wt(2, 'seven'), 14, 6], [wt(3, 'sex'), 16, 6], [wt(4, 'sinner'), 14, 6], [wt(5, 'never'), 12, 6], [wt(6, 'risen'), 16, 6], [wt(7, 'seen'), 14, 6], [wt(8, 'cross'), 16, 6], [wt(9, 'gregory'), 18, 6], [wt(10, 'merged'), 20, 6], [wt(11, 'penitent'), 14, 6], [wt(12, 'dropped'), 22, 6], [wt(13, 'feast'), 18, 6], [wt(14, 'hippolytus'), 16, 6], [wt(15, 'first'), 16, 6], [wt(16, 'sermon'), 20, 6], [A(LAST), 14, 6]];
'''
mid3=seg("const shotAt","export const StoryVideo")
sv_head=seg("export const StoryVideo","    {T(t, .25")
ov='''    {T(t, .25, wt(0, 'not', -.1), ['NEVER A', 'PROSTITUTE'], 110, ['g', 'r'], 'up')}
    {T(t, wt(0, 'not', -.1), NX(0), ['NOT ONCE IN', 'THE BIBLE'], 96, ['c', 'g'])}
    {T(t, A(1), wt(1, 'start', -.1), ['WHERE DID', 'THE STORY', 'COME FROM?'], 100, ['c', 'g', 'g'], 'up')}
    {T(t, wt(1, 'start', -.1), NX(1), ['LUKE', '8:1–3'], 120, ['g', 'g'])}
    {T(t, A(2), wt(2, 'out', -.1), ['MARY, CALLED', 'MAGDALENE'], 100, ['g', 'c'], 'up')}
    {T(t, wt(2, 'out', -.1), NX(2), ['SEVEN', 'DEVILS'], 130, ['g', 'r'])}
    {CHIP(t, A(2), NX(2), 'LUKE 8:2')}
    {T(t, A(3), wt(3, 'not', -.1), ['THAT IS ALL', 'LUKE SAYS'], 104, ['c', 'g'], 'up')}
    {T(t, wt(3, 'not', -.1), NX(3), ['NO SEX.', 'NO SCANDAL.'], 108, ['r', 'g'])}
    {T(t, A(4), wt(4, 'luke', -.1), ['THE CONFUSION', 'STARTS HERE'], 96, ['c', 'g'], 'up')}
    {T(t, wt(4, 'luke', -.1), wt(4, 'sinner', -.5), ['LUKE 7', 'A PHARISEE’S', 'TABLE'], 96, ['g', 'c', 'c'])}
    {T(t, wt(4, 'sinner', -.5), NX(4), ['“A WOMAN…', 'WHICH WAS', 'A SINNER”'], 92, ['g', 'g', 'r'])}
    {CHIP(t, A(4), NX(4), 'LUKE 7:36–50')}
    {T(t, A(5), wt(5, 'and', -.1), ['SHE HAS', 'NO NAME'], 112, ['c', 'g'], 'up')}
    {T(t, wt(5, 'and', -.1), NX(5), ['HER SIN', 'NEVER STATED'], 100, ['g', 'r'])}
    {T(t, A(6), wt(6, 'mary', -.1), ['JOHN 20', 'BEFORE DAWN'], 104, ['g', 'c'], 'up')}
    {T(t, wt(6, 'mary', -.1), wt(6, 'risen', -.2), ['WEEPING AT', 'THE EMPTY TOMB'], 92, ['c', 'g'])}
    {T(t, wt(6, 'risen', -.2), NX(6), ['HE SPEAKS', 'HER NAME'], 108, ['g', 'r'])}
    {T(t, A(7), wt(7, 'go', -.1), ['FIRST WITNESS', 'OF THE', 'RESURRECTION'], 88, ['g', 'c', 'g'], 'up')}
    {T(t, wt(7, 'go', -.1), wt(7, 'and', -.1), ['“GO TO MY', 'BRETHREN”'], 108, ['g', 'c'])}
    {T(t, wt(7, 'and', -.1), NX(7), ['“I HAVE SEEN', 'THE LORD”'], 100, ['r', 'g'])}
    {CHIP(t, A(7), NX(7), 'JOHN 20:17–18')}
    {T(t, A(8), NX(8), ['AT THE CROSS', 'AT THE TOMB'], 100, ['g', 'c'], 'up')}
    {CHIP(t, A(8), NX(8), 'MARK 15:40 · 16:1')}
    {T(t, A(9), wt(9, 'around', -.1), ['SO HOW DID', 'IT START?'], 108, ['c', 'g'], 'up')}
    {T(t, wt(9, 'around', -.1), wt(9, 'pope', -.1), ['AD 591'], 150, ['g'])}
    {T(t, wt(9, 'pope', -.1), NX(9), ['POPE GREGORY I', 'HOMILY 33'], 92, ['g', 'c'])}
    {T(t, A(10), wt(10, 'three', -.1), ['“ONE WOMAN”'], 112, ['g'], 'up')}
    {T(t, wt(10, 'three', -.1), NX(10), ['3 WOMEN', 'MERGED INTO 1'], 104, ['g', 'r'])}
    {T(t, A(11), wt(11, 'later', -.1), ['SEVEN DEVILS', '= EVERY VICE'], 100, ['c', 'g'], 'up')}
    {T(t, wt(11, 'later', -.1), NX(11), ['“THE', 'PENITENT”'], 120, ['g', 'r'])}
    {T(t, A(12), wt(12, 'dropped', -.5), ['1969'], 170, ['g'], 'slam')}
    {T(t, wt(12, 'dropped', -.5), NX(12), ['“PENITENT”', 'DROPPED'], 108, ['r', 'g'])}
    {T(t, A(13), wt(13, 'july', -.1), ['2016', 'THE VATICAN'], 120, ['g', 'c'], 'up')}
    {T(t, wt(13, 'july', -.1), wt(13, 'rank', -.2), ['JULY 22', 'BECOMES A FEAST'], 90, ['g', 'c'])}
    {T(t, wt(13, 'rank', -.2), NX(13), ['RANK OF', 'THE APOSTLES'], 100, ['c', 'g'])}
    {T(t, A(14), wt(14, 'title', -.1), ['APOSTLE TO', 'THE APOSTLES'], 100, ['g', 'c'], 'up')}
    {T(t, wt(14, 'title', -.1), NX(14), ['HIPPOLYTUS', '3RD CENTURY'], 104, ['g', 'c'])}
    {T(t, A(15), wt(15, 'they', -.1), ['THE GOSPELS', 'NEVER SAY IT'], 100, ['c', 'r'], 'up')}
    {T(t, wt(15, 'they', -.1), wt(15, 'and', -.1), ['SHE FOLLOWED.', 'SHE STAYED.'], 92, ['g', 'c'])}
    {T(t, wt(15, 'and', -.1), NX(15), ['FIRST AT', 'THE TOMB'], 112, ['g', 'r'])}
    {T(t, A(16), wt(16, 'sermon', -.1), ['A WITNESS'], 130, ['g'], 'up')}
    {T(t, wt(16, 'sermon', -.1), NX(16), ['A SERMON MADE', 'HER SOMETHING', 'ELSE'], 80, ['c', 'g', 'r'])}

'''
tail=old[old.index("    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)'"):old.index("export const StoryCover")]
tail=tail.replace('Matthew 18 · Seventy times seven','Luke 8 · Mary Magdalene')
tail=tail.replace("Matthew 18 · Seventy times seven","Luke 8 · Mary Magdalene")
cover='''export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={T_APPEARS} mode="fit" from={[.5, .45, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>MARY MAGDALENE · LUKE 8 · JOHN 20</div>
  <div style={{ ...abs(60, 440, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>NEVER A</div>
  <div style={{ ...abs(30, 600, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 142, lineHeight: 1.04, whiteSpace: 'nowrap' }}>PROSTITUTE</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 56, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>NOT ONCE IN THE BIBLE</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 46, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>a sermon in AD 591 changed her story</div>
</AbsoluteFill>;
'''
open('proj/src/Story.tsx','w').write(head+mid1+pics+helpers+shots+mid2+hits+mid3+sv_head+ov+tail+cover)
