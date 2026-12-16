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
const TIS = 'James Tissot, Life of Our Saviour (1899)' + pd;
const DOR = 'Gustave Doré, Bible Gallery' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const TLNW = mk('t37', 1446, 2510, TIS + ' · “Lord, I am not worthy”');
const TJAI = mk('t30', 2584, 1796, TIS + ' · “The Raising of Jairus’ Daughter”');
const TSEA = mk('t32', 1416, 1204, TIS + ' · “The Sea of Tiberias”');
const DHEAL = mk('d262', 2135, 2600, DOR + ' · “Jesus Healing the Sick”');
const DCROSS = mk('d358', 2083, 2600, DOR + ' · “Christ Fainting under the Cross” (Roman soldiers behind)');
const DCLOSE = mk('d366', 2088, 2600, DOR + ' · “Close of the Crucifixion” (Roman soldiers)');
const RTOWN = mk('r152', 1320, 1628, ROB + ' · Town of Tiberias, city of Herod Antipas');
const RSEA = mk('r155', 1645, 2427, ROB + ' · The Sea of Tiberias, looking towards Bashan');
const RWALL = mk('r158', 1463, 2368, ROB + ' · Tiberias, from the walls');
const RLAKE = mk('r161', 1645, 2427, ROB + ' · The Lake of Tiberias, looking towards Hermon');
const FM = 'From the Manger to the Cross (1912)' + pd;
const KK = 'The King of Kings (1927)' + pd;
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;
type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh: number, credit: string): D => ({ clip, at, vh, credit });
L(0, [{ pic: DCLOSE, from: [.5, .7, 1.3], to: [.45, .75, 1.7] }, { pic: TLNW, from: [.5, .5, 1.05], to: [.5, .62, 1.35] }]);
L(1, [{ pic: RLAKE, from: [.3, .5, 1.1], to: [.7, .5, 1.2] }, cl('m2.mp4', .3, 724, FM)]);
L(2, [cl('k1.mp4', 0, 814, KK), { pic: RTOWN, from: [.3, .5, 1.1], to: [.7, .5, 1.3] }, { pic: DCROSS, from: [.8, .25, 1.7], to: [.65, .3, 1.5] }]);
L(3, [cl('m3.mp4', 0, 728, FM), { pic: DHEAL, from: [.5, .4, 1.2], to: [.6, .5, 1.5] }]);
L(4, [{ pic: TLNW, from: [.5, .8, 2.0], to: [.45, .72, 1.5] }, cl('m1.mp4', 0, 722, FM)]);
L(5, [{ pic: TLNW, from: [.72, .35, 1.7], to: [.72, .42, 2.1] }, { pic: DHEAL, from: [.65, .5, 1.9], to: [.6, .45, 2.2] }, { pic: TLNW, from: [.4, .8, 1.9], to: [.45, .72, 1.5] }]);
L(6, [{ pic: DCROSS, from: [.8, .25, 1.8], to: [.55, .3, 1.5] }, cl('k1.mp4', 0, 814, KK), { pic: DCLOSE, from: [.5, .78, 1.6], to: [.4, .72, 1.4] }]);
L(7, [{ pic: TLNW, from: [.75, .4, 2.3], to: [.72, .36, 2.7] }, { pic: RWALL, from: [.5, .3, 1.2], to: [.5, .65, 1.2] }]);
L(8, [{ pic: RSEA, from: [.5, .25, 1.2], to: [.5, .7, 1.3] }, cl('k3.mp4', 1, 814, KK), { pic: DCLOSE, from: [.5, .2, 1.3], to: [.5, .5, 1.5] }]);
L(9, [{ pic: TJAI, from: [.3, .5, 1.5], to: [.7, .5, 1.5] }, { pic: RTOWN, from: [.8, .5, 1.5], to: [.25, .5, 1.3] }]);
L(10, [{ pic: TSEA, mode: 'fit', y: 900, from: [.5, .5, 1.0], to: [.5, .5, 1.18] }, { pic: RLAKE, from: [.7, .3, 1.2], to: [.4, .75, 1.3] }, { pic: RWALL, from: [.5, .7, 1.3], to: [.5, .3, 1.2] }]);
L(11, [{ pic: TLNW, from: [.5, .8, 2.2], to: [.5, .6, 1.2] }]);
L(12, [{ pic: RSEA, mode: 'fit', y: 880, from: [.5, .5, 1.0], to: [.5, .5, 1.15] }]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'Capernaum'], [A(3), 'the elders'], [A(5), 'the roof'], [A(6), 'authority'], [A(7), 'greater faith'], [A(8), 'the warning'], [A(10), 'the stones']];

