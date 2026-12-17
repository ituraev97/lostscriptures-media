import json
S=[
("He killed his wife. He killed his sons. Then Herod heard a baby had been born king of the Jews.",.45),
("Matthew two. Wise men reach Jerusalem. Where is he that is born King of the Jews? For we have seen his star in the east.",.4),
("Herod the king was troubled, and all Jerusalem with him.",.4),
("Herod calls the wise men in secret and asks exactly when the star appeared. Go and search diligently, he says, that I may come and worship him also.",.45),
("Worship. From the man Josephus says had his wife Mariamne executed. Around seven B C, his sons Alexander and Aristobulus were strangled on his orders.",.4),
("A Roman writer preserves the joke: better to be Herod's pig than his son.",.4),
("The wise men find the child, give gold, frankincense and myrrh, and warned in a dream, go home another way.",.4),
("Herod saw that he was mocked of the wise men. He was exceeding wroth. He sent soldiers to Bethlehem to kill every child two years old and under, as the wise men had told him.",.45),
("Two years. But Joseph, warned in a dream, has already taken Mary and the child to Egypt.",.4),
("Matthew hears Jeremiah in the weeping. Rachel weeping for her children, and would not be comforted.",.4),
("The problem historians raise: only Matthew tells this. Josephus lists Herod's crimes in detail, and never mentions Bethlehem.",.4),
("Some scholars think Matthew shaped it. Others say Bethlehem was a village, so only a handful of boys may have died. Either way, it fits the man.",.4),
("Josephus does describe his last days. Dying at Jericho, Herod ordered the leading men of the land locked up, to be killed when he died, so the nation would mourn. His sister set them free.",.4),
("Matthew gives his death one line. When Herod was dead, an angel appeared to Joseph in Egypt. They are dead which sought the young child's life.",.45),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
