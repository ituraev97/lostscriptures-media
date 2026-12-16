import json
S=[
("A slave girl saved the general of Israel's enemy. The Bible never tells us her name.",.45),
("Second Kings five. Naaman commands the army of Aram, the kingdom of Damascus. A mighty warrior. But a leper.",.4),
("His wife's servant is a little maid, taken captive from Israel. She says: Would God my lord were with the prophet that is in Samaria! For he would recover him of his leprosy.",.4),
("The enemy general believes her. The king of Syria writes a letter. Naaman carries ten talents of silver, six thousand pieces of gold, and ten changes of raiment.",.4),
("Israel's king tears his clothes. Am I God, to kill and to make alive? He thinks it is a trap.",.4),
("Elisha does not even come out. He sends a messenger. Go and wash in Jordan seven times.",.4),
("Naaman rages. Are not Abana and Pharpar, rivers of Damascus, better than all the waters of Israel? Abana is usually identified with the Barada, still flowing through Damascus.",.4),
("His servants plead. If the prophet had bid thee do some great thing, wouldest thou not have done it? How much rather, Wash, and be clean?",.4),
("Seven times in the Jordan. And his flesh came again like the flesh of a little child.",.4),
("A caution from scholars. The Hebrew word, tzaraath, does not necessarily mean Hansen's disease.",.4),
("Naaman asks for two mules' burden of Israel's earth, to worship Israel's God. But Gehazi, Elisha's servant, chases him for silver. Naaman's leprosy clings to Gehazi, white as snow.",.4),
("Which king of Aram? The Bible does not say. But the ninth-century Tel Dan inscription shows Damascus was Israel's fierce rival. Most scholars credit it to King Hazael.",.4),
("Jesus mentions it in Luke four. Many lepers in Israel, none cleansed, saving Naaman the Syrian.",.4),
("A general was healed, because a girl without a name spoke up.",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
