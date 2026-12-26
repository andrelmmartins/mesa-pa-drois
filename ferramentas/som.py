# Trata as falas das provas: telefone, WhatsApp, caixa postal, gravação ruim.
# uso: python3 som.py pasta-das-falas ../casos
import sys,subprocess,numpy as np
from scipy.signal import butter,sosfilt
E,S=sys.argv[1:3]; R=24000; rg=np.random.default_rng(7)
le=lambda n:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{E}/{n}.mp3','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def banda(x,a,b,o=4): return sosfilt(butter(o,[a,b],'band',fs=R,output='sos'),x)
def norma(x,p=.85): return x/max(1e-6,np.abs(x).max())*p
def comprime(x,g=3): return np.tanh(norma(x,1)*g)/np.tanh(g)
def chiado(n,a,b): return norma(banda(rg.normal(size=n),a,b,2),1)
def poe(x,y,t,v):
    i=int(t*R); f=min(len(x),i+len(y)); x[i:f]+=y[:f-i]*v; return x
def pad(x,a,b): return np.concatenate([np.zeros(int(a*R)),x,np.zeros(int(b*R))])
def tom(f,d): t=np.arange(int(d*R))/R; return np.sin(2*np.pi*f*t)*np.minimum(1,np.minimum(t,d-t)*200)
def gota():
    t=np.arange(int(.35*R))/R; return np.sin(2*np.pi*(1500+900*t*8*np.exp(-t*20))*t)*np.exp(-t*26)+.35*np.sin(2*np.pi*3120*t)*np.exp(-t*14)
def apito(d=2.2):
    t=np.arange(int(d*R))/R; e=np.minimum(1,np.minimum(t*4,(d-t)*1.6)); return norma(sum(np.sin(2*np.pi*f*t*(1-.01*np.exp(-t*5))) for f in(311,370,466,622))*e+chiado(len(t),800,3000)*e*.5,1)
def eco(x,t,g,n=4):
    y=np.concatenate([x,np.zeros(int(t*n*R))]); [poe(y,x,t*k,g**k) for k in range(1,n)]; return y
def estatica(x,q,v):
    for _ in range(q): poe(x,chiado(int(rg.uniform(.05,.28)*R),500,3000),rg.uniform(0,len(x)/R-.4),v*rg.uniform(.5,1))
    return x
def telefone(x,ruido=.035): x=comprime(banda(x,320,3200),2.5); return norma(x+chiado(len(x),300,3200)*ruido)
def zap(x): x=comprime(banda(x,130,7600,3),1.4); return norma(x+chiado(len(x),200,5000)*.008)
def salva(n,x): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a','56k',f'{S}/{n}.mp3'],input=norma(x).astype(np.float32).tobytes(),check=True); print(n,round(len(x)/R,1))
# ligação de emergência: abafada, com a festa ao fundo
x=pad(le('brinde-emergencia'),.5,.5); t=np.arange(len(x))/R; festa=banda(np.sin(2*np.pi*62*t)*(np.sin(2*np.pi*2.1*t)>.5)+.3*rg.normal(size=len(x)),50,900,2)
salva('brinde-emergencia',estatica(telefone(x+norma(festa,.12),.06),5,.12))
salva('brinde-caio',zap(pad(le('brinde-caio'),.2,.3)))
salva('brinde-contador',np.concatenate([tom(950,.45)*.4,np.zeros(int(.4*R)),telefone(le('brinde-contador')),np.zeros(int(.3*R)),tom(950,.25)*.4]))
salva('sanfona-bellini',telefone(pad(le('sanfona-bellini'),.3,.4),.03))
# gravação na rua
x=pad(le('sanfona-pamonha'),.2,.4); rua=banda(rg.normal(size=len(x)),80,500,2); salva('sanfona-pamonha',zap(norma(x)+norma(rua,.06)))
x=pad(le('sanfona-vigia'),.2,1.2); salva('sanfona-vigia',zap(x)*np.concatenate([np.ones(int(len(x)*.8)),np.linspace(1,.5,len(x)-int(len(x)*.8))]))
salva('nina-assessor',zap(pad(le('nina-assessor'),.2,.3)))
# voz modificada, cano pingando, trem longe, muito chiado
v=le('nina-armadilha'); v=np.interp(np.arange(0,len(v),.8),np.arange(len(v)),v); v=eco(pad(v,1.2,1.6),.11,.4)
v=comprime(banda(v,260,2600),4); v=v+chiado(len(v),300,4200)*.2
for g in np.arange(.35,len(v)/R-.4,1.07): poe(v,gota(),g,.5)
poe(v,banda(apito(),250,1800),len(v)/R-3.1,.3); salva('nina-voz',estatica(v,14,.45))
x=pad(le('nina-guarda'),.2,.4); n=len(x); noite=chiado(n,3800,5200)*(.5+.5*np.sin(2*np.pi*9*np.arange(n)/R)); salva('nina-guarda',norma(zap(x))+noite*.03)
salva('nina-podcast',pad(le('nina-podcast'),.2,.4))
