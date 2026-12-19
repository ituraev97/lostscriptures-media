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
const SANS = 'Inter, sans-serif';
export const DUR = Math.ceil((VO_END + 1.9) * 10) / 10;
const TIS = 'James Tissot, Old Testament (1904)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const TC = 'The Ten Commandments (1923)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const CALF = mk('t_calf', 2470, 1827, TIS + ' · “The Golden Calf” (Ex. 32)');
const TABLES = mk('t_tables', 1775, 2600, TIS + ' · “Moses Destroyeth the Tables” (Ex. 32)');
const FOLLOW = mk('t_follow', 1992, 1493, TIS + ' · “Moses Forbids the People to Follow Him” (Ex. 24)');
const PRIEST = mk('t_priest', 1078, 2230, TIS + ' · “The Costume of the High Priest”');
const ELECT = mk('t_elect', 2470, 1587, TIS + ' · “The Election of Aaron” (Num. 17)');
const GATE = mk('t_gate', 1558, 1942, TIS + ' · “The Gate of the Camp” (Ex. 32)');
const MASS = mk('t_massacre', 1510, 1846, TIS + ' · “The Massacre of the Idolators” (Ex. 32)');
const UP = mk('t_up', 1558, 2083, TIS + ' · “Moses and Aaron Go Up to Mount Sinai”');
const CLOUD = mk('t_cloud', 1702, 2383, TIS + ' · “The Cloud of Smoke on Mount Sinai”');
const ROCK = mk('t_rock', 2470, 1735, TIS + ' · “Moses Smiteth the Rock in the Desert” (Num. 20)');
const RAPP = mk('r_app', 2436, 1645, ROB + ' · Approach to Mount Sinai');
const RCAT = mk('r_cat', 1741, 2267, ROB + ' · Convent of St. Catherine, with Mount Horeb');
const RASC = mk('r_asc', 2482, 1645, ROB + ' · Ascent of the Lower Range of Sinai');
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;
type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, credit: string, at = 0): D => ({ clip, at, vh: 810, credit });
const ft = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to, mode: 'fit', y: 900 });
const cv = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to });
const c = (k: string, what: string, at = 0) => cl('tc' + k + '.mp4', TC + ' · ' + what, at);
const TA = c('A', 'Moses among the people'), TB = c('B', 'climbing the rocks'), TC_ = c('C', 'the golden-calf revelry'), TD = c('D', 'the golden-calf revelry'), TE = c('E', 'the golden-calf revelry'), TG = c('G', 'Moses with the tablets'), TH = c('H', 'Moses on the rock'), TI = c('I', 'smoke and fire'), TJ = c('J', 'the golden-calf revelry'), TK = c('K', 'the people gather'), TM = c('M', 'an Egyptian temple court');
L(0, [cv(CALF, [.52, .3, 1.0], [.52, .16, 1.55]), cv(PRIEST, [.5, .5, 1.0], [.5, .3, 1.5])]);
L(1, [cv(RCAT, [.5, .4, 1.05], [.5, .12, 1.5]), cv(FOLLOW, [.35, .5, 1.1], [.7, .4, 1.5]), TK]);
L(2, [cv(CALF, [.2, .7, 1.2], [.42, .6, 1.3]), TC_]);
L(3, [TD, TJ]);
L(4, [cv(TABLES, [.5, .3, 1.1], [.55, .45, 1.5]), TI]);
L(5, [TG]);
L(6, [TE, cv(MASS, [.5, .3, 1.1], [.4, .6, 1.5])]);
L(7, [cv(GATE, [.5, .45, 1.1], [.5, .6, 1.5]), cv(MASS, [.3, .7, 1.2], [.7, .35, 1.4])]);
L(8, [cv(ELECT, [.3, .5, 1.1], [.7, .5, 1.5]), cv(PRIEST, [.5, .4, 1.3], [.5, .55, 1.6])]);
L(9, [cv(UP, [.5, .4, 1.1], [.55, .6, 1.5]), cv(CLOUD, [.4, .3, 1.1], [.5, .6, 1.5]), cv(ROCK, [.4, .5, 1.1], [.7, .5, 1.6])]);
L(10, [TB, TA]);
L(11, [cv(CALF, [.55, .14, 1.4], [.5, .16, 1.6])]);
L(12, [TJ, cv(CALF, [.8, .5, 1.3], [.6, .5, 1.5])]);
L(13, [ft(RASC, [.3, .5, 1.0], [.75, .5, 1.4]), TM]);
L(14, [cv(ELECT, [.78, .45, 1.4], [.5, .5, 1.05])]);
L(15, [ft(RAPP, [.5, .5, 1.0], [.5, .5, 1.2])]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'the delay'], [A(2), 'the calf'], [A(4), 'Moses returns'], [A(6), 'the excuse'], [A(8), 'no punishment'], [A(10), 'the readings'], [A(14), 'the answer']];

