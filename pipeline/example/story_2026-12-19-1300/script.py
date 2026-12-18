import json
S=[
("God's first command to Hosea sounds like a setup for heartbreak. Go, take unto thee a wife of whoredoms.",.5),
("Hosea lived in northern Israel, around seven fifty B C.",.4),
("So he took Gomer, the daughter of Diblaim. Scholars argue what whoredoms means. A prostitute? A woman drawn into Baal worship? The text does not say.",.45),
("Three children came, and God chose the names. A son, Jezreel, the place where Jehu spilled blood to seize the throne. Four generations on, Jehu's line ended with Zechariah, murdered after six months.",.45),
("A daughter, Lo-ruhamah. Not pitied. A son, Lo-ammi. Not my people.",.5),
("Then the marriage breaks. She said, I will go after my lovers, that give me my bread and my water. She did not know that I gave her corn, and wine, and oil.",.45),
("Her lovers are the Baals, gods of rain and harvest.",.45),
("Did it really happen? Some scholars say yes. Some say a parable. Some say a vision.",.45),
("Chapter three. Go yet, love a woman beloved of her friend, yet an adulteress. Most readers take her to be Gomer, though the text never names her.",.45),
("So I bought her to me for fifteen pieces of silver, and a homer and a half of barley. Some older commentators count that as thirty shekels, the slave price in Exodus.",.45),
("Many days without a king, he says. Many read that as the exile, when Assyria took Samaria around seven twenty two B C.",.45),
("Yet the book keeps a door open. I will allure her, and bring her into the wilderness, and speak comfortably unto her. The valley of Achor, for a door of hope.",.45),
("I will say to them which were not my people, Thou art my people.",.5),
("So why that first command? Because Hosea is the message. His own home is the sermon. He doesn't only say it. He lives it.",.45),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
