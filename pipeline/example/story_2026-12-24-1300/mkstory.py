import json
P=json.load(open('pics.json'))
old=open('Story_old.tsx').read().split('\n')
head='\n'.join(old[:22])  # up to MC const (line 22 is MC)
helpers='\n'.join(old[45:61])   # A ... cv
mid='\n'.join(old[82:139])  # SHs ... Captions end
mid=mid.replace('Luke 8 · Mary Magdalene','Luke 11 · Mark 9 · two sayings')
tail1='\n'.join(old[140:158])   # shotAt ... StoryVideo up to before titles
close='\n'.join(old[202:214])   # fade overlay ... end of StoryVideo
TLS='TLS';DOR='DOR';SCH='SCH';ROB='ROB'
defs=[('t_dumb','TLS',' · “The dumb man possessed with a devil”'),('t_dumb2','TLS',' · “The dumb man possessed of a devil, healed at Capernaum”'),('t_poss','TLS',' · “The two Men possessed with Devils”'),
('t_little','TLS',' · “Jesus and the little child”'),('t_first','TLS',' · Jesus among seated followers'),('t_twelve','TLS',' · “Christ’s exhortation to the twelve Apostles”'),('t_way','TLS',' · “Jesus on His way to Galilee”'),('t_crowd','TLS',' · a crowd on a hillside'),('t_trans','TLS',' · “The demoniac boy at the foot of Mount Tabor”'),
('d_phar','DOR',' · “Le Pharisien et le Publicain”'),('d_adult','DOR',' · “Jésus et la femme adultère”'),('d_temple','DOR',' · “Jésus chasse les marchands du temple”'),('d_tribute','DOR',' · Jesus among elders and scribes'),('d_corn','DOR',' · men gathered in a courtyard'),('d_paul','DOR',' · a man on crutches, hands raised, on steps between columns'),
('o_ma','TLS_OT',' · “Moses and Aaron speak to the people”'),('o_speak','TLS_OT',' · “Moses speaks to the people”'),
('s_434','SCH',' · “Jesus treibt Teufel aus”'),('s_424','SCH',' · Jesus teaching on a hillside'),('s_436','SCH',' · Jesus with his disciples'),('s_438','SCH',' · Jesus among the crowd'),('s_160','SCH',' · Moses with the tablets'),('s_180','SCH',' · Moses and the promised land'),('s_520','SCH',' · an embrace on a quay'),('s_516','SCH',' · an altar scene in a city'),
('r2','ROB',' · “Jerusalem”'),('r3','ROB',' · hills near Jerusalem')]
cons=old[23]+chr(10)+"const MC = 'From the Manger to the Cross (1912)' + pd;"+chr(10)+"const TLS_OT = 'James Tissot, Old Testament (1904)' + pd;"+chr(10)
for n,src,cr in defs:
    p=P[n]; cons+=f"const {n.upper()} = mk('{n}', {p['w']}, {p['h']}, {src} + '{cr}');\n"
