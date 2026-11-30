import json
L=[
("Jesus fed five thousand people with one boy's lunch. A day later, many of his followers walked away.","hype"),
("Why?","hype"),
("John six. Passover is near, and the hungry crowd wants to crown him king.","normal"),
("He slips away. They chase him across the lake, to Capernaum.","normal"),
("Then he says, you are not here for signs. You are here because you ate bread, and were full.","normal"),
("Work for food that lasts. I am the bread of life.","normal"),
("They answer with Moses. Our fathers ate manna in the wilderness. Show us a sign.","normal"),
("Jesus says, your fathers ate manna, and died. I am the living bread from heaven.","normal"),
("Then he says it. The bread I give is my flesh.","hype"),
("The crowd erupts. How can this man give us his flesh to eat?","normal"),
("He does not soften it. He says it again. Eat my flesh, and drink my blood.","hype"),
("To Jewish ears, this was shocking. The law forbids drinking blood. And here, John's Greek verb changes to one that means to gnaw, or chew.","normal"),
("Some hear a picture of faith. Many churches hear the Lord's Supper. Either way, the crowd heard something unbearable.","normal"),
("He said it all in the synagogue at Capernaum. Its ruins still stand beside the Sea of Galilee.","normal"),
("Even his own disciples say, this is a hard saying. Who can hear it?","hype"),
("Then comes the line that stops everything. From that time, many of his disciples went back, and walked no more with him.","normal"),
("He turns to the twelve. Will ye also go away?","hype"),
("Peter answers. Lord, to whom shall we go? Thou hast the words of eternal life.","normal"),
("He does not say he understands. He says he has nowhere else to go.","normal"),
("Even then, Jesus says, one of you is a devil. John adds, he meant Judas, who would betray him.","normal"),
("So why did they leave? Not over a miracle. Over a meaning.","calm"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
spec={"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}}
json.dump(spec,open('tts_spec.json','w'),indent=1)
print(n,sum(len(l.split()) for l,_ in L))
