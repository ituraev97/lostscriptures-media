import json
S=[
("One sister was struck white as snow. Her brother went free. Same sin. Why? Numbers twelve.",.5),
("Miriam and Aaron spoke against Moses because of the Cushite woman he had married.",.4),
("Was she Zipporah, or a second wife? Scholars still argue. The Hebrew verb for spoke is feminine, which puts Miriam first.",.4),
("Then the real complaint. Hath the LORD indeed spoken only by Moses? Hath he not spoken also by us?",.4),
("And the LORD heard it. The text adds, in parentheses, that Moses was very meek, above all men on earth.",.4),
("Suddenly, a voice. Come out, ye three, unto the tabernacle. The cloud came down at the door.",.4),
("The LORD called Aaron and Miriam forward. With prophets, I speak in visions. But with Moses, mouth to mouth. Why then were ye not afraid to speak against my servant Moses?",.4),
("The cloud lifted. And Miriam was leprous, white as snow.",.5),
("Aaron turned. Alas, my lord, lay not this sin upon us. Let her not be as one dead.",.4),
("And Moses, the man she attacked, cried out one short prayer. Heal her now, O God, I beseech thee.",.4),
("The answer: seven days outside the camp. Like a father who spat in her face.",.4),
("And the whole people waited. They journeyed not, till Miriam was brought in again.",.4),
("So why not Aaron? Some commentators say she led, and he followed. Others say the high priest could not be left unclean.",.4),
("The text never says. It only says that the anger of the LORD was kindled against them both.",.4),
("But Miriam is not erased. Moses later tells Israel, Remember what the LORD did unto Miriam by the way.",.4),
("And through Micah, God says, I sent before thee Moses, Aaron, and Miriam. A leader, by name.",.4),
("She dies at Kadesh, and the people have no water. Rabbinic tradition says a well followed Israel for her sake.",.4),
("A warning about pride? Or a story of mercy, from the man she insulted?",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
