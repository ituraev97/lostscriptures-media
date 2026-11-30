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
const TIS = 'James Tissot', DOR = 'Gustave Doré', ROB = 'David Roberts';
const T9 = ' (1886–94)' + pd, D6 = ' (1866)' + pd, R2 = ' (1842)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const VOICE = mk('voice', 891, 1814, TIS + ', The Voice in the Desert' + T9);
const SEES = mk('sees', 2367, 1388, TIS + ', Saint John the Baptist Sees Jesus from Afar' + T9);
const PHAR = mk('pharis', 2202, 1388, TIS + ', Saint John the Baptist and the Pharisees' + T9);
const BAPT = mk('bapt', 1472, 2600, TIS + ', The Baptism of Jesus' + T9);
const NAIN = mk('nain', 2600, 1489, TIS + ', Life of Our Saviour, Luke 7' + T9);
const DUMB = mk('dumb', 1169, 1633, TIS + ', The Dumb Man Healed at Capernaum' + T9);
const DANCE = mk('dance', 1693, 1976, TIS + ', The Daughter of Herodias Dancing' + T9);
const BLIND = mk('blind2', 1015, 1652, TIS + ', Two Blind Men Healed at Capernaum' + T9);
const LAME = mk('lame', 2241, 1654, TIS + ', Jesus Healing the Lame and the Blind' + T9);
const SICK = mk('sick', 2052, 2588, DOR + ', Jesus Healing the Sick' + D6);
const JAIR = mk('jairus', 2088, 2576, DOR + ', Raising of the Daughter of Jairus' + D6);
const LAZ = mk('laz', 2064, 2588, DOR + ', The Raising of Lazarus' + D6);
const JORD = mk('jordan', 2441, 1624, ROB + ', Descent upon the Valley of the Jordan' + R2);
const JERI = mk('jericho', 2426, 1635, ROB + ', Jericho' + R2);
const DEAD = mk('dead', 2042, 1381, ROB + ', The Dead Sea, Looking Towards Moab' + R2);
const ENGE = mk('engedi', 2397, 1614, ROB + ', Wilderness of Engedi' + R2);
const SABA = mk('saba', 2427, 1645, ROB + ', Convent of St Saba' + R2);
const IMMR = mk('immers', 2042, 1239, ROB + ', The Immersion of the Pilgrims (Jordan)' + R2);
const MC = 'From the Manger to the Cross (1912)' + pd;

