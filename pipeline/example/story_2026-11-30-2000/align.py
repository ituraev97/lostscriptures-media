import json,re,subprocess
from pocketsphinx import Decoder
subprocess.run('ffmpeg -y -v error -i vo48.wav -ar 16000 -ac 1 -f s16le vo.raw',shell=True,check=True)
segs=json.load(open('/tmp/w2/segs.json'))
NUM={'twenty-three':'twenty three'}
def norm(t):
    t=t.lower()
    for k,v in NUM.items(): t=t.replace(k,v)
    t=t.replace("jesus's","jesus's").replace("don't","don't")
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
open('text.txt','w').write(' '.join(words))
d=Decoder(samprate=16000,bestpath=False)
ADD={"capernaum":"K AH P ER N IY AH M","passover":"P AE S OW V ER","manna":"M AE N AH","galilee":"G AE L AH L IY","gnaw":"N AO","thou":"DH AW","hast":"HH AE S T","ye":"Y IY","judas":"JH UW D AH S","john's":"JH AA N Z","lord's":"L AO R D Z","boy's":"B OY Z","ears":"IH R Z","hear":"HH IH R","trogo":"T R OW G OW","josephus":"JH OW S IY F AH S","berachiah":"B EH R AH K AY AH","jehoiada":"JH IH HH OY AH D AH","baruch":"B AH R UW K","gehenna":"G IH HH EH N AH","mishnah":"M IH SH N AH","gnat":"N AE T","thy":"DH AY","gathereth":"G AE DH ER AH TH","cometh":"K AH M AH TH","moses'":"M OW Z AH Z","ye":"Y IY","chronicles":"K R AA N AH K AH L Z","tassels":"T AE S AH L Z","zechariah":"Z EH K ER AY AH","isaiah":"AY Z EY AH","jeremiah":"JH EH R AH M AY AH","cumin":"K AH M IH N","rabbi":"R AE B AY","prophet's":"P R AA F AH T S"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
for w,p in ADD.items():
    if w in words and d.lookup_word(w) is None: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
