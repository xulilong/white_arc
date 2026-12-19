"""Offline stereo masters for White Arc. All voices, percussion and room responses
are synthesized here. No recorded samples or network access. Requires numpy,
scipy and ffmpeg with libmp3lame. The game only ever loads the encoded loops.
"""
from pathlib import Path
from subprocess import run

import numpy as np
from scipy import signal

RATE = 44100
LOBBY_BPM = 94
RIDE_BPM = 136
# B – D – A – F# – E. The same arch is tapped in compound time at the
# mountain station, then played tight against the kick on the descent.
ARC = (71, 74, 81, 78, 76)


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
    bars = 32

    def __init__(self):
        self.beat = 60 / self.bpm
        self.n = round(self.bars * self.beats * self.beat * RATE)
        self.rng = np.random.default_rng(self.seed)
        self.bus = {k: np.zeros((self.n, 2), dtype=np.float32) for k in self.instruments}

    def air(self, t, lo, hi):
        return level(band(self.rng.normal(size=t.size), lo, hi), 1)

    def put(self, name, step, x, gain=1, pan=0, late=0):
        # Swing only the off sixteenths. Keep the kick on the grid.
        swing = self.swing if step % 2 else 0
        offset = round((step * self.beat / self.divisions + swing + late) * RATE) % self.n
        pair = x[:, None] * gain * np.sqrt([1 - pan, 1 + pan])
        n = min(len(pair), self.n - offset)
        self.bus[name][offset:offset+n] += pair[:n]
        if n < len(x):
            self.bus[name][:len(x)-n] += pair[n:]

    def arc(self, at, intervals, intensity, octave=0):
        # A glass rim over a palm-muted string. Tiny pitch fall, short woody
        # attack and a slower bowed overtone make one recognisable instrument.
        for i, (pos, note) in enumerate(zip(intervals, ARC)):
            span = self.beat / self.divisions
            sustain = (intervals[i+1]-pos)*span if i < 4 else 1.38*self.beat
            t = timebase(sustain+.55)
            p = hz(note+octave)*(t+.00032*(1-np.exp(-t/.017)))+.013*sine(t*5.1)
            tap = .041*self.air(t, 850, 4200)*np.exp(-t/.012)
            chime = (.37*sine(2.003*p)+.14*sine(3.984*p)+.08*sine(5.29*p))*np.exp(-t/.085)
            wood = sine(p+.018*sine(2*p))+.29*sine(.5*p)*np.exp(-t/.19)
            bow = (.25*sine(.998*p)+.24*sine(1.003*p))*(1-np.exp(-t/.057))
            x = (wood+bow+tap+chime)*np.exp(-t/(.175+.53*sustain))*gate(t,.003,.47)
            g = intensity * (1.05,.89,.87,.81,.88)[i]
            self.put('arc',at+pos,x,g,(-.08,.09,0,.09,-.08)[i])
            self.put('arc',at+pos,x,g*.16,.49 if i%2 else -.49,late=self.beat*.75)

    def render(self, folder):
        self.kit()
        self.arrange()
        x = self.mix()
        name = self.name
        if not np.isfinite(x).all() or np.max(np.abs(x)) > .91:
            raise ValueError('Check score headroom before encoding')
        print(name, self.bpm, 'BPM', round(self.n/RATE,3), 'seconds',
              'peak',round(float(np.max(np.abs(x))),3), flush=True)
        run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(RATE),'-ac','2','-i','-',
             '-c:a','libmp3lame','-b:a','112k','-map_metadata','-1',str(folder/(name+'.mp3'))],
            input=(x*32767).astype('<i2').tobytes(),check=True)


