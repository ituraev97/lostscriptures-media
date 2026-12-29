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
const M2 = 'The King of Kings (1927)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const T48 = mk('t48', 3176, 2097, TIL + ' · “The Tribute Money” (Luke 20, Caesar’s coin: stand-in plate for a tax scene)');
const T20 = mk('t20', 2533, 1614, TIL + ' · “Jesus stilling the tempest” (stand-in plate: a boat on the lake)');
const T74 = mk('t74', 926, 2205, TIL + ' · “Jesus walking on the Sea” (stand-in plate)');
const T77 = mk('t77', 969, 2166, TIL + ' · “Saint Peter walks on the Sea” (Matthew 14, stand-in plate for Peter)');
const T78 = mk('t78', 2568, 1821, TIL + ' · “Ye seek me because ye did eat of the Loaves” (stand-in plate: Jesus on the shore of the lake)');
const T82 = mk('t82', 2562, 1670, TIL + ' · “The Pharisees and Sadducees come to tempt Jesus” (stand-in plate: men in a debate)');
const T90 = mk('t90', 2594, 1539, TIL + ' · “The Charge to Saint Peter” (Matthew 16)');
const T69 = mk('t69', 2563, 1709, TIL + ' · “The Miracle of the Loaves and Fishes” (stand-in plate: Galilee hillside)');
const G294 = mk('g294', 1883, 2542, GAL + ' · “Jesus and the Tribute Money” (Mark 12, Caesar’s coin: stand-in plate for a tax scene)');
const G258 = mk('g258', 1883, 2542, GAL + ' · “Christ among the Doctors” (stand-in plate: scholars and elders)');
const G262 = mk('g262', 1883, 2542, GAL + ' · “Jesus healing the Sick” (stand-in plate: a crowd)');
const S432 = mk('s432', 4060, 2855, SCH + ' · “Jesus schläft während des Sturmes” (stand-in plate: fishermen’s boat on the lake)');
const S440 = mk('s440', 4060, 2855, SCH + ' · “Jesus hält den sinkenden Petrus über dem Meere” (Matthew 14, stand-in plate for Peter)');
const S442 = mk('s442', 4060, 2855, SCH + ' · “Die Verklärung Jesu” (Matthew 17:1-8, the scene just before the tax story)');
const S452 = mk('s452', 4060, 2855, SCH + ' · “Das Gleichnis vom Pharisäer und dem Zöllner” (stand-in plate: a tax collector)');
const S436 = mk('s436', 4060, 2563, SCH + ' · “Die Aussendung der zwölf Apostel” (the Twelve)');
const S408 = mk('s408', 4060, 2563, SCH + ' · “Jesu erste Jünger” (stand-in plate: Jesus and fishermen disciples)');
const S430 = mk('s430', 4060, 2563, SCH + ' · “Jesus und die Sünderin” (stand-in plate: Jesus at a table)');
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
const F1 = (at: number, mx = 3) => mc('f1.mp4', 734, M1 + ' · film still, stand-in: travellers on a hillside at night', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 720, M1 + ' · film still, stand-in: men at a table', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 728, M1 + ' · film still, stand-in: a robed man in a crowd', at, mx), F8 = (at: number, mx = 3) => mc('f8.mp4', 814, M2 + ' · film still, stand-in: a vast crowd', at, mx);
L(0, [ft(S432, [.3, .5, 1.0], [.7, .45, 1.5], 2.1), ft(T48, [.2, .5, 1.0], [.8, .5, 1.5], 2.1), ft(S408, [.8, .35, 1.2], [.3, .4, 1.5])]);
L(1, [ft(R152, [.3, .5, 1.0], [.7, .5, 1.3], 2.4), F2(0, 2.4), ft(G294, [.5, .3, 1.0], [.5, .6, 1.0])]);
L(2, [ft(S452, [.8, .4, 1.0], [.3, .5, 1.5], 2.3), ft(G258, [.5, .5, 1.0], [.5, .4, 1.5], 2.2), ft(R161, [.2, .5, 1.0], [.8, .5, 1.3])]);
L(3, [ft(T90, [.3, .4, 1.0], [.7, .5, 1.5], 2.6), ft(S436, [.5, .4, 1.0], [.4, .35, 1.8], 2.6), ft(G294, [.3, .45, 1.6], [.6, .45, 1.6], 2.6), ft(T82, [.7, .5, 1.0], [.3, .5, 1.5])]);
L(4, [ft(S430, [.4, .5, 1.1], [.8, .5, 1.6], 2.0), ft(T82, [.4, .5, 1.5], [.7, .5, 1.5])]);
L(5, [ft(G294, [.5, .3, 1.4], [.5, .5, 1.7], 2.5), F1(0, 2.5)]);
L(6, [ft(R155, [.2, .5, 1.0], [.8, .5, 1.4], 2.2), ft(T20, [.3, .5, 1.0], [.7, .5, 1.5], 2.2), ft(S432, [.7, .5, 1.1], [.3, .5, 1.6])]);
L(7, [ft(S408, [.3, .4, 1.1], [.8, .4, 1.6], 2.2), F3(0, 2.2), ft(T48, [.3, .6, 1.5], [.5, .55, 2.0])]);
L(8, [ft(T48, [.5, .6, 2.2], [.3, .7, 2.2], 1.9), ft(S452, [.3, .5, 1.8], [.4, .5, 2.2], 1.9), ft(R161, [.8, .5, 1.0], [.3, .55, 1.3])]);
L(9, [ft(T78, [.5, .4, 1.0], [.6, .55, 1.5], 2.1), ft(R155, [.8, .5, 1.0], [.3, .5, 1.3], 2.1), F1(0, 2.1), ft(T74, [.5, .3, 1.0], [.5, .7, 1.0])]);
L(10, [ft(G258, [.5, .35, 1.4], [.5, .6, 1.4], 2.7), ft(S442, [.5, .45, 1.0], [.5, .4, 1.5], 2.7), ft(T82, [.3, .5, 1.1], [.7, .5, 1.5])]);
L(11, [ft(R152, [.7, .5, 1.0], [.3, .5, 1.5], 2.8), F8(0, 2.8), ft(S436, [.7, .4, 1.1], [.3, .4, 1.6], 2.8), ft(G262, [.5, .5, 1.1], [.5, .4, 1.6])]);
L(12, [ft(T48, [.3, .45, 1.2], [.7, .5, 1.5], 1.9), F1(0, 1.9)]);
L(13, [ft(S440, [.5, .4, 1.0], [.4, .5, 1.5], 2.6), ft(R155, [.5, .5, 1.0], [.6, .5, 1.2])]);
L(14, [ft(T20, [.5, .5, 1.0], [.6, .5, 1.2])]);
const CH: [number, string][] = [[0, 'the hook'], [A(1), 'capernaum'], [A(2), 'the half shekel'], [A(3), 'the question'], [A(6), 'the fish'], [A(8), 'the stater'], [A(9), 'what is missing'], [A(10), 'why?'], [A(11), 'after AD 70'], [A(13), 'would you go?']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Matthew 17 · Capernaum</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'fish'), 14, 6], [wt(0, 'never'), 18, 6], [wt(4, 'free'), 16, 6], [wt(7, 'money'), 18, 8], [wt(8, 'stater'), 14, 6], [wt(9, 'stops'), 24, 8], [wt(11, 'capitol'), 16, 6], [wt(12, 'pagan'), 20, 8], [A(LAST), 24, 8]];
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
    {T(t, .25, wt(0, 'and', -.1), ['MONEY', 'IN A FISH'], 118, ['g', 'g'], 'up')}
    {T(t, wt(0, 'and', -.1), NX(0), ['MATTHEW NEVER', 'SAYS IT HAPPENED'], 90, ['g', 'r'], 'slam')}
    {CHIP(t, .3, NX(0), 'MATTHEW 17:24–27')}
    {T(t, A(1), wt(1, 'men', -.1), ['CAPERNAUM', 'MATTHEW 17'], 110, ['g', 'c'], 'up')}
    {T(t, wt(1, 'men', -.1), wt(1, 'doth', -.1), ['THE TEMPLE TAX', 'COLLECTORS'], 96, ['g', 'c'])}
    {T(t, wt(1, 'doth', -.1), NX(1), ['“DOTH NOT YOUR', 'MASTER PAY TRIBUTE?”'], 88, ['g', 'r'], 'up')}
    {CHIP(t, A(1), NX(1), 'MATTHEW 17:24')}
    {T(t, A(2), wt(2, 'every', -.1), ['THE HALF', 'SHEKEL'], 120, ['g', 'g'], 'up')}
    {T(t, wt(2, 'every', -.1), NX(2), ['EVERY MAN 20', 'AND OLDER PAID'], 100, ['g', 'c'])}
    {CHIP(t, A(2), NX(2), 'EXODUS 30:11–16')}
    {T(t, A(3), wt(3, 'but', -.1), ['PETER:', '“YES”'], 120, ['g', 'c'], 'slam')}
    {T(t, wt(3, 'but', -.1), wt(3, 'whom', -.1), ['JESUS SPEAKS', 'FIRST'], 110, ['g', 'c'])}
    {T(t, wt(3, 'whom', -.1), NX(3), ['KINGS TAKE TRIBUTE', 'FROM WHOM?'], 92, ['g', 'r'])}
    {CHIP(t, A(3), NX(3), 'MATTHEW 17:25')}
    {T(t, A(4), wt(4, 'and', -.1), ['“OF STRANGERS”'], 110, ['g'], 'up')}
    {T(t, wt(4, 'and', -.1), NX(4), ['“THEN ARE THE', 'CHILDREN FREE”'], 96, ['g', 'g'], 'slam')}
    {CHIP(t, A(4), NX(4), 'MATTHEW 17:26')}
    {T(t, A(5), wt(5, 'and', -.1), ['THE SON OWES', 'THE KING NOTHING'], 96, ['g', 'c'], 'up')}
    {T(t, wt(5, 'and', -.1), wt(5, 'lest', -.1), ['AND YET', 'HE PAYS'], 118, ['g', 'r'], 'slam')}
    {T(t, wt(5, 'lest', -.1), NX(5), ['“LEST WE SHOULD', 'OFFEND THEM”'], 92, ['g', 'c'])}
    {T(t, A(6), wt(6, 'go', -.1), ['THE STRANGE', 'PART'], 110, ['g', 'c'], 'up')}
    {T(t, wt(6, 'go', -.1), wt(6, 'fish', -.1), ['“CAST', 'AN HOOK”'], 118, ['g', 'g'])}
    {T(t, wt(6, 'fish', -.1), NX(6), ['THE FIRST FISH', 'THAT COMES UP'], 96, ['g', 'r'])}
    {CHIP(t, A(6), NX(6), 'MATTHEW 17:27')}
    {T(t, A(7), wt(7, 'find', -.1), ['IN ITS MOUTH'], 118, ['g'], 'up')}
    {T(t, wt(7, 'find', -.1), wt(7, 'that', -.1), ['“A PIECE', 'OF MONEY”'], 120, ['g', 'g'], 'slam')}
    {T(t, wt(7, 'that', -.1), NX(7), ['“FOR ME', 'AND THEE”'], 118, ['g', 'c'])}
    {T(t, A(8), wt(8, 'four', -.1), ['A STATER'], 130, ['g'], 'up')}
    {T(t, wt(8, 'four', -.1), wt(8, 'exactly', -.1), ['FOUR', 'DRACHMAS'], 120, ['g', 'g'], 'slam')}
    {T(t, wt(8, 'exactly', -.1), wt(8, 'jesus', -.1), ['ENOUGH', 'FOR TWO'], 120, ['g', 'r'])}
    {T(t, wt(8, 'jesus', -.1), NX(8), ['JESUS', 'AND PETER'], 120, ['g', 'c'])}
    {T(t, A(9), wt(9, 'never', -.1, 0), ['WHAT MATTHEW', 'LEAVES OUT'], 100, ['g', 'r'], 'up')}
    {T(t, wt(9, 'never', -.1, 0), wt(9, 'never', -.1, 1), ['NEVER SAYS', 'PETER WENT'], 104, ['g', 'c'])}
    {T(t, wt(9, 'never', -.1, 1), wt(9, 'never', -.1, 2), ['NEVER SAYS A', 'FISH WAS CAUGHT'], 92, ['g', 'c'])}
    {T(t, wt(9, 'never', -.1, 2), wt(9, 'story', -.1), ['NEVER SHOWS', 'THE COIN'], 108, ['g', 'r'])}
    {T(t, wt(9, 'story', -.1), NX(9), ['THE STORY', 'JUST STOPS'], 116, ['g', 'r'], 'slam')}
    {T(t, A(10), wt(10, 'jerome', -.1), ['READERS HAVE', 'WONDERED WHY'], 96, ['g', 'c'], 'up')}
    {T(t, wt(10, 'jerome', -.1), wt(10, 'paid', -.1), ['JEROME', 'AND BEDE'], 112, ['g', 'c'])}
    {T(t, wt(10, 'paid', -.1), NX(10), ['HE PAID TO SHOW', 'HE WAS NO', 'TAX REBEL'], 88, ['g', 'r', 'r'])}
    {T(t, A(11), wt(11, 'after', -.1), ['A DARK', 'FUTURE'], 118, ['g', 'r'], 'up')}
    {T(t, wt(11, 'after', -.1), wt(11, 'josephus', -.1), ['AD 70:', 'THE TEMPLE FALLS'], 100, ['g', 'r'])}
    {T(t, wt(11, 'josephus', -.1), wt(11, 'two', -.1), ['JOSEPHUS:', 'VESPASIAN’S ORDER'], 92, ['g', 'c'])}
    {T(t, wt(11, 'two', -.1), wt(11, 'capitol', -.1), ['TWO DRACHMAS', 'A YEAR'], 100, ['g', 'g'])}
    {T(t, wt(11, 'capitol', -.1), NX(11), ['TO THE CAPITOL', 'IN ROME'], 100, ['g', 'r'])}
    {CHIP(t, A(11), NX(11), 'JOSEPHUS · WARS 7.218')}
    {T(t, A(12), wt(12, 'would', -.1), ['THE TAX JESUS', 'CHOSE TO PAY'], 96, ['g', 'c'], 'up')}
    {T(t, wt(12, 'would', -.1), NX(12), ['COLLECTED FOR', 'A PAGAN GOD'], 100, ['g', 'r'], 'slam')}
    {T(t, A(13), wt(13, 'sentence', -.1), ['ONE COIN.', 'ONE FISH.'], 120, ['g', 'g'], 'up')}
    {T(t, wt(13, 'sentence', -.1), wt(13, 'would', -.1), ['A SENTENCE', 'NEVER FINISHED'], 96, ['g', 'r'])}
    {T(t, wt(13, 'would', -.1), NX(13), ['WOULD YOU', 'HAVE GONE?'], 112, ['g', 'r'], 'slam')}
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
  <Shot t={1} t0={0} t1={2} pic={T48} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>MATTHEW 17:27</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>MONEY</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>IN A FISH</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>FOR THE TEMPLE TAX</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>Capernaum · Peter and the stater</div>
</AbsoluteFill>;
