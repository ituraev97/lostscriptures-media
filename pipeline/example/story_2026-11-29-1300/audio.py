import numpy as np, sys, subprocess
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
from scipy.io import wavfile

SR = 44100
D = float(sys.argv[3])
N = int(SR * D)
rng = np.random.default_rng(7)
t = np.arange(N) / SR
K = '/root/w/kokoro/soundcn/assets/'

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

mus = Bus()
BPM = 84; beat = 60 / BPM
def pad(notes, a, b, g=.12, cut=900):
    tt = t[int(a * SR):int(b * SR)] - a
    s = sum(((2 * ((mid(n) * r * tt) % 1) - 1)) for n in notes for r in (1, 1.004))
    s = lp(s, cut, 4) * np.clip(tt / 1.5, 0, 1) * np.clip((b - a - tt) / 1.5, 0, 1)
    mus.add(s * g, a)
dr = np.sin(2 * np.pi * mid(38) * t) * .5 + np.sin(2 * np.pi * mid(45) * t) * .25 + np.sin(2 * np.pi * mid(26) * t) * .4
dmask = np.interp(t, [0, 1, 24.9, 25.25, 26.3, 28, 90.4, 90.75, 91.6, 93, 102, 104, D], [0, .7, .9, .9, 0, .6, .9, .9, 0, .6, .7, .3, 0])
mus.add(dr * dmask * .26, 0)
# hook 0-4.5
pad([38, 45, 50, 53], 0, 4.6, .08)
mus.add(shimmer(2.5, mid(74)), 2.4, .5)
# parade 4.5-20.9: festive oud + doumbek
pad([38, 45, 50, 54], 4.5, 21.0, .07, 1000)
k = 0; at = 5.94
while at < 20.5:
    mus.add(oud(mid([62, 64, 66, 67, 69, 67, 66, 64][k % 8]), 1.1, .55), at, .2, -.25); at += beat / 2; k += 1
k = 0; at = 5.94
while at < 20.5:
    mus.add(doum(.4), at, .22, -.1)
    mus.add(tek(), at + beat / 2, .12, .3)
    if k % 4 == 3: mus.add(jingle(), at + beat * .75, .5, .4)
    at += beat; k += 1
# city reveal 20.9-25.28
pad([38, 45, 50, 54, 57], 20.9, 25.4, .09, 1500)
mus.add(shimmer(4.5, mid(81)), 21.0, .8); mus.add(shimmer(3.5, mid(86)), 23.4, .6)
# wept 25.3-33.3: sorrow flute
pad([38, 45, 50, 53], 26.0, 33.6, .075, 800)
k = 0; at = 26.7
while at < 33.0:
    mus.add(flute(mid([69, 67, 65, 64, 62, 64][k % 6]), beat * 1.9, .9), at, .17, .2); at += beat * 2; k += 1
# prophecy 33.3-41.9
pad([37, 44, 49, 52], 33.3, 42.0, .085, 700)
for k in range(int((40.2 - 33.4) / .85)): mus.add(heartbeat(), 33.4 + k * .85, .32)
# AD 70 42-61.8: war drums
pad([36, 43, 48, 51], 41.9, 62.0, .085, 750)
for at in np.arange(42.0, 56.0, beat): mus.add(taiko(1.0), at, .26)
for at in np.arange(42.0 + beat / 2, 56.0, beat): mus.add(doum(.4), at, .14)
mus.add(riser(1.6), 55.9, .45)
mus.add(fire(5.5) * .6, 57.5, .5)
for at in np.arange(58.71, 61.7, beat): mus.add(taiko(1.2), at, .3)
# quote 61.9-72.6
pad([37, 44, 49], 61.9, 72.8, .08, 650)
mus.add(shimmer(3.0, mid(74)), 69.0, .4)
# the other Jesus 72.7-90.75
pad([36, 43, 49, 52], 72.7, 90.9, .085, 700)
for k in range(int((81.9 - 75.1) / .9)): mus.add(heartbeat(), 75.1 + k * .9, .3)
for at in np.arange(84.99, 89.6, beat): mus.add(taiko(.9), at, .2)
mus.add(riser(1.4), 88.5, .4)
# two men / visitation 91-103
pad([38, 45, 50, 53], 91.0, 103.3, .08, 900)
k = 0; at = 91.6
while at < 102.6:
    mus.add(flute(mid([74, 73, 71, 69, 66, 69][k % 6]), beat * 1.9, .9), at, .17, .2); at += beat * 2; k += 1
