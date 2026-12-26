# Texturas geradas: papel amassado, digital com cicatriz, grão de filme. uso: python3 texturas.py pasta
import sys,numpy as np,cv2
D=sys.argv[1]; r=np.random.default_rng(3)
def amassado(n,w=960,h=960,q=150,forca=1.):
    # facetas: pontos com alturas ao acaso, cada triângulo recebe a sua luz, e as dobras ganham um fio claro
    from scipy.spatial import Delaunay
    base=np.zeros((h,w),np.float32)
    for m,peso in((q//4,1.),(q,.75),(q*3,.4)):
        p=np.c_[r.uniform(-120,w+120,m),r.uniform(-120,h+120,m)]; p=np.r_[p,[[-300,-300],[w+300,-300],[-300,h+300],[w+300,h+300]]]; z=r.normal(size=len(p))*np.sqrt(w*h/m)*.42
        f=np.zeros((h,w),np.float32); T=Delaunay(p)
        for t in T.simplices:
            a,b,c=[np.r_[p[k],z[k]] for k in t]; k=np.cross(b-a,c-a); k=k/np.linalg.norm(k)*np.sign(k[2]); cv2.fillConvexPoly(f,p[t].round().astype(np.int32),float(-k[0]*.62-k[1]*.55))
        fio=np.zeros((h,w),np.float32)
        for t in T.simplices: cv2.polylines(fio,[p[t].round().astype(np.int32)],True,1.,1,cv2.LINE_AA)
        base+=peso*(cv2.GaussianBlur(f,(0,0),2.2)+cv2.GaussianBlur(fio,(0,0),.8)*.07*np.sign(f+.02))
    v=np.clip(214+base*105*forca+r.normal(size=(h,w))*2.5,30,255).astype(np.uint8); cv2.imwrite(f'{D}/{n}.png',v)
amassado('amassado1'); amassado('amassado2',q=200,forca=1.12); amassado('papel',q=16,forca=.14)
def digital(n,cicatriz,w=420,h=540):
    y,x=np.mgrid[0:h,0:w].astype(np.float32); cx,cy=w*.5,h*.46; u,v=(x-cx)/w,(y-cy)/h
    ruido=cv2.GaussianBlur(r.normal(size=(h,w)).astype(np.float32),(0,0),30)*62
    # presilha: anéis alongados que viram arcos embaixo
    raio=np.sqrt((u*1.25+.35*np.maximum(v,0)**2)**2+(v*.86)**2*np.where(v<0,1,.45)); fase=raio*w/8.2*2*np.pi*1.02+ruido*1.5
    s=np.sin(fase)+r.normal(size=(h,w))*.35; m=(cv2.GaussianBlur(s.astype(np.float32),(0,0),1.1)>.05).astype(np.float32)
    falha=cv2.GaussianBlur(r.normal(size=(h,w)).astype(np.float32),(0,0),9); m*=(falha*9>-1.1); m*=np.clip((1-((u/.46)**2+(v/.5)**2))*6,0,1)
    if cicatriz: d=np.abs((x-cx)*.62-(y-cy)*.78+18*np.sin(y/60)); l=(x-cx)*.78+(y-cy)*.62; m*=np.where((np.abs(l)<150),np.clip((d-6)/4,0,1),1)
    m=cv2.GaussianBlur(m,(0,0),.7); o=np.zeros((h,w,4),np.uint8); o[...,3]=(m*235).astype(np.uint8); o[...,:3]=(40,28,30); cv2.imwrite(f'{D}/{n}.png',o)
digital('digital',True); digital('digital-lisa',False)
