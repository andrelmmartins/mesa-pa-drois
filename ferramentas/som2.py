# Trata as falas dos casos longos. uso: python3 som2.py entrada ../casos
import sys,subprocess,numpy as np
from scipy.signal import butter,sosfilt
E,S=sys.argv[1:3]; R=24000; rg=np.random.default_rng(13)
le=lambda n:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{E}/{n}.mp3','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def banda(x,a,b,o=4): return sosfilt(butter(o,[a,b],'band',fs=R,output='sos'),x)
def norma(x,p=.85): return x/max(1e-6,np.abs(x).max())*p
def comprime(x,g=3): return np.tanh(norma(x,1)*g)/np.tanh(g)
def chiado(n,a,b): return norma(banda(rg.normal(size=n),a,b,2),1)
def poe(x,y,t,v):
    i=int(t*R); f=min(len(x),i+len(y)); x[i:f]+=y[:f-i]*v; return x
def pad(x,a,b): return np.concatenate([np.zeros(int(a*R)),x,np.zeros(int(b*R))])
def tom(f,d): t=np.arange(int(d*R))/R; return np.sin(2*np.pi*f*t)*np.minimum(1,np.minimum(t,d-t)*200)
def estatica(x,q,v):
    for _ in range(q): poe(x,chiado(int(rg.uniform(.05,.28)*R),500,3000),rg.uniform(0,max(.5,len(x)/R-.4)),v*rg.uniform(.5,1))
    return x
def telefone(x,ruido=.035): x=comprime(banda(x,320,3200),2.5); return norma(x+chiado(len(x),300,3200)*ruido)
def zap(x): x=comprime(banda(x,130,7600,3),1.4); return norma(x+chiado(len(x),200,5000)*.008)
def radio(x):  # rádio de viatura: faixa estreita, compressão forte e bip no fim
    y=comprime(banda(x,420,2600),4.5); y=norma(y+chiado(len(y),400,2600)*.07); return np.concatenate([tom(1400,.08)*.3,np.zeros(int(.12*R)),y,np.zeros(int(.1*R)),tom(1100,.12)*.25])
def sala(x,g=.16,t=.09):  # eco curto de ambiente fechado
    y=np.concatenate([x,np.zeros(int(t*5*R))]); [poe(y,x,t*k,g**k) for k in range(1,4)]; return y
def salva(n,x): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a','56k',f'{S}/{n}.mp3'],input=norma(x).astype(np.float32).tobytes(),check=True); print(n,round(len(x)/R,1))
# --- A Última Corrida
salva('corrida-viatura',estatica(radio(le('corrida-viatura')),8,.16))
salva('corrida-ultimato',zap(pad(le('corrida-ultimato'),.2,.3)))
x=pad(le('corrida-agiota'),.2,.4); salva('corrida-agiota',zap(x))
# gravação do aplicativo: dentro do carro, cortada no fim
x=le('corrida-gravacao'); x=x[:int(len(x)*.93)]; t=np.arange(len(x))/R; motor=banda(np.sin(2*np.pi*55*t)+.4*rg.normal(size=len(x)),40,400,2)
salva('corrida-gravacao',estatica(norma(comprime(banda(norma(x)+norma(motor,.10),260,3400),3.4)),9,.3))
salva('corrida-final',radio(le('corrida-final')))
# --- O Apagão
x=pad(le('apagao-vizinha'),.3,.4); salva('apagao-vizinha',estatica(telefone(x,.05),4,.1))
salva('apagao-otto',zap(pad(le('apagao-otto'),.2,.3)))
# interfone de elevador: metálico, com eco de caixa
x=sala(pad(le('apagao-elevador'),.2,.5),.3,.045); salva('apagao-elevador',estatica(norma(comprime(banda(x,500,2800),4)),7,.2))
x=pad(le('apagao-memoria'),.3,.6); salva('apagao-memoria',norma(comprime(banda(x,180,6000,3),1.5))+chiado(len(x),300,5000)*.012)
salva('apagao-final',radio(le('apagao-final')))
# --- A Botija
x=pad(le('botija-vaqueiro'),.2,.4); n=len(x); vento=banda(rg.normal(size=n),80,900,2)*(.5+.5*np.sin(2*np.pi*.3*np.arange(n)/R))
salva('botija-vaqueiro',norma(zap(x))+norma(vento,.05))
salva('botija-carlo',zap(pad(le('botija-carlo'),.2,.4)))
x=pad(le('botija-tiao'),.2,.3); salva('botija-tiao',zap(x))
# diário de campo: ao ar livre, vento e cabras
x=pad(le('botija-diario'),.3,.6); n=len(x); vento=banda(rg.normal(size=n),60,1200,2)*(.6+.4*np.sin(2*np.pi*.22*np.arange(n)/R))
y=norma(comprime(banda(x,200,7000,3),1.3))+norma(vento,.075)
for k in (1.1,4.6): # balido distante
    d=int(.5*R); tt=np.arange(d)/R; b=np.sin(2*np.pi*(430+40*np.sin(2*np.pi*11*tt))*tt)*np.exp(-tt*3)*np.minimum(1,tt*18)
    poe(y,banda(b,300,1800),k,.035)
salva('botija-diario',y)
salva('botija-final',radio(le('botija-final')))
# --- Maresia
x=le('maresia-saleiro'); x=x[:int(len(x)*.97)]; salva('maresia-saleiro',estatica(telefone(pad(x,.2,.3),.045),5,.12))
salva('maresia-dante',zap(pad(le('maresia-dante'),.2,.3)))
# gravador da cozinha, ao vivo, com geladeira ao fundo
x=pad(le('maresia-memoria'),.4,.8); n=len(x); zum=banda(np.sin(2*np.pi*120*np.arange(n)/R)+.5*rg.normal(size=n),90,700,2)
salva('maresia-memoria',norma(sala(norma(comprime(banda(x,170,6500,3),1.6))+norma(zum,.045),.12,.07)))
salva('maresia-final',radio(le('maresia-final')))
