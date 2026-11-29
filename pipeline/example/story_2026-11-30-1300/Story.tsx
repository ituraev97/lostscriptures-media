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
const T9 = ' (1886–94)' + pd, D6 = ' (1866)' + pd, R2 = ' (1842)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const WOE = mk('tis52', 2600, 1652, TIS + ', Woe unto you, Scribes and Pharisees' + T9);
const AUTH = mk('tis44', 2600, 1721, TIS + ', The Chief Priests Ask Jesus by What Authority' + T9);
const TRIB = mk('tis48', 2600, 1717, TIS + ', The Tribute Money' + T9);
const MITE = mk('tis56', 2513, 1646, TIS + ", The Widow's Mite" + T9);
const PROPH = mk('tis60', 2600, 1427, TIS + ', The Prophecy of the Destruction of the Temple' + T9);
const ISAIAH = mk('isaiah', 2048, 2574, DOR + ', Isaiah' + D6);
const AMOS = mk('amos', 2057, 2600, DOR + ', The Prophet Amos' + D6);
const HELIO = mk('helio', 2064, 2586, DOR + ', Heliodorus Punished in the Temple' + D6);
const DOCT = mk('doctors', 2068, 2565, DOR + ', Jesus Questioning the Doctors' + D6);
const ABEL = mk('abel', 2063, 2600, DOR + ', The Murder of Abel' + D6);
const PHAR = mk('pharis', 2074, 2600, DOR + ', The Pharisee and the Publican' + D6);
const ADULT = mk('adult', 2049, 2575, DOR + ', Jesus and the Woman Taken in Adultery' + D6);
const STEPH = mk('stephen', 2094, 2600, DOR + ', The Martyrdom of St. Stephen' + D6);
const SYNAG = mk('teach', 2049, 2577, DOR + ', Christ in the Synagogue' + D6);
const JOL = mk('jolives', 2485, 1614, ROB + ', Jerusalem from the Mount of Olives' + R2);
const OMAR = mk('omar', 2396, 1594, ROB + ', Mosque of Omar on the Ancient Site of the Temple' + R2);
const ZECH = mk('zechar', 1509, 1350, ROB + ', Tomb of Zechariah, Valley of Jehoshaphat' + R2);
const ABS = mk('absalom', 1893, 1524, ROB + ", Absalom's Pillar" + R2);
const GOLD = mk('golden', 2174, 1574, ROB + ', The Golden Gate of the Temple' + R2);
const JER1 = mk('jer1', 2492, 1508, ROB + ', Jerusalem from the Road to Bethany' + R2);
const JER2 = mk('jer2', 2368, 1584, ROB + ', Jerusalem from the South' + R2);
const KK = 'The King of Kings (1927)' + pd;

