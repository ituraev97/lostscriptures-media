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

mus = Bus()
BPM = 78; beat = 60 / BPM
def pad(notes, a, b, g=.12, cut=900):
    tt = t[int(a * SR):int(b * SR)] - a
    s = sum(((2 * ((mid(n) * r * tt) % 1) - 1)) for n in notes for r in (1, 1.004))
    s = lp(s, cut, 4) * np.clip(tt / 1.5, 0, 1) * np.clip((b - a - tt) / 1.5, 0, 1)
    mus.add(s * g, a)
dr = np.sin(2 * np.pi * mid(38) * t) * .5 + np.sin(2 * np.pi * mid(45) * t) * .25 + np.sin(2 * np.pi * mid(26) * t) * .4
dmask = np.interp(t, [0, 1, 25.0, 25.3, 26.3, 40, 48.6, 49, 60.5, 61, 95.3, 98, D], [0, .7, .8, .9, .5, .7, .9, .8, .8, .7, .6, .3, 0])
dmask *= np.interp(t, [88.0, 88.8, 89.3, 90.5], [1, .1, .1, 1])
mus.add(dr * dmask * .26, 0)
pad([38, 45, 50, 53], 0, 4.6, .08); mus.add(shimmer(2.5, mid(74)), 2.0, .5)
# honor / crowd 4.5-14.4: warm oud
pad([38, 45, 50, 54], 4.5, 14.5, .07, 1000)
k = 0; at = 5.7
while at < 14.2:
    mus.add(oud(mid([62, 64, 66, 69, 67, 66, 64, 62][k % 8]), 1.2, .5), at, .17, -.2); at += beat / 2; k += 1
at = 5.7; k = 0
while at < 14.2:
    mus.add(doum(.4), at, .16, -.1)
    if k % 2: mus.add(tek(), at + beat / 2, .09, .3)
    at += beat; k += 1
# quote 14.5-21.4
pad([37, 44, 49, 52], 14.5, 21.5, .085, 700)
for k in range(int(6.5 / .9)): mus.add(heartbeat(), 14.6 + k * .9, .28)
# idiom 21.4-26.3
pad([38, 45, 50, 54, 57], 21.4, 26.4, .09, 1400)
mus.add(riser(2.4), 22.9, .4); mus.add(shimmer(3.5, mid(81)), 25.2, .7)
# genesis 26.3-39.9 flute
pad([38, 45, 50, 53], 26.3, 40.0, .075, 800)
k = 0; at = 26.9
while at < 39.5:
    mus.add(flute(mid([69, 67, 65, 64, 62, 64][k % 6]), beat * 1.9, .9), at, .16, .2); at += beat * 2; k += 1
# matthew + priority 39.9-48.7
pad([37, 44, 49, 52], 39.9, 48.8, .085, 750)
mus.add(shimmer(3.0, mid(74)), 43.0, .4)
# cross 48.7-60.6 taiko
pad([36, 43, 48, 51], 48.7, 60.7, .085, 750)
for at in np.arange(48.9, 56.2, beat * 2): mus.add(taiko(1.2), at, .24)
mus.add(riser(1.6), 55.2, .4)
for at in np.arange(57.0, 60.4, beat): mus.add(taiko(1.0), at, .26)
# cost 60.65-77.3 tense oud
pad([38, 45, 49, 52], 60.65, 77.4, .085, 800)
k = 0; at = 62.5
while at < 77.0:
    mus.add(oud(mid([57, 60, 62, 60, 57, 55, 57, 60][k % 8]), 1.0, .6), at, .17, -.2); at += beat / 2; k += 1
at = 62.5
while at < 77.0: mus.add(doum(.4), at, .2); at += beat
mus.add(riser(2.0), 74.6, .45)
# mother 77.4-88.8 flute, hush, behold, end
pad([38, 45, 50, 53], 77.4, 88.9, .08, 900)
k = 0; at = 78.0
while at < 88.0:
    mus.add(flute(mid([74, 73, 71, 69, 66, 69][k % 6]), beat * 1.9, .9), at, .16, .2); at += beat * 2; k += 1
pad([38, 45, 50, 54], 89.3, 95.4, .085, 1000)
mus.add(shimmer(5.0, mid(81)), 89.5, .8)
pad([38, 45, 50, 54, 57], 95.3, D, .09, 1300)
mus.add(shimmer(5.0, mid(74)), 95.5, 1.0)
music = reverb(mus.b, 3.2, .3)

fx = Bus()
fx.add(boom(3), 0.2, .5); fx.add(gong(73, 5), 4.5, .4); fx.add(boom(5), 4.49, .9)
fx.add(whoosh(.9), 1.6, .3); fx.add(whoosh(1.0), 7.3, .3); fx.add(crowd(4.5), 9.9, .4)
fx.add(boom(4), 9.59, .6); fx.add(whoosh(1.0), 13.2, .3)
fx.add(boom(4), 15.87, .75); fx.add(crack(.3), 15.9, .35)
fx.add(boom(3), 21.45, .5); fx.add(boom(5), 25.24, .85); fx.add(gong(65, 6), 25.28, .45)
fx.add(boom(4), 26.4, .5); fx.add(boom(4), 31.48, .6)
fx.add(boom(6), 34.61, 1.0); fx.add(gong(55, 7), 34.65, .5)
fx.add(boom(4), 35.45, .5); fx.add(boom(5), 37.72, .8)
fx.add(whoosh(1.0), 40.2, .3); fx.add(boom(4), 43.18, .6)
fx.add(boom(6), 46.52, 1.1); fx.add(gong(65, 6), 46.55, .5); fx.add(boom(5), 47.62, .8)
fx.add(boom(6), 51.06, 1.1); fx.add(gong(55, 7), 51.1, .5)
for k in range(4): fx.add(scrape(.5), 49.2 + k * .35, .22)
fx.add(boom(5), 57.0, .9); fx.add(crack(.3), 57.02, .4)
fx.add(boom(4), 60.7, .6); fx.add(boom(4), 62.6, .7)
fx.add(boom(4), 67.25, .65); fx.add(crowd(2.0), 68.4, .3); fx.add(boom(5), 70.68, .75); fx.add(boom(5), 73.14, .8)
fx.add(boom(4), 74.7, .6)
fx.add(boom(5), 77.45, .75); fx.add(boom(4), 82.3, .65); fx.add(whoosh(.8), 83.4, .3)
fx.add(boom(4), 85.45, .55); fx.add(boom(6), 89.37, 1.0); fx.add(gong(73, 7), 89.4, .5)
fx.add(boom(4), 90.4, .55); fx.add(boom(5), 93.0, .75)
fx.add(whoosh(1.0), 94.8, .4); fx.add(boom(3), 95.4, .55)
sfx = reverb(fx.b, 2.0, .2)
wavfile.write(sys.argv[1], SR, (np.clip(music, -1, 1) * .9).astype(np.float32))
wavfile.write(sys.argv[2], SR, (np.clip(sfx, -1, 1) * .9).astype(np.float32))
print('ok')
