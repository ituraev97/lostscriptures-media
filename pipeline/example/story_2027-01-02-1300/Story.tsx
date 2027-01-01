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
const TIS = 'James Tissot, Old Testament (1904)' + pd;
const DOR = 'Gustave Doré, Bible Gallery (c. 1880)' + pd;
const SCN = 'Julius Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const M1 = 'The Ten Commandments (1923)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const T273 = mk('t273', 1707, 1951, TIS + ' · “The Cloud of Smoke on Mount Sinai”');
const T284 = mk('t284', 2042, 2903, TIS + ' · “Moses Destroyeth the Tables of the Ten Commandments”');
const T292 = mk('t292', 1741, 3265, TIS + ' · “Moses and the Ten Commandments”');
const T301 = mk('t301', 2544, 1950, TIS + ' · “The Fire of Atonement” (Numbers 16:47)');
const T313 = mk('t313', 2829, 1678, TIS + ' · “Moses and Joshua in the Tabernacle”');
const T328 = mk('t328', 2745, 1587, TIS + ' · “The Seven Trumpets of Jericho”: priests bearing the ark');
const T314 = mk('t314', 2444, 1724, TIS + ' · “Moses Blesseth Joshua before the High Priest”');
const U260 = mk('u260', 2521, 1290, TIS + ' · “The Priests” (1 Chronicles 24:1–2)');
const U162 = mk('u162', 2715, 1221, TIS + ' · “The Chastisement of Uzzah” (2 Samuel 6)');
const U28 = mk('u28', 2682, 1382, TIS + ' · “The Angel Puts Fire on the Altar of Gideon”');
const S160 = mk('s160', 4058, 2847, SCN + ' · Moses receives the tablets');
const S162 = mk('s162', 4058, 2847, SCN + ' · Moses breaks the tablets');
const S172 = mk('s172', 4058, 2958, SCN + ' · Aaron’s priesthood confirmed by the budding rod (Numbers 17)');
const S170 = mk('s170', 4058, 2958, SCN + ' · “Die Strafe Korahs und seiner Rotte” (the punishment of Korah)');
const G46 = mk('g46', 2119, 2772, DOR + ' · “The Destruction of Sodom” (fire from heaven)');
const G174 = mk('g174', 2119, 2772, DOR + ' · “Elijah Destroying the Messengers of Ahaziah” (fire from heaven)');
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
const F1 = (at: number, mx = 3) => mc('f1.mp4', 810, M1 + ' · film still: a line of flame across a desert plain, a crowd beyond', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 810, M1 + ' · film still: a crowd gathered around firelight below a rocky height', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 810, M1 + ' · film still: smoke and firelight over a crowd', at, mx), F4 = (at: number, mx = 3) => mc('f4.mp4', 810, M1 + ' · film still: a bearded man holding two tablets among rocks', at, mx), F5 = (at: number, mx = 3) => mc('f5.mp4', 810, M1 + ' · film still: two men with arms outstretched above a crowd', at, mx), F6 = (at: number, mx = 3) => mc('f6.mp4', 810, M1 + ' · film still: an older man in dark robes pointing upward among watching people', at, mx);
L(0, [ft(G174, [.35, .3, 1.0], [.35, .5, 1.6], 2.2), F2(0, 2.2)]);
L(1, [ft(T328, [.2, .5, 1.0], [.75, .5, 1.5], 2.8), ft(U28, [.4, .6, 1.1], [.5, .5, 1.7], 2.8), F3(0, 2.8)]);
L(2, [ft(U260, [.15, .5, 1.1], [.85, .5, 1.5], 2.7), ft(T313, [.35, .6, 1.1], [.55, .5, 1.8], 2.7), F2(1.5, 2.6), ft(S172, [.55, .3, 1.1], [.4, .5, 1.6], 2.6), ft(U28, [.6, .5, 1.3], [.4, .6, 1.9])]);
L(3, [F3(1.5, 2.4), ft(G46, [.5, .6, 1.0], [.5, .3, 1.5])]);
L(4, [F5(1.0, 2.7), ft(S162, [.3, .3, 1.1], [.5, .5, 1.6], 2.7), ft(T314, [.2, .5, 1.0], [.7, .5, 1.5])]);
L(5, [F6(0, 2.7), ft(T313, [.7, .6, 1.2], [.3, .5, 1.6], 2.7), ft(U260, [.85, .5, 1.3], [.2, .5, 1.6])]);
L(6, [ft(U28, [.5, .4, 1.0], [.5, .6, 1.5], 3.0), ft(S160, [.5, .3, 1.1], [.5, .5, 1.6], 3.0), ft(T301, [.2, .3, 1.1], [.6, .4, 1.6])]);
L(7, [ft(S162, [.6, .5, 1.0], [.3, .4, 1.5], 2.6), F6(1.5, 2.6), ft(T314, [.7, .4, 1.1], [.3, .5, 1.6], 2.6), ft(T292, [.5, .3, 1.0], [.5, .6, 1.5])]);
L(8, [ft(T313, [.3, .5, 1.1], [.7, .5, 1.6], 2.7), ft(U260, [.2, .5, 1.1], [.8, .5, 1.5], 2.7), F5(1.2, 2.7), ft(S172, [.3, .5, 1.1], [.6, .5, 1.6])]);
L(9, [ft(T284, [.5, .3, 1.0], [.5, .5, 1.5], 2.1), ft(T292, [.5, .3, 1.1], [.5, .55, 1.6])]);
L(10, [ft(S170, [.4, .4, 1.0], [.6, .5, 1.5], 2.5), ft(U162, [.3, .5, 1.1], [.7, .5, 1.6])]);
L(11, [ft(T301, [.6, .3, 1.1], [.4, .5, 1.6], 2.5), ft(T328, [.2, .5, 1.1], [.8, .5, 1.5], 2.5), ft(T313, [.5, .5, 1.1], [.5, .4, 1.8])]);
L(12, [F1(0, 1.7), ft(T273, [.5, .3, 1.0], [.5, .6, 1.5])]);
L(13, [F4(0, 2.0), ft(T292, [.5, .3, 1.1], [.5, .55, 1.6])]);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'the fire'], [A(2), 'strange fire'], [A(6), 'the offense'], [A(7), 'the readings'], [A(10), 'the echoes']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Leviticus 10:1–7 · Nadab and Abihu</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'strange'), 14, 6], [wt(3, 'fire'), 22, 8], [wt(3, 'devoured'), 20, 8], [wt(4, 'peace'), 16, 6], [wt(8, 'silence'), 14, 6], [wt(9, 'greater'), 16, 6], [wt(12, 'mystery'), 18, 6], [A(LAST), 24, 8]];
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
    {T(t, .25, wt(0, 'aaron\'s', -.1), ['GOD STRUCK DOWN', 'AARON’S SONS'], 100, ['g', 'c'], 'up')}
    {T(t, wt(0, 'aaron\'s', -.1), NX(0), ['“STRANGE', 'FIRE”'], 126, ['g', 'r'], 'slam')}
    {CHIP(t, .3, NX(0), 'LEVITICUS 10:1–2')}
    {T(t, A(1), wt(1, 'fire', -.1), ['LEVITICUS 9', 'THE TABERNACLE IS DEDICATED'], 70, ['g', 'c'], 'up')}
    {T(t, wt(1, 'fire', -.1), wt(1, 'shout', -.1), ['FIRE FROM THE LORD', 'CONSUMES THE OFFERING'], 76, ['g', 'r'], 'slam')}
    {T(t, wt(1, 'shout', -.1), NX(1), ['THE PEOPLE SHOUT', 'AND FALL ON THEIR FACES'], 76, ['g', 'g'])}
    {CHIP(t, A(1), NX(1), 'LEVITICUS 9:24')}
    {T(t, A(2), wt(2, 'censer', -.1), ['NADAB AND ABIHU', 'AARON’S OLDEST SONS'], 88, ['g', 'c'], 'up')}
    {T(t, wt(2, 'censer', -.1), wt(2, 'offered', -.1), ['EACH TAKES', 'A CENSER'], 110, ['g', 'g'])}
    {T(t, wt(2, 'offered', -.1), wt(2, 'which', -.1), ['“STRANGE FIRE', 'BEFORE THE LORD”'], 92, ['g', 'r'], 'slam')}
    {T(t, wt(2, 'which', -.1), NX(2), ['“WHICH HE COMMANDED', 'THEM NOT”'], 84, ['g', 'r'], 'slam')}
    {CHIP(t, A(2), NX(2), 'LEVITICUS 10:1 · KJV')}
    {T(t, A(3), wt(3, 'devoured', -.1), ['FIRE WENT OUT', 'FROM THE LORD'], 110, ['g', 'r'], 'slam')}
    {T(t, wt(3, 'devoured', -.1), NX(3), ['DEVOURED', 'THEM'], 130, ['r', 'r'], 'slam')}
    {CHIP(t, A(3), NX(3), 'LEVITICUS 10:2')}
    {T(t, A(4), wt(4, 'sanctified', -.1), ['MOSES TO AARON'], 104, ['g'], 'up')}
    {T(t, wt(4, 'sanctified', -.1), wt(4, 'and', -.1, 1), ['“I WILL BE SANCTIFIED', 'IN THEM THAT COME', 'NIGH ME”'], 78, ['g', 'c', 'g'])}
    {T(t, wt(4, 'held', -.1), NX(4), ['“AND AARON', 'HELD HIS PEACE”'], 110, ['g', 'r'], 'slam')}
    {CHIP(t, A(4), NX(4), 'LEVITICUS 10:3')}
    {T(t, A(5), wt(5, 'carry', -.1), ['TWO COUSINS', 'MISHAEL AND ELZAPHAN'], 84, ['g', 'c'], 'up')}
    {T(t, wt(5, 'carry', -.1), wt(5, 'forbidden', -.1), ['CARRY THEM OUT', 'IN THEIR COATS'], 100, ['g', 'g'])}
    {T(t, wt(5, 'forbidden', -.1), NX(5), ['AARON MAY', 'NOT MOURN'], 120, ['g', 'r'], 'slam')}
    {CHIP(t, A(5), NX(5), 'LEVITICUS 10:4–7')}
    {T(t, A(6), wt(6, 'strange', -.1), ['SO WHAT', 'WAS THE OFFENSE?'], 104, ['g', 'c'], 'up')}
    {T(t, wt(6, 'strange', -.1), wt(6, 'milgrom', -.1), ['“STRANGE” =', 'FOREIGN, OR', 'UNAUTHORIZED'], 90, ['g', 'c', 'r'])}
    {T(t, wt(6, 'milgrom', -.1), NX(6), ['JACOB MILGROM:', 'THE FIRE CAME FROM', 'THE WRONG SOURCE'], 78, ['g', 'c', 'g'], 'slam')}
    {CHIP(t, A(6), NX(6), 'MILGROM · LEVITICUS COMMENTARY')}
    {T(t, A(7), wt(7, 'rashi', -.1), ['RABBINIC', 'TRADITION'], 120, ['g', 'c'], 'up')}
    {T(t, wt(7, 'rashi', -.1), wt(7, 'and', -.1, 1), ['RASHI CITES', 'RABBI ISHMAEL:', 'DRUNK WITH WINE'], 86, ['g', 'c', 'r'])}
    {T(t, wt(7, 'eliezer', -.3), NX(7), ['RABBI ELIEZER:', 'THEY RULED ON LAW', 'BEFORE MOSES'], 80, ['g', 'c', 'r'], 'slam')}
    {CHIP(t, A(7), NX(7), 'RASHI ON LEVITICUS 10:1')}
    {T(t, A(8), wt(8, 'wine', -.1), ['WHAT COMES', 'NEXT'], 120, ['g', 'c'], 'up')}
    {T(t, wt(8, 'wine', -.1), wt(8, 'rashi', -.1), ['NO WINE', 'IN THE TENT'], 120, ['g', 'r'], 'slam')}
    {T(t, wt(8, 'silence', -.3), NX(8), ['AARON WAS', 'REWARDED', 'FOR HIS SILENCE'], 90, ['g', 'c', 'g'], 'slam')}
    {CHIP(t, A(8), NX(8), 'LEVITICUS 10:8–11 · LEV. RABBAH')}
    {T(t, A(9), wt(9, 'greater', -.1), ['RASHI ALSO', 'RECORDS MOSES'], 104, ['g', 'c'], 'up')}
    {T(t, wt(9, 'greater', -.1), NX(9), ['“GREATER THAN', 'I OR YOU”'], 112, ['g', 'r'], 'slam')}
    {T(t, A(10), wt(10, 'korah', -.1), ['READERS SET IT', 'BESIDE OTHERS'], 96, ['g', 'c'], 'up')}
    {T(t, wt(10, 'korah', -.1), wt(10, 'uzzah', -.1), ['KORAH’S', 'CENSERS'], 120, ['g', 'r'], 'slam')}
    {T(t, wt(10, 'uzzah', -.1), NX(10), ['UZZAH', 'AT THE ARK'], 120, ['g', 'r'], 'slam')}
    {CHIP(t, A(10), NX(10), 'NUMBERS 16 · 2 SAMUEL 6')}
    {T(t, A(11), wt(11, 'atonement', -.1), ['LEVITICUS 16'], 126, ['g'], 'up')}
    {T(t, wt(11, 'atonement', -.1), wt(11, 'after', -.1), ['THE DAY', 'OF ATONEMENT'], 120, ['g', 'g'])}
    {T(t, wt(11, 'after', -.1), NX(11), ['“AFTER THE DEATH', 'OF THE TWO SONS”'], 88, ['g', 'r'], 'slam')}
    {CHIP(t, A(11), NX(11), 'LEVITICUS 16:1')}
    {T(t, A(12), wt(12, 'mystery', -.1), ['A SIN? A WARNING?'], 100, ['g', 'r'], 'up')}
    {T(t, wt(12, 'mystery', -.1), NX(12), ['OR A', 'MYSTERY?'], 130, ['g', 'r'], 'slam')}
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
  <Shot t={1} t0={0} t1={2} pic={G174} mode="fit" from={[.5, .5, 1.0]} y={1190} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>LEVITICUS 10:1–2</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>STRANGE</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>FIRE</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>GOD KILLED AARON’S SONS</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>Nadab and Abihu</div>
</AbsoluteFill>;
