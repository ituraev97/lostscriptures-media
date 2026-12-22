import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/fonts';
import { W, H, FPS, CX, SL, SR, G, GL, CR, RED, CIN, CORI, MONO, P, eio, eout, eback, lerp, env, clamp, shake } from './lib';
import { Shot, Clip, PhotoShade, Credit, Pic, Cam } from './Photo';
import { Logo } from './Wall';
import { CAPS } from './caps';
import { SEG, VO_END } from './timing';
import { PICS } from './pics';

loadFont({ family: 'Cin', url: staticFile('cinzel-latin-700-normal.woff2'), weight: '700' });
loadFont({ family: 'Cin', url: staticFile('cinzel-latin-400-normal.woff2'), weight: '400' });
loadFont({ family: 'CorI', url: staticFile('cormorant-garamond-latin-600-italic.woff2'), weight: '600', style: 'normal' });
loadFont({ family: 'Inter', url: staticFile('inter-latin-800-normal.woff2'), weight: '800' });

const pd = ' · public domain';
const SANS = 'Inter, sans-serif';
export const DUR = Math.ceil((VO_END + 1.9) * 10) / 10;
const TIS = 'James Tissot, Old Testament (1904)' + pd;
const DOR = 'Gustave Doré, La Sainte Bible (1866)' + pd;
const SCH = 'Schnorr von Carolsfeld, Die Bibel in Bildern (1860)' + pd;
const ROB = 'David Roberts, The Holy Land (1842–49)' + pd;
const TC = 'The Ten Commandments (1923)' + pd;
const MC = 'From the Manger to the Cross (1912)' + pd;
const mk = (n: string, credit: string): Pic => ({ src: PICS[n].src, w: PICS[n].w, h: PICS[n].h, bg: PICS[n].bg, credit });
const NEBO = mk('tnebo', TIS + ' · “Moses sees the Promised Land from afar”');
const DEATH = mk('tdeath', TIS + ' · “The death of Moses”');
const SERP = mk('tserp', TIS + ' · “The brazen serpent”');
const SINAI = mk('tsinai', TIS + ' · “Moses and Aaron go up to Mount Sinai”');
const BATTLE = mk('tbattle', TIS + ' · “Moses on the mountain during the battle”');
const JOSH = mk('tjosh', TIS + ' · “Moses blesseth Joshua before the high priest”');
const TAB = mk('ttab', TIS + ' · “Moses and Joshua in the tabernacle”');
const NEBO2 = mk('tnebo2', TIS);
const BUSH = mk('d188', DOR + ' · “Le buisson ardent”');
const DTAB = mk('d236', DOR + ' · “Moïse descend du Sinaï”');
const DSEA = mk('d224', DOR + ' · “L’armée de Pharaon engloutie dans la mer Rouge”');
const DLAW = mk('d230', DOR + ' · “Promulgation de la loi sur le mont Sinaï”');
const SSERP = mk('s174', SCH + ' · “Die eherne Schlange”');
const SLAND = mk('s180', SCH + ' · “Der Herr zeigt Moses das Land der Verheißung”');
const STOD = mk('s182', SCH + ' · “Moses Tod”');
const SJORD = mk('s186', SCH + ' · “Israel zieht trockenen Fußes durch den Jordan”');
const R195 = mk('r195', ROB + ' · “Descent to the valley of the Jordan”');
const R198 = mk('r198', ROB + ' · “The immersion of the pilgrims”');
const R201 = mk('r201', ROB + ' · “Jericho”');
const R204 = mk('r204', ROB + ' · “The Dead Sea”');
const R192 = mk('r192', ROB + ' · “Encampment of the pilgrims at Jericho”');
const R89 = mk('r89', ROB + ' · “Ascent of the lower range of Sinai”');
const R113 = mk('r113', ROB + ' · “The first sight of Sinai”');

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
  let dd = defs.map(d => d.mx ? Math.min(d.mx, tot / defs.length) : (tot - fixed) / Math.max(1, free));
  if (free === 0) { const sm = dd.reduce((a, b) => a + b, 0); dd = dd.map(x => x * tot / sm); }
  let c = a; defs.forEach((x, k) => { const d = dd[k]; SH.push({ ...x, t0: c - (k ? .08 : 0), t1: c + d + .08 }); c += d; });
};
const cl = (clip: string, vh: number, credit: string, at = 0, mx = 0): D => ({ clip, at, vh, credit, mx: mx || undefined });
const ft = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to, mode: 'fit', y: 900 });
const cv = (pic: Pic, from: Cam, to: Cam): D => ({ pic, from, to });
const MOSES = ' · Moses';
const CD = cl('tc_cd.mp4', 810, TC + MOSES, 0, 2.6), CC = cl('tc_cc.mp4', 810, TC + MOSES + ' and Israel', 0, 2.4), CB = cl('tc_cb.mp4', 810, TC + MOSES + ' and Aaron', 0, 2.2), CHC = cl('tc_ch.mp4', 810, TC + MOSES + ' and the people', 0, 2.2),
  CE = cl('tc_ce.mp4', 810, TC + MOSES + ' in the hall', 2.4, 2.4), CF = cl('tc_cf.mp4', 810, TC + MOSES + ' on the mountain', 0, 3), CF2 = cl('tc_cf.mp4', 810, TC + MOSES + ' on the mountain', 3.6, 2.4),
  CA = cl('tc_ca.mp4', 810, TC + ' · Israel in the desert', 0, 3), MCA = cl('mc_a.mp4', 720, MC + ' · a caravan in the desert', 0, 2.6), CC2 = cl('tc_cc.mp4', 810, TC + MOSES + ' and Israel', 2, 1.8);
