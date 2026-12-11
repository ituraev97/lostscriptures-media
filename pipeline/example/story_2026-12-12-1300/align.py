import json,re,subprocess
from pocketsphinx import Decoder
subprocess.run('ffmpeg -y -v error -i vo48.wav -ar 16000 -ac 1 -f s16le vo.raw',shell=True,check=True)
segs=json.load(open('/tmp/w2/segs.json'))
NUM={'nineteen oh one':'nineteen oh one'}
def norm(t):
    t=t.lower()
    for k,v in NUM.items(): t=t.replace(k,v)
    t=t.replace("jesus's","jesus's").replace("don't","don't")
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
open('text.txt','w').write(' '.join(words))
d=Decoder(samprate=16000,bestpath=False)
ADD={"moabite":"M OW AH B AY T","peor":"P IY AO R","phinehas":"F IH N IY AH S","shittim":"SH IH T IH M","zimri":"Z IH M R IY","cozbi":"K AA Z B IY","midianite":"M IH D IY AH N AY T","baal":"B EY AH L","balaam":"B EY L AH M","talmud":"T AA L M UH D","simeon":"S IH M IY AH N","zealots":"Z EH L AH T S","aaron":"EH R AH N","moab":"M OW AE B","javelin":"JH AE V L AH N","righteousness":"R AY CH AH S N AH S","rabbis":"R AE B AY Z","grandson":"G R AE N S AH N","uneasy":"AH N IY Z IY","cockcrow":"K AA K K R OW","firelight":"F AY ER L AY T","lovest":"L AH V AH S T","cupbearer":"K AH P B EH R ER","papyrus":"P AH P AY R AH S","pharaoh's":"F EH R OW Z","potiphar":"P AA T AH F ER","potiphar's":"P AA T AH F ER Z","pharaoh":"F EH R OW","unto":"AH N T UW","hebrew":"HH IY B R UW","ought":"AO T","aught":"AO T","anoints":"AH N OY N T S","doorpost":"D AO R P OW S T","elkanah":"EH L K AA N AH","peninnah":"P AH N IH N AH","weepest":"W IY P AH S T","shiloh":"SH AY L OW","hannah":"HH AE N AH","samuel":"S AE M Y UW AH L","kneels":"N IY L Z","wrede":"V EY D AH","messianic":"M EH S IY AE N IH K","josephus":"JH OW S IY F AH S","centurion":"S EH N T UH R IY AH N","leper":"L EH P ER","thou":"DH AW","thee":"DH IY","wilt":"W IH L T","canst":"K AE N S T","art":"AA R T","manuscripts":"M AE N Y AH S K R IH P T S","snorting":"S N AO R T IH NG","snort":"S N AO R T","rebukes":"R IH B Y UW K S","demons":"D IY M AH N Z","silences":"S AY L AH N S IH Z","christ":"K R AY S T","cross":"K R AO S","mark":"M AA R K","john":"JH AA N","peter":"P IY T ER","pilate":"P AY L AH T","jairus":"JH AY R AH S","bible":"B AY B AH L","follow":"F AA L OW","canst":"K AE N S T","truly":"T R UW L IY","messiah":"M AH S AY AH","prophet":"P R AA F AH T","soldiers":"S OW L JH ER Z","cavalry":"K AE V AH L R IY","thy":"DH AY","hath":"HH AE TH","straitly":"S T R EY T L IY","greek":"G R IY K","jesus":"JH IY Z AH S","jesus's":"JH IY Z AH S IH Z","oh":"OW","findest":"F AY N D AH S T","leah's":"L IY AH Z","nuzi":"N UW Z IY","rabbah":"R AA B AA","rashi":"R AA SH IY","terafim":"T EH R AH F IH M","laban":"L EY B AH N","rachel":"R EY CH AH L","jacob":"JH EY K AH B","whomsoever":"HH UW M S OW EH V ER","servants'":"S ER V AH N T S","jacob's":"JH EY K AH B Z","rachel's":"R EY CH AH L Z","bethlehem":"B EH TH L IH HH EH M","genesis":"JH EH N AH S AH S","displease":"D IH S P L IY Z","hast":"HH AE S T","stolen":"S T OW L AH N","esau":"IY S AO","esau's":"IY S AO Z","jabbok":"JH AE B AA K","peniel":"P AH N AY EH L","hosea":"HH OW Z EY AH","israel":"IH Z R IY AH L","breaketh":"B R EY K AH TH","striven":"S T R IH V AH N","supplication":"S AH P L AH K EY SH AH N","crippled":"K R IH P AH L D","thigh":"TH AY","heelgrabber":"HH IY L G R AE B ER","grabber":"G R AE B ER","stranger's":"S T R EY N JH ER Z","prevailed":"P R IH V EY L D","socket":"S AA K AH T","deceiver":"D IH S IY V ER","stranger":"S T R EY N JH ER","leviticus":"L AH V IH T IH K AH S"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
for w,p in ADD.items():
    if w in words and d.lookup_word(w) is None: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
