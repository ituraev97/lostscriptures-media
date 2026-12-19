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
const TL = 'James Tissot, Life of Our Saviour (1899)' + pd;
const TIS = 'James Tissot, Old Testament (1904)' + pd;
const DOR = 'Gustave Doré, Bible Gallery (1880)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const TVINE = mk('t_vine', 1692, 2408, TL + ' · “The Son of the Master of the Vineyard” (a Judean vineyard wall)');
const TFIRST = mk('t_first', 2600, 1957, TL + ' · “The First shall be Last” (Mark 9)');
const TPETER = mk('t_peter', 2584, 1755, TL + ' · “The Charge to Saint Peter” (Matthew 16)');
const TTWELVE = mk('t_twelve', 2597, 1918, TL + ' · “Christ’s Exhortation to the Twelve Apostles”');
const TRICH = mk('t_rich', 2600, 1777, TL + ' · “The Rich Young Man who went away sorrowful” (Matthew 19)');
const TCHILD = mk('t_child', 2600, 1542, TL + ' · “Jesus and the Little Child” (Mark 9)');
const GLEAN = mk('t_glean', 2372, 1590, TIS + ' · “Ruth Gleaning”, field workers');
const WELL = mk('t_well', 2346, 1728, TIS + ' · “The Women at the Well”');
const BARLEY = mk('t_barley', 1102, 1659, TIS + ' · “Ruth Takes Away the Barley”');
const DRUTH = mk('d_ruth', 2080, 2557, DOR + ' · “Ruth and Boaz”, harvesters');
const DCORN = mk('d_corn', 2107, 2593, DOR + ' · “The Disciples Plucking Corn on the Sabbath”');
const RJER = mk('r_jer', 2515, 1178, ROB + ' · Jerusalem from the Mount of Olives');
const RNOR = mk('r_nor', 2397, 934, ROB + ' · Jerusalem from the North');
const RCIT = mk('r_cit', 2456, 1361, ROB + ' · Entrance to the Citadel of Jerusalem');
const FM = 'From the Manger to the Cross (1912)' + pd;
const KK = 'The King of Kings (1927)' + pd;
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
const FMA = cl('fmA.mp4', 720, FM + ' · a crowd in a street');
const FMB = cl('fmB.mp4', 720, FM + ' · a market-place scene');
const FMC = cl('fmC.mp4', 722, FM + ' · a crowd on the road');
const FMD = cl('fmD.mp4', 724, FM + ' · men gathered in a town', 0);
const KKA = cl('kkA.mp4', 814, KK + ' · a carpenter at work');
const KKB = cl('kkB.mp4', 814, KK + ' · a workshop', 1);
const KKC = cl('kkC.mp4', 814, KK + ' · a village crowd');
L(0, [cv(GLEAN, [.3, .5, 1.1], [.55, .5, 1.5]), FMB]);
L(1, [cv(TTWELVE, [.35, .5, 1.1], [.55, .5, 1.6]), cv(TFIRST, [.7, .4, 1.1], [.7, .35, 1.6])]);
L(2, [cv(TVINE, [.5, .3, 1.1], [.45, .5, 1.5]), ft(RJER, [.3, .5, 1.1], [.7, .5, 1.4])]);
L(3, [FMA, ft(RCIT, [.8, .6, 1.2], [.7, .65, 1.7])]);
L(4, [FMD, KKC, cv(BARLEY, [.5, .3, 1.2], [.5, .4, 1.6])]);
L(5, [ft(RNOR, [.3, .5, 1.0], [.75, .5, 1.4])]);
L(6, [cv(WELL, [.72, .5, 1.2], [.7, .45, 1.7]), cv(GLEAN, [.45, .6, 1.2], [.3, .6, 1.6])]);
L(7, [FMC, cv(DCORN, [.5, .45, 1.1], [.5, .35, 1.6]), KKB]);
L(8, [cv(TCHILD, [.3, .5, 1.1], [.7, .5, 1.5]), cv(DRUTH, [.5, .75, 1.2], [.55, .7, 1.7]), cv(TPETER, [.35, .3, 1.2], [.6, .35, 1.7])]);
L(9, [KKA, cv(TTWELVE, [.7, .5, 1.2], [.3, .5, 1.7])]);
L(10, [cv(TVINE, [.3, .75, 1.3], [.5, .55, 1.0]), cv(DCORN, [.4, .35, 1.4], [.5, .3, 1.1])]);
L(11, [cv(TFIRST, [.3, .5, 1.3], [.5, .45, 1.1]), cv(TRICH, [.78, .5, 1.1], [.7, .5, 1.7])]);
L(12, [cv(TTWELVE, [.5, .5, 1.0], [.4, .5, 1.5]), cv(DRUTH, [.35, .35, 1.1], [.4, .5, 1.6]), KKA]);
L(13, [{ pic: RNOR, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.15], y: 900 }]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'Peter asks'], [A(2), 'the hiring'], [A(5), 'the pay'], [A(7), 'the grumble'], [A(9), 'the readings'], [A(11), 'the frame'], [A(12), 'the answer']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Matthew 20 · the laborers in the vineyard</div>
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






