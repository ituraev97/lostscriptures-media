import numpy as np, sys, subprocess
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
from scipy.io import wavfile

SR = 44100
D = float(sys.argv[3])
N = int(SR * D)
rng = np.random.default_rng(7)
t = np.arange(N) / SR
K = ''

def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def mid(n): return 440 * 2 ** ((n - 69) / 12)
def st(x): return np.stack([x, x], 1) if x.ndim == 1 else x

def reverb(x, secs=3.0, mix=.35):
    L = int(SR * secs); x = st(x)
    ir = rng.standard_normal((L, 2)) * np.exp(-np.arange(L) / (SR * secs / 6.5))[:, None]
    for c in range(2): ir[:, c] = lp(ir[:, c], 5500)
    ir /= np.sqrt((ir ** 2).sum(0))
    out = np.zeros_like(x)
    for c in range(2): out[:, c] = fftconvolve(x[:, c], ir[:, c])[:len(x)]
    return x * (1 - mix) + out * mix

class Bus:
    def __init__(s): s.b = np.zeros((N, 2))
    def add(s, sig, at, g=1.0, pan=0.0):
        sig = np.asarray(sig, dtype=float)
        if sig.ndim == 1: sig = np.stack([sig * (1 - max(pan, 0)), sig * (1 + min(pan, 0))], 1)
        i = int(at * SR)
        if i >= N or i + len(sig) <= 0: return
        if i < 0: sig = sig[-i:]; i = 0
        e = min(N, i + len(sig)); s.b[i:e] += sig[:e - i] * g

def smp(rel, g=1.0):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', K + rel, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    x = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    return x / (np.abs(x).max() or 1) * g

# ---------- instruments ----------
def oud(f, L=1.4, bright=.5):
    n = int(L * SR); Np = int(SR / f)
    exc = np.zeros(n); burst = rng.uniform(-1, 1, Np); exc[:Np] = lp(burst, 2000 + 4000 * bright)
    a = .996
    den = np.zeros(Np + 2); den[0] = 1; den[Np] = -a * .5; den[Np + 1] = -a * .5
    y = lfilter([1], den, exc)
    body = bp(y, 120, 3000) * .8 + y * .3
    return body * np.exp(-np.arange(n) / SR * 2.2) * .9
def doum(L=.5):
    tt = np.arange(int(L * SR)) / SR
    return (np.sin(2 * np.pi * (75 + 60 * np.exp(-tt * 25)) * tt) * np.exp(-tt * 9) + lp(rng.standard_normal(len(tt)), 300) * np.exp(-tt * 40) * .3) * 1.1
def tek(L=.12):
    tt = np.arange(int(L * SR)) / SR
    return (bp(rng.standard_normal(len(tt)), 1800, 6000) * np.exp(-tt * 70) + np.sin(2 * np.pi * 420 * tt) * np.exp(-tt * 60) * .4) * .6
def jingle(L=.25):
    tt = np.arange(int(L * SR)) / SR
    return hp(rng.standard_normal(len(tt)), 6000) * np.exp(-tt * 18) * .35
def taiko(L=1.6):
    tt = np.arange(int(L * SR)) / SR
    return (np.sin(2 * np.pi * (48 + 50 * np.exp(-tt * 14)) * tt) * np.exp(-tt * 3.5) + lp(rng.standard_normal(len(tt)), 250) * np.exp(-tt * 12) * .6) * 1.3
def boom(L=3.5):
    tt = np.arange(int(L * SR)) / SR
    return (np.sin(2 * np.pi * (34 + 55 * np.exp(-tt * 7)) * tt) * np.exp(-tt * 1.5) + lp(rng.standard_normal(len(tt)), 160) * np.exp(-tt * 2.5) * 2) * .95
def gong(f=110, L=6):
    tt = np.arange(int(L * SR)) / SR
    s = sum(a * np.sin(2 * np.pi * f * r * tt + np.sin(2 * np.pi * .7 * tt) * .3) * np.exp(-tt * d) for r, a, d in [(1, 1, .5), (1.48, .6, .7), (2.07, .5, .9), (2.76, .35, 1.2), (3.9, .25, 1.6)])
    return s * .35 * (1 - np.exp(-tt * 60))
