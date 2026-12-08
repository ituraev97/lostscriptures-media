import json
L=[
("Jesus said one sin can never be forgiven. Not in this life. Not in the next. Most people have no idea what it is.","hype"),
("Mark chapter three. The crowds are so thick Jesus cannot even eat. His own family thinks he is out of his mind. Then scribes arrive from Jerusalem.","normal"),
("Their verdict on his miracles: He hath Beelzebub. By the prince of the devils casteth he out devils.","hype"),
("Beelzebub. In Second Kings, a god of Ekron. Now a name for the chief of demons.","normal"),
("Jesus answers: How can Satan cast out Satan? A kingdom divided against itself cannot stand. No one robs a strong man's house unless he first ties him up.","normal"),
("Then he says something stunning. Verily I say unto you, all sins shall be forgiven the sons of men, and whatever blasphemies they utter.","normal"),
("But he that shall blaspheme against the Holy Ghost hath never forgiveness.","hype"),
("Then Mark adds one short line of explanation: Because they said, He hath an unclean spirit.","hype"),
("Matthew goes further. A word against the Son of Man can be forgiven. But not this. Not in this world, neither in the world to come.","normal"),
("So what is it? Many scholars say it is not a slip of the tongue. It is seeing the Spirit's work, and deliberately calling it evil.","normal"),
("Augustine, in the early fifth century, read it as final refusal: staying unrepentant until death. Refuse forgiveness forever, and nothing is left to forgive.","normal"),
("And look at Paul. He admitted he was once a blasphemer and a persecutor. Yet he wrote: I obtained mercy.","normal"),
("The scribes Jesus warned were not afraid. They were certain. Many teachers note that anyone terrified of this sin has probably not committed it.","normal"),
("It was never about a stray word. It was about people who watched a man set captives free, and called it the work of the devil.","hype"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
json.dump([[l,0.2,1.0] for l,_ in L],open('segs.json','w'),indent=0)
json.dump(list(range(n)),open('keep.json','w'))
print(n,sum(len(l.split()) for l,_ in L))
