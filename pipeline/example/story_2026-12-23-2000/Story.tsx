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
const KB = cl('kk_kb.mp4', 814, KK + ' · a banquet scene', 0, 3.2), KC = cl('kk_kc.mp4', 814, KK + ' · a woman in a vision', 1, 3.4);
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Luke 8 · Mary Magdalene</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'prostitute'), 18, 6], [wt(2, 'seven'), 14, 6], [wt(3, 'sex'), 16, 6], [wt(4, 'sinner'), 14, 6], [wt(5, 'never'), 12, 6], [wt(6, 'risen'), 16, 6], [wt(7, 'seen'), 14, 6], [wt(8, 'cross'), 16, 6], [wt(9, 'gregory'), 18, 6], [wt(10, 'merged'), 20, 6], [wt(11, 'penitent'), 14, 6], [wt(12, 'dropped'), 22, 6], [wt(13, 'feast'), 18, 6], [wt(14, 'hippolytus'), 16, 6], [wt(15, 'first'), 16, 6], [wt(16, 'sermon'), 20, 6], [A(LAST), 14, 6]];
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
    {T(t, .25, wt(0, 'not', -.1), ['NEVER A', 'PROSTITUTE'], 110, ['g', 'r'], 'up')}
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
  <Shot t={1} t0={0} t1={2} pic={T_APPEARS} mode="fit" from={[.5, .45, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>MARY MAGDALENE · LUKE 8 · JOHN 20</div>
  <div style={{ ...abs(60, 440, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>NEVER A</div>
  <div style={{ ...abs(30, 600, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 142, lineHeight: 1.04, whiteSpace: 'nowrap' }}>PROSTITUTE</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 56, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>NOT ONCE IN THE BIBLE</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 46, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>a sermon in AD 591 changed her story</div>
</AbsoluteFill>;
