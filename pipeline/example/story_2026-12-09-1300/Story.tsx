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
const TIS = 'James Tissot, ', DOR = 'Gustave Doré, ';
const T4 = ' (1886–94)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const REPENT = mk('repent', 1264, 1964, TIS + 'Judas Repents and Returns the Price of Blood' + T4);
const HANG = mk('hang', 1171, 2231, TIS + 'Judas Hangs Himself' + T4);
const ACELD = mk('aceld', 1681, 1062, TIS + 'The Valley of Hinnom (Aceldama)' + T4);
const TOMBS = mk('tombs', 1559, 1029, TIS + 'Valley of Hinnom with Its Ancient Tombs' + T4);
const HIDE = mk('hide', 2600, 1883, TIS + 'The Apostles Hiding in the Valley of Hinnom' + T4);
const JUDG = mk('judg', 1161, 2094, TIS + 'The Judgment on the Morning of Good Friday' + T4);
const SUPPER = mk('supper', 2600, 1315, TIS + 'The Lord’s Supper: Judas Dipping His Hand in the Dish' + T4);
const DEPART = mk('depart', 1091, 1669, TIS + 'The Departure of Judas' + T4);
const KISS = mk('kiss', 2095, 2577, DOR + 'The Betrayal (Bible Gallery)' + pd);
const RS = mk('rsouth', 2546, 1484, 'David Roberts, The Holy Land (1842–49), Jerusalem from the South' + pd);
const RO = mk('rolives', 2546, 1484, 'David Roberts, The Holy Land (1842–49), Jerusalem from the Mount of Olives' + pd);
const RN = mk('rnorth', 2546, 1484, 'David Roberts, The Holy Land (1842–49), Jerusalem from the North' + pd);
const KK = 'The King of Kings (1927)' + pd;
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh = 816): D => ({ clip, at, vh, credit: KK });
const c = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to });
L(0, [c(HANG, [.5, .4, 1.05], [.5, .62, 1.25]), c(ACELD, [.3, .5, 1.3], [.7, .5, 1.5]), c(KISS, [.5, .35, 1.1], [.45, .45, 1.45])]);
L(1, [c(RO, [.3, .5, 1.3], [.7, .45, 1.2]), c(JUDG, [.5, .4, 1.1], [.5, .6, 1.3]), cl('k3.mp4', .3, 760), c(REPENT, [.5, .35, 1.05], [.55, .5, 1.3])]);
L(2, [cl('k4.mp4', .2, 788), c(REPENT, [.55, .7, 1.8], [.5, .85, 2.0]), c(DEPART, [.6, .4, 1.1], [.6, .6, 1.3])]);
L(3, [c(JUDG, [.5, .6, 1.5], [.55, .35, 1.7]), c(ACELD, [.3, .5, 1.1], [.7, .55, 1.3]), c(TOMBS, [.3, .5, 1.1], [.7, .5, 1.4]), c(RS, [.4, .5, 1.3], [.65, .45, 1.4])]);
L(4, [c(HIDE, [.3, .5, 1.1], [.7, .5, 1.3]), c(ACELD, [.7, .5, 1.5], [.3, .5, 1.2]), c(HANG, [.5, .8, 1.6], [.5, .9, 1.9]), c(TOMBS, [.7, .5, 1.5], [.3, .5, 1.3])]);
L(5, [c(JUDG, [.5, .45, 1.2], [.5, .55, 1.4]), c(HIDE, [.4, .5, 1.6], [.7, .5, 1.4]), c(HANG, [.5, .3, 1.1], [.5, .5, 1.3])]);
L(6, [c(RN, [.3, .5, 1.3], [.7, .5, 1.2]), c(ACELD, [.5, .5, 1.0], [.5, .5, 1.5]), c(RS, [.7, .5, 1.3], [.3, .5, 1.5])]);
L(7, [c(SUPPER, [.7, .5, 1.3], [.4, .5, 1.5]), cl('k3.mp4', 4.6, 760), c(HANG, [.5, .5, 1.05], [.5, .35, 1.3])]);
L(8, [c(RO, [.6, .5, 1.3], [.3, .5, 1.2]), c(DEPART, [.5, .6, 1.1], [.5, .4, 1.3]), c(TOMBS, [.5, .5, 1.0], [.5, .5, 1.5])]);
L(9, [c(KISS, [.5, .5, 1.1], [.45, .35, 1.5]), c(REPENT, [.55, .8, 1.7], [.45, .6, 1.4]), c(RS, [.3, .5, 1.4], [.7, .5, 1.3])]);
L(10, [c(REPENT, [.5, .4, 1.1], [.5, .55, 1.25]), c(ACELD, [.5, .5, 1.5], [.4, .5, 1.1]), c(TOMBS, [.3, .5, 1.3], [.7, .5, 1.1]), c(RO, [.4, .5, 1.5], [.6, .5, 1.2])]);
L(11, [c(RS, [.3, .5, 1.1], [.7, .5, 1.4]), c(TOMBS, [.5, .5, 1.1], [.55, .5, 1.5])]);
L(12, [c(ACELD, [.5, .5, 1.0], [.5, .5, 1.25])]);

