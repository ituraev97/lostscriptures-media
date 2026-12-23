import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/fonts';
import { W, H, FPS, CX, SL, SR, G, GL, CR, RED, CIN, CORI, MONO, P, eio, eout, eback, lerp, env, clamp, shake } from './lib';
import { Shot, Clip, PhotoShade, Credit, Pic, Cam } from './Photo';
import { Logo } from './Wall';
import { CAPS } from './caps';
import { SEG, VO_END } from './timing';

loadFont({ family: 'Cin', url: staticFile('cinzel-latin-700-normal.woff2'), weight: '700' });
loadFont({ family: 'Cin', url: staticFile('cinzel-latin-400-normal.woff2'), weight: '400' });
loadFont({ family: 'CorI', url: staticFile('cormorant-garamond-latin-600-italic.woff2'), weight: '600', style: 'normal' });
loadFont({ family: 'Inter', url: staticFile('inter-latin-800-normal.woff2'), weight: '800' });

const SANS = 'Inter, sans-serif';
export const DUR = Math.ceil((VO_END + 1.9) * 10) / 10;
const pd = ' · public domain';
const TLS = 'James Tissot, Life of Our Saviour (1899)' + pd;
const DOR = 'Gustave Doré, Bible (1866)' + pd;
const SCH = 'Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const KK = 'The King of Kings (1927)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: 'tx_' + n + '.jpg', w, h, bg: 'tx_' + n + '_bg.jpg', credit });
const MC = 'From the Manger to the Cross (1912)' + pd;
const TLS_OT = 'James Tissot, Old Testament (1904)' + pd;
const T_DUMB = mk('t_dumb', 1061, 2031, TLS + ' · “The dumb man possessed with a devil”');
const T_DUMB2 = mk('t_dumb2', 1128, 1653, TLS + ' · “The dumb man possessed of a devil, healed at Capernaum”');
const T_POSS = mk('t_poss', 2600, 1781, TLS + ' · “The two Men possessed with Devils”');
const T_LITTLE = mk('t_little', 2568, 1607, TLS + ' · “Jesus and the little child”');
const T_FIRST = mk('t_first', 2568, 1885, TLS + ' · Jesus among seated followers');
const T_TWELVE = mk('t_twelve', 2600, 1885, TLS + ' · “Christ’s exhortation to the twelve Apostles”');
const T_WAY = mk('t_way', 2568, 1465, TLS + ' · “Jesus on His way to Galilee”');
const T_CROWD = mk('t_crowd', 2568, 1746, TLS + ' · a crowd on a hillside');
const T_TRANS = mk('t_trans', 1673, 2394, TLS + ' · “The demoniac boy at the foot of Mount Tabor”');
const D_PHAR = mk('d_phar', 2132, 2600, DOR + ' · “Le Pharisien et le Publicain”');
const D_ADULT = mk('d_adult', 2169, 2600, DOR + ' · “Jésus et la femme adultère”');
const D_TEMPLE = mk('d_temple', 2139, 2600, DOR + ' · “Jésus chasse les marchands du temple”');
const D_TRIBUTE = mk('d_tribute', 2103, 2600, DOR + ' · Jesus among elders and scribes');
const D_CORN = mk('d_corn', 2139, 2600, DOR + ' · men gathered in a courtyard');
const D_PAUL = mk('d_paul', 2199, 2600, DOR + ' · a man on crutches, hands raised, on steps between columns');
const O_MA = mk('o_ma', 2600, 2107, TLS_OT + ' · “Moses and Aaron speak to the people”');
const O_SPEAK = mk('o_speak', 2600, 1973, TLS_OT + ' · “Moses speaks to the people”');
const S_434 = mk('s_434', 2600, 2199, SCH + ' · “Jesus treibt Teufel aus”');
const S_424 = mk('s_424', 2600, 2199, SCH + ' · Jesus teaching on a hillside');
const S_436 = mk('s_436', 2600, 2199, SCH + ' · Jesus with his disciples');
const S_438 = mk('s_438', 2600, 2199, SCH + ' · Jesus among the crowd');
const S_160 = mk('s_160', 2600, 2199, SCH + ' · Moses with the tablets');
const S_180 = mk('s_180', 2600, 2199, SCH + ' · Moses and the promised land');
const S_520 = mk('s_520', 2600, 2199, SCH + ' · an embrace on a quay');
const S_516 = mk('s_516', 2600, 2199, SCH + ' · an altar scene in a city');
const R2 = mk('r2', 2426, 1006, ROB + ' · “Jerusalem”');
const R3 = mk('r3', 2426, 1095, ROB + ' · hills near Jerusalem');