// ---- timing helpers (segment i of the voice) ----
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0) => { const toks = SEG[i].txt.split(' '); const k = toks.findIndex(x => x.toLowerCase().replace(/[^a-z']/g, '') === w); return (SEG[i].ws[k < 0 ? 0 : k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const EN = (i: number, o = 0) => SEG[i].e + o;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === 19 ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh = 814): D => ({ clip, at, vh, credit: KK });
L(0, [{ pic: WOE, from: [.22, .5, 1.2], to: [.34, .5, 1.3] }, { pic: WOE, from: [.7, .45, 1.5], to: [.66, .4, 1.9] }]);
L(1, [cl('qa.mp4', .3, 812)]);
L(2, [{ pic: OMAR, from: [.72, .45, 1.5], to: [.5, .5, 1.2] }]);
L(3, [{ pic: WOE, from: [.2, .55, 1.5], to: [.3, .5, 1.5] }, { pic: DOCT, from: [.5, .35, 1.2], to: [.5, .5, 1.5] }]);
L(4, [cl('qa.mp4', 1.2, 812), { pic: MITE, from: [.15, .5, 1.8], to: [.32, .5, 1.6] }]);
L(5, [cl('qc.mp4', .3)]);
L(6, [{ pic: TRIB, from: [.5, .45, 1.2], to: [.45, .5, 1.6] }, { pic: ADULT, from: [.2, .5, 1.4], to: [.28, .5, 1.2] }]);
L(7, [{ pic: ZECH, from: [.5, .5, 1.3], to: [.5, .5, 1.1] }]);
L(8, [{ pic: GOLD, from: [.35, .5, 1.3], to: [.7, .5, 1.2] }, { pic: ABS, from: [.3, .5, 1.4], to: [.35, .4, 1.2] }]);
L(9, [{ pic: TRIB, from: [.55, .5, 1.5], to: [.42, .55, 1.9] }]);
L(10, [{ pic: WOE, from: [.66, .4, 2.0], to: [.66, .4, 2.3] }, cl('qb.mp4', .3)]);
L(11, [{ pic: ISAIAH, from: [.4, .45, 1.2], to: [.4, .4, 1.5] }, { pic: AMOS, from: [.4, .4, 1.2], to: [.4, .5, 1.5] }]);
L(12, [{ pic: ABEL, from: [.5, .5, 1.1], to: [.65, .65, 1.5] }, { pic: HELIO, from: [.5, .3, 1.2], to: [.4, .5, 1.2] }]);
L(13, [{ pic: STEPH, from: [.5, .45, 1.1], to: [.4, .4, 1.6] }, cl('qd.mp4', .3), cl('qg.mp4', .5)]);
L(14, [{ pic: JOL, from: [.3, .45, 1.4], to: [.6, .45, 1.25] }, { pic: OMAR, from: [.5, .4, 1.5], to: [.4, .4, 1.2] }]);
L(15, [{ pic: GOLD, from: [.3, .45, 1.5], to: [.6, .5, 1.2] }]);
L(16, [{ pic: JER2, from: [.5, .4, 1.6], to: [.5, .35, 1.2] }, { pic: JER1, from: [.3, .4, 1.5], to: [.5, .4, 1.3] }]);
L(17, [cl('qf.mp4', 1.0), { pic: PROPH, from: [.4, .5, 1.3], to: [.6, .5, 1.1] }]);
L(18, [{ pic: SYNAG, from: [.5, .3, 1.3], to: [.45, .3, 1.7] }]);
L(19, [{ pic: OMAR, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.08] }]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);

const CH: [number, string][] = [[0, 'the charge'], [A(3), 'the seat'], [A(5), 'the woes'], [A(10), 'the vipers'], [A(12), 'the blood'], [A(14), 'the lament']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Matthew 23 · the seven woes</div>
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

const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'brood'), 16, 5], [A(1), 12, 5], [A(2), 10, 5], [wt(5, 'woe'), 16, 5], [wt(7, 'whitewashed'), 12, 5], [wt(10, 'brood'), 18, 4], [wt(12, 'abel'), 12, 5], [wt(15, 'desolate'), 14, 5], [wt(16, 'seventy'), 18, 4], [A(18), 12, 6], [A(19), 12, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(19);

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  const flash = Math.max(env(t, wt(10, 'brood'), wt(10, 'brood') + .4, .03, .3) * .5, env(t, wt(16, 'seventy'), wt(16, 'seventy') + .4, .03, .35) * .5);
  const dims = [[A(3), NX(3) + .05], [A(13), NX(13)], [A(14), NX(14)], [A(17) + .2, NX(17) - 2.6]].map(([a, b]) => env(t, a, b, .3, .3));
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SHs.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, rgba(20,30,60,0) 30%, rgba(20,30,60,.5) 100%)', opacity: env(t, A(14), NX(15), .5, .5) }} />
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.6)', opacity: Math.max(...dims) }} />
    <AbsoluteFill style={{ background: '#FFF6E0', opacity: flash * .7 }} />
    <Credit s={t < F ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />

    {/* 0 the charge */}
    <Title t={t} t0={.25} t1={wt(0, 'brood') - .05} y={950} lines={['JESUS ONCE CALLED', 'THE MOST RESPECTED MEN']} size={58} style={['c', 'c']} from="up" />
    <Title t={t} t0={wt(0, 'brood')} t1={NX(0)} y={920} lines={['A BROOD', 'OF VIPERS']} size={112} style={['g', 'r']} from="slam" />
    <Title t={t} t0={A(1)} t1={NX(1) - .05} y={940} lines={['WHY?']} size={170} style={['g']} from="slam" />
    <Title t={t} t0={A(2)} t1={wt(2, 'his') } y={930} lines={['MATTHEW 23']} size={110} style={['g']} from="slam" />
    <Chip s="HIS LAST PUBLIC SPEECH · IN THE TEMPLE" y={1100} a={env(t, wt(2, 'his'), NX(2), .2, .2)} size={26} />
    {/* 1 the seat */}
    <Parch t={t} t0={A(3)} t1={NX(3) + .05} y={600} ref_="MATTHEW 23 : 2–3" who="Jesus, to the crowds" lines={['“The scribes and the Pharisees', "sit in Moses' seat:", 'all therefore whatsoever they bid you', 'observe, that observe and do.”']} hi={wt(3, 'whatever')} size={44} />
    <Title t={t} t0={A(4)} t1={wt(4, 'wide') + .3} y={900} lines={['BUT NOT THEIR DEEDS…']} size={64} style={['g']} from="up" />
    <Chip s="WIDE PRAYER BOXES" y={1080} a={env(t, wt(4, 'wide'), NX(4), .15, .15)} />
    <Chip s="LONG TASSELS" y={1160} a={env(t, wt(4, 'long'), NX(4), .15, .15)} />
    <Chip s="THE BEST SEATS" y={1240} a={env(t, wt(4, 'best'), NX(4), .15, .15)} />
    {/* 2 the woes */}
    <Title t={t} t0={wt(5, 'woe')} t1={NX(5)} y={880} lines={['WOE', '×7']} size={150} style={['r', 'g']} from="slam" />
    <Chip s="MATTHEW 23 : 23–24" y={1160} a={env(t, A(6), NX(6) - 2.6, .2, .2)} />
    <Title t={t} t0={wt(6, 'strain')} t1={wt(6, 'swallow')} y={900} lines={['STRAIN OUT', 'A GNAT']} size={96} style={['c', 'g']} from="slam" />
    <Title t={t} t0={wt(6, 'swallow')} t1={NX(6)} y={900} lines={['SWALLOW', 'A CAMEL']} size={96} style={['c', 'r']} from="slam" />
    <Title t={t} t0={wt(7, 'whitewashed')} t1={NX(7)} y={910} lines={['WHITEWASHED', 'TOMBS']} size={96} style={['c', 'g']} from="slam" />
    <Chip s="MISHNAH · SHEKALIM 1 : 1" y={1150} a={env(t, wt(8, 'before'), NX(8) - 3.2, .2, .2)} />
    <Stamp s="WHITE PAINT = WARNING" y={950} t={t} t0={wt(8, 'warning') - .3} t1={NX(8)} color={RED} size={50} rot={-4} />
    <Title t={t} t0={A(9)} t1={NX(9)} y={880} lines={['YOU ARE WHAT', 'THE PAINT', 'WARNS ABOUT']} size={72} style={['c', 'g', 'r']} from="up" />
    {/* 3 the vipers */}
    <Title t={t} t0={wt(10, 'brood')} t1={NX(10)} y={880} lines={['BROOD', 'OF VIPERS']} size={118} style={['r', 'r']} from="slam" />
    <Chip s="MATTHEW 3:7 · 12:34 · 23:33" y={1190} a={env(t, wt(10, 'brood') + .3, NX(10), .2, .2)} size={26} />
    <Title t={t} t0={A(11)} t1={wt(11, 'speaking')} y={900} lines={['NOT AN OUTSIDER', 'A JEWISH PROPHET']} size={74} style={['c', 'g']} from="up" />
    <Title t={t} t0={wt(11, 'speaking')} t1={NX(11)} y={900} lines={['LIKE ISAIAH', 'AND JEREMIAH']} size={80} style={['c', 'g']} from="zoom" />
    {/* 4 the blood */}
    <Title t={t} t0={wt(12, 'abel')} t1={NX(12) - 2.6} y={900} lines={['FROM ABEL', 'TO ZECHARIAH']} size={92} style={['c', 'r']} from="slam" />
    <Chip s="MATTHEW 23 : 35" y={1150} a={env(t, wt(12, 'abel') + .3, NX(12), .2, .2)} />
    <Title t={t} t0={A(13)} t1={wt(13, 'second')} y={900} lines={['WHICH', 'ZECHARIAH?']} size={110} style={['c', 'g']} from="slam" />
    <Card t={t} t1={NX(13)} t0={wt(13, 'second') + .2} x={70} rot={-2} head="2 CHRONICLES 24" mid="SON OF JEHOIADA" foot="stoned in the Temple court" />
    <Card t={t} t1={NX(13)} t0={wt(13, 'josephus') + .2} x={500} rot={2} head="JOSEPHUS · WAR 4" mid="SON OF BARUCH" foot="killed in the Temple" />
    <Stamp s="SCHOLARS DEBATE" y={1130} t={t} t0={wt(13, 'scholars')} t1={NX(13)} color={G} size={46} rot={-3} />
    {/* 5 the lament */}
    <Parch t={t} t0={A(14)} t1={NX(14) + .05} y={620} ref_="MATTHEW 23 : 37" who="Jesus, over Jerusalem" lines={['“Jerusalem, Jerusalem …', 'how often would I have gathered thy children,', 'as a hen gathereth her chickens,', 'and ye would not!”']} hi={wt(14, 'hen')} size={44} />
    <Title t={t} t0={A(15) + .1} t1={NX(15)} y={900} lines={['YOUR HOUSE IS', 'LEFT DESOLATE']} size={84} style={['c', 'r']} from="slam" />
    <Chip s="MATTHEW 23 : 38" y={1150} a={env(t, A(15) + .4, NX(15), .15, .2)} />
    <Counter t={t} t0={wt(16, 'seventy') - .5} t1={NX(16)} n="AD 70" y={820} label="THE TEMPLE BURNS" />
    <Chip s="JOSEPHUS · WAR 6" y={475} a={env(t, wt(16, 'within'), NX(16), .2, .2)} size={26} />
    <Parch t={t} t0={wt(17, 'you') - .1} t1={NX(17) - 2.4} y={620} ref_="MATTHEW 23 : 39" who="the promise" lines={['“Blessed is he that cometh', 'in the name of the Lord.”']} hi={wt(17, 'cometh')} size={52} rot={1} />
    <Title t={t} t0={A(18)} t1={wt(18, 'a')} y={940} lines={['NOT HATRED.']} size={112} style={['r']} from="slam" />
    <Title t={t} t0={wt(18, 'a')} t1={NX(18)} y={940} lines={["A PROPHET'S", 'GRIEF']} size={100} style={['g', 'g']} from="slam" />
    {/* follow */}
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)', opacity: env(t, F, DUR + 1, .4, .1) }} />
    <div style={{ ...abs(CX - 70, 640), width: 140, height: 140, opacity: env(t, F + .1, DUR + 1, .4, .1), borderRadius: '50%', boxShadow: '0 0 0 3px rgba(212,175,106,.8), 0 0 60px rgba(212,175,106,.4)' }}><Logo size={140} /></div>
    <Sub s="@lostscripturesbooks" y={800} a={env(t, F + .2, DUR + 1, .4, .1)} size={40} color={GL} />
    <Title t={t} t0={F + .1} t1={DUR + 1} y={880} lines={['FOLLOW']} size={140} from="slam" />
    <Sub s="for more stories from the Bible" y={1060} a={eout(P(t, wt(19, 'for'), wt(19, 'for') + .5))} size={50} />
    <Sub s="that most people never hear" y={1125} a={eout(P(t, wt(19, 'most') - .3, wt(19, 'most') + .2))} size={50} color={GL} />

    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(0,0,0,.5) 100%)' }} />
    <Hud t={t} /><Captions t={t} />
    <AbsoluteFill style={{ backgroundColor: '#000', opacity: Math.max(1 - P(t, 0, .2), P(t, DUR - .6, DUR)) }} />
  </AbsoluteFill>;
};

/* TikTok cover: all text inside y 280–1640 */
export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={WOE} mode="fit" from={[.5, .5, 1.04]} y={960} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.97) 14%, rgba(4,4,9,.8) 31%, rgba(4,4,9,0) 46%, rgba(4,4,9,0) 62%, rgba(4,4,9,.9) 77%, rgba(4,4,9,.97) 90%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 42, letterSpacing: 6, color: CR, opacity: .9 }}>JESUS</div>
  <div style={{ ...abs(90, 450, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 112, lineHeight: 1.05, whiteSpace: 'nowrap' }}>CALLED THEM<br />VIPERS</div>
  <div style={{ ...abs(90, 1330, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 58, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>WHY?</div>
  <div style={{ ...abs(90, 1450, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 40, color: 'rgba(243,231,207,.75)' }}>Matthew 23 · the seven woes</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
