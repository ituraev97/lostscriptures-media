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
const TIS = 'James Tissot', ROB = 'David Roberts, The Holy Land (1842–49)', DOR = 'Gustave Doré (1866)';
const T4 = ' (1904)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const SARAI = mk('t_sarai', 2429, 1548, TIS + ', Sarai Sendeth Hagar Away' + T4);
const ANGEL = mk('t_angel', 1402, 2139, TIS + ', Hagar and the Angel in the Desert' + T4);
const DEPART = mk('t_depart', 1711, 2526, TIS + ', Hagar Departeth from Abraham' + T4);
const ARCHER = mk('t_archer', 1420, 2299, TIS + ', Ishmael the Archer' + T4);
const PALACE = mk('t_palace', 2600, 1673, TIS + ', Sarai Is Taken to Pharaoh’s Palace' + T4);
const EGYPT = mk('t_egypt', 1762, 1320, TIS + ', The Egyptians Admire Sarai’s Beauty' + T4);
const EXPEL = mk('d_expel', 2084, 2600, DOR + ', The Expulsion of Hagar' + pd);
const WILD = mk('d_wild', 2119, 2577, DOR + ', Hagar in the Wilderness' + pd);
const ENGEDI = mk('r_engedi', 2568, 1635, ROB + ', Wilderness of Engedi' + pd);
const DEAD = mk('r_dead', 2086, 1411, ROB + ', The Dead Sea, Looking Towards Moab' + pd);
const MC = 'From the Manger to the Cross (1912)' + pd;

