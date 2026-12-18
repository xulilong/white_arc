"""Render the White Arc interlude, steam whistle, and moving snow, without samples."""
from pathlib import Path
from subprocess import run
import numpy as np
from scipy import signal
from score import Lobby, RATE, VERSE, hz, timebase, band, sine, gate, level

class Afterglow(Lobby):
    # Half-time triplets leave space for the blade sounds. Stay in the
    # descent's key. Reverb and sustained notes wrap to the next phrase.
    name, bpm, beats, bars, seed = 'valley', 72, 4, 8, 3471

    def kit(self):
        pass

    def arrange(self):
        answer = [[(2,78),(7,76),(9,74)], [(1,69)], [(0,71),(6,73),(9,74)], [(3,69)],
                  [(0,71),(5,74),(9,78)], [(3,76),(8,73)], [(2,71),(8,69)], [(0,66),(6,64)]]
        for i, (bass, chord) in enumerate(VERSE):
            s = 12*i
            self.string(s,bass,1,-.04,True)
            for k,j in enumerate([1,3,2,4]):
                self.string(s+1+3*k,chord[j],.72 if k<3 else .45,(-1)**k*.39)
            for at,n in answer[i]:
                self.felt(s+at,n,9,.1,.76)
                self.felt(s+at+.09,n-12,11,-.29,.34)
            t = timebase(5.28)
            for j,n in enumerate(chord[1:4]):
                p = hz(n)*t+.021*sine(.49*t+j)
                x = (sine(p)+.6*sine(p*.998)+.17*sine(2.002*p))*gate(t,1.52,2.28)
                self.put('chimes',s,x,1,(j-1)*.57)

    def mix(self):
        b = self.bus
        dry = level(b['felt'],.076)+level(b['strings'],.038)+level(b['thumb'],.056)+level(b['chimes'],.051)
        t = timebase(3.7)
        out = dry.copy()
        for i in range(2):
            ir = self.air(t,180,3700)*np.exp(-t/.88)*gate(t,.1,1)
            room = signal.oaconvolve(np.r_[dry[-len(t):,i],dry[:,i]],ir)
            out[:,i] += level(room[len(t):len(t)+self.n],.047)
        return level(np.tanh(level(out,.27)),.145)

def encode(dst,x,rate):
    run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(RATE),'-ac','2','-i','-',
         '-ar','32000','-codec:a','libmp3lame','-b:a',str(rate)+'k','-map_metadata','-1',str(dst)],
         check=True,input=np.clip(x,-.93,.93).astype('<f4').tobytes())

def soundmarks(folder):
    # Rotor wash is broadband, with a low blade pulse and a turbine above.
    # Every oscillator wraps on the same 4 s boundary as the noise crossfade.
    gen = np.random.default_rng(735)
    t = timebase(4)
    def wash(lo,hi):
        n = RATE//4
        w = band(gen.standard_normal(len(t)+n),lo,hi)
        r = np.linspace(0,np.pi/2,n)
        w[-n:] = w[-n:]*np.cos(r)+w[:n]*np.sin(r)
        return level(w[n:],1)
    phase = 14*t+.033*sine(1.25*t)+.023*sine(.5*t)
    slap = (.5+.5*sine(phase))**4
    motor = (.17*sine(116*t+.8*sine(phase))+.075*sine(452*t+.23*sine(phase)))
    engine = (.23+.77*slap)*wash(58,277)+.118*wash(320,1240)+motor+slap*sine(77*t)*.55
    encode(folder/'rotor.mp3',level(np.stack([engine,np.roll(engine,8)],axis=1),.135),48)
    # Cast bronze with gently detuned upper partials and a short return off the cliffs.
    t = timebase(3)
    bell = np.zeros_like(t)
    for i,(f,k) in enumerate([(294,1),(588,.82),(708,.36),(883,.3),(1183,.23),(1581,.13),(1784,.08)]):
        bell += k*(sine(t*f)+.49*sine(t*f*1.002))*np.exp(-t*(1.52+i*.31))
    bell += .12*gen.standard_normal(len(t))*np.exp(-t*78)
    bell *= gate(t,.004,.13)
    stereo = np.stack([bell+.17*np.roll(bell,12100),bell+.19*np.roll(bell,14100)],axis=1)
    encode(folder/'bronze.mp3',level(stereo,.078),56)

def render(folder):
    soundmarks(folder)
    score = Afterglow()
    score.arrange()
    encode(folder/'valley.mp3',score.mix(),80)
    rng = np.random.default_rng(1815)
    def noise(t,lo,hi):
        return level(band(rng.standard_normal(t.shape),lo,hi),1)
    t = timebase(5.6)
    # Steam chime with two breaths, valley slapback and a slight Doppler fall.
    voice = np.zeros_like(t)
    for start,length in [(0,1.12),(1.37,.63)]:
        q = np.maximum(0,t-start)
        breath = (1-np.exp(-q/.105))*np.exp(-np.maximum(0,q-length)/.18)
        for j,f in enumerate([293.2,371.8,440.6,584.0]):
            p = f*(q+.004*np.exp(-q/.14)-.0034*q*q)+.024*sine(q*4.6+j)
            voice += (sine(p)+.24*sine(p*2.006)+.07*sine(p*3))*breath/(1+j*.27)
        voice += noise(t,240,1830)*breath*.27
    out = np.stack([voice,voice],axis=1)
    for i in range(2):
        for d,vol in [(.21,.34),(.59,.25),(1.06,.19),(1.67,.09)]:
            out[:,i] += np.roll(voice,round((d+.047*i)*RATE))*vol
        ir = noise(t,170,1850)*gate(t,.26,1.4)*np.exp(-t/.67)
        out[:,i] += level(signal.oaconvolve(voice,ir)[:len(t)],.23)
    encode(folder/'whistle.mp3',level(out,.11)*gate(t,.07,.55)[:,None],64)
    t = timebase(6)
    bed = noise(t,49,155)*.9+noise(t,165,510)*.44+noise(t,560,1800)*.14
    bed *= .84+.16*sine(t/3)+.07*sine(t*7/6)
    # Wrap the loop with equal-power overlap to hide the seam.
    n = int(.5*RATE)
    a = np.linspace(0,np.pi/2,n)
    bed[-n:] = np.cos(a)*bed[-n:]+np.sin(a)*bed[:n]
    bed = bed[n:]
    encode(folder/'spindrift.mp3',level(np.stack([bed,np.roll(bed,57)],axis=1),.155),56)

if __name__ == '__main__':
    base = Path(__file__).resolve().parents[1]
    render(base/('minigame/art' if (base/'minigame').is_dir() else 'assets/music'))