mus.add(shimmer(4.0, mid(81)), 101.9, .8)
# end
pad([38, 45, 50, 54, 57], 103.0, D, .09, 1300)
mus.add(shimmer(5.0, mid(74)), 103.2, 1.0)
music = reverb(mus.b, 3.2, .3)

fx = Bus()
fx.add(crowd(4.5), 0.0, .35)
fx.add(boom(3), 0.2, .5)
fx.add(boom(5), 3.23, .9); fx.add(gong(73, 5), 3.25, .4)
fx.add(smp('kenney_rpg-audio/bookOpen.ogg'), 4.5, .5)
fx.add(whoosh(1.0), 5.6, .3)
fx.add(crowd(5.2), 8.2, .45)
fx.add(boom(4), 10.87, .6)
fx.add(boom(3), 13.51, .5)
fx.add(boom(4), 15.1, .55)
fx.add(boom(5), 18.77, .8); fx.add(crack(.3), 18.8, .4)
fx.add(whoosh(1.2), 20.6, .35)
fx.add(boom(5), 22.28, .8); fx.add(gong(82, 6), 22.3, .45)
fx.add(boom(3), 23.48, .45)
fx.add(boom(6), 25.51, 1.1); fx.add(gong(65, 7), 25.55, .55)
fx.add(boom(4), 28.32, .55)
fx.add(boom(4), 30.37, .6)
fx.add(smp('kenney_rpg-audio/bookFlip1.ogg'), 33.2, .5)
fx.add(boom(4), 36.16, .7)
fx.add(boom(6), 40.27, 1.1); fx.add(gong(65, 6), 40.3, .5)
fx.add(boom(5), 42.24, .8)
fx.add(boom(5), 44.29, .85)
fx.add(smp('kenney_rpg-audio/bookOpen.ogg'), 46.3, .45)
fx.add(boom(4), 49.44, .7)
fx.add(boom(3), 51.31, .5); fx.add(boom(4), 52.67, .7)
fx.add(boom(4), 54.76, .7)
fx.add(boom(6), 57.57, 1.1); fx.add(fire(4.0), 57.6, .55)
for k in range(5): fx.add(scrape(.5), 60.0 + k * .32, .3)
fx.add(boom(4), 60.29, .7)
fx.add(smp('kenney_rpg-audio/bookFlip2.ogg'), 61.85, .5)
fx.add(boom(4), 63.96, .65)
fx.add(boom(5), 68.93, .85); fx.add(gong(73, 5), 68.95, .4)
fx.add(boom(4), 71.23, .65)
fx.add(whoosh(1.0), 72.4, .3)
fx.add(boom(4), 75.16, .6)
fx.add(boom(5), 78.87, .85)
fx.add(boom(6), 82.25, 1.0); fx.add(gong(65, 6), 82.3, .5)
fx.add(boom(4), 85.06, .65)
fx.add(whoosh(.6), 89.4, .4); fx.add(boom(6), 89.95, 1.2); fx.add(crack(.3), 89.97, .5)
fx.add(boom(5), 91.52, .8); fx.add(boom(4), 92.64, .6)
fx.add(boom(4), 94.18, .6)
fx.add(boom(5), 96.56, .7)
fx.add(boom(4), 98.24, .5)
fx.add(boom(5), 102.16, .8); fx.add(gong(73, 6), 102.2, .45)
fx.add(whoosh(1.2), 102.9, .4); fx.add(boom(3), 103.26, .55)
sfx = reverb(fx.b, 2.0, .2)
wavfile.write(sys.argv[1], SR, (np.clip(music, -1, 1) * .9).astype(np.float32))
wavfile.write(sys.argv[2], SR, (np.clip(sfx, -1, 1) * .9).astype(np.float32))
print('ok')