// ---- timing helpers (segment i of the voice) ----
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0, n = 0) => { const toks = SEG[i].txt.split(' '); const ks = toks.map((x, j) => x.toLowerCase().replace(/[^a-z']/g, '') === w ? j : -1).filter(j => j >= 0); const k = ks.length ? ks[Math.min(n, ks.length - 1)] : 0; return (SEG[i].ws[k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const EN = (i: number, o = 0) => SEG[i].e + o;
const LAST = SEG.length - 1;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { if (SEG[i].e - SEG[i].s < .05) return; const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === LAST ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh = 722, credit = MC): D => ({ clip, at, vh, credit });
L(0, [{ pic: DEPART, from: [.45, .45, 1.15], to: [.4, .7, 1.7] }, { pic: EXPEL, from: [.45, .35, 1.2], to: [.4, .5, 1.5] }]);
L(1, [{ pic: EGYPT, from: [.3, .5, 1.2], to: [.8, .5, 1.3] }, { pic: SARAI, from: [.2, .5, 1.1], to: [.85, .45, 1.3] }]);
L(2, [cl('m900.mp4', .3, 720, MC), { pic: PALACE, from: [.2, .5, 1.1], to: [.8, .5, 1.25] }]);
L(3, [{ pic: SARAI, from: [.25, .55, 1.8], to: [.15, .6, 1.4] }, { pic: SARAI, from: [.85, .4, 1.9], to: [.9, .5, 1.4] }, { pic: ENGEDI, from: [.7, .5, 1.1], to: [.2, .5, 1.3] }]);
L(4, [{ pic: ANGEL, from: [.5, .25, 1.4], to: [.5, .5, 1.15] }, cl('m448.mp4', .3, 734, MC), { pic: ENGEDI, from: [.2, .5, 1.3], to: [.8, .5, 1.1] }]);
L(5, [{ pic: ANGEL, from: [.65, .7, 1.7], to: [.65, .4, 1.5] }, { pic: ANGEL, from: [.5, .85, 1.5], to: [.5, .75, 1.25] }]);
L(6, [{ pic: EXPEL, from: [.2, .55, 1.8], to: [.35, .45, 1.4] }, { pic: DEAD, from: [.8, .5, 1.1], to: [.2, .5, 1.25] }]);
L(7, [{ pic: EXPEL, from: [.45, .3, 1.8], to: [.5, .35, 1.3] }, { pic: SARAI, from: [.85, .35, 1.6], to: [.6, .5, 1.2] }]);
L(8, [{ pic: DEPART, from: [.5, .2, 1.4], to: [.5, .4, 1.15] }, { pic: DEAD, from: [.2, .5, 1.1], to: [.85, .5, 1.3] }, { pic: ARCHER, from: [.5, .3, 1.3], to: [.5, .6, 1.15] }]);
L(9, [{ pic: DEPART, from: [.35, .3, 1.9], to: [.45, .5, 1.5] }, { pic: DEPART, from: [.5, .8, 1.5], to: [.4, .6, 1.2] }, { pic: EXPEL, from: [.6, .3, 1.7], to: [.45, .65, 1.3] }]);
L(10, [{ pic: ENGEDI, from: [.3, .55, 1.15], to: [.8, .5, 1.25] }, { pic: WILD, from: [.5, .85, 1.4], to: [.5, .3, 1.15] }, cl('m1303.mp4', .3, 720, MC)]);
L(11, [{ pic: WILD, from: [.4, .35, 1.8], to: [.4, .4, 1.3] }, { pic: ANGEL, from: [.5, .15, 1.5], to: [.5, .3, 1.2] }]);
L(12, [{ pic: ANGEL, from: [.5, .88, 1.8], to: [.5, .6, 1.25] }, { pic: ARCHER, from: [.5, .85, 1.6], to: [.55, .4, 1.15] }]);
L(13, [{ pic: DEPART, from: [.6, .35, 1.4], to: [.35, .6, 1.2] }, { pic: DEAD, from: [.8, .5, 1.1], to: [.2, .5, 1.3] }, { pic: WILD, from: [.4, .4, 1.7], to: [.5, .6, 1.2] }]);
L(14, [{ pic: ENGEDI, mode: 'fit', y: 860, from: [.5, .5, 1.0], to: [.5, .5, 1.08] }]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);

const CH: [number, string][] = [[0, 'the bread'], [A(1), 'the slave girl'], [A(4), 'the spring'], [A(7), 'cast out'], [A(10), 'the desert']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Genesis 16 &amp; 21</div>
    <div style={{ position: 'absolute', left: SR - 300, top: y - 34, width: 300, textAlign: 'right', fontFamily: MONO, fontSize: 22, color: 'rgba(243,231,207,.45)' }}>{`${ci + 1}/${n}`}</div>
    <div style={{ position: 'absolute', left: SR - 300, top: y - 2 + (1 - ca) * 12, width: 300, textAlign: 'right', fontFamily: CORI, fontWeight: 600, fontSize: 32, color: G, opacity: ca }}>{CH[ci][1]}</div>
    {CH.map(([s], i) => { const en = i < n - 1 ? CH[i + 1][0] : DUR - 1; const p = clamp((t - s) / (en - s));
      return <div key={i} style={{ position: 'absolute', left: SL + i * (sw + gap), top: y + 54, width: sw, height: 5, borderRadius: 3, background: 'rgba(243,231,207,.14)' }}><div style={{ width: `${p * 100}%`, height: '100%', borderRadius: 3, background: i === 4 ? RED : G }} /></div>; })}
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

const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'abraham'), 14, 6], [wt(3, 'runs'), 12, 5], [wt(5, 'el'), 14, 6], [wt(7, 'cast'), 14, 6], [wt(9, 'bread'), 12, 5], [wt(10, 'death'), 14, 6], [wt(11, 'hears'), 14, 6], [wt(12, 'well'), 10, 5], [wt(13, 'only'), 12, 6], [A(LAST), 12, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(LAST);

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  const flash = env(t, wt(11, 'hears'), wt(11, 'hears') + .4, .03, .3) * .35;
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SHs.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    <AbsoluteFill style={{ background: '#FFF6E0', opacity: flash * .7 }} />
    <Credit s={t < F ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />

    <Title t={t} t0={.25} t1={wt(0, 'abraham', -0.1)} y={900} lines={['BREAD AND','A WATER SKIN']} size={96} style={['c','g']} from="up" />
    <Title t={t} t0={wt(0, 'abraham', -0.15)} t1={NX(0)} y={900} lines={['ABRAHAM','AND ISHMAEL']} size={100} style={['g','c']} from="slam" />
    <Chip s="GENESIS 16" y={1140} a={env(t, A(1), wt(1, 'sarai') + 1.5, .2, .2)} />
    <Title t={t} t0={A(1)} t1={wt(1, 'gives', -0.1)} y={900} lines={['SARAI HAS','NO CHILD']} size={100} style={['c','r']} from="up" />
    <Title t={t} t0={wt(1, 'gives', -0.1)} t1={NX(1)} y={900} lines={['SHE GIVES','HAGAR TO ABRAM']} size={84} style={['c','g']} from="slam" />
    <Title t={t} t0={A(2)} t1={wt(2, 'contracts', -0.1)} y={900} lines={['A REAL','CUSTOM']} size={116} style={['c','g']} from="up" />
    <Chip s="NUZI · HAMMURABI" y={1140} a={env(t, wt(2, 'contracts') - .1, NX(2), .2, .2)} />
    <Title t={t} t0={A(3)} t1={wt(3, 'harsh', -0.1)} y={900} lines={['HAGAR','CONCEIVES']} size={112} style={['g','c']} from="up" />
    <Title t={t} t0={wt(3, 'harsh', -0.1)} t1={wt(3, 'runs', -0.1)} y={900} lines={['SARAI IS','HARSH']} size={104} style={['c','r']} from="slam" />
    <Title t={t} t0={wt(3, 'runs', -0.15)} t1={NX(3)} y={900} lines={['HAGAR','RUNS']} size={128} style={['g','c']} from="slam" />
    <Title t={t} t0={A(4)} t1={wt(4, 'call', -0.1)} y={900} lines={['AN ANGEL','FINDS HER']} size={100} style={['c','g']} from="up" />
    <Title t={t} t0={wt(4, 'call', -0.1)} t1={NX(4)} y={900} lines={['“CALL HIM','ISHMAEL”']} size={100} style={['c','g']} from="slam" />
    <Title t={t} t0={A(5)} t1={wt(5, 'el', -0.15)} y={900} lines={['SHE GIVES','GOD A NAME']} size={100} style={['c','g']} from="up" />
    <Title t={t} t0={wt(5, 'el', -0.15)} t1={NX(5)} y={860} lines={['EL ROI']} size={150} style={['g']} from="slam" />
    <Sub s="“the God who sees me”" y={1080} a={env(t, wt(5, 'who') - .1, NX(5), .25, .25)} size={54} color={GL} />
    <Title t={t} t0={A(6)} t1={wt(6, 'sarah', -0.1)} y={900} lines={['FOURTEEN','YEARS LATER']} size={96} style={['c','g']} from="up" />
    <Title t={t} t0={wt(6, 'sarah', -0.1)} t1={wt(6, 'mocking', -0.3)} y={900} lines={['ISAAC','IS BORN']} size={116} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(6, 'mocking', -0.3)} t1={NX(6)} y={900} lines={['ISHMAEL','“MOCKING”']} size={104} style={['c','r']} from="slam" />
    <Chip s="GENESIS 21 : 10" y={1140} a={env(t, A(7), NX(7), .2, .2)} />
    <Title t={t} t0={A(7)} t1={wt(7, 'sarah', -0.1)} y={900} lines={['“CAST OUT','THIS SLAVE WOMAN”']} size={78} style={['c','r']} from="up" />
    <Title t={t} t0={wt(7, 'inheritance', -0.3)} t1={NX(7)} y={900} lines={['NOT HEIR','WITH ISAAC']} size={104} style={['c','g']} from="slam" />
    <Title t={t} t0={A(8)} t1={wt(8, 'but', -0.1)} y={900} lines={['VERY GRIEVOUS','TO ABRAHAM']} size={90} style={['c','g']} from="up" />
    <Title t={t} t0={wt(8, 'listen', -0.1)} t1={wt(8, 'ishmael', -0.1)} y={900} lines={['“LISTEN','TO SARAH”']} size={104} style={['c','g']} from="slam" />
    <Title t={t} t0={wt(8, 'nation', -0.25)} t1={NX(8)} y={900} lines={['A NATION','TOO']} size={116} style={['g','c']} from="slam" />
    <Title t={t} t0={A(9)} t1={wt(9, 'bread', -0.1)} y={900} lines={['AT DAWN']} size={140} style={['c']} from="up" />
    <Title t={t} t0={wt(9, 'bread', -0.1)} t1={wt(9, 'ishmael', -0.1)} y={900} lines={['BREAD AND A','SKIN OF WATER']} size={88} style={['c','g']} from="slam" />
    <Title t={t} t0={wt(9, 'ishmael', -0.1)} t1={NX(9)} y={900} lines={['ISHMAEL IS','ABOUT SIXTEEN']} size={90} style={['c','r']} from="slam" />
    <Chip s="WILDERNESS OF BEERSHEBA" y={1140} a={env(t, A(10), wt(10, 'leaves'), .2, .2)} />
    <Title t={t} t0={A(10)} t1={wt(10, 'leaves', -0.1)} y={900} lines={['THE WATER','RUNS OUT']} size={108} style={['c','r']} from="up" />
    <Title t={t} t0={wt(10, 'let', -0.15)} t1={NX(10)} y={900} lines={['“LET ME NOT SEE','THE DEATH','OF THE CHILD”']} size={72} style={['g','c','r']} from="slam" />
    <Title t={t} t0={A(11)} t1={wt(11, 'ishmael', -0.1)} y={900} lines={['THEN GOD','HEARS']} size={116} style={['c','g']} from="slam" />
    <Title t={t} t0={wt(11, 'ishmael', -0.1)} t1={wt(11, 'angel', -0.1)} y={900} lines={['ISHMAEL =','“GOD HEARS”']} size={98} style={['g','c']} from="slam" />
    <Title t={t} t0={wt(11, 'voice', -0.2)} t1={NX(11)} y={900} lines={['THE VOICE','OF THE LAD']} size={100} style={['c','g']} from="slam" />
    <Title t={t} t0={A(12)} t1={wt(12, 'she', -0.1)} y={900} lines={['GOD OPENS','HER EYES']} size={104} style={['c','g']} from="up" />
    <Title t={t} t0={wt(12, 'well', -0.25)} t1={NX(12)} y={900} lines={['A WELL','OF WATER']} size={116} style={['g','c']} from="slam" />
    <Title t={t} t0={A(13)} t1={wt(13, 'but', -0.1)} y={900} lines={['ABRAHAM SENT','HER AWAY']} size={90} style={['c','g']} from="up" />
    <Title t={t} t0={wt(13, 'only', -0.1)} t1={wt(13, 'woman', -0.1)} y={900} lines={['THE ONLY ONE','TO NAME GOD']} size={92} style={['c','g']} from="slam" />
    <Title t={t} t0={wt(13, 'woman', -0.1)} t1={NX(13)} y={900} lines={['THE WOMAN HE','SENT AWAY']} size={92} style={['g','r']} from="slam" />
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
  <Shot t={1} t0={0} t1={2} pic={WILD} mode="fit" from={[.5, .5, 1.0]} y={1010} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.97) 14%, rgba(4,4,9,.8) 31%, rgba(4,4,9,0) 46%, rgba(4,4,9,0) 62%, rgba(4,4,9,.9) 77%, rgba(4,4,9,.97) 90%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: CR, opacity: .9 }}>GENESIS 21</div>
  <div style={{ ...abs(90, 450, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.05, whiteSpace: 'nowrap' }}>SENT<br />TO DIE</div>
  <div style={{ ...abs(90, 1300, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 54, lineHeight: 1.12, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>THE ONLY ONE WHO<br />EVER NAMED GOD</div>
  <div style={{ ...abs(90, 1470, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 40, color: 'rgba(243,231,207,.75)' }}>Hagar and Ishmael</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
