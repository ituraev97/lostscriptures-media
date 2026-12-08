import json,re,subprocess
from pocketsphinx import Decoder
subprocess.run('ffmpeg -y -v error -i vo48.wav -ar 16000 -ac 1 -f s16le vo.raw',shell=True,check=True)
segs=json.load(open('/tmp/s2/segs.json'))
NUM={'nineteen oh one':'nineteen oh one'}
def norm(t):
    t=t.lower()
    for k,v in NUM.items(): t=t.replace(k,v)
    t=t.replace("jesus's","jesus's").replace("don't","don't")
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
open('text.txt','w').write(' '.join(words))
d=Decoder(samprate=16000,bestpath=False)
ADD={"beelzebub":"B IY EH L Z IH B AH B","ekron":"EH K R AA N","augustine":"AO G AH S T IY N","verily":"V EH R AH L IY","blaspheme":"B L AE S F IY M","blasphemer":"B L AE S F IY M ER","blasphemies":"B L AE S F AH M IY Z","blasphemy":"B L AE S F AH M IY","unrepentant":"AH N R IH P EH N T AH N T","persecutor":"P ER S AH K Y UW T ER","scribes":"S K R AY B Z","casteth":"K AE S T AH TH","unto":"AH N T UW","ghost":"G OW S T","forgiveness":"F ER G IH V N AH S","utter":"AH T ER","timothy":"T IH M AH TH IY","spirit's":"S P IH R AH T S","kneels":"N IY L Z","wrede":"V EY D AH","messianic":"M EH S IY AE N IH K","josephus":"JH OW S IY F AH S","centurion":"S EH N T UH R IY AH N","leper":"L EH P ER","thou":"DH AW","thee":"DH IY","wilt":"W IH L T","canst":"K AE N S T","art":"AA R T","manuscripts":"M AE N Y AH S K R IH P T S","snorting":"S N AO R T IH NG","snort":"S N AO R T","rebukes":"R IH B Y UW K S","demons":"D IY M AH N Z","silences":"S AY L AH N S IH Z","christ":"K R AY S T","cross":"K R AO S","mark":"M AA R K","john":"JH AA N","peter":"P IY T ER","pilate":"P AY L AH T","jairus":"JH AY R AH S","bible":"B AY B AH L","follow":"F AA L OW","canst":"K AE N S T","truly":"T R UW L IY","messiah":"M AH S AY AH","prophet":"P R AA F AH T","soldiers":"S OW L JH ER Z","cavalry":"K AE V AH L R IY","thy":"DH AY","hath":"HH AE TH","straitly":"S T R EY T L IY","greek":"G R IY K","jesus":"JH IY Z AH S","jesus's":"JH IY Z AH S IH Z","oh":"OW","findest":"F AY N D AH S T","leah's":"L IY AH Z","nuzi":"N UW Z IY","rabbah":"R AA B AA","rashi":"R AA SH IY","terafim":"T EH R AH F IH M","laban":"L EY B AH N","rachel":"R EY CH AH L","jacob":"JH EY K AH B","whomsoever":"HH UW M S OW EH V ER","servants'":"S ER V AH N T S","jacob's":"JH EY K AH B Z","rachel's":"R EY CH AH L Z","bethlehem":"B EH TH L IH HH EH M","genesis":"JH EH N AH S AH S","displease":"D IH S P L IY Z","hast":"HH AE S T","stolen":"S T OW L AH N","leviticus":"L AH V IH T IH K AH S","judas":"JH UW D AH S","akeldama":"AH K EH L D AH M AH","papias":"P AH P AY AH S","zechariah":"Z EH K ER AY AH","jeremiah":"JH EH R AH M AY AH","hinnom":"HH IH N AH M","iniquity":"IH N IH K W AH T IY","asunder":"AH S AH N D ER","bowels":"B AW AH L Z","gushed":"G AH SH T","remorse":"R IH M AO R S","treasury":"T R EH ZH ER IY","headlong":"HH EH D L AO NG","gutters":"G AH T ER Z","iscariot":"IH S K EH R IY AH T","attributed":"AH T R IH B Y AH T IH D","akeldama":"AH K EH L D AH M AH","tradition":"T R AH D IH SH AH N","blends":"B L EH N D Z","centuries":"S EH N CH ER IY Z","betrayed":"B IH T R EY D","innocent":"IH N AH S AH N T","flings":"F L IH NG Z","strangers":"S T R EY N JH ER Z","visitors":"V IH Z AH T ER Z","judas's":"JH UW D AH S IH Z","jeremiah's":"JH EH R AH M AY AH Z","potter's":"P AA T ER Z","zechariah":"Z EH K ER AY AH"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
for w,p in ADD.items():
    if w in words and d.lookup_word(w) is None: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
