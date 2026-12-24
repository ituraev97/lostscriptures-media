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
const DOR = 'Gustave Doré, Bible (1866)' + pd;
const SCH = 'Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: 'tx_' + n + '.jpg', w, h, bg: 'tx_' + n + '_bg.jpg', credit });
const TO = 'James Tissot, Old Testament (1904)' + pd;
const MC = 'From the Manger to the Cross (1912)' + pd;
const T_WOOD = mk('t_wood', 1702, 2600, TO + ' · “Isaac bears the wood for his sacrifice”');
const T_OFFER = mk('t_offer', 1894, 1671, TO + ' · “The Offering of Abraham”');
const T_PROMISE = mk('t_promise', 1174, 1688, TO + ' · “God renews his promises to Abraham”');
const T_ANGELS = mk('t_angels', 2600, 1816, TO + ' · “Abraham and the three angels”');
const T_SODOM = mk('t_sodom', 2600, 1836, TO + ' · “Abraham sees Sodom in flames”');
const D_GOING = mk('d_going', 2175, 2600, DOR + ' · “Abraham et Isaac se rendant au lieu du sacrifice”');
const D_ANGELS = mk('d_angels', 2103, 2600, DOR + ' · “Abraham reçoit la visite de trois anges”');
const D_HAGAR = mk('d_hagar', 2592, 2600, DOR + ' · “Abraham renvoie Agar”');
const D_DESERT = mk('d_desert', 2175, 2600, DOR + ' · “Agar et Ismaël dans le désert”');
const D_SARAH = mk('d_sarah', 2211, 2600, DOR + ' · “Abraham enterrant Sara”');
const D_LOT = mk('d_lot', 2175, 2600, DOR + ' · “Fuite de Lot”');
const S_108 = mk('s_108', 2600, 2164, SCH + ' · “Die Aufopferung Isaaks”');
const S_96 = mk('s_96', 2600, 2164, SCH + ' · “Abram empfängt die Verheißung”');
const S_98 = mk('s_98', 2600, 2164, SCH + ' · “Abraham empfängt die Verheißung, dass ihm ein Sohn geboren werden soll”');
const S_106 = mk('s_106', 2600, 2164, SCH + ' · “Austreibung Ismaels und seiner Mutter”');
const S_104 = mk('s_104', 2600, 2164, SCH + ' · “Lot flieht aus Sodom”');
const S_110 = mk('s_110', 2600, 2164, SCH + ' · “Elieser wirbt für Isaak um Rebecca”');
const S_160 = mk('s_160', 2600, 2199, SCH + ' · Moses with the tablets');
const R_OMAR = mk('r_omar', 2426, 995, ROB + ' · “The Mosque of Omar, on the ancient site of the Temple”');
const R_BETH = mk('r_beth', 2522, 1103, ROB + ' · “Jerusalem, from the road leading to Bethany”');
const R_SOUTH = mk('r_south', 2426, 1060, ROB + ' · “Jerusalem from the South”');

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
const ft = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to, mode: 'fit', y: 900 });
const cv = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to });
const MC_SH = cl('mc_sheep.mp4', 734, MC + ' · shepherds and a flock of sheep', 0, 3.0), MC_SH2 = cl('mc_sheep.mp4', 734, MC + ' · shepherds and a flock of sheep', 3, 3.0), MC_HI = cl('mc_hill.mp4', 738, MC + ' · figures on a hillside at night', 0, 3.0), MC_CA = cl('mc_camel.mp4', 734, MC + ' · a caravan with camels', 0, 3.0), MC_CA2 = cl('mc_camel.mp4', 734, MC + ' · a caravan with camels', 3, 3.0);

