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
export const DUR = Math.ceil((VO_END + 1.9) * 10) / 10;
const SANS = 'Inter, sans-serif';
const TIS = 'James Tissot, ', DOR = 'Gustave Doré, ';
const T4 = ' (1886–94)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const POSS = mk('possessed', 2600, 1567, TIS + 'The Two Men Possessed with Devils' + T4);
const DUMB = mk('dumb', 1170, 1734, TIS + 'The Dumb Man Healed at Capernaum' + T4);
const REPR = mk('reprove', 2600, 1503, TIS + 'Christ Reproving the Pharisees' + T4);
const TEMPT = mk('tempt', 2600, 1582, TIS + 'The Pharisees Come to Tempt Jesus' + T4);
const ACC = mk('accuse', 1662, 1122, TIS + 'The Pharisees Accusing Jesus' + T4);
const ELI = mk('elijah', 2026, 2600, DOR + 'Elijah Destroying the Messengers of Ahaziah (Bible Gallery)' + pd);
const SAUL = mk('saul', 2086, 2600, DOR + 'Saul’s Conversion (Bible Gallery)' + pd);
const PHAR = mk('pharisee', 2086, 2600, DOR + 'The Pharisee and the Publican (Bible Gallery)' + pd);
const RS = mk('rsouth', 2546, 1484, 'David Roberts, The Holy Land (1842–49), Jerusalem from the South' + pd);
const RO = mk('rolives', 2546, 1484, 'David Roberts, The Holy Land (1842–49), Jerusalem from the Mount of Olives' + pd);
const RN = mk('rnorth', 2546, 1484, 'David Roberts, The Holy Land (1842–49), Jerusalem from the North' + pd);
const KK = 'The King of Kings (1927)' + pd;
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh = 816): D => ({ clip, at, vh, credit: KK });
const c = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to });
L(0, [c(REPR, [.5, .45, 1.15], [.55, .4, 1.3]), cl('k6.mp4', .2, 818), c(POSS, [.78, .4, 1.3], [.82, .45, 1.5]), c(ACC, [.5, .4, 1.15], [.5, .5, 1.0])]);
L(1, [cl('k1.mp4', .3), c(DUMB, [.5, .4, 1.1], [.5, .6, 1.3]), c(RS, [.4, .45, 1.5], [.6, .4, 1.3])]);
L(2, [{ pic: ACC, mode: 'fit', y: 900, from: [.5, .5, 1.0], to: [.5, .5, 1.12] }, c(TEMPT, [.55, .5, 1.4], [.5, .5, 1.7])]);
L(3, [c(ELI, [.4, .5, 1.2], [.35, .35, 1.6]), c(ELI, [.3, .3, 2.0], [.35, .65, 1.6])]);
L(4, [c(TEMPT, [.3, .5, 1.3], [.7, .5, 1.5]), c(RN, [.3, .5, 1.4], [.7, .5, 1.2]), c(DUMB, [.5, .5, 1.2], [.55, .4, 1.5])]);
L(5, [c(REPR, [.55, .4, 1.5], [.5, .5, 1.2]), cl('k7.mp4', .3, 814), c(PHAR, [.5, .35, 1.3], [.6, .45, 1.6])]);
L(6, [cl('k6.mp4', 2.0, 818), { pic: ACC, mode: 'fit', y: 900, from: [.5, .5, 1.12], to: [.5, .5, 1.0] }]);
L(7, [c(ACC, [.7, .5, 1.1], [.3, .5, 1.25]), c(POSS, [.3, .4, 1.6], [.5, .5, 1.3])]);
L(8, [c(TEMPT, [.5, .5, 1.1], [.4, .5, 1.5]), c(RO, [.3, .45, 1.3], [.7, .45, 1.5]), cl('k7.mp4', 2.0, 814)]);
L(9, [c(POSS, [.5, .5, 1.1], [.8, .45, 1.5]), c(REPR, [.4, .5, 1.2], [.7, .5, 1.5]), cl('k1.mp4', 2.5)]);
L(10, [c(RS, [.7, .5, 1.4], [.3, .5, 1.3]), c(PHAR, [.5, .7, 1.2], [.5, .35, 1.5]), c(RO, [.6, .5, 1.3], [.3, .5, 1.6])]);
L(11, [c(SAUL, [.55, .55, 1.1], [.6, .5, 1.6]), c(SAUL, [.5, .3, 2.0], [.55, .35, 1.7]), c(RN, [.4, .5, 1.3], [.6, .5, 1.5])]);
L(12, [c(ACC, [.2, .5, 1.05], [.8, .5, 1.15]), c(TEMPT, [.5, .5, 1.3], [.6, .5, 1.6]), cl('k5.mp4', .4, 814)]);
L(13, [c(DUMB, [.5, .4, 1.1], [.5, .55, 1.4]), c(POSS, [.25, .4, 1.4], [.2, .45, 1.6]), cl('k6.mp4', 3, 818), c(REPR, [.5, .5, 1.1], [.5, .5, 1.5])]);
L(14, [c(DUMB, [.5, .5, 1.1], [.5, .45, 1.3])]);