const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;
type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number; mx?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => {
  const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), tot = b - a;
  const fixed = defs.reduce((s, d) => s + (d.mx ? Math.min(d.mx, tot / defs.length) : 0), 0), free = defs.filter(d => !d.mx).length;
  const dd = defs.map(d => d.mx ? Math.min(d.mx, tot / defs.length) : (tot - fixed) / Math.max(1, free));
  let c = a; defs.forEach((x, k) => { const d = dd[k]; SH.push({ ...x, t0: c - (k ? .08 : 0), t1: c + d + .08 }); c += d; });
};
const cl = (clip: string, vh: number, credit: string, at = 0, mx = 0): D => ({ clip, at, vh, credit, mx: mx || undefined });
const ft = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to, mode: 'fit', y: 900 });
const cv = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to });
const KK_A = cl('kk_ka.mp4', 814, KK + ' · two men in conversation', 1.2, 3.0), KK_B = cl('kk_kb.mp4', 814, KK + ' · a crowd with soldiers', 0, 3.2);
const MC_A = cl('mc_a.mp4', 724, MC + ' · Jesus in a village street', 0, 3.0), MC_B = cl('mc_b.mp4', 728, MC + ' · Jesus among seated men', 0, 3.0), MC_B2 = cl('mc_b.mp4', 728, MC + ' · Jesus among seated men', 3, 3.0), MC_D = cl('mc_d.mp4', 724, MC + ' · Jesus seated among his followers', 0, 3.0);