L(0, [CD, ft(DTAB, [.5, .35, 1.0], [.5, .25, 1.5])]);
L(1, [CF]);
L(2, [cv(NEBO, [.4, .3, 1.0], [.4, .5, 1.1]), ft(SLAND, [.35, .5, 1.0], [.75, .4, 1.5])]);
L(3, [ft(DEATH, [.35, .5, 1.0], [.7, .5, 1.5])]);
L(4, [CHC, CC]);
L(5, [ft(R201, [.4, .5, 1.0], [.7, .5, 1.7]), ft(STOD, [.5, .4, 1.0], [.5, .7, 1.4])]);
L(6, [ft(STOD, [.5, .8, 1.4], [.5, .88, 2.1])]);
L(7, [ft(SINAI, [.5, .5, 1.0], [.5, .7, 1.4]), ft(BUSH, [.5, .3, 1.0], [.5, .22, 1.5])]);
L(8, [ft(TAB, [.5, .5, 1.0], [.5, .35, 1.4]), ft(SLAND, [.3, .4, 1.7], [.3, .5, 2.2])]);
L(9, [ft(DSEA, [.5, .4, 1.0], [.5, .3, 1.5])]);
L(10, [ft(BATTLE, [.5, .4, 1.0], [.5, .45, 1.5]), CB]);
L(11, [ft(STOD, [.5, .2, 1.3], [.5, .25, 1.9]), ft(DEATH, [.5, .5, 1.5], [.4, .55, 2.0])]);
L(12, [ft(DTAB, [.4, .25, 1.6], [.4, .3, 2.1]), CE]);
L(13, [ft(DLAW, [.55, .6, 1.0], [.45, .65, 1.5]), CC2]);
L(14, [ft(SERP, [.5, .3, 1.0], [.5, .25, 1.6]), ft(SSERP, [.4, .4, 1.0], [.3, .4, 1.5]), ft(SERP, [.5, .8, 1.4], [.5, .7, 1.1])]);
L(15, [ft(R192, [.5, .5, 1.0], [.4, .5, 1.5]), ft(R198, [.5, .5, 1.0], [.6, .5, 1.5]), ft(R195, [.5, .5, 1.0], [.7, .45, 1.5])]);
L(16, [MCA, ft(R113, [.5, .5, 1.0], [.6, .45, 1.4]), ft(NEBO, [.4, .35, 1.0], [.4, .3, 1.3])]);
L(17, [ft(DTAB, [.5, .45, 1.2], [.5, .3, 1.9]), CF2]);
L(18, [CA, ft(JOSH, [.3, .4, 1.0], [.5, .45, 1.5])]);
L(19, [ft(SJORD, [.5, .5, 1.0], [.5, .45, 1.2])]);
const CH: [number, string][] = [[0, 'the grave'], [A(1), 'Mount Nebo'], [A(5), 'the burial'], [A(7), 'traditions'], [A(13), 'why hidden'], [A(15), 'the shrines'], [A(17), 'the legacy']];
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
    <div style={{ position: 'absolute', left: SL + 80, top: y + 4, fontFamily: CORI, fontWeight: 600, fontSize: 27, color: 'rgba(243,231,207,.65)' }}>Deuteronomy 34 · Who buried Moses?</div>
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


