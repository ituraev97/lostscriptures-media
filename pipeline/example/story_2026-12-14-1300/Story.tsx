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
const DOR = 'Gustave Doré, Bible Gallery' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const TSANC = mk('t322', 988, 2336, TIS + ' · “Joshua in the Sanctuary”');
const TSPY = mk('t323', 1674, 2359, TIS + ' · “The Harlot of Jericho and the Two Spies”');
const TARK = mk('t326', 2276, 1905, TIS + ' · “The Ark Passes over the Jordan”');
const TTRUMP = mk('t328', 2600, 1497, TIS + ' · “The Seven Trumpets of Jericho”');
const TANG = mk('t329', 1273, 2064, TIS + ' · “Joshua and the Angel before Jericho”');
const TTAKE = mk('t331', 1707, 2132, TIS + ' · “The Taking of Jericho”');
const TACH = mk('t332', 2511, 1742, TIS + ' · “Achan and Joshua”');
const TSTONE = mk('t334', 1305, 1859, TIS + ' · “Achan and His Family Stoned to Death”');
const TAI = mk('t335', 2600, 1524, TIS + ' · “Ai Is Taken by Joshua”');
const TSIG = mk('t338', 1657, 2291, TIS + ' · “Joshua Gives the Signal for the Attack”');
const DGIB = mk('d94', 2022, 2593, DOR + ' · “The War Against Gibeon”');
const RENC = mk('r192', 1983, 1442, ROB + ' · Encampment of the Pilgrims at Jericho');
const RDESC = mk('r195', 2412, 1604, ROB + ' · Descent to the Valley of the Jordan');
const RIMM = mk('r198', 1983, 1371, ROB + ' · The Immersion of the Pilgrims in the Jordan');
const RJER = mk('r201', 2396, 1645, ROB + ' · Jericho');
const RDEAD = mk('r204', 1983, 1391, ROB + ' · The Dead Sea, looking towards Moab');
const FT = 'The Ten Commandments (1923)' + pd, FI = 'Intolerance (1916) · Babylon set' + pd;
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;
type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh = 810, film = FT): D => ({ clip, at, vh, credit: film });
const ci = (at: number): D => cl('int1.mp4', at, 816, FI);
L(0, [{ pic: TACH, from: [.3, .45, 1.3], to: [.5, .55, 1.6] }, cl('tc1.mp4', .3), { pic: TSTONE, from: [.5, .2, 1.5], to: [.5, .3, 1.8] }]);
L(1, [ci(.5), { pic: TTRUMP, from: [.12, .5, 1.4], to: [.7, .5, 1.5] }, { pic: TTAKE, from: [.5, .7, 1.3], to: [.6, .55, 1.6] }]);
L(2, [{ pic: TSIG, from: [.7, .3, 1.3], to: [.7, .5, 1.6] }, { pic: DGIB, from: [.3, .5, 1.2], to: [.6, .5, 1.5] }, { pic: TARK, from: [.5, .12, 1.4], to: [.5, .25, 1.8] }]);
L(3, [{ pic: TANG, from: [.4, .5, 1.4], to: [.45, .4, 1.8] }, { pic: TSANC, from: [.5, .25, 1.3], to: [.5, .35, 1.7] }, cl('tc3.mp4', .5)]);
L(4, [cl('tc4.mp4', .3), { pic: TACH, from: [.2, .5, 1.5], to: [.4, .5, 1.7] }, { pic: RENC, from: [.2, .6, 1.3], to: [.7, .6, 1.4] }]);
L(5, [{ pic: TACH, from: [.85, .6, 1.4], to: [.7, .7, 1.6] }, { pic: TACH, from: [.3, .4, 1.8], to: [.15, .45, 2.0] }, cl('tc2.mp4', .3), { pic: RJER, from: [.2, .6, 1.4], to: [.7, .5, 1.4] }]);
L(6, [{ pic: TACH, from: [.55, .65, 2.2], to: [.45, .7, 2.5] }, { pic: RENC, from: [.75, .4, 1.9], to: [.6, .5, 2.2] }]);
L(7, [{ pic: RDESC, from: [.8, .4, 1.4], to: [.3, .5, 1.3] }, { pic: TSTONE, from: [.5, .2, 1.5], to: [.5, .28, 1.9] }, { pic: TSTONE, from: [.4, .75, 1.5], to: [.6, .8, 1.8] }]);
L(8, [cl('tc2.mp4', 3.0), { pic: TSTONE, from: [.3, .7, 1.8], to: [.4, .55, 1.6] }, { pic: TACH, from: [.5, .5, 1.3], to: [.6, .4, 1.7] }, { pic: RDESC, from: [.6, .5, 1.3], to: [.25, .5, 1.5] }]);
L(9, [{ pic: TAI, from: [.15, .3, 1.5], to: [.3, .4, 1.5] }, { pic: TSIG, from: [.5, .3, 1.4], to: [.55, .45, 1.8] }]);
L(10, [{ pic: RJER, from: [.2, .55, 1.3], to: [.8, .5, 1.3] }, { pic: TTAKE, from: [.6, .2, 1.4], to: [.55, .4, 1.7] }, { pic: RDESC, from: [.3, .5, 1.2], to: [.8, .5, 1.4] }, { pic: RIMM, from: [.3, .5, 1.3], to: [.8, .5, 1.3] }, { pic: RDEAD, from: [.5, .5, 1.3], to: [.4, .55, 1.5] }]);
L(11, [{ pic: TSTONE, from: [.5, .5, 1.2], to: [.5, .3, 1.5] }, { pic: RDESC, from: [.2, .4, 1.3], to: [.85, .4, 1.3] }, { pic: RJER, from: [.8, .5, 1.3], to: [.3, .5, 1.5] }]);
L(12, [{ pic: TACH, from: [.5, .5, 1.2], to: [.5, .5, 1.5] }, cl('tc4.mp4', 3.5)]);
L(13, [{ pic: RJER, mode: 'fit', y: 880, from: [.5, .5, 1.0], to: [.5, .5, 1.15] }]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const CH: [number, string][] = [[0, 'the verdict'], [A(1), 'the ban'], [A(4), 'the lot'], [A(5), 'the loot'], [A(7), 'Achor'], [A(10), 'the digs'], [A(11), 'the name']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Joshua 7 · Achan at Jericho and Ai</div>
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




const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'only'), 16, 6], [wt(0, 'thirtysix'), 18, 6], [wt(1, 'ban'), 14, 6], [wt(2, 'smite'), 16, 6], [wt(3, 'israel'), 14, 6], [wt(4, 'achan'), 20, 6], [wt(5, 'coveted'), 16, 6], [wt(6, 'buried'), 14, 6], [wt(7, 'stoned'), 20, 6], [wt(8, 'children', 0, 1), 14, 6], [wt(9, 'fear'), 12, 6], [wt(11, 'hope'), 14, 6], [wt(12, 'yet'), 14, 6], [A(LAST), 12, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(LAST);
const T = (t: number, t0: number, t1: number, lines: string[], size: number, style: ('g' | 'c' | 'r')[], from: 'up' | 'zoom' | 'slam' = 'slam', y = 900) => <Title t={t} t0={t0} t1={t1} y={y} lines={lines} size={size} style={style} from={from} />;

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
    {T(t, .25, wt(0, 'yet', -.1), ['“ISRAEL', 'HATH SINNED”'], 112, ['g', 'c'])}
    {T(t, wt(0, 'yet', -.1), wt(0, 'thirtysix', -.1), ['ONE MAN', 'TOOK ANYTHING'], 98, ['c', 'g'])}
    {T(t, wt(0, 'thirtysix', -.1), NX(0), ['36 SOLDIERS', 'ALREADY DEAD'], 100, ['r', 'c'])}
    <Chip s="JOSHUA 6–7" y={1270} a={env(t, A(1), NX(1), .2, .2)} />
    {T(t, A(1), wt(1, 'everything', -.1), ['JERICHO', 'UNDER THE BAN'], 108, ['g', 'c'], 'up')}
    {T(t, wt(1, 'everything', -.1), wt(1, 'keep', -.1), ['EVERYTHING', 'BELONGS TO THE LORD'], 84, ['c', 'g'])}
    {T(t, wt(1, 'keep', -.1), NX(1), ['“THE ACCURSED', 'THING”'], 100, ['g', 'r'])}
    {T(t, A(2), wt(2, 'they', -.1), ['LITTLE AI', ''], 140, ['g', 'c'], 'up')}
    {T(t, wt(2, 'they', -.1), wt(2, 'men', -.1), ['THEY FLEE', ''], 140, ['c', 'g'])}
    {T(t, wt(2, 'men', -.1), wt(2, 'hearts', -.1), ['ABOUT 36', 'MEN DIE'], 120, ['r', 'c'])}
    {T(t, wt(2, 'hearts', -.1), NX(2), ['HEARTS MELT', 'LIKE WATER'], 96, ['g', 'c'])}
    {T(t, A(3), wt(3, 'israel', -.1), ['“GET THEE UP”', ''], 104, ['g', 'c'], 'up')}
    {T(t, wt(3, 'israel', -.1), wt(3, 'they', -.1), ['“ISRAEL', 'HATH SINNED”'], 112, ['c', 'r'])}
    {T(t, wt(3, 'they', -.1), wt(3, 'and', -.1), ['TAKEN OF THE', 'ACCURSED THING'], 90, ['g', 'c'])}
    {T(t, wt(3, 'and', -.1), NX(3), ['“AND STOLEN”', ''], 112, ['r', 'c'])}
    {T(t, A(4), wt(4, 'tribe', -.1), ['THEN', 'THE LOT'], 130, ['g', 'c'], 'up')}
    {T(t, wt(4, 'tribe', -.1), wt(4, 'clan', -.1), ['THE TRIBE', ''], 130, ['c', 'g'])}
    {T(t, wt(4, 'clan', -.1), wt(4, 'family', -.1), ['THE CLAN', ''], 130, ['c', 'g'])}
    {T(t, wt(4, 'family', -.1), wt(4, 'household', -.1), ['THE FAMILY', ''], 130, ['c', 'g'])}
    {T(t, wt(4, 'household', -.1), wt(4, 'and', -.1), ['THE HOUSEHOLD', 'MAN BY MAN'], 92, ['g', 'c'])}
    {T(t, wt(4, 'and', -.1), NX(4), ['ACHAN', 'IS TAKEN'], 130, ['r', 'c'])}
    {T(t, A(5), wt(5, 'goodly', -.1), ['HE', 'CONFESSES'], 120, ['g', 'c'], 'up')}
    {T(t, wt(5, 'goodly', -.1), wt(5, 'two', -.1), ['A BABYLONISH', 'GARMENT'], 98, ['c', 'g'])}
    {T(t, wt(5, 'two', -.1), wt(5, 'and', -.1), ['200 SHEKELS', 'OF SILVER'], 104, ['g', 'c'])}
    {T(t, wt(5, 'and', -.1), wt(5, 'i', -.1), ['A WEDGE OF GOLD', '50 SHEKELS'], 90, ['g', 'c'])}
    {T(t, wt(5, 'i', -.1), NX(5), ['“I COVETED THEM', 'AND TOOK THEM”'], 72, ['c', 'r'])}
    {T(t, A(6), wt(6, 'there', -.1), ['MESSENGERS', 'RUN TO HIS TENT'], 90, ['g', 'c'], 'up')}
    {T(t, wt(6, 'there', -.1), NX(6), ['BURIED IN', 'THE EARTH'], 112, ['c', 'g'])}
    {T(t, A(7), wt(7, 'why', -.1), ['THE VALLEY', 'OF ACHOR'], 110, ['g', 'c'], 'up')}
    {T(t, wt(7, 'why', -.1), wt(7, 'achor', -.1, 1), ['“WHY HAST THOU', 'TROUBLED US?”'], 78, ['c', 'g'])}
    {T(t, wt(7, 'achor', -.1, 1), wt(7, 'and', -.1), ['ACHOR =', '“TROUBLE”'], 120, ['g', 'r'])}
    {T(t, wt(7, 'and', -.1), NX(7), ['STONED', 'WITH STONES'], 116, ['r', 'c'])}
    {T(t, A(8), wt(8, 'scholars', -.1), ['DID HIS CHILDREN', 'DIE TOO?'], 92, ['g', 'c'], 'up')}
    {T(t, wt(8, 'scholars', -.1), wt(8, 'deuteronomy', -.1), ['SCHOLARS', 'SPLIT'], 130, ['c', 'g'])}
    <Chip s="DEUTERONOMY 24:16" y={1270} a={env(t, wt(8, 'deuteronomy', -.1), wt(8, 'some', -.1), .2, .2)} />
    {T(t, wt(8, 'deuteronomy', -.1), wt(8, 'some', -.1), ['“FATHERS SHALL NOT', 'DIE FOR THE CHILDREN”'], 64, ['g', 'c'])}
    {T(t, wt(8, 'some', -.1), wt(8, 'others', -.1), ['SOME: THE', 'FAMILY KNEW'], 104, ['c', 'r'])}
    {T(t, wt(8, 'others', -.1), NX(8), ['OTHERS: THE TEXT', 'NEVER SAYS'], 84, ['g', 'c'])}
    <Chip s="JOSHUA 8:1" y={1270} a={env(t, A(9), NX(9), .2, .2)} />
    {T(t, A(9), wt(9, 'see', -.1), ['“FEAR NOT”', ''], 130, ['g', 'c'], 'up')}
    {T(t, wt(9, 'see', -.1), NX(9), ['“I HAVE GIVEN', 'THE KING OF AI”'], 88, ['c', 'g'])}
    {T(t, A(10), wt(10, 'garstang', -.1), ['ARCHAEOLOGISTS', 'STILL ARGUE'], 84, ['g', 'c'], 'up')}
    {T(t, wt(10, 'garstang', -.1), wt(10, 'kenyon', -.1), ['GARSTANG:', 'C. 1400 BC'], 116, ['c', 'g'])}
    {T(t, wt(10, 'kenyon', -.1), wt(10, 'and', -.1), ['KENYON:', 'CENTURIES EARLIER'], 92, ['g', 'c'])}
    {T(t, wt(10, 'and', -.1), wt(10, 'most', -.1), ['WHERE', 'WAS AI?'], 124, ['c', 'g'])}
    {T(t, wt(10, 'most', -.1), NX(10), ['ET-TELL OR', 'EL-MAQATIR?'], 104, ['g', 'c'])}
    <Chip s="JOSHUA 22:20" y={1270} a={env(t, A(11), wt(11, 'but', -.1), .2, .2)} />
    {T(t, A(11), wt(11, 'but', -.1), ['“PERISHED NOT', 'ALONE”'], 100, ['g', 'r'], 'up')}
    {T(t, wt(11, 'but', -.1), wt(11, 'for', -.1), ['HOSEA TURNS', 'THE NAME'], 104, ['c', 'g'])}
    {T(t, wt(11, 'for', -.1), NX(11), ['“A DOOR', 'OF HOPE”'], 126, ['g', 'c'])}
    {T(t, A(12), wt(12, 'the', -.1), ['ONE MAN’S SECRET', 'COST A NATION?'], 78, ['g', 'c'], 'up')}
    {T(t, wt(12, 'the', -.1), wt(12, 'yet', -.1), ['THE TEXT', 'SAYS YES'], 126, ['c', 'r'])}
    {T(t, wt(12, 'yet', -.1), NX(12), ['TROUBLE', 'BECOMES HOPE'], 112, ['r', 'g'])}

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
  <Shot t={1} t0={0} t1={2} pic={TACH} from={[.34, .5, 1.15]} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.85) 12%, rgba(4,4,9,.6) 30%, rgba(4,4,9,.1) 52%, rgba(4,4,9,0) 62%, rgba(4,4,9,.55) 88%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 385, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: CR, opacity: .95, textShadow: '0 3px 12px #000' }}>JOSHUA 7</div>
  <div style={{ ...abs(90, 460, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 128, lineHeight: 1.04, whiteSpace: 'nowrap' }}>ONE MAN’S<br />SECRET</div>
  <div style={{ ...abs(90, 790, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 84, lineHeight: 1.15, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>36 DIED</div>
</AbsoluteFill>;
