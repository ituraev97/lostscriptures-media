import json,re,subprocess
from pocketsphinx import Decoder
subprocess.run('ffmpeg -y -v error -i vo48.wav -ar 16000 -ac 1 -f s16le vo.raw',shell=True,check=True)
segs=json.load(open('/tmp/w4/segs.json'))
NUM={'twenty-one':'twenty one','fifty-three':'fifty three'}
def norm(t):
    t=t.lower()
    for k,v in NUM.items(): t=t.replace(k,v)
    t=t.replace("jesus's","jesus's").replace("don't","don't")
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
open('text.txt','w').write(' '.join(words))
d=Decoder(samprate=16000,bestpath=False)
ADD={"anthrakia":"AE N TH R AA K IY AH","agapao":"AA G AA P AA OW","phileo":"F IH L EH OW","tertullian":"T ER T AH L Y AH N","eusebius":"Y UW S IY B IY AH S","origen":"AO R AH JH EH N","jonas":"JH OW N AH S","lovest":"L AH V AH S T","knowest":"N OW AH S T","girdedst":"G ER D AH D S T","wouldest":"W UH D AH S T","whither":"W IH DH ER","wast":"W AA S T","shalt":"SH AE L T","gird":"G ER D","yea":"Y EY","priest's":"P R IY S T S","tiberias":"T AY B IH R IY AH S","gennesaret":"G EH N EH S ER EH T","lambs":"L AE M Z","charcoal":"CH AA R K OW L","spake":"S P EY K","signifying":"S IH G N AH F AY IH NG","glorify":"G L AO R AH F AY","scorpiace":"S K AO R P IY AA CH EY","machaerus":"M AH K IH R AH S","qumran":"K UW M R AA N","elijah":"IH L AY JH AH","herod's":"HH EH R AH D Z","herod":"HH EH R AH D","josephus":"JH OW S IY F AH S","whosoever":"HH UW S OW EH V ER","baptized":"B AE P T AY Z D","lepers":"L EH P ER Z","isaiah":"AY Z EY AH","thou":"DH AW","ye":"Y IY","art":"AA R T","john's":"JH AA N Z","messiah":"M AH S AY AH","cleansed":"K L EH N Z D","beheaded":"B IH HH EH D IH D","disqualify":"D IH S K W AA L AH F AY","dungeon":"D AH N JH AH N","capernaum":"K AH P ER N IY AH M","passover":"P AE S OW V ER","manna":"M AE N AH","galilee":"G AE L AH L IY","gnaw":"N AO","thou":"DH AW","hast":"HH AE S T","ye":"Y IY","judas":"JH UW D AH S","john's":"JH AA N Z","lord's":"L AO R D Z","boy's":"B OY Z","ears":"IH R Z","hear":"HH IH R","trogo":"T R OW G OW","josephus":"JH OW S IY F AH S","berachiah":"B EH R AH K AY AH","jehoiada":"JH IH HH OY AH D AH","baruch":"B AH R UW K","gehenna":"G IH HH EH N AH","mishnah":"M IH SH N AH","gnat":"N AE T","thy":"DH AY","gathereth":"G AE DH ER AH TH","cometh":"K AH M AH TH","moses'":"M OW Z AH Z","ye":"Y IY","chronicles":"K R AA N AH K AH L Z","tassels":"T AE S AH L Z","zechariah":"Z EH K ER AY AH","isaiah":"AY Z EY AH","jeremiah":"JH EH R AH M AY AH","cumin":"K AH M IH N","rabbi":"R AE B AY","prophet's":"P R AA F AH T S"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
for w,p in ADD.items():
    if w in words and d.lookup_word(w) is None: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
