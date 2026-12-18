"""Offline stereo masters for White Arc. All voices, percussion and room responses
are synthesized here. No recorded samples or network access. Requires numpy,
scipy and ffmpeg with libmp3lame. The game only ever loads the encoded loops.
"""
from pathlib import Path
from subprocess import run

import numpy as np
from scipy import signal

RATE = 44100
LOBBY_BPM = 88
RIDE_BPM = 104


def timebase(duration):
    return np.arange(round(duration * RATE)) / RATE


def sine(cycles):
    return np.sin(2 * np.pi * cycles)


def hz(note):
    return 440 * 2 ** ((note - 69) / 12)


def level(x, target):
    return x * (target / (np.sqrt(np.mean(x * x)) + 1e-12))


def band(x, low, high):
    sos = signal.butter(2, [low, high], fs=RATE, btype='bandpass', output='sos')
    return signal.sosfilt(sos, x, axis=0)


def gate(t, attack, release):
    return np.minimum(t / attack, 1) * np.minimum((t[-1] - t) / release, 1)


# Each bass change has its own rootless piano voicing. The guitar answers
# the upper extensions, leaving space below middle C for the moving bass.
VERSE = [
    (31, (54, 57, 59, 62, 69)), (30, (52, 57, 59, 61, 66)),
    (35, (54, 57, 61, 62, 66)), (33, (54, 57, 61, 64, 69)),
    (40, (55, 59, 62, 66, 71)), (30, (52, 57, 61, 64, 69)),
    (31, (52, 57, 59, 62, 67)), (33, (55, 59, 61, 66, 69)),
]
BRIDGE = [
    VERSE[4], VERSE[1], (38, (54, 57, 61, 64, 66)), VERSE[0],
    VERSE[4], (30, (52, 58, 61, 64, 68)), VERSE[2], (33, (55, 57, 59, 62, 64)),
]

# A two-beat breath between phrases is as important as the pick-up.
# Entries are (sixteenth, pitch, length in sixteenths). The answering
# phrase inverts the opening descent, then leaves the downbeat open.
THEME = [
    [(0, 78, 4), (6, 76, 1.8), (9, 74, 2), (12, 71, 3)],
    [(2, 69, 2.3), (5, 73, 5), (12, 69, 1.4), (14, 71, 1.5)],
    [(0, 74, 6), (7, 73, 1), (9, 71, 3), (14, 66, 1.7)],
    [(0, 69, 7), (10, 66, 1.6), (12, 64, 2)],
    [(2, 66, 2), (5, 69, 2.5), (8, 71, 4), (13, 74, 2)],
    [(0, 73, 5), (7, 69, 1.5), (10, 66, 4)],
    [(0, 71, 3), (4, 74, 1.5), (6, 76, 3), (10, 74, 1), (12, 71, 2.6)],
    [(1, 69, 6), (12, 73, 1.8), (14, 76, 1.6)],
]
LIFT = [
    [(0, 71, 3.5), (6, 74, 3), (10, 76, 5)],
    [(0, 78, 5), (6, 76, 1.5), (8, 73, 4), (14, 69, 1.5)],
    [(0, 73, 3), (3, 74, 3), (8, 76, 3), (12, 78, 3.4)],
    [(0, 81, 6), (8, 78, 2), (11, 74, 4)],
    [(0, 76, 2), (3, 74, 2), (6, 71, 4), (12, 69, 2.6)],
    [(0, 68, 3), (4, 70, 2), (8, 73, 4.5), (14, 70, 1.8)],
    [(0, 71, 7), (10, 66, 2), (13, 69, 2.5)],
    [(0, 71, 4), (6, 69, 4), (12, 74, 1.5), (14, 76, 1.5)],
]


