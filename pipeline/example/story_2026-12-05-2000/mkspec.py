import json
L=[
("God sent Moses to free a nation. And on the way, the Lord tried to kill him.","hype"),
("Exodus four. Moses leaves Midian with his wife Zipporah, their sons, and a donkey. God's orders are clear: go to Pharaoh, and say, Let my son go.","normal"),
("Israel is my firstborn, God says. If Pharaoh refuses, I will kill his firstborn.","normal"),
("Then, a few verses later, at a lodging place on the road, it happens. The Lord met him, and sought to kill him.","hype"),
("No warning. No reason. Not a word of explanation.","normal"),
("But Zipporah, a Midianite priest's daughter, knows exactly what to do. She takes a flint knife, and circumcises her son.","normal"),
("She throws the foreskin at his feet and says: Surely a bloody husband art thou to me.","hype"),
("And the very next line: So he let him go.","hype"),
("Why? Genesis seventeen made circumcision the sign of God's covenant, and any male left uncut was to be cut off from his people. Moses had put it off.","normal"),
("Think about the timing. He is about to demand freedom for God's firstborn son, Israel, while his own son stands outside the covenant.","normal"),
("The Talmud says an angel of destruction began to swallow Moses, until Zipporah understood, and acted.","normal"),
("The Hebrew itself is unclear. It never says whether the Lord attacked Moses or the boy, and scholars still argue about it.","normal"),
("Some link her blood to the blood on the doorposts at Passover, the sign that makes death pass over a house.","normal"),
("Either way, the first person to rescue the deliverer of Israel was a foreign woman, holding a flint knife.","normal"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
json.dump([[l,0.3,1.0] for l,_ in L],open('segs.json','w'))
print(n,sum(len(l.split()) for l,_ in L))