class Ride(Score):
    name, bpm, beats, divisions, swing, seed = 'descent', RIDE_BPM, 4, 4, .008, 4719
    instruments = ('kick', 'rim', 'shaker', 'bass', 'keys', 'guitar', 'lead', 'haze', 'arc', 'pulse')

    def kit(self):
        t = timebase(.42)
        p = 55*t + 3.25*(1-np.exp(-38*t)) + .19*(1-np.exp(-370*t))
        body = sine(p) + .44*sine(2*p)*np.exp(-6*t) + .21*sine(3*p)+.086*sine(4*p)*np.exp(-17*t)
        beater = self.air(t, 1050, 4100) * np.exp(-t/.004)
        kick = np.tanh(1.85*body*np.exp(-t/.086) + .5*beater)*gate(t, .001, .065)
        rims, hats, snaps = [], [], []
        for _ in range(7):
            t = timebase(.28)
            shell = sine(203*t+.62*(1-np.exp(-46*t)))+.43*sine(337*t)+.26*sine(495*t)
            wood = sine(789*t) + .7*sine(1262*t) + .35*sine(1761*t)
            rim = .86*shell*np.exp(-t/.069)+.35*wood*np.exp(-t/.018)
            rim += .68*self.air(t, 1150, 7200)*np.exp(-t/.071)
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
            light = 16 <= b < 20
            fill = b % 8 == 7
            kicks = [0,4,8,12]
            if b%4 == 2:
                kicks = [0,4,8,11,12]
            if fill:
                kicks = [0,4,8,10] if b==15 else [0,4,8,12,14]
            if light:
                kicks = [0,10] if b%2 == 0 else [0,6,11]
            for s in kicks:
                self.put('kick',base+s,kick,1 if s%4 == 0 else .56 if s == 11 else .79)
            for s in (4,12):
                self.put('rim',base+s,rims[(b+s)%7],1 if s == 12 else .94, late=.006)
                if not light:
                    self.put('rim',base+s,snaps[b%7],.43,.23,late=.017)
                    self.put('rim',base+s,snaps[(b+2)%7],.32,-.38,late=.008)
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
                if i%2 and not light:
                    self.put('shaker',base+i*2+1,hats[i%7],.34,.26,late=.005)
                if i%2:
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
        sections = [VERSE, VERSE, BRIDGE, VERSE]
        changes = [chord for section in sections for chord in section]
        for b, (root, chord) in enumerate(changes):
            base, bar, part = b*16, b%8, b//8
            light = part == 2 and bar < 4
            next_root = changes[(b+1)%self.bars][0]
            if light:
                groove = [(0,root,7.3,1),(8,root,2,.79),(11,root+12,2.2,.59),
                          (14,next_root-1 if bar%2 else root+12,1.5,.63)]
            else:
                # The first offbeat belongs to the bass. Octave pickups
                # run into the next chord rather than landing on the kick.
                groove = [(0,root,1.65,.71),(2,root,1.74,1),(6,root,1.8,.95),
                          (10,root+7 if bar%2 else root,1.64,.91),(14,root+12,1.66,.75)]
                if part in (1,3):
                    groove.insert(3,(8,root,.86,.62))
                if bar in (3,7):
                    groove[-1] = (14,next_root-1,1.8,.81)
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
            if part in (1,3):
                for s in (2,10,14):
                    for j,n in enumerate(chord[1:4]):
                        self.pluck(base+s,n+12 if j == 0 else n,.74,.29,.53)
            phrase = (LIFT if sections[part] is BRIDGE else THEME)[bar]
            if part == 1:
                # Drop out for a few bars, then answer on the high strings.
                phrase = [] if bar in (0,2) else [(2,chord[3]+12,4),(8,chord[2]+12,2.6),(11,chord[1]+12,3)]
            if bar == 0 and part != 2:
                self.arc(base,(0,2,6,9,12),1 if part != 1 else .8)
                phrase = []
            if bar == 1 and part != 2:
                phrase = [(2,74,4.5),(9,69,1.6),(12,71,3)]
            if b == 18:
                self.arc(base,(0,2,6,9,12),.62,-12)
                phrase = []
            if not light:
                # Bowed sixteenths open up in the final eight. A low,
                # rasping unison stays audible on small phone speakers.
                pattern = (2,5,6,10,13,14) if part in (1,3) else (2,6,10,14)
                for j, pos in enumerate(pattern):
                    t = timebase(.18 if pos%2==0 else .103)
                    f = hz(chord[(1,2,3,2)[j%4]])
                    wave = sum(sine(f*t*h)*np.exp(-t*(3+3*h))/h for h in range(1,8))
                    wave += .58*sine(.502*f*t)*np.exp(-14*t)
                    wave *= gate(t,.011,.077)
                    self.put('pulse',base+pos,wave,(.7 if pos%2 else 1)*(.58 if part==0 else 1),.4 if j%2 else -.33)
            for i, (s,n,dur) in enumerate(phrase):
                note = n-12 if light else n
                v = .79 if dur < 2 else 1
                self.pluck(base+s,note,dur,v,.075,True,-1.45 if i == 0 and bar%2 == 0 else 0)
                if part == 3 and dur >= 3:
                    self.pluck(base+s,note-12,dur,.55,.48)

    def mix(self):
        tracks = self.bus
        levels = {'kick':.092,'rim':.050,'shaker':.013,'bass':.073,
                  'keys':.043,'guitar':.027,'lead':.049,'haze':.018,
                  'arc':.024,'pulse':.034}
        for name, v in levels.items():
            tracks[name] = level(tracks[name], v)

        # Ease off before the bridge. Leave a little space for the
        # pickup back to bar one.
        for bar, length, floor in [(15, 1, .16), (16, 3.5, .58), (31, 1, .50)]:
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
        send = tracks['guitar']+.75*tracks['arc']+.85*tracks['lead']+.55*tracks['keys']+.36*tracks['rim']
        t = timebase(1.36)
        room = np.zeros_like(send)
        for ch in range(2):
            response = self.air(t,210,6300)*np.exp(-t/.287)*gate(t,.049,.24)
            response[t<.018] = 0
            src = np.r_[send[-len(t):,ch], send[:,ch]]
            room[:,ch] = signal.oaconvolve(src,response)[len(t):len(t)+self.n]
        echo = band(tracks['lead']+.41*tracks['guitar'],290,3300)
        space = level(room, .020)
        for lag, v in [(.75,.22),(1.5,.113),(2.25,.057)]:
            space += v*np.roll(echo[:,::-1],round(lag*self.beat*RATE),axis=0)
        # Light sidechain keyed by actual kicks, including syncopations.
        detector = np.abs(tracks['kick'][:,0])
        alpha = np.exp(-1/(.032*RATE))
        detector = signal.lfilter([1-alpha],[1,-alpha],detector)
        dip = np.clip(detector*1.62,0,.39)[:,None]
        backing = tracks['keys']+tracks['guitar']+tracks['bass']+tracks['haze']+tracks['pulse']
        mix = tracks['arc']+backing*(1-dip)+tracks['kick']+tracks['rim']+tracks['shaker']+tracks['lead']+space
        # Strip subsonics, leave space for the board edge, retain kick attack.
        x = np.concatenate([mix[-RATE:],mix])
        x = signal.sosfilt(signal.butter(2,32,fs=RATE,btype='highpass',output='sos'),x,axis=0)
        x -= .29*band(x,2600,5600)
        x = level(np.tanh(level(x[RATE:],.275)), .162)
        return x


