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
const TIS = 'James Tissot', DOR = 'Gustave Doré (1866)';
const T4 = ' (1904)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const WR = mk('t132', 1513, 1884, TIS + ', Jacob Wrestleth with an Angel' + T4);
const ESAU = mk('t130', 2451, 1177, TIS + ', Jacob Sees Esau Coming to Meet Him' + T4);
const MEET = mk('t133', 2451, 1465, TIS + ', The Meeting of Esau and Jacob' + T4);
const WELL = mk('t126', 2050, 2600, TIS + ', Jacob and Rachel at the Well' + T4);
const JAC = mk('t114', 1430, 2600, TIS + ', Jacob' + T4);
const DREAM = mk('t122', 1738, 1777, TIS + ', Jacob’s Dream' + T4);
const DECEIVE = mk('t118', 2594, 1820, TIS + ', Jacob Deceives Isaac' + T4);
const POTT = mk('t113', 2434, 1945, TIS + ', The Mess of Pottage' + T4);
const CARAV = mk('t110', 1682, 2600, TIS + ', Rebecca Meets Isaac by the Way' + T4);
const D70 = mk('d70', 1662, 2493, 'Gustave Doré, Isaac Blessing Jacob (Bible Gallery)' + pd);
const D66 = mk('d66', 2075, 2600, 'Gustave Doré, Eliezer and Rebekah (Bible Gallery)' + pd);
const D74 = mk('d74', 2068, 1619, 'Gustave Doré, Jacob Tending the Flocks of Laban (Bible Gallery)' + pd);
const RB = 'David Roberts, The Holy Land (1842–49), ';
const R17 = mk('r17', 2417, 1408, RB + 'Petra, the land of Edom' + pd);
const R23 = mk('r23', 1638, 997, RB + 'Petra, the land of Edom' + pd);
const R29 = mk('r29', 1666, 2123, RB + 'Petra, the land of Edom' + pd);
const R32 = mk('r32', 1170, 1659, RB + 'Petra, the land of Edom' + pd);
const R35 = mk('r35', 2411, 1458, RB + 'Petra, the land of Edom' + pd);
const R41 = mk('r41', 1602, 2299, RB + 'Petra, the land of Edom' + pd);
const R20 = mk('r20', 1621, 715, RB + 'Encampment of the Alloeen in Wady Araba' + pd);
const R14 = mk('r14', 1389, 1325, RB + 'Arabs of the Desert' + pd);
const FM = 'From the Manger to the Cross (1912)' + pd;
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh = 736): D => ({ clip, at, vh, credit: FM });
L(0, [{ pic: WR, from: [.5, .35, 1.2], to: [.5, .45, 1.05] }, cl('f427.mp4', .3), { pic: WR, from: [.45, .5, 1.5], to: [.55, .45, 1.3] }]);
L(1, [{ pic: JAC, from: [.5, .3, 1.25], to: [.5, .5, 1.1] }, { pic: DECEIVE, from: [.3, .5, 1.5], to: [.7, .5, 1.3] }, { pic: POTT, from: [.7, .5, 1.3], to: [.4, .55, 1.5] }]);
L(2, [{ pic: R35, from: [.4, .5, 1.1], to: [.6, .45, 1.3] }, { pic: ESAU, from: [.3, .55, 1.7], to: [.7, .5, 1.5] }, cl('f481.mp4', .5)]);
L(3, [{ pic: CARAV, from: [.5, .25, 1.4], to: [.5, .6, 1.5] }, { pic: R20, from: [.2, .5, 1.3], to: [.8, .5, 1.5] }, cl('f439.mp4', .3)]);
L(4, [cl('f427.mp4', 2.0), { pic: DREAM, from: [.2, .85, 1.6], to: [.3, .8, 1.9] }]);
L(5, [{ pic: WR, from: [.5, .3, 1.25], to: [.5, .38, 1.5] }, { pic: R41, from: [.5, .6, 1.1], to: [.5, .35, 1.4] }]);
L(6, [{ pic: R14, from: [.5, .5, 1.0], to: [.5, .4, 1.3] }, { pic: WR, from: [.5, .62, 1.6], to: [.5, .66, 1.9] }, cl('f493.mp4', .3)]);
L(7, [{ pic: WR, from: [.55, .4, 1.4], to: [.5, .3, 1.7] }, { pic: JAC, from: [.5, .5, 1.1], to: [.5, .3, 1.8] }, { pic: WR, from: [.4, .6, 1.15], to: [.55, .5, 1.05] }]);
L(8, [{ pic: DECEIVE, from: [.35, .5, 1.6], to: [.3, .45, 1.9] }, { pic: JAC, from: [.5, .25, 2.0], to: [.5, .22, 2.4] }]);
L(9, [{ pic: DREAM, from: [.5, .25, 1.5], to: [.5, .15, 1.9] }, { pic: WR, from: [.5, .5, 1.1], to: [.5, .35, 1.4] }, { pic: R29, from: [.5, .3, 1.2], to: [.5, .55, 1.4] }]);
L(10, [{ pic: R20, from: [.3, .5, 1.4], to: [.7, .5, 1.2] }, { pic: D74, from: [.5, .45, 1.2], to: [.4, .5, 1.5] }]);
L(11, [{ pic: R23, from: [.5, .5, 1.1], to: [.4, .5, 1.5] }, { pic: DREAM, from: [.5, .3, 1.8], to: [.5, .5, 1.4] }, { pic: R17, from: [.6, .5, 1.2], to: [.3, .5, 1.4] }]);
L(12, [{ pic: R35, from: [.7, .5, 1.3], to: [.3, .5, 1.1] }, { pic: ESAU, mode: 'fit', y: 880, from: [.5, .5, 1.0], to: [.5, .5, 1.12] }]);
L(13, [{ pic: MEET, mode: 'fit', y: 880, from: [.5, .5, 1.0], to: [.5, .5, 1.1] }, { pic: D66, from: [.5, .3, 1.3], to: [.4, .45, 1.6] }]);
L(14, [{ pic: MEET, from: [.2, .2, 1.5], to: [.22, .22, 1.8] }, { pic: JAC, from: [.5, .2, 2.2], to: [.5, .2, 2.7] }]);
L(15, [{ pic: D70, from: [.45, .5, 1.3], to: [.4, .6, 1.6] }, { pic: R41, from: [.5, .7, 1.2], to: [.5, .4, 1.4] }]);
L(16, [{ pic: WELL, from: [.5, .5, 1.1], to: [.5, .4, 1.3] }]);

