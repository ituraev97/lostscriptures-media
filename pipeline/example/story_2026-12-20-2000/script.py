import json
S=[
("Jesus never sinned. So why did he get baptized for the forgiveness of sins? Matthew three.",.5),
("John preaches a baptism of repentance for the remission of sins, says Mark one four. The crowds confess their sins.",.45),
("Then cometh Jesus from Galilee to Jordan, unto John, to be baptized of him.",.45),
("John refuses. I have need to be baptized of thee, and comest thou to me?",.45),
("Jesus answers, Suffer it to be so now: for thus it becometh us to fulfil all righteousness.",.45),
("Jesus comes up out of the water. The heavens open. The Spirit descends like a dove. A voice says, This is my beloved Son, in whom I am well pleased.",.45),
("But Hebrews four fifteen says he was tempted like as we are, yet without sin. So why this baptism?",.45),
("One reading: solidarity. Joel Marcus calls it an act of solidarity with his nation. Isaiah fifty three: numbered with the transgressors.",.45),
("Another: a new beginning. Israel crossed the Jordan into the promised land. Jesus is the Greek form of Joshua.",.45),
("A third: the start of his ministry.",.45),
("John sees him and cries, Behold the Lamb of God, which taketh away the sin of the world. Bethany beyond Jordan.",.45),
("Outside the Bible, Jerome quotes the lost Gospel of the Hebrews. His mother and brothers say, John baptizes for the remission of sins. He answers, Wherein have I sinned, that I should go and be baptized of him?",.45),
("Historians see a clue. John P. Meier says the church would never invent a story that puts Jesus beneath John. The criterion of embarrassment.",.45),
("Matthew adds John's protest. Luke never names who baptized him. John's Gospel never tells the baptism at all.",.45),
("Crossan calls it as historically certain as anything about either man can be.",.45),
("So was it forgiveness, solidarity, or a beginning? The text never says.",.45),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
