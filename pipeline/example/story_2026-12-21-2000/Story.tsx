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
const TIS1 = 'James Tissot, Life of Our Saviour (1899)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const SCH = 'Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const MC = 'From the Manger to the Cross (1912)' + pd;
const KK = 'The King of Kings (1927)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const WISE = mk('tv_wise', 2568, 1665, TIS1 + ' · “The Wise Virgins”');
const FOOL = mk('tv_fool', 2600, 1655, TIS1 + ' · “The Foolish Virgins”');
const BETR = mk('tv_betroth', 1080, 1839, TIS1 + ' · “The Betrothed of Cana of Galilee”');
const MILL = mk('tv_mill', 1530, 1317, TIS1 + ' · “The two Women at the mill” (Matt 24)');
const DOOR = mk('tv_door', 1346, 1898, TIS1 + ' · “When ye come into an house, salute it”');
const WOE = mk('tv_woe', 2600, 1736, TIS1 + ' · “Woe unto you, Scribes and Pharisees!”');
const ADMIRE = mk('tv_admire', 2600, 1983, TIS1 + ' · “The Disciples admire the Buildings of the Temple”');
const PROPH = mk('tv_prophecy', 2600, 1606, TIS1 + ' · “The Prophecy of the destruction of the Temple”');
const FEAST = mk('tv_feast', 2600, 2012, TIS1 + ' · “Mary Magdalene’s box of very precious ointment”');
const NIGHT = mk('tv_night', 2187, 2206, TIS1 + ' · “Christ going to the Mount of Olives at night”');
const RBETH = mk('rb_bethany', 2528, 1232, ROB + ' · Jerusalem, from the road leading to Bethany');
const RSOUTH = mk('rb_south', 2432, 1184, ROB + ' · Jerusalem from the South');

const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;
type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, vh: number, credit: string, at = 0): D => ({ clip, at, vh, credit });
const ft = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to, mode: 'fit', y: 900 });
const cv = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to });
const FN1 = cl('fNight1.mp4', 734, MC + ' · night scene'), FN2 = cl('fNight2.mp4', 738, MC + ' · night journey'), FGATE = cl('fGate.mp4', 720, MC + ' · a city gate');
const FJARS = cl('fJars.mp4', 720, MC + ' · a feast with jars'), KHALL = cl('kHall.mp4', 814, KK + ' · Jesus and a kneeling follower'), KCOL = cl('kColumns.mp4', 814, KK + ' · a columned hall'), KSTAIRS = cl('kStairs.mp4', 814, KK + ' · a great staircase');
L(0, [ft(FOOL, [.5, .5, 1.0], [.5, .5, 1.25]), ft(DOOR, [.5, .4, 1.0], [.5, .55, 1.25])]);
L(1, [ft(WISE, [.5, .5, 1.0], [.5, .5, 1.25]), FN1]);
L(2, [ft(FOOL, [.5, .5, 1.0], [.5, .5, 1.3])]);
L(3, [ft(BETR, [.5, .35, 1.0], [.5, .6, 1.3]), FN2]);
L(4, [cv(WISE, [.92, .5, 1.0], [.08, .5, 1.05])]);
L(5, [ft(NIGHT, [.5, .4, 1.0], [.5, .5, 1.35]), cv(FOOL, [.1, .5, 1.0], [.9, .5, 1.05])]);
L(6, [cv(FOOL, [.9, .5, 1.0], [.4, .5, 1.1])]);
L(7, [cv(WISE, [.6, .5, 1.0], [.2, .5, 1.1]), KHALL]);
L(8, [ft(RSOUTH, [.2, .5, 1.0], [.8, .5, 1.3]), ft(FOOL, [.5, .5, 1.0], [.7, .5, 1.4])]);
L(9, [KSTAIRS, ft(DOOR, [.5, .3, 1.0], [.5, .5, 1.5])]);
L(10, [FGATE, ft(FOOL, [.8, .5, 1.25], [.65, .5, 1.5])]);
L(11, [cv(FEAST, [.5, .4, 1.2], [.55, .55, 1.6]), ft(WOE, [.3, .5, 1.0], [.7, .5, 1.3]), FJARS]);
L(12, [ft(ADMIRE, [.5, .5, 1.0], [.5, .4, 1.3]), cv(FOOL, [.3, .5, 1.0], [.6, .5, 1.06])]);
L(13, [ft(WOE, [.7, .5, 1.1], [.35, .5, 1.5]), KCOL]);
L(14, [ft(PROPH, [.5, .5, 1.0], [.4, .55, 1.3]), ft(MILL, [.5, .5, 1.0], [.5, .5, 1.25])]);
L(15, [cv(NIGHT, [.5, .4, 1.0], [.5, .45, 1.3])]);
L(16, [cv(DOOR, [.5, .3, 1.15], [.5, .55, 1.6])]);
L(17, [ft(RSOUTH, [.5, .5, 1.0], [.5, .5, 1.25])]);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'the lamps'], [A(4), 'the midnight cry'], [A(7), 'the refusal'], [A(9), 'the door'], [A(11), 'the oil'], [A(14), 'the warning']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Matthew 25 · The Ten Virgins</div>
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






