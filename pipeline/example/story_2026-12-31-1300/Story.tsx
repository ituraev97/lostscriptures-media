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
const TOT = 'James Tissot, Old Testament (1904)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const M1 = 'The Ten Commandments (1923)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const A214 = mk('a214', 2587, 2244, TOT + ' · “Moses and Aaron Speak to the People” (stand-in plate: priests before a crowd)');
const A275 = mk('a275', 2065, 1477, TOT + ' · “Moses Forbids the People to Follow Him” (stand-in plate: a priest before the people)');
const A276 = mk('a276', 1057, 2185, TOT + ' · “The Costume of the High Priest”');
const A290 = mk('a290', 1257, 1733, TOT + ' · “Miriam Shut Out from the Camp” (Numbers 12, stand-in plate: a leper outside the camp)');
const A302 = mk('a302', 2587, 1961, TOT + ' · “Death of Aaron” (stand-in plate: a burial on a hillside)');
const B194 = mk('b194', 2447, 1782, TOT + ' · “The Wisdom of Solomon” (stand-in plate: a king on his throne)');
const B198 = mk('b198', 2093, 3035, TOT + ' · “Solomon and the Queen of Sheba” (stand-in plate: a royal court)');
const B240 = mk('b240', 2495, 1773, TOT + ' · “The Dead Bodies Thrown Outside the Temple” (2 Kings 10, stand-in plate: temple steps)');
const B260 = mk('b260', 2589, 1300, TOT + ' · “The Priests” (1 Chronicles 24: priests in white linen)');
const B277 = mk('b277', 1190, 1811, TOT + ' · “Solomon Is Made King” (stand-in plate: a king on his throne)');
const B285 = mk('b285', 1404, 1764, TOT + ' · “The Procession on the Walls of Jerusalem” (Nehemiah 12: walls and towers)');
const B332 = mk('b332', 1623, 3215, TOT + ' · “Praying in the Temple” (Psalm 66)');
const B349 = mk('b349', 1105, 1745, TOT + ' · “I Will Worship Toward Thy Temple” (Psalm 138)');
const B351 = mk('b351', 1247, 2469, TOT + ' · “Isaiah”');
const G158 = mk('g158', 2071, 2594, GAL + ' · “Solomon” (stand-in plate: an aged king)');
const G162 = mk('g162', 2071, 2594, GAL + ' · “The Judgment of Solomon” (stand-in plate: a king on his throne)');
const G166 = mk('g166', 2071, 2594, GAL + ' · “The Cedars Destined for the Temple” (1 Kings 5)');
const G190 = mk('g190', 2071, 2594, GAL + ' · “Isaiah”');
const G194 = mk('g194', 2071, 2594, GAL + ' · “The Destruction of Sennacherib’s Host” (Isaiah 37)');
const G238 = mk('g238', 2071, 2594, GAL + ' · “Heliodorus Punished in the Temple” (2 Maccabees 3, stand-in plate: a man struck down in the temple)');
const S266 = mk('s266', 4101, 2810, SCH + ' · “Davids Volkszählung wird mit Pestilenz gestraft” (2 Samuel 24, stand-in plate: an angel and an altar)');
const S272 = mk('s272', 4101, 2810, SCH + ' · “Salomo baut das Haus des Herrn” (1 Kings 6: building the temple)');
const S300 = mk('s300', 4101, 2810, SCH + ' · “Die Zerstörung Jerusalems und Wegführung der Israeliten nach Babel” (stand-in plate: soldiers and captives)');
const S304 = mk('s304', 4101, 2810, SCH + ' · “Die Gründung des neuen Tempels zu Jerusalem” (Ezra 3: a priest with trumpets)');
const S306 = mk('s306', 4101, 2810, SCH + ' · “Bau und Befestigung der neuen Stadtmauer” (Nehemiah, stand-in plate: a city wall)');
const S308 = mk('s308', 4101, 2810, SCH + ' · “Des Volkes Buße” (Nehemiah 9, stand-in plate: a priest and the people)');
const S336 = mk('s336', 4101, 2810, SCH + ' · “Der Prophet Hesekiel” (Ezekiel 1, stand-in plate: a prophet seeing God enthroned)');
const R65 = mk('r65', 2596, 1486, ROB + ' · “Jerusalem from the road leading to Bethany”');
const R77 = mk('r77', 2486, 1523, ROB + ' · “Jerusalem from the South”');
const R192 = mk('r192', 1953, 1503, ROB + ' · “Encampment of the pilgrims at Jericho”');
const R113 = mk('r113', 2782, 1767, ROB + ' · a Holy Land landscape (stand-in plate: a field)');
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
const F1 = (at: number, mx = 3) => mc('f1.mp4', 810, M1 + ' · film still, stand-in: Egyptian temple gate with a crowd', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 810, M1 + ' · film still, stand-in: a king alone in a dark temple', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 810, M1 + ' · film still, stand-in: a king in a temple', at, mx), F4 = (at: number, mx = 3) => mc('f4.mp4', 810, M1 + ' · film still, stand-in: a crowd on temple steps', at, mx), F5 = (at: number, mx = 3) => mc('f5.mp4', 810, M1 + ' · film still, stand-in: a procession down an avenue of sphinxes', at, mx), F6 = (at: number, mx = 3) => mc('f6.mp4', 810, M1 + ' · film still, stand-in: a court with chariots', at, mx);
L(0, [ft(B194, [.5, .3, 1.0], [.5, .45, 1.5], 2.3), F1(0, 2.3), ft(A290, [.5, .75, 1.0], [.45, .35, 1.4])]);
L(1, [ft(B277, [.5, .25, 1.0], [.5, .5, 1.5], 2.4), ft(R77, [.2, .5, 1.0], [.8, .5, 1.3], 2.4), ft(G162, [.5, .3, 1.1], [.5, .5, 1.5])]);
L(2, [ft(S300, [.8, .4, 1.1], [.3, .4, 1.5], 2.1), ft(B285, [.3, .3, 1.0], [.5, .6, 1.5], 2.1), F6(0, 2.1)]);
L(3, [ft(G158, [.5, .3, 1.0], [.5, .45, 1.6], 2.6), F2(0, 2.6)]);
L(4, [F3(0, 2.0), ft(B332, [.5, .3, 1.0], [.5, .6, 1.5])]);
L(5, [ft(B260, [.9, .5, 1.2], [.15, .5, 1.6], 2.2), ft(S304, [.5, .3, 1.1], [.6, .35, 1.7], 2.2), ft(A276, [.5, .3, 1.0], [.5, .55, 1.5])]);
L(6, [F4(0, 2.2), ft(G238, [.5, .3, 1.0], [.5, .6, 1.6], 2.2), ft(A290, [.5, .3, 1.2], [.5, .55, 1.7])]);
L(7, [ft(B240, [.3, .4, 1.1], [.7, .5, 1.6], 2.0), ft(S308, [.4, .4, 1.1], [.7, .45, 1.6], 2.0), F5(0, 2.0)]);
L(8, [ft(A290, [.5, .8, 1.1], [.5, .4, 1.5], 2.4), ft(R113, [.2, .5, 1.0], [.8, .5, 1.4], 2.3), ft(A302, [.3, .5, 1.1], [.7, .5, 1.5])]);
L(9, [ft(A276, [.5, .3, 1.1], [.5, .6, 1.6], 2.2), ft(A214, [.3, .5, 1.1], [.7, .5, 1.6], 2.2), ft(A275, [.5, .4, 1.1], [.5, .4, 1.6])]);
L(10, [ft(B349, [.5, .3, 1.1], [.5, .6, 1.5], 2.7), ft(B332, [.5, .2, 1.1], [.5, .65, 1.5], 2.7), ft(G194, [.5, .5, 1.0], [.6, .3, 1.7], 2.7), ft(G190, [.5, .5, 1.0], [.5, .45, 1.7])]);
L(11, [ft(S266, [.7, .4, 1.1], [.35, .4, 1.6], 2.5), ft(R192, [.3, .5, 1.0], [.7, .5, 1.5], 2.5), ft(G238, [.3, .2, 1.1], [.5, .6, 1.6])]);
L(12, [ft(G190, [.5, .6, 1.0], [.5, .45, 1.6], 2.7), ft(S336, [.5, .3, 1.1], [.5, .55, 1.7], 2.7), ft(B351, [.5, .3, 1.0], [.5, .55, 1.5])]);
L(13, [ft(R65, [.2, .5, 1.0], [.8, .5, 1.4], 3.0), ft(A302, [.7, .4, 1.1], [.3, .5, 1.6], 2.8), ft(B285, [.3, .5, 1.1], [.7, .4, 1.6], 2.8), ft(R113, [.8, .5, 1.0], [.2, .5, 1.3])]);
L(14, [ft(G158, [.5, .55, 1.4], [.5, .4, 1.9])]);
L(15, [ft(R77, [.2, .5, 1.0], [.8, .5, 1.1])]);
const CH: [number, string][] = [[0, 'the hook'], [A(1), 'the king'], [A(3), 'the verse'], [A(5), 'the priests'], [A(6), 'leprosy'], [A(9), 'why so harsh?'], [A(12), 'Isaiah'], [A(13), 'the tablet']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>King Uzziah · 2 Chronicles 26</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'struck'), 14, 6], [wt(3, 'destruction'), 18, 8], [wt(5, 'sanctuary'), 14, 6], [wt(6, 'leprosy'), 28, 8], [wt(7, 'thrust'), 16, 6], [wt(8, 'leper'), 18, 8], [wt(11, 'earthquake'), 22, 8], [wt(13, 'open'), 24, 8], [A(LAST), 24, 8]];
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
    {T(t, .25, wt(0, 'fiftytwo', -.1), ['A GOOD KING'], 130, ['g'], 'up')}
    {T(t, wt(0, 'fiftytwo', -.1), wt(0, 'then', -.1), ['52 YEARS', 'ON THE THRONE'], 104, ['g', 'c'])}
    {T(t, wt(0, 'then', -.1), wt(0, 'and', -.1), ['ONE STEP INTO', 'THE TEMPLE'], 100, ['g', 'r'])}
    {T(t, wt(0, 'and', -.1), NX(0), ['STRUCK WITH', 'LEPROSY'], 120, ['g', 'r'], 'slam')}
    {CHIP(t, .3, NX(0), '2 CHRONICLES 26')}
    {T(t, A(1), wt(1, 'uzziah', -.1), ['2 CHRONICLES', 'CHAPTER 26'], 104, ['g', 'c'], 'up')}
    {T(t, wt(1, 'uzziah', -.1), wt(1, 'did', -.1), ['KING UZZIAH', 'AT SIXTEEN'], 108, ['g', 'c'])}
    {T(t, wt(1, 'did', -.1), NX(1), ['“RIGHT IN THE SIGHT', 'OF THE LORD”'], 84, ['g', 'g'], 'slam')}
    {CHIP(t, A(1), NX(1), '2 CHRONICLES 26:3–4')}
    {T(t, A(2), wt(2, 'builds', -.1), ['HE BEATS THE', 'PHILISTINES'], 100, ['g', 'c'], 'up')}
    {T(t, wt(2, 'builds', -.1), wt(2, 'shoot', -.1), ['TOWERS AND', 'WAR ENGINES'], 108, ['g', 'g'])}
    {T(t, wt(2, 'shoot', -.1), NX(2), ['ARROWS AND', 'GREAT STONES'], 108, ['g', 'r'], 'slam')}
    {CHIP(t, A(2), NX(2), '2 CHRONICLES 26:6–15')}
    {T(t, A(3), wt(3, 'but', -.1), ['THEN COMES', 'THE VERSE'], 110, ['g', 'c'], 'up')}
    {T(t, wt(3, 'but', -.1), wt(3, 'heart', -.1), ['“WHEN HE', 'WAS STRONG”'], 112, ['g', 'g'])}
    {T(t, wt(3, 'heart', -.1), NX(3), ['“HIS HEART WAS', 'LIFTED UP”'], 100, ['g', 'r'], 'slam')}
    {CHIP(t, A(3), NX(3), '2 CHRONICLES 26:16')}
    {T(t, A(4), wt(4, 'to', -.1), ['ONE DAY, HE WALKS', 'INTO THE TEMPLE'], 88, ['g', 'c'], 'up')}
    {T(t, wt(4, 'to', -.1), NX(4), ['TO BURN', 'INCENSE'], 130, ['g', 'r'], 'slam')}
    {T(t, A(5), wt(5, 'it', -.1), ['EIGHTY', 'PRIESTS'], 130, ['g', 'c'], 'up')}
    {T(t, wt(5, 'it', -.1), wt(5, 'go', -.1), ['“IT APPERTAINETH', 'NOT UNTO THEE”'], 84, ['g', 'r'], 'slam')}
    {T(t, wt(5, 'go', -.1), NX(5), ['“GO OUT OF', 'THE SANCTUARY”'], 92, ['g', 'g'])}
    {CHIP(t, A(5), NX(5), '2 CHRONICLES 26:17–18')}
    {T(t, A(6), wt(6, 'and', -.1), ['THE KING', 'IS FURIOUS'], 118, ['g', 'r'], 'up')}
    {T(t, wt(6, 'and', -.1), wt(6, 'leprosy', -.1), ['HE RAGES AT', 'THE PRIESTS'], 104, ['g', 'c'])}
    {T(t, wt(6, 'leprosy', -.1), NX(6), ['LEPROSY ON', 'HIS FOREHEAD'], 104, ['r', 'g'], 'slam')}
    {CHIP(t, A(6), NX(6), '2 CHRONICLES 26:19')}
    {T(t, A(7), wt(7, 'yea', -.1), ['THEY THRUST', 'HIM OUT'], 116, ['g', 'c'], 'up')}
    {T(t, wt(7, 'yea', -.1), NX(7), ['HE HIMSELF HASTED', 'TO GO OUT'], 92, ['g', 'r'], 'slam')}
    {CHIP(t, A(7), NX(7), '2 CHRONICLES 26:20')}
    {T(t, A(8), wt(8, 'and', -.1), ['A SEPARATE', 'HOUSE'], 120, ['g', 'c'], 'up')}
    {T(t, wt(8, 'and', -.1), wt(8, 'for', -.1), ['BURIED IN', 'THE FIELD'], 116, ['g', 'g'])}
    {T(t, wt(8, 'for', -.1), NX(8), ['“HE IS', 'A LEPER”'], 130, ['g', 'r'], 'slam')}
    {CHIP(t, A(8), NX(8), '2 CHRONICLES 26:21, 23')}
    {T(t, A(9), wt(9, 'the', -.1), ['SO WHY', 'SO HARSH?'], 130, ['g', 'r'], 'up')}
    {T(t, wt(9, 'the', -.1), wt(9, 'korah\'s', -.1), ['INCENSE WAS FOR', 'AARON’S SONS'], 92, ['g', 'c'])}
    {T(t, wt(9, 'korah\'s', -.1), NX(9), ['KORAH’S MEN DIED', 'HOLDING CENSERS'], 84, ['g', 'r'], 'slam')}
    {CHIP(t, A(9), NX(9), 'NUMBERS 16:40')}
    {T(t, A(10), wt(10, 'and', -.1), ['THE ROOT:', 'PRIDE'], 124, ['g', 'r'], 'up')}
    {T(t, wt(10, 'and', -.1), wt(10, 'when', -.1), ['RAGE, NOT', 'REPENTANCE'], 108, ['g', 'r'])}
    {T(t, wt(10, 'when', -.1), wt(10, 'he', -.1), ['HEZEKIAH’S HEART', 'WAS LIFTED UP TOO'], 80, ['g', 'c'])}
    {T(t, wt(10, 'he', -.1), NX(10), ['HE HUMBLED', 'HIMSELF'], 112, ['g', 'g'], 'slam')}
    {CHIP(t, wt(10, 'when', -.1), NX(10), '2 CHRONICLES 32:25–26')}
    {T(t, A(11), wt(11, 'josephus', -.1), ['THE BOOK OF KINGS', 'NEVER SAYS WHY'], 84, ['g', 'c'], 'up')}
    {T(t, wt(11, 'josephus', -.1), wt(11, 'and', -.1), ['JOSEPHUS ADDS', 'AN EARTHQUAKE'], 96, ['g', 'r'])}
    {T(t, wt(11, 'and', -.1), NX(11), ['A RAY OF SUNLIGHT', 'ON HIS FACE'], 84, ['g', 'g'], 'slam')}
    {CHIP(t, wt(11, 'josephus', -.1), NX(11), 'JOSEPHUS · ANTIQUITIES 9')}
    {T(t, A(12), wt(12, 'in', -.1), ['THEN', 'ISAIAH'], 140, ['g', 'c'], 'up')}
    {T(t, wt(12, 'in', -.1), wt(12, 'saw', -.1), ['“IN THE YEAR THAT', 'KING UZZIAH DIED”'], 80, ['g', 'g'])}
    {T(t, wt(12, 'saw', -.1), wt(12, 'house', -.1), ['“I SAW', 'THE LORD”'], 120, ['g', 'g'], 'slam')}
    {T(t, wt(12, 'house', -.1), NX(12), ['THE HOUSE WAS', 'FILLED WITH SMOKE'], 88, ['g', 'c'])}
    {CHIP(t, A(12), NX(12), 'ISAIAH 6:1, 4')}
    {T(t, A(13), wt(13, 'a', -.1), ['CENTURIES', 'LATER'], 120, ['g', 'c'], 'up')}
    {T(t, wt(13, 'a', -.1), wt(13, 'reads', -.1), ['A TABLET FOUND', 'IN 1931'], 104, ['g', 'g'])}
    {T(t, wt(13, 'reads', -.1), wt(13, 'do', -.1), ['“TO THIS PLACE WERE', 'BROUGHT THE BONES', 'OF UZZIAH, KING OF JUDAH”'], 72, ['g', 'g', 'g'], 'up')}
    {T(t, wt(13, 'do', -.1), NX(13), ['DO NOT', 'OPEN'], 140, ['r', 'r'], 'slam')}
    {CHIP(t, wt(13, 'a', -.1), NX(13), 'UZZIAH TABLET · ISRAEL MUSEUM')}
    {T(t, A(14), wt(14, 'or', -.1), ['WAS IT THE', 'INCENSE?'], 120, ['g', 'r'], 'up')}
    {T(t, wt(14, 'or', -.1), NX(14), ['OR THE HEART', 'BEHIND IT?'], 112, ['g', 'r'], 'slam')}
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
  <Shot t={1} t0={0} t1={2} pic={G158} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>2 CHRONICLES 26</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>GOD STRUCK</div>
  <div style={{ ...abs(30, 585, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.04, whiteSpace: 'nowrap' }}>A GOOD KING</div>
  <div style={{ ...abs(30, 790, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>FOR BURNING INCENSE</div>
  <div style={{ ...abs(90, 880, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>King Uzziah and the temple altar</div>
</AbsoluteFill>;
