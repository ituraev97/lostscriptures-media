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
const DOR = 'Gustave Doré, Bible Gallery (1880)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const WH = mk('t_wh', 1395, 1921, TIS + ' · “Christ healing the withered hand”');
const CITY = mk('t_city', 1554, 2600, TIS + ' · “All the city was gathered together at the door”');
const CORN = mk('t_corn', 1631, 1979, TIS + ' · “The Disciples pluck corn on the Sabbath”');
const HER = mk('t_her', 2029, 1743, TIS + ' · “The Pharisees and the Herodians”');
const LAME = mk('t_lame', 2266, 1672, TIS + ' · “Jesus healing the lame and the blind”');
const SYN = mk('t_syn', 866, 1565, TIS + ' · “Jesus in the Synagogue”');
const TEACH = mk('t_teach', 1070, 1682, TIS + ' · “Jesus teaching in the Synagogue”');
const TEMPT = mk('t_tempt', 2600, 1564, TIS + ' · “The Pharisees and Sadducees come to tempt Jesus”');
const UNC = mk('t_unc', 1114, 1743, TIS + ' · “The man with an unclean spirit in the synagogue”');
const REP = mk('t_rep', 2600, 1764, TIS + ' · “Christ reproving the Pharisees”');
const DSYN = mk('d_syn', 2036, 2600, DOR + ' · “Christ in the Synagogue”');
const DCORN = mk('d_corn', 2036, 2600, DOR + ' · “The Disciples Plucking Corn on the Sabbath”');
const DHEAL = mk('d_heal', 2074, 2600, DOR + ' · “Jesus Healing the Sick”');
const RBETH = mk('rob_beth', 2527, 1653, ROB + ' · Jerusalem, from the road leading to Bethany');
const ROLIV = mk('rob_oliv', 2524, 1656, ROB + ' · Jerusalem, from the Mount of Olives');
const RNAZ = mk('rob_naz', 2476, 1685, ROB + ' · General view of Nazareth');
const RNORTH = mk('rob_north', 2420, 1625, ROB + ' · Jerusalem from the North');
const KK = 'The King of Kings (1927)' + pd;
const FM = 'From the Manger to the Cross (1912)' + pd;
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;
type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, vh: number, credit: string, at = 0): D => ({ clip, at, vh, credit });
const KP = (c: string, at: number, what: string) => cl(c + '.mp4', c === 'kE' ? 812 : 814, KK + ' · ' + what, at);
const FP = (c: string, vh: number, at: number, what: string) => cl(c + '.mp4', vh, FM + ' · ' + what, at);
const ft = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to, mode: 'fit', y: 900 });
const cv = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to });
L(0, [cv(WH, [.5, .6, 1.0], [.5, .58, 1.25]), cv(DSYN, [.55, .45, 1.1], [.56, .32, 1.8])]);
L(1, [cv(TEACH, [.5, .5, 1.1], [.45, .4, 1.5]), cv(SYN, [.5, .4, 1.1], [.5, .7, 1.4])]);
L(2, [cv(UNC, [.5, .3, 1.2], [.55, .6, 1.5])]);
L(3, [cv(WH, [.5, .62, 1.2], [.55, .65, 1.5]), FP('fC', 728, 4, 'Jesus among the crowd'), cv(DSYN, [.56, .32, 1.9], [.55, .34, 1.4])]);
L(4, [cv(WH, [.72, .5, 1.7], [.76, .52, 1.9])]);
L(5, [cv(DSYN, [.56, .31, 2.3], [.56, .31, 2.8]), cv(WH, [.45, .55, 1.5], [.4, .5, 1.9])]);
L(6, [ft(ROLIV, [.7, .4, 1.2], [.3, .45, 1.5]), cv(TEACH, [.5, .5, 1.2], [.55, .65, 1.8])]);
L(7, [ft(RNAZ, [.3, .5, 1.2], [.7, .5, 1.5]), cv(SYN, [.5, .6, 1.2], [.55, .4, 1.5])]);
L(8, [cv(WH, [.42, .62, 1.3], [.45, .68, 1.6]), FP('fC', 728, 16, 'Jesus speaks to the crowd'), cv(DHEAL, [.5, .55, 1.1], [.45, .5, 1.7])]);
L(9, [FP('fD', 728, 5, 'Jesus teaching the crowd'), ft(RNORTH, [.4, .6, 1.3], [.7, .55, 1.6])]);
L(10, [KP('kD', 1, 'the rulers confer')]);
L(11, [ft(HER, [.3, .5, 1.3], [.7, .5, 1.5]), KP('kB', 3, 'men in council')]);
L(12, [ft(RNAZ, [.5, .5, 1.0], [.5, .45, 1.9]), KP('kG', 2, 'plotting')]);
L(13, [cv(DCORN, [.5, .5, 1.1], [.5, .45, 1.7]), ft(REP, [.3, .5, 1.5], [.7, .45, 1.5]), cv(WH, [.5, .6, 1.1], [.5, .55, 1.6])]);
L(14, [{ pic: DSYN, mode: 'cover', from: [.5, .4, 1.0], to: [.5, .4, 1.15] }]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'the hand'], [A(5), 'the anger'], [A(6), 'the law'], [A(8), 'the word'], [A(11), 'the plot'], [A(13), 'the end']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Mark 3 · the withered hand</div>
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






