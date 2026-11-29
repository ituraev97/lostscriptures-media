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
export const DUR = 107.6;
const SANS = 'Inter, sans-serif';
const GRK = '"DejaVu Serif", serif';
const TIS = 'James Tissot', DOR = 'Gustave Doré', ROB = 'David Roberts';
const T9 = ' (1886–94)' + pd, R2 = ' (1842)' + pd;
const FOAL: Pic = { src: 'foal.jpg', w: 2600, h: 1844, bg: 'foal_bg.jpg', credit: TIS + ', The Foal of Bethphage' + T9 };
const PROC: Pic = { src: 'proc.jpg', w: 1698, h: 2600, bg: 'proc_bg.jpg', credit: TIS + ', The Procession on the Mount of Olives' + T9 };
const WEPT: Pic = { src: 'wept.jpg', w: 1306, h: 1945, bg: 'wept_bg.jpg', credit: TIS + ', Jesus Wept' + T9 };
const STREET: Pic = { src: 'street.jpg', w: 1507, h: 2053, bg: 'street_bg.jpg', credit: TIS + ', The Procession in the Streets of Jerusalem' + T9 };
const ADMIRE: Pic = { src: 'admire.jpg', w: 2600, h: 1867, bg: 'admire_bg.jpg', credit: TIS + ', The Disciples Admire the Buildings of the Temple' + T9 };
const PROPH: Pic = { src: 'proph.jpg', w: 2600, h: 1671, bg: 'proph_bg.jpg', credit: TIS + ', The Prophecy of the Destruction of the Temple' + T9 };
const DENTRY: Pic = { src: 'dentry.jpg', w: 2070, h: 2571, bg: 'dentry_bg.jpg', credit: DOR + ', The Entry into Jerusalem (1866)' + pd };
const RJER: Pic = { src: 'rjer.jpg', w: 2357, h: 1582, bg: 'rjer_bg.jpg', credit: ROB + ', Jerusalem from the Road Leading to Bethany' + R2 };
const RTEMPLE: Pic = { src: 'rtemple.jpg', w: 2484, h: 1469, bg: 'rtemple_bg.jpg', credit: ROB + ', The Ancient Site of the Temple' + R2 };
const RSOUTH: Pic = { src: 'rsouth.jpg', w: 2600, h: 1463, bg: 'rsouth_bg.jpg', credit: ROB + ', Jerusalem from the South' + R2 };
const RNORTH: Pic = { src: 'rnorth.jpg', w: 2600, h: 1467, bg: 'rnorth_bg.jpg', credit: ROB + ', Jerusalem from the North' + R2 };
const KK = 'The King of Kings (1927)' + pd, FM = 'From the Manger to the Cross (1912)' + pd;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string };
const SH: S[] = [
  { t0: 0, t1: 2.3, clip: 'f2.mp4', at: 6, vh: 724, credit: FM },
  { t0: 2.15, t1: 4.5, pic: WEPT, mode: 'fit', from: [.48, .16, 1.3], to: [.47, .12, 1.7] },
  { t0: 4.35, t1: 5.9, pic: DENTRY, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.08] },
  { t0: 5.75, t1: 8.3, pic: FOAL, from: [.2, .5, 1.1], to: [.4, .5, 1.25] },
  { t0: 8.15, t1: 10.9, clip: 'f1.mp4', at: 4, vh: 724, credit: FM },
  { t0: 10.75, t1: 13.4, pic: PROC, from: [.5, .5, 1.05], to: [.52, .45, 1.45] },
  { t0: 13.25, t1: 16.4, pic: DENTRY, from: [.8, .55, 1.5], to: [.7, .55, 1.7] },
  { t0: 16.25, t1: 18.75, pic: DENTRY, from: [.35, .85, 1.6], to: [.4, .8, 1.35] },
  { t0: 18.6, t1: 20.75, pic: PROC, from: [.5, .88, 1.6], to: [.5, .85, 1.9] },
  { t0: 20.6, t1: 23.3, pic: RJER, from: [.45, .2, 1.9], to: [.4, .25, 1.2] },
  { t0: 23.15, t1: 25.35, clip: 'k1.mp4', at: 1, vh: 814, credit: KK },
  { t0: 25.2, t1: 28.2, pic: WEPT, mode: 'fit', from: [.48, .3, 1.1], to: [.48, .25, 1.3] },
  { t0: 28.05, t1: 30.35, clip: 'f3.mp4', at: 2, vh: 720, credit: FM },
  { t0: 30.2, t1: 33.35, pic: DENTRY, from: [.44, .38, 1.5], to: [.44, .36, 2.0] },
  { t0: 33.2, t1: 36.1, pic: PROPH, from: [.35, .55, 1.2], to: [.45, .5, 1.35] },
  { t0: 35.95, t1: 38.85, clip: 'f3.mp4', at: 10, vh: 720, credit: FM },
  { t0: 38.7, t1: 41.95, pic: RTEMPLE, from: [.62, .3, 1.15], to: [.6, .35, 1.5] },
  { t0: 41.8, t1: 44.25, clip: 'k4.mp4', at: 3.5, vh: 818, credit: KK },
  { t0: 44.1, t1: 46.35, pic: RSOUTH, from: [.4, .3, 2.0], to: [.45, .3, 1.3] },
  { t0: 46.2, t1: 48.35, pic: RNORTH, from: [.3, .45, 1.3], to: [.4, .45, 1.45] },
  { t0: 48.2, t1: 53.5, pic: RSOUTH, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.1] },
  { t0: 53.35, t1: 56.0, clip: 'k3.mp4', at: 0, vh: 814, credit: KK },
  { t0: 55.85, t1: 58.6, pic: ADMIRE, from: [.6, .25, 1.5], to: [.6, .3, 1.8] },
  { t0: 58.45, t1: 61.9, pic: RTEMPLE, from: [.3, .75, 1.8], to: [.4, .7, 1.4] },
  { t0: 61.75, t1: 65.1, pic: RJER, from: [.3, .3, 1.4], to: [.5, .3, 1.4] },
  { t0: 64.95, t1: 68.85, pic: RSOUTH, from: [.6, .3, 1.6], to: [.5, .3, 1.3] },
  { t0: 68.7, t1: 72.6, pic: WEPT, mode: 'fit', from: [.5, .4, 1.05], to: [.48, .25, 1.3] },
  { t0: 72.45, t1: 75.15, clip: 'k1.mp4', at: 11, vh: 814, credit: KK },
  { t0: 75.0, t1: 78.4, pic: ADMIRE, from: [.3, .45, 1.2], to: [.5, .5, 1.35] },
  { t0: 78.25, t1: 82.15, pic: STREET, from: [.5, .5, 1.05], to: [.5, .42, 1.35] },
  { t0: 82.0, t1: 84.95, clip: 'k2.mp4', at: .5, vh: 814, credit: KK },
  { t0: 84.8, t1: 88.25, pic: RNORTH, from: [.6, .4, 1.3], to: [.45, .4, 1.3] },
  { t0: 88.1, t1: 90.7, clip: 'k4.mp4', at: 6.5, vh: 818, credit: KK },
  { t0: 90.55, t1: 94.0, clip: 'f3.mp4', at: 15, vh: 720, credit: FM },
  { t0: 93.85, t1: 97.45, pic: PROPH, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.12] },
  { t0: 97.3, t1: 100.45, pic: RJER, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.1] },
  { t0: 100.3, t1: 103.35, pic: WEPT, mode: 'fit', from: [.48, .16, 1.3], to: [.47, .12, 1.8] },
  { t0: 103.2, t1: DUR + .1, pic: RJER, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.08] },
];
const CH: [number, string][] = [[0, 'the parade'], [13.5, 'the stones'], [20.9, 'the tears'], [33.3, 'the prophecy'], [42.0, 'AD 70'], [72.7, 'the other Jesus'], [90.8, 'the visitation']];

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
const Counter: React.FC<{ t: number; t0: number; t1: number; n: number; y: number; label: string }> = ({ t, t0, t1, n, y, label }) => {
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Jerusalem · Luke 19</div>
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



/* the Greek word */
const WordPanel: React.FC<{ t: number; t0: number; t1: number }> = ({ t, t0, t1 }) => {
  const a = env(t, t0, t1, .3, .3); if (a <= 0) return null;
  const r = eout(P(t, t0, t0 + .45)), k2 = eout(P(t, 29.2, 29.6));
  return <div style={{ ...abs(SL, 760 + (1 - r) * 30, SR - SL), textAlign: 'center', opacity: a }}>
    <div style={{ position: 'absolute', left: -120, right: -120, top: -90, bottom: -90, background: 'radial-gradient(ellipse at 50% 50%, rgba(4,4,9,.85) 0%, rgba(4,4,9,.55) 50%, rgba(4,4,9,0) 75%)' }} />
    <div style={{ position: 'relative', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: CR, opacity: .85 }}>LUKE 19 : 41 · GREEK</div>
    <div style={{ position: 'relative', fontFamily: GRK, fontWeight: 700, fontSize: 120, ...goldText, lineHeight: 1.2 }}>ἔκλαυσεν</div>
    <div style={{ position: 'relative', fontFamily: CORI, fontWeight: 600, fontSize: 44, color: CR }}>eklausen</div>
    <div style={{ position: 'relative', marginTop: 18, fontFamily: CIN, fontWeight: 700, fontSize: 46, letterSpacing: 3, color: '#ff6a5a', opacity: k2, textShadow: '0 0 24px rgba(220,40,30,.6)' }}>TO WEEP OUT LOUD</div>
  </div>;
};

/* Titus' wall around the city (War 5.508–509) */
const Siege: React.FC<{ t: number; t0: number; t1: number }> = ({ t, t0, t1 }) => {
  const a = env(t, t0, t1, .35, .3); if (a <= 0) return null;
  const cx = CX, cy = 900, R = 300, draw = eout(P(t, 49.44, 51.2)), mi = eout(P(t, 51.31, 51.7)), dy = eout(P(t, 52.67, 53.0));
  const L = 2 * Math.PI * R;
  return <div style={{ position: 'absolute', inset: 0, opacity: a }}>
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.55)' }} />
    <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
      <defs><filter id="gw"><feGaussianBlur stdDeviation="7" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
      <circle cx={cx} cy={cy} r={R - 70} fill="rgba(243,212,140,.08)" stroke="rgba(243,231,207,.35)" strokeWidth={2} strokeDasharray="8 10" />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={RED} strokeWidth={14} strokeDasharray={`${L * draw} ${L}`} transform={`rotate(-90 ${cx} ${cy})`} style={{ filter: 'url(#gw)' }} />
      {Array.from({ length: 13 }).map((_, i) => { const an = -Math.PI / 2 + i / 13 * 2 * Math.PI; const k = clamp((draw - i / 13) * 8);
        return <rect key={i} x={cx + R * Math.cos(an) - 13} y={cy + R * Math.sin(an) - 13} width={26} height={26} fill={GL} opacity={k} stroke="#000" strokeWidth={2} />; })}
    </svg>
    <div style={{ position: 'absolute', left: CX - 200, top: cy - 30, width: 400, textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 44, letterSpacing: 4, color: CR }}>JERUSALEM</div>
    <div style={{ position: 'absolute', left: CX - 300, top: cy + R + 40, width: 600, textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 50, ...goldText, opacity: mi }}>≈ 5 MILES</div>
    <div style={{ position: 'absolute', left: CX - 300, top: cy + R + 104, width: 600, textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 60, color: '#ff6a5a', opacity: dy, scale: String(lerp(1.6, 1, dy)), textShadow: '0 0 24px rgba(220,40,30,.6)' }}>IN 3 DAYS</div>
  </div>;
};