const goldText: React.CSSProperties = { background: 'linear-gradient(180deg,#FFF4C8 0%,#F2CF73 40%,#C99130 75%,#8A5E20 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 18px rgba(240,190,100,.45)) drop-shadow(0 5px 6px rgba(0,0,0,.85))' };
const abs = (x: number, y: number, w?: number): React.CSSProperties => ({ position: 'absolute', left: x, top: y, width: w });
const Title: React.FC<{ t: number; t0: number; t1: number; y: number; lines: string[]; size?: number; style?: ('g' | 'c' | 'r')[]; from?: 'up' | 'zoom' | 'slam' }> = ({ t, t0, t1, y, lines, size = 96, style, from = 'zoom' }) => {
  const a = env(t, t0, t1, .22, .3); if (a <= 0) return null;
  const k = P(t, t0, t0 + .5);
  const sc = from === 'slam' ? lerp(1.9, 1, eout(P(t, t0, t0 + .2))) : from === 'zoom' ? lerp(1.12, 1, eout(k)) : 1;
  const dy = from === 'up' ? (1 - eout(k)) * 50 : 0;
  return <div style={{ ...abs(SL, y + dy, SR - SL), textAlign: 'center', opacity: a, scale: String(sc), transformOrigin: 'center' }}>
    <div style={{ position: 'absolute', left: -120, right: -120, top: -size * .55, bottom: -size * .55, background: 'radial-gradient(ellipse at 50% 50%, rgba(4,4,9,.82) 0%, rgba(4,4,9,.55) 45%, rgba(4,4,9,0) 72%)' }} />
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Exodus 32 · the golden calf</div>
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






const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'calf'), 12, 6], [wt(0, 'punished'), 14, 6], [wt(1, 'gods'), 14, 6], [wt(2, 'molten'), 14, 6], [wt(3, 'feast'), 12, 6], [wt(3, 'gods'), 18, 6], [wt(4, 'breaks'), 22, 6], [wt(5, 'sin'), 16, 6], [wt(6, 'mischief'), 12, 6], [wt(6, 'calf'), 16, 6], [wt(7, 'three'), 16, 6], [wt(7, 'aaron'), 14, 6], [wt(8, 'high'), 16, 6], [wt(9, 'angry'), 14, 6], [wt(9, 'barred'), 16, 6], [wt(10, 'rashi'), 12, 6], [wt(11, 'symbol'), 12, 6], [wt(12, 'jeroboam'), 14, 6], [wt(12, 'behold'), 14, 6], [wt(13, 'debate'), 16, 6], [wt(14, 'never'), 18, 6], [A(LAST), 14, 6]];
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
    {T(t, .25, wt(0, 'aaron', -.1), ['HE MADE', 'THE CALF'], 110, ['g', 'r'])}
    {T(t, wt(0, 'aaron', -.1), wt(0, 'why', -.1), ['AARON: NEVER', 'PUNISHED'], 92, ['g', 'r'])}
    {T(t, wt(0, 'why', -.1), NX(0), ['WHY?'], 170, ['g'])}
    {CHIP(t, wt(0, 'exodus', -.1), NX(0), 'EXODUS 32')}
    {T(t, A(1), wt(1, 'up', -.1), ['40 DAYS ON', 'THE MOUNTAIN'], 90, ['g', 'c'], 'up')}
    {CHIP(t, wt(1, 'up', -.1), NX(1), 'EXODUS 32:1')}
    {T(t, wt(1, 'up', -.1), NX(1), ['“UP, MAKE US', 'GODS”'], 100, ['g', 'r'])}
    {T(t, A(2), wt(2, 'he', -.1), ['“BREAK OFF THE', 'GOLDEN EARRINGS”'], 74, ['c', 'g'], 'up')}
    {T(t, wt(2, 'he', -.1), wt(2, 'graving', -.1), ['THE GOLD', 'IS MELTED'], 96, ['g', 'c'])}
    {T(t, wt(2, 'graving', -.1), NX(2), ['A MOLTEN', 'CALF'], 112, ['g', 'r'])}
    {T(t, A(3), wt(3, 'proclaims', -.1), ['AN ALTAR BEFORE', 'THE CALF'], 80, ['c', 'g'], 'up')}
    {CHIP(t, wt(3, 'proclaims', -.1), wt(3, 'people', -.1), 'EXODUS 32:5')}
    {T(t, wt(3, 'proclaims', -.1), wt(3, 'people', -.1), ['“A FEAST', 'TO THE LORD”'], 100, ['g', 'c'])}
    {T(t, wt(3, 'people', -.1), NX(3), ['“THESE BE THY', 'GODS, O ISRAEL”'], 80, ['g', 'r'])}
    {T(t, A(4), wt(4, 'he', -.1), ['MOSES BREAKS', 'THE TABLETS'], 92, ['g', 'r'], 'slam')}
    {T(t, wt(4, 'he', -.1), NX(4), ['BURNED. GROUND.', 'FORCED TO DRINK'], 70, ['g', 'c'])}
    {T(t, A(5), wt(5, 'what', -.1), ['MOSES TO', 'HIS BROTHER'], 100, ['c', 'g'], 'up')}
    {CHIP(t, wt(5, 'what', -.1), NX(5), 'EXODUS 32:21')}
    {T(t, wt(5, 'what', -.1), NX(5), ['“SO GREAT', 'A SIN”'], 110, ['g', 'r'])}
    {T(t, A(6), wt(6, 'i', -.1), ['“THEY ARE SET', 'ON MISCHIEF”'], 80, ['c', 'g'], 'up')}
    {CHIP(t, wt(6, 'i', -.1), NX(6), 'EXODUS 32:22–24')}
    {T(t, wt(6, 'i', -.1), NX(6), ['“THERE CAME OUT', 'THIS CALF”'], 80, ['g', 'r'])}
    {T(t, A(7), wt(7, 'a', -.1), ['3,000 DIE BY', 'THE SWORD'], 92, ['g', 'r'], 'slam')}
    {T(t, wt(7, 'a', -.1), wt(7, 'text', -.1), ['A PLAGUE'], 130, ['r'])}
    {T(t, wt(7, 'text', -.1), NX(7), ['“…THE CALF,', 'WHICH AARON MADE”'], 70, ['c', 'g'])}
    {T(t, A(8), wt(8, 'in', -.1), ['AND AARON?'], 130, ['g'], 'up')}
    {CHIP(t, wt(8, 'in', -.1), wt(8, 'leviticus', -.1), 'EXODUS 28')}
    {T(t, wt(8, 'in', -.1), wt(8, 'leviticus', -.1), ['GOD APPOINTS HIM', 'HIGH PRIEST'], 84, ['c', 'g'])}
    {CHIP(t, wt(8, 'leviticus', -.1), NX(8), 'LEVITICUS 8')}
    {T(t, wt(8, 'leviticus', -.1), NX(8), ['MOSES', 'ANOINTS HIM'], 104, ['c', 'g'])}
    {T(t, A(9), wt(9, 'deuteronomy', -.1), ['NOT QUITE', 'FREE'], 110, ['g', 'r'], 'up')}
    {CHIP(t, wt(9, 'deuteronomy', -.1), wt(9, 'moses', -.1), 'DEUTERONOMY 9:20')}
    {T(t, wt(9, 'deuteronomy', -.1), wt(9, 'moses', -.1), ['“VERY ANGRY', 'WITH AARON”'], 90, ['g', 'r'])}
    {T(t, wt(9, 'moses', -.1), wt(9, 'and', -.1), ['MOSES PRAYED', 'FOR AARON'], 84, ['c', 'g'])}
    {CHIP(t, wt(9, 'and', -.1), NX(9), 'NUMBERS 20:12')}
    {T(t, wt(9, 'and', -.1), NX(9), ['MERIBAH:', 'BARRED FROM', 'THE LAND'], 80, ['g', 'c', 'r'])}
    {T(t, A(10), wt(10, 'he', -.1), ['RASHI:', 'AARON WAS STALLING'], 76, ['g', 'c'], 'up')}
    {T(t, wt(10, 'he', -.1), wt(10, 'hoping', -.1), ['HE ASKED', 'FOR THE GOLD'], 86, ['c', 'g'])}
    {T(t, wt(10, 'hoping', -.1), wt(10, 'hoping', -.1, 1), ['HOPING THEY', 'WOULD REFUSE'], 86, ['g', 'c'])}
    {T(t, wt(10, 'hoping', -.1, 1), NX(10), ['MOSES BACK', 'BY TOMORROW'], 90, ['c', 'g'])}
    {T(t, A(11), wt(11, 'saw', -.1), ['IBN EZRA'], 130, ['g'], 'up')}
    {T(t, wt(11, 'saw', -.1), wt(11, 'aaron', -.1), ['A SYMBOL OF', 'THE LORD?'], 96, ['g', 'c'])}
    {T(t, wt(11, 'aaron', -.1), NX(11), ['“A FEAST', 'TO THE LORD”'], 90, ['c', 'g'])}
    {T(t, A(12), wt(12, 'king', -.1), ['CENTURIES', 'LATER'], 104, ['g', 'c'], 'up')}
    {CHIP(t, wt(12, 'king', -.1), wt(12, 'behold', -.1), '1 KINGS 12:28–29')}
    {T(t, wt(12, 'king', -.1), wt(12, 'behold', -.1), ['JEROBOAM: CALVES', 'AT BETHEL & DAN'], 76, ['g', 'c'])}
    {T(t, wt(12, 'behold', -.1), wt(12, 'some', -.1), ['“BEHOLD THY GODS,', 'O ISRAEL”'], 70, ['g', 'r'])}
    {T(t, wt(12, 'some', -.1), NX(12), ['SOME SCHOLARS:', 'AN ECHO'], 82, ['c', 'g'])}
    {T(t, A(13), wt(13, 'perhaps', -.1), ['A PEDESTAL FOR THE', 'INVISIBLE LORD?'], 64, ['c', 'g'], 'up')}
    {T(t, wt(13, 'perhaps', -.1), wt(13, 'scholars', -.1), ['ECHOING EGYPT’S', 'SACRED BULLS?'], 72, ['g', 'c'])}
    {T(t, wt(13, 'scholars', -.1), NX(13), ['SCHOLARS STILL', 'DEBATE IT'], 90, ['c', 'g'])}
    {T(t, A(14), wt(14, 'the', -.1), ['WHY DID', 'AARON LIVE?'], 104, ['g', 'c'], 'up')}
    {T(t, wt(14, 'the', -.1), NX(14), ['THE TEXT', 'NEVER SAYS'], 104, ['g', 'r'])}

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

export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={CALF} mode="fit" from={[.52, .16, 1.45]} y={1180} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.96) 10%, rgba(4,4,9,.9) 38%, rgba(4,4,9,.5) 50%, rgba(4,4,9,0) 60%, rgba(4,4,9,0) 80%, rgba(4,4,9,.6) 94%)' }} />
  <div style={{ ...abs(CX - 34, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 385, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>EXODUS 32 · THE GOLDEN CALF</div>
  <div style={{ ...abs(60, 445, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>HE MADE</div>
  <div style={{ ...abs(60, 575, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>THE CALF</div>
  <div style={{ ...abs(40, 725, 1000), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 52, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>AND BECAME HIGH PRIEST</div>
  <div style={{ ...abs(90, 820, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 50, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>why was Aaron never punished?</div>
</AbsoluteFill>;