const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const CH: [number, string][] = [[0, 'two deaths'], [A(1), 'Matthew'], [A(4), 'Acts'], [A(7), 'the puzzle'], [A(9), 'the prophet'], [A(11), 'the field']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Matthew 27 · the death of Judas</div>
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

const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'one'), 12, 6], [wt(0, 'other'), 14, 6], [wt(0, 'both'), 14, 6], [A(2), 12, 6], [wt(2, 'hangs'), 14, 6], [wt(3, 'blood'), 10, 5], [A(4), 10, 5], [wt(4, 'burst'), 18, 6], [wt(5, 'wait'), 14, 6], [wt(6, 'akeldama'), 14, 6], [wt(8, 'papias'), 10, 5], [wt(9, 'puzzle'), 12, 6], [wt(9, 'zechariah'), 12, 6], [wt(10, 'blends'), 10, 5], [A(LAST), 8, 5]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(LAST);
const TT = (a: number, b: number, lines: string[], size: number, style: ('g' | 'c' | 'r')[], from: 'up' | 'zoom' | 'slam' = 'slam', y = 900) => ({ a, b, lines, size, style, from, y });

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  const flash = env(t, wt(0, 'other'), wt(0, 'other') + .4, .03, .3) * .3;
  const TL = [
    TT(.25, wt(0, 'one', -.1), ['TWO STORIES', 'OF HOW HE DIED'], 80, ['c', 'r']),
    TT(wt(0, 'one', -.1), wt(0, 'other', -.1), ['HE HANGED', 'HIMSELF'], 108, ['c', 'g']),
    TT(wt(0, 'other', -.1), wt(0, 'both', -.1), ['HIS BODY', 'BURST OPEN'], 108, ['c', 'r']),
    TT(wt(0, 'both', -.1), NX(0), ['BOTH ARE IN', 'THE BIBLE'], 98, ['g', 'c']),
    TT(A(1), wt(1, 'after', -.1), ['MATTHEW', 'CHAPTER 27'], 112, ['c', 'g'], 'up'),
    TT(wt(1, 'after', -.1), wt(1, 'he', -.1), ['JUDAS IS SEIZED', 'WITH REMORSE'], 76, ['c', 'g']),
    TT(wt(1, 'he', -.1), wt(1, 'i', -.1), ['30 PIECES', 'OF SILVER'], 108, ['g', 'c']),
    TT(wt(1, 'i', -.1), NX(1), ['“I HAVE BETRAYED', 'THE INNOCENT BLOOD”'], 60, ['c', 'r']),
    TT(A(2), wt(2, 'what', -.1), ['THEIR ANSWER', 'IS COLD'], 100, ['c', 'g'], 'up'),
    TT(wt(2, 'what', -.1), wt(2, 'judas', -.1), ['“SEE THOU', 'TO THAT”'], 112, ['g', 'r']),
    TT(wt(2, 'judas', -.1), NX(2), ['SILVER FLUNG', 'INTO THE TEMPLE'], 80, ['c', 'g']),
    TT(A(3), wt(3, 'blood', -.1), ['THE PRIESTS', 'HAVE A PROBLEM'], 82, ['c', 'g'], 'up'),
    TT(wt(3, 'blood', -.1), wt(3, 'so', -.1), ['BLOOD MONEY', 'CANNOT GO IN THE TREASURY'], 56, ['r', 'c']),
    TT(wt(3, 'so', -.1), wt(3, 'it', -.1), ['A POTTER’S FIELD', 'FOR STRANGERS’ GRAVES'], 62, ['g', 'c']),
    TT(wt(3, 'it', -.1), NX(3), ['THE FIELD', 'OF BLOOD'], 112, ['c', 'r']),
    TT(A(4), wt(4, 'peter', -.1), ['NOW', 'ACTS 1'], 120, ['c', 'g'], 'up'),
    TT(wt(4, 'peter', -.1), wt(4, 'and', -.1), ['“THIS MAN PURCHASED', 'A FIELD”'], 62, ['g', 'c']),
    TT(wt(4, 'and', -.1), NX(4), ['“HE BURST', 'ASUNDER”'], 112, ['c', 'r']),
    TT(A(5), wt(5, 'in', -.1), ['WAIT.', ''], 140, ['r', 'c']),
    TT(wt(5, 'in', -.1), wt(5, 'in', -.1, 1), ['MATTHEW:', 'PRIESTS BUY IT'], 88, ['c', 'g']),
    TT(wt(5, 'in', -.1, 1), wt(5, 'in', -.1, 2), ['ACTS:', 'JUDAS BUYS IT'], 88, ['c', 'r']),
    TT(wt(5, 'in', -.1, 2), wt(5, 'in', -.1, 3), ['MATTHEW:', 'HE HANGS'], 100, ['c', 'g']),
    TT(wt(5, 'in', -.1, 3), NX(5), ['ACTS:', 'HE FALLS'], 100, ['c', 'r']),
    TT(A(6), wt(6, 'in', -.1, 1), ['EVERYONE IN', 'JERUSALEM KNEW'], 78, ['c', 'g'], 'up'),
    TT(wt(6, 'in', -.1, 1), wt(6, 'akeldama', -.1), ['IN THEIR OWN', 'LANGUAGE'], 84, ['c', 'g']),
    TT(wt(6, 'akeldama', -.1), NX(6), ['AKELDAMA', 'FIELD OF BLOOD'], 88, ['g', 'r']),
    TT(A(7), wt(7, 'silver', -.1), ['READERS HAVE', 'TRIED TO JOIN THEM'], 68, ['c', 'g'], 'up'),
    TT(wt(7, 'silver', -.1), wt(7, 'and', -.1, 0), ['HIS MONEY,', 'HIS FIELD'], 96, ['g', 'c']),
    TT(wt(7, 'and', -.1, 0), NX(7), ['A BODY LEFT', 'HANGING COULD FALL'], 66, ['c', 'r']),
    TT(A(8), wt(8, 'papias', -.1), ['EARLY CHRISTIANS', 'TOLD IT DIFFERENTLY'], 62, ['c', 'g'], 'up'),
    TT(wt(8, 'papias', -.1), wt(8, 'swelled', -.1), ['PAPIAS'], 116, ['g']),
    TT(wt(8, 'swelled', -.1), wt(8, 'and', -.1, 0), ['SWOLLEN', 'SO BADLY'], 100, ['c', 'r']),
    TT(wt(8, 'and', -.1, 0), NX(8), ['DIED IN', 'HIS OWN FIELD'], 96, ['c', 'g']),
    TT(A(9), wt(9, 'he', -.1), ['ANOTHER', 'PUZZLE'], 116, ['c', 'g'], 'up'),
    TT(wt(9, 'he', -.1), wt(9, 'but', -.1), ['“THE PROPHET', 'JEREMIAH”'], 78, ['c', 'g']),
    TT(wt(9, 'but', -.1), NX(9), ['BUT IT SOUNDS', 'LIKE ZECHARIAH'], 76, ['c', 'r']),
    TT(wt(10, 'jeremiah', -.1), wt(10, 'many', -.1), ['JEREMIAH: THE', 'POTTER’S JAR, A FIELD'], 64, ['c', 'g']),
    TT(wt(10, 'many', -.1), NX(10), ['MATTHEW', 'BLENDS THEM'], 104, ['c', 'g']),
    TT(A(11), wt(11, 'in', -.1), ['TRADITION:', 'HINNOM VALLEY'], 94, ['c', 'g'], 'up'),
    TT(wt(11, 'in', -.1), NX(11), ['VISITORS STILL', 'WALK THERE'], 90, ['c', 'g']),
  ].filter(x => x.lines.length);
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SHs.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    <AbsoluteFill style={{ background: '#FFF6E0', opacity: flash * .7 }} />
    <Credit s={t < F ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />
    {TL.map((x, i) => <Title key={i} t={t} t0={x.a} t1={x.b} y={x.y} lines={x.lines.filter(Boolean)} size={x.size} style={x.style} from={x.from} />)}
    <Chip s="MATTHEW 27:3–10" y={1270} a={env(t, A(1), NX(3), .2, .2)} />
    <Chip s="ACTS 1:18–19" y={1270} a={env(t, A(4), NX(6), .2, .2)} />
    <Chip s="MATTHEW 27:9" y={1270} a={env(t, A(9), wt(10, 'zechariah'), .2, .2)} />
    <Chip s="EARLY CHRISTIAN WRITER" y={1270} a={env(t, A(8), NX(8), .2, .2)} />
    <Parch t={t} t0={wt(10, 'zechariah', -.1)} t1={wt(10, 'jeremiah', -.1)} y={640} ref_="ZECHARIAH 11:13" who="the prophet’s own words" lines={['“I took the thirty pieces', 'of silver, and cast them', 'to the potter.”']} hi={wt(10, 'potter')} size={46} />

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
  <Shot t={1} t0={0} t1={2} pic={KISS} from={[.5, .45, 1.0]} mode="fit" y={1000} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.92) 13%, rgba(4,4,9,.75) 33%, rgba(4,4,9,0) 42%, rgba(4,4,9,0) 76%, rgba(4,4,9,.9) 86%, rgba(4,4,9,.97) 94%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 38, letterSpacing: 6, color: CR, opacity: .9 }}>MATTHEW 27 · ACTS 1</div>
  <div style={{ ...abs(90, 480, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 118, lineHeight: 1.04, whiteSpace: 'nowrap' }}>ONE JUDAS<br />TWO DEATHS</div>
  <div style={{ ...abs(60, 1560, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 38, lineHeight: 1.15, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>BOTH STORIES ARE IN THE BIBLE.</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
