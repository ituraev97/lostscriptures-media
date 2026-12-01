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

const pd = ' · public domain';
export const DUR = Math.ceil((VO_END + 1.9) * 10) / 10;
const SANS = 'Inter, sans-serif';
const TIS = 'James Tissot', DOR = 'Gustave Doré', ROB = 'David Roberts';
const T9 = ' (1886–94)' + pd, T4 = ' (1904)' + pd, D6 = ' (1866)' + pd, R2 = ' (1842–49)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const TRANSF = mk('transf', 1538, 2367, TIS + ', The Transfiguration' + T9);
const FOOT = mk('foot', 1385, 2408, TIS + ', The Demoniac Boy at the Foot of Mount Tabor' + T9);
const SMOKE = mk('smoke', 1258, 2178, TIS + ', The Cloud of Smoke on Mount Sinai' + T4);
const SINUP = mk('sinaiup', 2012, 2068, TIS + ', Moses and Aaron Go Up to Mount Sinai' + T4);
const TABLES = mk('tables', 2283, 2600, TIS + ', Moses Destroys the Tables of the Ten Commandments' + T4);
const MOSES = mk('moses', 1994, 2600, TIS + ', Moses and the Ten Commandments' + T4);
const NEBO = mk('nebo', 1473, 2316, TIS + ', Moses Sees the Promised Land from Afar' + T4);
const DEATH = mk('death', 2120, 1407, TIS + ', The Death of Moses' + T4);
const RUNS = mk('runs', 2600, 1147, TIS + ', Elijah Runs Before the Chariot of Ahab' + T4);
const CAVE = mk('cave', 1226, 2406, TIS + ', Elijah Dwelleth in a Cave' + T4);
const CHAR = mk('chariot', 960, 2128, TIS + ', Elijah Ascends in a Chariot of Fire' + T4);
const CARM = mk('carmel', 1293, 2413, TIS + ', Elijah from Mt. Carmel Sees a Cloud Afar Off' + T4);
const CR1 = mk('cross1', 2073, 2600, DOR + ', The Crucifixion' + D6);
const CR2 = mk('cross2', 2061, 2585, DOR + ', Close of the Crucifixion' + D6);
const TABOR = mk('tabor', 2116, 1333, ROB + ', Mount Tabor, from the Plain of Esdraelon' + R2);
const SINAI = mk('sinai', 2511, 1207, ROB + ', Encampment of the Aulad-Said, Mount Sinai' + R2);
const HOREB = mk('horeb', 1665, 1999, ROB + ', Rock of Moses, Wady el-Leja, Mount Horeb' + R2);
const MC = 'From the Manger to the Cross (1912)' + pd;