const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const CH: [number, string][] = [[0, 'the claim'], [A(1), 'the accusers'], [A(5), 'the warning'], [A(9), 'the meaning'], [A(12), 'the door']];

const goldText: React.CSSProperties = { background: 'linear-gradient(180deg,#FFF4C8 0%,#F2CF73 40%,#C99130 75%,#8A5E20 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 18px rgba(240,190,100,.45)) drop-shadow(0 5px 6px rgba(0,0,0,.85))' };
const abs = (x: number, y: number, w?: number): React.CSSProperties => ({ position: 'absolute', left: x, top: y, width: w });
const Title: React.FC<{ t: number; t0: number; t1: number; y: number; lines: string[]; size?: number; style?: ('g' | 'c' | 'r')[]; from?: 'up' | 'zoom' | 'slam' }> = ({ t, t0, t1, y, lines, size = 96, style, from = 'zoom' }) => {
  const a = env(t, t0, t1, .22, .3); if (a <= 0) return null;
  const k = P(t, t0, t0 + .5);
  const sc = from === 'slam' ? lerp(1.9, 1, eout(P(t, t0, t0 + .2))) : from === 'zoom' ? lerp(1.12, 1, eout(k)) : 1;
  const dy = from === 'up' ? (1 - eout(k)) * 50 : 0;
  return <div style={{ ...abs(SL, y + dy, SR - SL), textAlign: 'center', opacity: a, scale: String(sc), transformOrigin: 'center' }}>
    <div style={{ position: 'absolute', left: -120, right: -120, top: -size * .55, bottom: -size * .55, background: 'radial-gradient(ellipse at 50% 50%, rgba(4,4,9,.82) 0%, rgba(4,4,9,.55) 45%, rgba(4,4,9,0) 72%)' }} />
    {lines.map((l, i) => { const s = style?.[i] ?? 'g'; return <div key={i} style={{ position: 'relative', fontFamily: CIN, fontWeight: 700, fontSize: size, lineHeight: 1.08, letterSpacing: 2, ...(s === 'g' ? goldText : s === 'r' ? { color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' } : { color: CR, textShadow: '0 4px 18px rgba(0,0,0,.95)' }) }}>{l}</div>; })}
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Mark 3 · the unforgivable sin</div>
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
const Parch: React.FC<{ t: number; t0: number; t1: number; y: number; ref_: string; who: string; lines: string[]; hi: number; size?: number; rot?: number }> = ({ t, t0, t1, y, ref_, who, lines, hi, size = 46, rot = -1.2 }) => {
  const a = env(t, t0, t1, .35, .3); if (a <= 0) return null;
  const r = eout(P(t, t0, t0 + .5)); const h = clamp((t - hi) / .4);
  return <div style={{ position: 'absolute', left: CX - 390, top: y + (1 - r) * 40, width: 780, opacity: a, rotate: `${rot}deg`, borderRadius: 8, padding: '30px 40px 34px', boxSizing: 'border-box',
    background: 'radial-gradient(ellipse at 45% 40%, #efe0bd 0%, #d9c393 60%, #a98d5c 100%)', boxShadow: '0 24px 70px rgba(0,0,0,.85), inset 0 0 60px rgba(90,60,20,.55)', textAlign: 'center' }}>
    <div style={{ fontFamily: CIN, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: '#6b4a22' }}>{ref_}</div>
    <div style={{ fontFamily: CORI, fontWeight: 600, fontSize: 28, color: '#6b4a22', marginTop: 2, marginBottom: 14 }}>{who}</div>
    {lines.map((l, i) => <div key={i} style={{ fontFamily: CORI, fontWeight: 600, fontSize: size, lineHeight: 1.25, color: '#3b2a18' }}>
      <span style={{ background: `rgba(243,212,140,${.75 * h})`, borderRadius: 6, padding: '0 6px', boxShadow: h > 0 ? `0 0 ${24 * h}px rgba(243,212,140,${.8 * h})` : undefined }}>{l}</span></div>)}
  </div>;
};
const Card: React.FC<{ t: number; t0: number; t1: number; x: number; rot: number; head: string; mid: string; foot: string }> = ({ t, t0, t1, x, rot, head, mid, foot }) => {
  const k = eout(P(t, t0, t0 + .45)) * (1 - eout(P(t, t1 - .3, t1))); if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: 640 + (1 - k) * 40, width: 400, opacity: k, rotate: `${rot}deg`, borderRadius: 8, padding: '26px 18px 28px', boxSizing: 'border-box', textAlign: 'center',
    background: 'radial-gradient(ellipse at 45% 40%, #efe0bd 0%, #d9c393 60%, #a98d5c 100%)', boxShadow: '0 24px 70px rgba(0,0,0,.85), inset 0 0 60px rgba(90,60,20,.55)' }}>
    <div style={{ fontFamily: CIN, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: '#6b4a22' }}>{head}</div>
    <div style={{ fontFamily: CIN, fontWeight: 700, fontSize: 40, lineHeight: 1.15, color: '#8a2a1c', marginTop: 12 }}>{mid}</div>
    <div style={{ fontFamily: CORI, fontWeight: 600, fontSize: 34, lineHeight: 1.2, color: '#3b2a18', marginTop: 10 }}>{foot}</div>
  </div>;
};

const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'one'), 12, 6], [wt(0, 'not'), 12, 6], [wt(0, 'not', 0, 1), 12, 6], [A(2), 12, 6], [wt(3, 'beelzebub'), 10, 5], [wt(5, 'verily'), 10, 6], [wt(6, 'never'), 18, 6], [wt(7, 'unclean'), 14, 6], [wt(8, 'but'), 14, 6], [wt(9, 'evil'), 12, 6], [wt(11, 'mercy'), 12, 6], [wt(12, 'certain'), 12, 6], [wt(13, 'devil'), 18, 6], [A(LAST), 12, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(LAST);
const TT = (a: number, b: number, lines: string[], size: number, style: ('g' | 'c' | 'r')[], from: 'up' | 'zoom' | 'slam' = 'slam', y = 900) => ({ a, b, lines, size, style, from, y });

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  const flash = env(t, wt(6, 'never'), wt(6, 'never') + .4, .03, .3) * .3;
  const TL = [
    TT(.25, wt(0, 'not', -.1), ['ONE SIN', 'NEVER FORGIVEN'], 78, ['c', 'r']),
    TT(wt(0, 'not', -.1), wt(0, 'not', -.1, 1), ['NOT IN', 'THIS LIFE'], 112, ['c', 'g']),
    TT(wt(0, 'not', -.1, 1), wt(0, 'most', -.1), ['NOT IN', 'THE NEXT'], 112, ['c', 'r']),
    TT(wt(0, 'most', -.1), NX(0), ['WHAT', 'IS IT?'], 124, ['g', 'c']),
    TT(A(1), wt(1, 'crowds', -.1), ['MARK', 'CHAPTER 3'], 112, ['c', 'g'], 'up'),
    TT(wt(1, 'crowds', -.1), wt(1, 'his', -.1), ['NO ROOM', 'EVEN TO EAT'], 104, ['c', 'g'], 'up'),
    TT(wt(1, 'his', -.1), wt(1, 'then', -.1), ['HIS FAMILY:', '“OUT OF HIS MIND”'], 70, ['c', 'r']),
    TT(wt(1, 'then', -.1), NX(1), ['SCRIBES FROM', 'JERUSALEM'], 92, ['c', 'g']),
    TT(A(2), wt(2, 'by', -.1), ['“HE HATH', 'BEELZEBUB”'], 104, ['c', 'r']),
    TT(wt(2, 'by', -.1), NX(2), ['“PRINCE OF', 'THE DEVILS”'], 96, ['g', 'c']),
    TT(A(3), wt(3, 'second', -.1), ['BEELZEBUB'], 108, ['g']),
    TT(wt(3, 'second', -.1), wt(3, 'now', -.1), ['A GOD OF EKRON', '2 KINGS 1'], 72, ['g', 'c'], 'up'),
    TT(wt(3, 'now', -.1), NX(3), ['NOW A NAME FOR', 'THE CHIEF OF DEMONS'], 60, ['c', 'r']),
    TT(A(4), wt(4, 'kingdom', -.1), ['“HOW CAN SATAN', 'CAST OUT SATAN?”'], 62, ['g', 'c']),
    TT(wt(4, 'kingdom', -.1), wt(4, 'no', -.1), ['A KINGDOM', 'DIVIDED'], 108, ['c', 'r']),
    TT(wt(4, 'no', -.1), NX(4), ['THE STRONG MAN', 'MUST BE TIED UP'], 66, ['g', 'c'], 'up'),
    TT(A(5), wt(5, 'verily', -.1), ['SOMETHING', 'STUNNING'], 112, ['c', 'g'], 'up'),
    TT(wt(5, 'verily', -.1), wt(5, 'whatever', -.1), ['“ALL SINS SHALL', 'BE FORGIVEN”'], 66, ['g', 'c']),
    TT(wt(5, 'whatever', -.1), NX(5), ['EVEN', 'BLASPHEMY'], 112, ['c', 'g']),
    TT(A(6), wt(6, 'hath', -.1), ['BLASPHEME AGAINST', 'THE HOLY GHOST'], 62, ['c', 'g']),
    TT(wt(6, 'hath', -.1), NX(6), ['“NEVER', 'FORGIVENESS”'], 112, ['g', 'r']),
    TT(A(7), wt(7, 'because', -.1), ['MARK ADDS', 'ONE LINE'], 104, ['c', 'g'], 'up', 760),
    TT(A(8), wt(8, 'word', -.1), ['MATTHEW', 'GOES FURTHER'], 100, ['c', 'g'], 'up'),
    TT(wt(8, 'word', -.1), wt(8, 'but', -.1), ['WORD AGAINST', 'THE SON OF MAN', 'FORGIVEN'], 70, ['c', 'c', 'g']),
    TT(wt(8, 'but', -.1), wt(8, 'neither', -.1), ['BUT NOT', 'THIS'], 112, ['c', 'r']),
    TT(wt(8, 'neither', -.1), NX(8), ['NOT IN THIS WORLD', 'NOR THE NEXT'], 62, ['g', 'r']),
    TT(A(9), wt(9, 'many', -.1), ['SO WHAT', 'IS IT?'], 124, ['g', 'c']),
    TT(wt(9, 'many', -.1), wt(9, 'seeing', -.1), ['NOT A SLIP', 'OF THE TONGUE'], 84, ['c', 'g'], 'up'),
    TT(wt(9, 'seeing', -.1), wt(9, 'deliberately', -.1), ['SEEING THE', 'SPIRIT’S WORK'], 88, ['c', 'g'], 'up'),
    TT(wt(9, 'deliberately', -.1), NX(9), ['CALLING IT', 'EVIL'], 112, ['c', 'r']),
    TT(A(10), wt(10, 'read', -.1), ['AUGUSTINE'], 112, ['g']),
    TT(wt(10, 'read', -.1), wt(10, 'refuse', -.1), ['FINAL', 'REFUSAL'], 112, ['c', 'r']),
    TT(wt(10, 'refuse', -.1), NX(10), ['NOTHING LEFT', 'TO FORGIVE'], 90, ['g', 'c']),
    TT(A(11), wt(11, 'he', -.1), ['AND LOOK', 'AT PAUL'], 112, ['c', 'g'], 'up'),
    TT(wt(11, 'he', -.1), wt(11, 'yet', -.1), ['A BLASPHEMER', 'A PERSECUTOR'], 74, ['c', 'r']),
    TT(wt(11, 'yet', -.1), NX(11), ['“I OBTAINED', 'MERCY”'], 104, ['g', 'c']),
    TT(A(12), wt(12, 'they', -.1), ['THE SCRIBES', 'WERE NOT AFRAID'], 68, ['c', 'g']),
    TT(wt(12, 'they', -.1), wt(12, 'many', -.1), ['THEY WERE', 'CERTAIN'], 110, ['c', 'r']),
    TT(wt(12, 'many', -.1), wt(12, 'probably', -.1), ['TERRIFIED', 'OF THIS SIN?'], 90, ['c', 'g'], 'up'),
    TT(wt(12, 'probably', -.1), NX(12), ['PROBABLY', 'NOT COMMITTED'], 88, ['g', 'c']),
    TT(A(13), wt(13, 'about', -.1, 1), ['NEVER A', 'STRAY WORD'], 104, ['c', 'g']),
    TT(wt(13, 'about', -.1, 1), wt(13, 'called', -.1), ['A MAN SET', 'CAPTIVES FREE'], 80, ['c', 'g'], 'up'),
    TT(wt(13, 'called', -.1), NX(13), ['“THE WORK OF', 'THE DEVIL”'], 90, ['g', 'r']),
  ];
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SHs.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    <AbsoluteFill style={{ background: '#FFF6E0', opacity: flash * .7 }} />
    <Credit s={t < F ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />
    {TL.map((x, i) => <Title key={i} t={t} t0={x.a} t1={x.b} y={x.y} lines={x.lines} size={x.size} style={x.style} from={x.from} />)}
    <Chip s="MARK 3:22–30" y={1270} a={env(t, A(2), NX(3), .2, .2)} />
    <Chip s="MATTHEW 12:31–32" y={1270} a={env(t, A(8), NX(8), .2, .2)} />
    <Chip s="EARLY 5TH CENTURY" y={1270} a={env(t, A(10), wt(10, 'read'), .2, .2)} />
    <Chip s="1 TIMOTHY 1:13" y={1270} a={env(t, wt(11, 'yet', -.1), NX(11), .2, .2)} />
    <Parch t={t} t0={wt(7, 'because', -.2)} t1={NX(7)} y={640} ref_="MARK 3:30" who="the Gospel’s own explanation" lines={['“Because they said,', 'He hath an unclean spirit.”']} hi={wt(7, 'unclean')} size={50} />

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

/* TikTok cover: all text inside y 280–1640 */
export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={ACC} from={[.5, .5, 1.08]} mode="fit" y={1200} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.92) 13%, rgba(4,4,9,.75) 33%, rgba(4,4,9,0) 42%, rgba(4,4,9,0) 76%, rgba(4,4,9,.9) 86%, rgba(4,4,9,.97) 94%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 38, letterSpacing: 6, color: CR, opacity: .9 }}>MARK 3 · MATTHEW 12</div>
  <div style={{ ...abs(90, 470, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 106, lineHeight: 1.04, whiteSpace: 'nowrap' }}>THE ONE SIN<br />NEVER<br />FORGIVEN</div>
  <div style={{ ...abs(60, 1560, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 38, lineHeight: 1.15, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>NOT IN THIS LIFE. NOT IN THE NEXT.</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
