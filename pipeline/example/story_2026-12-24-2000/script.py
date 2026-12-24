import json
S=[
("God told Abraham, take now thy son, thine only son Isaac, and offer him for a burnt offering.",.4),
("Why would God ask that?",.6),
("Genesis twenty two opens with a clue. God did tempt Abraham. In old English, tempt means test.",.4),
("Abraham had waited twenty five years for this son.",.4),
("The mountain is in the land of Moriah. Second Chronicles places Moriah at Jerusalem.",.4),
("He rises early, saddles his donkey, splits the wood. On the third day, he sees the place afar off.",.4),
("Isaac carries the wood. Then Isaac speaks. Behold the fire and the wood, but where is the lamb?",.5),
("Abraham answers, my son, God will provide himself a lamb. So they went both of them together.",.5),
("At the altar, Abraham binds Isaac, lays him on the wood, and takes the knife.",.5),
("Then the angel of the Lord calls from heaven. Abraham, Abraham. Lay not thine hand upon the lad.",.4),
("Now I know that thou fearest God, seeing thou hast not withheld thy son.",.4),
("Behind him, a ram is caught by its horns in a thicket. He offers it instead of his son.",.4),
("He names the place Jehovah Yireh. The Lord will provide.",.5),
("So what was the test? Scholar E. A. Speiser reads the opening as a sign the command was meant to be revoked.",.4),
("Child sacrifice was real then. Second Kings three twenty seven. Moab's king offers his firstborn on the city wall.",.4),
("Here the ending is a ram, not a child. The Law says, all the firstborn of thy sons thou shalt redeem. Some read this story as that rule, told as a story.",.5),
("Hebrews eleven says Abraham reckoned that God could raise Isaac up, even from the dead.",.4),
("Josephus says Isaac was twenty five, and glad to go. Jewish commentators say he consented.",.4),
("Christians see Isaac carrying the wood as a picture of the cross. Jews remember the ram's horn, every Rosh Hashanah.",.5),
("Was it a test of obedience, or of trust? What do you think it was?",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