class Score:
    def __init__(self, ride):
        self.ride = ride
        self.bpm = RIDE_BPM if ride else LOBBY_BPM
        self.beat = 60 / self.bpm
        self.bars = 32 if ride else 16
        self.n = round(self.bars * 4 * self.beat * RATE)
        self.rng = np.random.default_rng(4719 if ride else 2553)
        self.bus = {k: np.zeros((self.n, 2), dtype=np.float32)
                    for k in ('kick', 'rim', 'shaker', 'bass', 'keys', 'guitar', 'lead', 'haze')}

    def air(self, t, lo, hi):
        return level(band(self.rng.normal(size=t.size), lo, hi), 1)

    def put(self, name, step, x, gain=1, pan=0, late=0):
        # Swing only the off sixteenths. Keep the kick on the grid.
        swing = (.016 if self.ride else .026) if step % 2 else 0
        offset = round((step * self.beat / 4 + swing + late) * RATE) % self.n
        pair = x[:, None] * gain * np.sqrt([1 - pan, 1 + pan])
        n = min(len(pair), self.n - offset)
        self.bus[name][offset:offset+n] += pair[:n]
        if n < len(x):
            self.bus[name][:len(x)-n] += pair[n:]

    def kit(self):
        t = timebase(.42)
        p = 55*t + 3.25*(1-np.exp(-38*t)) + .19*(1-np.exp(-370*t))
        body = sine(p) + .29*sine(2*p)*np.exp(-9*t) + .145*sine(3*p)
        beater = self.air(t, 1050, 4100) * np.exp(-t/.004)
        kick = np.tanh(1.68*body*np.exp(-t/.096) + .31*beater)*gate(t, .001, .065)
        rims, hats, snaps = [], [], []
        for _ in range(7):
            t = timebase(.28)
            shell = sine(203*t+.62*(1-np.exp(-46*t)))+.43*sine(337*t)+.26*sine(495*t)
            wood = sine(789*t) + .7*sine(1262*t) + .35*sine(1761*t)
            rim = .69*shell*np.exp(-t/.055)+.53*wood*np.exp(-t/.019)
            rim += .50*self.air(t, 1150, 7200)*np.exp(-t/.052)
            rims.append(np.tanh(rim) * gate(t, .0006, .026))
            clap = np.zeros_like(t)
            for delay, decay in [(0,.007),(.009,.007),(.017,.011),(.029,.057)]:
                z = np.maximum(t-delay-self.rng.uniform(0,.003), 0)
                clap += self.air(t, 920, 5100)*np.exp(-z/decay)*np.minimum(1,z/.0008)
            snaps.append(clap*gate(t, .001, .03))
            t = timebase(.12)
            hats.append((self.air(t, 7100, 14300) + .21*self.air(t, 3900, 8900))
                        * np.exp(-t/self.rng.uniform(.014,.026))*gate(t,.001,.018))
        t = timebase(.23)
        shaker = self.air(t, 5400, 12700)*np.exp(-((t-.049)/.031)**2)*gate(t,.024,.08)
        open_hat = self.air(t,5900,13200)*np.exp(-t/.069)*gate(t,.002,.06)
        for b in range(self.bars):
            base = 16*b
            light = 16 <= b < 20 if self.ride else 8 <= b < 12
            fill = b % 8 == 7
            kicks = ([0,6,10], [0,3,8,11], [0,6,8,14], [0,7,10])[b%4]
            if self.ride and not light:
                kicks = ([0,3,6,10,14], [0,6,8,11], [0,3,8,10,15], [0,6,10,14])[b%4]
            if fill:
                kicks = [0,6,10] if self.ride else [0,7]
            if light:
                kicks = [0,10] if b%2 == 0 else [0,6,11]
            for s in kicks:
                self.put('kick',base+s,kick,1 if s%4 == 0 else .67 if s in (3,15) else .84)
            for s in (4,12):
                self.put('rim',base+s,rims[(b+s)%7],1 if s == 12 else .94, late=.013)
                if not light:
                    self.put('rim',base+s,snaps[b%7],.43 if self.ride else .25,.23,late=.017)
                    self.put('rim',base+s,snaps[(b+2)%7],.32 if self.ride else .19,-.38,late=.008)
            if b%2 and not light:
                self.put('rim',base+9,rims[b%7],.17,.34,late=.005)
            if fill:
                for s, v in [(11,.22),(14,.46),(15,.29)]:
                    self.put('rim',base+s,rims[s%7],v,(s-13)*.18)
            for i in range(8):
                if light and i%2 == 0:
                    continue
                h = open_hat if (i == 7 and b%2 and not fill) or (i == 3 and b%4 == 2) else hats[(b+i)%7]
                self.put('shaker',base+i*2,h,[.74,1,.44,.8][i%4],-.28,late=self.rng.uniform(-.004,.008))
                if self.ride and i%2 and not light:
                    self.put('shaker',base+i*2+1,hats[i%7],.34,.26,late=.005)
                if i%2 and (self.ride or b>=4):
                    self.put('shaker',base+i*2,shaker,.34,.55,late=-.040)

    def bass(self, at, note, steps, v, slide=0):
        t = timebase(steps*self.beat/4+.043)
        f = hz(note)
        # A short scoop when the finger moves to a new string.
        p = f*(t + (2**(slide/12)-1)*.042*(1-np.exp(-t/.042)))
        x = sine(p) + .53*sine(2*p+.05) + .24*sine(3*p+.09) + .11*sine(4*p+.2)
        x += .18*sine(5*p)*np.exp(-t/.065)+.035*self.air(t,480,2200)*np.exp(-t/.012)
        x = np.tanh(x*1.21)*gate(t,.005,.052)*np.exp(-t/1.24)
        self.put('bass', at, x, v, late=.014)

    def piano(self, at, chord, length, v):
        for j, n in enumerate(chord):
            t = timebase(length*self.beat/4+.23)
            p = hz(n)*t
            ring = np.exp(-t/.21)
            tine = sine(p+.145*ring*sine(2.001*p)+.031*sine(t*4.3))
            tine += .19*sine(2.002*p+.19)*np.exp(-t/.58)+.094*sine(4.01*p)*ring
            tine += .09*sine(p*.997)*np.exp(-t/1.1)
            x = (tine+.016*self.air(t,450,2300)*np.exp(-t/.022))*gate(t,.006,.24)*np.exp(-t/1.07)
            self.put('keys', at, x, v*self.rng.uniform(.8,1), (n-61)/27, late=.009+j*.007)

    def pluck(self, at, note, length, v, pan, lead=False, scoop=0):
        # Two string polarizations with slightly different tuning, a pick
        # position notch, and faster damping on the high partials.
        t = timebase(length*self.beat/4+(.17 if lead else .09))
        f = hz(note)
        bend = (2**(scoop/12)-1)*.026*(1-np.exp(-t/.026))
        p = f*(t+bend+.00012*(1-np.exp(-t/.014)))
        p += .029*sine(4.8*t)*np.minimum(t/.29,1)
        x = np.zeros_like(p)
        position = self.rng.uniform(.19,.27)
        for i in range(1,10):
            phase = p*i*(1+.000055*i*i)
            a = np.sin(np.pi*position*i) / (i**1.36)
            x += a*(sine(phase)+.35*sine(phase*1.0028+.05))*np.exp(-t*(1.27+.26*i**1.4))
        x += .046*self.air(t,1100,5200)*np.exp(-t/.011)
        if lead:
            # A quiet, sustained reed doubling the pick, with a slower onset.
            reed = sine(p+.059*sine(2*p))+.19*sine(2*p)+.08*sine(3*p)
            x += .54*reed*(1-np.exp(-t/.07))*np.exp(-t/.94)
        x = np.tanh(x*1.23)*gate(t,.002 if not lead else .005,.15 if lead else .085)
        self.put('lead' if lead else 'guitar',at,x,v,pan,late=self.rng.uniform(.002,.017))

    def arrange(self):
        sections = [VERSE, VERSE, BRIDGE, VERSE] if self.ride else [VERSE, BRIDGE]
        changes = [chord for section in sections for chord in section]
        for b, (root, chord) in enumerate(changes):
            base, bar, part = b*16, b%8, b//8
            light = part == (2 if self.ride else 1) and bar < 4
            next_root = changes[(b+1)%self.bars][0]
            groove = [(0,root,5,1),(6,root+12,1.35,.61),(10,root+7,3,.83)]
            if light or bar%2:
                groove = [(0,root,7.3,1),(8,root,2,.79),(11,root+12,2.2,.59)]
            elif self.ride and part in (1,3):
                groove = [(0,root,2.7,1),(3,root+12,1.6,.51),(6,root,3,.87),(10,root+7,3,.74)]
            if bar%2 or self.ride:
                groove.append((14,next_root-1 if bar%2 else root+12,1.5,.63))
            for s, n, dur, v in groove:
                self.bass(base+s,n,dur,v,-1.5 if s == 0 and bar%2 == 0 else 0)

            # Each chord is slightly rolled. Alternate anticipation and silence.
            self.piano(base, chord, 8 if light else 4.8 if bar%2 == 0 else 6.6, 1)
            if not light and bar%2 == 0:
                self.piano(base+6, chord[1:], 1.6, .52)
            self.piano(base+(11 if bar%2 else 10), chord[:-1], 3.3, .69)
            for i, n in enumerate(chord[1:4]):
                t = timebase(4*self.beat+.38)
                p = hz(n)*t
                swell = (sine(p+.051*sine(.85*t))+.31*sine(2*p))*gate(t,.32,.57)
                self.put('haze',base,swell,.6 if light else .37, -.68 if i%2 else .62)
                self.put('haze',base,sine(p*.996)*gate(t,.32,.57),.4 if light else .27,.5 if i%2 else -.6)

            pulse = [(2,1),(7,3),(10,2),(14,3)] if bar%2 == 0 else [(3,3),(6,2),(9,1),(14,2)]
            if light:
                pulse = [(2,1),(7,2),(10,3)]
            for s, i in pulse:
                self.pluck(base+s,chord[i],2.9 if light else 1.7, .79 if i == 1 else .96, -.42)
            if self.ride and part in (1,3):
                for s in (2,10,14):
                    for j,n in enumerate(chord[1:4]):
                        self.pluck(base+s,n+12 if j == 0 else n,.74,.29,.53)
            phrase = (LIFT if sections[part] is BRIDGE else THEME)[bar]
            if self.ride and part == 1:
                # Drop out for a few bars, then answer on the high strings.
                phrase = [] if bar in (0,2) else [(2,chord[3]+12,4),(8,chord[2]+12,2.6),(11,chord[1]+12,3)]
            if not self.ride and bar in (1,5):
                phrase = phrase[:2]
            for i, (s,n,dur) in enumerate(phrase):
                note = n-12 if light or (not self.ride and bar<2) else n
                v = .79 if dur < 2 else 1
                self.pluck(base+s,note,dur,v,.075,True,-1.45 if i == 0 and bar%2 == 0 else 0)
                if self.ride and part == 3 and dur >= 3:
                    self.pluck(base+s,note-12,dur,.55,.48)

    def mix(self):
        tracks = self.bus
        levels = {'kick':.071,'rim':.040,'shaker':.0095,'bass':.076,
                  'keys':.062,'guitar':.031,'lead':.053,'haze':.023}
        if not self.ride:
            levels.update(kick=.060, rim=.030, shaker=.0078, keys=.072, guitar=.036, haze=.030)
        for name, v in levels.items():
            tracks[name] = level(tracks[name], v)

        # Ease off before the bridge. Leave a little space for the
        # pickup back to bar one.
        for bar, length, floor in ([(15, 1, .16), (16, 3.5, .58), (31, 1, .50)]
                                   if self.ride else [(7, 1, .31), (15, .5, .58)]):
            end = round((bar+1)*4*self.beat*RATE)
            start = round((4*(bar+1)-length)*self.beat*RATE)
            t = np.arange(end-start)/RATE
            gain = 1 - (1-floor)*gate(t,.05,.04)[:,None]
            for name in ('bass','shaker','kick','rim'):
                tracks[name][start:end] *= gain

        # Stereo tape chorus on the upper keys only. Keep kick and bass
        # centred so the groove survives a single phone speaker.
        keys = tracks['keys']
        index = np.arange(self.n)
        upper = band(keys.mean(axis=1), 260, 4400)
        for ch, cycles in enumerate((11,17)):
            lag = RATE*(.017+.006*ch+.0017*sine(index/self.n*cycles))
            keys[:,ch] += .39*np.interp(index-lag, index, upper, period=self.n)
        # The same small room surrounds the kit and the acoustic strings.
        # Circular convolution lets the final phrase ring into bar one.
        send = tracks['guitar']+.85*tracks['lead']+.55*tracks['keys']+.36*tracks['rim']
        t = timebase(1.36)
        room = np.zeros_like(send)
        for ch in range(2):
            response = self.air(t,210,6300)*np.exp(-t/.287)*gate(t,.049,.24)
            response[t<.018] = 0
            src = np.r_[send[-len(t):,ch], send[:,ch]]
            room[:,ch] = signal.oaconvolve(src,response)[len(t):len(t)+self.n]
        echo = band(tracks['lead']+.41*tracks['guitar'],290,3300)
        space = level(room, .020 if self.ride else .024)
        for lag, v in [(.75,.22),(1.5,.113),(2.25,.057)]:
            space += v*np.roll(echo[:,::-1],round(lag*self.beat*RATE),axis=0)
        # Light sidechain keyed by actual kicks, including syncopations.
        detector = np.abs(tracks['kick'][:,0])
        alpha = np.exp(-1/(.032*RATE))
        detector = signal.lfilter([1-alpha],[1,-alpha],detector)
        dip = np.clip(detector*1.25,0,.28)[:,None]
        backing = tracks['keys']+tracks['guitar']+tracks['bass']+tracks['haze']
        mix = backing*(1-dip)+tracks['kick']+tracks['rim']+tracks['shaker']+tracks['lead']+space
        # Strip subsonics, leave space for the board edge, retain kick attack.
        x = np.concatenate([mix[-RATE:],mix])
        x = signal.sosfilt(signal.butter(2,32,fs=RATE,btype='highpass',output='sos'),x,axis=0)
        x -= .29*band(x,2600,5600)
        x = level(np.tanh(level(x[RATE:],.26)), .155)
        if not np.isfinite(x).all() or np.max(np.abs(x)) > .91:
            raise ValueError('Check score headroom before encoding')
        return x

    def render(self, folder):
        self.kit()
        self.arrange()
        x = self.mix()
        name = 'descent' if self.ride else 'summit'
        print(name, self.bpm, 'BPM', round(self.n/RATE,3), 'seconds',
              'peak',round(float(np.max(np.abs(x))),3), flush=True)
        run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(RATE),'-ac','2','-i','-',
             '-c:a','libmp3lame','-b:a','112k','-map_metadata','-1',str(folder/(name+'.mp3'))],
            input=(x*32767).astype('<i2').tobytes(),check=True)


def render(folder):
    for ride in (False, True):
        Score(ride).render(folder)


if __name__ == '__main__':
    root = Path(__file__).resolve().parents[1]
    render(root/'minigame/art' if (root/'minigame').is_dir() else root/'assets/music')
