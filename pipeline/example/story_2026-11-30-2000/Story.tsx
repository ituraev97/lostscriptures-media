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
const LOAV = mk('loaves', 2600, 1578, TIS + ', The Miracle of the Loaves and Fishes' + T9);
const KING = mk('king', 2600, 1615, TIS + ', The People Seek Christ to Make Him a King' + T9);
const WALK = mk('walk', 955, 1913, TIS + ', Jesus Walking on the Sea' + T9);
const PETER = mk('peter', 1223, 1935, TIS + ', Saint Peter Walks on the Sea' + T9);
const YE = mk('ye', 2600, 1665, TIS + ', "Ye seek me because ye did eat of the loaves"' + T9);
const REPR = mk('reprove', 2071, 1020, TIS + ', Christ Reproving the Pharisees' + T9);
const TEMPT = mk('tempt', 2600, 1444, TIS + ', The Pharisees and Sadducees Come to Tempt Jesus' + T9);
const JUDAS = mk('judas', 2600, 1386, TIS + ', Judas Goes to the Chief Priests' + T9);
const HEAL = mk('heal', 2052, 2588, DOR + ', Jesus Healing the Sick' + D6);
const SERM = mk('sermon', 2099, 2600, DOR + ', The Sermon on the Mount' + D6);
const TEMP = mk('tempest', 2231, 2600, DOR + ', Christ Stilling the Tempest' + D6);
const SYN = mk('synag', 2064, 2600, DOR + ', Christ in the Synagogue' + D6);
const CORN = mk('corn', 2062, 2600, DOR + ', The Disciples Plucking Corn on the Sabbath' + D6);
const WATER = mk('water', 2078, 2600, DOR + ', Jesus Walking on the Water' + D6);
const NAZ = mk('nazar', 2426, 1645, ROB + ', General View of Nazareth' + R2);
const FOUNT = mk('fount', 1982, 1402, ROB + ', Fountain of the Virgin, Nazareth' + R2);
const TIB = mk('tiber', 2012, 1422, ROB + ', Town of Tiberias' + R2);
const TIB2 = mk('tiber2', 1953, 1382, ROB + ', Tiberias from the Walls' + R2);
const SEA = mk('sea', 2397, 1686, ROB + ', The Sea of Tiberias (Galilee)' + R2);
const KINGC = mk('kingc', 2504, 1494, '');
const KK = 'The King of Kings (1927)' + pd, MC = 'From the Manger to the Cross (1912)' + pd;

