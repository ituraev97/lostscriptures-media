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
const TIS = 'James Tissot', DOR = 'Gustave Doré (1866)';
const T9 = ' (1886–94)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const LEPERS = mk('t_lepers', 1773, 2600, TIS + ', Healing of the Lepers at Capernaum' + T9);
const POSS = mk('t_possessed', 1088, 1601, TIS + ', The Man with an Unclean Spirit in the Synagogue' + T9);
const DOOR = mk('t_door', 1498, 2600, TIS + ', All the City Was Gathered Together at the Door' + T9);
const JAIRUS = mk('t_jairus', 2600, 1743, TIS + ', The Raising of Jairus’ Daughter' + T9);
const PETER = mk('t_peter', 2600, 1605, TIS + ', The Charge to Saint Peter' + T9);
const RENDS = mk('t_rends', 2600, 1466, TIS + ', The High Priest Rends His Clothes' + T9);
const FINISHED = mk('t_finished', 1766, 2600, TIS + ', It Is Finished' + T9);
const CALVARY = mk('t_calvary', 1893, 2600, TIS + ', The Crowd Leave Calvary' + T9);
const THIEF = mk('t_thief', 1573, 2600, TIS + ', The Pardon of the Penitent Thief' + T9);
const HEAL = mk('d_heal', 2046, 2577, DOR + ', Jesus Healing the Sick' + pd);
const CROSS = mk('d_cross', 2071, 2577, DOR + ', The Crucifixion' + pd);
const CLOSE = mk('d_close', 2046, 2577, DOR + ', The Close of the Crucifixion' + pd);
const JER = mk('r_jer', 2447, 1571, 'David Roberts, The Holy Land (1842–49), Jerusalem from the Road to Bethany' + pd);
const KK = 'The King of Kings (1927)' + pd;

const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const LAST = SEG.length - 1;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh = 814): D => ({ clip, at, vh, credit: KK });
L(0, [{ pic: LEPERS, from: [.5, .72, 1.5], to: [.5, .58, 1.15] }, cl('k4200.mp4', .2)]);
L(1, [{ pic: LEPERS, from: [.5, .55, 1.0], to: [.5, .75, 1.4] }, { pic: LEPERS, from: [.45, .62, 1.9], to: [.5, .66, 1.7] }, { pic: JER, from: [.3, .5, 1.2], to: [.75, .5, 1.3] }]);
L(2, [{ pic: DOOR, from: [.38, .25, 1.8], to: [.42, .3, 1.5] }, { pic: HEAL, from: [.62, .55, 1.6], to: [.6, .5, 1.3] }]);
L(3, [{ pic: LEPERS, from: [.5, .7, 1.8], to: [.5, .62, 2.0] }, cl('k3300.mp4', .2)]);
L(4, [cl('k4200.mp4', 2.0), { pic: JER, from: [.3, .5, 1.15], to: [.45, .5, 1.35] }, { pic: DOOR, from: [.5, .8, 1.4], to: [.5, .7, 1.2] }]);
L(5, [{ pic: POSS, from: [.5, .25, 1.4], to: [.4, .5, 1.5] }, { pic: JAIRUS, from: [.5, .3, 1.5], to: [.55, .35, 1.25] }]);
L(6, [{ pic: PETER, mode: 'fit', y: 880, from: [.5, .5, 1.0], to: [.5, .5, 1.1] }, cl('k3300.mp4', 2.0), { pic: DOOR, from: [.3, .45, 1.7], to: [.45, .55, 1.4] }]);
L(7, [cl('k6540.mp4', .2), { pic: JER, from: [.6, .5, 1.3], to: [.3, .5, 1.2] }, { pic: CROSS, from: [.5, .75, 1.5], to: [.55, .8, 1.3] }]);
L(8, [{ pic: PETER, from: [.55, .4, 1.4], to: [.45, .5, 1.6] }, cl('k3300.mp4', 1.0)]);
L(9, [{ pic: RENDS, mode: 'fit', y: 880, from: [.5, .5, 1.0], to: [.5, .5, 1.1] }, cl('k3420.mp4', .2), { pic: RENDS, from: [.5, .55, 1.3], to: [.6, .5, 1.6] }]);
L(10, [{ pic: FINISHED, from: [.5, .35, 1.5], to: [.5, .4, 1.3] }, { pic: CLOSE, from: [.5, .3, 1.4], to: [.5, .45, 1.2] }]);
L(11, [{ pic: DOOR, from: [.4, .3, 1.5], to: [.4, .4, 1.2] }, { pic: THIEF, from: [.5, .25, 1.5], to: [.5, .35, 1.3] }]);
L(12, [{ pic: CALVARY, from: [.5, .5, 1.1], to: [.5, .4, 1.3] }]);

