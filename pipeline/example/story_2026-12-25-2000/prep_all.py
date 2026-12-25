import subprocess, json
from PIL import Image
P='/home/claude/lostscriptures-media/pipeline/visuals/pd.py'
J=[('t_jonathan','to137',(.08,.22,.94,.61),.12),('t_nob','to139',(.10,.115,.63,.485),.2),('t_adullam','to140',(.08,.2,.905,.555),.3),('t_doeg','to141',(.11,.185,.94,.565),.3),('t_ziph','to142',(.10,.32,.88,.70),.12),
('n_corn','tn42',(.235,.345,.76,.79),.15),('n_hand','tn158',(.225,.15,.80,.69),.1),('n_herod','tn161',(.075,.10,.925,.58),.1),('n_question','tn51',(.10,.097,.92,.51),.1),('n_woe','tn52',(.05,.11,.90,.50),.2),
('r_omar','r_omar_rot',(.11,.07,.935,.875),.35),('r_beth','r_beth_rot',(.057,.115,.905,.89),.35),('r_south','r_south_rot',(.08,.06,.92,.875),.35)]
out={}
for n,src,c,s in J:
    im=Image.open(f'raw/{src}.jpg').convert('RGB'); W,H=im.size
    im.crop((int(c[0]*W),int(c[1]*H),int(c[2]*W),int(c[3]*H))).save(f'raw/cr_{n}.jpg',quality=94)
    r=subprocess.run(['python3',P,'prep',f'raw/cr_{n}.jpg','proj/public','tx_'+n,'--sepia',str(s)],capture_output=True,text=True)
    out[n]=json.loads(r.stdout.strip().splitlines()[-1]); print(n,out[n]['w'],out[n]['h'])
json.dump(out,open('pics.json','w'))
