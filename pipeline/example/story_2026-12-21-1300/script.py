import json
S=[
("God told King Saul to destroy a nation. Saul spared one man. And God rejected him. Why? First Samuel fifteen.",.5),
("Go and smite Amalek, says Samuel, and utterly destroy all that they have, and spare them not.",.4),
("Saul wins. But he spares Agag the king, and the best of the sheep and oxen.",.4),
("God says, It repenteth me that I have set up Saul to be king.",.4),
("Saul tells Samuel, I have performed the commandment of the Lord.",.4),
("Samuel answers, What meaneth then this bleating of the sheep in mine ears?",.4),
("Saul blames the people. They kept the best, he says, to sacrifice to the Lord.",.4),
("To obey is better than sacrifice. Rebellion is as the sin of witchcraft. He hath also rejected thee from being king.",.4),
("Saul grabs his mantle, and it tears. The Lord hath rent the kingdom of Israel from thee this day.",.4),
("Samuel calls for Agag. Surely the bitterness of death is past, says the king. And Samuel hewed Agag in pieces before the Lord.",.4),
("Samuel never saw Saul again, though he mourned for him.",.4),
("So why? Some scholars call the command hyperbole: Amalekites turn up again in First Samuel twenty seven, and Moab's king Mesha boasted of killing all of Nebo.",.4),
("In the Talmud Saul protests: if men sinned, what did the animals do? And the children? A heavenly voice answers, Be not righteous overmuch.",.4),
("Many readers find the command itself the hardest part.",.4),
("An echo: Haman the Agagite, Esther three. Josephus calls him an Amalekite. Mordecai, son of Kish, is a Benjamite like Saul.",.4),
("At Gilboa, an Amalekite tells David he killed Saul. First Samuel thirty one says Saul fell on his own sword.",.4),
("Mercy or disobedience? The hardest question stays open.",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