// ---- timing helpers (segment i of the voice) ----
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const EN = (i: number, o = 0) => SEG[i].e + o;
const LAST = SEG.length - 1;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { if (SEG[i].e - SEG[i].s < .05) return; const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh = 722, credit = MC): D => ({ clip, at, vh, credit });
L(0, [{ pic: MOSES, from: [.5, .3, 1.1], to: [.5, .2, 1.5] }, { pic: CHAR, from: [.5, .35, 1.1], to: [.5, .3, 1.5] }, { pic: TRANSF, from: [.5, .4, 1.0], to: [.5, .3, 1.4] }]);
L(1, [{ pic: TABOR, mode: 'fit', y: 860, from: [.5, .5, 1.0], to: [.5, .5, 1.12] }, cl('m2490.mp4', .2), cl('m3405.mp4', .3), { pic: TRANSF, from: [.5, .3, 1.2], to: [.5, .22, 1.8] }]);
L(2, [{ pic: TRANSF, from: [.3, .3, 1.7], to: [.25, .3, 2.0] }, { pic: TRANSF, from: [.72, .3, 1.7], to: [.75, .3, 2.0] }]);
L(3, [{ pic: MOSES, from: [.5, .3, 1.1], to: [.5, .2, 1.6] }, { pic: CARM, from: [.5, .3, 1.1], to: [.5, .5, 1.4] }, { pic: SINUP, from: [.5, .5, 1.2], to: [.5, .4, 1.5] }, { pic: CAVE, from: [.5, .3, 1.1], to: [.5, .35, 1.6] }]);
L(4, [{ pic: DEATH, from: [.3, .5, 1.3], to: [.75, .5, 1.2] }, { pic: NEBO, from: [.5, .3, 1.1], to: [.5, .5, 1.5] }, { pic: CHAR, from: [.5, .6, 1.1], to: [.5, .3, 1.6] }]);
L(5, [{ pic: TRANSF, from: [.5, .3, 1.1], to: [.5, .25, 1.6] }, cl('m2970.mp4', .5), { pic: CR1, from: [.5, .3, 1.1], to: [.4, .25, 1.6] }]);
L(6, [{ pic: TABLES, from: [.5, .4, 1.1], to: [.5, .3, 1.5] }, { pic: TRANSF, from: [.5, .35, 1.3], to: [.5, .3, 1.0] }]);
L(7, [cl('m885.mp4', .3), { pic: SMOKE, from: [.5, .5, 1.1], to: [.5, .3, 1.5] }, { pic: TRANSF, from: [.3, .3, 1.5], to: [.7, .3, 1.5] }, { pic: CR2, from: [.5, .3, 1.1], to: [.35, .25, 1.6] }]);
L(8, [{ pic: TRANSF, from: [.5, .85, 1.6], to: [.5, .8, 1.9] }, { pic: TRANSF, from: [.5, .3, 1.2], to: [.5, .25, 1.7] }, cl('m1965.mp4', .3), { pic: FOOT, from: [.5, .3, 1.1], to: [.5, .45, 1.5] }]);
L(9, [cl('m2010.mp4', .3), { pic: TABOR, mode: 'fit', y: 860, from: [.5, .5, 1.1], to: [.5, .45, 1.5] }, { pic: SMOKE, from: [.5, .3, 1.1], to: [.5, .6, 1.5] }]);
L(10, [{ pic: TRANSF, from: [.5, .2, 1.2], to: [.5, .15, 1.8] }, { pic: SMOKE, from: [.5, .5, 1.2], to: [.5, .3, 1.0] }, { pic: FOOT, from: [.7, .3, 1.3], to: [.7, .25, 1.9] }]);
L(11, [{ pic: FOOT, from: [.5, .6, 1.1], to: [.5, .3, 1.5] }, cl('m3405.mp4', 1.5)]);
L(12, [cl('m1965.mp4', .8), { pic: HOREB, from: [.5, .4, 1.1], to: [.5, .6, 1.4] }]);
L(13, [{ pic: TABOR, mode: 'fit', y: 860, from: [.5, .5, 1.0], to: [.5, .5, 1.15] }, { pic: SINAI, from: [.3, .5, 1.3], to: [.8, .5, 1.1] }]);
L(14, [{ pic: TRANSF, from: [.5, .3, 1.2], to: [.5, .25, 1.7] }, { pic: CR1, from: [.5, .3, 1.1], to: [.5, .25, 1.6] }, { pic: CR2, from: [.5, .3, 1.1], to: [.3, .25, 1.6] }]);
L(15, [{ pic: TRANSF, from: [.5, .5, 1.1], to: [.5, .3, 1.6] }, { pic: CR1, from: [.5, .4, 1.2], to: [.5, .3, 1.0] }]);
L(16, [{ pic: TRANSF, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.08] }]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);

const CH: [number, string][] = [[0, 'the question'], [A(2), 'the two men'], [A(5), 'the word'], [A(8), 'the tents'], [A(14), 'the contrast']];