L(0, [ft(S_424, [.5, .35, 1.0], [.5, .3, 1.5]), MC_B]);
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
const CH: [number, string][] = [[0, 'two sayings'], [A(3), 'Luke 11'], [A(7), 'Mark 9'], [A(10), 'the pronouns'], [A(14), 'Numbers 11'], [A(16), 'the limits'], [A(19), 'two rules']];
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const goldText: React.CSSProperties = { background: 'linear-gradient(180deg,#FFF4C8 0%,#F2CF73 40%,#C99130 75%,#8A5E20 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 18px rgba(240,190,100,.45)) drop-shadow(0 5px 6px rgba(0,0,0,.85))' };
const abs = (x: number, y: number, w?: number): React.CSSProperties => ({ position: 'absolute', left: x, top: y, width: w });
const Title: React.FC<{ t: number; t0: number; t1: number; y: number; lines: string[]; size?: number; style?: ('g' | 'c' | 'r')[]; from?: 'up' | 'zoom' | 'slam' }> = ({ t, t0, t1, y, lines, size = 96, style, from = 'zoom' }) => {
  const a = env(t, t0, t1, .22, .3); if (a <= 0) return null;
  const k = P(t, t0, t0 + .5);
  const sc = from === 'slam' ? lerp(1.9, 1, eout(P(t, t0, t0 + .2))) : from === 'zoom' ? lerp(1.12, 1, eout(k)) : 1;
  const dy = from === 'up' ? (1 - eout(k)) * 50 : 0;
  return <div style={{ ...abs(SL, y + dy, SR - SL), textAlign: 'center', opacity: a, scale: String(sc), transformOrigin: 'center' }}>
    <div style={{ position: 'absolute', left: -120, right: -120, top: -size * .55, bottom: -size * .55, background: 'radial-gradient(ellipse at 50% 50%, rgba(4,4,9,.92) 0%, rgba(4,4,9,.75) 45%, rgba(4,4,9,0) 72%)' }} />
    {lines.map((l, i) => { const s = style?.[i] ?? 'g'; return <div key={i} style={{ position: 'relative', fontFamily: CIN, fontWeight: 700, fontSize: Math.min(size, Math.floor(840 / (Math.max(...lines.map(l => l.length)) * .74))), lineHeight: 1.08, letterSpacing: 2, ...(s === 'g' ? goldText : s === 'r' ? { color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' } : { color: CR, textShadow: '0 4px 18px rgba(0,0,0,.95)' }) }}>{l}</div>; })}
  </div>;
};
const Sub: React.FC<{ s: string; y: number; a: number; size?: number; color?: string }> = ({ s, y, a, size = 44, color = CR }) =>
  a <= 0 ? null : <div style={{ ...abs(SL, y + (1 - eout(a)) * 14, SR - SL), textAlign: 'center', opacity: a, fontFamily: CORI, fontWeight: 600, fontSize: size, color, textShadow: '0 2px 14px rgba(0,0,0,1), 0 0 30px rgba(0,0,0,.8)' }}><div style={{ position: 'absolute', left: -60, right: -60, top: -size * .45, bottom: -size * .45, background: 'radial-gradient(ellipse at 50% 50%, rgba(4,4,9,.7) 0%, rgba(4,4,9,.4) 50%, rgba(4,4,9,0) 75%)' }} /><span style={{ position: 'relative' }}>{s}</span></div>;
const Chip: React.FC<{ s: string; y: number; a: number; size?: number; color?: string; border?: string }> = ({ s, y, a, size = 28, color = GL, border = G }) =>
  a <= 0 ? null : <div style={{ position: 'absolute', left: CX, top: y, translate: '-50% 0', opacity: a, scale: String(lerp(.8, 1, eback(clamp(a)))), padding: '12px 28px', borderRadius: 40, background: 'rgba(10,8,18,.9)', border: `2.5px solid ${border}`, fontFamily: CIN, fontWeight: 700, fontSize: size, letterSpacing: 3, color, whiteSpace: 'nowrap', boxShadow: '0 8px 30px rgba(0,0,0,.6)' }}>{s}</div>;
const Stamp: React.FC<{ s: string; y: number; t: number; t0: number; t1: number; color?: string; size?: number; rot?: number }> = ({ s, y, t, t0, t1, color = G, size = 56, rot = -4 }) => {
  const a = env(t, t0, t1, .1, .25); if (a <= 0) return null;
  return <div style={{ position: 'absolute', left: CX, top: y, translate: '-50% 0', rotate: `${rot}deg`, scale: String(lerp(1.9, 1, eout(P(t, t0, t0 + .18)))), opacity: a, border: `5px solid ${color}`, borderRadius: 12, padding: '6px 30px', fontFamily: CIN, fontWeight: 700, fontSize: size, letterSpacing: 5, color, whiteSpace: 'nowrap', background: 'rgba(8,6,12,.72)' }}>{s}</div>;
};
const Counter: React.FC<{ t: number; t0: number; t1: number; n: string; y: number; label: string; fs?: number }> = ({ t, t0, t1, n, y, label, fs = 190 }) => {
  const a = env(t, t0, t1, .2, .3); if (a <= 0) return null;
  return <div style={{ ...abs(SL, y, SR - SL), textAlign: 'center', opacity: a }}>
    <div style={{ position: 'absolute', left: -120, right: -120, top: -60, bottom: -60, background: 'radial-gradient(ellipse at 50% 50%, rgba(4,4,9,.8) 0%, rgba(4,4,9,.5) 45%, rgba(4,4,9,0) 72%)' }} />
    <div style={{ position: 'relative', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: fs, lineHeight: 1, scale: String(lerp(1.4, 1, eout(P(t, t0, t0 + .25)))) }}>{n}</div>
    <div style={{ position: 'relative', fontFamily: CIN, fontWeight: 700, fontSize: 34, letterSpacing: 8, color: CR, textShadow: '0 2px 12px #000' }}>{label}</div>
  </div>;
};
const Hud: React.FC<{ t: number }> = ({ t }) => {
  let ci = 0; CH.forEach(([s], i) => { if (t >= s) ci = i; });
  const y = 245, n = CH.length, gap = 10, sw = (SR - SL - gap * (n - 1)) / n;
  const ca = eout(P(t, CH[ci][0], CH[ci][0] + .4));
  return <>
    <div style={{ ...abs(SL, y - 34), width: 68, height: 68, borderRadius: '50%', boxShadow: '0 0 0 2px rgba(212,175,106,.7)' }}><Logo size={68} /></div>
    <div style={{ position: 'absolute', left: SL + 80, top: y - 36, fontFamily: CIN, fontWeight: 700, fontSize: 29, color: CR }}>The Lost Scriptures</div>
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Luke 11 · Mark 9 · two sayings</div>
    <div style={{ position: 'absolute', left: SR - 300, top: y - 34, width: 300, textAlign: 'right', fontFamily: MONO, fontSize: 22, color: 'rgba(243,231,207,.45)' }}>{`${ci + 1}/${n}`}</div>
    <div style={{ position: 'absolute', left: SR - 300, top: y - 2 + (1 - ca) * 12, width: 300, textAlign: 'right', fontFamily: CORI, fontWeight: 600, fontSize: 32, color: G, opacity: ca }}>{CH[ci][1]}</div>
    {CH.map(([s], i) => { const en = i < n - 1 ? CH[i + 1][0] : DUR - 1; const p = clamp((t - s) / (en - s));
      return <div key={i} style={{ position: 'absolute', left: SL + i * (sw + gap), top: y + 54, width: sw, height: 5, borderRadius: 3, background: 'rgba(243,231,207,.14)' }}><div style={{ width: `${p * 100}%`, height: '100%', borderRadius: 3, background: i === n - 1 ? RED : G }} /></div>; })}
  </>;
};
const Captions: React.FC<{ t: number }> = ({ t }) => {
  let cur: typeof CAPS[number] | null = null; for (const p of CAPS) if (t >= p[0].s - .05) cur = p;
  if (!cur) return null; const last = cur[cur.length - 1]; if (t > last.e + .8) return null;
  const pa = eout(P(t, cur[0].s - .05, cur[0].s + .12));
  return <div style={{ position: 'absolute', left: SL - 20, top: 350, width: SR - SL + 40, display: 'flex', justifyContent: 'center', flexWrap: 'nowrap', gap: 15, opacity: pa, fontFamily: SANS, fontWeight: 800, fontSize: 52, whiteSpace: 'nowrap' }}>
    {cur.map((o, i) => { const spoken = t >= o.s - .03; const active = spoken && t < o.e + .1; const kw = Boolean(o.k) && spoken; const kp = eout(P(t, o.s - .03, o.s + .18));
      return <span key={i} style={{ position: 'relative', color: kw ? GL : spoken ? '#FFF8EA' : 'rgba(255,248,234,.3)', textShadow: kw ? '0 0 22px rgba(240,200,120,.7), 0 3px 12px rgba(0,0,0,.95)' : '0 3px 16px rgba(0,0,0,.95)', translate: `0 ${active ? -4 * Math.sin(P(t, o.s, o.s + .25) * Math.PI) : 0}px`, scale: String(active ? 1 + .06 * Math.sin(P(t, o.s, o.s + .25) * Math.PI) : 1) }}>
        {o.w}
        {kw && <span style={{ position: 'absolute', left: 0, bottom: -6, height: 5, width: `${kp * 100}%`, background: G, borderRadius: 3 }} />}
      </span>; })}
  </div>;
};


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'against'), 18, 6], [wt(1, 'for'), 16, 6], [wt(2, 'opposites'), 18, 6], [wt(4, 'beelzebub'), 16, 6], [wt(5, 'binds'), 16, 6], [wt(6, 'against'), 18, 6], [wt(7, 'greatest'), 14, 6], [wt(8, 'forbade'), 18, 6], [wt(9, 'forbid'), 16, 6], [wt(10, 'pronouns'), 14, 6], [wt(11, 'group'), 14, 6], [wt(12, 'confused'), 14, 6], [wt(13, 'sworn'), 12, 6], [wt(14, 'forbid'), 16, 6], [wt(15, 'prophets'), 18, 6], [wt(16, 'overpowers'), 20, 6], [wt(17, 'millstone'), 18, 6], [wt(18, 'face'), 16, 6], [wt(19, 'cicero'), 14, 6], [wt(20, 'fences'), 16, 6], [A(LAST), 14, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };


const F = A(LAST);
const T = (t: number, t0: number, t1: number, lines: string[], size: number, style: ('g' | 'c' | 'r')[], from: 'up' | 'zoom' | 'slam' = 'slam', y = 900) => <Title t={t} t0={t0} t1={t1} y={y} lines={lines} size={size} style={style} from={from} />;
const CHIP = (t: number, a: number, b: number, s: string) => <Chip s={s} y={1270} a={env(t, a, b, .2, .2)} />;

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SHs.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    <Credit s={t < F ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />
    {T(t, .25, NX(0), ['“NOT WITH ME', 'IS AGAINST ME”'], 100, ['g', 'r'], 'up')}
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

    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)', opacity: env(t, F, DUR + 1, .4, .1) }} />
    <div style={{ ...abs(CX - 70, 640), width: 140, height: 140, opacity: env(t, F + .1, DUR + 1, .4, .1), borderRadius: '50%', boxShadow: '0 0 0 3px rgba(212,175,106,.8), 0 0 60px rgba(212,175,106,.4)' }}><Logo size={140} /></div>
    <Sub s="@lostscripturesbooks" y={800} a={env(t, F + .2, DUR + 1, .4, .1)} size={40} color={GL} />
    <Title t={t} t0={F + .1} t1={DUR + 1} y={880} lines={['FOLLOW']} size={140} from="slam" />
    <Sub s="for more stories from the Bible" y={1060} a={eout(P(t, wt(LAST, 'for'), wt(LAST, 'for') + .5))} size={50} />
    <Sub s="that most people never hear" y={1125} a={eout(P(t, wt(LAST, 'most') - .3, wt(LAST, 'most') + .2))} size={50} color={GL} />

    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(0,0,0,.5) 100%)' }} />
    <Hud t={t} /><Captions t={t} />
    <AbsoluteFill style={{ backgroundColor: '#000', opacity: Math.max(1 - P(t, 0, .2), P(t, DUR - .6, DUR)) }} />
  </AbsoluteFill>;
};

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