L(0, [ft(T_OFFER, [.5, .45, 1.0], [.45, .35, 1.4]), ft(D_GOING, [.5, .4, 1.0], [.4, .5, 1.5])]);
L(1, [ft(T_WOOD, [.5, .3, 1.0], [.5, .4, 1.3])]);
L(2, [ft(S_96, [.35, .6, 1.0], [.55, .4, 1.5]), ft(T_PROMISE, [.5, .5, 1.0], [.5, .4, 1.3])]);
L(3, [ft(S_98, [.3, .5, 1.1], [.6, .45, 1.5])]);
L(4, [ft(R_OMAR, [.7, .5, 1.0], [.4, .4, 1.6]), ft(R_SOUTH, [.3, .5, 1.0], [.7, .5, 1.4])]);
L(5, [MC_CA, ft(R_BETH, [.3, .5, 1.0], [.7, .5, 1.5]), MC_HI]);
L(6, [ft(T_WOOD, [.5, .25, 1.1], [.5, .6, 1.4]), ft(D_GOING, [.2, .45, 1.5], [.3, .55, 1.3]), MC_SH]);
L(7, [ft(D_GOING, [.75, .55, 1.4], [.7, .45, 1.7]), MC_SH2]);
L(8, [ft(T_OFFER, [.5, .5, 1.0], [.4, .55, 1.5]), ft(S_108, [.3, .3, 1.3], [.4, .4, 1.6])]);
L(9, [ft(S_108, [.75, .2, 1.3], [.65, .25, 1.6]), ft(T_OFFER, [.7, .2, 1.4], [.65, .25, 1.7])]);
L(10, [ft(T_OFFER, [.5, .5, 1.0], [.5, .4, 1.3]), ft(S_108, [.5, .5, 1.0], [.35, .4, 1.4])]);
L(11, [ft(S_108, [.85, .6, 1.6], [.9, .55, 1.9]), ft(T_OFFER, [.1, .5, 1.6], [.15, .45, 1.9])]);
L(12, [ft(R_OMAR, [.5, .5, 1.0], [.6, .45, 1.5]), MC_SH, ft(R_BETH, [.6, .5, 1.1], [.3, .5, 1.5])]);
L(13, [ft(T_ANGELS, [.5, .5, 1.0], [.5, .4, 1.3]), ft(S_98, [.7, .4, 1.3], [.4, .45, 1.5]), ft(D_ANGELS, [.5, .4, 1.0], [.5, .5, 1.3])]);
L(14, [ft(D_LOT, [.5, .45, 1.0], [.5, .55, 1.4]), ft(T_SODOM, [.5, .5, 1.0], [.5, .4, 1.5]), ft(S_104, [.5, .5, 1.0], [.45, .45, 1.5])]);
L(15, [ft(S_108, [.9, .6, 1.8], [.85, .55, 2.0]), ft(S_160, [.5, .5, 1.0], [.4, .35, 1.5]), MC_SH2]);
L(16, [ft(D_SARAH, [.5, .5, 1.0], [.6, .45, 1.4]), ft(T_WOOD, [.5, .6, 1.0], [.5, .4, 1.5])]);
L(17, [ft(D_GOING, [.2, .4, 1.6], [.25, .45, 1.8]), ft(R_OMAR, [.4, .5, 1.2], [.7, .5, 1.5])]);
L(18, [ft(T_WOOD, [.5, .3, 1.0], [.5, .7, 1.4]), ft(S_108, [.9, .55, 1.8], [.85, .5, 2.0]), MC_CA2]);
L(19, [ft(D_ANGELS, [.5, .4, 1.0], [.5, .35, 1.3]), ft(T_OFFER, [.5, .5, 1.0], [.5, .4, 1.2])]);
L(20, [ft(D_GOING, [.5, .5, 1.0], [.5, .45, 1.2])]);
const CH: [number, string][] = [[0, 'the command'], [A(2), 'the test'], [A(5), 'the mountain'], [A(8), 'the knife'], [A(11), 'the ram'], [A(13), 'the meaning'], [A(16), 'two readings']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Genesis 22 · the test</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'burnt'), 18, 6], [wt(1, 'ask'), 16, 6], [wt(2, 'tempt'), 14, 6], [wt(3, 'years'), 12, 6], [wt(4, 'moriah'), 16, 6], [wt(5, 'third'), 14, 6], [wt(6, 'lamb'), 20, 6], [wt(7, 'provide'), 14, 6], [wt(8, 'knife'), 22, 6], [wt(9, 'lay'), 22, 6], [wt(10, 'know'), 16, 6], [wt(11, 'ram'), 18, 6], [wt(12, 'provide'), 14, 6], [wt(13, 'test'), 14, 6], [wt(14, 'wall'), 18, 6], [wt(15, 'redeem'), 16, 6], [wt(16, 'dead'), 16, 6], [wt(17, 'consented'), 12, 6], [wt(18, 'rosh'), 12, 6], [wt(19, 'trust'), 14, 6], [A(LAST), 14, 6]];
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
    {T(t, .25, NX(0), ['GOD ASKED', 'FOR HIS SON'], 104, ['g', 'r'], 'up')}
    {CHIP(t, .3, NX(0), 'GENESIS 22:2')}
    {T(t, A(1), NX(1), ['WHY?'], 170, ['r'])}
    {T(t, A(2), wt(2, 'tempt', -.1), ['GENESIS 22'], 130, ['g'], 'up')}
    {T(t, wt(2, 'tempt', -.1), wt(2, 'means', -.1), ['“GOD DID TEMPT', 'ABRAHAM”'], 92, ['g', 'c'])}
    {T(t, wt(2, 'means', -.1), NX(2), ['“TEMPT”', '= TEST'], 120, ['g', 'r'])}
    {T(t, A(3), NX(3), ['25 YEARS', 'OF WAITING'], 104, ['g', 'c'], 'up')}
    {T(t, A(4), wt(4, 'second', -.1), ['THE LAND', 'OF MORIAH'], 104, ['g', 'c'], 'up')}
    {T(t, wt(4, 'second', -.1), NX(4), ['2 CHRONICLES 3:1', 'JERUSALEM'], 88, ['c', 'g'])}
    {T(t, A(5), wt(5, 'third', -.1), ['EARLY', 'IN THE MORNING'], 100, ['g', 'c'], 'up')}
    {T(t, wt(5, 'third', -.1), NX(5), ['THE THIRD DAY'], 110, ['g'])}
    {T(t, A(6), wt(6, 'behold', -.1), ['ISAAC CARRIES', 'THE WOOD'], 96, ['g', 'c'], 'up')}
    {T(t, wt(6, 'behold', -.1), NX(6), ['“WHERE IS', 'THE LAMB?”'], 112, ['g', 'r'])}
    {T(t, A(7), NX(7), ['“GOD WILL PROVIDE', 'HIMSELF', 'A LAMB”'], 80, ['g', 'g', 'c'], 'up')}
    {CHIP(t, A(7), NX(7), 'GENESIS 22:7–8')}
    {T(t, A(8), wt(8, 'takes', -.1), ['THE ALTAR'], 130, ['g'], 'up')}
    {T(t, wt(8, 'takes', -.1), NX(8), ['THE KNIFE'], 150, ['r'])}
    {T(t, A(9), NX(9), ['“LAY NOT', 'THINE HAND', 'UPON THE LAD”'], 92, ['g', 'r', 'g'])}
    {CHIP(t, A(9), NX(9), 'GENESIS 22:11–12')}
    {T(t, A(10), NX(10), ['“NOW I KNOW', 'THAT THOU', 'FEAREST GOD”'], 88, ['g', 'c', 'g'], 'up')}
    {T(t, A(11), NX(11), ['A RAM', 'IN THE THICKET'], 100, ['g', 'c'], 'up')}
    {T(t, A(12), wt(12, 'names', -.1), ['THE LORD', 'WILL PROVIDE'], 100, ['g', 'c'], 'up')}
    {T(t, wt(12, 'names', -.1), NX(12), ['JEHOVAH-JIREH'], 92, ['g'])}
    {T(t, A(13), wt(13, 'scholar', -.1), ['SO WHAT WAS', 'THE TEST?'], 104, ['g', 'r'], 'up')}
    {T(t, wt(13, 'scholar', -.1), NX(13), ['E. A. SPEISER:', 'A COMMAND MEANT', 'TO BE REVOKED'], 78, ['c', 'g', 'r'])}
    {T(t, A(14), wt(14, 'second', -.1), ['CHILD SACRIFICE', 'WAS REAL'], 92, ['r', 'g'], 'up')}
    {T(t, wt(14, 'second', -.1), NX(14), ['2 KINGS 3:27', 'MOAB’S KING'], 100, ['g', 'c'])}
    {T(t, A(15), wt(15, 'law', -.1), ['A RAM,', 'NOT A CHILD'], 104, ['g', 'r'], 'up')}
    {T(t, wt(15, 'law', -.1), wt(15, 'some', -.1), ['“THE FIRSTBORN', 'THOU SHALT', 'REDEEM”'], 80, ['g', 'g', 'c'])}
    {T(t, wt(15, 'some', -.1), NX(15), ['THE SAME RULE,', 'TOLD AS A STORY'], 88, ['c', 'g'])}
    {CHIP(t, wt(15, 'law', -.1), wt(15, 'some', -.1), 'EXODUS 34:20')}
    {T(t, A(16), NX(16), ['HEBREWS 11:19', '“EVEN FROM', 'THE DEAD”'], 88, ['c', 'g', 'r'], 'up')}
    {T(t, A(17), wt(17, 'jewish', -.1), ['JOSEPHUS:', 'ISAAC WAS 25'], 100, ['g', 'c'], 'up')}
    {T(t, wt(17, 'jewish', -.1), NX(17), ['ISAAC', 'CONSENTED'], 108, ['c', 'g'])}
    {T(t, A(18), wt(18, 'jews', -.1), ['CHRISTIANS:', 'THE CROSS'], 100, ['c', 'g'], 'up')}
    {T(t, wt(18, 'jews', -.1), NX(18), ['JEWS:', 'THE RAM’S HORN'], 100, ['c', 'g'])}
    {T(t, A(19), NX(19), ['OBEDIENCE', 'OR TRUST?'], 118, ['g', 'r'], 'up')}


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
  <Shot t={1} t0={0} t1={2} pic={S_108} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>GENESIS 22</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>GOD ASKED</div>
  <div style={{ ...abs(30, 625, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 112, lineHeight: 1.04, whiteSpace: 'nowrap' }}>FOR HIS SON</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>WHY WOULD HE?</div>
  <div style={{ ...abs(90, 885, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“take now thy son, thine only son Isaac”</div>
</AbsoluteFill>;
