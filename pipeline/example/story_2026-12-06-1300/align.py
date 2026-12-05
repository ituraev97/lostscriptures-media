import json,re,subprocess
from pocketsphinx import Decoder
subprocess.run('ffmpeg -y -v error -i vo48.wav -ar 16000 -ac 1 -f s16le vo.raw',shell=True,check=True)
segs=json.load(open('/tmp/claude-0/-home-claude-lostscriptures-media/c304eb5e-112b-5c43-9d7a-d148af45c4ab/scratchpad/w/segs.json'))
NUM={'twenty-three':'twenty three'}
def norm(t):
    t=t.lower()
    for k,v in NUM.items(): t=t.replace(k,v)
    t=t.replace("jesus's","jesus's").replace("don't","don't")
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
open('text.txt','w').write(' '.join(words))
d=Decoder(samprate=16000,bestpath=False)
ADD={"dinah":"D AY N AH","dinah's":"D AY N AH Z","jubilees":"JH UW B AH L IY Z","shechem":"SH EH K AH M","shechem's":"SH EH K AH M Z","uncircumcised":"AH N S ER K AH M S AY Z D","hamor":"HH EY M AO R","zipporah":"Z IH P AO R AH","midianite":"M IH D IY AH N AY T","circumcises":"S ER K AH M S AY Z AH Z","circumcision":"S ER K AH M S IH ZH AH N","talmud":"T AA L M UH D","foreskin":"F AO R S K IH N","firstborn":"F ER S T B AO R N","doorposts":"D AO R P OW S T S","lodging":"L AA JH IH NG","flint":"F L IH N T","midian":"M IH D IY AH N","art":"AA R T","thou":"DH AW","seventeen":"S EH V AH N T IY N","judah's":"JH UW D AH Z","perez's":"P EH R EH Z AH Z","tamar":"T EY M ER","onan":"OW N AE N","shelah":"SH IY L AH","timnath":"T IH M N AE TH","perez":"P EH R EH Z","zerah":"Z IH R AH","enaim":"IY N EY IH M","judah":"JH UW D AH","assyrian":"AH S IH R IY AH N","righteous":"R AY CH AH S","harlotry":"HH AA R L AH T R IY","burnt":"B ER N T","prostitute":"P R AA S T AH T UW T","genealogy":"JH IY N IY AA L AH JH IY","hath":"HH AE TH","benjamin":"B EH N JH AH M AH N","ahaz":"EY HH AE Z","defiled":"D IH F AY L D","dieth":"D AY AH TH","hinnom":"HH IH N AH M","kimhi":"K IH M HH IY","looketh":"L UH K AH TH","manasseh":"M AH N AE S AH","ephesians":"IH F IY ZH AH N Z","micah":"M AY K AH","hebrews":"HH IY B R UW Z","sukkot":"S UH K AH T","sinai":"S AY N AY","horeb":"HH AO R EH B","hermon":"HH ER M AH N","tabor":"T EY B ER","calvary":"K AE L V ER IY","exodus":"EH K S AH D AH S","decease":"D IH S IY S","whirlwind":"W ER L W IH N D","blurts":"B L ER T S","eyewitnesses":"AY W IH T N AH S AH Z","majesty":"M AE JH AH S T IY","booths":"B UW DH Z","moses":"M OW Z AH Z","elijah":"IH L AY JH AH","thieves":"TH IY V Z","machaerus":"M AH K IH R AH S","qumran":"K UW M R AA N","elijah":"IH L AY JH AH","herod's":"HH EH R AH D Z","herod":"HH EH R AH D","josephus":"JH OW S IY F AH S","whosoever":"HH UW S OW EH V ER","baptized":"B AE P T AY Z D","lepers":"L EH P ER Z","isaiah":"AY Z EY AH","thou":"DH AW","ye":"Y IY","art":"AA R T","john's":"JH AA N Z","messiah":"M AH S AY AH","cleansed":"K L EH N Z D","beheaded":"B IH HH EH D IH D","disqualify":"D IH S K W AA L AH F AY","dungeon":"D AH N JH AH N","capernaum":"K AH P ER N IY AH M","passover":"P AE S OW V ER","manna":"M AE N AH","galilee":"G AE L AH L IY","gnaw":"N AO","thou":"DH AW","hast":"HH AE S T","ye":"Y IY","judas":"JH UW D AH S","john's":"JH AA N Z","lord's":"L AO R D Z","boy's":"B OY Z","ears":"IH R Z","hear":"HH IH R","trogo":"T R OW G OW","josephus":"JH OW S IY F AH S","berachiah":"B EH R AH K AY AH","jehoiada":"JH IH HH OY AH D AH","baruch":"B AH R UW K","gehenna":"G IH HH EH N AH","mishnah":"M IH SH N AH","gnat":"N AE T","thy":"DH AY","gathereth":"G AE DH ER AH TH","cometh":"K AH M AH TH","moses'":"M OW Z AH Z","ye":"Y IY","chronicles":"K R AA N AH K AH L Z","tassels":"T AE S AH L Z","zechariah":"Z EH K ER AY AH","isaiah":"AY Z EY AH","jeremiah":"JH EH R AH M AY AH","cumin":"K AH M IH N","rabbi":"R AE B AY","prophet's":"P R AA F AH T S"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
for w,p in ADD.items():
    if w in words and d.lookup_word(w) is None: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
