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
const TIS = 'James Tissot', DOR = 'Gustave Doré';
const T4 = ' (1904)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const BUY = mk('c146', 2600, 1630, TIS + ', Joseph Sold Into Egypt' + T4);
const YOUTH = mk('c148', 837, 2154, TIS + ', Joseph the Youth' + T4);
const BREAD = mk('c150', 1473, 2200, TIS + ', Joseph Distributes Bread in the Prison' + T4);
const DREAMS = mk('c152', 1389, 2109, TIS + ', Joseph Interpreteth the Dreams While in Prison' + T4);
const PDREAM = mk('c154', 2600, 1530, TIS + ', Joseph Interprets Pharaoh’s Dream' + T4);
const SOLD = mk('cg78', 2047, 2153, DOR + ', Joseph Sold Into Egypt (Bible Gallery)' + pd);
const COURT = mk('cg82', 1900, 2087, DOR + ', Joseph Interpreting Pharaoh’s Dream (Bible Gallery)' + pd);
const HALL = mk('cg86', 2095, 2283, DOR + ', Joseph Making Himself Known (Bible Gallery)' + pd);
const FM = 'The Ten Commandments (1923)' + pd;
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh = 810): D => ({ clip, at, vh, credit: FM });
L(0, [cl('gg', .3), { pic: BUY, from: [.27, .2, 2.1], to: [.3, .22, 1.7] }, cl('gc', .5)]);
L(1, [{ pic: SOLD, from: [.4, .5, 1.2], to: [.5, .55, 1.5] }, { pic: BUY, from: [.8, .5, 1.3], to: [.25, .5, 1.3] }, cl('gf', .3)]);
L(2, [{ pic: YOUTH, from: [.5, .13, 1.5], to: [.5, .3, 1.25] }, cl('gh', .2)]);
L(3, [cl('gj', .2), { pic: SOLD, from: [.35, .7, 1.9], to: [.4, .6, 1.5] }]);
L(4, [cl('gd', .5), cl('gb', .4, 790)]);
L(5, [{ pic: BUY, from: [.5, .45, 1.2], to: [.3, .3, 1.6] }, cl('gf', 2.2)]);
L(6, [{ pic: BREAD, from: [.5, .5, 1.2], to: [.45, .45, 1.45] }, { pic: DREAMS, from: [.55, .3, 1.2], to: [.68, .22, 1.6] }]);
L(7, [cl('gc', 1.5), cl('ga', 1)]);
L(8, [{ pic: DREAMS, from: [.25, .45, 1.4], to: [.4, .5, 1.2] }, { pic: BREAD, from: [.2, .5, 1.5], to: [.5, .6, 1.3] }, cl('gf', 2)]);
L(9, [cl('gi', .2), { pic: COURT, from: [.5, .5, 1.2], to: [.4, .55, 1.5] }, cl('gh', 1.0)]);
L(10, [{ pic: DREAMS, from: [.68, .22, 1.8], to: [.65, .3, 1.4] }, { pic: PDREAM, from: [.28, .3, 1.5], to: [.62, .5, 1.5] }]);
L(11, [{ pic: COURT, from: [.5, .5, 1.15], to: [.45, .45, 1.45] }, { pic: PDREAM, from: [.65, .45, 1.6], to: [.3, .35, 1.5] }, { pic: HALL, from: [.5, .6, 1.3], to: [.5, .5, 1.6] }]);
L(12, [{ pic: HALL, mode: 'fit', y: 880, from: [.5, .5, 1.0], to: [.5, .5, 1.15] }]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const CH: [number, string][] = [[0, 'the accusation'], [A(1), 'the slave'], [A(2), 'the refusal'], [A(5), 'the lie'], [A(6), 'the prison'], [A(9), 'the parallel'], [A(11), 'the road']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Genesis 39 · Joseph and Potiphar</div>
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



const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'killed'), 14, 6], [wt(0, 'why'), 16, 6], [wt(2, 'refuses'), 12, 6], [wt(2, 'how'), 12, 6], [wt(3, 'grabs'), 14, 6], [wt(4, 'screams'), 12, 6], [wt(4, 'unto'), 12, 5], [wt(5, 'blames'), 14, 6], [wt(6, 'wrath'), 12, 6], [wt(7, 'executioners'), 18, 6], [wt(8, 'house'), 14, 6], [wt(9, 'papyrus'), 10, 5], [wt(9, 'knife'), 18, 6], [wt(10, 'not'), 14, 6], [wt(11, 'cupbearer'), 12, 6], [wt(11, 'road'), 14, 6], [A(LAST), 12, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(LAST);
const T = (t: number, t0: number, t1: number, lines: string[], size: number, style: ('g' | 'c' | 'r')[], from: 'up' | 'zoom' | 'slam' = 'slam', y = 900) => <Title t={t} t0={t0} t1={t1} y={y} lines={lines} size={size} style={style} from={from} />;

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SHs.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip + '.mp4'} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    <Credit s={t < F ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />
    {T(t, .25, wt(0, 'he', -.1), ['A SLAVE', 'ACCUSED'], 112, ['g', 'c'])}
    {T(t, wt(0, 'he', -.1), wt(0, 'instead', -.1), ['THE POWER', 'TO KILL HIM'], 100, ['c', 'r'])}
    {T(t, wt(0, 'instead', -.1), wt(0, 'why', -.1), ['A PRISON', 'CELL'], 112, ['g', 'c'])}
    {T(t, wt(0, 'why', -.1), NX(0), ['WHY?'], 190, ['r'])}
    <Chip s="GENESIS 39" y={1270} a={env(t, A(1), NX(1), .2, .2)} />
    {T(t, A(1), wt(1, 'soon', -.1), ['POTIPHAR', 'CAPTAIN OF THE GUARD'], 72, ['g', 'c'], 'up')}
    {T(t, wt(1, 'soon', -.1), NX(1), ['HE TRUSTS HIM', 'WITH EVERYTHING'], 84, ['c', 'g'], 'up')}
    {T(t, A(2), wt(2, 'come', -.1), ['POTIPHAR’S', 'WIFE'], 112, ['g', 'c'], 'up')}
    {T(t, wt(2, 'come', -.1), wt(2, 'refuses', -.1), ['“LIE WITH', 'ME”'], 120, ['g', 'r'])}
    {T(t, wt(2, 'refuses', -.1), wt(2, 'how', -.1), ['HE', 'REFUSES'], 130, ['c', 'g'])}
    {T(t, wt(2, 'how', -.1), NX(2), ['“THIS GREAT', 'WICKEDNESS”'], 92, ['g', 'c'])}
    {T(t, A(3), wt(3, 'one', -.1), ['DAY AFTER', 'DAY'], 112, ['c', 'g'], 'up')}
    {T(t, wt(3, 'one', -.1), wt(3, 'grabs', -.1), ['NO SERVANTS', 'IN THE HOUSE'], 92, ['g', 'c'])}
    {T(t, wt(3, 'grabs', -.1), NX(3), ['THE GARMENT', 'LEFT BEHIND'], 100, ['g', 'r'])}
    {T(t, A(4), wt(4, 'see', -.1), ['SHE', 'SCREAMS'], 128, ['g', 'c'])}
    {T(t, wt(4, 'see', -.1), NX(4), ['“AN HEBREW', 'UNTO US”'], 108, ['g', 'c'])}
    {T(t, A(5), wt(5, 'and', -.1), ['THE GARMENT', 'AS PROOF'], 100, ['g', 'c'], 'up')}
    {T(t, wt(5, 'and', -.1), NX(5), ['SHE BLAMES', 'HIM TOO'], 112, ['c', 'r'])}
    {T(t, A(6), wt(6, 'does', -.1), ['HIS WRATH', 'WAS KINDLED'], 100, ['c', 'r'], 'up')}
    {T(t, wt(6, 'does', -.1), wt(6, 'puts', -.1), ['SOMETHING', 'STRANGE'], 112, ['g', 'c'])}
    {T(t, wt(6, 'puts', -.1), NX(6), ['THE KING’S', 'PRISON'], 120, ['c', 'g'])}
    {T(t, A(7), wt(7, 'chief', -.1), ['WHO WAS', 'POTIPHAR?'], 112, ['c', 'g'], 'up')}
    {T(t, wt(7, 'chief', -.1), wt(7, 'slave', -.1), ['CHIEF OF THE KING’S', 'EXECUTIONERS?'], 70, ['g', 'r'])}
    {T(t, wt(7, 'slave', -.1), NX(7), ['COULD SIMPLY', 'BE KILLED'], 108, ['c', 'r'])}
    {T(t, A(8), wt(8, 'some', -.1), ['WHY DID HE', 'HOLD BACK?'], 108, ['c', 'g'], 'up')}
    {T(t, wt(8, 'some', -.1), wt(8, 'and', -.1), ['DID HE NOT', 'BELIEVE HER?'], 104, ['g', 'c'])}
    {T(t, wt(8, 'and', -.1), NX(8), ['LOCKED UP IN', 'POTIPHAR’S HOUSE'], 80, ['c', 'r'])}
    {T(t, A(9), wt(9, 'almost', -.1), ['EGYPT, c. 1200 BC', 'TALE OF TWO BROTHERS'], 58, ['g', 'c'], 'up')}
    {T(t, wt(9, 'almost', -.1), wt(9, 'wife', -.1), ['ALMOST THE', 'SAME PLOT'], 108, ['c', 'g'], 'up')}
    {T(t, wt(9, 'wife', -.1), wt(9, 'she', -.1), ['A WIFE', 'ACCUSES'], 112, ['g', 'c'])}
    {T(t, wt(9, 'she', -.1), wt(9, 'goes', -.1), ['“HE ATTACKED', 'ME”'], 100, ['c', 'r'])}
    {T(t, wt(9, 'goes', -.1), NX(9), ['THE HUSBAND', 'GOES FOR A KNIFE'], 76, ['c', 'r'])}
    {T(t, A(10), wt(10, 'years', -.1), ['IN GENESIS', 'HE DOES NOT'], 104, ['g', 'c'], 'up')}
    {T(t, wt(10, 'years', -.1), NX(10), ['SAME PRISON', 'NEW PRISONERS'], 90, ['c', 'g'], 'up')}
    {T(t, A(11), wt(11, 'young', -.1), ['THE CUPBEARER', 'REMEMBERS'], 92, ['g', 'c'], 'up')}
    {T(t, wt(11, 'young', -.1), wt(11, 'prison', -.1), ['“AN HEBREW,', 'SERVANT TO THE', 'CAPTAIN OF THE GUARD”'], 58, ['g', 'c', 'c'], 'up')}
    {T(t, wt(11, 'prison', -.1), NX(11), ['THE ROAD TO', 'PHARAOH’S COURT'], 90, ['c', 'g'])}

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
  <Shot t={1} t0={0} t1={2} pic={BUY} from={[.28, .22, 1.7]} y={760} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.9) 13%, rgba(4,4,9,.55) 22%, rgba(4,4,9,0) 32%, rgba(4,4,9,0) 48%, rgba(4,4,9,.82) 64%, rgba(4,4,9,.97) 88%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: CR, opacity: .9 }}>GENESIS 39</div>
  <div style={{ ...abs(90, 1040, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 116, lineHeight: 1.08, whiteSpace: 'nowrap' }}>HE SHOULD<br />HAVE DIED</div>
  <div style={{ ...abs(90, 1440, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 44, lineHeight: 1.15, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>ACCUSED BY POTIPHAR’S WIFE.<br />WHY WAS HE SPARED?</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
