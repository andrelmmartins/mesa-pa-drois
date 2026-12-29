# Falas de abertura dos casos médios. uso: python3 som3.py pasta-das-falas ../casos
import sys
sys.argv = sys.argv[:1] + sys.argv[1:3]
exec(open(__file__.replace('som3.py', 'som.py')).read().split('# ligação de emergência')[0])
def radio(x):
    y=comprime(banda(x,420,2600),4.5); y=norma(y+chiado(len(y),400,2600)*.07); return np.concatenate([tom(1400,.08)*.3,np.zeros(int(.12*R)),y,np.zeros(int(.1*R)),tom(1100,.12)*.25])
t=lambda n: np.arange(n)/R
x=pad(le('arraia-chamada'),.5,.5); tt=t(len(x)); forro=banda(np.sin(2*np.pi*98*tt)*(np.sin(2*np.pi*2.4*tt)>.3)+.4*rg.normal(size=len(x)),60,1200,2)
salva('arraia-chamada',estatica(telefone(x+norma(forro,.14),.05),4,.1))
x=pad(le('balsa-radio'),.3,.3); tt=t(len(x)); motor=banda(np.sin(2*np.pi*48*tt)+.5*rg.normal(size=len(x)),35,300,2)
salva('balsa-radio',estatica(radio(x+norma(motor,.12)),6,.18))
x=pad(le('circo-chamada'),.5,.5); tt=t(len(x)); povo=banda(rg.normal(size=len(x)),200,2500,2)*(1+.5*np.sin(2*np.pi*.7*tt))
salva('circo-chamada',estatica(telefone(x+norma(povo,.12),.05),4,.1))