const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'locked'), 18, 6], [wt(0, 'why'), 14, 6], [wt(1, 'five'), 12, 6], [wt(2, 'oil'), 12, 6], [wt(4, 'slept'), 12, 6], [wt(5, 'midnight'), 22, 6], [wt(6, 'gone'), 14, 6], [wt(7, 'no'), 18, 6], [wt(8, 'dark'), 16, 6], [wt(9, 'door'), 24, 6], [wt(10, 'know'), 22, 6], [wt(11, 'oil'), 12, 6], [wt(12, 'wicked'), 14, 6], [wt(13, 'rejection'), 14, 6], [wt(15, 'watch'), 16, 6], [wt(16, 'borrowed'), 14, 6], [A(LAST), 14, 6]];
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
    {T(t, .25, wt(0, 'five', -.1, 1), ['FIVE WENT IN'], 104, ['g'], 'up')}
    {T(t, wt(0, 'five', -.1, 1), wt(0, 'and', -.1), ['FIVE WERE', 'LOCKED OUT'], 110, ['g', 'r'])}
    {T(t, wt(0, 'and', -.1), wt(0, 'why', -.1), ['THE WISE', 'REFUSED TO SHARE'], 84, ['g', 'c'])}
    {T(t, wt(0, 'why', -.1), NX(0), ['WHY?'], 140, ['r'])}
    {CHIP(t, wt(0, 'why', -.1), NX(0), 'MATTHEW 25:1–13')}
    {T(t, A(1), wt(1, 'five', -.1), ['TEN VIRGINS', 'WITH LAMPS'], 92, ['g', 'c'], 'up')}
    {T(t, wt(1, 'five', -.1), wt(1, 'five', -.1, 1), ['FIVE WISE'], 118, ['g'])}
    {T(t, wt(1, 'five', -.1, 1), NX(1), ['FIVE FOOLISH'], 112, ['r'])}
    {CHIP(t, A(1), NX(1), 'MATTHEW 25:1–2')}
    {T(t, A(2), wt(2, 'wise', -.1), ['THE FOOLISH:', 'NO OIL'], 100, ['c', 'r'], 'up')}
    {T(t, wt(2, 'wise', -.1), NX(2), ['THE WISE:', 'EXTRA OIL'], 100, ['c', 'g'])}
    {CHIP(t, A(2), NX(2), 'MATTHEW 25:3–4')}
    {T(t, A(3), wt(3, 'night', -.1), ['MANY COMMENTATORS', 'PICTURE A CUSTOM'], 76, ['c', 'g'], 'up')}
    {T(t, wt(3, 'night', -.1), NX(3), ['A NIGHT PROCESSION', 'WITH TORCHES'], 80, ['g', 'c'])}
    {T(t, A(4), wt(4, 'all', -.1), ['THE GROOM', 'IS LATE'], 104, ['g', 'r'], 'up')}
    {T(t, wt(4, 'all', -.1), NX(4), ['ALL TEN', 'FELL ASLEEP'], 100, ['g', 'c'])}
    {CHIP(t, A(4), NX(4), 'MATTHEW 25:5')}
    {T(t, A(5), wt(5, 'behold', -.1), ['MIDNIGHT'], 130, ['r'], 'slam')}
    {T(t, wt(5, 'behold', -.1), NX(5), ['“BEHOLD, THE', 'BRIDEGROOM', 'COMETH”'], 80, ['c', 'g', 'g'])}
    {CHIP(t, A(5), NX(5), 'MATTHEW 25:6')}
    {T(t, A(6), wt(6, 'give', -.1), ['THEY TRIM', 'THEIR LAMPS'], 96, ['g', 'c'], 'up')}
    {T(t, wt(6, 'give', -.1), NX(6), ['“GIVE US OF', 'YOUR OIL”'], 100, ['g', 'r'])}
    {CHIP(t, A(6), NX(6), 'MATTHEW 25:7–8')}
    {T(t, A(7), wt(7, 'not', -.1), ['THE WISE', 'SAY NO'], 112, ['g', 'r'], 'slam')}
    {T(t, wt(7, 'not', -.1), wt(7, 'go', -.1), ['“LEST THERE BE', 'NOT ENOUGH”'], 84, ['c', 'g'])}
    {T(t, wt(7, 'go', -.1), NX(7), ['“GO RATHER TO', 'THEM THAT SELL”'], 80, ['c', 'g'])}
    {CHIP(t, A(7), NX(7), 'MATTHEW 25:9')}
    {T(t, A(8), wt(8, 'ulrich', -.1), ['COLD?'], 140, ['r'], 'slam')}
    {T(t, wt(8, 'ulrich', -.1), wt(8, 'split', -.1), ['ULRICH LUZ:', 'A TORCH BURNED', 'TWO HOURS AT MOST'], 66, ['c', 'g', 'g'])}
    {T(t, wt(8, 'split', -.1), NX(8), ['SPLIT THE OIL:', 'ALL TEN GO DARK'], 84, ['c', 'r'])}
    {T(t, A(9), wt(9, 'ready', -.1), ['WHILE THEY', 'WERE AWAY'], 92, ['c', 'g'], 'up')}
    {T(t, wt(9, 'ready', -.1), wt(9, 'and', -.1), ['THE READY', 'WENT IN'], 96, ['g', 'c'])}
    {T(t, wt(9, 'and', -.1), NX(9), ['THE DOOR', 'WAS SHUT'], 124, ['g', 'r'], 'slam')}
    {CHIP(t, wt(9, 'and', -.1), NX(9), 'MATTHEW 25:10')}
    {T(t, A(10), wt(10, 'lord', -.1), ['TOO LATE'], 124, ['r'], 'slam')}
    {T(t, wt(10, 'lord', -.1), wt(10, 'he', -.1), ['“LORD, LORD,', 'OPEN TO US”'], 90, ['c', 'g'])}
    {T(t, wt(10, 'he', -.1), NX(10), ['“I KNOW', 'YOU NOT”'], 124, ['g', 'r'], 'slam')}
    {CHIP(t, A(10), NX(10), 'MATTHEW 25:11–12')}
    {T(t, A(11), wt(11, 'chrysostom', -.1), ['WHAT IS', 'THE OIL?'], 104, ['g', 'r'], 'slam')}
    {T(t, wt(11, 'chrysostom', -.1), wt(11, 'gregory', -.1), ['CHRYSOSTOM:', 'MERCY & ALMS'], 84, ['g', 'c'])}
    {CHIP(t, wt(11, 'chrysostom', -.1), wt(11, 'gregory', -.1), 'HOMILY 78 ON MATTHEW')}
    {T(t, wt(11, 'gregory', -.1), wt(11, 'luther', -.1), ['GREGORY THE GREAT:', 'GOOD DEEDS'], 72, ['g', 'c'])}
    {T(t, wt(11, 'luther', -.1), NX(11), ['LUTHER:', 'FAITH'], 108, ['g', 'c'])}
    {T(t, A(12), wt(12, 'not', -.1), ['“FOOLISH”: THE', 'BUILDER’S WORD'], 80, ['g', 'c'], 'up')}
    {CHIP(t, A(12), wt(12, 'not', -.1), 'MATTHEW 7:26')}
    {T(t, wt(12, 'not', -.1), wt(12, 'just', -.1), ['NOT', 'WICKED'], 112, ['g', 'c'])}
    {T(t, wt(12, 'just', -.1), NX(12), ['JUST', 'NOT READY'], 112, ['g', 'r'])}
    {T(t, A(13), wt(13, 'some', -.1), ['“LORD, LORD”', 'ECHOES MATTHEW 7'], 84, ['g', 'c'], 'up')}
    {CHIP(t, A(13), wt(13, 'some', -.1), 'MATTHEW 7:21–23')}
    {T(t, wt(13, 'some', -.1), wt(13, 'not', -.1, 1), ['“I KNOW YOU NOT”', 'A FORMULA OF', 'REJECTION'], 72, ['g', 'c', 'r'])}
    {T(t, wt(13, 'not', -.1, 1), NX(13), ['NOT A CLAIM', 'THEY NEVER MET'], 84, ['g', 'r'])}
    {T(t, A(14), wt(14, 'and', -.1), ['AFTER', '“WATCH THEREFORE”'], 78, ['c', 'g'], 'up')}
    {CHIP(t, A(14), wt(14, 'and', -.1), 'MATTHEW 24:42')}
    {T(t, wt(14, 'and', -.1), NX(14), ['THEN: TALENTS,', 'SHEEP & GOATS'], 84, ['c', 'g'])}
    {CHIP(t, wt(14, 'and', -.1), NX(14), 'MATTHEW 25')}
    {T(t, A(15), NX(15), ['“WATCH', 'THEREFORE”'], 120, ['g', 'r'], 'slam')}
    {CHIP(t, A(15), NX(15), 'MATTHEW 25:13')}
    {T(t, A(16), wt(16, 'what', -.1), ['CRUEL DOOR', 'OR WARNING?'], 92, ['g', 'r'], 'up')}
    {T(t, wt(16, 'what', -.1), NX(16), ['WHAT CAN NEVER', 'BE BORROWED?'], 88, ['c', 'g'])}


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
  <Shot t={1} t0={0} t1={2} pic={FOOL} mode="fit" from={[.5, .5, 1.0]} y={1280} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 29%, rgba(4,4,9,.86) 38%, rgba(4,4,9,.45) 47%, rgba(4,4,9,0) 58%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 385, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>MATTHEW 25 · THE TEN VIRGINS</div>
  <div style={{ ...abs(60, 445, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>THE DOOR</div>
  <div style={{ ...abs(60, 575, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>WAS SHUT</div>
  <div style={{ ...abs(40, 725, 1000), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 62, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>FIVE WERE LOCKED OUT</div>
  <div style={{ ...abs(90, 830, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 46, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>why wouldn’t the wise share their oil?</div>
</AbsoluteFill>;
