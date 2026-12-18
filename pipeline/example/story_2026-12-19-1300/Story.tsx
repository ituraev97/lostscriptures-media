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
const DOR = 'Gustave Doré, Bible Gallery (1880)' + pd;
const SCH = 'Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const HOSEA = mk('t_hosea', 1219, 2585, TIS + ' · “Hosea” (Hosea 2:19)');
const AMOS = mk('t_amos', 1164, 2549, TIS + ' · “Amos”, a prophet of Hosea’s age');
const TJEZ = mk('t_jez', 1034, 2046, TIS + ' · “The Death of Jezebel” (2 Kings 9)');
const DEAD = mk('t_dead', 2379, 1742, TIS + ' · “The Dead Bodies Thrown Outside the Temple” (2 Kings 10)');
const BAAL = mk('t_baal', 2491, 1820, TIS + ' · “The Prophets of Baal Leap upon the Altar”');
const WELL = mk('t_well', 2346, 1728, TIS + ' · “The Women at the Well”');
const GLEAN = mk('t_glean', 2372, 1590, TIS + ' · “Ruth Gleaning”');
const BARLEY = mk('t_barley', 1102, 1659, TIS + ' · “Ruth Takes Away the Barley”');
const IDOLS = mk('t_idols', 2346, 1687, TIS + ' · “The Idols Are Brought Out”');
const FLIGHT = mk('t_flight', 2372, 1645, TIS + ' · “The Flight of the Prisoners” (Judah’s later exile, 2 Kings 25)');
const DJEZ = mk('d_jez', 2024, 2495, DOR + ' · “The Death of Jezebel”');
const DRUTH = mk('d_ruth', 2080, 2557, DOR + ' · “Ruth and Boaz”');
const DAMOS = mk('d_amos', 2056, 2570, DOR + ' · “The Prophet Amos”');
const SJEZ = mk('s_jez', 2600, 2125, SCH + ' · “Das Ende der Isebel” (2 Kings 9)');
const SDIV = mk('s_div', 2600, 2115, SCH + ' · “Division of the kingdom: Rehoboam and Jeroboam”');
const RNAB = mk('r_nab', 2574, 1462, ROB + ' · Nablous, the ancient Shechem');
const RSEB = mk('r_seb', 2574, 1462, ROB + ' · Sebaste, ancient Samaria');
const RJOR = mk('r_jor', 2574, 1462, ROB + ' · Descent upon the Valley of the Jordan');
const RJER = mk('r_jer', 2574, 1462, ROB + ' · Jericho');
const TC = 'The Ten Commandments (1923)' + pd;
const IN = 'Intolerance (1916)' + pd;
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
const ft = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to, mode: 'fit', y: 900 });
const cv = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to });
const TCA = cl('tcA.mp4', 810, TC + ' · the golden-calf revelry (Exodus 32), shown for idol worship');
const TCB = cl('tcB.mp4', 810, TC + ' · the golden-calf revelry (Exodus 32), shown for idol worship', 2);
const MCA = cl('mcA.mp4', 720, FM + ' · a caravan in the Holy Land');
const MCB = cl('mcB.mp4', 720, FM + ' · a woman among ruins');
const INA = cl('inA.mp4', 816, IN + ' · the walls of Babylon, an ancient city set');
const INB = cl('inB.mp4', 826, IN + ' · ancient warriors, film set');
L(0, [cv(HOSEA, [.5, .12, 1.15], [.5, .2, 1.6]), cv(WELL, [.72, .5, 1.1], [.75, .45, 1.5])]);
L(1, [ft(RSEB, [.3, .5, 1.1], [.7, .5, 1.4])]);
L(2, [cv(BARLEY, [.5, .3, 1.1], [.5, .22, 1.5]), cv(BAAL, [.4, .5, 1.1], [.6, .45, 1.6]), cv(IDOLS, [.35, .5, 1.1], [.6, .45, 1.5])]);
L(3, [cv(WELL, [.3, .5, 1.1], [.4, .6, 1.5]), cv(DEAD, [.3, .5, 1.1], [.7, .5, 1.3]), cv(SJEZ, [.3, .5, 1.2], [.6, .5, 1.5]), INB]);
L(4, [MCB, cv(BARLEY, [.5, .4, 1.2], [.5, .3, 1.6])]);
L(5, [TCA, cv(GLEAN, [.3, .5, 1.1], [.5, .5, 1.5]), cv(DRUTH, [.5, .3, 1.1], [.5, .6, 1.5])]);
L(6, [cv(BAAL, [.7, .4, 1.1], [.4, .5, 1.7])]);
L(7, [cv(HOSEA, [.5, .3, 1.0], [.5, .55, 1.4])]);
L(8, [cv(WELL, [.78, .55, 1.4], [.76, .5, 1.8]), cv(BARLEY, [.5, .35, 1.4], [.5, .3, 1.7])]);
L(9, [cv(GLEAN, [.7, .5, 1.1], [.4, .55, 1.6]), MCA, cv(DRUTH, [.5, .78, 1.2], [.5, .72, 1.7])]);
L(10, [ft(RSEB, [.7, .5, 1.1], [.3, .5, 1.4]), INA, cv(FLIGHT, [.25, .45, 1.1], [.8, .55, 1.5])]);
L(11, [ft(RJOR, [.3, .5, 1.1], [.7, .5, 1.3]), ft(RJER, [.7, .5, 1.1], [.3, .5, 1.5]), cv(DAMOS, [.5, .4, 1.2], [.5, .3, 1.6])]);
L(12, [cv(HOSEA, [.5, .25, 1.3], [.5, .15, 1.8])]);
L(13, [cv(DAMOS, [.5, .35, 1.1], [.5, .45, 1.4])]);
L(14, [{ pic: RNAB, mode: 'fit', from: [.5, .5, 1.0], to: [.5, .5, 1.15], y: 900 }]);
const SHs = SH.map((s, i) => i === SH.length - 1 ? { ...s, t1: DUR + .1 } : s);
const CH: [number, string][] = [[0, 'the command'], [A(2), 'the wife'], [A(3), 'the names'], [A(5), 'the leaving'], [A(8), 'the price'], [A(10), 'the exile'], [A(11), 'the door'], [A(13), 'the message']];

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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Hosea 1–3 · Hosea and Gomer</div>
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






