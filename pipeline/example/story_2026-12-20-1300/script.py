import json
S=[
("He made the golden calf, and then became high priest. Aaron was never punished. Why? Exodus thirty two.",.5),
("Moses is forty days on the mountain. The people say to Aaron, Up, make us gods, which shall go before us.",.45),
("Aaron says, Break off the golden earrings. He melts the gold and fashions it with a graving tool into a molten calf.",.45),
("Then he builds an altar before it. He proclaims, To morrow is a feast to the LORD. The people cry, These be thy gods, O Israel.",.45),
("Moses comes down and breaks the tablets. He burns the calf, grinds it to powder, and makes them drink it.",.45),
("He turns on his brother. What did this people unto thee, that thou hast brought so great a sin upon them?",.45),
("Aaron answers, Thou knowest the people, that they are set on mischief. I cast it into the fire, and there came out this calf.",.45),
("Three thousand die by the sword of the Levites. A plague follows. The text says the people made the calf, which Aaron made.",.45),
("And Aaron? In Exodus twenty eight, God appoints him high priest. In Leviticus eight, Moses anoints him.",.45),
("Not quite free. Deuteronomy nine says the LORD was very angry with Aaron, to have destroyed him. Moses prayed for him. And at Meribah, Aaron is barred from the land.",.45),
("Rashi said Aaron was stalling. He asked for the gold, hoping they would refuse, and hoping Moses would return by tomorrow.",.45),
("Ibn Ezra saw a symbol of the LORD, not a rival god. Aaron did call it a feast to the LORD.",.45),
("Centuries later, King Jeroboam sets up golden calves at Bethel and Dan. Behold thy gods, O Israel. Some scholars think the old story was told with that in mind.",.45),
("Others see the calf as a pedestal for the invisible LORD, perhaps echoing Egypt's sacred bulls. Scholars still debate it.",.45),
("So why did Aaron live? The text never says.",.45),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
