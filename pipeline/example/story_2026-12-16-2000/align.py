import json,re
from pocketsphinx import Decoder
segs=json.load(open('segs.json'))
NUM={"eighteen":"eighteen"}
def norm(t):
    t=t.lower()
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
d=Decoder(samprate=16000,bestpath=False)
ADD={"centurion's":"S EH N T UH R IY AH N Z","centurion":"S EH N T UH R IY AH N","capernaum":"K AH P ER N IY AH M","antipas":"AE N T IH P AH S","goeth":"G OW AH TH","loveth":"L AH V AH TH","hath":"HH AE TH","marvelled":"M AA R V AH L D","verily":"V EH R AH L IY","thou":"DH AW","shouldest":"SH UH D AH S T","hast":"HH AE S T","thy":"DH AY","unto":"AH N T UW","josephus":"JH OW S IY F AH S","basalt":"B AH S AO L T","selfsame":"S EH L F S EY M","galilee":"G AE L AH L IY","legions":"L IY JH AH N Z","synagogue":"S IH N AH G AA G","jacob":"JH EY K AH B","isaac":"AY Z IH K","jericho's":"JH EH R IH K OW Z","redated":"R IY D EY T IH D","achan":"EY K AE N","achor":"EY K AO R","ai":"EY AY","babylonish":"B AE B AH L AA N IH SH","shekels":"SH EH K AH L Z","hath":"HH AE TH","thee":"DH IY","thou":"DH AW","hast":"HH AE S T","ye":"Y IY","dissembled":"D IH S EH M B AH L D","accursed":"AH K ER S IH D","smite":"S M AY T","hosea":"HH OW Z EY AH","kenyon":"K EH N Y AH N","garstang":"G AA R S T AE NG","maqatir":"M AH K AA T IH R","khirbet":"K ER B EH T","septuagint":"S EH P T UW AH JH IH N T","iniquity":"IH N IH K W AH T IY","deuteronomy":"D UW T ER AA N AH M IY","et":"EH T","carmi":"K AA R M AY","wedge":"W EH JH","goodly":"G UH D L IY","coveted":"K AH V IH T IH D","herem":"HH EH R EH M","bryant":"B R AY AH N T","dismayed":"D IH S M EY D","tis":"T IH Z","cumbered":"K AH M B ER D","eliezer":"EH L IY EY Z ER","gamaliel":"G AH M EY L IY AH L","meris":"M EH R IH S","torah":"T AO R AH","dost":"D AH S T","needful":"N IY D F AH L","bethany":"B EH TH AH N IY","shall":"SH AE L","shewed":"SH OW D","levite":"L IY V AY T","samaritan":"S AH M EH R IH T AH N","samaritans":"S AH M EH R IH T AH N Z","roberts":"R AA B ER T S","whatsoever":"W AH T S OW EH V ER","spendest":"S P EH N D AH S T","wages":"W EY JH IH Z","pence":"P EH N S","uncleanness":"AH N K L IY N N AH S","asherah":"AH SH IH R AH","baal":"B EY AH L","deuteronomy":"D UW T ER AA N AH M IY","hearkened":"HH AA R K AH N D","huldah":"HH AH L D AH","josiah's":"JH OW S AY AH Z","kidron":"K IH D R AH N","manasseh":"M AH N AE S AH","megiddo":"M AH G IH D OW","necho":"N EH K OW","rends":"R EH N D Z","shaphan":"SH EY F AH N","wette":"V EH T AH","zephaniah":"Z EH F AH N AY AH","jerusalem":"JH ER UW S AH L AH M","josiah":"JH OW S AY AH","hilkiah":"HH IH L K AY AH"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