const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'heartbreak'), 14, 6], [wt(0, 'whoredoms'), 18, 6], [wt(2, 'whoredoms'), 12, 6], [wt(3, 'jezreel'), 14, 6], [wt(3, 'blood'), 14, 6], [wt(3, 'murdered'), 18, 6], [wt(4, 'pitied'), 16, 6], [wt(4, 'people'), 16, 6], [wt(5, 'lovers'), 14, 6], [wt(5, 'oil'), 14, 6], [wt(6, 'baals'), 12, 6], [wt(8, 'adulteress'), 16, 6], [wt(9, 'shekels'), 18, 6], [wt(10, 'exile'), 14, 6], [wt(11, 'hope'), 14, 6], [wt(12, 'people', 0, 1), 12, 6], [wt(13, 'lives'), 18, 6], [A(LAST), 14, 6]];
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
    {T(t, .25, wt(0, 'go', -.1), ['A SETUP FOR', 'HEARTBREAK?'], 96, ['g', 'r'])}
    <Chip s="HOSEA 1:2" y={1270} a={env(t, wt(0, 'go', -.1), NX(0), .2, .2)} />
    {T(t, wt(0, 'go', -.1), NX(0), ['“TAKE UNTO THEE', 'A WIFE OF WHOREDOMS”'], 66, ['g', 'c'])}
    {T(t, A(1), NX(1), ['NORTHERN ISRAEL', 'c. 750 BC'], 92, ['g', 'c'], 'up')}
    {T(t, A(2), wt(2, 'scholars', -.1), ['GOMER, DAUGHTER', 'OF DIBLAIM'], 86, ['g', 'c'], 'up')}
    {T(t, wt(2, 'scholars', -.1), wt(2, 'woman', -.1), ['WHAT DOES', '“WHOREDOMS” MEAN?'], 76, ['c', 'g'])}
    {T(t, wt(2, 'woman', -.1), wt(2, 'the', -.1, 2), ['A PROSTITUTE?', 'OR BAAL WORSHIP?'], 84, ['g', 'c'])}
    {T(t, wt(2, 'the', -.1, 2), NX(2), ['THE TEXT', 'DOES NOT SAY'], 104, ['c', 'r'])}
    {T(t, A(3), wt(3, 'a', -.1), ['THREE CHILDREN', 'THREE NAMES'], 88, ['g', 'c'], 'up')}
    <Chip s="HOSEA 1:4" y={1270} a={env(t, wt(3, 'a', -.1), wt(3, 'four', -.1), .2, .2)} />
    {T(t, wt(3, 'a', -.1), wt(3, 'where', -.1), ['JEZREEL'], 128, ['g'], 'slam')}
    {T(t, wt(3, 'where', -.1), wt(3, 'four', -.1), ['JEHU’S BLOODSHED', '2 KINGS 9–10'], 80, ['g', 'c'])}
    <Chip s="2 KINGS 15:8–10" y={1270} a={env(t, wt(3, 'four', -.1), NX(3), .2, .2)} />
    {T(t, wt(3, 'four', -.1), NX(3), ['JEHU’S LINE ENDS:', 'ZECHARIAH, 6 MONTHS'], 70, ['g', 'r'])}
    {T(t, A(4), wt(4, 'a', -.1, 1), ['LO-RUHAMAH', '“NOT PITIED”'], 96, ['g', 'r'], 'slam')}
    {T(t, wt(4, 'a', -.1, 1), NX(4), ['LO-AMMI', '“NOT MY PEOPLE”'], 92, ['g', 'r'], 'slam')}
    <Chip s="HOSEA 2:5, 2:8" y={1270} a={env(t, A(5), NX(5), .2, .2)} />
    {T(t, A(5), wt(5, 'she', -.1, 1), ['“I WILL GO AFTER', 'MY LOVERS”'], 88, ['g', 'c'])}
    {T(t, wt(5, 'she', -.1, 1), NX(5), ['“SHE DID NOT KNOW', 'THAT I GAVE HER', 'CORN, WINE, OIL”'], 66, ['c', 'g', 'c'], 'slam', 840)}
    {T(t, A(6), NX(6), ['THE BAALS:', 'GODS OF RAIN', 'AND HARVEST'], 84, ['g', 'c', 'c'])}
    {T(t, A(7), wt(7, 'some', -.1), ['DID IT REALLY', 'HAPPEN?'], 100, ['g', 'c'])}
    {T(t, wt(7, 'some', -.1), NX(7), ['LITERAL? PARABLE?', 'VISION?'], 78, ['c', 'g'])}
    <Chip s="HOSEA 3:1" y={1270} a={env(t, A(8), NX(8), .2, .2)} />
    {T(t, A(8), wt(8, 'most', -.1), ['“LOVE A WOMAN', 'YET AN ADULTERESS”'], 74, ['g', 'c'], 'up')}
    {T(t, wt(8, 'most', -.1), NX(8), ['MOST READERS', 'THINK: GOMER'], 90, ['c', 'g'])}
    <Chip s="HOSEA 3:2" y={1270} a={env(t, A(9), NX(9), .2, .2)} />
    {T(t, A(9), wt(9, 'some', -.1), ['15 PIECES OF SILVER', '+ BARLEY'], 74, ['g', 'c'], 'up')}
    {T(t, wt(9, 'some', -.1), wt(9, 'thirty', -.1), ['SOME OLDER', 'COMMENTATORS'], 88, ['c', 'g'])}
    {T(t, wt(9, 'thirty', -.1), NX(9), ['≈ 30 SHEKELS', 'EXODUS 21:32'], 100, ['g', 'c'])}
    {T(t, A(10), wt(10, 'many', -.1, 1), ['“MANY DAYS', 'WITHOUT A KING”'], 84, ['g', 'c'], 'up')}
    {T(t, wt(10, 'many', -.1, 1), NX(10), ['SAMARIA FALLS', 'c. 722 BC'], 92, ['c', 'r'])}
    <Chip s="HOSEA 2:14–15" y={1270} a={env(t, A(11), NX(11), .2, .2)} />
    {T(t, A(11), wt(11, 'the', -.1, 2), ['A DOOR', 'LEFT OPEN'], 108, ['g', 'c'], 'up')}
    {T(t, wt(11, 'the', -.1, 2), NX(11), ['THE WILDERNESS:', '“A DOOR OF HOPE”'], 74, ['c', 'g'])}
    <Chip s="HOSEA 2:23" y={1270} a={env(t, A(12), NX(12), .2, .2)} />
    {T(t, A(12), NX(12), ['“THOU ART', 'MY PEOPLE”'], 110, ['g', 'c'], 'slam')}
    {T(t, A(13), wt(13, 'his', -.1), ['THE PROPHET IS', 'THE MESSAGE'], 82, ['g', 'c'], 'up')}
    {T(t, wt(13, 'his', -.1), wt(13, 'he', -.1, 1), ['HIS OWN HOME', 'IS THE SERMON'], 90, ['c', 'g'])}
    {T(t, wt(13, 'he', -.1, 1), NX(13), ['HE LIVES IT'], 130, ['g'], 'slam')}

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
  <Shot t={1} t0={0} t1={2} pic={HOSEA} mode="cover" from={[.5, .35, 1.0]} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,.94) 12%, rgba(4,4,9,.82) 34%, rgba(4,4,9,.35) 58%, rgba(4,4,9,0) 68%, rgba(4,4,9,.6) 88%)' }} />
  <div style={{ ...abs(CX - 34 + 40, 300), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(90, 385, 900), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 38, letterSpacing: 5, color: CR, opacity: .95, textShadow: '0 3px 12px #000' }}>HOSEA AND GOMER</div>
  <div style={{ ...abs(60, 455, 960), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 124, lineHeight: 1.06, whiteSpace: 'nowrap' }}>MARRY HER</div>
  <div style={{ ...abs(60, 610, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 92, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>SHE WILL LEAVE</div>
  <div style={{ ...abs(90, 740, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 52, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>why did God give Hosea this command?</div>
</AbsoluteFill>;
