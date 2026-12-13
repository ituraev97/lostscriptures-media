import json
S=[
("God says: Israel hath sinned. Yet only one man took anything. Thirty-six soldiers are dead.",.4),
("Joshua six. Jericho is placed under the ban. Everything belongs to the Lord. Keep yourselves from the accursed thing.",.35),
("Then little Ai. They flee. The men of Ai smite about thirty and six, and the hearts of the people melt, and become as water.",.35),
("The Lord answers Joshua: Get thee up. Israel hath sinned. They have taken of the accursed thing, and stolen.",.4),
("Then comes the lot. The tribe. The clan. The family. The household, man by man. And Achan is taken.",.4),
("He confesses: a goodly Babylonish garment, two hundred shekels of silver, and a wedge of gold of fifty shekels. I coveted them, and took them.",.4),
("Messengers run to his tent. There it is, buried in the earth.",.4),
("In the valley of Achor, Joshua asks: Why hast thou troubled us? Achor means trouble. And all Israel stoned him with stones.",.4),
("Did his children die too? Scholars split. Deuteronomy twenty-four says fathers shall not be put to death for the children. Some think the family knew. Others say the text never says so.",.4),
("Then the Lord tells Joshua: Fear not. See, I have given into thy hand the king of Ai.",.35),
("Archaeologists still argue. Garstang dated Jericho's wall to around fourteen hundred B.C. Kenyon redated it centuries earlier. And Ai? Most say et-Tell. Wood says Khirbet el-Maqatir.",.35),
("Joshua twenty-two: that man perished not alone in his iniquity. But Hosea turns the name: the valley of Achor, for a door of hope.",.4),
("So can one man's secret cost a nation? The text says yes. Yet trouble becomes hope.",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.75,2),1.05] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
