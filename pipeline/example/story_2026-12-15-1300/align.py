import json,re
from pocketsphinx import Decoder
segs=json.load(open('segs.json'))
NUM={"eighteen":"eighteen"}
def norm(t):
    t=t.lower()
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
d=Decoder(samprate=16000,bestpath=False)
ADD={"hebrews'":"HH IY B R UW Z","shiffra":"SH IH F R AH","pooah":"P UW AH","teva":"T EH V AH","bulrushes":"B UH L R AH SH IH Z","thutmose":"TH UH T M OW Z","mose":"M OW Z","sargon":"S AA R G AA N","akkad":"AA K AA D","bitumen":"B IH T UW M AH N","mesopotamian":"M EH S AH P AH T EY M IY AH N","hebrews":"HH IY B R UW Z","pharaoh":"F EH R OW","pharaoh's":"F EH R OW Z","slime":"S L AY M","daubs":"D AO B Z","goodly":"G UH D L IY","levi":"L IY V AY","thee":"DH IY","thy":"DH AY","ye":"Y IY","behold":"B IH HH OW L D","babe":"B EY B","afar":"AH F AA R","flags":"F L AE G Z","brink":"B R IH NG K","decreed":"D IH K R IY D","maidens":"M EY D AH N Z","mashah":"M AA SH AA","jericho's":"JH EH R IH K OW Z","redated":"R IY D EY T IH D","achan":"EY K AE N","achor":"EY K AO R","ai":"EY AY","babylonish":"B AE B AH L AA N IH SH","shekels":"SH EH K AH L Z","hath":"HH AE TH","thee":"DH IY","thou":"DH AW","hast":"HH AE S T","ye":"Y IY","dissembled":"D IH S EH M B AH L D","accursed":"AH K ER S IH D","smite":"S M AY T","hosea":"HH OW Z EY AH","kenyon":"K EH N Y AH N","garstang":"G AA R S T AE NG","maqatir":"M AH K AA T IH R","khirbet":"K ER B EH T","septuagint":"S EH P T UW AH JH IH N T","iniquity":"IH N IH K W AH T IY","deuteronomy":"D UW T ER AA N AH M IY","et":"EH T","carmi":"K AA R M AY","wedge":"W EH JH","goodly":"G UH D L IY","coveted":"K AH V IH T IH D","herem":"HH EH R EH M","bryant":"B R AY AH N T","dismayed":"D IH S M EY D","tis":"T IH Z","cumbered":"K AH M B ER D","eliezer":"EH L IY EY Z ER","gamaliel":"G AH M EY L IY AH L","meris":"M EH R IH S","torah":"T AO R AH","dost":"D AH S T","needful":"N IY D F AH L","bethany":"B EH TH AH N IY","shall":"SH AE L"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