const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'fair'), 14, 6], [wt(1, 'peter'), 8, 6], [wt(1, 'last'), 14, 6], [wt(2, 'denarius'), 14, 6], [wt(3, 'noon'), 12, 6], [wt(4, 'hired'), 14, 6], [wt(4, 'pay', 0, 1), 18, 6], [wt(5, 'last'), 14, 6], [wt(6, 'denarius'), 16, 6], [wt(7, 'grumble'), 16, 6], [wt(7, 'equal'), 14, 6], [wt(8, 'wrong'), 16, 6], [wt(8, 'good'), 14, 6], [wt(9, 'god'), 14, 6], [wt(10, 'unrealistic'), 14, 6], [wt(11, 'last'), 14, 6], [wt(11, 'first', 0, 1), 14, 6], [wt(12, 'merit'), 18, 6], [A(LAST), 14, 6]];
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
    {T(t, .25, wt(0, 'is', -.1), ['1 HOUR WORKED', '= A FULL DAY’S PAY'], 84, ['g', 'r'])}
    {T(t, wt(0, 'is', -.1), NX(0), ['IS THAT FAIR?'], 120, ['g'])}
    {CHIP(t, wt(0, 'matthew', -.1), NX(0), 'MATTHEW 20:1–16')}
    {CHIP(t, A(1), wt(1, 'jesus', -.1), 'MATTHEW 19:27')}
    {T(t, A(1), wt(1, 'jesus', -.1), ['PETER ASKS:', '“WHAT SHALL WE HAVE?”'], 70, ['g', 'c'], 'up')}
    {CHIP(t, wt(1, 'jesus', -.1), wt(1, 'then', -.1), 'MATTHEW 19:30')}
    {T(t, wt(1, 'jesus', -.1), wt(1, 'then', -.1), ['“MANY THAT ARE FIRST', 'SHALL BE LAST”'], 70, ['c', 'g'])}
    {T(t, wt(1, 'then', -.1), NX(1), ['THEN, A STORY'], 110, ['g'])}
    {T(t, A(2), wt(2, 'he', -.1), ['AT DAWN,', 'ABOUT 6 AM'], 100, ['g', 'c'], 'up')}
    {CHIP(t, wt(2, 'he', -.1), NX(2), 'MATTHEW 20:2')}
    {T(t, wt(2, 'he', -.1), NX(2), ['1 DENARIUS =', 'A DAY’S WAGE'], 94, ['g', 'c'])}
    {T(t, A(3), wt(3, 'each', -.1), ['9 AM  ·  NOON', '·  3 PM'], 96, ['g', 'c'], 'up')}
    {T(t, wt(3, 'each', -.1), NX(3), ['MEN IDLE IN', 'THE MARKETPLACE'], 86, ['c', 'g'])}
    {T(t, A(4), wt(4, 'because', -.1), ['5 PM', 'ONE HOUR LEFT'], 100, ['g', 'r'])}
    {T(t, wt(4, 'because', -.1), wt(4, 'day', -.1, 1), ['“NO MAN HATH', 'HIRED US”'], 92, ['g', 'c'])}
    {T(t, wt(4, 'day', -.1, 1), NX(4), ['DAY LABORERS:', 'NO HIRE, NO PAY'], 80, ['g', 'r'])}
    {T(t, A(5), NX(5), ['EVENING.', 'LAST PAID FIRST'], 92, ['g', 'c'], 'up')}
    {T(t, A(6), wt(6, 'the', -.1, 1), ['5 PM WORKERS:', '1 DENARIUS'], 86, ['g', 'c'])}
    {T(t, wt(6, 'the', -.1, 1), NX(6), ['THE DAWN CREW', 'EXPECTS MORE'], 86, ['c', 'r'])}
    {T(t, A(7), wt(7, 'these', -.1), ['SAME PAY.', 'THEY GRUMBLE.'], 92, ['g', 'r'])}
    {T(t, wt(7, 'these', -.1), wt(7, 'which', -.1), ['“MADE THEM', 'EQUAL UNTO US”'], 84, ['g', 'c'])}
    {T(t, wt(7, 'which', -.1), NX(7), ['“THE BURDEN AND', 'HEAT OF THE DAY”'], 74, ['c', 'g'])}
    {CHIP(t, A(8), NX(8), 'MATTHEW 20:13–15')}
    {T(t, A(8), wt(8, 'didst', -.1), ['“FRIEND, I DO', 'THEE NO WRONG”'], 80, ['g', 'c'], 'up')}
    {T(t, wt(8, 'didst', -.1), wt(8, 'is', -.1), ['“DIDST NOT THOU', 'AGREE WITH ME?”'], 76, ['c', 'g'])}
    {T(t, wt(8, 'is', -.1), wt(8, 'evil', -.1, 1), ['“IS THINE EYE EVIL,', 'BECAUSE I AM GOOD?”'], 64, ['g', 'c'])}
    {T(t, wt(8, 'evil', -.1, 1), NX(8), ['“EVIL EYE”', '= ENVY'], 104, ['g', 'r'])}
    {T(t, A(9), wt(9, 'joachim', -.1), ['WHAT DID', 'IT MEAN?'], 108, ['g', 'c'], 'up')}
    {T(t, wt(9, 'joachim', -.1), wt(9, 'critics', -.1), ['JOACHIM', 'JEREMIAS'], 100, ['c', 'g'])}
    {T(t, wt(9, 'critics', -.1), wt(9, 'the', -.1), ['JESUS EATS WITH', 'TAX COLLECTORS'], 78, ['g', 'c'])}
    {T(t, wt(9, 'the', -.1), NX(9), ['THE OWNER', 'STANDS FOR GOD'], 88, ['c', 'g'])}
    {T(t, A(10), wt(10, 'the', -.1), ['KLYNE', 'SNODGRASS'], 108, ['c', 'g'], 'up')}
    {T(t, wt(10, 'the', -.1), NX(10), ['UNREALISTIC:', 'MANY HIRINGS,', 'EQUAL PAY'], 80, ['g', 'c', 'c'])}
    {T(t, A(11), wt(11, 'first', -.1), ['MATTHEW’S', 'FRAME'], 104, ['g', 'c'], 'up')}
    {CHIP(t, wt(11, 'first', -.1), wt(11, 'and', -.1), 'MATTHEW 19:30')}
    {T(t, wt(11, 'first', -.1), wt(11, 'and', -.1), ['“THE FIRST SHALL', 'BE LAST”'], 80, ['g', 'c'])}
    {CHIP(t, wt(11, 'and', -.1), NX(11), 'MATTHEW 20:16')}
    {T(t, wt(11, 'and', -.1), NX(11), ['“THE LAST SHALL', 'BE FIRST”'], 80, ['g', 'c'])}
    {T(t, A(12), wt(12, 'peter', -.1), ['WHY THE', 'SAME PAY?'], 108, ['g', 'c'], 'up')}
    {T(t, wt(12, 'peter', -.1), wt(12, 'the', -.1, 1), ['PETER: “WHAT', 'SHALL WE HAVE?”'], 76, ['c', 'g'])}
    {T(t, wt(12, 'the', -.1, 1), wt(12, 'scot', -.1), ['THE OWNER', 'CHOOSES TO GIVE'], 86, ['c', 'g'])}
    {T(t, wt(12, 'scot', -.1), wt(12, 'justice', -.1), ['SCOT', 'MCKNIGHT'], 104, ['c', 'g'])}
    {T(t, wt(12, 'justice', -.1), NX(12), ['A JUSTICE SYSTEM', 'BASED ON MERIT'], 76, ['c', 'g'])}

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
  <Shot t={1} t0={0} t1={2} pic={GLEAN} mode="cover" from={[.55, .5, 1.0]} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.94) 12%, rgba(4,4,9,.82) 34%, rgba(4,4,9,.35) 58%, rgba(4,4,9,0) 68%, rgba(4,4,9,.6) 88%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 385, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>THE LABORERS IN THE VINEYARD</div>
  <div style={{ ...abs(60, 455, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 92, lineHeight: 1.06, whiteSpace: 'nowrap' }}>PAID THE SAME</div>
  <div style={{ ...abs(60, 600, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 60, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>1 HOUR = FULL DAY</div>
  <div style={{ ...abs(90, 720, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 52, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>why did Jesus pay them equally?</div>
</AbsoluteFill>;