// ---- timing helpers (segment i of the voice) ----
const A = (i: number, o = 0) => SEG[i].s + o;
const wt = (i: number, w: string, o = 0) => { const toks = SEG[i].txt.split(' '); const k = toks.findIndex(x => x.toLowerCase().replace(/[^a-z']/g, '') === w); return (SEG[i].ws[k < 0 ? 0 : k] ?? SEG[i].s) + o; };
const NX = (i: number, o = 0) => SEG[i].n + o;
const EN = (i: number, o = 0) => SEG[i].e + o;

type S = { t0: number; t1: number; pic?: Pic; from?: Cam; to?: Cam; mode?: 'cover' | 'fit'; clip?: string; at?: number; vh?: number; credit?: string; y?: number };
type D = Omit<S, 't0' | 't1'>;
const SH: S[] = [];
const L = (i: number, defs: D[]) => { if (SEG[i].e - SEG[i].s < .05) return; const a = i === 0 ? 0 : A(i) - .05, b = NX(i) + (i === 21 ? 0 : .1), d = (b - a) / defs.length; defs.forEach((x, k) => SH.push({ ...x, t0: a + k * d - (k ? .08 : 0), t1: a + (k + 1) * d + .08 })); };
const cl = (clip: string, at: number, vh = 814, credit = KK): D => ({ clip, at, vh, credit });
L(0, [{ pic: LOAV, from: [.2, .5, 1.2], to: [.45, .5, 1.3] }, { pic: LOAV, from: [.8, .4, 1.7], to: [.7, .5, 2.0] }, { pic: KING, from: [.7, .45, 1.2], to: [.3, .5, 1.3] }]);
L(1, [cl('kd.mp4', .4)]);
L(2, [{ pic: KING, from: [.35, .6, 1.4], to: [.6, .45, 1.2] }, cl('ma.mp4', .5, 812, MC), cl('ke.mp4', .5)]);
L(3, [cl('ma.mp4', .3, 812, MC), { pic: SEA, from: [.3, .5, 1.5], to: [.7, .5, 1.2] }]);
L(4, [{ pic: YE, from: [.7, .35, 1.6], to: [.5, .5, 1.2] }, cl('kb.mp4', 1.0)]);
L(5, [{ pic: CORN, from: [.5, .3, 1.2], to: [.55, .4, 1.6] }]);
L(6, [{ pic: TEMPT, from: [.3, .55, 1.5], to: [.6, .5, 1.3] }, { pic: REPR, from: [.4, .5, 1.5], to: [.6, .5, 1.3] }]);
L(7, [{ pic: SERM, from: [.5, .4, 1.1], to: [.5, .35, 1.5] }, { pic: LOAV, from: [.5, .6, 1.3], to: [.3, .5, 1.5] }]);
L(8, [{ pic: SYN, from: [.55, .25, 1.4], to: [.55, .2, 2.2] }]);
L(9, [{ pic: HEAL, from: [.5, .5, 1.1], to: [.35, .4, 1.5] }, cl('kd.mp4', 1.5)]);
L(10, [{ pic: SYN, from: [.5, .5, 1.1], to: [.6, .3, 1.7] }, cl('kc.mp4', .5), { pic: HEAL, from: [.6, .4, 1.4], to: [.5, .6, 1.2] }]);
L(11, [{ pic: REPR, from: [.5, .4, 1.4], to: [.5, .5, 1.2] }, cl('ka.mp4', .5)]);
L(12, [{ pic: SERM, from: [.5, .4, 1.4], to: [.6, .5, 1.1] }, { pic: TEMPT, from: [.7, .5, 1.5], to: [.3, .5, 1.3] }]);
L(13, [{ pic: SEA, from: [.5, .5, 1.1], to: [.3, .55, 1.6] }, { pic: TIB2, from: [.4, .5, 1.3], to: [.6, .5, 1.1] }]);
L(14, [{ pic: CORN, from: [.6, .3, 1.5], to: [.4, .3, 1.8] }, cl('ka.mp4', 1.5)]);
L(15, [{ pic: TEMP, from: [.5, .5, 1.1], to: [.5, .5, 1.5] }, { pic: NAZ, from: [.3, .5, 1.5], to: [.8, .6, 1.2] }, cl('ke.mp4', 1.8)]);
L(16, [{ pic: SYN, from: [.55, .3, 1.4], to: [.55, .3, 1.8] }, cl('kb.mp4', 1.8)]);
L(17, [{ pic: PETER, from: [.5, .4, 1.1], to: [.5, .6, 1.3] }, { pic: SERM, from: [.5, .3, 1.8], to: [.5, .3, 1.5] }]);
L(18, [{ pic: WALK, from: [.5, .3, 1.2], to: [.5, .5, 1.3] }]);
L(19, [{ pic: JUDAS, from: [.3, .5, 1.5], to: [.7, .5, 1.3] }, { pic: JUDAS, from: [.75, .6, 1.8], to: [.8, .6, 2.2] }]);
L(20, [{ pic: WATER, from: [.5, .5, 1.1], to: [.5, .5, 1.4] }, { pic: SEA, from: [.7, .5, 1.3], to: [.4, .5, 1.1] }]);
L(21, [{ pic: SEA, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.08] }]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);

const CH: [number, string][] = [[0, 'the crowd'], [A(4), 'the bread'], [A(8), 'the flesh'], [A(14), 'the exit'], [A(16), 'the choice']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>John 6 · the bread of life</div>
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

const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'walked'), 16, 5], [A(1), 12, 5], [wt(5, 'bread'), 12, 5], [wt(8, 'flesh'), 18, 4], [wt(10, 'blood'), 16, 5], [wt(11, 'gnaw'), 12, 5], [wt(14, 'hard'), 14, 5], [wt(15, 'back'), 18, 4], [wt(16, 'go'), 16, 5], [wt(18, 'nowhere'), 12, 5], [A(20), 12, 6], [A(21), 12, 6]];
const shotAt = (t: number) => { let s: S = SHs[0]; for (const x of SHs) if (t >= x.t0 + .15) s = x; return s; };
const F = A(21);

export const StoryVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let sx = 0, sy = 0; for (const [h, amp, dec] of HITS) { const [x, y] = shake(t, h, amp, dec); sx += x; sy += y; }
  const cur = shotAt(t);
  const flash = Math.max(env(t, wt(8, 'flesh'), wt(8, 'flesh') + .4, .03, .3) * .5, env(t, wt(15, 'back'), wt(15, 'back') + .4, .03, .35) * .45);
  const dims = [[A(4), NX(4) + .05], [A(10), NX(10)], [A(14), NX(14)], [A(17), NX(17)]].map(([a, b]) => env(t, a, b, .3, .3));
  return <AbsoluteFill style={{ backgroundColor: '#040409', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: '1.03' }}>
      {SHs.map((s, i) => s.clip ? <Clip key={i} t={t} t0={s.t0} t1={s.t1} clip={s.clip} at={s.at} vw={1080} vh={s.vh!} mode="band" />
        : <Shot key={i} t={t} t0={s.t0} t1={s.t1} pic={s.pic!} from={s.from!} to={s.to} mode={s.mode} y={s.y} />)}
    </div>
    <PhotoShade />
    <AbsoluteFill style={{ background: 'rgba(4,4,9,.6)', opacity: Math.max(...dims) }} />
    <AbsoluteFill style={{ background: '#FFF6E0', opacity: flash * .7 }} />
    <Credit s={t < F ? (cur.credit ?? cur.pic?.credit) : undefined} a={1} />

    {/* 0 the crowd */}
    <Title t={t} t0={.25} t1={wt(0, 'walked') - .05} y={950} lines={['FIVE THOUSAND FED', 'ONE BOY’S LUNCH']} size={60} style={['g', 'c']} from="up" />
    <Title t={t} t0={wt(0, 'walked') - .1} t1={NX(0)} y={920} lines={['THEY WALKED', 'AWAY']} size={110} style={['g', 'r']} from="slam" />
    <Title t={t} t0={A(1)} t1={NX(1) - .05} y={940} lines={['WHY?']} size={170} style={['g']} from="slam" />
    <Title t={t} t0={A(2)} t1={wt(2, 'wants')} y={930} lines={['JOHN 6']} size={120} style={['g']} from="slam" />
    <Chip s="PASSOVER IS NEAR · JOHN 6:4" y={1110} a={env(t, wt(2, 'passover'), NX(2), .2, .2)} size={26} />
    <Title t={t} t0={wt(2, 'wants')} t1={NX(2)} y={900} lines={['“CROWN HIM', 'KING”']} size={90} style={['c', 'g']} from="up" />
    <Chip s="JOHN 6:15" y={1170} a={env(t, wt(2, 'crown'), NX(2), .2, .2)} />
    {/* 1 the bread */}
    <Parch t={t} t0={A(4) + .2} t1={NX(4) + .05} y={600} ref_="JOHN 6 : 26" who="Jesus, to the crowd" lines={['“Ye seek me, not because ye saw', 'the miracles, but because ye did eat', 'of the loaves, and were filled.”']} hi={wt(4, 'bread')} size={44} />
    <Title t={t} t0={A(5)} t1={NX(5)} y={880} lines={['I AM THE', 'BREAD OF LIFE']} size={94} style={['c', 'g']} from="slam" />
    <Chip s="JOHN 6 : 27 · 35" y={1160} a={env(t, wt(5, 'bread'), NX(5), .2, .2)} />
    <Title t={t} t0={wt(6, 'moses')} t1={wt(6, 'sign') - .1} y={880} lines={['MOSES', 'AND THE MANNA']} size={80} style={['c', 'g']} from="slam" />
    <Chip s="EXODUS 16 · BREAD FROM HEAVEN" y={1215} a={env(t, wt(6, 'manna'), NX(6), .2, .2)} size={26} />
    <Title t={t} t0={wt(6, 'sign')} t1={NX(6)} y={900} lines={['“SHOW US', 'A SIGN”']} size={100} style={['c', 'r']} from="slam" />
    {/* 2 the flesh */}
    <Title t={t} t0={wt(8, 'flesh') - .15} t1={NX(8)} y={880} lines={['MY', 'FLESH']} size={150} style={['c', 'r']} from="slam" />
    <Chip s="JOHN 6 : 51" y={1190} a={env(t, wt(8, 'flesh'), NX(8), .2, .2)} />
    <Title t={t} t0={wt(9, 'how')} t1={NX(9)} y={890} lines={['“HOW CAN THIS MAN', 'GIVE US HIS FLESH?”']} size={62} style={['c', 'g']} from="up" />
    <Parch t={t} t0={wt(10, 'eat') - .2} t1={NX(10) + .05} y={620} ref_="JOHN 6 : 53" who="Jesus, again" lines={['“Except ye eat the flesh of the', 'Son of man, and drink his blood,', 'ye have no life in you.”']} hi={wt(10, 'blood')} size={44} />
    <Title t={t} t0={A(11)} t1={wt(11, 'verb')} y={900} lines={['SHOCKING', 'TO JEWISH EARS']} size={80} style={['r', 'c']} from="slam" />
    <Card t={t} t0={wt(11, 'law') } t1={NX(11) - .1} x={60} rot={-2} head="LEVITICUS 17" mid="NO BLOOD" foot="the law forbids it" />
    <Card t={t} t0={wt(11, 'gnaw') - .3} t1={NX(11) - .1} x={520} rot={2} head="JOHN 6 : 54" mid="TROGO" foot="to gnaw, to chew" />
    <Title t={t} t0={A(12)} t1={wt(12, 'many')} y={900} lines={['A PICTURE', 'OF FAITH?']} size={92} style={['c', 'g']} from="up" />
    <Title t={t} t0={wt(12, 'many')} t1={wt(12, 'either')} y={900} lines={['THE LORD’S', 'SUPPER?']} size={92} style={['c', 'g']} from="up" />
    <Stamp s="SCHOLARS DEBATE" y={1130} t={t} t0={wt(12, 'either')} t1={NX(12)} color={G} size={46} rot={-3} />
    {/* 3 the exit */}
    <Chip s="JOHN 6 : 59 · SYNAGOGUE AT CAPERNAUM" y={1050} a={env(t, wt(13, 'synagogue'), NX(13), .2, .2)} size={26} />
    <Title t={t} t0={wt(13, 'ruins')} t1={NX(13)} y={900} lines={['ITS RUINS', 'STILL STAND']} size={92} style={['c', 'g']} from="up" />
    <Parch t={t} t0={wt(14, 'hard') - .5} t1={NX(14) + .05} y={640} ref_="JOHN 6 : 60" who="his own disciples" lines={['“This is an hard saying;', 'who can hear it?”']} hi={wt(14, 'hard')} size={56} />
    <Title t={t} t0={wt(15, 'many')} t1={wt(15, 'walked')} y={900} lines={['MANY WENT', 'BACK']} size={110} style={['g', 'r']} from="slam" />
    <Title t={t} t0={wt(15, 'walked')} t1={NX(15)} y={900} lines={['WALKED NO MORE', 'WITH HIM']} size={80} style={['r', 'c']} from="slam" />
    <Chip s="JOHN 6 : 66" y={1190} a={env(t, wt(15, 'many'), NX(15), .2, .2)} />
    {/* 4 the choice */}
    <Title t={t} t0={wt(16, 'ye') - .2} t1={NX(16)} y={880} lines={['WILL YE ALSO', 'GO AWAY?']} size={112} style={['c', 'g']} from="slam" />
    <Chip s="JOHN 6 : 67" y={1190} a={env(t, A(16), NX(16), .2, .2)} />
    <Parch t={t} t0={wt(17, 'lord') - .2} t1={NX(17) - .1} y={620} ref_="JOHN 6 : 68" who="Simon Peter" lines={['“Lord, to whom shall we go?', 'thou hast the words', 'of eternal life.”']} hi={wt(17, 'words')} size={50} rot={1} />
    <Title t={t} t0={wt(18, 'nowhere')} t1={NX(18)} y={900} lines={['NOWHERE', 'ELSE TO GO']} size={110} style={['g', 'r']} from="slam" />
    <Title t={t} t0={A(19)} t1={wt(19, 'john')} y={910} lines={['“ONE OF YOU', 'IS A DEVIL”']} size={78} style={['c', 'r']} from="slam" />
    <Chip s="JOHN 6 : 70–71" y={1170} a={env(t, A(19), NX(19), .2, .2)} />
    <Title t={t} t0={wt(19, 'john')} t1={NX(19)} y={910} lines={['HE MEANT', 'JUDAS']} size={110} style={['c', 'g']} from="slam" />
    <Title t={t} t0={A(20) + .5} t1={wt(20, 'meaning')} y={940} lines={['NOT OVER', 'A MIRACLE.']} size={100} style={['c', 'r']} from="slam" />
    <Title t={t} t0={wt(20, 'meaning')} t1={NX(20)} y={940} lines={['OVER A', 'MEANING.']} size={110} style={['g', 'g']} from="slam" />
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
  <Shot t={1} t0={0} t1={2} pic={KINGC} mode="fit" from={[.5, .5, 1.0]} y={1000} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.97) 14%, rgba(4,4,9,.8) 31%, rgba(4,4,9,0) 46%, rgba(4,4,9,0) 62%, rgba(4,4,9,.9) 77%, rgba(4,4,9,.97) 90%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 390, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: CR, opacity: .9 }}>AFTER THE MIRACLE</div>
  <div style={{ ...abs(90, 450, 900), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 116, lineHeight: 1.05, whiteSpace: 'nowrap' }}>THEY ALL<br />LEFT HIM</div>
  <div style={{ ...abs(90, 1330, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 58, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)' }}>WHY?</div>
  <div style={{ ...abs(90, 1450, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 40, color: 'rgba(243,231,207,.75)' }}>John 6 · the bread of life</div>
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
</AbsoluteFill>;
