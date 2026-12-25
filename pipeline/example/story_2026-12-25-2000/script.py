import json
S=[
("Jesus let his disciples break the Sabbath. Then he named the wrong priest.",.5),
("Or did he?",.6),
("It is a Sabbath. Jesus and his disciples walk through the grainfields. Hungry, they begin to pluck the ears of grain.",.4),
("The Pharisees object, Why do they on the sabbath day that which is not lawful?",.5),
("Here is the surprise. Deuteronomy twenty three twenty five lets a hungry traveler pluck the ears of a neighbor's grain by hand.",.5),
("So the objection is about work. Exodus says to rest in harvest. Later rabbinic law lists reaping among thirty nine kinds of labor, written down after Jesus.",.5),
("Jesus answers with David. Have ye never read what David did, when he was an hungred?",.4),
("On the run from Saul, David asks the priest at Nob for bread. He is given the holy showbread, which Leviticus twenty four says only priests may eat.",.5),
("Then Mark adds a line the others lack. The sabbath was made for man, and not man for the sabbath.",.5),
("But look at Mark two twenty six. Jesus says this was in the days of Abiathar the high priest. First Samuel says the priest was Ahimmelek, Abiathar's father.",.5),
("Matthew and Luke leave the name out. A few early manuscripts of Mark omit it, but most scholars think Mark wrote it.",.4),
("So some argue the Greek, epi Abiathar, means, in the passage about Abiathar, a phrase Mark also uses for the bush. Others say Abiathar was the better known priest. And some scholars simply call it a slip.",.5),
("Whatever the answer, the argument stands. If hunger could outweigh holy bread, human need matters on the sabbath.",.4),
("Then comes the boldest line. Therefore the Son of man is Lord also of the sabbath.",.5),
("Did Jesus break the Sabbath? Scholars disagree. E. P. Sanders saw little real conflict with the Pharisees. Others hear a challenge.",.5),
("Was he loosening the law, or showing what the sabbath was for?",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
