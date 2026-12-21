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
const TIS = 'James Tissot, Old Testament (1904)' + pd;
const SCH = 'Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const TC = 'The Ten Commandments (1923)' + pd;
const MC = 'From the Manger to the Cross (1912)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: 'tx_' + n + '.jpg', w, h, bg: 'tx_' + n + '_bg.jpg', credit });
const JOY = mk('joy', 2600, 1919, TIS + ' · “The Songs of Joy” (Miriam and the women)');
const MIR = mk('mir', 2600, 2183, TIS + ' · “Pharaoh’s daughter receives the mother of Moses”');
const ZIP = mk('zip', 2518, 1750, TIS + ' · “Moses defends Jethro’s daughters”');
const SPEAK = mk('speak', 2600, 2266, TIS + ' · “Moses and Aaron speak to the people”');
const HANDS = mk('hands', 1753, 2600, TIS + ' · “Moses on the mountain during the battle”');
const MOSES = mk('moses', 1798, 2230, TIS + ' · “Moses and the Ten Commandments”');
const TENT = mk('tent', 2470, 1654, TIS + ' · “Jethro and Moses”');
const CLOUD = mk('cloud', 1650, 2420, TIS + ' · “The cloud of smoke on Mount Sinai”');
const QUAIL = mk('quail', 2600, 1788, TIS + ' · “Quails are sent to the Israelites”');
const MANNA = mk('manna', 1525, 1850, TIS + ' · “The gathering of the manna”');
const ROCK = mk('rock', 2470, 1698, TIS + ' · “Moses smiteth the rock in the desert”');
const SRUSH = mk('srush', 2600, 1858, SCH + ' · “Die Rettung Mose”');
const SSTAFF = mk('sstaff', 2600, 1945, SCH + ' · “Aarons Priestertum wird durch den grünenden Stab bestätigt”');
const SINAI = mk('sinai', 2397, 1652, ROB + ' · Sinai, the lower range');
const CONV = mk('conv', 2338, 1652, ROB + ' · Mount Sinai, looking toward the plain');
const PETRA = mk('petra', 1666, 2268, ROB + ' · Petra');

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
const TA = cl('tc1.mp4', 810, TC + ' · the Exodus march'), TB = cl('tc2.mp4', 810, TC + ' · the people on the march'), TCC = cl('tc3.mp4', 810, TC + ' · the people and their animals');
const TD = cl('tcc1760.mp4', 810, TC + ' · Moses lifts his staff', .5), TE = cl('tcc1800.mp4', 810, TC + ' · smoke over the desert', .2), TF = cl('tcc1830.mp4', 810, TC + ' · Moses lifts his staff', 2.2);
const TG = cl('tc5.mp4', 810, TC + ' · the people cry out'), TH = cl('tc7.mp4', 810, TC + ' · the crowd at the water'), TI = cl('tc8.mp4', 810, TC + ' · riders in the desert'), TJ = cl('tcc1620.mp4', 810, TC + ' · people crossing the desert');
const FJ = cl('fJars.mp4', 720, MC + ' · women with water jars');
L(0, [ft(JOY, [.3, .5, 1.0], [.22, .5, 1.45]), ft(SSTAFF, [.82, .5, 1.1], [.82, .5, 1.5]), cv(SPEAK, [.4, .5, 1.0], [.6, .5, 1.1])]);
L(1, [ft(SPEAK, [.4, .5, 1.0], [.5, .5, 1.3]), TB]);
L(2, [ft(ZIP, [.5, .5, 1.0], [.7, .5, 1.35]), cv(SRUSH, [.2, .5, 1.0], [.8, .5, 1.05]), ft(JOY, [.3, .5, 1.25], [.12, .5, 1.6])]);
L(3, [ft(JOY, [.5, .5, 1.0], [.2, .5, 1.5]), TJ]);
L(4, [ft(MOSES, [.5, .3, 1.0], [.5, .25, 1.4]), ft(HANDS, [.5, .5, 1.0], [.5, .35, 1.3])]);
L(5, [ft(CLOUD, [.5, .4, 1.0], [.5, .55, 1.3]), ft(SINAI, [.2, .5, 1.0], [.8, .5, 1.3])]);
L(6, [ft(TENT, [.5, .5, 1.0], [.45, .5, 1.4]), TF, ft(MOSES, [.5, .25, 1.15], [.5, .2, 1.6])]);
L(7, [TE]);
L(8, [ft(SSTAFF, [.85, .45, 1.2], [.85, .55, 1.6]), ft(SPEAK, [.75, .5, 1.2], [.7, .5, 1.6])]);
L(9, [ft(HANDS, [.5, .35, 1.0], [.5, .3, 1.5]), TF]);
L(10, [ft(PETRA, [.5, .5, 1.0], [.5, .4, 1.3]), TI]);
L(11, [TH]);
L(12, [ft(SSTAFF, [.15, .5, 1.1], [.5, .5, 1.3]), TCC, ft(CONV, [.3, .5, 1.0], [.8, .5, 1.25])]);
L(13, [ft(TENT, [.3, .5, 1.1], [.7, .5, 1.5]), cv(CLOUD, [.5, .7, 1.0], [.5, .3, 1.3])]);
L(14, [ft(MIR, [.5, .5, 1.0], [.6, .55, 1.4]), ft(QUAIL, [.5, .5, 1.0], [.5, .5, 1.3])]);
L(15, [ft(SRUSH, [.5, .5, 1.0], [.5, .5, 1.3]), cv(JOY, [.15, .5, 1.0], [.9, .5, 1.1])]);
L(16, [ft(ROCK, [.5, .5, 1.0], [.5, .5, 1.4]), FJ, TJ]);
L(17, [ft(SINAI, [.5, .5, 1.0], [.5, .4, 1.3])]);
L(18, [ft(CONV, [.5, .5, 1.0], [.5, .5, 1.25])]);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'the complaint'], [A(5), 'the summons'], [A(7), 'the verdict'], [A(10), 'the wait'], [A(12), 'Aaron'], [A(14), 'Miriam remembered']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Numbers 12 · Miriam and Aaron</div>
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

