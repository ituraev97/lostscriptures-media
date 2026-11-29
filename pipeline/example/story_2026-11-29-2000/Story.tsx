import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/fonts';
import { W, H, FPS, CX, SL, SR, G, GL, CR, RED, CIN, CORI, MONO, P, eio, eout, eback, lerp, env, clamp, shake } from './lib';
import { Shot, Clip, PhotoShade, Credit, Pin, Pic, Cam } from './Photo';
import { Logo } from './Wall';
import { CAPS } from './caps';

loadFont({ family: 'Cin', url: staticFile('cinzel-latin-700-normal.woff2'), weight: '700' });
loadFont({ family: 'Cin', url: staticFile('cinzel-latin-400-normal.woff2'), weight: '400' });
loadFont({ family: 'CorI', url: staticFile('cormorant-garamond-latin-600-italic.woff2'), weight: '600', style: 'normal' });
loadFont({ family: 'Inter', url: staticFile('inter-latin-800-normal.woff2'), weight: '800' });

const pd = ' · public domain';
export const DUR = 99.5;
const SANS = 'Inter, sans-serif';
const TIS = 'James Tissot', DOR = 'Gustave Doré', ROB = 'David Roberts';
const T9 = ' (1886–94)' + pd, D6 = ' (1866)' + pd, R2 = ' (1842)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const TEACHMT = mk('teachmt', 1662, 1580, TIS + ', The Lord\'s Prayer' + T9);
const VILL = mk('villages', 2600, 1520, TIS + ', Jesus Passing Through the Villages' + T9);
const SORROW = mk('sorrow', 2600, 1491, TIS + ', The Rich Young Man Who Went Away Sorrowful' + T9);
const RACHEL = mk('rachel', 2034, 2535, DOR + ', Jacob Tending the Flocks of Laban' + D6);
const BABEL = mk('babel', 2015, 2531, DOR + ', The Tower of Babel' + D6);
const NATIV = mk('nativ', 2034, 2518, DOR + ', The Nativity' + D6);
const FLIGHT = mk('flight', 2026, 2518, DOR + ', The Flight into Egypt' + D6);
const SERMON = mk('sermon', 2069, 2554, DOR + ', The Sermon on the Mount' + D6);
const SYNAG = mk('teach', 2049, 2577, DOR + ', Christ in the Synagogue' + D6);
const CROSS = mk('cross', 2075, 2574, DOR + ', Christ Fainting under the Cross' + D6);
const CRUC = mk('crucif', 2022, 2531, DOR + ', The Crucifixion' + D6);
const CLOSE = mk('close', 2005, 2512, DOR + ', The Close of the Crucifixion' + D6);
const NAZAR = mk('nazar', 2442, 1665, ROB + ', General View of Nazareth' + R2);
const FOUNT = mk('fount', 1982, 1402, ROB + ', Fountain of the Virgin, Nazareth' + R2);
const JER1 = mk('jer1', 2492, 1508, ROB + ', Jerusalem from the Road to Bethany' + R2);
const JER2 = mk('jer2', 2368, 1584, ROB + ', Jerusalem from the South' + R2);
const KK = 'The King of Kings (1927)' + pd, FM = 'From the Manger to the Cross (1912)' + pd;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
const SH: S[] = [
  { t0: 0, t1: 2.4, pic: TEACHMT, from: [.4, .3, 1.3], to: [.38, .28, 1.75], y: 720 },
  { t0: 2.25, t1: 4.6, pic: NATIV, from: [.33, .55, 1.3], to: [.33, .5, 1.75], y: 800 },
  { t0: 4.45, t1: 7.1, clip: 'm1.mp4', at: 1.5, vh: 782, credit: KK },
  { t0: 6.95, t1: 9.7, pic: FLIGHT, from: [.45, .45, 1.2], to: [.4, .52, 1.55] },
  { t0: 9.55, t1: 12.2, pic: VILL, from: [.12, .5, 1.3], to: [.65, .5, 1.3] },
  { t0: 12.05, t1: 14.6, clip: 'f1.mp4', at: 3, vh: 724, credit: FM },
  { t0: 14.45, t1: 17.4, pic: SERMON, from: [.5, .4, 1.0], to: [.46, .45, 1.4] },
  { t0: 17.25, t1: 21.5, pic: SYNAG, from: [.5, .45, 1.15], to: [.5, .3, 1.5] },
  { t0: 21.35, t1: 24.5, pic: JER1, from: [.25, .4, 1.5], to: [.55, .4, 1.25] },
  { t0: 24.35, t1: 26.5, pic: JER2, from: [.5, .4, 1.6], to: [.5, .35, 1.2] },
  { t0: 26.33, t1: 29.4, pic: RACHEL, from: [.3, .35, 1.4], to: [.34, .4, 1.15] },
  { t0: 29.25, t1: 32.6, pic: RACHEL, from: [.78, .4, 2.2], to: [.7, .45, 1.8] },
  { t0: 32.45, t1: 35.5, pic: RACHEL, from: [.28, .3, 2.6], to: [.3, .38, 2.0] },
  { t0: 35.35, t1: 39.1, pic: FOUNT, from: [.35, .5, 1.4], to: [.55, .5, 1.25] },
  { t0: 38.95, t1: 42.9, pic: SERMON, from: [.5, .5, 1.1], to: [.55, .42, 1.5] },
  { t0: 42.75, t1: 45.7, pic: TEACHMT, from: [.5, .3, 1.25], to: [.38, .28, 1.8], y: 720 },
  { t0: 45.55, t1: 48.85, clip: 'f3.mp4', at: 6, vh: 720, credit: FM },
  { t0: 48.7, t1: 51.5, pic: CROSS, from: [.5, .45, 1.1], to: [.55, .4, 1.6] },
  { t0: 51.35, t1: 53.5, pic: CROSS, from: [.75, .7, 1.6], to: [.6, .6, 1.9] },
  { t0: 53.35, t1: 56.4, pic: CRUC, from: [.5, .3, 1.2], to: [.5, .38, 1.5] },
  { t0: 56.25, t1: 58.9, pic: CLOSE, from: [.5, .4, 1.15], to: [.42, .45, 1.45] },
  { t0: 58.75, t1: 60.8, clip: 'k4.mp4', at: .5, vh: 818, credit: KK },
  { t0: 60.65, t1: 62.7, clip: 'd1.mp4', at: 7, vh: 720, credit: FM },
  { t0: 62.55, t1: 65.7, pic: BABEL, from: [.5, .4, 1.1], to: [.45, .33, 1.55] },
  { t0: 65.55, t1: 68.5, pic: BABEL, from: [.6, .8, 1.6], to: [.45, .75, 1.3] },
  { t0: 68.35, t1: 70.2, clip: 'c1.mp4', at: 2, vh: 814, credit: KK },
  { t0: 70.05, t1: 72.5, clip: 'k4.mp4', at: 4, vh: 818, credit: KK },
  { t0: 72.35, t1: 75.0, pic: JER1, from: [.3, .4, 1.5], to: [.5, .4, 1.3] },
  { t0: 74.85, t1: 77.55, pic: JER2, from: [.6, .3, 1.5], to: [.5, .3, 1.2] },
  { t0: 77.4, t1: 79.8, pic: NATIV, from: [.35, .45, 1.3], to: [.3, .4, 1.7], y: 800 },
  { t0: 79.65, t1: 82.2, pic: NAZAR, from: [.4, .4, 1.5], to: [.5, .4, 1.25] },
  { t0: 82.05, t1: 85.6, pic: SYNAG, from: [.5, .3, 1.3], to: [.42, .32, 1.75] },
  { t0: 85.45, t1: 88.4, clip: 'm1.mp4', at: 5, vh: 782, credit: KK },
  { t0: 88.25, t1: 90.5, pic: CLOSE, from: [.45, .45, 1.3], to: [.4, .5, 1.6] },
  { t0: 90.35, t1: 93.0, pic: VILL, from: [.8, .5, 1.3], to: [.2, .5, 1.3] },
  { t0: 92.85, t1: 95.5, pic: SORROW, from: [.7, .45, 1.4], to: [.6, .45, 1.25] },
  { t0: 95.35, t1: DUR + .1, pic: NAZAR, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.08] },
];
const CH: [number, string][] = [[0, 'the shock'], [9.59, 'the crowd'], [21.39, 'the idiom'], [48.71, 'the cross'], [60.65, 'the cost'], [77.4, 'the mother']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Luke 14 · Matthew 10</div>
    <div style={{ position: 'absolute', left: SR - 300, top: y - 34, width: 300, textAlign: 'right', fontFamily: MONO, fontSize: 22, color: 'rgba(243,231,207,.45)' }}>{`${ci + 1}/${n}`}</div>
    <div style={{ position: 'absolute', left: SR - 300, top: y - 2 + (1 - ca) * 12, width: 300, textAlign: 'right', fontFamily: CORI, fontWeight: 600, fontSize: 32, color: G, opacity: ca }}>{CH[ci][1]}</div>
    {CH.map(([s], i) => { const en = i < n - 1 ? CH[i + 1][0] : DUR - 1; const p = clamp((t - s) / (en - s));
      return <div key={i} style={{ position: 'absolute', left: SL + i * (sw + gap), top: y + 54, width: sw, height: 5, borderRadius: 3, background: 'rgba(243,231,207,.14)' }}><div style={{ width: `${p * 100}%`, height: '100%', borderRadius: 3, background: i === 3 ? RED : G }} /></div>; })}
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



/* parchment quote card */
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




/* HATE -> LOVE LESS */
const HatePanel: React.FC<{ t: number; t0: number; t1: number }> = ({ t, t0, t1 }) => {
  const a = env(t, t0, t1, .3, .35); if (a <= 0) return null;
  const k1 = eout(P(t, 22.72, 23.2)), k2 = eout(P(t, 23.91, 24.3)), sw = eout(P(t, 25.1, 25.35)), k3 = eout(P(t, 25.24, 25.6));
  return <div style={{ ...abs(SL, 700, SR - SL), textAlign: 'center', opacity: a }}>
    <div style={{ position: 'absolute', left: -120, right: -120, top: -80, bottom: -60, background: 'radial-gradient(ellipse at 50% 50%, rgba(4,4,9,.88) 0%, rgba(4,4,9,.6) 50%, rgba(4,4,9,0) 76%)' }} />
    <div style={{ position: 'relative', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: CR, opacity: k1 * .9 }}>IN THE HEBREW BIBLE</div>
    <div style={{ position: 'relative', fontFamily: CIN, fontWeight: 700, fontSize: 130, lineHeight: 1.15, color: '#ff6a5a', opacity: k2 * (1 - sw * .65), textShadow: '0 0 30px rgba(220,40,30,.6)', textDecoration: sw > .5 ? 'line-through' : 'none', textDecorationThickness: 10 }}>HATE</div>
    <div style={{ position: 'relative', fontFamily: CIN, fontWeight: 700, fontSize: 104, lineHeight: 1.1, ...goldText, opacity: k3, scale: String(lerp(1.5, 1, k3)) }}>= LOVE LESS</div>
  </div>;
};

/* two armies */
const Armies: React.FC<{ t: number; t0: number; t1: number }> = ({ t, t0, t1 }) => {
  const a = env(t, t0, t1, .35, .3); if (a <= 0) return null;
  const k1 = eout(P(t, 70.68, 71.15)), k2 = eout(P(t, 73.14, 73.6));
  const card = (k: number, x: number, rot: number, n: string, who: string, col: string) => <div style={{ position: 'absolute', left: x, top: 660 + (1 - k) * 40, width: 400, opacity: k, rotate: `${rot}deg`, borderRadius: 8, padding: '26px 18px 28px', boxSizing: 'border-box', textAlign: 'center',
    background: 'radial-gradient(ellipse at 45% 40%, #efe0bd 0%, #d9c393 60%, #a98d5c 100%)', boxShadow: '0 24px 70px rgba(0,0,0,.85), inset 0 0 60px rgba(90,60,20,.55)' }}>
    <div style={{ fontFamily: CIN, fontWeight: 700, fontSize: 78, color: col }}>{n}</div>
    <div style={{ fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: '#6b4a22', marginTop: 4 }}>{who}</div>
    <div style={{ fontFamily: CORI, fontWeight: 600, fontSize: 32, color: '#3b2a18' }}>soldiers</div>
  </div>;
  return <div style={{ position: 'absolute', inset: 0, opacity: a }}>
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.5)' }} />
    {card(k1, 70, -2, '10,000', 'THE KING', '#2a4a8a')}
    {card(k2, 500, 2, '20,000', 'THE ENEMY', '#a8321f')}
  </div>;
};

