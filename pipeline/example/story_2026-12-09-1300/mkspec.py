import json
L=[
("The Bible tells two different stories about how Judas died. One says he hanged himself. The other says his body burst open. Both are in your New Testament.","hype"),
("Matthew twenty-seven. After Jesus is condemned, Judas is seized with remorse. He carries thirty pieces of silver back to the chief priests. I have sinned in that I have betrayed the innocent blood.","normal"),
("Their answer is cold. What is that to us? See thou to that. Judas flings the silver into the temple, walks out, and hangs himself.","normal"),
("Now the priests have a problem. Blood money cannot go in the treasury. So they buy a potter's field, to bury strangers in. It has been called the field of blood to this day.","normal"),
("Now turn to Acts chapter one. Peter says: this man purchased a field with the reward of iniquity. And falling headlong, he burst asunder in the midst, and all his bowels gushed out.","hype"),
("Wait. In Matthew, the priests buy the field. In Acts, Judas buys it. In Matthew, he hangs. In Acts, he falls.","hype"),
("Acts adds that everyone in Jerusalem knew it. In their own language, the field was called Akeldama. The field of blood.","normal"),
("Readers have tried to join the two for centuries. The silver was Judas's money, so the field was bought in his name. And a body left hanging could fall, and burst.","normal"),
("Early Christians told it differently too. A fragment attributed to Papias says Judas swelled so badly that a wagon could hardly pass him, and that he died in his own field.","normal"),
("Matthew has another puzzle. He says the prophet Jeremiah foretold the thirty pieces of silver. But those words sound like Zechariah.","hype"),
("Zechariah eleven: thirty pieces of silver, thrown to the potter in the house of the Lord. Jeremiah has the potter's jar, and a field bought. Many scholars think Matthew blends them, under Jeremiah's name.","normal"),
("Tradition places Akeldama in the Hinnom valley, south of Jerusalem. Visitors still walk there today.","hype"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
json.dump([[l,0.2,1.0] for l,_ in L],open('segs.json','w'),indent=0)
json.dump([[l,0.2,1.0] for l,_ in L],open('segs_all.json','w'),indent=0)
json.dump(list(range(n)),open('keep.json','w'))
print(n,sum(len(l.split()) for l,_ in L))
