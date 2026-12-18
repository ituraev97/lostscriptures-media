import json
S=[
("The Gospel of Mark says Jesus looked at them with anger. Not at a sinner. At the religious men watching him.",.45),
("Mark chapter three. A synagogue on the Sabbath. A man is there with a withered hand.",.4),
("And they watched him, whether he would heal him on the sabbath day, that they might accuse him.",.45),
("Jesus says to the man, Stand forth. Then he turns to the crowd with a question. Is it lawful to do good on the sabbath days, or to do evil? To save life, or to kill?",.45),
("But they held their peace.",.6),
("And then comes the verse. When he had looked round about on them with anger, being grieved for the hardness of their hearts.",.45),
("Anger, and grief, in a single breath.",.4),
("Why such a fight over one hand? The Mishnah, Jewish law written down around A D two hundred, shows the rule. Danger to life overrides the Sabbath. Even a doubt about it. Yoma eight, six.",.4),
("But a withered hand is no emergency. Even setting a broken bone is listed as forbidden in Shabbat twenty two, six, though later teachers allowed it. The man could wait until sundown.",.4),
("So Jesus asks them to choose, out loud. And nobody answers.",.4),
("Then he heals him with no work at all. No touch. No tool. Only a spoken command. Stretch forth thine hand. And his hand was restored whole as the other.",.45),
("Matthew adds the argument. If your sheep falls into a pit on the sabbath, you lift it out. How much then is a man better than a sheep?",.4),
("Luke adds how they took it. They were filled with madness, and communed one with another what they might do to Jesus.",.4),
("Mark is colder. The Pharisees went forth, and straightway took counsel with the Herodians against him, how they might destroy him.",.45),
("The Herodians. Supporters of the family of Herod, the rulers Rome had set over Galilee. Pharisees and Herodians were unlikely allies. They found a common enemy.",.4),
("And this is only chapter three. Mark has already stacked up four disputes. This is the fifth, and the plot to destroy him begins. Over a hand. On a Sabbath.",.45),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
