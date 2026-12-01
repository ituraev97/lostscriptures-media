import json
L=[
("Why did Moses and Elijah appear on the mountain with Jesus? Why those two?","hype"),
("Luke nine. Jesus takes Peter, James and John up a mountain to pray. His face changes. His clothes turn white.","normal"),
("Then two men appear, talking with him. Moses and Elijah.","hype"),
("Moses is the Law. Elijah is the Prophets. Both met God on a mountain. Moses at Sinai. Elijah at Horeb.","normal"),
("Both left this world strangely. No one knows where Moses is buried. Elijah went up in a whirlwind.","normal"),
("But listen to what they discuss. They spoke of his decease, which he should accomplish at Jerusalem.","hype"),
("That word, decease, is the Greek word, exodus.","hype"),
("Moses led the first exodus, out of Egypt. Now he speaks of a new one, through the cross.","normal"),
("The disciples are heavy with sleep. They wake and see his glory. Peter blurts out, let us make three tents. He knew not what he said.","normal"),
("Tents, like the booths of Sukkot. He wanted to stay. But a bright cloud covers them.","normal"),
("A voice says, this is my beloved Son, hear him. And when it ends, Moses and Elijah are gone. Jesus only.","hype"),
("Then he tells them, tell no man, until the Son of man be risen from the dead.","normal"),
("Years later Peter wrote, we were eyewitnesses of his majesty, when we were with him in the holy mount.","normal"),
("Which mountain? The gospels never say. Tradition says Tabor. Some argue Hermon.","normal"),
("On the mountain, Moses and Elijah stand beside him in glory. On Calvary, two thieves hang beside him in shame.","hype"),
("Two companions on each hill. And the first was about the second.","calm"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
print(n,sum(len(l.split()) for l,_ in L))
