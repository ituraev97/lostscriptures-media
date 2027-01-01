import json
S=[
("Why did God strike down Aaron's two sons for offering strange fire?",.6),
("Leviticus nine. The tabernacle is dedicated, and fire from the Lord consumes the offering. The people shout, and fall on their faces.",.5),
("Then, in Leviticus ten, Nadab and Abihu, Aaron's two oldest sons, each take a censer, put fire in it, and lay incense on it. They offered strange fire before the Lord, which he commanded them not.",.6),
("And there went out fire from the Lord, and devoured them, and they died before the Lord.",.8),
("Moses tells Aaron, This is it that the Lord spake, saying, I will be sanctified in them that come nigh me. And Aaron held his peace.",.7),
("Moses calls their cousins, Mishael and Elzaphan, to carry the bodies out of the camp, in their coats. And Aaron is forbidden to mourn.",.6),
("So what was the offense? The word is strange, meaning foreign, or unauthorized. Jacob Milgrom argued the fire was taken from the wrong source.",.6),
("Rabbinic tradition gives other answers. Rashi cites Rabbi Ishmael, who said they entered drunk with wine, and Rabbi Eliezer, who said they ruled on the law before Moses.",.6),
("And look at what comes next. God speaks to Aaron alone, and forbids the priests wine in the tent. Rashi, citing Leviticus Rabbah, says Aaron was rewarded for his silence.",.6),
("Rashi also records Moses saying they were greater than himself or Aaron.",.6),
("Readers set it beside Korah, whose rebels bring censers, and beside Uzzah, at the ark.",.6),
("And when Leviticus sixteen introduces the Day of Atonement, it opens with the words, after the death of the two sons of Aaron.",.6),
("A sin, a warning, or a mystery? Readers still argue.",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