const goldText: React.CSSProperties = { background: 'linear-gradient(180deg,#FFF4C8 0%,#F2CF73 40%,#C99130 75%,#8A5E20 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 18px rgba(240,190,100,.45)) drop-shadow(0 5px 6px rgba(0,0,0,.85))' };
const abs = (x: number, y: number, w?: number): React.CSSProperties => ({ position: 'absolute', left: x, top: y, width: w });
const Title: React.FC<{ t: number; t0: number; t1: number; y: number; lines: string[]; size?: number; style?: ('g' | 'c' | 'r')[]; from?: 'up' | 'zoom' | 'slam' }> = ({ t, t0, t1, y, lines, size = 96, style, from = 'zoom' }) => {
  const a = env(t, t0, t1, .22, .3); if (a <= 0) return null;
  const k = P(t, t0, t0 + .5);
  const sc = from === 'slam' ? lerp(1.9, 1, eout(P(t, t0, t0 + .2))) : from === 'zoom' ? lerp(1.12, 1, eout(k)) : 1;
  const dy = from === 'up' ? (1 - eout(k)) * 50 : 0;
  return <div style={{ ...abs(SL, y + dy, SR - SL), textAlign: 'center', opacity: a, scale: String(sc), transformOrigin: 'center' }}>
    <div style={{ position: 'absolute', left: -120, right: -120, top: -size * .55, bottom: -size * .55, background: 'radial-gradient(ellipse at 50% 50%, rgba(4,4,9,.82) 0%, rgba(4,4,9,.55) 45%, rgba(4,4,9,0) 72%)' }} />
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Matthew 8 · The Centurion</div>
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





const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'greater'), 16, 6], [wt(1, 'die'), 14, 6], [wt(3, 'synagogue'), 14, 6], [wt(5, 'worthy'), 16, 6], [wt(6, 'eighty'), 14, 6], [wt(7, 'faith'), 20, 6], [wt(8, 'cast'), 16, 6], [wt(9, 'distance'), 14, 6], [wt(11, 'expected'), 16, 6], [A(LAST), 14, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(LAST);
const T = (t: number, t0: number, t1: number, lines: string[], size: number, style: ('g' | 'c' | 'r')[], from: 'up' | 'zoom' | 'slam' = 'slam', y = 900) => <Title t={t} t0={t0} t1={t1} y={y} lines={lines} size={size} style={style} from={from} />;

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
    {T(t, .25, wt(0, 'roman', -.1), ['WHY DID JESUS', 'SAY THIS?'], 112, ['g', 'c'])}
    {T(t, wt(0, 'roman', -.1), wt(0, 'than', -.1), ['A ROMAN', 'OFFICER'], 124, ['r', 'c'])}
    {T(t, wt(0, 'than', -.1), NX(0), ['GREATER FAITH', 'THAN ALL ISRAEL'], 92, ['g', 'c'])}
    <Chip s="MATTHEW 8 · LUKE 7" y={1270} a={env(t, A(1), NX(1), .2, .2)} />
    {T(t, A(1), wt(1, 'centurion\'s', -.1), ['CAPERNAUM', ''], 140, ['g', 'c'], 'up')}
    {T(t, wt(1, 'centurion\'s', -.1), wt(1, 'sick', -.1), ['THE CENTURION’S', 'SERVANT'], 100, ['c', 'g'])}
    {T(t, wt(1, 'sick', -.1), NX(1), ['SICK AND', 'READY TO DIE'], 108, ['r', 'c'])}
    {T(t, A(2), wt(2, 'there', -.1), ['HE WAS', 'NO JEW'], 124, ['g', 'c'], 'up')}
    {T(t, wt(2, 'there', -.1), wt(2, 'so', -.1), ['NO ROMAN LEGIONS', 'IN GALILEE'], 84, ['c', 'g'])}
    {T(t, wt(2, 'so', -.1), NX(2), ['HEROD ANTIPAS’S', 'ARMY'], 100, ['g', 'c'])}
    {T(t, A(3), wt(3, 'worthy', -.1), ['IN LUKE:', 'JEWISH ELDERS'], 104, ['g', 'c'], 'up')}
    {T(t, wt(3, 'worthy', -.1), wt(3, 'synagogue', -.1), ['“HE IS WORTHY”', ''], 112, ['g', 'c'])}
    <Chip s="LUKE 7:5" y={1270} a={env(t, wt(3, 'synagogue', -.1), NX(3), .2, .2)} />
    {T(t, wt(3, 'synagogue', -.1), NX(3), ['“HE HATH BUILT US', 'A SYNAGOGUE”'], 84, ['c', 'g'])}
    {T(t, A(4), wt(4, 'comes', -.1), ['IN MATTHEW:', ''], 120, ['g', 'c'], 'up')}
    {T(t, wt(4, 'comes', -.1), wt(4, 'many', -.1), ['HE COMES', 'HIMSELF'], 116, ['c', 'g'])}
    {T(t, wt(4, 'many', -.1), NX(4), ['ONE EARLIER', 'SOURCE?'], 112, ['g', 'c'])}
    {T(t, A(5), wt(5, 'lord', -.1), ['“I WILL COME”', ''], 116, ['g', 'c'], 'up')}
    <Chip s="MATTHEW 8:8" y={1270} a={env(t, wt(5, 'lord', -.1), NX(5), .2, .2)} />
    {T(t, wt(5, 'lord', -.1), wt(5, 'speak', -.1), ['“I AM NOT WORTHY', 'UNDER MY ROOF”'], 80, ['g', 'c'])}
    {T(t, wt(5, 'speak', -.1), NX(5), ['“SPEAK THE', 'WORD ONLY”'], 112, ['c', 'g'])}
    {T(t, A(6), wt(6, 'authority', .5), ['“A MAN UNDER', 'AUTHORITY”'], 100, ['g', 'c'], 'up')}
    {T(t, wt(6, 'authority', .5), wt(6, 'eighty', -.2), ['“GO, AND', 'HE GOETH”'], 116, ['c', 'g'])}
    {T(t, wt(6, 'eighty', -.2), wt(6, 'he', -.1, 1), ['ABOUT', '80 MEN'], 130, ['g', 'c'])}
    {T(t, wt(6, 'he', -.1, 1), NX(6), ['HE KNEW HOW', 'ORDERS TRAVEL'], 96, ['c', 'g'])}
    {T(t, A(7), wt(7, 'verily', -.1), ['JESUS', 'MARVELLED'], 124, ['g', 'c'], 'up')}
    <Chip s="MATTHEW 8:10" y={1270} a={env(t, wt(7, 'verily', -.1), NX(7), .2, .2)} />
    {T(t, wt(7, 'verily', -.1), wt(7, 'no', -.1), ['“NOT SO GREAT', 'FAITH”'], 108, ['g', 'c'])}
    {T(t, wt(7, 'no', -.1), NX(7), ['“NO, NOT', 'IN ISRAEL”'], 124, ['r', 'c'], 'slam')}
    {T(t, A(8), wt(8, 'many', -.1), ['THEN THE', 'WARNING'], 120, ['g', 'r'], 'up')}
    {T(t, wt(8, 'many', -.1), wt(8, 'and', -.1, 1), ['“MANY SHALL COME', 'FROM EAST AND WEST”'], 74, ['g', 'c'])}
    {T(t, wt(8, 'and', -.1, 1), wt(8, 'but', -.1), ['ABRAHAM · ISAAC', 'JACOB'], 96, ['c', 'g'])}
    {T(t, wt(8, 'but', -.1), NX(8), ['THE CHILDREN', 'CAST OUT'], 108, ['c', 'r'], 'slam')}
    {T(t, A(9), wt(9, 'healed', -.3), ['“GO THY WAY”', ''], 116, ['g', 'c'], 'up')}
    {T(t, wt(9, 'healed', -.3), wt(9, 'from', -.1), ['HEALED', 'THE SAME HOUR'], 100, ['g', 'c'])}
    {T(t, wt(9, 'from', -.1), NX(9), ['FROM A', 'DISTANCE'], 124, ['c', 'g'], 'slam')}
    {T(t, A(10), wt(10, 'beneath', -.1), ['CAPERNAUM', 'TODAY'], 112, ['g', 'c'], 'up')}
    {T(t, wt(10, 'beneath', -.1), wt(10, 'some', -.1), ['WHITE LIMESTONE', 'OVER BLACK BASALT'], 76, ['c', 'g'])}
    {T(t, wt(10, 'some', -.1), NX(10), ['THE CENTURION’S', 'SYNAGOGUE?'], 100, ['g', 'c'])}
    {T(t, A(11), wt(11, 'one', -.1), ['THE GREATEST', 'FAITH'], 112, ['g', 'c'], 'up')}
    {T(t, wt(11, 'one', -.1), NX(11), ['FROM THE ONE MAN', 'NOBODY EXPECTED'], 80, ['c', 'g'])}

{/* follow */}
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
  <Shot t={1} t0={0} t1={2} pic={TLNW} from={[.5, .56, 1.0]} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.9) 12%, rgba(4,4,9,.66) 34%, rgba(4,4,9,.12) 56%, rgba(4,4,9,0) 64%, rgba(4,4,9,.6) 88%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 385, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: CR, opacity: .95, textShadow: '0 3px 12px #000' }}>MATTHEW 8 · LUKE 7</div>
  <div style={{ ...abs(90, 460, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 104, lineHeight: 1.06, whiteSpace: 'nowrap' }}>GREATER FAITH<br />THAN ISRAEL</div>
  <div style={{ ...abs(90, 790, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 58, lineHeight: 1.15, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>SAID JESUS OF<br />A ROMAN OFFICER</div>
</AbsoluteFill>;
