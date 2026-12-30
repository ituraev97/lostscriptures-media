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

const SANS = 'Inter, sans-serif';
export const DUR = Math.ceil((VO_END + 1.9) * 10) / 10;
const pd = ' · public domain';
const SCH = 'Julius Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const GAL = 'Gustave Doré, Bible Gallery (c. 1880)' + pd;
const TIL = 'James Tissot, Life of Our Saviour (1899)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const M1 = 'From the Manger to the Cross (1912)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const T150 = mk('t150', 935, 1761, TIL + ' · “The Prodigal Son” (Luke 15)');
const T153 = mk('t153', 1206, 2217, TIL + ' · “The Return of the Prodigal Son” (Luke 15)');
const T152 = mk('t152', 1296, 1563, TIL + ' · “The Tribunal” (stand-in plate: two robed elders)');
const T140 = mk('t140', 2412, 3346, TIL + ' · “The Pharisee and the Publican” (Luke 18, stand-in plate: a Pharisee)');
const T156 = mk('t156', 2714, 3364, TIL + ' · “The Evil Counsel of Caiaphas” (stand-in plate: Pharisees on the steps)');
const T160 = mk('t160', 2683, 1842, TIL + ' · “Zacchaeus in the Sycamore Tree” (Luke 19, stand-in plate: tax collectors and a crowd)');
const T81 = mk('t81', 2563, 1464, TIL + ' · “Christ reproving the Pharisees” (Luke 11, a dinner in a Pharisee’s house)');
const T82 = mk('t82', 2562, 1683, TIL + ' · “The Pharisees and Sadducees come to tempt Jesus” (stand-in plate: men in a debate)');
const G314 = mk('g314', 1883, 2542, GAL + ' · “The Return of the Prodigal Son” (Luke 15)');
const G318 = mk('g318', 1883, 2542, GAL + ' · “Lazarus and the Rich Man” (Luke 16, stand-in plate: a house with servants at the gate)');
const G322 = mk('g322', 1883, 2542, GAL + ' · “The Pharisee and the Publican” (Luke 18, stand-in plate: a man outside a lit doorway)');
const G310 = mk('g310', 1883, 2542, GAL + ' · “Arrival of the Samaritan at the Inn” (Luke 10, stand-in plate: arrival at a door)');
const S448 = mk('s448', 4060, 2781, SCH + ' · “Gleichnis vom verlornen Sohn” (Luke 15)');
const S452 = mk('s452', 4060, 2781, SCH + ' · “Gleichnis von dem Pharisäer und dem Zöllner” (Luke 18, stand-in plate: a Pharisee)');
const S450 = mk('s450', 4060, 2781, SCH + ' · “Gleichnis von dem reichen Mann und dem armen Lazarus” (Luke 16, stand-in plate: a rich man’s house)');
const S454 = mk('s454', 4060, 2781, SCH + ' · “Die Ehebrecherin vor Christo” (John 8, stand-in plate: Pharisees accusing)');
const S444 = mk('s444', 4060, 2781, SCH + ' · “Jesus in dem Hause der Martha” (Luke 10, stand-in plate: Jesus in a house)');
const S460 = mk('s460', 4060, 2781, SCH + ' · “Maria von Bethanien salbt Jesus” (stand-in plate: a supper)');
const R65 = mk('r65', 2596, 1486, ROB + ' · “Jerusalem from the road leading to Bethany”');
const R77 = mk('r77', 2486, 1523, ROB + ' · “Jerusalem from the South”');
const R192 = mk('r192', 1953, 1503, ROB + ' · “Encampment of the pilgrims at Jericho”');
const R113 = mk('r113', 2782, 1767, ROB + ' · a Holy Land landscape (stand-in plate: a field)');
const R152 = mk('r152', 2220, 1341, ROB + ' · Tiberias on the Sea of Galilee');
const R155 = mk('r155', 2367, 1422, ROB + ' · “Sea of Tiberias, looking towards Bashan”');
const R161 = mk('r161', 2664, 1462, ROB + ' · “The Lake of Tiberias, looking towards Hermon”');
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;
type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number; mx?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => {
  const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), tot = b - a;
  const fixed = defs.reduce((s, d) => s + (d.mx ? Math.min(d.mx, tot / defs.length) : 0), 0), free = defs.filter(d => !d.mx).length;
  const dd = defs.map(d => d.mx ? Math.min(d.mx, tot / defs.length) : (tot - fixed) / Math.max(1, free));
  let c = a; defs.forEach((x, k) => { const d = dd[k]; SH.push({ ...x, t0: c - (k ? .08 : 0), t1: c + d + .08 }); c += d; });
};
const cl = (clip: string, vh: number, credit: string, at = 0, mx = 0): D => ({ clip, at, vh, credit, mx: mx || undefined });
const ft = (pic: Pic, from: Cam, to: Cam, mx = 0): D => ({ pic, from, to, mode: 'fit', y: 900, mx: mx || undefined });
const cv = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to });
const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, cr, at, mx);
const F1 = (at: number, mx = 3) => mc('f1.mp4', 728, M1 + ' · film still, stand-in: a crowd pressing in', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 728, M1 + ' · film still, stand-in: a feast', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 720, M1 + ' · film still, stand-in: a caravan crossing the desert', at, mx), F4 = (at: number, mx = 3) => mc('f4.mp4', 720, M1 + ' · film still, stand-in: travellers on a road', at, mx), F5 = (at: number, mx = 3) => mc('f5.mp4', 724, M1 + ' · film still, stand-in: men in debate', at, mx), F6 = (at: number, mx = 3) => mc('f6.mp4', 724, M1 + ' · film still, stand-in: guests at a table', at, mx), F7 = (at: number, mx = 3) => mc('f7.mp4', 724, M1 + ' · film still, stand-in: a crowd on a hillside', at, mx);
L(0, [ft(T150, [.5, .3, 1.0], [.5, .62, 1.4], 2.0), ft(S448, [.3, .5, 1.0], [.7, .5, 1.6], 1.9), ft(G314, [.5, .3, 1.0], [.5, .6, 1.2])]);
L(1, [F5(0, 2.2), ft(S454, [.7, .4, 1.1], [.3, .4, 1.6], 2.2), ft(T156, [.5, .8, 1.0], [.5, .3, 1.4])]);
L(2, [ft(T150, [.5, .2, 1.6], [.5, .5, 1.9], 2.0), ft(S444, [.5, .5, 1.1], [.3, .5, 1.6], 2.0), ft(R65, [.8, .5, 1.0], [.3, .5, 1.4])]);
L(3, [ft(T152, [.3, .3, 1.2], [.7, .35, 1.5], 2.0), ft(R192, [.3, .5, 1.0], [.7, .55, 1.5], 1.9), ft(T82, [.7, .5, 1.1], [.3, .5, 1.5])]);
L(4, [F3(0, 2.2), ft(R113, [.2, .5, 1.0], [.8, .5, 1.4], 2.2), ft(T150, [.5, .85, 1.8], [.5, .9, 2.0])]);
L(5, [F4(0, 2.4), ft(G314, [.5, .5, 1.0], [.4, .6, 1.5], 2.8), ft(T153, [.5, .5, 1.0], [.6, .6, 1.6])]);
L(6, [ft(S448, [.4, .4, 1.2], [.5, .5, 1.8], 2.4), F6(0, 2.4), ft(G314, [.6, .4, 1.7], [.5, .6, 1.7])]);
L(7, [ft(R113, [.2, .5, 1.0], [.8, .5, 1.4], 2.7), F2(0, 2.7), ft(T152, [.7, .3, 1.2], [.4, .4, 1.5])]);
L(8, [ft(T81, [.3, .5, 1.0], [.7, .5, 1.5], 2.4), ft(G310, [.5, .5, 1.0], [.5, .4, 1.6])]);
L(9, [ft(G322, [.5, .5, 1.0], [.4, .5, 1.5], 2.0), ft(S450, [.5, .5, 1.0], [.6, .5, 1.6], 2.0), F7(0, 2.0)]);
L(10, [ft(T152, [.7, .3, 1.3], [.3, .3, 1.6], 2.0), ft(S452, [.7, .5, 1.0], [.3, .5, 1.6], 2.0), ft(T140, [.5, .3, 1.0], [.5, .6, 1.5])]);
L(11, [ft(S448, [.5, .5, 1.0], [.3, .5, 1.8], 2.5), ft(G314, [.4, .3, 1.4], [.5, .5, 1.8], 2.5), ft(T153, [.5, .6, 1.3], [.5, .4, 1.8])]);
L(12, [ft(G322, [.5, .5, 1.0], [.5, .4, 1.8], 2.2), ft(T152, [.5, .4, 1.0], [.5, .4, 1.4])]);
L(13, [ft(T82, [.5, .4, 1.0], [.6, .5, 1.5], 2.3), ft(S454, [.6, .4, 1.1], [.4, .4, 1.6], 2.3), F5(2.5, 2.4)]);
L(14, [ft(R155, [.2, .5, 1.0], [.8, .5, 1.3], 2.3), ft(S460, [.5, .5, 1.1], [.5, .4, 1.7], 1.8), ft(T160, [.5, .5, 1.0], [.5, .6, 1.2])]);
L(15, [ft(R65, [.2, .5, 1.0], [.8, .5, 1.1])]);
const CH: [number, string][] = [[0, 'the hook'], [A(1), 'the grumbling'], [A(2), 'the request'], [A(4), 'far country'], [A(5), 'the father runs'], [A(7), 'the elder son'], [A(12), 'no ending'], [A(14), 'which one?']];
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
const Counter: React.FC<{ t: number; t0: number; t1: number; n: string; y: number; label: string; fs?: number }> = ({ t, t0, t1, n, y, label, fs = 190 }) => {
  const a = env(t, t0, t1, .2, .3); if (a <= 0) return null;
  return <div style={{ ...abs(SL, y, SR - SL), textAlign: 'center', opacity: a }}>
    <div style={{ position: 'absolute', left: -120, right: -120, top: -60, bottom: -60, background: 'radial-gradient(ellipse at 50% 50%, rgba(4,4,9,.8) 0%, rgba(4,4,9,.5) 45%, rgba(4,4,9,0) 72%)' }} />
    <div style={{ position: 'relative', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: fs, lineHeight: 1, scale: String(lerp(1.4, 1, eout(P(t, t0, t0 + .25)))) }}>{n}</div>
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Luke 15 · the Prodigal Son</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'stopped'), 14, 6], [wt(3, 'dead'), 18, 8], [wt(5, 'ran'), 16, 6], [wt(6, 'alive'), 14, 6], [wt(7, 'angry'), 18, 8], [wt(9, 'twice'), 16, 6], [wt(12, 'stops'), 24, 8], [wt(14, 'you'), 20, 8], [A(LAST), 24, 8]];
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
    {T(t, .25, wt(0, 'and', -.1, 1), ['A FATHER,', 'TWO SONS'], 118, ['g', 'g'], 'up')}
    {T(t, wt(0, 'and', -.1, 1), NX(0), ['JESUS STOPS', 'BEFORE THE ENDING'], 90, ['g', 'r'], 'slam')}
    {CHIP(t, .3, NX(0), 'LUKE 15:11–32')}
    {T(t, A(1), wt(1, 'pharisees', -.1), ['LUKE 15'], 130, ['g'], 'up')}
    {T(t, wt(1, 'pharisees', -.1), wt(1, 'this', -.1), ['THE PHARISEES', 'MUTTER'], 104, ['g', 'r'])}
    {T(t, wt(1, 'this', -.1), NX(1), ['“THIS MAN RECEIVETH', 'SINNERS”'], 84, ['g', 'r'], 'up')}
    {CHIP(t, A(1), NX(1), 'LUKE 15:1–2')}
    {T(t, A(2), wt(2, 'younger', -.1), ['JESUS TELLS', 'A STORY'], 110, ['g', 'c'], 'up')}
    {T(t, wt(2, 'younger', -.1), wt(2, 'father', -.1), ['THE YOUNGER', 'SON'], 116, ['g', 'c'])}
    {T(t, wt(2, 'father', -.1), NX(2), ['“GIVE ME THE', 'PORTION OF GOODS”'], 88, ['g', 'g'], 'slam')}
    {CHIP(t, A(2), NX(2), 'LUKE 15:12')}
    {T(t, A(3), wt(3, 'father', -.1), ['SCHOLAR', 'KENNETH BAILEY'], 100, ['g', 'c'], 'up')}
    {T(t, wt(3, 'father', -.1), NX(3), ['“FATHER, I WISH', 'YOU WERE DEAD”'], 92, ['g', 'r'], 'slam')}
    {T(t, A(4), wt(4, 'son', -.1), ['THE FATHER', 'AGREES'], 112, ['g', 'c'], 'up')}
    {T(t, wt(4, 'son', -.1), wt(4, 'feeding', -.1), ['HE WASTES', 'IT ALL'], 112, ['g', 'c'])}
    {T(t, wt(4, 'feeding', -.1), wt(4, 'for', -.1), ['FEEDING', 'SWINE'], 128, ['g', 'r'], 'slam')}
    {T(t, wt(4, 'for', -.1), NX(4), ['NO LOWER', 'PLACE'], 116, ['g', 'r'])}
    {CHIP(t, A(4), NX(4), 'LUKE 15:13–16')}
    {T(t, A(5), wt(5, 'saw', -.1), ['“A GREAT', 'WAY OFF”'], 112, ['g', 'g'], 'up')}
    {T(t, wt(5, 'saw', -.1), wt(5, 'an', -.1), ['HIS FATHER', 'RAN'], 124, ['g', 'g'], 'slam')}
    {T(t, wt(5, 'an', -.1), wt(5, 'this', -.1), ['OLD MEN DID', 'NOT RUN'], 104, ['g', 'r'])}
    {T(t, wt(5, 'this', -.1), NX(5), ['THIS ONE', 'DID'], 124, ['g', 'g'], 'slam')}
    {CHIP(t, A(5), NX(5), 'LUKE 15:20')}
    {T(t, A(6), wt(6, 'put', -.1), ['THE BEST', 'ROBE'], 120, ['g', 'g'], 'up')}
    {T(t, wt(6, 'put', -.1), wt(6, 'bring', -.1, 1), ['A RING ON', 'HIS HAND'], 108, ['g', 'g'])}
    {T(t, wt(6, 'bring', -.1, 1), wt(6, 'for', -.1), ['THE FATTED', 'CALF'], 116, ['g', 'g'])}
    {T(t, wt(6, 'for', -.1), NX(6), ['“DEAD,', 'AND ALIVE AGAIN”'], 100, ['g', 'g'], 'slam')}
    {CHIP(t, A(6), NX(6), 'LUKE 15:22–24')}
    {T(t, A(7), wt(7, 'he', -.1), ['A SECOND', 'SON'], 118, ['g', 'c'], 'up')}
    {T(t, wt(7, 'he', -.1), wt(7, 'thy', -.1), ['HE HEARS', 'THE MUSIC'], 104, ['g', 'c'])}
    {T(t, wt(7, 'thy', -.1), wt(7, 'and', -.1), ['“THY BROTHER', 'IS COME”'], 100, ['g', 'g'])}
    {T(t, wt(7, 'and', -.1), NX(7), ['ANGRY.', 'WOULD NOT GO IN'], 104, ['g', 'r'], 'slam')}
    {CHIP(t, A(7), NX(7), 'LUKE 15:25–28')}
    {T(t, A(8), wt(8, 'and', -.1), ['THE GUESTS', 'ARE SEATED'], 104, ['g', 'c'], 'up')}
    {T(t, wt(8, 'and', -.1), NX(8), ['HE REFUSES', 'TO ENTER'], 112, ['g', 'r'], 'slam')}
    {T(t, A(9), wt(9, 'goes', -.1), ['THE FATHER LEAVES', 'HIS GUESTS'], 88, ['g', 'c'], 'up')}
    {T(t, wt(9, 'goes', -.1), wt(9, 'twice', -.1), ['GOES OUT.', 'PLEADS.'], 112, ['g', 'g'])}
    {T(t, wt(9, 'twice', -.1), NX(9), ['TWICE IN', 'ONE DAY'], 126, ['g', 'g'], 'slam')}
    {T(t, A(10), wt(10, 'and', -.1), ['“THESE MANY YEARS', 'DO I SERVE THEE”'], 84, ['g', 'c'], 'up')}
    {T(t, wt(10, 'and', -.1), wt(10, 'he', -.1, 2), ['HE WILL NOT', 'SAY “BROTHER”'], 104, ['g', 'r'], 'slam')}
    {T(t, wt(10, 'he', -.1, 2), NX(10), ['“THIS THY', 'SON”'], 126, ['g', 'g'])}
    {CHIP(t, A(10), NX(10), 'LUKE 15:29–30')}
    {T(t, A(11), wt(11, 'for', -.1), ['“SON, THOU ART', 'EVER WITH ME”'], 90, ['g', 'g'], 'up')}
    {T(t, wt(11, 'for', -.1), wt(11, 'and', -.1), ['“THY', 'BROTHER”'], 120, ['g', 'g'], 'slam')}
    {T(t, wt(11, 'and', -.1), wt(11, 'was', -.1, 1), ['ALIVE', 'AGAIN'], 120, ['g', 'g'])}
    {T(t, wt(11, 'was', -.1, 1), NX(11), ['LOST.', 'FOUND.'], 130, ['g', 'g'], 'slam')}
    {CHIP(t, A(11), NX(11), 'LUKE 15:31–32')}
    {T(t, A(12), wt(12, 'not', -.1), ['LUKE', 'STOPS'], 140, ['g', 'r'], 'slam')}
    {T(t, wt(12, 'not', -.1), wt(12, 'did', -.1), ['NOT A WORD:', 'HE WENT IN?'], 100, ['g', 'c'])}
    {T(t, wt(12, 'did', -.1), NX(12), ['DID HE?'], 170, ['r'], 'slam')}
    {T(t, A(13), wt(13, 'older', -.1), ['THE SILENCE', 'IS THE POINT'], 100, ['g', 'c'], 'up')}
    {T(t, wt(13, 'older', -.1), wt(13, 'ending', -.1), ['THE OLDER BROTHER', 'IS THE PHARISEES'], 80, ['g', 'r'])}
    {CHIP(t, wt(13, 'older', -.1), wt(13, 'ending', -.1), 'LUKE 15:2')}
    {T(t, wt(13, 'ending', -.1), NX(13), ['THE ENDING IS', 'THEIRS TO WRITE'], 96, ['g', 'g'], 'slam')}
    {T(t, A(14), wt(14, 'the', -.1), ['LOST', 'FAR AWAY'], 122, ['g', 'c'], 'up')}
    {T(t, wt(14, 'the', -.1), wt(14, 'which', -.1), ['LOST INSIDE', 'THE HOUSE'], 104, ['g', 'r'])}
    {T(t, wt(14, 'which', -.1), NX(14), ['WHICH ONE', 'ARE YOU?'], 120, ['g', 'r'], 'slam')}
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
  <Shot t={1} t0={0} t1={2} pic={G314} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>LUKE 15:11–32</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>THE MISSING</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>ENDING</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>OF THE PRODIGAL SON</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>and the brother who stayed outside</div>
</AbsoluteFill>;