const goldText: React.CSSProperties = { background: 'linear-gradient(180deg,#FFF4C8 0%,#F2CF73 40%,#C99130 75%,#8A5E20 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 18px rgba(240,190,100,.45)) drop-shadow(0 5px 6px rgba(0,0,0,.85))' };
const abs = (x: number, y: number, w?: number): React.CSSProperties => ({ position: 'absolute', left: x, top: y, width: w });
const Title: React.FC<{ t: number; t0: number; t1: number; y: number; lines: string[]; size?: number; style?: ('g' | 'c' | 'r')[]; from?: 'up' | 'zoom' | 'slam' }> = ({ t, t0, t1, y, lines, size = 96, style, from = 'zoom' }) => {
  const a = env(t, t0, t1, .22, .3); if (a <= 0) return null;
  const k = P(t, t0, t0 + .5);
  const sc = from === 'slam' ? lerp(1.9, 1, eout(P(t, t0, t0 + .2))) : from === 'zoom' ? lerp(1.12, 1, eout(k)) : 1;
  const dy = from === 'up' ? (1 - eout(k)) * 50 : 0;
  return <div style={{ ...abs(SL, y + dy, SR - SL), textAlign: 'center', opacity: a, scale: String(sc), transformOrigin: 'center' }}>
    <div style={{ position: 'absolute', left: -120, right: -120, top: -size * .55, bottom: -size * .55, background: 'radial-gradient(ellipse at 50% 50%, rgba(4,4,9,.82) 0%, rgba(4,4,9,.55) 45%, rgba(4,4,9,0) 72%)' }} />
    {lines.map((l, i) => { const s = style?.[i] ?? 'g'; return <div key={i} style={{ position: 'relative', fontFamily: CIN, fontWeight: 700, fontSize: size, lineHeight: 1.08, letterSpacing: 2, ...(s === 'g' ? goldText : s === 'r' ? { color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' } : { color: CR, textShadow: '0 4px 18px rgba(0,0,0,.95)' }) }}>{l}</div>; })}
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
const Counter: React.FC<{ t: number; t0: number; t1: number; n: string; y: number; label: string }> = ({ t, t0, t1, n, y, label }) => {
  const a = env(t, t0, t1, .2, .3); if (a <= 0) return null;
  return <div style={{ ...abs(SL, y, SR - SL), textAlign: 'center', opacity: a }}>
    <div style={{ position: 'absolute', left: -120, right: -120, top: -60, bottom: -60, background: 'radial-gradient(ellipse at 50% 50%, rgba(4,4,9,.8) 0%, rgba(4,4,9,.5) 45%, rgba(4,4,9,0) 72%)' }} />
    <div style={{ position: 'relative', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 190, lineHeight: 1, scale: String(lerp(1.4, 1, eout(P(t, t0, t0 + .25)))) }}>{n}</div>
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Luke 9 · Matthew 17 · Mark 9</div>
    <div style={{ position: 'absolute', left: SR - 300, top: y - 34, width: 300, textAlign: 'right', fontFamily: MONO, fontSize: 22, color: 'rgba(243,231,207,.45)' }}>{`${ci + 1}/${n}`}</div>
    <div style={{ position: 'absolute', left: SR - 300, top: y - 2 + (1 - ca) * 12, width: 300, textAlign: 'right', fontFamily: CORI, fontWeight: 600, fontSize: 32, color: G, opacity: ca }}>{CH[ci][1]}</div>
    {CH.map(([s], i) => { const en = i < n - 1 ? CH[i + 1][0] : DUR - 1; const p = clamp((t - s) / (en - s));
      return <div key={i} style={{ position: 'absolute', left: SL + i * (sw + gap), top: y + 54, width: sw, height: 5, borderRadius: 3, background: 'rgba(243,231,207,.14)' }}><div style={{ width: `${p * 100}%`, height: '100%', borderRadius: 3, background: i === 4 ? RED : G }} /></div>; })}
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
const Parch: React.FC<{ t: number; t0: number; t1: number; y: number; ref_: string; who: string; lines: string[]; hi: number; size?: number; rot?: number }> = ({ t, t0, t1, y, ref_, who, lines, hi, size = 46, rot = -1.2 }) => {
  const a = env(t, t0, t1, .35, .3); if (a <= 0) return null;
  const r = eout(P(t, t0, t0 + .5)); const h = clamp((t - hi) / .4);
  return <div style={{ position: 'absolute', left: CX - 390, top: y + (1 - r) * 40, width: 780, opacity: a, rotate: `${rot}deg`, borderRadius: 8, padding: '30px 40px 34px', boxSizing: 'border-box',
    background: 'radial-gradient(ellipse at 45% 40%, #efe0bd 0%, #d9c393 60%, #a98d5c 100%)', boxShadow: '0 24px 70px rgba(0,0,0,.85), inset 0 0 60px rgba(90,60,20,.55)', textAlign: 'center' }}>
    <div style={{ fontFamily: CIN, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: '#6b4a22' }}>{ref_}</div>
    <div style={{ fontFamily: CORI, fontWeight: 600, fontSize: 28, color: '#6b4a22', marginTop: 2, marginBottom: 14 }}>{who}</div>
    {lines.map((l, i) => <div key={i} style={{ fontFamily: CORI, fontWeight: 600, fontSize: size, lineHeight: 1.25, color: '#3b2a18' }}>
      <span style={{ background: `rgba(243,212,140,${.75 * h})`, borderRadius: 6, padding: '0 6px', boxShadow: h > 0 ? `0 0 ${24 * h}px rgba(243,212,140,${.8 * h})` : undefined }}>{l}</span></div>)}
  </div>;
};
const Card: React.FC<{ t: number; t0: number; t1: number; x: number; rot: number; head: string; mid: string; foot: string }> = ({ t, t0, t1, x, rot, head, mid, foot }) => {
  const k = eout(P(t, t0, t0 + .45)) * (1 - eout(P(t, t1 - .3, t1))); if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: 640 + (1 - k) * 40, width: 400, opacity: k, rotate: `${rot}deg`, borderRadius: 8, padding: '26px 18px 28px', boxSizing: 'border-box', textAlign: 'center',
    background: 'radial-gradient(ellipse at 45% 40%, #efe0bd 0%, #d9c393 60%, #a98d5c 100%)', boxShadow: '0 24px 70px rgba(0,0,0,.85), inset 0 0 60px rgba(90,60,20,.55)' }}>
    <div style={{ fontFamily: CIN, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: '#6b4a22' }}>{head}</div>
    <div style={{ fontFamily: CIN, fontWeight: 700, fontSize: 40, lineHeight: 1.15, color: '#8a2a1c', marginTop: 12 }}>{mid}</div>
    <div style={{ fontFamily: CORI, fontWeight: 600, fontSize: 34, lineHeight: 1.2, color: '#3b2a18', marginTop: 10 }}>{foot}</div>
  </div>;
};

const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'those'), 14, 5], [wt(2, 'moses'), 12, 5], [wt(2, 'elijah'), 12, 5], [wt(3, 'sinai'), 10, 5], [wt(3, 'horeb'), 10, 5], [wt(4, 'whirlwind'), 14, 5], [wt(5, 'decease'), 14, 5], [wt(6, 'exodus'), 18, 4], [wt(7, 'cross'), 12, 5], [wt(8, 'three'), 12, 5], [wt(9, 'cloud'), 12, 5], [wt(10, 'son'), 14, 5], [wt(10, 'jesus'), 18, 4], [wt(11, 'risen'), 10, 5], [wt(14, 'glory'), 12, 5], [wt(14, 'shame'), 16, 4], [A(15), 10, 6], [A(LAST), 12, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(LAST);

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  const flash = env(t, wt(10, 'jesus'), wt(10, 'jesus') + .4, .03, .3) * .45;
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SHs.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    <AbsoluteFill style={{ background: '#FFF6E0', opacity: flash * .7 }} />
    <Credit s={t < F ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />

    {/* 0 the question */}
    <Title t={t} t0={.25} t1={wt(0, 'those') - .1} y={900} lines={['MOSES', 'AND ELIJAH']} size={112} style={['g', 'c']} from="up" />
    <Title t={t} t0={wt(0, 'those') - .1} t1={NX(0)} y={900} lines={['WHY THESE', 'TWO?']} size={124} style={['c', 'r']} from="slam" />
    {/* 1 */}
    <Chip s="LUKE 9 : 28–36" y={1110} a={env(t, A(1), wt(1, 'peter'), .2, .2)} size={26} />
    <Title t={t} t0={wt(1, 'peter') - .1} t1={wt(1, 'face') - .1} y={900} lines={['PETER · JAMES', '· JOHN']} size={88} style={['g', 'c']} from="up" />
    <Chip s="MATTHEW 17 · MARK 9" y={1180} a={env(t, wt(1, 'peter'), wt(1, 'face') - .1, .2, .2)} size={26} />
    <Title t={t} t0={wt(1, 'face') - .1} t1={wt(1, 'clothes') - .05} y={900} lines={['HIS FACE', 'CHANGES']} size={104} style={['c', 'g']} from="slam" />
    <Title t={t} t0={wt(1, 'clothes') - .05} t1={NX(1)} y={900} lines={['CLOTHES', 'WHITE AS LIGHT']} size={92} style={['c', 'g']} from="slam" />
    {/* 2 the two men */}
    <Title t={t} t0={wt(2, 'moses') - .1} t1={wt(2, 'elijah') - .05} y={900} lines={['MOSES']} size={150} style={['g']} from="slam" />
    <Title t={t} t0={wt(2, 'elijah') - .05} t1={NX(2)} y={900} lines={['ELIJAH']} size={150} style={['g']} from="slam" />
    {/* 3 */}
    <Title t={t} t0={wt(3, 'moses') - .1} t1={wt(3, 'elijah') - .05} y={900} lines={['MOSES', 'THE LAW']} size={110} style={['g', 'c']} from="slam" />
    <Title t={t} t0={wt(3, 'elijah') - .05} t1={wt(3, 'both') - .05} y={900} lines={['ELIJAH', 'THE PROPHETS']} size={104} style={['g', 'c']} from="slam" />
    <Title t={t} t0={wt(3, 'both') - .05} t1={wt(3, 'moses', 0, 1) - .1} y={900} lines={['BOTH MET GOD', 'ON A MOUNTAIN']} size={84} style={['c', 'g']} from="up" />
    <Title t={t} t0={wt(3, 'sinai') - .25} t1={wt(3, 'elijah', 0, 1) - .1} y={900} lines={['SINAI']} size={150} style={['g']} from="slam" />
    <Chip s="EXODUS 24 · 34" y={1130} a={env(t, wt(3, 'sinai') - .25, wt(3, 'elijah', 0, 1) - .1, .2, .2)} />
    <Title t={t} t0={wt(3, 'horeb') - .25} t1={NX(3)} y={900} lines={['HOREB']} size={150} style={['g']} from="slam" />
    <Chip s="1 KINGS 19" y={1130} a={env(t, wt(3, 'horeb') - .25, NX(3), .2, .2)} />
    {/* 4 */}
    <Title t={t} t0={A(4)} t1={wt(4, 'no') - .05} y={900} lines={['BOTH LEFT', 'STRANGELY']} size={100} style={['c', 'g']} from="up" />
    <Title t={t} t0={wt(4, 'no') - .05} t1={wt(4, 'elijah') - .1} y={900} lines={['NO KNOWN', 'GRAVE']} size={110} style={['c', 'r']} from="slam" />
    <Chip s="DEUTERONOMY 34 : 6" y={1180} a={env(t, wt(4, 'no'), wt(4, 'elijah') - .1, .2, .2)} />
    <Title t={t} t0={wt(4, 'elijah') - .1} t1={NX(4)} y={900} lines={['A WHIRLWIND']} size={88} style={['g']} from="slam" />
    <Chip s="2 KINGS 2 : 11" y={1130} a={env(t, wt(4, 'elijah') - .1, NX(4), .2, .2)} />
    {/* 5 the word */}
    <Title t={t} t0={A(5)} t1={wt(5, 'spoke') - .1} y={900} lines={['LISTEN TO WHAT', 'THEY DISCUSS']} size={90} style={['c', 'g']} from="up" />
    <Parch t={t} t0={wt(5, 'spoke') - .1} t1={NX(5) + .05} y={600} ref_="LUKE 9 : 31" who="Moses and Elijah, with Jesus" lines={['“…spake of his decease, which he', 'should accomplish at Jerusalem.”']} hi={wt(5, 'decease')} size={48} />
    {/* 6 */}
    <Title t={t} t0={A(6)} t1={wt(6, 'greek') - .05} y={900} lines={['“DECEASE”']} size={130} style={['c']} from="slam" />
    <Title t={t} t0={wt(6, 'greek') - .05} t1={NX(6)} y={880} lines={['GREEK:', 'EXODUS']} size={140} style={['c', 'g']} from="slam" />
    {/* 7 */}
    <Title t={t} t0={A(7)} t1={wt(7, 'now') - .05} y={900} lines={['THE FIRST', 'EXODUS']} size={112} style={['c', 'g']} from="up" />
    <Chip s="OUT OF EGYPT" y={1180} a={env(t, wt(7, 'egypt') - .3, wt(7, 'now') - .05, .2, .2)} />
    <Title t={t} t0={wt(7, 'now') - .05} t1={NX(7)} y={880} lines={['A NEW ONE', 'THROUGH THE CROSS']} size={74} style={['g', 'r']} from="slam" />
    {/* 8 the tents */}
    <Title t={t} t0={wt(8, 'heavy') - .15} t1={wt(8, 'wake') - .05} y={900} lines={['HEAVY WITH', 'SLEEP']} size={104} style={['c', 'g']} from="up" />
    <Chip s="LUKE 9 : 32" y={1180} a={env(t, wt(8, 'heavy') - .15, wt(8, 'wake') - .05, .2, .2)} />
    <Title t={t} t0={wt(8, 'wake') - .05} t1={wt(8, 'peter') - .05} y={900} lines={['THEY SEE', 'HIS GLORY']} size={104} style={['c', 'g']} from="slam" />
    <Title t={t} t0={wt(8, 'three') - .35} t1={wt(8, 'knew') - .05} y={900} lines={['THREE', 'TENTS']} size={132} style={['g', 'c']} from="slam" />
    <Title t={t} t0={wt(8, 'knew') - .05} t1={NX(8)} y={900} lines={['NOT KNOWING', 'WHAT HE SAID']} size={88} style={['c', 'r']} from="up" />
    <Chip s="LUKE 9 : 33" y={1180} a={env(t, wt(8, 'knew') - .05, NX(8), .2, .2)} />
    {/* 9 */}
    <Title t={t} t0={A(9)} t1={wt(9, 'he') - .05} y={900} lines={['BOOTHS', 'SUKKOT']} size={120} style={['c', 'g']} from="slam" />
    <Title t={t} t0={wt(9, 'bright') - .2} t1={NX(9)} y={900} lines={['A BRIGHT', 'CLOUD']} size={118} style={['g', 'c']} from="slam" />
    {/* 10 */}
    <Parch t={t} t0={wt(10, 'voice') + .1} t1={wt(10, 'and') - .05} y={610} ref_="LUKE 9 : 35" who="the voice from the cloud" lines={['“This is my beloved Son:', 'hear him.”']} hi={wt(10, 'hear')} size={54} rot={1} />
    <Title t={t} t0={wt(10, 'moses') - .1} t1={wt(10, 'jesus') - .05} y={900} lines={['MOSES AND', 'ELIJAH ARE GONE']} size={72} style={['c', 'g']} from="up" />
    <Stamp s="JESUS ONLY" y={900} t={t} t0={wt(10, 'jesus') - .05} t1={NX(10)} color={G} size={84} rot={-3} />
    {/* 11 */}
    <Title t={t} t0={A(11)} t1={wt(11, 'until') - .05} y={900} lines={['“TELL NO MAN”']} size={100} style={['g']} from="slam" />
    <Title t={t} t0={wt(11, 'until') - .05} t1={NX(11)} y={900} lines={['UNTIL HE', 'IS RISEN']} size={104} style={['c', 'g']} from="up" />
    <Chip s="MATTHEW 17 : 9" y={1180} a={env(t, A(11), NX(11), .2, .2)} />
    {/* 12 */}
    <Chip s="2 PETER 1 : 16–18" y={1130} a={env(t, A(12), NX(12), .2, .2)} />
    <Title t={t} t0={wt(12, 'we') - .1} t1={wt(12, 'holy') - .25} y={900} lines={['“WE WERE', 'EYEWITNESSES”']} size={92} style={['g', 'c']} from="slam" />
    <Title t={t} t0={wt(12, 'holy') - .25} t1={NX(12)} y={900} lines={['THE HOLY', 'MOUNT']} size={110} style={['c', 'g']} from="slam" />
    {/* 13 */}
    <Title t={t} t0={A(13)} t1={wt(13, 'gospels') - .05} y={900} lines={['WHICH', 'MOUNTAIN?']} size={120} style={['c', 'g']} from="slam" />
    <Title t={t} t0={wt(13, 'gospels') - .05} t1={wt(13, 'tradition') - .05} y={900} lines={['THE GOSPELS', 'NEVER NAME IT']} size={84} style={['c', 'r']} from="up" />
    <Chip s="MARK 9 : 2 · “AN HIGH MOUNTAIN”" y={1180} a={env(t, wt(13, 'gospels') - .05, wt(13, 'tradition') - .05, .2, .2)} size={24} />
    <Title t={t} t0={wt(13, 'tradition') - .05} t1={wt(13, 'some') - .05} y={900} lines={['TABOR', 'TRADITION']} size={110} style={['g', 'c']} from="slam" />
    <Title t={t} t0={wt(13, 'some') - .05} t1={NX(13)} y={900} lines={['HERMON', 'ARGUED']} size={110} style={['g', 'c']} from="slam" />
    {/* 14 the contrast */}
    <Title t={t} t0={A(14)} t1={wt(14, 'glory') - .35} y={900} lines={['ON THE MOUNTAIN', 'MOSES · ELIJAH']} size={66} style={['c', 'g']} from="up" />
    <Title t={t} t0={wt(14, 'glory') - .35} t1={wt(14, 'calvary') - .1} y={900} lines={['IN GLORY']} size={132} style={['g']} from="slam" />
    <Title t={t} t0={wt(14, 'calvary') - .1} t1={wt(14, 'shame') - .45} y={900} lines={['ON CALVARY', 'TWO THIEVES']} size={84} style={['c', 'r']} from="up" />
    <Chip s="LUKE 23 : 32–33" y={1180} a={env(t, wt(14, 'calvary') - .1, wt(14, 'shame') - .45, .2, .2)} />
    <Title t={t} t0={wt(14, 'shame') - .45} t1={NX(14)} y={900} lines={['IN SHAME']} size={132} style={['r']} from="slam" />
    {/* 15 */}
    <Title t={t} t0={A(15)} t1={wt(15, 'and') - .05} y={900} lines={['TWO COMPANIONS', 'ON EACH HILL']} size={70} style={['g', 'c']} from="up" />
    <Title t={t} t0={wt(15, 'and') - .05} t1={NX(15)} y={880} lines={['THE FIRST WAS', 'ABOUT THE SECOND']} size={64} style={['c', 'g']} from="slam" />
    {/* follow */}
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

/* TikTok cover: all text inside y 280–1640 */
export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={TRANSF} mode="fit" from={[.5, .5, 1.0]} y={1000} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.97) 14%, rgba(4,4,9,.8) 31%, rgba(4,4,9,0) 46%, rgba(4,4,9,0) 62%, rgba(4,4,9,.9) 77%, rgba(4,4,9,.97) 90%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: CR, opacity: .9 }}>THE TRANSFIGURATION</div>
  <div style={{ ...abs(90, 450, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 110, lineHeight: 1.05, whiteSpace: 'nowrap' }}>WHY MOSES<br />AND ELIJAH?</div>
  <div style={{ ...abs(90, 1330, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 56, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>WHY THESE TWO?</div>
  <div style={{ ...abs(90, 1450, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 40, color: 'rgba(243,231,207,.75)' }}>Luke 9 · Matthew 17 · Mark 9</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
