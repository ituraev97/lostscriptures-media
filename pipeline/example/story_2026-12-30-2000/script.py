import json
S=[
("Jesus told a story about a father and two sons. And he stopped before the ending. Why?",.6),
("Luke fifteen. The Pharisees mutter, This man receiveth sinners, and eateth with them.",.5),
("Jesus tells a story. A younger son says, Father, give me the portion of goods that falleth to me.",.5),
("Scholar Kenneth Bailey says villagers in the Middle East hear one thing. Father, I wish you were dead.",.6),
("The father agrees. The son wastes it all, and ends up feeding swine. For a Jewish listener, no lower place.",.6),
("But when he was yet a great way off, his father saw him, and ran. An old man in a long robe did not run in public. This one did.",.7),
("Bring forth the best robe. Put a ring on his hand. Bring the fatted calf. For this my son was dead, and is alive again.",.6),
("But there is a second son, out in the field. He hears the music. Thy brother is come, a servant says. And he was angry, and would not go in.",.6),
("The guests are seated. And the oldest son refuses to enter his own father's house.",.6),
("So the father leaves his guests, goes out, and pleads with him. Twice in one day, he goes out to a son.",.6),
("Lo, these many years do I serve thee, he answers. And he will not say brother. He says, this thy son.",.7),
("The father says, Son, thou art ever with me. For this thy brother was dead, and is alive again, and was lost, and is found.",.8),
("There Luke stops. Not a word about whether the older brother went in. Did he?",.7),
("Scholars say the silence is the point. The older brother is the Pharisees from verse two. The ending is theirs to write.",.6),
("One son was lost far away. The other was lost inside his father's house. Which one are you?",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