const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const CH: [number, string][] = [[0, 'the stranger'], [A(1), 'the road home'], [A(4), 'the fight'], [A(8), 'the new name'], [A(12), 'the dawn']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Genesis 32 · Jacob wrestles at the Jabbok</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'attacked'), 12, 6], [wt(0, 'god'), 16, 6], [wt(0, 'could'), 12, 6], [wt(2, 'four'), 14, 6], [wt(3, 'alone'), 14, 6], [wt(4, 'grabs'), 18, 6], [wt(5, 'until'), 12, 6], [wt(6, 'touches'), 22, 5], [wt(7, 'crippled'), 12, 6], [wt(7, 'answers'), 14, 6], [wt(8, 'means'), 10, 5], [wt(9, 'israel'), 18, 6], [wt(11, 'peniel'), 16, 6], [wt(12, 'limps'), 12, 6], [wt(13, 'weeps'), 14, 6], [wt(14, 'face'), 12, 6], [A(LAST), 12, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(LAST);

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  const flash = env(t, wt(6, 'touches'), wt(6, 'touches') + .4, .03, .3) * .3;
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SHs.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    <AbsoluteFill style={{ background: '#FFF6E0', opacity: flash * .7 }} />
    <Credit s={t < F ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />
    <Title t={t} t0={.25} t1={wt(0, 'attacked', -0.1)} y={900} lines={['A STRANGER']} size={104} style={['g']} from="slam" />
    <Title t={t} t0={wt(0, 'attacked', -0.1)} t1={wt(0, 'dark', -0.1)} y={900} lines={['ATTACKED','JACOB']} size={110} style={['c','r']} from="slam" />
    <Title t={t} t0={wt(0, 'dark', -0.1)} t1={wt(0, 'god', -0.1)} y={900} lines={['IN THE DARK','ALL NIGHT']} size={84} style={['c','g']} from="slam" />
    <Title t={t} t0={wt(0, 'god', -0.1)} t1={wt(0, 'could', -0.1)} y={900} lines={['IT WAS','GOD']} size={130} style={['c','g']} from="slam" />
    <Title t={t} t0={wt(0, 'could', -0.1)} t1={NX(0)} y={900} lines={['HE COULD','NOT WIN']} size={112} style={['g','r']} from="slam" />
    <Chip s="GENESIS 32" y={1270} a={env(t, A(1), NX(1), .2, .2)} />
    <Title t={t} t0={A(1)} t1={wt(1, 'cheated', -0.1)} y={900} lines={['GOING HOME','AFTER 20 YEARS']} size={76} style={['c','g']} from="up" />
    <Title t={t} t0={wt(1, 'cheated', -0.1)} t1={wt(1, 'esau', -0.1, 1)} y={900} lines={['HE CHEATED','HIS BROTHER']} size={96} style={['c','r']} from="up" />
    <Title t={t} t0={wt(1, 'esau', -0.1, 1)} t1={NX(1)} y={900} lines={['ESAU','SWORE TO KILL HIM']} size={72} style={['g','c']} from="slam" />
    <Title t={t} t0={A(2)} t1={wt(2, 'esau', -0.1)} y={900} lines={['BAD NEWS']} size={124} style={['r']} from="slam" />
    <Title t={t} t0={wt(2, 'esau', -0.1)} t1={wt(2, 'four', -0.1)} y={900} lines={['ESAU IS','COMING']} size={116} style={['c','g']} from="up" />
    <Title t={t} t0={wt(2, 'four', -0.1)} t1={NX(2)} y={900} lines={['400','MEN']} size={150} style={['g','c']} from="slam" />
    <Title t={t} t0={A(3)} t1={wt(3, 'prays', -0.1)} y={900} lines={['JACOB IS','TERRIFIED']} size={104} style={['c','r']} from="slam" />
    <Title t={t} t0={wt(3, 'prays', -0.1)} t1={wt(3, 'animals', -0.1)} y={900} lines={['HE PRAYS']} size={124} style={['g']} from="up" />
    <Title t={t} t0={wt(3, 'animals', -0.1)} t1={wt(3, 'family', -0.1)} y={900} lines={['GIFTS SENT','AHEAD']} size={100} style={['c','g']} from="up" />
    <Title t={t} t0={wt(3, 'family', -0.1)} t1={wt(3, 'alone', -0.1)} y={900} lines={['THE RIVER','JABBOK']} size={110} style={['c','g']} from="up" />
    <Title t={t} t0={wt(3, 'alone', -0.1)} t1={NX(3)} y={900} lines={['ALONE']} size={150} style={['r']} from="slam" />
    <Title t={t} t0={A(4)} t1={NX(4)} y={900} lines={['SOMEONE','GRABS HIM']} size={110} style={['c','r']} from="slam" />
    <Parch t={t} t0={A(5)} t1={wt(5, 'until', -.1)} y={820} ref_="GENESIS 32:24" who="KJV" lines={['“There wrestled a man','with him until the','breaking of the day.”']} hi={wt(5, 'wrestled')} size={46} />
    <Title t={t} t0={wt(5, 'until', -0.1)} t1={NX(5)} y={900} lines={['UNTIL','DAWN']} size={130} style={['c','g']} from="slam" />
    <Title t={t} t0={A(6)} t1={wt(6, 'neither', -0.1)} y={900} lines={['HOURS','PASS']} size={120} style={['c','g']} from="up" />
    <Title t={t} t0={wt(6, 'neither', -0.1)} t1={wt(6, 'touches', -0.1)} y={900} lines={['NEITHER','WINS']} size={120} style={['c','r']} from="slam" />
    <Title t={t} t0={wt(6, 'touches', -0.1)} t1={NX(6)} y={900} lines={['ONE TOUCH:','THE HIP IS OUT']} size={84} style={['g','r']} from="slam" />
    <Title t={t} t0={A(7)} t1={wt(7, 'any', -0.1)} y={900} lines={['JACOB IS','CRIPPLED']} size={108} style={['c','r']} from="slam" />
    <Title t={t} t0={wt(7, 'any', -0.1)} t1={wt(7, 'let', -0.1, 1)} y={900} lines={['HE HOLDS','ON HARDER']} size={104} style={['c','g']} from="up" />
    <Title t={t} t0={wt(7, 'let', -0.1, 1)} t1={wt(7, 'answers', -0.1)} y={900} lines={['“LET ME GO,','THE DAY BREAKETH”']} size={70} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(7, 'answers', -0.1)} t1={NX(7)} y={900} lines={['“I WILL NOT','LET THEE GO”']} size={84} style={['g','r']} from="slam" />
    <Title t={t} t0={A(8)} t1={wt(8, 'means', -0.1)} y={900} lines={['“WHAT IS','THY NAME?”']} size={90} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(8, 'means', -0.1)} t1={wt(8, 'it', -0.1, 1)} y={900} lines={['JACOB =','HEEL-GRABBER']} size={86} style={['c','g']} from="up" />
    <Title t={t} t0={wt(8, 'it', -0.1, 1)} t1={NX(8)} y={900} lines={['SAY IT','OUT LOUD']} size={112} style={['c','r']} from="slam" />
    <Title t={t} t0={A(9)} t1={wt(9, 'thy', -0.1)} y={900} lines={['“JACOB.”']} size={140} style={['g']} from="slam" />
    <Title t={t} t0={wt(9, 'thy', -0.1)} t1={wt(9, 'israel', -0.1)} y={900} lines={['NO MORE JACOB']} size={84} style={['c']} from="up" />
    <Title t={t} t0={wt(9, 'israel', -0.1)} t1={wt(9, 'for', -0.1)} y={900} lines={['BUT','ISRAEL']} size={140} style={['c','g']} from="slam" />
    <Title t={t} t0={wt(9, 'for', -0.1)} t1={NX(9)} y={900} lines={['“THOU HAST','PREVAILED”']} size={92} style={['g','c']} from="slam" />
    <Title t={t} t0={A(10)} t1={wt(10, 'whole', -0.1)} y={900} lines={['ISRAEL']} size={150} style={['g']} from="slam" />
    <Title t={t} t0={wt(10, 'whole', -0.1)} t1={NX(10)} y={900} lines={['A NATION','NAMED FOR','THAT NIGHT']} size={84} style={['c','g','c']} from="slam" />
    <Title t={t} t0={A(11)} t1={wt(11, 'will', -0.1)} y={900} lines={['HE ASKS','ITS NAME']} size={108} style={['c','g']} from="up" />
    <Title t={t} t0={wt(11, 'will', -0.1)} t1={wt(11, 'peniel', -0.1)} y={900} lines={['HE WILL','NOT SAY']} size={116} style={['c','r']} from="slam" />
    <Title t={t} t0={wt(11, 'peniel', -0.1)} t1={wt(11, 'face', -0.1)} y={900} lines={['PENIEL']} size={150} style={['g']} from="slam" />
    <Title t={t} t0={wt(11, 'face', -0.1)} t1={NX(11)} y={900} lines={['“GOD FACE','TO FACE”']} size={96} style={['g','c']} from="slam" />
    <Title t={t} t0={A(12)} t1={wt(12, 'limps', -0.1)} y={900} lines={['THE SUN','RISES']} size={116} style={['c','g']} from="up" />
    <Title t={t} t0={wt(12, 'limps', -0.1)} t1={wt(12, 'esau', -0.1)} y={900} lines={['JACOB','LIMPS']} size={126} style={['c','r']} from="slam" />
    <Title t={t} t0={wt(12, 'esau', -0.1)} t1={NX(12)} y={900} lines={['AND THERE','IS ESAU']} size={104} style={['c','g']} from="slam" />
    <Title t={t} t0={A(13)} t1={wt(13, 'but', -0.1)} y={900} lines={['BOWS','SEVEN TIMES']} size={96} style={['c','g']} from="up" />
    <Title t={t} t0={wt(13, 'but', -0.1)} t1={wt(13, 'weeps', -0.4)} y={900} lines={['ESAU','RUNS TO HIM']} size={108} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(13, 'weeps', -0.4)} t1={NX(13)} y={900} lines={['AND','WEEPS']} size={140} style={['c','g']} from="slam" />
    <Title t={t} t0={A(14)} t1={NX(14)} y={900} lines={['“AS THOUGH I HAD SEEN','THE FACE OF GOD”']} size={58} style={['g','c']} from="slam" />
    <Title t={t} t0={A(15)} t1={wt(15, 'wept', -0.1)} y={900} lines={['THE PROPHET','HOSEA']} size={100} style={['c','g']} from="up" />
    <Title t={t} t0={wt(15, 'wept', -0.1)} t1={NX(15)} y={900} lines={['“HE WEPT,','AND MADE','SUPPLICATION”']} size={84} style={['g','c','g']} from="slam" />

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
  <Shot t={1} t0={0} t1={2} pic={WR} from={[.5, .45, 1.0]} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.9) 13%, rgba(4,4,9,.55) 22%, rgba(4,4,9,0) 32%, rgba(4,4,9,0) 48%, rgba(4,4,9,.82) 64%, rgba(4,4,9,.97) 88%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: CR, opacity: .9 }}>GENESIS 32</div>
  <div style={{ ...abs(90, 960, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 112, lineHeight: 1.08, whiteSpace: 'nowrap' }}>HE WRESTLED<br />GOD</div>
  <div style={{ ...abs(90, 1440, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 44, lineHeight: 1.15, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>ALL NIGHT. THE STRANGER<br />COULD NOT WIN.</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