class Lobby(Score):
    # Six eighth notes per bar. A thumbed bass on one and a muted
    # guitar tap on four give this its own lilting, two-beat pulse.
    name, bpm, beats, divisions, swing, seed = 'summit', LOBBY_BPM, 2, 3, 0, 2553
    instruments = ('strings','felt','chimes','brush','thumb','arc')

    def kit(self):
        t = timebase(.42)
        tap = sine(116*t+1.53*(1-np.exp(-34*t)))+.28*sine(204*t)
        tap = tap*np.exp(-t/.069)*gate(t,.002,.07)
        knock = (.61*sine(396*t)+.32*sine(661*t)+.25*self.air(t,900,4200))
        knock *= np.exp(-t/.031)*gate(t,.001,.07)
        for b in range(self.bars):
            sparse = b < 4 or 16 <= b < 20 or b == 31
            self.put('brush',6*b,tap,.53 if sparse else .92)
            self.put('brush',6*b+3,knock,.36 if sparse else .82,-.19,late=.013)
            if sparse:
                continue
            for s in (2,3,5):
                swish = self.air(t,3600,10200)*np.exp(-((t-.072)/.043)**2)*gate(t,.065,.07)
                self.put('brush',6*b+s,swish,.067 if s == 3 else .031,.47,late=-.071)
            if b%4 == 3:
                self.put('brush',6*b+5,knock,.33,.25,late=.006)

    def string(self, at, n, v, pan, bass=False):
        # Softer nylon-string attack, alternating thumb and fingers.
        t = timebase(self.beat*(1.76 if bass else 1.42))
        p = hz(n)*(t+.00017*(1-np.exp(-60*t)))
        x = np.zeros_like(t)
        for i, a in enumerate((1,.48,.29,.128,-.054,-.097,-.036),1):
            phase = p*i*(1+.00004*i*i)
            x += a*(sine(phase)+.24*sine(phase*.997+.1))*np.exp(-t*(1+.8*i))
        x += .036*self.air(t,500,4500)*np.exp(-t/.014)
        self.put('thumb' if bass else 'strings',at,x*gate(t,.004,.18),v,pan,late=self.rng.uniform(.002,.015))

    def felt(self, at, n, steps, pan, v):
        t = timebase(steps*self.beat/3+.47)
        p = hz(n)*t
        # Detuned unisons and a soft hammer transient on the felt piano.
        x = np.zeros_like(t)
        for h, amp in enumerate((1,.54,.256,.135,.051,.038),1):
            phase = p*h*np.sqrt(1+h*h*.00018)
            x += amp*(sine(phase)+.64*sine(phase*1.0019)+.42*sine(phase*.9987))*np.exp(-.42*(h-1)*t)
        x = x*np.exp(-t*1.5)+.056*self.air(t,220,2400)*np.exp(-t/.031)
        self.put('felt',at,x*gate(t,.009,.38),v,pan,late=.019)

    def arrange(self):
        # Fmaj9 – C/E – Dm9 – G6, with an Am turn and a separate middle eight.
        chords = [(41, (48,57,60,64,67)), (40, (48,55,60,64,67)),
                  (38, (45,53,57,60,64)), (43, (50,55,59,62,64)),
                  (45, (52,55,60,64,69)), (40, (47,55,59,62,67)),
                  (41, (48,53,57,60,64)), (43, (50,55,57,59,62))]
        melody = [
            [(1,69,1.6),(3,72,2.5)], [(0,67,4.4)],
            [(0,65,2.3),(3,64,1),(4,62,1.5)], [(1,64,2),(3,67,1.7)],
            [(0,69,3.5),(4,72,1.5)], [(0,71,1.7),(2,67,3.2)],
            [(1,64,2),(3,65,2.4)], [(0,62,3.1)],
        ]
        answer = [
            [(0,72,3),(4,76,1.6)], [(0,74,2.3),(3,71,2.5)],
            [(0,69,4),(5,67,.8)], [(0,65,2.6),(3,69,2.1)],
            [(0,72,2.5),(3,67,2.6)], [(1,64,2),(3,67,2)],
            [(0,65,2.2),(3,64,1.7),(5,62,1)], [(0,59,3.1),(4,62,1.2)],
        ]
        for b in range(self.bars):
            i, start = b%8, b*6
            bridge = 16 <= b < 24
            root, chord = chords[[4,5,0,2,1,5,6,7][i] if bridge else i]
            root, chord = root+2, tuple(n+2 for n in chord)
            if i == 0 and not bridge:
                self.arc(start,(0,1,3,5,7),.83 if b==8 else 1)
            self.string(start,root,1,0,True)
            if b%2 or b>=8:
                self.string(start+3,chord[0],.65,0,True)
            pattern = (0,1,3,2,4,3) if b%2 == 0 else (0,2,3,1,3,2)
            for s, j in enumerate(pattern):
                if (bridge and s in (2,4)) or (b%8 == 7 and s>3):
                    continue
                self.string(start+s,chord[j],[.65,.75,.57,.93,.71,.51][s],-.45 if s%2 else .32)
            line = answer[i] if bridge else melody[i] if i>=2 else []
            for s, n, d in line:
                n += 2
                self.felt(start+s,n,d,.1,1 if d>=2 else .76)
                if 8 <= b < 16 or b >= 24:
                    self.felt(start+s,n-12,d,-.28,.30)
            if (8 <= b < 16 or b >= 24) and i in (1,3,5,7):
                t = timebase(1.36)
                p = hz(chord[-1]+12)*t
                tone = (sine(p)+.16*sine(2.73*p)*np.exp(-t*5))*np.exp(-t*3.3)
                self.put('chimes',start+4,tone*gate(t,.014,.22),.68,.47 if i<4 else -.47)

    def mix(self):
        stems = self.bus
        for name, target in dict(strings=.066,felt=.064,thumb=.071,brush=.044,chimes=.009,arc=.037).items():
            stems[name] = level(stems[name],target)
        dry = stems['strings']+stems['felt']+stems['chimes']+stems['arc']
        # Soft early reflections followed by a wide, dark tail.
        t = timebase(1.93)
        room = np.zeros_like(dry)
        for ch in range(2):
            ir = self.air(t,190,4600)*np.exp(-t/.38)*gate(t,.099,.31)
            ir[t<.025] = 0
            src = np.r_[dry[-len(t):,ch],dry[:,ch]]
            room[:,ch] = signal.oaconvolve(src,ir)[len(t):len(t)+self.n]
        x = dry + level(room,.036) + stems['brush'] + stems['thumb']
        for delay, v in [(.028,.11),(.047,.08),(self.beat*2/3,.115)]:
            x += v*np.roll(dry[:,::-1],round(RATE*delay),axis=0)
        return level(np.tanh(level(x,.244)),.142)


def render(folder):
    Lobby().render(folder)
    Ride().render(folder)


if __name__ == '__main__':
    root = Path(__file__).resolve().parents[1]
    render(root/'minigame/art' if (root/'minigame').is_dir() else root/'assets/music')