/* two parchment cards side by side */
const Twin: React.FC<{ t: number; t0: number; t1: number }> = ({ t, t0, t1 }) => {
  const a = env(t, t0, t1, .35, .3); if (a <= 0) return null;
  const k1 = eout(P(t, 69.0, 69.5)), k2 = eout(P(t, 70.4, 70.9));
  const card = (k: number, x: number, rot: number, ref_: string, who: string, l1: string, l2: string) => <div style={{ position: 'absolute', left: x, top: 640 + (1 - k) * 40, width: 400, opacity: k, rotate: `${rot}deg`, borderRadius: 8, padding: '24px 22px 26px', boxSizing: 'border-box', textAlign: 'center',
    background: 'radial-gradient(ellipse at 45% 40%, #efe0bd 0%, #d9c393 60%, #a98d5c 100%)', boxShadow: '0 24px 70px rgba(0,0,0,.85), inset 0 0 60px rgba(90,60,20,.55)' }}>
    <div style={{ fontFamily: CIN, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: '#6b4a22' }}>{ref_}</div>
    <div style={{ fontFamily: CORI, fontWeight: 600, fontSize: 26, color: '#6b4a22', marginBottom: 12 }}>{who}</div>
    <div style={{ fontFamily: CORI, fontWeight: 600, fontSize: 40, lineHeight: 1.2, color: '#3b2a18' }}>{l1}</div>
    <div style={{ fontFamily: CORI, fontWeight: 600, fontSize: 40, lineHeight: 1.2, color: '#3b2a18' }}><span style={{ background: 'rgba(243,212,140,.85)', borderRadius: 6, padding: '0 6px' }}>{l2}</span></div>
  </div>;
  return <div style={{ position: 'absolute', inset: 0, opacity: a }}>
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.55)' }} />
    {card(k1, 70, -2, 'LUKE 19 : 44', 'Jesus, c. AD 30', '“shall lay thee', 'even with the ground”')}
    {card(k2, 500, 2, 'WAR 7.3', 'Josephus, AD 70', '“so thoroughly laid', 'even with the ground”')}
    <div style={{ position: 'absolute', left: CX - 200, top: 1080, width: 400, textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 46, letterSpacing: 3, ...goldText, opacity: eout(P(t, 71.2, 71.6)) }}>40 YEARS APART</div>
  </div>;
};

