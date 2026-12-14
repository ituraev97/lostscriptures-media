import json
S=[
("Pharaoh ordered every Hebrew baby boy drowned. Then his own daughter paid a Hebrew mother to nurse one.",.45),
("Exodus one. Pharaoh orders the midwives, Shiffra and Pooah, to kill every newborn son. They refuse. So he charges all his people: every son that is born, ye shall cast into the river.",.4),
("A woman of Levi bears a son, sees he is a goodly child, and hides him three months.",.4),
("Then she takes an ark of bulrushes, daubs it with slime and pitch, and lays him in the flags by the river's brink. The river Pharaoh chose for the death of boys.",.4),
("The word for that ark is teva. In the whole Bible, only Noah's ark shares it. His sister stands afar off, to see what will be done.",.4),
("Pharaoh's daughter comes down to wash. She opens the ark among the flags. And behold, the babe wept.",.4),
("She had compassion. She says: this is one of the Hebrews' children. She knows what he is, and what her father decreed.",.45),
("Now the sister steps out: shall I call thee a nurse of the Hebrew women? Pharaoh's daughter says one word: Go.",.4),
("The girl brings her own mother. The princess says: nurse it for me, and I will give thee thy wages. The palace pays a mother to raise her own son.",.45),
("The child grows, and he became her son. She names him Moses: because I drew him out of the water.",.4),
("Historians notice the twist. Moses sounds Egyptian: mose means born of, as in Thutmose. The Hebrew text puns on it: to draw out.",.4),
("A Mesopotamian text has Sargon of Akkad say: my mother set me in a basket of reeds, sealed with bitumen. Only Exodus adds a princess, and a sister who bargains.",.4),
("So why did she do it? The text gives one reason: compassion. The first rebel against Pharaoh's decree lived inside his palace.",.45),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.75,2),1.05] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