clips="""const KK_A = cl('kk_ka.mp4', 814, KK + ' · two men in conversation', 1.2, 3.0), KK_B = cl('kk_kb.mp4', 814, KK + ' · a crowd with soldiers', 0, 3.2);
const MC_A = cl('mc_a.mp4', 724, MC + ' · Jesus in a village street', 0, 3.0), MC_B = cl('mc_b.mp4', 728, MC + ' · Jesus among seated men', 0, 3.0), MC_B2 = cl('mc_b.mp4', 728, MC + ' · Jesus among seated men', 3, 3.0), MC_D = cl('mc_d.mp4', 724, MC + ' · Jesus seated among his followers', 0, 3.0);
"""
shots="""L(0, [ft(S_424, [.5, .35, 1.0], [.5, .3, 1.5]), MC_B]);
L(1, [cv(T_FIRST, [.5, .45, 1.0], [.5, .5, 1.1]), MC_D]);
L(2, [ft(D_TRIBUTE, [.5, .4, 1.0], [.5, .35, 1.4]), ft(T_CROWD, [.2, .5, 1.0], [.8, .5, 1.5])]);
L(3, [ft(R3, [.3, .5, 1.0], [.7, .45, 1.5])]);
L(4, [ft(T_DUMB2, [.5, .4, 1.0], [.5, .5, 1.3]), ft(T_DUMB, [.5, .4, 1.0], [.5, .6, 1.3]), ft(S_434, [.5, .5, 1.0], [.7, .45, 1.5])]);
L(5, [ft(T_POSS, [.7, .5, 1.1], [.3, .5, 1.6]), KK_B]);
L(6, [ft(D_ADULT, [.5, .45, 1.0], [.55, .4, 1.4]), MC_A, ft(D_PHAR, [.5, .3, 1.0], [.5, .6, 1.3])]);
L(7, [ft(T_TRANS, [.5, .5, 1.0], [.6, .4, 1.4]), ft(T_TWELVE, [.5, .5, 1.0], [.5, .55, 1.4])]);
L(8, [ft(S_436, [.5, .5, 1.0], [.5, .4, 1.5]), MC_D, KK_A]);
L(9, [ft(T_LITTLE, [.3, .5, 1.0], [.4, .5, 1.4]), MC_B2]);
L(10, [ft(T_FIRST, [.7, .5, 1.2], [.3, .5, 1.5]), ft(D_ADULT, [.8, .4, 1.3], [.4, .5, 1.2])]);
L(11, [ft(S_436, [.8, .5, 1.3], [.3, .5, 1.5])]);
L(12, [ft(T_TWELVE, [.2, .5, 1.5], [.7, .5, 1.5]), MC_A]);
L(13, [ft(D_PHAR, [.7, .5, 1.3], [.4, .5, 1.5]), ft(S_438, [.5, .5, 1.0], [.3, .5, 1.5])]);
L(14, [ft(O_SPEAK, [.3, .5, 1.0], [.4, .45, 1.5]), ft(O_MA, [.5, .5, 1.0], [.4, .4, 1.5])]);
L(15, [ft(S_160, [.5, .5, 1.0], [.4, .35, 1.5])]);
L(16, [ft(D_PAUL, [.5, .5, 1.0], [.5, .35, 1.4]), ft(D_CORN, [.5, .5, 1.0], [.7, .5, 1.4]), ft(S_516, [.5, .5, 1.0], [.4, .5, 1.5])]);
L(17, [ft(S_438, [.6, .4, 1.2], [.4, .55, 1.5]), ft(T_LITTLE, [.7, .5, 1.2], [.3, .45, 1.5]), ft(D_TRIBUTE, [.5, .4, 1.1], [.45, .55, 1.5])]);
L(18, [ft(R2, [.5, .5, 1.0], [.4, .4, 1.5]), ft(T_WAY, [.3, .5, 1.0], [.7, .5, 1.4])]);
L(19, [ft(R3, [.8, .5, 1.3], [.2, .5, 1.5]), KK_B, ft(S_180, [.5, .5, 1.0], [.5, .4, 1.5])]);
L(20, [ft(T_CROWD, [.8, .5, 1.3], [.2, .5, 1.5]), ft(S_436, [.5, .5, 1.2], [.6, .45, 1.5])]);
L(21, [ft(T_TWELVE, [.5, .5, 1.0], [.6, .5, 1.3])]);
L(22, [ft(T_FIRST, [.5, .5, 1.0], [.5, .5, 1.2])]);
const CH: [number, string][] = [[0, 'two sayings'], [A(3), 'Luke 11'], [A(7), 'Mark 9'], [A(10), 'the pronouns'], [A(14), 'Numbers 11'], [A(16), 'the limits'], [A(19), 'two rules']];"""
hits="""const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'against'), 18, 6], [wt(1, 'for'), 16, 6], [wt(2, 'opposites'), 18, 6], [wt(4, 'beelzebub'), 16, 6], [wt(5, 'binds'), 16, 6], [wt(6, 'against'), 18, 6], [wt(7, 'greatest'), 14, 6], [wt(8, 'forbade'), 18, 6], [wt(9, 'forbid'), 16, 6], [wt(10, 'pronouns'), 14, 6], [wt(11, 'group'), 14, 6], [wt(12, 'confused'), 14, 6], [wt(13, 'sworn'), 12, 6], [wt(14, 'forbid'), 16, 6], [wt(15, 'prophets'), 18, 6], [wt(16, 'overpowers'), 20, 6], [wt(17, 'millstone'), 18, 6], [wt(18, 'face'), 16, 6], [wt(19, 'cicero'), 14, 6], [wt(20, 'fences'), 16, 6], [A(LAST), 14, 6]];"""
titles="""    {T(t, .25, NX(0), ['“NOT WITH ME', 'IS AGAINST ME”'], 100, ['g', 'r'], 'up')}
    {T(t, A(1), NX(1), ['“NOT AGAINST US', 'IS FOR US”'], 96, ['g', 'c'], 'up')}
    {T(t, A(2), wt(2, 'which', -.1), ['TWO OPPOSITE', 'SAYINGS'], 104, ['g', 'r'])}
    {T(t, wt(2, 'which', -.1), NX(2), ['WHICH ONE', 'DID HE MEAN?'], 100, ['c', 'g'])}
    {T(t, A(3), NX(3), ['LUKE 11:23', 'MATTHEW 12:30'], 100, ['g', 'c'], 'up')}
    {CHIP(t, A(3), NX(3), 'LUKE 11:23 · MATT 12:30')}
    {T(t, A(4), wt(4, 'critics', -.1), ['A DEMON', 'DRIVEN OUT'], 100, ['c', 'g'], 'up')}
    {T(t, wt(4, 'critics', -.1), NX(4), ['BEELZEBUB', 'PRINCE OF DEMONS'], 92, ['r', 'g'])}
    {T(t, A(5), NX(5), ['THE STRONG MAN', 'IS BOUND'], 96, ['g', 'c'], 'up')}
    {T(t, A(6), wt(6, 'speaking', -.1), ['“NOT WITH ME', 'IS AGAINST ME”'], 96, ['g', 'r'], 'up')}
    {T(t, wt(6, 'speaking', -.1), NX(6), ['SPEAKING TO', 'HIS CRITICS'], 100, ['c', 'g'])}
    {T(t, A(7), NX(7), ['MARK 9', 'WHO IS GREATEST?'], 100, ['g', 'c'], 'up')}
    {T(t, A(8), wt(8, 'we', -.1), ['JOHN', 'TO JESUS'], 110, ['g', 'c'], 'up')}
    {T(t, wt(8, 'we', -.1), wt(8, 'because', -.1), ['“WE FORBADE HIM”'], 90, ['r'])}
    {T(t, wt(8, 'because', -.1), NX(8), ['“HE FOLLOWETH', 'NOT US”'], 96, ['g', 'c'])}
    {T(t, A(9), wt(9, 'luke', -.1), ['“FORBID HIM NOT”'], 96, ['g'], 'up')}
    {T(t, wt(9, 'luke', -.1), NX(9), ['LUKE 9:50', '“FOR US”'], 104, ['c', 'g'])}
    {CHIP(t, A(9), NX(9), 'MARK 9:39–40 · LUKE 9:50')}
    {T(t, A(10), wt(10, 'mark', -.1), ['LUKE 11:', '“WITH ME”'], 110, ['c', 'g'], 'up')}
    {T(t, wt(10, 'mark', -.1), NX(10), ['MARK 9:', '“AGAINST US”'], 110, ['c', 'g'])}
    {T(t, A(11), wt(11, 'other', -.1), ['LOYALTY', 'TO JESUS'], 108, ['g', 'c'], 'up')}
    {T(t, wt(11, 'other', -.1), NX(11), ['BELONGING', 'TO A GROUP'], 100, ['c', 'r'])}
    {T(t, A(12), wt(12, 'confused', -.1), ['SCHOLAR', 'IAN PAUL'], 108, ['g', 'c'], 'up')}
    {T(t, wt(12, 'confused', -.1), NX(12), ['JOHN CONFUSED', 'JESUS WITH', 'THE GROUP'], 84, ['c', 'g', 'r'])}
    {T(t, A(13), wt(13, 'sworn', -.1), ['SCOT', 'MCKNIGHT'], 108, ['g', 'c'], 'up')}
    {T(t, wt(13, 'sworn', -.1), wt(13, 'and', -.1), ['SWORN', 'ENEMIES'], 110, ['r', 'g'])}
    {T(t, wt(13, 'and', -.1), NX(13), ['UNAFFILIATED', 'SYMPATHIZERS'], 88, ['g', 'c'])}
    {T(t, A(14), wt(14, 'joshua', -.1), ['NUMBERS 11', 'ELDAD & MEDAD'], 100, ['g', 'c'], 'up')}
    {T(t, wt(14, 'joshua', -.1), NX(14), ['“MY LORD MOSES,', 'FORBID THEM”'], 88, ['g', 'r'])}
    {CHIP(t, A(14), NX(14), 'NUMBERS 11:26–29')}
    {T(t, A(15), NX(15), ['“WOULD GOD ALL', 'THE LORD’S PEOPLE', 'WERE PROPHETS”'], 80, ['g', 'g', 'c'], 'up')}
    {T(t, A(16), wt(16, 'acts', -.1), ['NO BLANK', 'CHECK'], 110, ['r', 'g'], 'up')}
    {T(t, wt(16, 'acts', -.1), wt(16, 'seven', -.1), ['ACTS 19'], 130, ['g'])}
    {T(t, wt(16, 'seven', -.1), wt(16, 'without', -.1), ['SEVEN SONS', 'OF SCEVA'], 100, ['g', 'c'])}
    {T(t, wt(16, 'without', -.1), NX(16), ['THE NAME USED', 'WITHOUT FAITH'], 88, ['c', 'r'])}
    {CHIP(t, A(16), NX(16), 'ACTS 19:13–16')}
    {T(t, A(17), wt(17, 'but', -.1), ['A CUP OF WATER', 'IN HIS NAME'], 88, ['g', 'c'], 'up')}
    {T(t, wt(17, 'but', -.1), wt(17, 'millstone', -.1), ['A LITTLE ONE', 'STUMBLES'], 96, ['c', 'r'])}
    {T(t, wt(17, 'millstone', -.1), NX(17), ['A MILLSTONE', 'AND THE SEA'], 96, ['g', 'r'])}
    {CHIP(t, A(17), NX(17), 'MARK 9:41–42')}
    {T(t, A(18), wt(18, 'sets', -.1), ['LUKE 9:51'], 130, ['g'], 'up')}
    {T(t, wt(18, 'sets', -.1), NX(18), ['HE SETS HIS FACE', 'TO JERUSALEM'], 88, ['c', 'g'])}
    {T(t, A(19), wt(19, 'cicero', -.1), ['ROMANS KNEW', 'BOTH RULES'], 100, ['c', 'g'], 'up')}
    {T(t, wt(19, 'cicero', -.1), wt(19, 'says', -.1), ['CICERO', '46 BC'], 110, ['g', 'c'])}
    {T(t, wt(19, 'says', -.1), wt(19, 'unlike', -.1), ['CAESAR COUNTED', 'THE NOT-AGAINST', 'AS HIS OWN'], 80, ['c', 'g', 'r'])}
    {T(t, wt(19, 'unlike', -.1), NX(19), ['POMPEY’S SIDE', 'DID NOT'], 92, ['c', 'r'])}
    {CHIP(t, A(19), NX(19), 'CICERO · PRO LIGARIO · 46 BC')}
    {T(t, A(20), wt(20, 'one', -.1), ['TWO RULES'], 130, ['g'], 'up')}
    {T(t, wt(20, 'one', -.1), wt(20, 'one', -.1, 1), ['ONE AGAINST', 'EVIL'], 100, ['c', 'r'])}
    {T(t, wt(20, 'one', -.1, 1), NX(20), ['ONE AGAINST', 'FENCES'], 100, ['c', 'g'])}
    {T(t, A(21), NX(21), ['WHICH RULE?'], 120, ['g'], 'up')}
"""
cover="""
export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={S_424} mode="fit" from={[.5, .45, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>LUKE 11:23 · MARK 9:40</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 128, lineHeight: 1.04, whiteSpace: 'nowrap' }}>TWO OPPOSITE</div>
  <div style={{ ...abs(60, 600, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>SAYINGS</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 64, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>BOTH FROM JESUS</div>
  <div style={{ ...abs(90, 885, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“not with me is against me” · “not against us is for us”</div>
</AbsoluteFill>;
"""
out='\n'.join([head,cons,helpers,clips,shots,mid,hits,tail1,titles,close,cover])
open('proj/src/Story.tsx','w').write(out)