def riser(L=2.5):
    tt = np.arange(int(L * SR)) / SR; n = rng.standard_normal(len(tt)); y = np.zeros(len(tt)); ch = 40; cl = len(tt) // ch
    for k in range(ch):
        f = 300 * 12 ** (k / ch); y[k * cl:(k + 1) * cl] = bp(n[k * cl:(k + 1) * cl], f * .8, min(f * 1.4, 18000))
    return y * (tt / L) ** 2 * 1.4
def whoosh(L=1.0):
    tt = np.arange(int(L * SR)) / SR
    return bp(rng.standard_normal(len(tt)), 250, 2500) * np.sin(np.pi * tt / L) ** 2 * 1.1
def scrape(L=1.0):  # stone etching
    tt = np.arange(int(L * SR)) / SR
    g = (np.abs(np.sin(2 * np.pi * 22 * tt + rng.random() * 6)) ** 6)
    return bp(rng.standard_normal(len(tt)), 900, 4500) * g * np.sin(np.pi * tt / L) ** .5 * .9
def heartbeat():
    tt = np.arange(int(.3 * SR)) / SR
    return np.sin(2 * np.pi * (50 + 30 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14)
def babble(L):
    tt = np.arange(int(L * SR)) / SR; n = rng.standard_normal(len(tt))
    v = sum(bp(n, f * .9, f * 1.1) * (0.5 + .5 * np.sin(2 * np.pi * (3 + k) * tt + k)) for k, f in enumerate([350, 600, 900, 1300]))
    return lp(v, 2500) * .5
def water(L):
    tt = np.arange(int(L * SR)) / SR
    return lp(rng.standard_normal(len(tt)), 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.7 * tt)) * np.sin(np.pi * tt / L)
def shimmer(L, f=880):
    tt = np.arange(int(L * SR)) / SR
    s = sum(np.sin(2 * np.pi * f * r * (1 + .003 * k) * tt + k) for k, r in enumerate([1, 1.5, 2.01, 2.99]))
    return s * .08 * np.sin(np.pi * tt / L) ** 2


def flute(f, L, g=1.0):
    tt = np.arange(int(L * SR)) / SR
    vib = 1 + .006 * np.sin(2 * np.pi * 5.2 * tt) * np.clip(tt / .4, 0, 1)
    ph = 2 * np.pi * f * np.cumsum(vib) / SR
    s = np.sin(ph) + .25 * np.sin(2 * ph) + .08 * np.sin(3 * ph)
    br = bp(rng.standard_normal(len(tt)), f * .8, f * 3) * .12
    env_ = np.clip(tt / .12, 0, 1) * np.clip((L - tt) / .25, 0, 1)
    return (s + br) * env_ * .5 * g


def crack(L=.35):
    n = int(L * SR); tt = np.arange(n) / SR
    s = rng.standard_normal(n) * np.exp(-tt * 38)
    return hp(s, 1800, 2) * 1.2
def fire(L):
    n = int(L * SR); s = lp(rng.standard_normal(n), 900, 2) * .6 + hp(rng.standard_normal(n) * (rng.random(n) > .997), 2000) * 2
    return s * np.clip(np.arange(n) / SR / .8, 0, 1) * np.clip((L - np.arange(n) / SR) / 1.2, 0, 1)
def crowd(L):
    tt = np.arange(int(L * SR)) / SR; n = rng.standard_normal(len(tt))
    v = sum(bp(n, f * .85, f * 1.15) * (0.6 + .4 * np.sin(2 * np.pi * (1.3 + .7 * k) * tt + k)) for k, f in enumerate([300, 520, 800, 1200, 1800]))
    return lp(v, 3000) * .5 * np.clip(tt / .8, 0, 1) * np.clip((L - tt) / 1.0, 0, 1)



def clang(L=1.6, f=1180):
    tt = np.arange(int(L * SR)) / SR
    s = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt * d) for r, a, d in [(1, 1, 3.5), (2.76, .6, 4.5), (5.4, .45, 6), (8.9, .3, 9)])
    return (s * .5 + hp(rng.standard_normal(len(tt)), 3000) * np.exp(-tt * 40) * .5) * .8
