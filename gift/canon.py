import numpy as np,subprocess,glob,re,os,sys
P='/tmp/claude-0/s/320620167372/scratchpad/pn/';SR=44100;N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def mid(s):
    m=re.match(r'([A-G])(#?)(-?\d)',s);return N[m[1]]+(m[2]=='#')+12*(int(m[3])+1)
S={}
for v in(6,8):
    for f in glob.glob(P+f'audio-samples-piano-velocity{v}-1.0.5/package/audio/*.ogg'):
        n=mid(os.path.basename(f))
        if 33<=n<=93:
            a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-t','9','-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).reshape(-1,2)
            i=np.argmax(np.abs(a).max(1)>.004);S[v,n]=a[max(0,i-60):]
KEYS=sorted({k for _,k in S})
rng=np.random.default_rng(27);Q=60/70 # четверть
CH=[(38,[57,62,66]),(33,[57,61,64]),(35,[54,59,62]),(30+12-0,[54,57,61]),(31+0,[55,59,62]),(38,[54,57,62]),(31,[55,59,62]),(33,[57,61,64])]
CH[3]=(42,[54,57,61])
ev=[]
def note(t,n,d,v,h=0):ev.append((t+rng.normal(0,.007),n,d,v*(1+rng.normal(0,.05))))
def left(c,style):
    for i,(b,tr) in enumerate(CH):
        t=(c*16+i*2)*Q
        if style==0:
            note(t,b,2.1*Q,.55);[note(t+(k+1)*.5*Q,x,1.6*Q,.3) for k,x in enumerate(tr)]
        else:
            note(t,b,2.1*Q,.6);note(t,b+12,2*Q,.3)
            for k,x in enumerate([tr[0],tr[1],tr[2]]):note(t+(k+1)*.5*Q,x,1.5*Q,.33)
def line(c,seq,v,oct=0):
    t=c*16.
    for tok in seq.split():
        n,d=tok.split(':');d=float(d)
        if n!='-':
            beat=(t%4);acc=1.08 if beat==0 else 1.0
            for x in n.split('+'):note(t*Q,mid(x)+oct,max(d,.9)*Q*1.02,v*acc*(1 if x==n.split('+')[0] else .62))
        t+=d
    assert abs(t-(c+1)*16)<1e-6,(c,t)
V1='F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2'
V2='F#5+D5:2 E5+C#5:2 D5+B4:2 C#5+A4:2 B4+G4:2 A4+F#4:2 B4+G4:2 C#5+E4:2'
V3='D5:1 F#5:1 A5:1 G5:1 F#5:1 D5:1 F#5:1 E5:1 D5:1 B4:1 D5:1 A5:1 G5:1 B5:1 A5:1 G5:1'
q='.25'
def sh(bars):return ' '.join(bars)
V4=sh(['A5:.5 F#5:.25 G5:.25 A5:.5 F#5:.25 G5:.25','A5:.25 A4:.25 B4:.25 C#5:.25 D5:.25 E5:.25 F#5:.25 G5:.25',
 'F#5:.5 D5:.25 E5:.25 F#5:.5 F#4:.25 G4:.25','A4:.25 B4:.25 A4:.25 G4:.25 A4:.25 F#4:.25 G4:.25 A4:.25',
 'G4:.5 B4:.25 A4:.25 G4:.5 F#4:.25 E4:.25','F#4:.25 E4:.25 D4:.25 E4:.25 F#4:.25 G4:.25 A4:.25 B4:.25',
 'G4:.5 B4:.25 A4:.25 B4:.5 C#5:.25 D5:.25','A4:.25 B4:.25 C#5:.25 D5:.25 E5:.25 F#5:.25 G5:.25 A5:.25'])
left(0,0);left(1,0);line(1,V1,.62);left(2,1);line(2,V2,.6);left(3,1);line(3,V3,.6);left(4,1);line(4,V4,.55);left(5,1);line(5,V2,.62,0);left(6,0);line(6,V1,.45,12)
T=7*16*Q;L=int(T*SR);out=np.zeros((L+SR*9,2),np.float32)
for t,n,d,v in ev:
    k=min(KEYS,key=lambda z:abs(z-n));s=S[8 if v>.5 else 6,k];r=2**((n-k)/12)
    m=min(int((d+2.2)*SR),int(len(s)/r)-2);x=np.arange(m)*r;i=x.astype(int);f=(x-i)[:,None];a=s[i]*(1-f)+s[i+1]*f
    e=np.ones(m,np.float32);h=int(d*SR);e[h:]=np.exp(-np.arange(max(0,m-h))/SR/.55);e[-400:]*=np.linspace(1,0,400)
    p=max(0,int(t*SR));out[p:p+m]+=a*e[:,None]*v
# мягкий зал
rv=int(2.3*SR);ir=rng.normal(0,1,(rv,2))*np.exp(-np.arange(rv)/SR/.5)[:,None];ir[:int(.018*SR)]=0
F=np.fft.rfftfreq(rv,1/SR);ir=np.fft.irfft(np.fft.rfft(ir,axis=0)*(1/(1+(F/2600)**2))[:,None]*(F>180)[:,None],rv,axis=0);ir/=np.sqrt((ir**2).sum(0))
M=len(out)+rv;Z=1<<int(np.ceil(np.log2(M)));wet=np.fft.irfft(np.fft.rfft(out,Z,axis=0)*np.fft.rfft(ir,Z,axis=0),Z,axis=0)[:M]
mix=np.zeros((M,2));mix[:len(out)]+=out;mix+=wet*.28
# хвост переносим в начало: круг без щелчка
loop=mix[:L].copy();tail=mix[L:2*L];loop[:len(tail)]+=tail;loop*=.8/np.abs(loop).max()
(loop*32767).astype('<i2').tofile('/tmp/claude-0/s/320620167372/scratchpad/canon.raw');print('сек',T,'rms дБ',20*np.log10(np.sqrt((loop**2).mean())),'ноты',len(ev))
# проверка: какие ноты громче всего в каждой половине такта
for c in(1,3):
    for i in range(8):
        a=loop[int((c*16+i*2)*Q*SR):int((c*16+i*2+1.9)*Q*SR)].mean(1);f=np.abs(np.fft.rfft(a*np.hanning(len(a)),1<<18));fr=np.fft.rfftfreq(1<<18,1/SR)
        g={n:f[(fr>440*2**((n-69-.3)/12))&(fr<440*2**((n-69+.3)/12))].max() for n in range(38,86)};top=sorted(g,key=g.get)[-6:]
        print(c,i,' '.join('C C# D D# E F F# G G# A A# B'.split()[n%12]+str(n//12-1) for n in sorted(top)))