const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const CH: [number, string][] = [[0, 'the order'], [A(1), 'the leper'], [A(5), 'the pattern'], [A(6), 'the theories'], [A(9), 'the answer']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Mark 1 · the messianic secret</div>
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

const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'tells'), 12, 6], [wt(1, 'law'), 10, 5], [wt(2, 'will'), 12, 6], [wt(3, 'snorting'), 14, 6], [wt(4, 'now'), 12, 6], [wt(5, 'raises'), 12, 6], [wt(6, 'messianic'), 14, 6], [wt(7, 'rome'), 14, 6], [wt(8, 'jesus'), 10, 5], [wt(9, 'plainly'), 18, 6], [wt(10, 'truly'), 16, 6], [wt(11, 'only'), 16, 6], [A(LAST), 12, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(LAST);

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  const flash = env(t, wt(10, 'truly'), wt(10, 'truly') + .4, .03, .3) * .35;
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SHs.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    <AbsoluteFill style={{ background: '#FFF6E0', opacity: flash * .7 }} />
    <Credit s={t < F ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />

    <Title t={t} t0={.25} t1={wt(0, 'tells', -.1)} y={900} lines={['“TELL','NO ONE”']} size={120} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(0, 'tells', -.1)} t1={wt(0, 'why', -.1)} y={900} lines={['HE TELLS','EVERYONE']} size={104} style={['c','r']} from="slam" />
    <Title t={t} t0={wt(0, 'why', -.1)} t1={NX(0)} y={900} lines={['WHY THE','SECRET?']} size={116} style={['g','c']} from="slam" />
    <Chip s="MARK 1" y={1170} a={env(t, A(1), NX(1), .2, .2)} />
    <Title t={t} t0={A(1)} t1={wt(1, 'law', -.1)} y={900} lines={['A LEPER','KNEELS']} size={116} style={['c','g']} from="up" />
    <Title t={t} t0={wt(1, 'law', -.1)} t1={wt(1, 'if', -.1)} y={900} lines={['OUTSIDE','THE CAMP']} size={110} style={['c','r']} from="up" />
    <Title t={t} t0={wt(1, 'if', -.1)} t1={NX(1)} y={880} lines={['“THOU CANST','MAKE ME CLEAN”']} size={74} style={['g','c']} from="slam" />
    <Title t={t} t0={A(2)} t1={wt(2, 'will', -.1)} y={900} lines={['HE TOUCHES','HIM']} size={112} style={['c','g']} from="up" />
    <Title t={t} t0={wt(2, 'will', -.1)} t1={wt(2, 'most', -.1)} y={880} lines={['“I WILL.','BE THOU CLEAN”']} size={90} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(2, 'most', -.1)} t1={NX(2)} y={900} lines={['COMPASSION?','OR ANGER?']} size={96} style={['c','r']} from="slam" />
    <Title t={t} t0={A(3)} t1={wt(3, 'snorting', -.2)} y={900} lines={['THE GREEK','TURNS HARSH']} size={104} style={['c','r']} from="up" />
    <Title t={t} t0={wt(3, 'snorting', -.2)} t1={wt(3, 'see', -.1)} y={900} lines={['A SNORT,','LIKE A HORSE']} size={104} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(3, 'see', -.1)} t1={NX(3)} y={880} lines={['“SAY NOTHING','TO ANY MAN”']} size={74} style={['g','c']} from="slam" />
    <Title t={t} t0={A(4)} t1={wt(4, 'now', -.1)} y={900} lines={['HE CANNOT','KEEP QUIET']} size={106} style={['c','g']} from="up" />
    <Title t={t} t0={wt(4, 'now', -.1)} t1={wt(4, 'jesus', -.1, 1)} y={900} lines={['NO TOWN','OPENLY']} size={116} style={['c','r']} from="up" />
    <Title t={t} t0={wt(4, 'jesus', -.1, 1)} t1={NX(4)} y={900} lines={['JESUS IS','LEFT OUTSIDE']} size={100} style={['g','c']} from="slam" />
    <Title t={t} t0={A(5)} t1={wt(5, 'demons', -.1)} y={900} lines={['AGAIN AND','AGAIN']} size={112} style={['c','g']} from="up" />
    <Title t={t} t0={wt(5, 'demons', -.1)} t1={wt(5, 'raises', -.1)} y={900} lines={['DEMONS','SILENCED']} size={116} style={['c','r']} from="slam" />
    <Title t={t} t0={wt(5, 'raises', -.1)} t1={NX(5)} y={900} lines={['“TELL','NO ONE”']} size={120} style={['g','c']} from="slam" />
    <Title t={t} t0={A(6)} t1={wt(6, 'messianic', -.15)} y={900} lines={['1901','WILLIAM WREDE']} size={96} style={['g','c']} from="up" />
    <Title t={t} t0={wt(6, 'messianic', -.15)} t1={wt(6, 'he', -.1)} y={900} lines={['THE MESSIANIC','SECRET']} size={92} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(6, 'he', -.1)} t1={NX(6)} y={900} lines={['MARK INVENTED','THE SILENCE?']} size={78} style={['c','r']} from="slam" />
    <Title t={t} t0={A(7)} t1={wt(7, 'in', -.1)} y={900} lines={['OTHERS SAY','DANGER']} size={104} style={['c','r']} from="up" />
    <Title t={t} t0={wt(7, 'in', -.1)} t1={wt(7, 'josephus', -.1)} y={900} lines={['THE CROWD','WANTS A KING']} size={98} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(7, 'josephus', -.1)} t1={wt(7, 'rome', -.1)} y={900} lines={['PROPHET AFTER','PROPHET']} size={92} style={['c','g']} from="slam" />
    <Title t={t} t0={wt(7, 'rome', -.1)} t1={NX(7)} y={900} lines={['ROME SENDS','SOLDIERS']} size={104} style={['c','r']} from="slam" />
    <Title t={t} t0={A(8)} t1={wt(8, 'thou', -.1)} y={900} lines={['EVEN PETER','GETS IT WRONG']} size={96} style={['c','g']} from="up" />
    <Title t={t} t0={wt(8, 'thou', -.1)} t1={wt(8, 'jesus', -.1)} y={880} lines={['“THOU ART','THE CHRIST”']} size={96} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(8, 'jesus', -.1)} t1={NX(8)} y={900} lines={['SILENCE,','THEN DEATH']} size={110} style={['c','r']} from="slam" />
    <Title t={t} t0={A(9)} t1={wt(9, 'art', -.25)} y={900} lines={['IT ENDS AT','HIS TRIAL']} size={104} style={['c','g']} from="up" />
    <Title t={t} t0={wt(9, 'art', -.25)} t1={wt(9, 'and', -.1)} y={880} lines={['“ART THOU','THE CHRIST?”']} size={94} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(9, 'and', -.1)} t1={wt(9, 'plainly', -.2)} y={900} lines={['FIRST TIME','IN MARK']} size={100} style={['c','g']} from="up" />
    <Title t={t} t0={wt(9, 'plainly', -.2)} t1={NX(9)} y={900} lines={['“I AM.”']} size={150} style={['g']} from="slam" />
    <Title t={t} t0={A(10)} t1={wt(10, 'roman', -.1)} y={900} lines={['THE CHARGE:','KING OF THE JEWS']} size={78} style={['c','g']} from="up" />
    <Title t={t} t0={wt(10, 'roman', -.1)} t1={wt(10, 'truly', -.1)} y={900} lines={['A ROMAN','CENTURION']} size={104} style={['c','g']} from="slam" />
    <Title t={t} t0={wt(10, 'truly', -.1)} t1={NX(10)} y={900} lines={['“SON','OF GOD”']} size={130} style={['g','r']} from="slam" />
    <Title t={t} t0={A(11)} t1={wt(11, 'in', -.1)} y={900} lines={['NEVER ABOUT','HIDING MIRACLES']} size={80} style={['c','g']} from="up" />
    <Title t={t} t0={wt(11, 'in', -.1)} t1={wt(11, 'only', -.1)} y={900} lines={['NOT FROM','HIS POWER']} size={104} style={['c','r']} from="up" />
    <Title t={t} t0={wt(11, 'only', -.1)} t1={NX(11)} y={900} lines={['ONLY FROM','THE CROSS']} size={108} style={['g','r']} from="slam" />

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

/* TikTok cover: all text inside y 280–1640 */
export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={LEPERS} from={[.48, .5, 1.08]} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.97) 14%, rgba(4,4,9,.82) 33%, rgba(4,4,9,0) 47%, rgba(4,4,9,0) 74%, rgba(4,4,9,.9) 85%, rgba(4,4,9,.97) 93%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: CR, opacity: .9 }}>MARK 1</div>
  <div style={{ ...abs(90, 450, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 132, lineHeight: 1.05, whiteSpace: 'nowrap' }}>TELL<br />NO ONE</div>
  <div style={{ ...abs(90, 1440, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 50, lineHeight: 1.12, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>JESUS ORDERED SILENCE.<br />THE MAN TOLD EVERYONE.</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