import json
TM=json.load(open('timing.json'))
A=lambda i,o=0:TM[i]['s']+o
NX=lambda i,o=0:TM[i]['n']+o
def wt(i,w,o=0,n=0):
    toks=TM[i]['txt'].split(' ')
    ks=[j for j,x in enumerate(toks) if ''.join(c for c in x.lower() if c.isalpha() or c=="'")==w]
    k=ks[min(n,len(ks)-1)] if ks else 0
    return TM[i]['ws'][k]+o
LAST=len(TM)-1
mus = Bus()
BPM = 66; beat = 60 / BPM
def pad(notes, a, b, g=.12, cut=900):
    tt = t[int(a * SR):int(b * SR)] - a
    s = sum(((2 * ((mid(n) * r * tt) % 1) - 1)) for n in notes for r in (1, 1.004))
    s = lp(s, cut, 4) * np.clip(tt / 1.5, 0, 1) * np.clip((b - a - tt) / 1.5, 0, 1)
    mus.add(s * g, a)
c=[0,A(2),A(5),A(7),A(11),A(13)]
dr = np.sin(2 * np.pi * mid(38) * t) * .5 + np.sin(2 * np.pi * mid(45) * t) * .25 + np.sin(2 * np.pi * mid(26) * t) * .4
dmask = np.interp(t, [0, 1, c[2]-.2, c[3], c[4], c[5], A(LAST), D], [0, .7, .85, .7, .6, .6, .6, 0])
mus.add(dr * dmask * .24, 0)
def oudline(a,b,notes,g=.15):
    k=0; at=a+.3
    while at<b-.6:
        mus.add(oud(mid(notes[k%len(notes)]),1.4,.55),at,g,-.2); at+=beat*1.5; k+=1
def fluteline(a,b,notes,g=.14):
    k=0; at=a+.3
    while at<b-.8:
        mus.add(flute(mid(notes[k%len(notes)]),beat*1.9,.95),at,g,.2); at+=beat*2; k+=1
def drums(a,b):
    at=a+.3; k=0
    while at<b-.4:
        mus.add(doum(.4),at,.14,-.1)
        if k%2: mus.add(tek(),at+beat/2,.08,.3)
        at+=beat; k+=1
pad([36, 43, 48, 51], 0, c[1], .09, 750)
for kk in range(int(c[1]/1.1)): mus.add(heartbeat(), .6+kk*1.1, .2)
fluteline(0,c[1],[69,67,66,64,62,64])
mus.add(riser(2.0), c[1]-2.0, .3)
pad([40, 47, 52, 56], c[1], c[2], .1, 1300); oudline(c[1],c[2],[64,67,66,64,62,64]); drums(c[1],c[2])
mus.add(riser(1.6), c[2]-1.6, .3)
pad([38, 45, 50, 53], c[2], c[3], .1, 900); oudline(c[2],c[3],[57,60,59,57,55,57,52,55],.13)
mus.add(riser(1.4), c[3]-1.5, .25)
pad([36, 43, 48, 51], c[3], c[4], .1, 800); oudline(c[3],c[4],[57,59,60,59,57,55],.13); drums(c[3],c[4])
pad([38, 45, 50, 54], c[4], c[5], .1, 1100); oudline(c[4],c[5],[62,64,65,64,62,60,62,57],.14)
mus.add(riser(1.6), c[5]-1.6, .3)
pad([40, 47, 52, 56, 59], c[5], A(LAST)+.2, .11, 1600); fluteline(c[5],A(LAST),[76,74,73,71,73,74],.15)
mus.add(shimmer(5.0, mid(81)), c[5]+.2, .8)
pad([38, 45, 50, 54, 57], A(LAST), D, .09, 1300)
mus.add(shimmer(5.0, mid(81)), A(LAST)+.2, 1.0)
music = reverb(mus.b, 3.2, .3)

