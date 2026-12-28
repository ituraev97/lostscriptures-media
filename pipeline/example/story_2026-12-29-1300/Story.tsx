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
const DORE = 'Gustave Doré, Bible (1866)' + pd;
const GAL = 'Gustave Doré, Bible Gallery (c. 1880)' + pd;
const TIS = 'James Tissot, Old Testament (1904)' + pd;
const TIL = 'James Tissot, Life of Our Saviour (1899)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const M1 = 'From the Manger to the Cross (1912)' + pd;
const M2 = 'The King of Kings (1927)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const S508 = mk('s508', 4015, 2736, SCH + ' · “Die Steinigung Stephani” (stand-in plate: Stephen stoned, Acts 7)');
const S512 = mk('s512', 4015, 2736, SCH + ' · “Sauli Bekehrung” (stand-in plate: Saul struck down, Acts 9)');
const S516 = mk('s516', 4015, 2736, SCH + ' · “Paulus und Barnabas zu Lystra” (Acts 14)');
const S518 = mk('s518', 4015, 2736, SCH + ' · “Paulus lehrt auf dem Marktplatze in Athen” (Paul preaching, Acts 17)');
const S520 = mk('s520', 4015, 2736, SCH + ' · “Paulus nimmt Abschied von den Ephesern” (Paul’s farewell embrace at Miletus, Acts 20:37)');
const S522 = mk('s522', 4015, 2736, SCH + ' · “Pauli Ankunft in Rom” (Paul arrives at Rome, Acts 28)');
const G390 = mk('g390', 1883, 2542, GAL + ' · “Martyrdom of St. Stephen” (stand-in plate: a young man struck down)');
const G394 = mk('g394', 1883, 2542, GAL + ' · “Saul’s Conversion” (stand-in plate: a man struck to the ground)');
const G398 = mk('g398', 1883, 2542, GAL + ' · “Deliverance of St. Peter” (stand-in plate: a night scene)');
const G402 = mk('g402', 1883, 2542, GAL + ' · “Paul at Ephesus” (Paul preaching, Acts 19)');
const G406 = mk('g406', 1883, 2542, GAL + ' · “Paul menaced by the Jews” (Acts 21)');
const G410 = mk('g410', 1883, 2542, GAL + ' · “Paul’s Shipwreck” (Acts 27)');
const B574 = mk('b574', 2608, 3142, DORE + ' · “La Pentecôte” (stand-in plate: a room lit by flames)');
const B564 = mk('b564', 2649, 2984, DORE + ' · “Jésus et ses disciples à Emmaüs” (stand-in plate: dusk)');
const T208 = mk('t208', 1252, 813, TIS + ' · a dead boy on his bed (1 Kings 17, the widow’s son)');
const J146 = mk('j146', 2231, 1879, TIL + ' · “Jesus wept” (John 11)');
const J148 = mk('j148', 2291, 2920, TIL + ' · “The Raising of Lazarus” (John 11, stand-in plate)');
const K30 = mk('k30', 2774, 1379, TIL + ' · “The Raising of Jairus’ Daughter” (Mark 5, stand-in plate)');
const R252 = mk('r252', 1340, 1095, ROB + ' · a harbour on the Syrian coast');
const R258 = mk('r258', 1340, 1154, ROB + ' · a harbour on the Syrian coast (Tyre)');
const R282 = mk('r282', 1422, 1095, ROB + ' · a coastal city and ships (Syria)');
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
const F1 = (at: number, mx = 3) => mc('f1.mp4', 734, M1 + ' · film still, travellers on a hillside at night', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 720, M1 + ' · film still, men at a table by an arched window', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 728, M1 + ' · film still, a crowd pressing around a robed man', at, mx), F7 = (at: number, mx = 3) => mc('f7.mp4', 816, M2 + ' · film still, a mother holding her child', at, mx), F8 = (at: number, mx = 3) => mc('f8.mp4', 814, M2 + ' · film still, a vast crowd', at, mx);
L(0, [ft(G402, [.5, .3, 1.0], [.5, .35, 1.5], 2.8), ft(S518, [.45, .35, 1.1], [.5, .3, 1.7])]);
L(1, [ft(R258, [.3, .5, 1.0], [.7, .5, 1.4], 2.7), ft(R282, [.3, .5, 1.0], [.7, .5, 1.4], 2.7), F1(0, 2.7)]);
L(2, [F8(0, 2.3), ft(B574, [.5, .6, 1.0], [.5, .45, 1.7], 2.3), F3(0, 2.3)]);
L(3, [F2(0, 2.6), ft(G398, [.5, .4, 1.0], [.5, .55, 1.5])]);
L(4, [ft(B574, [.25, .5, 1.5], [.75, .5, 1.5], 3), ft(G394, [.5, .5, 1.0], [.4, .6, 1.5], 3), ft(G390, [.5, .3, 1.0], [.5, .75, 1.6])]);
L(5, [ft(T208, [.5, .5, 1.0], [.5, .5, 1.3])]);
L(6, [ft(T208, [.25, .6, 1.8], [.75, .55, 1.8], 2.7), ft(S522, [.5, .4, 1.1], [.4, .5, 1.6], 2.7), ft(R252, [.3, .5, 1.0], [.7, .5, 1.5])]);
L(7, [ft(S520, [.5, .4, 1.1], [.45, .35, 1.8], 3.1), ft(T208, [.5, .5, 1.1], [.85, .45, 1.7], 3.1), ft(S520, [.8, .7, 1.6], [.2, .5, 1.5])]);
L(8, [ft(G402, [.5, .25, 1.6], [.5, .2, 2.0])]);
L(9, [F2(3, 2.0), ft(B564, [.3, .5, 1.1], [.7, .5, 1.5])]);
L(10, [ft(K30, [.5, .5, 1.0], [.45, .55, 1.6], 2.1), ft(T208, [.5, .7, 1.5], [.4, .7, 1.9])]);
L(11, [F7(0, 2.9), ft(K30, [.75, .6, 1.9], [.7, .5, 2.4], 2.9), ft(S518, [.1, .7, 1.8], [.25, .6, 2.1])]);
L(12, [F8(1, 2.1), ft(S520, [.3, .4, 1.8], [.5, .35, 1.4], 2.1), ft(R258, [.7, .5, 1.1], [.3, .5, 1.5])]);
L(13, [ft(G402, [.5, .5, 1.0], [.6, .4, 1.4], 2.4), ft(B574, [.5, .4, 1.2], [.5, .5, 1.0], 2.4), ft(J148, [.4, .5, 1.1], [.5, .35, 1.6])]);
L(14, [ft(R282, [.3, .5, 1.0], [.7, .5, 1.3])]);
const CH: [number, string][] = [[0, 'the fall'], [A(1), 'troas'], [A(2), 'the lamps'], [A(4), 'the sleep'], [A(5), 'dead'], [A(7), 'the embrace'], [A(10), 'was he dead?'], [A(12), 'alive']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Acts 20 · Eutychus at Troas</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'fell'), 14, 6], [wt(0, 'preacher'), 18, 6], [wt(2, 'lights'), 10, 6], [wt(4, 'fell', 0, 0), 24, 8], [A(5), 26, 8], [wt(6, 'dead'), 14, 6], [wt(7, 'falls'), 14, 6], [wt(8, 'life'), 14, 6], [wt(10, 'nekros'), 20, 6], [wt(11, 'pais'), 14, 6], [wt(12, 'alive'), 18, 6], [A(LAST), 24, 8]];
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
    {T(t, .25, wt(0, 'middle', -.1), ['FELL FROM A', 'THIRD-FLOOR WINDOW'], 92, ['g', 'r'], 'up')}
    {T(t, wt(0, 'middle', -.1), NX(0), ['DURING', 'PAUL’S SERMON'], 108, ['g', 'r'])}
    {CHIP(t, .3, NX(0), 'ACTS 20:7–12')}
    {T(t, A(1), wt(1, 'first', -.1), ['TROAS', 'ASIA MINOR'], 110, ['g', 'c'], 'up')}
    {T(t, wt(1, 'first', -.1), wt(1, 'preaches', -.1), ['FIRST DAY', 'OF THE WEEK'], 100, ['g', 'c'])}
    {T(t, wt(1, 'preaches', -.1), NX(1), ['PREACHING', 'UNTIL MIDNIGHT'], 100, ['g', 'r'])}
    {CHIP(t, A(1), NX(1), 'ACTS 20:6–7')}
    {T(t, A(2), wt(2, 'luke', -.1), ['A PACKED', 'UPPER ROOM'], 104, ['g', 'c'], 'up')}
    {T(t, wt(2, 'luke', -.1), wt(2, 'barclay', -.1), ['“MANY LIGHTS”', 'OIL LAMPS'], 100, ['g', 'c'])}
    {T(t, wt(2, 'barclay', -.1), NX(2), ['BARCLAY:', 'HOT, HEAVY AIR'], 100, ['g', 'r'])}
    {CHIP(t, A(2), NX(2), 'ACTS 20:8')}
    {T(t, A(3), wt(3, 'name', -.1), ['A YOUNG MAN', 'IN THE WINDOW'], 100, ['g', 'c'], 'up')}
    {T(t, wt(3, 'name', -.1), NX(3), ['EUTYCHUS', '= “FORTUNATE”'], 110, ['g', 'g'])}
    {CHIP(t, A(3), NX(3), 'ACTS 20:9')}
    {T(t, A(4), wt(4, 'sunk', -.1), ['A DEEP SLEEP'], 124, ['r'], 'up')}
    {T(t, wt(4, 'sunk', -.1), wt(4, 'fell', -.1), ['SUNK DOWN', 'WITH SLEEP'], 104, ['g', 'c'])}
    {T(t, wt(4, 'fell', -.1), NX(4), ['FELL FROM THE', 'THIRD LOFT'], 108, ['g', 'r'])}
    {T(t, A(5), NX(5), ['TAKEN UP', 'DEAD'], 150, ['g', 'r'], 'slam')}
    {T(t, A(6), wt(6, 'barnes', -.1), ['DEAD.'], 160, ['r'], 'slam')}
    {T(t, wt(6, 'barnes', -.1), wt(6, 'physician', -.1), ['BARNES:', 'KILLED BY THE FALL'], 90, ['g', 'r'])}
    {T(t, wt(6, 'physician', -.1), wt(6, 'we', -.1), ['LUKE WAS', 'A PHYSICIAN'], 100, ['g', 'c'])}
    {T(t, wt(6, 'we', -.1), NX(6), ['“WE”: LUKE WAS', 'IN THAT ROOM'], 92, ['g', 'g'])}
    {CHIP(t, A(6), NX(6), 'ACTS 20:5–10')}
    {T(t, A(7), wt(7, 'falls', -.1), ['PAUL RUNS', 'DOWN'], 108, ['g', 'c'], 'up')}
    {T(t, wt(7, 'falls', -.1), wt(7, 'elijah', -.1), ['HE EMBRACES', 'THE YOUNG MAN'], 96, ['g', 'r'])}
    {T(t, wt(7, 'elijah', -.1), NX(7), ['ELIJAH · 1 KINGS 17', 'ELISHA · 2 KINGS 4'], 82, ['g', 'c'])}
    {T(t, A(8), NX(8), ['“HIS LIFE', 'IS IN HIM”'], 112, ['g', 'g'], 'slam')}
    {CHIP(t, A(8), NX(8), 'ACTS 20:10')}
    {T(t, A(9), NX(9), ['BREAD, THEN', 'TALK TILL DAWN'], 100, ['g', 'c'], 'up')}
    {CHIP(t, A(9), NX(9), 'ACTS 20:11')}
    {T(t, A(10), wt(10, 'nekros', -.1), ['ONLY', 'STUNNED?'], 118, ['g', 'c'], 'up')}
    {T(t, wt(10, 'nekros', -.1), NX(10), ['NEKROS =', 'A CORPSE'], 118, ['g', 'r'])}
    {T(t, A(11), wt(11, 'neeaneeus', -.1), ['HOW OLD', 'WAS HE?'], 118, ['g', 'c'], 'up')}
    {T(t, wt(11, 'neeaneeus', -.1), wt(11, 'verse', -.1), ['NEANIAS =', 'YOUNG MAN'], 100, ['g', 'c'])}
    {T(t, wt(11, 'verse', -.1), NX(11), ['VERSE 12:', 'PAIS = A BOY'], 100, ['g', 'r'])}
    {T(t, A(12), wt(12, 'chrysostom', -.1), ['BROUGHT IN', 'ALIVE'], 112, ['g', 'g'], 'up')}
    {T(t, wt(12, 'chrysostom', -.1), NX(12), ['CHRYSOSTOM:', 'NEVER FORGOTTEN'], 90, ['g', 'c'])}
    {CHIP(t, A(12), NX(12), 'ACTS 20:12')}
    {T(t, A(13), wt(13, 'lamps', -.1), ['A LONG', 'SERMON'], 112, ['g', 'c'], 'up')}
    {T(t, wt(13, 'lamps', -.1), wt(13, 'would', -.1), ['DEATH', 'UNDONE'], 124, ['g', 'g'])}
    {T(t, wt(13, 'would', -.1), NX(13), ['WOULD YOU HAVE', 'STAYED AWAKE?'], 100, ['g', 'r'])}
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
  <Shot t={1} t0={0} t1={2} pic={G402} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>ACTS 20:9</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 132, lineHeight: 1.04, whiteSpace: 'nowrap' }}>FELL DURING</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 112, lineHeight: 1.04, whiteSpace: 'nowrap' }}>PAUL’S SERMON</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 56, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>“TAKEN UP DEAD”</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>a young man, three floors, one window</div>
</AbsoluteFill>;