const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'anger'), 16, 6], [wt(1, 'withered'), 12, 6], [wt(2, 'accuse'), 14, 6], [wt(3, 'kill'), 18, 6], [wt(4, 'peace'), 12, 6], [wt(5, 'anger'), 22, 6], [wt(5, 'grieved'), 12, 6], [wt(6, 'danger'), 14, 6], [wt(7, 'emergency'), 16, 6], [wt(7, 'sundown'), 14, 6], [wt(8, 'stretch'), 18, 6], [wt(8, 'restored'), 14, 6], [wt(9, 'sheep'), 12, 6], [wt(10, 'madness'), 20, 6], [wt(11, 'destroy'), 20, 6], [wt(12, 'allies'), 16, 6], [wt(13, 'plot'), 18, 6], [wt(13, 'sabbath'), 16, 6], [A(LAST), 14, 6]];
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
    {T(t, .25, NX(0), ['LOOKED AT THEM', 'WITH ANGER'], 96, ['g', 'r'])}
    <Chip s="MARK 3:1–6" y={1270} a={env(t, A(1), NX(1), .2, .2)} />
    {T(t, A(1), NX(1), ['A WITHERED HAND', 'ON THE SABBATH'], 96, ['g', 'c'], 'up')}
    {T(t, A(2), NX(2), ['“THAT THEY MIGHT', 'ACCUSE HIM”'], 88, ['c', 'g'])}
    {T(t, A(3), wt(3, 'then', -.1), ['“STAND FORTH”'], 130, ['g'], 'slam')}
    {T(t, wt(3, 'is', -.1), wt(3, 'to', -.1, 2), ['“IS IT LAWFUL TO', 'DO GOOD OR EVIL?”'], 70, ['c', 'g'])}
    {T(t, wt(3, 'to', -.1, 2), NX(3), ['SAVE LIFE', 'OR KILL?'], 118, ['c', 'r'])}
    {T(t, A(4), NX(4), ['THEY HELD', 'THEIR PEACE'], 112, ['c', 'g'], 'slam')}
    <Chip s="MARK 3:5" y={1270} a={env(t, A(5), NX(5), .2, .2)} />
    {T(t, A(5), wt(5, 'being', -.1), ['“LOOKED ROUND ABOUT', 'WITH ANGER”'], 80, ['g', 'r'])}
    {T(t, wt(5, 'being', -.1), NX(5), ['“GRIEVED FOR THE', 'HARDNESS OF THEIR HEARTS”'], 60, ['c', 'g'])}
    {T(t, A(6), wt(6, 'later', -.1), ['WHY THE', 'FIGHT?'], 124, ['g', 'c'], 'up')}
    <Chip s="THE MISHNAH · YOMA 8:6" y={1270} a={env(t, wt(6, 'later', -.1), NX(6), .2, .2)} size={26} />
    {T(t, wt(6, 'later', -.1), wt(6, 'danger', -.1), ['JEWISH LAW,', 'WRITTEN c. AD 200'], 80, ['c', 'g'])}
    {T(t, wt(6, 'danger', -.1), wt(6, 'even', -.1), ['DANGER TO LIFE', 'OVERRIDES THE SABBATH'], 66, ['r', 'c'])}
    {T(t, wt(6, 'even', -.1), NX(6), ['EVEN A', 'DOUBT'], 120, ['c', 'g'])}
    {T(t, A(7), wt(7, 'shabbat', -.1), ['A WITHERED HAND:', 'NO EMERGENCY'], 78, ['g', 'c'], 'up')}
    <Chip s="MISHNAH · SHABBAT 22:6" y={1270} a={env(t, wt(7, 'shabbat', -.1), wt(7, 'the', -.1), .2, .2)} size={26} />
    {T(t, wt(7, 'shabbat', -.1), wt(7, 'the', -.1), ['SETTING A BONE:', 'FORBIDDEN'], 80, ['c', 'r'])}
    {T(t, wt(7, 'the', -.1), NX(7), ['IT COULD WAIT', 'UNTIL SUNDOWN'], 88, ['g', 'c'])}
    {T(t, A(8), wt(8, 'no', -.1, 1), ['NO WORK', 'AT ALL'], 118, ['g', 'c'], 'up')}
    {T(t, wt(8, 'no', -.1, 1), wt(8, 'only', -.1), ['NO TOUCH', 'NO TOOL'], 118, ['c', 'g'])}
    {T(t, wt(8, 'only', -.1), wt(8, 'stretch', -.1), ['ONLY', 'WORDS'], 140, ['g', 'c'])}
    {T(t, wt(8, 'stretch', -.1), wt(8, 'and', -.1), ['“STRETCH FORTH', 'THINE HAND”'], 90, ['g', 'c'])}
    {T(t, wt(8, 'and', -.1), NX(8), ['RESTORED', 'WHOLE'], 124, ['c', 'g'])}
    <Chip s="MATTHEW 12:11–12" y={1270} a={env(t, A(9), NX(9), .2, .2)} />
    {T(t, A(9), wt(9, 'how', -.1), ['A SHEEP IN A PIT', 'ON THE SABBATH?'], 78, ['g', 'c'], 'up')}
    {T(t, wt(9, 'how', -.1), NX(9), ['“HOW MUCH THEN', 'IS A MAN BETTER', 'THAN A SHEEP?”'], 70, ['g', 'c', 'g'], 'slam', 840)}
    <Chip s="LUKE 6:11" y={1270} a={env(t, A(10), NX(10), .2, .2)} />
    {T(t, A(10), NX(10), ['“FILLED WITH', 'MADNESS”'], 118, ['r', 'c'])}
    <Chip s="MARK 3:6" y={1270} a={env(t, A(11), NX(11), .2, .2)} />
    {T(t, A(11), wt(11, 'the', -.1), ['MARK IS', 'COLDER'], 120, ['g', 'c'], 'up')}
    {T(t, wt(11, 'the', -.1), wt(11, 'with', -.1), ['STRAIGHTWAY', 'THEY TOOK COUNSEL'], 80, ['g', 'c'])}
    {T(t, wt(11, 'with', -.1), NX(11), ['WITH THE HERODIANS', 'TO DESTROY HIM'], 66, ['c', 'r'])}
    {T(t, A(12), wt(12, 'supporters', -.1), ['THE', 'HERODIANS'], 124, ['c', 'g'], 'up')}
    {T(t, wt(12, 'supporters', -.1), wt(12, 'the', -.1, 1), ['HEROD’S FAMILY', 'RULED GALILEE'], 84, ['c', 'g'])}
    {T(t, wt(12, 'the', -.1, 1), wt(12, 'unlikely', -.1), ['THE HEROD WHO', 'BEHEADED JOHN'], 84, ['c', 'r'])}
    {T(t, wt(12, 'unlikely', -.1), NX(12), ['UNLIKELY', 'ALLIES'], 124, ['g', 'c'])}
    {T(t, A(13), wt(13, 'four', -.1), ['ONLY', 'CHAPTER 3'], 124, ['g', 'c'], 'up')}
    {T(t, wt(13, 'four', -.1), wt(13, 'here', -.1), ['FOUR DISPUTES', 'BEFORE IT'], 92, ['c', 'g'])}
    {T(t, wt(13, 'here', -.1), wt(13, 'over', -.1), ['THE PLOT TO', 'DESTROY HIM'], 92, ['c', 'r'])}
    {T(t, wt(13, 'over', -.1), NX(13), ['OVER A HAND', 'ON A SABBATH'], 90, ['g', 'r'])}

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
  <Shot t={1} t0={0} t1={2} pic={WH} mode="cover" from={[.5, .6, 1.0]} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.94) 12%, rgba(4,4,9,.8) 34%, rgba(4,4,9,.3) 56%, rgba(4,4,9,0) 66%, rgba(4,4,9,.6) 88%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 385, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 38, letterSpacing: 5, color: CR, opacity: .95, textShadow: '0 3px 12px #000' }}>MARK 3 · THE WITHERED HAND</div>
  <div style={{ ...abs(90, 455, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 132, lineHeight: 1.06, whiteSpace: 'nowrap' }}>LOOKED AT</div>
  <div style={{ ...abs(90, 600, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 132, lineHeight: 1.06, whiteSpace: 'nowrap' }}>THEM</div>
  <div style={{ ...abs(90, 760, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 118, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>WITH ANGER</div>
  <div style={{ ...abs(90, 925, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 52, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>why was Jesus angry on the Sabbath?</div>
</AbsoluteFill>;