fx = Bus()
fx.add(boom(3), 0.2, .5); fx.add(whoosh(.9), 1.0, .3)
for i in range(1,LAST): fx.add(boom(4), A(i), .25)
fx.add(boom(5), wt(0,'sinned'), .55); fx.add(boom(5), wt(0,'baptized'), .6); fx.add(crack(), wt(0,'baptized'), .3); fx.add(water(2.5), wt(0,'baptized',.2), .25)
fx.add(boom(4), wt(1,'repentance'), .45); fx.add(boom(4), wt(1,'remission'), .5); fx.add(crowd(3.0), wt(1,'crowds',-.2), .25); fx.add(boom(4), wt(1,'confess'), .4)
fx.add(boom(4), wt(2,'jesus'), .45); fx.add(water(3.0), wt(2,'jordan'), .3); fx.add(boom(4), wt(2,'baptized'), .45)
fx.add(boom(5), wt(3,'refuses'), .6); fx.add(crack(), wt(3,'refuses'), .3); fx.add(boom(4), wt(3,'need'), .4); fx.add(boom(4), wt(3,'comest'), .4)
fx.add(boom(4), wt(4,'suffer'), .4); fx.add(boom(5), wt(4,'righteousness'), .55); fx.add(shimmer(3.0, mid(76)), wt(4,'righteousness'), .25)
fx.add(riser(1.4), A(5)-1.0, .25); fx.add(water(3.0), A(5), .35); fx.add(boom(5), wt(5,'heavens'), .6); fx.add(gong(110,6), wt(5,'heavens'), .3); fx.add(shimmer(4.0, mid(81)), wt(5,'spirit'), .4); fx.add(boom(4), wt(5,'dove'), .4); fx.add(boom(5), wt(5,'beloved'), .6); fx.add(shimmer(4.0, mid(84)), wt(5,'beloved'), .35)
fx.add(boom(4), wt(6,'hebrews'), .45); fx.add(boom(4), wt(6,'tempted'), .45); fx.add(boom(5), wt(6,'without'), .6); fx.add(crack(), wt(6,'without'), .3); fx.add(boom(5), wt(6,'why'), .5)
fx.add(boom(4), wt(7,'solidarity'), .45); fx.add(boom(4), wt(7,'marcus'), .4); fx.add(boom(5), wt(7,'isaiah'), .5); fx.add(boom(5), wt(7,'transgressors'), .55)
fx.add(boom(4), wt(8,'beginning'), .45); fx.add(water(3.0), wt(8,'jordan'), .3); fx.add(boom(5), wt(8,'joshua'), .55); fx.add(shimmer(3.0, mid(76)), wt(8,'joshua'), .3)
fx.add(boom(4), wt(9,'third'), .45); fx.add(boom(4), wt(9,'ministry'), .5)
fx.add(boom(4), wt(10,'sees'), .4); fx.add(boom(5), wt(10,'lamb'), .6); fx.add(shimmer(3.5, mid(81)), wt(10,'lamb'), .35); fx.add(boom(4), wt(10,'bethany'), .45)
fx.add(boom(4), wt(11,'outside'), .4); fx.add(boom(5), wt(11,'jerome'), .5); fx.add(scrape(1.0), wt(11,'lost'), .3); fx.add(boom(4), wt(11,'mother'), .4); fx.add(boom(5), wt(11,'wherein'), .6); fx.add(crack(), wt(11,'wherein'), .3)
fx.add(boom(4), wt(12,'historians'), .4); fx.add(boom(5), wt(12,'meier'), .5); fx.add(boom(4), wt(12,'invent'), .45); fx.add(boom(5), wt(12,'embarrassment'), .6)
fx.add(boom(4), wt(13,'matthew'), .4); fx.add(boom(4), wt(13,'luke'), .45); fx.add(boom(5), wt(13,'never',0,1), .55)
fx.add(boom(5), wt(14,'crossan'), .5); fx.add(boom(5), wt(14,'certain'), .6); fx.add(shimmer(3.0, mid(76)), wt(14,'certain'), .3)
fx.add(riser(1.4), A(15)-1.0, .3); fx.add(boom(4), wt(15,'forgiveness'), .45); fx.add(boom(5), wt(15,'never'), .6); fx.add(gong(55,6), wt(15,'never'), .3)
fx.add(whoosh(1.0), A(LAST)-.5, .4); fx.add(boom(3), A(LAST)+.1, .55)
sfx = reverb(fx.b, 2.0, .2)
wavfile.write(sys.argv[1], SR, (np.clip(music, -1, 1) * .9).astype(np.float32))
wavfile.write(sys.argv[2], SR, (np.clip(sfx, -1, 1) * .9).astype(np.float32))
print('ok')