const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'struck'), 18, 6], [wt(0, 'free'), 14, 6], [wt(0, 'why'), 14, 6], [wt(2, 'miriam'), 12, 6], [wt(3, 'hath'), 12, 6], [wt(5, 'suddenly'), 20, 6], [wt(6, 'mouth'), 14, 6], [wt(7, 'leprous'), 24, 6], [wt(8, 'alas'), 14, 6], [wt(9, 'heal'), 14, 6], [wt(10, 'seven'), 16, 6], [wt(12, 'why'), 12, 6], [wt(13, 'kindled'), 14, 6], [wt(14, 'remember'), 12, 6], [wt(15, 'sent'), 12, 6], [wt(16, 'water'), 14, 6], [A(LAST), 14, 6]];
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
    {T(t, .25, wt(0, 'her', -.1), ['SHE WAS', 'STRUCK'], 110, ['g', 'r'], 'up')}
    {T(t, wt(0, 'her', -.1), wt(0, 'same', -.1), ['AARON', 'WENT FREE'], 110, ['g', 'c'])}
    {T(t, wt(0, 'same', -.1), wt(0, 'why', -.1), ['SAME SIN'], 130, ['r'])}
    {T(t, wt(0, 'why', -.1), NX(0), ['WHY?'], 140, ['g'])}
    {CHIP(t, wt(0, 'why', -.1), NX(0), 'NUMBERS 12')}
    {T(t, A(1), wt(1, 'because', -.1), ['MIRIAM & AARON', 'VS MOSES'], 92, ['g', 'r'], 'up')}
    {T(t, wt(1, 'because', -.1), NX(1), ['THE CUSHITE', 'WOMAN'], 100, ['c', 'g'])}
    {CHIP(t, A(1), NX(1), 'NUMBERS 12:1')}
    {T(t, A(2), wt(2, 'scholars', -.1), ['ZIPPORAH,', 'OR A SECOND WIFE?'], 84, ['g', 'c'], 'up')}
    {T(t, wt(2, 'scholars', -.1), wt(2, 'the', -.1), ['SCHOLARS', 'STILL ARGUE'], 100, ['c', 'g'])}
    {T(t, wt(2, 'the', -.1), wt(2, 'which', -.1), ['THE HEBREW VERB', 'IS FEMININE'], 78, ['c', 'g'])}
    {T(t, wt(2, 'which', -.1), NX(2), ['MIRIAM', 'COMES FIRST'], 108, ['g', 'r'])}
    {CHIP(t, A(2), NX(2), 'NUMBERS 12:1')}
    {T(t, A(3), wt(3, 'hath', -.1), ['THE REAL', 'COMPLAINT'], 100, ['c', 'g'], 'up')}
    {T(t, wt(3, 'hath', -.1), wt(3, 'hath', -.1, 1), ['“HATH THE LORD', 'SPOKEN ONLY', 'BY MOSES?”'], 80, ['c', 'g', 'g'])}
    {T(t, wt(3, 'hath', -.1, 1), NX(3), ['“NOT ALSO', 'BY US?”'], 112, ['g', 'r'])}
    {CHIP(t, A(3), NX(3), 'NUMBERS 12:2')}
    {T(t, A(4), wt(4, 'text', -.1), ['AND THE LORD', 'HEARD IT'], 98, ['c', 'r'], 'up')}
    {T(t, wt(4, 'text', -.1), NX(4), ['MOSES: “VERY MEEK,', 'ABOVE ALL MEN”'], 72, ['g', 'c'])}
    {CHIP(t, A(4), NX(4), 'NUMBERS 12:2–3')}
    {T(t, A(5), wt(5, 'come', -.1), ['SUDDENLY'], 130, ['r'], 'slam')}
    {T(t, wt(5, 'come', -.1), wt(5, 'cloud', -.1), ['“COME OUT,', 'YE THREE”'], 100, ['g', 'c'])}
    {T(t, wt(5, 'cloud', -.1), NX(5), ['THE CLOUD', 'AT THE DOOR'], 96, ['c', 'g'])}
    {CHIP(t, A(5), NX(5), 'NUMBERS 12:4–5')}
    {T(t, A(6), wt(6, 'with', -.1), ['AARON & MIRIAM', 'CALLED FORWARD'], 78, ['g', 'c'], 'up')}
    {T(t, wt(6, 'with', -.1), wt(6, 'but', -.1), ['PROPHETS:', 'VISIONS'], 100, ['c', 'g'])}
    {T(t, wt(6, 'but', -.1), wt(6, 'why', -.1), ['MOSES:', 'MOUTH TO MOUTH'], 92, ['c', 'g'])}
    {T(t, wt(6, 'why', -.1), NX(6), ['“WHY WERE YE', 'NOT AFRAID?”'], 90, ['g', 'r'])}
    {CHIP(t, A(6), NX(6), 'NUMBERS 12:6–8')}
    {T(t, A(7), wt(7, 'and', -.1), ['THE CLOUD', 'LIFTED'], 100, ['c', 'g'], 'up')}
    {T(t, wt(7, 'and', -.1), NX(7), ['WHITE', 'AS SNOW'], 130, ['g', 'r'], 'slam')}
    {CHIP(t, A(7), NX(7), 'NUMBERS 12:10')}
    {T(t, A(8), wt(8, 'alas', -.1), ['AARON TURNED'], 100, ['c'], 'up')}
    {T(t, wt(8, 'alas', -.1), wt(8, 'let', -.1), ['“ALAS,', 'MY LORD”'], 112, ['g', 'c'])}
    {T(t, wt(8, 'let', -.1), NX(8), ['“LET HER NOT BE', 'AS ONE DEAD”'], 82, ['g', 'r'])}
    {CHIP(t, A(8), NX(8), 'NUMBERS 12:11–12')}
    {T(t, A(9), wt(9, 'heal', -.1), ['MOSES, THE MAN', 'SHE ATTACKED'], 88, ['c', 'g'], 'up')}
    {T(t, wt(9, 'heal', -.1), NX(9), ['“HEAL HER NOW,', 'O GOD”'], 100, ['g', 'c'])}
    {CHIP(t, A(9), NX(9), 'NUMBERS 12:13')}
    {T(t, A(10), wt(10, 'like', -.1), ['SEVEN DAYS', 'OUTSIDE THE CAMP'], 88, ['g', 'r'], 'slam')}
    {T(t, wt(10, 'like', -.1), NX(10), ['LIKE A FATHER', 'WHO SPAT'], 92, ['c', 'g'])}
    {CHIP(t, A(10), NX(10), 'NUMBERS 12:14')}
    {T(t, A(11), NX(11), ['THE PEOPLE', 'WAITED'], 110, ['g', 'c'], 'slam')}
    {CHIP(t, A(11), NX(11), 'NUMBERS 12:15')}
    {T(t, A(12), wt(12, 'some', -.1), ['SO WHY', 'NOT AARON?'], 104, ['c', 'r'], 'slam')}
    {T(t, wt(12, 'some', -.1), wt(12, 'others', -.1), ['SOME: SHE LED,', 'HE FOLLOWED'], 82, ['g', 'c'])}
    {T(t, wt(12, 'others', -.1), NX(12), ['OTHERS: THE HIGH', 'PRIEST STAYS CLEAN'], 74, ['g', 'c'])}
    {T(t, A(13), wt(13, 'it', -.1, 1), ['THE TEXT', 'NEVER SAYS'], 100, ['g', 'r'], 'up')}
    {T(t, wt(13, 'it', -.1, 1), NX(13), ['ANGER KINDLED', 'AGAINST THEM'], 88, ['c', 'g'])}
    {CHIP(t, wt(13, 'it', -.1, 1), NX(13), 'NUMBERS 12:9')}
    {T(t, A(14), wt(14, 'remember', -.1), ['BUT NOT', 'ERASED'], 108, ['c', 'g'], 'up')}
    {T(t, wt(14, 'remember', -.1), NX(14), ['“REMEMBER WHAT', 'THE LORD DID', 'UNTO MIRIAM”'], 72, ['c', 'g', 'g'])}
    {CHIP(t, A(14), NX(14), 'DEUTERONOMY 24:9')}
    {T(t, A(15), wt(15, 'sent', -.1), ['MICAH 6:4'], 100, ['c'], 'up')}
    {T(t, wt(15, 'sent', -.1), NX(15), ['“I SENT BEFORE', 'THEE MOSES, AARON,', 'AND MIRIAM”'], 70, ['g', 'g', 'g'])}
    {T(t, A(16), wt(16, 'rabbinic', -.1), ['KADESH:', 'NO WATER'], 100, ['g', 'r'], 'up')}
    {CHIP(t, A(16), wt(16, 'rabbinic', -.1), 'NUMBERS 20:1–2')}
    {T(t, wt(16, 'rabbinic', -.1), NX(16), ['RABBINIC TRADITION:', 'MIRIAM’S WELL'], 74, ['c', 'g'])}
    {T(t, A(17), NX(17), ['WARNING', 'OR MERCY?'], 118, ['r', 'g'], 'slam')}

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
  <Shot t={1} t0={0} t1={2} pic={JOY} mode="fit" from={[.5, .5, 1.0]} y={1280} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 29%, rgba(4,4,9,.86) 38%, rgba(4,4,9,.45) 47%, rgba(4,4,9,0) 58%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 385, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>NUMBERS 12 · MIRIAM AND AARON</div>
  <div style={{ ...abs(60, 445, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>SHE WAS</div>
  <div style={{ ...abs(60, 575, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>STRUCK</div>
  <div style={{ ...abs(40, 725, 1000), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 66, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>AARON WENT FREE</div>
  <div style={{ ...abs(90, 830, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 46, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>why only Miriam?</div>
</AbsoluteFill>;
