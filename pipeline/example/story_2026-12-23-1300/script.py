import json
S=[
("Moses died at a hundred and twenty. And to this day, no one knows where he is buried. Deuteronomy thirty-four.",.5),
("He climbs Mount Nebo. And the Lord shows him the whole land.",.4),
("I have caused thee to see it with thine eyes, but thou shalt not go over thither.",.4),
("Moses died there, in the land of Moab, according to the word of the Lord.",.4),
("A hundred and twenty years old, his eye not dim, nor his natural force abated.",.4),
("Then comes the strangest line in the Torah. He buried him in a valley in the land of Moab, over against Beth Peeor.",.4),
("But no man knoweth of his sepulchre unto this day.",.6),
("Who is the he? Rabbinic tradition says: God himself. The Talmud, Sohtah fourteen a.",.4),
("The text says he died by the mouth of the Lord. The Talmud reads that as a kiss.",.4),
("The historian Josephus says a cloud stood over Moses, and he vanished in a valley.",.4),
("He says Moses wrote that he died, lest people say virtue had carried him to God.",.4),
("Jude adds a scene: the archangel Michael disputed with the devil about the body of Moses.",.4),
("Origen traced it to an old Jewish book, the Assumption of Moses.",.4),
("So why hide it? Matthew Henry said Israel was so prone to idolatry, they might have worshipped his body.",.4),
("They had done it before. Israel later burned incense to Moses' bronze serpent. Hezekiah smashed it: Nehooshtan. Just brass.",.4),
("Near Jericho, the sultan Baybars built Nahbee Moosa in twelve sixty-nine, over what Muslim tradition calls Moses' tomb.",.4),
("On Mount Nebo, pilgrims marked a Memorial of Moses by the fourth century. Archaeologists found no tomb.",.4),
("The greatest prophet in Israel left no shrine and no relics. Only his words.",.5),
("There arose not a prophet since in Israel like unto Moses, whom the Lord knew face to face.",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
