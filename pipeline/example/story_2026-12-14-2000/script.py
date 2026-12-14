import json
S=[
("A woman cooks dinner for Jesus. And He tells her: your sister chose the better part.",.45),
("Luke ten. A village near Jerusalem. John names it: Bethany. A certain woman named Martha received him into her house.",.35),
("Her house. Martha is the host. And her sister Mary does something shocking. She sits at Jesus' feet.",.4),
("That is how a student sits. Paul was brought up at the feet of Gamaliel. And decades later, Rabbi Eliezer says: teaching a daughter Torah is teaching her folly.",.4),
("Meanwhile Martha is cumbered about much serving. Finally she snaps: Lord, dost thou not care that my sister hath left me to serve alone? Bid her therefore that she help me.",.4),
("Every host alive knows this moment. Everyone expects Jesus to take her side.",.45),
("Instead: Martha, Martha. Thou art careful and troubled about many things. But one thing is needful. And Mary hath chosen that good part, which shall not be taken away from her.",.4),
("Notice what he never says: stop serving. He names her worry. And the doubled name is tender, like Abraham, Abraham.",.4),
("Some early manuscripts read: few things are needful, or only one. Maybe a gentle joke: you do not need a banquet. One dish is enough.",.4),
("And good part is the Greek meris. A share, like an inheritance. Her seat at his feet is hers.",.4),
("Now watch Martha later. John eleven. Her brother is dead. Mary sits still in the house, but Martha runs to meet him, and says: I believe that thou art the Christ, the Son of God.",.4),
("John twelve. At another supper in Bethany, Martha served. And no one stops her.",.4),
("So did Jesus rebuke serving? No. He refused to make a woman's worth her kitchen. One serves, one listens, both are loved.",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.75,2),1.05] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
