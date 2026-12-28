from PIL import Image, ImageDraw
SCH=(.04,.03,.97,.77)
C={}
for n in ('s508','s512','s516','s518','s520','s522'): C[n]=SCH
for n in ('g390','g394','g398','g402','g406','g410'): C[n]=(.095,.07,.90,.865)
C['b574']=(.17,.19,.80,.72);C['b564']=(.16,.215,.80,.72)
C['t208']=(.31,.105,.705,.285)
C['j146']=(.13,.085,.87,.555);C['j148']=(.12,.05,.88,.78);C['k30']=(.05,.095,.97,.44)
C['r252']=(.14,.19,.80,.56);C['r258']=(.14,.19,.80,.58);C['r282']=(.14,.19,.84,.56)
out=[]
for n,b in C.items():
    im=Image.open(f'raw2/{n}.jpg').convert('RGB'); W,H=im.size
    c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H))); c.save(f'raw2/cr_{n}.jpg',quality=94); out.append((n,c))
tw,th,cols=640,520,4
S=Image.new('RGB',(cols*tw,((len(out)+cols-1)//cols)*th),(20,20,20)); d=ImageDraw.Draw(S)
for k,(n,c) in enumerate(out):
    c=c.copy(); c.thumbnail((tw-6,th-6)); S.paste(c,((k%cols)*tw+3,(k//cols)*th+3)); d.text(((k%cols)*tw+8,(k//cols)*th+8),n,fill=(255,0,0))
S.save('sheets/crops4.jpg',quality=82)