// ---- timing helpers (segment i of the voice) ----
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0) => { const toks = SEG[i].txt.split(' '); const k = toks.findIndex(x => x.toLowerCase().replace(/[^a-z']/g, '') === w); return (SEG[i].ws[k < 0 ? 0 : k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const EN = (i: number, o = 0) => SEG[i].e + o;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { if (SEG[i].e - SEG[i].s < .05) return; const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === 21 ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh = 722, credit = MC): D => ({ clip, at, vh, credit });
L(0, [{ pic: BAPT, from: [.5, .3, 1.1], to: [.5, .45, 1.5] }, cl('m1440.mp4', .2), { pic: DEAD, from: [.3, .5, 1.3], to: [.7, .5, 1.1] }]);
L(1, [cl('m1350.mp4', .3)]);
L(2, [{ pic: JORD, from: [.2, .5, 1.3], to: [.75, .5, 1.2] }, { pic: DEAD, from: [.7, .4, 1.6], to: [.5, .5, 1.2] }, { pic: ENGE, from: [.3, .5, 1.3], to: [.6, .5, 1.1] }]);
L(5, [{ pic: VOICE, from: [.5, .3, 1.1], to: [.5, .25, 1.6] }, { pic: SEES, from: [.8, .4, 1.5], to: [.3, .5, 1.2] }, { pic: PHAR, from: [.5, .4, 1.6], to: [.4, .5, 1.2] }]);
L(6, [{ pic: PHAR, from: [.6, .35, 1.3], to: [.8, .3, 1.8] }, { pic: SEES, from: [.5, .5, 1.1], to: [.7, .5, 1.6] }, { pic: LAME, from: [.3, .5, 1.3], to: [.7, .5, 1.5] }, { pic: DANCE, from: [.5, .3, 1.1], to: [.5, .6, 1.5] }]);
L(7, [{ pic: NAIN, from: [.4, .5, 1.4], to: [.6, .5, 1.2] }, cl('m1800.mp4', .3)]);
L(8, [{ pic: BLIND, from: [.5, .4, 1.1], to: [.5, .6, 1.4] }, { pic: LAME, from: [.8, .5, 1.5], to: [.4, .5, 1.3] }, { pic: DUMB, from: [.6, .35, 1.2], to: [.6, .5, 1.5] }, { pic: LAZ, from: [.5, .5, 1.1], to: [.4, .4, 1.5] }]);
L(9, [{ pic: ENGE, from: [.5, .5, 1.1], to: [.3, .45, 1.6] }, cl('m2340.mp4', .3), { pic: SABA, from: [.3, .3, 1.3], to: [.7, .6, 1.2] }]);
L(10, [{ pic: SABA, from: [.5, .5, 1.1], to: [.4, .35, 1.7] }, { pic: VOICE, from: [.5, .6, 1.2], to: [.5, .3, 1.5] }, { pic: DANCE, from: [.4, .3, 1.4], to: [.7, .4, 1.8] }]);
L(11, [{ pic: JAIR, from: [.5, .4, 1.1], to: [.5, .3, 1.5] }, cl('m1935.mp4', .5)]);
L(14, [{ pic: IMMR, from: [.3, .5, 1.3], to: [.7, .5, 1.1] }, { pic: JORD, from: [.5, .6, 1.3], to: [.5, .4, 1.1] }, { pic: SEES, from: [.3, .5, 1.5], to: [.8, .5, 1.2] }]);
L(15, [{ pic: BAPT, from: [.5, .45, 1.2], to: [.5, .25, 1.6] }, { pic: PHAR, from: [.6, .4, 1.5], to: [.5, .5, 1.1] }, cl('m1395.mp4', .3)]);
L(16, [{ pic: VOICE, from: [.5, .3, 1.2], to: [.5, .25, 1.7] }, cl('m1575.mp4', .3), { pic: JERI, from: [.3, .5, 1.3], to: [.7, .5, 1.1] }]);
L(19, [{ pic: DANCE, from: [.5, .5, 1.1], to: [.5, .3, 1.6] }, { pic: DEAD, from: [.5, .5, 1.0], to: [.3, .5, 1.5] }]);
L(20, [{ pic: BAPT, from: [.5, .5, 1.1], to: [.5, .35, 1.5] }, { pic: VOICE, from: [.5, .3, 1.5], to: [.5, .3, 1.1] }]);
L(21, [{ pic: SEES, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.08] }]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);

const CH: [number, string][] = [[0, 'the prison'], [A(5), 'the question'], [A(7), 'the answer'], [A(14), 'the verdict'], [A(19), 'the lesson']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Matthew 11 · Luke 7</div>
    <div style={{ position: 'absolute', left: SR - 300, top: y - 34, width: 300, textAlign: 'right', fontFamily: MONO, fontSize: 22, color: 'rgba(243,231,207,.45)' }}>{`${ci + 1}/${n}`}</div>
    <div style={{ position: 'absolute', left: SR - 300, top: y - 2 + (1 - ca) * 12, width: 300, textAlign: 'right', fontFamily: CORI, fontWeight: 600, fontSize: 32, color: G, opacity: ca }}>{CH[ci][1]}</div>
    {CH.map(([s], i) => { const en = i < n - 1 ? CH[i + 1][0] : DUR - 1; const p = clamp((t - s) / (en - s));
      return <div key={i} style={{ position: 'absolute', left: SL + i * (sw + gap), top: y + 54, width: sw, height: 5, borderRadius: 3, background: 'rgba(243,231,207,.14)' }}><div style={{ width: `${p * 100}%`, height: '100%', borderRadius: 3, background: i === 3 ? RED : G }} /></div>; })}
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

const HITS: [number, number, number][] = [[.2, 10, 6], [A(1), 16, 5], [wt(2, 'machaerus'), 12, 5], [A(5), 12, 5], [wt(6, 'dungeon'), 12, 5], [wt(8, 'blind'), 10, 5], [wt(8, 'dead'), 14, 5], [wt(10, 'notice'), 14, 5], [wt(11, 'blessed'), 12, 5], [wt(15, 'greater'), 16, 5], [wt(16, 'elijah'), 12, 5], [wt(19, 'beheaded'), 18, 4], [A(20), 12, 6], [A(21), 12, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(21);

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  const flash = env(t, wt(19, 'beheaded'), wt(19, 'beheaded') + .4, .03, .3) * .45;
  const dims = [[A(5), NX(5) + .05], [wt(10, 'isaiah') - .1, NX(10)], [A(11), NX(11)]].map(([a, b]) => env(t, a, b, .3, .3));
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SHs.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.6)', opacity: Math.max(...dims) }} />
    <AbsoluteFill style={{ background: '#FFF6E0', opacity: flash * .7 }} />
    <Credit s={t < F ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />

    {/* 0 the prison */}
    <Title t={t} t0={.25} t1={wt(0, 'sent') - .05} y={950} lines={['JOHN THE BAPTIST', 'IN PRISON']} size={64} style={['g', 'c']} from="up" />
    <Title t={t} t0={wt(0, 'really') - .15} t1={NX(0)} y={910} lines={['ARE YOU', 'THE ONE?']} size={116} style={['c', 'r']} from="slam" />
    <Title t={t} t0={A(1)} t1={NX(1) - .05} y={880} lines={['EVEN JOHN', 'DOUBTED']} size={128} style={['g', 'r']} from="slam" />
    <Title t={t} t0={A(2)} t1={wt(2, 'locked')} y={930} lines={['MATTHEW 11']} size={110} style={['g']} from="slam" />
    <Chip s="LUKE 7 : 18–35" y={1110} a={env(t, A(2), wt(2, 'locked'), .2, .2)} size={26} />
    <Title t={t} t0={wt(2, 'machaerus') - .15} t1={wt(2, 'josephus') - .05} y={900} lines={['MACHAERUS', 'HEROD’S FORTRESS']} size={84} style={['g', 'c']} from="slam" />
    <Chip s="ABOVE THE DEAD SEA" y={1180} a={env(t, wt(2, 'above'), wt(2, 'josephus'), .2, .2)} size={26} />
    <Chip s="JOSEPHUS · ANTIQUITIES 18.5.2" y={1050} a={env(t, wt(2, 'josephus'), NX(2), .2, .2)} size={26} />
    {/* 1 the question */}
    <Parch t={t} t0={A(5) + .15} t1={NX(5) + .05} y={600} ref_="MATTHEW 11 : 3" who="John, through his disciples" lines={['“Art thou he that should come,', 'or do we look for another?”']} hi={wt(5, 'another')} size={50} />
    <Title t={t} t0={wt(6, 'axe') - .15} t1={wt(6, 'fire') + .35} y={880} lines={['AN AXE AT', 'THE ROOT']} size={92} style={['c', 'g']} from="slam" />
    <Chip s="MATTHEW 3 : 10–12" y={1170} a={env(t, wt(6, 'axe'), wt(6, 'fire') + .35, .2, .2)} />
    <Title t={t} t0={wt(6, 'healing') - .15} t1={wt(6, 'dungeon') - .1} y={900} lines={['JESUS WAS', 'HEALING']} size={96} style={['c', 'g']} from="up" />
    <Title t={t} t0={wt(6, 'dungeon') - .1} t1={NX(6)} y={900} lines={['THE DUNGEON', 'STAYED SHUT']} size={80} style={['c', 'r']} from="slam" />
    {/* 2 the answer */}
    <Title t={t} t0={wt(7, 'go') - .1} t1={NX(7)} y={880} lines={['“GO AND', 'TELL JOHN”']} size={112} style={['c', 'g']} from="slam" />
    <Chip s="MATTHEW 11 : 4" y={1190} a={env(t, A(7), NX(7), .2, .2)} />
    <Title t={t} t0={wt(8, 'blind') - .1} t1={wt(8, 'lame') - .05} y={900} lines={['THE BLIND', 'SEE']} size={104} style={['c', 'g']} from="slam" />
    <Title t={t} t0={wt(8, 'lame') - .05} t1={wt(8, 'lepers') - .05} y={900} lines={['THE LAME', 'WALK']} size={104} style={['c', 'g']} from="slam" />
    <Title t={t} t0={wt(8, 'lepers') - .05} t1={wt(8, 'deaf') - .05} y={900} lines={['LEPERS', 'CLEANSED']} size={104} style={['c', 'g']} from="slam" />
    <Title t={t} t0={wt(8, 'deaf') - .05} t1={wt(8, 'dead') - .05} y={900} lines={['THE DEAF', 'HEAR']} size={104} style={['c', 'g']} from="slam" />
    <Title t={t} t0={wt(8, 'dead') - .05} t1={NX(8)} y={900} lines={['THE DEAD', 'RAISED']} size={110} style={['g', 'r']} from="slam" />
    <Title t={t} t0={wt(9, 'isaiah') - .1} t1={wt(9, 'dead') - .1} y={900} lines={['ISAIAH', '35 · 61']} size={110} style={['g', 'c']} from="slam" />
    <Chip s="ISAIAH 35 : 5–6 · 61 : 1" y={1170} a={env(t, wt(9, 'isaiah'), wt(9, 'dead') - .1, .2, .2)} size={26} />
    <Title t={t} t0={wt(9, 'dead') - .1} t1={wt(9, 'qumran') - .05} y={900} lines={['A DEAD SEA', 'SCROLL']} size={92} style={['c', 'g']} from="up" />
    <Stamp s="QUMRAN · 4Q521" y={1110} t={t} t0={wt(9, 'qumran') - .05} t1={NX(9)} color={G} size={50} rot={-3} />
    <Title t={t} t0={A(10)} t1={wt(10, 'notice') - .05} y={900} lines={['JOHN KNEW', 'EVERY LINE']} size={90} style={['c', 'g']} from="up" />
    <Title t={t} t0={wt(10, 'notice') - .05} t1={wt(10, 'isaiah') - .1} y={900} lines={['WHAT HE', 'LEFT OUT']} size={104} style={['c', 'r']} from="slam" />
    <Parch t={t} t0={wt(10, 'isaiah') - .1} t1={NX(10) + .05} y={620} ref_="ISAIAH 61 : 1" who="the line Jesus left out" lines={['“…the opening of the prison', 'to them that are bound.”']} hi={wt(10, 'prison')} size={48} />
    <Parch t={t} t0={A(11) + .5} t1={NX(11) + .05} y={600} ref_="MATTHEW 11 : 6" who="Jesus, to John’s messengers" lines={['“Blessed is he, whosoever', 'shall not be offended in me.”']} hi={wt(11, 'blessed')} size={50} rot={1} />
    {/* 3 the verdict */}
    <Title t={t} t0={wt(14, 'reed') - .2} t1={wt(14, 'man') - .1} y={890} lines={['A REED SHAKEN', 'BY THE WIND?']} size={80} style={['g', 'c']} from="slam" />
    <Title t={t} t0={wt(14, 'man') - .1} t1={NX(14)} y={890} lines={['A MAN IN', 'SOFT CLOTHING?']} size={80} style={['c', 'g']} from="up" />
    <Chip s="MATTHEW 11 : 7–8" y={1170} a={env(t, A(14), NX(14), .2, .2)} />
    <Title t={t} t0={A(15)} t1={wt(15, 'among') - .05} y={900} lines={['A PROPHET,', 'AND MORE']} size={100} style={['g', 'c']} from="slam" />
    <Title t={t} t0={wt(15, 'greater') - .4} t1={NX(15)} y={880} lines={['NONE GREATER', 'THAN JOHN']} size={88} style={['g', 'g']} from="slam" />
    <Chip s="MATTHEW 11 : 11" y={1180} a={env(t, wt(15, 'among'), NX(15), .2, .2)} />
    <Title t={t} t0={wt(16, 'greatest') - .35} t1={wt(16, 'elijah') - .2} y={910} lines={['THE GREATEST']} size={110} style={['g']} from="slam" />
    <Title t={t} t0={wt(16, 'elijah') - .2} t1={NX(16)} y={890} lines={['“THIS IS', 'ELIJAH”']} size={110} style={['c', 'g']} from="slam" />
    <Chip s="MATTHEW 11 : 14" y={1190} a={env(t, wt(16, 'elijah'), NX(16), .2, .2)} />
    {/* 4 the lesson */}
    <Title t={t} t0={A(19)} t1={wt(19, 'herod') - .05} y={910} lines={['HE NEVER LEFT', 'THE FORTRESS']} size={78} style={['c', 'g']} from="up" />
    <Title t={t} t0={wt(19, 'beheaded') - .15} t1={NX(19)} y={910} lines={['BEHEADED']} size={130} style={['r']} from="slam" />
    <Chip s="MATTHEW 14 : 3–12" y={1100} a={env(t, wt(19, 'herod'), NX(19), .2, .2)} />
    <Title t={t} t0={A(20) + .1} t1={wt(20, 'great') - .1} y={900} lines={['DOUBT DID NOT', 'DISQUALIFY HIM']} size={84} style={['c', 'g']} from="up" />
    <Title t={t} t0={wt(20, 'great') - .1} t1={NX(20)} y={900} lines={['“GREAT”,', 'SAID JESUS']} size={110} style={['g', 'c']} from="slam" />
    {/* follow */}
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.72)', opacity: env(t, F, DUR + 1, .4, .1) }} />
    <div style={{ ...abs(CX - 70, 640), width: 140, height: 140, opacity: env(t, F + .1, DUR + 1, .4, .1), borderRadius: '50%', boxShadow: '0 0 0 3px rgba(212,175,106,.8), 0 0 60px rgba(212,175,106,.4)' }}><Logo size={140} /></div>
    <Sub s="@lostscripturesbooks" y={800} a={env(t, F + .2, DUR + 1, .4, .1)} size={40} color={GL} />
    <Title t={t} t0={F + .1} t1={DUR + 1} y={880} lines={['FOLLOW']} size={140} from="slam" />
    <Sub s="for more stories from the Bible" y={1060} a={eout(P(t, wt(21, 'for'), wt(21, 'for') + .5))} size={50} />
    <Sub s="that most people never hear" y={1125} a={eout(P(t, wt(21, 'most') - .3, wt(21, 'most') + .2))} size={50} color={GL} />

    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(0,0,0,.5) 100%)' }} />
    <Hud t={t} /><Captions t={t} />
    <AbsoluteFill style={{ backgroundColor: '#000', opacity: Math.max(1 - P(t, 0, .2), P(t, DUR - .6, DUR)) }} />
  </AbsoluteFill>;
};

/* TikTok cover: all text inside y 280–1640 */
export const StoryCover: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
  <Shot t={1} t0={0} t1={2} pic={SEES} mode="fit" from={[.5, .5, 1.0]} y={1000} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.97) 14%, rgba(4,4,9,.8) 31%, rgba(4,4,9,0) 46%, rgba(4,4,9,0) 62%, rgba(4,4,9,.9) 77%, rgba(4,4,9,.97) 90%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: CR, opacity: .9 }}>FROM HEROD’S PRISON</div>
  <div style={{ ...abs(90, 450, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 116, lineHeight: 1.05, whiteSpace: 'nowrap' }}>EVEN JOHN<br />DOUBTED</div>
  <div style={{ ...abs(90, 1330, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 56, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>ARE YOU THE ONE?</div>
  <div style={{ ...abs(90, 1450, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 40, color: 'rgba(243,231,207,.75)' }}>Matthew 11 · Luke 7</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
