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
const DORE = 'Gustave Doré, Bible (1866)' + pd;
const DG = 'Gustave Doré, Bible Gallery (1866)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const MC = 'From the Manger to the Cross (1912)' + pd;
const mk = (n: string, w: number, h: number, credit: string): Pic => ({ src: n + '.jpg', w, h, bg: n + '_bg.jpg', credit });
const S292 = mk('s292', 3626, 2828, SCH + ' · “Elisa erweckt den Sohn der Sunamitin vom Tode” (Elisha and the Shunammite, 2 Kings 4)');
const S282 = mk('s282', 3626, 2828, SCH + ' · “Auferweckung des Sohnes der Witwe” (Elijah and the widow’s son, 1 Kings 17)');
const S280 = mk('s280', 3626, 2828, SCH + ' · “Elias wird von Raben gespeist” (Elijah fed by ravens)');
const S284 = mk('s284', 3626, 2828, SCH + ' · “Elias tödtet die Baalspriester” (Elijah and the priests of Baal)');
const S286 = mk('s286', 3626, 2828, SCH + ' · “Der Herr erscheint dem Elia auf dem Berge Horeb” (Elijah on Horeb)');
const S290 = mk('s290', 3626, 2828, SCH + ' · “Elias Himmelfahrt” (Elijah taken up, 2 Kings 2)');
const S298 = mk('s298', 3626, 2828, SCH + ' · “Josias vernimmt des Herrn Wort aus dem Gesetzbuch” (a king hears a scribe read)');
const B408 = mk('b408', 2894, 3482, DORE + ' · “Ruth et Noémi” (Ruth and Naomi)');
const B412 = mk('b412', 2898, 3526, DORE + ' · “Ruth et Booz” (Ruth gleaning among the reapers)');
const D174 = mk('d174', 2013, 2552, DG + ' · “Elijah destroying the messengers of Ahaziah”');
const D178 = mk('d178', 2013, 2552, DG + ' · “Elijah’s ascent in a chariot of fire”');
const R128 = mk('r128', 1974, 1489, ROB + ' · “Mount Tabor, from the Plain of Esdraelon”');
const R131 = mk('r131', 2336, 1642, ROB + ' · “General View of Nazareth”');
const R134 = mk('r134', 1391, 1451, ROB + ' · “Fountain of the Virgin, Nazareth”');
const R243 = mk('r243', 2254, 1508, ROB + ' · “Mount Carmel”');
const R246 = mk('r246', 1974, 1527, ROB + ' · “Ramla”');
const R270 = mk('r270', 2004, 1528, ROB + ' · “Sarepta”');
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
const mc = (f: string, vh: number, cr: string, at: number, mx = 3): D => cl(f, vh, MC + ' · ' + cr, at, mx);
const F1 = (at: number, mx = 3) => mc('f1.mp4', 720, 'a mother and child at a window', at, mx), F2 = (at: number, mx = 3) => mc('f2.mp4', 720, 'a mother, a boy and a man at a doorway', at, mx), F3 = (at: number, mx = 3) => mc('f3.mp4', 720, 'a rider at a city gate', at, mx), F4 = (at: number, mx = 3) => mc('f4.mp4', 720, 'a caravan of travellers', at, mx), F5 = (at: number, mx = 3) => mc('f5.mp4', 720, 'travellers on a hill road', at, mx), F6 = (at: number, mx = 3) => mc('f6.mp4', 720, 'a man speaking to a crowd on a hillside', at, mx), F7 = (at: number, mx = 3) => mc('f7.mp4', 720, 'a man leading a veiled woman on a donkey', at, mx);
L(0, [ft(S292, [.5, .5, 1.0], [.4, .6, 1.6]), ft(S282, [.35, .45, 1.1], [.3, .55, 1.8]), F1(0, 2.0)]);
L(1, [ft(R128, [.3, .5, 1.0], [.7, .5, 1.4]), F2(0, 2.4), ft(R134, [.5, .5, 1.0], [.5, .45, 1.4]), ft(R131, [.3, .5, 1.1], [.6, .5, 1.5])]);
L(2, [F1(2, 2.4), ft(S292, [.75, .3, 1.2], [.75, .3, 1.7]), ft(R131, [.7, .5, 1.0], [.3, .5, 1.3]), F2(3, 2.0)]);
L(3, [ft(B412, [.5, .4, 1.0], [.55, .65, 1.5]), ft(B412, [.4, .85, 1.4], [.35, .75, 1.7]), F2(1, 2.0), ft(S282, [.25, .5, 1.5], [.2, .55, 1.9])]);
L(4, [ft(S292, [.15, .5, 1.5], [.2, .45, 1.8]), F7(0, 2.8), F3(0, 2.4)]);
L(5, [ft(R243, [.5, .5, 1.0], [.7, .5, 1.5]), F5(0, 2.6), F7(3, 2.4)]);
L(6, [ft(S292, [.4, .5, 1.0], [.75, .35, 1.7]), F6(0, 3.0), ft(D178, [.3, .8, 1.0], [.3, .7, 1.8])]);
L(7, [ft(S282, [.7, .3, 1.3], [.35, .55, 1.6]), ft(D178, [.5, .2, 1.2], [.5, .3, 1.4])]);
L(8, [ft(S282, [.5, .5, 1.0], [.4, .6, 1.6]), ft(S282, [.15, .6, 1.6], [.2, .65, 2.0]), ft(S292, [.45, .6, 1.4], [.5, .5, 1.1]), ft(D178, [.5, .3, 1.0], [.5, .25, 1.5]), F2(2, 2.0)]);
L(9, [ft(S292, [.4, .6, 1.7], [.4, .55, 2.2])]);
L(10, [ft(R131, [.5, .5, 1.0], [.5, .5, 1.4]), ft(B408, [.5, .5, 1.1], [.4, .4, 1.6]), F1(0, 2.4), ft(S292, [.7, .4, 1.1], [.3, .4, 1.5])]);
L(11, [ft(R246, [.3, .5, 1.0], [.7, .5, 1.4]), ft(R270, [.5, .5, 1.0], [.3, .5, 1.4]), F7(0, 2.6), ft(B408, [.5, .5, 1.0], [.45, .6, 1.4])]);
L(12, [ft(S298, [.3, .5, 1.0], [.7, .5, 1.5]), ft(S298, [.75, .5, 1.5], [.7, .4, 1.9]), F3(2, 2.4), ft(S292, [.5, .5, 1.0], [.5, .4, 1.3])]);
L(13, [ft(R243, [.7, .5, 1.0], [.3, .5, 1.3]), ft(S292, [.5, .5, 1.0], [.5, .5, 1.3])]);
L(14, [F5(0, 2.8), ft(R128, [.3, .5, 1.0], [.7, .5, 1.3])]);
const CH: [number, string][] = [[0, 'the question'], [A(1), 'the room'], [A(3), 'the death'], [A(5), 'the ride'], [A(8), 'the miracle'], [A(10), 'it is well'], [A(11), 'the land']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>2 Kings 4 · the Shunammite woman</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'well'), 18, 6], [wt(0, 'dead'), 18, 6], [wt(3, 'head'), 16, 6], [wt(3, 'dies'), 22, 6], [wt(4, 'well'), 14, 6], [wt(5, 'well', 0, 1), 22, 6], [wt(6, 'feet'), 16, 6], [wt(7, 'hearing'), 18, 6], [wt(8, 'sneezes'), 26, 8], [wt(9, 'son'), 14, 6], [wt(10, 'shalom'), 18, 6], [wt(11, 'famine'), 18, 6], [wt(12, 'restores'), 14, 6], [A(LAST), 24, 8]];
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
    {T(t, .25, wt(0, 'son', -.1), ['SHE SAID', 'IT IS WELL'], 108, ['g', 'r'], 'up')}
    {T(t, wt(0, 'son', -.1), NX(0), ['HER SON WAS', 'DEAD'], 100, ['g', 'r'])}
    {CHIP(t, .3, NX(0), '2 KINGS 4:26')}
    {T(t, A(1), wt(1, 'builds', -.1), ['SHUNEM'], 130, ['g'], 'up')}
    {T(t, wt(1, 'builds', -.1), NX(1), ['A LITTLE ROOM', 'ON THE WALL'], 100, ['g', 'c'])}
    {CHIP(t, A(1), NX(1), '2 KINGS 4:8–10')}
    {T(t, A(2), wt(2, 'promises', -.1), ['NO SON.', 'HUSBAND OLD.'], 108, ['g', 'r'], 'up')}
    {T(t, wt(2, 'promises', -.1), wt(2, 'says', -.1), ['“THOU SHALT', 'EMBRACE A SON”'], 92, ['g', 'c'])}
    {T(t, wt(2, 'says', -.1), NX(2), ['“DO NOT LIE UNTO', 'THINE HANDMAID”'], 80, ['g', 'c'])}
    {CHIP(t, A(2), NX(2), '2 KINGS 4:14–16')}
    {T(t, A(3), wt(3, 'cries', -.1), ['THE REAPERS'], 120, ['g'], 'up')}
    {T(t, wt(3, 'cries', -.1), wt(3, 'sits', -.1), ['“MY HEAD,', 'MY HEAD”'], 120, ['g', 'r'])}
    {T(t, wt(3, 'sits', -.1), NX(3), ['NOON.', 'THEN HE DIES.'], 100, ['g', 'r'])}
    {CHIP(t, A(3), NX(3), '2 KINGS 4:18–20')}
    {T(t, A(4), wt(4, 'says', -.1), ['THE PROPHET’S', 'BED'], 100, ['g', 'c'], 'up')}
    {T(t, wt(4, 'says', -.1), NX(4), ['“IT SHALL', 'BE WELL”'], 108, ['g', 'r'])}
    {CHIP(t, A(4), NX(4), '2 KINGS 4:21–23')}
    {T(t, A(5), wt(5, 'is', -.1), ['MOUNT CARMEL'], 100, ['g'], 'up')}
    {T(t, wt(5, 'is', -.1), wt(5, 'says', -.1), ['“IS IT WELL', 'WITH THE CHILD?”'], 92, ['g', 'c'])}
    {T(t, wt(5, 'says', -.1), NX(5), ['“IT IS', 'WELL”'], 130, ['g', 'g'])}
    {CHIP(t, A(5), NX(5), '2 KINGS 4:25–26')}
    {T(t, A(6), wt(6, 'says', -.1), ['SHE SEIZES', 'HIS FEET'], 108, ['g', 'r'], 'up')}
    {T(t, wt(6, 'says', -.1), NX(6), ['“THE LORD HATH', 'HID IT FROM ME”'], 84, ['g', 'c'])}
    {CHIP(t, A(6), NX(6), '2 KINGS 4:27')}
    {T(t, A(7), wt(7, 'neither', -.1), ['GEHAZI’S STAFF'], 104, ['g'], 'up')}
    {T(t, wt(7, 'neither', -.1), NX(7), ['NEITHER VOICE,', 'NOR HEARING'], 96, ['g', 'r'])}
    {CHIP(t, A(7), NX(7), '2 KINGS 4:29–31')}
    {T(t, A(8), wt(8, 'lies', -.1), ['DOOR SHUT.', 'HE PRAYS.'], 108, ['g', 'c'], 'up')}
    {T(t, wt(8, 'lies', -.1), wt(8, 'boy', -.1), ['MOUTH TO MOUTH', 'EYES TO EYES'], 92, ['g', 'c'])}
    {T(t, wt(8, 'boy', -.1), NX(8), ['SEVEN', 'SNEEZES'], 130, ['g', 'r'])}
    {CHIP(t, A(8), NX(8), '2 KINGS 4:33–35')}
    {T(t, A(9), NX(9), ['“TAKE UP', 'THY SON”'], 120, ['g', 'c'], 'up')}
    {CHIP(t, A(9), NX(9), '2 KINGS 4:36–37')}
    {T(t, A(10), wt(10, 'shalom', -.1), ['WHAT DID', 'SHE MEAN?'], 108, ['g', 'r'], 'up')}
    {T(t, wt(10, 'shalom', -.1), wt(10, 'spurgeon', -.1), ['SHALOM', '= PEACE'], 130, ['g', 'c'])}
    {CHIP(t, wt(10, 'shalom', -.1), wt(10, 'spurgeon', -.1), 'HEBREW · 2 KINGS 4:23, 26')}
    {T(t, wt(10, 'spurgeon', -.1), wt(10, 'coffman', -.1), ['SPURGEON:', 'FAITH'], 108, ['g', 'c'])}
    {T(t, wt(10, 'coffman', -.1), wt(10, 'never', -.1), ['COFFMAN:', 'A GUARDED ANSWER'], 88, ['g', 'c'])}
    {T(t, wt(10, 'never', -.1), NX(10), ['SHE NEVER SAYS', '“MY SON IS DEAD”'], 84, ['g', 'r'])}
    {T(t, A(11), wt(11, 'warns', -.1), ['FAMINE'], 130, ['g', 'r'], 'up')}
    {T(t, wt(11, 'warns', -.1), wt(11, 'returns', -.1), ['SEVEN YEARS', 'AWAY'], 108, ['g', 'c'])}
    {T(t, wt(11, 'returns', -.1), NX(11), ['HER LAND', 'TAKEN'], 108, ['g', 'r'])}
    {CHIP(t, A(11), NX(11), '2 KINGS 8:1–3')}
    {T(t, A(12), wt(12, 'restores', -.1), ['THAT VERY', 'MOMENT'], 108, ['g', 'c'], 'up')}
    {T(t, wt(12, 'restores', -.1), NX(12), ['“RESTORE ALL', 'THAT WAS HERS”'], 92, ['g', 'c'])}
    {CHIP(t, A(12), NX(12), '2 KINGS 8:4–6')}
    {T(t, A(13), NX(13), ['DENIAL,', 'OR FAITH?'], 120, ['g', 'r'], 'up')}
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
  <Shot t={1} t0={0} t1={2} pic={S292} mode="fit" from={[.5, .5, 1.0]} y={1250} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 33%, rgba(4,4,9,.88) 43%, rgba(4,4,9,.5) 51%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>2 KINGS 4:26</div>
  <div style={{ ...abs(30, 440, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 118, lineHeight: 1.04, whiteSpace: 'nowrap' }}>SHE SAID</div>
  <div style={{ ...abs(30, 580, 1020), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 150, lineHeight: 1.04, whiteSpace: 'nowrap' }}>IT IS WELL</div>
  <div style={{ ...abs(30, 800, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 64, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>HER SON WAS DEAD</div>
  <div style={{ ...abs(90, 890, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“is it well with the child?” “it is well”</div>
</AbsoluteFill>;