const HITS: [number, number, number][] = [[.2, 10, 6], [wt(0, 'no'), 14, 6], [wt(0, 'buried'), 18, 6], [wt(1, 'nebo'), 12, 6], [wt(2, 'thither'), 16, 6], [wt(3, 'died'), 18, 6], [wt(5, 'buried'), 16, 6], [wt(6, 'knoweth'), 26, 6], [wt(7, 'himself'), 14, 6], [wt(8, 'kiss'), 16, 6], [wt(9, 'vanished'), 18, 6], [wt(11, 'michael'), 14, 6], [wt(11, 'body'), 20, 6], [wt(13, 'idolatry'), 18, 6], [wt(14, 'smashed'), 24, 6], [wt(15, 'baybars'), 12, 6], [wt(16, 'tomb'), 22, 6], [wt(17, 'shrine'), 14, 6], [wt(18, 'face'), 14, 6], [A(LAST), 14, 6]];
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
    {T(t, .25, wt(0, 'and', -.1, 1), ['MOSES DIED', 'AT 120'], 110, ['g', 'c'], 'up')}
    {T(t, wt(0, 'and', -.1, 1), wt(0, 'deuteronomy', -.1), ['NO ONE KNOWS', 'WHERE HE IS', 'BURIED'], 100, ['g', 'g', 'r'])}
    {T(t, wt(0, 'deuteronomy', -.1), NX(0), ['DEUTERONOMY', '34'], 110, ['c', 'g'])}
    {T(t, A(1), NX(1), ['MOUNT NEBO:', 'THE WHOLE LAND'], 100, ['g', 'c'], 'up')}
    {CHIP(t, A(1), NX(1), 'DEUTERONOMY 34:1')}
    {T(t, A(2), NX(2), ['“THOU SHALT NOT', 'GO OVER THITHER”'], 88, ['g', 'r'], 'up')}
    {CHIP(t, A(2), NX(2), 'DEUTERONOMY 34:4')}
    {T(t, A(3), NX(3), ['MOSES DIED', 'THERE'], 112, ['c', 'g'], 'up')}
    {CHIP(t, A(3), NX(3), 'DEUTERONOMY 34:5')}
    {T(t, A(4), NX(4), ['120 YEARS OLD', 'EYE NOT DIM'], 96, ['g', 'c'], 'up')}
    {CHIP(t, A(4), NX(4), 'DEUTERONOMY 34:7')}
    {T(t, A(5), wt(5, 'he', -.1), ['THE STRANGEST', 'LINE IN THE TORAH'], 92, ['g', 'c'], 'up')}
    {T(t, wt(5, 'he', -.1), NX(5), ['“HE BURIED HIM', 'IN A VALLEY”'], 92, ['c', 'g'])}
    {CHIP(t, A(5), NX(5), 'DEUTERONOMY 34:6')}
    {T(t, A(6), NX(6), ['“NO MAN', 'KNOWETH”'], 128, ['r', 'g'], 'slam')}
    {CHIP(t, A(6), NX(6), 'UNTO THIS DAY')}
    {T(t, A(7), wt(7, 'rabbinic', -.1), ['WHO BURIED', 'HIM?'], 112, ['c', 'g'], 'up')}
    {T(t, wt(7, 'rabbinic', -.1), wt(7, 'the', -.1, 1), ['“GOD', 'HIMSELF”'], 124, ['g', 'g'])}
    {CHIP(t, wt(7, 'rabbinic', -.1), NX(7), 'TALMUD · SOTAH 14A')}
    {T(t, A(8), wt(8, 'the', -.1, 3), ['DIED BY THE', 'MOUTH OF THE LORD'], 88, ['c', 'g'], 'up')}
    {T(t, wt(8, 'the', -.1, 3), NX(8), ['A KISS'], 160, ['g'])}
    {CHIP(t, A(8), NX(8), 'BAVA BATRA 17A')}
    {T(t, A(9), wt(9, 'and', -.1), ['A CLOUD STOOD', 'OVER HIM'], 96, ['g', 'c'], 'up')}
    {T(t, wt(9, 'and', -.1), NX(9), ['HE', 'VANISHED'], 124, ['c', 'r'])}
    {CHIP(t, A(9), NX(9), 'JOSEPHUS · ANT. 4.8.48')}
    {T(t, A(10), wt(10, 'lest', -.1), ['“HE WROTE', 'THAT HE DIED”'], 96, ['g', 'c'], 'up')}
    {T(t, wt(10, 'lest', -.1), NX(10), ['LEST THEY SAY:', 'HE WENT TO GOD'], 88, ['c', 'g'])}
    {CHIP(t, A(10), NX(10), 'JOSEPHUS · ANT. 4.8.48')}
    {T(t, A(11), wt(11, 'the', -.1), ['JUDE 9'], 150, ['g'], 'up')}
    {T(t, wt(11, 'the', -.1), wt(11, 'about', -.1), ['MICHAEL VS', 'THE DEVIL'], 104, ['g', 'r'])}
    {T(t, wt(11, 'about', -.1), NX(11), ['OVER THE BODY', 'OF MOSES'], 92, ['c', 'r'])}
    {T(t, A(12), NX(12), ['THE ASSUMPTION', 'OF MOSES'], 100, ['g', 'c'], 'up')}
    {CHIP(t, A(12), NX(12), 'ORIGEN · FIRST PRINCIPLES 3.2.1')}
    {T(t, A(13), wt(13, 'matthew', -.1), ['WHY HIDE', 'THE GRAVE?'], 112, ['c', 'g'], 'up')}
    {T(t, wt(13, 'matthew', -.1), wt(13, 'they', -.1), ['MATTHEW HENRY:', '“PRONE TO IDOLATRY”'], 80, ['c', 'g'])}
    {T(t, wt(13, 'they', -.1), NX(13), ['THEY MIGHT', 'WORSHIP HIS BODY'], 92, ['g', 'r'])}
    {T(t, A(14), wt(14, 'israel', -.1), ['THEY HAD DONE', 'IT BEFORE'], 96, ['c', 'g'], 'up')}
    {T(t, wt(14, 'israel', -.1), wt(14, 'hezekiah', -.1), ['INCENSE TO', 'MOSES’ SERPENT'], 92, ['g', 'c'])}
    {T(t, wt(14, 'hezekiah', -.1), NX(14), ['NEHUSHTAN:', 'JUST BRASS'], 108, ['g', 'r'])}
    {CHIP(t, wt(14, 'hezekiah', -.1), NX(14), '2 KINGS 18:4')}
    {T(t, A(15), wt(15, 'in', -.1), ['NABI MUSA', 'NEAR JERICHO'], 104, ['g', 'c'], 'up')}
    {T(t, wt(15, 'in', -.1), wt(15, 'over', -.1), ['BUILT 1269 BY', 'SULTAN BAYBARS'], 92, ['g', 'c'])}
    {T(t, wt(15, 'over', -.1), NX(15), ['“TOMB OF MOSES”', 'MUSLIM TRADITION'], 80, ['g', 'c'])}
    {T(t, A(16), wt(16, 'archaeologists', -.1), ['MEMORIAL OF MOSES', 'MOUNT NEBO'], 84, ['g', 'c'], 'up')}
    {T(t, wt(16, 'archaeologists', -.1), NX(16), ['NO TOMB', 'FOUND'], 128, ['r', 'g'])}
    {T(t, A(17), wt(17, 'only', -.1), ['NO SHRINE', 'NO RELICS'], 112, ['g', 'r'], 'up')}
    {T(t, wt(17, 'only', -.1), NX(17), ['ONLY', 'HIS WORDS'], 124, ['c', 'g'])}
    {T(t, A(18), NX(18), ['“NOT A PROPHET', 'LIKE UNTO MOSES”'], 90, ['g', 'c'], 'up')}
    {CHIP(t, A(18), NX(18), 'DEUTERONOMY 34:10')}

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
  <Shot t={1} t0={0} t1={2} pic={NEBO2} mode="fit" from={[.5, .2, 1.0]} y={1080} fi={0} fo={0} />
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,4,9,1) 0%, rgba(4,4,9,1) 45%, rgba(4,4,9,.85) 51%, rgba(4,4,9,.4) 56%, rgba(4,4,9,0) 61%, rgba(4,4,9,0) 82%, rgba(4,4,9,.6) 95%)' }} />
  <div style={{ ...abs(CX - 34, 296), width: 68, height: 68 }}><Logo size={68} /></div>
  <div style={{ ...abs(60, 378, 960), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: CR, opacity: .95, textShadow: '0 3px 12px #000', whiteSpace: 'nowrap' }}>DEUTERONOMY 34 · THE LAST DAY OF MOSES</div>
  <div style={{ ...abs(40, 450, 1000), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 108, lineHeight: 1.04, whiteSpace: 'nowrap' }}>NO ONE KNOWS</div>
  <div style={{ ...abs(40, 570, 1000), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 108, lineHeight: 1.04, whiteSpace: 'nowrap' }}>WHERE MOSES</div>
  <div style={{ ...abs(40, 690, 1000), textAlign: 'center', ...goldText, fontFamily: CIN, fontWeight: 700, fontSize: 108, lineHeight: 1.04, whiteSpace: 'nowrap' }}>IS BURIED</div>
  <div style={{ ...abs(30, 835, 1020), textAlign: 'center', fontFamily: CIN, fontWeight: 700, fontSize: 52, lineHeight: 1.1, color: '#ff6a5a', textShadow: '0 0 30px rgba(220,40,30,.6), 0 4px 10px rgba(0,0,0,.9)', whiteSpace: 'nowrap' }}>THE GRAVE NOBODY CAN FIND</div>
  <div style={{ ...abs(90, 905, 900), textAlign: 'center', fontFamily: CORI, fontWeight: 600, fontSize: 46, lineHeight: 1.2, color: CR, textShadow: '0 3px 14px #000' }}>“no man knoweth of his sepulchre unto this day”</div>
</AbsoluteFill>;
