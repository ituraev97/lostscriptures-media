import json
L=[
("Jesus heals a man. Then he orders him: tell no one. The man tells everyone. Why did Jesus want it secret?","hype"),
("Mark chapter one. A leper kneels in the road. The law says he must live outside the camp. If thou wilt, thou canst make me clean.","normal"),
("Jesus touches him. I will, he says. Be thou clean. Most manuscripts say compassion. A few early ones say anger.","normal"),
("Then the Greek turns harsh. A word for snorting, like an angry horse. See thou say nothing to any man.","hype"),
("But the man cannot keep quiet. Now Jesus cannot enter a town openly. The leper is back inside. Jesus is left outside.","normal"),
("It happens again and again in Mark. Demons shout who he is, and he silences them. He raises a girl, and orders them to tell no one.","normal"),
("In nineteen oh one, the scholar William Wrede named it the Messianic Secret. He thought Mark invented it, to explain why nobody called Jesus Messiah while he lived.","normal"),
("Others say danger. In John, the crowd wants to make him king by force. Josephus records prophet after prophet who gathered crowds, and Rome answered with soldiers.","normal"),
("Even Peter gets it wrong. Thou art the Christ, he says. Jesus orders silence, then speaks of suffering and death. Peter rebukes him.","hype"),
("It ends at his trial. The high priest asks: Art thou the Christ? And for the first time in Mark, Jesus answers plainly: I am.","hype"),
("Above his head, the charge: the King of the Jews. A Roman centurion, watching him die, says: Truly this man was the Son of God.","hype"),
("So the secret was never about hiding miracles. In Mark, you cannot know who Jesus is from his power. Only from the cross.","hype"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
print(n,sum(len(l.split()) for l,_ in L))
