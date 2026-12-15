import json
S=[
("A priest saw a dying man on the road. And walked past. Jesus told this story to a lawyer, who could not even say the hero's name.",.45),
("Luke ten. A lawyer tests Jesus: what shall I do to inherit eternal life? Love God, and love thy neighbour. But he asks: and who is my neighbour?",.4),
("Jesus answers with a story. A certain man went down from Jerusalem to Jericho. Down is literal: seventeen miles, and over three thousand feet.",.4),
("Even in eighteen thirty nine, the painter David Roberts noted no stranger dared it without an escort. Robbers stripped him, and left him half dead.",.4),
("A priest came down that way. He saw him, and passed by on the other side. So did a Levite.",.4),
("Why? Numbers nineteen: touching a corpse meant uncleanness. And a man half dead might be a corpse any minute.",.4),
("Then comes a Samaritan. Listeners expected an Israelite. Instead Jesus says: Samaritan.",.4),
("John four: Jews had no dealings with Samaritans. In John eight, they insult Jesus himself: thou art a Samaritan.",.4),
("But he had compassion. He bound up his wounds, pouring in oil and wine, set him on his own beast, and took care of him.",.4),
("Next day: two pence, about two days' wages. Whatsoever thou spendest more, when I come again, I will repay thee.",.4),
("Now the question flips. The lawyer asked who is my neighbour. Jesus asks: which of these three was neighbour unto him that fell among the thieves?",.4),
("And the lawyer cannot say it. Not Samaritan. He says: he that shewed mercy on him. Jesus says: Go, and do thou likewise.",.4),
("Notice the victim, stripped of his clothes. No name. No nation. Nobody could tell if he was a Jew or a Samaritan. Only mercy crossed that line.",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.75,2),1.05] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
