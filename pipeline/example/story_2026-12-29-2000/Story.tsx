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
const J69 = mk('j69', 2563, 1709, TIL + ' · “The Miracle of the Loaves and Fishes” (John 6)');
const J70 = mk('j70', 2563, 1916, TIL + ' · “The People seek Christ to make Him a King” (John 6)');
const J78 = mk('j78', 2568, 1821, TIL + ' · “Ye seek me because ye did eat of the Loaves” (John 6)');
const J81 = mk('j81', 2503, 1690, TIL + ' · “Christ reproving the Pharisees” (stand-in plate: men gathered in a hall)');
const J82 = mk('j82', 2562, 1670, TIL + ' · “The Pharisees and Sadducees come to tempt Jesus” (stand-in plate)');
const J90 = mk('j90', 2594, 1539, TIL + ' · “The Charge to Saint Peter” (Matthew 16)');
const J93 = mk('j93', 2652, 1689, TIL + ' · “The First shall be Last” (stand-in plate: Jesus teaching his disciples)');
const J91 = mk('j91', 984, 1059, TIL + ' · “The Pharisees accusing Jesus” (stand-in plate)');
const J77 = mk('j77', 969, 2166, TIL + ' · “Saint Peter walks on the Sea” (Matthew 14, stand-in plate for Peter)');
const J74 = mk('j74', 926, 2205, TIL + ' · “Jesus walking on the Sea” (stand-in plate)');
const JJ67 = mk('jj67', 2717, 2045, TIL + ' · “Judas goes to the Chief Priests” (Mark 14)');
const JJ88 = mk('jj88', 2803, 1332, TIL + ' · “The Lord’s Supper — Judas dipping his hand in the dish”');
const JJ92 = mk('jj92', 2508, 1871, TIL + ' · “The Communion of the Apostles” (Luke 22)');
const JJ94 = mk('jj94', 943, 1600, TIL + ' · “The Departure of Judas” (John 13)');
const K129 = mk('k129', 703, 1471, TIL + ' · “Jesus in the Synagogue” (Luke 4, stand-in plate)');
const K140 = mk('k140', 786, 1708, TIL + ' · “Jesus teaching in the Synagogue” (Matthew 4, stand-in plate)');
const G258 = mk('g258', 1883, 2542, GAL + ' · “Christ among the Doctors” (stand-in plate: scholars and elders)');
const G262 = mk('g262', 1883, 2542, GAL + ' · “Jesus healing the Sick” (stand-in plate: a crowd)');
const G266 = mk('g266', 1883, 2542, GAL + ' · “The Sermon on the Mount” (stand-in plate: Jesus teaching a crowd)');
const S408 = mk('s408', 4060, 2196, SCH + ' · “Jesu erste Jünger” (Jesus and his first disciples)');
const S418 = mk('s418', 4060, 2598, SCH + ' · “Die Heilung des Gichtbrüchigen” (stand-in plate: a crowd with scribes)');
const S424 = mk('s424', 4060, 2344, SCH + ' · “Die Bergpredigt Jesu” (stand-in plate: Jesus teaching)');
const S430 = mk('s430', 4060, 2563, SCH + ' · “Jesus und die Sünderin” (stand-in plate: Jesus at a Pharisee’s table)');
const S436 = mk('s436', 4060, 2489, SCH + ' · “Die Aussendung der zwölf Apostel” (the Twelve)');
const R152 = mk('r152', 2220, 1341, ROB + ' · Tiberias on the Sea of Galilee');
const R155 = mk('r155', 2367, 1422, ROB + ' · “Sea of Tiberias, looking towards Bashan”');
const R149 = mk('r149', 2398, 1416, ROB + ' · a road in Galilee (Cana)');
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
const F1 = (at: number, mx = 3) => mc('f1.mp4', 734, M1 + ' · film still, travellers on a hillside at night', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 720, M1 + ' · film still, men at a table by an arched window', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 728, M1 + ' · film still, a robed man among a crowd', at, mx), F8 = (at: number, mx = 3) => mc('f8.mp4', 814, M2 + ' · film still, a vast crowd', at, mx);
L(0, [ft(K140, [.5, .35, 1.0], [.5, .65, 1.0], 2.6), F3(0, 2.3), ft(K129, [.5, .3, 1.0], [.5, .7, 1.0])]);
L(1, [ft(R152, [.3, .5, 1.0], [.7, .5, 1.3], 2.3), ft(J69, [.2, .4, 1.0], [.8, .5, 1.5], 2.3), ft(J70, [.7, .6, 1.0], [.3, .6, 1.4])]);
L(2, [ft(R155, [.2, .5, 1.0], [.8, .5, 1.4], 2.6), ft(J78, [.7, .3, 1.1], [.4, .4, 1.6], 2.6), ft(G266, [.5, .45, 1.0], [.5, .4, 1.6])]);
L(3, [ft(J91, [.5, .3, 1.0], [.5, .6, 1.0], 2.3), ft(G258, [.5, .5, 1.0], [.5, .4, 1.5])]);
L(4, [ft(S418, [.4, .5, 1.0], [.7, .45, 1.6], 2.5), F3(0, 2.5), ft(K129, [.5, .65, 1.0], [.5, .25, 1.0])]);
L(5, [ft(G258, [.5, .35, 1.4], [.5, .6, 1.4], 2.8), ft(J81, [.5, .4, 1.0], [.3, .5, 1.5], 2.8), F2(0, 2.8)]);
L(6, [ft(J91, [.35, .35, 1.8], [.65, .35, 1.8], 1.9), ft(G262, [.65, .4, 1.6], [.4, .5, 1.3])]);
L(7, [F1(0, 2.5), ft(R149, [.3, .6, 1.0], [.7, .5, 1.3])]);
L(8, [ft(S436, [.5, .4, 1.0], [.5, .35, 1.8], 3.4)]);
L(9, [ft(J77, [.5, .5, 1.0], [.5, .35, 1.0], 2.6), ft(J90, [.3, .4, 1.0], [.7, .5, 1.5])]);
L(10, [ft(JJ92, [.5, .5, 1.0], [.65, .45, 1.5], 2.6), ft(JJ88, [.5, .5, 1.0], [.7, .5, 1.5], 2.6), ft(S430, [.5, .45, 1.0], [.5, .5, 1.5])]);
L(11, [ft(G266, [.5, .45, 1.3], [.5, .4, 1.9], 2.7), ft(J74, [.5, .3, 1.0], [.5, .7, 1.0], 2.7), ft(S424, [.5, .35, 1.0], [.5, .35, 1.7])]);
L(12, [F8(0, 2.6), ft(J91, [.3, .5, 1.5], [.7, .4, 1.5], 2.6), ft(R155, [.8, .5, 1.1], [.3, .5, 1.5], 2.6), ft(G262, [.5, .5, 1.1], [.5, .4, 1.6])]);
L(13, [ft(JJ88, [.4, .5, 1.1], [.8, .4, 1.6], 2.7), ft(JJ94, [.5, .3, 1.0], [.5, .7, 1.0], 2.7), ft(JJ67, [.5, .5, 1.0], [.8, .5, 1.6])]);
L(14, [ft(S408, [.8, .35, 1.4], [.4, .4, 1.4], 1.6), ft(J77, [.5, .65, 1.0], [.5, .4, 1.0])]);
L(15, [ft(R155, [.5, .5, 1.0], [.6, .5, 1.2])]);
const CH: [number, string][] = [[0, 'the saying'], [A(1), 'capernaum'], [A(4), 'the hard saying'], [A(5), 'blood law'], [A(7), 'they left'], [A(9), 'peter'], [A(10), 'two readings'], [A(12), 'the slander'], [A(13), 'judas'], [A(14), 'would you stay?']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>John 6 · Capernaum</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'flesh'), 14, 6], [wt(0, 'blood'), 16, 6], [wt(0, 'away'), 18, 6], [wt(4, 'flesh'), 14, 6], [wt(4, 'blood'), 22, 8], [A(7), 26, 8], [wt(9, 'eternal'), 12, 6], [wt(13, 'judas'), 16, 6], [wt(13, 'betrayed'), 24, 8], [A(LAST), 24, 8]];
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
    {T(t, .25, wt(0, 'jesus', -.1), ['EAT MY FLESH', 'DRINK MY BLOOD'], 100, ['g', 'r'], 'up')}
    {T(t, wt(0, 'jesus', -.1), wt(0, 'almost', -.1), ['SAID IN A', 'SYNAGOGUE'], 110, ['g', 'c'])}
    {T(t, wt(0, 'almost', -.1), NX(0), ['ALMOST EVERYONE', 'WALKED AWAY'], 100, ['g', 'r'])}
    {CHIP(t, .3, NX(0), 'JOHN 6:53–66')}
    {T(t, A(1), wt(1, 'passover', -.1), ['CAPERNAUM', 'JOHN 6'], 110, ['g', 'c'], 'up')}
    {T(t, wt(1, 'passover', -.1), wt(1, 'crowd', -.1), ['PASSOVER', 'IS NEAR'], 110, ['g', 'r'])}
    {T(t, wt(1, 'crowd', -.1), NX(1), ['THE CROWD', 'WANTS BREAD'], 104, ['g', 'c'])}
    {CHIP(t, A(1), NX(1), 'JOHN 6:4')}
    {T(t, A(2), wt(2, 'then', -.1), ['THEIR FATHERS ATE', 'MANNA — AND DIED'], 92, ['g', 'c'], 'up')}
    {T(t, wt(2, 'then', -.1), NX(2), ['“I AM THE', 'LIVING BREAD”'], 112, ['g', 'g'], 'slam')}
    {CHIP(t, A(2), NX(2), 'JOHN 6:48–51')}
    {T(t, A(3), NX(3), ['“HOW CAN THIS MAN', 'GIVE US HIS FLESH?”'], 90, ['g', 'r'], 'up')}
    {CHIP(t, A(3), NX(3), 'JOHN 6:52')}
    {T(t, A(4), wt(4, 'except', -.1), ['HE DOES NOT', 'SOFTEN IT'], 112, ['g', 'c'], 'up')}
    {T(t, wt(4, 'except', -.1), NX(4), ['EAT HIS FLESH', 'DRINK HIS BLOOD'], 100, ['g', 'r'], 'slam')}
    {CHIP(t, A(4), NX(4), 'JOHN 6:53')}
    {T(t, A(5), wt(5, 'god', -.1), ['LEVITICUS 17'], 130, ['g'], 'up')}
    {T(t, wt(5, 'god', -.1), wt(5, 'jewish', -.1), ['GOD FORBIDS', 'EATING BLOOD'], 104, ['g', 'r'])}
    {T(t, wt(5, 'jewish', -.1), NX(5), ['A JEWISH EAR:', 'BEYOND SHOCKING'], 96, ['g', 'c'])}
    {CHIP(t, A(5), NX(5), 'LEVITICUS 17:10–14')}
    {T(t, A(6), NX(6), ['“AN HARD SAYING.', 'WHO CAN HEAR IT?”'], 92, ['g', 'r'], 'up')}
    {CHIP(t, A(6), NX(6), 'JOHN 6:60')}
    {T(t, A(7), NX(7), ['MANY WENT BACK,', 'WALKED NO MORE'], 74, ['g', 'r'], 'slam')}
    {CHIP(t, A(7), NX(7), 'JOHN 6:66')}
    {T(t, A(8), NX(8), ['“WILL YE ALSO', 'GO AWAY?”'], 118, ['g', 'c'], 'slam')}
    {CHIP(t, A(8), NX(8), 'JOHN 6:67')}
    {T(t, A(9), wt(9, 'thou', -.1), ['“LORD, TO WHOM', 'SHALL WE GO?”'], 96, ['g', 'g'], 'up')}
    {T(t, wt(9, 'thou', -.1), NX(9), ['“WORDS OF', 'ETERNAL LIFE”'], 108, ['g', 'c'])}
    {CHIP(t, A(9), NX(9), 'JOHN 6:68 · PETER')}
    {T(t, A(10), wt(10, 'catholic', -.1), ['WHAT DID', 'HE MEAN?'], 124, ['g', 'c'], 'up')}
    {T(t, wt(10, 'catholic', -.1), wt(10, 'many', -.1), ['COMMUNION:', 'CATHOLIC · ORTHODOX'], 86, ['g', 'c'])}
    {T(t, wt(10, 'many', -.1), NX(10), ['BELIEF ITSELF:', 'MANY PROTESTANTS'], 92, ['g', 'c'])}
    {T(t, A(11), wt(11, 'spirit', -.1), ['JOHN 6:63'], 150, ['g'], 'up')}
    {T(t, wt(11, 'spirit', -.1), wt(11, 'flesh', -.1), ['“THE SPIRIT', 'QUICKENETH”'], 108, ['g', 'g'])}
    {T(t, wt(11, 'flesh', -.1), wt(11, 'words', -.1), ['“THE FLESH', 'PROFITETH NOTHING”'], 88, ['g', 'r'])}
    {T(t, wt(11, 'words', -.1), NX(11), ['“THEY ARE', 'SPIRIT”'], 120, ['g', 'c'])}
    {T(t, A(12), wt(12, 'tertullian', -.1), ['OUTSIDERS WERE', 'HORRIFIED TOO'], 100, ['g', 'c'], 'up')}
    {T(t, wt(12, 'tertullian', -.1), wt(12, 'minooshus', -.1), ['TERTULLIAN:', '“MURDER AND EAT', 'A CHILD”'], 82, ['g', 'r', 'r'])}
    {T(t, wt(12, 'minooshus', -.1), NX(12), ['MINUCIUS FELIX:', 'AN INFANT', 'COVERED WITH MEAL'], 76, ['g', 'c', 'r'])}
    {CHIP(t, A(12), NX(12), 'APOLOGY 7 · OCTAVIUS 9')}
    {T(t, A(13), wt(13, 'devil', -.1), ['ONE MORE NAME'], 96, ['g'], 'up')}
    {T(t, wt(13, 'devil', -.1), wt(13, 'judas', -.1), ['“ONE OF YOU', 'IS A DEVIL”'], 108, ['g', 'r'])}
    {T(t, wt(13, 'judas', -.1), wt(13, 'stayed', -.1), ['JUDAS,', 'SON OF SIMON'], 108, ['g', 'c'])}
    {T(t, wt(13, 'stayed', -.1), wt(13, 'betrayed', -.1), ['JUDAS', 'STAYED'], 124, ['g', 'c'], 'slam')}
    {T(t, wt(13, 'betrayed', -.1), NX(13), ['AND BETRAYED', 'HIM'], 112, ['g', 'r'], 'slam')}
    {CHIP(t, A(13), NX(13), 'JOHN 6:70–71')}
    {T(t, A(14), wt(14, 'peter', -.1), ['MANY LEFT OVER', 'ONE SENTENCE'], 96, ['g', 'r'], 'up')}
    {T(t, wt(14, 'peter', -.1), NX(14), ['PETER STAYED.', 'WOULD YOU?'], 108, ['g', 'r'], 'slam')}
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
  <Shot t={1} t0={0} t1={2} pic={JJ92} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>JOHN 6:53</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>EAT MY FLESH</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 100, lineHeight: 1.04, whiteSpace: 'nowrap' }}>DRINK MY BLOOD</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>AND THEY WALKED AWAY</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>Capernaum · the hard saying</div>
</AbsoluteFill>;