const HITS: [number, number, number][] = [[0.2, 10, 6], [3.23, 16, 5], [10.87, 12, 6], [18.77, 16, 5], [22.28, 12, 6], [25.51, 18, 4], [40.27, 18, 4], [42.24, 12, 6], [44.29, 14, 5], [52.67, 14, 5], [57.57, 18, 4], [60.29, 12, 6], [68.93, 14, 5], [78.87, 14, 5], [82.25, 16, 5], [89.95, 20, 4], [91.52, 12, 6], [102.16, 14, 5]];
const shotAt = (t: number) => { let s: S = SH[0]; for (const x of SH) if (t >= x.t0 + .15) s = x; return s; };

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  const flash = Math.max(env(t, 3.2, 3.6, .03, .3) * .45, env(t, 25.48, 25.9, .03, .4) * .5, env(t, 40.24, 40.6, .03, .35) * .55, env(t, 57.54, 58.0, .03, .4) * .6, env(t, 89.92, 90.3, .03, .35) * .7);
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SH.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} />)}
    </div>
    <PhotoShade />
    {/* warm reveal of the city */}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(255,200,110,.3) 0%, rgba(160,90,20,.1) 55%, rgba(0,0,0,0) 100%)', opacity: env(t, 20.6, 25.3, .5, .4) }} />
    {/* cold for the tears */}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, rgba(20,30,60,0) 30%, rgba(20,30,60,.5) 100%)', opacity: Math.max(env(t, 25.3, 33.3, .4, .5), env(t, 90.6, 97.4, .5, .5)) }} />
    {/* fire for AD 70 */}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 75%, rgba(255,120,30,.55) 0%, rgba(160,40,10,.3) 45%, rgba(0,0,0,0) 85%)', opacity: env(t, 56.6, 61.8, .5, .6) * (0.85 + 0.15 * Math.sin(t * 23) * Math.sin(t * 7)), mixBlendMode: 'screen' }} />
    {/* dim for panels */}
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.62)', opacity: Math.max(env(t, 33.3, 41.9, .3, .3), env(t, 61.9, 68.85, .3, .3)) }} />
    <AbsoluteFill style={{ background: '#FFF6E0', opacity: flash * .7 }} />
    <Credit s={t < DUR - 5 ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />

    {/* ---- the parade ---- */}
    <Title t={t} t0={0.26} t1={2.25} y={960} lines={['THOUSANDS CHEERED', 'HIM AS KING']} size={70} style={['c', 'g']} from="up" />
    <Title t={t} t0={2.4} t1={3.2} y={980} lines={['AND JESUS…']} size={96} style={['c']} from="up" />
    <Stamp s="BURST INTO TEARS" y={1000} t={t} t0={3.23} t1={4.45} color={RED} size={66} rot={-4} />
    <Chip s="LUKE 19 : 37–44" y={1080} a={env(t, 4.6, 5.85, .2, .2)} />
    <Title t={t} t0={6.5} t1={8.3} y={940} lines={['DOWN THE', 'MOUNT OF OLIVES']} size={74} style={['c', 'g']} from="up" />
    <Sub s="garments on the road…" y={1060} a={env(t, 8.4, 10.7, .2, .2)} size={52} color={CR} />
    <Title t={t} t0={10.87} t1={13.35} y={900} lines={['“BLESSED BE', 'THE KING”']} size={100} style={['c', 'g']} from="slam" />
    <Chip s="LUKE 19 : 38" y={1150} a={env(t, 11.3, 13.3, .2, .2)} />
    {/* ---- the stones ---- */}
    <Title t={t} t0={13.55} t1={14.95} y={980} lines={['THE PHARISEES']} size={90} style={['c']} from="slam" />
    <Title t={t} t0={15.1} t1={16.3} y={940} lines={['“REBUKE', 'THY DISCIPLES”']} size={86} style={['c', 'r']} from="up" />
    <Sub s="he answers…" y={1060} a={env(t, 16.45, 17.2, .2, .15)} size={52} color={CR} />
    <Title t={t} t0={18.77} t1={20.7} y={900} lines={['“THE STONES', 'WOULD CRY OUT”']} size={76} style={['g', 'g']} from="slam" />
    <Chip s="LUKE 19 : 40" y={1175} a={env(t, 19.1, 20.7, .2, .2)} />
    {/* ---- the tears ---- */}
    <Sub s="then the road turns…" y={1060} a={env(t, 20.95, 22.2, .2, .2)} size={52} color={CR} />
    <Title t={t} t0={22.28} t1={23.4} y={960} lines={['JERUSALEM']} size={120} style={['g']} from="slam" />
    <Title t={t} t0={23.48} t1={25.25} y={940} lines={['THE TEMPLE', 'WHITE AND GOLD']} size={82} style={['c', 'g']} from="up" />
    <Title t={t} t0={25.51} t1={26.6} y={940} lines={['HE WEPT']} size={150} style={['g']} from="slam" />
    <Sub s="“he beheld the city, and wept over it”" y={1120} a={env(t, 25.7, 26.6, .2, .2)} size={44} color={CR} />
    <Title t={t} t0={26.7} t1={27.95} y={980} lines={['NOT QUIET TEARS']} size={76} style={['c']} from="up" />
    <WordPanel t={t} t0={28.06} t1={30.3} />
    <Title t={t} t0={30.37} t1={31.95} y={920} lines={['WHY CRY AT', 'YOUR OWN PARADE?']} size={76} style={['c', 'g']} from="slam" />
    <Sub s="he tells them why" y={1060} a={env(t, 32.13, 33.2, .2, .2)} size={52} color={GL} />
    {/* ---- the prophecy ---- */}
    <Parch t={t} t0={33.3} t1={38.8} y={620} ref_="LUKE 19 : 43" who="Jesus, on the Mount of Olives" lines={['“the days shall come upon thee,', 'that thine enemies', 'shall cast a trench about thee,', 'and keep thee in', 'on every side”']} hi={36.1} size={46} />
    <Title t={t} t0={38.9} t1={40.2} y={900} lines={['“NOT ONE STONE', 'UPON ANOTHER”']} size={84} style={['c', 'c']} from="up" />
    <Stamp s="NOT ONE STONE" y={1000} t={t} t0={40.27} t1={41.9} color={RED} size={84} rot={-4} />
    <Chip s="LUKE 19 : 44" y={1150} a={env(t, 40.5, 41.9, .2, .2)} />
    {/* ---- AD 70 ---- */}
    <Counter t={t} t0={42.24} t1={44.2} n={40} y={860} label="YEARS LATER" />
    <Title t={t} t0={44.29} t1={46.3} y={920} lines={['TITUS', 'SURROUNDS JERUSALEM']} size={66} style={['g', 'c']} from="slam" />
    <Title t={t} t0={46.4} t1={48.3} y={920} lines={['JOSEPHUS', 'WAS THERE']} size={96} style={['g', 'c']} from="up" />
    <Chip s="THE JEWISH WAR" y={1180} a={env(t, 46.8, 48.3, .2, .2)} />
    <Title t={t} t0={48.3} t1={49.4} y={475} lines={['A WALL AROUND THE CITY']} size={56} style={['c']} from="up" />
    <Siege t={t} t0={49.3} t1={53.45} />
    <Chip s="WAR 5.508–509" y={475} a={env(t, 49.5, 53.4, .2, .2)} />
    <Title t={t} t0={53.55} t1={54.7} y={960} lines={['NO WAY OUT']} size={110} style={['c']} from="slam" />
    <Stamp s="FAMINE" y={1000} t={t} t0={54.76} t1={55.95} color={RED} size={96} rot={-4} />
    <Title t={t} t0={56.7} t1={57.5} y={960} lines={['AD 70']} size={150} style={['g']} from="slam" />
    <Title t={t} t0={57.57} t1={58.55} y={940} lines={['THE TEMPLE', 'BURNED']} size={110} style={['c', 'r']} from="slam" />
    <Title t={t} t0={58.8} t1={61.8} y={920} lines={['DUG UP', 'TO ITS FOUNDATIONS']} size={76} style={['g', 'c']} from="up" />
    <Parch t={t} t0={61.95} t1={68.8} y={620} ref_="THE JEWISH WAR 7.3" who="Josephus, eyewitness" lines={['“it was so thoroughly', 'laid even with the ground', '… that there was left nothing', 'to make those that came thither', 'believe it had ever', 'been inhabited.”']} hi={63.9} size={46} />
    <Twin t={t} t0={68.8} t1={72.55} />
    {/* ---- the other Jesus ---- */}
    <Sub s="one more detail…" y={1060} a={env(t, 72.7, 75.0, .2, .2)} size={54} color={CR} />
    <Title t={t} t0={75.16} t1={76.6} y={940} lines={['4 YEARS', 'BEFORE THE WAR']} size={86} style={['g', 'c']} from="up" />
    <Chip s="FEAST OF TABERNACLES" y={1170} a={env(t, 76.7, 78.6, .2, .2)} />
    <Title t={t} t0={78.0} t1={78.8} y={980} lines={['ANOTHER MAN…']} size={84} style={['c']} from="up" />
    <Title t={t} t0={78.87} t1={80.55} y={900} lines={['NAMED JESUS']} size={110} style={['g']} from="slam" />
    <Sub s="the son of Ananus" y={1070} a={env(t, 79.55, 82.0, .2, .2)} size={56} color={GL} />
    <Chip s="JOSEPHUS · WAR 6.300–309" y={1170} a={env(t, 80.6, 82.0, .2, .2)} size={26} />
    <Title t={t} t0={82.25} t1={84.9} y={880} lines={['“A VOICE', 'AGAINST JERUSALEM', 'AND THE HOLY HOUSE!”']} size={70} style={['c', 'r', 'c']} from="slam" />
    <Title t={t} t0={85.06} t1={86.6} y={880} lines={['7 YEARS', '5 MONTHS']} size={120} style={['g', 'g']} from="slam" />
    <Sub s="the same words, every day" y={1150} a={env(t, 86.66, 88.1, .2, .2)} size={50} color={CR} />
    <Title t={t} t0={88.21} t1={89.85} y={940} lines={['UNTIL A STONE', 'FROM A ROMAN ENGINE']} size={64} style={['c', 'g']} from="up" />
    <Stamp s="KILLED HIM" y={1000} t={t} t0={89.95} t1={90.7} color={RED} size={90} rot={-4} />
    {/* ---- the visitation ---- */}
    <Title t={t} t0={90.79} t1={92.3} y={900} lines={['TWO MEN', 'NAMED JESUS']} size={100} style={['c', 'g']} from="slam" />
    <Title t={t} t0={92.35} t1={93.95} y={900} lines={['BOTH WEPT', 'FOR ONE CITY']} size={96} style={['g', 'c']} from="up" />
    <Title t={t} t0={94.18} t1={94.65} y={960} lines={['WHY?']} size={150} style={['g']} from="slam" />
    <Title t={t} t0={94.69} t1={97.4} y={880} lines={['“THOU KNEWEST NOT', 'THE TIME OF', 'THY VISITATION”']} size={70} style={['c', 'c', 'g']} from="up" />
    <Chip s="LUKE 19 : 44" y={1150} a={env(t, 95.2, 97.35, .2, .2)} />
    <Sub s="a small church on the Mount of Olives…" y={1060} a={env(t, 97.5, 100.9, .2, .2)} size={48} color={CR} />
    <Title t={t} t0={101.07} t1={102.1} y={960} lines={['DOMINUS FLEVIT']} size={96} style={['g']} from="up" />
    <Title t={t} t0={102.16} t1={103.25} y={900} lines={['DOMINUS FLEVIT', '“THE LORD WEPT”']} size={86} style={['g', 'c']} from="slam" />
    {/* ---- follow ---- */}
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)', opacity: env(t, 103.1, DUR + 1, .4, .1) }} />
    <div style={{ ...abs(CX - 70, 640), width: 140, height: 140, opacity: env(t, 103.2, DUR + 1, .4, .1), borderRadius: '50%', boxShadow: '0 0 0 3px rgba(212,175,106,.8), 0 0 60px rgba(212,175,106,.4)' }}><Logo size={140} /></div>
    <Sub s="@lostscripturesbooks" y={800} a={env(t, 103.3, DUR + 1, .4, .1)} size={40} color={GL} />
    <Title t={t} t0={103.26} t1={DUR + 1} y={880} lines={['FOLLOW']} size={140} from="slam" />
    <Sub s="for more stories from the Bible" y={1060} a={eout(P(t, 103.9, 104.4))} size={50} />
    <Sub s="that most people never hear" y={1125} a={eout(P(t, 105.4, 105.9))} size={50} color={GL} />

    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(0,0,0,.5) 100%)' }} />
    <Hud t={t} /><Captions t={t} />
    <AbsoluteFill style={{ backgroundColor: '#000', opacity: Math.max(1 - P(t, 0, .2), P(t, DUR - .6, DUR)) }} />
  </AbsoluteFill>;
};

/* TikTok cover: grid crops the centre 3:4 (y ≈ 240–1680) — all text inside y 280–1640 */
export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={WEPT} mode="fit" from={[.48, .12, 1.3]} y={880} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.96) 14%, rgba(4,4,9,.75) 31%, rgba(4,4,9,0) 44%, rgba(4,4,9,0) 62%, rgba(4,4,9,.9) 77%, rgba(4,4,9,.97) 90%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: CR, opacity: .9 }}>THOUSANDS CHEERED HIM</div>
  <div style={{ ...abs(90, 450, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 104, lineHeight: 1.05, whiteSpace: 'nowrap' }}>JESUS<br />BROKE DOWN</div>
  <div style={{ ...abs(90, 1320, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 56, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>40 YEARS LATER<br />IT HAPPENED</div>
  <div style={{ ...abs(90, 1530, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 40, color: 'rgba(243,231,207,.75)' }}>Luke 19 : 41–44 · Josephus</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
