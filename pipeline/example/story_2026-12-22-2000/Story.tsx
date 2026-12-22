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
const TLS = 'James Tissot, Life of Our Saviour (1899)' + pd;
const SCH = 'Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const TC = 'The Ten Commandments (1923)' + pd;

const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: 'tx_' + n + '.jpg', w, h, bg: 'tx_' + n + '_bg.jpg', credit });
const CAIN = mk('cain', 1588, 1930, TIS + ' · “Cain’s punishment”');
const TUBAL = mk('tubal', 990, 2395, TIS + ' · “Tubal-Cain”');
const SOLD = mk('sold', 2600, 1741, TIS + ' · “Joseph sold into Egypt”');
const JPRISON = mk('jprison', 1414, 2069, TIS + ' · “Joseph interpreteth the dreams while in prison”');
const PDREAM = mk('pdream', 2600, 1741, TIS + ' · “Joseph interpreteth Pharaoh’s dream”');
const MILL = mk('mill', 2600, 1841, TIS + ' · “Samson turns the mill in prison”');
const ZIKLAG = mk('ziklag', 2600, 1789, TIS + ' · “The women of Ziklag taken into captivity”');
const MOAB = mk('moab', 1368, 1608, TIS + ' · “The Moabites taken prisoners”');
const SHEBA = mk('sheba', 1794, 2600, TIS + ' · “Solomon and the Queen of Sheba”');
const SAMP = mk('samprison', 2600, 1694, TIS + ' · “Samson is made prisoner”');
const TEACH = mk('teach', 2174, 2600, TLS + ' · “Jesus teaching on the sea-shore”');
const PETER = mk('peter', 2600, 1761, TLS + ' · “The charge to Saint Peter”');
const ACCUSE = mk('accuse', 1656, 1128, TLS + ' · “The Pharisees accusing Jesus”');
const SHORE = mk('shore', 2568, 2008, TLS + ' · “Ye seek me because ye did eat of the loaves”');
const TRIB = mk('tribute', 2600, 1945, TLS + ' · “The tribute money”');
const WIDOW = mk('widow', 2600, 1750, TLS + ' · “The widow’s mite”');
const JUDAS = mk('judas', 2600, 1885, TLS + ' · “Judas goes to the chief priests”');
const PREACH = mk('preach', 2600, 1844, TLS + ' · “Jerusalem, Jerusalem”');
const SPROD = mk('sprod', 2600, 1880, SCH + ' · “Gleichniss vom verlornen Sohn”');
const SPUB = mk('spub', 2600, 1880, SCH + ' · “Der Pharisäer und der Zöllner”');
const SADU = mk('sadult', 2600, 1880, SCH + ' · “Die Ehebrecherin vor Christo”');
const SSAM = mk('ssam', 2600, 1880, SCH + ' · “Gleichniss vom barmherzigen Samariter”');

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
const K1 = cl('tc_k1.mp4', 810, TC + ' · a king on his throne', 0, 3), K2 = cl('tc_k2.mp4', 810, TC + ' · the royal hall', 0, 3.2), K4 = cl('tc_k4.mp4', 810, TC + ' · a king on his throne', 2.2, 3.4);
const S2A = cl('tc_s2.mp4', 810, TC + ' · the labouring multitude', 0, 2.2), S2B = cl('tc_s2.mp4', 810, TC + ' · the labouring multitude', 4, 1.9), S3 = cl('tc_s3.mp4', 810, TC + ' · the taskmasters', 0, 1.8), S1 = cl('tc_s1.mp4', 810, TC + ' · the labouring multitude', 0, 1.3);
L(0, [K2, ft(SHEBA, [.5, .3, 1.0], [.5, .22, 1.5])]);
L(1, [ft(PETER, [.3, .45, 1.0], [.25, .45, 1.5]), ft(TEACH, [.55, .4, 1.0], [.55, .3, 1.35])]);
L(2, [ft(ACCUSE, [.5, .5, 1.0], [.7, .45, 1.4]), ft(JUDAS, [.7, .5, 1.0], [.8, .45, 1.4])]);
L(3, [ft(SHORE, [.6, .3, 1.0], [.6, .3, 1.5])]);
L(4, [cv(CAIN, [.5, .3, 1.0], [.5, .6, 1.1]), cv(TUBAL, [.5, .25, 1.0], [.5, .5, 1.05]), ft(MOAB, [.5, .45, 1.0], [.6, .5, 1.4])]);
L(5, [K1, ft(PDREAM, [.35, .35, 1.0], [.3, .3, 1.5])]);
L(6, [ft(WIDOW, [.7, .5, 1.0], [.7, .5, 1.5]), ft(TRIB, [.4, .55, 1.0], [.3, .5, 1.5])]);
L(7, [S2A, S2B]);
L(8, [K4, ft(SHEBA, [.5, .75, 1.0], [.5, .7, 1.4])]);
L(9, [ft(SOLD, [.5, .5, 1.0], [.55, .45, 1.45]), ft(ZIKLAG, [.3, .5, 1.0], [.65, .5, 1.3])]);
L(10, [ft(SPROD, [.45, .5, 1.0], [.3, .6, 1.6])]);
L(11, [ft(SSAM, [.5, .5, 1.0], [.5, .35, 1.4])]);
L(12, [S3, ft(MILL, [.5, .5, 1.0], [.65, .5, 1.5])]);
L(13, [ft(SPUB, [.5, .5, 1.0], [.7, .45, 1.45])]);
L(14, [ft(ACCUSE, [.8, .35, 1.4], [.3, .4, 1.8])]);
L(15, [ft(SAMP, [.5, .5, 1.0], [.7, .5, 1.5]), cv(JPRISON, [.5, .3, 1.0], [.5, .6, 1.1])]);
L(16, [ft(PDREAM, [.35, .3, 1.5], [.2, .35, 1.9]), ft(SPROD, [.7, .35, 1.3], [.8, .4, 1.7])]);
L(17, [cv(JPRISON, [.5, .6, 1.1], [.5, .3, 1.15]), ft(MILL, [.3, .35, 1.3], [.5, .6, 1.6])]);
L(18, [ft(PREACH, [.5, .5, 1.0], [.5, .35, 1.5])]);
L(19, [ft(PETER, [.7, .45, 1.3], [.6, .5, 1.0]), ft(TEACH, [.55, .35, 1.4], [.5, .5, 1.0])]);
L(20, [ft(SADU, [.4, .5, 1.0], [.4, .5, 1.35])]);
const CH: [number, string][] = [[0, 'the debt'], [A(1), 'the question'], [A(4), 'Lamech'], [A(5), 'the servant'], [A(11), 'mercy'], [A(14), 'the throat'], [A(17), 'the verdict']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Matthew 18 · Seventy times seven</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'fifty'), 18, 6], [wt(0, 'forgave'), 16, 6], [wt(1, 'seven'), 12, 6], [wt(2, 'three'), 14, 6], [wt(3, 'seventy'), 18, 6], [wt(4, 'lamech'), 14, 6], [wt(5, 'ten'), 18, 6], [wt(6, 'largest'), 12, 6], [wt(7, 'sixty'), 20, 6], [wt(7, 'hundred'), 16, 6], [wt(8, 'josephus'), 12, 6], [wt(8, 'eleven'), 20, 6], [wt(9, 'sold'), 22, 6], [wt(11, 'compassion'), 14, 6], [wt(12, 'hundred'), 12, 6], [wt(14, 'throat'), 26, 6], [wt(15, 'prison'), 22, 6], [wt(16, 'wicked'), 16, 6], [wt(17, 'tormentors'), 22, 6], [wt(19, 'counting'), 14, 6], [A(LAST), 14, 6]];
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
    {T(t, .25, wt(0, 'and', -.1, 1), ['OWED 150,000', 'YEARS OF WAGES'], 96, ['g', 'r'], 'up')}
    {T(t, wt(0, 'and', -.1, 1), wt(0, 'matthew', -.1), ['THE KING', 'FORGAVE IT ALL'], 100, ['c', 'g'])}
    {T(t, wt(0, 'matthew', -.1), NX(0), ['MATTHEW', '18'], 120, ['g', 'g'])}
    {T(t, A(1), NX(1), ['PETER ASKS:', '“TILL SEVEN', 'TIMES?”'], 96, ['c', 'g', 'g'], 'up')}
    {CHIP(t, A(1), NX(1), 'MATTHEW 18:21')}
    {T(t, A(2), wt(2, 'rabbinic', -.1), ['SEVEN WAS', 'GENEROUS'], 104, ['g', 'c'], 'up')}
    {T(t, wt(2, 'rabbinic', -.1), NX(2), ['RABBIS: THREE', 'TIMES, NO MORE'], 88, ['c', 'r'])}
    {CHIP(t, wt(2, 'rabbinic', -.1), NX(2), 'TALMUD · YOMA 86B')}
    {T(t, A(3), wt(3, 'until', -.1), ['JESUS', 'ANSWERS'], 112, ['c', 'g'], 'up')}
    {T(t, wt(3, 'until', -.1), NX(3), ['“UNTIL SEVENTY', 'TIMES SEVEN”'], 92, ['g', 'r'])}
    {CHIP(t, A(3), NX(3), 'MATTHEW 18:22')}
    {T(t, A(4), wt(4, 'lamech', -.2), ['AN ECHO OF', 'GENESIS 4'], 96, ['c', 'g'], 'up')}
    {T(t, wt(4, 'lamech', -.2), wt(4, 'jesus', -.1), ['LAMECH:', 'VENGEANCE ×77'], 96, ['g', 'r'])}
    {T(t, wt(4, 'jesus', -.1), NX(4), ['JESUS', 'REVERSES IT'], 108, ['c', 'g'])}
    {CHIP(t, A(4), NX(4), 'GENESIS 4:24')}
    {T(t, A(5), wt(5, 'one', -.1), ['A KING', 'SETTLES ACCOUNTS'], 92, ['g', 'c'], 'up')}
    {T(t, wt(5, 'one', -.1), NX(5), ['10,000', 'TALENTS'], 124, ['g', 'r'])}
    {CHIP(t, A(5), NX(5), 'MATTHEW 18:23–24')}
    {T(t, A(6), wt(6, 'a', -.1, 1), ['LARGEST NUMBER', 'IN GREEK'], 90, ['g', 'c'], 'up')}
    {T(t, wt(6, 'a', -.1, 1), NX(6), ['1 TALENT ≈', '6,000 DAYS’ WAGES'], 84, ['g', 'c'])}
    <Counter t={t} t0={A(7)} t1={wt(7, 'over', -.1)} n="60,000,000" y={780} label="DAYS OF WORK" fs={118} />
    {T(t, wt(7, 'over', -.1), NX(7), ['150,000+', 'YEARS'], 128, ['r', 'g'])}
    {T(t, A(8), wt(8, 'this', -.1), ['JOSEPHUS:', 'HEROD’S WHOLE', 'KINGDOM ≈ 900 TALENTS', 'A YEAR'], 68, ['c', 'g', 'g', 'c'], 'up')}
    {T(t, wt(8, 'this', -.1), NX(8), ['11 YEARS', 'OF EVERYTHING'], 104, ['r', 'g'])}
    {CHIP(t, A(8), NX(8), 'JOSEPHUS · ANT. 17.11.4')}
    {T(t, A(9), wt(9, 'so', -.1), ['COULD NOT PAY'], 100, ['c'], 'up')}
    {T(t, wt(9, 'so', -.1), NX(9), ['SOLD:', 'HIS WIFE,', 'CHILDREN, ALL'], 88, ['r', 'g', 'g'])}
    {CHIP(t, A(9), NX(9), 'MATTHEW 18:25')}
    {T(t, A(10), NX(10), ['“HAVE PATIENCE', 'WITH ME, AND I', 'WILL PAY ALL”'], 84, ['g', 'g', 'c'], 'up')}
    {CHIP(t, A(10), NX(10), 'MATTHEW 18:26')}
    {T(t, A(11), wt(11, 'he', -.1), ['MOVED WITH', 'COMPASSION'], 104, ['c', 'g'], 'up')}
    {T(t, wt(11, 'he', -.1), NX(11), ['FORGIVEN', 'ALL OF IT'], 112, ['g', 'c'])}
    {CHIP(t, A(11), NX(11), 'MATTHEW 18:27')}
    {T(t, A(12), wt(12, 'owed', -.1), ['A FELLOW', 'SERVANT'], 104, ['c', 'g'], 'up')}
    {T(t, wt(12, 'owed', -.1), NX(12), ['OWED HIM', '100 PENCE'], 112, ['g', 'r'])}
    {CHIP(t, A(12), NX(12), 'MATTHEW 18:28')}
    {T(t, A(13), wt(13, 'one', -.1), ['100 DAYS', 'OF WAGES'], 108, ['g', 'c'], 'up')}
    {T(t, wt(13, 'one', -.1), NX(13), ['1 / 600,000', 'OF HIS DEBT'], 100, ['r', 'g'])}
    {T(t, A(14), NX(14), ['BY THE', 'THROAT'], 140, ['g', 'r'], 'slam')}
    {CHIP(t, A(14), NX(14), 'MATTHEW 18:28')}
    {T(t, A(15), wt(15, 'but', -.1), ['THE SAME', 'PLEA'], 112, ['c', 'g'], 'up')}
    {T(t, wt(15, 'but', -.1), NX(15), ['THROWN', 'INTO PRISON'], 112, ['g', 'r'])}
    {CHIP(t, A(15), NX(15), 'MATTHEW 18:29–30')}
    {T(t, A(16), wt(16, 'shouldest', -.1), ['“O THOU WICKED', 'SERVANT!”'], 92, ['g', 'r'], 'up')}
    {T(t, wt(16, 'shouldest', -.1), NX(16), ['“EVEN AS I HAD', 'PITY ON THEE?”'], 86, ['c', 'g'])}
    {CHIP(t, A(16), NX(16), 'MATTHEW 18:32–33')}
    {T(t, A(17), wt(17, 'the', -.1, 1), ['THE', 'TORMENTORS'], 112, ['c', 'r'], 'slam')}
    {T(t, wt(17, 'the', -.1, 1), NX(17), ['JAILERS WHO', 'TORTURE'], 100, ['g', 'r'])}
    {CHIP(t, A(17), NX(17), 'MATTHEW 18:34')}
    {T(t, A(18), NX(18), ['“FROM YOUR', 'HEARTS”'], 118, ['g', 'c'], 'slam')}
    {CHIP(t, A(18), NX(18), 'MATTHEW 18:35')}
    {T(t, A(19), wt(19, 'anyone', -.1), ['NEVER ABOUT', 'COUNTING'], 100, ['g', 'r'], 'up')}
    {T(t, wt(19, 'anyone', -.1), NX(19), ['FORGIVEN THAT', 'MUCH: NO LEDGER'], 80, ['c', 'g'])}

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
  <Shot t={1} t0={0} t1={2} pic={SHEBA} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>MATTHEW 18 · THE UNFORGIVING SERVANT</div>
  <div style={{ ...abs(60, 430, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 120, lineHeight: 1.04, whiteSpace: 'nowrap' }}>OWED</div>
  <div style={{ ...abs(40, 552, 1000), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>150,000</div>
  <div style={{ ...abs(60, 700, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 120, lineHeight: 1.04, whiteSpace: 'nowrap' }}>YEARS</div>
  <div style={{ ...abs(30, 850, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 52, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>THE KING FORGAVE IT ALL</div>
  <div style={{ ...abs(90, 935, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 46, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>then he grabbed a man by the throat</div>
</AbsoluteFill>;