const HITS: [number, number, number][] = [[0.2, 10, 6], [4.49, 16, 5], [9.59, 10, 5], [15.87, 14, 5], [25.24, 14, 5], [31.48, 12, 5], [34.61, 16, 5], [37.71, 14, 5], [46.52, 18, 4], [47.62, 14, 5], [51.06, 18, 4], [57.0, 14, 5], [63.27, 12, 5], [70.68, 12, 5], [77.4, 12, 6], [82.44, 12, 5], [89.37, 16, 5], [95.35, 12, 6]];
const shotAt = (t: number) => { let s: S = SH[0]; for (const x of SH) if (t >= x.t0 + .15) s = x; return s; };

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  const flash = Math.max(env(t, 4.47, 4.85, .03, .3) * .45, env(t, 46.5, 46.9, .03, .35) * .5, env(t, 51.04, 51.4, .03, .35) * .5, env(t, 89.35, 89.75, .03, .35) * .55);
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SH.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    {/* cold for the cross */}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, rgba(20,30,60,0) 30%, rgba(20,30,60,.5) 100%)', opacity: Math.max(env(t, 48.7, 60.8, .5, .5), env(t, 85.4, 90.4, .5, .5)) }} />
    {/* dim for cards/panels */}
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.6)', opacity: Math.max(env(t, 14.5, 21.4, .3, .3), env(t, 21.5, 26.3, .3, .3), env(t, 29.6, 35.3, .3, .3), env(t, 40.6, 45.5, .3, .3), env(t, 70.5, 77.3, .3, .3)) }} />
    <AbsoluteFill style={{ background: '#FFF6E0', opacity: flash * .7 }} />
    <Credit s={t < DUR - 5 ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />

    {/* ---- the shock ---- */}
    <Title t={t} t0={0.25} t1={1.7} y={950} lines={['JESUS ONCE SAID…']} size={70} style={['c']} from="up" />
    <Title t={t} t0={1.75} t1={4.4} y={930} lines={['“HATE YOUR', 'OWN MOTHER”']} size={90} style={['c', 'g']} from="zoom" />
    <Title t={t} t0={4.52} t1={5.7} y={900} lines={['HATE YOUR', 'MOTHER?']} size={104} style={['g', 'r']} from="slam" />
    <Sub s="the same Jesus who said…" y={1050} a={env(t, 5.9, 7.4, .2, .2)} size={52} color={CR} />
    <Title t={t} t0={7.5} t1={9.5} y={900} lines={['“HONOR THY FATHER', 'AND THY MOTHER”']} size={64} style={['c', 'g']} from="up" />
    <Chip s="MATTHEW 19 : 19" y={1100} a={env(t, 8.0, 9.5, .2, .2)} />
    {/* ---- the crowd ---- */}
    <Title t={t} t0={9.6} t1={11.4} y={960} lines={['LUKE 14']} size={120} style={['g']} from="slam" />
    <Title t={t} t0={11.5} t1={13.2} y={920} lines={['GREAT CROWDS', 'FOLLOW HIM']} size={78} style={['c', 'g']} from="up" />
    <Sub s="he turns around…" y={1060} a={env(t, 13.3, 14.4, .2, .2)} size={54} color={GL} />
    <Parch t={t} t0={14.55} t1={21.35} y={600} ref_="LUKE 14 : 26" who="Jesus, to the crowds" lines={['“If any man come to me,', 'and hate not his father,', 'and mother, and wife,', 'and children …', 'he cannot be my disciple.”']} hi={15.87} size={46} />
    {/* ---- the idiom ---- */}
    <Title t={t} t0={21.45} t1={22.7} y={930} lines={['HERE IS', 'THE KEY']} size={96} style={['c', 'g']} from="slam" />
    <HatePanel t={t} t0={22.6} t1={26.3} />
    <Title t={t} t0={26.4} t1={28.9} y={920} lines={['JACOB.', 'TWO WIVES.']} size={92} style={['g', 'c']} from="up" />
    <Chip s="GENESIS 29" y={1150} a={env(t, 27.0, 29.4, .2, .2)} />
    <Parch t={t} t0={29.55} t1={32.5} y={640} ref_="GENESIS 29 : 30" who="Jacob and his wives" lines={['“he loved also Rachel', 'more than Leah”']} hi={31.48} size={52} />
    <Parch t={t} t0={32.6} t1={35.3} y={680} ref_="GENESIS 29 : 31" who="two verses on" lines={['“Leah was hated”']} hi={34.61} size={66} rot={1.2} />
    <Title t={t} t0={35.45} t1={37.6} y={880} lines={['SAME WOMAN.', 'ONE VERSE APART.']} size={72} style={['c', 'g']} from="up" />
    <Stamp s="HATED = LOVED LESS" y={1000} t={t} t0={37.72} t1={39.85} color={RED} size={54} rot={-4} />
    <Parch t={t} t0={40.55} t1={45.5} y={640} ref_="MATTHEW 10 : 37" who="the same teaching, in plain words" lines={['“He that loveth father or mother', 'more than me', 'is not worthy of me”']} hi={43.18} size={46} />
    <Title t={t} t0={45.65} t1={47.45} y={950} lines={['NOT HATRED.']} size={112} style={['r']} from="slam" />
    <Title t={t} t0={47.6} t1={48.65} y={940} lines={['PRIORITY']} size={140} style={['g']} from="slam" />
    {/* ---- the cross ---- */}
    <Sub s="then he adds…" y={1050} a={env(t, 48.8, 50.4, .2, .2)} size={54} color={CR} />
    <Title t={t} t0={50.6} t1={53.2} y={900} lines={['“BEAR HIS', 'CROSS”']} size={112} style={['c', 'g']} from="slam" />
    <Chip s="LUKE 14 : 27" y={1170} a={env(t, 51.0, 53.2, .2, .2)} />
    <Sub s="his listeners knew that picture…" y={1060} a={env(t, 53.4, 55.1, .2, .2)} size={50} color={CR} />
    <Chip s="JOSEPHUS · WAR 2.75" y={475} a={env(t, 55.3, 60.5, .2, .2)} size={26} />
    <Counter t={t} t0={56.9} t1={60.5} n="2,000" y={800} label="JEWISH REBELS CRUCIFIED" />
    {/* ---- the cost ---- */}
    <Title t={t} t0={60.7} t1={62.45} y={920} lines={['TWO SHORT', 'STORIES']} size={92} style={['c', 'g']} from="up" />
    <Title t={t} t0={62.6} t1={64.9} y={920} lines={['BUILD', 'A TOWER']} size={104} style={['c', 'g']} from="slam" />
    <Chip s="LUKE 14 : 28–30" y={1150} a={env(t, 64.7, 67.1, .2, .2)} />
    <Stamp s="NO MONEY LEFT" y={1000} t={t} t0={67.25} t1={68.35} color={RED} size={60} rot={-4} />
    <Title t={t} t0={68.45} t1={70.0} y={900} lines={['THE WHOLE VILLAGE', 'LAUGHS']} size={64} style={['c', 'r']} from="slam" />
    <Armies t={t} t0={70.5} t1={77.3} />
    <Chip s="LUKE 14 : 31–32" y={1150} a={env(t, 71.5, 74.5, .2, .2)} />
    <Title t={t} t0={74.7} t1={77.3} y={920} lines={['HE SITS DOWN', 'AND COUNTS']} size={78} style={['c', 'g']} from="up" />
    {/* ---- the mother ---- */}
    <Title t={t} t0={77.45} t1={79.55} y={920} lines={['DID JESUS HATE', 'HIS OWN MOTHER?']} size={72} style={['c', 'g']} from="zoom" />
    <Sub s="she came looking for him…" y={1050} a={env(t, 79.8, 82.0, .2, .2)} size={52} color={CR} />
    <Chip s="MARK 3 : 31–35" y={1160} a={env(t, 80.2, 82.0, .2, .2)} />
    <Title t={t} t0={82.3} t1={83.35} y={920} lines={['“WHO IS', 'MY MOTHER?”']} size={88} style={['c', 'g']} from="slam" />
    <Sub s="then he pointed at his followers" y={1060} a={env(t, 83.5, 85.3, .2, .2)} size={50} color={GL} />
    <Title t={t} t0={85.45} t1={87.3} y={940} lines={['ON THE CROSS']} size={100} style={['c']} from="up" />
    <Sub s="he looked at his disciple John" y={1060} a={env(t, 87.4, 88.8, .2, .2)} size={48} color={CR} />
    <Title t={t} t0={88.85} t1={90.3} y={900} lines={['“BEHOLD', 'THY MOTHER”']} size={96} style={['g', 'g']} from="slam" />
    <Chip s="JOHN 19 : 26–27" y={1180} a={env(t, 89.0, 90.3, .2, .2)} />
    <Title t={t} t0={90.4} t1={92.85} y={880} lines={['NEVER ASKED', 'ANYONE TO HATE', 'THEIR FAMILY']} size={68} style={['c', 'r', 'c']} from="up" />
    <Title t={t} t0={93.0} t1={95.3} y={900} lines={['COUNT', 'THE COST']} size={110} style={['g', 'g']} from="slam" />
    {/* ---- follow ---- */}
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)', opacity: env(t, 95.3, DUR + 1, .4, .1) }} />
    <div style={{ ...abs(CX - 70, 640), width: 140, height: 140, opacity: env(t, 95.4, DUR + 1, .4, .1), borderRadius: '50%', boxShadow: '0 0 0 3px rgba(212,175,106,.8), 0 0 60px rgba(212,175,106,.4)' }}><Logo size={140} /></div>
    <Sub s="@lostscripturesbooks" y={800} a={env(t, 95.5, DUR + 1, .4, .1)} size={40} color={GL} />
    <Title t={t} t0={95.4} t1={DUR + 1} y={880} lines={['FOLLOW']} size={140} from="slam" />
    <Sub s="for more stories from the Bible" y={1060} a={eout(P(t, 95.95, 96.45))} size={50} />
    <Sub s="that most people never hear" y={1125} a={eout(P(t, 97.0, 97.5))} size={50} color={GL} />

    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(0,0,0,.5) 100%)' }} />
    <Hud t={t} /><Captions t={t} />
    <AbsoluteFill style={{ backgroundColor: '#000', opacity: Math.max(1 - P(t, 0, .2), P(t, DUR - .6, DUR)) }} />
  </AbsoluteFill>;
};

/* TikTok cover: grid crops the centre 3:4 (y ≈ 240–1680) — all text inside y 280–1640 */
export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={TEACHMT} mode="fit" from={[.5, .5, 1.04]} y={1010} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.97) 14%, rgba(4,4,9,.8) 31%, rgba(4,4,9,0) 46%, rgba(4,4,9,0) 62%, rgba(4,4,9,.9) 77%, rgba(4,4,9,.97) 90%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 42, letterSpacing: 6, color: CR, opacity: .9 }}>JESUS SAID</div>
  <div style={{ ...abs(90, 450, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 112, lineHeight: 1.05, whiteSpace: 'nowrap' }}>HATE YOUR<br />MOTHER?</div>
  <div style={{ ...abs(90, 1330, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 58, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>WHAT HE REALLY<br />MEANT</div>
  <div style={{ ...abs(90, 1530, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 40, color: 'rgba(243,231,207,.75)' }}>Luke 14 : 26 · Genesis 29</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
