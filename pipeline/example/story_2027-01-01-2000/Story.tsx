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
const TIS = 'James Tissot, The Life of Our Saviour Jesus Christ (1899)' + pd;
const GAL = 'Gustave Doré, Bible Gallery (c. 1880)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const M1 = 'From the Manger to the Cross (1912)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const T60 = mk('t60', 2528, 1706, TIS + ' · “The Prophecy of the Destruction of the Temple” (Mark 13)');
const T59 = mk('t59', 2794, 1975, TIS + ' · “The Disciples Admire the Buildings of the Temple”');
const T68 = mk('t68', 1996, 2199, TIS + ' · “Christ Going to the Mount of Olives at Night”');
const T105 = mk('t105', 2528, 2065, TIS + ' · “The Agony in the Garden”');
const T106 = mk('t106', 1397, 1347, TIS + ' · “Could Ye Not Watch with Me One Hour?”');
const T24 = mk('t24', 1630, 1841, TIS + ' · “The Procession in the Streets of Jerusalem”');
const T87 = mk('t87', 2495, 1751, TIS + ' · “The Jew’s Passover”');
const T88 = mk('t88', 2861, 1279, TIS + ' · “The Lord’s Supper”');
const T91 = mk('t91', 2861, 1639, TIS + ' · “Jesus Washing the Disciples’ Feet”');
const T92 = mk('t92', 2794, 1975, TIS + ' · “The Communion of the Apostles”');
const T96 = mk('t96', 1364, 2558, TIS + ' · “Our Lord Jesus Christ”');
const U143 = mk('u143', 2570, 1724, TIS + ' · “The Wise Virgins” (Matthew 25)');
const U144 = mk('u144', 2629, 1567, TIS + ' · “The Foolish Virgins” (Matthew 25)');
const U120 = mk('u120', 1684, 1136, TIS + ' · “Jerusalem, seen from the Mount of Olives”');
const G258 = mk('g258', 1961, 2593, GAL + ' · “Jesus Questioning the Doctors” (Luke 2)');
const G266 = mk('g266', 1961, 2593, GAL + ' · “Sermon on the Mount”');
const G342 = mk('g342', 1961, 2593, GAL + ' · “The Last Supper”');
const G346 = mk('g346', 1961, 2593, GAL + ' · “The Agony in the Garden”');
const G350 = mk('g350', 1961, 2593, GAL + ' · “Prayer of Jesus in the Garden of Olives”');
const G386 = mk('g386', 1961, 2593, GAL + ' · “The Ascension”');
const G382 = mk('g382', 1961, 2593, GAL + ' · “The Journey to Emmaus”');
const G378 = mk('g378', 1961, 2593, GAL + ' · “The Angel at the Sepulchre”');
const G290 = mk('g290', 1961, 2593, GAL + ' · “Christ’s Entry into Jerusalem”');
const G294 = mk('g294', 1961, 2593, GAL + ' · “Jesus and the Tribute Money”');
const G278 = mk('g278', 1961, 2593, GAL + ' · “Christ in the Synagogue”');
const R65 = mk('r65', 2596, 1486, ROB + ' · “Jerusalem from the road leading to Bethany”');
const R77 = mk('r77', 2486, 1523, ROB + ' · “Jerusalem from the South”');
const R192 = mk('r192', 1953, 1503, ROB + ' · “Encampment of the pilgrims at Jericho”');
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
const F1 = (at: number, mx = 3) => mc('f1.mp4', 724, M1 + ' · film still: Jesus seated among his followers', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 728, M1 + ' · film still: Jesus among a crowd of listeners', at, mx), F5 = (at: number, mx = 3) => mc('f5.mp4', 720, M1 + ' · film still: Jesus seated with his disciples, a foot basin in front', at, mx), F6 = (at: number, mx = 3) => mc('f6.mp4', 720, M1 + ' · film still: Jesus standing behind a table with reclining diners', at, mx);
L(0, [ft(T60, [.5, .4, 1.0], [.4, .5, 1.7], 2.3), F2(0, 2.3)]);
L(1, [ft(T59, [.3, .4, 1.0], [.7, .5, 1.5], 2.5), ft(U120, [.2, .5, 1.0], [.8, .5, 1.3], 2.5), ft(T60, [.7, .5, 1.2], [.4, .5, 1.8])]);
L(2, [ft(R77, [.2, .5, 1.0], [.8, .5, 1.2], 2.8), ft(G278, [.5, .3, 1.1], [.5, .5, 1.6], 2.8), ft(T68, [.5, .3, 1.0], [.5, .55, 1.5])]);
L(3, [ft(T60, [.55, .55, 1.3], [.5, .4, 1.9], 2.2), ft(G378, [.4, .5, 1.1], [.5, .7, 1.6], 2.2), F1(0, 2.2), ft(G266, [.5, .3, 1.1], [.5, .55, 1.6])]);
L(4, [ft(G350, [.5, .5, 1.0], [.5, .35, 1.5])]);
L(5, [ft(G342, [.5, .5, 1.1], [.5, .3, 1.6], 2.6), ft(T92, [.5, .4, 1.1], [.6, .4, 1.6], 2.6), ft(T88, [.2, .5, 1.0], [.8, .5, 1.4])]);
L(6, [ft(T105, [.5, .4, 1.0], [.5, .6, 1.5], 2.6), ft(G346, [.5, .4, 1.1], [.5, .55, 1.6], 2.6), ft(T106, [.5, .3, 1.0], [.5, .6, 1.5], 2.6), F5(0, 2.6)]);
L(7, [ft(G294, [.5, .3, 1.1], [.5, .55, 1.6], 2.8), F2(1.5, 2.8), F1(2.5, 2.8)]);
L(8, [ft(T91, [.5, .4, 1.0], [.5, .55, 1.5], 2.7), F5(2, 2.7), ft(G258, [.5, .3, 1.0], [.5, .6, 1.6])]);
L(9, [ft(R65, [.2, .5, 1.0], [.8, .5, 1.3], 3.1), ft(U120, [.8, .5, 1.1], [.2, .5, 1.4], 3.1), ft(G290, [.5, .4, 1.1], [.5, .55, 1.6], 3.1), ft(T24, [.5, .3, 1.0], [.5, .6, 1.4])]);
L(10, [ft(U143, [.3, .4, 1.0], [.7, .5, 1.5], 3), ft(U144, [.5, .4, 1.0], [.5, .5, 1.5])]);
L(11, [ft(G382, [.5, .5, 1.1], [.5, .4, 1.6], 2.4), ft(G378, [.5, .7, 1.1], [.5, .4, 1.6], 2.4), ft(G386, [.5, .6, 1.0], [.5, .3, 1.6], 2.4), ft(T68, [.5, .3, 1.0], [.5, .55, 1.5])]);
L(12, [F6(0, 2.2), ft(T60, [.4, .4, 1.2], [.5, .5, 1.8], 2.2), ft(R65, [.8, .5, 1.0], [.2, .5, 1.2])]);
L(13, [ft(R77, [.2, .5, 1.0], [.8, .5, 1.1])]);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'Olivet'], [A(3), 'the verse'], [A(5), 'the debate'], [A(9), 'the text'], [A(10), 'watch']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Mark 13:32 · The Olivet Discourse</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'know'), 14, 6], [wt(3, 'neither'), 20, 8], [wt(4, 'even'), 18, 6], [wt(5, 'weapon'), 18, 6], [wt(9, 'firm'), 16, 6], [wt(10, 'take'), 14, 6], [wt(12, 'trust'), 18, 6], [A(LAST), 24, 8]];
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
    {T(t, .25, wt(0, 'does', -.1), ['JESUS SAID EVEN', 'THE SON'], 100, ['g', 'c'], 'up')}
    {T(t, wt(0, 'does', -.1), NX(0), ['DOESN’T KNOW', 'THE DAY OR HOUR'], 96, ['g', 'r'], 'slam')}
    {CHIP(t, .3, NX(0), 'MARK 13:32')}
    {T(t, A(1), wt(1, 'olives', -.1), ['MARK', 'CHAPTER 13'], 120, ['g', 'c'], 'up')}
    {T(t, wt(1, 'olives', -.1), wt(1, 'disciples', -.1), ['THE MOUNT', 'OF OLIVES'], 110, ['g', 'g'])}
    {T(t, wt(1, 'disciples', -.1), NX(1), ['THE DISCIPLES', 'ASK: WHEN?'], 104, ['g', 'r'], 'slam')}
    {CHIP(t, A(1), NX(1), 'MARK 13:1–4')}
    {T(t, A(2), wt(2, 'generation', -.1), ['WARS, EARTHQUAKES', 'TRIBULATION'], 84, ['g', 'c'], 'up')}
    {T(t, wt(2, 'generation', -.1), wt(2, 'till', -.1), ['“THIS GENERATION', 'SHALL NOT PASS”'], 88, ['g', 'g'])}
    {T(t, wt(2, 'till', -.1), NX(2), ['“TILL ALL THESE', 'THINGS BE DONE”'], 88, ['g', 'r'], 'slam')}
    {CHIP(t, A(2), NX(2), 'MARK 13:8, 19, 30')}
    {T(t, A(3), wt(3, 'but', -.1), ['AND THEN', 'COMES THE VERSE'], 100, ['g', 'c'], 'up')}
    {T(t, wt(3, 'but', -.1), wt(3, 'angels', -.1), ['“THAT DAY', 'AND THAT HOUR”'], 100, ['g', 'g'])}
    {T(t, wt(3, 'angels', -.1), wt(3, 'neither', -.1), ['“NO, NOT', 'THE ANGELS”'], 108, ['g', 'c'])}
    {T(t, wt(3, 'neither', -.1), NX(3), ['“NEITHER', 'THE SON”'], 126, ['r', 'r'], 'slam')}
    {CHIP(t, A(3), NX(3), 'MARK 13:32 · KJV')}
    {T(t, A(4), wt(4, 'angels', -.1), ['READ THAT', 'AGAIN'], 120, ['g', 'c'], 'up')}
    {T(t, wt(4, 'angels', -.1), wt(4, 'even', -.1), ['NOT THE', 'ANGELS'], 120, ['g', 'g'])}
    {T(t, wt(4, 'even', -.1), NX(4), ['NOT EVEN', 'THE SON'], 120, ['r', 'r'], 'slam')}
    {T(t, A(5), wt(5, 'weapon', -.1), ['THE FOURTH', 'CENTURY'], 116, ['g', 'c'], 'up')}
    {T(t, wt(5, 'weapon', -.1), wt(5, 'followers', -.1), ['A WEAPON'], 140, ['r'], 'slam')}
    {T(t, wt(5, 'followers', -.1), wt(5, 'less', -.1), ['THE FOLLOWERS', 'OF ARIUS'], 104, ['g', 'c'])}
    {T(t, wt(5, 'less', -.1), NX(5), ['“LESS THAN', 'THE FATHER”'], 104, ['g', 'r'], 'slam')}
    {CHIP(t, A(5), NX(5), 'THE ARIAN DEBATE')}
    {T(t, A(6), wt(6, 'said', -.1), ['ATHANASIUS', 'ANSWERS'], 112, ['g', 'c'], 'up')}
    {T(t, wt(6, 'said', -.1), wt(6, 'flesh', -.1), ['HE SAID IT', 'AS A MAN'], 112, ['g', 'g'], 'slam')}
    {T(t, wt(6, 'flesh', -.1), wt(6, 'good', -.1), ['THE FLESH,', 'NOT THE WORD'], 104, ['g', 'c'])}
    {T(t, wt(6, 'good', -.1), NX(6), ['FOR OUR GOOD:', 'KEEP WATCH'], 100, ['g', 'g'], 'slam')}
    {CHIP(t, A(6), NX(6), 'ATHANASIUS · AGAINST THE ARIANS')}
    {T(t, A(7), wt(7, 'knows', -.1), ['AUGUSTINE', 'TAKES A DIFFERENT WAY'], 84, ['g', 'c'], 'up')}
    {T(t, wt(7, 'knows', -.1), wt(7, 'teacher', -.1), ['THE SON KNOWS,', 'BUT DOES NOT REVEAL'], 88, ['g', 'g'])}
    {T(t, wt(7, 'teacher', -.1), NX(7), ['LIKE A TEACHER', 'HOLDING BACK'], 100, ['g', 'r'], 'slam')}
    {CHIP(t, A(7), NX(7), 'AUGUSTINE')}
    {T(t, A(8), wt(8, 'emptied', -.1), ['PHILIPPIANS', 'CHAPTER 2'], 110, ['g', 'c'], 'up')}
    {T(t, wt(8, 'emptied', -.1), wt(8, 'luke', -.1), ['“HE EMPTIED', 'HIMSELF”'], 112, ['g', 'g'], 'slam')}
    {T(t, wt(8, 'luke', -.1), wt(8, 'increased', -.1), ['LUKE 2:52'], 130, ['g', 'c'])}
    {T(t, wt(8, 'increased', -.1), NX(8), ['INCREASED IN', 'WISDOM'], 112, ['g', 'g'], 'slam')}
    {CHIP(t, A(8), NX(8), 'PHILIPPIANS 2:7 · LUKE 2:52')}
    {T(t, A(9), wt(9, 'manuscripts', -.1), ['A TWIST', 'IN THE TEXT'], 112, ['g', 'c'], 'up')}
    {T(t, wt(9, 'manuscripts', -.1), wt(9, 'ambrose', -.1), ['MATTHEW 24:36', 'SOME EARLY MANUSCRIPTS', 'OMIT IT'], 70, ['g', 'c', 'r'])}
    {T(t, wt(9, 'ambrose', -.1), wt(9, 'but', -.1), ['AMBROSE: THE', 'ARIANS ADDED IT'], 92, ['g', 'r'])}
    {T(t, wt(9, 'but', -.1), NX(9), ['IN MARK,', 'IT STANDS FIRM'], 104, ['g', 'g'], 'slam')}
    {CHIP(t, A(9), NX(9), 'MATTHEW 24:36 · MARK 13:32')}
    {T(t, A(10), wt(10, 'take', -.1), ['WHAT JESUS', 'DOES NEXT'], 112, ['g', 'c'], 'up')}
    {T(t, wt(10, 'take', -.1), NX(10), ['“WATCH', 'AND PRAY”'], 130, ['g', 'g'], 'slam')}
    {CHIP(t, A(10), NX(10), 'MARK 13:33–37')}
    {T(t, A(11), wt(11, 'says', -.1), ['AFTER THE', 'RESURRECTION'], 104, ['g', 'c'], 'up')}
    {T(t, wt(11, 'says', -.1), wt(11, 'times', -.1), ['“IT IS NOT FOR YOU', 'TO KNOW”'], 88, ['g', 'r'], 'slam')}
    {T(t, wt(11, 'times', -.1), NX(11), ['THE FATHER’S', 'OWN POWER'], 108, ['g', 'g'])}
    {CHIP(t, A(11), NX(11), 'ACTS 1:6–7')}
    {T(t, A(12), wt(12, 'trust', -.1), ['THE LIMIT', 'OF A MAN?'], 120, ['g', 'r'], 'up')}
    {T(t, wt(12, 'trust', -.1), wt(12, 'churches', -.1), ['OR A LESSON', 'IN TRUST?'], 116, ['g', 'g'], 'slam')}
    {T(t, wt(12, 'churches', -.1), NX(12), ['1,600 YEARS', 'OF DEBATE'], 112, ['g', 'c'])}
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
  <Shot t={1} t0={0} t1={2} pic={T60} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>MARK 13:32</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>JESUS</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 116, lineHeight: 1.04, whiteSpace: 'nowrap' }}>DIDN’T KNOW</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>THE DAY OR THE HOUR</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>The Olivet Discourse</div>
</AbsoluteFill>;
