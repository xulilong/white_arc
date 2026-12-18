"""Original, sample-free one-shots for the expedition (python scripts/signals.py)."""
from pathlib import Path
import numpy as np
from score import RATE, timebase, sine, hz, band, gate, level
from valley import encode


def write(folder, name, dry, times=(.085, .17, .29), strength=.19):
    stereo = np.column_stack((dry, dry))
    for i, sec in enumerate(times):
        for k in range(2):
            n = round((sec + .008 * (i + k)) * RATE)
            stereo[n:, k] += dry[:-n] * strength / (i + 1)
    stereo *= gate(np.arange(len(dry))/RATE, .002, .086)[:, None]
    shaped = np.tanh(level(stereo, .128))
    encode(folder / (name + '.mp3'), shaped, 64)


def terrain_sounds(folder):
    """Seamless, unpitched beds. Keep entrances and exits in the runtime mixer."""
    rng = np.random.default_rng(3029)
    t = timebase(4.3)

    def noise(lo, hi):
        return level(band(rng.normal(size=len(t)), lo, hi), 1.)

    def loop(name, mono, amplitude):
        n = round(.30 * RATE)
        x = np.linspace(0, np.pi/2, n)
        mono[-n:] = mono[-n:]*np.cos(x) + mono[:n]*np.sin(x)
        dry = mono[n:]
        stereo = np.stack((dry, .74*dry+.26*np.roll(dry, 22)), axis=1)
        encode(folder/(name+'.mp3'), level(stereo, amplitude), 48)

    # Narrow, slightly singing edge on hardpack. Avoid a constant single tone.
    chatter = .58+.26*sine(t*5.1+.4*sine(t*2.44))+.12*sine(t*23.3)
    blade = noise(960, 2640)*.48 + noise(3160, 5420)*.13 + noise(416, 993)*.34
    skate = sine(1423*t+1.8*sine(7*t)) + .55*sine(1015*t+1.2*sine(9.2*t))
    loop('blueice', chatter*(blade+.11*skate)+.24*noise(330, 620), .074)

    # Two staggered sets of paws. Let the sound approach from under the wind.
    paws = .08*noise(130, 460)
    crust = noise(830, 2460)
    for stride, phase in [(.41, .02), (.46, .17)]:
        for onset in np.arange(phase, 4.3, stride):
            for dt, amount in [(0., 1.), (.093, .62), (.167, .42)]:
                u = np.maximum(0., t-onset-dt-rng.uniform(-.016, .016))
                slip = np.minimum(1., u/.009)*np.exp(-u*36)
                paws += amount * slip * (.52*crust+sine(98*u+1.4*sine(6*u)))
    loop('pawsteps', paws, .084)

    # Pebbles before the main impact, a short rolling tail in the gully.
    rocks = .22*noise(62, 161)
    chips = noise(710, 3200)
    bed = noise(74, 420)
    for onset in np.arange(.02, 4.3, .068):
        u = np.maximum(0., t-onset-rng.uniform(0., .065))
        a = rng.uniform(0., 1.)**3
        body = sine(u*rng.uniform(96, 410)+.4*sine(u*41))
        rocks += np.minimum(1., u/.004)*a*(np.exp(-u*14)*(body+bed)+np.exp(-u*48)*chips)
    loop('rockfall', rocks, .125)


def render(folder):
    terrain_sounds(folder)
    rng = np.random.default_rng(12031)
    t = timebase(3.35)
    valley = t * 0.
    for onset, pitch, weight in [(0., 349., 1.), (.55, 290., .54), (.92, 432., .32)]:
        u = np.maximum(0., t - onset)
        f = pitch * (.72 + .36 * (1. - np.exp(-u * 5.3)) - .24 * (u/2.42)**2 + .007 * sine(4.8*u))
        p = np.cumsum(f) / RATE
        breath = band(rng.normal(size=len(t)), 410, 1360)
        voice = sine(p) + .37*sine(2*p) + .136*sine(3*p) + .06*sine(4*p) + .061*breath
        valley += weight * voice * np.minimum(u/.32, 1.) * np.clip((2.31-u)/.79, 0., 1.)
    write(folder, 'howl', valley, (.17, .4, .75, 1.1), .34)
    t = timebase(1.73)
    sheet = np.zeros_like(t)
    for n in range(29):
        u = t - rng.uniform(.011, .94)**2
        tone = rng.uniform(135., 1100.)
        tap = sine(tone*u + tone*.24*np.exp(-np.maximum(0., u)*15.))
        sheet += (u>0.) * (tap + .57*rng.normal(size=len(u))) * np.exp(-np.maximum(0., u)*rng.uniform(11., 70.))
    sheet += level(band(rng.normal(size=len(t)), 54, 231), .58)*np.exp(-t*2.6)
    write(folder, 'fracture', sheet)
    t = timebase(.35)
    click = np.zeros_like(t)
    for n, delay in enumerate([.018, .046, .111, .137]):
        u = t-delay
        click += (u>0.) * (band(rng.normal(size=len(u)), 1150, 5050) + .32*sine((690+240*n)*u)) * np.exp(-np.maximum(0., u)*105.)
    write(folder, 'shutter', click, (.062,), .08)
    t = timebase(1.84)
    bells = np.zeros_like(t)
    for onset, note in [(0.,74), (.103, 81), (.224, 86), (.327, 90)]:
        u = np.maximum(0., t-onset)
        p = hz(note)*u
        bells += (sine(p)+.16*sine(2.02*p)+.055*sine(3.99*p))*np.minimum(u/.004, 1.)*np.exp(-u*3.37)
    write(folder, 'summitbell', bells)


if __name__ == '__main__':
    base = Path(__file__).resolve().parents[1]
    render(base / ('minigame/art' if (base / 'minigame').exists() else 'assets/music'))
