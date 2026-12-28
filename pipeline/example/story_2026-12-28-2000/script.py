import json
S=[
("A king ordered his own son to die. For tasting a spoonful of honey.",.6),
("First Samuel fourteen. Prince Jonathan and one armor-bearer climb the cliffs of Mikmash, and the Philistine camp breaks and runs.",.5),
("That day, the Lord saves Israel. But King Saul has just sworn a vow. Cursed be the man that eateth any food until evening.",.5),
("The soldiers are starving. They stagger. In the forest, honey is dripping on the ground.",.5),
("Jonathan never heard the curse. He dips his rod in the honeycomb, and his eyes are enlightened. In Hebrew, they light up.",.6),
("Ellicott says the dimness of exhaustion faded. A soldier warns him. Jonathan says, My father hath troubled the land.",.5),
("That evening, the starving army slaughters sheep, and eats the meat with the blood. A sin against the very Law Saul claimed to guard.",.5),
("Saul asks God. God does not answer. So Saul swears again: though it be Jonathan my son, he shall surely die. Nobody speaks.",.5),
("They cast lots. The lot falls on Jonathan. I did but taste a little honey, he says, and lo, I must die.",.6),
("Saul answers, God do so and more also: for thou shalt surely die, Jonathan.",.7),
("But the people cry out. Shall Jonathan die, who hath wrought this great salvation in Israel? As the Lord liveth, there shall not one hair of his head fall.",.5),
("So the people rescued Jonathan, that he died not.",.6),
("Josephus tells it too. It echoes Jeffthah's vow in Judges eleven, where a daughter paid. Ellicott calls Saul scrupulous about the Law, yet careless of God.",.5),
("A king who needed a vow to feel holy nearly killed the one man who won the battle. Would you have stopped him?",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
