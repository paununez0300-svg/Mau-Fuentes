import numpy as np, wave, sys
sr=48000
def save(name,x):
    x=x/np.max(np.abs(x))*0.95
    x=np.stack([x,x],1)
    with wave.open(name,'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x*32767).astype(np.int16).tobytes())
rng=np.random.default_rng(7)
def bp(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); X[(f<lo)|(f>hi)]=0; return np.fft.irfft(X,len(x))
# click: crisp UI click (tick transient + short bright body)
n=int(0.045*sr); t=np.arange(n)/sr
tick=bp(rng.standard_normal(n),2500,14000)*np.exp(-t/0.0025)
body=np.sin(2*np.pi*1800*t)*np.exp(-t/0.006)*0.5 + np.sin(2*np.pi*3400*t)*np.exp(-t/0.004)*0.35
low=np.sin(2*np.pi*240*t)*np.exp(-t/0.008)*0.4
c=tick*1.0+body+low; c[:24]*=np.linspace(0,1,24)
save('click.wav',c)
# whoosh: airy swept band noise, fast in, swell, quick tail
d=0.42; n=int(d*sr); t=np.arange(n)/sr
noise=rng.standard_normal(n)
env=np.interp(t,[0,0.05,0.22,0.42],[0,0.35,1,0])**1.5
# sweep via short-time filtering
out=np.zeros(n); hop=512; win=np.hanning(2048)
for s in range(0,n-2048,hop):
    seg=noise[s:s+2048]*win; ff=np.interp(s/n,[0,0.55,1],[500,4500,1800])
    X=np.fft.rfft(seg); f=np.fft.rfftfreq(2048,1/sr); X*=np.exp(-0.5*((np.log(f+1)-np.log(ff))/0.6)**2); out[s:s+2048]+=np.fft.irfft(X)
out=out*env
sub=np.sin(2*np.pi*np.cumsum(np.interp(t,[0,d],[90,55]))/sr)*np.interp(t,[0,0.2,0.3,d],[0,0.25,0.3,0])
save('whoosh2.wav',out/np.max(np.abs(out))+sub)
