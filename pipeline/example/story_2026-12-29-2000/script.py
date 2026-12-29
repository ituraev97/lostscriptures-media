import json
S=[
("Eat my flesh. Drink my blood. Jesus said it in a synagogue, to a crowd. And almost everyone walked away.",.6),
("John six. Capernaum, the day after he fed five thousand. Passover is near, and the crowd wants more bread.",.5),
("He tells them their fathers ate manna, and died. Then he says, I am the living bread. And the bread that I will give is my flesh.",.5),
("The Jews strove among themselves, saying, How can this man give us his flesh to eat?",.6),
("He does not soften it. Verily, verily, except ye eat the flesh of the Son of man, and drink his blood, ye have no life in you.",.7),
("Leviticus seventeen. God forbids eating blood, because the life of the flesh is in the blood. To a Jewish ear, this was beyond shocking.",.6),
("Many of his disciples said, This is an hard saying. Who can hear it?",.5),
("And from that time many of his disciples went back, and walked no more with him.",.8),
("Jesus turns to the twelve. Will ye also go away?",.7),
("And Peter answers. Lord, to whom shall we go? Thou hast the words of eternal life.",.6),
("So what did he mean? Catholic and Orthodox Christians read it as Communion. Many Protestants say he meant belief itself.",.5),
("They point to verse sixty-three. It is the Spirit that quickeneth. The flesh profiteth nothing. The words that I speak unto you, they are spirit.",.6),
("Outsiders were horrified too. Tertullian says Christians were accused of murdering and eating a child. Minooshus Feeliks repeats a rumor of an infant covered with meal.",.6),
("One more name. Jesus says, one of you is a devil. John says he meant Judas, son of Simon. Judas stayed. And Judas betrayed him.",.7),
("Many left over one sentence. Peter stayed. Would you have?",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
