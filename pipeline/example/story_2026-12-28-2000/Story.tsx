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
const TIS = 'James Tissot, Old Testament (1904)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const MC = 'Intolerance (1916)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const T106 = mk('t106', 1615, 2011, TIS + ' · “Jonathan tastes of the honey” (1 Samuel 14:27)');
const T105 = mk('t105', 2391, 1864, TIS + ' · “Saul sacrifices the oxen” (1 Samuel 11)');
const T98 = mk('t98', 2441, 3094, TIS + ' · “Saul meeteth with Samuel” (1 Samuel 9)');
const T102 = mk('t102', 2685, 3185, TIS + ' · “Saul prophesies with the prophets” (1 Samuel 10)');
const S230 = mk('s230', 4015, 2736, SCH + ' · “Samuel salbt den Benjaminiten Saul zum König” (Samuel anoints Saul)');
const S232 = mk('s232', 4015, 2736, SCH + ' · “Saul wird wegen Ungehorsam von Gott verworfen” (Saul rejected for disobedience)');
const S238 = mk('s238', 4015, 2736, SCH + ' · “Saul will David töten” (Saul tries to kill David)');
const S240 = mk('s240', 4015, 2736, SCH + ' · “Jonathan und Davids Freundschaft” (Jonathan and David)');
const S246 = mk('s246', 4015, 2736, SCH + ' · “Saul bei der Wahrsagerin zu Endor” (Saul at Endor, 1 Samuel 28)');
const B438 = mk('b438', 2856, 2659, DORE + ' · “Saül lance son javelot contre David” (Saul hurls his spear at David)');
const B464 = mk('b464', 2752, 2711, DORE + ' · a battle with fallen riders (Chronicles volume)');
const R201 = mk('r201', 2329, 1560, ROB + ' · “Jericho”');
const R213 = mk('r213', 2357, 1521, ROB + ' · “Wilderness of Engedi”');
const R225 = mk('r225', 2329, 1540, ROB + ' · “Askelon”');
const R228 = mk('r228', 1932, 1306, ROB + ' · “Ashdod”');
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
const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, MC + ' · ' + cr, at, mx);
const F1 = (at: number, mx = 3) => mc('f1.mp4', 818, 'a walled city under siege (Babylon set)', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 816, 'towers along a city wall (Babylon set)', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 820, 'a crowd storming a wall (Babylon set)', at, mx), F4 = (at: number, mx = 3) => mc('f4.mp4', 818, 'defenders on a wall under attack', at, mx), F5 = (at: number, mx = 3) => mc('f5.mp4', 818, 'a siege tower at the wall', at, mx), F6 = (at: number, mx = 3) => mc('f6.mp4', 818, 'burning towers', at, mx), F7 = (at: number, mx = 3) => mc('f7.mp4', 812, 'siege towers and a street', at, mx);
L(0, [ft(T106, [.5, .5, 1.0], [.5, .4, 1.4], 2.2), ft(T105, [.5, .45, 1.0], [.5, .35, 1.5])]);
L(1, [ft(S240, [.3, .5, 1.1], [.4, .45, 1.6], 2.2), ft(R213, [.3, .5, 1.0], [.7, .5, 1.5], 2.2), F1(0, 2.2), ft(B464, [.5, .5, 1.0], [.5, .6, 1.5])]);
L(2, [ft(T102, [.5, .4, 1.0], [.5, .5, 1.5], 2.5), ft(T105, [.5, .3, 1.5], [.5, .4, 1.1], 2.5), ft(S232, [.3, .5, 1.2], [.7, .4, 1.6])]);
L(3, [F5(0, 2.4), ft(T106, [.5, .3, 1.2], [.5, .6, 1.7])]);
L(4, [ft(T106, [.5, .5, 1.1], [.55, .68, 2.3], 3.3), ft(S240, [.65, .35, 1.3], [.65, .35, 2.0])]);
L(5, [ft(B438, [.78, .35, 1.3], [.72, .45, 1.8], 2.6), ft(T106, [.15, .55, 1.6], [.25, .5, 1.3], 2.4), ft(R201, [.3, .5, 1.0], [.7, .5, 1.4])]);
L(6, [ft(R228, [.3, .55, 1.0], [.7, .6, 1.5], 2.5), ft(T105, [.5, .85, 1.6], [.5, .8, 1.9], 2.5), F6(0, 2.5)]);
L(7, [ft(S246, [.3, .5, 1.1], [.4, .5, 1.6], 2.7), ft(S232, [.75, .4, 1.4], [.7, .45, 1.8], 2.7), F2(0, 2.7)]);
L(8, [ft(T102, [.5, .7, 1.4], [.4, .6, 1.8], 2.2), ft(T106, [.5, .5, 1.5], [.5, .55, 2.0], 2.2), F4(0, 2.3)]);
L(9, [ft(B438, [.8, .35, 1.6], [.8, .35, 1.9], 2.5), ft(S238, [.3, .5, 1.1], [.6, .5, 1.5])]);
L(10, [ft(T102, [.5, .5, 1.0], [.65, .35, 1.6], 2.3), F3(2, 2.3), ft(S240, [.5, .5, 1.0], [.5, .5, 1.4], 2.3), ft(T106, [.55, .6, 1.3], [.5, .45, 1.1])]);
L(11, [ft(S240, [.5, .5, 1.3], [.5, .45, 1.8])]);
L(12, [ft(S232, [.5, .5, 1.0], [.5, .5, 1.4], 2.5), ft(T98, [.4, .5, 1.0], [.6, .4, 1.4], 2.5), ft(R213, [.7, .5, 1.1], [.3, .5, 1.5], 2.5), ft(S246, [.5, .3, 1.2], [.7, .4, 1.5])]);
L(13, [ft(S230, [.4, .5, 1.1], [.55, .45, 1.6], 2.9), ft(B438, [.6, .5, 1.0], [.65, .5, 1.3])]);
L(14, [F5(0, 2.2), ft(R225, [.3, .5, 1.0], [.7, .5, 1.3])]);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'the cliffs'], [A(2), 'the vow'], [A(3), 'the honey'], [A(6), 'the silence'], [A(8), 'the lot'], [A(10), 'the people']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>1 Samuel 14 · Saul’s rash vow</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'die'), 18, 6], [wt(0, 'honey'), 14, 6], [wt(2, 'cursed'), 22, 6], [wt(4, 'enlightened'), 16, 6], [wt(6, 'blood'), 18, 6], [wt(7, 'die'), 20, 6], [wt(8, 'falls'), 18, 6], [wt(9, 'jonathan'), 24, 8], [wt(10, 'fall'), 14, 6], [wt(11, 'rescued'), 18, 6], [A(LAST), 24, 8]];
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
    {T(t, .25, wt(0, 'son', -.1), ['HE ORDERED', 'HIS OWN SON'], 108, ['g', 'r'], 'up')}
    {T(t, wt(0, 'son', -.1), NX(0), ['TO DIE FOR A', 'SPOONFUL OF HONEY'], 88, ['g', 'r'])}
    {CHIP(t, .3, NX(0), '1 SAMUEL 14:43–44')}
    {T(t, A(1), wt(1, 'cliffs', -.1), ['JONATHAN +', 'ONE ARMOR-BEARER'], 92, ['g', 'c'], 'up')}
    {T(t, wt(1, 'cliffs', -.1), NX(1), ['THE CLIFFS OF', 'MICHMASH'], 108, ['g', 'c'])}
    {CHIP(t, A(1), NX(1), '1 SAMUEL 14:4–15')}
    {T(t, A(2), wt(2, 'vow', -.1), ['GOD SAVES', 'ISRAEL'], 108, ['g', 'c'], 'up')}
    {T(t, wt(2, 'vow', -.1), wt(2, 'cursed', -.1), ['SAUL SWEARS', 'A VOW'], 108, ['g', 'r'])}
    {T(t, wt(2, 'cursed', -.1), NX(2), ['“CURSED BE THE MAN', 'THAT EATETH FOOD”'], 76, ['g', 'r'])}
    {CHIP(t, A(2), NX(2), '1 SAMUEL 14:24')}
    {T(t, A(3), wt(3, 'forest', -.1), ['STARVING'], 130, ['r'], 'up')}
    {T(t, wt(3, 'forest', -.1), NX(3), ['HONEY ON', 'THE GROUND'], 108, ['g', 'c'])}
    {CHIP(t, A(3), NX(3), '1 SAMUEL 14:25–26')}
    {T(t, A(4), wt(4, 'dips', -.1), ['HE NEVER HEARD', 'THE CURSE'], 92, ['g', 'r'], 'up')}
    {T(t, wt(4, 'dips', -.1), wt(4, 'hebrew', -.1), ['A ROD IN', 'THE HONEYCOMB'], 96, ['g', 'c'])}
    {T(t, wt(4, 'hebrew', -.1), NX(4), ['HIS EYES', 'LIGHT UP'], 130, ['g', 'g'])}
    {CHIP(t, A(4), NX(4), '1 SAMUEL 14:27')}
    {T(t, A(5), wt(5, 'warns', -.1), ['ELLICOTT:', 'EXHAUSTION FADED'], 92, ['g', 'c'], 'up')}
    {T(t, wt(5, 'warns', -.1), NX(5), ['“MY FATHER HATH', 'TROUBLED THE LAND”'], 80, ['g', 'r'])}
    {CHIP(t, A(5), NX(5), '1 SAMUEL 14:28–29')}
    {T(t, A(6), wt(6, 'slaughters', -.1), ['THAT EVENING'], 110, ['g'], 'up')}
    {T(t, wt(6, 'slaughters', -.1), wt(6, 'sin', -.1), ['MEAT WITH', 'THE BLOOD'], 108, ['g', 'r'])}
    {T(t, wt(6, 'sin', -.1), NX(6), ['A SIN AGAINST', 'THE LAW'], 100, ['g', 'r'])}
    {CHIP(t, A(6), NX(6), '1 SAMUEL 14:32–33')}
    {T(t, A(7), wt(7, 'swears', -.1), ['GOD DOES NOT', 'ANSWER'], 100, ['g', 'r'], 'up')}
    {T(t, wt(7, 'swears', -.1), wt(7, 'nobody', -.1), ['“HE SHALL', 'SURELY DIE”'], 108, ['g', 'r'])}
    {T(t, wt(7, 'nobody', -.1), NX(7), ['NOBODY', 'SPEAKS'], 120, ['g', 'r'])}
    {CHIP(t, A(7), NX(7), '1 SAMUEL 14:37–39')}
    {T(t, A(8), wt(8, 'falls', -.1), ['THEY CAST', 'LOTS'], 120, ['g', 'c'], 'up')}
    {T(t, wt(8, 'falls', -.1), NX(8), ['THE LOT FALLS', 'ON JONATHAN'], 100, ['g', 'r'])}
    {CHIP(t, A(8), NX(8), '1 SAMUEL 14:41–43')}
    {T(t, A(9), NX(9), ['“THOU SHALT SURELY', 'DIE, JONATHAN”'], 84, ['g', 'r'], 'slam')}
    {CHIP(t, A(9), NX(9), '1 SAMUEL 14:44')}
    {T(t, A(10), wt(10, 'shall', -.1), ['THE PEOPLE', 'CRY OUT'], 108, ['g', 'c'], 'up')}
    {T(t, wt(10, 'shall', -.1), wt(10, 'liveth', -.1), ['“SHALL JONATHAN', 'DIE?”'], 100, ['g', 'c'])}
    {T(t, wt(10, 'liveth', -.1), NX(10), ['NOT ONE HAIR', 'SHALL FALL'], 100, ['g', 'g'])}
    {CHIP(t, A(10), NX(10), '1 SAMUEL 14:45')}
    {T(t, A(11), NX(11), ['THE PEOPLE', 'RESCUED HIM'], 108, ['g', 'g'], 'up')}
    {T(t, A(12), wt(12, 'echoes', -.1), ['JOSEPHUS', 'TELLS IT TOO'], 108, ['g', 'c'], 'up')}
    {T(t, wt(12, 'echoes', -.1), wt(12, 'ellicott', -.1), ['JEPHTHAH’S VOW', 'JUDGES 11'], 100, ['g', 'r'])}
    {T(t, wt(12, 'ellicott', -.1), NX(12), ['SCRUPULOUS,', 'YET CARELESS'], 110, ['g', 'c'])}
    {T(t, A(13), NX(13), ['WOULD YOU HAVE', 'STOPPED HIM?'], 108, ['g', 'r'], 'up')}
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
  <Shot t={1} t0={0} t1={2} pic={T106} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>1 SAMUEL 14:44</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 136, lineHeight: 1.04, whiteSpace: 'nowrap' }}>DIE FOR</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 168, lineHeight: 1.04, whiteSpace: 'nowrap' }}>HONEY</div>
  <div style={{ ...abs(30, 810, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 60, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>THE KING’S OWN SON</div>
  <div style={{ ...abs(90, 895, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“cursed be the man that eateth any food”</div>
</AbsoluteFill>;
